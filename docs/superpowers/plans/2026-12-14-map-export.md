# World Map Image Export Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** In simple display, a button on Word Map, Kanji Map and Time Map saves the whole world as one large image with every selected language drawn and none decluttered away.

**Architecture:** A new `map_export.js`, loaded lazily, holds two layers.
- Pure geometry and layout functions, unit-tested in Node.
- A browser renderer: fetch CARTO tiles into an off-screen canvas, place and draw labels, draw the frame, save the file.

Each page registers an adapter that turns its current settings into label items. The pages' own selection logic is reused; layout is not.

**Tech Stack:** Plain browser JS in a UMD file (same pattern as `poster_geo.js`), Canvas 2D, Leaflet's Web Mercator maths re-derived (no Leaflet dependency in the module), Node `node:assert` tests in `tests/`.

**Spec:** `docs/superpowers/specs/2026-12-14-map-poster-export-design.md`

## Global Constraints

- The button exists only while simple display is on (`body.chrome-hidden`).
- Ignore zoom/priority thinning (`getVisibleLangs` called as if at zoom 18). Keep every other setting: era, compare-only, spotlight, script and other filters, field toggles.
- Unattested ("no form") languages are not drawn. "N languages" counts languages drawn.
- No label is ever dropped. Collisions are moved aside, with a leader line when far. Unplaceable labels are drawn at their point and counted (`console.info`).
- Desktop: z4 with @2x tiles (8192 px world width). iOS / iPadOS Safari: z3 @2x (4096 px).
- PNG by default. If the blob is over 20 MB, re-encode as JPEG at quality 0.92.
- Crop: Mercator, latitude 75°N to 56°S, unless the data's real extremes need more (see Task 1). Longitude window starts at −169° (Bering Strait), so Samoa and Tonga sit at the right edge beside Fiji, not split.
- Basemap: the page's current CARTO style (flat → `light_nolabels`, labels → `light_all`). Terrain falls back to flat. Tiles are loaded with `crossOrigin='anonymous'`. Any tile failure aborts with an error message, never producing a partial image.
- The frame carries:
  - title top-left (same text as the simple-display title);
  - route legend bottom-right when present;
  - "N languages";
  - credit line, verbatim: `© CARTO © OpenStreetMap contributors · langmaps.com`.
- File name: `langmap-<page>-<id>-<YYYYMMDD>.png` (or `.jpg`). Page is `wordmap`, `hanmap` or `timemap`. id is the word id, character, or calendar date.
- New UI strings go into all 19 UI languages.
- Do not touch `poster.html` / `poster_*.js`.
- Version-stamp the new script tag. Run `node tools/build_br.js`, then `node tools/check_all.js`; only "✓ all guards clean" counts.

## Review Focus

1. **A historic-script word** (e.g. culture with Old Turkic, Tangut, Egyptian rows in era view). Labels must render in their script, not tofu; fonts must be awaited first. Covered by the Task 3 manual check, item 3.
2. **Labels on the antimeridian** (Chukchi, Samoa, Tonga, Fiji, Hawaii). Each must appear exactly once, inside the image. Covered by the Task 1 test `wraps Samoa to the right edge`.
3. **Pressing the button twice, or Cancel mid-render.** No double download, no stuck overlay. Covered by the Task 2 test `run() rejects with AbortError and cleans up`.
4. **An RTL word** (Arabic, Hebrew rows) and **vertical scripts** (Mongolian, Manchu). These must keep their reading direction. Covered by the Task 3 manual check, item 4.
5. **Very dense words** (water, mother: 1,000+ labels) on iPhone. This must finish without a crash, and the overlap count must be logged. Covered by the Task 3 manual check, item 5.

---

### Task 1: Geometry and label layout (pure functions)

**Files:**
- Create: `map_export.js` (UMD: `module.exports` in Node, `window.MapExport` in the browser)
- Test: `tests/map_export.test.js`

**Interfaces:**
- Produces:
  - `MapExport.lng0 = -169`
  - `MapExport.view({ z, tileScale, latN = 75, latS = -56 }) -> { z, tileScale, scale, x0, y0, width, height }`. `scale = 256 * tileScale * 2**z` is the world width in px. `x0` is the px of `lng0`. `y0` is the px of `latN`.
  - `MapExport.project(lat, lng, view) -> { x, y }`. Canvas px. lng is shifted into `[lng0, lng0 + 360)`.
  - `MapExport.tiles(view) -> [{ tx, ty, z, dx, dy }]`. `tx` is wrapped mod `2**z`. `dx`/`dy` are where to draw the tile in canvas px.
  - `MapExport.chooseView({ ios }) -> view`. Desktop gives z4 @2x; iOS gives z3 @2x.
  - `MapExport.layout(items, { width, height, ringStep = 6, leaderAt = 1.5 }) -> placed[]`.
    - Each item is `{ id, ax, ay, w, h, priority }`.
    - Each placed entry is `{ id, x, y, w, h, ax, ay, leader, overlap }`. `x`/`y` is the label centre.
    - Higher priority is placed first.
    - Try the anchor, then 8 offsets at half-size, then rings outward to `min(width, height) / 4`.
    - `leader` is true when the centre is more than `leaderAt * h` from the anchor.
    - `overlap` is true when no free spot was found; the label is then left at the anchor.
    - The output has the same length as the input. Nothing is dropped.

