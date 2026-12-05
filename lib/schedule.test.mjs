// Run: node --experimental-strip-types lib/schedule.test.mjs
import assert from "node:assert/strict";
import { fromConfig, fromTwitch, nextStream, withUploads } from "./schedule.ts";

// Times below are UTC; Amsterdam is UTC+1 in winter (CET) and UTC+2 in summer (CEST).
const brief = (n) => n && { index: n.index, daysAhead: n.daysAhead, time: n.time };

// --- Config fallback: the weekly pattern becomes dated streams.
const week = [null, "20:00", null, null, "20:00", null, "20:00"].map((time, i) => ({ day: String(i), time }));
const next = (w, now) => brief(nextStream(fromConfig(w, now).upcoming, now));

assert.deepEqual(next(week, new Date("2026-11-29T12:00:00Z")), { index: 6, daysAhead: 0, time: "20:00" }); // Sun 13:00 -> tonight
assert.deepEqual(next(week, new Date("2026-11-29T20:30:00Z")), { index: 1, daysAhead: 2, time: "20:00" }); // Sun 21:30 -> Tue
assert.deepEqual(next(week, new Date("2026-11-30T10:00:00Z")), { index: 1, daysAhead: 1, time: "20:00" }); // Mon -> tomorrow
assert.deepEqual(next([{ day: "Mon", time: "20:00" }, ...Array(6).fill({ time: null })], new Date("2026-11-30T20:00:00Z")),
  { index: 0, daysAhead: 7, time: "20:00" }); // Mon 21:00, only Mon streams -> next week
assert.equal(next(Array(7).fill({ time: null }), new Date("2026-11-30T10:00:00Z")), null);

const winter = fromConfig(week, new Date("2026-11-29T12:00:00Z"));
assert.equal(winter.upcoming[0].start, "2026-11-29T19:00:00.000Z"); // 20:00 CET
assert.equal(winter.upcoming.length, 6); // three a week, two weeks
assert.equal(winter.zone, "CET");
assert.equal(winter.calendarUrl, null);
const summer = fromConfig(week, new Date("2026-07-05T10:00:00Z")); // a Sunday in July
assert.equal(summer.upcoming[0].start, "2026-07-05T18:00:00.000Z"); // 20:00 CEST
assert.equal(summer.zone, "CEST");

// --- Twitch: recurring Tue/Fri/Sun at 20:00, one cancelled Friday and a one-off Saturday afternoon.
const seg = (start, extra = {}) => ({
  start_time: start, end_time: start.replace("T19:", "T22:"), title: "", canceled_until: null,
  is_recurring: true, category: { name: "Clash of Clans" }, ...extra,
});
const segments = [
  seg("2026-12-06T19:00:00Z"), // Sun (out of order on purpose)
  seg("2026-12-01T19:00:00Z"), // Tue
  seg("2026-12-04T19:00:00Z", { canceled_until: "2026-12-04T22:00:00Z" }), // Fri, cancelled
  seg("2026-12-05T15:00:00Z", { is_recurring: false, title: "Collab", category: null }), // Sat 16:00 one-off
  seg("2026-12-08T19:00:00Z"),
  seg("2026-12-11T19:00:00Z"),
  seg("2026-12-13T19:00:00Z"),
  seg("2026-12-15T19:00:00Z"), // beyond the two-week window
];
const monday = new Date("2026-11-30T10:00:00Z");
const twitch = fromTwitch({ broadcaster_id: "123", segments, vacation: null }, monday);

assert.deepEqual(twitch.week.map((s) => s.time), [null, "20:00", null, null, "20:00", null, "20:00"]);
assert.deepEqual(twitch.upcoming.map((s) => s.start.slice(5, 10)), ["12-01", "12-04", "12-05", "12-06", "12-08", "12-11", "12-13"]);
assert.equal(twitch.upcoming[1].canceled, true);
assert.deepEqual(twitch.upcoming[2], { start: "2026-12-05T15:00:00Z", end: "2026-12-05T15:00:00Z", title: "Collab", category: null, canceled: false });
assert.equal(twitch.upcoming[0].category, "Clash of Clans");
assert.equal(twitch.calendarUrl, "https://api.twitch.tv/helix/schedule/icalendar?broadcaster_id=123");
assert.equal(twitch.vacation, null);

assert.deepEqual(brief(nextStream(twitch.upcoming, monday)), { index: 1, daysAhead: 1, time: "20:00" }); // Tue tomorrow
// Wednesday: Friday is cancelled, so the next one is the Saturday one-off at 16:00.
assert.deepEqual(brief(nextStream(twitch.upcoming, new Date("2026-12-02T10:00:00Z"))), { index: 5, daysAhead: 3, time: "16:00" });

// A stream in progress stays listed until it ends, but isn't "next".
const live = fromTwitch({ broadcaster_id: "123", segments, vacation: null }, new Date("2026-12-01T20:00:00Z"));
assert.equal(live.upcoming[0].start, "2026-12-01T19:00:00Z");
assert.deepEqual(brief(nextStream(live.upcoming, new Date("2026-12-01T20:00:00Z"))), { index: 5, daysAhead: 4, time: "16:00" });

// Vacation mode: segments inside it drop out of the list, the weekly pattern stays.
const vacation = { start_time: "2026-12-03T00:00:00Z", end_time: "2026-12-07T00:00:00Z" };
const away = fromTwitch({ broadcaster_id: "123", segments, vacation }, monday);
assert.deepEqual(away.upcoming.map((s) => s.start.slice(5, 10)), ["12-01", "12-08", "12-11", "12-13"]);
assert.deepEqual(away.vacation, { start: "2026-12-03T00:00:00Z", end: "2026-12-07T00:00:00Z" });
assert.deepEqual(away.week.map((s) => s.time), twitch.week.map((s) => s.time));
// A vacation that has ended is ignored.
assert.equal(fromTwitch({ broadcaster_id: "123", segments, vacation }, new Date("2026-12-08T00:00:00Z")).vacation, null);
// Vacation with no segments at all.
assert.deepEqual(fromTwitch({ broadcaster_id: "123", segments: null, vacation }, monday).upcoming, []);

// --- Uploads from the calendar: the week shows the next seven days from today, the list only what's still to come.
const uploads = [
  { start: "2026-12-02T15:00:00Z", title: "Wednesday video" }, // Wed 16:00 (out of order on purpose)
  { start: "2026-11-30T08:00:00Z", title: "This morning" }, // Mon 09:00, already out
  { start: "2026-11-30T15:00:00Z", title: "This afternoon" }, // Mon 16:00, later today
  { start: "2026-12-07T15:00:00Z", title: "Next Monday" }, // seven days ahead: list only
  { start: "2026-12-20T15:00:00Z", title: "Too far" }, // beyond the two-week window
];
const planned = withUploads(twitch, uploads, monday); // Mon 11:00 CET
assert.deepEqual(planned.uploadWeek, [["09:00", "16:00"], [], ["16:00"], [], [], [], []]);
assert.deepEqual(planned.uploads.map((u) => u.title), ["This afternoon", "Wednesday video", "Next Monday"]);
assert.deepEqual(planned.upcoming, twitch.upcoming); // streams untouched
assert.deepEqual(twitch.uploadWeek, [[], [], [], [], [], [], []]); // none until added
assert.deepEqual(fromConfig(week, monday).uploads, []);
// Summer time: 16:00 CEST is 14:00 UTC.
assert.deepEqual(withUploads(summer, [{ start: "2026-07-06T14:00:00Z", title: "" }], new Date("2026-07-05T10:00:00Z")).uploadWeek[0], ["16:00"]);

console.log("schedule: ok");
