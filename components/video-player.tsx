'use client';

/* The one video frame used everywhere. A tap plays or pauses; a file we host adds only a progress
   line, sound and full screen. YouTube films keep YouTube's own controls. Every film starts muted. Only one plays at a time: the one before
   goes back to its poster, so a phone never holds several decoders, and resumes where it was. */
import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Maximize2, Play, Volume2, VolumeX } from 'lucide-react';
import { AspectRatio } from './ui/aspect-ratio';
import { Picture } from './picture';
import { Skeleton } from './ui/skeleton';
import { Button } from './ui/button';
import { Slider } from './ui/slider';
import { useOneAtATime } from './use-one-at-a-time';

const ICON = 'text-white hover:bg-white/15 hover:text-white dark:hover:bg-white/15';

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
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(0);
  // A file without a poster shows its own first picture, so its video element is always there.
  const bare = Boolean(src) && !poster;

  const claim = useOneAtATime(() => {
    video.current?.pause();
    setStarted(false);
    setPlaying(false);
  });

  const play = () => void video.current?.play().catch(() => {});

  /** Puts the player in place and plays it inside the tap itself, which phones require. */
  const start = () => {
    claim();
    flushSync(() => {
      setStarted(true);
      setMuted(true);
    });
    if (video.current && time < length) video.current.currentTime = time;
    play();
  };

  const toggle = () => {
    if (!video.current?.paused) return video.current?.pause();
    claim();
    play();
  };

  // Scrolled out of sight: a file pauses, a YouTube film closes.
  useEffect(() => {
    if (!started) return;
    const seen = new IntersectionObserver(([e]) => {
      if (e.isIntersecting || document.fullscreenElement) return;
      if (video.current) video.current.pause();
      else setStarted(false);
    });
    seen.observe(box.current!);
    return () => seen.disconnect();
  }, [started]);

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
    <div ref={box} className="@container overflow-hidden rounded-lg border border-fd-border bg-zinc-950">
      <AspectRatio ratio={ratio}>
        {youtube && started ? (
          <iframe
            className="absolute inset-0 size-full"
            src={`https://www.youtube-nocookie.com/embed/${youtube}?autoplay=1&mute=1&playsinline=1`}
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
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
                onLoadedMetadata={(e) => setLength(e.currentTarget.duration)}
              />
            )}
            {bare && !length && <Skeleton aria-hidden className="pointer-events-none absolute inset-0 rounded-none" />}
            {!started && !bare && poster && (
              <Picture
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
            {!playing && (
              <Button
                variant="secondary"
                size="icon-lg"
                aria-label={`Play ${title}`}
                onClick={started ? toggle : start}
                className="absolute inset-0 m-auto size-12 rounded-full bg-zinc-950/60 text-white hover:bg-zinc-900 [@media(pointer:coarse)]:size-12"
              >
                <Play className="size-5 fill-current" aria-hidden />
              </Button>
            )}
            {src && started && (
              <div className="absolute inset-x-0 bottom-0 flex items-center gap-1 bg-gradient-to-t from-black/60 to-transparent pr-1 pl-3">
                <Slider
                  aria-label="Position in the video"
                  className="min-w-0 flex-1 **:data-[slot=slider-thumb]:size-2.5 **:data-[slot=slider-thumb]:border-0 **:data-[slot=slider-track]:bg-white/30 **:data-[slot=slider-range]:bg-white data-horizontal:**:data-[slot=slider-track]:h-0.5"
                  value={[time]}
                  max={length || 1}
                  step={0.1}
                  onValueChange={(value) => {
                    const t = Array.isArray(value) ? value[0] : value;
                    setTime(t);
                    if (video.current) video.current.currentTime = t;
                  }}
                />
                <Button variant="ghost" size="icon-sm" className={ICON} onClick={() => setMuted((m) => !m)} aria-label={muted ? 'Sound on' : 'Sound off'} aria-pressed={!muted}>
                  {muted ? <VolumeX aria-hidden /> : <Volume2 aria-hidden />}
                </Button>
                <Button variant="ghost" size="icon-sm" className={ICON} onClick={enlarge} aria-label="Full screen">
                  <Maximize2 aria-hidden />
                </Button>
              </div>
            )}
          </>
        )}
      </AspectRatio>
    </div>
  );
}
