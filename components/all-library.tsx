'use client';

import { useDeferredValue, useEffect, useState } from 'react';
import campaigns from '@/lib/campaigns.json';
import shorts from '@/lib/campaign-shorts.json';
import colours from '@/lib/picture-colours.json';
import pictures from '@/lib/visual-library.json';
import posts from '@/lib/social-posts.json';
import videos from '@/lib/visual-videos.json';
import LibrarySearch, { fold, matches, type Picked } from './library-search';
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

/** Measured from each picture's pixels by scripts/colour-tags.mjs; films have none. */
const measured = colours as Record<string, { colours: string[]; moods: string[] } | undefined>;
const MOODS = ['Dark', 'Bright', 'Warm', 'Cool'];
const COLOURS = ['White', 'Black', 'Grey', 'Beige', 'Brown', 'Red', 'Pink', 'Orange', 'Gold & yellow', 'Green', 'Blue', 'Purple'];
const releaseName = new Map(campaigns.map((c) => [c.page, c.name]));
const pageOf = new Map(pictures.map((d) => [d.id, d.page]));

const groups = [
  { id: 'type', label: 'Shot type', options: shots },
  { id: 'mood', label: 'Mood', options: MOODS },
  { id: 'colour', label: 'Colour', options: COLOURS },
  { id: 'tag', label: 'Tag', options: tags },
  { id: 'film', label: 'Film type', options: films },
  { id: 'brand', label: 'Brand', options: brands },
  { id: 'year', label: 'Year', options: years },
  { id: 'show', label: 'Show', options: ['Pictures', 'Films'] },
];

/** Each entry with its value in every menu, and the words it can be found by. */
const searchable = entries.map((e) => {
  const values: Record<string, string[]> = {
    type: e.tags.filter((t) => shots.includes(t)),
    mood: measured[e.key]?.moods ?? [],
    colour: measured[e.key]?.colours ?? [],
    tag: e.tags.filter((t) => tags.includes(t)),
    film: e.tags.filter((t) => films.includes(t)),
    brand: [e.brand],
    year: [e.date.slice(0, 4)],
    show: [e.kind === 'film' ? 'Films' : 'Pictures'],
  };
  const name = releaseName.get(pageOf.get(e.key) ?? '') ?? '';
  // A menu's name also finds everything that has a value in it, so typing "mood" empties nothing.
  const menus = groups.filter((g) => values[g.id].length).map((g) => g.label);
  return { ...e, values, text: fold([...menus, ...Object.values(values).flat(), ...e.tags, name].join(' | ')) };
});

export function AllLibrary() {
  const [picked, setPicked] = useState<Picked>({});
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(STEP);
  // The box stays quick to type in while the list catches up.
  const asked = useDeferredValue(query);

  // Links elsewhere on the site can ask for the films only.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('show') === 'films') setPicked({ show: ['Films'] });
  }, []);

  /** Any change of search starts the list again from the top. */
  const change = (next: Picked, typed: string) => {
    setPicked(next);
    setQuery(typed);
    setLimit(STEP);
  };

  const found = searchable.filter((e) => matches(e, picked, asked));

  return (
    <div className="not-prose space-y-3">
      <LibrarySearch groups={groups} entries={searchable} picked={picked} query={query} onChange={change} results={`${found.length} of ${entries.length}`} />
      {found.length === 0 && <p className="text-sm text-fd-muted-foreground">Nothing matches. Remove a word or a filter.</p>}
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
