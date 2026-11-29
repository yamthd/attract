import { useEffect, useId, useRef, type ReactNode } from 'react';
import { IconButton } from './Button';

interface SheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  /** Small label above the title. */
  eyebrow?: string;
  children: ReactNode;
  /** Sticky actions at the bottom of the sheet. */
  footer?: ReactNode;
}

/** Bottom sheet built on <dialog>, so focus, Esc and the backdrop behave natively. */
export function Sheet({ open, onClose, title, eyebrow, children, footer }: SheetProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-labelledby={titleId}
      onClose={onClose}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose(); // tap on the backdrop
      }}
    >
      {open && (
        <div className="sheet__panel">
          <span className="sheet__handle" aria-hidden="true" />
          <header className="sheet__header">
            <div>
              {eyebrow && <span className="label">{eyebrow}</span>}
              <h2 id={titleId} className="sheet__title">
                {title}
              </h2>
            </div>
            <IconButton icon="close" label="ปิด" onClick={onClose} />
          </header>
          <div className="sheet__body">{children}</div>
          {footer && <footer className="sheet__footer">{footer}</footer>}
        </div>
      )}
    </dialog>
  );
}
