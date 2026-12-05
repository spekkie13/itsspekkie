"use client";

import { useLocale } from "@/lib/locale-context";
import type { UploadKind, UploadSlot } from "@/lib/schedule";

export type ScheduleKind = "stream" | UploadKind;

// The coloured dot that marks a schedule entry as a stream (yellow) or a YouTube video or Short (red).
// `pulse` makes it glow, for what's on today. Next to text that can wrap, rows align it to the first
// line with a top margin (7px centres it on a 20px line).
export function KindDot({ kind, pulse = false, className = "" }: { kind: ScheduleKind; pulse?: boolean; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block h-1.5 w-1.5 shrink-0 rounded-full ${kind === "stream" ? "live-dot" : "upload-dot"}${pulse ? " glow-dot" : ""} ${className}`}
    />
  );
}

// A schedule day cell's entries, each with its dot: uploads planned for the day first, named since
// they have no time, then the stream and uploads in time order. Today's dots glow.
export function DayTimes({ stream, uploads, today }: { stream: string | null; uploads: UploadSlot[]; today: boolean }) {
  const { t } = useLocale();
  const entries: { kind: ScheduleKind; time: string | null }[] = [
    ...(stream ? [{ kind: "stream" as const, time: stream }] : []),
    ...uploads,
  ].sort((a, b) => (a.time ?? "").localeCompare(b.time ?? ""));
  return (
    <ul className="mt-2 space-y-1">
      {entries.map(({ kind, time }, index) => (
        <li key={index} className="flex items-center gap-2">
          <KindDot kind={kind} pulse={today} />
          {time ? (
            <>
              <span className="font-mono text-lg tabular-nums text-white">{time}</span>
              <span className="sr-only">{t.kinds[kind]}</span>
            </>
          ) : (
            <span className="text-sm leading-7 text-white/80">{t.kinds[kind]}</span>
          )}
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
      <span className="inline-flex items-center gap-2"><KindDot kind="video" />{t.kinds.youtube}</span>
    </p>
  );
}
