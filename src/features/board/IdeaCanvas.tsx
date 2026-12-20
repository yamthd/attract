import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import { useStore } from '../../store/store';
import type { CardPos, Idea } from '../../store/types';
import { BoardCard } from './BoardCard';
import { CANVAS_TOP, WORLD, estimateSize, placeIdeas } from './layout';

interface IdeaCanvasProps {
  ideas: Idea[];
  /** Letter on the user's note pills. */
  initial: string;
  /** Card a sticker is being dragged over. */
  dropTargetId?: string | null;
  /** Tap on a card (not a drag). */
  onTap: (idea: Idea) => void;
  empty: ReactNode;
}

interface Drag {
  id: string;
  x: number;
  y: number;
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
export function IdeaCanvas({ ideas, initial, dropTargetId, onTap, empty }: IdeaCanvasProps) {
  const updateIdea = useStore((s) => s.updateIdea);
  const viewRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef(new Map<string, HTMLDivElement>());
  const [size, setSize] = useState({ w: 390, h: 700 });
  const [cam, setCamState] = useState<Camera>(HOME);
  const camRef = useRef(cam);
  const [drag, setDrag] = useState<Drag | null>(null);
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

  // Give every new card a free spot once it has been measured.
  useLayoutEffect(() => {
    if (!ideas.some((i) => !i.pos)) return;
    const measure = (id: string) => {
      const el = cardRefs.current.get(id);
      return el ? { w: el.offsetWidth, h: el.offsetHeight } : null;
    };
    placeIdeas(ideas, measure, visible()).forEach((pos, id) => updateIdea(id, { pos }));
    // Placed where the screen is now; moving the camera later must not re-place cards.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ideas, updateIdea]);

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

  const bringToFront = (id: string) => setOrder((o) => [...o.filter((x) => x !== id), id]);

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
    const bg = !target.closest('[data-idea-id]');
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
  const startDrag = (e: ReactPointerEvent<HTMLDivElement>, idea: Idea) => {
    if (e.button !== 0 || !idea.pos || pointers.current.size > 1) return;
    const el = e.currentTarget;
    const start = { x: e.clientX, y: e.clientY, cam: camRef.current, pos: idea.pos };
    let moved = false;
    let last = { x: start.pos.x, y: start.pos.y };
    let pointer = { x: e.clientX, y: e.clientY };
    let raf = 0;
    el.setPointerCapture(e.pointerId);

    const place = () => {
      const c = camRef.current;
      // Card follows the finger in board px, also while the board auto-pans.
      const x = start.pos.x + (pointer.x - start.x) / c.s - (c.x - start.cam.x) / c.s;
      const y = start.pos.y + (pointer.y - start.y) / c.s - (c.y - start.cam.y) / c.s;
      last = clampPos(idea, x, y);
      setDrag({ id: idea.id, ...last });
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
      }
      raf = requestAnimationFrame(autoPan);
    };

    const move = (ev: PointerEvent) => {
      pointer = { x: ev.clientX, y: ev.clientY };
      if (!moved && Math.hypot(ev.clientX - start.x, ev.clientY - start.y) < 6) return;
      if (!moved) {
        bringToFront(idea.id);
        raf = requestAnimationFrame(autoPan);
      }
      moved = true;
      place();
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      dragAbort.current = null;
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', end);
      el.removeEventListener('pointercancel', end);
    };
    const end = (ev: PointerEvent) => {
      stop();
      if (moved) {
        updateIdea(idea.id, { pos: { ...start.pos, ...last } });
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
        onTap(idea);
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

  const nudge = (idea: Idea, dx: number, dy: number) => {
    if (!idea.pos) return;
    updateIdea(idea.id, { pos: { ...idea.pos, ...clampPos(idea, idea.pos.x + dx, idea.pos.y + dy) } });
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
        {ideas.map((idea) => {
          const live = drag?.id === idea.id ? drag : null;
          const pos = idea.pos ?? { x: 16, y: CANVAS_TOP, r: 0 };
          const z = drag?.id === idea.id ? 1000 : order.indexOf(idea.id) + 2;
          return (
            <BoardCard
              key={idea.id}
              ref={(el) => {
                if (el) cardRefs.current.set(idea.id, el);
                else cardRefs.current.delete(idea.id);
              }}
              idea={idea}
              initial={initial}
              lifted={Boolean(live)}
              dropTarget={dropTargetId === idea.id}
              style={{
                left: live?.x ?? pos.x,
                top: live?.y ?? pos.y,
                zIndex: z,
                visibility: idea.pos ? undefined : 'hidden',
                transform: `rotate(${pos.r}deg)${live ? ' scale(1.04)' : ''}`,
              }}
              onPointerDown={(e) => startDrag(e, idea)}
              onActivate={() => onTap(idea)}
              onNudge={(dx, dy) => nudge(idea, dx, dy)}
            />
          );
        })}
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
