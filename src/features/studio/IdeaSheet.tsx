import { useState } from 'react';
import { useStore } from '../../store/store';
import { Button } from '../../ui/Button';
import { Field, TextArea } from '../../ui/Field';
import { Sheet } from '../../ui/Sheet';
import { StickerPicker } from '../../ui/Sticker';
import { DestinationSelect } from './Destination';
import { fromDestination, toDestination } from './destinationValue';
import { SourceChip } from '../board/SourceChip';
import { ideaPicture } from '../../store/types';
import { ClipPlayer } from '../video/ClipPlayer';
import { ImageCropper } from '../crop/ImageCropper';
import { Icon } from '../../ui/Icon';

const typeLabel = { link: 'จากลิงก์', image: 'รูป', note: 'จดเอง' };

/** Edit one idea: its words, sticker and where it's kept. Changes save as you go. */
export function IdeaSheet({ ideaId, onClose }: { ideaId: string | null; onClose: () => void }) {
  const idea = useStore((s) => s.ideas.find((i) => i.id === ideaId));
  const boards = useStore((s) => s.boards);
  const updateIdea = useStore((s) => s.updateIdea);
  const deleteIdea = useStore((s) => s.deleteIdea);
  // Ask for a second tap instead of window.confirm, which the shared page blocks.
  const [confirming, setConfirming] = useState(false);
  const [cropping, setCropping] = useState(false);

  if (!idea) return null;

  const remove = () => {
    if (!confirming) return setConfirming(true);
    deleteIdea(idea.id);
    onClose();
  };

  return (
    <Sheet
      open
      onClose={onClose}
      eyebrow={idea.clip ? 'วิดีโอจากเครื่อง' : typeLabel[idea.type]}
      title="ไอเดีย"
      footer={
        <>
          <Button variant="danger" icon="trash" onClick={remove}>
            {confirming ? 'แตะอีกครั้งเพื่อลบ' : 'ลบ'}
          </Button>
          <Button onClick={onClose}>เสร็จ</Button>
        </>
      }
    >
      {idea.clip ? (
        <ClipPlayer clip={idea.clip} poster={idea.image} />
      ) : (
        ideaPicture(idea) &&
        (idea.image ? (
          <button type="button" className="idea-sheet__crop-open" onClick={() => setCropping(true)}>
            <img className="idea-sheet__image" src={idea.image} alt="" />
            <span className="idea-sheet__crop">
              <Icon name="crop" size={16} strokeWidth={2.2} /> ครอปรูป
            </span>
          </button>
        ) : (
          <img className="idea-sheet__image" src={ideaPicture(idea)} alt="" />
        ))
      )}
      {cropping && idea.image && (
        <ImageCropper
          src={idea.image}
          onClose={() => setCropping(false)}
          onDone={(image) => {
            updateIdea(idea.id, { image });
            setCropping(false);
          }}
        />
      )}
      {idea.url && (
        <div className="idea-sheet__link">
          <SourceChip url={idea.url} />
          <a className="btn btn--white btn--sm" href={idea.url} target="_blank" rel="noreferrer">
            เปิดต้นทาง
          </a>
        </div>
      )}
      <Field label={idea.type === 'note' ? 'โน้ต' : 'โน้ตประกอบ'}>
        <TextArea
          value={idea.text}
          placeholder="เช่น มุมนี้ใช้เปิดคลิป"
          onChange={(e) => updateIdea(idea.id, { text: e.target.value })}
        />
      </Field>
      <div className="field">
        <span className="field__label">สติกเกอร์</span>
        <StickerPicker value={idea.stickers} onChange={(stickers) => updateIdea(idea.id, { stickers })} />
      </div>
      <Field label="เก็บไว้ที่">
        <DestinationSelect
          value={toDestination(idea.projectId, idea.boardId)}
          onChange={(v) => updateIdea(idea.id, fromDestination(v, boards))}
        />
      </Field>
    </Sheet>
  );
}
