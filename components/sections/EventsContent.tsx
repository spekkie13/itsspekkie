"use client";

import { useState, useEffect } from "react";
import { siteConfig } from "@/lib/config";

const marathonDetails = [
    "Timer starts at 7 hours — a nod to 7 years of streaming",
    "Community keeps it alive: subs, bits & donations add time",
    "Channel Point Redemptions: challenge me as attacker or defender",
    "2v2 Legend mode tournament integrated mid-marathon",
    "On-the-fly challenges for non-TH18 players throughout",
    "~7 hours of streaming per day across 2 weeks",
];

const timerTable = [
    { action: "1 Sub (Tier 1)",  time: "+7 min" },
    { action: "1 Sub (Tier 2)",  time: "+14 min" },
    { action: "1 Sub (Tier 3)",  time: "+21 min" },
    { action: "5 Gift Subs",     time: "+42 min" },
    { action: "10 Gift Subs",    time: "+84 min" },
    { action: "20 Gift Subs",    time: "+175 min" },
    { action: "50 Gift Subs",    time: "+420 min" },
    { action: "100 Bits",        time: "+77 sec" },
    { action: "500 Bits",        time: "+7 min" },
    { action: "1,000 Bits",      time: "+13 min" },
    { action: "2,500 Bits",      time: "+49 min" },
    { action: "5,000 Bits",      time: "+77 min" },
    { action: "10,000 Bits",     time: "+140 min" },
    { action: "€5 Donation",     time: "+7 min" },
    { action: "€10 Donation",    time: "+14 min" },
    { action: "€20 Donation",    time: "+28 min" },
    { action: "€50 Donation",    time: "+77 min" },
    { action: "€100 Donation",   time: "+140 min" },
];

const { open: SIGNUP_OPEN, eventId: EVENT_ID } = siteConfig.signups;

interface FormState {
    twitch: string;
    ign: string;
    tag: string;
    th: string;
    discord: string;
    agreed: boolean;
}

