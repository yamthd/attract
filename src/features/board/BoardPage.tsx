import { useEffect, useMemo, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { Navigate, useLocation, useNavigate, useParams } from 'react-router-dom';
import { findUrl, sameLink } from '../../lib/url';
import { countStickers, useStore } from '../../store/store';
import { ideaPicture, sortStickers, type Idea, type Sticker } from '../../store/types';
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
import { FreshContext } from './fresh';
import { GroupSheet } from './GroupSheet';
import { groupMembers, groupTitle } from './group';
import { IdeaCanvas } from './IdeaCanvas';
import { rememberBoard } from './lastBoard';
import { PasteSheet } from './PasteSheet';
import { StickerDrawer } from './StickerDrawer';
import { TidyView } from './TidyView';
import { useLinkThumbnails } from './useLinkThumbnails';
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
  const location = useLocation();
  const toast = useToast();
  const projectId = inbox ? null : (params.projectId ?? null);
  const boardId = inbox || params.boardId === LOOSE ? null : (params.boardId ?? null);

  const project = useStore((s) => s.projects.find((p) => p.id === projectId));
  const board = useStore((s) => s.boards.find((b) => b.id === boardId));
  const allBoards = useStore((s) => s.boards);
  const allIdeas = useStore((s) => s.ideas);
  const name = useStore((s) => s.profile.name);
  const brief = useStore((s) => (boardId ? s.briefs.find((b) => b.boardId === boardId) : undefined));
  const updateIdea = useStore((s) => s.updateIdea);
  const addIdeas = useStore((s) => s.addIdeas);
  const addBoard = useStore((s) => s.addBoard);
  const renameBoard = useStore((s) => s.renameBoard);
  const deleteBoard = useStore((s) => s.deleteBoard);
  const deleteIdea = useStore((s) => s.deleteIdea);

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
  useLinkThumbnails(ideas);

  const [openId, setOpenId] = useState<string | null>(null);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [addIdea, setAddIdea] = useState(false);
  const [pasteUrl, setPasteUrl] = useState<string | null>(null);
  const [pasteBar, setPasteBar] = useState(() => !readDismissed());
  const [stickerMode, setStickerMode] = useState(false);
  const [drawerCollapsed, setDrawerCollapsed] = useState(false);
  // H2 · มุมมองรวม: the same cards in a tidy, filterable grid instead of the free scrapbook.
  const [tidy, setTidy] = useState(false);
  const [armed, setArmed] = useState<Sticker | null>(null);
  const [ghost, setGhost] = useState<{ sticker: Sticker; x: number; y: number } | null>(null);
  const [dropTarget, setDropTarget] = useState<string | null>(null);
  const [menu, setMenu] = useState(false);
  const [switcher, setSwitcher] = useState(false);
  const [rename, setRename] = useState(false);
  const [newBoard, setNewBoard] = useState(false);
  const [setup, setSetup] = useState(false);
  // Cards added during this visit (or brought here by the paste bar on another page) wear "ใหม่".
  const [fresh, setFresh] = useState<ReadonlySet<string>>(
    () => new Set((location.state as { fresh?: string[] } | null)?.fresh ?? []),
  );

  useEffect(() => {
    if (boardId) rememberBoard(boardId);
  }, [boardId]);

  useEffect(() => {
    // Don't bring the "ใหม่" tags back on reload.
    if ((location.state as { fresh?: string[] } | null)?.fresh) {
      navigate(location.pathname, { replace: true, state: null });
    }
  }, [location, navigate]);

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
  const counts = countStickers(ideas);
  const initial = name.trim().charAt(0) || 'ฉ';

  /**
   * Adds `sticker` to these cards (a card, or every card of a pile), next to any they already have;
   * takes it off again if they all have it.
   */
  const applySticker = (targets: Idea[], sticker: Sticker) => {
    const off = targets.every((i) => i.stickers.includes(sticker));
    targets.forEach((i) =>
      updateIdea(i.id, {
        stickers: off ? i.stickers.filter((s) => s !== sticker) : sortStickers([...i.stickers, sticker]),
      }),
    );
    const what = targets.length > 1 ? ` ทั้งกลุ่ม (${targets.length} ชิ้น)` : '';
    toast.show(off ? `เอา ${stickerLabel[sticker]} ออกแล้ว${what}` : `แปะ ${stickerLabel[sticker]} แล้ว${what}`);
  };

  const onCardTap = (idea: Idea) => {
    if (stickerMode && armed) applySticker([idea], armed);
    else setOpenId(idea.id);
  };

  const onGroupTap = (groupId: string) => {
    if (stickerMode && armed) applySticker(groupMembers(ideas, groupId), armed);
    else setOpenGroup(groupId);
  };

  /** Card (idea id) or pile (group id) under a screen point. */
  const cardAt = (x: number, y: number) => {
    for (const el of document.elementsFromPoint(x, y)) {
      const hit = el.closest('[data-idea-id], [data-group-id]');
      if (hit) return hit.getAttribute('data-idea-id') ?? hit.getAttribute('data-group-id');
    }
    return null;
  };

  const startStickerDrag = (sticker: Sticker, e: ReactPointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return;
    e.preventDefault();
    const start = { x: e.clientX, y: e.clientY };
    let moved = false;
    let target: string | null = null;
    const move = (ev: PointerEvent) => {
      if (!moved && Math.hypot(ev.clientX - start.x, ev.clientY - start.y) < 6) return;
      moved = true;
      target = cardAt(ev.clientX, ev.clientY);
      setGhost({ sticker, x: ev.clientX, y: ev.clientY });
      setDropTarget(target);
    };
    const end = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', end);
      window.removeEventListener('pointercancel', end);
      setGhost(null);
      setDropTarget(null);
      if (!moved) {
        setArmed((a) => (a === sticker ? null : sticker));
        return;
      }
      const all = useStore.getState().ideas;
      const idea = target ? all.find((i) => i.id === target) : undefined;
      const pile = target && !idea ? groupMembers(all, target) : [];
      if (idea) applySticker([idea], sticker);
      else if (pile.length) applySticker(pile, sticker);
      else toast.show('ปล่อยบนการ์ดเพื่อแปะ');
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
  };

  /** New cards on this board: tag them "ใหม่" and offer a sticker or undo. */
  const announce = (added: Idea[], text: string) => {
    if (!added.length) return;
    setFresh((prev) => new Set([...prev, ...added.map((i) => i.id)]));
    toast.show(text, [
      {
        label: '+ สติกเกอร์',
        onClick: () => (added.length === 1 ? setOpenId(added[0].id) : setStickerMode(true)),
      },
      { label: 'เลิกทำ', onClick: () => added.forEach((i) => deleteIdea(i.id)) },
    ]);
  };

  const paste = async () => {
    try {
      const url = findUrl(await navigator.clipboard.readText());
      const same = url ? ideas.find((i) => i.url && sameLink(i.url, url)) : undefined;
      if (same) {
        return toast.show('ลิงก์นี้อยู่ในบอร์ดแล้ว', [{ label: 'ไปดู', onClick: () => setOpenId(same.id) }]);
      }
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

  const exitStickerMode = () => {
    setStickerMode(false);
    setArmed(null);
    setDrawerCollapsed(false);
  };

  const otherBoards = boards.filter((b) => b.id !== boardId);

  const emptyState = (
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
  );

  return (
    <FreshContext.Provider value={fresh}>
      <div className={`board-page ${stickerMode ? 'board-page--stickers' : ''}`}>
        {tidy ? (
          <TidyView
            ideas={ideas}
            initial={initial}
            bottomSpace={stickerMode ? (drawerCollapsed ? 80 : 280) : 230}
            dropTargetId={dropTarget}
            onTap={onCardTap}
            hideFilters={stickerMode}
            empty={emptyState}
          />
        ) : (
          <IdeaCanvas
            ideas={ideas}
            initial={initial}
            dropTargetId={dropTarget}
            onTap={onCardTap}
            onTapGroup={onGroupTap}
            onGrouped={(members) => toast.show(`รวมเป็น${groupTitle(members)} แล้ว · ${members.length} ชิ้น`)}
            empty={emptyState}
          />
        )}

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
              onClick={exitStickerMode}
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
            collapsed={drawerCollapsed}
            onCollapsedChange={setDrawerCollapsed}
            onClose={exitStickerMode}
          />
        ) : (
          <div className="board-bottom">
            {pasteBar && !tidy && (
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
                      const pic = allIdeas.find((i) => i.boardId === b.id && ideaPicture(i));
                      const img = pic && ideaPicture(pic);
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
              <button
                type="button"
                className={`dock__pill dock__icon ${tidy ? 'dock__icon--on' : ''}`}
                aria-label={tidy ? 'กลับไปมุมมองบอร์ด' : 'มุมมองรวม: เรียงการ์ดและกรอง'}
                aria-pressed={tidy}
                onClick={() => setTidy((t) => !t)}
              >
                <span className="dock__cards" aria-hidden="true">
                  <span />
                  <span />
                </span>
              </button>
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
        <GroupSheet
          groupId={openGroup}
          initial={initial}
          onClose={() => setOpenGroup(null)}
          onOpenIdea={(id) => {
            setOpenGroup(null);
            setOpenId(id);
          }}
        />
        <AddIdeaSheet
          open={addIdea}
          onClose={() => setAddIdea(false)}
          destination={destination}
          onAdded={(added) => {
            const here = added.filter((i) => i.projectId === projectId && i.boardId === boardId);
            if (here.length < added.length) return toast.show(`เก็บไอเดียแล้ว ${added.length} ชิ้น`);
            announce(added, `เพิ่มลงบอร์ดแล้ว${added.length > 1 ? ` ${added.length} ชิ้น` : ''}`);
          }}
        />
        <PasteSheet
          url={pasteUrl}
          boardName={title}
          onClose={() => setPasteUrl(null)}
          onSave={(url, stickers) => {
            const added = addIdeas([{ projectId, boardId, type: 'link', url, text: '', stickers }]);
            setPasteUrl(null);
            announce(added, 'เพิ่มลงบอร์ดแล้ว');
          }}
        />
        <MenuSheet open={menu} title={title} items={menuItems} onClose={() => setMenu(false)} />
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
    </FreshContext.Provider>
  );
}
