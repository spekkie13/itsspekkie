"use client";

import Image from "next/image";
import { siteConfig } from "@/lib/config";
import { useLocale } from "@/lib/locale-context";
import { DiscordIcon, GitHubIcon, TwitchIcon, XIcon, YouTubeIcon } from "@/components/ui/PlatformIcons";
import { CopyButton } from "@/components/ui/CopyButton";

const platforms = [
  { name: "Twitch", Icon: TwitchIcon, color: "text-[#9146ff]", ...siteConfig.socials.twitch },
  { name: "YouTube", Icon: YouTubeIcon, color: "text-[#ff0033]", ...siteConfig.socials.youtube },
  { name: "X", Icon: XIcon, color: "text-white", ...siteConfig.socials.twitter },
  { name: "GitHub", Icon: GitHubIcon, color: "text-white", ...siteConfig.socials.github },
  { name: "Discord", Icon: DiscordIcon, color: "text-[#5865f2]", ...siteConfig.socials.discord },
];

export function Contact() {
  const { t } = useLocale();

  return (
    <section className="screen border-t border-stage-line">
      <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-14 lg:grid-cols-12 lg:gap-x-6">
        <div className="lg:col-span-6">
          <Image src="/mascot/spekkie-hi.png" alt="Spekkie waving" width={96} height={96} className="mb-8" />
          <h2 className="h-section mb-5">{t.contact.title}</h2>
          <p className="max-w-md text-lg leading-relaxed text-white/70">{t.contact.body}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a href={`mailto:${siteConfig.email}`} className="btn-primary">
              {t.contact.cta}
            </a>
            {/* Also as a copy button, for people whose mail link opens nothing. */}
            <CopyButton value={siteConfig.email} />

          </div>
        </div>

        <ul className="self-end border-t border-stage-line lg:col-span-6">
          {platforms.map(({ name, Icon, color, url, handle }) => (
            <li key={name} className="scroll-reveal border-b border-stage-line">
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-w-0 items-center gap-4 rounded-lg px-2 py-4 transition-colors hover:bg-stage-raised"
              >
                <span className={color}><Icon /></span>
                <span className="font-medium text-white">{name}</span>
                <span className="ml-auto min-w-0 truncate font-mono text-sm text-white/60">{handle}</span>
                {/* Up-right arrow: these rows leave the site. */}
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
                  className="shrink-0 text-white/55 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white/70">
                  <path d="M5 11l6-6M6 5h5v5" />
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
