import { Link } from 'react-router-dom';
import { useStore } from '../../store/store';
import { Icon } from '../../ui/Icon';
import { Sheet } from '../../ui/Sheet';
import { Thumbs } from '../studio/Thumbs';

interface BoardSwitcherSheetProps {
  open: boolean;
  projectId: string;
  currentId: string | null;
  onNewBoard: () => void;
  onClose: () => void;
}

/** Jump between a series' EP boards. */
export function BoardSwitcherSheet({
  open,
  projectId,
  currentId,
  onNewBoard,
  onClose,
}: BoardSwitcherSheetProps) {
  const project = useStore((s) => s.projects.find((p) => p.id === projectId));
  const boards = useStore((s) => s.boards);
  const ideas = useStore((s) => s.ideas);
  if (!project) return null;
  const mine = boards.filter((b) => b.projectId === projectId);
  const loose = ideas.filter((i) => i.projectId === projectId && !i.boardId);

  return (
    <Sheet open={open} onClose={onClose} eyebrow={project.name} title="สลับบอร์ดย่อย">
      <div className="menu">
        {mine.map((b) => {
          const boardIdeas = ideas.filter((i) => i.boardId === b.id);
          return (
            <Link
              key={b.id}
              to={`/studio/${projectId}/board/${b.id}`}
              className="switch-row"
              aria-current={b.id === currentId ? 'page' : undefined}
              onClick={onClose}
            >
              <Thumbs ideas={boardIdeas} />
              <span className="switch-row__body">
                <b>{b.name}</b>
                <span className="muted">{boardIdeas.length} ชิ้น</span>
              </span>
              {b.id === currentId && <Icon name="check" size={18} strokeWidth={2.2} />}
            </Link>
          );
        })}
        {loose.length > 0 && (
          <Link
            to={`/studio/${projectId}/board/_loose`}
            className="switch-row"
            aria-current={currentId === null ? 'page' : undefined}
            onClick={onClose}
          >
            <Thumbs ideas={loose} />
            <span className="switch-row__body">
              <b>ยังไม่อยู่ในบอร์ดย่อย</b>
              <span className="muted">{loose.length} ชิ้น</span>
            </span>
          </Link>
        )}
        <button
          type="button"
          className="menu__item"
          onClick={() => {
            onClose();
            onNewBoard();
          }}
        >
          <Icon name="plus" /> บอร์ดย่อยใหม่
        </button>
      </div>
    </Sheet>
  );
}
