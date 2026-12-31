'use client';

import { Picture } from './picture';
import { PictureTags, type PictureTag } from './picture-tags';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Button } from '@/components/ui/button';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from '@/components/ui/carousel';
import { Layers, Minus, Plus, X } from 'lucide-react';
import { NITS_BANDS, OVERLAYS, renderOverlay, type OverlayId } from '@/lib/image-overlays';
import { useBackToClose } from '@/lib/use-back-to-close';

const MAX_ZOOM = 6;
type View = { s: number; x: number; y: number }; // scale, and offset of the content from the centre

/** Full-screen viewer: pinch or double-tap to zoom, drag to move, tap to show or hide the controls. */
export function LightboxModal({
  open,
  onClose,
  title,
  controls,
  footer,
  picKey,
  onSwipe,
  pager,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  controls?: React.ReactNode;
  footer?: React.ReactNode;
  /** Changes when the picture inside is swapped. */
  picKey?: string;
  /** Called with 1 or -1 when the unzoomed picture is swiped sideways, or an arrow key is pressed. */
  onSwipe?: (step: number) => void;
  /** Always shown, above the footer. */
  pager?: React.ReactNode;
  children: React.ReactNode;
}) {
  const [mounted, setMounted] = useState(false);
  const [view, setView] = useState<View>({ s: 1, x: 0, y: 0 });
  const [shown, setShown] = useState(false);
  const [hint, setHint] = useState(false);
  const [moving, setMoving] = useState(false);
  const [slide, setSlide] = useState(0); // how far the picture follows a sideways swipe
  // Analysis view of the picture; only offered when the viewer holds a single picture.
  const [overlay, setOverlay] = useState<{ id: OverlayId; url?: string }>({ id: 'none' });
  const [menu, setMenu] = useState(false);
  const [picture, setPicture] = useState<HTMLImageElement | null>(null);

  const stage = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const fingers = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef({ x: 0, y: 0, moved: false, dragDown: 0, swipe: 0 });
  const lastTap = useRef({ t: 0, x: 0, y: 0 });
  const tapTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    setMounted(true);
  }, []);

  useBackToClose(open, onClose);

  useEffect(() => {
    if (!open) return;
    setView({ s: 1, x: 0, y: 0 });
    setShown(false);
    setOverlay({ id: 'none' });
    setMenu(false);
    setHint(true);
    const fade = setTimeout(() => setHint(false), 2500);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      // With the tags open, Escape closes those and leaves the picture.
      if (e.key === 'Escape' && !document.querySelector('[data-slot=popover-content]')) onClose();
      if (e.key === 'ArrowLeft') onSwipe?.(-1);
      if (e.key === 'ArrowRight') onSwipe?.(1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(fade);
      clearTimeout(tapTimer.current);
      fingers.current.clear();
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose, onSwipe]);

  useEffect(() => {
    const box = content.current;
    const found = open && box && box.children.length === 1 ? box.querySelector(':scope > img') : null;
    setPicture(found as HTMLImageElement | null);
  }, [open, mounted]);

  // An analysis view or a zoom belongs to one picture: drop both when it is swapped.
  useEffect(() => {
    setOverlay({ id: 'none' });
    setView({ s: 1, x: 0, y: 0 });
  }, [picKey]);

  if (!mounted || !open) return null;

  const show = (id: OverlayId) => {
    setMenu(false);
    if (id === 'none' || !picture?.naturalWidth) return setOverlay({ id: 'none' });
    setOverlay({ id, url: renderOverlay(picture, id) });
  };

  /** Keep the content from being dragged away from the screen. */
  const clamp = ({ s, x, y }: View): View => {
    const v = stage.current;
    const c = content.current;
    if (!v || !c) return { s, x, y };
    const mx = Math.max(0, (c.offsetWidth * s - v.clientWidth) / 2);
    const my = Math.max(0, (c.offsetHeight * s - v.clientHeight) / 2);
    return { s, x: Math.min(mx, Math.max(-mx, x)), y: Math.min(my, Math.max(-my, y)) };
  };
  /** A screen point, measured from the centre of the stage. */
  const fromCentre = (cx: number, cy: number) => {
    const r = stage.current!.getBoundingClientRect();
    return { x: cx - r.left - r.width / 2, y: cy - r.top - r.height / 2 };
  };
  /** Change scale while the point under `p` stays put, then shift by (dx, dy). */
  const zoomAt = (factor: number, p = { x: 0, y: 0 }, dx = 0, dy = 0) =>
    setView((v) => {
      const s = Math.min(MAX_ZOOM, Math.max(1, v.s * factor));
      const k = s / v.s;
      return clamp({ s, x: p.x - (p.x - v.x) * k + dx, y: p.y - (p.y - v.y) * k + dy });
    });

  const interactive = (t: EventTarget) => !!(t as Element).closest('button, a, input, select, label');

  const onPointerDown = (e: React.PointerEvent) => {
    if (interactive(e.target)) return;
    fingers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (fingers.current.size === 1) gesture.current = { x: e.clientX, y: e.clientY, moved: false, dragDown: 0, swipe: 0 };
    else {
      gesture.current.moved = true;
      gesture.current.swipe = 0;
      setSlide(0);
    }
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const last = fingers.current.get(e.pointerId);
    if (!last) return;
    const g = gesture.current;
    if (!g.moved && Math.hypot(e.clientX - g.x, e.clientY - g.y) < 8) return;
    if (!g.moved) {
      g.moved = true;
      clearTimeout(tapTimer.current);
      // The first movement decides: sideways turns the page, otherwise it pans or closes.
      if (onSwipe && view.s === 1 && fingers.current.size === 1 && Math.abs(e.clientX - g.x) > Math.abs(e.clientY - g.y)) g.swipe = 1;
    }
    stage.current?.setPointerCapture(e.pointerId);
    setMoving(true);
    const before = [...fingers.current.values()];
    fingers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const after = [...fingers.current.values()];
    if (after.length >= 2) {
      const span = (q: typeof after) => Math.hypot(q[0].x - q[1].x, q[0].y - q[1].y);
      const mid = (q: typeof after) => ({ x: (q[0].x + q[1].x) / 2, y: (q[0].y + q[1].y) / 2 });
      const a = mid(before);
      const b = mid(after);
      zoomAt(span(after) / (span(before) || 1), fromCentre(a.x, a.y), b.x - a.x, b.y - a.y);
    } else if (g.swipe) {
      g.swipe = e.clientX - g.x || 1;
      setSlide(g.swipe);
    } else {
      g.dragDown = e.clientY - g.y;
      zoomAt(1, undefined, e.clientX - last.x, e.clientY - last.y);
    }
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (!fingers.current.delete(e.pointerId) || fingers.current.size) return;
    setMoving(false);
    const g = gesture.current;
    if (g.swipe) {
      if (e.type !== 'pointercancel' && Math.abs(g.swipe) > 50) onSwipe?.(g.swipe < 0 ? 1 : -1);
      g.swipe = 0;
      setSlide(0);
      return;
    }
    if (g.moved) {
      // Swiping down on an unzoomed picture that fits the screen closes it.
      const fits = (content.current?.offsetHeight ?? 0) <= (stage.current?.clientHeight ?? 0);
      if (view.s === 1 && fits && g.dragDown > 110) onClose();
      return;
    }
    if (e.type === 'pointercancel') return;
    const now = Date.now();
    const again = now - lastTap.current.t < 300 && Math.hypot(e.clientX - lastTap.current.x, e.clientY - lastTap.current.y) < 40;
    lastTap.current = { t: again ? 0 : now, x: e.clientX, y: e.clientY };
    clearTimeout(tapTimer.current);
    if (again) {
      if (view.s > 1) setView(clamp({ s: 1, x: 0, y: 0 }));
      else zoomAt(2.5, fromCentre(e.clientX, e.clientY));
    } else {
      tapTimer.current = setTimeout(() => setShown((v) => !v), 280);
    }
  };

  const fade = shown ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0 focus-within:pointer-events-auto focus-within:opacity-100';
  const round = 'size-12 rounded-full border-white/20 bg-zinc-900/85 text-white hover:bg-zinc-800 hover:text-white active:bg-zinc-700 disabled:opacity-40';

  return createPortal(
    <div
      className="kb-viewer fixed inset-0 z-[1100] bg-zinc-950 text-zinc-100"
      role="dialog"
      aria-modal="true"
      aria-label={title || 'Expanded visual viewer'}
    >
      <div
        ref={stage}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onWheel={(e) => zoomAt(e.deltaY < 0 ? 1.15 : 1 / 1.15, fromCentre(e.clientX, e.clientY))}
        className="absolute inset-0 flex touch-none select-none items-center justify-center overflow-hidden"
      >
        <div
          ref={content}
          className="relative w-full max-w-5xl shrink-0"
          style={{
            transform: `translate(${view.x + slide}px, ${view.y}px) scale(${view.s})`,
            transition: moving ? 'none' : 'transform 160ms ease-out',
          }}
        >
          {children}
          {overlay.url && /* eslint-disable-next-line @next/next/no-img-element */ (
            <img src={overlay.url} alt="" className="pointer-events-none absolute inset-0 h-full w-full object-contain" />
          )}
        </div>
      </div>

      {controls && (
        <div className="absolute inset-x-0 top-0 flex flex-wrap items-center gap-1 bg-fd-card/95 py-2 pl-3 pr-16 text-fd-foreground">{controls}</div>
      )}

      <div className={`absolute right-3 top-[max(0.75rem,env(safe-area-inset-top))] transition-opacity ${fade}`}>
        <Button variant="ghost" onClick={onClose} aria-label="Close lightbox" className={round}>
          <X className="size-5" aria-hidden />
        </Button>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-end gap-2">
        <div className="mr-3 flex flex-col gap-2">
          <div className={`flex flex-col gap-2 transition-opacity ${fade}`}>
            <Button variant="ghost" onClick={() => zoomAt(1.6)} disabled={view.s >= MAX_ZOOM} aria-label="Zoom in" className={round}>
              <Plus className="size-5" aria-hidden />
            </Button>
            <Button variant="ghost" onClick={() => zoomAt(1 / 1.6)} disabled={view.s <= 1} aria-label="Zoom out" className={round}>
              <Minus className="size-5" aria-hidden />
            </Button>
          </div>
          {/* The analysis views stay on screen: they are not worth hunting for. */}
          {picture && (
            <div className="pointer-events-auto relative flex justify-end">
              {menu && (
                <div className="absolute right-14 bottom-0 flex flex-col gap-1 rounded-xl border border-white/20 bg-zinc-900/95 p-1">
                  {OVERLAYS.map((o) => (
                    <Button key={o.id} variant="ghost" aria-pressed={overlay.id === o.id} onClick={() => show(o.id)} className={`h-auto min-h-11 justify-start px-4 text-[14px] ${overlay.id === o.id ? 'bg-white text-zinc-950 hover:bg-white hover:text-zinc-950' : 'text-white hover:bg-zinc-800 hover:text-white'}`}>
                      {o.label}
                    </Button>
                  ))}
                </div>
              )}
              <Button variant="ghost" onClick={() => setMenu((m) => !m)} aria-label="Analysis views" aria-expanded={menu} className={`${round} ${overlay.id !== 'none' ? '!bg-white !text-zinc-950' : ''}`}>
                <Layers className="size-5" aria-hidden />
              </Button>
            </div>
          )}
        </div>
        {/* In the same column as the buttons, so the dots can never cover them. */}
        {pager && <div className="pointer-events-auto max-w-full self-center px-3">{pager}</div>}
        <div className={`w-full bg-zinc-950/80 px-4 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-[12px] leading-snug text-zinc-300 transition-opacity ${fade}`}>
          {footer || title}
        </div>
      </div>

      {overlay.id === 'falsecolor' && (
        <div className="pointer-events-none absolute left-3 top-[calc(max(0.75rem,env(safe-area-inset-top))+2.5rem)] flex flex-col gap-1 rounded-xl bg-zinc-900/85 px-3 py-2 text-[12px] text-white">
          <span className="font-semibold">Nits on a 100-nit screen</span>
          {NITS_BANDS.map((b) => (
            <span key={b.label} className="flex items-center gap-2">
              <span className="size-3 rounded-sm" style={{ background: `rgb(${b.rgb.join(',')})` }} />
              {b.label}
            </span>
          ))}
        </div>
      )}

      {overlay.id !== 'none' && (
        <div className="pointer-events-none absolute left-3 top-[max(0.75rem,env(safe-area-inset-top))] rounded-full bg-zinc-900/85 px-3 py-1 text-[13px] text-white">
          {OVERLAYS.find((o) => o.id === overlay.id)?.label}
        </div>
      )}

      {hint && !shown && (
        <div className="pointer-events-none absolute inset-x-0 bottom-6 flex justify-center">
          <span className="rounded-full bg-zinc-900/85 px-3 py-1 text-[13px] text-zinc-100">{onSwipe ? 'Swipe for other versions · pinch to zoom' : 'Pinch to zoom · tap for controls'}</span>
        </div>
      )}
    </div>,
    document.body,
  );
}

