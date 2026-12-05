"use client";

import { siteConfig } from "@/lib/config";
import { useLocale } from "@/lib/locale-context";

// "2019" -> 2019; "2024-09" -> "Sep 2024" / "sep 2024", in the site language.
function formatMilestone(date: string, locale: string) {
  const [year, month] = date.split("-");
  if (!month) return year;
  return new Intl.DateTimeFormat(locale === "nl" ? "nl-NL" : "en-US", { month: "short", year: "numeric", timeZone: "UTC" })
    .format(new Date(Date.UTC(Number(year), Number(month) - 1, 1)))
    .replace(".", "");
}

// The milestones from siteConfig.timeline on a line that draws itself as you scroll; each one fades
// in as it arrives. Without scroll-driven animations the line and the cards are simply there.
export function Timeline() {
  const { locale, t } = useLocale();

  return (
    <section aria-labelledby="timeline" className="mt-16">
      <h2 id="timeline" className="h-section mb-8">{t.timeline.title}</h2>
      <ol className="timeline relative space-y-4 pl-8">
        {siteConfig.timeline.map(({ id, date, role }) => {
          const item = t.timeline.items[id];
          return (
            <li key={id} className="scroll-reveal relative">
              <span aria-hidden="true" className="absolute -left-8 top-6 h-4 w-4 rounded-full border-2 border-brand bg-stage" />
              <article className="spotlight rounded-xl border border-stage-line bg-stage-raised p-5">
                <p className="flex flex-wrap items-baseline gap-x-3 text-sm">
                  <time dateTime={date} className="font-mono text-brand">{formatMilestone(date, locale)}</time>
                  <span className="text-white/55">{t.hero.roles[role]}</span>
                </p>
                <h3 className="mt-2 text-lg font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-1 leading-relaxed text-white/65">{item.body}</p>
              </article>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
