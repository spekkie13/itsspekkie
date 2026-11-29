"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/config";
import { useLocale } from "@/lib/locale-context";

export function LiveButton() {
    const { t } = useLocale();
    const [isLive, setIsLive] = useState<boolean | null>(null);

    useEffect(() => {
        let cancelled = false;

        async function check() {
            try {
                const res = await fetch("/api/twitch-status");
                const data = await res.json();
                if (!cancelled) setIsLive(data.isLive);
            } catch {
                if (!cancelled) setIsLive(false);
            }
        }

        check();
        const id = setInterval(check, 60_000);
        return () => {
            cancelled = true;
            clearInterval(id);
        };
    }, []);

    return (
        <a
            href={siteConfig.socials.twitch.url}
            target="_blank"
            rel="noopener noreferrer"
            // While loading, render the offline pill invisibly so the nav doesn't shift when status arrives.
            className={`flex items-center gap-2 border text-[13px] font-medium px-3 py-1 rounded-full transition-colors ${isLive === null ? "invisible " : ""}${
                isLive
                    ? "bg-brand/10 border-brand/30 text-brand hover:bg-brand/20"
                    : "bg-white/5 border-white/10 text-white/65 hover:bg-white/10 hover:text-white/80"
            }`}
        >
            <span
                className={`w-1.5 h-1.5 rounded-full ${
                    isLive ? "bg-brand live-dot" : "bg-white/30"
                }`}
            />
            {isLive ? t.nav.live : t.nav.offline}
        </a>
    );
}
