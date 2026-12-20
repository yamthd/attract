import { newId } from '../lib/id';
import { domainOf } from '../lib/url';
import {
  STICKERS,
  primarySticker,
  type Brief,
  type CheckItem,
  type Idea,
  type Preset,
  type Shot,
  type ShotTag,
} from './types';

export interface BriefSource {
  projectId: string;
  boardId: string | null;
  title: string;
  /** Ideas pulled into the brief, in board order. */
  ideaIds: string[];
  presetId: string | null;
}

/** Short label for an idea, used as a shot title. */
export function ideaLabel(idea: Idea, max = 60): string {
  const text = idea.text.trim().replace(/\s+/g, ' ');
  if (text) return text.length > max ? `${text.slice(0, max - 1)}…` : text;
  if (idea.url) return `อ้างอิงจาก ${domainOf(idea.url)}`;
  if (idea.image) return 'รูปอ้างอิง';
  return 'ไอเดีย';
}

/** Where a card sorts in the brief: by its first sticker in brief order, cards without one last. */
const rank = (idea: Idea) => {
  const s = primarySticker(idea.stickers);
  return s ? STICKERS.indexOf(s) : STICKERS.length;
};

function shot(title: string, tag: ShotTag | null, ideaId: string | null, duration = ''): Shot {
  return { id: newId(), title, tag, ideaId, duration };
}

/** Turns stickered ideas and a preset into a first draft of a brief. */
export function buildBrief(source: BriefSource, data: { ideas: Idea[]; presets: Preset[] }): Brief {
  const byId = new Map(data.ideas.map((i) => [i.id, i]));
  const ideas = source.ideaIds
    .map((id) => byId.get(id))
    .filter((i): i is Idea => Boolean(i))
    .sort((a, b) => rank(a) - rank(b));
  const preset = data.presets.find((p) => p.id === source.presetId) ?? null;

  const hooks = ideas.filter((i) => i.stickers.includes('hook'));
  const shots: Shot[] = [];
  if (preset?.intro.trim()) shots.push(shot(preset.intro.trim(), 'kit', null, '0–2 วิ'));
  if (hooks[0]) shots.push(shot(ideaLabel(hooks[0]), 'hook', hooks[0].id, '2–5 วิ'));
  for (const idea of ideas) {
    if (idea.stickers.includes('hook')) continue;
    shots.push(shot(ideaLabel(idea), primarySticker(idea.stickers), idea.id));
  }
  const outro = [preset?.outro.trim(), preset?.cta.trim()].filter(Boolean).join(' + ');
  if (outro) shots.push(shot(outro, 'kit', null));

  const checklist: CheckItem[] = ideas
    .filter((i) => i.stickers.includes('must'))
    .map((i) => ({ id: newId(), text: ideaLabel(i, 80), done: false }));

  const caption = [preset?.cta.trim(), preset?.hashtags.trim()].filter(Boolean).join('\n');
  const now = Date.now();
  return {
    id: newId(),
    projectId: source.projectId,
    boardId: source.boardId,
    title: source.title,
    platform: '',
    length: '',
    goal: '',
    shootDate: '',
    presetId: preset?.id ?? null,
    hook: hooks[0] ? ideaLabel(hooks[0], 140) : '',
    shots,
    checklist,
    mood: '',
    music: preset?.music.trim() ?? '',
    caption,
    status: 'draft',
    createdAt: now,
    updatedAt: now,
  };
}

/** Plain-text version of a brief, for sharing with the team. */
export function briefToText(brief: Brief): string {
  const lines: string[] = [`บรีฟ: ${brief.title}`];
  const meta = [
    brief.platform && `ลง ${brief.platform}`,
    brief.length && `ยาว ${brief.length}`,
    brief.goal && `เป้า ${brief.goal}`,
    brief.shootDate && `ถ่าย ${brief.shootDate}`,
  ].filter(Boolean);
  if (meta.length) lines.push(meta.join(' · '));
  if (brief.hook) lines.push('', '#hook', brief.hook);
  if (brief.shots.length) {
    lines.push('', '#shotlist');
    brief.shots.forEach((s, n) => lines.push(`${n + 1}. ${s.title}${s.duration ? ` (${s.duration})` : ''}`));
  }
  if (brief.mood) lines.push('', '#mood', brief.mood);
  if (brief.checklist.length) {
    lines.push('', '#must');
    brief.checklist.forEach((c) => lines.push(`${c.done ? '☑' : '☐'} ${c.text}`));
  }
  if (brief.music) lines.push('', '#sound', brief.music);
  if (brief.caption) lines.push('', '#caption', brief.caption);
  return lines.join('\n');
}
