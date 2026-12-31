'use client';

/* A picture with a skeleton over it until it has arrived. The parent must be positioned. */
import { useState, type ImgHTMLAttributes, type SyntheticEvent } from 'react';
import { Skeleton } from './ui/skeleton';

export function Picture({ onLoad, onError, alt = '', ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const [done, setDone] = useState(false);

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        {...props}
        alt={alt}
        // A picture that arrived before React started sends no load event.
        ref={(img) => {
          if (img?.complete) setDone(true);
        }}
        onLoad={(e: SyntheticEvent<HTMLImageElement>) => {
          setDone(true);
          onLoad?.(e);
        }}
        // A missing picture shows its description instead of pulsing for ever.
        onError={(e) => {
          setDone(true);
          onError?.(e);
        }}
      />
      {!done && <Skeleton aria-hidden className="pointer-events-none absolute inset-0 rounded-none" />}
    </>
  );
}
