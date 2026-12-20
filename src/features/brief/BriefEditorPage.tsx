import { useMemo, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { newId } from '../../lib/id';
import { ideaLabel } from '../../store/brief';
import { primarySticker, stickersByIdea } from '../../store/groups';
import { useStore } from '../../store/store';
import type { Brief, ShotTag } from '../../store/types';
import { Button, IconButton } from '../../ui/Button';
import { TextArea, TextInput } from '../../ui/Field';
import { Icon } from '../../ui/Icon';
import { MenuSheet } from '../../ui/MenuSheet';
import { StickerTag } from '../../ui/Sticker';
import { stickerLabel } from '../../ui/stickers';
import { TopBar } from '../../ui/TopBar';
import './brief.css';

const tagOrder: (ShotTag | null)[] = [null, 'hook', 'must', 'highlight', 'kit'];

/** R2 · บรีฟ / storyboard: everything about one clip, edited in place and saved as you type. */
export function BriefEditorPage() {
  const { briefId = '' } = useParams();
  const navigate = useNavigate();
  const brief = useStore((s) => s.briefs.find((b) => b.id === briefId));
  const project = useStore((s) => s.projects.find((p) => p.id === brief?.projectId));
  const board = useStore((s) => s.boards.find((b) => b.id === brief?.boardId));
  const preset = useStore((s) => s.presets.find((p) => p.id === brief?.presetId));
  const allIdeas = useStore((s) => s.ideas);
  const allGroups = useStore((s) => s.groups);
  const updateBrief = useStore((s) => s.updateBrief);
  const deleteBrief = useStore((s) => s.deleteBrief);
  const [menu, setMenu] = useState(false);
  const [newCheck, setNewCheck] = useState('');
  const [pulling, setPulling] = useState(false);

  const scopeIdeas = useMemo(
    () =>
      brief
        ? allIdeas.filter(
            (i) => i.projectId === brief.projectId && (brief.boardId ? i.boardId === brief.boardId : true),
          )
        : [],
    [allIdeas, brief],
  );
  // A card in a group has every sticker of its group (H6).
  const stickers = useMemo(() => stickersByIdea(scopeIdeas, allGroups), [scopeIdeas, allGroups]);

  if (!brief || !project) return <Navigate to="/studio" replace />;

  const update = (patch: Partial<Brief>) => updateBrief(brief.id, patch);
  const backTo = board ? `/studio/${project.id}/board/${board.id}` : `/studio/${project.id}?tab=briefs`;
  const hookIdeas = scopeIdeas.filter((i) => stickers.get(i.id)?.includes('hook'));
  const hookOptions = hookIdeas.map((i) => ideaLabel(i, 140));
  const usedIdeas = new Set(brief.shots.map((s) => s.ideaId));
  const unusedIdeas = scopeIdeas.filter((i) => !usedIdeas.has(i.id));
  const doneCount = brief.checklist.filter((c) => c.done).length;

  const updateShot = (id: string, patch: Partial<Brief['shots'][number]>) =>
    update({ shots: brief.shots.map((s) => (s.id === id ? { ...s, ...patch } : s)) });
  const moveShot = (index: number, delta: number) => {
    const shots = [...brief.shots];
    const [shot] = shots.splice(index, 1);
    shots.splice(index + delta, 0, shot);
    update({ shots });
  };

  return (
    <>
      <TopBar
        back={backTo}
        title={brief.title || 'บรีฟ'}
        subtitle={[project.name, board?.name].filter(Boolean).join(' › ')}
        actions={
          <>
            <IconButton icon="share" label="สรุปบรีฟ / แชร์" to={`/brief/${brief.id}/summary`} />
            <IconButton icon="more" label="ตัวเลือกบรีฟ" onClick={() => setMenu(true)} />
          </>
        }
      />

      <div className="page brief-editor">
        <div className="brief-editor__status">
          <span className={`status-chip ${brief.status === 'final' ? 'status-chip--final' : ''}`}>
            {brief.status === 'final' ? 'ไฟนอลแล้ว' : 'ร่าง'}
          </span>
          {preset && (
            <span className="preset-line">
              <span className="tag tag--kit">KIT</span> preset {preset.name}
            </span>
          )}
        </div>

        <label className="sr-only" htmlFor="brief-title">
          ชื่อบรีฟ
        </label>
        <input
          id="brief-title"
          className="brief-editor__title"
          value={brief.title}
          placeholder="ชื่อคลิป"
          onChange={(e) => update({ title: e.target.value })}
        />

        <div className="meta-grid">
          <label className="meta-cell">
            <span className="label">แพลตฟอร์ม</span>
            <input
              value={brief.platform}
              placeholder="TikTok · Reels"
              onChange={(e) => update({ platform: e.target.value })}
            />
          </label>
          <label className="meta-cell">
            <span className="label">ความยาว</span>
            <input
              value={brief.length}
              placeholder="~40 วิ"
              onChange={(e) => update({ length: e.target.value })}
            />
          </label>
          <label className="meta-cell">
            <span className="label">เป้า</span>
            <input
              value={brief.goal}
              placeholder="ยอดฟอล"
              onChange={(e) => update({ goal: e.target.value })}
            />
          </label>
          <label className="meta-cell">
            <span className="label">วันถ่าย</span>
            <input
              type="date"
              value={brief.shootDate}
              onChange={(e) => update({ shootDate: e.target.value })}
            />
          </label>
        </div>

        <section className="card">
          <div className="card-head">
            <StickerTag tag="hook" />
            <span className="muted">ประโยคเปิดคลิป</span>
          </div>
          {hookOptions.length > 0 && (
            <div className="hook-options" role="radiogroup" aria-label="เลือกฮุกจากบอร์ด">
              {hookOptions.map((text, n) => (
                <label key={hookIdeas[n].id} className="hook-option">
                  <input
                    type="radio"
                    name="hook"
                    checked={brief.hook === text}
                    onChange={() => update({ hook: text })}
                  />
                  <span>“{text}”</span>
                </label>
              ))}
            </div>
          )}
          <TextArea
            aria-label="ฮุก"
            rows={2}
            value={brief.hook}
            placeholder="เขียนฮุกเอง เช่น “ทายสิ ร้านนี้เมนูละเท่าไหร่?”"
            onChange={(e) => update({ hook: e.target.value })}
          />
        </section>

        <section className="card">
          <div className="card-head">
            <h2>Storyboard</h2>
            <span className="muted">{brief.shots.length} ช็อต</span>
          </div>
          {brief.shots.length === 0 && <p className="muted">ยังไม่มีช็อต · เพิ่มเองหรือดึงจากบอร์ด</p>}
          <ol className="shot-list">
            {brief.shots.map((shot, index) => {
              const idea = allIdeas.find((i) => i.id === shot.ideaId);
              return (
                <li key={shot.id} className="shot">
                  <span className="shot__num mono">{String(index + 1).padStart(2, '0')}</span>
                  <span
                    className={`shot__thumb ${shot.tag === 'kit' ? 'shot__thumb--kit' : ''}`}
                    style={idea?.image ? { backgroundImage: `url(${idea.image})` } : undefined}
                    aria-hidden="true"
                  />
                  <span className="shot__body">
                    <input
                      className="shot__title"
                      aria-label={`ช็อต ${index + 1}`}
                      value={shot.title}
                      placeholder="ถ่ายอะไร"
                      onChange={(e) => updateShot(shot.id, { title: e.target.value })}
                    />
                    <span className="shot__meta">
                      <input
                        className="shot__duration"
                        aria-label={`ความยาวช็อต ${index + 1}`}
                        value={shot.duration}
                        placeholder="กี่วิ"
                        onChange={(e) => updateShot(shot.id, { duration: e.target.value })}
                      />
                      <button
                        type="button"
                        className={`tag ${shot.tag ? `tag--${shot.tag}` : 'tag--none'}`}
                        aria-label={`แท็กของช็อต ${index + 1}: ${shot.tag ? stickerLabel[shot.tag] : 'ไม่มี'} (แตะเพื่อเปลี่ยน)`}
                        onClick={() =>
                          updateShot(shot.id, {
                            tag: tagOrder[(tagOrder.indexOf(shot.tag) + 1) % tagOrder.length],
                          })
                        }
                      >
                        {shot.tag ? stickerLabel[shot.tag] : '+ แท็ก'}
                      </button>
                    </span>
                  </span>
                  <span className="shot__tools">
                    <button
                      type="button"
                      aria-label="เลื่อนขึ้น"
                      disabled={index === 0}
                      onClick={() => moveShot(index, -1)}
                    >
                      <Icon name="up" size={16} />
                    </button>
                    <button
                      type="button"
                      aria-label="เลื่อนลง"
                      disabled={index === brief.shots.length - 1}
                      onClick={() => moveShot(index, 1)}
                    >
                      <Icon name="down" size={16} />
                    </button>
                    <button
                      type="button"
                      aria-label={`ลบช็อต ${index + 1}`}
                      onClick={() => update({ shots: brief.shots.filter((s) => s.id !== shot.id) })}
                    >
                      <Icon name="trash" size={16} />
                    </button>
                  </span>
                </li>
              );
            })}
          </ol>
          <div className="row-actions">
            <Button
              variant="soft"
              size="sm"
              icon="plus"
              onClick={() =>
                update({
                  shots: [...brief.shots, { id: newId(), title: '', duration: '', tag: null, ideaId: null }],
                })
              }
            >
              เพิ่มช็อต
            </Button>
            {unusedIdeas.length > 0 && (
              <Button
                variant="soft"
                size="sm"
                icon="idea"
                onClick={() => setPulling(!pulling)}
                aria-expanded={pulling}
              >
                ดึงจากบอร์ด ({unusedIdeas.length})
              </Button>
            )}
          </div>
          {pulling && (
            <ul className="pull-list">
              {unusedIdeas.map((idea) => (
                <li key={idea.id}>
                  <button
                    type="button"
                    onClick={() =>
                      update({
                        shots: [
                          ...brief.shots,
                          {
                            id: newId(),
                            title: ideaLabel(idea),
                            duration: '',
                            tag: primarySticker(idea, stickers),
                            ideaId: idea.id,
                          },
                        ],
                      })
                    }
                  >
                    {idea.image ? <img src={idea.image} alt="" /> : <span className="pull-list__dot" />}
                    <span>{ideaLabel(idea, 50)}</span>
                    {primarySticker(idea, stickers) && <StickerTag tag={primarySticker(idea, stickers)!} />}
                    <Icon name="plus" size={16} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card">
          <div className="card-head">
            <StickerTag tag="must" />
            <span className="muted">เช็กก่อนถ่าย</span>
            <span className="mono card-head__end">
              {doneCount} / {brief.checklist.length}
            </span>
          </div>
          <ul className="checklist">
            {brief.checklist.map((item) => (
              <li key={item.id}>
                <label>
                  <input
                    type="checkbox"
                    checked={item.done}
                    onChange={(e) =>
                      update({
                        checklist: brief.checklist.map((c) =>
                          c.id === item.id ? { ...c, done: e.target.checked } : c,
                        ),
                      })
                    }
                  />
                  <span className={item.done ? 'checklist__done' : ''}>{item.text}</span>
                </label>
                <button
                  type="button"
                  aria-label={`ลบ ${item.text}`}
                  onClick={() => update({ checklist: brief.checklist.filter((c) => c.id !== item.id) })}
                >
                  <Icon name="close" size={16} />
                </button>
              </li>
            ))}
          </ul>
          <form
            className="input-row"
            onSubmit={(e) => {
              e.preventDefault();
              if (!newCheck.trim()) return;
              update({
                checklist: [...brief.checklist, { id: newId(), text: newCheck.trim(), done: false }],
              });
              setNewCheck('');
            }}
          >
            <TextInput
              aria-label="เพิ่มสิ่งที่ต้องมี"
              placeholder="เพิ่ม เช่น ขออนุญาตร้านถ่าย"
              value={newCheck}
              onChange={(e) => setNewCheck(e.target.value)}
            />
            <Button type="submit" variant="soft" size="sm" disabled={!newCheck.trim()}>
              เพิ่ม
            </Button>
          </form>
        </section>

        <section className="card brief-fields">
          <label className="field">
            <span className="field__label">Mood / โทน</span>
            <TextArea
              rows={2}
              value={brief.mood}
              placeholder="เช่น อบอุ่น แสงธรรมชาติ โทนครีม-เขียว"
              onChange={(e) => update({ mood: e.target.value })}
            />
          </label>
          <label className="field">
            <span className="field__label">เพลง / เสียง</span>
            <TextInput
              value={brief.music}
              placeholder="เพลงประจำช่อง หรือเสียงจากคลิปอ้างอิง"
              onChange={(e) => update({ music: e.target.value })}
            />
          </label>
          <label className="field">
            <span className="field__label">แคปชัน</span>
            <TextArea
              rows={3}
              value={brief.caption}
              placeholder="แคปชัน + CTA + #แฮชแท็ก"
              onChange={(e) => update({ caption: e.target.value })}
            />
          </label>
        </section>
      </div>

      <div className="action-bar">
        <Button variant="white" to={`/brief/${brief.id}/summary`}>
          ดูสรุป
        </Button>
        {brief.status === 'draft' ? (
          <Button
            onClick={() => {
              update({ status: 'final' });
              navigate(`/brief/${brief.id}/summary`);
            }}
          >
            ไฟนอลบรีฟ
          </Button>
        ) : (
          <Button variant="soft" onClick={() => update({ status: 'draft' })}>
            กลับเป็นร่าง
          </Button>
        )}
      </div>

      <MenuSheet
        open={menu}
        title={brief.title || 'บรีฟ'}
        onClose={() => setMenu(false)}
        items={[
          {
            label: 'ลบบรีฟ',
            icon: 'trash',
            danger: true,
            onSelect: () => {
              if (window.confirm('ลบบรีฟนี้? ไอเดียในบอร์ดยังอยู่ครบ')) {
                deleteBrief(brief.id);
                navigate(backTo);
              }
            },
          },
        ]}
      />
    </>
  );
}
