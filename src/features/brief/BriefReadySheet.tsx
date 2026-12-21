import { useNavigate } from 'react-router-dom';
import { countStickers, useStore } from '../../store/store';
import { STICKERS } from '../../store/types';
import { Button } from '../../ui/Button';
import { Sheet } from '../../ui/Sheet';
import { StickerTag } from '../../ui/Sticker';
import './brief.css';

interface BriefReadySheetProps {
  open: boolean;
  onClose: () => void;
  projectId: string;
  boardId: string;
}

/** A1 · ไอเดียครบแล้ว?: what the board holds by sticker, then on to setting up the brief. */
export function BriefReadySheet({ open, onClose, projectId, boardId }: BriefReadySheetProps) {
  const allIdeas = useStore((s) => s.ideas);
  const ideas = allIdeas.filter((i) => i.boardId === boardId);
  const navigate = useNavigate();
  const counts = countStickers(ideas);
  const stickered = ideas.length - counts.none;
  // The template's own slots always show (an empty one is a gap to fill later); the extras only when used.
  const shown = STICKERS.filter((s) => counts[s] > 0 || ['title', 'hook', 'point', 'outro', 'cta'].includes(s));

  return (
    <Sheet
      open={open}
      onClose={onClose}
      eyebrow={`บอร์ด ${ideas.length} ชิ้น`}
      title="ไอเดียครบแล้ว?"
      footer={
        <Button
          variant="lime"
          block
          onClick={() => {
            onClose();
            navigate(`/brief/new?project=${projectId}&boards=${boardId}`);
          }}
        >
          ทำบรีฟจากไอเดียนี้ ›
        </Button>
      }
    >
      <p className="muted bnote-line">ระบบใส่ของลงเทมเพลตให้ตามสติกเกอร์ ช่องไหนบอร์ดยังไม่มี จะเว้นไว้ให้เติมเอง</p>
      <section className="card bk">
        <div className="bk__head">
          <b>ของในบอร์ด ตามสติกเกอร์</b>
          <span className="muted sm">
            {stickered} / {ideas.length} ชิ้น
          </span>
        </div>
        <div className="sticker-counts">
          {shown.map((s) => (
            <div key={s} className={counts[s] === 0 ? 'is-zero' : undefined}>
              <StickerTag tag={s} />
              <b className="mono">{counts[s]}</b>
            </div>
          ))}
        </div>
        {counts.none > 0 && (
          <div className="brow">
            <span className="need need--opt">ไม่มีสติกเกอร์</span>
            <span className="sm">{counts.none} ชิ้น · จัดช่องทีหลังในบรีฟได้</span>
          </div>
        )}
      </section>
    </Sheet>
  );
}
