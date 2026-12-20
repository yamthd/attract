import { useState } from 'react';
import { domainOf } from '../../lib/url';
import { useStore } from '../../store/store';
import type { Idea, Sticker } from '../../store/types';
import { Icon } from '../../ui/Icon';
import { Sheet } from '../../ui/Sheet';
import { PasteChoice } from '../board/PasteSheet';
import { lastBoardId } from '../board/lastBoard';
import { Thumbs } from './Thumbs';

interface PasteFlowProps {
  url: string | null;
  /** Pasted on a project's page: skip choosing the project. */
  projectId?: string | null;
  onClose: () => void;
  /** The card was kept; `projectId`/`boardId` say where. */
  onSaved: (idea: Idea) => void;
}

type Place = { projectId: string | null; boardId: string | null };

/**
 * J2 · a link pasted outside a board: choose the project, then the board, then keep it.
 * Ideas can also stay unfiled ("ไอเดียรวม") or in a project without a board.
 */
export function PasteFlow({ url, projectId = null, onClose, onSaved }: PasteFlowProps) {
  return url ? <Flow url={url} startProject={projectId} onClose={onClose} onSaved={onSaved} /> : null;
}

function Flow({
  url,
  startProject,
  onClose,
  onSaved,
}: {
  url: string;
  startProject: string | null;
  onClose: () => void;
  onSaved: (idea: Idea) => void;
}) {
  const projects = useStore((s) => s.projects);
  const boards = useStore((s) => s.boards);
  const ideas = useStore((s) => s.ideas);
  const presets = useStore((s) => s.presets);
  const addProject = useStore((s) => s.addProject);
  const addBoard = useStore((s) => s.addBoard);
  const addIdeas = useStore((s) => s.addIdeas);

  const start = projects.find((p) => p.id === startProject);
  const [projectId, setProjectId] = useState<string | null>(start?.id ?? null);
  const [place, setPlace] = useState<Place | null>(
    start && start.kind === 'single' ? { projectId: start.id, boardId: null } : null,
  );
  const [naming, setNaming] = useState<string | null>(null);

  const project = projects.find((p) => p.id === projectId);
  const save = (stickers: Sticker[]) => {
    if (!place) return;
    const [idea] = addIdeas([{ ...place, type: 'link', url, text: '', stickers }]);
    onSaved(idea);
  };

  const nameField = (label: string, create: (name: string) => void) =>
    naming !== null && (
      <form
        className="pick-new"
        onSubmit={(e) => {
          e.preventDefault();
          if (naming.trim()) create(naming.trim());
        }}
      >
        <input
          className="input"
          aria-label={label}
          value={naming}
          onChange={(e) => setNaming(e.target.value)}
          autoFocus
        />
        <button type="submit" className="btn btn--dark btn--md" disabled={!naming.trim()}>
          สร้าง
        </button>
      </form>
    );

  // 3 · keep the link
  if (place) {
    const where = place.boardId
      ? boards.find((b) => b.id === place.boardId)?.name
      : place.projectId
        ? projects.find((p) => p.id === place.projectId)?.name
        : 'ไอเดียรวม';
    return (
      <Sheet open onClose={onClose} eyebrow={`วางลง ${where ?? ''}`} title="เก็บลิงก์นี้แบบไหน?">
        <PasteChoice url={url} onSave={(_, stickers) => save(stickers)} />
      </Sheet>
    );
  }

  // 2 · which board of this series
  if (project) {
    const last = lastBoardId();
    const mine = boards
      .filter((b) => b.projectId === project.id)
      .sort((a, b) => Number(b.id === last) - Number(a.id === last) || b.createdAt - a.createdAt);
    return (
      <Sheet open onClose={onClose} eyebrow={`${start ? '' : '2/2 · '}${project.name}`} title="ลงบอร์ดไหน?">
        <p className="mono muted paste__url">{domainOf(url)}</p>
        <div className="menu">
          {mine.map((b) => {
            const boardIdeas = ideas.filter((i) => i.boardId === b.id);
            return (
              <button
                key={b.id}
                type="button"
                className="switch-row pick-row"
                onClick={() => setPlace({ projectId: project.id, boardId: b.id })}
              >
                <Thumbs ideas={boardIdeas} />
                <span className="switch-row__body">
                  <b>{b.name}</b>
                  <span className="muted">
                    {b.id === last ? 'เปิดล่าสุด · ' : ''}
                    {boardIdeas.length} ชิ้น
                  </span>
                </span>
                <Icon name="chevron" size={16} />
              </button>
            );
          })}
          <button
            type="button"
            className="switch-row pick-row"
            onClick={() => setPlace({ projectId: project.id, boardId: null })}
          >
            <span className="pick-row__icon">
              <Icon name="folder" size={18} />
            </span>
            <span className="switch-row__body">
              <b>ยังไม่เลือกบอร์ด</b>
              <span className="muted">อยู่ในโปรเจกต์นี้ กอง “ยังไม่อยู่ในบอร์ดย่อย”</span>
            </span>
          </button>
          <button type="button" className="menu__item" onClick={() => setNaming(`EP.${mine.length + 1}`)}>
            <Icon name="plus" /> บอร์ดใหม่ในโปรเจกต์นี้
          </button>
        </div>
        {nameField('ชื่อบอร์ดใหม่', (name) => {
          const board = addBoard(project.id, name);
          setPlace({ projectId: project.id, boardId: board.id });
        })}
        {!start && (
          <button
            type="button"
            className="pick-back"
            onClick={() => {
              setProjectId(null);
              setNaming(null);
            }}
          >
            ‹ เลือกโปรเจกต์อื่น
          </button>
        )}
      </Sheet>
    );
  }

  // 1 · which project
  const sorted = [...projects].sort((a, b) => b.createdAt - a.createdAt);
  return (
    <Sheet open onClose={onClose} eyebrow="1/2 · วางลงที่ไหน" title="เลือกโปรเจกต์">
      <p className="mono muted paste__url">{domainOf(url)}</p>
      <div className="menu">
        {sorted.map((p) => {
          const count = boards.filter((b) => b.projectId === p.id).length;
          return (
            <button
              key={p.id}
              type="button"
              className="switch-row pick-row"
              onClick={() => {
                setNaming(null);
                if (p.kind === 'series') setProjectId(p.id);
                else setPlace({ projectId: p.id, boardId: null });
              }}
            >
              <Thumbs ideas={ideas.filter((i) => i.projectId === p.id)} />
              <span className="switch-row__body">
                <b>{p.name}</b>
                <span className="muted">{p.kind === 'series' ? `${count} บอร์ด` : 'คลิปเดี่ยว'}</span>
              </span>
              <Icon name="chevron" size={16} />
            </button>
          );
        })}
        <button
          type="button"
          className="switch-row pick-row"
          onClick={() => setPlace({ projectId: null, boardId: null })}
        >
          <span className="pick-row__icon">
            <Icon name="home" size={18} />
          </span>
          <span className="switch-row__body">
            <b>ยังไม่ลงโปรเจกต์</b>
            <span className="muted">เข้า “ไอเดียรวม” ไว้จัดทีหลัง</span>
          </span>
        </button>
        <button type="button" className="menu__item" onClick={() => setNaming('')}>
          <Icon name="plus" /> โปรเจกต์ใหม่
        </button>
      </div>
      {nameField('ชื่อโปรเจกต์ใหม่', (name) => {
        // Same default as "โปรเจกต์ใหม่": a series that starts with EP.1.
        const created = addProject({ name, kind: 'series', presetId: presets[0]?.id ?? null });
        const board = addBoard(created.id, 'EP.1');
        setPlace({ projectId: created.id, boardId: board.id });
      })}
    </Sheet>
  );
}
