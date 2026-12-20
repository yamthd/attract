import type { Rect } from './layout';

/** Room around a group's cards: the top leaves space for its sticker chips and buttons (H6b). */
const PAD_X = 14;
const PAD_TOP = 54;
const PAD_BOTTOM = 16;

/** Size of a folded group (a small stack of cards, H6c). */
export const STACK = { w: 82, h: 140 };

/** Smallest box around these rects. */
export function bounds(rects: Rect[]): Rect | null {
  if (rects.length === 0) return null;
  const x = Math.min(...rects.map((r) => r.x));
  const y = Math.min(...rects.map((r) => r.y));
  const right = Math.max(...rects.map((r) => r.x + r.w));
  const bottom = Math.max(...rects.map((r) => r.y + r.h));
  return { x, y, w: right - x, h: bottom - y };
}

/** The frame drawn around a group's cards. */
export function frameAround(rects: Rect[]): Rect | null {
  const b = bounds(rects);
  if (!b) return null;
  return { x: b.x - PAD_X, y: b.y - PAD_TOP, w: b.w + PAD_X * 2, h: b.h + PAD_TOP + PAD_BOTTOM };
}

/** How much of the smaller rect the two rects share (0–1). */
export function overlapRatio(a: Rect, b: Rect): number {
  const w = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
  const h = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
  if (w <= 0 || h <= 0) return 0;
  return (w * h) / Math.min(a.w * a.h, b.w * b.h);
}

export function contains(r: Rect, x: number, y: number): boolean {
  return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}

/** Cards must overlap at least this much (about a quarter, H6a) to group on release. */
export const GROUP_OVERLAP = 0.25;
