import { useState } from 'react';
import { Button } from './Button';
import { Field, TextInput } from './Field';
import { Sheet } from './Sheet';

interface NameSheetProps {
  open: boolean;
  title: string;
  label: string;
  initial?: string;
  submitLabel?: string;
  onSubmit: (name: string) => void;
  onClose: () => void;
}

/** Asks for one name (new EP board, rename). */
export function NameSheet(props: NameSheetProps) {
  return props.open ? <NameForm {...props} /> : null;
}

function NameForm({ title, label, initial = '', submitLabel = 'บันทึก', onSubmit, onClose }: NameSheetProps) {
  const [name, setName] = useState(initial);
  const submit = () => {
    if (!name.trim()) return;
    onSubmit(name.trim());
    onClose();
  };
  return (
    <Sheet
      open
      onClose={onClose}
      title={title}
      footer={
        <Button onClick={submit} disabled={!name.trim()}>
          {submitLabel}
        </Button>
      }
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <Field label={label}>
          <TextInput value={name} onChange={(e) => setName(e.target.value)} autoFocus />
        </Field>
      </form>
    </Sheet>
  );
}
