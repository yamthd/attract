import { STICKERS, type Idea, type Sticker } from '../../store/types';
import { stickerLabel } from '../../ui/stickers';

/** Stickers every card in a pile has, in brief order. */
export function sharedStickers(members: Idea[]): Sticker[] {
  if (members.length === 0) return [];
  return STICKERS.filter((s) => members.every((m) => m.stickers.includes(s)));
}

/** The sticker a pile is named after: the first one all its cards share, or null. */
export function groupSticker(members: Idea[]): Sticker | null {
  return sharedStickers(members)[0] ?? null;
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
