import { useCallback, useEffect, useRef, useState } from 'react';

export interface ToastAction {
  label: string;
  onClick: () => void;
}

/** Short confirmation message at the bottom of the screen, optionally with buttons (undo…). */
export function useToast() {
  const [toast, setToast] = useState<{ text: string; actions: ToastAction[] } | null>(null);
  const timer = useRef<number | undefined>(undefined);

  const show = useCallback((text: string, actions: ToastAction[] = []) => {
    window.clearTimeout(timer.current);
    setToast({ text, actions });
    // Leave time to reach a button.
    timer.current = window.setTimeout(() => setToast(null), actions.length ? 5000 : 2400);
  }, []);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const element = toast ? (
    <div className={`toast ${toast.actions.length ? 'toast--act' : ''}`} role="status">
      <span className="toast__text">{toast.text}</span>
      {toast.actions.map((a) => (
        <button
          key={a.label}
          type="button"
          className="toast__act"
          onClick={() => {
            window.clearTimeout(timer.current);
            setToast(null);
            a.onClick();
          }}
        >
          {a.label}
        </button>
      ))}
    </div>
  ) : null;

  return { show, element };
}
