import { useState, type ReactNode } from 'react';
import { domainOf } from '../../lib/url';
import { STICKERS, type Idea, type Sticker } from '../../store/types';
import { stickerLabel } from '../../ui/stickers';
import { BoardCard } from './BoardCard';

type Kind = 'video' | 'image' | 'text';
type KindFilter = Kind | 'all';
type StickerFilter = Sticker | 'none' | null;

const videoHosts = ['tiktok', 'youtu'];

function kindOf(idea: Idea): Kind {
  if (idea.type === 'note') return 'text';
  if (idea.clip) return 'video';
  if (!idea.image && idea.url && videoHosts.some((h) => domainOf(idea.url!).includes(h))) return 'video';
  return 'image';
}

const kinds: { id: KindFilter; label: string }[] = [
  { id: 'all', label: 'ทั้งหมด' },
  { id: 'video', label: 'วิดีโอ' },
  { id: 'image', label: 'รูป' },
  { id: 'text', label: 'ข้อความ' },
];

// MUST first, as in the design; the rest in brief order.
const stickerOrder: Sticker[] = ['must', ...STICKERS.filter((s) => s !== 'must')];

// A slight, steady tilt keeps the tidy grid feeling like the same scrapbook.
const tilts = [-2, 2, 1.5, -2];

interface TidyViewProps {
  ideas: Idea[];
  initial: string;
  /** Room kept free at the bottom for the dock and the filter panel. */
  bottomSpace: number;
  /** Card a sticker is being dragged over. */
  dropTargetId?: string | null;
  onTap: (idea: Idea) => void;
  /** Hide the filter panel (while the sticker drawer is open). */
  hideFilters?: boolean;
  empty: ReactNode;
}

/**
 * H2 · มุมมองรวม: every card on the board laid out in a tidy two-column grid,
 * with type and sticker filters. The scrapbook positions are left untouched,
 * so switching back shows the board exactly as it was.
 */
export function TidyView({ ideas, initial, bottomSpace, dropTargetId, onTap, hideFilters, empty }: TidyViewProps) {
  const [kind, setKind] = useState<KindFilter>('all');
  const [sticker, setSticker] = useState<StickerFilter>(null);

  const kindCount = (k: Kind) => ideas.filter((i) => kindOf(i) === k).length;
  const hasSticker = (i: Idea, s: Sticker | 'none') =>
    s === 'none' ? i.stickers.length === 0 : i.stickers.includes(s);
  const stickerCount = (s: Sticker | 'none') => ideas.filter((i) => hasSticker(i, s)).length;

  const shown = ideas
    .filter((i) => kind === 'all' || kindOf(i) === kind)
    .filter((i) => !sticker || hasSticker(i, sticker))
    .sort((a, b) => (a.pos?.y ?? 0) - (b.pos?.y ?? 0) || (a.pos?.x ?? 0) - (b.pos?.x ?? 0));
  const hidden = ideas.length - shown.length;
  const filtered = kind !== 'all' || sticker !== null;
  const clear = () => {
    setKind('all');
    setSticker(null);
  };

  return (
    <>
      <div className="canvas tidy" style={{ paddingBottom: bottomSpace }}>
        {ideas.length === 0 ? (
          <div className="tidy__empty">{empty}</div>
        ) : (
          <>
            <div className="tidy__grid">
              {shown.map((idea, n) => (
                <div key={idea.id} className="tidy__cell" onClick={() => onTap(idea)}>
                  <BoardCard
                    idea={idea}
                    initial={initial}
                    dropTarget={dropTargetId === idea.id}
                    style={{ transform: `rotate(${tilts[n % tilts.length]}deg)` }}
                    onPointerDown={() => {}}
                    onActivate={() => onTap(idea)}
                    onNudge={() => {}}
                  />
                </div>
              ))}
            </div>
            {filtered && (
              <button type="button" className="tidy__hidden" onClick={clear}>
                {hidden > 0 ? `ซ่อนอีก ${hidden} ชิ้น · ` : ''}ล้าง filter ×
              </button>
            )}
          </>
        )}
      </div>

      {!hideFilters && ideas.length > 0 && (
        <div className="tidy__filters" role="group" aria-label="กรองการ์ด">
          <div className="tidy__row">
            <span className="tidy__label">ประเภท</span>
            {kinds.map((k) => (
              <button
                key={k.id}
                type="button"
                className={`tidy__chip ${kind === k.id ? 'tidy__chip--on' : ''}`}
                aria-pressed={kind === k.id}
                onClick={() => setKind(k.id)}
              >
                {k.label}
                {k.id !== 'all' && ` ${kindCount(k.id)}`}
              </button>
            ))}
          </div>
          <div className="tidy__row">
            <span className="tidy__label">สติกเกอร์</span>
            {stickerOrder.map((s) => (
              <button
                key={s}
                type="button"
                className={`tidy__stk tag--${s} ${sticker === s ? 'tidy__stk--on' : ''}`}
                aria-pressed={sticker === s}
                onClick={() => setSticker(sticker === s ? null : s)}
              >
                {stickerLabel[s]} <b>{stickerCount(s)}</b>
              </button>
            ))}
            <button
              type="button"
              className={`tidy__stk tidy__stk--none ${sticker === 'none' ? 'tidy__stk--on' : ''}`}
              aria-pressed={sticker === 'none'}
              onClick={() => setSticker(sticker === 'none' ? null : 'none')}
            >
              ยังไม่แปะ <b>{stickerCount('none')}</b>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
