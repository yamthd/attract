import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { pruneMedia } from '../lib/media';
import { useStore } from '../store/store';
import { PasteTopBar } from './PasteTopBar';
import { TabBar } from './TabBar';
import './app.css';

const tabRoots = ['/', '/studio', '/insight', '/profile'];

/** Phone-width column with the dotted paper background and, on tab screens, the tab bar. */
export function AppShell() {
  const { pathname } = useLocation();
  const hydrated = useHydrated();
  const showTabs = tabRoots.includes(pathname);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className={`app ${showTabs ? 'app--tabs' : ''}`}>
      {hydrated && <PasteTopBar />}
      {hydrated ? <Outlet /> : <p className="app__loading">กำลังเปิด…</p>}
      {showTabs && <TabBar />}
    </div>
  );
}

/** Waits for the saved data to load from the device before showing screens. */
function useHydrated() {
  const [hydrated, setHydrated] = useState(() => useStore.persist.hasHydrated());
  useEffect(() => {
    if (hydrated) {
      // Videos from the device that no card uses any more (deleted, undone).
      const used = new Set(useStore.getState().ideas.flatMap((i) => (i.clip ? [i.clip.mediaId] : [])));
      pruneMedia(used).catch(() => {});
      return;
    }
    const unsub = useStore.persist.onFinishHydration(() => setHydrated(true));
    setHydrated(useStore.persist.hasHydrated());
    // Ask the browser not to evict the data when storage runs low.
    navigator.storage?.persist?.().catch(() => {});
    return unsub;
  }, [hydrated]);
  return hydrated;
}
