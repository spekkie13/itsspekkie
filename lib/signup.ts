type Signup = { twitch: string; ign: string; tag: string; th: string; discord: string };

// Returns the cleaned signup, or the name of the first invalid field.
export function validateSignup(body: unknown): Signup | { invalid: string } {
    const b = (body ?? {}) as Record<string, unknown>;
    const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

    const twitch = str(b.twitch);
    const ign = str(b.ign);
    let tag = str(b.tag).toUpperCase();
    if (tag && !tag.startsWith("#")) tag = `#${tag}`;
    const th = str(b.th).toUpperCase();
    const discord = str(b.discord);

    if (!/^[A-Za-z0-9_]{3,25}$/.test(twitch)) return { invalid: "twitch" };
    if (ign.length < 1 || ign.length > 30) return { invalid: "ign" };
    if (!/^#[0-9A-Z]{3,12}$/.test(tag)) return { invalid: "tag" };
    if (!/^TH\d{1,2}$/.test(th)) return { invalid: "th" };
    if (discord.length > 40) return { invalid: "discord" };

    return { twitch, ign, tag, th, discord };
}