- [ ] **Step 1: Write the failing tests** in `tests/map_export.test.js`. Use `poster_geo.test.js` style (`node:assert`, a `near()` helper).

```js
const M = require('../map_export.js');
const v = M.view({ z: 4, tileScale: 2 });
assert.strictEqual(v.scale, 8192);                                    // world width
near(M.project(75, -169, v).y, 0, 0.5, 'latN at top');
near(M.project(-56, -169, v).y, v.height, 0.5, 'latS at bottom');
near(M.project(0, -169, v).x, 0, 0.5, 'lng0 at left edge');
// wraps Samoa to the right edge
assert.ok(M.project(-13.8, -172, v).x > v.width - 200);
assert.ok(M.project(-17.7, 178, v).x > v.width - 400);                // Fiji near it
// tiles cover the canvas exactly once, wrapped
const t = M.tiles(v);
assert.ok(t.every(o => o.tx >= 0 && o.tx < 16));
assert.strictEqual(new Set(t.map(o => o.tx + ',' + o.ty)).size, t.length);
assert.strictEqual(M.chooseView({ ios: true }).scale, 4096);
// layout never drops, never moves a free label, flags far ones
const items = Array.from({ length: 40 }, (_, i) => ({ id: 'L' + i, ax: 500, ay: 500, w: 60, h: 20, priority: 40 - i }));
items.push({ id: 'free', ax: 2000, ay: 2000, w: 60, h: 20, priority: 0 });
const p = M.layout(items, { width: 4000, height: 3000 });
assert.strictEqual(p.length, 41);
const free = p.find(o => o.id === 'free');
assert.deepStrictEqual([free.x, free.y, free.leader], [2000, 2000, false]);
assert.ok(p.some(o => o.leader));
// placed (non-overlap) boxes do not intersect
const ok = p.filter(o => !o.overlap);
for (let i = 0; i < ok.length; i++) for (let j = i + 1; j < ok.length; j++) {
  const a = ok[i], b = ok[j];
  assert.ok(Math.abs(a.x - b.x) >= (a.w + b.w) / 2 || Math.abs(a.y - b.y) >= (a.h + b.h) / 2, a.id + '×' + b.id);
}
console.log('map_export Task 1: OK');
```

- [ ] **Step 2: Run** `node tests/map_export.test.js`. Expected: fails with `Cannot find module '../map_export.js'`.
- [ ] **Step 3: Implement the five functions** in `map_export.js`.
  - Mercator y: `(1 - ln(tan φ + sec φ) / π) / 2 * scale`.
  - For collision lookups in `layout`, use a uniform grid hash (cell = 64 px) so 1,000+ labels stay fast.
  - Before fixing `latN`/`latS`, run a one-off Node check over `LANG_DATA` (wordmap_meta.js), HAN data and timemap calendars. If any lat falls outside 75/−56, widen the defaults and update the test.
- [ ] **Step 4: Run** `node tests/map_export.test.js`. Expected: `map_export Task 1: OK`.
- [ ] **Step 5: Commit** `map_export.js tests/map_export.test.js`.

### Task 2: Renderer — tiles, labels, frame, save

**Files:**
- Modify: `map_export.js` (browser-only section, guarded by `typeof document !== 'undefined'`)
- Test: `tests/map_export.test.js` (abort test with stubbed canvas and fetch)

**Interfaces:**
- Consumes: everything from Task 1.
- Produces:
  - `MapExport.run(adapter, { page, tileStyle, signal, onProgress }) -> Promise<{ blob, filename, count, overlaps }>`
    - `adapter()` returns `{ id, title, items, legend, strings }`.
    - Each item is `{ id, lat, lng, priority, vertical, lines: [{ text, font, color, color2, dir, lang }] }`.
    - Each legend entry is `{ color, label }`.
    - `strings` is `{ languages: 'N languages' template with {n} }`.
    - `onProgress({ phase: 'tiles' | 'labels' | 'encode', done, total })`.
    - Aborting via `signal` rejects with `DOMException('AbortError')` and frees the canvas (width = height = 0).
  - `MapExport.save({ blob, filename })`. Uses `<a download>` with an object URL, revoked after click.
  - `MapExport.ui(adapterFn, opts)`. Shows the progress overlay with Cancel and makes the button idempotent: while a run is active, a second press is ignored.

- [ ] **Step 1: Write the failing test** `run() rejects with AbortError and cleans up`.
  - Stub `global.document.createElement('canvas')` with a fake 2D context that records calls, and `global.Image` so it never loads.
  - Start `run()` with an `AbortController`, abort after the first tile request.
  - Assert the promise rejects with `name === 'AbortError'` and the fake canvas ends with `width === 0`.
