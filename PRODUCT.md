# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

All audiences carry equal weight; no single group wins a trade-off by default (confirmed 2026-11-29).

- **Viewers and community:** people who found the Twitch/YouTube stream and want to know when it's live, what events are coming, and where else to follow. Many arrive on a phone from a stream panel, bio link or Discord.
- **Sponsors and brands:** people deciding whether to partner. They need reach, consistency and a direct contact route.
- **Dev clients and employers:** people judging Spekkie as a developer. They need real projects, stacks and links to source or live builds.
- **Listeners:** people coming for the music (Spotify release pending).

## Product Purpose

itsspekkie.com is the single home of Spekkie (handle itsSpekkie): a Dutch streamer, developer and musician. It tells any visitor who he is, when he's live, what he builds and what he plays, and gives each audience a direct next step (watch, sign up, view a project, listen, email). Success: a visitor from any of the four audiences finds their next step without hunting, and leaves seeing one maker rather than three side projects.

## Positioning

One maker, three crafts, equal weight (confirmed). The connective proof is that the crafts feed each other: the stream runs on tooling he wrote himself (the broadcast overlay, the bot that drives it, this site's live status and event sign-ups). A neighbouring streamer, developer or musician cannot truthfully claim all three in one person with that overlap.

## Operating Context

- Traffic comes from stream panels, social bios, the `/links` page (a link-in-bio hub) and Discord.
- Streams are mostly Clash of Clans, live around 20:00 CET on Tue, Fri and Sun; schedule lives in `lib/config.ts`.
- Community events (e.g. the 7-Year Marathon with a 2v2 tournament) collect sign-ups through a form that writes to a Google Sheet.
- Live/offline status comes from the Twitch API.
- Bilingual: Dutch (default) and English, switchable in the nav.

## Capabilities and Constraints

- Next.js 14 App Router, Tailwind 3, TypeScript, deployed on Vercel. Most sections are client components because of the locale context.
- Routes: `/`, `/about`, `/schedule`, `/events`, `/code`, `/music`, `/links`, plus `/api/signup` and `/api/twitch-status`.
- Content is config-driven: socials, stats, projects, signups and the Spotify URL live in `lib/config.ts`; the stream schedule comes from Twitch (re-read every 10 minutes, with `lib/config.ts` as the fallback); copy lives in `lib/translations.ts` (nl + en).
- Business contact: contact.itsspekkie@gmail.com.
- Open: Spotify URL not set yet (music page shows a coming-soon state); no portrait photo yet; stats are updated by hand.

## Brand Commitments

Binding for the website (confirmed 2026-11-29). Source of truth: `../itsspekkie-overlay/Branding/`.

- **Mascot Spekkie** — LOCKED character (`Mascot/CharacterBible.md`, `Mascot/VisualStyleRules.md`): a chibi cartoon streamer guy with a black headset (never a mic), a small green sprout on his head, a small Dutch flag patch, bold clean outlines and soft shading. Personality: friendly first, community-driven, competitive, slightly chaotic and funny, Dutch as flavour, never edgy, corporate, nationalistic or NSFW. Exported emotes (Hi, Hype, Focus, Love, Shock, Rip, Dance) and alert animations exist in `Mascot/exports/`.
- **Sub-badge mark** — the angular "S" hexagon in white, near-black and yellow (`Badges/exports/`).
- **Stream colours** — yellow `#ffd400` on near-black, with white; used by the live overlay.
- **Voice** — casual, warm, a little self-mocking ("Mostly Clash, sometimes chaos"). Dutch first, English second.
- Name styling: `itsspekkie` as the wordmark, `Spekkie` as the person/mascot, `itsSpekkie` as the platform handle.
- **Visual direction preference** (chosen 2026-11-29 over two rolled hands): the category standard for a creator hub, executed at full craft with no irony. Quality bar: figma.com / x.ai, twitch.tv and linear.app.

## Evidence on Hand

- Real numbers (hand-maintained): ~2.5K Twitch followers, 400+ YouTube subscribers, 7+ years creating, 4 listed projects.
- Projects with real links: NeuroFlow and BetterBudget API (public repos, live on Vercel), itsspekkie.com (public repo), the stream overlay (private repo).
- Mascot emotes, alert animations and sub badges as exported files in the overlay repo.
- Absent, do not fabricate: testimonials, sponsor logos, press, music releases, audience demographics, a portrait photo.

## Product Principles

1. **Three crafts, one person.** Every surface should make the overlap visible; never treat code or music as an afterthought tab.
2. **The stream's world extends here.** Someone arriving from the stream should recognise Spekkie instantly; the site is not a separate brand.
3. **Every audience gets a next step within one screen** of where they land: watch, join, view the work, listen, or email.
4. **Real over impressive.** Only real numbers, projects and assets; an honest "coming soon" beats a fake release.
5. **Friendly and competitive, never corporate.** Warm and a bit chaotic like the mascot, but credible enough for a sponsor or a client.

## Accessibility & Inclusion

Bilingual (nl/en) with `<html lang>` kept in sync. Family-friendly content. Reduced-motion support and visible keyboard focus are already in place and must stay.
