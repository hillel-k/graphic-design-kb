'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import library from '@/lib/visual-library.json';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
type Picture = (typeof library)[number];

const VISUAL = [
  { href: '/reference/library', title: 'Library', text: 'Search every picture and film' },
  { href: '/reference/campaigns', title: 'Campaigns', text: 'Releases and their ideas, by brand' },
  { href: '/reference/social', title: 'Social', text: 'What brands post, by brand' },
  { href: '/reference/campaign-lexicon', title: 'Visual lexicon', text: 'What each kind of visual is called, EN / FR' },
];

const GROUPS = [
  {
    title: 'Look up',
    links: [
      ['/reference/glossary', 'Glossary', 'English and French terms'],
      ['/reference/books', 'Books', 'What to read, by domain'],
      ['/reference/cgi-beauty-artists', 'CGI artists', 'Portfolios to study'],
      ['/reference/curated-references', 'Online references', 'Print, colour and packaging'],
      ['/reference/domain-map', 'Domain map', 'What is covered and what is missing'],
    ],
  },
  {
    title: 'Check your work',
    links: [
      ['/reference/checklists/pre-render-visual-audit', 'Before render', 'Visual audit'],
      ['/reference/checklists/pre-export-packaging', 'Before export: packaging', 'Cosmetics packaging and labels'],
      ['/reference/checklists/pre-export-brochure', 'Before export: brochure', 'Brochures and catalogues'],
      ['/reference/checklists/measurement-aids', 'Measuring tools', 'Squint, clipping, detail and saliency'],
    ],
  },
];

/** Four pictures for each card, each from a different brand, none used twice. */
function draw(cards: number): Picture[][] {
  const pool = [...library];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const brands = new Set<string>();
  const one = pool.filter((p) => !brands.has(p.brand) && brands.add(p.brand));
  const covers = Array.from({ length: cards }, (_, k) => one.slice(k * 4, k * 4 + 4));
  // The Social card shows social pictures only.
  covers[VISUAL.findIndex((v) => v.href === '/reference/social')] = pool.filter((p) => p.tags.includes('Social')).slice(0, 4);
  return covers;
}

const CARD = 'block overflow-hidden rounded-xl border border-fd-border bg-fd-card transition-colors hover:border-fd-foreground/40';

export function ReferenceHub() {
  // Drawn after the page arrives, so each visit shows others.
  const [covers, setCovers] = useState<Picture[][]>([]);
  useEffect(() => setCovers(draw(VISUAL.length)), []);

  return (
    <div className="not-prose space-y-8">
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-fd-muted-foreground">Look at pictures</h2>
        {VISUAL.map((v, k) => (
          <figure key={v.href} className="m-0">
            <Link href={v.href} className={CARD}>
              <div className="grid grid-cols-4 gap-px bg-fd-border">
                {[0, 1, 2, 3].map((i) => {
                  const p = covers[k]?.[i];
                  return p ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={p.id} src={`${basePath}/images/library/${p.id}.jxl`} alt={`${p.brand}: ${p.tags.join(', ')}`} decoding="async" className="aspect-square w-full bg-white object-cover" />
                  ) : (
                    <div key={i} className="aspect-square bg-fd-muted" />
                  );
                })}
              </div>
              <div className="px-4 py-3">
                <div className="font-semibold text-fd-foreground">{v.title}</div>
                <div className="text-sm text-fd-muted-foreground">{v.text}</div>
              </div>
            </Link>
            <figcaption className="mt-1 min-h-4 text-[11px] leading-snug text-fd-muted-foreground">
              {covers[k] && `© ${[...new Set(covers[k].map((p) => p.brand))].join(', ')}`}
            </figcaption>
          </figure>
        ))}
      </section>

      {GROUPS.map((g) => (
        <section key={g.title} className="space-y-2">
          <h2 className="text-sm font-semibold text-fd-muted-foreground">{g.title}</h2>
          <div className="divide-y divide-fd-border overflow-hidden rounded-xl border border-fd-border bg-fd-card">
            {g.links.map(([href, title, text]) => (
              <Link key={href} href={href} className="flex min-h-12 items-center gap-3 px-4 py-2.5 transition-colors hover:bg-fd-accent/50">
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold text-fd-foreground">{title}</div>
                  <div className="text-xs text-fd-muted-foreground">{text}</div>
                </div>
                <span aria-hidden className="text-xs text-fd-muted-foreground">→</span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
