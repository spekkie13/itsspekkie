"use client";

import Image from "next/image";
import { siteConfig } from "@/lib/config";
import { useLocale } from "@/lib/locale-context";

// open.spotify.com/artist/ID -> open.spotify.com/embed/artist/ID
const embedUrl = (url: string) => url.replace("open.spotify.com/", "open.spotify.com/embed/");

const featuredTrack = "https://open.spotify.com/track/1BwipumxOp7nMddiw6Asiu";

export function MusicContent() {
  const { locale, t } = useLocale();
  const spotify = siteConfig.spotify;

  return (
    <div className="wrap min-h-screen pb-20 pt-28">
      <div className="max-w-5xl">
        <h1 className="h-page mb-6">{t.music.title}</h1>
        <p className="max-w-2xl text-lg text-white/60 leading-relaxed mb-12">{t.music.intro}</p>

        {spotify ? (
          <>
            <section aria-labelledby="featured-track" className="mb-12 grid overflow-hidden rounded-2xl bg-[#f2eee4] text-stage sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
              <Image
                src="/music/starlight.jpg"
                alt=""
                width={640}
                height={640}
                sizes="(min-width: 640px) 40vw, 100vw"
                className="aspect-square w-full object-cover"
              />
              <div className="flex flex-col items-start justify-center p-6 sm:p-10">
                <h2 id="featured-track" className="text-4xl font-semibold tracking-tight sm:text-6xl">Starlight</h2>
                <p className="mt-2 text-lg text-stage/75">Spektr</p>
                <a href={featuredTrack} target="_blank" rel="noopener noreferrer" className="btn mt-6 bg-stage text-white hover:bg-stage-raised focus-visible:!outline-stage">
                  {t.music.listen}
                </a>
              </div>
            </section>
            <h2 className="mb-4 text-2xl font-medium">{locale === "nl" ? "Meer van Spektr" : "More from Spektr"}</h2>
            <iframe
              title="Spotify"
              src={embedUrl(spotify)}
              className="w-full h-[352px] rounded-xl border-0 mb-8"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
            />
            <a href={spotify} target="_blank" rel="noopener noreferrer" className="link-arrow min-h-11">
              {locale === "nl" ? "Artiestenprofiel openen" : "Open artist profile"}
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
