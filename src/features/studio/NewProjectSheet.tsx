import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../store/store';
import { Button } from '../../ui/Button';
import { Field, TextInput } from '../../ui/Field';
import { Sheet } from '../../ui/Sheet';

/** Create a project: its name and the preset briefs start from. It opens on its first board, named by the person. */
export function NewProjectSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  return open ? <NewProjectForm onClose={onClose} /> : null;
}

function NewProjectForm({ onClose }: { onClose: () => void }) {
  const presets = useStore((s) => s.presets);
  const addProject = useStore((s) => s.addProject);
  const addBoard = useStore((s) => s.addBoard);
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [boardName, setBoardName] = useState('');
  const [presetId, setPresetId] = useState<string>(presets[0]?.id ?? '');

  const create = () => {
    if (!name.trim() || !boardName.trim()) return;
    const project = addProject({ name: name.trim(), presetId: presetId || null });
    const board = addBoard(project.id, boardName.trim());
    navigate(`/studio/${project.id}/board/${board.id}`);
    onClose();
  };

  return (
    <Sheet
      open
      onClose={onClose}
      title="โปรเจกต์ใหม่"
      footer={
        <Button onClick={create} disabled={!name.trim() || !boardName.trim()}>
          สร้าง + เปิดบอร์ด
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

      <Field label="ชื่อบอร์ดย่อยแรก">
        <TextInput
          placeholder="เช่น ร้านแรก, ตอนที่ 1"
          value={boardName}
          onChange={(e) => setBoardName(e.target.value)}
        />
      </Field>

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
