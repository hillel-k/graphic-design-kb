'use client';

import { Masonry } from './masonry';
import data from '@/lib/visual-videos.json';
import { CampaignNote } from './campaigns';
import { VideoPlayer } from './video-player';

// Films are YouTube ids, unless `src` gives a video file: a full address, or a path under public/.
type Video = (typeof data)[number] & { src?: string; poster?: string; ratio?: string };

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const url = (path?: string) => (path?.startsWith('/') ? basePath + path : path);

/** Width over height, from a video's "720/960" text; wide when it has none. */
export const shapeOfVideo = (v: { yt: string; ratio?: string }) => {
  const [w, h] = (v.ratio ?? '').split('/').map(Number);
  return w && h ? w / h : 16 / 9;
};

/** One video. Nothing loads from YouTube until tapped. `frame` forces a shape, as in a carousel. */
export function VideoCard({ v, link = true, frame }: { v: Video; link?: boolean; frame?: number }) {
  return (
    <figure className="m-0 min-w-0">
      <VideoPlayer
        title={`video from ${v.brand}`}
        ratio={frame ?? shapeOfVideo(v)}
        src={url(v.src)}
        youtube={v.src ? undefined : v.yt}
        poster={v.src ? url(v.poster) : `https://i.ytimg.com/vi/${v.yt}/hqdefault.jpg`}
      />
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

export const videosBy = (ids: string[]) => ids.map((id) => data.find((d) => d.yt === id)).filter((d): d is Video => Boolean(d));

/** Videos picked by YouTube id, for teaching pages. */
export function VideoShots({ ids, link = true }: { ids: string[]; link?: boolean }) {
  return (
    <div className="not-prose my-4">
      <Masonry>
        {videosBy(ids).map((v) => (
          <VideoCard key={v.yt} v={v} link={link} />
        ))}
      </Masonry>
    </div>
  );
}
