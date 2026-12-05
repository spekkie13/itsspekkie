---
name: itsspekkie
description: The home of Spekkie, a Dutch streamer, developer and musician.
colors:
  stream-yellow: "#ffd400"
  stream-yellow-hover: "#ffe14d"
  stage-black: "#111113"
  stage-raised: "#18181b"
  stage-line: "#27272b"
  warm-charcoal: "#24211c"
  ink: "#ffffff"
  status-upload: "#ff0033"
  war-preparation: "#91c4ff"
  war-battle: "#5dff67"
  war-ended: "#808080"
typography:
  hero-name:
    fontFamily: "Mona Sans, system-ui, sans-serif"
    fontSize: "clamp(44px, 10vw, 96px)"
    fontWeight: 600
    lineHeight: 0.92
    letterSpacing: "-0.04em"
  display:
    fontFamily: "Mona Sans, system-ui, sans-serif"
    fontSize: "clamp(48px, 8vw, 88px)"
    fontWeight: 500
    lineHeight: 0.95
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Mona Sans, system-ui, sans-serif"
    fontSize: "56px"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Mona Sans, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 600
    lineHeight: 1.33
  body:
    fontFamily: "Mona Sans, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Mona Sans, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.5
  data:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "tnum"
rounded:
  focus: "6px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  nav-pill: "28px"
  pill: "9999px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "40px"
  xl: "64px"
  section: "96px"
motion:
  ease-out: "cubic-bezier(0.23, 1, 0.32, 1)"
  ease-spring: "cubic-bezier(0.34, 1.4, 0.64, 1)"
  press: "160ms"
  colour: "150ms"
  entrance: "500ms"
  morph: "500ms"
components:
  button-primary:
    backgroundColor: "{colors.stream-yellow}"
    textColor: "{colors.stage-black}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.stream-yellow-hover}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "rgba(255,255,255,0.8)"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 20px"
    height: "44px"
  hero-intro:
    backgroundColor: "{colors.stream-yellow}"
    textColor: "{colors.stage-black}"
    rounded: "{rounded.lg}"
    padding: "32px"
  card:
    backgroundColor: "{colors.stage-raised}"
    rounded: "{rounded.lg}"
    padding: "32px"
  feature-panel:
    backgroundColor: "{colors.warm-charcoal}"
    rounded: "{rounded.lg}"
  schedule-cell:
    backgroundColor: "{colors.stage-raised}"
    rounded: "{rounded.md}"
    padding: "12px 16px"
  list-row:
    backgroundColor: "transparent"
    rounded: "{rounded.sm}"
    padding: "16px 8px"
  list-row-hover:
    backgroundColor: "{colors.stage-raised}"
  live-pill:
    rounded: "{rounded.pill}"
    padding: "4px 12px"
  nav:
    backgroundColor: "rgba(17,17,19,0.9)"
    height: "56px"
  nav-floating:
    backgroundColor: "rgba(24,24,27,0.75)"
    rounded: "{rounded.nav-pill}"
    height: "56px"
---

# Design System: itsspekkie

## Overview

**Creative North Star: "The Lit Stage"**

A dark room where the light answers you. The home page is the creator hub every visitor already knows how to use, built with the finish of linear.app and the plain-spoken confidence of figma.com and x.ai: a big intro with the stream beside it, the schedule, the work, then a way to get in touch. The personality comes from the stream's own brand. Stream yellow is the stream overlay's colour; it fills the intro card, lights what is live and what to press, and follows the pointer across cards like a stage light. Spekkie the mascot, with his own emotes, is the only illustration.

Density is calm. Sections carry one idea each and a handful of elements that each do a real job. Surfaces are near-black; depth comes from one lighter surface, a warm charcoal band for featured work and hairline borders, with white ink at stepped opacities setting the hierarchy. The site should look as if one careful person made it, which is true.

Light and motion are allowed where they mean something: something is live, something is today, something answers the pointer, something has just happened. Rejected on purpose: ambient glow that carries no information (colour orbs behind static content, glowing borders at rest), uppercase condensed type, brand-coloured card tints, and anything that hides content until a script runs.

