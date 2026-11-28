"use client";

import { siteConfig } from "@/lib/config";
import { useLocale } from "@/lib/locale-context";

const TwitchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714z" />
  </svg>
);

const YouTubeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M23.495 6.205a3.007 3.007 0 0 0-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 0 0 .527 6.205a31.247 31.247 0 0 0-.522 5.805 31.247 31.247 0 0 0 .522 5.783 3.007 3.007 0 0 0 2.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 0 0 2.088-2.088 31.247 31.247 0 0 0 .5-5.783 31.247 31.247 0 0 0-.5-5.805zM9.609 15.601V8.408l6.264 3.602z" />
  </svg>
);

const XIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
  </svg>
);

export function Socials() {
  const { t } = useLocale();

  const platforms = [
    {
      name: "Twitch",
      icon: TwitchIcon,
      color: "text-[#9147ff]",
      url: siteConfig.socials.twitch.url,
      handle: siteConfig.socials.twitch.handle,
      cta: t.socials.twitchCta,
    },
    {
      name: "YouTube",
      icon: YouTubeIcon,
      color: "text-red-400",
      url: siteConfig.socials.youtube.url,
      handle: siteConfig.socials.youtube.handle,
      cta: t.socials.youtubeCta,
    },
    {
      name: "X",
      icon: XIcon,
      color: "text-white",
      url: siteConfig.socials.twitter.url,
      handle: siteConfig.socials.twitter.handle,
      cta: t.socials.twitterCta,
    },
  ];

  return (
    <section className="py-20 px-6 border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto">
        <p className="eyebrow mb-2">
          {t.socials.eyebrow}
        </p>
        <h2 className="h-section mb-10">
          {t.socials.title}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {platforms.map(({ name, icon: Icon, color, url, handle, cta }) => (
            <a
              key={name}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="card-press group flex flex-col gap-4 p-6 rounded-xl border border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06] hover:border-white/[0.16]"
            >
              <div className="flex items-center justify-between">
                <span className={color}><Icon /></span>
                <svg
                  width="14" height="14" viewBox="0 0 14 14" fill="none"
                  className="text-white/30 group-hover:text-white/70 transition-colors"
                >
                  <path d="M2 12L12 2M12 2H5M12 2V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <p className="font-display font-bold text-xl text-white">{handle}</p>
                <p className="text-sm text-white/45 mt-0.5">{name}</p>
              </div>
              <p className="link-arrow group-hover:text-white">
                {cta}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}