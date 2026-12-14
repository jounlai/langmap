const assert = require('node:assert');
const M = require('../map_export.js');

function near(a, b, tol, msg) { assert.ok(Math.abs(a - b) <= tol, `${msg}: ${a} vs ${b}`); }

// ── Task 1: geometry and layout ──
const v = M.view({ z: 4, tileScale: 2 });
assert.strictEqual(v.scale, 8192, 'world width at z4 @2x');
near(M.project(75, -169, v).y, 0, 0.5, 'latN at top');
near(M.project(-56, -169, v).y, v.height, 0.5, 'latS at bottom');
near(M.project(0, -169, v).x, 0, 0.5, 'lng0 at left edge');
// wraps Samoa to the right edge
assert.ok(M.project(-13.8, -172, v).x > v.width - 200, 'Samoa at right edge');
assert.ok(M.project(-17.7, 178, v).x > v.width - 400, 'Fiji near Samoa');
assert.strictEqual(v.width, 8192, 'canvas is the whole world wide');

// tiles cover the canvas, wrapped, no duplicates
const t = M.tiles(v);
assert.ok(t.length > 0);
assert.ok(t.every(o => o.tx >= 0 && o.tx < 16), 'tx wrapped');
assert.strictEqual(new Set(t.map(o => o.dx + ',' + o.dy)).size, t.length, 'no tile drawn twice at one spot');
const tileSize = 256 * 2;
const covered = new Set();
for (const o of t) for (let x = Math.max(0, o.dx); x < Math.min(v.width, o.dx + tileSize); x += tileSize / 2)
  for (let y = Math.max(0, o.dy); y < Math.min(v.height, o.dy + tileSize); y += tileSize / 2) covered.add(Math.floor(x / 256) + ',' + Math.floor(y / 256));
for (let x = 0; x < v.width; x += 256) for (let y = 0; y < v.height; y += 256)
  assert.ok(covered.has(Math.floor(x / 256) + ',' + Math.floor(y / 256)), `gap at ${x},${y}`);

assert.strictEqual(M.chooseView({ ios: true }).scale, 4096, 'iOS 4096');
assert.strictEqual(M.chooseView({ ios: false }).scale, 8192, 'desktop 8192');

// layout never drops, never moves a free label, flags far ones
const items = Array.from({ length: 40 }, (_, i) => ({ id: 'L' + i, ax: 500, ay: 500, w: 60, h: 20, priority: 40 - i }));
items.push({ id: 'free', ax: 2000, ay: 2000, w: 60, h: 20, priority: 0 });
const p = M.layout(items, { width: 4000, height: 3000 });
assert.strictEqual(p.length, 41, 'nothing dropped');
const free = p.find(o => o.id === 'free');
assert.deepStrictEqual([free.x, free.y, free.leader], [2000, 2000, false], 'free label stays');
assert.ok(p.some(o => o.leader), 'far labels get a leader');
assert.strictEqual(p.find(o => o.id === 'L0').x, 500, 'highest priority keeps its anchor');
const ok = p.filter(o => !o.overlap);
for (let i = 0; i < ok.length; i++) for (let j = i + 1; j < ok.length; j++) {
  const a = ok[i], b = ok[j];
  assert.ok(Math.abs(a.x - b.x) >= (a.w + b.w) / 2 || Math.abs(a.y - b.y) >= (a.h + b.h) / 2, a.id + '×' + b.id);
}
// labels stay inside the canvas
for (const o of ok) assert.ok(o.x - o.w / 2 >= 0 && o.y - o.h / 2 >= 0 && o.x + o.w / 2 <= 4000 && o.y + o.h / 2 <= 3000, o.id + ' inside');
// 1,200 labels finish quickly
const many = Array.from({ length: 1200 }, (_, i) => ({ id: 'm' + i, ax: 3000 + (i % 30) * 5, ay: 1500 + Math.floor(i / 30) * 5, w: 70, h: 30, priority: i }));
const t0 = Date.now(); const pm = M.layout(many, { width: 8192, height: 4200 });
assert.strictEqual(pm.length, 1200);
assert.ok(Date.now() - t0 < 3000, 'layout of 1200 labels under 3 s: ' + (Date.now() - t0));

console.log('map_export Task 1: OK');

