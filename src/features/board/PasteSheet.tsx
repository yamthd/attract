import { useState } from 'react';
import { domainOf } from '../../lib/url';
import type { Sticker } from '../../store/types';
import { Icon } from '../../ui/Icon';
import { Sheet } from '../../ui/Sheet';
import { StickerPicker } from '../../ui/Sticker';

interface PasteSheetProps {
  url: string | null;
  boardName: string;
  onSave: (url: string, sticker: Sticker | null) => void;
  onClose: () => void;
}

/** H4 · วางลิงก์: keep the copied link as a card on this board, with a sticker if wanted. */
export function PasteSheet({ url, boardName, onSave, onClose }: PasteSheetProps) {
  return url ? <PasteForm url={url} boardName={boardName} onSave={onSave} onClose={onClose} /> : null;
}

function PasteForm({ url, boardName, onSave, onClose }: PasteSheetProps & { url: string }) {
  const [sticker, setSticker] = useState<Sticker | null>(null);
  return (
    <Sheet open onClose={onClose} eyebrow={`วางลงบอร์ด ${boardName}`} title="เก็บลิงก์นี้แบบไหน?">
      <p className="mono muted paste__url">{domainOf(url)}</p>
      <div className="field">
        <span className="label">แปะสติกเกอร์เลยไหม</span>
        <StickerPicker value={sticker} onChange={setSticker} />
      </div>
      <button type="button" className="paste-opt paste-opt--dark" onClick={() => onSave(url, sticker)}>
        <span className="paste-opt__icon">
          <Icon name="link" size={18} strokeWidth={2} />
        </span>
        <span className="paste-opt__body">
          <b>แปะเป็นการ์ดลิงก์</b>
          <span>เก็บไว้ก่อน กดชิปต้นทางย้อนไปดูได้</span>
        </span>
      </button>
    </Sheet>
  );
}
