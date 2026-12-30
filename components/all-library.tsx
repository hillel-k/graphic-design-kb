'use client';

import { useState } from 'react';
import campaigns from '@/lib/campaigns.json';
import shorts from '@/lib/campaign-shorts.json';
import pictures from '@/lib/visual-library.json';
import posts from '@/lib/social-posts.json';
import videos from '@/lib/visual-videos.json';
import { Choice, Pick } from './controls';
import { FilterGroup, FilterSheet } from './filter-sheet';
import { PostCard, ShortCard } from './social-posts';
import { Card } from './visual-library';
import { VideoCard } from './visual-videos';

const STEP = 24;
const brandName = new Map(campaigns.map((c) => [c.slug, c.brand]));
const tags = [...new Set(pictures.flatMap((d) => d.tags))].sort();

type Entry = { key: string; kind: 'picture' | 'film'; brand: string; date: string; tags: string[]; node: () => React.ReactNode };

/** Every picture and film kept in the data files, newest first. */
const entries: Entry[] = [
  ...pictures.map((d) => ({ key: d.id, kind: 'picture' as const, brand: d.brand, date: d.date, tags: d.tags, node: () => <Card item={d} /> })),
  ...videos.map((v) => ({ key: v.yt, kind: 'film' as const, brand: v.brand, date: v.date, tags: [], node: () => <VideoCard v={v} /> })),
  // A short's campaign id starts with the release date.
  ...shorts.map((s) => ({ key: s.yt, kind: 'film' as const, brand: brandName.get(s.brand) ?? s.channel, date: s.campaign.slice(0, 10), tags: [], node: () => <ShortCard s={s} /> })),
  ...posts.map((p) => ({ key: p.post, kind: 'film' as const, brand: brandName.get(p.brand) ?? p.account, date: p.date, tags: [], node: () => <PostCard p={p} /> })),
].sort((a, b) => b.date.localeCompare(a.date));

const brands = [...new Set(entries.map((e) => e.brand))].sort((a, b) => a.localeCompare(b, 'en'));
const years = [...new Set(entries.map((e) => e.date.slice(0, 4)))].sort().reverse();

export function AllLibrary() {
  const [kind, setKind] = useState<'' | Entry['kind']>('');
  const [tag, setTag] = useState('');
  const [brand, setBrand] = useState('');
  const [year, setYear] = useState('');
  const [limit, setLimit] = useState(STEP);
  /** Any change of filter starts the list again from the top. */
  const set = <T,>(setter: (v: T) => void) => (v: T) => {
    setter(v);
    setLimit(STEP);
  };

  const found = entries.filter(
    (e) => (!kind || e.kind === kind) && (!tag || e.tags.includes(tag)) && (!brand || e.brand === brand) && (!year || e.date.startsWith(year)),
  );

  const active = [
    { label: kind === 'film' ? 'Films' : kind && 'Pictures', clear: () => set(setKind)('') },
    { label: tag, clear: () => set(setTag)('') },
    { label: brand, clear: () => set(setBrand)('') },
    { label: year, clear: () => set(setYear)('') },
  ].filter((a) => a.label);
  const reset = () => {
    setKind('');
    setTag('');
    setBrand('');
    set(setYear)('');
  };

  return (
    <div className="not-prose space-y-3">
      <FilterSheet active={active} results={`${found.length} of ${entries.length}`} onReset={reset}>
        <FilterGroup label="Show">
          <Choice aria-label="Pictures or films" options={[['', 'Everything'], ['picture', 'Pictures'], ['film', 'Films']] as const} value={kind} onChange={set((k: '' | Entry['kind']) => { setKind(k); if (k === 'film') setTag(''); })} />
        </FilterGroup>
        {kind !== 'film' && (
          <FilterGroup label="Type of picture (films are not sorted)">
            <Choice wrap aria-label="Type of picture" options={[['', 'All types'] as const, ...tags.map((t) => [t, t] as const)]} value={tag} onChange={set(setTag)} />
          </FilterGroup>
        )}
        <FilterGroup label="Brand and year">
          <div className="flex flex-wrap gap-2">
            <Pick aria-label="Brand" all="All brands" options={brands} value={brand} onChange={set(setBrand)} />
            <Pick aria-label="Year" all="All years" options={years} value={year} onChange={set(setYear)} />
          </div>
        </FilterGroup>
      </FilterSheet>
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
