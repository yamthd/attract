import type { PointerEvent } from 'react';
import { STICKERS, type Sticker } from '../../store/types';
import { Button } from '../../ui/Button';

const pieces: Record<Sticker, { text: string; left: number; top: number; r: number }> = {
  hook: { text: 'HOOK', left: 12, top: 14, r: -6 },
  highlight: { text: 'HIGHLIGHT', left: 112, top: 12, r: 4 },
  must: { text: 'MUST HAVE', left: 232, top: 16, r: -3 },
};

interface StickerDrawerProps {
  counts: Record<Sticker | 'none', number>;
  /** Sticker picked by tapping; tapping cards then sticks it on. */
  armed: Sticker | null;
  onArm: (sticker: Sticker | null) => void;
  onDragStart: (sticker: Sticker, e: PointerEvent<HTMLButtonElement>) => void;
  /** "Make a brief from this EP", when the board can have one. */
  onBrief?: () => void;
  briefLabel?: string;
}

/** H1s / H5 · ลิ้นชักสติกเกอร์: drag a sticker out onto a card (or tap one, then tap cards). */
export function StickerDrawer({
  counts,
  armed,
  onArm,
  onDragStart,
  onBrief,
  briefLabel,
}: StickerDrawerProps) {
  return (
    <section className="drawer" aria-label="ลิ้นชักสติกเกอร์">
      <span className="drawer__handle" aria-hidden="true" />
      <div className="drawer__head">
        <b>ลิ้นชักสติกเกอร์</b>
        <span className="muted">{armed ? 'แตะการ์ดที่จะแปะ' : 'ลากออกไปแปะ'}</span>
      </div>
      <div className="drawer__tray">
        {STICKERS.map((s) => (
          <button
            key={s}
            type="button"
            className={`stk stk--${s} ${armed === s ? 'stk--armed' : ''}`}
            style={{
              left: pieces[s].left,
              top: pieces[s].top,
              transform: `rotate(${pieces[s].r}deg)`,
            }}
            aria-pressed={armed === s}
            aria-label={`สติกเกอร์ ${pieces[s].text} (ลากไปวางบนการ์ด หรือแตะแล้วแตะการ์ด)`}
            onPointerDown={(e) => onDragStart(s, e)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onArm(armed === s ? null : s);
              }
            }}
          >
            {pieces[s].text}
          </button>
        ))}
        <span className="drawer__hint">ปล่อยบนการ์ด = แปะชิ้นนั้น · บนกรอบกลุ่ม = ทั้งกลุ่ม · แปะซ้ำ = เอาออก</span>
      </div>
      <div className="drawer__foot">
        <span className="muted drawer__counts">
          ในบอร์ดนี้ · <b className="drawer__c--hook">HOOK {counts.hook}</b> ·{' '}
          <b className="drawer__c--must">MUST {counts.must}</b> ·{' '}
          <b className="drawer__c--highlight">HIGH {counts.highlight}</b>
        </span>
      </div>
      {onBrief && (
        <Button variant="lime" block onClick={onBrief}>
          {briefLabel ?? 'ทำบรีฟจาก EP นี้'}
        </Button>
      )}
    </section>
  );
}
