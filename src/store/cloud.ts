import { get, set } from 'idb-keyval';
import { useStore, type Data } from './store';

/**
 * Cloud copy in the viewer's Claude account, for when the app runs as a shared
 * Claude artifact. Phone apps can wipe the page's own storage when it closes,
 * so every change is also written to the artifact's database under the
 * viewer's private `data/users/<id>/` subtree, and read back on the next open.
 *
 * One document for the small lists, one per idea and one per brief (each
 * document holds at most 256 KiB, so big pictures are shrunk for the cloud
 * copy). Videos stay on the device. Anywhere else (dev server, a plain
 * browser, a visitor who may not save) this does nothing and the app keeps
 * using IndexedDB alone.
 */

type Snap = { exists: boolean; data(): Record<string, unknown> | undefined; metadata: { fromCache: boolean } };
type QSnap = { docs: (Snap & { id: string })[]; metadata: { fromCache: boolean } };
interface DocRef {
  get(): Promise<Snap>;
  set(data: Record<string, unknown>): Promise<void>;
  delete(): Promise<void>;
  collection(path: string): ColRef;
}
interface ColRef {
  doc(id: string): DocRef;
  get(): Promise<QSnap>;
}
interface Db {
  doc(path: string): DocRef;
}
interface UserApi {
  id(): Promise<string | null>;
}
declare global {
  interface Window {
    claude?: { use(name: string): Promise<unknown> };
  }
}

const SAVED_AT = 'attract-saved-at';
const MAX = 240_000;

export type CloudStatus = 'off' | 'loading' | 'on' | 'readonly';
let status: CloudStatus = 'off';
const listeners = new Set<() => void>();
function setStatus(s: CloudStatus) {
  status = s;
  listeners.forEach((l) => l());
}
export const cloudStatus = {
  get: () => status,
  subscribe: (l: () => void) => {
    listeners.add(l);
    return () => listeners.delete(l);
  },
};

async function capability<T>(name: string): Promise<T | null> {
  try {
    return ((await window.claude?.use(name)) as T | null | undefined) ?? null;
  } catch {
    return null;
  }
}

function hydrated(): Promise<void> {
  if (useStore.persist.hasHydrated()) return Promise.resolve();
  return new Promise((res) => {
    const off = useStore.persist.onFinishHydration(() => {
      off();
      res();
    });
  });
}

/** Re-encodes a picture data URL smaller (for the cloud copy only). */
function shrinkImage(src: string, size: number): Promise<string> {
  return new Promise((res) => {
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, size / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * k);
      c.height = Math.round(img.height * k);
      c.getContext('2d')?.drawImage(img, 0, 0, c.width, c.height);
      res(c.toDataURL('image/jpeg', 0.7));
    };
    img.onerror = () => res('');
    img.src = src;
  });
}

async function mapStrings(value: unknown, fn: (s: string) => Promise<string>): Promise<unknown> {
  if (typeof value === 'string') return fn(value);
  if (Array.isArray(value)) return Promise.all(value.map((v) => mapStrings(v, fn)));
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) out[k] = await mapStrings(v, fn);
    return out;
  }
  return value;
}

/** Makes a document fit the store's size limit by shrinking its pictures. */
async function fit(body: Record<string, unknown>): Promise<Record<string, unknown> | null> {
  let doc = body;
  for (const size of [720, 420, 200]) {
    if (JSON.stringify(doc).length <= MAX) return doc;
    doc = (await mapStrings(body, async (s) =>
      s.startsWith('data:image/') && s.length > 20_000 ? shrinkImage(s, size) : s,
    )) as Record<string, unknown>;
  }
  return JSON.stringify(doc).length <= MAX ? doc : null;
}

function plain<T>(v: T): Record<string, unknown> {
  return JSON.parse(JSON.stringify(v)) as Record<string, unknown>;
}

