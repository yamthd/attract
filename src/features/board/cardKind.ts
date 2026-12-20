import type { Idea } from '../../store/types';

/** Short notes without a sticker sit on the board as a small pill, like a sticky label. */
export function isPillNote(idea: Idea): boolean {
  return idea.type === 'note' && idea.stickers.length === 0 && idea.text.trim().length <= 28;
}