// ── Task 2: run() rejects with AbortError and cleans up ──
(async () => {
  const requests = [];
  const fakeCtx = new Proxy({}, { get: (o, k) => k in o ? o[k] : (k === 'measureText' ? (s) => ({ width: String(s).length * 8 }) : () => {}), set: (o, k, v) => { o[k] = v; return true; } });
  const canvas = { width: 0, height: 0, getContext: () => fakeCtx, toBlob: (cb) => cb({ size: 10 }) };
  global.document = { createElement: (t) => t === 'canvas' ? canvas : {}, fonts: { load: async () => [] } };
  global.Image = class { set src(v) { requests.push(v); } };            // never loads
  const ctl = new AbortController();
  const adapter = () => ({ id: 'water', title: 'water', legend: [], strings: { languages: '{n} languages' },
    items: [{ id: 'en', lat: 51.5, lng: -0.1, priority: 1, vertical: false, lines: [{ text: 'water', font: '16px sans-serif', color: '#222' }] }] });
  const p = M.run(adapter, { page: 'wordmap', tileStyle: 'flat', ios: false, signal: ctl.signal });
  for (let i = 0; i < 50 && !requests.length; i++) await new Promise(r => setTimeout(r, 5));
  assert.ok(requests.length > 0, 'a tile was requested');
  assert.ok(/basemaps\.cartocdn\.com\/light_nolabels\/4\/\d+\/\d+@2x\.png/.test(requests[0]), 'tile URL: ' + requests[0]);
  ctl.abort();
  await assert.rejects(p, e => e.name === 'AbortError');
  assert.strictEqual(canvas.width, 0, 'canvas freed');
  console.log('map_export Task 2: OK');
})().catch(e => { console.error(e); process.exit(1); });

// ── Task 3: export strings exist for all 19 UI languages ──
{
  const LANGS = ['en','ja','ko','zh','yue','vi','th','id','hi','de','fr','it','es','pt','ru','uk','ar','he','sw'];
  const KEYS = ['download', 'rendering', 'cancel', 'failed', 'languages', 'calendars'];
  for (const l of LANGS) for (const k of KEYS) assert.ok(M.STRINGS[l] && typeof M.STRINGS[l][k] === 'string' && M.STRINGS[l][k], `${l}.${k}`);
  for (const l of LANGS) {
    assert.ok(M.STRINGS[l].rendering.includes('{p}'), l + ' rendering has {p}');
    assert.ok(M.STRINGS[l].languages.includes('{n}') && M.STRINGS[l].calendars.includes('{n}'), l + ' counts have {n}');
  }
  assert.strictEqual(M.strings('xx').cancel, 'Cancel', 'unknown UI language falls back to English');
  console.log('map_export Task 3 strings: OK');
}

// ── Task 3: two-route labels draw each form in its own colour; success path ──
(async () => {
  await new Promise(r => setTimeout(r, 300));                         // after the abort test
  const fills = [];
  const ctx = new Proxy({ fillStyle: '' }, { get: (o, k) => k in o ? o[k]
      : k === 'measureText' ? (s) => ({ width: String(s).length * 8 })
      : k === 'fillText' ? (t) => fills.push([t, o.fillStyle]) : () => {}, set: (o, k, v) => { o[k] = v; return true; } });
  const canvas = { width: 0, height: 0, getContext: () => ctx, toBlob: (cb, type) => cb({ size: 10, type }) };
  global.document = { createElement: () => canvas, fonts: { load: async () => [] } };
  global.Image = class { set src(v) { setTimeout(() => this.onload && this.onload(), 0); } };
  const res = await M.run(() => ({ id: 'tea', title: 'tea', legend: [{ color: '#c00', label: 'cha' }], strings: { languages: '{n} languages' },
    items: [{ id: 'en', lat: 51.5, lng: -0.1, priority: 1, lines: [{ font: 'bold 15px serif', segments: [
      { text: 'tea', color: '#111111' }, { text: ' / ', color: '#94a3b8' }, { text: 'chai', color: '#222222' }] }] }] }),
    { page: 'wordmap', tileStyle: 'flat', ios: true });
  assert.ok(fills.some(([t, c]) => t === 'tea' && c === '#111111'), 'first form in colour 1');
  assert.ok(fills.some(([t, c]) => t === 'chai' && c === '#222222'), 'second form in colour 2');
  assert.ok(fills.some(([t, c]) => t === ' / ' && c === '#94a3b8'), 'grey slash');
  assert.ok(fills.some(([t]) => t === '1 languages'), 'count drawn');
  assert.ok(fills.some(([t]) => /© CARTO © OpenStreetMap contributors · langmaps\.com/.test(t)), 'credit drawn');
  assert.ok(/^langmap-wordmap-tea-\d{8}\.png$/.test(res.filename), res.filename);
  assert.strictEqual(res.count, 1);
  console.log('map_export Task 3 segments: OK');
})().catch(e => { console.error(e); process.exit(1); });

