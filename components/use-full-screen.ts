'use client';

/* Full screen for our own frame and controls. Where the browser cannot make an element full screen
   (iPhone), the frame is lifted to the top layer as a popover, which covers the page the same way. */
import { useEffect, useState, type RefObject } from 'react';

const lifted = (el: HTMLElement) => el.hasAttribute('popover');

export function useFullScreen(box: RefObject<HTMLDivElement | null>) {
  const [full, setFull] = useState(false);

  const lift = () => {
    const el = box.current!;
    el.popover = 'manual';
    el.showPopover();
  };

  const enter = () => {
    const el = box.current!;
    setFull(true);
    if (el.requestFullscreen) el.requestFullscreen().catch(lift);
    else lift();
  };

  const leave = () => {
    const el = box.current!;
    if (document.fullscreenElement === el) void document.exitFullscreen();
    if (lifted(el)) {
      el.hidePopover();
      el.removeAttribute('popover');
    }
    setFull(false);
  };

  // The browser's own way out (Escape, a swipe) must put the small player back.
  useEffect(() => {
    if (!full) return;
    const changed = () => {
      if (!document.fullscreenElement && !lifted(box.current!)) setFull(false);
    };
    document.addEventListener('fullscreenchange', changed);
    return () => document.removeEventListener('fullscreenchange', changed);
  }, [full, box]);

  return { full, enter, leave };
}
