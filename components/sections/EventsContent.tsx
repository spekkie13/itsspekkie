"use client";

import { useState, useEffect } from "react";
import { siteConfig } from "@/lib/config";
import { useLocale } from "@/lib/locale-context";

const { open: SIGNUP_OPEN, eventId: EVENT_ID } = siteConfig.signups;
const { twitch, discord } = siteConfig.socials;

interface FormState {
    twitch: string;
    ign: string;
    tag: string;
    th: string;
    discord: string;
    agreed: boolean;
}

export function EventsContent() {
    const { t } = useLocale();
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
        if (!SIGNUP_OPEN) return;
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
                    {t.events.title}
                </h1>

                {!SIGNUP_OPEN ? (
                    // Nothing planned: say so, and point to where the next event gets announced.
                    <div className="spotlight rounded-2xl border border-stage-line bg-stage-raised p-5 sm:p-8">
                        <h2 className="font-display text-2xl font-medium text-white">{t.events.none.title}</h2>
                        <p className="mt-2 max-w-[60ch] leading-relaxed text-white/70">{t.events.none.body}</p>
                        <div className="mt-4 flex flex-wrap gap-x-6">
                            <a href={twitch.url} target="_blank" rel="noopener noreferrer" className="link-arrow min-h-11">
                                Twitch
                            </a>
                            <a href={discord.url} target="_blank" rel="noopener noreferrer" className="link-arrow min-h-11">
                                Discord
                            </a>
                        </div>
                    </div>
                ) : (
                    // Tournament signup, shown while siteConfig.signups.open is true
                    <div id="signup" className="rounded-2xl border border-stage-line bg-stage-raised p-5 sm:p-8">
                        <h2 className="font-display font-medium text-3xl text-white mb-2">
                            Tournament signup
                        </h2>

                        {signupCount !== null && (
                            <p className="mb-6 text-sm font-medium text-white/70">
                                {signupCount} {signupCount === 1 ? "player" : "players"} signed up so far
                            </p>
                        )}

                        {submitted ? (
                            <div role="status" className="bg-stage border border-white/30 rounded-lg px-6 py-4 inline-block">
                                <p className="font-display font-medium text-xl text-white">
                                    ✓ You&apos;re signed up! See you at the tournament.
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
                    I confirm I will be available for the tournament.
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
                )}

            </div>
        </div>
    );
}
