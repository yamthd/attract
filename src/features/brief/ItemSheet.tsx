import { useState } from 'react';
import { editItem, findItem, putItem, slotTargets, takeItem } from '../../store/brief';
import type { Brief, SlotKey } from '../../store/types';
import { Button } from '../../ui/Button';
import { Sheet } from '../../ui/Sheet';

/** Tap a piece: change its text (and a point's timing), move it to another slot, or take it out. */
export function ItemSheet({
  brief,
  itemId,
  onClose,
  onSave,
}: {
  brief: Brief;
  itemId: string | null;
  onClose: () => void;
  onSave: (next: Brief) => void;
}) {
  const found = itemId ? findItem(brief, itemId) : null;
  return (
    <Sheet open={found !== null} onClose={onClose} eyebrow="ชิ้นในบรีฟ" title="แก้ชิ้นนี้">
      {found && itemId && (
        <ItemBody key={itemId} brief={brief} itemId={itemId} found={found} onClose={onClose} onSave={onSave} />
      )}
    </Sheet>
  );
}

function ItemBody({
  brief,
  itemId,
  found,
  onClose,
  onSave,
}: {
  brief: Brief;
  itemId: string;
  found: NonNullable<ReturnType<typeof findItem>>;
  onClose: () => void;
  onSave: (next: Brief) => void;
}) {
  const unsorted = brief.unsorted.some((i) => i.id === itemId);
  const [text, setText] = useState(found.item.text);
  const [time, setTime] = useState(('time' in found.item && found.item.time) || '');
  const [shoot, setShoot] = useState(Boolean('shoot' in found.item && found.item.shoot));
  const [to, setTo] = useState<SlotKey | ''>(unsorted ? '' : found.slot);

  const save = () => {
    let next = editItem(brief, itemId, {
      text: text.trim() || found.item.text,
      ...(found.slot === 'context' && { time: time.trim() || undefined, shoot }),
    });
    if (to && (unsorted || to !== found.slot)) {
      const [without, item] = takeItem(next, itemId);
      if (item) next = putItem(without, item, to);
    }
    onSave(next);
    onClose();
  };

  return (
    <div className="fill">
      <label className="field">
        <span className="sm muted">ข้อความ</span>
        <textarea id="item-text" className="input input--area" value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      {found.slot === 'context' && !unsorted && (
        <label className="field">
          <span className="sm muted">เวลาในคลิป (ไม่บังคับ)</span>
          <input
            id="item-time"
            className="input"
            placeholder="เช่น 0:05–0:12"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />
        </label>
      )}
      {found.slot === 'context' && !unsorted && (
        <label className="brow">
          <input id="item-shoot" type="checkbox" checked={shoot} onChange={(e) => setShoot(e.target.checked)} />
          <span className="brow__main">ยังไม่มีฟุต · ต้องถ่าย</span>
        </label>
      )}
      <label className="field">
        <span className="sm muted">อยู่ช่อง</span>
        <select id="item-slot" className="input" value={to} onChange={(e) => setTo(e.target.value as SlotKey)}>
          {unsorted && <option value="">ยังไม่ได้จัดช่อง</option>}
          {slotTargets.map((t) => (
            <option key={t.key} value={t.key}>
              {t.label}
            </option>
          ))}
        </select>
      </label>
      <Button block onClick={save}>
        บันทึก
      </Button>
      <Button
        block
        variant="white"
        onClick={() => {
          onSave(takeItem(brief, itemId)[0]);
          onClose();
        }}
      >
        เอาออกจากบรีฟ
      </Button>
      <p className="muted sm">เอาออกจากบรีฟอย่างเดียว ไอเดียบนบอร์ดยังอยู่</p>
    </div>
  );
}
