'use client';

/* One thing plays on a page. Starting a player stops whichever played before. */
import { useCallback, useEffect, useRef } from 'react';

let current: (() => void) | null = null;

/** Give what stops this player; call the result as it starts. */
export function useOneAtATime(stop: () => void) {
  const latest = useRef(stop);
  latest.current = stop;
  const mine = useRef(() => latest.current());

  useEffect(() => {
    const own = mine.current;
    return () => {
      if (current === own) current = null;
    };
  }, []);

  return useCallback(() => {
    if (current !== mine.current) current?.();
    current = mine.current;
  }, []);
}
