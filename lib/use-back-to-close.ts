'use client';

import { useEffect, useRef } from 'react';

/** While an overlay is open, the phone's back gesture closes it instead of leaving the page. */
export function useBackToClose(open: boolean, onClose: () => void) {
  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    if (!open) return;
    window.history.pushState({ ...window.history.state, kbOverlay: true }, '');
    const onPop = () => close.current();
    window.addEventListener('popstate', onPop);
    return () => {
      window.removeEventListener('popstate', onPop);
      // Closed by a button: drop the history entry we added.
      if (window.history.state?.kbOverlay) window.history.back();
    };
  }, [open]);
}
