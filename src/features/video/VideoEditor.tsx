import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { saveMedia } from '../../lib/media';
import { formatTime } from '../../lib/time';
import type { NewIdea } from '../../store/store';
import { STICKERS, sortStickers, type Sticker } from '../../store/types';
import { IconButton } from '../../ui/Button';
import { Icon } from '../../ui/Icon';
import { stickerShort } from '../../ui/stickers';
import {
  LONG_VIDEO,
  NEW_RANGE,
  SAME_SPOT,
  buildPieces,
  wholePieces,
  type Frame,
  type Piece,
  type Pin,
  type Range,
} from './pieces';
import './video.css';

export type VideoIdea = Omit<NewIdea, 'projectId' | 'boardId'>;

interface VideoEditorProps {
  file: File | null;
  /** Where the cards will go, e.g. "คาเฟ่ลับหลังมอ". */
  whereLabel: string;
  onClose: () => void;
  onSave: (ideas: VideoIdea[]) => void;
}

/**
 * V1 · ตัดวิดีโอ (J5 · 3c, J6): a video from the device. Keep only the parts that matter: cut
 * ranges, take frames, put stickers or a note on a moment. Each range or frame becomes a card;
 * with nothing marked, the whole video is one card.
 */
export function VideoEditor({ file, ...rest }: VideoEditorProps) {
  return file ? <Editor key={`${file.name}-${file.size}-${file.lastModified}`} file={file} {...rest} /> : null;
}

type Tool = 'sticker' | 'text' | null;

const notePrompts = ['ถ่ายมุมนี้', 'ใช้คำพูดนี้', 'จังหวะตัด'];
const newId = () => crypto.randomUUID();
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** The frame on screen as a small JPEG. */
function grab(video: HTMLVideoElement, maxSide = 480): string {
  const scale = Math.min(1, maxSide / Math.max(video.videoWidth, video.videoHeight, 1));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(video.videoWidth * scale));
  canvas.height = Math.max(1, Math.round(video.videoHeight * scale));
  canvas.getContext('2d')?.drawImage(video, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', 0.8);
}

/**
 * iPhone browsers load a video's data but don't decode a frame until it plays, so a frame grabbed
 * before that is black. Playing it muted for a moment (allowed without a tap) wakes the decoder.
 */
async function wake(video: HTMLVideoElement): Promise<void> {
  if (video.readyState >= 2 && video.played.length) return;
  const muted = video.muted;
  video.muted = true;
  try {
    await video.play();
    video.pause();
  } catch {
    // Not allowed here: frames come once the person presses play.
  } finally {
    video.muted = muted;
  }
  if (video.readyState < 2)
    await new Promise<void>((resolve) => {
      const timer = window.setTimeout(resolve, 1500);
      video.addEventListener(
        'loadeddata',
        () => {
          window.clearTimeout(timer);
          resolve();
        },
        { once: true },
      );
    });
}

/** Waits until the frame at the current time is painted (iOS can fire `seeked` a little early). */
function painted(video: HTMLVideoElement): Promise<void> {
  return new Promise((resolve) => {
    const v = video as HTMLVideoElement & { requestVideoFrameCallback?: (cb: () => void) => number };
    const timer = window.setTimeout(resolve, 250);
    v.requestVideoFrameCallback?.(() => {
      window.clearTimeout(timer);
      resolve();
    });
  });
}

/** True when a grabbed frame is (nearly) all black: the frame wasn't decoded. */
function isBlank(video: HTMLVideoElement): boolean {
  const c = document.createElement('canvas');
  c.width = 8;
  c.height = 8;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  if (!ctx) return false;
  try {
    ctx.drawImage(video, 0, 0, 8, 8);
    const d = ctx.getImageData(0, 0, 8, 8).data;
    let sum = 0;
    for (let i = 0; i < d.length; i += 4) sum += d[i] + d[i + 1] + d[i + 2];
    return sum / (d.length / 4) < 12;
  } catch {
    return false;
  }
}

