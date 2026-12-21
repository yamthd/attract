import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { SLOTS, missingSlots, slotLine, slotState } from '../../store/brief';
import { useStore } from '../../store/store';
import type { Brief, SlotKey } from '../../store/types';
import { Button } from '../../ui/Button';
import { TopBar } from '../../ui/TopBar';
import { FillSheet, type FillTarget } from './FillSheet';
import { KitTag, NeedTag } from './parts';
import { useBrief } from './useBrief';
import './brief.css';

/** T4 · ก่อนไฟนอลบรีฟ: every slot at a glance; going final needs the required ones filled. */
export function BriefCheckPage() {
  const { brief, project, preset, save } = useBrief();
  const updateBrief = useStore((s) => s.updateBrief);
  const navigate = useNavigate();
  const [fill, setFill] = useState<FillTarget | null>(null);

  if (!brief || !project) return <Navigate to="/studio" replace />;
  const missing = missingSlots(brief, preset);

  const summary = (key: (typeof SLOTS)[number]['key']): string => {
    if (key === 'context') {
      const ins = brief.context.reduce((n, c) => n + c.inserts.length, 0);
      const txt = brief.context.reduce((n, c) => n + c.texts.length, 0);
      return brief.context.length ? `${brief.context.length} ข้อ · แทรกภาพ ${ins} · ข้อความ ${txt}` : 'ยังว่าง';
    }
    const state = slotState(brief, key, preset);
    if (state === 'off') return key === 'hook' ? 'ข้ามแล้ว · คลิปนี้ไม่พูดเปิด' : 'ไม่ใส่ (ไม่บังคับ)';
    return slotLine(brief, key, preset) || 'ยังว่าง';
  };

  const setOff = (key: 'hook' | 'cta' | 'outro' | 'title', off: boolean) =>
    save({ [key]: { ...brief[key], off } } as Partial<Brief>);

  return (
    <>
      <TopBar back={`/brief/${brief.id}`} title="ก่อนไฟนอลบรีฟ" subtitle={`${project.name} › ${brief.name}`} />
      <div className="page bpage">
        <div className={`check-banner ${missing.length ? '' : 'check-banner--ok'}`}>
          <b>{missing.length ? `ยังขาด ${missing.length} ช่องบังคับ` : 'ช่องบังคับครบแล้ว'}</b>
          <span className="sm">
            {missing.length
              ? `${missing.map((m) => `ช่อง ${m.num} ${m.name}`).join(' · ')} ยังว่าง · ช่องอื่นข้ามได้`
              : 'พร้อมไปไฟนอล'}
          </span>
        </div>

        <section className="card bk bk--slots">
          {SLOTS.map((s) => {
            const state = slotState(brief, s.key, preset);
            const icon = state === 'done' ? '✓' : state === 'off' || s.need !== 'req' ? '–' : '!';
            return (
              <div key={s.key} className={`slot ${state === 'off' ? 'slot--off' : ''}`}>
                <span
                  className={`check-ic ${icon === '!' ? 'check-ic--warn' : icon === '✓' ? 'check-ic--ok' : ''}`}
                  aria-label={icon === '✓' ? 'ครบ' : icon === '!' ? 'ยังขาด' : 'ข้าม'}
                >
                  {icon}
                </span>
                <div className="slot__body">
                  <div className="slot__title">
                    <b>
                      {s.num} {s.name}
                    </b>
                    <NeedTag need={s.need} />
                  </div>
                  <span className="sm muted">{summary(s.key)}</span>
                </div>
                {state === 'off' && s.key !== 'context' ? (
                  <button type="button" className="pin" onClick={() => setOff(s.key as 'hook', false)}>
                    เปิดใช้
                  </button>
                ) : state === 'empty' ? (
                  <button type="button" className="pin" onClick={() => setFill({ slot: s.key as SlotKey })}>
                    {s.need === 'req' ? 'เติม' : '+ ใส่'}
                  </button>
                ) : null}
              </div>
            );
          })}
        </section>

        <section className="card bk">
          <b>เสริมบรีฟ</b>
          <div className="brow">
            เสียง/เพลง ·{' '}
            {[brief.soundKit && preset?.music.trim(), ...brief.sound.map((x) => x.text)].filter(Boolean).join(' + ') ||
              'ไม่ใส่'}
            {brief.soundKit && preset?.music.trim() && <KitTag />}
          </div>
          <div className="brow">ต้องมี · {brief.must.length} ข้อ</div>
          {brief.unsorted.length > 0 && (
            <div className="brow warn">ยังไม่ได้จัดช่อง {brief.unsorted.length} ชิ้น · ไม่ขึ้นในบรีฟที่ส่งทีม</div>
          )}
        </section>

        <p className="bnote">กด “ไปไฟนอล” ได้เมื่อช่องบังคับครบ · ช่องที่ข้ามไม่ขึ้นในบรีฟที่ส่งทีม</p>
      </div>
      <div className="action-bar">
        <Button
          block
          disabled={missing.length > 0}
          onClick={() => {
            if (brief.status !== 'final') updateBrief(brief.id, { status: 'final', version: brief.version + 1 });
            navigate(`/brief/${brief.id}/final`);
          }}
        >
          ไปไฟนอลบรีฟ ›
        </Button>
      </div>
      <FillSheet brief={brief} target={fill} onClose={() => setFill(null)} onSave={(next) => save(next)} />
    </>
  );
}
