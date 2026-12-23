'use client';

import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Layers, Maximize2, Minus, Plus, X } from 'lucide-react';
import { OVERLAYS, renderOverlay, type OverlayId } from '@/lib/image-overlays';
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
  children,
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  controls?: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
}) {
  const [mounted, setMounted] = useState(false);
  const [view, setView] = useState<View>({ s: 1, x: 0, y: 0 });
  const [shown, setShown] = useState(false);
  const [hint, setHint] = useState(false);
  const [moving, setMoving] = useState(false);
  // Analysis view of the picture; only offered when the viewer holds a single picture.
  const [overlay, setOverlay] = useState<{ id: OverlayId; url?: string }>({ id: 'none' });
  const [menu, setMenu] = useState(false);
  const [picture, setPicture] = useState<HTMLImageElement | null>(null);

  const stage = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const fingers = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef({ x: 0, y: 0, moved: false, dragDown: 0 });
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
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(fade);
      clearTimeout(tapTimer.current);
      fingers.current.clear();
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    const box = content.current;
    const found = open && box && box.children.length === 1 ? box.querySelector(':scope > img') : null;
    setPicture(found as HTMLImageElement | null);
  }, [open, mounted]);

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
    if (fingers.current.size === 1) gesture.current = { x: e.clientX, y: e.clientY, moved: false, dragDown: 0 };
    else gesture.current.moved = true;
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const last = fingers.current.get(e.pointerId);
    if (!last) return;
    const g = gesture.current;
    if (!g.moved && Math.hypot(e.clientX - g.x, e.clientY - g.y) < 8) return;
    if (!g.moved) {
      g.moved = true;
      clearTimeout(tapTimer.current);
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
    } else {
      g.dragDown = e.clientY - g.y;
      zoomAt(1, undefined, e.clientX - last.x, e.clientY - last.y);
    }
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (!fingers.current.delete(e.pointerId) || fingers.current.size) return;
    setMoving(false);
    const g = gesture.current;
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

  const fade = shown ? 'opacity-100' : 'pointer-events-none opacity-0 focus-within:pointer-events-auto focus-within:opacity-100';
  const round = 'inline-flex size-12 items-center justify-center rounded-full border border-white/20 bg-zinc-900/85 text-white active:bg-zinc-700 disabled:opacity-40';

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
            transform: `translate(${view.x}px, ${view.y}px) scale(${view.s})`,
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
        <div className="absolute inset-x-0 top-0 flex flex-wrap items-center gap-1.5 bg-fd-card/95 py-2 pl-3 pr-16 text-fd-foreground">{controls}</div>
      )}

      <div className={`absolute right-3 top-[max(0.75rem,env(safe-area-inset-top))] transition-opacity ${fade}`}>
        <button type="button" onClick={onClose} aria-label="Close lightbox" className={round}>
          <X className="size-5" aria-hidden />
        </button>
      </div>

      <div className={`pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-end gap-2 transition-opacity ${fade}`}>
        <div className={`mr-3 flex flex-col gap-2 ${shown ? 'pointer-events-auto' : ''}`}>
          {picture && (
            <div className="relative flex justify-end">
              {menu && (
                <div className="absolute right-14 bottom-0 flex flex-col gap-1 rounded-xl border border-white/20 bg-zinc-900/95 p-1">
                  {OVERLAYS.map((o) => (
                    <button key={o.id} type="button" aria-pressed={overlay.id === o.id} onClick={() => show(o.id)} className={`min-h-11 rounded-lg px-4 text-left text-[14px] whitespace-nowrap ${overlay.id === o.id ? 'bg-white text-zinc-950' : 'text-white'}`}>
                      {o.label}
                    </button>
                  ))}
                </div>
              )}
              <button type="button" onClick={() => setMenu((m) => !m)} aria-label="Analysis views" aria-expanded={menu} className={`${round} ${overlay.id !== 'none' ? '!bg-white !text-zinc-950' : ''}`}>
                <Layers className="size-5" aria-hidden />
              </button>
            </div>
          )}
          <button type="button" onClick={() => zoomAt(1.6)} disabled={view.s >= MAX_ZOOM} aria-label="Zoom in" className={round}>
            <Plus className="size-5" aria-hidden />
          </button>
          <button type="button" onClick={() => zoomAt(1 / 1.6)} disabled={view.s <= 1} aria-label="Zoom out" className={round}>
            <Minus className="size-5" aria-hidden />
          </button>
        </div>
        <div className="w-full bg-zinc-950/80 px-4 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-[12px] leading-snug text-zinc-300">
          {overlay.id === 'attention' && <p className="mb-1 text-zinc-100">Rough estimate from contrast only, not eye tracking. It does not know words or faces.</p>}
          {footer || title}
        </div>
      </div>

      {overlay.id !== 'none' && (
        <div className="pointer-events-none absolute left-3 top-[max(0.75rem,env(safe-area-inset-top))] rounded-full bg-zinc-900/85 px-3 py-1.5 text-[13px] text-white">
          {OVERLAYS.find((o) => o.id === overlay.id)?.label}
        </div>
      )}

      {hint && !shown && (
        <div className="pointer-events-none absolute inset-x-0 bottom-6 flex justify-center">
          <span className="rounded-full bg-zinc-900/85 px-3 py-1.5 text-[13px] text-zinc-100">Pinch to zoom · tap for controls</span>
        </div>
      )}
    </div>,
    document.body,
  );
}

