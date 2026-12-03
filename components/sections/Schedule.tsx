"use client";

import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { useLocale } from "@/lib/locale-context";

// Home "Stream" screen: the weekly schedule.
export function Schedule() {
  const { t } = useLocale();
  const today = new Date().toLocaleDateString("en-US", { weekday: "short" });

  return (
    <section className="border-t border-stage-line py-10 md:py-14">
      <div className="wrap">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-6">
          <h2 className="h-section">{t.scheduleSection.title}</h2>
          <Link href="/schedule" className="link-arrow min-h-11">
            {t.scheduleSection.fullSchedule}
          </Link>
        </div>

        {/* Phones list only the stream days; the full week reads at tablet width and up. */}
        <div className="grid grid-cols-3 gap-2 md:grid-cols-7">
          {siteConfig.schedule.map(({ day, time }, i) => {
            const isToday = day === today;
            return (
              <div
                key={day}
                className={[
                  "rounded-xl border px-3 py-3 sm:px-4",
                  time ? "bg-stage-raised" : "max-md:hidden border-dashed",
                  isToday && time ? "border-white/40" : "border-stage-line",
                ].join(" ")}
              >
                <p className="text-sm text-white/60">{t.days[i]}</p>
                <p className={`mt-2 font-mono text-lg tabular-nums ${time ? "text-white" : "text-white/55"}`}>
                  {time ?? "–"}
                </p>
                {isToday && time && (
                  <p className="mt-2 text-xs text-white/80">{t.schedulePage.today}</p>
                )}
              </div>
            );
          })}
        </div>
        <p className="mt-4 text-sm text-white/55">{t.scheduleSection.allTimesCet}</p>
      </div>
    </section>
  );
}
