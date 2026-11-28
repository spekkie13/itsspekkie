"use client";

import { siteConfig } from "@/lib/config";
import { useLocale } from "@/lib/locale-context";

// open.spotify.com/artist/ID -> open.spotify.com/embed/artist/ID
const embedUrl = (url: string) => url.replace("open.spotify.com/", "open.spotify.com/embed/");

export function MusicContent() {
  const { t } = useLocale();
  const spotify = siteConfig.spotify;

  return (
    <div className="pt-28 pb-20 px-6 min-h-screen">
      <div className="max-w-3xl mx-auto">
        <p className="eyebrow mb-3">{t.music.eyebrow}</p>
        <h1 className="h-page mb-6">{t.music.title}</h1>
        <p className="max-w-2xl text-lg text-white/60 leading-relaxed mb-12">{t.music.intro}</p>

        {spotify ? (
          <>
            <iframe
              title="Spotify"
              src={embedUrl(spotify)}
              className="w-full h-[352px] rounded-xl border-0 mb-8"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
            />
            <a href={spotify} target="_blank" rel="noopener noreferrer" className="btn-primary">
              {t.music.listen}
            </a>
          </>
        ) : (
          <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-6 flex flex-col sm:flex-row sm:items-center gap-5 justify-between">
            <p className="text-[15px] text-white/70">{t.music.comingSoon}</p>
            <a href={siteConfig.socials.twitch.url} target="_blank" rel="noopener noreferrer" className="btn-ghost shrink-0">
              Twitch
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
