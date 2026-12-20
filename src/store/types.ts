/** Sticker categories. Each becomes a section of the brief. */
export type Sticker = 'hook' | 'must' | 'highlight';

export const STICKERS: Sticker[] = ['hook', 'must', 'highlight'];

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
  /** The card's own sticker. In a group it counts for the whole group (see `groupStickers`). */
  sticker: Sticker | null;
  /** Group on its board (H6). Unset = loose card. */
  groupId?: string;
  /** Where the card is pinned on its board canvas (px, degrees). Unset = not placed yet. */
  pos?: CardPos;
  createdAt: number;
}

/**
 * Cards dragged together on a board (H6). Its stickers are the frame's own plus
 * every member's, and they count for every member.
 */
export interface Group {
  id: string;
  /** Stickers put on the group frame itself. */
  stickers: Sticker[];
  /** Folded into a stack of cards. */
  collapsed: boolean;
  createdAt: number;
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
