import { del, get, set } from 'idb-keyval';
import { create } from 'zustand';
import { persist, type PersistStorage, type StorageValue } from 'zustand/middleware';
import { newId } from '../lib/id';
import { buildBrief, upgradeBrief, type BriefSource } from './brief';
import {
  STICKERS,
  upgradeStickers,
  type Board,
  type Brief,
  type CardPos,
  type Idea,
  type Preset,
  type ProfileInfo,
  type Project,
  type Sticker,
} from './types';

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

export type NewIdea = Pick<Idea, 'projectId' | 'boardId' | 'type' | 'text' | 'url' | 'image' | 'stickers' | 'clip'> & {
  pos?: Idea['pos'];
};
export type PresetFields = Omit<Preset, 'id' | 'createdAt'>;

interface Actions {
  setName(name: string): void;

  addProject(input: { name: string; presetId: string | null }): Project;
  updateProject(id: string, patch: Partial<Omit<Project, 'id' | 'createdAt'>>): void;
  deleteProject(id: string): void;

  addBoard(projectId: string, name: string): Board;
  renameBoard(id: string, name: string): void;
  deleteBoard(id: string): void;

  addIdeas(ideas: NewIdea[]): Idea[];
  updateIdea(id: string, patch: Partial<Omit<Idea, 'id' | 'createdAt'>>): void;
  deleteIdea(id: string): void;
  /** Stack these cards (in order, last on top) into pile `groupId` at `pos`. */
  groupIdeas(ids: string[], groupId: string, pos: CardPos): void;
  /** Take these cards out of their pile; they get placed afresh next to it. */
  ungroupIdeas(ids: string[]): void;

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

      addProject: ({ name, presetId }) => {
        const project: Project = { id: newId(), name, presetId, createdAt: Date.now() };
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
          briefs: s.briefs.map((b) =>
            b.boardIds.includes(id) ? { ...b, boardIds: b.boardIds.filter((x) => x !== id) } : b,
          ),
        })),

      addIdeas: (inputs) => {
        const now = Date.now();
        const ideas = inputs.map((input, n) => ({ ...input, id: newId(), createdAt: now + n }));
        setState((s) => ({ ideas: [...ideas.reverse(), ...s.ideas] }));
        return ideas;
      },
      updateIdea: (id, patch) =>
        setState((s) => ({
          ideas: dropLonelyGroups(
            s.ideas.map((i) => {
              if (i.id !== id) return i;
              const next = { ...i, ...patch };
              // A card moved to another board gets placed afresh there.
              const moved =
                ('boardId' in patch && patch.boardId !== i.boardId) ||
                ('projectId' in patch && patch.projectId !== i.projectId);
              if (moved && !('pos' in patch)) delete next.pos;
              if (moved) delete next.group;
              return next;
            }),
          ),
        })),
      deleteIdea: (id) =>
        // Briefs keep their copy of the text; the picture just goes.
        setState((s) => ({ ideas: dropLonelyGroups(s.ideas.filter((i) => i.id !== id)) })),
      groupIdeas: (ids, groupId, pos) => {
        const now = Date.now();
        setState((s) => ({
          ideas: s.ideas.map((i) => {
            const n = ids.indexOf(i.id);
            return n < 0 ? i : { ...i, pos, group: { id: groupId, at: now + n } };
          }),
        }));
      },
      ungroupIdeas: (ids) =>
        setState((s) => ({
          ideas: dropLonelyGroups(
            s.ideas.map((i) => {
              if (!ids.includes(i.id)) return i;
              const next = { ...i };
              delete next.group;
              delete next.pos;
              return next;
            }),
          ),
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

      replaceAll: (data) =>
        setState({
          ...emptyData,
          ...data,
          ideas: (data.ideas ?? []).map(normalizeIdea),
          briefs: (data.briefs ?? []).map(upgradeBrief),
        }),
      clearAll: () => setState(emptyData),
    }),
    {
      name: 'attract-data',
      version: 3,
      storage: idbStorage,
      // v1 cards had one `sticker`; v2 cards can have several.
      migrate: (persisted, version) => {
        const data = persisted as Data;
        // v3 renamed stickers to the brief template's slots (highlight → point, …).
        // v3 also turned the shot-list brief into the 5-slot template.
        if (version < 3 && data)
          return { ...data, ideas: (data.ideas ?? []).map(normalizeIdea), briefs: (data.briefs ?? []).map(upgradeBrief) };
        return data;
      },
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

/** A pile of one is just a card: drop the group from cards left alone in theirs. */
function dropLonelyGroups(ideas: Idea[]): Idea[] {
  const sizes = new Map<string, number>();
  for (const i of ideas) if (i.group) sizes.set(i.group.id, (sizes.get(i.group.id) ?? 0) + 1);
  return ideas.map((i) => {
    if (!i.group || sizes.get(i.group.id)! > 1) return i;
    const next = { ...i };
    delete next.group;
    return next;
  });
}

/** Cards that carry each sticker ('none' = cards without any). A card with two stickers counts for both. */
export function countStickers(ideas: Idea[]): Record<Sticker | 'none', number> {
  const counts = Object.fromEntries([...STICKERS, 'none'].map((s) => [s, 0])) as Record<Sticker | 'none', number>;
  for (const idea of ideas) {
    if (idea.stickers.length === 0) counts.none += 1;
    for (const s of idea.stickers) counts[s] += 1;
  }
  return counts;
}

/** Brings a card saved by an older version (single `sticker`, old sticker names) up to date. */
function normalizeIdea(idea: Idea & { sticker?: string | null }): Idea {
  const { sticker, ...rest } = idea;
  const saved: string[] = Array.isArray(idea.stickers) ? idea.stickers : sticker ? [sticker] : [];
  return { ...rest, stickers: upgradeStickers(saved) };
}
