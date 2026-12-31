'use client';

import data from '@/lib/visual-library.json';
import sizes from '@/lib/picture-sizes.json';
import { CampaignNote } from './campaigns';
import { ZoomableImage } from './lightbox';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
type Item = (typeof data)[number];

/** Width over height of a picture; square when it has not been measured. */
export const shapeOf = (id: string) => (sizes as Record<string, number | undefined>)[id] ?? 1;

/** `natural` shows the picture at its own shape, as on a masonry wall; `frame` forces one. */
export function Card({ item, link = true, natural, frame }: { item: Item; link?: boolean; natural?: boolean; frame?: number }) {
  return (
    <figure className="m-0 min-w-0">
      <div className="[&>button]:my-0">
        <ZoomableImage
          src={`${basePath}/images/library/${item.id}.jxl`}
          alt={`${item.brand}: ${item.tags.join(', ')}`}
          ratio={frame ?? (natural ? shapeOf(item.id) : 1)}
          className="!object-contain bg-white"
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

/** Pictures picked by their library number, for the lexicon. */
export function Shots({ n, link = true }: { n: number[]; link?: boolean }) {
  const items = n.map((k) => data.find((d) => d.n === k)).filter((d): d is Item => Boolean(d));
  return (
    <div className="not-prose my-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
      {items.map((item) => (
        <Card key={item.id} item={item} link={link} />
      ))}
    </div>
  );
}
