---
name: June Hartley, personal brand hub (v3)
description: One person, one poster sheet, two inks. A single diptych divided by a sliding seam — warm ink for the stories, cold ink for the systems. No personas, no switcher, no alternate skin. Accent (burnt sienna) jobs only: seam handle, focus ring, selection, one primary action per panel.
colors:
  warm-field: "#e7cfac"
  warm-ink: "#38220f"
  warm-sat: "#c46a35"
  warm-muted: "#7a4a22"
  cold-field: "#c7d6e2"
  cold-ink: "#1d3040"
  cold-sat: "#5e84a3"
  cold-muted: "#3d5a73"
  warm-deep: "#2c3a2e"
  cold-deep: "#22332c"
  paper-ink: "#f0ead8"
  slip: "#f6f1e2"
  accent: "#9a4a1f"
  cross-warm: "#7c3512"
typography:
  cold-voice: {fontFamily: "Archivo (variable wdth/wght)", note: "systems — justified JUNE/HARTLEY block and cold chapter nouns at 800/125, 9vw poster scale; tabular numerals for money"}
  warm-display: {fontFamily: "Fraunces (variable opsz/SOFT/WONK)", note: "stories display — warm chapter nouns, essay titles, ledes, cross-ink sentences at WONK 1; leaning bulbous alternates are June's personality"}
  warm-body: {fontFamily: "Newsreader (variable opsz)", note: "reading voice — prose and essay body only"}
rounded: {media: "0px", handle: "50% ellipse", control: "0px"}
---

# Design — v3, one poster

## Overview
Experience mode. The artefact is a person. The hub is one vertical poster
sheet printed in two inks, and a single seam running its full length slides
left and right as you point, drag and scroll — widening whichever half of
June (stories or systems) the current chapter belongs to. Work, writing,
projects, shop, letter and contact are panels of the same sheet, never a
list of links, never cards, never labelled sections with intro one-liners.
Chapter names are house vocabulary: the verso, the bench, the ledger, the
margins, the receipt, the first-Sunday letter, the closing. Nav still says
Work / Writing / Shop / Contact for wayfinding.

V1's five personas, arrange/blocks system, share buttons, hero-foot
title/tagline/pill pattern, label system, glass header and uniform reveal
motion are all deleted. The v1 snapshot is the `v1` git tag.

## The seam (signature, the only one)
Every chapter declares `data-seam` (target percent) and `data-ink`
(warm/cold/deep/split). Targets: opening 50, verso 60, bench 34, ledger 68,
margins 40, receipt 50, letter 72, closing 50. Pointer (opening panel),
drag handles, keyboard, essay hover-lean and scroll all write a target; a
hand-rolled near-critically-damped spring in `js/seam.js` integrates the
actual value — a deliberate deviation from the plan's GSAP + Lenis spine,
accepted for native scroll and `file://` safety. The wordmark and closing
email are dual copies clipped by `--seam`, so moving the seam re-inks the
name letter by letter. The minority band saturates toward its saturated
ink, the seam casts a velocity shadow, the sheet flexes slightly while
moving and settles flat. Reading columns hold each chapter's composed
width (`--seam-target`) so text never rewraps mid-scroll; the sheet slides
under the text.

Reduced motion: seam rests at each chapter target, instant, no pointer
tracking/flex/parallax. No-JS: complete static poster at composed seams.

## Colour
Two inks only. Warm field/ink/saturated and cold field/ink/saturated, deep
pair for the receipt/closing convergence, paper ink on deep, slip paper
for the receipt. Cross-ink detail is deliberate: in cold chapters the one
human result sentence is warm Newsreader italic; in warm chapters the
factual line is cold Archivo. Accent burnt sienna has four jobs — seam
handle, focus ring, selection, one primary action per panel — never a
field, never body text. Square corners everywhere; the only curves are
the seam-handle ellipse and the sun in the plates.

## Typography
Two families total, mono deleted. Archivo (variable width/weight) is the
cold/systems voice; Newsreader (variable optical size) is the warm/stories
voice. Display:body contrast in the opening panel is poster scale. Facts
(dates, prices, roles) live inside sentences, not in meta lines.

## Imagery
Eleven generated two-ink risograph plates (warm ochre / cold blue, grain,
centre seam): poster, verso workbench, three work plates, four shop
objects interleaved with the work (no shop grid), one 16:9 plate per
essay. Optimised WebP under 300KB each. A failed image removes itself;
the inked plate and cropped plate-word remain.

## Shop and forms
Objects sit among the work; the cart is a torn receipt slip pinned in the
receipt chapter (quantity controls, totals, free-shipping threshold, demo
checkout stated on the slip). The newsletter form is a sentence with an
underlined blank; the contact form is a plain letter. Validation errors
are sienna ink on the blank, no boxes, no shake.

## Mobile
The seam survives the phone: vertical seam kept, chapter targets clamp to
22–78% so the minority band always shows as an ink edge with a cropped
band word, wordmark stacks June / Hartley across the seam, drag is
handle-only (page scroll never hijacked), targets at least 44px.

## Don'ts
No switchers or alternate skins. No eyebrow labels, tags, chips or badges.
No left-aligned one-liner hero with a small note under it. No cards, no
equal-weight grids, no uniform fade-up reveals. No second signature
moment — the seam is the site.

## V3 changes (poster panels)
Every chapter is a poster panel again: band-words deleted, chapter nouns at
9vw (Fraunces WONK warm / Archivo 800 cold, "the" tucked italic), minority
fields carry cut-out imagery and the ledger's sticky essay plate instead of
blank ink. The name is a justified two-line block (JUNE / HARTLEY flush left
and right on every viewport, fitted by wdth + size), reprised at the foot.
Bench plates stick and stack; the receipt slip sticks centred on the seam
with text qty controls and the toast moved under the header, off checkout.
Sentence-form focus is a thickened underline, never a box; placeholders meet
contrast. Mobile: one-row header, reading column 86% (minority strip is ink
edge only), headings re-composed on one line, 44px targets. Grain lives in
the chapter fields, not as a film over text. Seam physics (chapter-hold so
it never crosses reading text, rubber-band extremes, misregistration,
overprint strip) live in `js/seam.js` / `css/seam.css`.
