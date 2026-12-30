'use client';

import { useState } from 'react';
import posts from '@/lib/social-posts.json';
import shorts from '@/lib/campaign-shorts.json';
import accounts from '@/lib/social-accounts.json';

type Post = (typeof posts)[number];

const embed = (p: Post) =>
  p.platform === 'TikTok'
    ? `https://www.tiktok.com/embed/v2/${p.post}`
    : `https://platform.twitter.com/embed/Tweet.html?id=${p.post}`;

/** One social post. Nothing loads from the platform until tapped. */
export function PostCard({ p }: { p: Post }) {
  const [open, setOpen] = useState(false);
  return (
    <figure className="m-0 mt-4 max-w-sm">
      {open ? (
        <iframe
          className="h-[600px] w-full rounded-lg border border-fd-border bg-white"
          src={embed(p)}
          title={`${p.platform} post by @${p.account}`}
          allow="encrypted-media; fullscreen"
        />
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="w-full rounded-lg border border-fd-border bg-fd-card px-4 py-6 text-sm"
        >
          ▶ Show the {p.platform} post by @{p.account}
        </button>
      )}
      <figcaption className="mt-1 text-xs text-fd-muted-foreground">
        {p.date} ·{' '}
        <a href={p.url} target="_blank" rel="noreferrer" className="underline">
          open in {p.platform}
        </a>
      </figcaption>
    </figure>
  );
}

type Short = (typeof shorts)[number];

/** One vertical film from the brand's YouTube channel. Plays when tapped. */
export function ShortCard({ s }: { s: Short }) {
  const [playing, setPlaying] = useState(false);
  return (
    <figure className="m-0 min-w-0">
      {playing ? (
        <iframe
          className="aspect-[9/16] w-full rounded-lg border border-fd-border"
          src={`https://www.youtube-nocookie.com/embed/${s.yt}?autoplay=1&playsinline=1`}
          title={s.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play ${s.title}`}
          className="relative block w-full overflow-hidden rounded-lg border border-fd-border"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://i.ytimg.com/vi/${s.yt}/oardefault.jpg`}
            onLoad={(e) => {
              // YouTube answers a missing vertical thumbnail with a 120 px grey placeholder, not an error.
              const img = e.currentTarget;
              if (img.naturalWidth <= 120) img.src = `https://i.ytimg.com/vi/${s.yt}/hqdefault.jpg`;
            }}
            alt=""
            loading="lazy"
            className="aspect-[9/16] w-full bg-zinc-900 object-cover"
          />
          <span className="absolute inset-0 m-auto h-fit w-fit rounded-full bg-zinc-950/75 px-4 py-2 text-sm text-white">
            ▶ Play
          </span>
        </button>
      )}
      <figcaption className="mt-1 text-xs text-fd-muted-foreground">
        © {s.channel} · {s.title}
      </figcaption>
    </figure>
  );
}

export function CampaignShorts({ brand, campaign, only }: { brand: string; campaign: string; only?: string[] }) {
  const list = shorts.filter((s) => s.brand === brand && s.campaign === campaign && (!only || only.includes(s.yt)));
  if (!list.length) return null;
  return (
    <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
      {list.map((s) => (
        <ShortCard key={s.yt} s={s} />
      ))}
    </div>
  );
}

export function CampaignPosts({ brand, campaign }: { brand: string; campaign: string }) {
  return posts
    .filter((p) => p.brand === brand && p.campaign === campaign)
    .map((p) => <PostCard key={p.post} p={p} />);
}

export function BrandAccounts({ brand }: { brand: string }) {
  const list = (accounts as Record<string, { url: string; label: string }[]>)[brand];
  if (!list) return null;
  return (
    <p className="text-sm">
      Official accounts:{' '}
      {list.map((a) => (
        <a key={a.url} href={a.url} target="_blank" rel="noreferrer" className="me-3 inline-block underline">
          {a.label}
        </a>
      ))}
    </p>
  );
}
