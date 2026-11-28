"use client";

import Link from "next/link";
import { useState } from "react";
import { siteConfig } from "@/lib/config";
import { useLocale } from "@/lib/locale-context";
import { LiveButton } from "@/components/ui/LiveButton";

export function Navbar() {
    const [open, setOpen] = useState(false);
    const { locale, t, setLocale } = useLocale();

    const links = [
        { label: t.nav.about,  href: "/about" },
        { label: t.nav.stream, href: "/schedule" },
        { label: t.nav.code,   href: "/code" },
        { label: t.nav.music,  href: "/music" },
        { label: "Links",      href: "/links" },
    ];

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-navy-900/90 backdrop-blur-sm border-b border-white/5">
            <nav className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="font-display font-extrabold text-xl uppercase tracking-wide text-white">
                    its<span className="text-gold-400">spekkie</span>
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
                        className="text-sm font-medium text-white/35 hover:text-white transition-colors"
                        aria-label="Switch language"
                    >
                        {locale === "en" ? "NL" : "EN"}
                    </button>

                    <LiveButton />
                </div>

                {/* Mobile hamburger */}
                <button
                    onClick={() => setOpen(!open)}
                    className="md:hidden -mr-2 p-2 text-white/60 hover:text-white"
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
                <div className="menu-enter md:hidden bg-navy-900 border-t border-white/5 px-6 py-4 flex flex-col gap-1">
                    {links.map((l) => (
                        <Link
                            key={l.label}
                            href={l.href}
                            onClick={() => setOpen(false)}
                            className="py-2 text-base font-medium text-white/70 hover:text-white transition-colors"
                        >
                            {l.label}
                        </Link>
                    ))}
                    <button
                        onClick={() => setLocale(locale === "en" ? "nl" : "en")}
                        className="py-2 text-left text-base font-medium text-white/40 hover:text-white transition-colors"
                    >
                        {locale === "en" ? "NL" : "EN"}
                    </button>
                </div>
            )}
        </header>
    );
}
