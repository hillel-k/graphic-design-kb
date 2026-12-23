'use client';

import Link from 'next/link';
import campaigns from '@/lib/campaigns.json';
import { BrandAccounts, CampaignPosts, CampaignShorts } from './social-posts';
import { Shots } from './visual-library';
import { VideoShots } from './visual-videos';

function sourceLabel(page: string) {
  if (page.includes('prtimes.')) return 'Read the press release (Japanese)';
  if (page.includes('buly1803.com')) return 'See it on the brand’s site (French)';
  return 'Read the source page';
}

/** One brand's releases, newest first. */
export function Campaigns({ brand }: { brand: string }) {
  return (
    <div className="not-prose space-y-10">
      <BrandAccounts brand={brand} />
      {campaigns
        .filter((c) => c.slug === brand)
        .map((c) => (
          <section key={c.id} id={c.id} className="scroll-mt-20">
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
            {c.pics.length > 0 && <Shots n={c.pics} link={false} />}
            {c.videos.length > 0 && <VideoShots ids={c.videos} link={false} />}
            <CampaignShorts brand={brand} campaign={c.id} />
            <CampaignPosts brand={brand} campaign={c.id} />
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
      <Link href={`/reference/campaigns/${c.slug}#${c.id}`} className="font-medium text-fd-foreground underline">
        {c.name}
      </Link>
      {full && <span className="block">{c.idea}</span>}
    </span>
  );
}
