// The service account's private key from GOOGLE_PRIVATE_KEY, as Google's client wants it. Pasted from
// an .env file the value often keeps the file's surrounding quotes and its "\n" escapes; both are
// undone here, so the key works however it was pasted (quoted or not, escaped or with real newlines).
export function googlePrivateKey(raw = process.env.GOOGLE_PRIVATE_KEY ?? "") {
    return raw.trim().replace(/^(["'])([\s\S]*)\1$/, "$2").replace(/\\n/g, "\n");
}
