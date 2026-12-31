'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import campaigns from '@/lib/campaigns.json';
import library from '@/lib/visual-library.json';
import videos from '@/lib/visual-videos.json';
import { filmsOf, picturesOf, TypeFilter, useType, type TypeId } from './campaign-filter';
import { LetterRail } from './letter-rail';
import { Card } from './ui/card';

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** Pictures kept outside the library, put first on a brand's cover. */
const OWN: Record<string, string[]> = {
  guerlain: ['/images/guerlain/black/still-04.jpg', '/images/guerlain/black/still-01.jpg'],
};

const picture = new Map(library.map((d) => [d.n, `${BASE}/images/library/${d.id}.jxl`]));

// Films that are files on a brand's own site carry their own still.
const posters = new Map((videos as { yt: string; poster?: string }[]).map((v) => [v.yt, v.poster]));

/** Up to four pictures: one from each release first, newest first, then the rest. */
function cover(slug: string, type: TypeId) {
  const releases = campaigns.filter((c) => c.slug === slug);
  const each = releases.map((c) => picturesOf(c, type));
  const numbers = [...each.flatMap((p) => p.slice(0, 1)), ...each.flatMap((p) => p.slice(1))];
  const own = type ? [] : (OWN[slug] ?? []);
  const shots = [...own.map((p) => BASE + p), ...numbers.map((n) => picture.get(n))].filter((s): s is string => Boolean(s));
  if (shots.length) return shots.slice(0, 4);
  // Films only: use a frame from each.
  return releases
    .flatMap((c) => {
      const films = filmsOf(c, type);
      return [...films.videos, ...films.shorts];
    })
    .slice(0, 4)
    .map((id) => posters.get(id) ?? `https://i.ytimg.com/vi/${id}/hqdefault.jpg`);
}

const count = (n: number, word: string) => (n ? `${n} ${word}${n > 1 ? 's' : ''}` : null);
const names = [...new Map(campaigns.map((c) => [c.slug, c.brand]))].sort((a, b) => a[1].localeCompare(b[1], 'en'));

/** The brands that have something of the chosen type. */
function brandsFor(type: TypeId) {
  return names.flatMap(([slug, name]) => {
    const films = (c: (typeof campaigns)[number]) => {
      const f = filmsOf(c, type);
      return f.videos.length + f.shorts.length;
    };
    const releases = campaigns.filter((c) => c.slug === slug && (!type || picturesOf(c, type).length || films(c)));
    if (!releases.length) return [];
    return [{
      slug,
      name,
      letter: name[0].toUpperCase(),
      releases: releases.length,
      pictures: releases.reduce((sum, c) => sum + picturesOf(c, type).length, 0),
      films: releases.reduce((sum, c) => sum + films(c), 0),
      shots: cover(slug, type),
    }];
  });
}

/** One card per brand, its cover made from the pictures inside. */
export function BrandCards() {
  const [type, setType] = useType();
  const brands = useMemo(() => brandsFor(type), [type]);
  const letters = [...new Set(brands.map((b) => b.letter))];
  const jump = (letter: string) => document.getElementById(`brands-${letter}`)?.scrollIntoView({ block: 'start' });

  return (
    <div className="not-prose my-6 max-sm:pr-5">
      <div className="mb-3">
        <TypeFilter value={type} onChange={setType} results={`${brands.length} brands`} />
      </div>
      <LetterRail letters={letters} onPick={jump} />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {brands.map((b, i) => (
          <Link key={b.slug} prefetch={false} id={brands[i - 1]?.letter === b.letter ? undefined : `brands-${b.letter}`} href={`/reference/campaigns/${b.slug}${type ? `?type=${type}` : ''}`} className="scroll-mt-24 group block min-w-0">
            <Card className="h-full gap-0 py-0 transition-shadow group-hover:ring-foreground/40">
            {/* One picture fills the cover, two sit side by side, three put the first one large. */}
            <div className={`grid aspect-[4/3] gap-px bg-fd-border ${b.shots.length > 1 ? 'grid-cols-2' : ''} ${b.shots.length > 2 ? 'grid-rows-2' : 'grid-rows-1'}`}>
              {b.shots.length === 0 && <span className="flex items-center justify-center bg-fd-muted text-[11px] text-fd-muted-foreground">No pictures yet</span>}
              {b.shots.map((src, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={src} src={src} alt="" loading="lazy" decoding="async" className={`h-full min-h-0 w-full bg-white object-cover ${b.shots.length === 3 && i === 0 ? 'row-span-2' : ''}`} />
              ))}
            </div>
            <div className="px-3 py-2">
              <div className="truncate text-sm font-semibold text-fd-foreground">{b.name}</div>
              <div className="text-[11px] leading-snug text-fd-muted-foreground">
                {[count(b.releases, 'release'), count(b.pictures, 'picture'), count(b.films, 'film')].filter(Boolean).join(' · ')}
              </div>
            </div>
            </Card>
          </Link>
        ))}
      </div>
      <p className="mt-3 text-[11px] text-fd-muted-foreground">
        Covers © the brand named on each card, taken from the releases and pages linked inside it.
      </p>
    </div>
  );
}
