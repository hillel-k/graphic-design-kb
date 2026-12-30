'use client';

/* Filtering the campaigns by what is in the picture, using the visual library's tags. */
import { useEffect, useMemo, useState } from 'react';
import library from '@/lib/visual-library.json';
import { FilterBar } from './filter-bar-lazy';

export const TYPES = [
  { id: '', label: 'All', tag: null },
  { id: 'packshot', label: 'Packshot', tag: 'Packshot' },
  { id: 'people', label: 'People', tag: 'People & gesture' },
  { id: 'mood', label: 'Mood & scene', tag: 'Scene & campaign' },
  { id: 'staging', label: 'Set & staging', tag: 'Set & staging' },
  { id: 'store', label: 'In store', tag: 'In store' },
  { id: 'gifts', label: 'Gift sets', tag: 'Gift sets' },
  { id: 'film', label: 'Films', tag: null },
] as const;

export type TypeId = (typeof TYPES)[number]['id'];

/** A release's pictures of one type: those listed on it, plus library pictures from the same page. */
export function picturesOf(release: { page: string; pics: number[] }, type: TypeId) {
  if (type === 'film') return [];
  const tag = TYPES.find((t) => t.id === type)!.tag;
  return library
    .filter((d) => (release.pics.includes(d.n) || d.page === release.page) && (!tag || d.tags.includes(tag)))
    .map((d) => d.n);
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
  const picked = useMemo(() => ({ type: value ? TYPES.find((t) => t.id === value)!.label : '' }), [value]);
  return (
    <FilterBar
      choices={[{ id: 'type', label: 'Type of picture', options: named.map((t) => t.label) }]}
      value={picked}
      onChange={(next) => onChange(named.find((t) => t.label === next.type)?.id ?? '')}
      results={results}
    />
  );
}
