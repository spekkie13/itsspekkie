"use client";

import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { useLocale } from "@/lib/locale-context";
import type { Locale } from "@/lib/translations";

const DAY_TO_INDEX: Record<string, number> = {
  Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6,
};

function getUpcomingStreams() {
  const scheduledDays = siteConfig.schedule
    .filter((s): s is { day: string; time: string } => s.time !== null)
    .map((s) => ({ dayIndex: DAY_TO_INDEX[s.day], day: s.day, time: s.time }));

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const streams: { date: Date; day: string; time: string }[] = [];

  for (let i = 0; i < 7; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    const scheduled = scheduledDays.find((s) => s.dayIndex === date.getDay());
    if (scheduled) {
      streams.push({ date, day: scheduled.day, time: scheduled.time });
    }
  }

  return streams;
}

function formatDate(date: Date, locale: Locale) {
  const formatted = date.toLocaleDateString(locale === "nl" ? "nl-NL" : "en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

function isToday(date: Date) {
  const now = new Date();
  return (
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() === now.getDate()
  );
}

export function SchedulePageContent() {
  const { locale, t } = useLocale();
  const todayShort = new Date().toLocaleDateString("en-US", { weekday: "short" });
  const upcomingStreams = getUpcomingStreams();


  return (
    <div className="wrap min-h-screen py-28">
      <header className="mb-12 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <h1 className="h-page">{t.schedulePage.title}</h1>
        <Link href="/events" className="link-arrow min-h-11">{t.events.allEvents}</Link>
      </header>

      <section aria-labelledby="weekly-schedule">
        <h2 id="weekly-schedule" className="mb-4 text-xl font-medium">{t.schedulePage.weeklyLabel}</h2>
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
          {siteConfig.schedule.map(({ day, time }, index) => (
            <li
              key={day}
              className={`rounded-xl border p-4 ${day === todayShort ? "border-white/40" : "border-stage-line"} ${time ? "bg-stage-raised" : "border-dashed"}`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-2 text-sm text-white/70">
                <span>{t.days[index]}</span>
                {day === todayShort && <span className="text-xs text-white/70">{t.schedulePage.today}</span>}
              </div>
              <p className="mt-2 font-mono text-lg tabular-nums">{time ?? "—"}</p>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-white/60">{t.schedulePage.allTimesCet}</p>
      </section>

      <section className="mt-12" aria-labelledby="upcoming-streams">
        <h2 id="upcoming-streams" className="mb-4 text-xl font-medium">{t.schedulePage.upcomingLabel}</h2>
        <ul className="divide-y divide-stage-line border-y border-stage-line">
          {upcomingStreams.map((stream) => (
            <li key={stream.date.toISOString()} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-4">
              <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
                <span className="font-semibold">{formatDate(stream.date, locale)}</span>
                <span className="font-mono tabular-nums text-white/70">{stream.time}</span>
              </div>
              {isToday(stream.date) && (
                <a
                  href={siteConfig.socials.twitch.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  {t.schedulePage.watchLive}
                </a>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
