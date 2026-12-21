import { useParams } from 'react-router-dom';
import { useStore } from '../../store/store';
import type { Brief } from '../../store/types';

/** The brief in the route, with its project, preset and a patch helper. */
export function useBrief() {
  const { briefId = '' } = useParams();
  const brief = useStore((s) => s.briefs.find((b) => b.id === briefId));
  const project = useStore((s) => s.projects.find((p) => p.id === brief?.projectId));
  const preset = useStore((s) => s.presets.find((p) => p.id === brief?.presetId)) ?? null;
  const boards = useStore((s) => s.boards);
  const ideas = useStore((s) => s.ideas);
  const updateBrief = useStore((s) => s.updateBrief);
  const save = (next: Brief | Partial<Brief>) => brief && updateBrief(brief.id, { ...next, status: 'draft' });
  const sources = brief ? brief.boardIds.map((id) => boards.find((b) => b.id === id)).filter(Boolean) : [];
  return { brief, project, preset, ideas, sources: sources as NonNullable<(typeof sources)[number]>[], save };
}