// ── Review fixes (pure) ──
{
  // Fonts: load, per character, the first face in the stack that covers it.
  const faces = [
    { family: 'Latin Sub', unicodeRange: 'U+0-7F' },
    { family: 'Historic Script Subset', unicodeRange: 'U+10C00-10C4F, U+17000-187FF' },
    { family: 'Other', unicodeRange: 'U+0-10FFFF' },
  ];
  const stack = "'Latin Sub', \"Historic Script Subset\", Other, serif";
  const pick = M.facesToLoad(stack, 'w𐰽', faces);
  assert.deepStrictEqual(pick.map(f => f.family), ['Latin Sub', 'Historic Script Subset'], 'per-char first covering face');
  assert.deepStrictEqual(M.facesToLoad(stack, 'water', faces).map(f => f.family), ['Latin Sub'], 'Latin only loads one face');
  assert.deepStrictEqual(M.facesToLoad("'Nope'", 'w', faces), [], 'families outside the stack are ignored');

  // Vertical is per line: only the script line stands up.
  const fakeCtx = { font: '', measureText: (s) => ({ width: [...String(s)].length * 10 }) };
  const m = M._measureItem(fakeCtx, { lines: [
    { text: 'ᠮᠣᠩᠭᠣᠯ', font: '20px x', vertical: true }, { text: 'mɔŋɢɔɮ', font: '10px x' }, { text: 'Mongolian', font: '10px x' }] });
  assert.ok(m.h >= 60 + 24, 'vertical line adds its text length to the height: ' + m.h);
  assert.ok(m.w >= 90 && m.w < 120, 'width is the widest horizontal line: ' + m.w);
  console.log('map_export review fixes (pure): OK');
}

