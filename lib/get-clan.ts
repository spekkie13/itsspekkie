import { siteConfig } from "@/lib/config";
import { toClan, type ApiClan, type ApiWar, type Clan } from "@/lib/coc";

// The official Clash of Clans API only answers calls from IP addresses whitelisted on the API key, and
// Vercel's change, so calls go through RoyaleAPI's proxy, whose fixed IP is the one whitelisted.
// Set COC_API_TOKEN to a key made at developer.clashofclans.com for that IP; COC_API_BASE overrides
// the proxy (e.g. https://api.clashofclans.com/v1 from a server with a fixed IP).
const API = process.env.COC_API_BASE ?? "https://cocproxy.royaleapi.dev/v1";

async function coc<T>(path: string, token: string): Promise<T> {
    const res = await fetch(`${API}${path}`, {
        headers: { Authorization: `Bearer ${token}` },
        next: { revalidate: 600 },
    });
    if (!res.ok) throw new Error(`Clash of Clans API: ${res.status}`);
    return res.json();
}

// The clan in siteConfig.clan, with its current war. Null (and the card hidden) when the tag or the
// token isn't set, or the API can't be reached.
export async function getClan(): Promise<Clan | null> {
    const token = process.env.COC_API_TOKEN;
    const tag = siteConfig.clan.tag;
    if (!token || !tag) return null;
    const id = encodeURIComponent(tag.startsWith("#") ? tag : `#${tag}`);
    try {
        const [info, war] = await Promise.all([
            coc<ApiClan>(`/clans/${id}`, token),
            // A private war log answers 403; the clan still shows, without the war.
            coc<ApiWar>(`/clans/${id}/currentwar`, token).catch(() => null),
        ]);
        return toClan(info, war);
    } catch {
        return null;
    }
}