/** Moves the video to `t` and grabs that frame. */
async function grabAt(video: HTMLVideoElement, t: number, maxSide?: number): Promise<string> {
  await wake(video);
  const seekTo = (to: number) =>
    new Promise<void>((resolve) => {
      const done = () => {
        window.clearTimeout(timer);
        video.removeEventListener('seeked', done);
        resolve();
      };
      const timer = window.setTimeout(done, 3000);
      video.addEventListener('seeked', done);
      video.currentTime = to;
    });
  await seekTo(t);
  await painted(video);
  // Still black: a real black frame, or one iOS hasn't drawn. Nudge once and look again.
  if (isBlank(video)) {
    await seekTo(Math.min(t + 0.1, Math.max(0, (video.duration || t) - 0.05)));
    await painted(video);
  }
  return grab(video, maxSide);
}

const STRIP = 10;

/**
 * Frames along the video for the timeline, grabbed on a second, hidden player so the preview
 * isn't disturbed. They fill in one by one; the track shows plain moss until then.
 */
function useFilmstrip(src: string, duration: number): string[] {
  const [strip, setStrip] = useState<string[]>([]);
  useEffect(() => {
    if (!duration) return;
    let stopped = false;
    const video = document.createElement('video');
    video.muted = true;
    video.preload = 'auto';
    video.playsInline = true;
    video.setAttribute('playsinline', '');
    // iOS loads only videos that are in the page: keep it there, out of sight.
    video.style.cssText = 'position:fixed;width:2px;height:2px;opacity:0;pointer-events:none;left:-10px;top:0';
    document.body.appendChild(video);
    video.src = src;
    const run = async () => {
      await new Promise<void>((resolve) => {
        if (video.readyState >= 1) resolve();
        else video.addEventListener('loadedmetadata', () => resolve(), { once: true });
      });
      for (let i = 0; i < STRIP && !stopped; i++) {
        const image = await grabAt(video, ((i + 0.5) / STRIP) * duration, 160);
        if (stopped) return;
        setStrip((all) => [...all.slice(0, i), image]);
      }
    };
    void run();
    return () => {
      stopped = true;
      video.removeAttribute('src');
      video.load();
      video.remove();
    };
  }, [src, duration]);
  return strip;
}

