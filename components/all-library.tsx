'use client';

import { useEffect, useState } from 'react';
import campaigns from '@/lib/campaigns.json';
import shorts from '@/lib/campaign-shorts.json';
import pictures from '@/lib/visual-library.json';
import posts from '@/lib/social-posts.json';
import videos from '@/lib/visual-videos.json';
import { FilterBar, type Picked } from './filter-bar-lazy';
import { CGI, FILM_TYPES, IRL, SHOT_TYPES } from '@/lib/picture-types';
import { PostCard, ShortCard } from './social-posts';
import { Card } from './visual-library';
import { VideoCard } from './visual-videos';

const STEP = 24;
const brandName = new Map(campaigns.map((c) => [c.slug, c.brand]));
const used = new Set(pictures.flatMap((d) => d.tags));
const shots: string[] = SHOT_TYPES.filter((t) => used.has(t));
const films: string[] = [...FILM_TYPES];
const tags = [...new Set([...used, IRL, CGI])].filter((t) => !shots.includes(t)).sort();

type Entry = { key: string; kind: 'picture' | 'film'; brand: string; date: string; tags: string[]; node: () => React.ReactNode };

/** Every picture and film kept in the data files, newest first. */
const entries: Entry[] = [
  ...pictures.map((d) => ({ key: d.id, kind: 'picture' as const, brand: d.brand, date: d.date, tags: d.tags, node: () => <Card item={d} /> })),
  ...videos.map((v) => ({ key: v.yt, kind: 'film' as const, brand: v.brand, date: v.date, tags: v.tags, node: () => <VideoCard v={v} /> })),
  // A short's campaign id starts with the release date.
  ...shorts.map((s) => ({ key: s.yt, kind: 'film' as const, brand: brandName.get(s.brand) ?? s.channel, date: s.campaign.slice(0, 10), tags: s.tags, node: () => <ShortCard s={s} /> })),
  ...posts.map((p) => ({ key: p.post, kind: 'film' as const, brand: brandName.get(p.brand) ?? p.account, date: p.date, tags: [], node: () => <PostCard p={p} /> })),
].sort((a, b) => b.date.localeCompare(a.date));

const brands = [...new Set(entries.map((e) => e.brand))].sort((a, b) => a.localeCompare(b, 'en'));
const years = [...new Set(entries.map((e) => e.date.slice(0, 4)))].sort().reverse();

const choices = [
  { id: 'show', label: 'Show', options: ['Pictures', 'Films'] },
  { id: 'type', label: 'Shot type', options: shots },
  { id: 'film', label: 'Film type', options: films },
  { id: 'tag', label: 'Tag', options: tags },
  { id: 'brand', label: 'Brand', options: brands },
  { id: 'year', label: 'Year', options: years },
];

export function AllLibrary() {
  const [picked, setPicked] = useState<Picked>({});
  const [limit, setLimit] = useState(STEP);
  const { show, type, film, tag, brand, year } = picked;

  // Links elsewhere on the site can ask for the films only.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('show') === 'films') setPicked({ show: 'Films' });
  }, []);

  /** Any change of filter starts the list again from the top. */
  const change = (next: Picked) => {
    setPicked(next);
    setLimit(STEP);
  };

  const found = entries.filter(
    (e) =>
      (!show || e.kind === (show === 'Films' ? 'film' : 'picture')) &&
      (!type || e.tags.includes(type)) &&
      (!film || e.tags.includes(film)) &&
      (!tag || e.tags.includes(tag)) &&
      (!brand || e.brand === brand) &&
      (!year || e.date.startsWith(year)),
  );

  return (
    <div className="not-prose space-y-3">
      <FilterBar choices={choices} value={picked} onChange={change} results={`${found.length} of ${entries.length}`} />
      {found.length === 0 && <p className="text-sm text-fd-muted-foreground">Nothing matches. Remove a filter.</p>}
      <div className="grid grid-cols-2 items-start gap-3 sm:grid-cols-3">
        {found.slice(0, limit).map((e) => (
          <div key={e.key} className="min-w-0 [content-visibility:auto] [contain-intrinsic-size:auto_240px]">
            {e.node()}
          </div>
        ))}
      </div>
      {found.length > limit && (
        <button type="button" onClick={() => setLimit((n) => n + STEP)} className="min-h-11 w-full rounded-lg border border-fd-border bg-fd-card text-sm font-semibold">
          Show more ({found.length - limit} left)
        </button>
      )}
    </div>
  );
}
