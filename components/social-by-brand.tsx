'use client';

import { useDeferredValue, useEffect, useMemo, useState } from 'react';
import library from '@/lib/visual-library.json';
import videos from '@/lib/visual-videos.json';
import shorts from '@/lib/campaign-shorts.json';
import posts from '@/lib/social-posts.json';
import campaigns from '@/lib/campaigns.json';
import language from '@/lib/social-language.json';
import socialTags from '@/lib/social-tags.json';
import socialSlides from '@/lib/social-slides.json';
import { PostSlides } from './post-slides';
import LibrarySearch, { fold, matches, type Picked } from './library-search';
import { Button } from './ui/button';
import { BrandAccounts, PostCard, ShortCard } from './social-posts';
import { Masonry } from './masonry';
import { Card, shapeOf } from './visual-library';
import { VideoCard, shapeOfVideo } from './visual-videos';

const STEP = 24;
const names = new Map(campaigns.map((c) => [c.slug, c.brand]));
const slugs = new Map(campaigns.map((c) => [c.brand, c.slug]));

/** `post` groups the slides of one post; `frame` forces one shape on all of them, `shape` is its own. */
type Entry = { key: string; post: string; brand: string; date: string; made: string; move: string; format: string[]; shape: number; node: (frame?: number) => React.ReactNode };

/** The order of the slides in each carousel, as posted. */
const slideOrder = new Map(Object.values(socialSlides as Record<string, string[]>).flatMap((keys) => keys.map((key, i) => [key, i] as const)));

/** By picture id or video id: how it was made, what it does, its formats. */
const tagged = socialTags as unknown as Record<string, [string, string, string[]] | undefined>;
const sorted = (key: string) => {
  const [made = '', move = '', format = []] = tagged[key] ?? [];
  return { made, move, format };
};

/** Vertical films are sorted from the film type they already carry. */
const BY_FILM_TYPE: Record<string, [string, string]> = {
  'Tutorial': ['Made for the feed', 'How-to & talk'],
  'Interview & talk': ['Made for the feed', 'How-to & talk'],
  'Behind the scenes': ['Made for the feed', 'Making of'],
  'Show & event': ['Event coverage', 'Place & world'],
  'Product film': ['Campaign asset', 'Product hero'],
  'Campaign film': ['Campaign asset', 'Film & story'],
};

/** What brands published on social media: tagged pictures and videos, vertical films and posts. Newest first. */
const entries: Entry[] = [
  ...library
    .filter((d) => d.tags.includes('Social'))
    .map((d) => ({ key: d.id, post: d.page, brand: d.brand, date: d.date, ...sorted(d.id), shape: shapeOf(d.id), node: (frame?: number) => <Card item={d} natural frame={frame} /> })),
  ...videos
    .filter((v) => v.tags.includes('Social'))
    .map((v) => ({ key: v.yt, post: v.page, brand: v.brand, date: v.date, ...sorted(v.yt), shape: shapeOfVideo(v), node: (frame?: number) => <VideoCard v={v} frame={frame} /> })),
  // A short's campaign id starts with the release date.
  ...shorts.map((s) => {
    const [made = '', move = ''] = BY_FILM_TYPE[s.tags[0]] ?? [];
    return { key: s.yt, post: s.yt, brand: names.get(s.brand) ?? s.channel, date: s.campaign.slice(0, 10), made, move, format: ['Vertical film'], shape: 9 / 16, node: () => <ShortCard s={s} /> };
  }),
  ...posts.map((p) => ({ key: p.post, post: p.post, brand: names.get(p.brand) ?? p.account, date: p.date, made: '', move: '', format: ['TikTok or X post'], shape: 1, node: () => <PostCard p={p} /> })),
].sort((a, b) => b.date.localeCompare(a.date));

/** Entries of one post together, in slide order; posts stay newest first. */
function byPost(list: Entry[]) {
  const posts = new Map<string, Entry[]>();
  for (const e of list) posts.set(e.post, [...(posts.get(e.post) ?? []), e]);
  return [...posts.values()].map((p) => p.sort((a, b) => (slideOrder.get(a.key) ?? 0) - (slideOrder.get(b.key) ?? 0)));
}

function Sorting({ e }: { e: Entry }) {
  return e.move ? (
    <p className="mt-0.5 text-xs font-medium">
      {e.move} · <span className="text-fd-muted-foreground">{e.made}</span>
    </p>
  ) : null;
}

/** One post: a single picture or video, or its slides. The sorting follows the slide shown. */
function Post({ slides }: { slides: Entry[] }) {
  const [at, setAt] = useState(0);
  const current = slides[at] ?? slides[0];
  return (
    <div className="min-w-0">
      {slides.length === 1 ? (
        current.node()
      ) : (
        <PostSlides shape={slides[0].shape} slides={slides.map((s) => ({ key: s.key, node: s.node(slides[0].shape) }))} onSlide={setAt} />
      )}
      <Sorting e={current} />
    </div>
  );
}

