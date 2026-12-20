import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import { newId } from '../../lib/id';
import { useStore } from '../../store/store';
import { sortStickers, type CardPos, type Idea } from '../../store/types';
import { BoardCard } from './BoardCard';
import { groupLabel, groupSticker, sharedStickers } from './group';
import { CANVAS_TOP, WORLD, estimateSize, placeIdeas } from './layout';

interface IdeaCanvasProps {
  ideas: Idea[];
  /** Letter on the user's note pills. */
  initial: string;
  /** Card (idea id) or pile (group id) a sticker is being dragged over. */
  dropTargetId?: string | null;
  /** Tap on a card (not a drag). */
  onTap: (idea: Idea) => void;
  /** Tap on a pile. */
  onTapGroup: (groupId: string) => void;
  /** Cards were stacked into a pile. */
  onGrouped?: (members: Idea[]) => void;
  empty: ReactNode;
}

/** What moves on the board: a single card, or a pile of cards dropped onto each other. */
interface Unit {
  key: string;
  group: string | null;
  /** Bottom of the stack first; a single card is a stack of one. */
  members: Idea[];
  top: Idea;
}

interface Drag {
  key: string;
  x: number;
  y: number;
}

/** Hold a dragged card over another this long to stack them. */
const HOLD_MS = 450;

function toUnits(ideas: Idea[]): Unit[] {
  const piles = new Map<string, Idea[]>();
  for (const idea of ideas) {
    if (idea.group) piles.set(idea.group.id, [...(piles.get(idea.group.id) ?? []), idea]);
  }
  const units: Unit[] = [];
  const seen = new Set<string>();
  for (const idea of ideas) {
    const pile = idea.group ? piles.get(idea.group.id)! : null;
    if (!pile || pile.length < 2) {
      units.push({ key: `i:${idea.id}`, group: null, members: [idea], top: idea });
    } else if (!seen.has(idea.group!.id)) {
      seen.add(idea.group!.id);
      const members = [...pile].sort((a, b) => a.group!.at - b.group!.at);
      units.push({ key: `g:${idea.group!.id}`, group: idea.group!.id, members, top: members[members.length - 1] });
    }
  }
  return units;
}

/** Where the board sits on screen: screen = board * s + (x, y). */
interface Camera {
  x: number;
  y: number;
  s: number;
}

const HOME: Camera = { x: 0, y: 0, s: 1 };
const MIN_SCALE = 0.15;
const MAX_SCALE = 2.5;
const EDGE = 56;
const DOT = 18;

const ARROWS: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
};

const clampScale = (s: number) => Math.min(MAX_SCALE, Math.max(MIN_SCALE, s));

/** Keep the screen inside the board; a board smaller than the screen is centred. */
function clampCamera(c: Camera, vw: number, vh: number): Camera {
  const axis = (t: number, min: number, size: number, view: number) => {
    const span = size * c.s;
    if (span <= view) return (view - span) / 2 - min * c.s;
    return Math.min(-min * c.s, Math.max(view - (min + size) * c.s, t));
  };
  return { s: c.s, x: axis(c.x, WORLD.x, WORLD.w, vw), y: axis(c.y, WORLD.y, WORLD.h, vh) };
}

/** Zoom to `s` keeping the board point under screen point (px, py) still. */
function zoomAt(c: Camera, s: number, px: number, py: number): Camera {
  const ns = clampScale(s);
  const wx = (px - c.x) / c.s;
  const wy = (py - c.y) / c.s;
  return { s: ns, x: px - wx * ns, y: py - wy * ns };
}

/**
 * The board (H1): cards pinned anywhere on a large dotted canvas. Drag the
 * background to pan, pinch (or ctrl/⌘ + wheel, trackpad pinch) to zoom, drag a
 * card to move it; where it lands is saved. New cards drop into a free spot in
 * the part of the board on screen.
 */
