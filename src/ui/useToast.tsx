import { useCallback, useEffect, useRef, useState } from 'react';

/** Short confirmation message at the bottom of the screen. */
export function useToast() {
  const [message, setMessage] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);

  const show = useCallback((text: string) => {
    window.clearTimeout(timer.current);
    setMessage(text);
    timer.current = window.setTimeout(() => setMessage(null), 2400);
  }, []);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const element = message ? (
    <div className="toast" role="status">
      {message}
    </div>
  ) : null;

  return { show, element };
}
