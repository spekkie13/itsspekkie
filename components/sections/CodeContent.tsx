"use client";

import Image from "next/image";
import { siteConfig } from "@/lib/config";
import { useLocale } from "@/lib/locale-context";

export function CodeContent() {
  const { t } = useLocale();

  return (
    <div className="wrap min-h-screen pb-20 pt-28">
      <div className="max-w-6xl">
        <h1 className="h-page mb-6">{t.code.title}</h1>
        <p className="max-w-2xl text-lg text-white/60 leading-relaxed mb-14">{t.code.intro}</p>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {siteConfig.projects.map((p) => (
            <article
              key={p.id}
              id={p.id}
              className={`spotlight scroll-reveal ${p.id === "overlay"
                ? "grid overflow-hidden rounded-2xl bg-[#24211c] text-white md:col-span-full md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]"
                : "flex flex-col rounded-xl border border-stage-line bg-stage-raised"}`}
            >
              {p.id === "overlay" && (
                <Image
                  src="/projects/stream-overlay.jpg"
                  alt={t.work.overlayPreview}
                  width={1280}
                  height={720}
                  sizes="(min-width: 768px) 60vw, 100vw"
                  className="aspect-video h-full w-full object-cover"
                />
              )}
              <div className="flex flex-1 flex-col justify-center p-6 sm:p-8">
                <h2 className="mb-2 text-2xl font-semibold tracking-tight">{p.name}</h2>
                <p className="mb-5 text-[15px] leading-relaxed opacity-80">{t.code.projects[p.id]}</p>

                <ul className="mb-4 flex flex-wrap gap-x-3 gap-y-1">
                  {p.stack.map((s) => (
                    <li key={s} className="font-mono text-xs opacity-80">
                      {s}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap items-center gap-x-5">
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noopener noreferrer" className="link-arrow min-h-11">
                      {t.code.live}
                    </a>
                  )}
                  {p.repo ? (
                    <a href={p.repo} target="_blank" rel="noopener noreferrer" className="link-arrow min-h-11">
                      {t.code.source}
                    </a>
                  ) : (
                    <span className="text-sm opacity-75">{t.code.privateRepo}</span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12">
          <a href={siteConfig.socials.github.url} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            {t.code.github}
          </a>
        </div>
      </div>
    </div>
  );
}