**Key Characteristics:**
- Near-black ground, white ink, one yellow that is the stream's own.
- Sentence-case Mona Sans headlines at large sizes with tight tracking; Geist Mono only for times, counts, handles, tags and dates.
- Real things on screen: the Twitch player or its last broadcast, real numbers, real projects, the clan's real war, the mascot's own emotes.
- Motion that answers: the pointer, the scroll, the live state. Nothing loops for show except where it reports state.

## Colors

One accent on a near-black stage, plus a few status colours that only ever appear as small dots.

### Primary
- **Stream Yellow** (`stream-yellow`): the stream overlay's own yellow. As a surface it appears once: the hero intro card. Elsewhere it is small and functional: the primary button (Mail me, Watch live), the live pill and its glowing dot, the halo behind the player while live, the light that follows the pointer over cards, stream dots on the schedule, the timeline's line, dots and dates, war stars on the clan card, the copy button's check, the focus ring, text selection and the caret. **Hot Yellow** (`stream-yellow-hover`) is its hover step and nothing else.

### Neutral
- **Stage Black** (`stage-black`): the page ground, the nav (at 90% opacity at the top of the page), text on yellow, and the dark button on the yellow intro card. A neutral near-black, not navy.
- **Raised Surface** (`stage-raised`): one step lighter. Cards, schedule cells, the player frame, list-row hover fills, the floating nav (at 75%) and the footer band.
- **Warm Charcoal** (`warm-charcoal`): the band behind the home page's work section and the featured panels on `/code` (the overlay) and `/music` (the featured track). It sets featured work apart from the stage without a new hue.
- **Hairline** (`stage-line`): section dividers, card and cell borders, list rules. The nav uses a quieter white/5 to white/10 border.
- **Ink** (`ink`): headlines and primary text. Secondary text is Ink at reduced opacity, never a new grey hue: 80% for ghost-button text, 70% for body and leads, 60% for supporting lines and mono metadata, 55% for labels, quiet links and resting arrows. Interactive borders use white/15 at rest and white/20 to white/30 on hover.