export async function startCloud(): Promise<void> {
  if (!window.claude) return;
  const [db, user] = await Promise.all([capability<Db>('db'), capability<UserApi>('user')]);
  if (!db || !user) return;
  const uid = await user.id().catch(() => null);
  if (!uid) return;
  setStatus('loading');

  const meta = db.doc(`data/users/${uid}/attract`);
  const ideasCol = meta.collection('ideas');
  const briefsCol = meta.collection('briefs');

  await hydrated();
  const localAt = (await get<number>(SAVED_AT).catch(() => undefined)) ?? 0;

  let snap: Snap;
  try {
    snap = await meta.get();
  } catch {
    setStatus('off');
    return;
  }
  // A cached "nothing there" is not proof that nothing is stored: don't push over it.
  if (!snap.exists && snap.metadata.fromCache) {
    setStatus('off');
    return;
  }

  // What the cloud holds, by document, as last written (to send only changes).
  const sent = new Map<string, string>();
  let sentMeta = '';
  const cloudAt = snap.exists ? Number(snap.data()?.savedAt ?? 0) : 0;
  const local = useStore.getState();
  const localEmpty = !local.projects.length && !local.ideas.length && !local.briefs.length;

  if (snap.exists) {
    try {
      const [ideas, briefs] = await Promise.all([ideasCol.get(), briefsCol.get()]);
      for (const d of ideas.docs) sent.set(`ideas/${d.id}`, JSON.stringify(d.data()));
      for (const d of briefs.docs) sent.set(`briefs/${d.id}`, JSON.stringify(d.data()));
      const body = snap.data() ?? {};
      const rest = { ...body };
      delete rest.savedAt;
      sentMeta = JSON.stringify(rest);
      if (cloudAt > localAt || localEmpty) {
        const data = {
          profile: body.profile,
          projects: body.projects ?? [],
          boards: body.boards ?? [],
          presets: body.presets ?? [],
          ideas: ideas.docs.map((d) => d.data()),
          briefs: briefs.docs.map((d) => d.data()),
        } as unknown as Data;
        useStore.getState().replaceAll({ ...local, ...data, profile: data.profile ?? local.profile });
        await set(SAVED_AT, cloudAt).catch(() => undefined);
      }
    } catch {
      setStatus('off');
      return;
    }
  }

  let busy = false;
  let again = false;
  let timer: number | undefined;

  const push = async () => {
    if (busy) {
      again = true;
      return;
    }
    busy = true;
    try {
      const s = useStore.getState();
      const savedAt = Date.now();
      const writes: [string, Record<string, unknown> | null][] = [];
      const seen = new Set<string>();
      for (const [col, list] of [
        ['ideas', s.ideas],
        ['briefs', s.briefs],
      ] as const) {
        for (const item of list) {
          const key = `${col}/${item.id}`;
          seen.add(key);
          const body = plain(item);
          if (sent.get(key) !== JSON.stringify(body)) writes.push([key, body]);
        }
      }
      for (const key of sent.keys()) if (!seen.has(key)) writes.push([key, null]);
      const metaBody = plain({ profile: s.profile, projects: s.projects, boards: s.boards, presets: s.presets });
      if (!writes.length && sentMeta === JSON.stringify(metaBody)) return;

      for (const [key, body] of writes) {
        const [col, id] = key.split('/');
        const ref = (col === 'ideas' ? ideasCol : briefsCol).doc(id);
        if (body === null) {
          await ref.delete();
          sent.delete(key);
          continue;
        }
        const doc = await fit(body);
        if (!doc) continue;
        await ref.set(doc);
        sent.set(key, JSON.stringify(body));
      }
      const metaDoc = { ...metaBody, savedAt };
      await meta.set((await fit(metaDoc)) ?? metaDoc);
      sentMeta = JSON.stringify(metaBody);
      await set(SAVED_AT, savedAt).catch(() => undefined);
      setStatus('on');
    } catch (e) {
      // A visitor who may only view can't save: keep working on this device only.
      const code = (e as { code?: string } | null)?.code;
      if (code === 'invalid_argument' || code === 'not_granted' || code === 'revoked') {
        setStatus('readonly');
        unsub();
        return;
      }
    } finally {
      busy = false;
      if (again) {
        again = false;
        schedule(500);
      }
    }
  };

  const schedule = (ms: number) => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => void push(), ms);
  };

  const unsub = useStore.subscribe(() => {
    void set(SAVED_AT, Date.now()).catch(() => undefined);
    schedule(1200);
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && status === 'on') void push();
  });

  setStatus('on');
  // First visit with data here but none in the cloud, or this device is newer: send it up.
  if (!snap.exists || localAt > cloudAt) void push();
}
