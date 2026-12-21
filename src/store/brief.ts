import { clipTypeOf, soundRequired } from './clipTypes';
import { newId } from '../lib/id';
import { domainOf } from '../lib/url';
import { formatTime } from '../lib/time';
import type {
  Board,
  Brief,
  BriefItem,
  CheckItem,
  ContextItem,
  Idea,
  PickSlot,
  PickSlotKey,
  Preset,
  SlotKey,
} from './types';

export interface BriefSource {
  projectId: string;
  /** Boards to take ideas from (the first is the brief's home board). */
  boardIds: string[];
  presetId: string | null;
  channels: string[];
  length: string;
  /** Leave out ideas without a sticker (otherwise they wait in "ยังไม่ได้จัดช่อง"). */
  onlyStickered?: boolean;
}

interface BriefData {
  ideas: Idea[];
  presets: Preset[];
  boards: Board[];
}

/** Template slots in order, with how strict each one is. */
export const SLOTS: { key: 'title' | 'hook' | 'context' | 'outro' | 'cta'; num: number; name: string; need: Need }[] = [
  { key: 'title', num: 1, name: 'Text title', need: 'req' },
  { key: 'hook', num: 2, name: 'Intro / hook', need: 'skip' },
  { key: 'context', num: 3, name: 'Context', need: 'req' },
  { key: 'outro', num: 4, name: 'Outro', need: 'req' },
  { key: 'cta', num: 5, name: 'CTA', need: 'opt' },
];

/** req = must be filled, skip = can be skipped (clips with no talking), opt = optional. */
export type Need = 'req' | 'skip' | 'opt';

export const needLabel: Record<Need, string> = { req: 'บังคับ', skip: 'ข้ามได้', opt: 'ไม่บังคับ' };

/** Where a piece can be filed by hand ("เลือกช่อง"). */
export const slotTargets: { key: SlotKey; label: string }[] = [
  { key: 'title', label: '1 Text title' },
  { key: 'hook', label: '2 Intro / hook' },
  { key: 'context', label: '3 Context' },
  { key: 'insert', label: '3.1 Insert (ภาพแทรก)' },
  { key: 'text', label: '3.2 Text (ข้อความ)' },
  { key: 'outro', label: '4 Outro' },
  { key: 'cta', label: '5 CTA' },
  { key: 'sound', label: 'เสียง / เพลง' },
  { key: 'must', label: 'ต้องมี · เช็กก่อนถ่าย' },
  { key: 'ref', label: 'Mood / ตัวอย่าง' },
  { key: 'note', label: 'โน้ต' },
];

/** Sticker each slot is filled from. */
export const slotSticker: Record<SlotKey, string> = {
  title: 'title',
  hook: 'hook',
  context: 'point',
  insert: 'insert',
  text: 'text',
  outro: 'outro',
  cta: 'cta',
  sound: 'sound',
  must: 'must',
  ref: 'ref',
  note: 'note',
};

export const CHANNELS = ['TikTok', 'IG Reels', 'YouTube Shorts'];
export const LENGTHS = ['≤ 15 วิ', '15–30 วิ', '1–3 นาที'];

/** Short label for an idea, used as a piece's text. */
export function ideaLabel(idea: Idea, max = 60): string {
  const text = idea.text.trim().replace(/\s+/g, ' ');
  if (text) return text.length > max ? `${text.slice(0, max - 1)}…` : text;
  if (idea.clip) return `คลิป ${formatTime(idea.clip.start)}–${formatTime(idea.clip.end)}`;
  if (idea.url) return `อ้างอิงจาก ${domainOf(idea.url)}`;
  if (idea.image) return 'รูปอ้างอิง';
  return 'ไอเดีย';
}

