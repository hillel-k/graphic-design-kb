'use client';

import { useState } from 'react';
import data from '@/lib/visual-library.json';
import { CampaignNote } from './campaigns';
import { ZoomableImage } from './lightbox';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
type Item = (typeof data)[number];

function Card({ item, link = true }: { item: Item; link?: boolean }) {
  return (
    <figure className="m-0 min-w-0">
      <div className="[&>button]:my-0">
        <ZoomableImage
          src={`${basePath}/images/library/${item.id}.jxl`}
          alt={`${item.brand}: ${item.tags.join(', ')}`}
          className="aspect-square !object-contain bg-white"
        />
      </div>
      <figcaption className="mt-1 text-xs text-fd-muted-foreground">
        © {item.brand} · {item.date.slice(0, 4)} ·{' '}
        <a href={item.page} target="_blank" rel="noreferrer" className="underline">
          press release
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

export function VisualLibrary() {
  const tags = [...new Set(data.flatMap((d) => d.tags))];
  const brands = [...new Set(data.map((d) => d.brand))].sort();
  const [tag, setTag] = useState(tags[0]);
  const [brand, setBrand] = useState('');
  const items = data.filter((d) => (brand ? d.brand === brand : d.tags.includes(tag)));

  return (
    <div className="not-prose">
      <div className="flex flex-wrap gap-2">
        {tags.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={!brand && t === tag}
            onClick={() => {
              setTag(t);
              setBrand('');
            }}
            className="rounded-full border border-fd-border px-3 py-1 text-sm aria-pressed:bg-fd-primary aria-pressed:text-fd-primary-foreground"
          >
            {t}
          </button>
        ))}
      </div>
      <label className="mt-3 block text-sm">
        Or by brand{' '}
        <select
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          className="rounded-md border border-fd-border bg-fd-background px-2 py-1"
        >
          <option value="">—</option>
          {brands.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>
      </label>
      <p className="my-3 text-sm text-fd-muted-foreground">
        {items.length} of {data.length} pictures
      </p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {items.map((item) => (
          <Card key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
