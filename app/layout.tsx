import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { Spotlight } from "@/components/ui/Spotlight";
import { LocaleProvider } from "@/lib/locale-context";
import { siteConfig } from "@/lib/config";

// Self-hosted variable fonts (Latin subset covers Dutch); dealt pairing, see DESIGN.md.
const monaSans = localFont({ src: "./fonts/mona-sans-latin.woff2", weight: "200 900", variable: "--font-sans", display: "swap" });
const geistMono = localFont({ src: "./fonts/geist-mono-latin.woff2", weight: "100 900", variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: "itsspekkie — Streamer, Developer & Musician",
  description:
    "Dutch Twitch & YouTube streamer, developer and musician. Mostly Clash, sometimes chaos. Live around 20:00 CET.",
  openGraph: {
    title: "itsspekkie",
    description: "Dutch streamer, developer and musician.",
    url: "https://itsspekkie.com",
    siteName: "itsspekkie",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@itsSpekkie",
    creator: "@itsSpekkie",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.displayName,
  alternateName: siteConfig.name,
  url: siteConfig.url,
  email: `mailto:${siteConfig.email}`,
  jobTitle: ["Streamer", "Software developer", "Musician"],
  nationality: "Dutch",
  sameAs: [
    ...Object.entries(siteConfig.socials).filter(([k]) => k !== "discord").map(([, s]) => s.url),
    ...(siteConfig.spotify ? [siteConfig.spotify] : []),
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="nl" className={`${monaSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          // Static data from our own config, not user input.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <LocaleProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </LocaleProvider>
        <Spotlight />
      </body>
    </html>
  );
}
