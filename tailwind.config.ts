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
                navy: {
                    950: "#040d24",
                    900: "#071038",
                    800: "#0d1a52",
                    700: "#132070",
                },
                gold: {
                    300: "#fde06a",
                    400: "#f5c200",
                    500: "#d4a800",
                },
            },
            fontFamily: {
                display: ["var(--font-barlow-condensed)", "sans-serif"],
                body: ["var(--font-barlow)", "sans-serif"],
            },
        },
    },
    plugins: [],
};

export default config;
