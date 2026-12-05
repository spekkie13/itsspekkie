"use client";

import { useEffect } from "react";

// One listener for the whole site: tells the .spotlight card under the pointer where the pointer is,
// so its light (see globals.css) can follow it. Writes CSS variables directly; nothing re-renders.
export function Spotlight() {
  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const onMove = (e: PointerEvent) => {
      if (!finePointer.matches || !(e.target instanceof Element)) return;
      const card = e.target.closest<HTMLElement>(".spotlight");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--y", `${e.clientY - rect.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);

  return null;
}
