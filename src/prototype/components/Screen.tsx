import type { CSSProperties, ReactNode } from 'react';
import './Screen.css';

export type ScreenBackground =
  /** Paper background with the dotted grid (most screens). */
  | 'dots'
  /** Same grid with slightly darker dots. */
  | 'dots-strong'
  /** Flat paper background, no grid. */
  | 'paper'
  /** No background of its own; set one through `style`. */
  | 'none';

interface ScreenProps {
  /** Screen id; scopes the screen's own stylesheet (`.s-<id>`). */
  id: string;
  /** Artboard height in px. Width is always the 390px device width. */
  height: number;
  /** Artboard width in px, for the few desktop-sized screens. */
  width?: number;
  background?: ScreenBackground;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

/**
 * One app screen at its design size: a fixed device-width frame that clips its
 * content, with the shared paper background.
 */
export function Screen({
  id,
  height,
  width = 390,
  background = 'dots',
  className,
  style,
  children,
}: ScreenProps) {
  const classes = ['screen', `screen--${background}`, className].filter(Boolean).join(' ');
  return (
    <div className={`s-${id}`}>
      <div className={classes} style={{ width, height, ...style }}>
        {children}
      </div>
    </div>
  );
}
