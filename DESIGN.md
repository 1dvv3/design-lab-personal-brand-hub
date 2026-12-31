---
name: June Hartley, personal brand hub (v4)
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
  cold-voice: {fontFamily: "Archivo (variable wdth/wght)", note: "systems — justified JUNE/HARTLEY block and cold chapter headlines at 800/125, poster scale; tabular numerals for money"}
  warm-display: {fontFamily: "Fraunces (variable opsz/SOFT/WONK)", note: "stories display — warm chapter headlines, essay titles, ledes, cross-ink sentences at WONK 1; leaning bulbous alternates are June's personality"}
  warm-body: {fontFamily: "Newsreader (variable opsz)", note: "reading voice — prose and essay body only"}
rounded: {media: "0px", handle: "50% ellipse", control: "0px"}
---

# Design — v4, one poster that says what it is

## Overview
Experience mode. The artefact is a person. The hub is one vertical poster
sheet printed in two inks, and a single seam running its full length slides
left and right as you point, drag and scroll — widening whichever half of
June (stories or systems) the current chapter belongs to. Work, writing,
about, side projects, shop, letter and contact are panels of the same
sheet, never a list of links, never cards, never labelled sections with
intro one-liners.

V4 is a comprehension pass with the look untouched: the biggest type now
carries the most information. Chapter headlines are sentences only June
could headline, in the same poster type — "Tools people can put down."
(work), "Essays about attention." (writing), "By day, tools. Before dawn,
essays." (about), "Side projects, and one failure.", "Four small things,
made in small runs." (shop/cart), "One letter, first Sunday.",
"Advisory work, speaking, corrections." (contact). The old house nouns
(verso, bench, ledger, margins, receipt) survive only in ids and aria, so
anchors never broke. Order is proof before biography: hero, work, writing,
about, side projects, shop/cart, letter, contact. Nav matches page order
— Work, Writing, Shop, Letter, Contact, Receipt — and Shop lands on the
first buyable object, not the empty cart.

