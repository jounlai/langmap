#!/usr/bin/env node
/*
 * route_lookalike_check.js — catch-all cells that look exactly like a member of a
 * named route of the same word.
 *
 * Owner rule (2026-11-29): when a cell's form plainly continues, or is borrowed
 * from, a word in a named route, the cell goes in that route — not in `plain`
 * ("a word of its own"), `other`, `own` or `unknown`. The owner found Spanish-loan
 * niebe (Ilocano, Kapampangan, Chamorro; their comments even said "Spanish
 * nieve") and Malay-loan salju in `plain` on the snow map, and noted that every
 * review kept finding the same thing. An older rule ("never place a loan on form
 * alone") had left about 5,500 look-alikes in catch-alls.
 *
 * Basis for routing a look-alike (any one): the cell comment names the etymon or
 * donor; the language is in the route's family and the form is a regular reflex;
 * the language is in known contact with a donor in the route and it is the same
 * word; or Wiktionary says so. Chance resemblance (unrelated languages, nursery
 * words, short forms) stays where it is, and is accepted into the lock.
 *
 * This guard looks only at EXACT matches (case-, space- and hyphen-folded), which
 * is the signature of a new cell added without a route. Accepted exceptions
 * (reviewed chance resemblances) are frozen in route_lookalike.lock.json, so
 * --check reports only what is new.
 *
 * Usage:
 *   node tools/route_lookalike_check.js            # full report
 *   node tools/route_lookalike_check.js --check    # "violations: N" (new only)
 *   node tools/route_lookalike_check.js --update   # accept the current set
 */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const LOCK = path.join(__dirname, 'route_lookalike.lock.json');

global.window = global;
global.WORDS = {};
for (const f of fs.readdirSync(path.join(ROOT, 'words')).filter(f => f.endsWith('.js'))) {
    // eslint-disable-next-line no-eval
    eval(fs.readFileSync(path.join(ROOT, 'words', f), 'utf8'));
}

const CATCH = new Set(['plain', 'other', 'own', 'unknown']);
// Words whose catch-all route carries a meaning of its own (see memory notes:
// olderbrother `plain` = "no separate older-brother word"; grandmother
// `unknown` = "split or one not yet sourced").
const SKIP_WORDS = new Set(['olderbrother', 'grandmother']);
const norm = s => String(s || '').toLowerCase().normalize('NFC').replace(/[\s\-‐'’ʼ·]/g, '');
const surf = d => !d ? null : Array.isArray(d) ? d[0] : (d.form || null);

const found = [];
for (const w of Object.keys(WORDS).sort()) {
    const o = WORDS[w];
    if (SKIP_WORDS.has(w) || !o || !o.routes || !o.family || !o.data) continue;
    const byForm = new Map();
    for (const [c, r] of Object.entries(o.family)) {
        if (CATCH.has(r) || !o.routes[r]) continue;
        const s = surf(o.data[c]);
        if (!s) continue;
        const n = norm(s.split(' / ')[0]);
        if ([...n].length < 3) continue;
        if (!byForm.has(n)) byForm.set(n, new Set());
        byForm.get(n).add(r);
    }
    for (const [c, r] of Object.entries(o.family)) {
        if (!CATCH.has(r)) continue;
        const s = surf(o.data[c]);
        if (!s) continue;
        const n = norm(s.split(' / ')[0]);
        if (byForm.has(n)) found.push(`${w}|${c}|${n}|${[...byForm.get(n)].sort().join(',')}`);
    }
}

const mode = process.argv[2] || '';
if (mode === '--update') {
    fs.writeFileSync(LOCK, JSON.stringify(found, null, 0).replace(/","/g, '",\n"') + '\n');
    console.log(`accepted ${found.length} look-alike cells`);
    process.exit(0);
}
const lock = fs.existsSync(LOCK) ? new Set(JSON.parse(fs.readFileSync(LOCK, 'utf8'))) : new Set();
const now = new Set(found);
const fresh = found.filter(k => !lock.has(k));
const stale = [...lock].filter(k => !now.has(k));
if (mode === '--check') {
    for (const k of fresh.slice(0, 20)) console.log('  NEW ' + k);
    console.log(`violations: ${fresh.length}`);
    console.log(`stale: ${stale.length}`);
    process.exit(0);
}
for (const k of found) console.log((lock.has(k) ? '  ' : '* ') + k);
console.log(`${found.length} look-alikes, ${fresh.length} new`);