/** One dot per version; the current one is longer. */
function Dots({ count, at, onPick }: { count: number; at: number; onPick: (i: number) => void }) {
  return (
    <div className="flex flex-wrap justify-center">
      {Array.from({ length: count }, (_, i) => (
        <button key={i} type="button" onClick={() => onPick(i)} aria-label={`Version ${i + 1} of ${count}`} aria-current={i === at} className="group/dot flex h-8 items-center px-1">
          <span className="block h-2 w-2 rounded-full bg-white/40 transition-all group-aria-[current=true]/dot:w-5 group-aria-[current=true]/dot:bg-white" />
        </button>
      ))}
    </div>
  );
}

export function ZoomableFigure({
  src,
  alt,
  caption,
  credit,
  aspect = 'video',
  variants = [],
}: {
  src: string;
  alt: string;
  caption?: string;
  credit?: string;
  aspect?: 'video' | 'natural';
  /** Other crops and versions of the same shot, shown with a slider in the enlarged view. */
  variants?: string[];
}) {
  const [open, setOpen] = useState(false);
  const [at, setAt] = useState(0);
  const all = [src, ...variants];
  const close = useCallback(() => setOpen(false), []);
  const count = variants.length + 1;
  const swipe = useCallback((step: number) => setAt((i) => Math.min(count - 1, Math.max(0, i + step))), [count]);
  const [carousel, setCarousel] = useState<CarouselApi>();

  // The page carousel and the full-screen view show the same version.
  useEffect(() => {
    if (!carousel) return;
    const read = () => setAt(carousel.selectedScrollSnap());
    carousel.on('select', read);
    return () => void carousel.off('select', read);
  }, [carousel]);
  useEffect(() => {
    if (carousel && carousel.selectedScrollSnap() !== at) carousel.scrollTo(at, true);
  }, [carousel, at]);

  const imgClassName =
    aspect === 'natural'
      ? 'm-0 block max-h-[460px] w-full bg-fd-muted/25 object-contain'
      : 'm-0 block aspect-video w-full object-cover';
  const arrow = 'hidden border-white/20 bg-zinc-950/70 text-white hover:bg-zinc-900 hover:text-white disabled:opacity-0 dark:bg-zinc-950/70 [@media(pointer:fine)]:inline-flex';

  return (
    <>
      <figure className="group my-6 overflow-hidden rounded-xl border border-fd-border bg-fd-card">
        {variants.length ? (
          <Carousel setApi={setCarousel} className="bg-black">
            <CarouselContent>
              {all.map((u, i) => (
                <CarouselItem key={u}>
                  <button type="button" tabIndex={i === at ? 0 : -1} onClick={() => setOpen(true)} aria-label={`Expand visual: ${caption || alt}, version ${i + 1} of ${count}`} className="block aspect-square max-h-[460px] w-full cursor-zoom-in">
                    <img src={u} alt={alt} loading="lazy" decoding="async" draggable={false} className="m-0 block h-full w-full object-contain" />
                  </button>
                </CarouselItem>
              ))}
            </CarouselContent>
            <span className="pointer-events-none absolute top-2 right-2 rounded-full bg-zinc-950/70 px-2 py-1 text-[12px] font-medium text-white tabular-nums">
              {at + 1} / {count}
            </span>
            <CarouselPrevious className={`${arrow} left-2`} />
            <CarouselNext className={`${arrow} right-2`} />
            <Dots count={count} at={at} onPick={setAt} />
          </Carousel>
        ) : (
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={`Expand visual: ${caption || alt}`}
            className="relative block w-full cursor-zoom-in text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring"
          >
            <img src={src} alt={alt} loading="lazy" decoding="async" className={imgClassName} />
          </button>
        )}
        {(caption || credit) && (
          <figcaption className="!m-0 flex flex-wrap items-center justify-between gap-2 border-t border-fd-border bg-fd-muted/40 px-4 py-2 text-xs text-fd-muted-foreground [overflow-wrap:anywhere]">
            {caption && <span className="font-medium text-fd-foreground/85">{caption}</span>}
            {credit && <span className="opacity-75">Credit: {credit}</span>}
          </figcaption>
        )}
      </figure>

      <LightboxModal
        open={open}
        onClose={close}
        title={caption || alt}
        picKey={all[at]}
        onSwipe={variants.length ? swipe : undefined}
        pager={variants.length ? <Dots count={count} at={at} onPick={setAt} /> : undefined}
        footer={
          caption ? (
            <span>
              <strong className="text-zinc-200">{caption}</strong>
              {credit ? ` — ${credit}` : ''}
            </span>
          ) : (
            credit || alt
          )
        }
      >
        <img
          src={all[at]}
          alt={alt}
          className="mx-auto block max-h-[100dvh] w-full object-contain"
        />
      </LightboxModal>
    </>
  );
}

