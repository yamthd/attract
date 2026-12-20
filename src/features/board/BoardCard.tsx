import { forwardRef, useContext, useState, type CSSProperties, type PointerEvent } from 'react';
import { formatTime } from '../../lib/time';
import { domainOf } from '../../lib/url';
import { ideaPicture, type Idea } from '../../store/types';
import { stickerLabel } from '../../ui/stickers';
import { isPillNote } from './cardKind';
import { FreshContext } from './fresh';
import { SourceChip } from './SourceChip';
import { dropBrokenThumb } from './useLinkThumbnails';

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
  style?: CSSProperties;
  lifted?: boolean;
  dropTarget?: boolean;
  onPointerDown?: (e: PointerEvent<HTMLDivElement>) => void;
  onActivate?: () => void;
  /** Arrow keys move the card (keyboard alternative to dragging). */
  onNudge?: (dx: number, dy: number) => void;
  /** Just the picture of the card (in a pile or a list); something around it handles input. */
  decorative?: boolean;
  /** Key the board uses to find this card under a finger. */
  unit?: string;
}

const arrows: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
};

/** One idea pinned on the board canvas (H1): video/link, picture, quote or note pill. */
export const BoardCard = forwardRef<HTMLDivElement, BoardCardProps>(function BoardCard(
  { idea, initial, style, lifted, dropTarget, onPointerDown, onActivate, onNudge, decorative, unit },
  ref,
) {
  const [badPicture, setBadPicture] = useState<string | null>(null);
  const fresh = useContext(FreshContext).has(idea.id);
  const label = idea.text.trim() || (idea.url ? domainOf(idea.url) : 'รูป');
  const common = decorative
    ? { ref, style, 'aria-hidden': true }
    : {
        ref,
        style,
        'data-idea-id': idea.id,
        'data-unit': unit,
        'data-fresh': fresh || undefined,
        role: 'button',
        tabIndex: 0,
        'aria-label': `${idea.stickers.length ? `${idea.stickers.map((s) => stickerLabel[s]).join(', ')}: ` : ''}${label}`,
        'aria-description': 'แตะเพื่อแก้ ลากหรือกดลูกศรเพื่อย้าย',
        onPointerDown,
        onKeyDown: (e: React.KeyboardEvent) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onActivate?.();
          } else if (arrows[e.key]) {
            e.preventDefault();
            const step = e.shiftKey ? 40 : 10;
            onNudge?.(arrows[e.key][0] * step, arrows[e.key][1] * step);
          }
        },
      };
  const state = [lifted && 'bcard--lifted', dropTarget && 'bcard--drop'].filter(Boolean).join(' ');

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
        {idea.stickers.length > 0 && (
          <span className="btags btags--static">
            {idea.stickers.map((s) => (
              <span key={s} className={`btag tag--${s}`}>
                {stickerLabel[s]}
              </span>
            ))}
          </span>
        )}
        <p className="bcard__quote">“{idea.text}”</p>
        <span className="bcard__mine">โน้ตของฉัน</span>
      </div>
    );
  }

  const tone = idea.url ? linkTone(idea.url) : { bg: 'var(--sand)', dark: false };
  // The user's photo, else the link's cover picture (hidden again if it fails to load).
  const picture = ideaPicture(idea);
  const shown = picture && picture !== badPicture ? picture : undefined;
  const onPhoto = Boolean(shown);
  const isVideo =
    Boolean(idea.clip) || (!idea.image && idea.url && videoHosts.some((h) => domainOf(idea.url!).includes(h)));
  return (
    <div {...common} className={`bcard bcard--${idea.type} ${state}`}>
      <div
        className={`bcard__media ${onPhoto ? 'bcard__media--photo' : ''}`}
        style={onPhoto ? undefined : { background: tone.bg }}
      >
        {shown && (
          <img
            src={shown}
            alt=""
            draggable={false}
            onError={() => {
              setBadPicture(shown);
              if (!idea.image) dropBrokenThumb(idea);
            }}
          />
        )}
        {idea.text && (
          <span className={`bcard__cap ${onPhoto || tone.dark ? 'bcard__cap--light' : ''}`}>{idea.text}</span>
        )}
        {idea.stickers.length > 0 && (
          <span className="btags">
            {idea.stickers.map((s) => (
              <span key={s} className={`btag tag--${s}`}>
                {stickerLabel[s]}
              </span>
            ))}
          </span>
        )}
        {isVideo && (
          <span className="bcard__play" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#1B1B18">
              <path d="M7 4l13 8-13 8z" />
            </svg>
          </span>
        )}
        {idea.url && <SourceChip url={idea.url} className="bcard__src" />}
        {idea.clip && <span className="bcard__len">{formatTime(idea.clip.end - idea.clip.start)}</span>}
      </div>
    </div>
  );
});
