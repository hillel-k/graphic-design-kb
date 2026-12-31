'use client';

/* The controls under a film in full screen. They sit below the picture, never on it, so the frame
   being studied stays whole. Speed is one tap to any value; the frame buttons flank play. */
import { Pause, Play, StepBack, StepForward, Volume2, VolumeX } from 'lucide-react';
import { Button } from './ui/button';

export const ICON = 'text-white hover:bg-white/15 hover:text-white dark:hover:bg-white/15';
const SPEEDS = [0.25, 0.5, 1, 2];

/** 3.125 → "0:03.12": hundredths, so that each frame step shows. */
export const stamp = (s: number) => `${Math.floor(s / 60)}:${(Math.floor((s % 60) * 100) / 100).toFixed(2).padStart(5, '0')}`;

export function FullScreenControls({ scrub, time, length, playing, muted, speed, onToggle, onStep, onSpeed, onMute }: {
  /** The position bar, the same one as on the small player. */
  scrub: React.ReactNode;
  time: number;
  length: number;
  playing: boolean;
  muted: boolean;
  speed: number;
  onToggle: () => void;
  onStep: (frames: number) => void;
  onSpeed: (speed: number) => void;
  onMute: () => void;
}) {
  return (
    <div className="flex shrink-0 flex-col gap-2 px-4 pt-2 pb-[max(1rem,env(safe-area-inset-bottom))] text-white">
      <div className="flex items-center gap-3 text-xs tabular-nums">
        <span>{stamp(time)}</span>
        {scrub}
        <span className="text-white/60">{stamp(length)}</span>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
        <div role="group" aria-label="Speed" className="flex gap-1 rounded-full bg-white/10 p-1">
          {SPEEDS.map((s) => (
            <Button key={s} variant="ghost" aria-pressed={speed === s} onClick={() => onSpeed(s)} className={`h-8 min-w-12 rounded-full px-2 text-xs tabular-nums ${speed === s ? 'bg-white text-black hover:bg-white hover:text-black dark:hover:bg-white' : ICON}`}>
              {s}×
            </Button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" className={`size-12 rounded-full ${ICON}`} onClick={() => onStep(-1)} aria-label="Previous frame" title="Previous frame (←)">
            <StepBack className="size-5" aria-hidden />
          </Button>
          <Button variant="ghost" className={`size-12 rounded-full bg-white/10 ${ICON}`} onClick={onToggle} aria-label={playing ? 'Pause' : 'Play'} title="Play or pause (space)">
            {playing ? <Pause className="size-5 fill-current" aria-hidden /> : <Play className="size-5 fill-current" aria-hidden />}
          </Button>
          <Button variant="ghost" className={`size-12 rounded-full ${ICON}`} onClick={() => onStep(1)} aria-label="Next frame" title="Next frame (→)">
            <StepForward className="size-5" aria-hidden />
          </Button>
          <Button variant="ghost" className={`size-12 rounded-full ${ICON}`} onClick={onMute} aria-label={muted ? 'Sound on' : 'Sound off'} aria-pressed={!muted}>
            {muted ? <VolumeX className="size-5" aria-hidden /> : <Volume2 className="size-5" aria-hidden />}
          </Button>
        </div>
      </div>
    </div>
  );
}
