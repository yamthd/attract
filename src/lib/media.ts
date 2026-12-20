import { createStore, del, get, keys, set } from 'idb-keyval';

/**
 * Video files from the device, kept apart from the app data: cards only hold an id and the
 * part of the video they use, so the saved data and backups stay small.
 */
const store = createStore('attract-media', 'files');

export async function saveMedia(file: Blob): Promise<string> {
  const id = crypto.randomUUID();
  await set(id, file, store);
  return id;
}

export function getMedia(id: string): Promise<Blob | undefined> {
  return get<Blob>(id, store);
}

/** Deletes kept videos that no card uses any more. */
export async function pruneMedia(used: Set<string>): Promise<void> {
  const all = await keys<string>(store);
  await Promise.all(all.filter((id) => !used.has(id)).map((id) => del(id, store)));
}
