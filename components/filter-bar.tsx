'use client';

/* The site's filter: ReUI's shadcn "Filters", one value per attribute. Loaded only on pages that filter. */
import { useEffect, useState } from 'react';
import { ListFilter } from 'lucide-react';
import { Filters } from './reui/filters/filters';
import { createFilterQuery } from './reui/filters/filters-query';
import type { FilterField, FilterQuery, FilterRule } from './reui/filters/filters-types';
import { Button } from './ui/button';

export type FilterChoice = { id: string; label: string; options: string[] };
export type Picked = Record<string, string>;

const IS = [{ value: 'is', label: 'is' }];

const toQuery = (picked: Picked): FilterQuery => ({
  ...createFilterQuery(),
  rules: Object.entries(picked)
    .filter(([, v]) => v)
    .map(([id, v]) => ({ id: `picked-${id}`, type: 'rule', path: [id], operator: 'is', value: v })),
});

/** Only finished rules filter anything. */
const toPicked = (query: FilterQuery): Picked =>
  Object.fromEntries(
    query.rules.flatMap((r) => (r.type === 'rule' && r.operator && typeof r.value === 'string' && r.value ? [[r.path[0], r.value]] : [])),
  );

const same = (a: Picked, b: Picked) => {
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
  return [...keys].every((k) => (a[k] || '') === (b[k] || ''));
};

export default function FilterBar({ choices, value, onChange, results }: {
  choices: FilterChoice[];
  value: Picked;
  onChange: (next: Picked) => void;
  /** How many things are left, in words: "24 brands". */
  results: string;
}) {
  const [query, setQuery] = useState(() => toQuery(value));

  // Follow a value set from outside, such as the one in the address.
  useEffect(() => {
    setQuery((q) => (same(toPicked(q), value) ? q : toQuery(value)));
  }, [value]);

  const fields: FilterField[] = choices.map((c) => ({
    id: c.id,
    label: c.label,
    type: 'select',
    operators: IS,
    defaultOperator: 'is',
    options: c.options.map((o) => ({ value: o, label: o })),
  }));

  const change = (next: FilterQuery) => {
    // A second rule on the same attribute replaces the first.
    const last = new Map(next.rules.map((r) => [(r as FilterRule).path.join('.'), r.id]));
    const rules = next.rules.filter((r) => last.get((r as FilterRule).path.join('.')) === r.id);
    const clean = { ...next, rules };
    setQuery(clean);
    const picked = toPicked(clean);
    if (!same(picked, value)) onChange(picked);
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Filters
        fields={fields}
        query={query}
        onQueryChange={change}
        showClear
        trigger={
          // On a phone the button floats at the bottom left, within reach of the thumb.
          <Button variant="outline" className="min-h-11 rounded-full px-4 max-sm:fixed max-sm:bottom-[max(1rem,env(safe-area-inset-bottom))] max-sm:left-4 max-sm:z-30 max-sm:bg-fd-card max-sm:shadow-lg">
            <ListFilter className="size-4" aria-hidden />
            Filter
          </Button>
        }
      />
      <span className="text-sm text-fd-muted-foreground">{results}</span>
    </div>
  );
}
