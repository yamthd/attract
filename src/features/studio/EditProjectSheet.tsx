import { useState } from 'react';
import { useStore } from '../../store/store';
import type { Project } from '../../store/types';
import { Button } from '../../ui/Button';
import { Field, TextInput } from '../../ui/Field';
import { Sheet } from '../../ui/Sheet';

/** Rename a project or change the preset its briefs start from. */
export function EditProjectSheet({
  project,
  open,
  onClose,
}: {
  project: Project;
  open: boolean;
  onClose: () => void;
}) {
  return open ? <EditProjectForm project={project} onClose={onClose} /> : null;
}

function EditProjectForm({ project, onClose }: { project: Project; onClose: () => void }) {
  const presets = useStore((s) => s.presets);
  const updateProject = useStore((s) => s.updateProject);
  const [name, setName] = useState(project.name);
  const [presetId, setPresetId] = useState(project.presetId ?? '');

  const save = () => {
    if (!name.trim()) return;
    updateProject(project.id, { name: name.trim(), presetId: presetId || null });
    onClose();
  };

  return (
    <Sheet
      open
      onClose={onClose}
      title="แก้ไขโปรเจกต์"
      footer={
        <Button onClick={save} disabled={!name.trim()}>
          บันทึก
        </Button>
      }
    >
      <Field label="ชื่อโปรเจกต์">
        <TextInput value={name} onChange={(e) => setName(e.target.value)} />
      </Field>
      <Field label="Preset ตั้งต้น" hint="มีผลกับบรีฟที่สร้างใหม่เท่านั้น">
        <select className="input" value={presetId} onChange={(e) => setPresetId(e.target.value)}>
          <option value="">ไม่ใช้ preset</option>
          {presets.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </Field>
    </Sheet>
  );
}
