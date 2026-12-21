/** Sticker categories. Each becomes a section or shot tag of the brief. */
export type Sticker =
  | 'title'
  | 'hook'
  | 'point'
  | 'insert'
  | 'text'
  | 'outro'
  | 'cta'
  | 'sound'
  | 'must'
  | 'ref'
  | 'note';

/** Every sticker, in brief order (also the order a card's stickers are shown in). */
export const STICKERS: Sticker[] = ['title', 'hook', 'point', 'insert', 'text', 'outro', 'cta', 'sound', 'must', 'ref', 'note'];

/** Stickers from before the brief template, and what they became. */
export const LEGACY_STICKERS: Record<string, Sticker> = {
  highlight: 'point',
  broll: 'insert',
  music: 'sound',
  angle: 'ref',
};

/** A saved sticker list in today's names (old names converted, unknown ones dropped). */
export function upgradeStickers(stickers: readonly string[]): Sticker[] {
  const out = stickers
    .map((s) => (STICKERS.includes(s as Sticker) ? (s as Sticker) : LEGACY_STICKERS[s]))
    .filter((s): s is Sticker => Boolean(s));
  return sortStickers(out);
}

/** A card's stickers in brief order, without repeats. */
export function sortStickers(stickers: readonly Sticker[]): Sticker[] {
  return STICKERS.filter((s) => stickers.includes(s));
}

/** The sticker that decides where a card goes in the brief (first in brief order). */
export function primarySticker(stickers: readonly Sticker[]): Sticker | null {
  return sortStickers(stickers)[0] ?? null;
}

export interface Project {
  id: string;
  name: string;
  /** Preset every new brief in this project starts from. */
  presetId: string | null;
  createdAt: number;
}

/** An EP board inside a series project. */
export interface Board {
  id: string;
  projectId: string;
  name: string;
  createdAt: number;
}

export type IdeaType = 'link' | 'note' | 'image';

export interface Idea {
  id: string;
  /** null = not filed into a project yet. */
  projectId: string | null;
  /** null = in the project but not on an EP board yet. */
  boardId: string | null;
  type: IdeaType;
  /** Note text, or a caption for a link or image. */
  text: string;
  url?: string;
  /** Downscaled JPEG data URL. */
  image?: string;
  /** A link's cover picture, found automatically: a small JPEG data URL, or the site's image URL. */
  thumb?: string;
  /** A part of a video from the device (`image` is its first frame); the file is kept on the device. */
  clip?: VideoClip;
  /** Stickers on the card, in brief order (none = empty). */
  stickers: Sticker[];
  /** Where the card is pinned on its board canvas (px, degrees). Unset = not placed yet. */
  pos?: CardPos;
  /** Pile on the board this card is stacked in. */
  group?: IdeaGroup;
  createdAt: number;
}

/** Seconds `start`–`end` of a video kept on the device under `mediaId` (see lib/media). */
export interface VideoClip {
  mediaId: string;
  start: number;
  end: number;
}

/** Membership of a pile: cards dropped onto each other stack up (`at` orders the stack, newest on top). */
export interface IdeaGroup {
  id: string;
  at: number;
}

/** The picture to show for an idea: the user's own photo, else a link's cover. */
export function ideaPicture(idea: Pick<Idea, 'image' | 'thumb'>): string | undefined {
  return idea.image ?? (idea.thumb || undefined);
}

export interface CardPos {
  x: number;
  y: number;
  r: number;
}

/** Things a creator reuses in every clip (from the Brand Kit). */
export interface Preset {
  id: string;
  name: string;
  intro: string;
  outro: string;
  music: string;
  cta: string;
  hashtags: string;
  createdAt: number;
}

export type ShotTag = Sticker | 'kit';

export interface CheckItem {
  id: string;
  text: string;
  done: boolean;
}

export type BriefStatus = 'draft' | 'final';

/** '' = the main template. */
export type ClipType = '' | 'talking' | 'vlog' | 'tutorial' | 'review' | 'trend' | 'carousel';

/** One piece in a slot of the brief: from an idea on a board, or added in the brief itself. */
export interface BriefItem {
  id: string;
  text: string;
  /** The idea it came from (its picture and link are shown); null = added in the brief. */
  ideaId: string | null;
  /** A picture or link added in the brief (ideas bring their own). */
  image?: string;
  url?: string;
}

/** A point of slot 3 · Context, with its own 3.1 inserts and 3.2 on-screen texts. */
export interface ContextItem extends BriefItem {
  inserts: BriefItem[];
  texts: BriefItem[];
  /** Optional rough timing ("0:05–0:12"). */
  time?: string;
  /** No footage yet: still to be shot. */
  shoot?: boolean;
}

/** A slot that ends up with one piece: candidates from the stickers, one of them picked. */
export interface PickSlot {
  items: BriefItem[];
  /** Id of the chosen item (null = none). */
  pick: string | null;
  /** Use the KIT part (Intro / Outro / CTA) for this slot. */
  kit: boolean;
  /** Left out of this clip on purpose (skippable and optional slots). */
  off: boolean;
}

/** Template slots that hold one piece. */
export type PickSlotKey = 'title' | 'hook' | 'outro' | 'cta';

/** Where a piece can go when it is filed by hand. */
export type SlotKey = PickSlotKey | 'context' | 'insert' | 'text' | 'sound' | 'must' | 'ref' | 'note';

export interface Brief {
  id: string;
  projectId: string;
  /** Boards the brief takes ideas from (ที่มา); the first is its home board. */
  boardIds: string[];
  /** Name of the clip in headers and on the sheet. */
  name: string;
  /** Where it goes up: TikTok, IG Reels, … (one post each, same brief). */
  channels: string[];
  /** Rough length ("15–30 วิ"), optional. */
  length: string;
  presetId: string | null;
  title: PickSlot;
  hook: PickSlot;
  context: ContextItem[];
  outro: PickSlot;
  cta: PickSlot;
  /** Inserts / texts not tied to a point yet. */
  looseInserts: BriefItem[];
  looseTexts: BriefItem[];
  sound: BriefItem[];
  /** Use the KIT music. */
  soundKit: boolean;
  must: CheckItem[];
  refs: BriefItem[];
  notes: BriefItem[];
  /** Ideas without a sticker, waiting to be filed into a slot. */
  unsorted: BriefItem[];
  caption: string;
  /** Kind of clip; changes how slot 3 shows and what is suggested, never what is stored. */
  clipType?: ClipType;
  /** Tutorial: things needed, listed before the steps. */
  tools?: string[];
  /** Review: pros and cons, and the verdict score (1–5). */
  pros?: string;
  cons?: string;
  score?: number | null;
  /** Review: the CTA's link (shop / basket), kept apart from its words. */
  ctaUrl?: string;
  status: BriefStatus;
  /** Bumped each time the brief is made final. */
  version: number;
  createdAt: number;
  updatedAt: number;
}

export interface ProfileInfo {
  name: string;
}
