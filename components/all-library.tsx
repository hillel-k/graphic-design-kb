'use client';

import { useDeferredValue, useEffect, useMemo, useState } from 'react';
import campaigns from '@/lib/campaigns.json';
import shorts from '@/lib/campaign-shorts.json';
import colours from '@/lib/picture-colours.json';
import pictures from '@/lib/visual-library.json';
import posts from '@/lib/social-posts.json';
import videos from '@/lib/visual-videos.json';
import { FilterMenu } from './filter-menu';
import { SortMenu, useSort } from './sort-menu';
import { DropdownMenuCheckboxItem, DropdownMenuGroup, DropdownMenuLabel } from './ui/dropdown-menu';
import { LoadMore } from './load-more';
import LibrarySearch, { fold, matches, type Picked } from './library-search';
import { CGI, FILM_TYPES, IRL, SHOT_TYPES } from '@/lib/picture-types';
import { PostCard, ShortCard } from './social-posts';
import { Masonry } from './masonry';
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
  ...pictures.map((d) => ({ key: d.id, kind: 'picture' as const, brand: d.brand, date: d.date, tags: d.tags, node: () => <Card item={d} natural /> })),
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

/** The menus on the row; the rest sit together under "More". */
const ON_ROW = ['type', 'mood', 'colour', 'brand'];
const IN_MORE = ['tag', 'film', 'year', 'show'];

/** One group's values with how many each would show. Counted only while its menu is open. */
function Options({ id, picked, query, onToggle }: { id: string; picked: Picked; query: string; onToggle: (id: string, value: string) => void }) {
  const on = picked[id] ?? [];
  // Counted without this group's own choice, so a second one can be added.
  const open = searchable.filter((e) => matches(e, { ...picked, [id]: [] }, query));
  const counts = new Map<string, number>();
  for (const e of open) for (const v of e.values[id]) counts.set(v, (counts.get(v) ?? 0) + 1);
  return groups
    .find((g) => g.id === id)!
    .options.filter((v) => counts.has(v) || on.includes(v))
    .map((v) => (
      <DropdownMenuCheckboxItem key={v} checked={on.includes(v)} onCheckedChange={() => onToggle(id, v)} className="min-h-9">
        <span className="min-w-0 flex-1 truncate">{v}</span>
        <span className="text-xs tabular-nums opacity-60">{counts.get(v) ?? 0}</span>
      </DropdownMenuCheckboxItem>
    ));
}

export function AllLibrary() {
  const [picked, setPicked] = useState<Picked>({});
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(STEP);
  // The box stays quick to type in while the list catches up.
  const asked = useDeferredValue(query);

  // Links elsewhere on the site can ask for a filter, such as ?type=Packshot or ?show=films.
  useEffect(() => {
    const url = new URLSearchParams(window.location.search);
    const found: Picked = {};
    for (const g of groups) {
      // Without regard to case, so ?show=films still works.
      const option = g.options.find((o) => o.toLowerCase() === url.get(g.id)?.toLowerCase());
      if (option) found[g.id] = [option];
    }
    setPicked(found);
    setQuery(url.get('q') ?? '');
  }, []);

  /** Any change of search starts the list again from the top. */
  const change = (next: Picked, typed: string) => {
    setPicked(next);
    setQuery(typed);
    setLimit(STEP);
  };

  const { sort, seed, choose, order } = useSort();
  const found = useMemo(
    () => order(searchable.filter((e) => matches(e, picked, asked)), (e) => e.key, (e) => e.date),
    // `order` only changes with these two.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [picked, asked, sort, seed],
  );

  const toggle = (id: string, value: string) => {
    const now = picked[id] ?? [];
    change({ ...picked, [id]: now.includes(value) ? now.filter((x) => x !== value) : [...now, value] }, query);
  };
  const options = (id: string) => <Options id={id} picked={picked} query={asked} onToggle={toggle} />;
  const label = (id: string) => groups.find((g) => g.id === id)!.label;

  return (
    <div className="not-prose my-4 space-y-4">
      <LibrarySearch groups={groups} entries={searchable} picked={picked} query={query} onChange={change} results={`${found.length} of ${entries.length}`}
        own={ON_ROW}
        tools={
          <div className="flex items-center gap-2">
            {/* The menus slide sideways on a narrow screen; Sort stays in reach. */}
            <div className="flex min-w-0 flex-1 gap-2 overflow-x-auto [scrollbar-width:none] [&>button]:shrink-0">
              {ON_ROW.map((id) => (
                <FilterMenu key={id} label={label(id)} chosen={picked[id]}>
                  {options(id)}
                </FilterMenu>
              ))}
              <FilterMenu label="More" chosen={IN_MORE.flatMap((id) => picked[id] ?? [])}>
                {IN_MORE.map((id) => (
                  <DropdownMenuGroup key={id}>
                    <DropdownMenuLabel>{label(id)}</DropdownMenuLabel>
                    {options(id)}
                  </DropdownMenuGroup>
                ))}
              </FilterMenu>
            </div>
            <SortMenu
              value={sort}
              onChange={(next) => {
                choose(next);
                setLimit(STEP);
              }}
            />
          </div>
        }
      />
      {found.length === 0 && <p className="text-sm text-fd-muted-foreground">Nothing matches. Remove a word or a filter.</p>}
      <Masonry>
        {found.slice(0, limit).map((e) => (
          <div key={e.key} className="min-w-0">
            {e.node()}
          </div>
        ))}
      </Masonry>
      <LoadMore left={found.length - limit} onMore={() => setLimit((n) => n + STEP)} />
    </div>
  );
}