/** Where an idea came from, for the grey line under it ("คลิป · 0:12–0:20", "จดเอง"). */
export function ideaSource(idea: Idea): string {
  if (idea.clip) return `คลิปจากเครื่อง · ${formatTime(idea.clip.start)}–${formatTime(idea.clip.end)}`;
  if (idea.url) return `ลิงก์ ${domainOf(idea.url)}`;
  if (idea.image) return 'รูปจากเครื่อง';
  return 'จดเอง';
}

export function itemFromIdea(idea: Idea): BriefItem {
  return { id: newId(), text: ideaLabel(idea, 120), ideaId: idea.id };
}

export function contextFrom(item: BriefItem): ContextItem {
  return { ...item, inserts: [], texts: [] };
}

const emptySlot = (kit = false): PickSlot => ({ items: [], pick: null, kit, off: false });

/** Board order: top to bottom, then left to right; cards not placed yet by age. */
function boardOrder(a: Idea, b: Idea): number {
  if (a.pos && b.pos) return a.pos.y - b.pos.y || a.pos.x - b.pos.x;
  if (a.pos) return -1;
  if (b.pos) return 1;
  return a.createdAt - b.createdAt;
}

/** Every idea id a brief already holds, so adding a board twice doesn't repeat them. */
export function usedIdeaIds(brief: Brief): Set<string> {
  const ids = new Set<string>();
  const add = (items: BriefItem[]) => items.forEach((i) => i.ideaId && ids.add(i.ideaId));
  for (const k of ['title', 'hook', 'outro', 'cta'] as const) add(brief[k].items);
  add(brief.context);
  for (const c of brief.context) {
    add(c.inserts);
    add(c.texts);
  }
  [brief.looseInserts, brief.looseTexts, brief.sound, brief.refs, brief.notes, brief.unsorted].forEach(add);
  for (const m of brief.must) if (m.id.startsWith('idea:')) ids.add(m.id.slice(5));
  return ids;
}

/**
 * Files the ideas of some boards into the brief's slots by their stickers. One sticker =
 * one slot; points keep board order; an insert or text in the same pile as a point goes
 * under that point. Ideas the brief already holds are skipped.
 */
export function fillFromBoards(brief: Brief, boardIds: string[], data: BriefData, onlyStickered = false): Brief {
  const used = usedIdeaIds(brief);
  const ideas = data.ideas.filter((i) => i.boardId && boardIds.includes(i.boardId) && !used.has(i.id)).sort(boardOrder);
  const next: Brief = structuredClone(brief);
  const pointByGroup = new Map<string, ContextItem>();

  for (const idea of ideas) {
    const has = (s: string) => idea.stickers.includes(s as Idea['stickers'][number]);
    for (const k of ['title', 'hook', 'outro', 'cta'] as const) {
      if (!has(k)) continue;
      const item = itemFromIdea(idea);
      next[k].items.push(item);
      if (!next[k].pick) next[k].pick = item.id;
    }
    if (has('point')) {
      const point = contextFrom(itemFromIdea(idea));
      next.context.push(point);
      if (idea.group) pointByGroup.set(idea.group.id, point);
    }
    if (has('sound')) next.sound.push(itemFromIdea(idea));
    if (has('must')) next.must.push({ id: `idea:${idea.id}`, text: ideaLabel(idea, 80), done: false });
    if (has('ref')) next.refs.push(itemFromIdea(idea));
    if (has('note')) next.notes.push(itemFromIdea(idea));
    if (idea.stickers.length === 0 && !onlyStickered) next.unsorted.push(itemFromIdea(idea));
  }
  // Inserts and texts look for a point in their pile once every point is in place.
  for (const idea of ideas) {
    for (const kind of ['insert', 'text'] as const) {
      if (!idea.stickers.includes(kind)) continue;
      const point = idea.group ? pointByGroup.get(idea.group.id) : undefined;
      const item = itemFromIdea(idea);
      if (point) point[kind === 'insert' ? 'inserts' : 'texts'].push(item);
      else next[kind === 'insert' ? 'looseInserts' : 'looseTexts'].push(item);
    }
  }
  next.boardIds = [...new Set([...brief.boardIds, ...boardIds])];
  return next;
}

