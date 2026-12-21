import { clipTypeOf } from '../../store/clipTypes';
import { pickedItem, slotLine, toShoot } from '../../store/brief';
import { ideaPicture, type Brief, type BriefItem, type Idea, type Preset } from '../../store/types';

export interface MenuCard {
  tag: string;
  cap: string;
  text: string;
  picture?: string;
}

function pictureOf(item: BriefItem | null | undefined, ideas: Idea[]): string | undefined {
  if (!item) return undefined;
  if (item.image) return item.image;
  const idea = item.ideaId ? ideas.find((i) => i.id === item.ideaId) : undefined;
  return idea && ideaPicture(idea);
}

/** The brief menu: one card per part that goes to the team (skipped slots left out). */
export function menuCards(brief: Brief, preset: Preset | null, ideas: Idea[]): MenuCard[] {
  const shoot = toShoot(brief);
  const type = clipTypeOf(brief);
  const tools = (brief.tools ?? []).filter((t) => t.trim());
  const proscons = [
    brief.pros?.trim() && `ข้อดี ${brief.pros.trim()}`,
    brief.cons?.trim() && `ข้อเสีย ${brief.cons.trim()}`,
  ];
  const score = type.id === 'review' && brief.score ? ` (${brief.score} / 5)` : '';
  const link = !brief.cta.off ? (brief.ctaUrl?.trim() ?? '') : '';
  const hook = slotLine(brief, 'hook', preset);
  const sound = [
    brief.soundKit && preset?.music.trim() && `KIT ${preset.music.trim()}`,
    ...brief.sound.map((s) => s.text),
  ]
    .filter(Boolean)
    .join(' + ');
  const outro = slotLine(brief, 'outro', preset);
  const cta = slotLine(brief, 'cta', preset);
  const caption = [outro && `Outro ${outro}${score}`, cta, link, brief.caption.trim(), preset?.hashtags.trim()]
    .filter(Boolean)
    .join(' · ');
  const cards: (MenuCard | null)[] = [
    !brief.title.off && slotLine(brief, 'title', preset)
      ? {
          tag: '#title',
          cap: 'ปก',
          text: `${slotLine(brief, 'title', preset)} · ปก + text เปิดคลิป`,
          picture: pictureOf(pickedItem(brief.title), ideas),
        }
      : null,
    hook
      ? {
          tag: '#hook',
          cap: brief.hook.kit && preset?.intro.trim() ? 'KIT + พูด' : 'เปิดคลิป',
          text: hook,
          picture: pictureOf(pickedItem(brief.hook), ideas),
        }
      : null,
    brief.context.length
      ? {
          tag: '#context',
          cap: `${brief.context.length} ${type.unit}`,
          text: [
            tools.length && `ของที่ต้องใช้: ${tools.join(', ')}`,
            ...brief.context.map((c) => `${c.text}${shoot.includes(c) ? ' (ยังต้องถ่าย)' : ''}`),
            ...proscons,
          ]
            .filter(Boolean)
            .join(' · '),
          picture: brief.context.map((c) => pictureOf(c, ideas)).find(Boolean),
        }
      : null,
    sound
      ? { tag: '#sound', cap: brief.soundKit ? 'KIT' : 'เสียง', text: sound, picture: pictureOf(brief.sound[0], ideas) }
      : null,
    caption ? { tag: '#caption', cap: 'CTA', text: caption } : null,
    brief.refs.length
      ? {
          tag: '#mood',
          cap: `${brief.refs.length} ตัวอย่าง`,
          text: brief.refs.map((r) => r.text).join(' · '),
          picture: pictureOf(brief.refs[0], ideas),
        }
      : null,
  ];
  return cards.filter((c): c is MenuCard => c !== null);
}
