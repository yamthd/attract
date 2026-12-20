import type { ShotTag, Sticker } from '../store/types';

export const stickerLabel: Record<ShotTag, string> = {
  hook: 'HOOK',
  must: 'MUST',
  highlight: 'HIGHLIGHT',
  cta: 'CTA',
  angle: 'ANGLE',
  music: 'MUSIC',
  broll: 'B-ROLL',
  kit: 'KIT',
};

/** Shorter label where room is tight (storyboard cells, chips). */
export const stickerShort: Record<ShotTag, string> = { ...stickerLabel, highlight: 'HIGH' };

export const stickerMeaning: Record<Sticker, string> = {
  hook: 'ตัวเปิดคลิป',
  must: 'ต้องมีในคลิป',
  highlight: 'ฟุต / ฟีลเด่น',
  cta: 'ชวนกดติดตาม / ซื้อ',
  angle: 'มุมกล้อง / เฟรม',
  music: 'เพลง / เสียง',
  broll: 'ภาพแทรก',
};
