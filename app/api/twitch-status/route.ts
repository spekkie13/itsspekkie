import { NextResponse } from "next/server";

let tokenCache: { token: string; expiresAt: number } | null = null;

async function getTwitchToken(): Promise<string> {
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

async function helix(path: string, token: string, revalidate: number) {
    const res = await fetch(`https://api.twitch.tv/helix/${path}`, {
        headers: { Authorization: `Bearer ${token}`, "Client-Id": process.env.TWITCH_CLIENT_ID! },
        next: { revalidate },
    });
    return (await res.json()).data ?? [];
}

// Latest past broadcast, so the offline player can show real footage instead of an empty frame.
async function latestVod(channel: string, token: string) {
    const [user] = await helix(`users?login=${channel}`, token, 86400);
    if (!user) return null;
    const [video] = await helix(`videos?user_id=${user.id}&type=archive&first=1`, token, 3600);
    // thumbnail_url is empty while Twitch is still processing a fresh VOD.
    if (!video?.thumbnail_url) return null;
    return {
        url: video.url as string,
        title: video.title as string,
        thumbnail: (video.thumbnail_url as string).replace("%{width}", "640").replace("%{height}", "360"),
    };
}

export async function GET() {
    if (!process.env.TWITCH_CLIENT_ID || !process.env.TWITCH_CLIENT_SECRET) {
        return NextResponse.json({ isLive: false, vod: null });
    }
    try {
        const token = await getTwitchToken();
        const channel = process.env.TWITCH_CHANNEL ?? "itsSpekkie";
        const isLive = (await helix(`streams?user_login=${channel}`, token, 60)).length > 0;
        const vod = isLive ? null : await latestVod(channel, token).catch(() => null);
        return NextResponse.json({ isLive, vod });
    } catch {
        return NextResponse.json({ isLive: false, vod: null });
    }
}
