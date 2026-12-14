// DOM tests for MapExport.labelLines. Needs jsdom; prints SKIP without it
// (run with NODE_PATH pointing at a node_modules that has jsdom).
const assert = require('node:assert');
let JSDOM;
try { ({ JSDOM } = require('jsdom')); } catch (_) { console.log('map_export_dom: SKIP (no jsdom)'); process.exit(0); }

const dom = new JSDOM(`<!doctype html><html><head><style>
  .lang-label .word { font-size: 15px; font-weight: 700; color: rgb(26, 26, 46); }
  .lang-label .ipa { font-size: 10px; color: rgb(85, 85, 85); }
  .lang-label .name { font-size: 9px; color: rgb(107, 107, 107); }
  .lang-label.vertical .word { writing-mode: vertical-lr; }
  .lm-map-medal { position: absolute; display: block; }
  .zoom-far .lang-label .word { font-size: 8px; }
</style></head><body><div id="map" class="zoom-far"></div></body></html>`);
global.window = dom.window; global.document = dom.window.document; global.getComputedStyle = dom.window.getComputedStyle;
const M = require('../map_export.js');
const host = document.getElementById('map');

// 1. Lines come back (the probe must not inherit visibility:hidden).
const r = M.labelLines('<div class="lang-label"><div class="word">water</div><div class="ipa">ˈwɔtə</div><div class="name">English</div></div>', host);
assert.deepStrictEqual(r.lines.map(l => l.text), ['water', 'ˈwɔtə', 'English'], 'three lines');
assert.ok(/15px/.test(r.lines[0].font), 'base size, not the zoom-far size: ' + r.lines[0].font);
// The live map keeps its zoom class and gains no children.
assert.ok(host.classList.contains('zoom-far') && host.children.length === 0, 'live map untouched');

// 4. A medal next to the word does not swallow the word.
const m = M.labelLines('<div class="lang-label"><div class="word has-medal">eau<svg class="lm-map-medal"></svg></div><div class="name">French</div></div>', host);
assert.deepStrictEqual(m.lines.map(l => l.text), ['eau', 'French'], 'medal ignored, word kept');

// 3. Only the script line is vertical.
const v = M.labelLines('<div class="lang-label vertical"><div class="word">ᠤᠰᠤ</div><div class="ipa">ʊs</div></div>', host);
assert.deepStrictEqual(v.lines.map(l => !!l.vertical), [true, false], 'per-line vertical');

// Hidden lines are skipped.
const h = M.labelLines('<div class="lang-label"><div class="word">a</div><div class="ipa" style="display:none">b</div></div>', host);
assert.deepStrictEqual(h.lines.map(l => l.text), ['a']);
console.log('map_export_dom: OK');
