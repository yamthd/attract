import { useRef, type PointerEvent } from 'react';
import { STICKERS, type Sticker } from '../../store/types';
import { Icon } from '../../ui/Icon';
import { stickerLabel, stickerMeaning, stickerShort, stickerTextColor } from '../../ui/stickers';

// Scattered over the tray, as if dropped there by hand.
const tilt: Record<Sticker, number> = {
  title: -5,
  hook: 3,
  point: -2,
  insert: 4,
  text: -4,
  outro: 2,
  cta: -3,
  sound: 5,
  must: -2,
  ref: 3,
  note: -4,
};

interface StickerDrawerProps {
  counts: Record<Sticker | 'none', number>;
  /** Sticker picked by tapping; tapping cards then sticks it on. */
  armed: Sticker | null;
  onArm: (sticker: Sticker | null) => void;
  onDragStart: (sticker: Sticker, e: PointerEvent<HTMLButtonElement>) => void;
  /** Closes the drawer and leaves sticker mode. */
  onClose: () => void;
  /** Folded down to just the handle + title, leaving the board free. */
  collapsed: boolean;
  onCollapsedChange: (collapsed: boolean) => void;
}

/** H1s / H5 · ลิ้นชักสติกเกอร์: drag a sticker out onto a card (or tap one, then tap cards). */
export function StickerDrawer({
  counts,
  armed,
  onArm,
  onDragStart,
  onClose,
  collapsed,
  onCollapsedChange: setCollapsed,
}: StickerDrawerProps) {
  // Tap the handle (or swipe it down / up) to fold the drawer out of the way of the board.
  const swipe = useRef<{ y: number; moved: boolean } | null>(null);

  const onGrabDown = (e: PointerEvent<HTMLButtonElement>) => {
    swipe.current = { y: e.clientY, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onGrabMove = (e: PointerEvent<HTMLButtonElement>) => {
    const s = swipe.current;
    if (!s || s.moved) return;
    const dy = e.clientY - s.y;
    if (Math.abs(dy) > 24) {
      s.moved = true;
      setCollapsed(dy > 0);
    }
  };
  const onGrabUp = () => {
    const s = swipe.current;
    swipe.current = null;
    if (s && !s.moved) setCollapsed(!collapsed);
  };

  return (
    <section className={`drawer ${collapsed ? 'drawer--collapsed' : ''}`} aria-label="ลิ้นชักสติกเกอร์">
      <button
        type="button"
        className="drawer__grab"
        aria-expanded={!collapsed}
        aria-label={collapsed ? 'เปิดลิ้นชักสติกเกอร์' : 'พับลิ้นชักสติกเกอร์ลง'}
        onPointerDown={onGrabDown}
        onPointerMove={onGrabMove}
        onPointerUp={onGrabUp}
        onPointerCancel={() => (swipe.current = null)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setCollapsed(!collapsed);
          }
        }}
      >
        <span className="drawer__handle" aria-hidden="true" />
        <span className="drawer__head">
          <b>ลิ้นชักสติกเกอร์</b>
          <span className="muted">{collapsed ? 'แตะเพื่อเปิด' : armed ? 'แตะการ์ดที่จะแปะ' : 'ลากออกไปแปะ'}</span>
        </span>
      </button>
      <button type="button" className="drawer__close" aria-label="ปิดลิ้นชักสติกเกอร์" onClick={onClose}>
        <Icon name="close" size={14} strokeWidth={2.4} />
      </button>
      <div className="drawer__body" inert={collapsed}>
        <div className="drawer__tray">
          {STICKERS.map((s) => (
            <button
              key={s}
              type="button"
              className={`stk stk--${s} ${armed === s ? 'stk--armed' : ''}`}
              style={{ transform: `rotate(${tilt[s]}deg)` }}
              title={stickerMeaning[s]}
              aria-pressed={armed === s}
              aria-label={`สติกเกอร์ ${stickerLabel[s]} (ลากไปวางบนการ์ด หรือแตะแล้วแตะการ์ด)`}
              onPointerDown={(e) => onDragStart(s, e)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onArm(armed === s ? null : s);
                }
              }}
            >
              {stickerLabel[s]}
            </button>
          ))}
          <span className="drawer__hint">ปล่อยบนการ์ด = แปะชิ้นนั้น · แปะซ้ำ = เอาออก</span>
        </div>
        <div className="drawer__foot">
          <span className="muted drawer__counts">
            ในบอร์ดนี้
            {STICKERS.filter((s) => counts[s] > 0).map((s) => (
              <span key={s}>
                {' · '}
                <b style={{ color: stickerTextColor(s) }}>
                  {stickerShort[s]} {counts[s]}
                </b>
              </span>
            ))}
            {STICKERS.every((s) => counts[s] === 0) && ' · ยังไม่มีสติกเกอร์'}
          </span>
        </div>
      </div>
    </section>
  );
}