### Status colours
Dots only, never fills, borders or text:
- **Upload** (`status-upload`, YouTube's red): a planned YouTube upload on the schedule. Stream entries use Stream Yellow.
- **War state** on the clan card: preparation blue (`war-preparation`), battle day green (`war-battle`), ended grey (`war-ended`), the game's own cues.

### Third-party colours
Platform icons keep their own colours: Twitch (#9146ff), YouTube (#ff0033), Discord (#5865f2), Spotify (#1db954); X and GitHub are white. These colours appear on the icon glyph (and YouTube red on upload dots) and never tint a card, row or border.

### Named Rules
**The Yellow Has a Job Rule.** Every yellow thing is the intro card, live, pressable, focused, lit by the pointer, a stream on the schedule, or a marker on the timeline. Large yellow fills appear once per page at most. "Today" on the schedule is a white/40 border and a "today" label; its entries glow in their own colour.

**The No-Violet Rule.** No violet or lavender in the site's own design. Twitch's purple survives only inside the Twitch glyph.

## Typography

**Display Font:** Mona Sans (with system-ui, sans-serif), self-hosted variable woff2, weights 200 to 900
**Body Font:** Mona Sans (with system-ui, sans-serif)
**Label/Mono Font:** Geist Mono (with ui-monospace, monospace), self-hosted variable woff2

**Character:** A slightly wide, firm neo-grotesk that is technical without being cold, so it fits the stream, the code and the music alike. The mono partner carries the places where the developer shows through: schedule times, counts, handles, the email address, stack tags, clan tags and timeline dates.

### Hierarchy
- **Hero name** (600, about 44px on small phones up to 96px, line-height 0.92, -0.04em): "Spekkie" on the yellow intro card, under the greeting at 24px to 36px.
- **Display** (500, clamp 48px to 88px, line-height 0.95, -0.04em): inner-page titles. Balanced wrapping.
- **Headline** (500, 36px on phones and 56px from md up, line-height 1.02, -0.035em): one heading per home section and per `/about` block. Balanced wrapping.
- **Title** (600, 24px for cards, 30px to 36px on the featured overlay card, 18px to 20px for list rows and timeline entries): card, project, clan and milestone names, with tight tracking.
- **Body** (400, 18px, relaxed 1.625 line-height): hero tagline and section leads, held to about 34rem. Card body copy steps down to 15px.
- **Label** (500, 15px): buttons. Nav links and quiet arrow links are 14px at 500; the live pill is 13px. Sentence case, no tracking.
- **Data** (Geist Mono 400, 15px, tabular numerals): times ("di · vr · zo 20:00"), counts (2.5K), handles, the email address, stack tags, clan tags, war scores and timeline dates. 14px in rows and 18px in schedule cells.

### Named Rules
**The Sentence Case Rule.** No uppercase headlines, no wide-tracked labels, no eyebrow or kicker line above a heading. Hierarchy comes from size, weight and opacity.

**The Mono Means Data Rule.** Geist Mono is used only for things you could put in a spreadsheet or a terminal: times, numbers, handles, addresses, tags, dates. Never for prose, labels or headings.

## Layout

One container for everything: the nav row, every section and the footer share a single centred column, 1232px wide with a 24px minimum side margin (104px each side at 1440). Inside it a 12-column grid with 24px gutters does the splitting; on phones it collapses to one column. The floating nav pill is the column plus 20px either side.

The home sequence:

1. **Hero:** the yellow intro card in 6 columns (S badge top right, greeting and name, the three roles as links, tagline, a dark "Watch live" button and an outlined "About me"), the stream frame in the other 6 at the same height. Under the intro card: a hairline, the "Live" schedule line and three stats. Phones read intro, player, stats.
2. **Stream:** headline with a quiet arrow link at the right, then the week as seven cells (phones show only the days with something on, three across), the time zone and, when uploads are planned, the stream/upload legend.
3. **Work:** a warm charcoal band with the headline and an "all projects" link, the overlay as one featured card (screenshot 3 parts, copy 2 parts), and a ruled Music row under it.
4. **Contact:** one full screen. Mascot wave, headline, lead, the mail button and the copy button for the address in 6 columns; the platform list ruled in the other 6, aligned to the bottom.

Inner pages open with a display title at 112px from the top. `/schedule` is the stream hub: weekly cells, the upcoming list (streams and uploads together by date), the clan card when configured, and the emote row. `/about` runs intro, "currently" cards, the three crafts and the timeline in a 768px column.

Rhythm: 24px to 40px from a section header to its content, 48px to 64px before a secondary block, 8px between schedule cells, 24px between grid columns. Space above a heading is always larger than space below it. Anchored content scrolls with 80px of top padding so it never hides under the nav.

## Elevation & Depth

Mostly flat and tonal: Raised Surface against Stage Black plus hairline borders. Light is used deliberately, and each instance reports something:

- **The floating nav** is the only element with a shadow (0 10px 30px black at 45%), because it floats over the page.
- **The live halo:** while the channel is live, a blurred Stream Yellow glow (25%) sits behind the player frame and breathes slowly.
- **Glowing dots:** the live dot, today's schedule entries and an active clan war glow in their own colour.
- **The pointer light:** cards lit from where the pointer is (see Cards).

Blur is a legibility scrim over content that moves under it: the nav (4px at the top of the page, 12px with a slight saturation boost once it floats) and the copy plate over the last broadcast's frame in the offline player (4px over Stage Black at 85%).

### Named Rules
**The Glow Means Something Rule.** A glow marks live, today, an active war or the pointer's position. Nothing glows at rest for decoration: no colour orbs behind static content, no glowing borders without a pointer.

**The Scrim Blur Rule.** A backdrop blur sits only behind text that floats over other content, on a surface at least 75% opaque.

## Shapes

Softly rounded rectangles from one scale. Buttons and list-row hover fills use the small radius (8px). Schedule cells, project cards, timeline entries, `/links` rows and the player's copy plate use the medium radius (12px). The intro card, featured panels, the clan cards and the player frame use the large radius (16px). The floating nav is a 28px pill (20px while its phone menu is open); the live pill is fully round. The focus ring draws its own 6px radius 3px outside the element.

Borders are 1px hairlines. A dashed hairline marks an empty schedule day. Line icons (the link arrow, the external-link arrow, the menu toggle, the copy icon) are drawn at a 1.5 stroke with round caps and joins.

## Components

### Buttons
Firm, compact, quick to answer.
- **Shape:** gently rounded (8px), 44px tall, 20px side padding, 15px medium label.
- **Primary:** Stream Yellow fill with Stage Black text; Hot Yellow on hover. For the action that matters (Mail me, Watch on Twitch). On the yellow intro card the primary is inverted: Stage Black with white text.
- **Ghost:** transparent with a white/15 hairline and white/80 text; on hover the border goes to white/30 and the text to full white.
- **Press:** every button scales to 0.97 on press (160ms, `ease-out`); colour changes run 150ms. Disabled buttons drop to 50% opacity.

### Copy button
The email address in Contact is a button: the address in mono at white/60, a 16px copy icon and a small "Copy" label. On click the icon gives way to a yellow check that draws itself (300ms) and the label reads "Copied" in yellow for two seconds; both labels share one cell so the button never changes width. A visually hidden status line announces it. Where the clipboard is unavailable, it selects the address instead.

### Quiet arrow link
The secondary link of the system: 14px medium text at white/55 followed by a drawn 14px arrow (1.5 stroke, tinted by the text colour through a mask). Hover brings the text to white and nudges the arrow 3px right on fine pointers.

### Cards / Containers
- **Corner Style:** 16px for feature cards, 12px for smaller cards.
- **Background:** Raised Surface with a Hairline border; featured work on Warm Charcoal.
- **Pointer light (`.spotlight`):** on fine pointers, hovering a card fades in (300ms) a soft Stream Yellow light that follows the pointer (a 420px radial fill at 7%) and lights the border near it (a 260px radial at 60%, masked to the 1px border). One listener for the whole site sets the position (`components/ui/Spotlight.tsx`). Used on the overlay card, project cards, schedule days with something on, timeline entries, the clan cards, "currently" cards, the featured track, the events card and `/links` rows.
- **Shadow:** none.
- **Internal Padding:** 20px on phones, 24px to 32px from sm up.
- **Press:** whole-card links scale to 0.99 on press; there is no hover lift.

### Ruled lists
Platforms, upcoming streams and the Music row are rows between hairline rules, not cards. Platform rows are full links with 8px side padding and a small-radius Raised Surface fill on hover: the real-colour icon, the name, the handle in mono and an up-right arrow that drifts 2px up and right on hover, because these rows leave the site.

### Schedule cells
Days with a stream or upload are Raised Surface cells (12px radius) with the day in 14px white/60, then each time in 18px mono with its dot, in time order: yellow for a stream, red for a YouTube video or Short. An upload planned for the day without a time shows its kind ("YouTube video", "YouTube Short") in 14px white/80 instead, above the timed entries. Off days are dashed-hairline cells with a dash, hidden on phones. Today is a white/40 border and a small "today" line, and today's dots glow. A legend (Stream, YouTube) appears only when uploads are on the schedule. Uploads come from a Google Calendar (`lib/uploads.ts`) kept as a working planner, so only a finished video title reaches the page (`toUpload` in `lib/schedule.ts`); streams from Twitch, with `lib/config.ts` as the fallback. In the upcoming list, a row's dot sits on the first line when its text wraps.

### Navigation
At the top of the page, a fixed full-width 56px bar: Stage Black at 90% with a 4px blur and a white/5 bottom hairline. Past 40px of scroll the same element settles into a floating pill: 12px from the top, the column plus 20px either side, 28px radius, Raised Surface at 75% with a 12px blur, a white/10 border and the one shadow in the system. The shape change runs 500ms on `ease-spring` (a small overshoot); the links keep their position in the 1232px column. Wordmark on the left ("its" at white/50, "spekkie" in white). On the right: 14px medium links at white/55 going to white on hover, the NL/EN toggle in the same style, and the live pill. Below md the links fold into a 44px menu button; the menu opens inside the bar or pill on solid Stage Black, rows 44px tall, entering with a 200ms fade and 4px drop.

### Live pill
A fully round pill with a 6px dot and a 13px label. Offline: white/5 fill, white/10 border, white/65 text, grey dot. Live: Stream Yellow at 10% fill and 30% border, yellow text, and a yellow dot that breathes a soft glow every 2.5s. It renders invisibly while the status loads so the nav never shifts.

### Stream frame (signature)
The hero's 16:9 frame (16px radius, Hairline border, Raised Surface) is never an empty box. Live: the real Twitch player, with the live halo breathing behind it. Offline with a past broadcast: that broadcast's frame at full strength, with a compact Stage Black copy plate in the lower left (12px radius) saying the channel is offline, when the next stream is (time in mono) and a quiet arrow link to the last broadcast; on phones the plate drops below the image as the card's footer. Offline with nothing to show, or still loading: the mascot (focus pose) centred with the offline line, the next stream and a link to past streams.

### Stats
Under the intro card: label at 14px white/55, value in 15px mono. Values count up from zero over 900ms (ease-out exponential) when they come into view. The server HTML always carries the real value, and screen readers read only that.

### Timeline
On `/about`: milestones from `siteConfig.timeline` on a 2px Stream Yellow line that fades out at both ends. Each entry is a 12px-radius card with a 16px ring dot on the line, the date in yellow mono, the craft as a label, a title and one line of body. The line draws itself as you scroll, its tip riding 15% above the bottom of the screen, so it is complete once the last entry is in view. Real dates only.

### Emote row
On `/schedule`: Spekkie's emotes (`public/mascot/emotes/`, from the locked Branding exports) at 72px with their names, drifting left at 36px per second. Hover glides it to a stop and back; it can be dragged with a mouse or finger (vertical swipes still scroll the page). The ends fade out. It only animates while on screen.

### Clan card
On `/schedule`, when a clan tag and API token are set: the clan (badge, name, tag in mono, level, members, win streak, war league, war record) and the current war (state dot and label, when it starts or ends in Amsterdam time, both clans' badges, stars with a yellow star, destruction in mono, team size). Data from the Clash of Clans API through RoyaleAPI's proxy (`lib/get-clan.ts`), refreshed every 10 minutes.

### Footer
A Raised Surface band with a top hairline: small wordmark, five 14px text links at white/60 with 44px tap height, and the copyright at white/55.

## Motion

Every movement answers something. Durations stay short; easing is `ease-out` unless a shape settles (`ease-spring`).

- **On load:** the hero intro card rises 8px and fades in over 500ms; the stats follow 200ms later and count up.
- **On scroll:** cards and rows below the fold fade in and rise 16px as they enter, tied to scroll position (CSS scroll-driven animations; browsers without them show everything at once). The nav becomes the floating pill. The timeline line draws.
- **On the pointer:** buttons press to 0.97, whole cards to 0.99, arrows nudge 2px to 3px, the pointer light follows the cursor across cards.
- **Reporting state:** the live dot, today's schedule dots and an active war dot glow on a 2.5s cycle; the live halo breathes on a 4s cycle; the emote row drifts.
- **Feedback:** the copy check draws in 300ms and reverts after two seconds.

Under reduced motion: entrances become a 300ms fade, nothing rises, the count-up and scroll fade-ins are skipped, dots hold a steady glow, the nav changes colour without moving, the emote row stands still and wraps without faded ends, and press scaling is off.

## Do's and Don'ts

### Do:
- **Do** give every yellow thing a job (see The Yellow Has a Job Rule) and keep large yellow fills to one per page.
- **Do** show the real stream in the hero: the Twitch player when live, the last broadcast's frame with a copy plate when offline, the mascot when there is nothing else.
- **Do** use the mascot rasters in `public/mascot/` (spekkie-hi, spekkie-focus and the emotes) at 48px or larger so the bold outlines still read. They are locked brand masters.
- **Do** use the platform icons from PlatformIcons in their real colours, on the glyph only.
- **Do** add `.spotlight` to cards that are worth pointing at, and `.scroll-reveal` to cards and rows below the fold.
- **Do** keep content in the server HTML: counters, reveals and live data enhance what is already there.
- **Do** give every interactive element a 44px tap target and the yellow 2px focus ring at a 3px offset.
- **Do** honour reduced motion for every new animation.

### Don't:
- **Don't** add glow, blur or shadow that doesn't report state, answer the pointer or keep text legible.
- **Don't** hide the page behind a loading curtain or render placeholder values ("0") that only a script replaces.
- **Don't** set headlines or labels in uppercase or with wide tracking, and don't put an eyebrow or kicker line above a heading.
- **Don't** use Geist Mono for prose, labels or headings.
- **Don't** tint cards, rows or borders in a platform's brand colour.
- **Don't** use violet or lavender, or the retired navy (#071038) and gold (#f5c200).
- **Don't** redraw, restyle or recolour Spekkie or the S mark; use the locked masters.
- **Don't** use parallax, hover lifts, or animations that loop for show.
- **Don't** show testimonials, sponsors or numbers that aren't real.
