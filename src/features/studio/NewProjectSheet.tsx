import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../store/store';
import type { ProjectKind } from '../../store/types';
import { Button } from '../../ui/Button';
import { Field, TextInput } from '../../ui/Field';
import { Sheet } from '../../ui/Sheet';

/** Create a project: name, series or single clip, and the preset briefs start from. */
export function NewProjectSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  return open ? <NewProjectForm onClose={onClose} /> : null;
}

function NewProjectForm({ onClose }: { onClose: () => void }) {
  const presets = useStore((s) => s.presets);
  const addProject = useStore((s) => s.addProject);
  const addBoard = useStore((s) => s.addBoard);
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [kind, setKind] = useState<ProjectKind>('series');
  const [presetId, setPresetId] = useState<string>(presets[0]?.id ?? '');

  const create = () => {
    if (!name.trim()) return;
    const project = addProject({ name: name.trim(), kind, presetId: presetId || null });
    if (kind === 'series') {
      const board = addBoard(project.id, 'EP.1');
      navigate(`/studio/${project.id}/board/${board.id}`);
    } else {
      navigate(`/studio/${project.id}`);
    }
    onClose();
  };

  return (
    <Sheet
      open
      onClose={onClose}
      title="โปรเจกต์ใหม่"
      footer={
        <Button onClick={create} disabled={!name.trim()}>
          {kind === 'series' ? 'สร้าง + เปิด EP.1' : 'สร้างโปรเจกต์'}
        </Button>
      }
    >
      <Field label="ชื่อโปรเจกต์">
        <TextInput
          placeholder="เช่น รีวิวคาเฟ่"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoFocus
        />
      </Field>

      <fieldset className="choices">
        <legend className="label">โปรเจกต์แบบไหน</legend>
        <label className="choice">
          <input type="radio" name="kind" checked={kind === 'series'} onChange={() => setKind('series')} />
          <span className="choice__body">
            <span className="choice__title">ซีรีส์</span>
            <span className="choice__text">หลาย EP รูปแบบเดิม · แยกบอร์ดต่อ EP</span>
          </span>
        </label>
        <label className="choice">
          <input type="radio" name="kind" checked={kind === 'single'} onChange={() => setKind('single')} />
          <span className="choice__body">
            <span className="choice__title">คลิปเดี่ยว</span>
            <span className="choice__text">ไม่แยกบอร์ดย่อย · เก็บไอเดียที่เดียว</span>
          </span>
        </label>
      </fieldset>

      <fieldset className="choices">
        <legend className="label">Preset ตั้งต้น</legend>
        {presets.map((p) => (
          <label key={p.id} className="choice">
            <input
              type="radio"
              name="preset"
              checked={presetId === p.id}
              onChange={() => setPresetId(p.id)}
            />
            <span className="choice__body">
              <span className="choice__title">{p.name}</span>
            </span>
          </label>
        ))}
        <label className="choice">
          <input type="radio" name="preset" checked={presetId === ''} onChange={() => setPresetId('')} />
          <span className="choice__body">
            <span className="choice__title">ไม่ใช้ preset</span>
            {presets.length === 0 && (
              <span className="choice__text">สร้าง preset (intro, outro, เพลง, CTA) ได้ในแท็บโปรไฟล์</span>
            )}
          </span>
        </label>
      </fieldset>
    </Sheet>
  );
}
