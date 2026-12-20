import { ideaPicture, type Idea } from '../../store/types';
import { isPillNote } from './cardKind';
import { tiltFor } from './layout';
import { cssUrl } from '../../lib/image';

const tones = ['var(--olive)', 'var(--sand)', 'var(--sage)', 'var(--tan)', 'var(--moss)'];
const SCALE = 0.34;

/** Miniature of a board: its cards where they are pinned, scaled down (I2 board tiles). */
export function BoardMini({ ideas }: { ideas: Idea[] }) {
  const placed = ideas.filter((i) => i.pos).slice(0, 12);
  const top = placed.length ? Math.min(...placed.map((i) => i.pos!.y)) - 30 : 0;
  const shown = placed.length ? placed : ideas.slice(0, 4);
  return (
    <span className="board-mini" aria-hidden="true">
      {shown.map((idea, n) => {
        const pos = idea.pos ?? {
          x: 20 + (n % 2) * 180,
          y: 100 + Math.floor(n / 2) * 200,
          r: tiltFor(idea.id),
        };
        const pill = isPillNote(idea);
        const w = (pill ? 170 : idea.type === 'image' ? 160 : idea.type === 'note' ? 156 : 150) * SCALE;
        const h = (pill ? 44 : idea.type === 'note' ? 120 : 220) * SCALE;
        const style = {
          left: pos.x * SCALE,
          top: (pos.y - (idea.pos ? top : 70)) * SCALE,
          width: w,
          height: h,
          transform: `rotate(${pos.r}deg)`,
          background: idea.type === 'note' ? '#fff' : tones[n % tones.length],
          backgroundImage: ideaPicture(idea) ? cssUrl(ideaPicture(idea)!) : undefined,
        };
        return (
          <span
            key={idea.id}
            className={`board-mini__card ${pill ? 'board-mini__card--pill' : ''}`}
            style={style}
          />
        );
      })}
    </span>
  );
}
