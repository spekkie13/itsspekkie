// Run: node --experimental-strip-types lib/coc.test.mjs
import assert from "node:assert/strict";
import { clanLink, parseCocTime, toClan, warResult } from "./coc.ts";

const badges = { small: "s.png", medium: "m.png", large: "l.png" };
const info = {
  tag: "#2PP", name: "Spekkie's Clan", clanLevel: 12, members: 47, badgeUrls: badges,
  warWins: 210, warLosses: 40, warTies: 5, warWinStreak: 3, isWarLogPublic: true, warLeague: { name: "Gold League I" },
};
const war = {
  state: "inWar", teamSize: 15, startTime: "20261205T180000.000Z", endTime: "20261206T180000.000Z",
  clan: { name: "Spekkie's Clan", badgeUrls: badges, stars: 31, destructionPercentage: 72.456 },
  opponent: { name: "Rivals", badgeUrls: badges, stars: 28, destructionPercentage: 80 },
};

assert.equal(parseCocTime("20261205T183000.000Z"), "2026-12-05T18:30:00.000Z");
assert.throws(() => parseCocTime("2026-12-05"));

const clan = toClan(info, war);
assert.deepEqual(
  { level: clan.level, members: clan.members, badge: clan.badge, league: clan.league, wins: clan.wins, losses: clan.losses, ties: clan.ties, streak: clan.streak },
  { level: 12, members: 47, badge: "m.png", league: "Gold League I", wins: 210, losses: 40, ties: 5, streak: 3 },
);
assert.deepEqual(clan.war, {
  state: "inWar", teamSize: 15, start: "2026-12-05T18:00:00.000Z", end: "2026-12-06T18:00:00.000Z",
  us: { name: "Spekkie's Clan", badge: "m.png", stars: 31, destruction: 72.5 },
  them: { name: "Rivals", badge: "m.png", stars: 28, destruction: 80 },
});

// No war (or Clan War Leagues), a private war log, an unranked league.
assert.equal(toClan(info, { state: "notInWar" }).war, null);
assert.equal(toClan(info, null).war, null);
const hidden = toClan({ ...info, isWarLogPublic: false, warLosses: undefined, warTies: undefined, warLeague: { name: "Unranked" } }, null);
assert.deepEqual([hidden.losses, hidden.ties, hidden.league], [null, null, null]);

// Stars first, destruction breaks the tie.
assert.equal(warResult(clan.war), "win");
assert.equal(warResult({ us: { stars: 20, destruction: 90 }, them: { stars: 20, destruction: 91 } }), "loss");
assert.equal(warResult({ us: { stars: 20, destruction: 90 }, them: { stars: 20, destruction: 90 } }), "draw");

assert.equal(clanLink("#2PP"), "https://link.clashofclans.com/en?action=OpenClanProfile&tag=2PP");

console.log("coc: ok");
