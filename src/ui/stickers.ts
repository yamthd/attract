import type { ShotTag, Sticker } from '../store/types';

export const stickerLabel: Record<ShotTag, string> = {
  title: 'TITLE',
  hook: 'HOOK',
  point: 'POINT',
  insert: 'INSERT',
  text: 'TEXT',
  outro: 'OUTRO',
  cta: 'CTA',
  sound: 'SOUND',
  must: 'MUST',
  ref: 'REF',
  note: 'NOTE',
  kit: 'KIT',
};

/** Shorter label where room is tight (storyboard cells, chips). */
export const stickerShort: Record<ShotTag, string> = { ...stickerLabel };

/** What each sticker means, and which slot of the brief template it fills. */
export const stickerMeaning: Record<Sticker, string> = {
  title: 'ชื่อคลิป · ช่อง 1 Text title',
  hook: 'ตัวเปิดคลิป · ช่อง 2 Intro/hook',
  point: 'ประเด็นหลัก · ช่อง 3 Context',
  insert: 'ภาพแทรก · 3.1 Insert',
  text: 'ข้อความบนจอ · 3.2 Text',
  outro: 'ปิดคลิป · ช่อง 4 Outro',
  cta: 'ชวนกดติดตาม / ซื้อ · ช่อง 5 CTA',
  sound: 'เสียง / เพลง',
  must: 'ต้องมี · เช็กก่อนถ่าย',
  ref: 'Mood / ตัวอย่าง',
  note: 'โน้ต',
};

/** Colour for a sticker's name written as text on paper (the black stickers have white ink). */
export function stickerTextColor(s: Sticker): string {
  return s === 'sound' || s === 'must' ? 'var(--ink)' : `var(--${s}-ink)`;
}