const groups = [
  { id: 'made', label: 'Made as', options: language.made.map((m) => m.name) },
  { id: 'move', label: 'What it does', options: language.moves.map((m) => m.name) },
  { id: 'format', label: 'Format', options: ['Single post', 'Carousel', 'Video under 8 s', 'Video 8 to 30 s', 'Video over 30 s', 'Words on screen', 'Vertical film', 'TikTok or X post'] },
  { id: 'brand', label: 'Brand', options: [...new Set(entries.map((e) => e.brand))].sort((a, b) => a.localeCompare(b, 'en')) },
];

const searchable = entries.map((e) => {
  const values: Record<string, string[]> = { made: [e.made], move: [e.move], format: e.format, brand: [e.brand] };
  return { ...e, values, text: fold([...Object.values(values).flat(), e.date.slice(0, 4)].join(' | ')) };
});

/** The names kept in the address, so a selection can be shared. */
const IN_ADDRESS = ['made', 'move', 'format', 'brand'];

export function SocialByBrand() {
  const [picked, setPicked] = useState<Picked>({});
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(STEP);
  const asked = useDeferredValue(query);

  useEffect(() => {
    const url = new URLSearchParams(window.location.search);
    const found: Picked = {};
    for (const id of IN_ADDRESS) {
      const value = url.get(id);
      const group = groups.find((g) => g.id === id)!;
      const option = group.options.find((o) => o === value || (id === 'brand' && slugs.get(o) === value));
      if (option) found[id] = [option];
    }
    setPicked(found);
  }, []);

  const change = (next: Picked, typed: string) => {
    setPicked(next);
    setQuery(typed);
    setLimit(STEP);
    const url = new URL(window.location.href);
    for (const id of IN_ADDRESS) {
      const [value, more] = next[id] ?? [];
      if (value && !more) url.searchParams.set(id, id === 'brand' ? (slugs.get(value) ?? value) : value);
      else url.searchParams.delete(id);
    }
    window.history.replaceState(null, '', url);
  };

  const toggle = (id: string, value: string) => {
    const now = picked[id] ?? [];
    change({ ...picked, [id]: now.includes(value) ? now.filter((x) => x !== value) : [...now, value] }, query);
  };

  const found = useMemo(() => searchable.filter((e) => matches(e, picked, asked)), [picked, asked]);
  const posts = useMemo(() => byPost(found), [found]);
  const brand = picked.brand?.length === 1 ? picked.brand[0] : '';

  /** The make-up of what is shown, as buttons that narrow it. */
  const mix = (id: 'made' | 'move', label: string, items: { name: string; what: string }[]) => (
    <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={label}>
      <span className="w-full text-xs font-semibold text-fd-muted-foreground">{label}</span>
      {items.map((m) => {
        const n = found.filter((e) => e[id] === m.name).length;
        const on = picked[id]?.includes(m.name) ?? false;
        if (!n && !on) return null;
        return (
          <Button key={m.name} size="sm" variant={on ? 'default' : 'outline'} aria-pressed={on} title={m.what} onClick={() => toggle(id, m.name)}>
            {m.name} <span className="tabular-nums opacity-60">{Math.round((100 * n) / (found.length || 1))}%</span>
          </Button>
        );
      })}
    </div>
  );

  const meanings = [...language.made, ...language.moves].filter((m) => [...(picked.made ?? []), ...(picked.move ?? [])].includes(m.name));

  return (
    <div className="not-prose my-6 space-y-3">
      <LibrarySearch
        groups={groups}
        entries={searchable}
        picked={picked}
        query={query}
        onChange={change}
        results={`${posts.length} posts · ${found.length} of ${entries.length} pictures and videos`}
        placeholder="making of guerlain, carousel…"
        label="Search social posts"
      />
      {mix('made', 'Made as', language.made)}
      {mix('move', 'What it does', language.moves)}
      {meanings.map((m) => (
        <p key={m.name} className="text-sm">
          <strong>{m.name}.</strong> {m.what}
        </p>
      ))}
      {brand && <BrandAccounts brand={slugs.get(brand) ?? ''} />}
      {found.length === 0 && <p className="text-sm text-fd-muted-foreground">Nothing matches. Remove a word or a filter.</p>}
      <Masonry>
        {posts.slice(0, limit).map((slides) => (
          // A new search starts each post at its first slide again.
          <Post key={slides.map((s) => s.key).join()} slides={slides} />
        ))}
      </Masonry>
      {posts.length > limit && (
        <Button variant="outline" className="min-h-11 w-full" onClick={() => setLimit((n) => n + STEP)}>
          Show more ({posts.length - limit} left)
        </Button>
      )}
    </div>
  );
}

/** The vocabulary: each thing a post can do, with three examples. */
export function SocialWords() {
  return (
    <div className="not-prose my-4 space-y-6">
      {language.moves.map((m) => (
        <section key={m.name}>
          <p className="text-sm">
            <strong>{m.name}.</strong> {m.what}{' '}
            <a href={`?move=${encodeURIComponent(m.name)}`} className="underline">
              See all {entries.filter((e) => e.move === m.name).length}
            </a>
          </p>
          <div className="mt-2 grid grid-cols-3 items-start gap-2">
            {m.examples.map((key) => (
              <div key={key} className="min-w-0">
                {entries.find((e) => e.key === key)?.node()}
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
