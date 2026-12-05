import type { JSX } from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/lib/config";
import { TwitchIcon, YouTubeIcon, TikTokIcon, InstagramIcon, DiscordIcon, GitHubIcon, SpotifyIcon } from "@/components/ui/PlatformIcons";

export const metadata: Metadata = {
  title: "Links — itsspekkie",
  description:
    "Find itsspekkie on Twitch, YouTube, TikTok, Instagram, Discord and GitHub.",
  openGraph: {
    title: "Links — itsspekkie",
    description: "Find itsspekkie on Twitch, YouTube, TikTok, Instagram, and Discord.",
    url: "https://itsspekkie.com/links",
  },
};


// ─── Link list — edit here to add, remove, or reorder ─────────────────────────

const LINKS: {
  label: string;
  href: string;
  Icon: () => JSX.Element;
  colorClass: string;
}[] = [
  {
    label: "Twitch",
    href: "https://twitch.tv/itsSpekkie",
    Icon: TwitchIcon,
    colorClass: "text-[#9147ff]",
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@itsSpekkie",
    Icon: YouTubeIcon,
    colorClass: "text-red-400",
  },
  {
    label: "TikTok",
    href: "https://tiktok.com/@itsSpekkie",
    Icon: TikTokIcon,
    colorClass: "text-white",
  },
  {
    label: "Instagram",
    href: "https://instagram.com/itsSpekkie",
    Icon: InstagramIcon,
    colorClass: "text-pink-400",
  },
  {
    label: "Discord",
    href: "https://discord.gg/jRwS67BZGr",
    Icon: DiscordIcon,
    colorClass: "text-[#5865F2]",
  },
  {
    label: "GitHub",
    href: siteConfig.socials.github.url,
    Icon: GitHubIcon,
    colorClass: "text-white",
  },
  ...(siteConfig.spotify
    ? [{ label: "Spotify", href: siteConfig.spotify, Icon: SpotifyIcon, colorClass: "text-[#1DB954]" }]
    : []),
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function LinksPage() {
  return (
    <div className="pt-14 min-h-screen flex flex-col items-center justify-center px-6 py-16">
      {/* Wordmark */}
      <p className="font-display font-medium text-4xl text-white mb-1">
        <span className="text-white/50">its</span>spekkie
      </p>

      {/* Tagline */}
      <p className="text-white/50 text-sm mb-10">Streamer · Developer · Musician</p>

      {/* Link stack */}
      <div className="w-full max-w-sm flex flex-col gap-3">
        {LINKS.map(({ label, href, Icon, colorClass }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="spotlight card-press group flex items-center gap-4 w-full px-5 py-4 rounded-xl border border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06] hover:border-white/[0.16] text-[15px] font-medium"
          >
            <span className={colorClass}><Icon /></span>
            <span className="text-white">{label}</span>
            <svg
              width="12"
              height="12"
              viewBox="0 0 14 14"
              fill="none"
              className="ml-auto text-white/30 group-hover:text-white/70 transition-colors"
              aria-hidden="true"
            >
              <path
                d="M2 12L12 2M12 2H5M12 2V9"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        ))}
      </div>
    </div>
  );
}
