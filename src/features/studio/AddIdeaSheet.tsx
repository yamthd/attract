import { useEffect, useRef, useState } from 'react';
import { fileToImage } from '../../lib/image';
import { domainOf, findUrl, sourceBadge } from '../../lib/url';
import { useStore, type NewIdea } from '../../store/store';
import { STICKERS, sortStickers, type Idea, type Sticker } from '../../store/types';
import { Icon } from '../../ui/Icon';
import { Sheet } from '../../ui/Sheet';
import { stickerShort } from '../../ui/stickers';
import { ImageCropper } from '../crop/ImageCropper';
import { VideoEditor, type VideoIdea } from '../video/VideoEditor';
import { DestinationSelect } from './Destination';
import { fromDestination, type DestinationValue } from './destinationValue';

interface AddIdeaSheetProps {
  open: boolean;
  onClose: () => void;
  /** Where the idea goes unless the user changes it. */
  destination?: DestinationValue;
  onAdded?: (ideas: Idea[]) => void;
}

/** Text typed into the sheet and closed without saving: it is there again next time the sheet opens. */
const draft = { urlText: '', note: '' };

/** I3 · เพิ่มไอเดีย: a link, pictures from the device, and/or a note, saved together. */
export function AddIdeaSheet({ open, onClose, destination = '', onAdded }: AddIdeaSheetProps) {
  return open ? <AddIdeaForm onClose={onClose} destination={destination} onAdded={onAdded} /> : null;
}

