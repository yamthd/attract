import { useEffect } from 'react';
import { findThumbnail } from '../../lib/thumbnail';
import { useStore } from '../../store/store';
import type { Idea } from '../../store/types';

/** Links already looked up this session, so a site with no thumbnail isn't asked again and again. */
const tried = new Set<string>();

/** Finds cover pictures for the link cards on screen that don't have one yet. */
export function useLinkThumbnails(ideas: Idea[]) {
  const updateIdea = useStore((s) => s.updateIdea);
  useEffect(() => {
    // Not cancelled on re-render or leaving the board: a finished lookup is simply saved.
    for (const idea of ideas) {
      if (idea.type !== 'link' || !idea.url || idea.thumb || idea.image || tried.has(idea.id)) continue;
      tried.add(idea.id);
      findThumbnail(idea.url)
        .then((thumb) => {
          if (thumb) updateIdea(idea.id, { thumb });
        })
        .catch(() => {
          // Offline or blocked: try again next time the board opens.
          tried.delete(idea.id);
        });
    }
  }, [ideas, updateIdea]);
}

/** A saved image link stopped loading (TikTok's expire): forget it so a fresh one is looked up next time. */
export function dropBrokenThumb(idea: Idea) {
  if (idea.thumb && !idea.thumb.startsWith('data:')) {
    tried.add(idea.id); // not again this session
    useStore.getState().updateIdea(idea.id, { thumb: undefined });
  }
}
