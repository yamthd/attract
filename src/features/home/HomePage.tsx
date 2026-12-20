import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../../store/store';
import { Button } from '../../ui/Button';
import { Icon } from '../../ui/Icon';
import { useToast } from '../../ui/useToast';
import { BriefList } from '../brief/BriefList';
import { AddIdeaSheet } from '../studio/AddIdeaSheet';
import { NewProjectSheet } from '../studio/NewProjectSheet';
import { Thumbs } from '../studio/Thumbs';
import './home.css';

/** P1 · หน้าแรก: what to work on next, built only from the user's own data. */
export function HomePage() {
  const name = useStore((s) => s.profile.name);
  const projects = useStore((s) => s.projects);
  const ideas = useStore((s) => s.ideas);
  const briefs = useStore((s) => s.briefs);
  const [addIdea, setAddIdea] = useState(false);
  const [newProject, setNewProject] = useState(false);
  const toast = useToast();

  const drafts = briefs.filter((b) => b.status === 'draft').slice(0, 2);
  const isNew = projects.length === 0 && ideas.length === 0;

  return (
    <>
      <header className="home-head">
        <Link to="/profile" className="home-head__avatar" aria-label="โปรไฟล์">
          {name.trim().charAt(0) || <Icon name="profile" />}
        </Link>
        <div>
          <p className="muted home-head__hello">สวัสดี{name ? ` ${name}` : ''}</p>
          <h1 className="home-head__title">
            {isNew ? 'เริ่มเก็บไอเดียแรกกัน' : drafts.length ? `มีบรีฟรอทำ ${drafts.length} ชิ้น` : 'วันนี้จะทำอะไรดี'}
          </h1>
        </div>
      </header>

      <div className="page">
        {isNew ? (
          <section className="card card--ink welcome">
            <span className="label welcome__label">เริ่มใช้ Attract</span>
            <ol className="welcome__steps">
              <li>
                <b>เก็บไอเดีย</b> ลิงก์คลิปที่ชอบ รูป แคปจอ หรือจดเอง
              </li>
              <li>
                <b>จัดเข้าโปรเจกต์</b> แล้วแปะสติกเกอร์ HOOK · MUST · HIGHLIGHT
              </li>
              <li>
                <b>ทำบรีฟ</b> แอปเรียง storyboard ให้ แล้วส่งต่อทีมได้
              </li>
            </ol>
            <div className="welcome__actions">
              <Button variant="lime" icon="plus" onClick={() => setAddIdea(true)}>
                เก็บไอเดียแรก
              </Button>
              <Button variant="soft" className="welcome__secondary" onClick={() => setNewProject(true)}>
                สร้างโปรเจกต์
              </Button>
            </div>
            {!name && (
              <Link to="/profile" className="welcome__name">
                ตั้งชื่อที่ให้แอปเรียก ›
              </Link>
            )}
          </section>
        ) : (
          <>
            <div className="stats">
              <Link to="/studio" className="card stat">
                <span className="label">โปรเจกต์</span>
                <b>{projects.length}</b>
              </Link>
              <Link to="/studio" className="card stat">
                <span className="label">ไอเดีย</span>
                <b>{ideas.length}</b>
              </Link>
              <Link to="/studio" className="card stat">
                <span className="label">บรีฟ</span>
                <b>{briefs.length}</b>
              </Link>
            </div>

            {drafts.length > 0 && (
              <>
                <div className="section-head">
                  <h2>บรีฟที่ทำค้างไว้</h2>
                </div>
                <BriefList briefs={drafts} empty={null} />
              </>
            )}

            <div className="section-head">
              <h2>ไอเดียล่าสุด</h2>
              <Link to="/studio">ไปสตูดิโอ</Link>
            </div>
            {ideas.length === 0 ? (
              <p className="muted">ยังไม่มีไอเดีย</p>
            ) : (
              <div className="recent">
                {ideas.slice(0, 8).map((idea) => {
                  const project = projects.find((p) => p.id === idea.projectId);
                  const to = idea.boardId
                    ? `/studio/${idea.projectId}/board/${idea.boardId}`
                    : project
                      ? `/studio/${project.id}`
                      : '/studio/inbox';
                  return (
                    <Link key={idea.id} to={to} className="recent__item">
                      <Thumbs ideas={[idea]} size="lg" />
                      <span>{idea.text || project?.name || 'ไอเดีย'}</span>
                    </Link>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>

      <button type="button" className="fab" aria-label="เพิ่มไอเดีย" onClick={() => setAddIdea(true)}>
        <Icon name="plus" size={26} strokeWidth={2.2} />
      </button>
      <AddIdeaSheet
        open={addIdea}
        onClose={() => setAddIdea(false)}
        onAdded={(added) => toast.show(`เก็บไอเดียแล้ว ${added.length} ชิ้น`)}
      />
      <NewProjectSheet open={newProject} onClose={() => setNewProject(false)} />
      {toast.element}
    </>
  );
}
