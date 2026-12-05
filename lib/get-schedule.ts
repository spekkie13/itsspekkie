import { siteConfig } from "@/lib/config";
import { fromConfig, fromTwitch, withUploads, type StreamSchedule, type TwitchSchedule } from "@/lib/schedule";
import { getTwitchToken, hasTwitchCredentials, helix, twitchChannel } from "@/lib/twitch";
import { getUploads } from "@/lib/uploads";

// The schedule as set on Twitch, plus the planned uploads from the uploads calendar, re-read at most
// every 10 minutes (pages showing it revalidate on the same interval).
export async function getSchedule(): Promise<StreamSchedule> {
    const [streams, uploads] = await Promise.all([getStreams(), getUploads()]);
    return withUploads(streams, uploads);
}

// Falls back to siteConfig.schedule when the Twitch credentials are missing, the channel has no
// schedule on Twitch (a 404), or Twitch can't be reached.
async function getStreams(): Promise<StreamSchedule> {
    if (hasTwitchCredentials()) {
        try {
            const token = await getTwitchToken();
            const [user] = await helix(`users?login=${twitchChannel}`, token, 86400);
            const data: TwitchSchedule | undefined = user && (await helix(`schedule?broadcaster_id=${user.id}&first=25`, token, 600));
            if (data?.segments?.length || data?.vacation) return fromTwitch(data);
        } catch {
            // Fall back to the config below.
        }
    }
    return fromConfig(siteConfig.schedule);
}
