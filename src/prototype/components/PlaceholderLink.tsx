import type { AnchorHTMLAttributes } from 'react';

/**
 * A link whose destination is not designed yet. It looks and focuses like a
 * link but does not navigate (a bare `#` would send the hash router home).
 */
export function PlaceholderLink(props: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a {...props} href="#" onClick={(e) => e.preventDefault()} />;
}
