---
name: itsspekkie
description: The home of Spekkie, a Dutch streamer, developer and musician.
colors:
  stream-yellow: "#ffd400"
  stream-yellow-hover: "#ffe14d"
  stage-black: "#111113"
  stage-raised: "#18181b"
  stage-line: "#27272b"
  ink: "#ffffff"
typography:
  display:
    fontFamily: "Mona Sans, system-ui, sans-serif"
    fontSize: "clamp(52px, 7vw, 96px)"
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
    fontWeight: 500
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
  pill: "9999px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "40px"
  xl: "64px"
  section: "96px"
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
  card:
    backgroundColor: "{colors.stage-raised}"
    rounded: "{rounded.lg}"
    padding: "36px"
  schedule-cell:
    backgroundColor: "{colors.stage-raised}"
    rounded: "{rounded.md}"
    padding: "20px 16px"
  list-row:
    backgroundColor: "transparent"
    rounded: "{rounded.sm}"
    padding: "20px 8px"
  list-row-hover:
    backgroundColor: "{colors.stage-raised}"
  live-pill:
    rounded: "{rounded.pill}"
    padding: "4px 12px"
  nav:
    backgroundColor: "{colors.stage-black}"
    height: "56px"
---

# Design System: itsspekkie

## Overview

**Creative North Star: "The Lit Stage"**

A dark room with one light on. The home page is the creator hub every visitor already knows how to use, built with the finish of linear.app and the plain-spoken confidence of figma.com and x.ai. The arrangement follows the category standard on purpose: big intro with the stream beside it, the schedule, the work, then a way to get in touch. The personality comes from the stream's own brand rather than from effects. Stream yellow marks what is live, what to press and where focus is. Spekkie the mascot is the only illustration.

Density is calm. Each home section fills one screen, carries one idea and holds a handful of elements that each do a real job. Surfaces are near-black and flat. Depth comes from one lighter surface and hairline borders, and white ink at stepped opacities sets the hierarchy. The site should look as if one careful person made it, which is true.

Rejected on purpose: the neon gamer look (glows, blurred colour orbs, gradients), uppercase condensed type, brand-coloured card tints, and decoration that carries no information.

**Key Characteristics:**
- Near-black ground, white ink, one yellow accent that has a job.
- Sentence-case Mona Sans headlines at large sizes with tight tracking; Geist Mono only for times, counts, handles and stack tags.
- Real things on screen: the Twitch player or its last broadcast, real numbers, real project names, the mascot's own emotes.
- Quiet, fast motion that answers the pointer; one entrance on load and nothing else moves for show.

## Colors

One accent on a near-black stage. The accent is rare, and that rarity is what makes it read as "live" and "press here".

### Primary
- **Stream Yellow** (`stream-yellow`): the stream overlay's own yellow. It fills the primary button (Watch live, Mail me), lights the live pill and its pulsing dot when the channel is live, colours the focus ring, and is used for text selection and the caret. **Hot Yellow** (`stream-yellow-hover`) is its hover step and nothing else.

### Neutral
- **Stage Black** (`stage-black`): the page ground, the nav (at 90% opacity) and the text colour on yellow buttons. A neutral near-black, not navy.
- **Raised Surface** (`stage-raised`): one step lighter. Cards, schedule stream-day cells, the player frame, list-row hover fills and the footer band.
- **Hairline** (`stage-line`): section dividers, card and cell borders, list rules. The nav uses an even quieter white/5 border.
- **Ink** (`ink`): headlines and primary text. Secondary text is Ink at reduced opacity, never a new grey hue: 80% for ghost-button text, 70% for body and leads, 60% for supporting lines and mono metadata, 55% for labels, quiet links and resting arrows. Interactive borders use white/15 at rest and white/20 to white/30 on hover.

