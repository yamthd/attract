import { useState } from 'react';
import { newId } from '../../lib/id';
import { fileToImage } from '../../lib/image';
import { findUrl, normalizeUrl } from '../../lib/url';
import {
  ideaLabel,
  ideaSource,
  itemFromIdea,
  putItem,
  slotItems,
  slotSticker,
  slotTargets,
  usedIdeaIds,
} from '../../store/brief';
import { useStore } from '../../store/store';
import type { Brief, BriefItem, Idea, SlotKey } from '../../store/types';
import { Button } from '../../ui/Button';
import { Sheet } from '../../ui/Sheet';
import { Thumb } from './parts';

export interface FillTarget {
  slot: SlotKey;
  /** For an insert / text: the Context point to tie it to. */
  pointId?: string;
}

type NewKind = 'text' | 'link' | 'image';

/** T2 · เติมช่อง: pick stickered ideas from the source boards, or add something new. */
export function FillSheet({
  brief,
  target,
  onClose,
  onSave,
}: {
  brief: Brief;
  target: FillTarget | null;
  onClose: () => void;
  onSave: (next: Brief) => void;
}) {
  return (
    <Sheet
      open={target !== null}
      onClose={onClose}
      eyebrow="เติมช่อง"
      title={target ? (slotTargets.find((t) => t.key === target.slot)?.label ?? '') : ''}
    >
      {target && (
        <FillBody
          key={target.slot + (target.pointId ?? '')}
          brief={brief}
          target={target}
          onClose={onClose}
          onSave={onSave}
        />
      )}
    </Sheet>
  );
}

function FillBody({
  brief,
  target,
  onClose,
  onSave,
}: {
  brief: Brief;
  target: FillTarget;
  onClose: () => void;
  onSave: (next: Brief) => void;
}) {
  const ideas = useStore((s) => s.ideas);
  const boards = useStore((s) => s.boards);
  const [picked, setPicked] = useState<string[]>([]);
  const [kind, setKind] = useState<NewKind | null>(null);
  const [text, setText] = useState('');
  const [image, setImage] = useState<string | undefined>();
  const [error, setError] = useState('');

  const sticker = slotSticker[target.slot];
  const inSlot = new Set(slotItems(brief, target.slot).map((i) => i.ideaId));
  const sourceIdeas = ideas.filter((i) => i.boardId && brief.boardIds.includes(i.boardId) && !inSlot.has(i.id));
  const matching = sourceIdeas.filter((i) => i.stickers.includes(sticker as Idea['stickers'][number]));
  const used = usedIdeaIds(brief);
  const others = sourceIdeas.filter((i) => !matching.includes(i) && !used.has(i.id));
  const boardNames = brief.boardIds
    .map((id) => boards.find((b) => b.id === id)?.name)
    .filter(Boolean)
    .join(', ');

  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const newItem = (): BriefItem | null => {
    if (kind === 'image') return image ? { id: newId(), text: text.trim() || 'รูป', ideaId: null, image } : null;
    if (kind === 'link') {
      const url = normalizeUrl(text.trim()) ?? findUrl(text);
      return url ? { id: newId(), text: text.trim(), ideaId: null, url } : null;
    }
    return text.trim() ? { id: newId(), text: text.trim(), ideaId: null } : null;
  };

  const save = () => {
    const extra = kind ? newItem() : null;
    if (kind && !extra) {
      setError(kind === 'link' ? 'วางลิงก์ที่ขึ้นต้นด้วย https://' : kind === 'image' ? 'เลือกรูปก่อน' : 'พิมพ์ก่อน');
      return;
    }
    const items = [...picked.map((id) => itemFromIdea(ideas.find((i) => i.id === id)!)), ...(extra ? [extra] : [])];
    let next = brief;
    for (const item of items) {
      if (target.pointId && (target.slot === 'insert' || target.slot === 'text')) {
        const key = target.slot === 'insert' ? 'inserts' : 'texts';
        next = {
          ...next,
          context: next.context.map((c) => (c.id === target.pointId ? { ...c, [key]: [...c[key], item] } : c)),
        };
      } else {
        next = putItem(next, item, target.slot);
      }
    }
    onSave(next);
    onClose();
  };

  const count = picked.length + (kind && (text.trim() || image) ? 1 : 0);
  const row = (idea: Idea) => (
    <label key={idea.id} className="brow brow--pick">
      <input type="checkbox" checked={picked.includes(idea.id)} onChange={() => toggle(idea.id)} />
      <Thumb item={{ id: idea.id, text: '', ideaId: idea.id }} ideas={ideas} size="sm" />
      <span className="brow__main">
        <b>{ideaLabel(idea, 50)}</b>
        <span className="sm muted">{ideaSource(idea)}</span>
      </span>
    </label>
  );

  return (
    <div className="fill">
      <p className="muted sm">
        {target.slot === 'context'
          ? 'ใส่กี่ชิ้นก็ได้ แต่ละชิ้นเป็น 1 ข้อในเนื้อหา ลากสลับทีหลังได้'
          : 'เลือกจากบอร์ด หรือเพิ่มใหม่ · ของที่เพิ่มตรงนี้อยู่ในบรีฟอย่างเดียว ไม่ไปแตะบอร์ด'}
      </p>
      {brief.boardIds.length > 0 && (
        <>
          <span className="label">
            จากบอร์ด {boardNames} · ติดสติกเกอร์ {sticker} แล้ว
          </span>
          <div>{matching.length ? matching.map(row) : <p className="muted sm">ไม่มีชิ้นที่ติด {sticker} เหลืออยู่</p>}</div>
          {others.length > 0 && (
            <details className="fill__more">
              <summary className="label">ชิ้นอื่นในบอร์ด ({others.length})</summary>
              {others.map(row)}
            </details>
          )}
        </>
      )}
      <span className="label">หรือเพิ่มใหม่</span>
      <div className="chips">
        {(
          [
            ['text', 'พิมพ์'],
            ['link', 'ลิงก์'],
            ['image', 'รูป'],
          ] as const
        ).map(([k, label]) => (
          <button
            key={k}
            type="button"
            className="pchip pchip--soft"
            aria-pressed={kind === k}
            onClick={() => {
              setKind(kind === k ? null : k);
              setError('');
            }}
          >
            {label}
          </button>
        ))}
      </div>
      {kind === 'image' && (
        <label className="field">
          <span className="sm muted">รูปจากเครื่อง</span>
          <input
            id="fill-image"
            type="file"
            accept="image/*"
            onChange={async (e) => {
              const file = e.target.files?.[0];
              if (file) setImage(await fileToImage(file, 720));
            }}
          />
          {image && <img className="fill__preview" src={image} alt="รูปที่เลือก" />}
        </label>
      )}
      {kind && (
        <textarea
          id="fill-text"
          className="input input--area"
          autoFocus={kind !== 'image'}
          placeholder={
            kind === 'link' ? 'วางลิงก์ https://…' : kind === 'image' ? 'คำอธิบายรูป (ไม่บังคับ)' : 'พิมพ์สิ่งที่จะใส่ช่องนี้'
          }
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setError('');
          }}
        />
      )}
      {error && <p className="form-error">{error}</p>}
      <Button block disabled={count === 0} onClick={save}>
        {count ? `ใส่ ${count} ชิ้นเข้าช่องนี้` : 'เลือกหรือเพิ่มอย่างน้อย 1 ชิ้น'}
      </Button>
    </div>
  );
}
