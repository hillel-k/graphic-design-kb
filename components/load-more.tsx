'use client';

/* The end of a long wall: the next batch is added as it comes near the screen. */
import { useEffect, useRef } from 'react';
import { Spinner } from './ui/spinner';

export function LoadMore({ left, onMore }: { left: number; onMore: () => void }) {
  const end = useRef<HTMLDivElement>(null);
  const more = useRef(onMore);
  more.current = onMore;

  // Watching starts again after each batch, so a tall screen keeps filling.
  useEffect(() => {
    if (left <= 0) return;
    const seen = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        seen.disconnect();
        more.current();
      },
      { rootMargin: '1000px' },
    );
    seen.observe(end.current!);
    return () => seen.disconnect();
  }, [left]);

  if (left <= 0) return null;
  return (
    <div ref={end} className="flex min-h-11 items-center justify-center">
      <Spinner />
    </div>
  );
}
