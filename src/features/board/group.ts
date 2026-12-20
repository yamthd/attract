import type { Idea, Sticker } from '../../store/types';
import { stickerLabel } from '../../ui/stickers';

/** The sticker every card in a pile shares, or null when they differ (or have none). */
export function groupSticker(members: Idea[]): Sticker | null {
  const first = members[0]?.sticker ?? null;
  return first && members.every((m) => m.sticker === first) ? first : null;
}

/** "HOOK" for a pile of hooks, "กลุ่ม" for a mixed one. */
export function groupLabel(members: Idea[]): string {
  const sticker = groupSticker(members);
  return sticker ? stickerLabel[sticker] : 'กลุ่ม';
}

/** Cards of pile `groupId`, bottom of the stack first. */
export function groupMembers(ideas: Idea[], groupId: string): Idea[] {
  return ideas.filter((i) => i.group?.id === groupId).sort((a, b) => a.group!.at - b.group!.at);
}

/** "กลุ่ม HOOK", or just "กลุ่ม" for a mixed pile. */
export function groupTitle(members: Idea[]): string {
  const sticker = groupSticker(members);
  return sticker ? `กลุ่ม ${stickerLabel[sticker]}` : 'กลุ่ม';
}
