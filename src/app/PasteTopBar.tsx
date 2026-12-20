import { useEffect, useState } from 'react';
import { matchPath, useLocation, useNavigate } from 'react-router-dom';
import { findUrl } from '../lib/url';
import { useStore } from '../store/store';
import type { Idea } from '../store/types';
import { Icon } from '../ui/Icon';
import { useToast } from '../ui/useToast';
import { AddIdeaSheet } from '../features/studio/AddIdeaSheet';
import { PasteFlow } from '../features/studio/PasteFlow';
import { toDestination } from '../features/studio/destinationValue';

const KEY = 'attract-paste-bar';

function readHidden(): boolean {
  try {
    return sessionStorage.getItem(KEY) === 'hidden';
  } catch {
    return false;
  }
}

/** Pages that show the bar: the tab screens and a project's page (a board has its own bar). */
function placeOf(pathname: string): { show: boolean; projectId: string | null } {
  if (['/', '/studio', '/insight', '/profile'].includes(pathname)) return { show: true, projectId: null };
  const project = matchPath('/studio/:projectId', pathname);
  if (project && project.params.projectId !== 'inbox')
    return { show: true, projectId: project.params.projectId ?? null };
  return { show: false, projectId: null };
}

/** Is the user typing somewhere? The bar steps aside then. */
function useTyping(): boolean {
  const [typing, setTyping] = useState(false);
  useEffect(() => {
    const update = () => {
      const el = document.activeElement;
      setTyping(Boolean(el && (el.matches('input, textarea, select') || (el as HTMLElement).isContentEditable)));
    };
    // On focusout the next element isn't focused yet: look once it is.
    const later = () => window.setTimeout(update, 0);
    document.addEventListener('focusin', update);
    document.addEventListener('focusout', later);
    return () => {
      document.removeEventListener('focusin', update);
      document.removeEventListener('focusout', later);
    };
  }, []);
  return typing;
}

/**
 * J2 · มีลิงก์ที่เพิ่งก๊อปมา on pages other than a board: paste, choose where it goes, keep it.
 * Sits at the top so it never covers the tab bar.
 */
export function PasteTopBar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const toast = useToast();
  const typing = useTyping();
  const [hidden, setHidden] = useState(readHidden);
  const [url, setUrl] = useState<string | null>(null);
  const [addIdea, setAddIdea] = useState(false);
  const { show, projectId } = placeOf(pathname);

  const paste = async () => {
    try {
      const found = findUrl(await navigator.clipboard.readText());
      if (found) return setUrl(found);
      toast.show('ในคลิปบอร์ดไม่มีลิงก์ · วางเองในช่องได้');
    } catch {
      /* clipboard blocked: let the user paste into the field */
    }
    setAddIdea(true);
  };

  const hide = () => {
    setHidden(true);
    try {
      sessionStorage.setItem(KEY, 'hidden');
    } catch {
      /* private mode */
    }
  };

  const saved = (idea: Idea) => {
    setUrl(null);
    const single = useStore.getState().projects.find((p) => p.id === idea.projectId)?.kind === 'single';
    if (idea.boardId || single) {
      // A single clip keeps its ideas on one board: that is the place chosen.
      navigate(`/studio/${idea.projectId}/board/${idea.boardId ?? '_loose'}`, { state: { fresh: [idea.id] } });
    } else if (idea.projectId && pathname !== `/studio/${idea.projectId}`) {
      toast.show('เก็บแล้ว · ไว้จัดทีหลัง', [
        {
          label: 'ไปดู',
          onClick: () => navigate(`/studio/${idea.projectId}/board/_loose`, { state: { fresh: [idea.id] } }),
        },
      ]);
    } else {
      toast.show('เก็บแล้ว · ไว้จัดทีหลัง');
    }
  };

  return (
    <>
      {show && !hidden && !typing && (
        <div className="paste-top">
          <div className="paste-bar">
            <span className="paste-bar__icon">
              <Icon name="link" size={18} strokeWidth={2} />
            </span>
            <span className="paste-bar__text">
              <b>มีลิงก์ที่เพิ่งก๊อปมา?</b>
              <span>กดวางแล้วเลือกว่าจะเก็บไว้ที่ไหน</span>
            </span>
            <button type="button" className="paste-bar__go" onClick={paste}>
              วาง
            </button>
            <button type="button" className="paste-bar__close" aria-label="ซ่อนแถบวางลิงก์" onClick={hide}>
              <Icon name="close" size={14} strokeWidth={2.4} />
            </button>
          </div>
        </div>
      )}
      <PasteFlow url={url} projectId={projectId} onClose={() => setUrl(null)} onSaved={saved} />
      <AddIdeaSheet
        open={addIdea}
        onClose={() => setAddIdea(false)}
        destination={toDestination(projectId, null)}
        onAdded={(added) => toast.show(`เก็บไอเดียแล้ว ${added.length} ชิ้น`)}
      />
      {toast.element}
    </>
  );
}