/** A new brief from boards, set up with channels, length and a KIT. */
export function buildBrief(source: BriefSource, data: BriefData): Brief {
  const preset = data.presets.find((p) => p.id === source.presetId) ?? null;
  const home = data.boards.find((b) => b.id === source.boardIds[0]);
  const now = Date.now();
  const blank: Brief = {
    id: newId(),
    projectId: source.projectId,
    boardIds: [],
    name: home?.name ?? 'บรีฟใหม่',
    channels: source.channels,
    length: source.length,
    presetId: preset?.id ?? null,
    title: emptySlot(),
    hook: emptySlot(Boolean(preset?.intro.trim())),
    context: [],
    outro: emptySlot(Boolean(preset?.outro.trim())),
    cta: emptySlot(Boolean(preset?.cta.trim())),
    looseInserts: [],
    looseTexts: [],
    sound: [],
    soundKit: Boolean(preset?.music.trim()),
    must: [],
    refs: [],
    notes: [],
    unsorted: [],
    caption: '',
    status: 'draft',
    version: 0,
    createdAt: now,
    updatedAt: now,
  };
  return fillFromBoards(blank, source.boardIds, data, source.onlyStickered);
}

/** The KIT text a slot can use (Intro / Outro / CTA), if the preset has one. */
export function kitPart(slot: PickSlotKey, preset: Preset | null): string {
  if (!preset) return '';
  if (slot === 'hook') return preset.intro.trim();
  if (slot === 'outro') return preset.outro.trim();
  if (slot === 'cta') return preset.cta.trim();
  return '';
}

export function pickedItem(slot: PickSlot): BriefItem | null {
  return slot.items.find((i) => i.id === slot.pick) ?? null;
}

export type SlotState = 'done' | 'empty' | 'off';

/** Whether a template slot is filled, left empty, or left out. */
export function slotState(brief: Brief, key: (typeof SLOTS)[number]['key'], preset: Preset | null): SlotState {
  if (key === 'context') return brief.context.length > 0 ? 'done' : 'empty';
  const slot = brief[key];
  if (slot.off) return 'off';
  const picked = pickedItem(slot);
  const kit = slot.kit && kitPart(key, preset);
  return picked?.text.trim() || kit ? 'done' : 'empty';
}

/** Required slots still empty (the brief can't go final until there are none). */
export function missingSlots(brief: Brief, preset: Preset | null): { key: string; label: string }[] {
  const out: { key: string; label: string }[] = SLOTS.filter(
    (s) => s.need === 'req' && slotState(brief, s.key, preset) !== 'done',
  ).map((s) => ({ key: s.key, label: `ช่อง ${s.num} ${s.name}` }));
  if (soundRequired(brief) && !hasSound(brief, preset)) out.unshift({ key: 'sound', label: 'เสียง/เพลง' });
  return out;
}

export function hasSound(brief: Brief, preset: Preset | null): boolean {
  return brief.sound.some((s) => s.text.trim()) || Boolean(brief.soundKit && preset?.music.trim());
}

/** Points marked as still to be shot. */
export function toShoot(brief: Brief): ContextItem[] {
  return brief.context.filter((c) => c.shoot);
}

export function hasPicture(item: BriefItem, ideas: Idea[]): boolean {
  if (item.image || item.url) return true;
  const idea = item.ideaId ? ideas.find((i) => i.id === item.ideaId) : undefined;
  return Boolean(idea && (idea.image || idea.thumb || idea.clip || idea.url));
}

/** One line per slot for the final brief / sheet ("KIT Intro → …"). */
export function slotLine(brief: Brief, key: PickSlotKey, preset: Preset | null): string {
  const slot = brief[key];
  if (slot.off) return '';
  const kit = slot.kit ? kitPart(key, preset) : '';
  const picked = pickedItem(slot)?.text.trim() ?? '';
  return [kit && `KIT ${kit}`, picked && `"${picked}"`].filter(Boolean).join(' → ');
}