function Editor({ file, whereLabel, onClose, onSave }: VideoEditorProps & { file: File }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const src = useMemo(() => URL.createObjectURL(file), [file]);
  const [duration, setDuration] = useState(0);
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [ranges, setRanges] = useState<Range[]>([]);
  const [frames, setFrames] = useState<Frame[]>([]);
  const [pins, setPins] = useState<Pin[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [tool, setTool] = useState<Tool>(null);
  const [noteText, setNoteText] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);
  useEffect(() => () => URL.revokeObjectURL(src), [src]);
  const strip = useFilmstrip(src, duration);

  // While playing, move the playhead every frame, not just on the few timeupdate events a second.
  useEffect(() => {
    const video = videoRef.current;
    if (!playing || !video) return;
    let raf = 0;
    const tick = () => {
      setT(video.currentTime);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const long = duration > LONG_VIDEO;
  const marked = ranges.length + frames.length + pins.length > 0;
  const pieces = duration ? buildPieces(duration, ranges, frames, pins) : [];
  const pct = (s: number) => `${duration ? (s / duration) * 100 : 0}%`;

  const seek = (s: number) => {
    const video = videoRef.current;
    if (!video || !duration) return;
    video.currentTime = clamp(s, 0, duration);
    setT(video.currentTime);
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) void video.play().catch(() => {});
    else video.pause();
  };

  const timeAt = (clientX: number) => {
    const box = trackRef.current?.getBoundingClientRect();
    if (!box || !duration) return 0;
    return clamp(((clientX - box.left) / box.width) * duration, 0, duration);
  };

  /** Drag on the timeline: scrub, or move one end of the selected range. */
  const drag = (e: PointerEvent<HTMLElement>, move: (s: number) => void) => {
    e.preventDefault();
    e.stopPropagation();
    const el = e.currentTarget;
    el.setPointerCapture(e.pointerId);
    move(timeAt(e.clientX));
    const onMove = (ev: globalThis.PointerEvent) => move(timeAt(ev.clientX));
    const end = () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerup', end);
      el.removeEventListener('pointercancel', end);
    };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
  };

  const setEdge = (id: string, edge: 'start' | 'end', s: number) =>
    setRanges((all) =>
      all.map((r) => {
        if (r.id !== id) return r;
        const min = Math.min(0.5, duration);
        return edge === 'start'
          ? { ...r, start: clamp(s, 0, r.end - min) }
          : { ...r, end: clamp(s, r.start + min, duration) };
      }),
    );

  const addRange = () => {
    if (!duration) return;
    const length = Math.min(NEW_RANGE, duration);
    const start = clamp(t, 0, duration - length);
    const range = { id: newId(), start, end: start + length, stickers: [] };
    setRanges((all) => [...all, range]);
    setSelected(range.id);
    setTool(null);
  };

  const addFrame = async () => {
    const video = videoRef.current;
    if (!video || !duration) return;
    video.pause();
    const at = video.currentTime;
    const image = isBlank(video) ? await grabAt(video, at) : grab(video);
    setFrames((all) => [...all, { id: newId(), t: at, image }]);
    setTool(null);
  };

  /** A sticker or note at the playhead joins the pin already there, so they become one piece. */
  const pinHere = (patch: (pin: Pin) => Pin) =>
    setPins((all) => {
      const here = all.find((p) => Math.abs(p.t - t) <= SAME_SPOT);
      if (here) return all.map((p) => (p === here ? patch(p) : p));
      return [...all, patch({ id: newId(), t, stickers: [], note: '' })];
    });

  const toggleSticker = (s: Sticker) =>
    pinHere((p) => ({
      ...p,
      stickers: p.stickers.includes(s) ? p.stickers.filter((x) => x !== s) : sortStickers([...p.stickers, s]),
    }));

  const addNote = (text: string) => {
    if (!text.trim()) return;
    pinHere((p) => ({ ...p, note: p.note ? `${p.note} · ${text.trim()}` : text.trim() }));
    setNoteText('');
  };

  const keep = async (list: Piece[]) => {
    const video = videoRef.current;
    if (!video || !list.length) return;
    setBusy(true);
    setError('');
    video.pause();
    try {
      const mediaId = list.some((p) => p.kind === 'clip') ? await saveMedia(file) : '';
      const ideas: VideoIdea[] = [];
      for (const p of list) {
        if (p.kind === 'frame') {
          ideas.push({ type: 'image', image: p.image, text: p.note, stickers: p.stickers });
        } else {
          const image = await grabAt(video, Math.min(p.start + 0.05, p.end));
          ideas.push({
            type: 'image',
            image,
            text: p.note,
            stickers: p.stickers,
            clip: { mediaId, start: p.start, end: p.end },
          });
        }
      }
      onSave(ideas);
    } catch {
      setError('เก็บวิดีโอไม่ได้ · พื้นที่ในเครื่องอาจเต็ม ลองตัดให้สั้นลง');
      setBusy(false);
    }
  };

  const onTrackKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowLeft: -1, ArrowRight: 1, PageDown: -10, PageUp: 10 }[e.key];
    if (step === undefined) return;
    e.preventDefault();
    seek(t + step);
  };

  const pinAtHead = pins.find((p) => Math.abs(p.t - t) <= SAME_SPOT);
  const clips = pieces.filter((p) => p.kind === 'clip').length;
  const stills = pieces.length - clips;

  return (
    <dialog
      ref={dialogRef}
      className="veditor"
      aria-labelledby="veditor-title"
      onCancel={(e) => {
        e.preventDefault();
        if (!busy) onClose();
      }}
    >
      <header className="veditor__head">
        <IconButton icon="close" label="ยกเลิก" onClick={onClose} disabled={busy} />
        <div className="veditor__title">
          <b id="veditor-title">ตัดวิดีโอ</b>
          <span>
            ฟุตในเครื่อง{duration ? ` · ${formatTime(duration)}` : ''} · ลง {whereLabel}
          </span>
        </div>
        <span className="veditor__spacer" />
      </header>

      <div className="veditor__body">
        <div className="veditor__stage">
          <video
            ref={videoRef}
            src={src}
            playsInline
            preload="auto"
            onLoadedMetadata={(e) => {
              setDuration(e.currentTarget.duration || 0);
              // Show the first frame instead of black on iPhone.
              void wake(e.currentTarget).then(() => seek(0));
            }}
            onTimeUpdate={(e) => setT(e.currentTarget.currentTime)}
            onSeeked={(e) => setT(e.currentTarget.currentTime)}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onClick={togglePlay}
            onError={() => setError('เปิดวิดีโอนี้ไม่ได้ ลองไฟล์อื่น')}
          />
          <button type="button" className="veditor__play" aria-label={playing ? 'หยุด' : 'เล่น'} onClick={togglePlay}>
            {playing ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M6 4h4v16H6zM14 4h4v16h-4z" />
              </svg>
            ) : (
              <Icon name="play" size={18} />
            )}
          </button>
        </div>

        <div className="vtime">
          <b>{formatTime(t)}</b>
          <span>{formatTime(duration)}</span>
        </div>

        <div className="vtrack-wrap">
          <div
            ref={trackRef}
            className="vtrack"
            role="slider"
            tabIndex={0}
            aria-label="หัวอ่าน"
            aria-valuemin={0}
            aria-valuemax={Math.round(duration)}
            aria-valuenow={Math.round(t)}
            aria-valuetext={formatTime(t)}
            onKeyDown={onTrackKey}
            onPointerDown={(e) => drag(e, seek)}
          >
            <span className="vstrip" aria-hidden="true">
              {strip.map((image, i) => (
                <img key={i} src={image} alt="" draggable={false} />
              ))}
            </span>
            {ranges.map((r, n) => (
              <span
                key={r.id}
                className={`vrange ${r.id === selected ? 'vrange--on' : ''} ${r.stickers[0] ? `vrange--${r.stickers[0]}` : ''}`}
                style={{ left: pct(r.start), width: `calc(${pct(r.end - r.start)} + 2px)` }}
                onPointerDown={(e) => {
                  e.stopPropagation();
                  setSelected(r.id);
                  drag(e, seek);
                }}
              >
                <span className="vrange__n">{n + 1}</span>
                {r.id === selected && (
                  <>
                    <span
                      className="vrange__grip vrange__grip--start"
                      aria-hidden="true"
                      onPointerDown={(e) => drag(e, (s) => setEdge(r.id, 'start', s))}
                    />
                    <span
                      className="vrange__grip vrange__grip--end"
                      aria-hidden="true"
                      onPointerDown={(e) => drag(e, (s) => setEdge(r.id, 'end', s))}
                    />
                  </>
                )}
              </span>
            ))}
            {frames.map((f) => (
              <span key={f.id} className="vframe-mark" style={{ left: pct(f.t) }} aria-hidden="true" />
            ))}
            {pins.map((p) => (
              <span
                key={p.id}
                className={`vpin ${p.stickers[0] ? `vpin--${p.stickers[0]}` : 'vpin--note'}`}
                style={{ left: pct(p.t) }}
                aria-hidden="true"
              />
            ))}
            <span className="vhead" style={{ left: pct(t) }} aria-hidden="true" />
          </div>
        </div>

        <div className="vtools" role="toolbar" aria-label="เครื่องมือ">
          <button type="button" className="vtool" onClick={addRange} disabled={!duration}>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <circle cx="6" cy="6" r="3" />
              <circle cx="6" cy="18" r="3" />
              <path d="M8.1 8.1L20 20M8.1 15.9L20 4" />
            </svg>
            <span>ตัดช่วง</span>
          </button>
          <button type="button" className="vtool" onClick={addFrame} disabled={!duration}>
            <Icon name="image" size={20} />
            <span>เฟรม</span>
          </button>
          <button
            type="button"
            className="vtool"
            aria-pressed={tool === 'sticker'}
            onClick={() => setTool(tool === 'sticker' ? null : 'sticker')}
          >
            <Icon name="sticker" size={20} />
            <span>สติกเกอร์</span>
          </button>
          <button
            type="button"
            className="vtool"
            aria-pressed={tool === 'text'}
            onClick={() => setTool(tool === 'text' ? null : 'text')}
          >
            <span className="vtool__aa" aria-hidden="true">
              Aa
            </span>
            <span>ข้อความ</span>
          </button>
        </div>

        {/* Only this part scrolls, so the video and its timeline stay on screen together. */}
        <div className="veditor__scroll">
          {tool === 'sticker' && (
            <div className="vpanel">
              <p className="vpanel__hint">แตะ = แปะตรง {formatTime(t)}</p>
              <div className="vchips">
                {STICKERS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className={`vchip tag--${s}`}
                    aria-pressed={Boolean(pinAtHead?.stickers.includes(s))}
                    onClick={() => toggleSticker(s)}
                  >
                    {stickerShort[s]}
                  </button>
                ))}
              </div>
            </div>
          )}

          {tool === 'text' && (
            <form
              className="vpanel"
              onSubmit={(e) => {
                e.preventDefault();
                addNote(noteText);
              }}
            >
              <p className="vpanel__hint">โน้ตตรง {formatTime(t)} · พูดผ่านไมค์บนแป้นพิมพ์ก็ได้</p>
              <div className="vnote">
                <input
                  className="input"
                  aria-label="โน้ต"
                  placeholder="เปิดด้วยคำถาม แต่เปลี่ยนเป็นราคาร้านเรา"
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                />
                <button type="submit" className="btn btn--dark btn--md" disabled={!noteText.trim()}>
                  ใส่
                </button>
              </div>
              <div className="vchips">
                {notePrompts.map((n) => (
                  <button key={n} type="button" className="vchip" onClick={() => addNote(n)}>
                    {n}
                  </button>
                ))}
              </div>
            </form>
          )}

          {marked && (
            <section className="vmarks" aria-label="ที่จดไว้">
              {[...ranges]
                .sort((a, b) => a.start - b.start)
                .map((r) => {
                  const n = ranges.indexOf(r) + 1;
                  const on = r.id === selected;
                  return (
                    <div key={r.id} className={`vmark ${on ? 'vmark--on' : ''}`}>
                      <button
                        type="button"
                        className="vmark__main"
                        onClick={() => {
                          setSelected(r.id);
                          seek(r.start);
                        }}
                      >
                        <b>
                          ช่วง {n} · {formatTime(r.start)}–{formatTime(r.end)}
                        </b>
                        <span>
                          {Math.max(1, Math.round(r.end - r.start))} วิ
                          {r.stickers.length ? ` · ${r.stickers.map((s) => stickerShort[s]).join(' ')}` : ''}
                        </span>
                      </button>
                      <button
                        type="button"
                        className="vmark__del"
                        aria-label={`ลบช่วง ${n}`}
                        onClick={() => setRanges((all) => all.filter((x) => x.id !== r.id))}
                      >
                        <Icon name="close" size={14} strokeWidth={2.4} />
                      </button>
                      {on && (
                        <div className="vmark__edit">
                          <button type="button" className="vchip" onClick={() => setEdge(r.id, 'start', t)}>
                            เริ่มตรง {formatTime(t)}
                          </button>
                          <button type="button" className="vchip" onClick={() => setEdge(r.id, 'end', t)}>
                            จบตรง {formatTime(t)}
                          </button>
                          {STICKERS.map((s) => (
                            <button
                              key={s}
                              type="button"
                              className={`vchip tag--${s}`}
                              aria-pressed={r.stickers.includes(s)}
                              onClick={() =>
                                setRanges((all) =>
                                  all.map((x) =>
                                    x.id === r.id
                                      ? {
                                          ...x,
                                          stickers: x.stickers.includes(s)
                                            ? x.stickers.filter((y) => y !== s)
                                            : sortStickers([...x.stickers, s]),
                                        }
                                      : x,
                                  ),
                                )
                              }
                            >
                              {stickerShort[s]}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              {frames.map((f) => (
                <div key={f.id} className="vmark">
                  <button type="button" className="vmark__main vmark__main--frame" onClick={() => seek(f.t)}>
                    <img src={f.image} alt="" />
                    <b>เฟรม {formatTime(f.t)}</b>
                  </button>
                  <button
                    type="button"
                    className="vmark__del"
                    aria-label={`ลบเฟรม ${formatTime(f.t)}`}
                    onClick={() => setFrames((all) => all.filter((x) => x.id !== f.id))}
                  >
                    <Icon name="close" size={14} strokeWidth={2.4} />
                  </button>
                </div>
              ))}
              {[...pins]
                .sort((a, b) => a.t - b.t)
                .map((p) => (
                  <div key={p.id} className="vmark">
                    <button type="button" className="vmark__main" onClick={() => seek(p.t)}>
                      <b>
                        {formatTime(p.t)}
                        {p.stickers.length ? ` · ${p.stickers.map((s) => stickerShort[s]).join(' + ')}` : ''}
                      </b>
                      {p.note && <span>{p.note}</span>}
                    </button>
                    <button
                      type="button"
                      className="vmark__del"
                      aria-label={`ลบหมุด ${formatTime(p.t)}`}
                      onClick={() => setPins((all) => all.filter((x) => x.id !== p.id))}
                    >
                      <Icon name="close" size={14} strokeWidth={2.4} />
                    </button>
                  </div>
                ))}
            </section>
          )}

          <p className="vsum">
            {!duration
              ? 'กำลังเปิดวิดีโอ…'
              : long && !marked
                ? `วิดีโอยาวเกิน ${LONG_VIDEO / 60} นาที · ตัดช่วงที่อยากได้ก่อนเก็บ`
                : !marked
                  ? 'ไม่ต้องทำครบ ใส่แค่ที่อยากจด · ไม่จดอะไรเลย = เก็บทั้งคลิป'
                  : `กด เก็บ แล้วจะได้ ${pieces.length} ชิ้น${clips ? ` · คลิป ${clips}` : ''}${stills ? ` · เฟรม ${stills}` : ''} · เก็บเฉพาะในเครื่องนี้`}
          </p>
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
        </div>
      </div>

      <footer className="veditor__foot">
        {marked && (
          <button
            type="button"
            className="btn btn--soft btn--md"
            disabled={busy || long || !duration}
            onClick={() => keep(wholePieces(duration, ranges, frames, pins))}
          >
            เก็บทั้งคลิป
          </button>
        )}
        <button
          type="button"
          className="btn btn--dark btn--md veditor__keep"
          disabled={busy || !pieces.length}
          onClick={() => keep(pieces)}
        >
          {busy ? 'กำลังเก็บ…' : marked ? `เก็บ ${pieces.length} ชิ้น` : 'เก็บทั้งคลิป'}
        </button>
      </footer>
    </dialog>
  );
}
