import type { Config } from "tailwindcss";

const config: Config = {
    // Gate hover: styles behind (hover: hover) so taps on touch devices don't leave stuck hover states.
    future: { hoverOnlyWhenSupported: true },
    content: [
        "./app/**/*.{ts,tsx}",
        "./components/**/*.{ts,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // The Lit Stage: neutral near-blacks, one stream yellow. See DESIGN.md.
                stage: {
                    DEFAULT: "#111113",
                    raised: "#18181b",
                    line: "#27272b",
                },
                brand: {
                    DEFAULT: "#ffd400",
                    hover: "#ffe14d",
                },
            },
            fontFamily: {
                display: ["var(--font-sans)", "system-ui", "sans-serif"],
                body: ["var(--font-sans)", "system-ui", "sans-serif"],
                mono: ["var(--font-mono)", "ui-monospace", "monospace"],
            },
        },
    },
    plugins: [],
};

export default config;
