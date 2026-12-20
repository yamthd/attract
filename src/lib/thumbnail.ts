import { fileToImage } from './image';

/** The video id in a YouTube link (watch, youtu.be, shorts, embed, live). */
export function youtubeId(url: string): string | null {
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^(www|m|music)\./, '');
    if (host === 'youtu.be') return u.pathname.slice(1).split('/')[0] || null;
    if (!host.endsWith('youtube.com')) return null;
    const v = u.searchParams.get('v');
    if (v) return v;
    const m = u.pathname.match(/^\/(shorts|embed|live|v)\/([\w-]{6,})/);
    return m ? m[2] : null;
  } catch {
    return null;
  }
}

/** Sites whose own oEmbed endpoint answers a web page directly and returns a thumbnail. */
const oembed: { match: (host: string) => boolean; endpoint: (url: string) => string }[] = [
  {
    match: (h) => h.endsWith('tiktok.com'),
    endpoint: (url) => `https://www.tiktok.com/oembed?url=${encodeURIComponent(url)}`,
  },
  {
    match: (h) => h.endsWith('vimeo.com'),
    endpoint: (url) => `https://vimeo.com/api/oembed.json?url=${encodeURIComponent(url)}`,
  },
];

async function remoteThumbnail(url: string, signal?: AbortSignal): Promise<string | null> {
  const id = youtubeId(url);
  if (id) return `https://i.ytimg.com/vi/${encodeURIComponent(id)}/hqdefault.jpg`;
  let host: string;
  try {
    host = new URL(url).hostname;
  } catch {
    return null;
  }
  const provider = oembed.find((p) => p.match(host));
  if (!provider) return null;
  const res = await fetch(provider.endpoint(url), { signal });
  if (!res.ok) return null;
  const data: unknown = await res.json();
  const thumb = (data as { thumbnail_url?: unknown }).thumbnail_url;
  return typeof thumb === 'string' && thumb.startsWith('https://') ? thumb : null;
}

/**
 * A cover picture for a link: YouTube's from the video id, TikTok's and Vimeo's from
 * their oEmbed. Kept on the device as a small JPEG when the image host allows it
 * (TikTok's image links expire); otherwise the image link itself. Null when the site
 * has none we can reach from the browser (Instagram, Pinterest, most web pages).
 */
export async function findThumbnail(url: string, signal?: AbortSignal): Promise<string | null> {
  const src = await remoteThumbnail(url, signal);
  if (!src) return null;
  try {
    const res = await fetch(src, { signal, mode: 'cors' });
    if (res.ok) return await fileToImage(await res.blob(), 480, 0.8);
  } catch {
    if (signal?.aborted) throw signal.reason;
  }
  return src;
}
