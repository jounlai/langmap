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
