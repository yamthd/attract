import { useState } from 'react';
import { useStore, type PresetFields } from '../../store/store';
import type { Preset } from '../../store/types';
import { Button } from '../../ui/Button';
import { Field, TextArea, TextInput } from '../../ui/Field';
import { Sheet } from '../../ui/Sheet';

const blank: PresetFields = { name: '', intro: '', outro: '', music: '', cta: '', hashtags: '' };

/** U2 / U2n · create or edit a preset: the things every clip of a kind reuses. */
export function PresetSheet({
  preset,
  open,
  onClose,
}: {
  preset: Preset | null;
  open: boolean;
  onClose: () => void;
}) {
  return open ? <PresetForm preset={preset} onClose={onClose} /> : null;
}

function PresetForm({ preset, onClose }: { preset: Preset | null; onClose: () => void }) {
  const addPreset = useStore((s) => s.addPreset);
  const updatePreset = useStore((s) => s.updatePreset);
  const deletePreset = useStore((s) => s.deletePreset);
  const [fields, setFields] = useState<PresetFields>(preset ?? blank);
  const set = (key: keyof PresetFields) => (e: { target: { value: string } }) =>
    setFields({ ...fields, [key]: e.target.value });

  const hasContent = [fields.intro, fields.outro, fields.music, fields.cta, fields.hashtags].some((v) =>
    v.trim(),
  );
  const canSave = fields.name.trim() && hasContent;

  const save = () => {
    if (!canSave) return;
    const clean = Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, v.trim()])) as PresetFields;
    if (preset) updatePreset(preset.id, clean);
    else addPreset(clean);
    onClose();
  };

  return (
    <Sheet
      open
      onClose={onClose}
      eyebrow="Brand Kit"
      title={preset ? 'แก้ preset' : 'สร้าง preset ใหม่'}
      footer={
        <>
          {preset && (
            <Button
              variant="danger"
              icon="trash"
              onClick={() => {
                if (window.confirm(`ลบ preset “${preset.name}”? บรีฟที่สร้างไปแล้วไม่เปลี่ยน`)) {
                  deletePreset(preset.id);
                  onClose();
                }
              }}
            >
              ลบ
            </Button>
          )}
          <Button onClick={save} disabled={!canSave}>
            {preset ? 'บันทึก' : 'สร้าง preset'}
          </Button>
        </>
      }
    >
      <Field label="ชื่อ preset">
        <TextInput placeholder="เช่น รีวิวร้าน" value={fields.name} onChange={set('name')} autoFocus />
      </Field>
      <Field label="Intro" hint="ช็อตแรกของทุกคลิป">
        <TextInput placeholder="เช่น Intro ประจำช่อง 2 วิ" value={fields.intro} onChange={set('intro')} />
      </Field>
      <Field label="Outro">
        <TextInput placeholder="เช่น ปิดด้วยหน้าตัวเองโบกมือ" value={fields.outro} onChange={set('outro')} />
      </Field>
      <Field label="เพลงประจำ">
        <TextInput placeholder="ชื่อเพลง / เสียง" value={fields.music} onChange={set('music')} />
      </Field>
      <Field label="CTA">
        <TextInput placeholder="เช่น กดติดตามไว้ไม่พลาดร้านใหม่" value={fields.cta} onChange={set('cta')} />
      </Field>
      <Field label="แฮชแท็ก">
        <TextArea
          rows={2}
          placeholder="#รีวิวคาเฟ่ #คาเฟ่ลับ"
          value={fields.hashtags}
          onChange={set('hashtags')}
        />
      </Field>
      {!hasContent && <p className="muted">ใส่อย่างน้อย 1 อย่างถึงสร้างได้</p>}
    </Sheet>
  );
}
