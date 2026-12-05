"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const emotes = [
  { name: "Hi", src: "/mascot/emotes/hi.png" },
  { name: "Hype", src: "/mascot/emotes/hype.png" },
  { name: "Focus", src: "/mascot/emotes/focus.png" },
  { name: "Love", src: "/mascot/emotes/love.png" },
  { name: "Shock", src: "/mascot/emotes/shock.png" },
  { name: "Dance", src: "/mascot/emotes/dance.gif" },
  { name: "Rip", src: "/mascot/emotes/rip.png" },
];
// Enough copies of the set that the row never shows its end, even at the full 1232px width.
const COPIES = 4;
const SPEED = 36; // px per second
const RESUME_AFTER = 1500; // ms after a drag before it drifts again

// Spekkie's emotes drifting past. Hovering glides it to a stop rather than freezing it, and it can be
// dragged with a mouse or a finger. The speed eases with real elapsed time, so it runs the same at
// 60Hz and 120Hz, and it only animates while on screen. Reduced motion: a still, wrapped row.
export function EmoteRow() {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const view = viewport.current;
    const row = track.current;
    if (!view || !row || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let offset = 0;
    let speed = 0;
    let last = 0;
    let frame = 0;
    let running = false;
    let hovering = false;
    let dragging = false;
    let dragX = 0;
    let dragOffset = 0;
    let resumeAt = 0;

    const tick = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.1) : 0;
      last = now;
      const target = hovering || dragging || now < resumeAt ? 0 : SPEED;
      speed += (target - speed) * (1 - Math.exp(-dt * 3));
      if (!dragging) offset -= speed * dt;
      // Keep the offset within one set's width, so the copies loop seamlessly.
      const period = row.scrollWidth / COPIES;
      if (period > 0) {
        offset %= period;
        if (offset > 0) offset -= period;
      }
      row.style.transform = `translate3d(${offset}px, 0, 0)`;
      frame = requestAnimationFrame(tick);
    };
    const start = () => {
      if (running) return;
      running = true;
      last = 0;
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };
    const observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
    observer.observe(view);

    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === "mouse") hovering = true;
    };
    const onLeave = () => {
      hovering = false;
    };
    const onDown = (e: PointerEvent) => {
      dragging = true;
      dragX = e.clientX;
      dragOffset = offset;
      view.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (dragging) offset = dragOffset + (e.clientX - dragX);
    };
    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      resumeAt = performance.now() + RESUME_AFTER;
    };
    view.addEventListener("pointerenter", onEnter);
    view.addEventListener("pointerleave", onLeave);
    view.addEventListener("pointerdown", onDown);
    view.addEventListener("pointermove", onMove);
    view.addEventListener("pointerup", onUp);
    view.addEventListener("pointercancel", onUp);

    return () => {
      observer.disconnect();
      stop();
      view.removeEventListener("pointerenter", onEnter);
      view.removeEventListener("pointerleave", onLeave);
      view.removeEventListener("pointerdown", onDown);
      view.removeEventListener("pointermove", onMove);
      view.removeEventListener("pointerup", onUp);
      view.removeEventListener("pointercancel", onUp);
      row.style.transform = "";
    };
  }, []);

  return (
    // pan-y: vertical swipes still scroll the page; sideways ones drag the row.
    <div ref={viewport} className="edge-fade cursor-grab touch-pan-y select-none overflow-hidden py-2 active:cursor-grabbing motion-reduce:cursor-auto">
      <ul ref={track} className="flex w-max motion-reduce:w-auto motion-reduce:flex-wrap motion-reduce:gap-y-4">
        {Array.from({ length: COPIES }, (_, copy) =>
          emotes.map((emote) => (
            <li
              key={`${copy}-${emote.name}`}
              // Only the first set is real content; the copies are there for the loop.
              aria-hidden={copy > 0 || undefined}
              className={`flex w-28 shrink-0 flex-col items-center gap-2 ${copy > 0 ? "motion-reduce:hidden" : ""}`}
            >
              <Image src={emote.src} alt="" width={72} height={72} draggable={false} unoptimized={emote.src.endsWith(".gif")} className="h-[72px] w-[72px]" />
              <span className="text-sm text-white/60">{emote.name}</span>
            </li>
          )),
        )}
      </ul>
    </div>
  );
}
