import { forwardRef, type CSSProperties, type PointerEvent } from 'react';
import { domainOf } from '../../lib/url';
import type { Idea, Sticker } from '../../store/types';
import { stickerLabel } from '../../ui/stickers';
import { isPillNote } from './cardKind';
import { SourceChip } from './SourceChip';

const videoHosts = ['tiktok', 'youtu'];

/** Placeholder tone for a link card, by where it came from. */
function linkTone(url: string): { bg: string; dark: boolean } {
  const d = domainOf(url);
  if (d.includes('tiktok')) return { bg: 'var(--olive)', dark: true };
  if (d.includes('instagram')) return { bg: 'var(--sand)', dark: false };
  if (d.includes('pinterest')) return { bg: 'var(--moss)', dark: false };
  if (d.includes('youtu')) return { bg: 'var(--sage)', dark: true };
  return { bg: 'var(--tan)', dark: false };
}

interface BoardCardProps {
  idea: Idea;
  initial: string;
  /** Stickers the card counts as having (its group's, when grouped). */
  stickers: Sticker[];
  /** In a group: its stickers sit on the group frame, not on the card (H6b). */
  inGroup?: boolean;
  style: CSSProperties;
  lifted?: boolean;
  dropTarget?: boolean;
  onPointerDown: (e: PointerEvent<HTMLDivElement>) => void;
  onActivate: () => void;
  /** Arrow keys move the card (keyboard alternative to dragging). */
  onNudge: (dx: number, dy: number) => void;
}

const arrows: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
};

/** One idea pinned on the board canvas (H1): video/link, picture, quote or note pill. */
export const BoardCard = forwardRef<HTMLDivElement, BoardCardProps>(function BoardCard(
  { idea, initial, stickers, inGroup, style, lifted, dropTarget, onPointerDown, onActivate, onNudge },
  ref,
) {
  const label = idea.text.trim() || (idea.url ? domainOf(idea.url) : 'รูป');
  const common = {
    ref,
    style,
    'data-idea-id': idea.id,
    role: 'button',
    tabIndex: 0,
    'aria-label': `${stickers.length ? `${stickers.map((s) => stickerLabel[s]).join(' + ')}: ` : ''}${label}${inGroup ? ' (ในกลุ่ม)' : ''}`,
    'aria-description': 'แตะเพื่อแก้ ลากหรือกดลูกศรเพื่อย้าย',
    onPointerDown,
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onActivate();
      } else if (arrows[e.key]) {
        e.preventDefault();
        const step = e.shiftKey ? 40 : 10;
        onNudge(arrows[e.key][0] * step, arrows[e.key][1] * step);
      }
    },
  };
  const state = [lifted && 'bcard--lifted', dropTarget && 'bcard--drop'].filter(Boolean).join(' ');
  const tag = inGroup ? null : idea.sticker;

  if (isPillNote(idea)) {
    return (
      <div {...common} className={`bcard bcard--pill ${state}`}>
        <span className="bcard__avatar" aria-hidden="true">
          {initial}
        </span>
        <span className="bcard__pill-text">
          <span>โน้ตของฉัน</span>
          <b>{idea.text}</b>
        </span>
      </div>
    );
  }

  if (idea.type === 'note') {
    return (
      <div {...common} className={`bcard bcard--quote ${state}`}>
        {tag && <span className={`btag btag--static tag--${tag}`}>{stickerLabel[tag]}</span>}
        <p className="bcard__quote">“{idea.text}”</p>
        <span className="bcard__mine">โน้ตของฉัน</span>
      </div>
    );
  }

  const tone = idea.url ? linkTone(idea.url) : { bg: 'var(--sand)', dark: false };
  const onPhoto = Boolean(idea.image);
  const isVideo = !idea.image && idea.url && videoHosts.some((h) => domainOf(idea.url!).includes(h));
  return (
    <div {...common} className={`bcard bcard--${idea.type} ${state}`}>
      <div
        className={`bcard__media ${onPhoto ? 'bcard__media--photo' : ''}`}
        style={onPhoto ? undefined : { background: tone.bg }}
      >
        {idea.image && <img src={idea.image} alt="" draggable={false} />}
        {idea.text && (
          <span className={`bcard__cap ${onPhoto || tone.dark ? 'bcard__cap--light' : ''}`}>{idea.text}</span>
        )}
        {tag && <span className={`btag tag--${tag}`}>{stickerLabel[tag]}</span>}
        {isVideo && (
          <span className="bcard__play" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#1B1B18">
              <path d="M7 4l13 8-13 8z" />
            </svg>
          </span>
        )}
        {idea.url && <SourceChip url={idea.url} className="bcard__src" />}
      </div>
    </div>
  );
});
