import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { countStickers, useStore } from '../../store/store';
import { ideaLabel } from '../../store/brief';
import { primarySticker, stickersByIdea } from '../../store/groups';
import { STICKERS, type Sticker } from '../../store/types';
import { Button } from '../../ui/Button';
import { Field, TextInput } from '../../ui/Field';
import { Sheet } from '../../ui/Sheet';
import { StickerTag } from '../../ui/Sticker';
import { stickerMeaning } from '../../ui/stickers';

interface BriefSetupSheetProps {
  open: boolean;
  onClose: () => void;
  projectId: string;
  /** EP board to brief; null = the whole project. */
  boardId: string | null;
}

/** R1 · ทำบรีฟ: choose which stickered ideas go in and which preset to start from. */
export function BriefSetupSheet(props: BriefSetupSheetProps) {
  return props.open ? <BriefSetupForm {...props} /> : null;
}

function BriefSetupForm({ onClose, projectId, boardId: initialBoard }: BriefSetupSheetProps) {
  const project = useStore((s) => s.projects.find((p) => p.id === projectId));
  const allBoards = useStore((s) => s.boards);
  const allIdeas = useStore((s) => s.ideas);
  const allGroups = useStore((s) => s.groups);
  const presets = useStore((s) => s.presets);
  const createBrief = useStore((s) => s.createBrief);
  const navigate = useNavigate();

  const boards = useMemo(() => allBoards.filter((b) => b.projectId === projectId), [allBoards, projectId]);
  const [boardId, setBoardId] = useState<string | null>(initialBoard);
  const board = boards.find((b) => b.id === boardId);
  const ideas = useMemo(
    () =>
      allIdeas.filter((i) => i.projectId === projectId && (boardId ? i.boardId === boardId : true)).reverse(), // oldest first, the order they were collected
    [allIdeas, projectId, boardId],
  );
  const counts = countStickers(ideas, allGroups);
  // A card in a group has every sticker of its group (H6).
  const stickers = useMemo(() => stickersByIdea(ideas, allGroups), [ideas, allGroups]);
  const tagsOf = (id: string) => stickers.get(id) ?? [];
  const [groups, setGroups] = useState<Record<Sticker, boolean>>({
    hook: true,
    must: true,
    highlight: true,
  });
  const [untagged, setUntagged] = useState<Set<string>>(new Set());
  const [presetId, setPresetId] = useState(project?.presetId ?? '');
  const [title, setTitle] = useState(board?.name ?? project?.name ?? '');

  if (!project) return null;

  const chosen = ideas.filter((i) =>
    tagsOf(i.id).length ? tagsOf(i.id).some((s) => groups[s]) : untagged.has(i.id),
  );
  const tagOf = (i: (typeof ideas)[number]) => primarySticker(i, stickers);
  const preset = presets.find((p) => p.id === presetId);

  const create = () => {
    const brief = createBrief({
      projectId,
      boardId,
      title: title.trim() || project.name,
      ideaIds: chosen.map((i) => i.id),
      presetId: presetId || null,
    });
    onClose();
    navigate(`/brief/${brief.id}`);
  };

  return (
    <Sheet
      open
      onClose={onClose}
      eyebrow="ทำบรีฟ"
      title={board ? `${project.name} › ${board.name}` : project.name}
      footer={<Button onClick={create}>สร้างบรีฟ · {chosen.length} ชิ้น</Button>}
    >
      <Field label="ชื่อบรีฟ">
        <TextInput value={title} onChange={(e) => setTitle(e.target.value)} />
      </Field>

      {project.kind === 'series' && boards.length > 0 && (
        <Field label="ดึงของจาก">
          <select
            className="input"
            value={boardId ?? ''}
            onChange={(e) => {
              const next = e.target.value || null;
              setBoardId(next);
              setUntagged(new Set());
              const nextBoard = boards.find((b) => b.id === next);
              setTitle(nextBoard?.name ?? project.name);
            }}
          >
            {boards.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
            <option value="">ทุกไอเดียในโปรเจกต์</option>
          </select>
        </Field>
      )}

      <div className="card setup-list">
        {STICKERS.map((s) => (
          <label key={s} className="setup-row">
            <input
              type="checkbox"
              checked={groups[s]}
              disabled={counts[s] === 0}
              onChange={(e) => setGroups({ ...groups, [s]: e.target.checked })}
            />
            <StickerTag tag={s} />
            <span className="setup-row__text">{stickerMeaning[s]}</span>
            <span className="mono">{counts[s]}</span>
          </label>
        ))}
        {ideas
          .filter((i) => tagsOf(i.id).length === 0)
          .map((idea) => (
            <label key={idea.id} className="setup-row">
              <input
                type="checkbox"
                checked={untagged.has(idea.id)}
                onChange={(e) => {
                  const next = new Set(untagged);
                  if (e.target.checked) next.add(idea.id);
                  else next.delete(idea.id);
                  setUntagged(next);
                }}
              />
              <span className="tag tag--none">ไม่มีแท็ก</span>
              <span className="setup-row__text">{ideaLabel(idea, 40)}</span>
            </label>
          ))}
        {ideas.length === 0 && <p className="muted setup-empty">ยังไม่มีไอเดียในที่นี้ · สร้างบรีฟเปล่าแล้วเขียนเองได้</p>}
      </div>

      <fieldset className="choices">
        <legend className="label">ใช้ preset ไหน</legend>
        {presets.map((p) => (
          <label key={p.id} className="choice">
            <input
              type="radio"
              name="preset"
              checked={presetId === p.id}
              onChange={() => setPresetId(p.id)}
            />
            <span className="choice__body">
              <span className="choice__title">
                {p.name}
                {p.id === project.presetId && (
                  <span className="kind-chip kind-chip--dark">ตั้งต้นของโปรเจกต์</span>
                )}
              </span>
              <span className="choice__text">
                {[
                  p.intro && 'Intro',
                  p.outro && 'Outro',
                  p.music && 'เพลง',
                  p.cta && 'CTA',
                  p.hashtags && '#แท็ก',
                ]
                  .filter(Boolean)
                  .join(' · ') || 'ยังว่าง'}
              </span>
            </span>
          </label>
        ))}
        <label className="choice">
          <input type="radio" name="preset" checked={presetId === ''} onChange={() => setPresetId('')} />
          <span className="choice__body">
            <span className="choice__title">ไม่ใช้ preset</span>
            <span className="choice__text">เริ่มจากของในบอร์ดอย่างเดียว</span>
          </span>
        </label>
      </fieldset>

      <div>
        <span className="label">หน้าตา storyboard</span>
        <div className="storyboard-preview">
          {preset?.intro && <span className="storyboard-preview__cell tag--kit">INTRO</span>}
          {chosen
            .slice()
            .sort(
              (a, b) => STICKERS.indexOf(tagOf(a) ?? 'highlight') - STICKERS.indexOf(tagOf(b) ?? 'highlight'),
            )
            .map((i) => {
              const tag = tagOf(i);
              return (
                <span key={i.id} className={`storyboard-preview__cell tag--${tag ?? 'none'}`}>
                  {tag === 'highlight' ? 'HIGH' : (tag?.toUpperCase() ?? '—')}
                </span>
              );
            })}
          {(preset?.outro || preset?.cta) && <span className="storyboard-preview__cell tag--kit">OUTRO</span>}
          {!preset?.intro && chosen.length === 0 && !preset?.outro && <span className="muted">ยังไม่มีช็อต</span>}
        </div>
      </div>
    </Sheet>
  );
}
