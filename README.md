# June Hartley: personal brand hub (v3)

One fictional person, one poster sheet, two inks. The whole hub is a single
vertical diptych: warm ink for the stories, cold ink for the systems, divided
by a seam that slides as you point, drag and scroll — widening whichever half
of June the current chapter belongs to. There is no persona switcher and no
alternate skin; v1's five personas are deleted (the v1 snapshot is the `v1`
git tag).

Chapters, in authored order: the opening panel (seam 50), the verso (60,
warm), the bench (34, cold — work, with shop objects interleaved), the ledger
(68, warm — essays), the margins (40, cold — side projects), the receipt (50,
deep — the cart as a torn receipt slip), the first-Sunday letter (72, warm —
newsletter as a sentence with a blank in it), and the closing (50, deep —
the email address huge across the seam, re-inking like the name did).
Two full essay pages live in `essays/`.

## Run it
Open `index.html` directly in a browser (relative paths, works from
`file://`), or serve the folder:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

No build step, no dependencies to install. The only network dependency is
Google Fonts (Archivo + Fraunces + Newsreader, both free); the site stays readable if
fonts fail to load.

## The seam
`js/seam.js` is a hand-rolled spring system — a deliberate deviation from the
v2 plan's GSAP + Lenis spine, accepted because native scroll stays native,
`file://` works, and nothing external can fail to load. Pointer position in
the opening panel, the oval drag handles (also keyboard sliders), essay-title
hover lean and scroll chapter targets all write a *target*; one
near-critically-damped spring integrates the actual value and writes `--seam`
on every chapter, so the seam line, the minority ink band, the top edge split
and the dual-copy wordmark/email all move as one sheet. The seam casts a
velocity shadow and the sheet flexes a touch while it moves, settling flat
and crisp at rest.

`prefers-reduced-motion`: the seam rests at each chapter's target, instant,
with no pointer tracking, flex or parallax. With JS off, the poster is
complete and static at each chapter's composed seam. Content never depends
on the seam.

## Shop and forms
Four objects sit among the work (bench, ledger, margins) instead of in a
shop grid; adding one writes it onto the receipt slip in the receipt chapter.
Cart maths, money formatting and form validation are pure functions in
`js/logic.js` (unit-testable in Node); `js/app.js` wires them to the page.
Checkout and both forms are labelled front-end demonstrations — nothing is
sent, stored on a server, or charged.

## Imagery
Eleven generated plates in `assets/`, all in the same two-ink risograph
language (warm ochre / cold blue, grain, a seam down the middle): the poster
plate, the verso workbench, three work plates, four shop objects, and a 16:9
plate per essay. Each is optimised WebP, under 300KB. If an image ever fails
to load it removes itself and the inked plate with its cropped word remains.

## Files
- `index.html` — the poster sheet (all chapters)
- `essays/attention-ledger.html`, `essays/quiet-interfaces.html` — essay pages
- `css/style.css` — layout, type, chapter grounds
- `css/seam.css` — seam shadow/flex, handle disc, receipt slip edge
- `js/seam.js` — seam spring physics + chapter choreography
- `js/logic.js` — pure cart/validation/seam-target maths
- `js/app.js` — receipt cart + form wiring
- `assets/` — generated plates + favicon
- `DESIGN.md` — the one-poster design system
