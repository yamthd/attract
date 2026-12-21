import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../../store/store';
import { ideaPicture, type Brief } from '../../store/types';
import './brief.css';

/** Brief cards: name, status, number of points and must-have progress. */
export function BriefList({ briefs, empty }: { briefs: Brief[]; empty: ReactNode }) {
  const boards = useStore((s) => s.boards);
  const ideas = useStore((s) => s.ideas);
  if (briefs.length === 0) return <>{empty}</>;

  return (
    <ul className="brief-list">
      {briefs.map((brief) => {
        const board = boards.find((b) => b.id === brief.boardIds[0]);
        const done = brief.must.filter((c) => c.done).length;
        const pictures = brief.context
          .map((s) => {
            if (s.image) return s.image;
            const idea = ideas.find((i) => i.id === s.ideaId);
            return idea && ideaPicture(idea);
          })
          .filter(Boolean)
          .slice(0, 6) as string[];
        return (
          <li key={brief.id}>
            <Link to={`/brief/${brief.id}`} className="card brief-card">
              {pictures.length > 0 && (
                <span className="brief-card__strip" aria-hidden="true">
                  {pictures.map((src, n) => (
                    <img key={n} src={src} alt="" />
                  ))}
                </span>
              )}
              <span className="brief-card__row">
                <b className="brief-card__title">{brief.name}</b>
                <span className={`status-chip ${brief.status === 'final' ? 'status-chip--final' : ''}`}>
                  {brief.status === 'final' ? `ไฟนอล v${brief.version}` : 'ร่าง'}
                </span>
              </span>
              <span className="label">
                {[board?.name, `Context ${brief.context.length} ข้อ`, brief.channels.join(' · ')]
                  .filter(Boolean)
                  .join(' · ')}
              </span>
              {brief.must.length > 0 && (
                <span className="brief-card__progress">
                  <span className="progress" aria-hidden="true">
                    <span style={{ width: `${(done / brief.must.length) * 100}%` }} />
                  </span>
                  <span>
                    Must have {done}/{brief.must.length}
                  </span>
                </span>
              )}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
