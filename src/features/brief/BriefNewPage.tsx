import { useState } from 'react';
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { CHANNELS, LENGTHS } from '../../store/brief';
import { useStore } from '../../store/store';
import type { Preset } from '../../store/types';
import { Button } from '../../ui/Button';
import { TopBar } from '../../ui/TopBar';
import { NeedTag } from './parts';
import { useBrief } from './useBrief';
import './brief.css';

/** B1 → A2s-0: choose the boards to take ideas from, then the three setup questions. */
export function BriefNewPage() {
  const [params] = useSearchParams();
  const projectId = params.get('project') ?? '';
  const fromBoards = (params.get('boards') ?? '').split(',').filter(Boolean);
  const project = useStore((s) => s.projects.find((p) => p.id === projectId));
  const allBoards = useStore((s) => s.boards);
  const createBrief = useStore((s) => s.createBrief);
  const navigate = useNavigate();
  const [boardIds, setBoardIds] = useState<string[] | null>(fromBoards.length ? fromBoards : null);
  const [onlyStickered, setOnlyStickered] = useState(true);

  if (!project) return <Navigate to="/studio" replace />;
  const back = fromBoards.length ? `/studio/${project.id}/board/${fromBoards[0]}` : `/studio/${project.id}`;

  if (!boardIds) {
    return (
      <SourceStep
        projectId={project.id}
        projectName={project.name}
        back={back}
        onlyStickered={onlyStickered}
        onOnlyStickered={setOnlyStickered}
        onNext={setBoardIds}
      />
    );
  }

  const names = boardIds.map((id) => allBoards.find((b) => b.id === id)?.name).filter(Boolean);
  return (
    <SetupForm
      title="บรีฟใหม่"
      subtitle={`จากบอร์ด ${names.join(' + ')}`}
      onBack={fromBoards.length ? () => navigate(back) : () => setBoardIds(null)}
      initial={{ channels: [], length: '', presetId: project.presetId }}
      submitLabel="สร้างบรีฟ ›"
      onSubmit={(setup) => {
        const brief = createBrief({
          projectId: project.id,
          boardIds,
          onlyStickered: fromBoards.length ? false : onlyStickered,
          ...setup,
        });
        navigate(`/brief/${brief.id}`, { replace: true });
      }}
    />
  );
}

/** "แก้ ›" from the brief: the same three questions on an existing brief. */
export function BriefSetupEditPage() {
  const { brief, project, save } = useBrief();
  const navigate = useNavigate();
  if (!brief || !project) return <Navigate to="/studio" replace />;
  const presets = useStore.getState().presets;
  return (
    <SetupForm
      title="ตั้งค่าบรีฟ"
      subtitle={brief.name}
      onBack={() => navigate(`/brief/${brief.id}`)}
      initial={brief}
      submitLabel="บันทึก"
      onSubmit={(setup) => {
        const preset = presets.find((p) => p.id === setup.presetId);
        const changedKit = setup.presetId !== brief.presetId;
        save({
          ...setup,
          // A new KIT turns on the parts it has.
          ...(changedKit && {
            hook: { ...brief.hook, kit: Boolean(preset?.intro.trim()) },
            outro: { ...brief.outro, kit: Boolean(preset?.outro.trim()) },
            cta: { ...brief.cta, kit: Boolean(preset?.cta.trim()) },
            soundKit: Boolean(preset?.music.trim()),
          }),
        });
        navigate(`/brief/${brief.id}`);
      }}
    />
  );
}