function AddIdeaForm({ onClose, destination, onAdded }: Omit<AddIdeaSheetProps, 'open'>) {
  const projects = useStore((s) => s.projects);
  const boards = useStore((s) => s.boards);
  const addIdeas = useStore((s) => s.addIdeas);
  const [where, setWhere] = useState<DestinationValue>(destination ?? '');
  const [urlText, setUrlText] = useState(draft.urlText);
  const [url, setUrl] = useState<string | null>(() => (draft.urlText ? findUrl(draft.urlText) : null));
  const [images, setImages] = useState<string[]>([]);
  const [note, setNote] = useState(draft.note);
  const [stickers, setStickers] = useState<Sticker[]>([]);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const galleryRef = useRef<HTMLInputElement>(null);
  const cameraRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLInputElement>(null);
  const [video, setVideo] = useState<File | null>(null);
  const [cropping, setCropping] = useState<number | null>(null);

  // Keep what was typed when the sheet closes without saving (cleared again on save).
  const typed = useRef({ urlText, note, saved: false });
  typed.current = { ...typed.current, urlText: url ?? urlText, note };
  useEffect(
    () => () => {
      const t = typed.current;
      draft.urlText = t.saved ? '' : t.urlText;
      draft.note = t.saved ? '' : t.note;
    },
    [],
  );

  const place = fromDestination(where, boards);
  const project = projects.find((p) => p.id === place.projectId);
  const board = boards.find((b) => b.id === place.boardId);
  const whereLabel = board ? `${project?.name} › ${board.name}` : project ? project.name : 'ไอเดียรวม (ยังไม่ลงโปรเจกต์)';
  const shortWhere = board ? board.name : project ? project.name : 'ไอเดียรวม';

  const acceptUrl = (text: string) => {
    const found = findUrl(text);
    if (found) {
      setUrl(found);
      setError('');
    } else if (text.trim()) {
      setError('ลิงก์นี้ไม่ถูกต้อง');
    }
  };

  const paste = async () => {
    try {
      const clip = await navigator.clipboard.readText();
      if (findUrl(clip)) acceptUrl(clip);
      else setError('ในคลิปบอร์ดไม่มีลิงก์ · วางเองในช่องได้');
    } catch {
      setError('เบราว์เซอร์ไม่ให้อ่านคลิปบอร์ด · กดค้างในช่องแล้ววางเอง');
    }
  };

  const pickImages = async (files: FileList | null) => {
    if (!files?.length) return;
    setBusy(true);
    try {
      const read = await Promise.all([...files].filter((f) => f.type.startsWith('image/')).map((f) => fileToImage(f)));
      setImages((prev) => [...prev, ...read]);
      setError('');
    } catch {
      setError('เปิดรูปนี้ไม่ได้ ลองรูปอื่น');
    } finally {
      setBusy(false);
    }
  };

  const collect = (only?: 'link'): NewIdea[] | null => {
    const link = url ?? (urlText.trim() ? findUrl(urlText) : null);
    if (urlText.trim() && !link) {
      setError('ลิงก์นี้ไม่ถูกต้อง');
      return null;
    }
    const base = { projectId: null, boardId: null, stickers };
    const ideas: NewIdea[] = [];
    if (link) ideas.push({ ...base, type: 'link', url: link, text: '' });
    if (only !== 'link') {
      for (const image of images) ideas.push({ ...base, type: 'image', image, text: '' });
      if (note.trim()) ideas.push({ ...base, type: 'note', text: note.trim() });
    }
    if (!ideas.length) {
      setError('ใส่ลิงก์ รูป หรือโน้ตอย่างน้อย 1 อย่าง');
      return null;
    }
    return ideas;
  };

  const save = (target: { projectId: string | null; boardId: string | null }, only?: 'link') => {
    const ideas = collect(only);
    if (!ideas) return;
    const added = addIdeas(ideas.map((i) => ({ ...i, ...target })));
    typed.current.saved = true;
    onAdded?.(added);
    onClose();
  };

  /** Pieces kept in the video editor go straight to the chosen place; the rest of the sheet stays a draft. */
  const saveVideo = (pieces: VideoIdea[]) => {
    const added = addIdeas(pieces.map((i) => ({ ...i, ...place })));
    setVideo(null);
    onAdded?.(added);
    onClose();
  };

  return (
    <Sheet
      open
      onClose={onClose}
      title="เพิ่มไอเดีย"
      footer={
        <>
          <button
            type="button"
            className="btn btn--soft btn--md add-idea__later"
            disabled={busy}
            onClick={() => save({ projectId: null, boardId: null })}
          >
            ไว้จัดทีหลัง
          </button>
          <button
            type="button"
            className="btn btn--dark btn--md add-idea__save"
            disabled={busy}
            onClick={() => save(place)}
          >
            เก็บลง {shortWhere}
          </button>
        </>
      }
    >
      <label className="dest">
        <span className="label">ลงที่</span>
        <span className="dest__name">{whereLabel}</span>
        <span className="dest__change">เปลี่ยน ▾</span>
        <DestinationSelect value={where} onChange={setWhere} className="dest__select" ariaLabel="เก็บไว้ที่" />
      </label>

      <section className="add-sec">
        <div className="add-sec__head">
          <span className="add-sec__icon">
            <Icon name="link" size={18} strokeWidth={2} />
          </span>
          <span className="add-sec__title">
            <b>จากลิงก์</b>
            <span>TikTok · IG · YouTube · เว็บ</span>
          </span>
          {url && <span className="add-sec__badge">วางแล้ว</span>}
        </div>
        {url ? (
          <>
            <div className="link-preview">
              <span className="link-preview__thumb" style={{ background: sourceBadge(url).color }} aria-hidden="true" />
              <span className="link-preview__body">
                <span className="link-preview__domain">
                  <span className="link-preview__fav" style={{ background: sourceBadge(url).color }}>
                    {sourceBadge(url).letter}
                  </span>
                  {domainOf(url)}
                </span>
                <span className="link-preview__url">{url}</span>
              </span>
              <button
                type="button"
                className="link-preview__remove"
                aria-label="เอาลิงก์ออก"
                onClick={() => {
                  setUrl(null);
                  setUrlText('');
                }}
              >
                <Icon name="close" size={14} strokeWidth={2.4} />
              </button>
            </div>
            <button type="button" className="add-sec__btn" onClick={() => save(place, 'link')}>
              แปะเป็นการ์ดลิงก์
            </button>
          </>
        ) : (
          <div className="add-sec__row">
            <input
              className="add-sec__input"
              inputMode="url"
              aria-label="ลิงก์"
              placeholder="วางลิงก์ที่นี่"
              value={urlText}
              onChange={(e) => setUrlText(e.target.value)}
              onBlur={() => acceptUrl(urlText)}
              onPaste={(e) => {
                const text = e.clipboardData.getData('text');
                if (findUrl(text)) {
                  e.preventDefault();
                  setUrlText(text);
                  acceptUrl(text);
                }
              }}
            />
            <button type="button" className="add-sec__paste" onClick={paste}>
              วาง
            </button>
          </div>
        )}
      </section>

      <section className="add-sec">
        <div className="add-sec__head">
          <span className="add-sec__icon">
            <Icon name="image" size={18} strokeWidth={2} />
          </span>
          <span className="add-sec__title">
            <b>จากเครื่อง</b>
            <span>เลือกจากแกลเลอรี หรือถ่ายใหม่</span>
          </span>
        </div>
        <input
          ref={galleryRef}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={(e) => {
            void pickImages(e.target.files);
            e.target.value = '';
          }}
        />
        <input
          ref={cameraRef}
          type="file"
          accept="image/*"
          capture="environment"
          hidden
          onChange={(e) => {
            void pickImages(e.target.files);
            e.target.value = '';
          }}
        />
        <input
          ref={videoRef}
          type="file"
          accept="video/*"
          hidden
          onChange={(e) => {
            const picked = e.target.files?.[0];
            if (picked) setVideo(picked);
            e.target.value = '';
          }}
        />
        <div className="dev-grid">
          <button type="button" className="dev" onClick={() => galleryRef.current?.click()}>
            <Icon name="image" size={22} />
            <span>
              <b>รูป / แคปจอ</b>
              <i>เลือกได้หลายรูป</i>
            </span>
          </button>
          <button type="button" className="dev" onClick={() => videoRef.current?.click()}>
            <Icon name="play" size={22} />
            <span>
              <b>วิดีโอ</b>
              <i>ตัดเฉพาะช่วง</i>
            </span>
          </button>
          <button type="button" className="dev" onClick={() => cameraRef.current?.click()}>
            <Icon name="camera" size={22} />
            <span>
              <b>ถ่ายใหม่</b>
              <i>รูป</i>
            </span>
          </button>
        </div>
        {(images.length > 0 || busy) && (
          <div className="image-picks">
            {images.map((src, n) => (
              <span key={n} className="image-picks__item">
                <button
                  type="button"
                  className="image-picks__open"
                  aria-label={`ครอปรูปที่ ${n + 1}`}
                  onClick={() => setCropping(n)}
                >
                  <img src={src} alt="" />
                  <span className="image-picks__crop">
                    <Icon name="crop" size={14} strokeWidth={2.2} /> ครอป
                  </span>
                </button>
                <button
                  type="button"
                  className="image-picks__remove"
                  aria-label={`เอารูปที่ ${n + 1} ออก`}
                  onClick={() => setImages(images.filter((_, i) => i !== n))}
                >
                  <Icon name="close" size={14} strokeWidth={2.4} />
                </button>
              </span>
            ))}
            {busy && <span className="image-picks__busy">กำลังเปิด…</span>}
          </div>
        )}
      </section>

      <section className="add-sec">
        <div className="add-sec__head">
          <span className="add-sec__icon">
            <Icon name="note" size={18} strokeWidth={2} />
          </span>
          <span className="add-sec__title">
            <b>จดเอง</b>
            <span>พิมพ์ หรือพูดผ่านไมค์บนแป้นพิมพ์</span>
          </span>
        </div>
        <textarea
          className="add-sec__input add-sec__input--area"
          aria-label="โน้ต"
          rows={2}
          placeholder="ร้านนี้มีมุมกระจกสวย ถ่ายตอนบ่าย 3"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </section>

      <div className="add-stickers" role="group" aria-label="สติกเกอร์">
        <span className="label">สติกเกอร์</span>
        {STICKERS.map((s) => (
          <button
            key={s}
            type="button"
            className={`add-stickers__chip tag--${s}`}
            aria-pressed={stickers.includes(s)}
            onClick={() =>
              setStickers(stickers.includes(s) ? stickers.filter((x) => x !== s) : sortStickers([...stickers, s]))
            }
          >
            {stickerShort[s]}
            {stickers.includes(s) ? ' ✓' : ''}
          </button>
        ))}
      </div>

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      {cropping !== null && images[cropping] && (
        <ImageCropper
          src={images[cropping]}
          title={`ครอปรูปที่ ${cropping + 1}`}
          onClose={() => setCropping(null)}
          onDone={(image) => {
            setImages((all) => all.map((src, i) => (i === cropping ? image : src)));
            setCropping(null);
          }}
        />
      )}
      <VideoEditor file={video} whereLabel={shortWhere} onClose={() => setVideo(null)} onSave={saveVideo} />
    </Sheet>
  );
}
