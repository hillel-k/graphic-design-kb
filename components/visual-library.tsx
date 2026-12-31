'use client';

import { Masonry } from './masonry';
import data from '@/lib/visual-library.json';
import sizes from '@/lib/picture-sizes.json';
import campaigns from '@/lib/campaigns.json';
import colours from '@/lib/picture-colours.json';
import { SHOT_TYPES } from '@/lib/picture-types';
import type { PictureTag } from './picture-tags';
import { CampaignNote } from './campaigns';
import { ZoomableImage } from './lightbox';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
type Item = (typeof data)[number];

/** Width over height of a picture; square when it has not been measured. */
export const shapeOf = (id: string) => (sizes as Record<string, number | undefined>)[id] ?? 1;

const releaseName = new Map(campaigns.map((c) => [c.page, c.name]));
const measured = colours as Record<string, { colours: string[]; moods: string[] } | undefined>;
const isShot = (t: string) => (SHOT_TYPES as readonly string[]).includes(t);

/** Everything a picture can be filtered by: its shot type, tags, mood and colours. */
const tagsOf = (item: Item): PictureTag[] => [
  ...item.tags.map((value) => ({ filter: isShot(value) ? ('type' as const) : ('tag' as const), value })),
  ...(measured[item.id]?.moods ?? []).map((value) => ({ filter: 'mood' as const, value })),
  ...(measured[item.id]?.colours ?? []).map((value) => ({ filter: 'colour' as const, value })),
];

/** `natural` shows the picture at its own shape, as on a masonry wall; `frame` forces one. */
export function Card({ item, link = true, natural, frame }: { item: Item; link?: boolean; natural?: boolean; frame?: number }) {
  return (
    <figure className="m-0 min-w-0">
      <div className="[&>button]:my-0">
        <ZoomableImage
          src={`${basePath}/images/library/${item.id}.jxl`}
          alt={`${item.brand}: ${item.tags.join(', ')}`}
          ratio={frame ?? (natural ? shapeOf(item.id) : 1)}
          className="max-h-[22rem] !object-contain bg-white"
          caption={`${item.brand} · ${releaseName.get(item.page) ?? item.date.slice(0, 4)}`}
          tags={tagsOf(item)}
        />
      </div>
      <figcaption className="mt-1 text-xs text-fd-muted-foreground">
        © {item.brand} · {item.date.slice(0, 4)} ·{' '}
        <a href={item.page} target="_blank" rel="noreferrer" className="underline">
          {item.page.includes('prtimes.') ? 'press release' : 'source'}
        </a>
        {link && <CampaignNote page={item.page} />}
      </figcaption>
    </figure>
  );
}

export const picturesBy = (n: number[]) => n.map((k) => data.find((d) => d.n === k)).filter((d): d is Item => Boolean(d));

/** Pictures picked by their library number, for the lexicon. */
export function Shots({ n, link = true }: { n: number[]; link?: boolean }) {
  const items = picturesBy(n);
  return (
    <div className="not-prose my-4">
      <Masonry>
        {items.map((item) => (
          <Card key={item.id} item={item} link={link} natural />
        ))}
      </Masonry>
    </div>
  );
}
