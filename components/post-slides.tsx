'use client';

/* One post with several pictures or videos, swiped through as on the platform. */
import { useEffect, useState } from 'react';
import { Badge } from './ui/badge';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from './ui/carousel';

export function PostSlides({ slides, shape, onSlide }: { slides: { key: string; node: React.ReactNode }[]; /** Width over height of every slide. */ shape: number; onSlide?: (at: number) => void }) {
  const [api, setApi] = useState<CarouselApi>();
  const [at, setAt] = useState(0);
  const count = slides.length;

  useEffect(() => {
    if (!api) return;
    const read = () => {
      const now = api.selectedScrollSnap();
      setAt(now);
      onSlide?.(now);
      // A video left behind stops.
      api.rootNode().querySelectorAll('video').forEach((v) => v.pause());
    };
    api.on('select', read);
    api.on('reInit', read);
    return () => {
      api.off('select', read);
      api.off('reInit', read);
    };
  }, [api, onSlide]);

  const arrow = 'top-(--middle) bottom-auto -translate-y-1/2 border-white/20 bg-zinc-950/70 text-white hover:bg-zinc-900 hover:text-white disabled:opacity-0 dark:bg-zinc-950/70';

  return (
    <Carousel
      setApi={setApi}
      className="@container"
      style={{ '--middle': `${50 / shape}cqw` } as React.CSSProperties}
      // Dragging the video's position bar, or anything on a film in full screen, must not turn the slide.
      opts={{ watchDrag: (_, event) => !(event.target as Element).closest('[data-slot=slider], [data-fullplayer]') }}
      aria-label={`Post with ${count} slides`}
    >
      {/* Only the slide shown and its neighbours are built; the others are out of the keyboard's reach. */}
      <CarouselContent className="ml-0 items-start">
        {slides.map((s, i) => (
          <CarouselItem key={s.key} className="pl-0" inert={i !== at}>
            {Math.abs(i - at) <= 1 ? s.node : null}
          </CarouselItem>
        ))}
      </CarouselContent>
      <Badge className="pointer-events-none absolute top-2 right-2 bg-zinc-950/70 text-white tabular-nums">
        {at + 1} / {count}
      </Badge>
      <CarouselPrevious className={`${arrow} left-2`} />
      <CarouselNext className={`${arrow} right-2`} />
    </Carousel>
  );
}
