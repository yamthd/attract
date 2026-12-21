import { useState } from 'react';
import { CLIP_TYPES, clipTypeOf, setClipType } from '../../store/clipTypes';
import { pickedItem } from '../../store/brief';
import type { Brief, Idea } from '../../store/types';
import { Thumb } from './parts';

type Change = (next: Brief) => void;

/** "ประเภทคลิป" chips: changing type keeps every slot, only how they show. */
export function TypePicker({ brief, onChange }: { brief: Brief; onChange: Change }) {
  const current = clipTypeOf(brief).id;
  return (
    <section className="ctype" aria-label="ประเภทคลิป">
      <div className="ctype__head">
        <span className="label">ประเภทคลิป</span>
        {current && (
          <button type="button" className="sm link-btn" onClick={() => onChange(setClipType(brief, ''))}>
            ใช้เทมเพลตหลัก
          </button>
        )}
      </div>
      <div className="ctype__row">
        {CLIP_TYPES.filter((t) => t.id).map((t) => (
          <button
            key={t.id}
            type="button"
            className="pchip pchip--sm"
            aria-pressed={current === t.id}
            onClick={() => onChange(setClipType(brief, current === t.id ? '' : t.id))}
          >
            {t.name}
          </button>
        ))}
      </div>
      <p className="sm muted">
        {current
          ? `ช่องเดิมทั้งหมดยังอยู่ · แสดงช่อง 3 เป็น${clipTypeOf(brief).contextName}`
          : 'เลือกประเภทแล้ว ช่องเดิมทั้งหมดยังอยู่ แค่เปลี่ยนวิธีแสดงช่อง 3 กับคำแนะนำในแต่ละช่อง'}
      </p>
    </section>
  );
}

/** Tutorial: "ของที่ต้องใช้" before the steps. */
export function ToolsRow({ brief, onChange }: { brief: Brief; onChange: Change }) {
  const [text, setText] = useState('');
  const tools = brief.tools ?? [];
  const add = () => {
    const t = text.trim();
    if (!t) return;
    onChange({ ...brief, tools: [...tools, t] });
    setText('');
  };
  return (
    <div className="tools">
      <span className="label">ของที่ต้องใช้</span>
      <div className="tools__row">
        {tools.map((t, n) => (
          <span key={`${t}-${n}`} className="pin pin--sm pin--white">
            {t}
            <button
              type="button"
              className="tools__x"
              aria-label={`เอา ${t} ออก`}
              onClick={() => onChange({ ...brief, tools: tools.filter((_, i) => i !== n) })}
            >
              ×
            </button>
          </span>
        ))}
        <form
          className="tools__add"
          onSubmit={(e) => {
            e.preventDefault();
            add();
          }}
        >
          <input
            id="brief-tool-new"
            className="input input--sm"
            placeholder="+ ของ เช่น แก้ว 8 oz"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onBlur={add}
          />
        </form>
      </div>
    </div>
  );
}

/** Review: pros / cons block under the selling points. */
export function ProsCons({ brief, onChange }: { brief: Brief; onChange: Change }) {
  return (
    <div className="proscons">
      <label>
        <span className="label">ข้อดี</span>
        <textarea
          id="brief-pros"
          className="input input--area"
          placeholder="ที่ชอบ"
          value={brief.pros ?? ''}
          onChange={(e) => onChange({ ...brief, pros: e.target.value })}
        />
      </label>
      <label>
        <span className="label">ข้อเสีย</span>
        <textarea
          id="brief-cons"
          className="input input--area"
          placeholder="ที่ต้องรู้ก่อนซื้อ"
          value={brief.cons ?? ''}
          onChange={(e) => onChange({ ...brief, cons: e.target.value })}
        />
      </label>
    </div>
  );
}

/** Review: the verdict score in Outro. */
export function ScoreRow({ brief, onChange }: { brief: Brief; onChange: Change }) {
  return (
    <div className="score" role="group" aria-label="คะแนนคำตัดสิน">
      <span className="label">คะแนน</span>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          className="score__dot"
          aria-pressed={brief.score === n}
          onClick={() => onChange({ ...brief, score: brief.score === n ? null : n })}
        >
          {n}
        </button>
      ))}
      <span className="sm muted">/ 5</span>
    </div>
  );
}

/** Review: CTA link kept apart from the words. */
export function CtaLink({ brief, onChange }: { brief: Brief; onChange: Change }) {
  return (
    <label className="caption">
      <span className="label">ลิงก์ · แยกจากข้อความ</span>
      <input
        id="brief-cta-url"
        className="input"
        type="url"
        inputMode="url"
        placeholder="ลิงก์ร้าน / ตะกร้า"
        value={brief.ctaUrl ?? ''}
        onChange={(e) => onChange({ ...brief, ctaUrl: e.target.value })}
      />
    </label>
  );
}

/** Carousel: slot 3 as a strip of slides, cover first and the summary last. */
export function SlideStrip({
  brief,
  ideas,
  onEdit,
  onAdd,
}: {
  brief: Brief;
  ideas: Idea[];
  onEdit: (id: string) => void;
  onAdd: () => void;
}) {
  const cover = pickedItem(brief.title);
  const end = pickedItem(brief.outro);
  return (
    <div className="slides" role="list">
      <Slide
        label="ปก"
        text={cover?.text}
        item={cover}
        ideas={ideas}
        onClick={cover ? () => onEdit(cover.id) : undefined}
      />
      {brief.context.map((c, n) => (
        <Slide
          key={c.id}
          label={String(n + 1)}
          text={c.text}
          item={c}
          ideas={ideas}
          n={n}
          onClick={() => onEdit(c.id)}
        />
      ))}
      <button type="button" className="slide slide--add" onClick={onAdd} aria-label="เพิ่มสไลด์">
        +
      </button>
      <Slide label="สรุป" text={end?.text} item={end} ideas={ideas} onClick={end ? () => onEdit(end.id) : undefined} />
    </div>
  );
}

function Slide({
  label,
  text,
  item,
  ideas,
  n = 0,
  onClick,
}: {
  label: string;
  text?: string;
  item: Parameters<typeof Thumb>[0]['item'] | null;
  ideas: Idea[];
  n?: number;
  onClick?: () => void;
}) {
  return (
    <button type="button" role="listitem" className="slide" onClick={onClick} disabled={!onClick}>
      {item ? <Thumb item={item} ideas={ideas} n={n} /> : <span className="bthumb bthumb--md bthumb--empty" />}
      <span className="slide__label mono">{label}</span>
      <span className="slide__text">{text || 'ยังว่าง'}</span>
    </button>
  );
}