export function ZoomableFigure({
  src,
  alt,
  caption,
  credit,
  aspect = 'video',
}: {
  src: string;
  alt: string;
  caption?: string;
  credit?: string;
  aspect?: 'video' | 'natural';
}) {
  const [open, setOpen] = useState(false);

  const imgClassName =
    aspect === 'natural'
      ? 'm-0 block max-h-[460px] w-full bg-fd-muted/25 object-contain'
      : 'm-0 block aspect-video w-full object-cover';

  return (
    <>
      <figure className="group my-6 overflow-hidden rounded-xl border border-fd-border bg-fd-card">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Expand visual: ${caption || alt}`}
          className="relative block w-full cursor-zoom-in text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-fd-ring"
        >
          <img src={src} alt={alt} loading="lazy" className={imgClassName} />
          <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-md border border-white/20 bg-zinc-950/75 px-2 py-1 text-[11px] font-medium text-zinc-100 backdrop-blur-xs transition-opacity sm:opacity-80 sm:group-hover:opacity-100">
            <Maximize2 className="h-3 w-3" />
            Zoom
          </span>
        </button>
        {(caption || credit) && (
          <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-fd-border bg-fd-muted/40 px-4 py-2.5 text-xs text-fd-muted-foreground">
            {caption && <span className="font-medium text-fd-foreground/85">{caption}</span>}
            {credit && <span className="opacity-75">Credit: {credit}</span>}
          </figcaption>
        )}
      </figure>

      <LightboxModal
        open={open}
        onClose={() => setOpen(false)}
        title={caption || alt}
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
          src={src}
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
}: {
  src?: string;
  alt?: string;
  className?: string;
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
        <img
          src={src}
          alt={alt || ''}
          loading="lazy"
          className={`m-0 block w-full object-cover ${className || ''}`}
        />
        <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-md border border-white/20 bg-zinc-950/75 px-2 py-1 text-[11px] font-medium text-zinc-100 backdrop-blur-xs">
          <Maximize2 className="h-3 w-3" />
          Zoom
        </span>
      </button>

      <LightboxModal
        open={open}
        onClose={() => setOpen(false)}
        title={alt || 'Image'}
      >
        <img
          src={src}
          alt={alt || ''}
          className="mx-auto block max-h-[100dvh] w-full object-contain"
        />
      </LightboxModal>
    </>
  );
}
