// The Clash of Clans API responses (the fields used here) and the clan card the site shows from them.
// No imports, so `node --experimental-strip-types lib/coc.test.mjs` can load it directly.

type ApiBadges = { small: string; medium: string; large: string };
type ApiWarClan = { name: string; badgeUrls: ApiBadges; stars: number; destructionPercentage: number };

// GET /clans/{tag}. Losses and ties are only there while the war log is public.
export type ApiClan = {
    tag: string;
    name: string;
    clanLevel: number;
    members: number;
    badgeUrls: ApiBadges;
    warWins: number;
    warLosses?: number;
    warTies?: number;
    warWinStreak: number;
    isWarLogPublic: boolean;
    warLeague?: { name: string };
};

// GET /clans/{tag}/currentwar. Only "notInWar" outside a war (also during Clan War Leagues).
export type ApiWar = {
    state: "notInWar" | WarState;
    teamSize?: number;
    startTime?: string;
    endTime?: string;
    clan?: ApiWarClan;
    opponent?: ApiWarClan;
};

export type WarState = "preparation" | "inWar" | "warEnded";
export type WarSide = { name: string; badge: string; stars: number; destruction: number };
export type War = { state: WarState; teamSize: number; start: string; end: string; us: WarSide; them: WarSide };
export type Clan = {
    tag: string;
    name: string;
    level: number;
    members: number;
    badge: string;
    league: string | null;
    wins: number;
    losses: number | null;
    ties: number | null;
    streak: number;
    war: War | null;
};

// The API's "20261205T183000.000Z" as ISO 8601.
export function parseCocTime(time: string): string {
    const m = /^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})/.exec(time);
    if (!m) throw new Error(`Unexpected Clash of Clans time: ${time}`);
    return `${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:${m[6]}.000Z`;
}

const side = (s: ApiWarClan): WarSide => ({
    name: s.name,
    badge: s.badgeUrls.medium,
    stars: s.stars,
    destruction: Math.round(s.destructionPercentage * 10) / 10,
});

export function toClan(info: ApiClan, war: ApiWar | null): Clan {
    const current =
        war && war.state !== "notInWar" && war.clan && war.opponent && war.startTime && war.endTime
            ? {
                  state: war.state,
                  teamSize: war.teamSize ?? 0,
                  start: parseCocTime(war.startTime),
                  end: parseCocTime(war.endTime),
                  us: side(war.clan),
                  them: side(war.opponent),
              }
            : null;
    return {
        tag: info.tag,
        name: info.name,
        level: info.clanLevel,
        members: info.members,
        badge: info.badgeUrls.medium,
        league: info.warLeague && info.warLeague.name !== "Unranked" ? info.warLeague.name : null,
        wins: info.warWins,
        losses: info.isWarLogPublic ? (info.warLosses ?? null) : null,
        ties: info.isWarLogPublic ? (info.warTies ?? null) : null,
        streak: info.warWinStreak,
        war: current,
    };
}

// Who's ahead, as the game decides it: stars first, destruction breaks a tie.
export function warResult(war: Pick<War, "us" | "them">): "win" | "loss" | "draw" {
    const { us, them } = war;
    if (us.stars !== them.stars) return us.stars > them.stars ? "win" : "loss";
    if (us.destruction !== them.destruction) return us.destruction > them.destruction ? "win" : "loss";
    return "draw";
}

// Opens the clan in the game on a phone, or the clan's page in a browser.
export const clanLink = (tag: string) => `https://link.clashofclans.com/en?action=OpenClanProfile&tag=${encodeURIComponent(tag.replace(/^#/, ""))}`;
