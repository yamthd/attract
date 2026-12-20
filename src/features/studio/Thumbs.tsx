import { ideaPicture, type Idea } from '../../store/types';

const tones = ['var(--olive)', 'var(--sand)', 'var(--sage)', 'var(--tan)', 'var(--moss)'];

/** Up to three tilted tiles previewing a project's or board's ideas. */
export function Thumbs({ ideas, size = 'md' }: { ideas: Idea[]; size?: 'md' | 'lg' }) {
  const shown = ideas.slice(0, 3);
  return (
    <span className={`thumbs thumbs--${size}`} aria-hidden="true">
      {shown.length === 0 && <span className="thumbs__tile thumbs__tile--empty" />}
      {shown.map((idea, n) =>
        ideaPicture(idea) ? (
          <img key={idea.id} className="thumbs__tile" src={ideaPicture(idea)} alt="" />
        ) : (
          <span
            key={idea.id}
            className="thumbs__tile"
            style={{ background: idea.type === 'note' ? '#fff' : tones[n % tones.length] }}
          >
            {idea.type === 'note' && <span className="thumbs__quote">“</span>}
          </span>
        ),
      )}
    </span>
  );
}
