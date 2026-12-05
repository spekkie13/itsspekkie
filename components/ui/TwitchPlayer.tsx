"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/config";
import { useLocale } from "@/lib/locale-context";
import { formatDate, nextStream, type Stream } from "@/lib/schedule";
import { useClientNow } from "@/lib/use-client-now";

// Live: the real Twitch player. Offline: a designed state instead of Twitch's black screen,
// which also skips loading the heavy iframe for most visits.
export function TwitchPlayer({ upcoming }: { upcoming: Stream[] }) {
  const { locale, t } = useLocale();
  type Vod = { url: string; title: string; thumbnail: string };
  const [state, setState] = useState<{ host: string; live: boolean; vod: Vod | null } | null>(null);
  // Client clock only, so server and client render the same first frame.
  const now = useClientNow();
  const next = now ? nextStream(upcoming, now) : null;

  useEffect(() => {
    let cancelled = false;
    fetch("/api/twitch-status")
      .then((r) => r.json())
      .catch(() => ({ isLive: false }))
      .then((d) => !cancelled && setState({ host: window.location.hostname, live: Boolean(d.isLive), vod: d.vod ?? null }));
    return () => {
      cancelled = true;
    };
  }, []);

  const { handle, url } = siteConfig.socials.twitch;
  // A week or more away (after a break), a weekday alone would be ambiguous, so show the date.
  const day = (n: NonNullable<typeof next>) =>
    n.daysAhead === 0 ? t.hero.tonight
    : n.daysAhead === 1 ? t.hero.tomorrow
    : n.daysAhead < 7 ? t.days[n.index]
    : formatDate(n.start, locale, { day: "numeric", month: "short" });
  const when = next ? `${day(next)} ${next.time}` : null;

  return (
    <>
    {/* While live, a slow yellow halo behind the frame: the glow itself says "on air". The parent isolates it. */}
    {state?.live && (
      <div aria-hidden="true" className="live-glow pointer-events-none absolute -inset-3 -z-10 rounded-[28px] bg-brand/25 blur-2xl sm:-inset-5 sm:blur-3xl" />
    )}
    {/* Phones with a VOD drop the fixed ratio: the frame stays 16:9 and the plate becomes the card's footer. */}
    <div className={`relative w-full overflow-hidden rounded-2xl border border-stage-line bg-stage-raised lg:absolute lg:inset-0 lg:aspect-auto ${!state?.live && state?.vod ? "sm:aspect-video" : "aspect-video"}`}>
      {state?.live && (
        <iframe
          title={`Twitch: ${handle}`}
          // Twitch only plays when `parent` matches this page's host.
          src={`https://player.twitch.tv/?channel=${handle}&parent=${state.host}&muted=true&autoplay=false`}
          className="absolute inset-0 h-full w-full"
          allowFullScreen
        />
      )}
      {/* Offline with a past broadcast: its real frame at full strength, the copy on a compact plate. */}
      {!state?.live && state?.vod && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element -- Twitch CDN thumbnail, already sized to 640x360 */}
          <img src={state.vod.thumbnail} alt="" className="aspect-video w-full object-cover sm:absolute sm:inset-0 sm:aspect-auto sm:h-full" />
          <div className="p-4 sm:absolute sm:bottom-5 sm:left-5 sm:max-w-md sm:rounded-xl sm:bg-stage/85 sm:backdrop-blur-sm">
            <p className="font-display text-lg font-medium text-white sm:text-xl">{t.hero.offline}</p>
            {when && (
              <p className="text-sm text-white/60">
                {t.hero.offlineNext}: <span className="font-mono text-white">{when}</span>
              </p>
            )}
            <a
              href={state.vod.url}
              target="_blank"
              rel="noopener noreferrer"
              className="link-arrow mt-2 flex min-h-11 w-full min-w-0 sm:min-h-0"
            >
              <span className="shrink-0 text-white/55">{t.hero.lastStream}:</span>
              <span className="min-w-0 truncate text-white/85">{state.vod.title}</span>
            </a>
          </div>
        </>
      )}
      {/* No VOD, or still loading: a designed offline state, so the frame is never an empty box. */}
      {!state?.live && !state?.vod && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center sm:gap-4 sm:p-6">
          <Image src="/mascot/spekkie-focus.png" alt="" width={96} height={96} className="h-12 w-12 sm:h-24 sm:w-24" />
          <div>
            <p className="font-display text-xl font-medium text-white sm:text-2xl">{t.hero.offline}</p>
            {when && (
              <p className="mt-1 text-white/60">
                {t.hero.offlineNext}: <span className="font-mono text-white">{when}</span>
              </p>
            )}
          </div>
          <a href={`${url}/videos`} target="_blank" rel="noopener noreferrer" className="link-arrow">
            {t.hero.pastStreams}
          </a>
        </div>
      )}
    </div>
    </>
  );
}
