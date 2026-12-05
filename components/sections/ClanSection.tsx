"use client";

import { useLocale } from "@/lib/locale-context";
import { clanLink, warResult, type Clan, type WarSide, type WarState } from "@/lib/coc";
import { formatDate } from "@/lib/schedule";

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const warDot: Record<WarState, string> = { preparation: "war-prep glow-dot", inWar: "war-battle glow-dot", warEnded: "war-ended" };

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div>
      <dt className="text-white/55">{label}</dt>
      <dd className="mt-1 font-mono text-[15px] tabular-nums text-white">{value}</dd>
    </div>
  );
}

function Side({ side, end = false }: { side: WarSide; end?: boolean }) {
  return (
    <div className={`flex min-w-0 flex-col gap-2 ${end ? "items-end text-right" : "items-start"}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- Supercell CDN badge, already sized */}
      <img src={side.badge} alt="" width={48} height={48} className="h-12 w-12" />
      <p className="w-full truncate font-medium">{side.name}</p>
      <p className="font-mono text-2xl tabular-nums text-white">
        <span className="text-brand" aria-hidden="true">★</span> {side.stars}
      </p>
      <p className="font-mono text-sm tabular-nums text-white/60">{side.destruction}%</p>
    </div>
  );
}

// The clan on the stream page: who we are on the left, the current war (live, from the game) on the right.
export function ClanSection({ clan }: { clan: Clan }) {
  const { locale, t } = useLocale();
  const at = (iso: string) => capitalize(formatDate(iso, locale, { weekday: "short", hour: "2-digit", minute: "2-digit" }));
  const record = [
    `${clan.wins} ${t.clan.won}`,
    clan.losses !== null && `${clan.losses} ${t.clan.lost}`,
    clan.ties !== null && `${clan.ties} ${t.clan.drawn}`,
  ].filter(Boolean).join(" · ");
  const war = clan.war;

  return (
    <section className="mt-12" aria-labelledby="clan">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
        <h2 id="clan" className="text-xl font-medium">{t.clan.title}</h2>
        <a href={clanLink(clan.tag)} target="_blank" rel="noopener noreferrer" className="link-arrow min-h-11">{t.clan.open}</a>
      </div>

      <div className="grid gap-2 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <article className="spotlight scroll-reveal rounded-2xl border border-stage-line bg-stage-raised p-5 sm:p-6">
          <div className="flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element -- Supercell CDN badge, already sized */}
            <img src={clan.badge} alt="" width={64} height={64} className="h-16 w-16 shrink-0" />
            <div className="min-w-0">
              <p className="truncate font-display text-2xl font-semibold tracking-tight">{clan.name}</p>
              <p className="font-mono text-sm text-white/60">{clan.tag}</p>
            </div>
          </div>
          <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
            <Stat label={t.clan.level} value={clan.level} />
            <Stat label={t.clan.members} value={`${clan.members}/50`} />
            <Stat label={t.clan.streak} value={clan.streak} />
            {clan.league && <Stat label={t.clan.league} value={clan.league} />}
            <div className="col-span-2">
              <dt className="text-white/55">{t.clan.record}</dt>
              <dd className="mt-1 font-mono text-[15px] tabular-nums text-white">{record}</dd>
            </div>
          </dl>
        </article>

        <article className="spotlight scroll-reveal flex flex-col rounded-2xl border border-stage-line bg-stage-raised p-5 sm:p-6">
          {war ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                <p className="flex items-center gap-2 font-medium">
                  <span aria-hidden="true" className={`inline-block h-2 w-2 rounded-full ${warDot[war.state]}`} />
                  {t.clan.state[war.state]}
                  {war.state === "warEnded" && <span className="text-white/60">· {t.clan.result[warResult(war)]}</span>}
                </p>
                <p className="text-sm text-white/60">
                  {war.state === "preparation" && `${t.clan.battleStarts} ${at(war.start)}`}
                  {war.state === "inWar" && `${t.clan.ends} ${at(war.end)}`}
                  {war.state === "warEnded" && `${t.clan.ended} ${at(war.end)}`}
                </p>
              </div>
              <div className="mt-6 grid flex-1 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-4">
                <Side side={war.us} />
                <p className="font-mono text-sm text-white/55">{war.teamSize} vs {war.teamSize}</p>
                <Side side={war.them} end />
              </div>
            </>
          ) : (
            <p className="my-auto flex items-center gap-2 text-white/70">
              <span aria-hidden="true" className="inline-block h-2 w-2 rounded-full war-ended" />
              {t.clan.noWar}
            </p>
          )}
        </article>
      </div>
    </section>
  );
}
