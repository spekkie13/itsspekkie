// Run: node --experimental-strip-types lib/google-key.test.mjs
// A throwaway key, pasted every way it could reach GOOGLE_PRIVATE_KEY, must come out as the same valid key.
import assert from "node:assert/strict";
import { createPrivateKey, generateKeyPairSync } from "node:crypto";
import { describeKey, googlePrivateKey } from "./google-key.ts";

const { privateKey } = generateKeyPairSync("rsa", { modulusLength: 2048 });
const pem = privateKey.export({ type: "pkcs8", format: "pem" }); // 64-char lines, trailing newline
const escaped = pem.replace(/\n/g, "\\n"); // as in .env files and Google's JSON key file

const pastes = {
  "real newlines": pem,
  "\\n escapes": escaped,
  "quoted, as in .env.local": `"${escaped}"`,
  "single quotes": `'${escaped}'`,
  "double-escaped \\\\n": pem.replace(/\n/g, "\\\\n"),
  "CRLF line breaks": pem.replace(/\n/g, "\r\n"),
  "escaped CRLF": pem.replace(/\n/g, "\\r\\n"),
  "spaces for line breaks": pem.replace(/\n/g, " "),
  "one long line, no breaks": pem.replace(/\n/g, ""),
  "the whole .env line": `GOOGLE_PRIVATE_KEY="${escaped}"`,
  "a line from the JSON key file": `  "private_key": "${escaped}",`,
  "stray whitespace around": `\n  ${pem}  \n`,
};
for (const [name, value] of Object.entries(pastes)) {
  const key = googlePrivateKey(value);
  assert.equal(key, pem, name);
  assert.doesNotThrow(() => createPrivateKey(key), name);
}
// Not PEM at all: handed on as is, so Google's client reports it.
assert.equal(googlePrivateKey("  nonsense "), "nonsense");

// The log line describes the key without any of it.
const described = describeKey(`"${escaped}"`);
assert.match(described, /BEGIN\/END found/);
assert.match(described, /has \\n escapes/);
assert.match(described, /starts with a quote/);
assert.ok(!described.includes(pem.split("\n")[1].slice(0, 8)), "no key material in the description");
assert.match(describeKey("oops"), /no BEGIN\/END/);

console.log("google-key: ok");