The hero teaches the diptych by placement: the opening sentence names the
role, audience and place ("I lead product design for field crews in
Fremantle, and write essays about attention before the house wakes."), and
the two corners are the two halves speaking in their inks — the essay
sentence in warm Fraunces over READ THE ESSAYS, the software sentence and
"One advisory slot from March." in cold over SEE THE WORK. No labels, no
tags, no eyebrows, no explanatory note anywhere.

V1's five personas, arrange/blocks system, share buttons, hero-foot
title/tagline/pill pattern, label system, glass header and uniform reveal
motion are all deleted. The v1 snapshot is the `v1` git tag.

## The seam (signature, the only one)
Every chapter declares `data-seam` (target percent) and `data-ink`
(warm/cold/deep/split). Targets travel with their chapters in the v4
order: opening 50, work 34, writing 68, about 60, side projects 40,
shop/cart 50, letter 72, contact 50. Pointer (opening panel), drag
handles, keyboard, essay hover-lean and scroll all write a target; a
hand-rolled near-critically-damped spring in `js/seam.js` integrates the
actual value — a deliberate deviation from the plan's GSAP + Lenis spine,
accepted for native scroll and `file://` safety. The wordmark, the figure
and the closing email are dual copies clipped by `--seam`, so moving the
seam re-inks the name letter by letter and splits the figure between the
inks. The minority band saturates toward its saturated ink, the seam casts
a velocity shadow, the sheet flexes slightly while moving and settles
flat. Reading columns hold each chapter's composed width
(`--seam-target`) so text never rewraps mid-scroll; the sheet slides under
the text.

Reduced motion: seam rests at each chapter target, instant, no pointer
tracking/flex/parallax. No-JS: complete static poster at composed seams.

## Colour
Two inks only. Warm field/ink/saturated and cold field/ink/saturated, deep
pair for the shop/contact convergence, paper ink on deep, slip paper for
the receipt. Cross-ink detail is deliberate: in cold chapters the one
human result sentence is warm Fraunces italic; in warm chapters the
factual line is cold Archivo. Accent burnt sienna has four jobs — seam
handle, focus ring, selection, one primary action per panel — never a
field, never body text. Square corners everywhere; the only curves are
the seam-handle ellipse and the sun in the plates.

## Typography
Three families, each with one job, mono deleted. Archivo (variable
width/weight) is the cold/systems voice: justified JUNE/HARTLEY block,
cold headlines at 800/125, tabular money. Fraunces (variable
opsz/SOFT/WONK) is the warm display voice: warm headlines, essay titles,
ledes and cross-ink sentences at WONK 1, SOFT shifting on essay hover.
Newsreader is the reading voice, prose and essay body only. Headlines are
fitted per chapter with authored line breaks so no line exceeds its
reading column on desktop or mobile. Facts (dates, prices, roles) live
inside sentences, not in meta lines.

## Imagery
Generated two-ink imagery, disciplined by pipeline: the figure is a
green-screen cut-out, chroma-keyed and luminance gradient-mapped into warm
and cold ink ramps, so she re-inks live with the seam. Object and minority
cut-outs (notebook, radios, letters, corkboard, the four shop objects)
float on the fields with hard offset contact shadows. Plates (about
portrait, three work plates, one 16:9 plate per essay, the unfinished
hand-ruled sheet) are WebP under a duotone treatment. Everything is
optimised under 300KB; a failed image removes itself and the layout
survives. No text in image.

## Shop and forms
Four objects sit among the work, the essays and the side projects — no
shop grid — each with its price as a poster numeral and a plain-verb
button ("Add to cart · $24"). The first object carries the disclosure
before the first button: the checkout is a demonstration and takes no
money. The cart is a torn receipt slip pinned in the shop chapter
(quantity controls, totals, free-shipping threshold); its empty state is
directions with links to each object. The newsletter form is a sentence
with an underlined blank; the contact form is a plain letter, and each
work entry ends with "Ask me about X" carrying a prefilled opening line
into it. Validation errors are sienna ink on the blank, no boxes, no
shake. Published essay titles carry a trailing arrow and an
underline-draw on hover/focus; unfinished essays are smaller, italic, and
say so in their dek — they are not links and not focusable.

## Mobile
The seam survives the phone: vertical seam kept, reading column 86% with
the minority strip as ink edge only (minority imagery hidden), wordmark
stacks June / Hartley across the seam, corner blocks stay side by side in
their halves, drag is handle-only (page scroll never hijacked), targets
at least 44px, one-row header with the brand hidden on the poster page.

## Don'ts
No switchers or alternate skins. No eyebrow labels, tags, chips or badges.
No left-aligned one-liner hero with a small note under it. No cards, no
equal-weight grids, no uniform fade-up reveals. No second signature
moment — the seam is the site. And from v4: no headline that needs a
translation table; the biggest words are the most informative ones.

## V3 changes (poster panels)
Every chapter is a poster panel again: band-words deleted, minority fields
carry cut-out imagery and the writing chapter's sticky essay plate instead
of blank ink. The name is a justified two-line block (JUNE / HARTLEY flush
left and right on every viewport, fitted by wdth + size), reprised at the
foot. Work plates stick and stack; the receipt slip sticks centred on the
seam with text qty controls and the toast moved under the header, off
checkout. Sentence-form focus is a thickened underline, never a box;
placeholders meet contrast. Grain lives in the chapter fields, not as a
film over text. Seam physics (chapter-hold so it never crosses reading
text, rubber-band extremes, misregistration, overprint strip) live in
`js/seam.js` / `css/seam.css`.

## V4 changes (comprehension)
Same poster, same seam, same inks. Headlines became sentences; chapters
reordered proof-before-biography; hero sentence and corner blocks name
the role, audience, place and availability in the first viewport; nav
gained Letter and Shop lands on the first buyable object; work entries
lead with descriptor + result and end with an ask link; essay link cues
and unfinished demotion; plain-verb cart buttons with disclosure before
the first one; contact headline and copy instruction at rest; essay
kickers and foot nav lost the house nouns. Interaction half (seam
invitation breath, corner-ink coupling, handle affordance, toast action,
email hit area, contact prefill wiring) is builder B's layer on top of
this structure.