/** Plain-text version of a brief, for sharing with the team. */
export function briefToText(brief: Brief, preset: Preset | null): string {
  const type = clipTypeOf(brief);
  const lines: string[] = [`บรีฟ: ${brief.name}`];
  const meta = [
    type.id && type.name,
    brief.channels.length && `ลง ${brief.channels.join(' · ')}`,
    brief.length && `ยาว ${brief.length}`,
    preset && `KIT ${preset.name}`,
  ].filter(Boolean);
  if (meta.length) lines.push(meta.join(' · '));
  const title = slotLine(brief, 'title', preset);
  if (title) lines.push('', '#title', title);
  const hook = slotLine(brief, 'hook', preset);
  if (hook) lines.push('', '#hook', hook);
  const tools = (brief.tools ?? []).filter((t) => t.trim());
  if (brief.context.length || tools.length) {
    lines.push('', type.contextName ? `#context · ${type.contextName}` : '#context');
    if (tools.length) lines.push(`ของที่ต้องใช้: ${tools.join(' · ')}`);
    brief.context.forEach((c, n) => {
      lines.push(`${n + 1}. ${c.text}${c.time ? ` (${c.time})` : ''}`);
      c.inserts.forEach((i) => lines.push(`   ▣ แทรก ${i.text}`));
      c.texts.forEach((t) => lines.push(`   T ข้อความ ${t.text}`));
    });
    if (brief.pros?.trim()) lines.push(`ข้อดี: ${brief.pros.trim()}`);
    if (brief.cons?.trim()) lines.push(`ข้อเสีย: ${brief.cons.trim()}`);
  }
  const sound = [
    brief.soundKit && preset?.music.trim() && `KIT ${preset.music.trim()}`,
    ...brief.sound.map((s) => s.text),
  ];
  if (sound.some(Boolean)) lines.push('', '#sound', sound.filter(Boolean).join(' + '));
  if (brief.must.length) {
    lines.push('', '#must');
    brief.must.forEach((c) => lines.push(`${c.done ? '☑' : '☐'} ${c.text}`));
  }
  const outro = slotLine(brief, 'outro', preset);
  const cta = slotLine(brief, 'cta', preset);
  const score = type.id === 'review' && brief.score ? ` (${brief.score} / 5)` : '';
  const link = brief.ctaUrl?.trim() && !brief.cta.off ? brief.ctaUrl.trim() : '';
  const caption = [
    outro && `Outro: ${outro}${score}`,
    (cta || link) && `CTA: ${[cta, link].filter(Boolean).join(' ')}`,
    brief.caption.trim(),
    preset?.hashtags.trim(),
  ];
  if (caption.some(Boolean)) lines.push('', '#caption', ...caption.filter((c): c is string => Boolean(c)));
  if (brief.refs.length) lines.push('', '#mood', ...brief.refs.map((r) => `- ${r.text}${r.url ? ` ${r.url}` : ''}`));
  if (brief.notes.length) lines.push('', '#note', ...brief.notes.map((r) => `- ${r.text}`));
  return lines.join('\n');
}

/** Takes a piece out of wherever it sits in the brief (returns the brief without it and the piece). */
export function takeItem(brief: Brief, id: string): [Brief, BriefItem | null] {
  const next: Brief = structuredClone(brief);
  let found: BriefItem | null = null;
  const pull = (list: BriefItem[]) => {
    const n = list.findIndex((i) => i.id === id);
    if (n >= 0) found = list.splice(n, 1)[0];
  };
  for (const k of ['title', 'hook', 'outro', 'cta'] as const) {
    pull(next[k].items);
    if (next[k].pick === id) next[k].pick = next[k].items[0]?.id ?? null;
  }
  for (const c of next.context) {
    pull(c.inserts);
    pull(c.texts);
  }
  const n = next.context.findIndex((c) => c.id === id);
  if (n >= 0) {
    const [c] = next.context.splice(n, 1);
    found = { id: c.id, text: c.text, ideaId: c.ideaId, image: c.image, url: c.url };
    // Its inserts and texts stay in the brief, waiting to be tied to another point.
    next.looseInserts.push(...c.inserts);
    next.looseTexts.push(...c.texts);
  }
  [next.looseInserts, next.looseTexts, next.sound, next.refs, next.notes, next.unsorted].forEach(pull);
  return [next, found];
}