function SourceStep({
  projectId,
  projectName,
  back,
  onlyStickered,
  onOnlyStickered,
  onNext,
}: {
  projectId: string;
  projectName: string;
  back: string;
  onlyStickered: boolean;
  onOnlyStickered: (on: boolean) => void;
  onNext: (boardIds: string[]) => void;
}) {
  const boards = useStore((s) => s.boards);
  const projects = useStore((s) => s.projects);
  const ideas = useStore((s) => s.ideas);
  const [picked, setPicked] = useState<string[]>([]);
  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const row = (boardId: string, name: string, sub?: string) => {
    const own = ideas.filter((i) => i.boardId === boardId);
    const tagged = own.filter((i) => i.stickers.length > 0).length;
    return (
      <label key={boardId} className="brow brow--pick">
        <input type="checkbox" checked={picked.includes(boardId)} onChange={() => toggle(boardId)} />
        <span className="brow__main">
          <b>{name}</b>
          <span className="sm muted">{sub ?? `ติดสติกเกอร์ ${tagged} / ${own.length}`}</span>
        </span>
        <span className="mono sm">{own.length}</span>
      </label>
    );
  };
  const here = boards.filter((b) => b.projectId === projectId);
  const others = boards.filter((b) => b.projectId !== projectId);

  return (
    <>
      <TopBar back={back} title="บรีฟใหม่" subtitle={projectName} />
      <div className="page bpage">
        <div>
          <h1 className="page-title">ใช้ไอเดียจากบอร์ดไหน?</h1>
          <p className="muted sm">ระบบจะดึงของในบอร์ดที่เลือกใส่เทมเพลตให้ตามสติกเกอร์ แล้วคุณค่อยรีวิวและแก้</p>
        </div>
        <section className="card bk">
          <span className="label">ในโปรเจกต์นี้ · เลือกได้หลายบอร์ด</span>
          {here.length ? here.map((b) => row(b.id, b.name)) : <p className="muted sm">ยังไม่มีบอร์ดย่อยในโปรเจกต์นี้</p>}
          {others.length > 0 && (
            <>
              <span className="label bk__gap">โปรเจกต์อื่น</span>
              {others.map((b) => row(b.id, b.name, projects.find((p) => p.id === b.projectId)?.name))}
            </>
          )}
          <label className="brow">
            <span className="brow__main">ดึงเฉพาะชิ้นที่ติดสติกเกอร์</span>
            <input
              type="checkbox"
              role="switch"
              className="switch"
              checked={onlyStickered}
              onChange={(e) => onOnlyStickered(e.target.checked)}
            />
          </label>
        </section>
      </div>
      <div className="action-bar">
        <Button block disabled={picked.length === 0} onClick={() => onNext(picked)}>
          {picked.length ? `สร้างบรีฟจาก ${picked.length} บอร์ด ›` : 'เลือกอย่างน้อย 1 บอร์ด'}
        </Button>
      </div>
    </>
  );
}

interface Setup {
  channels: string[];
  length: string;
  presetId: string | null;
}

function presetParts(p: Preset): string[] {
  return [p.intro && 'Intro', p.outro && 'Outro', p.cta && 'CTA', p.music && 'เพลง', p.hashtags && '#แท็ก'].filter(
    (x): x is string => Boolean(x),
  );
}

