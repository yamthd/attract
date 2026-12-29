import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { Button, IconButton } from '../../ui/Button';
import './crop.css';

interface ImageCropperProps {
  /** The picture to crop, as a data URL. */
  src: string;
  title?: string;
  onClose: () => void;
  /** The cropped picture, as a JPEG data URL. */
  onDone: (image: string) => void;
}

/** Part of the picture kept, in fractions of its width and height. */
interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

const FULL: Box = { x: 0, y: 0, w: 1, h: 1 };
const MIN = 0.08;
const ASPECTS: { id: string; label: string; ratio: number | null }[] = [
  { id: 'free', label: 'อิสระ', ratio: null },
  { id: '1:1', label: '1:1', ratio: 1 },
  { id: '4:5', label: '4:5', ratio: 4 / 5 },
  { id: '9:16', label: '9:16', ratio: 9 / 16 },
  { id: '16:9', label: '16:9', ratio: 16 / 9 },
];
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** The largest box of this pixel ratio that fits the picture, centred. */
function fitted(ratio: number, natW: number, natH: number): Box {
  // In fractions, width / height = ratio * natH / natW.
  const f = (ratio * natH) / natW;
  const w = f >= 1 ? 1 : f;
  const h = f >= 1 ? 1 / f : 1;
  return { x: (1 - w) / 2, y: (1 - h) / 2, w, h };
}

/** Crops the kept part into a JPEG of at most 1080px on its long side. */
async function render(src: string, box: Box): Promise<string> {
  const img = new Image();
  img.src = src;
  await img.decode();
  const sw = box.w * img.naturalWidth;
  const sh = box.h * img.naturalHeight;
  const scale = Math.min(1, 1080 / Math.max(sw, sh));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(sw * scale));
  canvas.height = Math.max(1, Math.round(sh * scale));
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas is not available');
  ctx.drawImage(img, box.x * img.naturalWidth, box.y * img.naturalHeight, sw, sh, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', 0.85);
}

type Grip = 'move' | 'nw' | 'ne' | 'sw' | 'se';

/** Full-screen crop: drag the frame or its corners, or pick a shape. */
export function ImageCropper({ src, title = 'ครอปรูป', onClose, onDone }: ImageCropperProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [nat, setNat] = useState<{ w: number; h: number } | null>(null);
  const [box, setBox] = useState<Box>(FULL);
  const [aspect, setAspect] = useState('free');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const ratio = ASPECTS.find((a) => a.id === aspect)?.ratio ?? null;

  const pickAspect = (id: string) => {
    setAspect(id);
    const r = ASPECTS.find((a) => a.id === id)?.ratio;
    setBox(r && nat ? fitted(r, nat.w, nat.h) : FULL);
  };

  const drag = (e: PointerEvent<HTMLElement>, grip: Grip) => {
    e.preventDefault();
    e.stopPropagation();
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect || !nat) return;
    const el = e.currentTarget;
    el.setPointerCapture(e.pointerId);
    const start = { x: e.clientX, y: e.clientY, box };
    // Fraction height per fraction width that keeps the chosen shape.
    const f = ratio ? nat.w / nat.h / ratio : null;
    const onMove = (ev: globalThis.PointerEvent) => {
      const dx = (ev.clientX - start.x) / rect.width;
      const dy = (ev.clientY - start.y) / rect.height;
      const b = start.box;
      if (grip === 'move') {
        setBox({ ...b, x: clamp(b.x + dx, 0, 1 - b.w), y: clamp(b.y + dy, 0, 1 - b.h) });
        return;
      }
      const west = grip === 'nw' || grip === 'sw';
      const north = grip === 'nw' || grip === 'ne';
      // The corner opposite the one dragged stays put.
      const ax = west ? b.x + b.w : b.x;
      const ay = north ? b.y + b.h : b.y;
      let w = clamp(west ? b.w - dx : b.w + dx, MIN, west ? ax : 1 - ax);
      let h = clamp(north ? b.h - dy : b.h + dy, MIN, north ? ay : 1 - ay);
      if (f) {
        const maxH = north ? ay : 1 - ay;
        h = w * f;
        if (h > maxH) {
          h = maxH;
          w = h / f;
        }
        if (h < MIN) {
          h = MIN;
          w = h / f;
        }
      }
      setBox({ x: west ? ax - w : ax, y: north ? ay - h : ay, w, h });
    };
    const end = () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerup', end);
      el.removeEventListener('pointercancel', end);
    };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
  };

  const done = async () => {
    const whole = box.x <= 0.001 && box.y <= 0.001 && box.w >= 0.999 && box.h >= 0.999;
    if (whole) return onClose();
    setBusy(true);
    try {
      onDone(await render(src, box));
    } catch {
      setBusy(false);
    }
  };

  const pct = (v: number) => `${v * 100}%`;
  const px = nat ? { w: Math.round(box.w * nat.w), h: Math.round(box.h * nat.h) } : null;

  return (
    <dialog
      ref={dialogRef}
      className="cropper"
      aria-labelledby="cropper-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <header className="cropper__head">
        <IconButton icon="close" label="ยกเลิก" onClick={onClose} />
        <div className="cropper__title">
          <b id="cropper-title">{title}</b>
          <span>{px ? `${px.w} × ${px.h}` : 'กำลังเปิด…'}</span>
        </div>
        <button
          type="button"
          className="cropper__reset"
          onClick={() => pickAspect('free')}
          disabled={!nat || (aspect === 'free' && box === FULL)}
        >
          รีเซ็ต
        </button>
      </header>

      <div className="cropper__stage">
        <div className="cropper__frame" ref={frameRef}>
          <img
            src={src}
            alt=""
            draggable={false}
            onLoad={(e) => setNat({ w: e.currentTarget.naturalWidth, h: e.currentTarget.naturalHeight })}
          />
          {nat && (
            <div
              className="cropper__box"
              style={{ left: pct(box.x), top: pct(box.y), width: pct(box.w), height: pct(box.h) }}
              onPointerDown={(e) => drag(e, 'move')}
            >
              <i className="cropper__grid" />
              {(['nw', 'ne', 'sw', 'se'] as const).map((g) => (
                <span
                  key={g}
                  className={`cropper__grip cropper__grip--${g}`}
                  onPointerDown={(e) => drag(e, g)}
                  aria-hidden="true"
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <footer className="cropper__foot">
        <div className="cropper__aspects" role="radiogroup" aria-label="สัดส่วน">
          {ASPECTS.map((a) => (
            <button
              key={a.id}
              type="button"
              role="radio"
              aria-checked={aspect === a.id}
              className="cropper__chip"
              onClick={() => pickAspect(a.id)}
              disabled={!nat}
            >
              {a.label}
            </button>
          ))}
        </div>
        <Button icon="check" onClick={done} disabled={!nat || busy}>
          {busy ? 'กำลังครอป…' : 'ใช้รูปนี้'}
        </Button>
      </footer>
    </dialog>
  );
}
