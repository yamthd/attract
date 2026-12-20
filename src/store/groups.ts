import { STICKERS, type Group, type Idea, type Sticker } from './types';

/** Stickers of a group: the frame's own plus every member's, in sticker order. */
export function groupStickers(group: Group | undefined, members: Idea[]): Sticker[] {
  const all = new Set<Sticker>(group?.stickers ?? []);
  for (const m of members) if (m.sticker) all.add(m.sticker);
  return STICKERS.filter((s) => all.has(s));
}

/** Stickers each idea counts as having: its own, or its whole group's. */
export function stickersByIdea(ideas: Idea[], groups: Group[]): Map<string, Sticker[]> {
  const byGroup = new Map<string, Idea[]>();
  for (const idea of ideas) {
    if (!idea.groupId) continue;
    const list = byGroup.get(idea.groupId) ?? [];
    list.push(idea);
    byGroup.set(idea.groupId, list);
  }
  const groupById = new Map(groups.map((g) => [g.id, g]));
  const groupSets = new Map<string, Sticker[]>();
  byGroup.forEach((members, id) => groupSets.set(id, groupStickers(groupById.get(id), members)));
  const out = new Map<string, Sticker[]>();
  for (const idea of ideas) {
    const set = idea.groupId ? groupSets.get(idea.groupId) : undefined;
    out.set(idea.id, set ?? (idea.sticker ? [idea.sticker] : []));
  }
  return out;
}

/** The sticker an idea is filed under in a brief: its own, else its group's first. */
export function primarySticker(idea: Idea, stickers: Map<string, Sticker[]>): Sticker | null {
  return idea.sticker ?? stickers.get(idea.id)?.[0] ?? null;
}

/**
 * Keeps groups consistent after any change to ideas: members must share a board,
 * a group needs two members, and a dissolved group's frame stickers stay on the
 * last card when it has none of its own.
 */
export function tidyGroups(ideas: Idea[], groups: Group[]): { ideas: Idea[]; groups: Group[] } {
  const groupById = new Map(groups.map((g) => [g.id, g]));
  const members = new Map<string, Idea[]>();
  for (const idea of ideas) {
    if (!idea.groupId || !groupById.has(idea.groupId)) continue;
    const list = members.get(idea.groupId) ?? [];
    list.push(idea);
    members.set(idea.groupId, list);
  }
  const fixes = new Map<string, Idea>();
  const keep: Group[] = [];
  for (const group of groups) {
    const list = members.get(group.id) ?? [];
    // Members on another board than the first one drop out of the group.
    const home = list[0] ? `${list[0].projectId}/${list[0].boardId}` : '';
    const together = list.filter((i) => `${i.projectId}/${i.boardId}` === home);
    for (const i of list) if (!together.includes(i)) fixes.set(i.id, withoutGroup(i));
    if (together.length >= 2) {
      keep.push(group);
      continue;
    }
    for (const last of together) {
      const sticker = last.sticker ?? group.stickers[0] ?? null;
      fixes.set(last.id, { ...withoutGroup(last), sticker });
    }
  }
  const nextIdeas = ideas.map((i) => {
    const fix = fixes.get(i.id);
    if (fix) return fix;
    return i.groupId && !groupById.has(i.groupId) ? withoutGroup(i) : i;
  });
  const changed = fixes.size > 0 || nextIdeas.some((i, n) => i !== ideas[n]);
  return {
    ideas: changed ? nextIdeas : ideas,
    groups: keep.length === groups.length ? groups : keep,
  };
}

function withoutGroup(idea: Idea): Idea {
  const next = { ...idea };
  delete next.groupId;
  return next;
}
