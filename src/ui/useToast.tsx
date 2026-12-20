import { useCallback, useEffect, useRef, useState } from 'react';

interface ToastAction {
  label: string;
  onSelect: () => void;
}

interface ToastState {
  text: string;
  action?: ToastAction;
}

/** Short confirmation message at the bottom of the screen, with an optional action (e.g. เลิกทำ). */
export function useToast() {
  const [toast, setToast] = useState<ToastState | null>(null);
  const timer = useRef<number | undefined>(undefined);

  const show = useCallback((text: string, action?: ToastAction) => {
    window.clearTimeout(timer.current);
    setToast({ text, action });
    // Leave time to reach the action button.
    timer.current = window.setTimeout(() => setToast(null), action ? 5000 : 2400);
  }, []);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const element = toast ? (
    <div className={`toast ${toast.action ? 'toast--action' : ''}`} role="status">
      <span>{toast.text}</span>
      {toast.action && (
        <button
          type="button"
          className="toast__action"
          onClick={() => {
            window.clearTimeout(timer.current);
            setToast(null);
            toast.action!.onSelect();
          }}
        >
          {toast.action.label}
        </button>
      )}
    </div>
  ) : null;

  return { show, element };
}
