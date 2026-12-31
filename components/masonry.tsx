'use client';

/* A wall that packs things of different heights. Each sits in a grid of 1 px rows and spans as many
   as it is tall, so the reading order stays left to right and newer stays above older. */
import { Children, isValidElement, useEffect, useLayoutEffect, useRef, useState } from 'react';

const GAP = 12;
const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

function Brick({ children }: { children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [rows, setRows] = useState(300);

  useBrowserLayoutEffect(() => {
    const el = box.current!;
    const measure = () => setRows(Math.ceil(el.offsetHeight) + GAP);
    measure();
    const seen = new ResizeObserver(measure);
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  return (
    <div className="min-w-0" style={{ gridRowEnd: `span ${rows}` }}>
      <div ref={box}>{children}</div>
    </div>
  );
}

export function Masonry({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid auto-rows-[1px] grid-cols-2 items-start gap-x-3 sm:grid-cols-3">
      {Children.toArray(children).map((child, i) => (
        <Brick key={isValidElement(child) ? child.key : i}>{child}</Brick>
      ))}
    </div>
  );
}
