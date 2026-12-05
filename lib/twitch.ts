// Twitch Helix calls with an app access token (client credentials), shared by the
// live-status API route and the schedule the pages render.

export const twitchChannel = process.env.TWITCH_CHANNEL ?? "itsSpekkie";

export const hasTwitchCredentials = () => Boolean(process.env.TWITCH_CLIENT_ID && process.env.TWITCH_CLIENT_SECRET);

let tokenCache: { token: string; expiresAt: number } | null = null;

export async function getTwitchToken(): Promise<string> {
    if (tokenCache && Date.now() < tokenCache.expiresAt) {
        return tokenCache.token;
    }
    const res = await fetch("https://id.twitch.tv/oauth2/token", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
            client_id: process.env.TWITCH_CLIENT_ID!,
            client_secret: process.env.TWITCH_CLIENT_SECRET!,
            grant_type: "client_credentials",
        }),
    });
    const data = await res.json();
    // Cache with a 5-minute buffer before actual expiry
    tokenCache = {
        token: data.access_token,
        expiresAt: Date.now() + (data.expires_in - 300) * 1000,
    };
    return tokenCache.token;
}

export async function helix(path: string, token: string, revalidate: number) {
    const res = await fetch(`https://api.twitch.tv/helix/${path}`, {
        headers: { Authorization: `Bearer ${token}`, "Client-Id": process.env.TWITCH_CLIENT_ID! },
        next: { revalidate },
    });
    return (await res.json()).data ?? [];
}
