// The service account's private key from GOOGLE_PRIVATE_KEY, as Google's client wants it.
// Pasted into a hosting dashboard the value can arrive in many shapes: with the .env file's quotes,
// as a line from the JSON key file, with "\n" escapes (once or twice), with spaces or CRLF in place of
// line breaks. Only the base64 between the BEGIN and END lines matters, so the key is rebuilt from
// that as standard PEM. No imports, so `node --experimental-strip-types` can test it directly.
const PEM = /-----BEGIN ([A-Z ]+)-----([\s\S]*?)-----END \1-----/;

export function googlePrivateKey(raw = process.env.GOOGLE_PRIVATE_KEY ?? "") {
    // Escaped line breaks first: their "n" and "r" would otherwise pass for base64.
    const text = raw.replace(/\\+r/g, "").replace(/\\+n/g, "\n");
    const pem = text.match(PEM);
    if (!pem) return text.trim(); // not PEM at all; Google's client reports it
    const [, label, body] = pem;
    const lines = body.replace(/[^A-Za-z0-9+/=]/g, "").match(/.{1,64}/g) ?? [];
    return `-----BEGIN ${label}-----\n${lines.join("\n")}\n-----END ${label}-----\n`;
}

// What the key looks like, without any of it: for the log when Google's client can't read it.
export function describeKey(raw = process.env.GOOGLE_PRIVATE_KEY ?? "") {
    const flags = [
        `${raw.length} chars`,
        `${raw.split("\n").length} lines`,
        PEM.test(raw.replace(/\\+n/g, "\n")) ? "BEGIN/END found" : "no BEGIN/END",
        /\\n/.test(raw) ? "has \\n escapes" : "no \\n escapes",
        /^\s*["']/.test(raw) ? "starts with a quote" : "",
    ];
    return flags.filter(Boolean).join(", ");
}
