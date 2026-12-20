import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { emptyData, useStore, type Data } from '../../store/store';
import type { Preset } from '../../store/types';
import { Button } from '../../ui/Button';
import { Field, TextInput } from '../../ui/Field';
import { Icon } from '../../ui/Icon';
import { useToast } from '../../ui/useToast';
import { PresetSheet } from './PresetSheet';
import './profile.css';

/** U1 · โปรไฟล์: name, Brand Kit presets, and the data kept on this device. */
export function ProfilePage() {
  const profile = useStore((s) => s.profile);
  const presets = useStore((s) => s.presets);
  const counts = {
    projects: useStore((s) => s.projects.length),
    ideas: useStore((s) => s.ideas.length),
    briefs: useStore((s) => s.briefs.length),
  };
  const setName = useStore((s) => s.setName);
  const replaceAll = useStore((s) => s.replaceAll);
  const clearAll = useStore((s) => s.clearAll);
  const [editing, setEditing] = useState<Preset | null | 'new'>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const toast = useToast();

  const exportData = () => {
    const { profile, projects, boards, ideas, groups, presets, briefs } = useStore.getState();
    const data: Data = { profile, projects, boards, ideas, groups, presets, briefs };
    const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `attract-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const importData = async (file: File | undefined) => {
    if (!file) return;
    try {
      const data = JSON.parse(await file.text()) as Partial<Data>;
      if (!Array.isArray(data.projects) || !Array.isArray(data.ideas)) throw new Error('not a backup');
      if (!window.confirm('นำเข้าไฟล์สำรองนี้? ข้อมูลที่มีอยู่ในเครื่องจะถูกแทนที่')) return;
      replaceAll({ ...emptyData, ...data } as Data);
      toast.show('นำเข้าข้อมูลแล้ว');
    } catch {
      toast.show('ไฟล์นี้ไม่ใช่ไฟล์สำรองของ Attract');
    }
  };

  return (
    <>
      <header className="page-header">
        <h1 className="page-title">โปรไฟล์</h1>
      </header>

      <div className="page">
        <section className="card profile-card">
          <span className="profile-card__avatar" aria-hidden="true">
            {profile.name.trim().charAt(0) || <Icon name="profile" size={26} />}
          </span>
          <Field label="ชื่อที่แสดง">
            <TextInput
              placeholder="ให้เราเรียกคุณว่าอะไรดี?"
              value={profile.name}
              onChange={(e) => setName(e.target.value)}
            />
          </Field>
          <div className="profile-stats">
            <span>
              <b>{counts.projects}</b> โปรเจกต์
            </span>
            <span>
              <b>{counts.ideas}</b> ไอเดีย
            </span>
            <span>
              <b>{counts.briefs}</b> บรีฟ
            </span>
          </div>
        </section>

        <section className="card">
          <div className="section-head section-head--flush">
            <h2>Brand Kit · preset</h2>
            <button type="button" className="link" onClick={() => setEditing('new')}>
              + สร้าง
            </button>
          </div>
          <p className="muted profile-hint">
            ชุดของที่ใช้ทุกคลิป เช่น intro, outro, เพลง, CTA · บรีฟใหม่ดึงไปใส่ให้อัตโนมัติ
          </p>
          {presets.length === 0 ? (
            <Button variant="soft" icon="plus" block onClick={() => setEditing('new')}>
              สร้าง preset แรก
            </Button>
          ) : (
            <ul className="preset-list">
              {presets.map((p) => (
                <li key={p.id}>
                  <button type="button" className="preset-row" onClick={() => setEditing(p)}>
                    <span className="tag tag--kit">KIT</span>
                    <span className="preset-row__body">
                      <b>{p.name}</b>
                      <span className="muted">
                        {[
                          p.intro && 'Intro',
                          p.outro && 'Outro',
                          p.music && 'เพลง',
                          p.cta && 'CTA',
                          p.hashtags && '#แท็ก',
                        ]
                          .filter(Boolean)
                          .join(' · ')}
                      </span>
                    </span>
                    <Icon name="chevron" size={18} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card">
          <div className="section-head section-head--flush">
            <h2>ข้อมูลในเครื่องนี้</h2>
          </div>
          <p className="muted profile-hint">
            ทุกอย่างเก็บในเบราว์เซอร์ของเครื่องนี้เท่านั้น สำรองไว้เป็นไฟล์ก่อนล้างเบราว์เซอร์หรือย้ายเครื่อง
          </p>
          <div className="data-actions">
            <Button variant="soft" icon="download" onClick={exportData}>
              สำรองเป็นไฟล์
            </Button>
            <Button variant="soft" icon="upload" onClick={() => fileRef.current?.click()}>
              นำเข้าไฟล์
            </Button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json,.json"
              hidden
              onChange={(e) => {
                void importData(e.target.files?.[0]);
                e.target.value = '';
              }}
            />
            <Button
              variant="danger"
              icon="trash"
              onClick={() => {
                if (window.confirm('ลบข้อมูลทั้งหมดในเครื่องนี้? ย้อนกลับไม่ได้')) clearAll();
              }}
            >
              ล้างข้อมูลทั้งหมด
            </Button>
          </div>
        </section>

        <Link to="/design" className="design-link">
          ดูหน้าจอดีไซน์ต้นแบบ ›
        </Link>
      </div>

      <PresetSheet
        open={editing !== null}
        preset={editing === 'new' ? null : editing}
        onClose={() => setEditing(null)}
      />
      {toast.element}
    </>
  );
}