- [ ] **Step 2: Run** it. Expected: fails (`MapExport.run is not a function`).
- [ ] **Step 3: Implement `run`** in this order:
  1. `document.fonts.load()` for each distinct `line.font` with a sample of `line.text`.
  2. Fetch tiles 6 at a time. Use subdomains a–d and `{r}` = `@2x`.
  3. Measure lines with `ctx.measureText`. Vertical items: rotate text 90° so the box is h×w.
  4. Run `layout`.
  5. Draw a leader line (1 px `#888`), then a 3 px dot at the anchor, then the text with a 3 px white `strokeText` halo. Two-colour lines: split the text at its midpoint character, as the page's `twoRouteHtml` does.
  6. Draw the frame:
     - title: bold, 2.5% of image height, top-left on a white 85% panel;
     - legend swatches, the count and the credit bottom-right.
  7. `toBlob('image/png')`. If larger than 20 MB, encode JPEG at 0.92.
  8. Log the overlaps with `console.info('[map_export] overlaps', n, ids)`.
- [ ] **Step 4: Run** the test. Expected: both Task 1 and Task 2 lines print OK.
- [ ] **Step 5: Commit.**

### Task 3: Word Map adapter, button, strings

**Files:**
- Modify: `wordmap.html`:
  - the button sits next to `#chrome-toggle` (~line 3476);
  - CSS shows it only under `body.chrome-hidden`;
  - the adapter goes near `buildLabelHtml` (~6770);
  - lazy-load `map_export.js?v=1` on first press.
- Modify: the UI-string table holding `WM_UI` (find where `wt('ipaUnknown')` is defined). Add keys `exportMap` ("Download map image"), `exportRendering` ("Drawing the map… {p}%"), `exportCancel` ("Cancel"), `exportFailed` ("Could not draw the map. Try again."), `exportLanguages` ("{n} languages"), in all 19 languages.

**Interfaces:**
- Consumes: `MapExport.ui`, `MapExport.run` (Task 2).
- Produces: `wordmapExportAdapter()`. It reads:
  - the codes from `getVisibleLangs(currentWord, 18).visibleLangs`;
  - the lines in the same order and with the same toggles as `buildLabelHtml`: word (route colour or two-colour via `routeColorFor`/`routeColor2For`), IPA (empty becomes `?`), the atsign meaning line, the display name via `getDisplayName`;
  - `vertical` from `VERTICAL_LANGS`, and `lang` from `rowLangAttr`;
  - `priority` from speaker count;
  - the title from `#word-select-label`'s text;
  - the legend from the route legend data (`W.routes`), when present.

- [ ] **Step 1: Check by hand (no browser automation)** with `python3 -m http.server` and the owner's browser:
  1. In normal display the button is absent; in simple display it is present.
  2. "water" on desktop saves an 8192-px-wide image, and the count matches the number of languages with a form.
  3. "culture" in era view shows historic scripts correctly.
  4. Arabic and Mongolian labels keep their direction.
  5. "water" on an iPhone gives a 4096-px image without a crash, with overlaps logged.
  6. A route word (tea) shows the legend and two-colour labels.
  7. Cancel and a double press both behave.
- [ ] **Step 2: Bump versions** (map_export script tag, `bump_versions` if the string table is versioned), then run `node tools/build_br.js && node tools/check_all.js`. Expected: `✓ all guards clean`.
- [ ] **Step 3: Commit and push.**

### Task 4: Kanji Map adapter and button

**Files:**
- Modify: `hanmap.html`. The same button and CSS pattern as Task 3, the adapter near its `buildLabelHtml` (~7689), and the same five string keys in its `WM_UI`.

**Interfaces:**
- Consumes: `MapExport.ui`.
- Produces: `hanmapExportAdapter()`.
  - Codes come from hanmap's `getVisibleLangs(wordId, 18)`.
  - Lines follow hanmap's `buildLabelHtml` order: character form(s), reading, name.
  - Title is the simple-display title. id is the character.

- [ ] **Step 1: Check by hand.** One common character, the button appearing only in simple display, readings in Old Hangul/Nôm render, and the count is right.
- [ ] **Step 2:** `build_br` + `check_all` → `✓ all guards clean`.
- [ ] **Step 3: Commit and push.**

### Task 5: Time Map adapter and button

**Files:**
- Modify: `timemap.html`. The button and CSS pattern, the adapter beside its marker loop (~789), and the five strings in `timemap_i18n/*.js` plus the English defaults. Bump `I18N_VERSION`.

**Interfaces:**
- Consumes: `MapExport.ui`.
- Produces: `timemapExportAdapter()`.
  - One item per calendar shown, with lines `native` (its script font), `latin`, and name.
  - Priority: current calendars before historical ones.
  - id is the shown date `YYYYMMDD`. Title is the page's date heading.

- [ ] **Step 1: Check by hand.** The Tibetan, Maya and Egyptian cards render, and the image covers all calendars.
- [ ] **Step 2:** `build_br` + `check_all` → `✓ all guards clean`.
- [ ] **Step 3: Commit and push.**
