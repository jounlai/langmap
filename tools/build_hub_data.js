#!/usr/bin/env node
/*
 * build_hub_data.js — data for the top page (index.html).
 *
 * The top page became a hub on 2026-12-01: the owner asked for a lively front
 * page in the spirit of emojiall.com, with the word-order map moved to its own
 * file (ordermap.html). The hub must stay light, so it never loads the maps'
 * data; this script distils what it shows into hub_data.js:
 *
 *   counts    numbers on the map cards, read from the data itself
 *   cats      word categories (19 UI labels) with their words
 *   words     id -> emoji + 19 UI labels
 *   trivia    every article: id, map, icon, 19 UI titles
 *   han       the Han Map character list (character of the day)
 *   news      the latest changelog entries (English, as the changelog is)
 *
 * Regenerate after adding words, articles or changelog entries:
 *   node tools/build_hub_data.js          write hub_data.js
 *   node tools/build_hub_data.js --check  exit 1 if hub_data.js is stale
 */
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..');
const OUT = path.join(R, 'hub_data.js');
const UI = ['ja', 'ko', 'zh', 'yue', 'vi', 'th', 'id', 'hi', 'en', 'de', 'fr', 'it', 'es', 'pt', 'ru', 'uk', 'ar', 'he', 'sw'];

function loadGlobals(file, names) {
    const src = fs.readFileSync(path.join(R, file), 'utf8');
    const win = {};
    // eslint-disable-next-line no-new-func
    const f = new Function('window', 'document', src + ';return {' + names.map(n => `${n}: typeof ${n} !== 'undefined' ? ${n} : window.${n}`).join(',') + '};');
    return f(win, {});
}
const pick = (obj) => { const o = {}; for (const k of UI) if (obj && obj[k]) o[k] = obj[k]; return o; };

// --- words + categories -----------------------------------------------------
const { WORD_CATEGORIES } = loadGlobals('word_manifest.js', ['WORD_CATEGORIES']);
const { WORD_LABELS } = loadGlobals('word_labels.js', ['WORD_LABELS']);
// Words whose file has no `emoji:` get one here, for the hub tiles only.
const EMOJI_FALLBACK = {
    atsign: '＠', blood: '🩸', book: '📖', cat: '🐈', chocolate: '🍫', computer: '💻', cuckoo: '🐦',
    dog: '🐕', dopamine: '🧪', drink: '🥤', eat: '🍽️', eye: '👁️', father: '👨', fire: '🔥', fish: '🐟',
    good: '👍', green: '🟩', hand: '✋', head: '🗣️', heart: '❤️', hello: '👋', horse: '🐎', house: '🏠',
    i: '🙋', love: '💕', moon: '🌙', mother: '👩', mountain: '⛰️', mouth: '👄', name: '🏷️', night: '🌃',
    one: '1️⃣', person: '🧍', red: '🟥', rice: '🍚', sea: '🌊', silk: '🧵', star: '⭐', sun: '☀️',
    sushi: '🍣', thanks: '🙏', three: '3️⃣', tongue: '👅', tooth: '🦷', tree: '🌳', two: '2️⃣',
    water: '💧', wifi: '📶', woof: '🐶', you: '🫵',
};
const words = {};
for (const f of fs.readdirSync(path.join(R, 'words')).filter(f => f.endsWith('.js'))) {
    const id = f.slice(0, -3);
    const head = fs.readFileSync(path.join(R, 'words', f), 'utf8');
    const m = /^  emoji:\s*"([^"]+)"/m.exec(head);
    const lab = WORD_LABELS[id] && WORD_LABELS[id].label;
    if (!lab) continue;
    words[id] = { e: (m && m[1]) || EMOJI_FALLBACK[id] || '🔤', l: pick(lab) };
}
const cats = WORD_CATEGORIES.map(c => ({ k: c.key, l: pick(c.label), w: c.words.filter(w => words[w]) }));

// --- counts -------------------------------------------------------------------
const { HAN_LIST, HAN_LANGS, HAN_DATA, HAN_GLOSS_I18N } = loadGlobals('hanmap_data.js', ['HAN_LIST', 'HAN_LANGS', 'HAN_DATA', 'HAN_GLOSS_I18N']);
const { NM_NAME_ORDER } = loadGlobals('namemap_data.js', ['NM_NAME_ORDER']);
const orderTitle = /<title>[^<]*?(\d[\d,]*) Languages/.exec(fs.readFileSync(path.join(R, 'ordermap.html'), 'utf8'));
const counts = {
    wmLangs: fs.readdirSync(path.join(R, 'lang_words')).filter(f => f.endsWith('.js')).length,
    wmWords: Object.keys(words).length,
    hmChars: HAN_LIST.length,
    hmLangs: HAN_LANGS.length,
    nmNames: NM_NAME_ORDER.length,
    woLangs: orderTitle ? Number(orderTitle[1].replace(/,/g, '')) : 0,
};

