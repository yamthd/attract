import { useEffect, useRef, useState } from 'react';
import { Navigate, useSearchParams } from 'react-router-dom';
import { cssUrl } from '../../lib/image';
import { slotLine } from '../../store/brief';
import { ideaPicture } from '../../store/types';
import { Button } from '../../ui/Button';
import { TopBar } from '../../ui/TopBar';
import { clipTypeOf } from '../../store/clipTypes';
import { menuCards } from './menu';
import { useBrief } from './useBrief';
import './brief.css';

const tones = ['var(--sage)', 'var(--sand)', 'var(--tan)', 'var(--moss)', 'var(--olive)'];
const PAPER_W = 1280;
const PAPER_H = 880;

/** A3x · บรีฟทั้งแผ่น: the whole brief on one landscape sheet, to screenshot or print as PDF. */
export function BriefSheetPage() {
  const { brief, project, preset, ideas } = useBrief();
  const [params] = useSearchParams();
  const wrap = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.3);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(Math.min(1, el.clientWidth / PAPER_W)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [brief]);

  useEffect(() => {
    if (params.get('print') !== '1') return;
    const t = window.setTimeout(() => window.print(), 400);
    return () => window.clearTimeout(t);
  }, [params]);

  if (!brief || !project) return <Navigate to="/studio" replace />;

  const top = menuCards(brief, preset, ideas).filter((c) => ['#title', '#hook', '#sound'].includes(c.tag));
  const caption = [
    slotLine(brief, 'outro', preset) && ['OUTRO', slotLine(brief, 'outro', preset)],
    slotLine(brief, 'cta', preset) && ['CTA', slotLine(brief, 'cta', preset)],
  ].filter(Boolean) as string[][];

  return (
    <>
      <TopBar back={`/brief/${brief.id}/final`} title="บรีฟทั้งแผ่น" subtitle={brief.name} />
      <div className="page sheet-page">
        <div className="paper-frame" ref={wrap} style={{ height: PAPER_H * scale }}>
          <article className="paper" style={{ transform: `scale(${scale})` }}>
            <header className="paper__head">
              <h1>
                the <span className="summary__script">{brief.name}</span> brief menu
              </h1>
              <p className="mono">
                {[clipTypeOf(brief).id && clipTypeOf(brief).name, brief.name, project.name].filter(Boolean).join(' · ')}
                <br />
                {[...brief.channels, brief.length].filter(Boolean).join(' · ') || '—'}
                <br />
                {preset ? `KIT ${preset.name}` : 'ไม่ใช้ KIT'}
              </p>
            </header>
            <div className="paper__top">
              {top.map((c, n) => (
                <div key={c.tag} className="paper__col">
                  <div className="paper__print">
                    <span className="pin-card__clip" aria-hidden="true" />
                    <div
                      className="paper__im"
                      style={
                        c.picture
                          ? { backgroundImage: cssUrl(c.picture) }
                          : { background: n % 2 ? 'var(--olive)' : 'var(--ink)' }
                      }
                    >
                      <span>{c.cap}</span>
                    </div>
                  </div>
                  <h2>{c.tag}</h2>
                  <p>{c.text}</p>
                </div>
              ))}
            </div>
            <div className="paper__bottom">
              <section className="paper__ctx">
                <div className="paper__row">
                  <h2>#context</h2>
                  <span className="mono">
                    {brief.context.length} {clipTypeOf(brief).unit} · เรียงตามลำดับในคลิป
                  </span>
                </div>
                <div className="paper__frames">
                  {brief.context.slice(0, 6).map((c, n) => {
                    const idea = ideas.find((i) => i.id === c.ideaId);
                    const src = c.image ?? (idea && ideaPicture(idea));
                    const shoot = c.shoot;
                    const notes = [
                      idea?.stickers.includes('must') && 'MUST',
                      c.inserts.length && `แทรก ${c.inserts.map((i) => i.text).join(', ')}`,
                      c.texts.length && `text ${c.texts.map((t) => t.text).join(', ')}`,
                      shoot && 'ต้องถ่ายเพิ่ม',
                      c.time,
                    ].filter(Boolean);
                    return (
                      <div key={c.id} className="paper__fr">
                        <div
                          className={`paper__im2 ${shoot ? 'paper__im2--empty' : ''}`}
                          style={
                            src
                              ? { backgroundImage: cssUrl(src) }
                              : shoot
                                ? undefined
                                : { background: tones[n % tones.length] }
                          }
                        >
                          <span>{String(n + 1).padStart(2, '0')}</span>
                        </div>
                        <b>{c.text}</b>
                        <span>{notes.join(' · ')}</span>
                      </div>
                    );
                  })}
                  {brief.context.length > 6 && <span className="mono">+{brief.context.length - 6} ข้อ</span>}
                </div>
              </section>
              <section className="paper__side">
                <h2>#must</h2>
                <div className="paper__box">
                  {brief.must.length
                    ? brief.must.map((m) => (
                        <div key={m.id}>
                          {m.done ? '☑' : '☐'} {m.text}
                        </div>
                      ))
                    : '—'}
                </div>
              </section>
              <section className="paper__side">
                <h2>#caption</h2>
                <div className="paper__box">
                  {caption.map(([k, v]) => (
                    <div key={k}>
                      <span className="mono">{k}</span>
                      <br />
                      {v}
                    </div>
                  ))}
                  {brief.caption.trim() && <p>{brief.caption.trim()}</p>}
                  {preset?.hashtags.trim() && <p className="mono">{preset.hashtags.trim()}</p>}
                </div>
              </section>
            </div>
            <footer className="paper__foot mono">
              made in Attract · {brief.status === 'final' ? `ไฟนอล v${brief.version}` : 'ร่าง'}
            </footer>
          </article>
        </div>
        <p className="muted sm sheet-page__hint">แคปจอเพื่อส่งเป็นรูป หรือกด PDF เพื่อปริ้นต์</p>
      </div>
      <div className="action-bar">
        <Button icon="print" onClick={() => window.print()}>
          PDF
        </Button>
      </div>
    </>
  );
}
