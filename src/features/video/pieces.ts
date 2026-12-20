import { sortStickers, type Sticker } from '../../store/types';

/** A stretch of the video to keep (✂ ตัดช่วง). */
export interface Range {
  id: string;
  start: number;
  end: number;
  stickers: Sticker[];
}

/** A still picture taken from the video (◻ เฟรม). */
export interface Frame {
  id: string;
  t: number;
  image: string;
}

/** Stickers and/or a note put at one moment (🏷 สติกเกอร์, Aa ข้อความ). */
export interface Pin {
  id: string;
  t: number;
  stickers: Sticker[];
  note: string;
}

/** One card the editor will make. */
export type Piece =
  | { kind: 'clip'; start: number; end: number; stickers: Sticker[]; note: string }
  | { kind: 'frame'; t: number; image: string; stickers: Sticker[]; note: string };

/** Pins this close to each other, or to a frame, are the same spot. */
export const SAME_SPOT = 0.5;
/** A pin outside every range keeps this much video on each side of it. */
export const AROUND_PIN = 2;
/** Longer videos must be cut before keeping (the whole file is not kept as one card). */
export const LONG_VIDEO = 10 * 60;
/** Length of a new range. */
export const NEW_RANGE = 8;

const joinNotes = (notes: string[]) =>
  notes
    .map((n) => n.trim())
    .filter(Boolean)
    .join(' · ');

/**
 * What "เก็บ" makes: one card per range and per frame, with the pins inside them; pins on their
 * own become a short clip around them (pins whose clips overlap share one). Nothing marked: the
 * whole video, unless it is too long.
 */
export function buildPieces(duration: number, ranges: Range[], frames: Frame[], pins: Pin[]): Piece[] {
  const pieces: Piece[] = [];
  const used = new Set<string>();
  const inside = (p: Pin, start: number, end: number) => p.t >= start - 0.05 && p.t <= end + 0.05;

  for (const r of [...ranges].sort((a, b) => a.start - b.start)) {
    const mine = pins.filter((p) => inside(p, r.start, r.end));
    mine.forEach((p) => used.add(p.id));
    pieces.push({
      kind: 'clip',
      start: r.start,
      end: r.end,
      stickers: sortStickers([...r.stickers, ...mine.flatMap((p) => p.stickers)]),
      note: joinNotes(mine.map((p) => p.note)),
    });
  }

  for (const f of [...frames].sort((a, b) => a.t - b.t)) {
    const mine = pins.filter((p) => !used.has(p.id) && Math.abs(p.t - f.t) <= SAME_SPOT);
    mine.forEach((p) => used.add(p.id));
    pieces.push({
      kind: 'frame',
      t: f.t,
      image: f.image,
      stickers: sortStickers(mine.flatMap((p) => p.stickers)),
      note: joinNotes(mine.map((p) => p.note)),
    });
  }

  let open: { start: number; end: number; pins: Pin[] } | null = null;
  const close = () => {
    if (!open) return;
    pieces.push({
      kind: 'clip',
      start: open.start,
      end: open.end,
      stickers: sortStickers(open.pins.flatMap((p) => p.stickers)),
      note: joinNotes(open.pins.map((p) => p.note)),
    });
    open = null;
  };
  for (const p of pins.filter((x) => !used.has(x.id)).sort((a, b) => a.t - b.t)) {
    const start = Math.max(0, p.t - AROUND_PIN);
    const end = Math.min(duration, p.t + AROUND_PIN);
    if (open && start <= open.end) {
      open.end = Math.max(open.end, end);
      open.pins.push(p);
    } else {
      close();
      open = { start, end, pins: [p] };
    }
  }
  close();

  if (!pieces.length && duration > 0 && duration <= LONG_VIDEO) {
    pieces.push({ kind: 'clip', start: 0, end: duration, stickers: [], note: '' });
  }
  // In the order they happen in the video.
  return pieces.sort((a, b) => (a.kind === 'clip' ? a.start : a.t) - (b.kind === 'clip' ? b.start : b.t));
}

/** "เก็บทั้งคลิป": the whole video as one card with every sticker and note on it, plus the frames. */
export function wholePieces(duration: number, ranges: Range[], frames: Frame[], pins: Pin[]): Piece[] {
  return [
    {
      kind: 'clip',
      start: 0,
      end: duration,
      stickers: sortStickers([...ranges.flatMap((r) => r.stickers), ...pins.flatMap((p) => p.stickers)]),
      note: joinNotes([...pins].sort((a, b) => a.t - b.t).map((p) => p.note)),
    },
    ...frames.map((f) => ({ kind: 'frame' as const, t: f.t, image: f.image, stickers: [], note: '' })),
  ];
}