### Third-party colours
Platform icons keep their own colours: Twitch (#9146ff), YouTube (#ff0033), Discord (#5865f2), Spotify (#1db954); X and GitHub are white. These colours appear only on the icon glyph and never tint a card, row or border.

### Named Rules
**The One Light Rule.** Stream Yellow appears only on live state, the primary action and focus. If something yellow is neither live, pressable nor focused, it is wrong. The schedule's "today" cell proves the rule: it is marked with a brighter white/40 border and a "today" label, not with yellow.

**The No-Violet Rule.** No violet or lavender in the site's own design. Twitch's purple survives only inside the Twitch glyph, because a third-party mark keeps its own colour.

## Typography

**Display Font:** Mona Sans (with system-ui, sans-serif), self-hosted variable woff2, weights 200 to 900
**Body Font:** Mona Sans (with system-ui, sans-serif)
**Label/Mono Font:** Geist Mono (with ui-monospace, monospace), self-hosted variable woff2

**Character:** A slightly wide, firm neo-grotesk that is technical without being cold, so it fits the stream, the code and the music alike. The mono partner carries the places where the developer shows through: schedule times, follower counts, handles, the email address and stack tags.

### Hierarchy
- **Display** (500, clamp 52px to 96px, line-height 0.95, -0.04em): the hero name only. Inner-page titles use the same voice one step smaller (clamp 48px to 88px). Balanced wrapping.
- **Headline** (500, 36px on phones and 56px from md up, line-height 1.02, -0.035em): one section heading per home screen. Balanced wrapping.
- **Title** (500, 24px for cards, 20px for list rows): card names (the event, Music) and project names.
- **Body** (400, 18px, relaxed 1.625 line-height): hero tagline and section leads, held to about 34rem. Card body copy steps down to 15px at the same line-height.
- **Label** (500, 15px): buttons. Nav links and quiet arrow links are 14px at 500; the live pill is 13px. Sentence case, no tracking.
- **Data** (Geist Mono 400, 15px, tabular numerals): times ("di · vr · zo 20:00"), counts (2.5K), handles, the email address and stack tags. Steps to 14px in rows and 18px in schedule cells.

### Named Rules
**The Sentence Case Rule.** No uppercase headlines, no wide-tracked labels, no eyebrow or kicker line above a heading. Hierarchy comes from size, weight and opacity.

**The Mono Means Data Rule.** Geist Mono is used only for things you could put in a spreadsheet or a terminal: times, numbers, handles, addresses, tags. Never for prose, labels or headings.

## Layout

One container for everything: the nav, every section and the footer share a single centred column, 1232px wide with a 24px minimum side margin (104px each side at 1440). Inside it a 12-column grid with 24px gutters does the splitting; on phones it collapses to one column.

Each home section is one screen tall (100svh minimum, growing on small screens), with 96px of block padding and its content centred vertically. Sections are separated by a hairline top border, not by colour bands. The home sequence is four screens:

1. **Hero:** copy in 5 columns on the left (name, the three roles as links, tagline, Watch live and About me, then a hairline and the "Live" schedule line plus three stats), the stream frame in 7 columns on the right, vertically centred against both. Phones read intro, player, stats.
2. **Stream:** headline with a quiet arrow link at the right, the week as seven cells (phones show only the three stream days, three across), then the next event as a wide three-part card.
3. **Work:** projects as a ruled list in 7 columns, the Music card in 5.
4. **Contact:** mascot wave, headline, lead and the mail button with the address as copyable mono text in 6 columns; the platform list ruled in the other 6, aligned to the bottom.

Rhythm: 40px from a section header to its content, 64px before a secondary block, 8px between schedule cells, 24px between grid columns. Space above a heading is always larger than space below it. The fixed nav is 56px tall and anchored content scrolls with 80px of top padding so focus never hides under it.

## Elevation & Depth

Flat and tonal. There are no box-shadows anywhere. Depth is Raised Surface against Stage Black plus hairline borders; the only light in the system is Stream Yellow.

Blur appears only as a legibility scrim behind text that sits over moving or photographic content, always at the small 4px step and always over a mostly opaque Stage Black: the fixed nav (Stage Black at 90%) and the copy plate over the last broadcast's frame in the offline player (Stage Black at 85%).

### Named Rules
**The No-Glow Rule.** No glows, blurred colour blobs, gradients or decorative glass. A dark stage stays dark; the yellow does the lighting.

**The Scrim-Only Blur Rule.** A backdrop blur is allowed only where text must stay legible over content behind it, and the surface stays nearly opaque. If removing the blur would not hurt legibility, it should not be there.

## Shapes

Softly rounded rectangles from one four-step scale. Buttons and list-row hover fills use the small radius (8px). Schedule cells and the player's copy plate use the medium radius (12px). Cards and the player frame use the large radius (16px). The live pill is fully round. The focus ring draws its own 6px radius 3px outside the element.

Borders are 1px hairlines. A dashed hairline marks an empty schedule day, the one place a border carries meaning beyond separation. Line icons (the link arrow, the external-link arrow, the menu toggle) are drawn at a 1.5 stroke with round caps and joins.

## Components

### Buttons
Firm, compact, quick to answer.
- **Shape:** gently rounded (8px), 44px tall, 20px side padding, 15px medium label.
- **Primary:** Stream Yellow fill with Stage Black text; Hot Yellow on hover. Used once or twice per screen at most, for the action that matters (Watch live, Mail me).
- **Ghost:** transparent with a white/15 hairline and white/80 text; on hover the border goes to white/30 and the text to full white.
- **Press:** every button scales to 0.97 on press (160ms, ease-out quint-like curve `cubic-bezier(0.23, 1, 0.32, 1)`); colour changes run 150ms. Disabled buttons drop to 50% opacity.

### Quiet arrow link
The secondary link of the system: 14px medium text at white/55 followed by a drawn 14px arrow (1.5 stroke, tinted by the text colour through a mask). Hover brings the text to white and nudges the arrow 3px right on fine pointers. Used for "full schedule", "all projects", event details, "to music" and the last-broadcast link.

### Cards / Containers
- **Corner Style:** large radius (16px).
- **Background:** Raised Surface with a Hairline border; the border brightens to white/20 on hover.
- **Shadow Strategy:** none (see Elevation & Depth).
- **Internal Padding:** 28px on phones, 36px from md up.
- **Press:** whole-card links scale to 0.99 on press; there is no hover lift.

### Ruled lists
Projects and platforms are rows between hairline rules, not cards. Each row is a full link with 8px side padding and a small-radius Raised Surface fill on hover. Projects show the name as a title, stack tags in mono on the right, and a one-line description. Platform rows show the real-colour icon, the name, the handle in mono and an up-right arrow that drifts 2px up and right on hover, because these rows leave the site.

### Schedule cells
Stream days are Raised Surface cells (12px radius, 20px by 16px padding) with the day in 14px white/60 and the time in 18px mono. Off days are dashed-hairline cells with an en dash, hidden on phones. Today is a white/40 border and a small "today" line, never yellow.

### Navigation
A fixed 56px bar: Stage Black at 90% with the small scrim blur and a white/5 bottom hairline. Wordmark on the left ("its" at white/50, "spekkie" in white). On the right: 14px medium links at white/55 going to white on hover, the NL/EN toggle in the same style, and the live pill. Below md the links fold into a 44px menu button that opens a full-width panel of 44px-tall rows, entering with a 200ms fade and 4px drop.

### Live pill
A fully round pill with a 6px dot and a 13px label. Offline: white/5 fill, white/10 border, white/65 text, grey dot. Live: Stream Yellow at 10% fill and 30% border, yellow text, and a solid yellow dot that pulses to 35% opacity every 2s. It renders invisibly while the status loads so the nav never shifts.

### Stream frame (signature)
The hero's right-hand 16:9 frame (16px radius, Hairline border, Raised Surface) is never an empty box. Live: the real Twitch player. Offline with a past broadcast: that broadcast's frame at full strength, with a compact Stage Black copy plate in the lower left (12px radius) saying the channel is offline, when the next stream is (time in mono) and a quiet arrow link to the last broadcast; on phones the plate drops below the image as the card's footer. Offline with nothing to show, or still loading: the mascot (focus pose) centred with the offline line, the next stream and a link to past streams.

### Footer
A Raised Surface band with a top hairline: small wordmark, five 14px text links at white/60 with 44px tap height, and the copyright at white/55.

## Do's and Don'ts

### Do:
- **Do** keep Stream Yellow to live state, the primary action and focus; mark "today" and other emphasis with white opacity and a brighter hairline.
- **Do** show the real stream in the hero: the Twitch player when live, the last broadcast's frame with a copy plate when offline, the mascot when there is nothing else.
- **Do** use the mascot rasters in `public/mascot/` (spekkie-hi, spekkie-focus) where a person-shaped moment is needed, at 48px or larger so the bold outlines still read. They are locked brand masters with provenance embedded.
- **Do** use the platform icons from PlatformIcons in their real colours, on the glyph only.
- **Do** keep every home section to one screen, inside the single 1232px container, divided by hairlines.
- **Do** keep motion small and answering: buttons press to 0.97, whole cards to 0.99, arrows nudge 2px to 3px, one entrance on load (8px rise and fade over 500ms for the hero copy as a whole), and under reduced motion only a 300ms fade remains.
- **Do** give every interactive element a 44px tap target and the yellow 2px focus ring at a 3px offset.

### Don't:
- **Don't** use neon glows, blurred colour orbs, gradients, box-shadows or decorative glass.
- **Don't** use backdrop blur except as a near-opaque legibility scrim behind text over content.
- **Don't** set headlines or labels in uppercase or with wide tracking, and don't put an eyebrow or kicker line above a heading.
- **Don't** use Geist Mono for prose, labels or headings.
- **Don't** tint cards, rows or borders in a platform's brand colour.
- **Don't** use violet or lavender, or the retired navy (#071038) and gold (#f5c200).
- **Don't** redraw, restyle or recolour Spekkie or the S mark; use the locked masters.
- **Don't** fade sections in on scroll, use parallax or move anything just because the page scrolled.
