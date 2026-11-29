export const siteConfig = {
    name: "itsspekkie",
    displayName: "Spekkie",
    // Drop a photo in /public and set e.g. "/spekkie.jpg"; the About page shows it when set.
    photo: null as string | null,
    location: "NL",
    url: "https://itsspekkie.com",
    email: "contact.itsspekkie@gmail.com",

    socials: {
        twitch:   { handle: "itsSpekkie",  url: "https://twitch.tv/itsSpekkie" },
        youtube:  { handle: "itsSpekkie",  url: "https://youtube.com/@itsSpekkie" },
        twitter:  { handle: "itsSpekkie",  url: "https://x.com/itsSpekkie" },
        tiktok:   { handle: "itsSpekkie",  url: "https://tiktok.com/@itsSpekkie" },
        discord:  { handle: "Spekkie's Hangout",          url: "https://discord.gg/jRwS67BZGr" },
        github:   { handle: "spekkie13",   url: "https://github.com/spekkie13" },
    },

    // Paste your Spotify artist/album/track URL (open.spotify.com/...). /music shows a "coming soon" state while null.
    spotify: "https://open.spotify.com/artist/6WaKXXlJFI60k3ebxyrSZy" as string | null,

    // Descriptions live in translations (t.code.projects[id]) so they switch language.
    projects: [
        { id: "overlay",     name: "Stream overlay",   stack: ["React", "TypeScript", "Vite", "OBS"],                        repo: null,                                                 live: null },
        { id: "site",        name: "itsspekkie.com",   stack: ["Next.js", "TypeScript", "Tailwind", "Twitch API"],          repo: "https://github.com/spekkie13/itsspekkie",           live: "https://itsspekkie.com" },
        { id: "neuroflow",   name: "NeuroFlow",        stack: ["React Native", "Expo", "Supabase", "TypeScript"],          repo: "https://github.com/spekkie13/NeuroFlow",            live: "https://neuroflow.itsspekkie.com/" },
        { id: "betterbudget", name: "BetterBudget API", stack: ["Next.js", "Drizzle", "PostgreSQL", "Zod", "Vitest"],        repo: "https://github.com/spekkie13/BetterBudgetAPIV2",    live: "https://better-budget-api-v2.vercel.app" },
    ] as const,

    // Update by hand now and then. "Projects" is counted from `projects` above.
    stats: {
        twitchFollowers: "2.5K",
        youtubeSubs: "400+",
        yearsCreating: "7+",
    },

    schedule: [
        { day: "Mon", time: null },
        { day: "Tue", time: "20:00" },
        { day: "Wed", time: null },
        { day: "Thu", time: null },
        { day: "Fri", time: "20:00" },
        { day: "Sat", time: null },
        { day: "Sun", time: "20:00" },
    ],

    // Shared by the events page and /api/signup, so closing here also stops the API accepting sign-ups.
    signups: { eventId: "marathon_2v2", open: false },

    merch: {
        shop: null,
        donation: "https://streamelements.com/itsSpekkie/tip",
    },
};