// --- trivia ---------------------------------------------------------------------
const T = JSON.parse(fs.readFileSync(path.join(R, 'data', 'trivia_seo.json'), 'utf8'));
const trivia = T.articles.map(a => {
    const t = {};
    for (const k of UI) if (a.i18n && a.i18n[k] && a.i18n[k].title) t[k] = a.i18n[k].title;
    return { id: a.id, m: a.map, i: a.icon || '📖', t };
}).filter(a => a.t.en);

// --- changelog ------------------------------------------------------------------
const cl = fs.readFileSync(path.join(R, 'changelog.html'), 'utf8');
const news = [];
for (const m of cl.matchAll(/<div class="date">(\d{4}-\d{2}-\d{2}) — ([^<]+)<\/div>/g)) {
    news.push({ d: m[1], t: m[2].replace(/&amp;/g, '&').replace(/&quot;/g, '"').trim() });
    if (news.length >= 6) break;
}

const core = {
    counts,
    cats: cats.map(c => ({ k: c.k, w: c.w })),
    words: Object.fromEntries(Object.entries(words).map(([id, v]) => [id, v.e])),
    trivia: trivia.map(a => ({ id: a.id, m: a.m, i: a.i })),
    han: HAN_LIST.map(h => (typeof h === 'string' ? h : h.char || h.c || h.id)).filter(Boolean),
    // English gloss of each character (the Han Map's own), shown under the character of the day.
    hanGloss: Object.fromEntries(HAN_LIST.map(ch => [ch, (HAN_DATA[ch] && HAN_DATA[ch].en && HAN_DATA[ch].en.gloss) || ''])),
    news,
};
// Text goes in one small file per UI language (hub_i18n/<ui>.js), so the page
// loads its own language only; a missing string falls back to English there.
const outputs = {};
for (const ui of UI) {
    const pickL = o => (o && (o[ui] || o.en)) || '';
    const t = {
        cats: Object.fromEntries(cats.map(c => [c.k, pickL(c.l)])),
        words: Object.fromEntries(Object.entries(words).map(([id, v]) => [id, pickL(v.l)])),
        trivia: Object.fromEntries(trivia.map(a => [a.id, pickL(a.t)])),
        // Meaning of each Han character in this UI language (English stays in hub_data.js hanGloss).
        han: ui === 'en' ? {} : Object.fromEntries(core.han.map(ch => [ch, (HAN_GLOSS_I18N && HAN_GLOSS_I18N[ch] && HAN_GLOSS_I18N[ch][ui]) || '']).filter(e => e[1])),
    };
    outputs[path.join(R, 'hub_i18n', ui + '.js')] = '/* hub_i18n/' + ui + '.js — GENERATED by tools/build_hub_data.js. Do not edit. */\nwindow.HUB_I18N = ' + JSON.stringify(t) + ';\n';
}

// hub.js asks for hub_i18n/<ui>.js?v=<this>, a hash of all the text files, so
// a rebuilt file is never served from a stale cache.
core.i18nV = require('crypto').createHash('sha1').update(Object.values(outputs).join('')).digest('hex').slice(0, 10);
outputs[OUT] = '/* hub_data.js — GENERATED by tools/build_hub_data.js. Do not edit. */\nwindow.HUB_DATA = ' + JSON.stringify(core) + ';\n';

if (process.argv.includes('--check')) {
    let stale = 0;
    for (const [f, body] of Object.entries(outputs)) if (!fs.existsSync(f) || fs.readFileSync(f, 'utf8') !== body) { stale++; console.log('  stale ' + path.relative(R, f)); }
    console.log(stale ? 'hub data is stale: run node tools/build_hub_data.js' : 'hub data is fresh');
    console.log(`stale: ${stale}`);
    process.exit(0);
}
fs.mkdirSync(path.join(R, 'hub_i18n'), { recursive: true });
for (const [f, body] of Object.entries(outputs)) fs.writeFileSync(f, body);
console.log(`hub_data.js: ${Object.keys(words).length} words, ${cats.length} categories, ${trivia.length} articles, ${core.han.length} characters, ${news.length} news; core ${(outputs[OUT].length / 1024).toFixed(0)} KB, ja ${(outputs[path.join(R, 'hub_i18n', 'ja.js')].length / 1024).toFixed(0)} KB`);
