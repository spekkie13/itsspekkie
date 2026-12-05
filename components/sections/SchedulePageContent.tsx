"use client";

import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { useLocale } from "@/lib/locale-context";
import { amsterdam, formatDate, isOver, isUploadOver, type Stream, type StreamSchedule, type Upload } from "@/lib/schedule";
import type { Clan } from "@/lib/coc";
import { useClientNow } from "@/lib/use-client-now";
import { VacationNote } from "@/components/ui/VacationNote";
import { DayTimes, KindDot, KindLegend } from "@/components/ui/ScheduleKind";
import { ClanSection } from "@/components/sections/ClanSection";
import { EmoteRow } from "@/components/ui/EmoteRow";

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

type Entry = { kind: "stream"; start: string; stream: Stream } | { kind: "upload"; start: string; upload: Upload };

export function SchedulePageContent({ schedule, clan }: { schedule: StreamSchedule; clan: Clan | null }) {
  const { locale, t } = useLocale();
  const now = useClientNow();
  const today = now ? amsterdam(now) : null;
  // The page is rebuilt every few minutes; once hydrated, drop streams and uploads that are over since.
  const upcoming = now ? schedule.upcoming.filter((s) => !isOver(s, now)) : schedule.upcoming;
  const uploads = now ? schedule.uploads.filter((u) => !isUploadOver(u, now)) : schedule.uploads;
  // Streams and uploads in one list by date; the dots only appear once there's more than one kind.
  const mixed = uploads.length > 0;
  const entries: Entry[] = [
    ...upcoming.map((stream) => ({ kind: "stream" as const, start: stream.start, stream })),
    ...uploads.map((upload) => ({ kind: "upload" as const, start: upload.start, upload })),
  ].sort((a, b) => Date.parse(a.start) - Date.parse(b.start));

  return (
    <div className="wrap min-h-screen py-28">
      <header className="mb-12 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <h1 className="h-page">{t.schedulePage.title}</h1>
        <Link href="/events" className="link-arrow min-h-11">{t.events.allEvents}</Link>
      </header>

      <section aria-labelledby="weekly-schedule">
        <h2 id="weekly-schedule" className="mb-4 text-xl font-medium">{t.schedulePage.weeklyLabel}</h2>
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
          {schedule.week.map(({ day, time }, index) => {
            const isToday = index === today?.weekday;
            const dayUploads = schedule.uploadWeek[index];
            const busy = Boolean(time) || dayUploads.length > 0;
            return (
              <li
                key={day}
                className={`rounded-xl border p-4 ${isToday ? "border-white/40" : "border-stage-line"} ${busy ? "spotlight bg-stage-raised" : "border-dashed"}`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-2 text-sm text-white/70">
                  <span>{t.days[index]}</span>
                  {isToday && <span className="text-xs text-white/70">{t.schedulePage.today}</span>}
                </div>
                {busy ? (
                  <DayTimes stream={time} uploads={dayUploads} today={isToday} />
                ) : (
                  <p className="mt-2 font-mono text-lg tabular-nums">—</p>
                )}
              </li>
            );
          })}
        </ul>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <p className="text-sm text-white/60">
            {t.schedulePage.allTimesIn} {schedule.zone}
          </p>
          {schedule.uploadWeek.some((d) => d.length > 0) && <KindLegend />}
        </div>
      </section>

      <section className="mt-12" aria-labelledby="upcoming-streams">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
          <h2 id="upcoming-streams" className="text-xl font-medium">{mixed ? t.schedulePage.upcomingAll : t.schedulePage.upcomingLabel}</h2>
          {schedule.calendarUrl && (
            <a href={schedule.calendarUrl} className="link-arrow min-h-11">{t.schedulePage.addToCalendar}</a>
          )}
        </div>
        {schedule.vacation && <VacationNote vacation={schedule.vacation} className="mb-4" />}
        {entries.length === 0 ? (
          <p className="text-white/60">{t.schedulePage.noUpcoming}</p>
        ) : (
          <ul className="divide-y divide-stage-line border-y border-stage-line">
            {entries.map((entry, index) => {
              const at = amsterdam(new Date(entry.start));
              const date = capitalize(formatDate(entry.start, locale, { weekday: "long", day: "numeric", month: "long" }));
              if (entry.kind === "upload") {
                const { upload } = entry;
                return (
                  // Several uploads can share a day and start, so the position keeps the key unique.
                  <li key={`upload-${upload.start}-${index}`} className="scroll-reveal py-4">
                    <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
                      <span className="font-semibold">{date}</span>
                      {!upload.dayOnly && <span className="font-mono tabular-nums text-white/70">{at.time}</span>}
                    </div>
                    <p className="mt-1 flex items-start gap-2 text-sm text-white/60">
                      <KindDot kind={upload.kind} pulse={at.date === today?.date} className="mt-[7px]" />
                      {[t.kinds[upload.kind], upload.title].filter(Boolean).join(" · ")}
                    </p>
                  </li>
                );
              }
              const { stream } = entry;
              const about = [stream.title, stream.category].filter(Boolean).join(" · ") || (mixed ? t.kinds.stream : "");
              return (
                <li key={`stream-${stream.start}`} className="scroll-reveal flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-4">
                  <div className="min-w-0">
                    <div className={`flex flex-wrap items-baseline gap-x-5 gap-y-1 ${stream.canceled ? "text-white/55 line-through" : ""}`}>
                      <span className="font-semibold">{date}</span>
                      <span className={`font-mono tabular-nums ${stream.canceled ? "" : "text-white/70"}`}>{at.time}</span>
                    </div>
                    {about && (
                      <p className="mt-1 flex items-start gap-2 text-sm text-white/60">
                        {mixed && <KindDot kind="stream" pulse={!stream.canceled && at.date === today?.date} className="mt-[7px]" />}
                        {about}
                      </p>
                    )}
                  </div>
                  {stream.canceled ? (
                    <span className="text-sm text-white/70">{t.schedulePage.cancelled}</span>
                  ) : (
                    at.date === today?.date && (
                      <a
                        href={siteConfig.socials.twitch.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary"
                      >
                        {t.schedulePage.watchLive}
                      </a>
                    )
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {clan && <ClanSection clan={clan} />}

      <section className="mt-12" aria-labelledby="emotes">
        <h2 id="emotes" className="mb-4 text-xl font-medium">{t.emotes.title}</h2>
        <EmoteRow />
      </section>
    </div>
  );
}
