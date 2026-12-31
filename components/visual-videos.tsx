'use client';

import { useState } from 'react';
import data from '@/lib/visual-videos.json';
import { CampaignNote } from './campaigns';

// Films are YouTube ids, unless `src` gives a video file: a full address, or a path under public/.
type Video = (typeof data)[number] & { src?: string; poster?: string; ratio?: string };

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const url = (path?: string) => (path?.startsWith('/') ? basePath + path : path);

/** One video. Loads YouTube only when tapped. */
export function VideoCard({ v, link = true }: { v: Video; link?: boolean }) {
  const [playing, setPlaying] = useState(false);
  return (
    <figure className="m-0 min-w-0">
      {v.src ? (
        <video
          className="aspect-video w-full rounded-lg border border-fd-border bg-zinc-950"
          style={v.ratio ? { aspectRatio: v.ratio } : undefined}
          src={url(v.src)}
          poster={url(v.poster)}
          controls
          playsInline
          preload="none"
        />
      ) : playing ? (
        <iframe
          className="aspect-video w-full rounded-lg border border-fd-border"
          src={`https://www.youtube-nocookie.com/embed/${v.yt}?autoplay=1&playsinline=1`}
          title={v.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play video from ${v.brand}`}
          className="relative block w-full overflow-hidden rounded-lg border border-fd-border"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://i.ytimg.com/vi/${v.yt}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            className="aspect-video w-full object-cover"
          />
          <span className="absolute inset-0 m-auto h-fit w-fit rounded-full bg-zinc-950/75 px-4 py-2 text-sm text-white">
            ▶ Play
          </span>
        </button>
      )}
      <figcaption className="mt-1 text-xs text-fd-muted-foreground">
        © {v.brand} · {v.date} ·{' '}
        <a href={v.page} target="_blank" rel="noreferrer" className="underline">
          {v.page.includes('prtimes.') ? 'press release' : 'source'}
        </a>
        {link && <CampaignNote page={v.page} full />}
      </figcaption>
    </figure>
  );
}

/** Videos picked by YouTube id, for teaching pages. */
export function VideoShots({ ids, link = true }: { ids: string[]; link?: boolean }) {
  const items = ids.map((id) => data.find((d) => d.yt === id)).filter((d): d is Video => Boolean(d));
  return (
    <div className="not-prose my-4 grid gap-4 sm:grid-cols-2">
      {items.map((v) => (
        <VideoCard key={v.yt} v={v} link={link} />
      ))}
    </div>
  );
}
