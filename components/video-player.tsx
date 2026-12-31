'use client';

/* The one video frame used everywhere. A tap plays or pauses; a file we host adds only a progress
   line, sound and full screen, and in full screen also speed and frame by frame. YouTube films keep
   YouTube's own controls. Every film starts muted. Only one plays at a time: the one before goes back
   to its poster, so a phone never holds several decoders, and resumes where it was. */
import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Maximize2, Play, Volume2, VolumeX, X } from 'lucide-react';
import { FullScreenControls, ICON } from './full-screen-controls';
import { useFullScreen } from './use-full-screen';
import { AspectRatio } from './ui/aspect-ratio';
import { Picture } from './picture';
import { Skeleton } from './ui/skeleton';
import { Button } from './ui/button';
import { Slider } from './ui/slider';
import { useOneAtATime } from './use-one-at-a-time';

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
  const place = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(0);
  const [speed, setSpeed] = useState(1);
  // The film's own height, held in the page while the frame is away in full screen.
  const [held, setHeld] = useState(0);
  const { full, enter, leave } = useFullScreen(box);
  // Seconds per frame: 30 a second until the film has shown its own.
  const frame = useRef({ length: 1 / 30, measured: false });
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
      if (e.isIntersecting || box.current?.dataset.fullplayer) return;
      if (video.current) video.current.pause();
      else setStarted(false);
    });
    seen.observe(place.current!);
    return () => seen.disconnect();
  }, [started]);

  // Learn the length of a frame from the frames as they are shown.
  useEffect(() => {
    const v = video.current;
    if (!started || !v?.requestVideoFrameCallback) return;
    let last = { at: 0, n: 0 };
    let ask = 0;
    const read: VideoFrameRequestCallback = (_, f) => {
      const gap = f.mediaTime - last.at;
      if (f.presentedFrames === last.n + 1 && gap > 0.008 && gap < 0.1) {
        frame.current = { length: frame.current.measured ? Math.min(frame.current.length, gap) : gap, measured: true };
      }
      last = { at: f.mediaTime, n: f.presentedFrames };
      ask = v.requestVideoFrameCallback(read);
    };
    ask = v.requestVideoFrameCallback(read);
    return () => v.cancelVideoFrameCallback(ask);
  }, [started]);

  const seek = (t: number) => {
    setTime(t);
    if (video.current) video.current.currentTime = t;
  };

  /** Pauses and lands in the middle of the next or previous frame. */
  const step = (by: number) => {
    const v = video.current;
    if (!v) return;
    v.pause();
    const one = frame.current.length;
    const at = Math.floor(v.currentTime / one + 0.01) + by;
    seek(Math.min(Math.max((at + 0.5) * one, 0), v.duration || 0));
  };

  const pace = (next: number) => {
    setSpeed(next);
    if (video.current) video.current.playbackRate = next;
  };

  const expand = () => {
    setHeld(place.current!.offsetHeight);
    enter();
    box.current!.focus();
  };

  // Back in the page, the film runs at its own speed again.
  useEffect(() => {
    if (!full && speed !== 1) pace(1);
    // Only leaving full screen should reset it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [full]);

  const keys = (event: React.KeyboardEvent) => {
    const on = event.target as Element;
    if (!full || on.closest('[data-slot=slider]') || (event.key === ' ' && on.closest('button'))) return;
    const act = ({ ' ': toggle, ArrowLeft: () => step(-1), ArrowRight: () => step(1), m: () => setMuted((m) => !m), Escape: leave } as Record<string, () => void>)[event.key];
    if (!act) return;
    event.preventDefault();
    act();
  };

  const scrub = (
    <Slider
      aria-label="Position in the video"
      className="min-w-0 flex-1 **:data-[slot=slider-thumb]:size-2 **:data-[slot=slider-thumb]:border-0 **:data-[slot=slider-track]:bg-white/30 **:data-[slot=slider-range]:bg-white data-horizontal:**:data-[slot=slider-track]:h-1"
      value={[time]}
      max={length || 1}
      step={0.01}
      onValueChange={(value) => seek(Array.isArray(value) ? value[0] : value)}
    />
  );

  return (
    <div ref={place} style={full ? { minHeight: held } : undefined}>
      <div
        ref={box}
        tabIndex={-1}
        data-fullplayer={full || undefined}
        onKeyDown={keys}
        className={`@container overflow-hidden bg-zinc-950 outline-none ${full ? 'fixed inset-0 m-0 flex h-dvh max-h-none w-screen max-w-none touch-none flex-col border-0 bg-black p-0' : 'rounded-lg border border-fd-border'}`}
      >
      <AspectRatio ratio={ratio} className={full ? 'aspect-auto! min-h-0 w-full flex-1' : 'max-h-[22rem] w-full'}>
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
            {!playing && !full && (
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
            {src && started && !full && (
              <div className="absolute inset-x-0 bottom-0 flex items-center gap-1 bg-gradient-to-t from-black/60 to-transparent pr-1 pl-3">
                {scrub}
                <Button variant="ghost" size="icon-sm" className={ICON} onClick={() => setMuted((m) => !m)} aria-label={muted ? 'Sound on' : 'Sound off'} aria-pressed={!muted}>
                  {muted ? <VolumeX aria-hidden /> : <Volume2 aria-hidden />}
                </Button>
                <Button variant="ghost" size="icon-sm" className={ICON} onClick={expand} aria-label="Full screen">
                  <Maximize2 aria-hidden />
                </Button>
              </div>
            )}
          </>
        )}
      </AspectRatio>
        {full && (
          <>
            <Button variant="ghost" onClick={leave} aria-label="Exit full screen" className={`absolute top-[max(0.75rem,env(safe-area-inset-top))] right-3 size-12 rounded-full bg-zinc-900/80 ${ICON}`}>
              <X className="size-5" aria-hidden />
            </Button>
            <FullScreenControls scrub={scrub} time={time} length={length} playing={playing} muted={muted} speed={speed} onToggle={toggle} onStep={step} onSpeed={pace} onMute={() => setMuted((m) => !m)} />
          </>
        )}
      </div>
    </div>
  );
}
