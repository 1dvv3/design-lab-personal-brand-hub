---
name: June Hartley, personal brand hub
description: One person, two worlds. A split-half hero (warm stories, cold systems) with one wordmark across the seam; five personas re-skin the same content through theme tokens. Accent job: primary action, focus ring, share links, and the seam. Display signature: Jost 400 uppercase, wide, never bold in the default skin.
colors:
  canvas: "#f4efe6"
  surface: "#ece4d6"
  ink: "#2b2118"
  muted: "#5d4f40"
  accent: "#9a4a1f"
  on-accent: "#fff8ef"
  warm: "#dec8b4"
  warm-ink: "#3d2320"
  cold: "#d8e0ea"
  cold-ink: "#24313d"
  deep: "#24332c"
  line: "rgba(43,33,24,.16)"
typography:
  display: {fontFamily: "Jost, sans-serif", fontSize: "clamp(3rem, 11vw, 10rem)", fontWeight: 400, lineHeight: 0.92, letterSpacing: "0.02em"}
  section: {fontFamily: "Jost, sans-serif", fontSize: "clamp(2rem, 4.5vw, 3.4rem)", fontWeight: 400, lineHeight: 1.02, letterSpacing: "-0.01em"}
  body: {fontFamily: "Jost, sans-serif", fontSize: "1.0625rem", fontWeight: 400, lineHeight: 1.55}
  label: {fontFamily: "IBM Plex Mono, monospace", fontSize: "0.75rem", fontWeight: 500, letterSpacing: "0.12em"}
  serif-accent: {fontFamily: "Newsreader, serif", fontStyle: "italic", fontWeight: 400}
rounded: {media: "0px", control: "999px", panel: "4px"}
spacing: [4, 8, 12, 16, 24, 32, 48, 64, 96]
components:
  button-primary: {backgroundColor: "{colors.accent}", textColor: "{colors.on-accent}", rounded: "{rounded.control}"}
  section: {backgroundColor: "{colors.canvas}", textColor: "{colors.ink}"}
---

# Design

## Overview
Experience mode. The artifact is a person. One signature moment: the split-half hero borrowed as technique from ever-live-here (playbook 4.4). The same authored SVG scene sits in a warm half and a cold half, one wordmark is duplicated and offset by minus 50vw so it reads as a single line across the seam, and each half inks its copy of the word in its own colour. Ellipse clip-path reveals the scene panels over 1.6s. Below the hero, chapters cross-fade the page shell between warm, cold and deep grounds over 1.6s as they enter view. Everything else stays quiet: hairlines, generous space, small labels.

Five personas are skins plus voice. Modern minimal is the default. Tacky, cyber, corporate and editorial each rename the person, retitle her, rewrite the tagline and section accents, and remap every token. Same content, different presentation.

## Colors
Warm and cold chapter tokens come from playbook recipe 6, shifted. Accent (burnt sienna in the default skin) is only for the primary action, focus ring, share links and the seam mark. It is never a section background or body text. Each persona remaps canvas, surface, ink, muted, accent, line, radius and fonts. Tacky and cyber are exempt from the taste bans and commit fully: chrome gradients and starbursts in tacky, neon glow and scanlines in cyber. Contrast floors hold in every persona: body text at or above 4.5:1 on its ground.

## Typography
Jost carries the geometric poster voice of the reference without copying its face. Newsreader italic is the second voice, used for one accent phrase per headline at most. IBM Plex Mono is only for data: prices, dates, labels with real information. Tacky swaps display to Archivo Black with Verdana body. Cyber swaps everything to IBM Plex Mono. Corporate tightens to Jost 500 sentence case. Editorial promotes Newsreader to display and body. Type ratio 1.333, display to body contrast above 6:1 in the hero.

## Layout
Full-bleed hero, then a 1280px column with clamp gutters. Sections are content blocks driven by a config array: each block can be toggled and reordered from the Arrange panel, and the choice persists. Work highlights are asymmetric rows with the picture over half the row, never an icon card grid. Whitespace philosophy: space first, hairline second, surface lift last.

## Elevation and Depth
No shadows in the default, corporate or editorial skins. Depth is the warm/cold split, ellipse masks and hairlines. Tacky uses glossy bevels and coloured shadows on purpose. Cyber uses neon glow on accent elements only.

## Shapes
Square media, pill controls, 4px panels in the default skin. Inset-disc pill buttons: a disc grows from the left inside the pill on hover. Tacky rounds everything to 28px. Cyber chamfers corners with clip-path. Editorial and corporate go near square.

## Components
Persona switcher (five buttons, aria-pressed, persisted, hash-shareable), Arrange panel (block toggles and move up/down), share-link button per section with toast feedback, shop with quantity controls and totals, newsletter and contact forms with inline errors and success states, toast region, reading progress on essay pages.

## Do's and Don'ts
Do keep one wordmark across the seam. Do keep the accent on its four jobs. Do let personas change voice, not just colour. Don't add a second signature moment. Don't use gradient text outside tacky. Don't put mono on prose. Don't lift cards on hover. Don't use em dashes in copy.

## Responsive Behavior
Below 720px the hero halves stack, the wordmark wraps to two lines inside each half at a smaller size, and the seam becomes horizontal. Nav collapses to section links that scroll horizontally. Controls stay at least 44px. No horizontal overflow at 320px.

## Known Gaps
Imagery is authored SVG, not photography, by design. Forms and checkout are front-end only and say so. Persona voice changes headings and accents; essay body copy stays in one voice.
