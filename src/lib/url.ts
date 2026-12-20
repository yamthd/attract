/** Adds https:// when the user pasted a bare domain. Returns null when it isn't a URL. */
export function normalizeUrl(input: string): string | null {
  const raw = input.trim();
  if (!raw) return null;
  const withScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    const url = new URL(withScheme);
    if (!url.hostname.includes('.')) return null;
    return url.toString();
  } catch {
    return null;
  }
}

/** Finds the first URL in pasted text (share sheets often add words around it). */
export function findUrl(text: string): string | null {
  const match = text.match(/https?:\/\/[^\s]+/i);
  return match ? normalizeUrl(match[0]) : normalizeUrl(text);
}

export function domainOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '').replace(/^(m|vm|vt)\./, '');
  } catch {
    return url;
  }
}

/** One-letter badge and colour for well-known sources. */
export function sourceBadge(url: string): { letter: string; color: string } {
  const d = domainOf(url);
  if (d.includes('tiktok')) return { letter: 'T', color: '#1b1b18' };
  if (d.includes('instagram')) return { letter: 'I', color: '#c13584' };
  if (d.includes('youtu')) return { letter: 'Y', color: '#d9302b' };
  if (d.includes('pinterest')) return { letter: 'P', color: '#c8232c' };
  if (d.includes('facebook') || d.includes('fb.')) return { letter: 'F', color: '#1d3fa8' };
  if (d === 'x.com' || d.includes('twitter')) return { letter: 'X', color: '#1b1b18' };
  return { letter: d.charAt(0).toUpperCase() || '•', color: '#6a6a64' };
}

/** Share links carry tracking bits that differ each time the same clip is copied. */
const trackingParams = /^(utm_.*|is_from_webapp|sender_device|igsh|igshid|si|feature|_r|_t)$/i;

/** The same page, ignoring `www.`, a trailing slash, `#…` and share-tracking parameters. */
export function sameLink(a: string, b: string): boolean {
  const key = (raw: string) => {
    try {
      const u = new URL(raw);
      const params = [...u.searchParams]
        .filter(([k]) => !trackingParams.test(k))
        .sort(([x], [y]) => x.localeCompare(y));
      const query = new URLSearchParams(params).toString();
      return `${u.hostname.replace(/^(www|m)\./, '')}${u.pathname.replace(/\/+$/, '')}${query ? `?${query}` : ''}`;
    } catch {
      return raw.trim();
    }
  };
  return key(a) === key(b);
}
