# June Hartley: personal brand hub (v4)

One fictional person, one poster sheet, two inks. The whole hub is a single
vertical diptych: warm ink for the stories, cold ink for the systems, divided
by a seam that slides as you point, drag and scroll — widening whichever half
of June the current chapter belongs to. There is no persona switcher and no
alternate skin; v1's five personas are deleted (the v1 snapshot is the `v1`
git tag).

V4 keeps the poster and fixes what it says: headlines are sentences, proof
comes before biography, and the nav lands where it promises. Chapters, in
authored order: the opening panel (seam 50 — name, role/audience/place in
one sentence, the two halves speaking from the corners), work (34, cold —
"Tools people can put down.", shop objects interleaved), writing (68, warm —
"Essays about attention."), about (60, warm — "By day, tools. Before dawn,
essays."), side projects (40, cold — "Side projects, and one failure."),
shop/cart (50, deep — "Four small things, made in small runs.", the cart as
a torn receipt slip), the letter (72, warm — "One letter, first Sunday.",
newsletter as a sentence with a blank in it), and contact (50, deep —
"Advisory work, speaking, corrections.", the email address huge across the
seam, re-inking like the name did). Two full essay pages live in `essays/`.
Nav order matches page order (Work / Writing / Shop / Letter / Contact /
Receipt); Shop jumps to the first buyable object (`#object-ledger`), Receipt
is the cart only. The old house nouns survive only in ids (`#bench`,
`#ledger`, `#verso`, `#margins`, `#receipt`) so anchors never broke.

## Run it
Open `index.html` directly in a browser (relative paths, works from
`file://`), or serve the folder:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

No build step, no dependencies to install. The only network dependency is
Google Fonts (Archivo + Fraunces + Newsreader, all free); the site stays
readable if fonts fail to load.

## The seam
`js/seam.js` is a hand-rolled spring system — a deliberate deviation from the
v2 plan's GSAP + Lenis spine, accepted because native scroll stays native,
`file://` works, and nothing external can fail to load. Pointer position in
the opening panel, the oval drag handles (also keyboard sliders), essay-title
hover lean and scroll chapter targets all write a *target*; one
near-critically-damped spring integrates the actual value and writes `--seam`
on every chapter, so the seam line, the minority ink band, the top edge split
and the dual-copy wordmark/figure/email all move as one sheet. The seam casts
a velocity shadow and the sheet flexes a touch while it moves, settling flat
and crisp at rest.

`prefers-reduced-motion`: the seam rests at each chapter's target, instant,
with no pointer tracking, flex or parallax. With JS off, the poster is
complete and static at each chapter's composed seam. Content never depends
on the seam.

## Shop and forms
Four objects sit among the work, the essays and the side projects instead of
in a shop grid (`#object-ledger`, `#object-print`, `#object-planner`,
`#object-zine`); each button says what it does ("Add to cart · $24") and the
first object states up front that the checkout is a demonstration and takes
no money. Adding one writes it onto the receipt slip in the shop chapter;
the empty slip links back to each object. Cart maths, money formatting and
form validation are pure functions in `js/logic.js` (unit-testable in Node);
`js/app.js` wires them to the page. Each work entry ends with an "Ask me
about X" link carrying `data-ask` / `data-prefill` for the contact form.
Checkout and both forms are labelled front-end demonstrations — nothing is
sent, stored on a server, or charged.

## Imagery
Generated two-ink risograph imagery in `assets/`, all in the same warm ochre /
cold blue language with grain: the figure as warm/cold cut-out ramps that
re-ink across the seam, object and minority cut-outs (transparent PNGs with
hard offset shadows), and WebP plates for the about portrait, the three work
entries and the two essays. Each file is optimised under 300KB. If an image
ever fails to load it removes itself and the layout survives.

## Files
- `index.html` — the poster sheet (all chapters)
- `essays/attention-ledger.html`, `essays/quiet-interfaces.html` — essay pages
- `css/style.css` — layout, type, chapter grounds (v4 copy/structure block at the end)
- `css/seam.css` — seam shadow/flex, handle disc, receipt slip edge
- `js/seam.js` — seam spring physics + chapter choreography
- `js/logic.js` — pure cart/validation/seam-target maths
- `js/app.js` — receipt cart + form wiring
- `assets/` — generated plates, cut-outs + favicon
- `DESIGN.md` — the one-poster design system
