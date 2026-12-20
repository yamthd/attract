import { STICKERS, sortStickers, type ShotTag, type Sticker } from '../store/types';
import { stickerLabel } from './stickers';

/** Small sticker badge (HOOK / MUST / HIGHLIGHT / KIT). */
export function StickerTag({ tag, className }: { tag: ShotTag; className?: string }) {
  return (
    <span className={['tag', `tag--${tag}`, className].filter(Boolean).join(' ')}>{stickerLabel[tag]}</span>
  );
}

interface StickerPickerProps {
  value: Sticker[];
  onChange: (value: Sticker[]) => void;
}

/** Choose any number of stickers. Tapping a chosen one takes it off. */
export function StickerPicker({ value, onChange }: StickerPickerProps) {
  return (
    <div className="sticker-picker" role="group" aria-label="สติกเกอร์">
      {STICKERS.map((s) => (
        <button
          key={s}
          type="button"
          className={`sticker-chip sticker-chip--${s}`}
          aria-pressed={value.includes(s)}
          onClick={() => onChange(value.includes(s) ? value.filter((v) => v !== s) : sortStickers([...value, s]))}
        >
          {stickerLabel[s]}
        </button>
      ))}
    </div>
  );
}
