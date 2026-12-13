#!/usr/bin/env node
/**
 * build_polyglot_data.js — the data file for the language-guessing game
 * (polyglot.html → polyglot/data.js).
 *
 * The game never loads wordmap_data.js or words/*.js: those are megabytes. This
 * step picks the living, non-dialect languages that have enough of a small
 * kid-friendly word list, and writes one compact file:
 *
 *   PQ_DATA.words  [[id, emoji, {ui: label}], …]        the concepts, in order
 *   PQ_DATA.langs  [[code, region, family, sub, script, speakers, lat, lng,   (… cells, worldRank)
 *                    {ui: name}, native, cells], …]
 *                  cells: one entry per word, [surface, ipa] or 0
 *   PQ_DATA.land   the world as a 120×60 bitmap (equirectangular), row strings
 *                  of 0/1, for the collection map
 *
 * Regions are drawn from the language's primary coordinates (the map's pin),
 * not from its family. Scripts are read from the cells themselves, so a
 * language written in a script most phones cannot draw is left out.
 *
 *   node tools/build_polyglot_data.js          write polyglot/data.js
 *   node tools/build_polyglot_data.js --check  fail if polyglot/data.js is stale
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const OUT = path.join(ROOT, 'polyglot', 'data.js');

// ---------------------------------------------------------------- concepts
// Concrete words a child can picture. The emoji is the meaning shown on the
// question card, so each one has to be unambiguous on its own.
const WORDS = [
    ['water', '💧'], ['fire', '🔥'], ['sun', '☀️'], ['moon', '🌙'], ['star', '⭐'], ['cloud', '☁️'],
    ['rain', '🌧️'], ['rainbow', '🌈'], ['snow', '❄️'], ['ice', '🧊'], ['fog', '🌫️'], ['thunder', '⚡'], ['wind', '🌬️'],
    ['mountain', '⛰️'], ['island', '🏝️'], ['sea', '🌊'], ['stone', '🪨'], ['sand', '🏖️'],
    ['tree', '🌳'], ['leaf', '🍃'], ['flower', '🌷'], ['sunflower', '🌻'],
    ['dog', '🐶'], ['cat', '🐱'], ['horse', '🐴'], ['bear', '🐻'], ['lion', '🦁'], ['camel', '🐫'],
    ['elephant', '🐘'], ['monkey', '🐵'], ['bat', '🦇'], ['whale', '🐋'], ['bird', '🐦'],
    ['egg', '🥚'], ['fish', '🐟'], ['snake', '🐍'], ['spider', '🕷️'], ['butterfly', '🦋'],
    ['ladybird', '🐞'], ['octopus', '🐙'], ['dragon', '🐉'],
    ['eye', '👁️'], ['ear', '👂'], ['nose', '👃'], ['mouth', '👄'], ['tooth', '🦷'], ['tongue', '👅'],
    ['hand', '✋'], ['foot', '🦶'], ['heart', '❤️'], ['bone', '🦴'],
    ['mother', '👩'], ['father', '👨'], ['child', '🧒'], ['king', '👑'],
    ['milk', '🥛'], ['bread', '🍞'], ['rice', '🍚'], ['meat', '🍖'], ['honey', '🍯'], ['salt', '🧂'],
    ['cheese', '🧀'], ['tomato', '🍅'], ['potato', '🥔'], ['orange', '🍊'], ['maize', '🌽'],
    ['tea', '🍵'], ['book', '📖'], ['house', '🏠'], ['window', '🪟'], ['money', '💰'], ['mirror', '🪞'],
    ['airplane', '✈️'], ['bicycle', '🚲'], ['newspaper', '📰'],
    ['one', '1️⃣'], ['two', '2️⃣'], ['three', '3️⃣'], ['four', '4️⃣'], ['five', '5️⃣'],
    ['red', '🔴'], ['blue', '🔵'], ['green', '🟢'], ['yellow', '🟡'], ['black', '⚫'], ['white', '⚪'],
    ['cold', '🥶'], ['sleep', '😴'], ['eat', '😋'], ['swim', '🏊'], ['love', '💕'], ['laugh', '😆'], ['hello', '👋'],
    ['thanks', '🙏'], ['night', '🌃'],
];
// The site's 19 UI languages. data.js carries English names and labels only;
// each UI gets polyglot/i18n/<ui>.js (its strings from polyglot/i18n_src/<ui>.json,
// plus language names and word labels), loaded by the game for that UI alone.
const UIS = ['ja', 'ko', 'zh', 'yue', 'vi', 'th', 'id', 'hi', 'en', 'de', 'fr', 'it', 'es', 'pt', 'ru', 'uk', 'ar', 'he', 'sw'];
const MIN_CELLS = 30;      // a language needs this many of the words above
const MIN_SPEAKERS = 50e3; // small languages wait: the pool is big enough without them
const MAX_LANGS = 360;

// ---------------------------------------------------------------- load
const ctx = { console };
vm.createContext(ctx);
vm.runInContext('var window=this;\n' + read('wordmap_data.js') +
    '\nthis.__LD=LANG_DATA; this.__EX=EXCLUDED_CODES; this.__HD=(typeof HIST_DESCENDANT!=="undefined")?HIST_DESCENDANT:{};', ctx);
vm.runInContext(read('wordmap_meta_lite.js'), ctx);
vm.runInContext('var WORDS={};', ctx);
for (const [id] of WORDS) vm.runInContext(read('words/' + id + '.js'), ctx);
vm.runInContext(read('lang_names.js') + '\nthis.__LN=LANG_NAMES;', ctx);
vm.runInContext(read('word_labels.js'), ctx);
const LD = ctx.__LD, EX = ctx.__EX, HD = ctx.__HD, LN = ctx.__LN, WL = ctx.WORD_LABELS;
const WD = vm.runInContext('WORDS', ctx);

// ---------------------------------------------------------------- helpers
function speakers(m) {
    if (!m) return 0;
    const sc = m.speakerCount;
    if (sc) for (const k of ['l1', 'total', 'rangeMax', 'l1RangeMax']) if (typeof sc[k] === 'number') return sc[k];
    let s = m.speakers;
    if (typeof s !== 'string' || /^\s*extinct\b/i.test(s)) return 0;
    s = s.replace(/(\d),(?=\d{3}(?!\d))/g, '$1');
    const mat = s.match(/(\d+(?:[.,]\d+)?)\s*([KMB])\b/i);
    if (mat) return parseFloat(mat[1].replace(',', '.')) * { K: 1e3, M: 1e6, B: 1e9 }[mat[2].toUpperCase()];
    const bare = s.match(/^\D*(\d{4,})/);
    return bare ? parseInt(bare[1], 10) : 0;
}

// Script of a string, by code point. Only scripts a current phone draws
// without a web font are listed; anything else returns null.
const SCRIPTS = [
    ['Latin', /[A-Za-zÀ-ɏḀ-ỿ]/], ['Cyrillic', /[Ѐ-ӿ]/], ['Greek', /[Ͱ-Ͽ]/],
    ['Armenian', /[԰-֏]/], ['Hebrew', /[֐-׿]/], ['Arabic', /[؀-ۿݐ-ݿ]/],
    ['Thaana', /[ހ-޿]/], ['Devanagari', /[ऀ-ॿ]/], ['Bengali', /[ঀ-৿]/],
    ['Gurmukhi', /[਀-੿]/], ['Gujarati', /[઀-૿]/], ['Odia', /[଀-୿]/],
    ['Tamil', /[஀-௿]/], ['Telugu', /[ఀ-౿]/], ['Kannada', /[ಀ-೿]/],
    ['Malayalam', /[ഀ-ൿ]/], ['Sinhala', /[඀-෿]/], ['Thai', /[฀-๿]/],
    ['Lao', /[຀-໿]/], ['Tibetan', /[ༀ-࿿]/], ['Myanmar', /[က-႟]/],
    ['Georgian', /[Ⴀ-ჿ]/], ['Hangul', /[ᄀ-ᇿ가-힯㄰-㆏]/],
    ['Ethiopic', /[ሀ-᎟]/], ['Khmer', /[ក-៿]/],
    ['Kana', /[぀-ヿ]/], ['Han', /[㐀-鿿]/],
];
function scriptOf(s) {
    const counts = {};
    for (const ch of String(s)) {
        if (/[\s\-·'’.,/()0-9]/.test(ch)) continue;
        const hit = SCRIPTS.find(([, re]) => re.test(ch));
        if (!hit) {
            // combining marks belong to their base; anything else is a script we skip
            if (/\p{M}/u.test(ch)) continue;
            return null;
        }
        counts[hit[0]] = (counts[hit[0]] || 0) + 1;
    }
    if (counts.Kana) return 'Japanese';           // kanji + kana is one writing system
    if (counts.Hangul) return 'Hangul';
    const best = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
    return best ? best[0] : null;
}

// Regions from the pin. Fuzzy at the edges, which is fine: it only orders
// the introductions, it never marks an answer right or wrong.
function regionOf(lat, lng) {
    if (lng < -140 && lat < 30) return 'se';                 // Hawaii, Polynesia: with the Pacific
    if (lng < -30) return 'americas';
    if ((lng >= 112 && lat < -10.5) || lng >= 140 || (lng >= 130 && lat < 0)) return 'se';   // Oceania
    if (lng >= -30 && lng < 28 && lat >= 37) return 'europe';
    if (lng >= 28 && lng < 60 && lat >= 45) return 'europe'; // Ukraine, Russia, Volga
    if (lng >= -20 && lng < 52 && lat < 37 && !(lng >= 32 && lat >= 12.5)) return 'africa';
    if (lng < 60) return 'mideast';
    if (lng >= 85 && lat >= 28.5) return 'east';             // Tibet
    if (lng < 93 && lat > 4 && lat < 36) return 'south';     // incl. Pakistan, Bangladesh, Assam, Nepal
    if (lng < 90 && lat >= 36 && lat < 56) return 'mideast'; // Central Asia
    if (lng >= 92 && lat < 21.5) return 'se';
    if (lng >= 92 && lng < 102 && lat < 28.5) return 'se';   // Myanmar
    return 'east';
}

// The family strings vary in depth ("Bantu", "Atlantic-Congo (Bantu, Nguni)",
// "Niger-Congo"), so both levels are read off the whole string by keyword.
const BRANCHES = ['Germanic', 'Romance', 'Slavic', 'Baltic', 'Celtic', 'Indo-Aryan', 'Iranian', 'Hellenic|Greek',
    'Armenian', 'Albanian', 'Semitic', 'Cushitic', 'Berber', 'Chadic', 'Omotic', 'Bantu', 'Mande', 'Kwa', 'Gur',
    'Volta-Niger', 'Senegambian|Fula', 'Nilotic', 'Sinitic', 'Bodish|Tibetic', 'Burm|Lolo', 'Karenic', 'Bodo-Garo',
    'Tai', 'Munda', 'Khmer', 'Vietic', 'Palaungic', 'Philippine|Visayan', 'Malayic', 'Sulawesi', 'Oceanic|Polynesian',
    'Oghuz', 'Kipchak|Karluk', 'Dravidian', 'Uralic', 'Quech', 'Mayan', 'Tupi', 'Aymar', 'Mongolic', 'Kartvelian',
    'Caucasian', 'Japonic', 'Koreanic', 'Hmong', 'creole'];
const FAMILIES = [
    ['Indo-European', /Indo-European|Germanic|Romance|Slavic|Baltic|Celtic|Indo-Aryan|Iranian|Hellenic|Greek|Armenian|Albanian/i],
    ['Afro-Asiatic', /Afro-?Asiatic|Semitic|Cushitic|Berber|Chadic|Omotic/i],
    ['Niger-Congo', /Niger-Congo|Atlantic-Congo|Bantu|Mande|Kwa\b|Gur\b|Volta|Senegambian|Benue/i],
    ['Nilo-Saharan', /Nilo|Nilotic|Saharan/i],
    ['Sino-Tibetan', /Sino|Sinitic|Tibeto|Karenic/i],
    ['Austronesian', /Austronesian|Malayo/i],
    ['Austroasiatic', /Austroasiatic|Munda|Khmer|Vietic/i],
    ['Kra-Dai', /Kra-Dai|Tai-Kadai|\bTai\b/i],
    ['Turkic', /Turkic/i], ['Dravidian', /Dravidian/i], ['Uralic', /Uralic|Finnic|Ugric/i],
    ['Creole', /creole|pidgin/i],
];
function topFamily(f) {
    f = String(f || '').trim();
    const fam = (FAMILIES.find(([, re]) => re.test(f)) || [f.split(/\s*[(,;]/)[0] || '?'])[0];
    const br = BRANCHES.find(b => new RegExp(b, 'i').test(f));
    return [fam, br ? br.split('|')[0] : fam];
}

// ---------------------------------------------------------------- pick languages
const isHistorical = (c) => EX.has(c) || Object.prototype.hasOwnProperty.call(HD, c);
const rows = [];
for (const code of Object.keys(LD)) {
    if (code.includes('_') || isHistorical(code)) continue;
    const L = LD[code], m = L.meta || {};
    if (typeof L.lat !== 'number' || typeof L.lng !== 'number') continue;
    if (/constructed|sign language|pidgin/i.test(m.family || '')) continue;
    if (m.period) continue;
    const sp = speakers(m);
    if (sp < MIN_SPEAKERS) continue;
    const cells = [], scr = {};
    let n = 0;
    for (const [id] of WORDS) {
        const c = WD[id] && WD[id].data && WD[id].data[code];
        if (!c || typeof c[0] !== 'string' || typeof c[1] !== 'string') { cells.push(0); continue; }
        let [s, ipa] = c;
        s = s.split(/\s+\/\s+/)[0].trim();          // "A / B": the first everyday word
        ipa = ipa.split(/\s+\/\s+/)[0].trim().replace(/^\/|\/$/g, '');
        if (!s || !ipa || /^[\s—–\-?]*$/.test(s) || /[?]/.test(ipa)) { cells.push(0); continue; }
        const k = scriptOf(s);
        if (!k) { cells.push(0); continue; }
        scr[k] = (scr[k] || 0) + 1;
        cells.push([s, ipa]);
        n++;
    }
    if (n < MIN_CELLS) continue;
    // Japanese words written in kanji alone are still Japanese writing.
    const script = (scr.Japanese || 0) >= 5 ? 'Japanese' : Object.entries(scr).sort((a, b) => b[1] - a[1])[0][0];
    const [fam, sub] = topFamily(m.family);
    const names = {};
    for (const ui of UIS) {
        const v = (LN[ui] && LN[ui][code]) || (ui === 'en' ? L.name : '');
        if (v) names[ui] = v;
    }
    if (!names.en) names.en = L.name || code;
    rows.push({ code, region: regionOf(L.lat, L.lng), fam, sub, script, sp, lat: +L.lat.toFixed(1), lng: +L.lng.toFixed(1), names, native: L.native || '', cells });
}
rows.sort((a, b) => b.sp - a.sp || a.code.localeCompare(b.code));
// World rank by speakers (owner 2026-12-05: "360言語の中で" puzzled players):
// rank among ALL living LangMap languages, not just the ones in the game
// (those with too few words are left out of the game but still count here).
const livingSp = [];
for (const code of Object.keys(LD)) {
    if (code.includes('_') || isHistorical(code)) continue;
    const m = LD[code].meta || {};
    if (/constructed|sign language|pidgin/i.test(m.family || '') || m.period) continue;
    const v = speakers(m); if (v > 0) livingSp.push(v);
}
for (const r of rows) r.wr = 1 + livingSp.filter(v => v > r.sp).length;
rows.length = Math.min(rows.length, MAX_LANGS);

// ---------------------------------------------------------------- land bitmap
const W = 120, H = 60;
const countries = JSON.parse(read('countries_lite.js').trim().replace(/;$/, ''));
const rings = [];
for (const [, polys] of countries) for (const poly of polys) for (const ring of poly) {
    // delta-encoded, ×100: first pair absolute
    const pts = [];
    let x = 0, y = 0;
    for (let i = 0; i + 1 < ring.length; i += 2) { x += ring[i]; y += ring[i + 1]; pts.push([x / 100, y / 100]); }
    if (pts.length > 2) rings.push(pts);
}
function inside(lng, lat) {
    let hit = false;
    for (const pts of rings) {
        for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
            const [xi, yi] = pts[i], [xj, yj] = pts[j];
            if ((yi > lat) !== (yj > lat) && lng < (xj - xi) * (lat - yi) / (yj - yi) + xi) hit = !hit;
        }
        if (hit) return true;
    }
    return false;
}
const land = [];
for (let r = 0; r < H; r++) {
    let row = '';
    const lat = 90 - (r + 0.5) * 180 / H;
    for (let c = 0; c < W; c++) row += inside(-180 + (c + 0.5) * 360 / W, lat) ? '1' : '0';
    land.push(row);
}

// ---------------------------------------------------------------- write
const words = WORDS.map(([id, emoji]) => [id, emoji, { en: ((WL[id] && WL[id].label) || {}).en || id }]);
const langs = rows.map(r => [r.code, r.region, r.fam, r.sub, r.script, Math.round(r.sp), r.lat, r.lng, { en: r.names.en }, r.native, r.cells, r.wr]);
const outputs = {};
outputs[OUT] = '/* polyglot/data.js — GENERATED by tools/build_polyglot_data.js from wordmap_data.js,\n' +
    ' * wordmap_meta_lite.js, words/*.js, lang_names.js and countries_lite.js. Do not edit. */\n' +
    'window.PQ_DATA=' + JSON.stringify({ words, langs, land }) + ';\n';
