'use client';

/* Filtering the campaigns by what is in the picture, using the visual library's tags. */
import { useEffect, useRef, useState } from 'react';
import library from '@/lib/visual-library.json';
import { Choice } from './controls';
import { FilterGroup, FilterSheet } from './filter-sheet';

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
    // Closing the filter sheet goes back one history entry, which holds the old address: put the choice back.
    const path = window.location.pathname;
    const keep = () => window.location.pathname === path && write(current.current);
    window.addEventListener('popstate', keep);
    return () => window.removeEventListener('popstate', keep);
  }, []);
  const current = useRef(type);
  current.current = type;
  const choose = (next: TypeId) => {
    setType(next);
    current.current = next;
    write(next);
  };
  return [type, choose] as const;
}

export function TypeFilter({ value, onChange, results }: { value: TypeId; onChange: (t: TypeId) => void; results: string }) {
  const chosen = TYPES.find((t) => t.id === value)!;
  return (
    <FilterSheet active={value ? [{ label: chosen.label, clear: () => onChange('') }] : []} results={results} onReset={() => onChange('')}>
      <FilterGroup label="Type of picture">
        <Choice wrap aria-label="Type of picture" options={TYPES.map((t) => [t.id, t.label] as const)} value={value} onChange={onChange} />
      </FilterGroup>
    </FilterSheet>
  );
}
