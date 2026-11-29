import {
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import { useStore } from '../../store/store';
import type { CardPos, Idea } from '../../store/types';
import { BoardCard } from './BoardCard';
import { CANVAS_TOP, estimateSize, placeIdeas } from './layout';

interface IdeaCanvasProps {
  ideas: Idea[];
  /** Letter on the user's note pills. */
  initial: string;
  /** Room kept free at the bottom for the dock or the sticker drawer. */
  bottomSpace: number;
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

const EDGE = 64;

/**
 * The board (H1): cards pinned anywhere on a dotted canvas. Drag a card to move
 * it; where it lands is saved. New cards drop into the first free spot.
 */
export function IdeaCanvas({ ideas, initial, bottomSpace, dropTargetId, onTap, empty }: IdeaCanvasProps) {
  const updateIdea = useStore((s) => s.updateIdea);
  const scrollRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef(new Map<string, HTMLDivElement>());
  const [width, setWidth] = useState(390);
  const [viewHeight, setViewHeight] = useState(700);
  const [drag, setDrag] = useState<Drag | null>(null);
  const [order, setOrder] = useState<string[]>([]);

  useLayoutEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const fit = () => {
      setWidth(el.clientWidth);
      setViewHeight(el.clientHeight);
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Give every new card a free spot once it has been measured.
  useLayoutEffect(() => {
    if (!ideas.some((i) => !i.pos)) return;
    const measure = (id: string) => {
      const el = cardRefs.current.get(id);
      return el ? { w: el.offsetWidth, h: el.offsetHeight } : null;
    };
    placeIdeas(ideas, measure, width).forEach((pos, id) => updateIdea(id, { pos }));
  }, [ideas, width, updateIdea]);

  const sizeOf = (idea: Idea) => {
    const el = cardRefs.current.get(idea.id);
    return el ? { w: el.offsetWidth, h: el.offsetHeight } : estimateSize(idea);
  };

  const clampPos = (idea: Idea, x: number, y: number): Pick<CardPos, 'x' | 'y'> => {
    const { w } = sizeOf(idea);
    return {
      x: Math.round(Math.min(Math.max(-w / 3, x), Math.max(width, 0) - (w * 2) / 3)),
      y: Math.round(Math.max(CANVAS_TOP - 20, y)),
    };
  };

  const bringToFront = (id: string) => setOrder((o) => [...o.filter((x) => x !== id), id]);

  const startDrag = (e: ReactPointerEvent<HTMLDivElement>, idea: Idea) => {
    if (e.button !== 0 || !idea.pos) return;
    const el = e.currentTarget;
    const scroller = scrollRef.current!;
    const start = { x: e.clientX, y: e.clientY, scroll: scroller.scrollTop, pos: idea.pos };
    let moved = false;
    let last = { x: start.pos.x, y: start.pos.y };
    el.setPointerCapture(e.pointerId);

    const move = (ev: PointerEvent) => {
      const dx = ev.clientX - start.x;
      const dy = ev.clientY - start.y;
      if (!moved && Math.hypot(dx, dy) < 6) return;
      if (!moved) bringToFront(idea.id);
      moved = true;
      // Scroll when dragging near the top or bottom edge.
      const box = scroller.getBoundingClientRect();
      if (ev.clientY > box.bottom - EDGE) scroller.scrollTop += 12;
      else if (ev.clientY < box.top + EDGE) scroller.scrollTop -= 12;
      last = clampPos(idea, start.pos.x + dx, start.pos.y + dy + scroller.scrollTop - start.scroll);
      setDrag({ id: idea.id, ...last });
    };
    const end = (ev: PointerEvent) => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', end);
      el.removeEventListener('pointercancel', end);
      if (moved) {
        updateIdea(idea.id, { pos: { ...start.pos, ...last } });
        setDrag(null);
      } else if (ev.type === 'pointerup') {
        onTap(idea);
      }
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
  };

  const nudge = (idea: Idea, dx: number, dy: number) => {
    if (!idea.pos) return;
    updateIdea(idea.id, { pos: { ...idea.pos, ...clampPos(idea, idea.pos.x + dx, idea.pos.y + dy) } });
  };

  // The surface grows to fit the lowest and right-most card.
  let bottom = 0;
  let right = 0;
  for (const idea of ideas) {
    if (!idea.pos) continue;
    const size = sizeOf(idea);
    bottom = Math.max(bottom, idea.pos.y + size.h);
    right = Math.max(right, idea.pos.x + size.w);
  }
  const surfaceHeight = Math.max(viewHeight, bottom + bottomSpace + 40);
  const surfaceWidth = Math.max(width, right + 12);

  return (
    <div ref={scrollRef} className="canvas">
      <div className="canvas__surface" style={{ width: surfaceWidth, height: surfaceHeight }}>
        {ideas.length === 0 && <div className="canvas__empty">{empty}</div>}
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
    </div>
  );
}
