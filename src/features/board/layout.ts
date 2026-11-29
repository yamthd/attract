import type { CardPos, Idea } from '../../store/types';
import { isPillNote } from './cardKind';

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Top of the area cards may use (below the floating header). */
export const CANVAS_TOP = 84;
const GAP = 14;

/** Size a card will roughly have before it is measured. */
export function estimateSize(idea: Idea): { w: number; h: number } {
  if (isPillNote(idea)) return { w: Math.min(260, 90 + idea.text.length * 8), h: 44 };
  if (idea.type === 'note') return { w: 156, h: 110 + Math.ceil(idea.text.length / 14) * 22 };
  if (idea.type === 'image') return { w: 160, h: 220 };
  return { w: 150, h: 220 };
}

function overlaps(a: Rect, b: Rect): boolean {
  return a.x < b.x + b.w + GAP && b.x < a.x + a.w + GAP && a.y < b.y + b.h + GAP && b.y < a.y + a.h + GAP;
}

/** Small, stable tilt per idea so the board looks pinned by hand. */
export function tiltFor(id: string): number {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) | 0;
  return (Math.abs(h) % 9) - 4; // -4..4 deg
}

/**
 * First free spot for a card of this size: scans down the board, trying the
 * left column, the right column and the middle, so cards scatter instead of
 * stacking.
 */
export function findFreeSpot(
  size: { w: number; h: number },
  taken: Rect[],
  width: number,
  jitter = 0,
): { x: number; y: number } {
  const maxX = Math.max(8, width - size.w - 12);
  const columns = [
    16 + jitter,
    Math.round(width / 2 + 6 - jitter),
    Math.round((width - size.w) / 2 + jitter),
  ].map((x) => Math.min(Math.max(8, x), maxX));
  for (let y = CANVAS_TOP; y < 20000; y += 16) {
    for (const x of columns) {
      const rect = { x, y, ...size };
      if (!taken.some((t) => overlaps(rect, t))) return { x, y };
    }
  }
  return { x: columns[0], y: CANVAS_TOP };
}

/** Positions for every idea that has none yet, avoiding the ones already placed. */
export function placeIdeas(
  ideas: Idea[],
  measured: (id: string) => { w: number; h: number } | null,
  width: number,
): Map<string, CardPos> {
  const taken: Rect[] = [];
  for (const idea of ideas) {
    if (!idea.pos) continue;
    const size = measured(idea.id) ?? estimateSize(idea);
    taken.push({ x: idea.pos.x, y: idea.pos.y, ...size });
  }
  const placed = new Map<string, CardPos>();
  const unplaced = ideas.filter((i) => !i.pos).sort((a, b) => a.createdAt - b.createdAt);
  for (const idea of unplaced) {
    const size = measured(idea.id) ?? estimateSize(idea);
    // Uneven offsets per card, so the board looks scattered rather than gridded.
    const spot = findFreeSpot(size, taken, width, Math.abs(tiltFor(`${idea.id}x`)) * 3);
    taken.push({ ...spot, ...size });
    placed.set(idea.id, { ...spot, r: isPillNote(idea) ? 0 : tiltFor(idea.id) });
  }
  return placed;
}
