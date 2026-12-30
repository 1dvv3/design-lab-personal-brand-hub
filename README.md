# June Hartley: personal brand hub

One fictional person's hub: portfolio highlights, writing with two full essay pages, side projects, a monthly letter signup, a small shop with a working cart, and contact. Single hub page (`index.html`) plus `essays/attention-ledger.html` and `essays/quiet-interfaces.html`.

## Run it
Open `index.html` directly in a browser (relative paths, works from `file://`), or serve the folder:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

No build step. The only network dependency is Google Fonts (Jost, Newsreader, IBM Plex Mono, Archivo Black); the site stays readable if fonts fail to load.

## Personas (variants)
The switcher in the header changes presentation and voice, not just colour. Choice persists in `localStorage` and is hash-shareable, for example `index.html#persona=cyber&s=shop`.

- **Minimal** (default): June Hartley, product designer and essayist. Warm bone, geometric type, quiet motion.
- **Tacky**: Junie!! Guestbook energy, marquee, chrome-bright colours, Archivo Black, dashed borders, hard shadows. Deliberately, fully tacky.
- **Cyber**: J.HARTLEY // SYS.OPERATOR. Mono type, neon cyan and magenta on near-black, scanlines, chamfered panels, glow on the wordmark.
- **Corporate**: June Hartley, Principal Consultant, Hartley Advisory. Navy trust palette, sentence case, proof-first copy accents.
- **Editorial**: The Hartley Review. Newsreader serif throughout, italic wordmark, letters-to-the-editor framing.

## Signature move and techniques borrowed
Techniques only, re-skinned, per the design-lab playbook:

- **Split-half hero** (ever-live-here technique, playbook 4.4): the same authored SVG scene duplicated in warm and cold halves, one wordmark duplicated with a `-50vw` offset so it aligns across the seam, each half inking its copy differently. Ellipse `clip-path` reveal over 1.6s with the house easing.
- **Warm/cold chapters**: sections carry chapter themes; the page shell background cross-fades over 1.6s as chapters pass the viewport centre (IntersectionObserver).
- **Inset-disc pill buttons** and the oval scroll control straddling the hero edge.
- **Theme tokens**: every persona and chapter remaps CSS variables; components consume variables only. See `DESIGN.md`.
- **Content blocks**: sections are modular blocks driven by a config array. The Arrange panel toggles and reorders them; layout persists.
- **Shareable sections**: each section has a copy-link button producing `#persona=<id>&s=<section>` with toast feedback.
- **Shop**: four fictional products, quantity controls, subtotal, flat shipping with a free threshold, total. Cart persists. Checkout is a labelled demo.
- **Forms**: newsletter and contact with inline validation errors and success states. Front-end only, labelled as such.
- Pure logic (email and contact validation, cart maths, hash parse/build, block ordering) lives in `js/logic.js` and is unit-testable in Node.

Motion is transform/opacity/clip-path only, and `prefers-reduced-motion` gets the finished static composition. Imagery is authored SVG, no external stock.

## Files
- `index.html` hub page
- `essays/` two full essay pages with reading progress
- `css/style.css` tokens, personas, chapters, hero, components
- `js/logic.js` pure logic, `js/app.js` wiring
- `assets/favicon.svg`
- `DESIGN.md` tokens and design rationale
