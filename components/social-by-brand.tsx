'use client';

import { useEffect, useState } from 'react';
import library from '@/lib/visual-library.json';
import videos from '@/lib/visual-videos.json';
import shorts from '@/lib/campaign-shorts.json';
import posts from '@/lib/social-posts.json';
import campaigns from '@/lib/campaigns.json';
import { Button } from './ui/button';
import { BrandAccounts, PostCard, ShortCard } from './social-posts';
import { Card } from './visual-library';
import { VideoCard } from './visual-videos';

const STEP = 24;
const names = new Map(campaigns.map((c) => [c.slug, c.brand]));
const slugs = new Map(campaigns.map((c) => [c.brand, c.slug]));

type Kind = 'Pictures' | 'Videos';
type Entry = { key: string; brand: string; date: string; kind: Kind; node: () => React.ReactNode };

/** What brands published on social media: tagged pictures and videos, vertical films and posts. Newest first. */
const entries: Entry[] = [
  ...library
    .filter((d) => d.tags.includes('Social'))
    .map((d) => ({ key: d.id, brand: d.brand, date: d.date, kind: 'Pictures' as const, node: () => <Card item={d} /> })),
  ...videos
    .filter((v) => v.tags.includes('Social'))
    .map((v) => ({ key: v.yt, brand: v.brand, date: v.date, kind: 'Videos' as const, node: () => <VideoCard v={v} /> })),
  // A short's campaign id starts with the release date.
  ...shorts.map((s) => ({ key: s.yt, brand: names.get(s.brand) ?? s.channel, date: s.campaign.slice(0, 10), kind: 'Videos' as const, node: () => <ShortCard s={s} /> })),
  ...posts.map((p) => ({ key: p.post, brand: names.get(p.brand) ?? p.account, date: p.date, kind: 'Videos' as const, node: () => <PostCard p={p} /> })),
].sort((a, b) => b.date.localeCompare(a.date));

/** Brands with the most first. */
const brands = [...new Set(entries.map((e) => e.brand))]
  .map((name) => ({ name, count: entries.filter((e) => e.brand === name).length }))
  .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'en'));

export function SocialByBrand() {
  const [brand, setBrand] = useState(brands[0]?.name ?? '');
  const [kind, setKind] = useState<Kind | ''>('');
  const [limit, setLimit] = useState(STEP);

  // ?brand= keeps a chosen brand in the address, so it can be shared.
  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).get('brand');
    const found = brands.find((b) => slugs.get(b.name) === asked);
    if (found) setBrand(found.name);
  }, []);

  const pick = (name: string) => {
    setBrand(name);
    setKind('');
    setLimit(STEP);
    const url = new URL(window.location.href);
    url.searchParams.set('brand', slugs.get(name) ?? '');
    window.history.replaceState(null, '', url);
  };

  const own = entries.filter((e) => e.brand === brand);
  const shown = own.filter((e) => !kind || e.kind === kind);
  const count = (k: Kind) => own.filter((e) => e.kind === k).length;

  return (
    <div className="not-prose my-6 space-y-4">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Brand">
        {brands.map((b) => (
          <Button key={b.name} size="sm" variant={b.name === brand ? 'default' : 'outline'} aria-pressed={b.name === brand} onClick={() => pick(b.name)}>
            {b.name} <span className="opacity-60">{b.count}</span>
          </Button>
        ))}
      </div>
      <BrandAccounts brand={slugs.get(brand) ?? ''} />
      {count('Pictures') > 0 && count('Videos') > 0 && (
        <div className="flex gap-2" role="group" aria-label="Kind">
          {(['', 'Pictures', 'Videos'] as const).map((k) => (
            <Button
              key={k}
              size="sm"
              variant={k === kind ? 'secondary' : 'ghost'}
              aria-pressed={k === kind}
              onClick={() => {
                setKind(k);
                setLimit(STEP);
              }}
            >
              {k ? `${k} ${count(k)}` : 'All'}
            </Button>
          ))}
        </div>
      )}
      <div className="grid grid-cols-2 items-start gap-3 sm:grid-cols-3">
        {shown.slice(0, limit).map((e) => (
          <div key={e.key} className="min-w-0">
            {e.node()}
          </div>
        ))}
      </div>
      {shown.length > limit && (
        <Button variant="outline" className="min-h-11 w-full" onClick={() => setLimit((n) => n + STEP)}>
          Show more ({shown.length - limit} left)
        </Button>
      )}
    </div>
  );
}
