'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import campaigns from '@/lib/campaigns.json';
import { LoadMore } from './load-more';
import { Masonry } from './masonry';
import { BrandAccounts, PostCard, postsOf, ShortCard, shortsOf } from './social-posts';
import { Card, picturesBy } from './visual-library';
import { VideoCard, videosBy } from './visual-videos';
import { filmsOf, picturesOf, TypeFilter, useType } from './campaign-filter';

function sourceLabel(page: string) {
  if (page.includes('prtimes.')) return 'Read the press release (Japanese)';
  if (page.includes('buly1803.com')) return 'See it on the brand’s site (French)';
  return 'Read the source page';
}

/** Releases added each time the end of the page comes near. */
const STEP = 6;

/** One brand's releases, newest first. */
export function Campaigns({ brand }: { brand: string }) {
  const [type, setType] = useType();
  const [limit, setLimit] = useState(STEP);
  const releases = campaigns
    .filter((c) => c.slug === brand)
    .map((c) => ({ ...c, shown: picturesOf(c, type), films: filmsOf(c, type) }))
    .filter((c) => !type || c.shown.length || c.films.videos.length || c.films.shorts.length);

  // A link to one release builds the page down to it, then goes there.
  const [target, setTarget] = useState('');
  useEffect(() => {
    const id = window.location.hash.slice(1);
    const at = campaigns.filter((c) => c.slug === brand).findIndex((c) => c.id === id);
    if (at < 0) return;
    setLimit((n) => Math.max(n, at + STEP));
    setTarget(id);
  }, [brand]);
  useEffect(() => {
    if (target) document.getElementById(target)?.scrollIntoView();
  }, [target]);

  return (
    <div className="not-prose my-4 space-y-10">
      <TypeFilter
        value={type}
        onChange={(t) => {
          setType(t);
          setLimit(STEP);
        }}
        results={`${releases.length} release${releases.length === 1 ? '' : 's'}`} />
      <BrandAccounts brand={brand} />
      {releases.length === 0 && <p className="text-sm text-fd-muted-foreground">Nothing of this type for this brand.</p>}
      {releases.slice(0, limit).map((c) => (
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
          <div className="mt-4">
            <Masonry>
              {picturesBy(c.shown).map((item) => (
                <Card key={item.id} item={item} link={false} natural />
              ))}
              {videosBy(c.films.videos).map((v) => (
                <VideoCard key={v.yt} v={v} link={false} />
              ))}
              {shortsOf(brand, c.id, c.films.shorts).map((s) => (
                <ShortCard key={s.yt} s={s} />
              ))}
              {/* Social posts have no type, so they only show when nothing narrower than "films" is picked. */}
              {(!type || type === 'film') && postsOf(brand, c.id).map((p) => <PostCard key={p.post} p={p} />)}
            </Masonry>
          </div>
        </section>
      ))}
      <LoadMore left={releases.length - limit} onMore={() => setLimit((n) => n + STEP)} />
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
