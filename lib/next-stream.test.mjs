// Run: node lib/next-stream.test.mjs
import assert from "node:assert/strict";
import { nextStream } from "./next-stream.ts";

const s = [null, "20:00", null, null, "20:00", null, "20:00"].map((time, i) => ({ day: String(i), time }));
// Times below are UTC; Amsterdam is UTC+1 in winter.
assert.deepEqual(nextStream(s, new Date("2026-11-29T12:00:00Z")), { index: 6, daysAhead: 0, time: "20:00" }); // Sun 13:00 -> tonight
assert.deepEqual(nextStream(s, new Date("2026-11-29T20:30:00Z")), { index: 1, daysAhead: 2, time: "20:00" }); // Sun 21:30 -> Tue
assert.deepEqual(nextStream(s, new Date("2026-11-30T10:00:00Z")), { index: 1, daysAhead: 1, time: "20:00" }); // Mon -> tomorrow
assert.deepEqual(nextStream([{ day: "Mon", time: "20:00" }, ...Array(6).fill({ time: null })], new Date("2026-11-30T20:00:00Z")),
  { index: 0, daysAhead: 7, time: "20:00" }); // Mon 21:00, only Mon streams -> next week
assert.equal(nextStream(Array(7).fill({ time: null })), null);
console.log("next-stream: ok");