export function IdeaCanvas({ ideas, initial, dropTargetId, onTap, onTapGroup, onGrouped, empty }: IdeaCanvasProps) {
  const updateIdea = useStore((s) => s.updateIdea);
  const groupIdeas = useStore((s) => s.groupIdeas);
  const units = useMemo(() => toUnits(ideas), [ideas]);
  const unitsRef = useRef(units);
  unitsRef.current = units;
  const viewRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef(new Map<string, HTMLDivElement>());
  const [size, setSize] = useState({ w: 390, h: 700 });
  const [cam, setCamState] = useState<Camera>(HOME);
  const camRef = useRef(cam);
  const [drag, setDrag] = useState<Drag | null>(null);
  /** Unit the dragged one will stack onto if let go now. */
  const [mergeKey, setMergeKey] = useState<string | null>(null);
  const [order, setOrder] = useState<string[]>([]);
  /** Fingers / mouse buttons down on the board, by pointer id (bg: started off any card). */
  const pointers = useRef(new Map<number, { x: number; y: number; bg: boolean }>());
  /** Cancels the card drag in progress, if any. */
  const dragAbort = useRef<(() => void) | null>(null);
  const gesture = useRef<{
    cam: Camera;
    mid: { x: number; y: number };
    dist: number;
  } | null>(null);

  const setCam = (next: Camera) => {
    const el = viewRef.current;
    const c = clampCamera(next, el?.clientWidth ?? size.w, el?.clientHeight ?? size.h);
    camRef.current = c;
    setCamState(c);
  };

  useLayoutEffect(() => {
    const el = viewRef.current;
    if (!el) return;
    const fit = () => {
      setSize({ w: el.clientWidth, h: el.clientHeight });
      const c = clampCamera(camRef.current, el.clientWidth, el.clientHeight);
      camRef.current = c;
      setCamState(c);
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Wheel: ctrl/⌘ (or a trackpad pinch) zooms at the cursor, otherwise pans.
  useEffect(() => {
    const el = viewRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const c = camRef.current;
      const box = el.getBoundingClientRect();
      if (e.ctrlKey || e.metaKey) {
        setCam(zoomAt(c, c.s * Math.exp(-e.deltaY * 0.01), e.clientX - box.left, e.clientY - box.top));
      } else {
        setCam({ ...c, x: c.x - e.deltaX, y: c.y - e.deltaY });
      }
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
    // setCam only reads refs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** The part of the board on screen, in board px (below the floating header). */
  const visible = () => {
    const c = camRef.current;
    return {
      x: -c.x / c.s,
      y: (CANVAS_TOP - c.y) / c.s,
      w: Math.min(size.w / c.s, 900),
      h: size.h / c.s,
    };
  };

  // Give every new card (or pile) a free spot once it has been measured.
  useLayoutEffect(() => {
    const tops = units.map((u) => u.top);
    if (!tops.some((i) => !i.pos)) return;
    const measure = (id: string) => {
      const el = cardRefs.current.get(id);
      return el ? { w: el.offsetWidth, h: el.offsetHeight } : null;
    };
    placeIdeas(tops, measure, visible()).forEach((pos, id) => {
      units.find((u) => u.top.id === id)?.members.forEach((m) => updateIdea(m.id, { pos }));
    });
    // Placed where the screen is now; moving the camera later must not re-place cards.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [units, updateIdea]);

  const sizeOf = (idea: Idea) => {
    const el = cardRefs.current.get(idea.id);
    return el ? { w: el.offsetWidth, h: el.offsetHeight } : estimateSize(idea);
  };

  const clampPos = (idea: Idea, x: number, y: number): Pick<CardPos, 'x' | 'y'> => {
    const { w, h } = sizeOf(idea);
    return {
      x: Math.round(Math.min(Math.max(WORLD.x, x), WORLD.x + WORLD.w - w)),
      y: Math.round(Math.min(Math.max(WORLD.y, y), WORLD.y + WORLD.h - h)),
    };
  };

  const bringToFront = (key: string) => setOrder((o) => [...o.filter((x) => x !== key), key]);

  /** The other card or pile under a screen point, by unit key. */
  const unitAt = (x: number, y: number, self: string) => {
    for (const el of document.elementsFromPoint(x, y)) {
      const key = el.closest('[data-unit]')?.getAttribute('data-unit');
      if (key && key !== self) return key;
    }
    return null;
  };

  /**
   * Stack `from` onto `to`: into its pile, or a new one. The dropped cards go on top and take
   * the stickers the pile shares, next to their own (a card dropped on HOOK gets HOOK too).
   */
  const merge = (from: Unit, to: Unit) => {
    const groupId = to.group ?? newId();
    const ids = [...(to.group ? [] : [to.top.id]), ...from.members.map((m) => m.id)];
    const pos = to.top.pos ?? from.top.pos!;
    const shared = sharedStickers(to.members);
    const dropped = from.members.map((m) => {
      if (shared.every((s) => m.stickers.includes(s))) return m;
      const stickers = sortStickers([...m.stickers, ...shared]);
      updateIdea(m.id, { stickers });
      return { ...m, stickers };
    });
    groupIdeas(ids, groupId, pos);
    bringToFront(`g:${groupId}`);
    onGrouped?.([...to.members, ...dropped]);
  };

  // ---------- Pan with one finger on the background, pinch with two anywhere ----------
  const startGesture = () => {
    const pts = [...pointers.current.values()];
    const [a, b] = pts;
    if (!a || (!b && !a.bg)) {
      gesture.current = null;
      return;
    }
    gesture.current = {
      cam: camRef.current,
      mid: b ? { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 } : a,
      dist: b ? Math.hypot(a.x - b.x, a.y - b.y) : 0,
    };
  };

  const local = (e: { clientX: number; clientY: number }) => {
    const box = viewRef.current!.getBoundingClientRect();
    return { x: e.clientX - box.left, y: e.clientY - box.top };
  };

  // Capture phase: every finger counts towards a pinch, also one that lands on a card.
  const onDownCapture = (e: ReactPointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('.zoom')) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const bg = !target.closest('[data-unit]');
    if (bg) e.currentTarget.setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, { ...local(e), bg });
    // A second finger turns a card drag into a pinch.
    if (pointers.current.size > 1) dragAbort.current?.();
    startGesture();
  };

  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const known = pointers.current.get(e.pointerId);
    if (!known) return;
    pointers.current.set(e.pointerId, { ...known, ...local(e) });
    const g = gesture.current;
    if (!g) return;
    const [a, b] = [...pointers.current.values()];
    if (b && g.dist > 0) {
      const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      const zoomed = zoomAt(g.cam, (g.cam.s * Math.hypot(a.x - b.x, a.y - b.y)) / g.dist, g.mid.x, g.mid.y);
      setCam({ ...zoomed, x: zoomed.x + mid.x - g.mid.x, y: zoomed.y + mid.y - g.mid.y });
    } else if (!b) {
      setCam({ ...g.cam, x: g.cam.x + a.x - g.mid.x, y: g.cam.y + a.y - g.mid.y });
    }
  };

  const onUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!pointers.current.delete(e.pointerId)) return;
    startGesture();
  };

  // ---------- Cards ----------
  const startDrag = (e: ReactPointerEvent<HTMLDivElement>, unit: Unit) => {
    const origin = unit.top.pos;
    if (e.button !== 0 || !origin || pointers.current.size > 1) return;
    const el = e.currentTarget;
    const start = { x: e.clientX, y: e.clientY, cam: camRef.current, pos: origin };
    let moved = false;
    let last = { x: start.pos.x, y: start.pos.y };
    let pointer = { x: e.clientX, y: e.clientY };
    let raf = 0;
    // Hovering over another card: once held long enough, letting go stacks them.
    let hover: string | null = null;
    let hold = 0;
    let armed: string | null = null;
    el.setPointerCapture(e.pointerId);

    const track = () => {
      const key = unitAt(pointer.x, pointer.y, unit.key);
      if (key === hover) return;
      hover = key;
      armed = null;
      setMergeKey(null);
      window.clearTimeout(hold);
      if (key) {
        hold = window.setTimeout(() => {
          armed = key;
          setMergeKey(key);
          navigator.vibrate?.(12);
        }, HOLD_MS);
      }
    };

    const place = () => {
      const c = camRef.current;
      // Card follows the finger in board px, also while the board auto-pans.
      const x = start.pos.x + (pointer.x - start.x) / c.s - (c.x - start.cam.x) / c.s;
      const y = start.pos.y + (pointer.y - start.y) / c.s - (c.y - start.cam.y) / c.s;
      last = clampPos(unit.top, x, y);
      setDrag({ key: unit.key, ...last });
    };

    // Near an edge, keep panning the board so a card can travel far.
    const autoPan = () => {
      const box = viewRef.current!.getBoundingClientRect();
      const dx = pointer.x < box.left + EDGE ? 10 : pointer.x > box.right - EDGE ? -10 : 0;
      const dy = pointer.y < box.top + EDGE ? 10 : pointer.y > box.bottom - EDGE ? -10 : 0;
      if (dx || dy) {
        const c = camRef.current;
        setCam({ ...c, x: c.x + dx, y: c.y + dy });
        place();
        track();
      }
      raf = requestAnimationFrame(autoPan);
    };

    const move = (ev: PointerEvent) => {
      pointer = { x: ev.clientX, y: ev.clientY };
      if (!moved && Math.hypot(ev.clientX - start.x, ev.clientY - start.y) < 6) return;
      if (!moved) {
        bringToFront(unit.key);
        raf = requestAnimationFrame(autoPan);
      }
      moved = true;
      place();
      track();
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(hold);
      setMergeKey(null);
      dragAbort.current = null;
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', end);
      el.removeEventListener('pointercancel', end);
    };
    const end = (ev: PointerEvent) => {
      stop();
      if (moved) {
        const target = armed && ev.type === 'pointerup' ? unitsRef.current.find((u) => u.key === armed) : undefined;
        if (target) merge(unit, target);
        else unit.members.forEach((m) => updateIdea(m.id, { pos: { ...(m.pos ?? start.pos), ...last } }));
        setDrag(null);
      } else if (ev.type === 'pointerup') {
        // A touch tap is followed by a click; swallow it, or it lands on the
        // sheet this tap opens and closes it again.
        const swallow = (c: MouseEvent) => {
          c.stopPropagation();
          c.preventDefault();
        };
        window.addEventListener('click', swallow, { capture: true, once: true });
        window.setTimeout(() => window.removeEventListener('click', swallow, { capture: true }), 500);
        if (unit.group) onTapGroup(unit.group);
        else onTap(unit.top);
      }
    };
    // Pinch started: drop the drag, the card goes back to where it was.
    dragAbort.current = () => {
      stop();
      if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
      setDrag(null);
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
  };

  const nudge = (unit: Unit, dx: number, dy: number) => {
    const pos = unit.top.pos;
    if (!pos) return;
    const next = clampPos(unit.top, pos.x + dx, pos.y + dy);
    unit.members.forEach((m) => updateIdea(m.id, { pos: { ...(m.pos ?? pos), ...next } }));
  };

  const zoomBy = (f: number) => setCam(zoomAt(cam, cam.s * f, size.w / 2, size.h / 2));
  const atHome = Math.abs(cam.s - 1) < 0.01 && Math.abs(cam.x) < 1 && Math.abs(cam.y) < 1;

  return (
    <div
      ref={viewRef}
      className="canvas canvas--world"
      style={{
        backgroundSize: `${DOT * cam.s}px ${DOT * cam.s}px`,
        backgroundPosition: `${cam.x}px ${cam.y}px`,
      }}
      onPointerDownCapture={onDownCapture}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
    >
      <div className="canvas__surface" style={{ transform: `translate(${cam.x}px, ${cam.y}px) scale(${cam.s})` }}>
        {units.map((unit) => {
          const { top } = unit;
          const live = drag?.key === unit.key ? drag : null;
          const pos = top.pos ?? { x: 16, y: CANVAS_TOP, r: 0 };
          const style = {
            left: live?.x ?? pos.x,
            top: live?.y ?? pos.y,
            zIndex: live ? 1000 : order.indexOf(unit.key) + 2,
            visibility: top.pos ? undefined : ('hidden' as const),
            transform: `rotate(${pos.r}deg)${live ? ' scale(1.04)' : ''}`,
          };
          const ref = (el: HTMLDivElement | null) => {
            if (el) cardRefs.current.set(top.id, el);
            else cardRefs.current.delete(top.id);
          };
          const highlighted = mergeKey === unit.key || dropTargetId === (unit.group ?? top.id);
          if (!unit.group) {
            return (
              <BoardCard
                key={unit.key}
                ref={ref}
                idea={top}
                initial={initial}
                unit={unit.key}
                lifted={Boolean(live)}
                dropTarget={highlighted}
                style={style}
                onPointerDown={(e) => startDrag(e, unit)}
                onActivate={() => onTap(top)}
                onNudge={(dx, dy) => nudge(unit, dx, dy)}
              />
            );
          }
          const sticker = groupSticker(unit.members);
          const label = groupLabel(unit.members);
          const below = unit.members.slice(-3, -1);
          return (
            <div
              key={unit.key}
              ref={ref}
              className="bpile"
              data-unit={unit.key}
              data-group-id={unit.group}
              role="button"
              tabIndex={0}
              aria-label={`กลุ่ม ${label} ${unit.members.length} ชิ้น`}
              aria-description="แตะเพื่อดูในกลุ่ม ลากหรือกดลูกศรเพื่อย้าย"
              style={style}
              onPointerDown={(e) => startDrag(e, unit)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onTapGroup(unit.group!);
                } else if (ARROWS[e.key]) {
                  e.preventDefault();
                  const step = e.shiftKey ? 40 : 10;
                  nudge(unit, ARROWS[e.key][0] * step, ARROWS[e.key][1] * step);
                }
              }}
            >
              {below.map((m, n) => (
                <div key={m.id} className={`bpile__under bpile__under--${below.length - n}`}>
                  <BoardCard decorative idea={m} initial={initial} />
                </div>
              ))}
              <BoardCard decorative idea={top} initial={initial} lifted={Boolean(live)} dropTarget={highlighted} />
              <span className={`bpile__tag ${sticker ? `tag--${sticker}` : 'bpile__tag--mixed'}`}>
                {label} · {unit.members.length}
              </span>
            </div>
          );
        })}
        {mergeKey &&
          (() => {
            const target = units.find((u) => u.key === mergeKey)?.top.pos;
            return target ? (
              <span className="bmerge" style={{ left: target.x, top: target.y - 34 }} aria-hidden="true">
                ปล่อยเพื่อรวมกลุ่ม
              </span>
            ) : null;
          })()}
      </div>

      {ideas.length === 0 && <div className="canvas__empty">{empty}</div>}

      {ideas.length > 0 && (
        <div className="zoom">
          <button type="button" className="zoom__btn" aria-label="ซูมออก" onClick={() => zoomBy(1 / 1.4)}>
            −
          </button>
          <button
            type="button"
            className="zoom__level"
            aria-label={atHome ? `ซูม ${Math.round(cam.s * 100)}%` : 'กลับไปจุดเริ่ม 100%'}
            onClick={() => setCam(HOME)}
          >
            {Math.round(cam.s * 100)}%
          </button>
          <button type="button" className="zoom__btn" aria-label="ซูมเข้า" onClick={() => zoomBy(1.4)}>
            +
          </button>
        </div>
      )}
    </div>
  );
}
