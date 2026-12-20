import { useMemo, useState } from 'react';
import { Link, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useStore } from '../../store/store';
import { Button, IconButton } from '../../ui/Button';
import { EmptyState } from '../../ui/EmptyState';
import { Icon } from '../../ui/Icon';
import { MenuSheet } from '../../ui/MenuSheet';
import { NameSheet } from '../../ui/NameSheet';
import { TopBar } from '../../ui/TopBar';
import { useToast } from '../../ui/useToast';
import { BriefList } from '../brief/BriefList';
import { BriefSetupSheet } from '../brief/BriefSetupSheet';
import { AddIdeaSheet } from './AddIdeaSheet';
import { EditProjectSheet } from './EditProjectSheet';
import { domainOf } from '../../lib/url';
import { BoardMini } from '../board/BoardMini';
import { IdeaSheet } from './IdeaSheet';
import './studio.css';
import { ideaPicture } from '../../store/types';
import { cssUrl } from '../../lib/image';

const looseTones = ['var(--sage)', 'var(--sand)', 'var(--tan)'];

/** I2 / S2 · a project: its ideas (and EP boards) and its briefs. */
export function ProjectPage() {
  const { projectId = '' } = useParams();
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') === 'briefs' ? 'briefs' : 'ideas';
  const navigate = useNavigate();
  const toast = useToast();

  const project = useStore((s) => s.projects.find((p) => p.id === projectId));
  const allBoards = useStore((s) => s.boards);
  const allIdeas = useStore((s) => s.ideas);
  const allBriefs = useStore((s) => s.briefs);
  const preset = useStore((s) =>
    s.presets.find((p) => p.id === s.projects.find((x) => x.id === projectId)?.presetId),
  );
  const addBoard = useStore((s) => s.addBoard);
  const deleteProject = useStore((s) => s.deleteProject);

  const boards = useMemo(() => allBoards.filter((b) => b.projectId === projectId), [allBoards, projectId]);
  const ideas = useMemo(() => allIdeas.filter((i) => i.projectId === projectId), [allIdeas, projectId]);
  const briefs = useMemo(() => allBriefs.filter((b) => b.projectId === projectId), [allBriefs, projectId]);

  const [menu, setMenu] = useState(false);
  const [edit, setEdit] = useState(false);
  const [newBoard, setNewBoard] = useState(false);
  const [addIdea, setAddIdea] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const [setup, setSetup] = useState<{ boardId: string | null } | null>(null);

  if (!project) return <Navigate to="/studio" replace />;
  const series = project.kind === 'series';
  const unboarded = ideas.filter((i) => !i.boardId);
  const briefedBoards = new Set(briefs.map((b) => b.boardId));
  const readyBoard = boards.find((b) => !briefedBoards.has(b.id) && ideas.some((i) => i.boardId === b.id));

  const startBrief = () => setSetup({ boardId: series ? (readyBoard?.id ?? boards[0]?.id ?? null) : null });

  return (
    <>
      <TopBar
        back="/studio"
        title={project.name}
        subtitle={`${series ? `ซีรีส์ · ${boards.length} บอร์ดย่อย` : 'คลิปเดี่ยว'} · ${ideas.length} ชิ้น`}
        actions={<IconButton icon="more" label="ตัวเลือกโปรเจกต์" onClick={() => setMenu(true)} />}
      />

      <div className="page">
        <div className="segmented" role="tablist" aria-label="ส่วนของโปรเจกต์">
          <button type="button" role="tab" aria-selected={tab === 'ideas'} onClick={() => setParams({})}>
            <Icon name="idea" size={16} /> ไอเดีย <em>{ideas.length}</em>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'briefs'}
            onClick={() => setParams({ tab: 'briefs' })}
          >
            <Icon name="brief" size={16} /> บรีฟ <em>{briefs.length}</em>
          </button>
        </div>

        {tab === 'ideas' && (
          <button type="button" className="preset-strip" onClick={() => setEdit(true)}>
            <span className="tag tag--kit">KIT</span>
            <span className="preset-strip__text">
              Preset ตั้งต้น: <b>{preset?.name ?? 'ไม่ใช้'}</b>
            </span>
            <span className="preset-strip__change">เปลี่ยน</span>
          </button>
        )}

        {tab === 'ideas' && !series && (
          <Link to={`/studio/${project.id}/board/_loose`} className="board-tile board-tile--wide">
            <BoardMini ideas={ideas} />
            <span className="board-tile__foot">
              <b>บอร์ดไอเดีย</b>
              <span className="board-tile__status">
                {ideas.length ? `${ideas.length} ชิ้น · แตะเพื่อเปิด` : 'ยังว่าง · แตะเพื่อเริ่ม'}
              </span>
            </span>
          </Link>
        )}

        {tab === 'ideas' && series && (
          <>
            {unboarded.length > 0 && (
              <section className="loose">
                <div className="loose__head">
                  <span className="loose__title">
                    <b>ยังไม่อยู่ในบอร์ดย่อย · {unboarded.length}</b>
                    <span>อยู่ในโปรเจกต์แล้ว แต่ยังไม่ได้เลือก EP</span>
                  </span>
                  <Link to={`/studio/${project.id}/board/_loose`} className="btn btn--dark btn--sm">
                    จัดเข้าบอร์ด
                  </Link>
                </div>
                <div className="loose__pieces">
                  {unboarded.slice(0, 3).map((idea, n) => (
                    <button
                      key={idea.id}
                      type="button"
                      className={`loose__piece ${idea.type === 'note' ? 'loose__piece--note' : ''}`}
                      style={
                        ideaPicture(idea)
                          ? { backgroundImage: cssUrl(ideaPicture(idea)!) }
                          : idea.type === 'note'
                            ? undefined
                            : { background: looseTones[n % looseTones.length] }
                      }
                      aria-label={`เลือก EP ให้: ${idea.text || (idea.url ? domainOf(idea.url) : 'รูป')}`}
                      onClick={() => setOpenId(idea.id)}
                    >
                      {idea.type === 'note' && <span className="loose__quote">“{idea.text}”</span>}
                      <span className="loose__label">
                        {idea.url ? domainOf(idea.url) : idea.type === 'note' ? 'จดเอง' : 'รูป'}
                      </span>
                    </button>
                  ))}
                  <span className="loose__hint">แตะชิ้นเพื่อเลือก EP หรือเปิดกองนี้เพื่อจัดบนบอร์ด</span>
                </div>
              </section>
            )}

            <div className="section-head">
              <h2>บอร์ดย่อย</h2>
              <span className="label">1 บอร์ด ≈ 1 คอนเทนต์</span>
            </div>
            <div className="board-grid">
              {boards.map((board) => {
                const boardIdeas = ideas.filter((i) => i.boardId === board.id);
                const brief = briefs.find((b) => b.boardId === board.id);
                return (
                  <Link key={board.id} to={`/studio/${project.id}/board/${board.id}`} className="board-tile">
                    <BoardMini ideas={boardIdeas} />
                    <span className="board-tile__foot">
                      <b>{board.name}</b>
                      <span className={`board-tile__status ${brief ? 'board-tile__status--on' : ''}`}>
                        {brief
                          ? brief.status === 'final'
                            ? 'บรีฟเสร็จแล้ว'
                            : 'มีบรีฟร่าง'
                          : `เก็บไอเดีย · ${boardIdeas.length}`}
                      </span>
                    </span>
                  </Link>
                );
              })}
              <button type="button" className="board-tile board-tile--new" onClick={() => setNewBoard(true)}>
                <Icon name="plus" size={22} />
                <b>บอร์ดย่อยใหม่</b>
                <span className="muted">EP.{boards.length + 1}</span>
              </button>
            </div>
          </>
        )}

        {tab === 'briefs' && (
          <>
            {readyBoard && (
              <section className="ready-card">
                <span className="ready-card__body">
                  <span className="label">พร้อมทำบรีฟ</span>
                  <b>{readyBoard.name}</b>
                  <span>มีของ {ideas.filter((i) => i.boardId === readyBoard.id).length} ชิ้น</span>
                </span>
                <Button size="sm" onClick={() => setSetup({ boardId: readyBoard.id })}>
                  ทำบรีฟ
                </Button>
              </section>
            )}
            <BriefList
              briefs={briefs}
              empty={
                <EmptyState
                  icon="brief"
                  title="ยังไม่มีบรีฟ"
                  action={
                    <Button icon="plus" onClick={startBrief}>
                      ทำบรีฟแรก
                    </Button>
                  }
                >
                  แปะสติกเกอร์ HOOK / MUST / HIGHLIGHT ให้ไอเดียก่อน แล้วบรีฟจะดึงของมาเรียงให้
                </EmptyState>
              }
            />
          </>
        )}
      </div>

      <div className="action-bar">
        {tab === 'ideas' ? (
          <Button variant="white" icon="plus" onClick={() => setAddIdea(true)}>
            จดไอเดีย
          </Button>
        ) : (
          <Button variant="lime" icon="plus" onClick={startBrief}>
            บรีฟใหม่
          </Button>
        )}
      </div>

      <MenuSheet
        open={menu}
        title={project.name}
        onClose={() => setMenu(false)}
        items={[
          { label: 'แก้ชื่อ / preset ตั้งต้น', icon: 'edit', onSelect: () => setEdit(true) },
          ...(series
            ? [{ label: 'เพิ่มบอร์ดย่อย', icon: 'plus' as const, onSelect: () => setNewBoard(true) }]
            : []),
          {
            label: 'ลบโปรเจกต์',
            icon: 'trash',
            danger: true,
            onSelect: () => {
              if (window.confirm(`ลบ “${project.name}” พร้อมไอเดียและบรีฟทั้งหมดในโปรเจกต์นี้?`)) {
                deleteProject(project.id);
                navigate('/studio');
              }
            },
          },
        ]}
      />
      <EditProjectSheet project={project} open={edit} onClose={() => setEdit(false)} />
      <NameSheet
        open={newBoard}
        title="บอร์ดย่อยใหม่"
        label="ชื่อ EP"
        initial={`EP.${boards.length + 1}`}
        submitLabel="สร้างบอร์ด"
        onClose={() => setNewBoard(false)}
        onSubmit={(name) => {
          const board = addBoard(project.id, name);
          navigate(`/studio/${project.id}/board/${board.id}`);
        }}
      />
      <AddIdeaSheet
        open={addIdea}
        onClose={() => setAddIdea(false)}
        destination={`p:${project.id}`}
        onAdded={(added) => toast.show(`เก็บไอเดียแล้ว ${added.length} ชิ้น`)}
      />
      <IdeaSheet ideaId={openId} onClose={() => setOpenId(null)} />
      <BriefSetupSheet
        open={setup !== null}
        onClose={() => setSetup(null)}
        projectId={project.id}
        boardId={setup?.boardId ?? null}
      />
      {toast.element}
    </>
  );
}
