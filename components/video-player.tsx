'use client';

/* The one video frame used everywhere: the same play button, and the same controls for files we host.
   YouTube films keep YouTube's own controls once started. */
import { useEffect, useRef, useState } from 'react';
import { Maximize2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { AspectRatio } from './ui/aspect-ratio';
import { Button } from './ui/button';
import { Slider } from './ui/slider';

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export function VideoPlayer({ src, youtube, poster, fallbackPoster, ratio, title }: {
  /** A video file, or else a YouTube id. */
  src?: string;
  youtube?: string;
  poster?: string;
  /** Used when YouTube has no poster of the first kind. */
  fallbackPoster?: string;
  /** Width over height. */
  ratio: number;
  title: string;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(0);
  // A file without a poster shows its own first picture.
  const bare = Boolean(src) && !poster;

  useEffect(() => {
    if (started) video.current?.play().catch(() => {});
  }, [started]);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  /** One film at a time on a page. */
  const only = () => {
    setStarted(true);
    setPlaying(true);
    document.querySelectorAll('video').forEach((v) => v !== video.current && v.pause());
  };

  // In full screen the browser's own controls take over. An iPhone has only its own player.
  const enlarge = () => {
    const v = video.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (!v) return;
    if (!v.requestFullscreen) return v.webkitEnterFullscreen?.();
    v.controls = true;
    v.addEventListener('fullscreenchange', () => (v.controls = Boolean(document.fullscreenElement)));
    void v.requestFullscreen();
  };

  return (
    <div className="@container overflow-hidden rounded-lg border border-fd-border bg-zinc-950">
      <AspectRatio ratio={ratio}>
        {youtube && started ? (
          <iframe
            className="absolute inset-0 size-full"
            src={`https://www.youtube-nocookie.com/embed/${youtube}?autoplay=1&playsinline=1`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <>
            {src && (started || bare) && (
              <video
                ref={video}
                className="absolute inset-0 size-full object-contain"
                src={src}
                preload="metadata"
                playsInline
                muted={muted}
                onClick={toggle}
                onPlay={only}
                onPause={() => setPlaying(false)}
                onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
                onLoadedMetadata={(e) => setLength(e.currentTarget.duration)}
              />
            )}
            {!started && !bare && poster && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={poster}
                alt=""
                loading="lazy"
                className={`absolute inset-0 size-full ${src ? 'object-contain' : 'object-cover'}`}
                onLoad={(e) => {
                  // YouTube answers a missing vertical thumbnail with a 120 px grey placeholder, not an error.
                  const img = e.currentTarget;
                  if (fallbackPoster && img.naturalWidth <= 120) img.src = fallbackPoster;
                }}
              />
            )}
            {!started && (
              <Button
                variant="secondary"
                size="icon-lg"
                aria-label={`Play ${title}`}
                onClick={() => (bare ? toggle() : setStarted(true))}
                className="absolute inset-0 m-auto size-12 rounded-full bg-zinc-950/75 text-white hover:bg-zinc-900 [@media(pointer:coarse)]:size-12"
              >
                <Play className="size-5 fill-current" aria-hidden />
              </Button>
            )}
          </>
        )}
      </AspectRatio>
      {src && started && (
        <div className="flex items-center gap-1.5 bg-fd-card p-1.5 text-fd-foreground">
          <Button variant="ghost" size="icon-sm" onClick={toggle} aria-label={playing ? 'Pause' : 'Play'}>
            {playing ? <Pause aria-hidden /> : <Play aria-hidden />}
          </Button>
          <Slider
            aria-label="Position in the video"
            className="min-w-0 flex-1"
            value={[time]}
            max={length || 1}
            step={0.1}
            onValueChange={(value) => {
              const t = Array.isArray(value) ? value[0] : value;
              setTime(t);
              if (video.current) video.current.currentTime = t;
            }}
          />
          <span className="hidden text-[11px] tabular-nums text-fd-muted-foreground @xs:inline">
            {clock(time)} / {clock(length)}
          </span>
          <Button variant="ghost" size="icon-sm" onClick={() => setMuted((m) => !m)} aria-label={muted ? 'Sound on' : 'Sound off'} aria-pressed={muted}>
            {muted ? <VolumeX aria-hidden /> : <Volume2 aria-hidden />}
          </Button>
          <Button variant="ghost" size="icon-sm" onClick={enlarge} aria-label="Full screen">
            <Maximize2 aria-hidden />
          </Button>
        </div>
      )}
    </div>
  );
}
