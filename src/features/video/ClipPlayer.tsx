import { useEffect, useRef, useState } from 'react';
import { getMedia } from '../../lib/media';
import { formatTime } from '../../lib/time';
import type { VideoClip } from '../../store/types';

/** Plays just the kept part of a video from the device; the first frame shows until then. */
export function ClipPlayer({ clip, poster }: { clip: VideoClip; poster?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    let url: string | null = null;
    let live = true;
    getMedia(clip.mediaId)
      .then((blob) => {
        if (!live) return;
        if (!blob) return setMissing(true);
        url = URL.createObjectURL(blob);
        setSrc(url);
      })
      .catch(() => live && setMissing(true));
    return () => {
      live = false;
      if (url) URL.revokeObjectURL(url);
    };
  }, [clip.mediaId]);

  const length = `${formatTime(clip.start)}–${formatTime(clip.end)} · ${Math.max(1, Math.round(clip.end - clip.start))} วิ`;

  if (missing) {
    return (
      <figure className="clip-player">
        {poster && <img src={poster} alt="" />}
        <figcaption>{length} · ไม่มีไฟล์วิดีโอในเครื่องนี้</figcaption>
      </figure>
    );
  }

  return (
    <figure className="clip-player">
      {src ? (
        <video
          ref={ref}
          // `#t=` makes iPhone show the kept part's first frame instead of black.
          src={`${src}#t=${clip.start}`}
          poster={poster}
          controls
          playsInline
          preload="metadata"
          onLoadedMetadata={(e) => {
            e.currentTarget.currentTime = clip.start;
          }}
          onPlay={(e) => {
            const v = e.currentTarget;
            if (v.currentTime < clip.start || v.currentTime >= clip.end - 0.05) v.currentTime = clip.start;
          }}
          onTimeUpdate={(e) => {
            const v = e.currentTarget;
            if (v.currentTime >= clip.end) {
              v.pause();
              v.currentTime = clip.start;
            }
          }}
        />
      ) : (
        poster && <img src={poster} alt="" />
      )}
      <figcaption>{length}</figcaption>
    </figure>
  );
}
