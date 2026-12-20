/** Sticker categories. Each becomes a section or shot tag of the brief. */
export type Sticker = 'hook' | 'must' | 'highlight' | 'cta' | 'angle' | 'music' | 'broll';

/** Every sticker, in brief order (also the order a card's stickers are shown in). */
export const STICKERS: Sticker[] = ['hook', 'must', 'highlight', 'cta', 'angle', 'music', 'broll'];

/** A card's stickers in brief order, without repeats. */
export function sortStickers(stickers: readonly Sticker[]): Sticker[] {
  return STICKERS.filter((s) => stickers.includes(s));
}

/** The sticker that decides where a card goes in the brief (first in brief order). */
export function primarySticker(stickers: readonly Sticker[]): Sticker | null {
  return sortStickers(stickers)[0] ?? null;
}

/** A series has EP boards; a single clip keeps its ideas in one place. */
export type ProjectKind = 'series' | 'single';

export interface Project {
  id: string;
  name: string;
  kind: ProjectKind;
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

export interface Shot {
  id: string;
  title: string;
  duration: string;
  tag: ShotTag | null;
  /** Idea the shot came from, for its picture and link. */
  ideaId: string | null;
}

export interface CheckItem {
  id: string;
  text: string;
  done: boolean;
}

export type BriefStatus = 'draft' | 'final';

export interface Brief {
  id: string;
  projectId: string;
  boardId: string | null;
  title: string;
  platform: string;
  length: string;
  goal: string;
  shootDate: string;
  presetId: string | null;
  hook: string;
  shots: Shot[];
  checklist: CheckItem[];
  mood: string;
  music: string;
  caption: string;
  status: BriefStatus;
  createdAt: number;
  updatedAt: number;
}

export interface ProfileInfo {
  name: string;
}