// RTL two-route lines run right to left; failed tiles are retried.
(async () => {
  await new Promise(r => setTimeout(r, 600));
  const fills = [];
  const ctx = new Proxy({ fillStyle: '' }, { get: (o, k) => k in o ? o[k]
      : k === 'measureText' ? (s) => ({ width: String(s).length * 8 })
      : k === 'fillText' ? (t, x) => fills.push([t, x]) : () => {}, set: (o, k, v) => { o[k] = v; return true; } });
  const canvas = { width: 0, height: 0, getContext: () => ctx, toBlob: (cb) => cb({ size: 10 }) };
  global.document = { createElement: () => canvas, fonts: { load: async () => [], [Symbol.iterator]: function* () {} } };
  let tries = 0;
  global.Image = class { set src(v) { const first = !this.constructor.seen?.has(v); (this.constructor.seen ||= new Set()).add(v); tries++;
    setTimeout(() => first && tries % 7 === 1 ? this.onerror() : this.onload(), 0); } };
  const res = await M.run(() => ({ id: 'x', title: 'x', legend: [], strings: { languages: '{n}' },
    items: [{ id: 'ar', lat: 24, lng: 46, priority: 1, lines: [{ font: '15px x', dir: 'rtl', segments: [
      { text: 'AAA', color: '#111' }, { text: ' / ', color: '#999' }, { text: 'BBB', color: '#222' }] }] }] }),
    { page: 'wordmap', tileTemplate: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', ios: true });
  assert.ok(res, 'run survives a failed tile by retrying');
  assert.ok(global.Image.seen && [...global.Image.seen][0].includes('/rastertiles/voyager/3/'), 'page tile template used');
  const xa = fills.find(f => f[0] === 'AAA')[1], xb = fills.find(f => f[0] === 'BBB')[1];
  assert.ok(xa > xb, 'RTL: first form on the right');
  console.log('map_export review fixes (run): OK');
})().catch(e => { console.error(e); process.exit(1); });

// ── Legend goes where the fewest labels are ──
{
  // Labels fill the right half; the left half is empty.
  const rects = [];
  for (let x = 2000; x < 4000; x += 100) for (let y = 0; y < 2000; y += 50) rects.push({ x, y, w: 90, h: 40 });
  const p = M.placeBox(600, 300, rects, 4000, 2000, { margin: 20 });
  assert.ok(p.x + 600 <= 2000, 'legend lands in the empty half: x=' + p.x);
  assert.ok(p.x >= 0 && p.y >= 0 && p.y + 300 <= 2000, 'inside the canvas');
  // With nothing anywhere, it takes the bottom-right corner.
  const q = M.placeBox(600, 300, [], 4000, 2000, { margin: 20 });
  assert.deepStrictEqual([q.x, q.y], [4000 - 600 - 20, 2000 - 300 - 20], 'empty map: bottom-right');
  // A box to avoid (the title) is respected.
  const r = M.placeBox(600, 300, [], 4000, 2000, { margin: 20, avoid: [{ x: 3000, y: 1500, w: 1000, h: 500 }] });
  assert.ok(!(r.x + 600 > 3000 && r.y + 300 > 1500), 'avoid box respected');
  console.log('map_export legend placement: OK');
}

// ── Fit the view to the data (Kanji Map: East Asia only) ──
{
  const pts = [{ lat: 50, lng: 80 }, { lat: 1.35, lng: 103.8 }, { lat: 43, lng: 141.3 }, { lat: 21, lng: 105.8 }];
  const v = M.fitView(pts, { ios: false, padDeg: 4 });
  assert.ok(v.width <= 8192 && v.width > 4096, 'desktop width within the 8192 budget, at the deepest zoom: ' + v.width);
  for (const p of pts) {
    const q = M.project(p.lat, p.lng, v);
    assert.ok(q.x > 0 && q.x < v.width && q.y > 0 && q.y < v.height, `point ${p.lat},${p.lng} inside`);
  }
  const vi = M.fitView(pts, { ios: true, padDeg: 4 });
  assert.ok(vi.width * vi.height <= 16.7e6, 'iOS area cap');
  // tiles still cover the cropped canvas
  const tl = M.tiles(v);
  for (let x = 0; x < v.width; x += 128) for (let y = 0; y < v.height; y += 128) {
    const cx = Math.min(x + 64, v.width - 1), cy = Math.min(y + 64, v.height - 1);
    assert.ok(tl.some(o => cx >= o.dx && cx < o.dx + 512 && cy >= o.dy && cy < o.dy + 512), 'gap ' + cx + ',' + cy);
  }
  // the whole-world view is unchanged
  assert.strictEqual(M.view({ z: 4, tileScale: 2 }).width, 8192);
  console.log('map_export fit view: OK');
}

// run() crops to the data when asked (after the other async tests: they share globals)
(async () => {
  await new Promise(r => setTimeout(r, 4000));
  const ctx = new Proxy({}, { get: (o, k) => k in o ? o[k] : k === 'measureText' ? (s) => ({ width: String(s).length * 8 }) : () => {}, set: (o, k, v) => { o[k] = v; return true; } });
  let size = null;
  const canvas = { set width(v) { if (v) size = [v, size && size[1]]; }, get width() { return 0; }, set height(v) { if (v) size = [size[0], v]; }, get height() { return 0; },
                   getContext: () => ctx, toBlob: (cb) => cb({ size: 10 }) };
  global.document = { createElement: () => canvas, fonts: { load: async () => [], [Symbol.iterator]: function* () {} } };
  global.Image = class { set src(v) { setTimeout(() => this.onload(), 0); } };
  const items = [{ id: 'ja', lat: 35.7, lng: 139.7, priority: 1, lines: [{ text: 'mizu', font: '15px x' }] },
                 { id: 'vi', lat: 21, lng: 105.8, priority: 1, lines: [{ text: 'nước', font: '15px x' }] }];
  await M.run(() => ({ id: '水', title: '水', items, legend: [], strings: { languages: '{n}' } }), { page: 'hanmap', fit: 'data', ios: false });
  const want = M.fitView(items, { ios: false });
  assert.deepStrictEqual(size, [want.width, want.height], 'canvas is the fitted view');
  console.log('map_export run fit: OK');
})().catch(e => { console.error(e); process.exit(1); });

// ── Default-view proportions: labels thinned like the live map, text scaled with the map ──
{
  // drop mode: crowded labels that find no spot near their point are left out
  const items = Array.from({ length: 60 }, (_, i) => ({ id: 'c' + i, ax: 1000, ay: 1000, w: 80, h: 30, priority: 60 - i }));
  items.push({ id: 'lonely', ax: 3000, ay: 1500, w: 80, h: 30, priority: 0 });
  const p = M.layout(items, { width: 4000, height: 2000, drop: true, maxR: 70 });
  const kept = p.filter(o => !o.dropped);
  assert.ok(kept.length > 1 && kept.length < 61, 'some dropped, some kept: ' + kept.length);
  assert.ok(kept.some(o => o.id === 'c0') && kept.some(o => o.id === 'lonely'), 'top priority and lonely label kept');
  assert.ok(kept.every(o => !o.overlap), 'kept labels never overlap');
  for (const o of kept) assert.ok(Math.hypot(o.x - o.ax, o.y - o.ay) <= 70 + 1, 'kept within maxR');
  // text factor: image px per CSS px at the page's opening zoom
  assert.strictEqual(M.textScale(M.view({ z: 4, tileScale: 2 }), 5), 1, 'Word Map at 8192 px = zoom 5 at 1x');
  assert.ok(Math.abs(M.textScale(M.view({ z: 4, tileScale: 2 }), 2.4) - 8192 / (256 * Math.pow(2, 2.4))) < 1e-9, 'Time Map zoom 2.4');
  assert.strictEqual(M.scaleFont('normal 700 21px "A", B', 2), 'normal 700 42px "A", B');
  console.log('map_export default proportions: OK');
}

// run(): text scaled by the opening zoom; dropped labels not drawn or counted
(async () => {
  await new Promise(r => setTimeout(r, 6000));
  const fonts = [], fills = [];
  const ctx = new Proxy({}, { get: (o, k) => k in o ? o[k] : k === 'measureText' ? (s) => ({ width: String(s).length * 8 })
      : k === 'fillText' ? (t) => fills.push(t) : () => {}, set: (o, k, v) => { if (k === 'font') fonts.push(v); o[k] = v; return true; } });
  const canvas = { width: 0, height: 0, getContext: () => ctx, toBlob: (cb) => cb({ size: 10 }) };
  global.document = { createElement: () => canvas, fonts: { load: async () => [], [Symbol.iterator]: function* () {} } };
  global.Image = class { set src(v) { setTimeout(() => this.onload(), 0); } };
  const items = Array.from({ length: 30 }, (_, i) => ({ id: 'L' + i, lat: 50, lng: 10, priority: 30 - i, lines: [{ text: 'word' + i, font: '15px x' }] }));
  const res = await M.run(() => ({ id: 'w', title: 'w', items, legend: [], strings: { languages: '{n} langs' } }),
    { page: 'wordmap', ios: false, pageZoom: 3, drop: true });
  assert.ok(fonts.includes('60px x'), 'z4@2x vs opening zoom 3: text ×4');
  assert.ok(res.count < 30 && res.count >= 1, 'crowded labels dropped: ' + res.count);
  assert.ok(fills.includes(res.count + ' langs'), 'count is what was drawn');
  assert.ok(!fills.includes('word29'), 'lowest priority dropped');
  console.log('map_export run proportions: OK');
})().catch(e => { console.error(e); process.exit(1); });

// Kanji Map home box (the page's own 0–50°N, 95–146°E)
{
  const b = { latN: 50, latS: 0, lngW: 95, lngE: 146 };
  const v = M.fitBounds(b, { ios: false });
  assert.ok(v.width <= 8192 && v.height <= 8192 && v.width > 4096, 'deepest zoom within budget: ' + v.width + '×' + v.height);
  near(M.project(50, 95, v).x, 0, 1, 'west edge'); near(M.project(50, 95, v).y, 0, 1, 'north edge');
  assert.ok(M.project(35.68, 139.69, v).x < v.width && M.project(1.35, 103.8, v).y < v.height, 'Tokyo and Singapore inside');
  assert.ok(M.project(42.87, 74.59, v).x > v.width || M.project(42.87, 74.59, v).x < 0, 'Dungan (Bishkek) outside the box');
  console.log('map_export home box: OK');
}

// drop mode follows the live map's rule: never more than 1.3 label heights from the point
{
  const items = Array.from({ length: 80 }, (_, i) => ({ id: 'd' + i, ax: 2000 + (i % 9) * 7, ay: 1000 + Math.floor(i / 9) * 7, w: 90, h: 40, priority: 80 - i }));
  const p = M.layout(items, { width: 4000, height: 2000, drop: true }).filter(o => !o.dropped);
  assert.ok(p.length > 3, 'some kept');
  for (const o of p) assert.ok(Math.hypot(o.x - o.ax, o.y - o.ay) <= 1.3 * 40 + 0.5, o.id + ' moved ' + Math.hypot(o.x - o.ax, o.y - o.ay).toFixed(1));
  console.log('map_export drop distance: OK');
}

// ── Same look as the screen: country fills, title size, no dots/lines unless pins ──
{
  const v = M.view({ z: 4, tileScale: 2 });
  // a ring crossing the cut at -169° stays in one piece (unwrapped)
  const xy = M.ringXY([[60, -170], [60, -168], [62, -168], [62, -170]], v);
  const xs = xy.map(p => p[0]);
  assert.ok(Math.max(...xs) - Math.min(...xs) < 100, 'unwrapped ring is narrow: ' + xs.map(x => x.toFixed(0)));
  // vector shapes from a Leaflet-like map: polygons (nested rings) with their style
  const LL = (lat, lng) => ({ lat, lng });
  const fakeMap = { eachLayer(fn) {
    fn({ getLatLngs: () => [[LL(10, 10), LL(10, 20), LL(20, 20)]], options: { fill: true, fillColor: '#abc', fillOpacity: 1, color: '#999', weight: 0.8, opacity: 0.5, stroke: true } });
    fn({ getLatLngs: () => [[[LL(1, 1), LL(1, 2), LL(2, 2)]], [[LL(5, 5), LL(5, 6), LL(6, 6)]]], options: { fill: true, fillColor: '#def', fillOpacity: 1 } });
    fn({ getLatLng: () => LL(0, 0), options: {} });                      // a marker: ignored
  } };
  const shapes = M.vectorShapes(fakeMap);
  assert.strictEqual(shapes.length, 2, 'two polygons, marker ignored');
  assert.strictEqual(shapes[1].rings.length, 2, 'multipolygon flattened to rings');
  assert.strictEqual(shapes[0].fillColor, '#abc');
  console.log('map_export screen look (pure): OK');
}
(async () => {
  await new Promise(r => setTimeout(r, 8000));
  const calls = { arc: 0, fill: 0 }, fonts = [];
  const ctx = new Proxy({}, { get: (o, k) => k in o ? o[k] : k === 'measureText' ? (s) => ({ width: String(s).length * 8 })
      : k === 'arc' ? () => calls.arc++ : k === 'fill' ? () => calls.fill++ : () => {}, set: (o, k, v) => { if (k === 'font') fonts.push(v); o[k] = v; return true; } });
  const canvas = { width: 0, height: 0, getContext: () => ctx, toBlob: (cb) => cb({ size: 10 }) };
  global.document = { createElement: () => canvas, fonts: { load: async () => [], [Symbol.iterator]: function* () {} } };
  global.Image = class { set src(v) { setTimeout(() => this.onload(), 0); } };
  const LL = (lat, lng) => ({ lat, lng });
  const leaflet = { eachLayer(fn) { fn({ getLatLngs: () => [[LL(40, 0), LL(40, 10), LL(50, 10)]], options: { fill: true, fillColor: '#abc', fillOpacity: 1 } }); } };
  const items = [{ id: 'a', lat: 45, lng: 5, priority: 1, lines: [{ text: 'x', font: '15px x' }] }];
  const mk = () => ({ id: 'w', title: 'Water', items: items.map(i => Object.assign({}, i, { lines: i.lines.map(l => Object.assign({}, l)) })), legend: [], strings: { languages: '{n}' } });
  await M.run(mk, { page: 'wordmap', ios: false, leafletMap: leaflet, frame: { title: { vw: 6.8, vh: 9 }, legend: 12 } });
  assert.strictEqual(calls.arc, 0, 'no dots when pins are off');
  assert.ok(calls.fill >= 1, 'country polygon filled');
  const v = M.view({ z: 4, tileScale: 2 }), want = Math.min(0.068 * v.width, 0.09 * v.height);
  assert.ok(fonts.some(f => f.startsWith('800 ' + want.toFixed(1) + 'px')), 'title sized like the screen: ' + want.toFixed(1));
  calls.arc = 0;
  await M.run(mk, { page: 'wordmap', ios: false, pins: true });
  assert.strictEqual(calls.arc, 1, 'a dot per label when pins are on');
  console.log('map_export screen look (run): OK');
})().catch(e => { console.error(e); process.exit(1); });