const missing = [];
for (const ui of UIS) {
    const src = path.join(ROOT, 'polyglot', 'i18n_src', ui + '.json');
    if (!fs.existsSync(src)) { missing.push(ui); continue; }
    const o = JSON.parse(fs.readFileSync(src, 'utf8'));
    o.langs = {};
    for (const r of rows) if (r.names[ui]) o.langs[r.code] = r.names[ui];
    o.words = {};
    for (const [id] of WORDS) { const v = WL[id] && WL[id].label && WL[id].label[ui]; if (v) o.words[id] = v; }
    outputs[path.join(ROOT, 'polyglot', 'i18n', ui + '.js')] = '/* polyglot/i18n/' + ui + '.js — GENERATED by tools/build_polyglot_data.js from\n' +
        ' * polyglot/i18n_src/' + ui + '.json, lang_names.js and word_labels.js. Do not edit. */\n' +
        'window.PQ_I18N=' + JSON.stringify(o) + ';\n';
}
if (missing.length) { console.error('polyglot/i18n_src: missing ' + missing.join(' ')); process.exit(1); }

if (process.argv.includes('--check')) {
    const stale = Object.entries(outputs).filter(([f, t]) => !fs.existsSync(f) || fs.readFileSync(f, 'utf8') !== t).map(([f]) => path.relative(ROOT, f));
    if (stale.length) { console.error('stale: ' + stale.join(' ') + ' — run node tools/build_polyglot_data.js'); process.exit(1); }
    console.log('polyglot data + i18n up to date');
} else {
    for (const [f, t] of Object.entries(outputs)) { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, t); }
    const byR = {};
    for (const r of rows) byR[r.region] = (byR[r.region] || 0) + 1;
    console.log(`polyglot/data.js: ${langs.length} languages, ${words.length} words, ${(outputs[OUT].length / 1024).toFixed(0)} KB`, byR);
    for (const ui of UIS) { const n = rows.filter(r => r.names[ui]).length; if (n < rows.length) console.log(`  ${ui}: ${rows.length - n} language names fall back to English`); }
}
