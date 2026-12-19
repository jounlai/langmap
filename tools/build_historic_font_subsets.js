#!/usr/bin/env node
/*
 * build_historic_font_subsets.js — self-host the historic-script fonts.
 *
 * font_coverage_check.js only verifies that a *name* like "Noto Sans Old
 * Turkic" appears in the four font chains. Those are SYSTEM fonts: desktop
 * Linux ships them, but iOS / Windows / most Android ship almost none, so the
 * astral historic scripts (Tangut 西夏, Old Turkic 突厥, Egyptian, Cuneiform,
 * Yi, Vai, Mongolian, …) rendered as tofu on phones. The Brahmic scripts were
 * already fixed this way (fonts/NotoSans{Javanese,Brahmi,…}-subset.woff2 under
 * the 'Brahmic Subset' family); this does the same for the remaining historic
 * blocks, cutting each Noto face to exactly the codepoints the word data uses
 * and serving them under one 'Historic Script Subset' family, unicode-range
 * scoped so each loads only when its script actually appears on the page.
 *
 * Source: notofonts.github.io (SIL OFL) via jsDelivr. Run from repo root:
 *   node tools/build_historic_font_subsets.js
 * Requires pyftsubset (fonttools) and network access. Writes fonts/*.woff2 and
 * prints the @font-face CSS block to paste into wordmap.html.
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const FONTS = path.join(ROOT, 'fonts');
const TMP = process.env.FONTBUILD_TMP || '/tmp/fontbuild';
fs.mkdirSync(TMP, { recursive: true });

// script key -> { repo: notofonts folder, out: woff2 basename, range: CSS
// unicode-range (whole Unicode block(s)), lo/hi: numeric block bounds used to
// collect the codepoints actually present in the data }.
const SCRIPTS = [
  { key: 'Mandaic',        repo: 'NotoSansMandaic',              range: 'U+0840-085F', blocks: [[0x0840,0x085F]] },
  { key: 'Limbu',          repo: 'NotoSansLimbu',                range: 'U+1900-194F', blocks: [[0x1900,0x194F]] },
  { key: 'Mongolian',      repo: 'NotoSansMongolian',            range: 'U+1800-18AF', blocks: [[0x1800,0x18AF]] },
  { key: 'Coptic',         repo: 'NotoSansCoptic',               range: 'U+2C80-2CFF', blocks: [[0x2C80,0x2CFF]] },
  // Noto Sans Yi draws its syllables ~0.73em tall and ~0.5em wide, so next to
  // Han labels (~0.9em square) Yi looked a size smaller (owner 2026-12-19).
  { key: 'Yi',             repo: 'NotoSansYi',                   range: 'U+A000-A4CF', blocks: [[0xA000,0xA4CF]], sizeAdjust: '120%' },
  { key: 'Vai',            repo: 'NotoSansVai',                  range: 'U+A500-A63F', blocks: [[0xA500,0xA63F]] },
  { key: 'LinearB',        repo: 'NotoSansLinearB',              range: 'U+10000-1013F', blocks: [[0x10000,0x1013F]] },
  { key: 'Gothic',         repo: 'NotoSansGothic',               range: 'U+10330-1034F', blocks: [[0x10330,0x1034F]] },
  { key: 'Ugaritic',       repo: 'NotoSansUgaritic',             range: 'U+10380-1039F', blocks: [[0x10380,0x1039F]] },
  { key: 'OldPersian',     repo: 'NotoSansOldPersian',           range: 'U+103A0-103DF', blocks: [[0x103A0,0x103DF]] },
  { key: 'ImperialAramaic',repo: 'NotoSansImperialAramaic',      range: 'U+10840-1085F', blocks: [[0x10840,0x1085F]] },
  { key: 'Phoenician',     repo: 'NotoSansPhoenician',           range: 'U+10900-1091F', blocks: [[0x10900,0x1091F]] },
  { key: 'Meroitic',       repo: 'NotoSansMeroitic',             range: 'U+10980-109FF', blocks: [[0x10980,0x109FF]] },
  { key: 'OldSouthArabian',repo: 'NotoSansOldSouthArabian',      range: 'U+10A60-10A7F', blocks: [[0x10A60,0x10A7F]] },
  { key: 'Avestan',        repo: 'NotoSansAvestan',              range: 'U+10B00-10B3F', blocks: [[0x10B00,0x10B3F]] },
  { key: 'InscPahlavi',    repo: 'NotoSansInscriptionalPahlavi', range: 'U+10B60-10B7F', blocks: [[0x10B60,0x10B7F]] },
  { key: 'OldTurkic',      repo: 'NotoSansOldTurkic',            range: 'U+10C00-10C4F', blocks: [[0x10C00,0x10C4F]] },
  { key: 'Cuneiform',      repo: 'NotoSansCuneiform',            range: 'U+12000-1247F', blocks: [[0x12000,0x1247F]] },
  { key: 'EgyptianHiero',  repo: 'NotoSansEgyptianHieroglyphs',  range: 'U+13000-1342F', blocks: [[0x13000,0x1342F]] },
  { key: 'AnatolianHiero', repo: 'NotoSansAnatolianHieroglyphs', range: 'U+14400-1467F', blocks: [[0x14400,0x1467F]] },
  { key: 'Tangut',         repo: 'NotoSerifTangut',              range: 'U+17000-18AFF', blocks: [[0x17000,0x18AFF]] },
  // 2026-10-30: scripts shown only in the trivia example tables (table.trivia-ex).
  { key: 'NKo',            repo: 'NotoSansNKo',                  range: 'U+07C0-07FF',   blocks: [[0x07C0,0x07FF]] },
  { key: 'Ogham',          repo: 'NotoSansOgham',                range: 'U+1680-169F',   blocks: [[0x1680,0x169F]] },
  { key: 'Runic',          repo: 'NotoSansRunic',                range: 'U+16A0-16FF',   blocks: [[0x16A0,0x16FF]] },
  { key: 'OldItalic',      repo: 'NotoSansOldItalic',            range: 'U+10300-1032F', blocks: [[0x10300,0x1032F]] },
  { key: 'LinearA',        repo: 'NotoSansLinearA',              range: 'U+10600-1077F', blocks: [[0x10600,0x1077F]] },
  { key: 'Nushu',          repo: 'NotoSansNushu',                range: 'U+1B170-1B2FF', blocks: [[0x1B170,0x1B2FF]] },
  // Brahmic + Tifinagh subsets were originally cut by hand and had no builder
  // entry, so they went stale silently when new glyphs entered the data (the
  // Brahmi LA needed by Tocharian klautso/klots was missing until 2026-08-21).
  // They live under their own @font-face families in wordmap.html — `family`
  // keeps the emitted CSS matching what is already declared there.
  { key: 'Javanese',       repo: 'NotoSansJavanese',             range: 'U+A980-A9DF',   blocks: [[0xA980,0xA9DF]], family: 'Brahmic Subset' },
  { key: 'Brahmi',         repo: 'NotoSansBrahmi',               range: 'U+11000-1107F', blocks: [[0x11000,0x1107F]], family: 'Brahmic Subset' },
  { key: 'Tagalog',        repo: 'NotoSansTagalog',              range: 'U+1700-171F',   blocks: [[0x1700,0x171F]], family: 'Brahmic Subset' },
  { key: 'TaiLe',          repo: 'NotoSansTaiLe',                range: 'U+1950-197F',   blocks: [[0x1950,0x197F]], family: 'Brahmic Subset' },
  { key: 'NewTaiLue',      repo: 'NotoSansNewTaiLue',            range: 'U+1980-19DF',   blocks: [[0x1980,0x19DF]], family: 'Brahmic Subset' },
  { key: 'TaiViet',        repo: 'NotoSansTaiViet',              range: 'U+AA80-AADF',   blocks: [[0xAA80,0xAADF]], family: 'Brahmic Subset' },
  { key: 'Cham',           repo: 'NotoSansCham',                 range: 'U+AA00-AA5F',   blocks: [[0xAA00,0xAA5F]], family: 'Brahmic Subset' },
  { key: 'Tifinagh',       repo: 'NotoSansTifinagh',             range: 'U+2D30-2D7F',   blocks: [[0x2D30,0x2D7F]], family: 'Tifinagh Subset' },
];

// Collect the codepoints each script actually needs from the word data.
global.window = {}; global.WORDS = {};
for (const f of fs.readdirSync(path.join(ROOT, 'words')).filter(f => f.endsWith('.js'))) {
  eval(fs.readFileSync(path.join(ROOT, 'words', f), 'utf8'));
}
const need = new Map(SCRIPTS.map(s => [s.key, new Set()]));
for (const w of Object.keys(WORDS)) {
  const data = WORDS[w].data || {};
  for (const code of Object.keys(data)) {
    const cell = data[code];
    const surf = Array.isArray(cell) ? cell[0] : (cell && cell.form);
    if (!surf) continue;
    for (const ch of surf) {
      const cp = ch.codePointAt(0);
      for (const s of SCRIPTS) if (s.blocks.some(([lo, hi]) => cp >= lo && cp <= hi)) need.get(s.key).add(cp);
    }
  }
}

// Word surfaces are not the only place these scripts appear on the page: native
// language names, meta descriptions and trivia bodies carry them too. Cutting
// to surfaces alone left real tofu (Tifinagh ⵇ in a language name, Cham ꨌ, five
// Meroitic letters, three Yi syllables …). Sweep every shipped asset for
// codepoints in the tracked blocks — over-including a few unrendered
// characters from a comment costs bytes; under-including renders a box.
// Derived from wordmap.html rather than hand-listed, so a newly loaded asset
// is swept automatically. Scoped to what THIS page loads: hanmap/namemap ship
// their own -hanmap.woff2 faces, and folding their data in here would have
// tripled the Cuneiform, Yi and Tangut subsets with glyphs the word map never
// renders. The two dynamic loads (per-UI lang_names, per-UI trivia overlays)
// are added by pattern since their paths are built at runtime.
const HTML_SRC = fs.readFileSync(path.join(ROOT, 'wordmap.html'), 'utf8');
const EXTRA = ['wordmap.html']
  .concat([...HTML_SRC.matchAll(/(?:src="|assetUrl\(')([A-Za-z0-9_./-]+\.js)/g)]
    .map(m => m[1].replace(/^\//, '')))
  .concat(fs.readdirSync(ROOT).filter(f => /^wordmap_trivia(_[a-z]{2,3})?\.js$/.test(f)))
  .concat(fs.existsSync(path.join(ROOT, 'lang_names'))
    ? fs.readdirSync(path.join(ROOT, 'lang_names')).map(f => path.join('lang_names', f)) : []);
for (const rel of EXTRA) {
  const p = path.join(ROOT, rel);
  if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) continue;
  for (const ch of fs.readFileSync(p, 'utf8')) {
    const cp = ch.codePointAt(0);
    for (const s of SCRIPTS) if (s.blocks.some(([lo, hi]) => cp >= lo && cp <= hi)) need.get(s.key).add(cp);
  }
}

// --check: verify each shipped subset still holds every codepoint the data
// needs, without rebuilding. The Tangut pass (2026-09-13) replaced most txg
// cells and nobody re-ran this script, so the subset kept the old glyphs and
// the Tangut row rendered as tofu on desktop browsers until 2026-10-28.
if (process.argv.includes('--check')) {
  let missing = 0;
  for (const s of SCRIPTS) {
    const cps = [...need.get(s.key)];
    if (!cps.length) continue;
    const out = path.join(FONTS, `${s.repo}-subset.woff2`);
    const have = new Set(fs.existsSync(out) ? JSON.parse(execFileSync('python3', ['-c',
      'import sys,json;from fontTools.ttLib import TTFont;print(json.dumps(list(TTFont(sys.argv[1]).getBestCmap())))', out],
      { encoding: 'utf8' })) : []);
    // Unassigned codepoints come from regex range ends (wordmap_meta.js RTL_RE ends at U+085F); no font has them.
    const miss = cps.filter(c => !have.has(c) && !/\p{Cn}/u.test(String.fromCodePoint(c)));
    if (miss.length) console.log(`  ${s.key}: ${miss.length} missing (${miss.map(c => String.fromCodePoint(c)).join('')})`);
    missing += miss.length;
  }
  console.log(`missing: ${missing}`);
  process.exit(0);
}

const jsd = repo => `https://cdn.jsdelivr.net/gh/notofonts/notofonts.github.io@main/fonts/${repo}/hinted/ttf/${repo}-Regular.ttf`;
const raw = repo => `https://raw.githubusercontent.com/notofonts/notofonts.github.io/main/fonts/${repo}/hinted/ttf/${repo}-Regular.ttf`;
const css = [];
const skipped = [];
for (const s of SCRIPTS) {
  const cps = [...need.get(s.key)].sort((a, b) => a - b);
  if (!cps.length) { skipped.push(`${s.key} (no codepoints in data)`); continue; }
  const ttf = path.join(TMP, `${s.repo}.ttf`);
  if (!fs.existsSync(ttf)) {
    // jsDelivr answered 403 for whole-repo paths on 2026-10-28; GitHub raw is the fallback.
    try {
      execFileSync('curl', ['-sSL', '-f', '-o', ttf, jsd(s.repo)], { stdio: ['ignore', 'ignore', 'inherit'] });
    } catch (e) {
      execFileSync('curl', ['-sSL', '-f', '-o', ttf, raw(s.repo)], { stdio: ['ignore', 'ignore', 'inherit'] });
    }
  }
  const out = path.join(FONTS, `${s.repo}-subset.woff2`);
  const unicodes = cps.map(c => 'U+' + c.toString(16).toUpperCase()).join(',');
  execFileSync('pyftsubset', [ttf,
    `--unicodes=${unicodes}`,
    '--layout-features=*',   // keep GSUB/GPOS for shaping (Mongolian, Limbu…)
    '--flavor=woff2',
    `--output-file=${out}`], { stdio: ['ignore', 'ignore', 'inherit'] });
  const kb = (fs.statSync(out).size / 1024).toFixed(1);
  console.error(`  ${s.key.padEnd(18)} ${cps.length} glyphs -> ${path.basename(out)} (${kb} KB)`);
  css.push(
    `        @font-face {\n` +
    `            font-family: '${s.family || 'Historic Script Subset'}'; font-style: normal; font-weight: 400; font-display: swap;\n` +
    // ?v= = sha256 of the new cut: fonts/ is immutable for a year (font_url_version_check.js).
    `            src: url('fonts/${s.repo}-subset.woff2?v=${crypto.createHash('sha256').update(fs.readFileSync(out)).digest('hex').slice(0, 10)}') format('woff2');\n` +
    `            unicode-range: ${s.range};\n` +
    (s.sizeAdjust ? `            size-adjust: ${s.sizeAdjust};\n` : '') +
    `        }`);
}
console.error('\nSkipped:', skipped.join(', ') || '(none)');
console.log(css.join('\n'));
