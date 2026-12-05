"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLocale } from "@/lib/locale-context";
import { LiveButton } from "@/components/ui/LiveButton";

export function Navbar() {
    const [open, setOpen] = useState(false);
    // Past the first few pixels of scroll the bar settles into a floating pill (see .nav-shell).
    const [floating, setFloating] = useState(false);
    const { locale, t, setLocale } = useLocale();

    useEffect(() => {
        const onScroll = () => setFloating(window.scrollY > 40);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const links = [
        { label: t.nav.about,  href: "/about" },
        { label: t.nav.stream, href: "/schedule" },
        { label: t.nav.code,   href: "/code" },
        { label: t.nav.music,  href: "/music" },
        { label: "Links",      href: "/links" },
    ];

    return (
        <header className={`nav fixed top-0 left-0 right-0 z-50${floating ? " is-floating" : ""}`}>
          <div className="nav-shell" data-open={open || undefined}>
            <nav className="nav-row h-14 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="font-display font-medium text-xl text-white">
                    <span className="text-white/50">its</span>spekkie
                </Link>

                {/* Desktop links */}
                <div className="hidden md:flex items-center gap-6">
                    {links.map((l) => (
                        <Link
                            key={l.label}
                            href={l.href}
                            className="text-sm font-medium text-white/55 hover:text-white transition-colors"
                        >
                            {l.label}
                        </Link>
                    ))}

                    {/* Language toggle */}
                    <button
                        onClick={() => setLocale(locale === "en" ? "nl" : "en")}
                        className="text-sm font-medium text-white/55 hover:text-white transition-colors"
                        aria-label="Switch language"
                    >
                        {locale === "en" ? "NL" : "EN"}
                    </button>

                    <LiveButton />
                </div>

                {/* Mobile hamburger */}
                <button
                    onClick={() => setOpen(!open)}
                    className="md:hidden grid h-11 w-11 place-items-center text-white/70 hover:text-white"
                    aria-label="Toggle menu"
                    aria-expanded={open}
                >
                    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                        {open ? (
                            <path d="M5 5l12 12M17 5L5 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        ) : (
                            <path d="M3 6h16M3 11h16M3 16h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        )}
                    </svg>
                </button>
            </nav>

            {/* Mobile menu */}
            {open && (
                <div className="menu-enter md:hidden border-t border-white/5 py-4"><div className="nav-row flex flex-col">
                    {links.map((l) => (
                        <Link
                            key={l.label}
                            href={l.href}
                            onClick={() => setOpen(false)}
                            className="flex min-h-11 items-center text-base font-medium text-white/70 hover:text-white transition-colors"
                        >
                            {l.label}
                        </Link>
                    ))}
                    <button
                        onClick={() => setLocale(locale === "en" ? "nl" : "en")}
                        className="flex min-h-11 items-center text-left text-base font-medium text-white/60 hover:text-white transition-colors"
                    >
                        {locale === "en" ? "NL" : "EN"}
                    </button>
                </div></div>
            )}
          </div>
        </header>
    );
}
