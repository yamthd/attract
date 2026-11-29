import { del, get, set } from 'idb-keyval';
import { create } from 'zustand';
import { persist, type PersistStorage, type StorageValue } from 'zustand/middleware';
import { newId } from '../lib/id';
import { buildBrief, type BriefSource } from './brief';
import type { Board, Brief, Idea, Preset, ProfileInfo, Project, ProjectKind, Sticker } from './types';

/**
 * IndexedDB keeps the data on this device and has room for images. Writes are
 * batched (typing in a brief changes the state on every key) and flushed when
 * the app is hidden or closed.
 */
let pending: { name: string; value: StorageValue<Data> } | null = null;
let timer: number | undefined;

function flush() {
  window.clearTimeout(timer);
  if (!pending) return;
  const { name, value } = pending;
  pending = null;
  void set(name, value);
}

if (typeof window !== 'undefined') {
  window.addEventListener('pagehide', flush);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flush();
  });
}

const idbStorage: PersistStorage<Data> = {
  getItem: async (name) => (await get<StorageValue<Data>>(name)) ?? null,
  setItem: (name, value) => {
    pending = { name, value };
    window.clearTimeout(timer);
    timer = window.setTimeout(flush, 400);
  },
  removeItem: (name) => del(name),
};

export interface Data {
  profile: ProfileInfo;
  projects: Project[];
  boards: Board[];
  ideas: Idea[];
  presets: Preset[];
  briefs: Brief[];
}

export type NewIdea = Pick<Idea, 'projectId' | 'boardId' | 'type' | 'text' | 'url' | 'image' | 'sticker'> & {
  pos?: Idea['pos'];
};
export type PresetFields = Omit<Preset, 'id' | 'createdAt'>;

interface Actions {
  setName(name: string): void;

  addProject(input: { name: string; kind: ProjectKind; presetId: string | null }): Project;
  updateProject(id: string, patch: Partial<Omit<Project, 'id' | 'createdAt'>>): void;
  deleteProject(id: string): void;

  addBoard(projectId: string, name: string): Board;
  renameBoard(id: string, name: string): void;
  deleteBoard(id: string): void;

  addIdeas(ideas: NewIdea[]): Idea[];
  updateIdea(id: string, patch: Partial<Omit<Idea, 'id' | 'createdAt'>>): void;
  deleteIdea(id: string): void;

  addPreset(fields: PresetFields): Preset;
  updatePreset(id: string, fields: Partial<PresetFields>): void;
  deletePreset(id: string): void;

  createBrief(source: BriefSource): Brief;
  updateBrief(id: string, patch: Partial<Omit<Brief, 'id' | 'createdAt'>>): void;
  deleteBrief(id: string): void;

  replaceAll(data: Data): void;
  clearAll(): void;
}

export const emptyData: Data = {
  profile: { name: '' },
  projects: [],
  boards: [],
  ideas: [],
  presets: [],
  briefs: [],
};

export const useStore = create<Data & Actions>()(
  persist(
    (setState, getState) => ({
      ...emptyData,

      setName: (name) => setState({ profile: { ...getState().profile, name } }),

      addProject: ({ name, kind, presetId }) => {
        const project: Project = { id: newId(), name, kind, presetId, createdAt: Date.now() };
        setState((s) => ({ projects: [project, ...s.projects] }));
        return project;
      },
      updateProject: (id, patch) =>
        setState((s) => ({ projects: s.projects.map((p) => (p.id === id ? { ...p, ...patch } : p)) })),
      deleteProject: (id) =>
        setState((s) => ({
          projects: s.projects.filter((p) => p.id !== id),
          boards: s.boards.filter((b) => b.projectId !== id),
          ideas: s.ideas.filter((i) => i.projectId !== id),
          briefs: s.briefs.filter((b) => b.projectId !== id),
        })),

      addBoard: (projectId, name) => {
        const board: Board = { id: newId(), projectId, name, createdAt: Date.now() };
        setState((s) => ({ boards: [...s.boards, board] }));
        return board;
      },
      renameBoard: (id, name) =>
        setState((s) => ({ boards: s.boards.map((b) => (b.id === id ? { ...b, name } : b)) })),
      deleteBoard: (id) =>
        setState((s) => ({
          boards: s.boards.filter((b) => b.id !== id),
          // Ideas stay in the project, just off the board.
          ideas: s.ideas.map((i) => (i.boardId === id ? { ...i, boardId: null } : i)),
          briefs: s.briefs.map((b) => (b.boardId === id ? { ...b, boardId: null } : b)),
        })),

      addIdeas: (inputs) => {
        const now = Date.now();
        const ideas = inputs.map((input, n) => ({ ...input, id: newId(), createdAt: now + n }));
        setState((s) => ({ ideas: [...ideas.reverse(), ...s.ideas] }));
        return ideas;
      },
      updateIdea: (id, patch) =>
        setState((s) => ({
          ideas: s.ideas.map((i) => {
            if (i.id !== id) return i;
            const next = { ...i, ...patch };
            // A card moved to another board gets placed afresh there.
            const moved =
              ('boardId' in patch && patch.boardId !== i.boardId) ||
              ('projectId' in patch && patch.projectId !== i.projectId);
            if (moved && !('pos' in patch)) delete next.pos;
            return next;
          }),
        })),
      deleteIdea: (id) =>
        setState((s) => ({
          ideas: s.ideas.filter((i) => i.id !== id),
          briefs: s.briefs.map((b) => ({
            ...b,
            shots: b.shots.map((shot) => (shot.ideaId === id ? { ...shot, ideaId: null } : shot)),
          })),
        })),

      addPreset: (fields) => {
        const preset: Preset = { ...fields, id: newId(), createdAt: Date.now() };
        setState((s) => ({ presets: [...s.presets, preset] }));
        return preset;
      },
      updatePreset: (id, fields) =>
        setState((s) => ({ presets: s.presets.map((p) => (p.id === id ? { ...p, ...fields } : p)) })),
      deletePreset: (id) =>
        setState((s) => ({
          presets: s.presets.filter((p) => p.id !== id),
          projects: s.projects.map((p) => (p.presetId === id ? { ...p, presetId: null } : p)),
        })),

      createBrief: (source) => {
        const s = getState();
        const brief = buildBrief(source, s);
        setState({ briefs: [brief, ...s.briefs] });
        return brief;
      },
      updateBrief: (id, patch) =>
        setState((s) => ({
          briefs: s.briefs.map((b) => (b.id === id ? { ...b, ...patch, updatedAt: Date.now() } : b)),
        })),
      deleteBrief: (id) => setState((s) => ({ briefs: s.briefs.filter((b) => b.id !== id) })),

      replaceAll: (data) => setState({ ...emptyData, ...data }),
      clearAll: () => setState(emptyData),
    }),
    {
      name: 'attract-data',
      version: 1,
      storage: idbStorage,
      partialize: ({ profile, projects, boards, ideas, presets, briefs }) => ({
        profile,
        projects,
        boards,
        ideas,
        presets,
        briefs,
      }),
    },
  ),
);

/** Ideas a sticker count is shown for, by sticker (null = no sticker). */
export function countStickers(ideas: Idea[]): Record<Sticker | 'none', number> {
  const counts = { hook: 0, must: 0, highlight: 0, none: 0 };
  for (const idea of ideas) counts[idea.sticker ?? 'none'] += 1;
  return counts;
}
