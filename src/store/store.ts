import { del, get, set } from 'idb-keyval';
import { create } from 'zustand';
import { persist, type PersistStorage, type StorageValue } from 'zustand/middleware';
import { newId } from '../lib/id';
import { buildBrief, type BriefSource } from './brief';
import { groupStickers, stickersByIdea, tidyGroups } from './groups';
import type {
  Board,
  Brief,
  CardPos,
  Group,
  Idea,
  Preset,
  ProfileInfo,
  Project,
  ProjectKind,
  Sticker,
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
  groups: Group[];
  presets: Preset[];
  briefs: Brief[];
}

/** What a grouping change touched, to put back with `restoreGroups` (เลิกทำ). */
export interface GroupSnapshot {
  ideas: Idea[];
  groups: Group[];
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

  /** Drops `dragId` at `pos` onto `targetId` (H6a): joins its group, or makes one. */
  groupWith(dragId: string, targetId: string, pos: CardPos): GroupSnapshot;
  /** Drags a card out of its group to `pos`; its own sticker goes with it. */
  leaveGroup(id: string, pos: CardPos): void;
  /** Sticks a sticker on the group frame, or peels it off every member. Returns true if added. */
  toggleGroupSticker(groupId: string, sticker: Sticker): boolean;
  setGroupCollapsed(groupId: string, collapsed: boolean): void;
  moveGroup(groupId: string, dx: number, dy: number): void;
  ungroup(groupId: string): GroupSnapshot;
  restoreGroups(snapshot: GroupSnapshot): void;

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
  groups: [],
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
        setState((s) => ({
          projects: s.projects.map((p) => (p.id === id ? { ...p, ...patch } : p)),
        })),
      deleteProject: (id) =>
        setState((s) => ({
          projects: s.projects.filter((p) => p.id !== id),
          boards: s.boards.filter((b) => b.projectId !== id),
          ...tidyGroups(
            s.ideas.filter((i) => i.projectId !== id),
            s.groups,
          ),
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
          // Ideas stay in the project, just off the board (and out of its groups).
          ...tidyGroups(
            s.ideas.map((i) => {
              if (i.boardId !== id) return i;
              const next: Idea = { ...i, boardId: null };
              delete next.groupId;
              delete next.pos;
              return next;
            }),
            s.groups,
          ),
          briefs: s.briefs.map((b) => (b.boardId === id ? { ...b, boardId: null } : b)),
        })),

      addIdeas: (inputs) => {
        const now = Date.now();
        const ideas = inputs.map((input, n) => ({ ...input, id: newId(), createdAt: now + n }));
        setState((s) => ({ ideas: [...ideas.reverse(), ...s.ideas] }));
        return ideas;
      },
      updateIdea: (id, patch) =>
        setState((s) =>
          tidyGroups(
            s.ideas.map((i) => {
              if (i.id !== id) return i;
              const next = { ...i, ...patch };
              // A card moved to another board gets placed afresh there, outside any group.
              const moved =
                ('boardId' in patch && patch.boardId !== i.boardId) ||
                ('projectId' in patch && patch.projectId !== i.projectId);
              if (moved && !('pos' in patch)) delete next.pos;
              if (moved) delete next.groupId;
              return next;
            }),
            s.groups,
          ),
        ),
      deleteIdea: (id) =>
        setState((s) => ({
          ...tidyGroups(
            s.ideas.filter((i) => i.id !== id),
            s.groups,
          ),
          briefs: s.briefs.map((b) => ({
            ...b,
            shots: b.shots.map((shot) => (shot.ideaId === id ? { ...shot, ideaId: null } : shot)),
          })),
        })),

