import { Navigate, useParams } from 'react-router-dom';
import { briefToText } from '../../store/brief';
import { useStore } from '../../store/store';
import { Button, IconButton } from '../../ui/Button';
import { TopBar } from '../../ui/TopBar';
import { useToast } from '../../ui/useToast';
import './brief.css';
import { ideaPicture } from '../../store/types';

const tones = ['var(--olive)', 'var(--sage)', 'var(--tan)', 'var(--sand)', 'var(--ink)', 'var(--moss)'];

/** R3 · สรุปบรีฟ: one card per topic, ready to send to the team. */
export function BriefSummaryPage() {
  const { briefId = '' } = useParams();
  const brief = useStore((s) => s.briefs.find((b) => b.id === briefId));
  const project = useStore((s) => s.projects.find((p) => p.id === brief?.projectId));
  const board = useStore((s) => s.boards.find((b) => b.id === brief?.boardId));
  const ideas = useStore((s) => s.ideas);
  const toast = useToast();

  if (!brief || !project) return <Navigate to="/studio" replace />;

  const pictures = brief.shots
    .map((s) => {
      const idea = ideas.find((i) => i.id === s.ideaId);
      return idea && ideaPicture(idea);
    })
    .filter((src): src is string => Boolean(src));
  const done = brief.checklist.filter((c) => c.done).length;
  const missing = [!brief.hook && 'ฮุก', brief.shots.length === 0 && 'ช็อต', !brief.caption && 'แคปชัน'].filter(
    Boolean,
  );

  const cards = [
    { tag: '#hook', text: brief.hook },
    {
      tag: '#shotlist',
      text: brief.shots
        .map((s, n) => `${n + 1}. ${s.title || '—'}${s.duration ? ` (${s.duration})` : ''}`)
        .join('\n'),
      note: `${brief.shots.length} ช็อต`,
    },
    { tag: '#mood', text: brief.mood },
    {
      tag: '#must',
      text: brief.checklist.map((c) => `${c.done ? '☑' : '☐'} ${c.text}`).join('\n'),
      note: brief.checklist.length ? `${done}/${brief.checklist.length}` : undefined,
    },
    { tag: '#sound', text: brief.music },
    { tag: '#caption', text: brief.caption },
  ].filter((c) => c.text.trim());

  const text = briefToText(brief);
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
        await navigator.share({ title: `บรีฟ: ${brief.title}`, text });
      } catch {
        /* the user closed the share sheet */
      }
    } else {
      await copy();
    }
  };

  return (
    <>
      <TopBar
        back={`/brief/${brief.id}`}
        title="สรุปบรีฟ"
        subtitle={[project.name, board?.name].filter(Boolean).join(' › ')}
        actions={<IconButton icon="edit" label="แก้บรีฟ" to={`/brief/${brief.id}`} />}
      />

      <div className="page summary">
        <p className="summary__status">
          <span className={`status-chip ${missing.length === 0 ? 'status-chip--final' : ''}`}>
            {missing.length === 0 ? 'พร้อมส่งต่อ' : 'ยังไม่ครบ'}
          </span>
          {missing.length === 0 ? 'ทุกช่องครบ' : `ยังขาด ${missing.join(' · ')}`}
        </p>

        <header className="card summary__head">
          <h1 className="summary__title">
            the <span className="summary__script">{brief.title || project.name}</span> brief
          </h1>
          <dl className="summary__meta">
            {[
              ['ลง', brief.platform],
              ['ยาว', brief.length],
              ['เป้า', brief.goal],
              ['ถ่าย', brief.shootDate],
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
        </div>

        {cards.length === 0 ? (
          <p className="muted">ยังไม่มีเนื้อหา · กลับไปเติมบรีฟก่อน</p>
        ) : (
          <div className="pin-grid">
            {cards.map((card, n) => (
              <article key={card.tag} className="pin-card">
                <span className="pin-card__clip" aria-hidden="true" />
                <span
                  className="pin-card__art"
                  style={
                    pictures[n]
                      ? { backgroundImage: `url(${pictures[n]})` }
                      : { background: tones[n % tones.length] }
                  }
                  aria-hidden="true"
                >
                  {card.note && <span className="pin-card__note">{card.note}</span>}
                </span>
                <h3>{card.tag}</h3>
                <p>{card.text}</p>
              </article>
            ))}
          </div>
        )}
      </div>

      <div className="action-bar summary__actions">
        <Button variant="white" icon="copy" onClick={copy}>
          คัดลอก
        </Button>
        <Button variant="white" icon="print" onClick={() => window.print()}>
          PDF
        </Button>
        <Button icon="share" onClick={share}>
          แชร์
        </Button>
      </div>
      {toast.element}
    </>
  );
}
