import type { Brief, ClipType } from './types';

export type Extra = 'sound' | 'must' | 'ref' | 'note';

export interface ClipTypeInfo {
  id: ClipType;
  name: string;
  /** What one Context item is called ("ข้อ", "ขั้น", "สไลด์"…). */
  unit: string;
  /** How slot 3 is shown for this kind ("ประเด็น", "ขั้นตอน"…); '' = plain Context. */
  contextName: string;
  /** Grey line under each Context item. */
  itemLine: string;
  /** Hint under each slot of the template. */
  hints: Record<'title' | 'hook' | 'context' | 'outro' | 'cta', string>;
  /** Slots this kind of clip leaves out on its own. */
  skips: ('hook' | 'cta')[];
  /** Why it is left out (shown in place of the slot). */
  skipNote?: string;
  /** Extras shown as "แนะนำ". */
  suggest: Extra[];
}

const base = {
  title: 'ข้อความขึ้นเปิดคลิป หรือชื่อคลิป',
  hook: 'พูดเปิดคลิปช่วงแรก ถ้าคลิปไม่พูดให้ข้าม',
  context: 'เนื้อหาหลักของคลิป เรียงลำดับได้',
  outro: 'ท่อนปิดคลิป สรุปจบ',
  cta: 'ชวนคนดูทำอะไรต่อ มีหรือไม่มีก็ได้',
};

/** The main template and the six kinds of clip (design page 4, B1–B6). */
export const CLIP_TYPES: ClipTypeInfo[] = [
  { id: '', name: 'เทมเพลตหลัก', contextName: '', unit: 'ข้อ', itemLine: '', hints: base, skips: [], suggest: [] },
  {
    id: 'talking',
    name: 'Talking head',
    contextName: 'ประเด็น',
    unit: 'ประเด็น',
    itemLine: 'ประเด็นที่พูด',
    hints: { ...base, context: 'ประเด็นที่จะพูด เรียงตามลำดับ', outro: 'สรุปทุกประเด็นในประโยคเดียว' },
    skips: [],
    suggest: ['ref'],
  },
  {
    id: 'vlog',
    name: 'Vlog',
    contextName: 'ลำดับสถานที่',
    unit: 'ช่วง',
    itemLine: 'ฟุต',
    hints: {
      ...base,
      hook: 'คลิปไม่พูดก็ข้ามได้',
      context: 'เรียงตามเหตุการณ์ / สถานที่ · ภาพแทรกเป็นฟุตหลัก',
      outro: 'ช็อตปิดท้าย',
    },
    skips: [],
    suggest: ['sound'],
  },
  {
    id: 'tutorial',
    name: 'Tutorial',
    contextName: 'ขั้นตอน',
    unit: 'ขั้น',
    itemLine: 'ขั้นตอน',
    hints: { ...base, context: 'ของที่ต้องใช้ แล้วตามด้วยขั้นตอน', outro: 'ภาพผลลัพธ์' },
    skips: [],
    suggest: ['must'],
  },
  {
    id: 'review',
    name: 'Review',
    contextName: 'จุดขาย',
    unit: 'จุดขาย',
    itemLine: 'จุดขาย',
    hints: { ...base, context: 'จุดขาย + ข้อดีข้อเสีย', outro: 'คำตัดสิน', cta: 'ชวนซื้อ · ลิงก์แยกจากข้อความ' },
    skips: [],
    suggest: ['must'],
  },
  {
    id: 'trend',
    name: 'Trend',
    contextName: 'ท่า',
    unit: 'ท่า',
    itemLine: 'ตามจังหวะเสียง',
    hints: { ...base, context: 'ท่าตามเสียง เรียงตามจังหวะ', outro: 'ช็อตปิด trend' },
    skips: ['hook'],
    skipNote: 'Trend ไม่ใช้',
    suggest: ['sound', 'ref'],
  },
  {
    id: 'carousel',
    name: 'Carousel',
    contextName: 'สไลด์',
    unit: 'สไลด์',
    itemLine: 'สไลด์',
    hints: {
      ...base,
      title: 'รูปปก + ข้อความปก',
      context: 'ลากสลับสไลด์ · ข้อความบนรูปใส่ในแต่ละสไลด์',
      outro: 'สไลด์สรุป',
      cta: 'สไลด์สุดท้าย',
    },
    skips: ['hook'],
    skipNote: 'Carousel ไม่มีเสียงพูด',
    suggest: ['ref'],
  },
];

export function clipTypeOf(brief: Pick<Brief, 'clipType'>): ClipTypeInfo {
  return CLIP_TYPES.find((t) => t.id === (brief.clipType ?? '')) ?? CLIP_TYPES[0];
}

/** Switches the kind of clip: everything in the slots stays, only the slots it leaves out are turned off. */
export function setClipType(brief: Brief, id: ClipType): Brief {
  const info = CLIP_TYPES.find((t) => t.id === id) ?? CLIP_TYPES[0];
  const was = clipTypeOf(brief);
  const next: Brief = { ...brief, clipType: id };
  for (const key of ['hook', 'cta'] as const) {
    if (info.skips.includes(key)) next[key] = { ...brief[key], off: true };
    else if (was.skips.includes(key)) next[key] = { ...brief[key], off: false };
  }
  return next;
}

/** Trend clips need their sound: it counts as a required part. */
export function soundRequired(brief: Brief): boolean {
  return clipTypeOf(brief).id === 'trend';
}
