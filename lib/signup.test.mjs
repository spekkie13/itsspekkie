// Run: node lib/signup.test.mjs  (Node 22.18+/24 strips the TypeScript types itself)
import assert from "node:assert/strict";
import { validateSignup } from "./signup.ts";

const ok = { twitch: "itsSpekkie", ign: "Spekkie", tag: "#abc123", th: "th17", discord: "" };

// Valid input is trimmed and normalised.
assert.deepEqual(validateSignup({ ...ok, ign: "  Spekkie  " }), {
    twitch: "itsSpekkie", ign: "Spekkie", tag: "#ABC123", th: "TH17", discord: "",
});
// A missing "#" on the tag is added.
assert.equal(validateSignup({ ...ok, tag: "abc123" }).tag, "#ABC123");

// Each bad field is reported.
assert.deepEqual(validateSignup({ ...ok, twitch: "=HYPERLINK(1)" }), { invalid: "twitch" });
assert.deepEqual(validateSignup({ ...ok, ign: "" }), { invalid: "ign" });
assert.deepEqual(validateSignup({ ...ok, ign: "x".repeat(31) }), { invalid: "ign" });
assert.deepEqual(validateSignup({ ...ok, tag: "#AB" }), { invalid: "tag" });
assert.deepEqual(validateSignup({ ...ok, th: "TH" }), { invalid: "th" });
assert.deepEqual(validateSignup({ ...ok, discord: "x".repeat(41) }), { invalid: "discord" });
// Non-strings and empty bodies are rejected, not crashed on.
assert.deepEqual(validateSignup({ ...ok, twitch: 42 }), { invalid: "twitch" });
assert.deepEqual(validateSignup(null), { invalid: "twitch" });

console.log("signup validation: all checks passed");
