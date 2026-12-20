import { useStore } from '../../store/store';
import { Button } from '../../ui/Button';
import { Sheet } from '../../ui/Sheet';
import { BoardCard } from './BoardCard';
import { groupMembers, groupTitle } from './group';

interface GroupSheetProps {
  groupId: string | null;
  initial: string;
  onClose: () => void;
  onOpenIdea: (id: string) => void;
}

/** What's in a pile on the board: open a card, take one out, or spread the whole pile back out. */
export function GroupSheet({ groupId, initial, onClose, onOpenIdea }: GroupSheetProps) {
  const ideas = useStore((s) => s.ideas);
  const ungroupIdeas = useStore((s) => s.ungroupIdeas);
  const members = groupId ? groupMembers(ideas, groupId) : [];

  if (members.length < 2) return null;

  // Newest on top of the pile, so first in the list.
  const list = [...members].reverse();
  return (
    <Sheet
      open
      onClose={onClose}
      eyebrow={`${members.length} ชิ้น`}
      title={groupTitle(members)}
      footer={
        <>
          <Button
            variant="white"
            onClick={() => {
              ungroupIdeas(members.map((m) => m.id));
              onClose();
            }}
          >
            แยกกลุ่ม
          </Button>
          <Button onClick={onClose}>เสร็จ</Button>
        </>
      }
    >
      <div className="gsheet__grid">
        {list.map((idea) => (
          <div key={idea.id} className="gsheet__cell">
            <button
              type="button"
              className="gsheet__open"
              aria-label={`เปิดไอเดีย ${idea.text.trim()}`.trim()}
              onClick={() => onOpenIdea(idea.id)}
            >
              <BoardCard decorative idea={idea} initial={initial} />
            </button>
            <button
              type="button"
              className="gsheet__out"
              onClick={() => {
                if (members.length <= 2) onClose();
                ungroupIdeas([idea.id]);
              }}
            >
              เอาออกจากกลุ่ม
            </button>
          </div>
        ))}
      </div>
    </Sheet>
  );
}
