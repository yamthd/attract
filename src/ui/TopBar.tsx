import type { ReactNode } from 'react';
import { IconButton } from './Button';

interface TopBarProps {
  title: string;
  subtitle?: string;
  /** Route the back button returns to. */
  back?: string;
  /** Back button that runs code instead of following a route (steps inside one screen). */
  onBack?: () => void;
  actions?: ReactNode;
}

/** Header of an inner screen: back button, centred title, optional actions. */
export function TopBar({ title, subtitle, back, onBack, actions }: TopBarProps) {
  return (
    <header className="topbar">
      {back ? (
        <IconButton icon="back" label="กลับ" to={back} />
      ) : onBack ? (
        <IconButton icon="back" label="กลับ" onClick={onBack} />
      ) : (
        <span className="topbar__spacer" />
      )}
      <div className="topbar__title">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      <div className="topbar__actions">{actions ?? <span className="topbar__spacer" />}</div>
    </header>
  );
}
