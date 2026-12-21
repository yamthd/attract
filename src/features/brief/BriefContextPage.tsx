import { useRef, useState, type PointerEvent } from 'react';
import { Navigate } from 'react-router-dom';
import { bindItem } from '../../store/brief';
import type { Brief, ContextItem } from '../../store/types';
import { Button, IconButton } from '../../ui/Button';
import { TopBar } from '../../ui/TopBar';
import { ContextList } from './BriefPage';
import { FillSheet, type FillTarget } from './FillSheet';
import { ItemSheet } from './ItemSheet';
import { Thumb } from './parts';
import { useBrief } from './useBrief';
import './brief.css';

function move<T>(list: T[], from: number, to: number): T[] {
  const next = [...list];
  const [it] = next.splice(from, 1);
  next.splice(to, 0, it);
  return next;
}

/** T3 · ช่อง 3 Context: put the points in order and tie inserts (3.1) and texts (3.2) to them. */
export function BriefContextPage() {
  const { brief, project, ideas, save } = useBrief();
  const [fill, setFill] = useState<FillTarget | null>(null);
  const [editing, setEditing] = useState<string | null>(null);
  const drag = useRef<{ id: string; y: number } | null>(null);
  const [dragging, setDragging] = useState<string | null>(null);

  if (!brief || !project) return <Navigate to="/studio" replace />;
  const update = (next: Brief) => save(next);
  const back = `/brief/${brief.id}`;

  // Drag by the grip: the point swaps with its neighbour each time it passes the middle of one.
  const onDown = (point: ContextItem) => (e: PointerEvent<HTMLButtonElement>) => {
    drag.current = { id: point.id, y: e.clientY };
    setDragging(point.id);
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e: PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d) return;
    const rows = [...document.querySelectorAll<HTMLElement>('.ctx__item')];
    const from = brief.context.findIndex((c) => c.id === d.id);
    const to = rows.findIndex((r) => {
      const box = r.getBoundingClientRect();
      return e.clientY >= box.top && e.clientY <= box.bottom;
    });
    if (to >= 0 && to !== from) save({ context: move(brief.context, from, to) });
  };
  const onUp = () => {
    drag.current = null;
    setDragging(null);
  };

  const loose = [
    ...brief.looseInserts.map((i) => ['insert', i] as const),
    ...brief.looseTexts.map((i) => ['text', i] as const),
  ];

  return (
    <>
      <TopBar back={back} title="ช่อง 3 · Context" subtitle={`${project.name} › ${brief.name}`} />
      <div className="page bpage">
        <p className="muted sm">ลากเพื่อเรียงลำดับ · แต่ละข้อผูกภาพแทรก (3.1) กับข้อความแทรก (3.2) ของตัวเองได้</p>
        <section className={`card bk ${dragging ? 'is-dragging' : ''}`}>
          <span className="sm muted">{brief.context.length} ข้อ</span>
          <ContextList
            brief={brief}
            ideas={ideas}
            onEdit={setEditing}
            onAddTo={(pointId, slot) => setFill({ slot, pointId })}
            dragHandle={(point, n) => (
              <span className="ctx__grip-wrap">
                <button
                  type="button"
                  className={`grip ${dragging === point.id ? 'grip--on' : ''}`}
                  aria-label={`ลากเพื่อย้ายข้อ ${n + 1}`}
                  onPointerDown={onDown(point)}
                  onPointerMove={onMove}
                  onPointerUp={onUp}
                  onPointerCancel={onUp}
                >
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </button>
                <span className="ctx__arrows">
                  <IconButton
                    icon="up"
                    label={`เลื่อนข้อ ${n + 1} ขึ้น`}
                    className="icon-btn--sm"
                    disabled={n === 0}
                    onClick={() => save({ context: move(brief.context, n, n - 1) })}
                  />
                  <IconButton
                    icon="down"
                    label={`เลื่อนข้อ ${n + 1} ลง`}
                    className="icon-btn--sm"
                    disabled={n === brief.context.length - 1}
                    onClick={() => save({ context: move(brief.context, n, n + 1) })}
                  />
                </span>
              </span>
            )}
          />
          <Button variant="soft" block onClick={() => setFill({ slot: 'context' })}>
            + เพิ่มข้อ
          </Button>
        </section>

        <section className="card bk">
          <div className="bk__head">
            <b>ภาพแทรก / ข้อความที่ยังไม่ผูก</b>
          </div>
          <p className="muted sm">เลือกข้อที่จะแทรก หรือปล่อยไว้ใช้ตรงไหนก็ได้</p>
          {loose.length === 0 && <p className="muted sm">ผูกครบแล้ว</p>}
          {loose.map(([kind, item], n) => (
            <div key={item.id} className="brow">
              {kind === 'insert' ? (
                <Thumb item={item} ideas={ideas} n={n} size="sm" />
              ) : (
                <span className="tag tag--text">TEXT</span>
              )}
              <span className="brow__main">{item.text}</span>
              <select
                className="pin pin--select"
                aria-label={`ผูก ${item.text} กับข้อ`}
                value=""
                onChange={(e) => update(bindItem(brief, item.id, e.target.value))}
              >
                <option value="" disabled>
                  ผูกกับข้อ ▾
                </option>
                {brief.context.map((c, i) => (
                  <option key={c.id} value={c.id}>
                    {String(i + 1).padStart(2, '0')} {c.text}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </section>
      </div>
      <div className="action-bar">
        <Button block to={back}>
          เสร็จ กลับไปโครงคลิป
        </Button>
      </div>
      <FillSheet brief={brief} target={fill} onClose={() => setFill(null)} onSave={update} />
      <ItemSheet brief={brief} itemId={editing} onClose={() => setEditing(null)} onSave={update} />
    </>
  );
}
