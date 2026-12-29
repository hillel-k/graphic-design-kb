import Link from 'next/link';
import campaigns from '@/lib/campaigns.json';
import library from '@/lib/visual-library.json';
import videos from '@/lib/visual-videos.json';

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** Pictures kept outside the library, put first on a brand's cover. */
const OWN: Record<string, string[]> = {
  guerlain: ['/images/guerlain/black/still-04.jpg', '/images/guerlain/black/still-01.jpg'],
};

const picture = new Map(library.map((d) => [d.n, `${BASE}/images/library/${d.id}.jxl`]));

/** Up to four pictures: one from each release first, newest first, then the rest. */
function cover(slug: string) {
  const releases = campaigns.filter((c) => c.slug === slug);
  const numbers = [...releases.flatMap((c) => c.pics.slice(0, 1)), ...releases.flatMap((c) => c.pics.slice(1))];
  const shots = [...(OWN[slug] ?? []).map((p) => BASE + p), ...numbers.map((n) => picture.get(n))].filter((s): s is string => Boolean(s));
  if (shots.length) return shots.slice(0, 4);
  // A brand with films only: use a frame from each.
  return releases
    .flatMap((c) => c.videos)
    .filter((id) => videos.some((v) => v.yt === id))
    .slice(0, 4)
    .map((id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`);
}

const brands = [...new Map(campaigns.map((c) => [c.slug, c.brand]))]
  .map(([slug, name]) => {
    const releases = campaigns.filter((c) => c.slug === slug);
    return {
      slug,
      name,
      releases: releases.length,
      pictures: releases.reduce((sum, c) => sum + c.pics.length, 0),
      films: releases.reduce((sum, c) => sum + c.videos.length, 0),
      shots: cover(slug),
    };
  })
  .sort((a, b) => a.name.localeCompare(b.name, 'en'));

const count = (n: number, word: string) => (n ? `${n} ${word}${n > 1 ? 's' : ''}` : null);

/** One card per brand, its cover made from the pictures inside. */
export function BrandCards() {
  return (
    <div className="not-prose my-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {brands.map((b) => (
          <Link key={b.slug} href={`/reference/campaigns/${b.slug}`} className="group min-w-0 overflow-hidden rounded-xl border border-fd-border bg-fd-card transition-colors hover:border-fd-foreground/40">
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
          </Link>
        ))}
      </div>
      <p className="mt-3 text-[11px] text-fd-muted-foreground">
        Covers © the brand named on each card, taken from the releases and pages linked inside it.
      </p>
    </div>
  );
}
