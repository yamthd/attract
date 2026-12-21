import type { ReactNode } from 'react';
import { cssUrl } from '../../lib/image';
import { needLabel, type Need } from '../../store/brief';
import { ideaPicture, type BriefItem, type Idea } from '../../store/types';

export function NeedTag({ need }: { need: Need }) {
  return <span className={`need need--${need}`}>{needLabel[need]}</span>;
}

export function KitTag() {
  return <span className="tag tag--kit">KIT</span>;
}

const tones = ['var(--sage)', 'var(--sand)', 'var(--tan)', 'var(--moss)', 'var(--olive)'];

/** Small picture of a piece: its idea's photo / cover, else a tone; dashed when there is nothing to show. */
export function Thumb({
  item,
  ideas,
  n = 0,
  size = 'md',
}: {
  item: BriefItem;
  ideas: Idea[];
  n?: number;
  size?: 'sm' | 'md';
}) {
  const idea = item.ideaId ? ideas.find((i) => i.id === item.ideaId) : undefined;
  const src = item.image ?? (idea && ideaPicture(idea));
  const empty = !src && !item.url && !(idea && (idea.url || idea.clip));
  return (
    <span
      className={`bthumb bthumb--${size} ${empty ? 'bthumb--empty' : ''}`}
      style={src ? { backgroundImage: cssUrl(src) } : empty ? undefined : { background: tones[n % tones.length] }}
      aria-hidden="true"
    />
  );
}

/** White rounded card with an optional head row. */
export function Card({ head, children, className }: { head?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`card bk ${className ?? ''}`}>
      {head && <div className="bk__head">{head}</div>}
      {children}
    </section>
  );
}
