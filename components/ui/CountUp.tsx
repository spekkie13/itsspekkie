"use client";

import { useEffect, useLayoutEffect, useRef } from "react";

// useLayoutEffect warns during server rendering; the effect only matters in the browser anyway.
const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const DURATION = 900;
// Ease-out exponential: quick start, long soft landing.
const easeOutExpo = (p: number) => (p >= 1 ? 1 : 1 - Math.pow(2, -10 * p));

// A stat such as "2.5K", "400+" or "7+" that counts up from zero when it comes into view.
// The server HTML (and screen readers) always get the real value; the count is visual only and is
// skipped for reduced motion or values that don't start with a number. Frames write the text node
// React rendered (not React state), so counting doesn't re-render and React keeps owning the node.
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useBrowserLayoutEffect(() => {
    const match = /^(\d+(?:\.\d+)?)(.*)$/.exec(value);
    const el = ref.current;
    const text = el?.firstChild;
    if (!match || !el || !(text instanceof Text) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const target = parseFloat(match[1]);
    const decimals = match[1].split(".")[1]?.length ?? 0;
    const show = (n: number) => {
      text.nodeValue = n.toFixed(decimals) + match[2];
    };
    let frame = 0;

    // Before the first paint (or, after hydration, before it scrolls into view): start from zero.
    show(0);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          const progress = Math.min((now - start) / DURATION, 1);
          show(target * easeOutExpo(progress));
          if (progress < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      text.nodeValue = value;
    };
  }, [value]);

  return (
    <>
      <span ref={ref} aria-hidden="true">{value}</span>
      <span className="sr-only">{value}</span>
    </>
  );
}