export function EventsContent() {
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [signupCount, setSignupCount] = useState<number | null>(null);

    const [form, setForm] = useState<FormState>({
        twitch: "",
        ign: "",
        tag: "",
        th: "",
        discord: "",
        agreed: false,
    });

    // Fetch current signup count on load
    useEffect(() => {
        fetch(`/api/signup?eventId=${EVENT_ID}`)
            .then((res) => res.json())
            .then((data) => setSignupCount(data.total ?? 0))
            .catch(() => setSignupCount(0));
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const res = await fetch("/api/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    eventId: EVENT_ID,
                    twitch: form.twitch,
                    ign: form.ign,
                    tag: form.tag,
                    th: form.th,
                    discord: form.discord,
                }),
            });

            if (!res.ok) {
                // 400s carry a specific reason (e.g. "Invalid field: tag"); show it instead of the generic message.
                const data = await res.json().catch(() => null);
                if (res.status === 400 && data?.error) {
                    setError(`${data.error}. Please check the form.`);
                    return;
                }
                throw new Error("Submission failed");
            }

            setSubmitted(true);
            setSignupCount((prev) => (prev ?? 0) + 1);
        } catch {
            setError("Something went wrong — please try again or contact me on Discord.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="wrap min-h-screen py-28">
            <div className="max-w-4xl">

                {/* Header */}
                <h1 className="h-page mb-12">
                    Events
                </h1>

                {/* Marathon */}
                <div className="mb-16">
                    <div className="mb-2 flex flex-wrap items-baseline gap-x-6 gap-y-2">
                        <h2 className="h-section">
                            7-Year Marathon
                        </h2>
                        <span className="font-mono text-sm text-white/70">
              Jun 28 – Jul 12, 2026
            </span>
                    </div>
                    <p className="text-white/60 text-sm mb-6">Announced May 18th · Marathon starts June 28th</p>

                    <p className="mb-6 max-w-[70ch] leading-relaxed text-white/80">
                        A 2-week community-powered marathon stream. The timer starts at 7 hours as a nod to
                        7 years of streaming. It ticks down in real time — the only way to keep it alive is
                        for the community to support through subs, bits, donations and in-game challenges.
                        If the timer hits zero, the stream ends.
                    </p>

                    <ul className="space-y-2 mb-10">
                        {marathonDetails.map((d) => (
                            <li key={d} className="flex items-start gap-3 text-sm text-white/70">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/50" />
                                {d}
                            </li>
                        ))}
                    </ul>

                    {/* Timer table */}
                    <h3 className="font-display font-semibold text-xl text-white mb-4">
                        How to add time
                    </h3>
                    <p className="text-white/70 text-sm mb-5">
                        Same rates apply on the announcement stream (May 18th) and during the full marathon.
                    </p>
                    <div className="mb-12 overflow-x-auto rounded-xl border border-stage-line">
                        <table className="w-full text-sm border-collapse">
                            <thead>
                            <tr className="bg-stage-raised">
                                <th scope="col" className="text-left px-4 py-3 font-medium text-white">Action</th>
                                <th scope="col" className="text-left px-4 py-3 font-medium text-white">Time Added</th>
                            </tr>
                            </thead>
                            <tbody>
                            {timerTable.map(({ action, time }) => (
                                <tr key={action}
                                    className="border-t border-stage-line">
                                    <td className="px-4 py-2 text-white/70">{action}</td>
                                    <td className="px-4 py-2 font-mono tabular-nums text-white">{time}</td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>

                    {/* 2v2 Signup */}
                    <div id="signup" className="rounded-2xl border border-stage-line bg-stage-raised p-5 sm:p-8">
                        <h3 className="font-display font-medium text-3xl text-white mb-1">
                            2v2 tournament signup
                        </h3>
                        <p className="text-white/70 text-sm mb-2">
                            Legend mode · Part of the marathon stream
                        </p>

                        {SIGNUP_OPEN && signupCount !== null && (
                            <p className="mb-6 text-sm font-medium text-white/70">
                                {signupCount} {signupCount === 1 ? "player" : "players"} signed up so far
                            </p>
                        )}

                        {!SIGNUP_OPEN ? (
                            <div className="bg-white/[0.03] border border-white/10 rounded-lg px-6 py-4 inline-block">
                                <p className="font-display font-semibold text-xl text-white/70">
                                    Signups not open yet — check back soon
                                </p>
                            </div>
                        ) : submitted ? (
                            <div role="status" className="bg-stage border border-white/30 rounded-lg px-6 py-4 inline-block">
                                <p className="font-display font-medium text-xl text-white">
                                    ✓ You&apos;re signed up! See you on June 28th.
                                </p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                                    <div className="flex flex-col gap-2">
                                        <label htmlFor="signup-twitch" className="text-xs font-semibold text-white/70">
                                            Twitch / Display Name
                                        </label>
                                        <input
                                            id="signup-twitch"
                                            name="twitch"
                                            maxLength={25}
                                            value={form.twitch}
                                            onChange={handleChange}
                                            type="text"
                                            placeholder="e.g. itsSpekkie"
                                            required
                                            className="min-h-11 w-full rounded-lg border border-white/20 bg-stage px-3 text-base text-white placeholder:text-white/60 sm:text-sm"
                                        />
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <label htmlFor="signup-ign" className="text-xs font-semibold text-white/70">
                                            In-Game Name (IGN)
                                        </label>
                                        <input
                                            id="signup-ign"
                                            name="ign"
                                            maxLength={30}
                                            value={form.ign}
                                            onChange={handleChange}
                                            type="text"
                                            placeholder="Your CoC player name"
                                            required
                                            className="min-h-11 w-full rounded-lg border border-white/20 bg-stage px-3 text-base text-white placeholder:text-white/60 sm:text-sm"
                                        />
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <label htmlFor="signup-tag" className="text-xs font-semibold text-white/70">
                                            Player Tag
                                        </label>
                                        <input
                                            id="signup-tag"
                                            name="tag"
                                            maxLength={13}
                                            value={form.tag}
                                            onChange={handleChange}
                                            type="text"
                                            placeholder="#ABC123"
                                            required
                                            className="min-h-11 w-full rounded-lg border border-white/20 bg-stage px-3 text-base text-white placeholder:text-white/60 sm:text-sm"
                                        />
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <label htmlFor="signup-th" className="text-xs font-semibold text-white/70">
                                            Town Hall Level
                                        </label>
                                        <select
                                            id="signup-th"
                                            name="th"
                                            value={form.th}
                                            onChange={handleChange}
                                            required
                                            className="min-h-11 w-full cursor-pointer rounded-lg border border-white/20 bg-stage px-3 text-base text-white sm:text-sm"
                                        >
                                            <option value="" disabled>Select TH level</option>
                                            {Array.from({ length: 9 }, (_, i) => i + 10).map((th) => (
                                                <option key={th} value={`TH${th}`}>Town Hall {th}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="flex flex-col gap-2 sm:col-span-2">
                                        <label htmlFor="signup-discord" className="text-xs font-semibold text-white/70">
                                            Discord Username{" "}
                                            <span className="normal-case tracking-normal font-normal text-white/60">
                        (optional)
                      </span>
                                        </label>
                                        <input
                                            id="signup-discord"
                                            name="discord"
                                            maxLength={40}
                                            value={form.discord}
                                            onChange={handleChange}
                                            type="text"
                                            placeholder="e.g. spekkie"
                                            className="min-h-11 w-full rounded-lg border border-white/20 bg-stage px-3 text-base text-white placeholder:text-white/60 sm:text-sm"
                                        />
                                    </div>
                                </div>

                                <label className="flex items-start gap-3 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        name="agreed"
                                        checked={form.agreed}
                                        onChange={handleChange}
                                        required
                                        className="mt-1 w-4 h-4 accent-white cursor-pointer shrink-0"
                                    />
                                    <span className="text-sm text-white/70 leading-relaxed">
                    I confirm I will be available during the{" "}
                                        <strong className="text-white">marathon stream (June 28th – July 12th)</strong>{" "}
                                        for the 2v2 tournament.
                  </span>
                                </label>

                                {error && (
                                    <p role="alert" className="text-red-400 text-sm">{error}</p>
                                )}

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="btn-primary"
                                >
                                    {loading ? "Submitting..." : "Submit Signup"}
                                </button>
                            </form>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
}