export function ZoomableImage({
  src,
  alt,
  className,
  ratio,
  caption,
  tags,
}: {
  src?: string;
  alt?: string;
  className?: string;
  /** Width over height, to keep the picture's place before it loads. */
  ratio?: number;
  /** The viewer's title, when the description is not the thing to show. */
  caption?: string;
  tags?: PictureTag[];
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Expand image: ${alt || 'illustration'}`}
        className="group relative my-6 block w-full cursor-zoom-in overflow-hidden rounded-lg border border-fd-border text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring"
      >
        <Picture
          src={src}
          alt={alt || ''}
          loading="lazy"
          decoding="async"
          style={ratio ? { aspectRatio: ratio } : undefined}
          className={`m-0 block w-full object-cover ${className || ''}`}
        />
      </button>

      {/* Only built when asked for: a library page holds hundreds of these. */}
      {open && (
        <LightboxModal
          open
          onClose={() => setOpen(false)}
          title={caption || alt || 'Image'}
          footer={
            tags?.length ? (
              <div className="flex items-center justify-between gap-3">
                <span className="min-w-0">{caption || alt}</span>
                <PictureTags tags={tags} />
              </div>
            ) : undefined
          }
        >
          <img src={src} alt={alt || ''} className="mx-auto block max-h-[100dvh] w-full object-contain" />
        </LightboxModal>
      )}
    </>
  );
}
