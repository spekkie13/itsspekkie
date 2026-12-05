"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/lib/locale-context";

// Shows a value (an email address, an invite) as a button that copies it. On copy the icon turns
// into a check that draws itself and the label reads "Copied" for two seconds; screen readers hear
// it through a status line. Where the clipboard is unavailable, it selects the text instead.
export function CopyButton({ value, className = "" }: { value: string; className?: string }) {
  const { t } = useLocale();
  const [copied, setCopied] = useState(false);
  const textRef = useRef<HTMLSpanElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      if (textRef.current) {
        const range = document.createRange();
        range.selectNodeContents(textRef.current);
        window.getSelection()?.removeAllRanges();
        window.getSelection()?.addRange(range);
      }
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        data-copied={copied || undefined}
        className={`group inline-flex min-h-11 min-w-0 items-center gap-2 rounded-lg text-left text-sm text-white/60 transition-colors hover:text-white ${className}`}
      >
        <span ref={textRef} className="min-w-0 break-all font-mono">{value}</span>
        <span className="relative h-4 w-4 shrink-0" aria-hidden="true">
          <svg className="copy-icon absolute inset-0" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
            <path d="M10.5 3.5v-.5a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h.5" />
          </svg>
          <svg className="check-icon absolute inset-0 text-brand" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path pathLength={1} d="M3 8.5l3.2 3.2L13 4.5" />
          </svg>
        </span>
        {/* Both labels share one grid cell, so the button keeps its width when the label changes. */}
        <span className="grid shrink-0 text-xs">
          <span className={`col-start-1 row-start-1 transition-opacity ${copied ? "opacity-0" : ""}`} aria-hidden={copied}>{t.copy.copy}</span>
          <span className={`col-start-1 row-start-1 text-brand transition-opacity ${copied ? "" : "opacity-0"}`} aria-hidden={!copied}>{t.copy.copied}</span>
        </span>
      </button>
      <span role="status" className="sr-only">{copied ? t.copy.announce : ""}</span>
    </>
  );
}