      groupWith: (dragId, targetId, pos) => {
        const s = getState();
        const target = s.ideas.find((i) => i.id === targetId);
        const drag = s.ideas.find((i) => i.id === dragId);
        const before: GroupSnapshot = {
          ideas: s.ideas.filter((i) => i.id === dragId || i.id === targetId),
          groups: s.groups,
        };
        if (!target || !drag || dragId === targetId) return before;
        let groups = s.groups;
        let groupId = target.groupId;
        if (!groupId) {
          const group: Group = {
            id: newId(),
            stickers: [],
            collapsed: false,
            createdAt: Date.now(),
          };
          groups = [...groups, group];
          groupId = group.id;
        }
        const ideas = s.ideas.map((i) => {
          if (i.id === dragId) return { ...i, groupId, pos };
          if (i.id === targetId) return { ...i, groupId };
          return i;
        });
        setState(tidyGroups(ideas, groups));
        return before;
      },
      leaveGroup: (id, pos) =>
        setState((s) =>
          tidyGroups(
            s.ideas.map((i) => {
              if (i.id !== id) return i;
              const next = { ...i, pos };
              delete next.groupId;
              return next;
            }),
            s.groups,
          ),
        ),
      toggleGroupSticker: (groupId, sticker) => {
        const s = getState();
        const group = s.groups.find((g) => g.id === groupId);
        if (!group) return false;
        const members = s.ideas.filter((i) => i.groupId === groupId);
        const has = groupStickers(group, members).includes(sticker);
        setState({
          groups: s.groups.map((g) =>
            g.id !== groupId
              ? g
              : {
                  ...g,
                  stickers: has ? g.stickers.filter((x) => x !== sticker) : [...g.stickers, sticker],
                },
          ),
          // Peeling off at the frame takes it off every member too.
          ideas: has
            ? s.ideas.map((i) =>
                i.groupId === groupId && i.sticker === sticker ? { ...i, sticker: null } : i,
              )
            : s.ideas,
        });
        return !has;
      },
      setGroupCollapsed: (groupId, collapsed) =>
        setState((s) => ({
          groups: s.groups.map((g) => (g.id === groupId ? { ...g, collapsed } : g)),
        })),
      moveGroup: (groupId, dx, dy) =>
        setState((s) => ({
          ideas: s.ideas.map((i) =>
            i.groupId === groupId && i.pos
              ? { ...i, pos: { ...i.pos, x: i.pos.x + dx, y: i.pos.y + dy } }
              : i,
          ),
        })),
      ungroup: (groupId) => {
        const s = getState();
        const group = s.groups.find((g) => g.id === groupId);
        const before: GroupSnapshot = {
          ideas: s.ideas.filter((i) => i.groupId === groupId),
          groups: s.groups,
        };
        // Stickers on the frame stay with every card that had none of its own.
        const frame = group?.stickers[0] ?? null;
        setState(
          tidyGroups(
            s.ideas.map((i) => {
              if (i.groupId !== groupId) return i;
              const next: Idea = { ...i, sticker: i.sticker ?? frame };
              delete next.groupId;
              return next;
            }),
            s.groups.filter((g) => g.id !== groupId),
          ),
        );
        return before;
      },
      restoreGroups: (snapshot) =>
        setState((s) => {
          const back = new Map(snapshot.ideas.map((i) => [i.id, i]));
          return tidyGroups(
            s.ideas.map((i) => back.get(i.id) ?? i),
            snapshot.groups,
          );
        }),

      addPreset: (fields) => {
        const preset: Preset = { ...fields, id: newId(), createdAt: Date.now() };
        setState((s) => ({ presets: [...s.presets, preset] }));
        return preset;
      },
      updatePreset: (id, fields) =>
        setState((s) => ({
          presets: s.presets.map((p) => (p.id === id ? { ...p, ...fields } : p)),
        })),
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

      replaceAll: (data) => {
        const next = { ...emptyData, ...data };
        setState({ ...next, ...tidyGroups(next.ideas, next.groups) });
      },
      clearAll: () => setState(emptyData),
    }),
    {
      name: 'attract-data',
      version: 1,
      storage: idbStorage,
      partialize: ({ profile, projects, boards, ideas, groups, presets, briefs }) => ({
        profile,
        projects,
        boards,
        ideas,
        groups,
        presets,
        briefs,
      }),
    },
  ),
);

/**
 * Ideas per sticker. A card in a group counts under every sticker of its group
 * (H6), so a card can count more than once; `none` = cards with no sticker at all.
 */
export function countStickers(ideas: Idea[], groups: Group[] = []): Record<Sticker | 'none', number> {
  const counts = { hook: 0, must: 0, highlight: 0, none: 0 };
  const stickers = stickersByIdea(ideas, groups);
  for (const idea of ideas) {
    const list = stickers.get(idea.id) ?? [];
    if (list.length === 0) counts.none += 1;
    for (const s of list) counts[s] += 1;
  }
  return counts;
}
