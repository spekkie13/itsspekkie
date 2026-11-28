import type { Metadata } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { LocaleProvider } from "@/lib/locale-context";
import { siteConfig } from "@/lib/config";

const barlow = Barlow({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-barlow", display: "swap" });
const barlowCondensed = Barlow_Condensed({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-barlow-condensed", display: "swap" });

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
    <html lang="nl" className={`${barlow.variable} ${barlowCondensed.variable}`}>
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
      </body>
    </html>
  );
}
