'use client';

/* Filtering the campaigns by what is in the picture, using the visual library's tags. */
import { useEffect, useRef, useState } from 'react';
import { ListFilter } from 'lucide-react';
import shorts from '@/lib/campaign-shorts.json';
import library from '@/lib/visual-library.json';
import videos from '@/lib/visual-videos.json';
import { CGI, FILM_TYPES, IRL } from '@/lib/picture-types';
import { FilterMenu } from './filter-menu';
import { Button } from './ui/button';
import { DropdownMenuRadioGroup, DropdownMenuRadioItem } from './ui/dropdown-menu';

export const TYPES = [
  { id: '', label: 'All', tag: null },
  { id: 'packshot', label: 'Packshot', tag: 'Packshot' },
  { id: 'still', label: 'Still life', tag: 'Still life' },
  { id: 'model', label: 'Model', tag: 'Model' },
  { id: 'texture', label: 'Texture', tag: 'Texture' },
  { id: 'store', label: 'Store & event', tag: 'Store & event' },
  { id: 'graphic', label: 'Graphic', tag: 'Graphic' },
  { id: 'cgi', label: CGI, tag: CGI },
  { id: 'irl', label: IRL, tag: IRL },
  { id: 'gifts', label: 'Gift sets', tag: 'Gift sets' },
  { id: 'film', label: 'All films', tag: null },
  ...FILM_TYPES.map((t) => ({ id: `film:${t}` as const, label: t, tag: t })),
] as const;

const isFilmType = (type: TypeId) => type === 'film' || type.startsWith('film:');

export type TypeId = (typeof TYPES)[number]['id'];

/** A release's pictures of one type: those listed on it, plus library pictures from the same page. */
export function picturesOf(release: { page: string; pics: number[] }, type: TypeId) {
  if (isFilmType(type)) return [];
  const tag: string | null = TYPES.find((t) => t.id === type)!.tag;
  return library
    .filter((d) => (release.pics.includes(d.n) || d.page === release.page) && (!tag || d.tags.includes(tag)))
    .map((d) => d.n);
}

/** A release's films of one type: the ones in its press release, and the brand's vertical films. */
export function filmsOf(release: { id: string; slug: string; videos: string[] }, type: TypeId) {
  const tag: string | null = type === 'film' ? null : TYPES.find((t) => t.id === type)!.tag;
  const fits = (f: { tags: string[] }) => !tag || f.tags.includes(tag);
  return {
    videos: release.videos.filter((id) => videos.some((v) => v.yt === id && fits(v))),
    shorts: shorts.filter((s) => s.brand === release.slug && s.campaign === release.id && fits(s)).map((s) => s.yt),
  };
}

function write(type: TypeId) {
  const url = new URL(window.location.href);
  if (type) url.searchParams.set('type', type);
  else url.searchParams.delete('type');
  window.history.replaceState(window.history.state, '', url);
}

/** The chosen type, kept in the address so it carries from the brand cards to a brand's page. */
export function useType() {
  const [type, setType] = useState<TypeId>('');
  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).get('type');
    const found = TYPES.find((t) => t.id === asked);
    if (found) setType(found.id);
  }, []);
  const choose = (next: TypeId) => {
    setType(next);
    write(next);
  };
  return [type, choose] as const;
}

/** One type at a time, offered as two menus. */
export function TypeFilter({ value, onChange, results }: { value: TypeId; onChange: (t: TypeId) => void; results: string }) {
  const named = TYPES.filter((t) => t.id);

  // Once the menus have scrolled away, a phone keeps a button at the bottom left that goes back to them.
  const row = useRef<HTMLDivElement>(null);
  const [away, setAway] = useState(false);
  useEffect(() => {
    const seen = new IntersectionObserver(([e]) => setAway(!e.isIntersecting && e.boundingClientRect.top < 0));
    seen.observe(row.current!);
    return () => seen.disconnect();
  }, []);

  const menu = (label: string, films: boolean) => {
    const options = named.filter((t) => isFilmType(t.id) === films);
    const on = options.find((t) => t.id === value);
    return (
      <FilterMenu label={label} chosen={on ? [on.label] : []}>
        <DropdownMenuRadioGroup value={value}>
          {options.map((t) => (
            <DropdownMenuRadioItem key={t.id} value={t.id} onClick={() => onChange(t.id)} closeOnClick className="min-h-9">
              {t.label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </FilterMenu>
    );
  };

  return (
    <div className="space-y-2">
      <div ref={row} className="flex scroll-mt-20 items-center gap-2">
        {menu('Type of picture', false)}
        {menu('Film type', true)}
      </div>
      <div className="flex min-h-8 items-center gap-2 text-xs text-fd-muted-foreground">
        <span className="tabular-nums">{results}</span>
        {value && (
          <Button variant="link" onClick={() => onChange('')} className="ms-auto h-8 px-0 text-xs">
            Clear all
          </Button>
        )}
      </div>
      {away && (
        <Button variant="outline" onClick={() => row.current?.scrollIntoView({ block: 'start' })} className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-4 z-30 min-h-11 rounded-full bg-fd-card px-4 shadow-lg sm:hidden">
          <ListFilter className="size-4" aria-hidden />
          Filter
        </Button>
      )}
    </div>
  );
}
