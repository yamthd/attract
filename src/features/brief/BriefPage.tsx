import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { newId } from '../../lib/id';
import {
  SLOTS,
  fillFromBoards,
  ideaSource,
  kitPart,
  hasSound,
  missingSlots,
  putItem,
  slotState,
  slotTargets,
  takeItem,
} from '../../store/brief';
import { clipTypeOf, type ClipTypeInfo, type Extra } from '../../store/clipTypes';
import { useStore } from '../../store/store';
import type { Brief, BriefItem, ContextItem, Idea, PickSlotKey, Preset, SlotKey } from '../../store/types';
import { Button, IconButton } from '../../ui/Button';
import { MenuSheet } from '../../ui/MenuSheet';
import { Sheet } from '../../ui/Sheet';
import { TopBar } from '../../ui/TopBar';
import { FillSheet, type FillTarget } from './FillSheet';
import { ItemSheet } from './ItemSheet';
import { KitTag, NeedTag, Thumb } from './parts';
import { useBrief } from './useBrief';
import { CtaLink, ProsCons, ScoreRow, SlideStrip, ToolsRow, TypePicker } from './variants';
import './brief.css';

/** A2s · บรีฟแบบง่าย: the 5-slot template filled from the stickers, plus sound, must-haves and the unsorted pile. */
export function BriefPage() {
  const { brief, project, preset, ideas, sources, save } = useBrief();
  const deleteBrief = useStore((s) => s.deleteBrief);
  const updateBrief = useStore((s) => s.updateBrief);
  const finalize = (id: string, version: number) => updateBrief(id, { status: 'final', version });
  const navigate = useNavigate();
  const [fill, setFill] = useState<FillTarget | null>(null);
  const [editing, setEditing] = useState<string | null>(null);
  const [menu, setMenu] = useState(false);
  const [addSource, setAddSource] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  if (!brief || !project) return <Navigate to="/studio" replace />;

  const required = SLOTS.filter((s) => s.need === 'req');
  const filled = required.filter((s) => slotState(brief, s.key, preset) === 'done').length;
  const missing = missingSlots(brief, preset);
  const update = (next: Brief) => save(next);
  const type = clipTypeOf(brief);
  const soundReq = type.id === 'trend';
  const suggested = (e: Extra) => type.suggest.includes(e);

  const soundCard = (
    <section className={`card bk ${soundReq && !hasSound(brief, preset) ? 'bk--missing' : ''}`}>
      <div className="bk__head">
        <b>เสียง/เพลง</b>
        {soundReq ? <NeedTag need="req" /> : <NeedTag need="opt" />}
        {!soundReq && suggested('sound') && <span className="need need--lime">แนะนำ</span>}
      </div>
      {soundReq && <p className="sm muted">Trend เดินตามเสียง · ใส่ชื่อเสียงต้นฉบับ (TikTok sound)</p>}
      {preset?.music.trim() && (
        <label className="brow">
          <input type="checkbox" checked={brief.soundKit} onChange={(e) => save({ soundKit: e.target.checked })} />
          <KitTag />
          <span className="brow__main">{preset.music.trim()}</span>
        </label>
      )}
      {brief.sound.map((item) => (
        <button key={item.id} type="button" className="brow brow--btn" onClick={() => setEditing(item.id)}>
          <span className="tag tag--sound">♪</span>
          <span className="brow__main">
            {item.text}
            {item.ideaId && <span className="sm muted"> · ดึงจาก sound</span>}
          </span>
        </button>
      ))}
      <button type="button" className="brow brow--add" onClick={() => setFill({ slot: 'sound' })}>
        + ใส่เสียง / เพลง
      </button>
    </section>
  );

  const goFinal = () => {
    if (missing.length) {
      navigate(`/brief/${brief.id}/check`);
      return;
    }
    if (brief.status !== 'final') finalize(brief.id, brief.version + 1);
    navigate(`/brief/${brief.id}/final`);
  };

  return (
    <>
      <TopBar
        back={`/studio/${project.id}${brief.boardIds[0] ? `/board/${brief.boardIds[0]}` : ''}`}
        title={type.id ? `บรีฟ · ${type.name}` : brief.name}
        subtitle={type.id ? brief.name : project.name}
        actions={<IconButton icon="more" label="เพิ่มเติม" onClick={() => setMenu(true)} />}
      />

      <div className="page bpage">
        <div className="brief-src">
          <span className="need need--line">
            {brief.status === 'final' ? `ไฟนอล v${brief.version}` : 'ร่าง · บันทึกอัตโนมัติ'}
          </span>
          <span className="label">ที่มา</span>
          {sources.map((b) => (
            <Link key={b.id} className="pin pin--white" to={`/studio/${b.projectId}/board/${b.id}`}>
              {b.name}
            </Link>
          ))}
          <button type="button" className="pin" onClick={() => setAddSource(true)}>
            + เพิ่มบอร์ด
          </button>
        </div>

        <Link className="brief-setup" to={`/brief/${brief.id}/setup`}>
          {brief.channels.map((c) => (
            <span key={c} className="pin">
              {c}
            </span>
          ))}
          {brief.length && <span className="pin">{brief.length}</span>}
          {preset ? (
            <>
              <KitTag />
              <span className="sm">{preset.name}</span>
            </>
          ) : (
            <span className="sm muted">ไม่ใช้ KIT</span>
          )}
          {!brief.channels.length && <span className="sm muted">ยังไม่เลือกช่องทาง</span>}
          <span className="sm muted brief-setup__edit">แก้ ›</span>
        </Link>

        <TypePicker brief={brief} onChange={update} />

        {soundReq && soundCard}

        <section className="card bk bk--slots">
          <div className="bk__head">
            <b>โครงคลิป</b>
            <span className={`sm ${filled === required.length ? 'ok' : 'warn'}`}>
              {filled} / {required.length} ช่องบังคับ
            </span>
          </div>
          {SLOTS.map((s) =>
            s.key === 'context' ? (
              <Slot
                key={s.key}
                num={s.num}
                name={type.contextName ? `${s.name} · ${type.contextName}` : s.name}
                need={s.need}
                hint={type.hints.context}
                empty={brief.context.length === 0}
              >
                {type.id === 'tutorial' && <ToolsRow brief={brief} onChange={update} />}
                {type.id === 'carousel' ? (
                  <SlideStrip
                    brief={brief}
                    ideas={ideas}
                    onEdit={setEditing}
                    onAdd={() => setFill({ slot: 'context' })}
                  />
                ) : (
                  <ContextList
                    brief={brief}
                    ideas={ideas}
                    type={type}
                    onEdit={setEditing}
                    onAddTo={(pointId, slot) => setFill({ slot, pointId })}
                  />
                )}
                {type.id === 'review' && <ProsCons brief={brief} onChange={update} />}
                <div className="slot__actions">
                  <Button variant="soft" size="sm" onClick={() => setFill({ slot: 'context' })}>
                    + เพิ่ม{type.id ? type.unit : ''}
                  </Button>
                  {brief.context.length > 0 && (
                    <Button variant="soft" size="sm" to={`/brief/${brief.id}/context`}>
                      {type.id === 'carousel' ? 'สลับสไลด์ / ข้อความบนรูป ›' : 'เรียง / ผูกภาพแทรก ›'}
                    </Button>
                  )}
                </div>
              </Slot>
            ) : (
              <PickSlotView
                key={s.key}
                slotKey={s.key}
                num={s.num}
                name={s.name}
                need={s.need}
                hint={type.hints[s.key]}
                skipNote={type.skips.includes(s.key as 'hook' | 'cta') ? type.skipNote : undefined}
                brief={brief}
                preset={preset}
                onChange={update}
                onAdd={() => setFill({ slot: s.key as SlotKey })}
                onEdit={setEditing}
              >
                {s.key === 'outro' && type.id === 'review' && <ScoreRow brief={brief} onChange={update} />}
                {s.key === 'cta' && type.id === 'review' && <CtaLink brief={brief} onChange={update} />}
                {s.key === 'cta' && (
                  <label className="caption">
                    <span className="label">แคปชัน</span>
                    <textarea
                      id="brief-caption"
                      className="input input--area"
                      placeholder="แคปชันคลิปนี้"
                      value={brief.caption}
                      onChange={(e) => save({ caption: e.target.value })}
                    />
                    {preset?.hashtags.trim() && (
                      <span className="caption__tags">
                        <span>{preset.hashtags.trim()}</span> <KitTag />
                      </span>
                    )}
                  </label>
                )}
              </PickSlotView>
            ),
          )}
        </section>

        {(brief.looseInserts.length > 0 || brief.looseTexts.length > 0) && (
          <section className="card bk">
            <div className="bk__head">
              <b>ภาพแทรก / ข้อความที่ยังไม่ผูก</b>
              <Link className="sm" to={`/brief/${brief.id}/context`}>
                ผูกกับข้อ ›
              </Link>
            </div>
            {[
              ...brief.looseInserts.map((i) => ['insert', i] as const),
              ...brief.looseTexts.map((i) => ['text', i] as const),
            ].map(([kind, item]) => (
              <button key={item.id} type="button" className="brow brow--btn" onClick={() => setEditing(item.id)}>
                <span className={`tag tag--${kind}`}>{kind === 'insert' ? 'INSERT' : 'TEXT'}</span>
                <span className="brow__main">{item.text}</span>
              </button>
            ))}
          </section>
        )}

        {!soundReq && soundCard}

        <MustCard brief={brief} onChange={update} type={type} />

        <ExtraCard
          title={type.id === 'trend' ? 'Mood · คลิปเทรนด์ต้นฉบับ' : 'Mood / ตัวอย่าง'}
          items={brief.refs}
          tag="ref"
          suggested={suggested('ref')}
          ideas={ideas}
          onEdit={setEditing}
          onAdd={() => setFill({ slot: 'ref' })}
        />
        <ExtraCard
          title="โน้ต"
          items={brief.notes}
          tag="note"
          suggested={suggested('note')}
          ideas={ideas}
          onEdit={setEditing}
          onAdd={() => setFill({ slot: 'note' })}
        />

        {brief.unsorted.length > 0 && (
          <section className="card bk">
            <div className="bk__head">
              <b>ยังไม่ได้จัดช่อง</b>
              <span className="need need--opt">{brief.unsorted.length} ชิ้น</span>
            </div>
            {brief.unsorted.map((item, n) => {
              const idea = ideas.find((i) => i.id === item.ideaId);
              return (
                <div key={item.id} className="brow">
                  <Thumb item={item} ideas={ideas} n={n} size="sm" />
                  <span className="brow__main">
                    {item.text}
                    {idea && <span className="sm muted">{ideaSource(idea)}</span>}
                  </span>
                  <select
                    className="pin pin--select"
                    aria-label={`เลือกช่องให้ ${item.text}`}
                    value=""
                    onChange={(e) => {
                      const [without, taken] = takeItem(brief, item.id);
                      if (taken) update(putItem(without, taken, e.target.value as SlotKey));
                    }}
                  >
                    <option value="" disabled>
                      เลือกช่อง ▾
                    </option>
                    {slotTargets.map((t) => (
                      <option key={t.key} value={t.key}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </div>
              );
            })}
          </section>
        )}
      </div>

      <div className="action-bar">
        <Button variant="white" to={`/brief/${brief.id}/check`}>
          เช็กก่อนไฟนอล
        </Button>
        <Button onClick={goFinal}>ไฟนอลบรีฟ ›</Button>
      </div>

      <FillSheet brief={brief} target={fill} onClose={() => setFill(null)} onSave={update} />
      <ItemSheet brief={brief} itemId={editing} onClose={() => setEditing(null)} onSave={update} />
      <AddSourceSheet open={addSource} brief={brief} onClose={() => setAddSource(false)} onSave={update} />
      <MenuSheet
        open={menu}
        title={brief.name}
        onClose={() => setMenu(false)}
        items={[
          {
            label: 'ตั้งค่า (ช่องทาง · ความยาว · KIT)',
            icon: 'edit',
            onSelect: () => navigate(`/brief/${brief.id}/setup`),
          },
          { label: 'ดูทั้งแผ่น', icon: 'brief', onSelect: () => navigate(`/brief/${brief.id}/sheet`) },
          { label: 'ลบบรีฟ', icon: 'trash', danger: true, onSelect: () => setConfirmDelete(true) },
        ]}
      />
      <Sheet open={confirmDelete} onClose={() => setConfirmDelete(false)} title="ลบบรีฟนี้?">
        <p className="muted">ไอเดียบนบอร์ดยังอยู่ครบ ลบแค่บรีฟ</p>
        <Button
          block
          variant="danger"
          onClick={() => {
            deleteBrief(brief.id);
            navigate(`/studio/${project.id}`, { replace: true });
          }}
        >
          ลบบรีฟ
        </Button>
      </Sheet>
    </>
  );
}

function Slot({
  num,
  name,
  need,
  hint,
  empty,
  off,
  extra,
  children,
}: {
  num: number;
  name: string;
  need: 'req' | 'skip' | 'opt';
  hint?: string;
  empty?: boolean;
  off?: boolean;
  extra?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className={`slot ${empty && need === 'req' ? 'slot--missing' : ''} ${off ? 'slot--off' : ''}`}>
      <span className="slot__num">{num}</span>
      <div className="slot__body">
        <div className="slot__title">
          <b>{name}</b>
          <NeedTag need={need} />
          {extra}
        </div>
        {hint && <p className="slot__hint">{hint}</p>}
        {children}
      </div>
    </div>
  );
}

function PickSlotView({
  slotKey,
  num,
  name,
  need,
  hint,
  skipNote,
  brief,
  preset,
  onChange,
  onAdd,
  onEdit,
  children,
}: {
  slotKey: PickSlotKey;
  num: number;
  name: string;
  need: 'req' | 'skip' | 'opt';
  hint?: string;
  skipNote?: string;
  brief: Brief;
  preset: Preset | null;
  onChange: (next: Brief) => void;
  onAdd: () => void;
  onEdit: (id: string) => void;
  children?: React.ReactNode;
}) {
  const slot = brief[slotKey];
  const kit = kitPart(slotKey, preset);
  const set = (patch: Partial<typeof slot>) => onChange({ ...brief, [slotKey]: { ...slot, ...patch } });
  const empty = slotState(brief, slotKey, preset) === 'empty';
  const canSkip = need !== 'req';

  return (
    <Slot
      num={num}
      name={name}
      need={need}
      hint={slot.off ? undefined : hint}
      empty={empty}
      off={slot.off}
      extra={
        canSkip && (
          <button type="button" className="slot__skip" onClick={() => set({ off: !slot.off })}>
            {slot.off ? '+ ใส่' : need === 'skip' ? 'ข้ามช่องนี้' : 'ไม่ใส่'}
          </button>
        )
      }
    >
      {slot.off ? (
        <p className="sm muted">
          {skipNote ? `ข้าม · ${skipNote}` : need === 'skip' ? 'ข้ามแล้ว · ไม่ขึ้นในบรีฟที่ส่งทีม' : 'ไม่ใส่ (ไม่บังคับ)'}
        </p>
      ) : (
        <div className="slot__vals">
          {kit && (
            <label className="val">
              <input type="checkbox" checked={slot.kit} onChange={(e) => set({ kit: e.target.checked })} />
              <KitTag />
              <span className="val__text">{kit}</span>
            </label>
          )}
          {slot.items.map((item) => (
            <div key={item.id} className="val">
              {slot.items.length > 1 && (
                <input
                  type="radio"
                  name={`pick-${slotKey}`}
                  aria-label={`เลือก ${item.text}`}
                  checked={slot.pick === item.id}
                  onChange={() => set({ pick: item.id })}
                />
              )}
              <button type="button" className="val__text val__btn" onClick={() => onEdit(item.id)}>
                "{item.text}"
              </button>
            </div>
          ))}
          {slot.items.length > 1 && <p className="sm muted">มีหลายอัน · เลือก 1</p>}
          {empty && <p className="slot__empty">ยังว่าง · {need === 'req' ? 'ต้องเติมก่อนไฟนอล' : 'เติมหรือข้ามได้'}</p>}
          <button type="button" className="brow brow--add" onClick={onAdd}>
            + {slot.items.length ? 'เพิ่มตัวเลือก' : 'เติม'}
          </button>
          {children}
        </div>
      )}
    </Slot>
  );
}

/** The numbered Context points, each with its inserts / texts. */
export function ContextList({
  brief,
  ideas,
  onEdit,
  onAddTo,
  dragHandle,
  type,
}: {
  brief: Brief;
  ideas: Idea[];
  type?: ClipTypeInfo;
  onEdit: (id: string) => void;
  onAddTo?: (pointId: string, slot: 'insert' | 'text') => void;
  dragHandle?: (point: ContextItem, n: number) => React.ReactNode;
}) {
  if (!brief.context.length) return <p className="slot__empty">ยังว่าง · ใส่ของที่ติดสติกเกอร์ POINT</p>;
  return (
    <ol className="ctx">
      {brief.context.map((point, n) => {
        const idea = ideas.find((i) => i.id === point.ideaId);
        const shoot = point.shoot;
        const must = idea?.stickers.includes('must');
        return (
          <li key={point.id} className="ctx__item" data-id={point.id}>
            {dragHandle?.(point, n)}
            <span className="ctx__num mono">{String(n + 1).padStart(2, '0')}</span>
            <Thumb item={point} ideas={ideas} n={n} />
            <div className="ctx__body">
              <button type="button" className="ctx__text" onClick={() => onEdit(point.id)}>
                <b>{point.text}</b>
                {point.time && <span className="mono sm muted"> {point.time}</span>}
              </button>
              <span className={`sm ${shoot ? 'warn' : 'muted'}`}>
                {type?.id === 'vlog' && !shoot && `ฟุต ${point.inserts.length} ชิ้น · `}
                {type?.id && type.id !== 'vlog' && !shoot && `${type.itemLine} · `}
                {shoot
                  ? 'ยังไม่มีฟุต · ต้องถ่าย'
                  : idea
                    ? ideaSource(idea)
                    : point.url
                      ? 'ลิงก์'
                      : point.image
                        ? 'รูป'
                        : 'พิมพ์ในบรีฟ'}
              </span>
              <span className="ctx__pins">
                {must && <span className="pin pin--sm pin--must">MUST</span>}
                {point.inserts.map((i) => (
                  <button key={i.id} type="button" className="pin pin--sm pin--insert" onClick={() => onEdit(i.id)}>
                    ▣ {i.text}
                  </button>
                ))}
                {point.texts.map((t) => (
                  <button key={t.id} type="button" className="pin pin--sm pin--text" onClick={() => onEdit(t.id)}>
                    T {t.text}
                  </button>
                ))}
                {onAddTo && (
                  <>
                    <button type="button" className="pin pin--sm" onClick={() => onAddTo(point.id, 'insert')}>
                      + แทรกภาพ
                    </button>
                    <button type="button" className="pin pin--sm" onClick={() => onAddTo(point.id, 'text')}>
                      + ข้อความ
                    </button>
                  </>
                )}
              </span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

function MustCard({ brief, onChange, type }: { brief: Brief; onChange: (next: Brief) => void; type: ClipTypeInfo }) {
  const [text, setText] = useState('');
  const done = brief.must.filter((m) => m.done).length;
  return (
    <section className="card bk">
      <div className="bk__head">
        <span className="tag tag--must">{type.id === 'review' ? 'ต้องมี · ข้อบังคับแบรนด์' : 'ต้องมี · เช็กก่อนถ่าย'}</span>
        {type.suggest.includes('must') && !brief.must.length && <span className="need need--lime">แนะนำ</span>}
        <span className="mono sm">
          {done} / {brief.must.length}
        </span>
      </div>
      {brief.must.map((m) => (
        <div key={m.id} className="brow">
          <input
            type="checkbox"
            id={`must-${m.id}`}
            checked={m.done}
            onChange={(e) =>
              onChange({
                ...brief,
                must: brief.must.map((x) => (x.id === m.id ? { ...x, done: e.target.checked } : x)),
              })
            }
          />
          <label htmlFor={`must-${m.id}`} className={`brow__main ${m.done ? 'is-done' : ''}`}>
            {m.text}
          </label>
          <IconButton
            icon="close"
            label={`เอา ${m.text} ออก`}
            className="icon-btn--sm"
            onClick={() => onChange({ ...brief, must: brief.must.filter((x) => x.id !== m.id) })}
          />
        </div>
      ))}
      <form
        className="input-row"
        onSubmit={(e) => {
          e.preventDefault();
          if (!text.trim()) return;
          onChange({ ...brief, must: [...brief.must, { id: newId(), text: text.trim(), done: false }] });
          setText('');
        }}
      >
        <input
          id="must-new"
          className="input"
          placeholder="+ เพิ่มสิ่งที่ต้องมี"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <Button size="sm" type="submit" variant="soft">
          เพิ่ม
        </Button>
      </form>
    </section>
  );
}

function ExtraCard({
  title,
  items,
  tag,
  suggested,
  ideas,
  onEdit,
  onAdd,
}: {
  title: string;
  items: BriefItem[];
  tag: 'ref' | 'note';
  suggested?: boolean;
  ideas: Idea[];
  onEdit: (id: string) => void;
  onAdd: () => void;
}) {
  if (!items.length)
    return (
      <button type="button" className="extra-add" onClick={onAdd}>
        + {title} {suggested ? <span className="need need--lime">แนะนำ</span> : <NeedTag need="opt" />}
      </button>
    );
  return (
    <section className="card bk">
      <div className="bk__head">
        <b>{title}</b>
        <NeedTag need="opt" />
      </div>
      {items.map((item, n) => (
        <button key={item.id} type="button" className="brow brow--btn" onClick={() => onEdit(item.id)}>
          {tag === 'ref' ? (
            <Thumb item={item} ideas={ideas} n={n} size="sm" />
          ) : (
            <span className="tag tag--note">NOTE</span>
          )}
          <span className="brow__main">{item.text}</span>
        </button>
      ))}
      <button type="button" className="brow brow--add" onClick={onAdd}>
        + เพิ่ม
      </button>
    </section>
  );
}

/** "+ เพิ่มบอร์ด": pull another board's stickered ideas into the brief. */
function AddSourceSheet({
  open,
  brief,
  onClose,
  onSave,
}: {
  open: boolean;
  brief: Brief;
  onClose: () => void;
  onSave: (next: Brief) => void;
}) {
  const boards = useStore((s) => s.boards);
  const projects = useStore((s) => s.projects);
  const ideas = useStore((s) => s.ideas);
  const presets = useStore((s) => s.presets);
  const left = boards.filter((b) => !brief.boardIds.includes(b.id));
  return (
    <Sheet open={open} onClose={onClose} eyebrow="ที่มา" title="เพิ่มบอร์ด">
      <p className="muted sm">ของในบอร์ดที่เพิ่มจะลงช่องตามสติกเกอร์ ต่อท้ายของที่มีอยู่</p>
      {left.length === 0 && <p className="muted">ทุกบอร์ดอยู่ในบรีฟนี้แล้ว</p>}
      {left.map((b) => {
        const own = ideas.filter((i) => i.boardId === b.id);
        return (
          <button
            key={b.id}
            type="button"
            className="brow brow--btn"
            onClick={() => {
              onSave(fillFromBoards(brief, [b.id], { ideas, presets, boards }));
              onClose();
            }}
          >
            <span className="brow__main">
              <b>{b.name}</b>
              <span className="sm muted">
                {b.projectId !== brief.projectId && `${projects.find((p) => p.id === b.projectId)?.name} · `}
                ติดสติกเกอร์ {own.filter((i) => i.stickers.length).length} / {own.length}
              </span>
            </span>
            <span aria-hidden="true">+</span>
          </button>
        );
      })}
    </Sheet>
  );
}
