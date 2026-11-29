import Link from "next/link";
import { siteConfig } from "@/lib/config";

export function Footer() {
  return (
    <footer className="closing border-t border-stage-line bg-stage-raised py-10">
      <div className="wrap flex flex-col md:flex-row items-center justify-between gap-4">
        <Link href="/" className="font-display font-medium text-lg text-white/80">
          <span className="text-white/50">its</span>spekkie
        </Link>

        <div className="flex flex-wrap justify-center gap-x-5">
          <a href={siteConfig.socials.twitch.url} target="_blank" rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-sm text-white/60 hover:text-white transition-colors">
            Twitch
          </a>
          <a href={siteConfig.socials.youtube.url} target="_blank" rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-sm text-white/60 hover:text-white transition-colors">
            YouTube
          </a>
          <a href={siteConfig.socials.twitter.url} target="_blank" rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-sm text-white/60 hover:text-white transition-colors">
            X
          </a>
          <a href={siteConfig.socials.github.url} target="_blank" rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-sm text-white/60 hover:text-white transition-colors">
            GitHub
          </a>
          <a href={`mailto:${siteConfig.email}`}
            className="inline-flex min-h-11 items-center text-sm text-white/60 hover:text-white transition-colors">
            Contact
          </a>
        </div>

        <p className="text-sm text-white/55">
          © {new Date().getFullYear()} itsspekkie
        </p>
      </div>
    </footer>
  );
}
