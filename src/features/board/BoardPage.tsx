import { useMemo, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { findUrl } from '../../lib/url';
import { countStickers, useStore } from '../../store/store';
import type { Idea, Sticker } from '../../store/types';
import { Button, IconButton } from '../../ui/Button';
import { EmptyState } from '../../ui/EmptyState';
import { Icon } from '../../ui/Icon';
import { MenuSheet, type MenuItem } from '../../ui/MenuSheet';
import { NameSheet } from '../../ui/NameSheet';
import { stickerLabel } from '../../ui/stickers';
import { useToast } from '../../ui/useToast';
import { BriefSetupSheet } from '../brief/BriefSetupSheet';
import { AddIdeaSheet } from '../studio/AddIdeaSheet';
import { IdeaSheet } from '../studio/IdeaSheet';
import { BoardSwitcherSheet } from './BoardSwitcherSheet';
import { IdeaCanvas } from './IdeaCanvas';
import { PasteSheet } from './PasteSheet';
import { StickerDrawer } from './StickerDrawer';
import './board.css';

const LOOSE = '_loose';
const tones = ['var(--olive)', 'var(--sand)', 'var(--sage)', 'var(--tan)'];

function readDismissed(): boolean {
  try {
    return sessionStorage.getItem('attract-paste-bar') === 'hidden';
  } catch {
    return false;
  }
}

/**
 * H1 · บอร์ด: an EP board as a free canvas. Also used for a project's ideas that
 * aren't on a board yet (`_loose`, all ideas of a single clip) and for unfiled ideas (inbox).
 */
export function BoardPage({ inbox = false }: { inbox?: boolean }) {
  const params = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const projectId = inbox ? null : (params.projectId ?? null);
  const boardId = inbox || params.boardId === LOOSE ? null : (params.boardId ?? null);

  const project = useStore((s) => s.projects.find((p) => p.id === projectId));
  const board = useStore((s) => s.boards.find((b) => b.id === boardId));
  const allBoards = useStore((s) => s.boards);
  const allIdeas = useStore((s) => s.ideas);
  const groups = useStore((s) => s.groups);
  const name = useStore((s) => s.profile.name);
  const brief = useStore((s) => (boardId ? s.briefs.find((b) => b.boardId === boardId) : undefined));
  const updateIdea = useStore((s) => s.updateIdea);
  const addIdeas = useStore((s) => s.addIdeas);
  const addBoard = useStore((s) => s.addBoard);
  const renameBoard = useStore((s) => s.renameBoard);
  const deleteBoard = useStore((s) => s.deleteBoard);
  const toggleGroupSticker = useStore((s) => s.toggleGroupSticker);
  const setGroupCollapsed = useStore((s) => s.setGroupCollapsed);
  const ungroup = useStore((s) => s.ungroup);
  const restoreGroups = useStore((s) => s.restoreGroups);

  const ideas = useMemo(
    () =>
      allIdeas.filter((i) =>
        inbox
          ? i.projectId === null
          : i.projectId === projectId && (boardId ? i.boardId === boardId : !i.boardId),
      ),
    [allIdeas, inbox, projectId, boardId],
  );
  const boards = useMemo(() => allBoards.filter((b) => b.projectId === projectId), [allBoards, projectId]);

  const [openId, setOpenId] = useState<string | null>(null);
  const [addIdea, setAddIdea] = useState(false);
  const [pasteUrl, setPasteUrl] = useState<string | null>(null);
  const [pasteBar, setPasteBar] = useState(() => !readDismissed());
  const [stickerMode, setStickerMode] = useState(false);
  const [armed, setArmed] = useState<Sticker | null>(null);
  const [ghost, setGhost] = useState<{ sticker: Sticker; x: number; y: number } | null>(null);
  const [dropTarget, setDropTarget] = useState<string | null>(null);
  const [dropGroup, setDropGroup] = useState<string | null>(null);
  const [groupMenu, setGroupMenu] = useState<string | null>(null);
  const [menu, setMenu] = useState(false);
  const [switcher, setSwitcher] = useState(false);
  const [rename, setRename] = useState(false);
  const [newBoard, setNewBoard] = useState(false);
  const [setup, setSetup] = useState(false);

  if (!inbox && !project) return <Navigate to="/studio" replace />;
  if (boardId && !board) return <Navigate to={`/studio/${projectId}`} replace />;

  const series = project?.kind === 'series';
  const title = inbox ? 'ไอเดียรวม' : board ? board.name : series ? 'ยังไม่อยู่ในบอร์ดย่อย' : project!.name;
  const subtitle = inbox
    ? `ยังไม่จัดเข้าโปรเจกต์ · ${ideas.length} ชิ้น`
    : `${board || series ? project!.name : 'คลิปเดี่ยว'} · ${ideas.length} ชิ้น`;
  const back = inbox ? '/studio' : `/studio/${projectId}`;
  const destination = inbox ? '' : boardId ? `b:${boardId}` : `p:${projectId}`;
  const canBrief = Boolean(project && (board || !series));
  const counts = countStickers(ideas, groups);
  const initial = name.trim().charAt(0) || 'ฉ';

  const applySticker = (idea: Idea, sticker: Sticker) => {
    const off = idea.sticker === sticker;
    updateIdea(idea.id, { sticker: off ? null : sticker });
    toast.show(off ? `เอา ${stickerLabel[sticker]} ออกแล้ว` : `แปะ ${stickerLabel[sticker]} แล้ว`);
  };

  /** Stuck on (or peeled off) a group frame: counts for every card in it (H6). */
  const applyGroupSticker = (groupId: string, sticker: Sticker) => {
    const added = toggleGroupSticker(groupId, sticker);
    toast.show(
      added ? `แปะ ${stickerLabel[sticker]} ให้ทั้งกลุ่มแล้ว` : `เอา ${stickerLabel[sticker]} ออกจากทั้งกลุ่มแล้ว`,
    );
  };

  const onCardTap = (idea: Idea) => {
    if (stickerMode && armed) {
      if (idea.groupId) applyGroupSticker(idea.groupId, armed);
      else applySticker(idea, armed);
    } else setOpenId(idea.id);
  };

  const onGroupTap = (groupId: string) => {
    if (!stickerMode || !armed) return false;
    applyGroupSticker(groupId, armed);
    return true;
  };

  /** Card or group under a point; a card in a group counts as its group. */
  const dropAt = (x: number, y: number): { card: string | null; group: string | null } => {
    const el = document
      .elementsFromPoint(x, y)
      .map((e) => e.closest('[data-idea-id], [data-group-id]'))
      .find(Boolean);
    const card = el?.getAttribute('data-idea-id') ?? null;
    const group =
      el?.getAttribute('data-group-id') ??
      (card ? (useStore.getState().ideas.find((i) => i.id === card)?.groupId ?? null) : null);
    return group ? { card: null, group } : { card, group: null };
  };

  const startStickerDrag = (sticker: Sticker, e: ReactPointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return;
    e.preventDefault();
    const start = { x: e.clientX, y: e.clientY };
    let moved = false;
    let target: { card: string | null; group: string | null } = { card: null, group: null };
    const move = (ev: PointerEvent) => {
      if (!moved && Math.hypot(ev.clientX - start.x, ev.clientY - start.y) < 6) return;
      moved = true;
      target = dropAt(ev.clientX, ev.clientY);
      setGhost({ sticker, x: ev.clientX, y: ev.clientY });
      setDropTarget(target.card);
      setDropGroup(target.group);
    };
    const end = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', end);
      window.removeEventListener('pointercancel', end);
      setGhost(null);
      setDropTarget(null);
      setDropGroup(null);
      if (!moved) {
        setArmed((a) => (a === sticker ? null : sticker));
        return;
      }
      if (target.group) return applyGroupSticker(target.group, sticker);
      const idea = target.card ? useStore.getState().ideas.find((i) => i.id === target.card) : undefined;
      if (idea) applySticker(idea, sticker);
      else toast.show('ปล่อยบนการ์ดหรือกรอบกลุ่มเพื่อแปะ');
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
  };

  const paste = async () => {
    try {
      const url = findUrl(await navigator.clipboard.readText());
      if (url) return setPasteUrl(url);
      toast.show('ในคลิปบอร์ดไม่มีลิงก์ · วางเองในช่องได้');
    } catch {
      /* clipboard blocked: let the user paste into the field */
    }
    setAddIdea(true);
  };

  const hidePasteBar = () => {
    setPasteBar(false);
    try {
      sessionStorage.setItem('attract-paste-bar', 'hidden');
    } catch {
      /* private mode */
    }
  };

  const openBrief = () => {
    if (brief) navigate(`/brief/${brief.id}`);
    else setSetup(true);
  };

  const menuItems: MenuItem[] = [
    ...(canBrief
      ? [{ label: brief ? 'เปิดบรีฟ' : 'ทำบรีฟจาก EP นี้', icon: 'brief' as const, onSelect: openBrief }]
      : []),
    { label: 'โหมดแปะสติกเกอร์', icon: 'sticker', onSelect: () => setStickerMode(true) },
    {
      label: 'จัดเรียงการ์ดใหม่',
      icon: 'studio',
      onSelect: () => ideas.forEach((i) => updateIdea(i.id, { pos: undefined })),
    },
    ...(board
      ? [
          { label: 'เปลี่ยนชื่อบอร์ด', icon: 'edit' as const, onSelect: () => setRename(true) },
          {
            label: 'ลบบอร์ด',
            icon: 'trash' as const,
            danger: true,
            onSelect: () => {
              if (window.confirm(`ลบบอร์ด “${board.name}”? ไอเดียในบอร์ดจะย้ายไปกอง “ยังไม่อยู่ในบอร์ดย่อย”`)) {
                deleteBoard(board.id);
                navigate(back);
              }
            },
          },
        ]
      : []),
  ];

  const otherBoards = boards.filter((b) => b.id !== boardId);
  const undo = { label: 'เลิกทำ', onSelect: () => {} };
  const groupMenuItems: MenuItem[] = groupMenu
    ? [
        {
          label: 'หุบกลุ่ม',
          icon: 'up',
          onSelect: () => setGroupCollapsed(groupMenu, true),
        },
        {
          label: 'เลิกจัดกลุ่ม',
          icon: 'close',
          onSelect: () => {
            const before = ungroup(groupMenu);
            toast.show('เลิกจัดกลุ่มแล้ว', { ...undo, onSelect: () => restoreGroups(before) });
          },
        },
      ]
    : [];

  return (
    <div className={`board-page ${stickerMode ? 'board-page--stickers' : ''}`}>
      <IdeaCanvas
        ideas={ideas}
        initial={initial}
        bottomSpace={stickerMode ? 300 : 190}
        groups={groups}
        dropTargetId={dropTarget}
        dropGroupId={dropGroup}
        onTap={onCardTap}
        onGroupTap={onGroupTap}
        onGroupMenu={setGroupMenu}
        onGroupChange={(message, before) =>
          toast.show(message, { ...undo, onSelect: () => restoreGroups(before) })
        }
        empty={
          <EmptyState
            icon="idea"
            title={inbox ? 'จัดครบแล้ว' : 'บอร์ดนี้ยังว่าง'}
            action={
              <Button icon="plus" onClick={() => setAddIdea(true)}>
                เพิ่มไอเดีย
              </Button>
            }
          >
            เก็บลิงก์คลิปที่ชอบ รูปมุมกล้อง หรือจดสิ่งที่ต้องมี แล้วลากจัดวางบนบอร์ดได้อิสระ
          </EmptyState>
        }
      />

      <header className="board-head">
        <IconButton icon="back" label="กลับ" to={back} />
        <div className="board-head__title">
          <h1>{title}</h1>
          <p>
            {stickerMode
              ? armed
                ? `แตะการ์ดเพื่อแปะ ${stickerLabel[armed]}`
                : 'ลากสติกเกอร์ไปแปะได้เลย'
              : subtitle}
          </p>
        </div>
        {stickerMode ? (
          <button
            type="button"
            className="btn btn--dark board-head__done"
            onClick={() => {
              setStickerMode(false);
              setArmed(null);
            }}
          >
            เสร็จ
          </button>
        ) : (
          <IconButton icon="more" label="ตัวเลือกบอร์ด" onClick={() => setMenu(true)} />
        )}
      </header>

      {stickerMode ? (
        <StickerDrawer
          counts={counts}
          armed={armed}
          onArm={setArmed}
          onDragStart={startStickerDrag}
          onBrief={canBrief ? openBrief : undefined}
          briefLabel={brief ? 'เปิดบรีฟ' : board ? 'ทำบรีฟจาก EP นี้' : 'ทำบรีฟ'}
        />
      ) : (
        <div className="board-bottom">
          {pasteBar && (
            <div className="paste-bar">
              <span className="paste-bar__icon">
                <Icon name="link" size={18} strokeWidth={2} />
              </span>
              <span className="paste-bar__text">
                <b>มีลิงก์ที่เพิ่งก๊อปมา?</b>
                <span>กดวางเพื่อเก็บลงบอร์ดนี้</span>
              </span>
              <button type="button" className="paste-bar__go" onClick={paste}>
                วาง
              </button>
              <button
                type="button"
                className="paste-bar__close"
                aria-label="ซ่อนแถบวางลิงก์"
                onClick={hidePasteBar}
              >
                <Icon name="close" size={14} strokeWidth={2.4} />
              </button>
            </div>
          )}

          <div className="dock">
            {series && (
              <button
                type="button"
                className="dock__pill dock__boards"
                aria-label="สลับบอร์ดย่อย"
                onClick={() => setSwitcher(true)}
              >
                <span className="dock__avatars" aria-hidden="true">
                  {otherBoards.slice(0, 2).map((b, n) => {
                    const img = allIdeas.find((i) => i.boardId === b.id && i.image)?.image;
                    return img ? (
                      <img key={b.id} src={img} alt="" />
                    ) : (
                      <span key={b.id} style={{ background: tones[n % tones.length] }} />
                    );
                  })}
                  <span className="dock__more">
                    {otherBoards.length > 2 ? `+${otherBoards.length - 2}` : '+'}
                  </span>
                </span>
                <span>{boards.length} บอร์ด</span>
              </button>
            )}
            {project && (
              <Link
                to={`/studio/${project.id}`}
                className="dock__pill dock__icon"
                aria-label="มุมมองรวมของโปรเจกต์"
              >
                <span className="dock__cards" aria-hidden="true">
                  <span />
                  <span />
                </span>
              </Link>
            )}
            <button
              type="button"
              className="dock__pill dock__icon"
              aria-label="ลิ้นชักสติกเกอร์"
              onClick={() => setStickerMode(true)}
            >
              <span className="dock__stickers" aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
            <span className="dock__spacer" />
            <button type="button" className="dock__fab" aria-label="จดไอเดีย" onClick={() => setAddIdea(true)}>
              <Icon name="plus" size={26} strokeWidth={2} />
            </button>
          </div>
        </div>
      )}

      {ghost && (
        <span
          className={`stk stk--${ghost.sticker} stk--ghost`}
          style={{ left: ghost.x, top: ghost.y }}
          aria-hidden="true"
        >
          {ghost.sticker === 'must' ? 'MUST HAVE' : stickerLabel[ghost.sticker]}
        </span>
      )}

      <IdeaSheet ideaId={openId} onClose={() => setOpenId(null)} />
      <AddIdeaSheet
        open={addIdea}
        onClose={() => setAddIdea(false)}
        destination={destination}
        onAdded={(n) => toast.show(`เก็บไอเดียแล้ว ${n} ชิ้น`)}
      />
      <PasteSheet
        url={pasteUrl}
        boardName={title}
        onClose={() => setPasteUrl(null)}
        onSave={(url, sticker) => {
          addIdeas([{ projectId, boardId, type: 'link', url, text: '', sticker }]);
          setPasteUrl(null);
          toast.show('แปะการ์ดลิงก์แล้ว');
        }}
      />
      <MenuSheet open={menu} title={title} items={menuItems} onClose={() => setMenu(false)} />
      <MenuSheet
        open={groupMenu !== null}
        title="กลุ่ม"
        items={groupMenuItems}
        onClose={() => setGroupMenu(null)}
      />
      {project && (
        <>
          <BoardSwitcherSheet
            open={switcher}
            projectId={project.id}
            currentId={boardId}
            onNewBoard={() => setNewBoard(true)}
            onClose={() => setSwitcher(false)}
          />
          <NameSheet
            open={newBoard}
            title="บอร์ดย่อยใหม่"
            label="ชื่อ EP"
            initial={`EP.${boards.length + 1}`}
            submitLabel="สร้างบอร์ด"
            onClose={() => setNewBoard(false)}
            onSubmit={(n) => {
              const b = addBoard(project.id, n);
              navigate(`/studio/${project.id}/board/${b.id}`);
            }}
          />
          <BriefSetupSheet
            open={setup}
            onClose={() => setSetup(false)}
            projectId={project.id}
            boardId={boardId}
          />
        </>
      )}
      {board && (
        <NameSheet
          open={rename}
          title="เปลี่ยนชื่อบอร์ด"
          label="ชื่อ EP"
          initial={board.name}
          onClose={() => setRename(false)}
          onSubmit={(n) => renameBoard(board.id, n)}
        />
      )}
      {toast.element}
    </div>
  );
}