/** A2s-0 · ตั้งค่าก่อนเริ่ม: where it goes up, rough length, which KIT. */
function SetupForm({
  title,
  subtitle,
  onBack,
  initial,
  submitLabel,
  onSubmit,
}: {
  title: string;
  subtitle: string;
  onBack: () => void;
  initial: Setup;
  submitLabel: string;
  onSubmit: (setup: Setup) => void;
}) {
  const presets = useStore((s) => s.presets);
  const [channels, setChannels] = useState(initial.channels);
  const [extra, setExtra] = useState('');
  const [length, setLength] = useState(initial.length);
  const [otherLength, setOtherLength] = useState(Boolean(initial.length) && !LENGTHS.includes(initial.length));
  const [presetId, setPresetId] = useState(initial.presetId ?? '');
  const custom = channels.filter((c) => !CHANNELS.includes(c));
  const [addingChannel, setAddingChannel] = useState(false);

  const toggleChannel = (c: string) =>
    setChannels((list) => (list.includes(c) ? list.filter((x) => x !== c) : [...list, c]));
  const addChannel = () => {
    const c = extra.trim();
    if (c && !channels.includes(c)) setChannels([...channels, c]);
    setExtra('');
    setAddingChannel(false);
  };
  const recent = [...presets].sort((a, b) => b.createdAt - a.createdAt)[0];

  return (
    <>
      <TopBar onBack={onBack} title={title} subtitle={subtitle} />
      <div className="page bpage">
        <div>
          <h1 className="page-title">ตั้งค่าก่อนเริ่ม</h1>
          <p className="muted sm">3 ข้อสั้น ๆ แก้ทีหลังได้</p>
        </div>

        <section className="card bk">
          <div className="bk__head">
            <b>1 · ลงที่ไหน</b>
            <span className="muted sm">เลือกได้หลายอัน</span>
          </div>
          <div className="chips">
            {[...CHANNELS, ...custom].map((c) => (
              <button
                key={c}
                type="button"
                className="pchip"
                aria-pressed={channels.includes(c)}
                onClick={() => toggleChannel(c)}
              >
                {c}
              </button>
            ))}
            {!addingChannel && (
              <button type="button" className="pchip" onClick={() => setAddingChannel(true)}>
                + อื่น ๆ
              </button>
            )}
          </div>
          {addingChannel && (
            <form
              className="input-row"
              onSubmit={(e) => {
                e.preventDefault();
                addChannel();
              }}
            >
              <input
                id="channel-other"
                className="input"
                autoFocus
                placeholder="เช่น Facebook, Lemon8"
                value={extra}
                onChange={(e) => setExtra(e.target.value)}
              />
              <Button size="sm" type="submit">
                เพิ่ม
              </Button>
            </form>
          )}
          <p className="muted sm">ลงปฏิทินแยกช่องทางละ 1 โพสต์ ใช้บรีฟเดียวกัน</p>
        </section>

        <section className="card bk">
          <div className="bk__head">
            <b>2 · ความยาวคร่าว ๆ</b>
            <NeedTag need="opt" />
          </div>
          <div className="chips">
            {LENGTHS.map((l) => (
              <button
                key={l}
                type="button"
                className="pchip"
                aria-pressed={!otherLength && length === l}
                onClick={() => {
                  setOtherLength(false);
                  setLength(length === l ? '' : l);
                }}
              >
                {l}
              </button>
            ))}
            <button
              type="button"
              className="pchip"
              aria-pressed={otherLength}
              onClick={() => {
                setOtherLength(!otherLength);
                setLength('');
              }}
            >
              อื่น ๆ
            </button>
          </div>
          {otherLength && (
            <label className="field">
              <span className="sm muted">ความยาว</span>
              <input
                id="length-other"
                className="input"
                placeholder="เช่น 45 วิ หรือ 5 นาที"
                value={length}
                onChange={(e) => setLength(e.target.value)}
              />
            </label>
          )}
        </section>

        <section className="card bk">
          <div className="bk__head">
            <b>3 · ใช้ KIT ไหน</b>
            <span className="muted sm">ใส่ Intro · Outro · CTA · เพลงให้</span>
          </div>
          <div className="kit-list">
            {presets.map((p) => (
              <label key={p.id} className="kit-opt">
                <input type="radio" name="kit" checked={presetId === p.id} onChange={() => setPresetId(p.id)} />
                <span className="kit-opt__dots" aria-hidden="true">
                  {presetParts(p).map((x) => (
                    <i key={x} />
                  ))}
                </span>
                <b>{p.name}</b>
                <span className="sm muted">
                  {[p.id === recent?.id && 'ใช้ล่าสุด', `${presetParts(p).length} ชิ้น`].filter(Boolean).join(' · ')}
                </span>
              </label>
            ))}
            <label className="kit-opt">
              <input type="radio" name="kit" checked={presetId === ''} onChange={() => setPresetId('')} />
              <span className="kit-opt__dots" aria-hidden="true" />
              <b>ไม่ใช้</b>
              <span />
            </label>
          </div>
          <p className="muted sm">
            {presets.length ? 'ค่าเริ่มมาจาก preset ของโปรเจกต์' : 'ยังไม่มี KIT · สร้างได้ที่หน้าโปรไฟล์ › Brand Kit'}
          </p>
        </section>
      </div>
      <div className="action-bar">
        <Button block onClick={() => onSubmit({ channels, length: length.trim(), presetId: presetId || null })}>
          {submitLabel}
        </Button>
      </div>
    </>
  );
}
