"use client";

import { useLocale } from "@/lib/locale-context";

export type ScheduleKind = "stream" | "upload";

// The coloured dot that marks a schedule entry as a stream (yellow) or a YouTube upload (red).
// `pulse` makes it glow, for what's on today.
export function KindDot({ kind, pulse = false }: { kind: ScheduleKind; pulse?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block h-1.5 w-1.5 shrink-0 rounded-full ${kind === "stream" ? "live-dot" : "upload-dot"}${pulse ? " glow-dot" : ""}`}
    />
  );
}

// A schedule day cell's times, stream and uploads in time order, each with its dot; today's glow.
export function DayTimes({ stream, uploads, today }: { stream: string | null; uploads: string[]; today: boolean }) {
  const { t } = useLocale();
  const entries = [
    ...(stream ? [{ kind: "stream" as const, time: stream }] : []),
    ...uploads.map((time) => ({ kind: "upload" as const, time })),
  ].sort((a, b) => a.time.localeCompare(b.time));
  return (
    <ul className="mt-2 space-y-1">
      {entries.map(({ kind, time }) => (
        <li key={`${kind}-${time}`} className="flex items-center gap-2">
          <KindDot kind={kind} pulse={today} />
          <span className="font-mono text-lg tabular-nums text-white">{time}</span>
          <span className="sr-only">{t.kinds[kind]}</span>
        </li>
      ))}
    </ul>
  );
}

// Explains the two dots; only needed once uploads are on the schedule.
export function KindLegend({ className = "" }: { className?: string }) {
  const { t } = useLocale();
  return (
    <p className={`flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-white/55 ${className}`}>
      <span className="inline-flex items-center gap-2"><KindDot kind="stream" />{t.kinds.stream}</span>
      <span className="inline-flex items-center gap-2"><KindDot kind="upload" />{t.kinds.upload}</span>
    </p>
  );
}
