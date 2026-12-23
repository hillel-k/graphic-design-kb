'use client';

import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Maximize2, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useBackToClose } from '@/lib/use-back-to-close';

type ZoomLevel = 'fit' | '1.6' | '2.4';

export function LightboxModal({
  open,
  onClose,
  title,
  subtitle,
  controls,
  footer,
  defaultMobileZoom = 'fit',
  wideSvgMode = false,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  controls?: React.ReactNode;
  footer?: React.ReactNode;
  defaultMobileZoom?: ZoomLevel;
  wideSvgMode?: boolean;
  children: React.ReactNode;
}) {
  const [mounted, setMounted] = useState(false);
  const [zoom, setZoom] = useState<ZoomLevel>('fit');

  useBackToClose(open, onClose);

  const viewport = useRef<HTMLDivElement>(null);
  // Where to look after a zoom change, as fractions of the content; the middle unless a double-tap chose a spot.
  const focus = useRef({ x: 0.5, y: 0.5 });
  useEffect(() => {
    const v = viewport.current;
    if (!v) return;
    v.scrollTo(focus.current.x * v.scrollWidth - v.clientWidth / 2, focus.current.y * v.scrollHeight - v.clientHeight / 2);
    focus.current = { x: 0.5, y: 0.5 };
  }, [zoom]);
  const onDoubleTap = (e: React.MouseEvent) => {
    const v = viewport.current;
    if (!v || (e.target as Element).closest('button, a, input')) return;
    const r = v.getBoundingClientRect();
    focus.current = {
      x: (v.scrollLeft + e.clientX - r.left) / v.scrollWidth,
      y: (v.scrollTop + e.clientY - r.top) / v.scrollHeight,
    };
    setZoom(zoom === 'fit' ? '2.4' : 'fit');
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    if (typeof window !== 'undefined' && window.innerWidth < 640) {
      setZoom(defaultMobileZoom);
    } else {
      setZoom('fit');
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose, defaultMobileZoom]);

  if (!mounted || !open) return null;

  const zoomWidthStyle: React.CSSProperties | undefined =
    zoom === 'fit'
      ? undefined
      : wideSvgMode
        ? { minWidth: zoom === '1.6' ? '680px' : '1020px', width: zoom === '1.6' ? '160%' : '240%' }
        : { width: zoom === '1.6' ? '160%' : '240%', maxWidth: 'none' };

  return createPortal(
    <div
      data-zoomed={zoom === 'fit' ? undefined : true}
      className="kb-viewer fixed inset-0 z-[1100] flex flex-col bg-zinc-950/95 text-zinc-100 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={title || 'Expanded visual viewer'}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Top Bar */}
      <div className="order-last flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-zinc-800 bg-zinc-950/90 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] sm:order-none sm:border-t-0 sm:border-b sm:px-5 sm:pb-2.5">
        {/* The caption already names the picture on a phone. */}
        <div className={`min-w-0 flex-1 pr-2 ${footer ? 'hidden sm:block' : ''}`}>
          {title && (
            <div className="truncate text-xs font-semibold text-zinc-100 sm:text-sm">
              {title}
            </div>
          )}
          {subtitle && (
            <div className="truncate text-[11px] text-zinc-400">{subtitle}</div>
          )}
        </div>

        <div className="ml-auto flex items-center gap-1.5">
          {(
            [
              { id: 'fit', label: 'Fit' },
              { id: '1.6', label: '1.6×' },
              { id: '2.4', label: '2.4×' },
            ] as { id: ZoomLevel; label: string }[]
          ).map((z) => (
            <button
              key={z.id}
              type="button"
              onClick={() => setZoom(z.id)}
              className={`inline-flex min-h-8 items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-medium transition-colors ${
                zoom === z.id
                  ? 'border-zinc-100 bg-zinc-100 text-zinc-950'
                  : 'border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-zinc-500 hover:text-white'
              }`}
            >
              {z.id === 'fit' ? (
                <ZoomOut className="h-3 w-3" />
              ) : (
                <ZoomIn className="h-3 w-3" />
              )}
              {z.label}
            </button>
          ))}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="ml-1 inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-zinc-700 bg-zinc-900 p-1.5 text-zinc-200 transition-colors hover:border-zinc-500 hover:bg-zinc-800 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Optional Interactive Diagram Controls */}
      {controls && (
        <div className="flex shrink-0 flex-wrap items-center gap-1.5 border-b border-fd-border bg-fd-card/95 px-3 py-2 text-fd-foreground sm:px-5">
          {controls}
        </div>
      )}

      {/* Scrollable / Pannable Viewport */}
      <div
        ref={viewport}
        onDoubleClick={onDoubleTap}
        className="flex-1 touch-manipulation overflow-auto p-3 sm:p-6"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div
          className={
            zoom === 'fit'
              ? 'mx-auto flex min-h-full w-full max-w-5xl flex-col items-center justify-center'
              : 'mx-auto flex min-h-full flex-col justify-center'
          }
          style={zoomWidthStyle}
        >
          <div className="w-full">{children}</div>
        </div>
      </div>

      {/* Footer Caption / Pan Hint */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-zinc-800 bg-zinc-950/90 px-3 py-2 text-[11px] text-zinc-400 sm:px-5">
        <div className="min-w-0 flex-1">{footer}</div>
        <span className="shrink-0 opacity-75">
          {zoom === 'fit' ? 'Double-tap to zoom' : 'Drag to move · double-tap to fit'}
        </span>
      </div>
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
        subtitle={credit ? `Credit: ${credit}` : undefined}
        defaultMobileZoom="fit"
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
          className="mx-auto block max-h-[82dvh] w-full rounded-lg object-contain"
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
        defaultMobileZoom="fit"
      >
        <img
          src={src}
          alt={alt || ''}
          className="mx-auto block max-h-[82dvh] w-full rounded-lg object-contain"
        />
      </LightboxModal>
    </>
  );
}
