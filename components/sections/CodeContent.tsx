"use client";

import { siteConfig } from "@/lib/config";
import { useLocale } from "@/lib/locale-context";

export function CodeContent() {
  const { t } = useLocale();

  return (
    <div className="pt-28 pb-20 px-6 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <p className="eyebrow mb-3">{t.code.eyebrow}</p>
        <h1 className="h-page mb-6">{t.code.title}</h1>
        <p className="max-w-2xl text-lg text-white/60 leading-relaxed mb-14">{t.code.intro}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {siteConfig.projects.map((p) => (
            <article
              key={p.id}
              className="flex flex-col rounded-xl border border-white/[0.08] bg-white/[0.03] p-6"
            >
              <h2 className="font-display font-bold text-2xl text-white mb-2">{p.name}</h2>
              <p className="text-[15px] text-white/60 leading-relaxed mb-5">{t.code.projects[p.id]}</p>

              <ul className="flex flex-wrap gap-1.5 mb-6">
                {p.stack.map((s) => (
                  <li key={s} className="text-xs text-white/55 bg-white/[0.05] rounded-md px-2 py-1">
                    {s}
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex items-center gap-5">
                {p.live && (
                  <a href={p.live} target="_blank" rel="noopener noreferrer" className="link-arrow">
                    {t.code.live}
                  </a>
                )}
                {p.repo ? (
                  <a href={p.repo} target="_blank" rel="noopener noreferrer" className="link-arrow">
                    {t.code.source}
                  </a>
                ) : (
                  <span className="text-sm text-white/30">{t.code.privateRepo}</span>
                )}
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
