'use client';

/* Filtering the campaigns by what is in the picture, using the visual library's tags. */
import { useEffect, useMemo, useState } from 'react';
import shorts from '@/lib/campaign-shorts.json';
import library from '@/lib/visual-library.json';
import videos from '@/lib/visual-videos.json';
import { CGI, FILM_TYPES, IRL } from '@/lib/picture-types';
import { FilterBar } from './filter-bar-lazy';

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

export function TypeFilter({ value, onChange, results }: { value: TypeId; onChange: (t: TypeId) => void; results: string }) {
  const named = TYPES.filter((t) => t.id);
  const pictureTypes = named.filter((t) => !isFilmType(t.id));
  const filmTypes = named.filter((t) => isFilmType(t.id));
  // One choice at a time, offered as two lists.
  const picked = useMemo(() => {
    const label = TYPES.find((t) => t.id === value)!.label;
    return { type: value && !isFilmType(value) ? label : '', film: isFilmType(value) ? label : '' };
  }, [value]);
  const change = (next: Record<string, string>) => {
    const film = next.film && next.film !== picked.film;
    const label = film ? next.film : next.type && next.type !== picked.type ? next.type : '';
    onChange((film ? filmTypes : pictureTypes).find((t) => t.label === label)?.id ?? '');
  };
  return (
    <FilterBar
      choices={[
        { id: 'type', label: 'Type of picture', options: pictureTypes.map((t) => t.label) },
        { id: 'film', label: 'Film type', options: filmTypes.map((t) => t.label) },
      ]}
      value={picked}
      onChange={change}
      results={results}
    />
  );
}
