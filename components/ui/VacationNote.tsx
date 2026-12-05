"use client";

import { useLocale } from "@/lib/locale-context";
import { formatDate, type StreamSchedule } from "@/lib/schedule";

// Shown while Twitch vacation mode is on or coming up, since the weekly grid keeps the usual days.
export function VacationNote({
  vacation,
  className = "",
}: {
  vacation: NonNullable<StreamSchedule["vacation"]>;
  className?: string;
}) {
  const { locale, t } = useLocale();
  const day = (iso: string) => formatDate(iso, locale, { day: "numeric", month: "short" });

  return (
    <p className={`rounded-xl border border-stage-line bg-stage-raised px-4 py-3 text-white/80 ${className}`}>
      {t.schedulePage.breakFrom} {day(vacation.start)} {t.schedulePage.breakTo} {day(vacation.end)}
    </p>
  );
}