/** Files a piece into a slot (a picked slot also picks it). */
export function putItem(brief: Brief, item: BriefItem, to: SlotKey): Brief {
  const next: Brief = structuredClone(brief);
  switch (to) {
    case 'title':
    case 'hook':
    case 'outro':
    case 'cta':
      next[to].items.push(item);
      next[to].pick = item.id;
      next[to].off = false;
      break;
    case 'context':
      next.context.push(contextFrom(item));
      break;
    case 'insert':
      next.looseInserts.push(item);
      break;
    case 'text':
      next.looseTexts.push(item);
      break;
    case 'sound':
      next.sound.push(item);
      break;
    case 'must':
      next.must.push({ id: item.ideaId ? `idea:${item.ideaId}` : item.id, text: item.text, done: false });
      break;
    case 'ref':
      next.refs.push(item);
      break;
    case 'note':
      next.notes.push(item);
      break;
  }
  return next;
}

/** Items of a slot as a list (for the fill sheet: what is already in it). */
export function slotItems(brief: Brief, key: SlotKey): BriefItem[] {
  switch (key) {
    case 'title':
    case 'hook':
    case 'outro':
    case 'cta':
      return brief[key].items;
    case 'context':
      return brief.context;
    case 'insert':
      return [...brief.looseInserts, ...brief.context.flatMap((c) => c.inserts)];
    case 'text':
      return [...brief.looseTexts, ...brief.context.flatMap((c) => c.texts)];
    case 'sound':
      return brief.sound;
    case 'must':
      return brief.must.map((m) => ({
        id: m.id,
        text: m.text,
        ideaId: m.id.startsWith('idea:') ? m.id.slice(5) : null,
      }));
    case 'ref':
      return brief.refs;
    case 'note':
      return brief.notes;
  }
}

type OldBrief = {
  id: string;
  projectId: string;
  boardId?: string | null;
  title?: string;
  platform?: string;
  length?: string;
  presetId?: string | null;
  hook?: string;
  shots?: { id: string; title: string; duration?: string; tag?: string | null; ideaId?: string | null }[];
  checklist?: CheckItem[];
  mood?: string;
  music?: string;
  caption?: string;
  status?: Brief['status'];
  createdAt?: number;
  updatedAt?: number;
};

/** Brings a brief saved before the template (shot list) up to date. */
export function upgradeBrief(saved: Brief | OldBrief): Brief {
  if ('context' in saved && Array.isArray(saved.context)) return saved;
  const old = saved as OldBrief;
  const now = Date.now();
  const item = (text: string, ideaId: string | null = null): BriefItem => ({ id: newId(), text, ideaId });
  const shots = (old.shots ?? []).filter((s) => s.tag !== 'kit');
  const hook = old.hook?.trim() ? item(old.hook.trim()) : null;
  const titleItem = old.title?.trim() ? item(old.title.trim()) : null;
  const slot = (it: BriefItem | null, kit = false): PickSlot => ({
    items: it ? [it] : [],
    pick: it?.id ?? null,
    kit,
    off: false,
  });
  return {
    id: old.id,
    projectId: old.projectId,
    boardIds: old.boardId ? [old.boardId] : [],
    name: old.title?.trim() || 'บรีฟ',
    channels: (old.platform ?? '')
      .split(/[,·/]/)
      .map((c) => c.trim())
      .filter(Boolean),
    length: old.length ?? '',
    presetId: old.presetId ?? null,
    title: slot(titleItem),
    hook: slot(hook, Boolean(old.presetId)),
    context: shots
      .filter((s) => s.tag !== 'hook')
      .map((s) => ({ ...item(s.title, s.ideaId ?? null), inserts: [], texts: [], time: s.duration || undefined })),
    outro: slot(null, Boolean(old.presetId)),
    cta: slot(null, Boolean(old.presetId)),
    looseInserts: [],
    looseTexts: [],
    sound: old.music?.trim() ? [item(old.music.trim())] : [],
    soundKit: false,
    must: old.checklist ?? [],
    refs: old.mood?.trim() ? [item(old.mood.trim())] : [],
    notes: [],
    unsorted: [],
    caption: old.caption ?? '',
    status: old.status ?? 'draft',
    version: old.status === 'final' ? 1 : 0,
    createdAt: old.createdAt ?? now,
    updatedAt: old.updatedAt ?? now,
  };
}

