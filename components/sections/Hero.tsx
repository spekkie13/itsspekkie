"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { siteConfig } from "@/lib/config";
import { useLocale } from "@/lib/locale-context";
import type { StreamSchedule } from "@/lib/schedule";
import { TwitchPlayer } from "@/components/ui/TwitchPlayer";
import { CountUp } from "@/components/ui/CountUp";

const roles = [
  { role: "stream", href: "/schedule" },
  { role: "code", href: "/code" },
  { role: "music", href: "/music" },
] as const;

export function Hero({ schedule }: { schedule: StreamSchedule }) {
  const { t } = useLocale();
  const streamDays = schedule.week
    .map((s, i) => (s.time ? t.days[i] : null))
    .filter(Boolean)
    .join(" · ");
  const streamTime = schedule.week.find((s) => s.time)?.time;

  const facts = [
    { value: siteConfig.stats.twitchFollowers, label: t.stats.twitch },
    { value: siteConfig.stats.youtubeSubs, label: t.stats.youtube },
    { value: siteConfig.stats.yearsCreating, label: t.stats.years },
  ];

  return (
    <section className="pb-12 pt-24 md:pb-16 md:pt-28">
      {/* Phones read intro, player, stats. On desktop the player shares the intro row. */}
      <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-12">
        <div className="reveal relative min-w-0 rounded-2xl bg-brand p-5 [&_:focus-visible]:outline-stage text-stage sm:p-8 lg:col-span-6 lg:row-start-1">
          <Image
            src="/brand/spekkie-badge.png"
            alt=""
            width={112}
            height={112}
            priority
            className="mb-1 ml-auto h-16 w-16 sm:h-28 sm:w-28"
          />
          <h1 className="font-display font-semibold leading-[0.92] tracking-[-0.04em]">
            <span className="block text-2xl sm:text-4xl">{t.hero.greeting}</span>
            <span className="block text-[clamp(2.75rem,10vw,6rem)] sm:text-[clamp(4.5rem,7vw,6rem)]">
              {siteConfig.displayName}
            </span>
          </h1>

          <p className="mt-3 flex flex-wrap items-center gap-x-2 text-base font-semibold sm:gap-x-3 sm:text-lg">
            {roles.map(({ role, href }, i) => (
              <Fragment key={role}>
                {i > 0 && <span aria-hidden="true" className="text-stage/65">·</span>}
                <Link href={href} className="inline-flex min-h-11 items-center hover:underline">
                  {t.about.roles[role].title}
                </Link>
              </Fragment>
            ))}
          </p>

          <p className="mt-2 max-w-[38ch] leading-relaxed text-stage/90">{t.hero.tagline}</p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href={siteConfig.socials.twitch.url} target="_blank" rel="noopener noreferrer" className="btn bg-stage text-white hover:bg-stage-raised">
              {t.hero.watchLive}
            </a>
            <Link href="/about" className="btn border border-stage/40 text-stage hover:border-stage">
              {t.hero.aboutMe}
            </Link>
          </div>
        </div>

        {/* isolate: keeps the live halo behind the player inside this box's stacking. */}
        <div className="relative isolate min-w-0 lg:col-span-6 lg:col-start-7 lg:row-start-1">
          <TwitchPlayer upcoming={schedule.upcoming} />
        </div>

        <div className="reveal-late min-w-0 lg:col-span-6 lg:row-start-2">
          <dl className="grid grid-cols-3 gap-x-3 gap-y-5 sm:gap-x-8 border-t border-stage-line pt-6">
            <div className="col-span-3">
              <dt className="text-sm text-white/55">{t.hero.liveOn}</dt>
              <dd className="mt-1 font-mono text-[15px] text-white whitespace-nowrap">
                {streamDays} {streamTime}
              </dd>
            </div>
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="text-sm text-white/55">{f.label}</dt>
                <dd className="mt-1 font-mono text-[15px] text-white tabular-nums"><CountUp value={f.value} /></dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
