import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useStore } from '../../store/store';
import { Button } from '../../ui/Button';
import { EmptyState } from '../../ui/EmptyState';
import { Icon } from '../../ui/Icon';
import { useToast } from '../../ui/useToast';
import { AddIdeaSheet } from './AddIdeaSheet';
import { NewProjectSheet } from './NewProjectSheet';
import { Thumbs } from './Thumbs';
import './studio.css';

/** S1 · สตูดิโอ: projects, unfiled ideas, and the add-idea button. */
export function StudioPage() {
  const projects = useStore((s) => s.projects);
  const boards = useStore((s) => s.boards);
  const ideas = useStore((s) => s.ideas);
  const briefs = useStore((s) => s.briefs);
  const [newProject, setNewProject] = useState(false);
  // `?add=1` (from the Home Screen widget's `#add` link) opens the add sheet straight away.
  const [params, setParams] = useSearchParams();
  const [addIdea, setAddIdea] = useState(() => params.get('add') === '1');
  const toast = useToast();

  const inbox = useMemo(() => ideas.filter((i) => i.projectId === null), [ideas]);

  return (
    <>
      <header className="page-header">
        <h1 className="page-title">สตูดิโอ</h1>
      </header>

      <div className="page">
        {inbox.length > 0 && (
          <Link to="/studio/inbox" className="card card--dashed inbox-card">
            <Thumbs ideas={inbox} />
            <span className="inbox-card__body">
              <b>ยังไม่จัดเข้าโปรเจกต์ · {inbox.length}</b>
              <span className="muted">ของที่จดแบบรีบ ๆ รอเลือกที่เก็บ</span>
            </span>
            <span className="btn btn--dark btn--sm">จัดเลย</span>
          </Link>
        )}

        <div className="section-head">
          <h2>โปรเจกต์</h2>
          {projects.length > 0 && <span className="label">ล่าสุด</span>}
        </div>

        {projects.length === 0 && (
          <EmptyState
            icon="folder"
            title="ยังไม่มีโปรเจกต์"
            action={
              <Button icon="plus" onClick={() => setNewProject(true)}>
                สร้างโปรเจกต์แรก
              </Button>
            }
          >
            โปรเจกต์คือที่รวมไอเดียของงานหนึ่ง เช่น “รีวิวคาเฟ่” แล้วค่อยทำบรีฟจากไอเดียในนั้น
          </EmptyState>
        )}

        {projects.map((project) => {
          const projectIdeas = ideas.filter((i) => i.projectId === project.id);
          const projectBoards = boards.filter((b) => b.projectId === project.id);
          const projectBriefs = briefs.filter((b) => b.projectId === project.id);
          const unboarded = projectIdeas.filter((i) => !i.boardId).length;
          const drafts = projectBriefs.filter((b) => b.status === 'draft').length;
          return (
            <article key={project.id} className="card project-card">
              <Link to={`/studio/${project.id}`} className="project-card__head">
                <Thumbs ideas={projectIdeas} size="lg" />
                <span className="project-card__title">
                  <b>{project.name}</b>
                  <span className="muted">
                    {projectBoards.length} บอร์ดย่อย
                  </span>
                </span>
                <Icon name="chevron" size={18} />
              </Link>
              <div className="project-card__split">
                <Link to={`/studio/${project.id}`} className="split-tile">
                  <span className="split-tile__label">
                    <Icon name="idea" size={16} /> ไอเดีย
                  </span>
                  <b>{projectIdeas.length}</b>
                  <span className="split-tile__note">
                    {unboarded ? `${unboarded} ยังไม่เข้าบอร์ด` : 'ทั้งหมด'}
                  </span>
                </Link>
                <Link to={`/studio/${project.id}?tab=briefs`} className="split-tile split-tile--dark">
                  <span className="split-tile__label">
                    <Icon name="brief" size={16} /> บรีฟ
                  </span>
                  <b>{projectBriefs.length}</b>
                  <span className="split-tile__note">
                    {projectBriefs.length ? (drafts ? `${drafts} ร่าง` : 'ไฟนอลครบแล้ว') : 'เริ่มทำบรีฟแรก'}
                  </span>
                </Link>
              </div>
            </article>
          );
        })}

        {projects.length > 0 && (
          <button type="button" className="card card--dashed new-project" onClick={() => setNewProject(true)}>
            <Icon name="plus" size={18} /> โปรเจกต์ใหม่
          </button>
        )}
      </div>

      <button type="button" className="fab" aria-label="เพิ่มไอเดีย" onClick={() => setAddIdea(true)}>
        <Icon name="plus" size={26} strokeWidth={2.2} />
      </button>

      <NewProjectSheet open={newProject} onClose={() => setNewProject(false)} />
      <AddIdeaSheet
        open={addIdea}
        onClose={() => {
          setAddIdea(false);
          if (params.has('add')) setParams({}, { replace: true });
        }}
        onAdded={(added) => toast.show(`เก็บไอเดียแล้ว ${added.length} ชิ้น`)}
      />
      {toast.element}
    </>
  );
}
