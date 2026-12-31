import Link from 'next/link';
import library from '@/lib/visual-library.json';
import { SHOT_TYPES } from '@/lib/picture-types';
import { Picture as Img } from './picture';
import { Card } from './ui/card';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
type Picture = (typeof library)[number];

const VISUAL = [
  { href: '/reference/library', title: 'Library', text: 'Search every picture and film' },
  { href: '/reference/campaigns', title: 'Campaigns', text: 'Releases and their ideas, by brand' },
  { href: '/reference/social', title: 'Social', text: 'What brands post, and how' },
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

const newest = [...library].sort((a, b) => b.date.localeCompare(a.date));

/** The first picture seen for each value of `key`, newest first. */
const onePer = (list: Picture[], key: (p: Picture) => string) => {
  const seen = new Set<string>();
  return list.filter((p) => !seen.has(key(p)) && seen.add(key(p)));
};

/** The latest four for each card. No picture shows on two cards. */
function latest(): Record<string, Picture[]> {
  const used = new Set<string>();
  const take = (list: Picture[]) => {
    const four = list.filter((p) => !used.has(p.id)).slice(0, 4);
    for (const p of four) used.add(p.id);
    return four;
  };
  const social = (p: Picture) => p.tags.includes('Social');
  return {
    '/reference/social': take(onePer(newest.filter(social), (p) => p.page)),
    '/reference/campaigns': take(onePer(newest.filter((p) => !social(p)), (p) => p.page)),
    '/reference/campaign-lexicon': take(onePer(newest.filter((p) => !used.has(p.id)), (p) => SHOT_TYPES.find((t) => p.tags.includes(t)) ?? '')),
    '/reference/library': take(newest),
  };
}

const covers = latest();

export function ReferenceHub() {
  return (
    <div className="not-prose space-y-8">
      <section className="flex flex-col gap-4">
        <h2 className="text-sm font-semibold text-fd-muted-foreground">Look at pictures</h2>
        {VISUAL.map((v) => (
          <figure key={v.href} className="m-0">
            <Link href={v.href} className="group block">
              <Card className="gap-0 py-0 transition-shadow group-hover:ring-foreground/40">
              <div className="grid grid-cols-4 gap-px bg-fd-border">
                {covers[v.href].map((p) => (
                  <div key={p.id} className="relative">
                    <Img src={`${basePath}/images/library/${p.id}.jxl`} alt={`${p.brand}: ${p.tags.join(', ')}`} loading="lazy" decoding="async" className="aspect-square w-full bg-white object-cover" />
                  </div>
                ))}
              </div>
              <div className="px-4 py-3">
                <div className="font-semibold text-fd-foreground">{v.title}</div>
                <div className="text-sm text-fd-muted-foreground">{v.text}</div>
              </div>
              </Card>
            </Link>
            <figcaption className="mt-1 text-xs text-fd-muted-foreground">© {[...new Set(covers[v.href].map((p) => p.brand))].join(', ')}</figcaption>
          </figure>
        ))}
      </section>

      {GROUPS.map((g) => (
        <section key={g.title} className="space-y-2">
          <h2 className="text-sm font-semibold text-fd-muted-foreground">{g.title}</h2>
          <Card className="gap-0 divide-y divide-fd-border py-0">
            {g.links.map(([href, title, text]) => (
              <Link key={href} href={href} className="flex min-h-12 items-center gap-3 px-4 py-2 transition-colors hover:bg-fd-accent/50">
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold text-fd-foreground">{title}</div>
                  <div className="text-xs text-fd-muted-foreground">{text}</div>
                </div>
                <span aria-hidden className="text-xs text-fd-muted-foreground">→</span>
              </Link>
            ))}
          </Card>
        </section>
      ))}
    </div>
  );
}
