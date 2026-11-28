"use client";

import { siteConfig } from "@/lib/config";
import { useLocale } from "@/lib/locale-context";

export function StatsBar() {
  const { t } = useLocale();
  const stats = [
    { value: siteConfig.stats.twitchFollowers, label: t.stats.twitch },
    { value: siteConfig.stats.youtubeSubs, label: t.stats.youtube },
    { value: siteConfig.stats.yearsCreating, label: t.stats.years },
    { value: String(siteConfig.projects.length), label: t.stats.projects },
  ];

  return (
    <section className="border-y border-white/[0.06] bg-navy-950/60">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 divide-x divide-white/[0.06]">
        {stats.map(({ value, label }) => (
          <div key={label} className="px-8 py-7">
            <p className="font-display font-extrabold text-3xl text-gold-400 leading-none tracking-tight">
              {value}
            </p>
            <p className="text-sm text-white/40 mt-2">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
