import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Icon, type IconName } from './Icon';

export type ButtonVariant = 'dark' | 'lime' | 'white' | 'soft' | 'danger';

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  variant?: ButtonVariant;
  size?: 'md' | 'sm';
  block?: boolean;
  icon?: IconName;
  /** Renders a link to this route instead of a button. */
  to?: string;
  children: ReactNode;
}

/** Pill button: 52px (md) or 36px (sm). */
export function Button({
  variant = 'dark',
  size = 'md',
  block,
  icon,
  to,
  className,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  const classes = ['btn', `btn--${variant}`, `btn--${size}`, block && 'btn--block', className]
    .filter(Boolean)
    .join(' ');
  const content = (
    <>
      {icon && <Icon name={icon} size={size === 'sm' ? 16 : 18} strokeWidth={2} />}
      {children}
    </>
  );
  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    );
  }
  return (
    <button type={type} className={classes} {...rest}>
      {content}
    </button>
  );
}

interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  icon: IconName;
  label: string;
  to?: string;
}

/** Round 44px white control for back, close and menus. */
export function IconButton({ icon, label, to, className, type = 'button', ...rest }: IconButtonProps) {
  const classes = ['icon-btn', className].filter(Boolean).join(' ');
  if (to) {
    return (
      <Link to={to} className={classes} aria-label={label}>
        <Icon name={icon} strokeWidth={2} />
      </Link>
    );
  }
  return (
    <button type={type} className={classes} aria-label={label} {...rest}>
      <Icon name={icon} strokeWidth={2} />
    </button>
  );
}
