"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/lib/locale-context";
import { siteConfig } from "@/lib/config";

const overlay = siteConfig.projects.find((project) => project.id === "overlay");

export function WorkTeaser() {
  const { t } = useLocale();

  return (
    <section className="border-y border-stage-line bg-[#f2eee4] py-14 text-stage md:py-20 [&_:focus-visible]:outline-stage">
      <div className="wrap">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <h2 className="h-section !text-stage">{t.work.title}</h2>
          <Link href="/code" className="link-arrow min-h-11 !text-stage hover:underline">
            {t.work.allProjects}
          </Link>
        </div>

        {overlay && (
          <Link
            href="/code#overlay"
            className="card-press group grid overflow-hidden rounded-2xl border border-stage/25 bg-stage text-white md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] focus-visible:!outline-stage"
          >
            <Image
              src="/projects/stream-overlay.jpg"
              alt={t.work.overlayPreview}
              width={1280}
              height={720}
              sizes="(min-width: 768px) 60vw, 100vw"
              className="aspect-video w-full self-center object-cover"
            />
            <div className="flex flex-col justify-center border-t border-white/15 p-6 md:border-l md:border-t-0 lg:p-10">
              <h3 className="font-display text-3xl font-semibold tracking-tight lg:text-4xl">{overlay.name}</h3>
              <p className="mt-3 max-w-[32ch] leading-relaxed text-white/75">{t.work.overlaySummary}</p>
              <p className="mt-5 font-mono text-sm text-white/65">{overlay.stack.join(" · ")}</p>
              <span className="link-arrow mt-5 group-hover:text-white">{t.events.details}</span>
            </div>
          </Link>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-stage/20 pt-5">
          <div>
            <h3 className="text-xl font-semibold">{t.music.title}</h3>
            <p className="mt-1 text-stage/75">{siteConfig.spotify ? "Spotify" : t.work.musicLabel}</p>
          </div>
          <Link href="/music" className="link-arrow min-h-11 !text-stage hover:underline">
            {t.work.toMusic}
          </Link>
        </div>
      </div>
    </section>
  );
}
