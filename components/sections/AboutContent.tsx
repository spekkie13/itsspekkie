"use client";

import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { useLocale } from "@/lib/locale-context";
import { Timeline } from "@/components/sections/Timeline";

const roles = ["stream", "code", "music"] as const;
const roleHref = { stream: "/schedule", code: "/code", music: "/music" } as const;

export function AboutContent() {
  const { t } = useLocale();

  return (
    <div className="pt-28 pb-20 px-6 min-h-screen">
      <div className="max-w-3xl mx-auto">
        <h1 className="h-page mb-10">
          Spekkie
        </h1>

        {siteConfig.photo && (
          <div className="relative w-full aspect-[16/9] mb-10 rounded-xl overflow-hidden border border-white/[0.08]">
            <Image src={siteConfig.photo} alt="Spekkie" fill priority className="object-cover" sizes="(min-width: 768px) 768px, 100vw" />
          </div>
        )}

        <p className="text-lg text-white/70 leading-relaxed">{t.about.intro}</p>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-2">
          {roles.map((role) => (
            <div key={role} className="spotlight rounded-lg border border-white/[0.08] bg-white/[0.03] px-4 py-3">
              <p className="text-xs text-white/40 mb-1">
                {t.about.currentlyLabel} · {t.hero.roles[role]}
              </p>
              <p className="text-[15px] text-white/80">{t.about.currently[role]}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 space-y-14">
          {roles.map((role) => (
            <section key={role} id={role} className="scroll-reveal scroll-mt-24">
              <h2 className="h-section mb-4">
                {t.about.roles[role].title}
              </h2>
              <p className="text-white/60 leading-relaxed mb-4">{t.about.roles[role].body}</p>
              <Link href={roleHref[role]} className="link-arrow">{t.nav[role]}</Link>
            </section>
          ))}
        </div>

        <Timeline />

        <div className="mt-14 flex gap-3 flex-wrap">
          <a
            href={siteConfig.socials.twitch.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            {t.about.watchTwitch}
          </a>
          <a
            href={siteConfig.socials.youtube.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            {t.about.youtube}
          </a>
        </div>
      </div>
    </div>
  );
}
