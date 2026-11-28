"use client";

import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { useLocale } from "@/lib/locale-context";

const card =
  "card-press group flex flex-col rounded-xl border border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06] hover:border-white/[0.16] p-6";

export function WorkTeaser() {
  const { t } = useLocale();
  const featured = siteConfig.projects[0];

  return (
    <section className="py-20 px-6 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto">
        <p className="eyebrow mb-2">{t.work.eyebrow}</p>
        <h2 className="h-section mb-10">{t.work.title}</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link href="/code" className={card}>
            <p className="text-sm text-white/40 mb-3">{t.work.codeLabel}</p>
            <h3 className="font-display font-bold text-2xl text-white mb-2">{featured.name}</h3>
            <p className="text-[15px] text-white/60 leading-relaxed mb-6">{t.code.projects[featured.id]}</p>
            <span className="link-arrow mt-auto group-hover:text-white">{t.work.allProjects}</span>
          </Link>

          <Link href="/music" className={card}>
            <p className="text-sm text-white/40 mb-3">{siteConfig.spotify ? "Spotify" : t.work.musicLabel}</p>
            <h3 className="font-display font-bold text-2xl text-white mb-2">{t.music.title}</h3>
            <p className="text-[15px] text-white/60 leading-relaxed mb-6">
              {siteConfig.spotify ? t.music.intro : t.music.comingSoon}
            </p>
            <span className="link-arrow mt-auto group-hover:text-white">{t.work.toMusic}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
