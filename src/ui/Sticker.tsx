import { STICKERS, type ShotTag, type Sticker } from '../store/types';
import { stickerLabel } from './stickers';

/** Small sticker badge (HOOK / MUST / HIGHLIGHT / KIT). */
export function StickerTag({ tag, className }: { tag: ShotTag; className?: string }) {
  return (
    <span className={['tag', `tag--${tag}`, className].filter(Boolean).join(' ')}>{stickerLabel[tag]}</span>
  );
}

interface StickerPickerProps {
  value: Sticker | null;
  onChange: (value: Sticker | null) => void;
}

/** Choose one sticker or none. Tapping the chosen one clears it. */
export function StickerPicker({ value, onChange }: StickerPickerProps) {
  return (
    <div className="sticker-picker" role="group" aria-label="สติกเกอร์">
      {STICKERS.map((s) => (
        <button
          key={s}
          type="button"
          className={`sticker-chip sticker-chip--${s}`}
          aria-pressed={value === s}
          onClick={() => onChange(value === s ? null : s)}
        >
          {stickerLabel[s]}
        </button>
      ))}
    </div>
  );
}
