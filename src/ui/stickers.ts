import type { ShotTag, Sticker } from '../store/types';

export const stickerLabel: Record<ShotTag, string> = {
  hook: 'HOOK',
  must: 'MUST',
  highlight: 'HIGHLIGHT',
  kit: 'KIT',
};

export const stickerMeaning: Record<Sticker, string> = {
  hook: 'ตัวเปิดคลิป',
  must: 'ต้องมีในคลิป',
  highlight: 'ฟุต / ฟีลเด่น',
};
