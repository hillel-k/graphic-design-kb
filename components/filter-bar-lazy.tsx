'use client';

import dynamic from 'next/dynamic';

export type { FilterChoice, Picked } from './filter-bar';

/** The filter code is large, so it arrives after the page and only where it is used. */
export const FilterBar = dynamic(() => import('./filter-bar'), {
  ssr: false,
  loading: () => <div className="min-h-11" />,
});
