'use client';

import { useState } from 'react';
import posts from '@/lib/social-posts.json';
import accounts from '@/lib/social-accounts.json';

type Post = (typeof posts)[number];

const embed = (p: Post) =>
  p.platform === 'TikTok'
    ? `https://www.tiktok.com/embed/v2/${p.post}`
    : `https://platform.twitter.com/embed/Tweet.html?id=${p.post}`;

/** One social post. Nothing loads from the platform until tapped. */
function PostCard({ p }: { p: Post }) {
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
