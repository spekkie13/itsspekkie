import { NextResponse } from "next/server";
import { getTwitchToken, hasTwitchCredentials, helix, twitchChannel } from "@/lib/twitch";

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
    if (!hasTwitchCredentials()) {
        return NextResponse.json({ isLive: false, vod: null });
    }
    try {
        const token = await getTwitchToken();
        const isLive = (await helix(`streams?user_login=${twitchChannel}`, token, 60)).length > 0;
        const vod = isLive ? null : await latestVod(twitchChannel, token).catch(() => null);
        return NextResponse.json({ isLive, vod });
    } catch {
        return NextResponse.json({ isLive: false, vod: null });
    }
}