/** Changes one piece wherever it sits (text, time, …). */
export function editItem(brief: Brief, id: string, patch: Partial<ContextItem>): Brief {
  const fix = <T extends BriefItem>(list: T[]): T[] => list.map((i) => (i.id === id ? { ...i, ...patch } : i));
  const pick = (slot: PickSlot): PickSlot => ({ ...slot, items: fix(slot.items) });
  return {
    ...brief,
    title: pick(brief.title),
    hook: pick(brief.hook),
    outro: pick(brief.outro),
    cta: pick(brief.cta),
    context: fix(brief.context).map((c) => ({ ...c, inserts: fix(c.inserts), texts: fix(c.texts) })),
    looseInserts: fix(brief.looseInserts),
    looseTexts: fix(brief.looseTexts),
    sound: fix(brief.sound),
    refs: fix(brief.refs),
    notes: fix(brief.notes),
    unsorted: fix(brief.unsorted),
  };
}

/** Finds a piece anywhere in the brief, with the slot it sits in. */
export function findItem(brief: Brief, id: string): { item: ContextItem | BriefItem; slot: SlotKey } | null {
  for (const k of ['title', 'hook', 'outro', 'cta'] as const) {
    const item = brief[k].items.find((i) => i.id === id);
    if (item) return { item, slot: k };
  }
  for (const c of brief.context) {
    if (c.id === id) return { item: c, slot: 'context' };
    const ins = c.inserts.find((i) => i.id === id);
    if (ins) return { item: ins, slot: 'insert' };
    const txt = c.texts.find((i) => i.id === id);
    if (txt) return { item: txt, slot: 'text' };
  }
  const lists: [BriefItem[], SlotKey][] = [
    [brief.looseInserts, 'insert'],
    [brief.looseTexts, 'text'],
    [brief.sound, 'sound'],
    [brief.refs, 'ref'],
    [brief.notes, 'note'],
  ];
  for (const [list, slot] of lists) {
    const item = list.find((i) => i.id === id);
    if (item) return { item, slot };
  }
  const item = brief.unsorted.find((i) => i.id === id);
  return item ? { item, slot: 'note' } : null;
}

/** Ties a loose insert / text to a point of the Context (or back to loose with pointId null). */
export function bindItem(brief: Brief, id: string, pointId: string | null): Brief {
  const found = findItem(brief, id);
  if (!found || (found.slot !== 'insert' && found.slot !== 'text')) return brief;
  const kind = found.slot === 'insert' ? 'inserts' : 'texts';
  const [without, item] = takeItem(brief, id);
  if (!item) return brief;
  if (!pointId) {
    without[kind === 'inserts' ? 'looseInserts' : 'looseTexts'].push(item);
    return without;
  }
  without.context = without.context.map((c) => (c.id === pointId ? { ...c, [kind]: [...c[kind], item] } : c));
  return without;
}
