"use client";

import Link from "next/link";
import { Fragment } from "react";
import { siteConfig } from "@/lib/config";
import { useLocale } from "@/lib/locale-context";

const roles = [
  { role: "stream", href: "/schedule" },
  { role: "code", href: "/code" },
  { role: "music", href: "/music" },
] as const;

export function Hero() {
  const { t } = useLocale();

  return (
    <section className="min-h-[90svh] flex flex-col justify-center pt-14">
      <div className="reveal max-w-6xl w-full mx-auto px-6 py-24">
        <p className="flex flex-wrap items-center gap-x-2 text-sm font-medium text-white/45 mb-6">
          {roles.map(({ role, href }, i) => (
            <Fragment key={role}>
              {i > 0 && <span aria-hidden="true">·</span>}
              <Link href={href} className="hover:text-white transition-colors">
                {t.about.roles[role].title}
              </Link>
            </Fragment>
          ))}
          <span aria-hidden="true">·</span>
          <span>{siteConfig.location}</span>
        </p>

        <h1 className="font-display font-extrabold uppercase text-white leading-[0.85] tracking-[-0.02em] text-[clamp(80px,16vw,184px)] mb-8">
          Spekkie
        </h1>

        <p className="max-w-lg text-lg text-white/60 leading-relaxed mb-10">
          {t.hero.tagline}
        </p>

        <div className="flex flex-wrap gap-3">
          <a href={siteConfig.socials.twitch.url} target="_blank" rel="noopener noreferrer" className="btn-primary">
            {t.hero.watchLive}
          </a>
          <Link href="/about" className="btn-ghost">
            {t.hero.aboutMe}
          </Link>
        </div>
      </div>
    </section>
  );
}
