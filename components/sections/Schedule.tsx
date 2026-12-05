"use client";

import Link from "next/link";
import { useLocale } from "@/lib/locale-context";
import { amsterdam, type StreamSchedule } from "@/lib/schedule";
import { useClientNow } from "@/lib/use-client-now";
import { VacationNote } from "@/components/ui/VacationNote";
import { DayTimes, KindLegend } from "@/components/ui/ScheduleKind";

// Home "Stream" screen: the weekly schedule.
export function Schedule({ schedule }: { schedule: StreamSchedule }) {
  const { t } = useLocale();
  const now = useClientNow();
  const today = now ? amsterdam(now).weekday : null;

  return (
    <section className="border-t border-stage-line py-10 md:py-14">
      <div className="wrap">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-6">
          <h2 className="h-section">{t.scheduleSection.title}</h2>
          <Link href="/schedule" className="link-arrow min-h-11">
            {t.scheduleSection.fullSchedule}
          </Link>
        </div>

        {/* Phones list only the days with something on; the full week reads at tablet width and up. */}
        <div className="grid grid-cols-3 gap-2 md:grid-cols-7">
          {schedule.week.map(({ day, time }, i) => {
            const isToday = i === today;
            const uploads = schedule.uploadWeek[i];
            const busy = Boolean(time) || uploads.length > 0;
            return (
              <div
                key={day}
                className={[
                  "rounded-xl border px-3 py-3 sm:px-4",
                  busy ? "spotlight bg-stage-raised" : "max-md:hidden border-dashed",
                  isToday && busy ? "border-white/40" : "border-stage-line",
                ].join(" ")}
              >
                <p className="text-sm text-white/60">{t.days[i]}</p>
                {busy ? (
                  <DayTimes stream={time} uploads={uploads} today={isToday} />
                ) : (
                  <p className="mt-2 font-mono text-lg tabular-nums text-white/55">–</p>
                )}
                {isToday && busy && (
                  <p className="mt-2 text-xs text-white/80">{t.schedulePage.today}</p>
                )}
              </div>
            );
          })}
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <p className="text-sm text-white/55">
            {t.scheduleSection.allTimesIn} {schedule.zone}
          </p>
          {schedule.uploadWeek.some((day) => day.length > 0) && <KindLegend />}
        </div>
        {schedule.vacation && <VacationNote vacation={schedule.vacation} className="mt-4" />}
      </div>
    </section>
  );
}
