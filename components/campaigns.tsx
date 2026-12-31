'use client';

import Link from 'next/link';
import campaigns from '@/lib/campaigns.json';
import { BrandAccounts, CampaignPosts, CampaignShorts } from './social-posts';
import { Shots } from './visual-library';
import { VideoShots } from './visual-videos';
import { filmsOf, picturesOf, TypeFilter, useType } from './campaign-filter';

function sourceLabel(page: string) {
  if (page.includes('prtimes.')) return 'Read the press release (Japanese)';
  if (page.includes('buly1803.com')) return 'See it on the brand’s site (French)';
  return 'Read the source page';
}

/** One brand's releases, newest first. */
export function Campaigns({ brand }: { brand: string }) {
  const [type, setType] = useType();
  const releases = campaigns
    .filter((c) => c.slug === brand)
    .map((c) => ({ ...c, shown: picturesOf(c, type), films: filmsOf(c, type) }))
    .filter((c) => !type || c.shown.length || c.films.videos.length || c.films.shorts.length);

  return (
    <div className="not-prose space-y-10">
      <TypeFilter value={type} onChange={setType} results={`${releases.length} release${releases.length === 1 ? '' : 's'}`} />
      <BrandAccounts brand={brand} />
      {releases.length === 0 && <p className="text-sm text-fd-muted-foreground">Nothing of this type for this brand.</p>}
      {releases.map((c) => (
        <section key={c.id} id={c.id} className="scroll-mt-20 [contain-intrinsic-size:auto_600px] [content-visibility:auto]">
          <p className="text-xs text-fd-muted-foreground">
            {c.type} · {c.date}
          </p>
          <h2 className="text-lg font-semibold">{c.name}</h2>
          <p className="mt-1">{c.idea}</p>
          <p className="mt-1 text-sm">
            <a href={c.page} target="_blank" rel="noreferrer" className="underline">
              {sourceLabel(c.page)}
            </a>
          </p>
          {c.shown.length > 0 && <Shots n={c.shown} link={false} />}
          {c.films.videos.length > 0 && <VideoShots ids={c.films.videos} link={false} />}
          <CampaignShorts brand={brand} campaign={c.id} only={c.films.shorts} />
          {/* Social posts have no type, so they only show when nothing narrower than "films" is picked. */}
          {(!type || type === 'film') && <CampaignPosts brand={brand} campaign={c.id} />}
        </section>
      ))}
    </div>
  );
}

/** Short line under a picture or film: what it was made for, linking to the campaign. */
export function CampaignNote({ page, full }: { page: string; full?: boolean }) {
  const c = campaigns.find((x) => x.page === page);
  if (!c) return null;
  return (
    <span className="block">
      <Link prefetch={false} href={`/reference/campaigns/${c.slug}#${c.id}`} className="font-medium text-fd-foreground underline">
        {c.name}
      </Link>
      {full && <span className="block">{c.idea}</span>}
    </span>
  );
}
