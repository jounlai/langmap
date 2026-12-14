# World poster export for Word Map, Kanji Map (hanmap) and Time Map

Date: 2026-12-14. Status: draft for owner approval (builder check done; calls marked).

## Why

The owner wants to post whole-world maps on Reddit. Most language maps posted
there cover Europe only; a world map where every language is readable when
zoomed in is what makes ours stand out. Reddit readers open the image and zoom
around, so legibility in dense areas (New Guinea, Nigeria, the Caucasus,
north-east India) is the point, not the thumbnail.

## Goals

- In simple display (body.chrome-hidden), a "Download map" button renders the
  current map as one large world image and saves it as a PNG file.
- Every language the current view would show is drawn. None are dropped by
  decluttering: labels that collide are moved aside, with a leader line back to
  their point when they move far.
- The same feature on wordmap.html, hanmap.html and timemap.html.
- The image explains itself: title (the word, character or date, in the UI
  language), the route legend when the word has one, the language count, and a
  credit line "© CARTO © OpenStreetMap contributors · langmaps.com".

## Non-goals

- Insets for dense regions (option ② in the conversation). Considered again
  only after looking at real output.
- The 3D globe. Export is from the flat map.
- Pre-rendered images on the server (option C).
- Exact pixel parity with the on-screen DOM labels. Same content, colours and
  reading order; the canvas look may differ in small ways.

## Anti-goals

- An image that says "world" but silently drops languages.
- Freezing or crashing the page, above all on iPhone.
- Missing attribution for the basemap.

## Approaches considered

- **A. Own canvas renderer (chosen by the owner).** Fetch basemap tiles into an
  off-screen canvas, draw labels from the data with fillText, place them with a
  collision pass. Fast and controllable; canvas uses the web fonts already on
  the page, including the self-hosted historic-script subsets. Cost: one label
  drawer per map.
- B. Enlarge the live Leaflet map off-screen and rasterise the DOM
  (html-to-image). Same look for free, but thousands of nodes plus about 20
  fonts to inline make it slow and fragile, and iPhone runs out of memory.
- C. Pre-render per-word images with a local tool. No client work, but it
  cannot follow the reader's settings (compare, era, script filter) and adds
  253 × 3 large files.

## Design

**What is drawn.** Every language the reader's settings select, regardless
of zoom. The zoom and priority thinning in getVisibleLangs (z≤3: 100M+
speakers only, z4: 10M+) is ignored, as if at the deepest zoom; that thinning
is exactly what this feature exists to avoid. Every other setting is kept: the same word, the same field toggles (word / IPA /
language name), era and historical rows, compare-only mode, script filter,
route colours including two-route split colouring, vertical scripts, RTL. The
renderer reuses the pages' own selection logic (getVisibleLangs and friends)
with culling disabled. It does not reimplement it.

**Unattested languages** (the grey "no form" markers) are left off the poster
(owner-confirmable call: they carry no form and would add clutter in the very
regions that are already dense). "N languages" counts the languages drawn,
which are the languages with a form.

**Canvas and projection.** Web Mercator, cropped to about 75°N to 56°S, which
holds every point in the data. Check the real extremes before fixing the crop.
- Desktop default: about 8192 px wide. That is z4 with @2x tiles: 16 columns,
  about 144 tile requests. The height comes out near 4200 px.
- iOS Safari caps a canvas at about 16.7 megapixels, so iPhone and iPad get a
  4096-px-wide image (z3 @2x).
- If the PNG comes out over 20 MB (Reddit's limit), save a JPEG at quality 0.92
  instead.
- Call: 8192 px is the starting size, not a promise that New Guinea fits (it
  is only about 450 px wide at z4). Judge on real output for a dense word. If
  overlaps remain, desktop may grow to z5 width (16384 px), within Chrome's
  canvas limits and the 20 MB budget. Insets stay a non-goal until then.
  iPhone accepts the weaker 4096-px poster; posting to Reddit is expected
  from a desktop.

**Basemap.** The page's current tile style (flat or labels). Terrain
(OpenTopoMap) falls back to flat, because its CORS support is unverified.
Tiles load with crossOrigin = 'anonymous'. If any tile fails, show an error
and do not produce a broken image.

**Labels.** Each map supplies a small adapter, `posterLabels()`, that returns
for every language: lat/lng, an ordered list of text lines {text, font, colour
or two colours, dir, lang}, and a vertical flag. One shared module does the
rest:
- measure each label;
- place it at its point, else try nearby offsets, else search outward in rings
  (the same idea as Word Map's existing placer);
- draw a leader line when a label ends up more than about 1.5 label-heights
  from its point;
- draw a small dot at each true point;
- draw a white halo behind the text, as on screen.

If a label finds no free spot even far out, it is still drawn at its point and
the overlap is counted. The count goes to the console so the dense spots can be
reviewed later. Nothing is ever dropped.

**Fonts.** Before drawing, call `document.fonts.load()` for every font and
script the labels use, so historic scripts do not fall back to tofu.

**Frame.** A title block top-left, the same text as the simple-display title.
Bottom-right: the route legend (when present), "N languages", and the credit
line. All in the UI language, using the strings the page already has.

**UI.**
- A download icon button in the simple-display corner controls. It appears only
  while simple display is on.
- While rendering: a small overlay showing progress (tiles x/y, then labels)
  and a Cancel button.
- The file saves as `langmap-<page>-<id>-<YYYYMMDD>.png`, via canvas.toBlob and
  an `<a download>`.
- New UI strings are added for all 19 UI languages.

**Relation to the existing poster.** poster.html (an SVG poster on Natural
Earth, one language per country, with poster_geo.js, poster_langs.js and
poster_render.js) stays as it is. The "My languages" share card in
wordmap.html keeps using poster_geo.js. This feature is a separate thing with
its own name, to avoid colliding with those files in the asset version lock
and the cache-busting tags. Shared helpers (the font stack, text measuring)
may be borrowed from poster_render.js where that is simpler.

**Code layout.** A new shared file `map_export.js` (tiles, layout, drawing,
frame, save), loaded only when the button is first pressed. Each page
registers its adapter. Version-stamped script tags as usual. Run `build_br`
and check_all afterwards.

## Left to the builder

- Exact font sizes and the label scale at poster size. Start from the on-screen
  label CSS at --label-scale 1.
- The cut-off distance for leader lines, the ring step, and the dot style.
- The adapter details for hanmap (per-language character and reading lines)
  and timemap (one card per calendar: native date plus latin line).
- Whether the antimeridian needs handling. Word Map's _nearLng suggests it
  does: Pacific languages near ±180° must land on the drawn world, not off the
  edge.

## Change 2026-12-14 (owner, after seeing the first images)

"Every language drawn" is dropped. The image is the opening view's
proportions stretched over the whole world.

- Map-to-text proportion: text, legend and title are drawn at their CSS size
  times k = image px per CSS px at the page's opening zoom:
  - Word Map: zoom 5, label scale 1.4.
  - Kanji Map: zoom 5, label scale 1.4.
  - Time Map: zoom 2.4, label scale 1.
- Word Map and Kanji Map: labels are chosen the way the live map chooses them.
  The candidates are those of zoom 5, and a label that finds no free spot
  within about 2.5 label heights of its point is dropped, lowest priority
  (speaker count) first.
- Time Map: every calendar is drawn, as on screen.
- Kanji Map: the image is cropped to the page's home box, 0–50°N, 95–146°E
  (the same box _initialCenter accepts). The far-west rows (Dungan, Xibe,
  Sino-Tibetan Tibetan) fall outside it.
- The legend sits wherever it hides the fewest labels.
