import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import './IconButton.css';

interface IconButtonProps {
  /** Accessible name; the button shows only its icon. */
  label: string;
  /** Route to open. Without it the control renders as a `<button>`. */
  to?: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

/** The round 44px white control used for back, close, share and alerts. */
export function IconButton({ label, to, className, style, children }: IconButtonProps) {
  const classes = ['icon-button', className].filter(Boolean).join(' ');
  if (to) {
    return (
      <Link to={to} className={classes} style={style} aria-label={label}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" className={classes} style={style} aria-label={label}>
      {children}
    </button>
  );
}

/** Chevron used on back buttons. */
export function BackIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 5l-7 7 7 7" />
    </svg>
  );
}
