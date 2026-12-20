import {
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import { stickersByIdea } from '../../store/groups';
import { useStore, type GroupSnapshot } from '../../store/store';
import type { CardPos, Group, Idea, Sticker } from '../../store/types';
import { Icon } from '../../ui/Icon';
import { stickerLabel } from '../../ui/stickers';
import { BoardCard } from './BoardCard';
import { GROUP_OVERLAP, STACK, bounds, contains, frameAround, overlapRatio } from './groupLayout';
import { CANVAS_TOP, estimateSize, placeIdeas, type Rect } from './layout';

interface IdeaCanvasProps {
  ideas: Idea[];
  /** Every group in the store; the canvas shows the ones its ideas belong to. */
  groups: Group[];
  /** Letter on the user's note pills. */
  initial: string;
  /** Room kept free at the bottom for the dock or the sticker drawer. */
  bottomSpace: number;
  /** Card a sticker is being dragged over. */
  dropTargetId?: string | null;
  /** Group frame a sticker is being dragged over. */
  dropGroupId?: string | null;
  /** Tap on a card (not a drag). */
  onTap: (idea: Idea) => void;
  /** Tap on a group frame or stack. Return true if it was used (e.g. to stick a sticker). */
  onGroupTap: (groupId: string) => boolean;
  onGroupMenu: (groupId: string) => void;
  /** A card joined or left a group: what to tell the user, and how to undo it. */
  onGroupChange: (message: string, undo: GroupSnapshot) => void;
  empty: ReactNode;
}

interface Drag {
  id: string;
  x: number;
  y: number;
}

/** What a dragged card would join if dropped now (H6a / H6c). */
type Target = { kind: 'card'; id: string } | { kind: 'group'; id: string };

interface GroupDrag {
  id: string;
  dx: number;
  dy: number;
}

const EDGE = 64;
const labels = (list: Sticker[]) => list.map((s) => stickerLabel[s]).join(' + ');

/**
 * The board (H1): cards pinned anywhere on a dotted canvas. Drag a card to move
 * it; where it lands is saved. New cards drop into the first free spot.
 * Dragging a card onto another one groups them (H6); a group's stickers count
 * for all its cards.
 */
export function IdeaCanvas({
  ideas,
  groups,
  initial,
  bottomSpace,
  dropTargetId,
  dropGroupId,
  onTap,
  onGroupTap,
  onGroupMenu,
  onGroupChange,
  empty,
}: IdeaCanvasProps) {
  const updateIdea = useStore((s) => s.updateIdea);
  const groupWith = useStore((s) => s.groupWith);
  const leaveGroup = useStore((s) => s.leaveGroup);
  const moveGroup = useStore((s) => s.moveGroup);
  const setGroupCollapsed = useStore((s) => s.setGroupCollapsed);
  const scrollRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef(new Map<string, HTMLDivElement>());
  const [width, setWidth] = useState(390);
  const [viewHeight, setViewHeight] = useState(700);
  const [drag, setDrag] = useState<Drag | null>(null);
  const [target, setTarget] = useState<Target | null>(null);
  const [leaving, setLeaving] = useState(false);
  const [groupDrag, setGroupDrag] = useState<GroupDrag | null>(null);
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

  const groupById = new Map(groups.map((g) => [g.id, g]));
  const members = new Map<string, Idea[]>();
  for (const idea of ideas) {
    if (!idea.groupId || !idea.pos || !groupById.has(idea.groupId)) continue;
    members.set(idea.groupId, [...(members.get(idea.groupId) ?? []), idea]);
  }
  const stickers = stickersByIdea(ideas, groups);
  const groupTags = (id: string) => {
    const first = members.get(id)?.[0];
    return first ? (stickers.get(first.id) ?? []) : [];
  };
  const isFolded = (idea: Idea) => Boolean(idea.groupId && groupById.get(idea.groupId)?.collapsed);

  const sizeOf = (idea: Idea) => {
    const el = cardRefs.current.get(idea.id);
    return el ? { w: el.offsetWidth, h: el.offsetHeight } : estimateSize(idea);
  };

  /** Where a card is now, following a drag in progress. */
  const livePos = (idea: Idea): Pick<CardPos, 'x' | 'y'> | null => {
    if (drag?.id === idea.id) return drag;
    if (!idea.pos) return null;
    if (groupDrag && idea.groupId === groupDrag.id) {
      return { x: idea.pos.x + groupDrag.dx, y: idea.pos.y + groupDrag.dy };
    }
    return idea.pos;
  };
  const rectOf = (idea: Idea, at = livePos(idea)): Rect | null => (at ? { ...at, ...sizeOf(idea) } : null);
  const rectsOf = (list: Idea[]) => list.map((i) => rectOf(i)).filter((r): r is Rect => Boolean(r));

  /** The frame (or folded stack) of each group, where it is drawn now. */
  const frames = new Map<string, Rect>();
  members.forEach((all, id) => {
    // A card being dragged out no longer stretches its group's frame.
    const list = leaving ? all.filter((m) => m.id !== drag?.id) : all;
    if (all.length < 2) return;
    if (groupById.get(id)?.collapsed) {
      const b = bounds(rectsOf(list));
      if (b) frames.set(id, { x: b.x, y: b.y, ...STACK });
      return;
    }
    const f = frameAround(rectsOf(list));
    if (f) frames.set(id, f);
  });

  const clampPos = (idea: Idea, x: number, y: number): Pick<CardPos, 'x' | 'y'> => {
    const { w } = sizeOf(idea);
    return {
      x: Math.round(Math.min(Math.max(-w / 3, x), Math.max(width, 0) - (w * 2) / 3)),
      y: Math.round(Math.max(CANVAS_TOP - 20, y)),
    };
  };

  const bringToFront = (id: string) => setOrder((o) => [...o.filter((x) => x !== id), id]);

  /** What `idea`, dragged to `at`, would join, and whether it is out of its own group. */
  const dropInfo = (idea: Idea, at: Pick<CardPos, 'x' | 'y'>) => {
    const rect = { ...at, ...sizeOf(idea) };
    const cx = rect.x + rect.w / 2;
    const cy = rect.y + rect.h / 2;
    const own = idea.groupId;
    let out = false;
    if (own) {
      const others = (members.get(own) ?? []).filter((m) => m.id !== idea.id);
      const ownFrame = frameAround(others.map((m) => ({ ...m.pos!, ...sizeOf(m) })));
      out = !ownFrame || !contains(ownFrame, cx, cy);
    }
    for (const [id, frame] of frames) {
      if (id !== own && contains(frame, cx, cy)) return { target: { kind: 'group', id } as Target, out };
    }
    let best: Idea | null = null;
    let bestRatio = GROUP_OVERLAP;
    for (const other of ideas) {
      if (other.id === idea.id || !other.pos || isFolded(other)) continue;
      if (own && other.groupId === own) continue;
      const ratio = overlapRatio(rect, { ...other.pos, ...sizeOf(other) });
      if (ratio >= bestRatio) {
        best = other;
        bestRatio = ratio;
      }
    }
    if (!best) return { target: null, out };
    const t: Target = best.groupId ? { kind: 'group', id: best.groupId } : { kind: 'card', id: best.id };
    return { target: t, out };
  };

  /** Ideas and groups as they are now, to put back with เลิกทำ. */
  const snapshot = (ids: string[]): GroupSnapshot => {
    const s = useStore.getState();
    const touched = new Set(s.ideas.filter((i) => ids.includes(i.id)).map((i) => i.groupId));
    return {
      ideas: s.ideas.filter((i) => ids.includes(i.id) || (i.groupId && touched.has(i.groupId))),
      groups: s.groups,
    };
  };

  const finishDrop = (idea: Idea, pos: CardPos, t: Target | null, out: boolean) => {
    if (t) {
      const memberId = t.kind === 'card' ? t.id : members.get(t.id)?.[0]?.id;
      if (!memberId) return updateIdea(idea.id, { pos });
      const before = snapshot([idea.id, memberId]);
      const hadTags = t.kind === 'group' ? groupTags(t.id) : [];
      groupWith(idea.id, memberId, pos);
      const after = useStore.getState();
      const groupId = after.ideas.find((i) => i.id === idea.id)?.groupId;
      const list = after.ideas.filter((i) => i.groupId === groupId);
      const tags = stickersByIdea(list, after.groups).get(idea.id) ?? [];
      if (t.kind === 'card') {
        onGroupChange(`รวม ${list.length} ชิ้นแล้ว${tags.length ? ` · ทั้งกลุ่มเป็น ${labels(tags)}` : ''}`, before);
      } else {
        const added = tags.filter((s) => !hadTags.includes(s));
        onGroupChange(
          `เพิ่มเข้ากลุ่มแล้ว · ${list.length} ชิ้น${added.length ? ` · กลุ่มได้ ${labels(added)} ด้วย` : ''}`,
          before,
        );
      }
      navigator.vibrate?.(12);
      return;
    }
    if (idea.groupId && out) {
      const before = snapshot([idea.id]);
      const left = (members.get(idea.groupId)?.length ?? 1) - 1;
      leaveGroup(idea.id, pos);
      onGroupChange(left < 2 ? 'เอาออกจากกลุ่มแล้ว · กลุ่มสลาย' : 'เอาออกจากกลุ่มแล้ว', before);
      return;
    }
    updateIdea(idea.id, { pos });
  };

  const startDrag = (e: ReactPointerEvent<HTMLDivElement>, idea: Idea) => {
    if (e.button !== 0 || !idea.pos) return;
    const el = e.currentTarget;
    const scroller = scrollRef.current!;
    const start = { x: e.clientX, y: e.clientY, scroll: scroller.scrollTop, pos: idea.pos };
    let moved = false;
    let last = { x: start.pos.x, y: start.pos.y };
    let info: ReturnType<typeof dropInfo> = { target: null, out: false };
    let hotKey = '';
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
      info = dropInfo(idea, last);
      const key = info.target ? `${info.target.kind}:${info.target.id}` : '';
      // A light buzz when the card comes within reach of a group (H6a).
      if (key && key !== hotKey) navigator.vibrate?.(8);
      hotKey = key;
      setDrag({ id: idea.id, ...last });
      setTarget(info.target);
      setLeaving(info.out);
    };
    const end = (ev: PointerEvent) => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', end);
      el.removeEventListener('pointercancel', end);
      setTarget(null);
      setLeaving(false);
      if (moved) {
        const pos = { ...start.pos, ...last };
        if (ev.type === 'pointerup') finishDrop(idea, pos, info.target, info.out);
        else updateIdea(idea.id, { pos: start.pos });
        setDrag(null);
      } else if (ev.type === 'pointerup') {
        onTap(idea);
      }
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
  };

  /** Drag a group by its frame or stack to move all its cards; a tap calls `onTapGroup`. */
  const startGroupDrag = (e: ReactPointerEvent<HTMLElement>, groupId: string, onTapGroup: () => void) => {
    if (e.button !== 0 || (e.target as Element).closest('.bgroup__tools')) return;
    const el = e.currentTarget;
    const scroller = scrollRef.current!;
    const start = { x: e.clientX, y: e.clientY, scroll: scroller.scrollTop };
    const topY = Math.min(...(members.get(groupId) ?? []).map((m) => m.pos?.y ?? CANVAS_TOP));
    let moved = false;
    let offset = { dx: 0, dy: 0 };
    el.setPointerCapture(e.pointerId);
    const move = (ev: PointerEvent) => {
      const dx = ev.clientX - start.x;
      const dy = ev.clientY - start.y + scroller.scrollTop - start.scroll;
      if (!moved && Math.hypot(dx, dy) < 6) return;
      moved = true;
      const box = scroller.getBoundingClientRect();
      if (ev.clientY > box.bottom - EDGE) scroller.scrollTop += 12;
      else if (ev.clientY < box.top + EDGE) scroller.scrollTop -= 12;
      offset = { dx: Math.round(dx), dy: Math.round(Math.max(dy, CANVAS_TOP + 24 - topY)) };
      setGroupDrag({ id: groupId, ...offset });
    };
    const end = (ev: PointerEvent) => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', end);
      el.removeEventListener('pointercancel', end);
      if (moved && ev.type === 'pointerup') moveGroup(groupId, offset.dx, offset.dy);
      else if (!moved && ev.type === 'pointerup') onTapGroup();
      setGroupDrag(null);
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
  };

  const nudge = (idea: Idea, dx: number, dy: number) => {
    if (!idea.pos) return;
    updateIdea(idea.id, {
      pos: { ...idea.pos, ...clampPos(idea, idea.pos.x + dx, idea.pos.y + dy) },
    });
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

  // The dashed "release to group" frame and its hint while a card is dragged (H6a / H6c).
  const dragged = drag ? ideas.find((i) => i.id === drag.id) : undefined;
  const draggedTags = dragged ? (stickers.get(dragged.id) ?? []) : [];
  let preview: { frame: Rect; hint: string; below: boolean; pending: Sticker[] } | null = null;
  if (dragged && target?.kind === 'card') {
    const other = ideas.find((i) => i.id === target.id);
    const otherTags = other ? (stickers.get(other.id) ?? []) : [];
    const frame = other && frameAround(rectsOf([other, dragged]));
    const tags = [...new Set([...otherTags, ...draggedTags])];
    if (frame) {
      preview = {
        frame,
        hint: `ปล่อยเพื่อรวมกลุ่ม${tags.length ? ` · ทั้งกลุ่มเป็น ${labels(tags)}` : ''}`,
        below: false,
        pending: [],
      };
    }
  } else if (dragged && target?.kind === 'group') {
    const frame = frames.get(target.id);
    const pending = draggedTags.filter((s) => !groupTags(target.id).includes(s));
    if (frame) {
      preview = {
        frame,
        hint: pending.length ? `ปล่อยเพื่อเพิ่ม · กลุ่มจะได้ ${labels(pending)} ด้วย` : 'ปล่อยเพื่อเพิ่มเข้ากลุ่ม',
        below: true,
        pending,
      };
    }
  }

  return (
    <div ref={scrollRef} className="canvas">
      <div className="canvas__surface" style={{ width: surfaceWidth, height: surfaceHeight }}>
        {ideas.length === 0 && <div className="canvas__empty">{empty}</div>}

        {[...frames].map(([id, frame]) => {
          const group = groupById.get(id)!;
          const list = members.get(id) ?? [];
          const tags = groupTags(id);
          const hot = target?.kind === 'group' && target.id === id;
          const drop = dropGroupId === id;
          const name = `กลุ่ม${tags.length ? ` ${labels(tags)}` : ''} ${list.length} ชิ้น`;
          const moving = groupDrag?.id === id;
          if (group.collapsed) {
            return (
              <button
                key={id}
                type="button"
                data-group-id={id}
                className={`bstack ${hot || drop ? 'bstack--hot' : ''} ${moving ? 'bstack--lifted' : ''}`}
                style={{ left: frame.x, top: frame.y }}
                aria-label={`${name} แตะเพื่อกาง`}
                onPointerDown={(e) =>
                  startGroupDrag(e, id, () => onGroupTap(id) || setGroupCollapsed(id, false))
                }
                onClick={(e) => {
                  // Keyboard only: pointer taps are handled above.
                  if (e.detail === 0 && !onGroupTap(id)) setGroupCollapsed(id, false);
                }}
              >
                <span className="bstack__cards" aria-hidden="true">
                  {list.slice(0, 3).map((m, n) => (
                    <span key={m.id} className={`bstack__card bstack__card--${n}`}>
                      {m.image && <img src={m.image} alt="" draggable={false} />}
                    </span>
                  ))}
                  <span className="bstack__count">{list.length}</span>
                </span>
                {tags.length > 0 && (
                  <span className="bstack__tags" aria-hidden="true">
                    {tags.map((s) => (
                      <span key={s} className={`gstk gstk--${s}`}>
                        {stickerLabel[s]}
                      </span>
                    ))}
                  </span>
                )}
              </button>
            );
          }
          return (
            <div
              key={id}
              data-group-id={id}
              className={`bgroup ${hot || drop ? 'bgroup--hot' : ''} ${moving ? 'bgroup--lifted' : ''}`}
              style={{ left: frame.x, top: frame.y, width: frame.w, height: frame.h }}
              role="group"
              aria-label={name}
              onPointerDown={(e) => startGroupDrag(e, id, () => onGroupTap(id))}
            >
              <span className="bgroup__tags">
                {tags.map((s, n) => (
                  <span
                    key={s}
                    className={`gstk gstk--${s}`}
                    style={{ transform: `rotate(${n % 2 ? 3 : -5}deg)` }}
                  >
                    {stickerLabel[s]}
                  </span>
                ))}
                {hot &&
                  preview?.pending.map((s) => (
                    <span key={s} className={`gstk gstk--${s} gstk--pending`}>
                      + {stickerLabel[s]}
                    </span>
                  ))}
              </span>
              <span className="bgroup__tools">
                <span className="bgroup__count">{list.length} ชิ้น</span>
                <button
                  type="button"
                  className="bgroup__btn"
                  aria-label="หุบกลุ่ม"
                  onClick={() => setGroupCollapsed(id, true)}
                >
                  <Icon name="up" size={14} strokeWidth={2.2} />
                </button>
                <button
                  type="button"
                  className="bgroup__btn"
                  aria-label="ตัวเลือกกลุ่ม"
                  onClick={() => onGroupMenu(id)}
                >
                  <Icon name="more" size={16} />
                </button>
              </span>
            </div>
          );
        })}

        {preview && target?.kind === 'card' && (
          <div
            className="bgroup bgroup--hot bgroup--preview"
            style={{
              left: preview.frame.x,
              top: preview.frame.y,
              width: preview.frame.w,
              height: preview.frame.h,
            }}
            aria-hidden="true"
          />
        )}
        {preview && (
          <span
            className="bgroup__hint"
            style={{
              left: preview.frame.x + 14,
              top: preview.below ? preview.frame.y + preview.frame.h - 26 : preview.frame.y - 20,
            }}
            role="status"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" />
            </svg>
            {preview.hint}
          </span>
        )}
        {!preview && dragged && leaving && (
          <span
            className="bgroup__hint bgroup__hint--out"
            style={{ left: drag!.x, top: drag!.y - 44 }}
            role="status"
          >
            ปล่อยเพื่อเอาออกจากกลุ่ม
          </span>
        )}
        {dragged?.pos && preview && (
          <div
            className="bghost"
            style={{
              left: dragged.pos.x,
              top: dragged.pos.y,
              width: sizeOf(dragged).w,
              height: sizeOf(dragged).h,
              transform: `rotate(${dragged.pos.r}deg)`,
            }}
            aria-hidden="true"
          >
            <span>ตำแหน่งเดิม</span>
          </div>
        )}

        {ideas.map((idea) => {
          if (isFolded(idea) && (members.get(idea.groupId!)?.length ?? 0) >= 2) return null;
          const live = drag?.id === idea.id ? drag : null;
          const pos = idea.pos ?? { x: 16, y: CANVAS_TOP, r: 0 };
          const at = livePos(idea) ?? pos;
          const z = live ? 1000 : order.indexOf(idea.id) + 2;
          const grouped = Boolean(idea.groupId && frames.has(idea.groupId));
          return (
            <BoardCard
              key={idea.id}
              ref={(el) => {
                if (el) cardRefs.current.set(idea.id, el);
                else cardRefs.current.delete(idea.id);
              }}
              idea={idea}
              initial={initial}
              stickers={stickers.get(idea.id) ?? []}
              inGroup={grouped}
              lifted={Boolean(live)}
              dropTarget={dropTargetId === idea.id || (target?.kind === 'card' && target.id === idea.id)}
              style={{
                left: at.x,
                top: at.y,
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
