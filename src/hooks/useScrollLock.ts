"use client";

import { useEffect } from "react";

let lockCount = 0;
let previousOverflow = "";
let previousPaddingRight = "";

/**
 * Locks background scrolling for overlays. Reference-counted so the mobile menu and the
 * conversation dialog can never leave the page locked after both have closed.
 */
export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return;

    const body = document.body;

    if (lockCount === 0) {
      const scrollbar = window.innerWidth - document.documentElement.clientWidth;
      previousOverflow = body.style.overflow;
      previousPaddingRight = body.style.paddingRight;
      body.style.overflow = "hidden";
      if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;
      body.dataset.scrollLocked = "true";
    }

    lockCount += 1;

    return () => {
      lockCount = Math.max(0, lockCount - 1);
      if (lockCount > 0) return;
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPaddingRight;
      delete body.dataset.scrollLocked;
    };
  }, [active]);
}
