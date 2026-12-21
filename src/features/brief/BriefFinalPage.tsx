import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { cssUrl } from '../../lib/image';
import { briefToText, missingSlots, toShoot } from '../../store/brief';
import { useStore } from '../../store/store';
import { Button, IconButton } from '../../ui/Button';
import { TopBar } from '../../ui/TopBar';
import { useToast } from '../../ui/useToast';
import { clipTypeOf } from '../../store/clipTypes';
import { menuCards } from './menu';
import { useBrief } from './useBrief';
import './brief.css';

const tones = ['var(--ink)', 'var(--olive)', 'var(--sage)', 'var(--ink)', 'var(--tan)'];

/** Who gets which cards when the brief is passed on. */
const roles = [
  { id: 'shoot', name: 'ช่างภาพ', letter: 'ก', color: 'var(--olive)', tags: ['#context', '#must', '#mood'] },
  {
    id: 'edit',
    name: 'คนตัดต่อ',
    letter: 'ต',
    color: 'var(--sage)',
    tags: ['#title', '#hook', '#context', '#sound', '#caption', '#mood'],
  },
];

/** Keeps the header and the parts of the text brief the chosen roles need. */
function textFor(text: string, tags: Set<string>): string {
  const [head, ...blocks] = text.split('\n\n');
  return [head, ...blocks.filter((b) => tags.has(b.split('\n')[0]))].join('\n\n');
}

/** A3 · ไฟนอลบรีฟ: the brief menu, must-haves, and passing it on to the team. */
export function BriefFinalPage() {
  const { brief, project, preset, ideas } = useBrief();
  const updateBrief = useStore((s) => s.updateBrief);
  const toast = useToast();
  const [sendTo, setSendTo] = useState<string[]>(roles.map((r) => r.id));

  if (!brief || !project) return <Navigate to="/studio" replace />;
  if (missingSlots(brief, preset).length) return <Navigate to={`/brief/${brief.id}/check`} replace />;

  const shoot = toShoot(brief);
  const cards = menuCards(brief, preset, ideas);
  const done = brief.must.filter((m) => m.done).length;
  const tags = new Set(roles.filter((r) => sendTo.includes(r.id)).flatMap((r) => r.tags));
  const text = textFor(briefToText(brief, preset), tags);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      toast.show('คัดลอกบรีฟแล้ว');
    } catch {
      toast.show('คัดลอกไม่ได้ในเบราว์เซอร์นี้');
    }
  };
  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: `บรีฟ: ${brief.name}`, text });
        return;
      } catch {
        return; // closed the share sheet
      }
    }
    await copy();
  };

  return (
    <>
      <TopBar
        back={`/brief/${brief.id}`}
        title="ไฟนอลบรีฟ"
        subtitle={`${brief.name} · ${brief.status === 'final' ? `ไฟนอล v${brief.version}` : 'ร่าง'}`}
        actions={<IconButton icon="edit" label="แก้บรีฟ" to={`/brief/${brief.id}`} />}
      />

      <div className="page bpage final">
        <p className="final__status">
          <span className="need need--lime">พร้อมส่งต่อ</span>
          <span className="sm muted">ช่องบังคับครบ{shoot.length ? ` · ${shoot.length} ช็อตยังต้องถ่าย` : ''}</span>
        </p>

        <header className="card summary__head">
          <h1 className="summary__title">
            the <span className="summary__script">{brief.name}</span> brief
          </h1>
          <dl className="summary__meta">
            {[
              ['ประเภท', clipTypeOf(brief).id ? clipTypeOf(brief).name : ''],
              ['ลง', brief.channels.join(' · ')],
              ['ยาว', brief.length],
              ['KIT', preset?.name ?? ''],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="label">{k}</dt>
                <dd>{v || '—'}</dd>
              </div>
            ))}
          </dl>
        </header>

        <div className="section-head">
          <h2>brief menu</h2>
          <Link className="sm" to={`/brief/${brief.id}/sheet`}>
            ดูทั้งแผ่น ›
          </Link>
        </div>
        <div className="pin-grid">
          {cards.map((card, n) => (
            <Link key={card.tag} to={`/brief/${brief.id}/sheet`} className="pin-card">
              <span className="pin-card__clip" aria-hidden="true" />
              <span
                className="pin-card__art"
                style={
                  card.picture ? { backgroundImage: cssUrl(card.picture) } : { background: tones[n % tones.length] }
                }
                aria-hidden="true"
              >
                <span className="pin-card__note">{card.cap}</span>
              </span>
              <h3>{card.tag}</h3>
              <p>{card.text}</p>
            </Link>
          ))}
        </div>

        {brief.must.length > 0 && (
          <section className="card bk">
            <div className="bk__head">
              <b>#must · เช็กก่อนถ่าย</b>
              <span className="sm muted">
                {done} / {brief.must.length}
              </span>
            </div>
            {brief.must.map((m) => (
              <label key={m.id} className="brow">
                <input
                  type="checkbox"
                  checked={m.done}
                  onChange={(e) =>
                    // Ticking off must-haves on set doesn't reopen the brief as a draft.
                    updateBrief(brief.id, {
                      must: brief.must.map((x) => (x.id === m.id ? { ...x, done: e.target.checked } : x)),
                    })
                  }
                />
                <span className={`brow__main ${m.done ? 'is-done' : ''}`}>{m.text}</span>
              </label>
            ))}
          </section>
        )}

        <section className="card bk">
          <div className="bk__head">
            <b>ส่งต่อให้ใคร</b>
          </div>
          <p className="sm muted">แต่ละคนได้เฉพาะการ์ดที่ต้องใช้</p>
          {roles.map((r) => (
            <label key={r.id} className="brow">
              <span className="avatar" style={{ background: r.color }} aria-hidden="true">
                {r.letter}
              </span>
              <span className="brow__main">
                <b>{r.name}</b>
                <span className="role-tags">
                  {r.tags
                    .filter((t) => cards.some((c) => c.tag === t) || (t === '#must' && brief.must.length))
                    .map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                </span>
              </span>
              <input
                type="checkbox"
                aria-label={`ส่งให้${r.name}`}
                checked={sendTo.includes(r.id)}
                onChange={() =>
                  setSendTo((list) => (list.includes(r.id) ? list.filter((x) => x !== r.id) : [...list, r.id]))
                }
              />
            </label>
          ))}
        </section>

        <div>
          <span className="label">ส่งเป็น</span>
          <div className="fmt-row">
            <button type="button" className="fmt" onClick={share} disabled={!sendTo.length}>
              ข้อความ<i>แชร์ / คัดลอก</i>
            </button>
            <Link className="fmt" to={`/brief/${brief.id}/sheet`}>
              ทั้งแผ่น<i>เปิดดู / แคปจอ</i>
            </Link>
            <Link className="fmt" to={`/brief/${brief.id}/sheet?print=1`}>
              PDF<i>ปริ้นต์ไปกองถ่าย</i>
            </Link>
          </div>
        </div>
      </div>

      <div className="action-bar">
        <Button variant="white" icon="copy" onClick={copy} disabled={!sendTo.length}>
          คัดลอก
        </Button>
        <Button icon="share" onClick={share} disabled={!sendTo.length}>
          {sendTo.length === roles.length ? 'ส่งให้ทั้งทีม' : `ส่งให้${roles.find((r) => r.id === sendTo[0])?.name ?? ''}`}
        </Button>
      </div>
      {toast.element}
    </>
  );
}
