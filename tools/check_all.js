#!/usr/bin/env node
/*
 * check_all.js — run every deterministic HanMap data guard and report a summary.
 * Exit code 1 if any actionable check is non-zero (CI-friendly).
 * Run: node tools/check_all.js
 */
const cp = require('child_process'), path = require('path'), fs = require('fs');
const run = f => cp.execSync(`node ${path.join(__dirname, f)}`, { encoding: 'utf8' });
// validate_wordmap_data.js lives at the repo root and exits 1 when it has
// errors, so capture its output instead of letting execSync throw.
// WM_VALIDATE_STRICT=1 mirrors CI: it promotes [#19] cache-buster drift from a
// warning to an error. Without it the hook is laxer than the pipeline and lets
// a stale ?v=N through, which is exactly how one shipped.
// `expect` is a marker the tool always prints when it ran to completion. Under
// memory pressure a child can be OOM-killed part-way, and then execSync throws,
// the catch returns a TRUNCATED transcript, and the count regex finds nothing —
// which surfaced as `FAIL wordmap_data validator NaN` on a tree whose validator
// passes every time it is run by hand. That reads like a data error and is not
// one. Retrying once distinguishes "the tool says N" from "the tool died", and
// the message says which.
const runRoot = (f, env, expect) => {
    const opts = { encoding: 'utf8', env: { ...process.env, ...env } };
    const once = () => {
        try { return cp.execSync(`node ${path.join(__dirname, '..', f)} 2>&1`, opts); }
        catch (e) { return String(e.stdout || '') + String(e.stderr || ''); }
    };
    let out = once();
    if (expect && !expect.test(out)) out = once();
    return out;
};

const num = (s, re) => { const m = s.match(re); return m ? parseInt(m[1], 10) : NaN; };
let fail = 0;
const line = (name, n, note) => { const ok = n === 0; if (!ok) fail++; console.log(`  ${ok ? 'PASS' : 'FAIL'}  ${name.padEnd(34)} ${n}${note ? '  (' + note + ')' : ''}`); };

console.log('LangMap project — deterministic data guards (HanMap + LangMap + WordMap)\n');

let s = run('tone_category_check.js');
line('tone-category consistency', num(s, /candidates: (\d+)/));

s = run('surface_ipa_check.js');
line('field integrity (no leaks)', num(s, /CHECK A[^\n]*?: (\d+)/));
line('surface↔IPA tone agreement', num(s, /CHECK B[^\n]*?: (\d+)/));
line('phonotactic legality', num(s, /CHECK C[^\n]*?: (\d+)/));

s = run('affricate_tie_check.js');
line('affricate tie-bar (bare convention)', num(s, /affricate tie-bars: (\d+)/));

// Tone-notation gate for the cuckoo partial word: no superscript-digit tones,
// no Latin acute/grave tones where Chao letters are required, no tie-bars, and
// no tonal-language cell left without a tone. --check scrapes the count.
s = run('cuckoo_ipa_lint.js --check');
line('cuckoo IPA tone notation', num(s, /violations: (\d+)/));

s = run('variant_integrity_check.js');
// actionable = COLLISION + DUP_LABEL + EMPTY_PROMOTE + EMPTY_MERGE (LONE_REDUNDANT/EMPTY_LABEL are informational)
const act = ['COLLISION', 'DUP_LABEL', 'EMPTY_PROMOTE', 'EMPTY_MERGE'].reduce((a, k) => a + (num(s, new RegExp(k + ': (\\d+)')) || 0), 0);
const info = (num(s, /LONE_REDUNDANT: (\d+)/) || 0) + (num(s, /EMPTY_LABEL: (\d+)/) || 0);
line('variant structural integrity', act, `${info} informational`);

s = run('native_script_check.js');
line('native script block', num(s, /CHECK A[^\n]*?: (\d+)/));
line('kana↔romaji skeleton', num(s, /CHECK B[^\n]*?: (\d+)/));

s = run('langmap_role_check.js');
line('LangMap role integrity', num(s, /actionable: (\d+)/), `${num(s, /UNUSED_ROLE[^\n]*?: (\d+)/)} informational`);

s = run('wordmap_check.js');
line('WordMap integrity', num(s, /actionable: (\d+)/));

s = run('speakers_format_check.js');
line('speaker-count house style', num(s, /non-conforming: (\d+)/));

// Anyone thanked in a changelog entry must also be in the Contributors list at
// the bottom of changelog.html. Crediting inline and forgetting the roll-up is
// easy to do and invisible until someone notices they were left out.
s = run('contributors_check.js');
line('changelog contributors listed', num(s, /missing: (\d+)/));

s = run('font_coverage_check.js');
line('webfont coverage (astral scripts)', num(s, /scripts without a font: (\d+)/));

// The opposite failure, and the quieter one: a subset that claims a character
// device fonts already have. It sits ahead of Noto Serif, so it wins, and one
// character silently changes typeface. The owner spotted 猫 doing it.
s = run('font_range_overreach_check.js');
line('subset claims only rare glyphs', num(s, /overreaching: (\d+)/));

// font_coverage_check audits wordmap.html only; the Han Map loads its own
// subsets, and 中's 𡧲 giữa was tofu there with nothing to say so.
s = run('hanmap_glyph_served_check.js');
line('Han Map rare glyphs served', num(s, /unserved: (\d+)/));

// Every Han Map row must be reachable from the language filter (za_sd was not, 2026-10-06).
s = run('hanmap_group_coverage_check.js --check');
line('Han Map rows in a filter group', num(s, /violations: (\d+)/));

// Time Map's Tibetan is a hand-cut subset; a new sign would break its stack.
s = run('timemap_tibetan_subset_check.js');
line('Time Map Tibetan subset covers text', num(s, /problems: (\d+)/));

// Name / Time Map CJK fonts are per-page subsets: a new character in the names,
// calendars or their translations needs tools/build_cjk_page_subsets.py (r22).
try { s = cp.execSync(`python3 ${path.join(__dirname, 'build_cjk_page_subsets.py')} --check`, { encoding: 'utf8' }); }
catch (e) { s = String(e.stdout || ''); }
line('Name/Time Map CJK subsets fresh', num(s, /stale: (\d+)/));

// Han Map / Word Map readings' Latin/IPA fonts: a new character in the data
// needs tools/build_ipa_fonts.py, or its clusters fall back down the stack (r22, r24).
try { s = cp.execSync(`python3 ${path.join(__dirname, 'build_ipa_fonts.py')} --check`, { encoding: 'utf8' }); }
catch (e) { s = String(e.stdout || ''); }
line('Han/Word Map IPA fonts cover readings', num(s, /stale: (\d+)/));

// The Word Order sentence validator CI runs (validate_data.py). Not wired in
// before 2026-11-17, so removing sentences from the ancient rows passed here and
// failed on GitHub.
try { s = cp.execSync(`python3 ${path.join(__dirname, '..', 'validate_data.py')}`, { encoding: 'utf8', cwd: path.join(__dirname, '..') }); }
catch (e) { s = String(e.stdout || '') + '\nTotal: x sentences, 1 errors'; }
line('Word Order sentence validator', num(s, /Total: \S+ sentences, (\d+) errors/));

s = run('korean_hist_font_check.js');
line('Old Hangul font coverage', num(s, /problems: (\d+)/));

// The SSR trivia pages inline these; a new "pan to here" control with no
// pre-rendered map silently falls back to a bare link.
s = run('build_seo_minimaps.js --check');
line('trivia locator maps fresh', num(s, /stale: (\d+)/));

// NOTE: tools/script_family_check.js (surface writing system vs the rest of the
// corpus) is deliberately NOT wired in yet — it still reports real deviations
// (cuckoo haj/kry, ear otk/rhg, i kho/khb, tea kaa, orange mn_cn, rain pi_edu)
// whose native-script forms need researching. Wire it in as a blocking guard
// once those are fixed.
//
// Its unanimity rule (`refShare < 1`) is self-silencing: once a code has TWO
// romanized cells it is exempt from the check forever, so the languages
// furthest from their own script are the ones it stops watching. That is how
// akk/egy/sux/hit/pal each accumulated four Latin cells behind a comment
// claiming akk was "100% cuneiform". Tighten the rule before wiring it in.

// Chao tone letters (˥˦˧˨˩) belong in IPA, never in a surface/orthography.
// Ersu was writing them into the headword (sun "ȵo˥ma˥").
s = run('surface_tone_check.js --check');
line('no Chao tone in surface', num(s, /violations: (\d+)/));

// A declared Han Map lect must not be a copy of its group's parent row. Every
// genuinely researched sub-dialect sits 0–69% identical to its parent; six rows
// sit at 95–100% because they were declared but never separately sourced. Those
// six are listed as debt inside the tool (green, but visible); a SEVENTH copy
// appearing is a violation.
// Tone is written with Chao letters, never digits — the digits belong to a
// romanization, which is what the surface field is for. cjy_xz and atb each
// wrote BOTH inside one row (bird niau˥˧ vs cat miau⁵³), 40 cells (review 458).
// /sitemap-seo.xml was at 94.9% of the 50MB limit (review 460) — over it, search
// engines reject the WHOLE file rather than the excess, so every SSR page loses
// its entry at once. 2026-09-04 it became a sitemap index over 250-page parts,
// so growth adds parts instead of bytes; the guard now checks every part, and
// that the index lists exactly the parts that exist.
// Eager first-paint weight per page, ratcheted. hanmap.html was 1,988 KB gz,
// 943 KB of it hanmap_trivia.js in front of the map — 2026-09-04 that file is
// injected on demand the way wordmap.html has always done it, and the page is
// 1,052 KB. The lock came down with it; the guard stops it growing back.
// The CARTO free tier is granted in exchange for keeping the CARTO AND
// OpenStreetMap credit visible. The default `flat` layer on both map pages
// credited only CARTO (owner 2026-08-27).
// The pin is the most visible claim the atlas makes and nothing checked it.
// Real point-in-polygon against countries.geojson; four rows stood in a country
// their own meta.description named but meta.countries omitted (review 466).
// meta.sources is where the atlas shows its work. Three rows cited a Glottolog
// page for a different language — glottocodes collide on the first four letters
// of a name, so a guessed code lands on a neighbour (review 467).
// meta.script is shown to the reader and read by nothing else, so a wrong value
// is invisible to every other guard. Four Chinese dialect rows declared "Latin"
// while writing Han (review 468); review 432 had fixed four siblings already.
// Nine languages exist twice under different codes because the three maps grew
// separate conventions for reconstructed languages; 35 of their names had
// diverged, so one language read two ways depending on the map (review 469).
// codeType / languageKind / dataStatus / varietyRole / period describe one
// language from different angles; a row can satisfy each separately while
// contradicting itself. These held by discipline until now (review 470).
s = run('meta_invariant_check.js --check');
line('meta fields agree', num(s, /violations: (\d+)/));

s = run('paired_code_name_check.js --check');
line('paired codes name alike', num(s, /violations: (\d+)/),
    (s.match(/note: (\d+) pair/) || [])[1] ? ((s.match(/note: (\d+) pair/))[1] + ' ISO aliases') : '');

// Two languages may not share one description. meta_desc/txg.js was a
// byte-for-byte copy of meta_desc/p_jpk.js, so the Tangut pin displayed an
// essay on Proto-Japonic-Koreanic; every other guard on these files checks a
// description against ITSELF, and a copied body passes all of them.
s = run('description_duplicate_check.js --check');
line('no two rows share a description', num(s, /violations: (\d+)/));

// zh is written simplified and yue traditional. zh_script_convention.js has
// enforced that for the WORD data for a long time; nothing checked the language
// NAMES, and four yue names were simplified while nine zh names were
// traditional. Owner: 「粤語の名称が簡体字になってる」.
s = run('lang_name_script_check.js --check');
line('zh/yue names in their own script', num(s, /violations: (\d+)/));

// A localized name starts with a capital in every cased UI — the file's own
// convention in ~1,100 of its ~1,150 names. This guard had existed unwired,
// failing at 53, since before the rename.
s = run('lang_name_case_check.js --check');
line('language names capitalised', num(s, /violations: (\d+)/));

// No dictionary stress mark (combining acute U+0301) inside a name: three
// Ukrainian names printed "Нанкі́нський" on the map (rally r37 a4#1).
s = run('lang_name_accent_check.js --check');
line('no stress marks in names', num(s, /violations: (\d+)/));

// Two different languages may not print the same label. Derived, not listed:
// codes that legitimately share a name share their ENGLISH name, so the nine
// twin-coded languages are exempt automatically. The three that cannot be
// fixed by naming — the UI has no name for one of the two — are named in the
// guard's UNNAMEABLE map with the reason, and go stale on their own.
s = run('lang_name_collision_check.js --check');
{
  const listed = num(s, /listed unnameable: (\d+)/);
  line('one label, two languages', num(s, /violations: (\d+)/),
      listed ? `${listed} listed unnameable` : '');
}

// The nickname layer (lang_nicknames.js) is opt-in on the map and DEFAULT on
// the goods hand-off, so an entry here can end up printed on a shirt. Every
// nickname must be a name people really use, be unambiguous among 1,187 pins,
// and carry a source in docs/lang-nickname-sources.md.
s = run('lang_nickname_check.js --check');
line('nicknames sourced and unique', num(s, /violations: (\d+)/));

s = run('script_declaration_check.js --check');
line('script declared matches data', num(s, /violations: (\d+)/),
    (s.match(/debt: (\d+)/) || [])[1] ? ((s.match(/debt: (\d+)/))[1] + ' overstated') : '');

// The Script filter chip reads meta.scriptTags; it must name the script the
// map shows and no script the row's meta gives no basis for (Kusunda sat
// under Brahmic while unwritten and romanized, owner 2026-11-27).
s = run('script_filter_tags_check.js --check');
line('script filter matches the map', num(s, /violations: (\d+)/));

s = run('source_link_check.js --check');
line('citations point at the row', num(s, /violations: (\d+)/),
    (s.match(/debt: (\d+)/) || [])[1] ? ((s.match(/debt: (\d+)/))[1] + ' rows with no sources') : '');

s = run('coord_country_check.js --check');
line('pin inside a declared country', num(s, /violations: (\d+)/),
    (s.match(/boundary: (\d+)/) || [])[1] ? ((s.match(/boundary: (\d+)/))[1] + ' basemap boundary') : '');

s = run('map_attribution_check.js --check');
line('map attribution complete', num(s, /violations: (\d+)/));

s = run('page_weight_check.js --check');
line('page weight ratchet', num(s, /violations: (\d+)/),
    (s.match(/heaviest: ([^\n]+)/) || [])[1] || '');

// Every root .html is a public URL. It must be in sitemap.xml or say noindex —
// _buildertest.html and _cardtest.html were neither, and each pulls
// wordmap_meta.js (7 MB gz) to render a test canvas (review 464).
s = run('page_indexability_check.js --check');
line('root pages indexable or noindex', num(s, /violations: (\d+)/));

// A screen-reader user navigates by headings. tree.html and poster.html had
// none at all — not one h1..h6 — and wordmap/hanmap jumped h1 to h3 (review
// 461). The h1 on the map pages is visually hidden on purpose: a full-bleed map
// has nowhere to print a title, and a hidden h1 is a normal way to name a page.
s = run('heading_order_check.js --check');
line('page headings', num(s, /heading problems: (\d+)/));

s = run('sitemap_size_check.js --check');
line('sitemap within limits', num(s, /violations: (\d+)/),
    (s.split('\n').find((l) => / parts, /.test(l)) || '').trim());

// Chao letters spell a contour; the same level three times is a half-finished
// edit. bca wrote ˨˨˨ on all nine of its entering-tone cells (review 463).
// A tone digit on the surface and the Chao value in the IPA are two statements
// about one tone, so a row defines its own digit→value map. bca 七 broke its
// row's map and 44 other guards had passed it (review 465).
s = run('tone_digit_map_check.js --check');
line('tone-digit map per row', num(s, /violations: (\d+)/),
    (s.match(/debt: (\d+)/) || [])[1] ? ((s.match(/debt: (\d+)/))[1] + ' unsettled') : '');

// That guard catches a row that contradicts ITSELF. A row generated from a
// table that is simply wrong is perfectly self-consistent, so it has to be
// regenerated from the spelling instead — see the guard's own header, and the
// za row it was written for.
s = run('zhuang_ipa_check.js');
line('Zhuang IPA matches its spelling', num(s, /wrong: (\d+)/));

// Han Map row notes become the ja/zh/yue meta descriptions; a space between
// two CJK words there ("の 揚州 字表") is word salad in the snippet (r36 a2).
s = run('cjk_note_spacing_check.js');
line('no CJK word spaces in Han notes', num(s, /violations: (\d+)/));

s = run('chao_repeat_check.js --check');
line('no repeated Chao level', num(s, /violations: (\d+)/));

s = run('ipa_digit_check.js --check');
line('no digit tone in IPA', num(s, /violations: (\d+)/));

s = run('hanmap_dup_row_check.js --check');
line('no copied Han Map row', num(s, /violations: (\d+)/),
    (s.match(/debt: (\d+)/) || [])[1] ? (s.match(/debt: (\d+)/)[1] + ' known undifferentiated') : '');

// A language that is fully extinct (no living speakers) AND carries a
// meta.period belongs on the historical map, not shown as a modern language.
// Mochica (omc) slipped through as modern despite 0 speakers + a period
// (owner 2026-07-21). Guards the LIVING_FRAGMENTARY_CODES / HIST_DESCENDANT split.
s = run('extinct_classification_check.js');
line('extinct-as-modern classification', num(s, /extinct-as-modern: (\d+)/));

// The sibling of the check above, from the other side: a row whose vitality
// fields contradict each other. Jiamao carried l1:3000 with
// speakerCount.vitality 'extinct' and a note reading "severely endangered" —
// nothing rendered wrong, so nothing flagged it. meta-vs-count disagreements
// are reported but not blocking; review 430 made meta.vitality a deliberate
// override in some rows.
s = run('vitality_consistency_check.js --check');
line('vitality field contradictions', num(s, /vitality contradictions: (\d+)/),
     `${num(s, /informational\): (\d+)/)} meta-vs-count informational`);

// The third sibling: a meta field nothing reads. `extinct` was a boolean four
// rows carried beside vitality — and on bzg and osc *instead* of it, so the
// unread field said extinct while the read one said nothing. extinctionDate
// and lastSpeaker existed on uby alone and duplicated its own description.
// All three are gone; this keeps the class from coming back.
s = run('meta_field_usage_check.js --check');
line('meta fields with no reader', num(s, /meta fields with no reader: (\d+)/));

// The pages' own JavaScript has to PARSE. On 2026-09-10 wordmap.html shipped
// `Uncaught SyntaxError: Identifier 'UNATTESTED_LABEL' has already been
// declared` — a block added for meta.unattestedReason reusing a name a flat
// ui->string map 46 lines below already had. A duplicate top-level const is a
// parse error, not a runtime one, so the ENTIRE script block never ran and the
// map was dead. Every guard here was green, because none of them had ever
// asked whether the JavaScript compiles. vm.Script compiles without running.
s = run('page_script_syntax_check.js --check');
line('inline page scripts parse', num(s, /inline script blocks that do not parse: (\d+)/));

// …and the layer under that: a call to a function that does not exist parses
// perfectly. hanmapStripChineseWrapper() was deleted on 2026-09-14 with the
// table it sat beside; its one call site stayed, getDisplayName() threw
// ReferenceError on the first Sinitic code of every render, and an empty
// catch around updateMarkers() ate the throw. The Han Map served a blank map
// for two days with a clean console and every guard green.
s = run('inline_call_target_check.js');
line('page calls a function that exists', num(s, /inline call targets — problems: (\d+)/));

// One notation for the Middle Korean 방점. Three word cells wrote it as the
// combining U+302E after the syllable where 16 others — and all 183 ko_mid
// entries in hanmap_data.js — use the '·' / ':' prefix. That is not cosmetic:
// font fallback runs per grapheme cluster, so 회 + U+302E had to come from
// one font carrying both, and on iOS that was a Myeongjo while the 바 beside
// it stayed in the body face. One word, two typefaces (owner, 2026-09-12).
s = run('bangjeom_notation_check.js --check');
line('방점 notation', num(s, /instead of the ·\/: prefix: (\d+)/));

// The atlas marks stress with ˈ but never writes syllable boundaries. One cell
// the owner pointed at — gun 'drink' i.ˈnum.bo beside gun 'blood' tuɣɨ — opened
// a class of 212 dotted cells in 68 rows, and in NOT ONE of those rows was the
// dot the majority spelling. A dot inside a reconstruction is exempt by rule:
// Old Chinese *C.nəʔ is a Baxter-Sagart preinitial, not a syllable break.
// An IPA field must hold a transcription, not a note. Three rally cells
// arrived carrying the auditor's reasoning instead of a value.
s = run('ipa_is_not_prose_check.js --check');
line('IPA field is not prose', num(s, /violations: (\d+)/));

s = run('ipa_syllable_dot_check.js --check');
line('IPA syllable dots', num(s, /IPA syllable dots: (\d+)/));

// The other half of the same question. The dot check leaves spaces alone;
// this one requires them between Sinitic syllables, one per Han character.
// Owner call 2026-09-17 — the 輕聲 has no tone letter to split on.
s = run('sinitic_syllable_space_check.js --check');
line('Sinitic syllables separated', num(s, /violations: (\d+)/));

// meta.description translation integrity: a missing / empty / untranslated
// (same-as-English) UI-language description, or a run of English left inside a
// translation, ships a broken info panel. Length outliers and source-* notes
// are advisory (not counted here). Origin: review #425 (CODEX description audit).
// 67 rows were rewritten in en/ja/ko/zh and left at their older, much shorter
// text in the other 19 UI languages — a German reader looking up German gets two
// lines where an English reader gets a full profile. The length check above
// cannot see it: it compares each language against the median of the entry's
// others, and when 19 of 23 are short the median is short. Ratcheted.
// Cleared 2026-09-05: 972 -> 0 across 60 rows. GATED AT 0 now — a new
// description must be written in every UI language the row carries, not
// summarised in four and abbreviated in nineteen.
const DESC_DRIFT_DEBT = 0;
s = run('description_content_drift.js --check');
{
    const n = num(s, /drifted descriptions: (\d+)/);
    line('descriptions say the same thing', n > DESC_DRIFT_DEBT ? n - DESC_DRIFT_DEBT : 0,
        n + ' drifted, budget ' + DESC_DRIFT_DEBT);
}

s = run('description_translation_check.js --check');
line('description translation integrity', num(s, /blocking: (\d+)/));

// Chip fields cut off mid-sentence with the bracket still open. A reader found
// arp's 公用語 reading "…operates a tribal college and" on the SSR page; 92
// rows were in that state, some since import, and nothing flagged them.
s = run('meta_truncation_check.js --check');
line('meta string truncation', num(s, /truncated: (\d+)/));

// The sibling case that one cannot see: a field cut at exactly 70 characters
// by whatever imported it. A truncated sentence closes no brackets, so the
// check above passes it. 21 rows carried as debt.
s = run('meta_import_cap_check.js --check');
line('meta string cut at the import cap', num(s, /violations: (\d+)/));

// Cache-version drift: wordmap.html serves data as `?v=WM_ASSET_VERSION[key]`.
// Editing the data without bumping the key ships nothing — browsers keep the
// old copy, and every other guard still passes. A whole day of Chữ Nôm /
// Chinese-script / IPA fixes was invisible this way (owner 2026-07-17).
s = run('asset_version_check.js --check');
line('asset cache-version freshness', num(s, /violations: (\d+)/));

// The same guard for hanmap.html / namemap.html / tree.html / index.html,
// which write their ?v= numbers as literals instead of through
// WM_ASSET_VERSION and so were not covered at all — hanmap_data.js and
// namemap_*.js both had to be bumped by hand and were forgotten twice
// (reviews 01 and 432). Also catches one asset carrying different ?v= numbers
// on different pages: caching is per-URL, so the lower page serves a stale
// copy. hanmap.html was on wordmap_data.js?v=221 while wordmap.html was on 252.
s = run('page_asset_version_check.js --check');
line('page ?v= cache-buster freshness', num(s, /violations: (\d+)/));

// The self-hosted historic-script subsets must hold every codepoint the data
// renders. font_coverage_check only proves a font is NAMED; this one opens the
// woff2. The txg row showed tofu for six weeks because the subset was cut
// before the Tangut pass replaced its cells (2026-10-28).
s = run('build_historic_font_subsets.js --check');
line('historic font subset coverage', num(s, /missing: (\d+)/));

// ...and the browser must be told to fetch the new cut. fonts/ is served
// immutable for a year, so a re-cut subset under an unchanged ?v= reaches no
// returning reader: 35 url()s on three pages named an older cut (rally r09).
s = run('font_url_version_check.js --check');
line('font url ?v= freshness', num(s, /violations: (\d+)/));

// Pre-compressed .br siblings for the seven biggest shipped files. nginx has
// `brotli_static on`, and it serves <file>.br WITHOUT checking that it is
// newer than <file> — a stale one would serve the previous version of the
// page to every visitor who accepts brotli, silently, and no other guard
// would see it. Same shape as the ?v=1 freeze, which is why it gets a guard
// on the day the mechanism is introduced rather than after it bites.
//
// The check decompresses each .br and compares the bytes, so it also catches
// a truncated file, not only an out-of-date one. Note the ORDER: these must
// be rebuilt AFTER bump_versions.js, which rewrites ?v= inside wordmap.html
// and hanmap.html.
s = run('build_br.js --check');
line('pre-compressed .br freshness', num(s, /stale: (\d+)/));

// Trivia article buttons whose target does not exist: a data-char that is not
// one of the 61 characters, a data-code that is not a language row, a data-word
// with no cell. The click silently does nothing, and because every article body
// is duplicated per UI language, one bad attribute is nineteen dead buttons.
// Found by the 2026-08-10 trivia rally: 行 (the map splits it 行:1 / 行:2),
// ja_on and es_eu (no such rows), ine (an ISO family code, not a language).
s = run('trivia_button_check.js --check');
line('trivia button targets exist', num(s, /dead targets: (\d+)/));
// Trivia overlays load at runtime only: a syntax error in one (an unescaped
// apostrophe in a single-quoted title, 2026-10-15) silently drops that UI
// language back to English. tools/trivia_parse_check.js evaluates every file.
// hanmap.html loads a split copy of hanmap_trivia.js (English bodies in
// base.js, one file per other language) — 2026-10-16. Editing the source
// without rebuilding would ship yesterday's article to readers.
s = run('build_hanmap_trivia_rt.js --check');
line('Han Map trivia split fresh', num(s, /stale: (\d+)/));
s = run('build_trivia_rt.js --check');
line('Name/Time Map trivia split fresh', num(s, /stale: (\d+)/));

s = run('trivia_parse_check.js --check');
line('trivia files parse', num(s, /fail to parse or miss articles: (\d+)/));

// Two writing systems fused inside one word — the signature of a generation or
// hand-edit accident in a language nobody on the project reads. Two sat in the
// tree from the day the articles shipped: the Thai for "topolect" half
// overwritten by Cyrillic, and a Hindi adverb replaced by Korean 놀랍도록.
s = run('script_fusion_check.js --check');
line('no fused-script words', num(s, /fusions: (\d+)/));

// The companion to the above, for the pair that check deliberately ignores.
// script_fusion_check skips Latin because transliterations mix with everything
// — but Cyrillic never plays that role, so a Latin letter inside a Cyrillic word
// (or the reverse) is a typo or a half-finished replace. That exemption was
// holding 40 corrupted words in ru/uk/id prose on 2026-09-05. Palochka, the
// Proto-Slavic yers and Ossetian æ are exempt by name.
s = run('latin_cyrillic_fusion_check.js --check');
{
    const un = num(s, /unresolved \(needs a source\): (\d+)/);
    line('no Latin/Cyrillic fusion', num(s, /latin\+cyrillic words: (\d+)/),
        un ? un + ' unresolved, need an orthography source' : '');
}

// Script consistency: a row writes in ONE script, and every row that does not
// must be named in script_consistency_check.js's MIXED_OK with the reason.
//
// This replaced a pair of numeric budgets (54 stray cells, 110 partial) on
// 2026-09-13. The owner had reported the same row more than once — pal, three
// Latin cells among 51 in Inscriptional Pahlavi — and it kept not getting
// fixed, because a number cannot be read. `54` does not say which rows, why
// they are there, or what would close them, so nothing dropped out of it and a
// new offender could slip in while the total stayed under budget.
//
// A list has to be argued with. Adding a row means writing the sentence, and a
// row whose sentence is "needs an orthography source" stays visible until
// someone finds one. The guard also reports entries that have gone stale, so
// the list shrinks on its own as rows are cleaned — it told us to delete `och`
// the first time it ran.
s = run('script_consistency_check.js --check');
line('rows mixing scripts unlisted', num(s, /rows mixing scripts without a MIXED_OK entry: (\d+)/),
     num(s, /stray-script surfaces: (\d+)/) + ' + ' +
     num(s, /partially-converted rows: \d+ \((\d+) cells\)/) + ' cells in listed rows');


// Simplified/traditional consistency per language code. Was scoped to the two
// words it was written for (sushi, computer) and so missed six traditional-
// script cuckoo cells in mainland rows (review 432). --all checks every word
// against a per-code majority baseline.
// Speaker prose read by the pages' own parsers. The figure is never shown; it
// only decides which labels survive the zoom gate and thinning, so a misread
// (約 3,500万 → 500万, 'Extinct (~1700s' → 1,700) hides a row silently.
s = run('speaker_prose_parse_check.js');
line('speaker prose parsed as written', num(s, /^violations: (\d+)/m));

s = run('zh_script_convention.js --all');
// ^ anchored (2026-10-22): unanchored, the regex matched the earlier
// 'description mismatches: 0' line, so cell mismatches (nan_zz/nan_xm 火雞,
// four 乾杯) never reached this line and it passed while they were live.
line('zh simplified/traditional convention', num(s, /^mismatches: (\d+)/m));
// Same run: a CJK description repeating a term in brackets right after itself,
// 老湘语（老湘语） (review r35 a4: an OpenCC pass collapsed gloss pairs).
line('CJK descriptions: no identical bracket repeat', num(s, /identical bracket repeats: (\d+)/));

// The guard above reads word CELLS. It never looked at article prose, and 30 of
// 30 HanMap trivia articles turned out to carry traditional zh — 18 of them end
// to end — while every WordMap article and all the UI chrome is simplified.
// Cited forms (the 體→体 pair, the 開元通寶 coin legend, kokuji, data-char
// button targets) are exempted by name inside the checker.
s = run('trivia_zh_script_check.js --check');
line('trivia zh is simplified', num(s, /traditional zh characters: (\d+)/));

// Counts quoted in Word Map stories drift as cells are added. Report only, so
// adding a cell never blocks a commit; refresh the story when it is next touched.
s = run('trivia_count_check.js');
line('trivia route counts', 0, `${num(s, /(\d+) drifted/)} drifted of ${num(s, /(\d+) tracked/)}`);

// Three articles in a row were translated from an English draft that was later
// edited, leaving the translations asserting things the article no longer says
// — 97 million speakers, "communist propaganda", "1,500 years in the character
// 生". Nobody reads all nineteen languages, so prose drift needs a checker;
// this catches its sharpest edge, a FIGURE that appears in a translation and
// nowhere in its English.
s = run('trivia_translation_drift.js --check');
line('translations add no figures', num(s, /unexplained figures: (\d+)/));

// Controls are being lost in translation. Nine HanMap articles had buttons ONLY
// in English; go-on-kan-on-to-on has nine and thirteen languages had three. The
// older "trivia button targets exist" guard checks that a button points at
// something real, never that the button is there at all. All 608 are restored;
// this holds every language at parity with its English.
s = run('trivia_control_parity.js --check');
line('trivia controls in translations', num(s, /missing controls: (\d+)/));

// Sections, same story as the controls: a translation with fewer <h3> than its
// English is that article with sections MISSING, not a shorter rendering of it.
// ko-mid-eastguk-jeongun's Vietnamese had one heading against four. The five
// languages of the backfill (ja/ko/zh/yue/vi) are at parity; the other thirteen
// are still summaries in many articles, and that debt is a ratchet — it may
// come down, never up.
const SECTION_DEBT = 0;
s = run('trivia_section_parity.js --check');
{
    const n = num(s, /missing sections: (\d+)/);
    line('trivia sections in translations', n > SECTION_DEBT ? n - SECTION_DEBT : 0,
        n + ' missing, budget ' + SECTION_DEBT + ' (ja/ko/zh/yue/vi at parity)');
}

// Generated bundles: wordmap.html loads word_labels.js and lang_names/<ui>.js
// instead of the full per-word and per-UI tables. If a label, definition or
// language name changes, those files must be rebuilt or the site serves the
// old text with no other symptom.
s = run('build_word_labels.js --check');
line('word_labels.js freshness', num(s, /stale: (\d+)/));

// The three indexed static pages carry a plain-HTML list of every trivia
// article, because a crawler cannot open the JS modal and reach the SSR pages
// any other way. Adding an article without rebuilding leaves it undiscoverable.
s = run('build_trivia_index_links.js --check');
line('trivia index links freshness', num(s, /stale: (\d+)/));

// docs/words/LANG_CODES.md is generated from LANG_DATA/LANG_NAMES/meta. It used
// to stamp the run date, so it was permanently dirty and its real diffs went
// uncommitted (owner 2026-07-17). The stamp is gone; this keeps it in sync.
s = cp.execSync(`node ${path.join(__dirname, 'generate_lang_codes_md.mjs')} --check`, { encoding: 'utf8' });
line('LANG_CODES.md freshness', num(s, /stale: (\d+)/));

// The borders readers download are built from countries.geojson; map_boot.js
// asks for them by hash.
s = run('build_countries_lite.js --check');
line('countries_lite.js freshness', num(s, /stale: (\d+)/));

s = run('build_lang_names.js --check');
line('lang_names/ freshness', num(s, /stale: (\d+)/));

// lang_words/<code>.js is the per-language transpose of words/*.js, and it is
// what the language modal reads instead of downloading the whole corpus. Edit a
// cell without rebuilding and the map shows the new value while the modal shows
// the old one, with nothing else to give it away.
s = run('build_lang_words.js --check');
line('lang_words/ freshness', num(s, /stale: (\d+)/));

// The partial words are range maps. A route-coloured cell may not sit in a
// language that died before the route existed — Ge'ez ብርቱካን is built on
// "Portugal" in a row whose period ends in the 10th century.
s = run('route_era_check.js --check');
line('route vs language era', num(s, /violations: (\d+)/));

// wordmap_meta_lite.js + meta_desc/ (11 MB) + meta_i18n/ (5.8 MB) are the
// largest generated set here and nothing guarded them: editing wordmap_meta.js
// without rerunning left the site serving the old metadata, and the only thing
// that noticed was the content-hash version lock, which gets --updated routinely.
s = run('build_meta_split.js --check');
line('meta split freshness', num(s, /stale: (\d+)/));

// In IPA j is the palatal glide and y is a vowel. Ten rows spelled the glide
// both ways, from sources that use the Americanist y.
s = run('glide_notation_check.js --check');
line('glide notation (j vs y)', num(s, /violations: (\d+)/));

// meta.family is the family tree's grouping key: tree.html takes everything
// before "(" as the top-level node and my-languages.js counts the distinct
// values. A ">" chain or a second spelling forks the family.
s = run('family_string_check.js --check');
line('family grouping key', num(s, /violations: (\d+)/));

// Four pages hand the per-UI shim its cache version through a function call,
// which page_asset_version_check.js cannot see — that is how wordmap.html came
// to ask for en.js?v=151 and every other UI at ?v=143.
s = run('slice_version_check.js --check');
line('slice-loader versions', num(s, /violations: (\d+)/));

// ˈ on a monosyllable marks a contrast that is not there. Half the stress
// policy is checkable; the other half — whether a polysyllable SHOULD carry it
// — depends on the language and stays a judgement call.
// The tone question rounds 3, 4 and 5 each held, cut along NOTATION rather than
// language. Of the 114 rows using Chao letters 70 are complete; of the 95 using
// diacritics NOT ONE is, because Chao letters are exhaustive and diacritics are
// usually privative — Navajo marks high only and Yoruba leaves mid bare, so an
// all-or-none rule would require 95 rows to be wrong. Rule A asks Chao rows for
// completeness; rule B asks any row not to drop a tone its own SURFACE records.
// 442 carried as debt: 205 + 237. 266 of them need no source, only the cell.
// 442 -> 95 on 2026-09-17 (review 545). Rule B was mechanical once the vowel
// alignment was right, and rule A1 turned out far less source-hungry than 205
// suggested: a large block of it is orthographies that write tone in a LETTER
// rather than a diacritic — Hmong RPA finals, Hani -l/-q, Zhuang tone letters —
// which become row-internal once the letter-to-Chao table is read off the row.
// 95 -> 32 on 2026-09-18 (review 546). Two of the 95 holds turned out to be
// wrong in the atlas's favour: dng's 陰平/陽平 merger is correct Gansu Dungan
// and the conflicting figures were a rowspan artefact in a Wikipedia table,
// and th_isan's apparent tie was provenance — every ˧ cell is byte-identical
// to its parent `th` cell and was never a vote.
//
// 32 -> 57 on 2026-09-24, and the rise is the checker working rather than the
// data getting worse. The check has a GATE: a row is only held to rule A1 once
// enough of its cells carry Chao letters to say that Chao is its convention.
// Round 12 filled lis with 21 new toned cells, and bo, blt, czh, czh_wy, kac
// and dng similarly — which pushed each of them over the gate and exposed the
// TONELESS cells those rows were already carrying. Every one of the 25 new
// violations is an OLD cell; not one is a cell added this round.
// The same thing happened to zh_db and the mixed-script list a round earlier:
// filling a row is what settles what the row's convention is, and a defect
// that was hiding in a tie becomes visible. Closing these needs the tone for
// each word in each language, which is per-cell research, not a sweep.
// r59 (2026-10-07): +1, tca person duü̃xü̃ — added toneless like the row's 11
// other bare Ticuna cells (bear, bird, bone, book …); the row needs a tone pass.
// r72 (2026-10-08): +11. Mohawk (moh): 7 cells now carry FirstVoices' grave
// accents (falling tone) in the spelling, which the row's IPA has never
// written — a whole-row tone pass, not a per-cell fix. Bai (bca): the r72
// rebuild made the row majority-Chao, which exposes 3 old toneless cells
// (hello, thanks, we). njo/duu/ers: one old cell each tipped the same way.
// r73 (2026-10-09): +2, tca — the r73 Ticuna rebuild/fill added cells toneless like
// the row's other bare cells; the row still needs a tone pass.
// gap rally R11 (2026-11-18): +1, spp — the Supyire Bible fill (tone-marked
// cells) tipped the row, exposing the OLD n99 cell beecyɛɛre ná kɛ ná baacyɛɛre
// that was written without tone marks; no new cell is toneless.
// gap rally R19 (2026-11-18): +1, tca — NT fill cells exposed the OLD mountain cell
// mèxpǘne /meʔpɨne/ whose IPA drops the marked tones; no new cell is toneless.
// batch 10 (2026-12-07): +2, agr flower yagkúg / jiv wing nánape — the new cells
// follow these rows' existing habit (accent in the surface, none in the IPA:
// agr yujagkím, jiv náint); the rows still need a tone/stress pass.
const TONE_POLICY_DEBT = 60;   // ratcheted down 2026-10-14 after rounds 97–101 (was 74); +1 R11, +1 R19, +2 batch 10
s = run('tone_policy_check.js --check');
{
    const n = num(s, /violations: (\d+)/);
    line('tone marked where the row says it is', n > TONE_POLICY_DEBT ? n - TONE_POLICY_DEBT : 0,
        n + ' cells, budget ' + TONE_POLICY_DEBT);
}

s = run('stress_mark_check.js --check');
line('stress mark on monosyllables', num(s, /violations: (\d+)/));

// Isan (th_isan) tones come from one cited 6-tone box (wordmap_meta.js comment
// above LANG_DATA['th_isan']); r33/r34 each re-normalised the row differently.
s = run('isan_tone_check.js');
line('Isan tones in the cited six', num(s, /violations: (\d+)/));

// Added 2026-11-04 from three review passes over the East/Southeast Asian rows
// (wordmap_reviews/review_608): each row's own convention, measured from its
// cells, catches slips no single-cell guard sees — vi_c sắc written with the
// checked-syllable value, Korean intervocalic ㄹ as r or a stray ̚, and a
// Sinitic character read two ways inside one row (ratchet: lock file).
s = run('vi_tone_check.js');
line('Vietnamese tone per row', num(s, /violations: (\d+)/));
s = run('thai_lao_tone_check.js');
line('Thai/Lao tone from the spelling', num(s, /violations: (\d+)/));
s = run('build_tree_paths.js --check');
line('tree_paths.js fresh', num(s, /violations: (\d+)/));
s = run('ko_notation_check.js');
line('Korean notation per row', num(s, /violations: (\d+)/));
s = run('sinitic_char_reading_check.js --check');
line('Sinitic character read one way', num(s, /violations: (\d+)/), num(s, /stale: (\d+)/) ? `${num(s, /stale: (\d+)/)} lock entries stale` : '');

// One sound written two ways inside a single row. The IPA field has no
// declared depth and the rows were filled by different passes from different
// sources, so both directions happen: Truku wrote the rhotic as a trill in
// ten cells and a tap in two (the MAJORITY was wrong — Truku /r/ is a tap),
// and Irish writes the slender velar as c, as ɟ and as kʲ while marking broad
// consonants in 38 of 85 cells. Budgeted rather than zeroed because each case
// needs the literature for that language: normalising to the commoner form
// would have made ten Truku cells wrong instead of two.
const SPLIT_NOTATION_DEBT = 340;
s = run('ipa_notation_check.js --check');
{
    const n = num(s, /violations: (\d+)/);
    line('one sound, two notations', n > SPLIT_NOTATION_DEBT ? n - SPLIT_NOTATION_DEBT : 0,
        n + ' rows, budget ' + SPLIT_NOTATION_DEBT);
}

// ASCII g standing in for IPA ɡ. Reported only where the cell proves it is
// IPA, because Wylie, Sumerological transcription and PIE all write ASCII g.
s = run('ipa_ascii_g_check.js --check');
line('ASCII g in IPA', num(s, /violations: (\d+)/));

// Same shape, in the surface: the glottal stop had four codepoints. U+02BC is
// a Letter, so word selection and search treat the word as one word; ASCII
// U+0027 is punctuation and breaks both. 97 mixed rows -> 4.
s = run('apostrophe_consistency_check.js --check');
line('one row, one apostrophe', num(s, /violations: (\d+)/));

// namemap_i18n/<ui>.js is the per-UI split of namemap_content_i18n.js, which
// namemap.html no longer loads. Edit a country name or a background paragraph
// in the source without rebuilding and the page keeps showing the old text.
s = run('build_namemap_i18n.js --check');
line('namemap_i18n/ freshness', num(s, /stale: (\d+)/));

// A language with no LANG_NAMES entry falls back to English with no warning,
// so a Korean or Thai page can show half its comparison table in English and
// look fine from the Japanese one. Fifteen Han Map varieties shipped that way.
s = run('lang_name_coverage.js --check');
line('language-name coverage', num(s, /violations: (\d+)/));

// data/*_seo.json is what index.php serves for /{ui}/wordmap/{code} at request
// time. Nothing in the browser reads it, so a forgotten export is invisible
// locally — localhost shows the new data while langmaps.com serves the
// old. Adding this is what a session that shipped 11 new concepts to the map
// and none of them to the site cost (owner 2026-08-26).
// One 調類, one contour, within one row. Written 2026-08-29 after two real
// errors turned up that nothing else could see: nan wrote 紅 as ˧˥ where its own
// 魚 名 鹽 all said ˨˦, and fifteen `orange` cells carried Beijing's 陽平 ˧˥ into
// rows whose 陽平 is something else entirely. Both fixed; the rest of what it
// found is carried as debt inside the tool so new drift still fails.
// A route-coloured word must route every language it has a word for. Written
// 2026-08-29 after the same mistake twice in an afternoon: 76 tea rows and 77
// n99 rows added with cells and no `family` entry, which does not error — the
// language just stops being drawn in a colour. Found two more the moment it ran.
// A form that exactly equals another cell in the same row is the signature of a
// gloss slip in a source. Ratcheted 2026-08-29: 245 existing pairs are almost
// all real polysemy (Korean 눈 eye/snow, Old English hund dog/hundred) and are
// frozen in the lock; only NEW ones fail. This is the guard for the comparative-
// dataset harvests — ASJP's "ear" for Wichí and Kera was each row's own "tooth",
// and its "ear" for four Tibetic rows was their own "nose".
s = run('intra_row_dup_check.js --check');
line('no new intra-row duplicate', num(s, /violations: (\d+)/), num(s, /stale: (\d+)/) ? `${num(s, /stale: (\d+)/)} lock entries stale` : '');

// Owner rule 2026-11-29: a catch-all cell (plain/other/own/unknown) whose form is
// exactly a member of a named route of the same word belongs in that route —
// Spanish-loan niebe and Malay-loan salju sat in "a word of its own" on snow, and
// every review kept finding more. Reviewed chance resemblances are in the lock;
// only NEW look-alikes fail.
// The top page (index.html, a hub since 2026-12-01) shows counts, words,
// articles and changelog entries distilled by build_hub_data.js. Adding a word
// or an article without rebuilding leaves the hub behind the maps.
s = run('build_hub_data.js --check');
line('hub data fresh (run tools/build_hub_data.js)', num(s, /stale: (\d+)/));

s = run('route_lookalike_check.js --check');
line('no new look-alike left in a catch-all route', num(s, /violations: (\d+)/), num(s, /stale: (\d+)/) ? `${num(s, /stale: (\d+)/)} lock entries stale` : '');

// The narrow half of the same question, added 2026-09-24. The lock above
// froze 310 candidates in one --update, which is how `foot = wheel` survived
// in ten unrelated rows — Bari, Djambarrpuyngu, Fijian, Wayuu, Huli, Kikuyu,
// Lozi, Maasai, Hassaniya and Samburu, all from one commit — without anyone
// ever judging it. This guard filters the population BEFORE the lock instead
// of after: it looks only where a shared form is a claim (two numerals, two
// colours, two body parts, two kin terms, two pronouns, two things in the
// sky, plus a named list of impossible cross pairs), and everything it catches
// needs written evidence in its ACCEPTED table. 310 became 10, all of them the
// wheel class, and the audit of those ten on 2026-09-24 is the argument for
// doing it this way: NINE were genuine polysemy — Fijian, Lozi, Maasai,
// Samburu, Wayuu, Djambarrpuyngu, Bari, Hassaniya and Huli all really do
// extend the foot word to the wheel, five of them with a dictionary sense
// numbered for it — and only Kikuyu was wrong. A blanket exemption would have
// hidden the one; a blanket rejection would have deleted the nine. The budget
// is 0 and stays 0: every future hit gets read.
// Trivia style slips (trivia_style/README.md, owner 2026-11-09): ASCII punctuation in
// CJK text, ja/ko register drift, stock AI openers. Budget in tools/trivia_style.budget.json,
// set 2026-11-10 at the counts the rereads had not yet reached; only ever lower it.
s = run('trivia_style_check.js --check');
line('trivia style slips', num(s, /over budget: (\d+)/));
// A repair that pastes back text already there prints it twice (4e305ae7f: 51 sentences in 14
// languages, found by hand in rally review 31). Immediate repeats and duplicate blocks, all maps.
s = run('trivia_dup_sentence_check.js --check');
line('no sentence printed twice in trivia', num(s, /violations: (\d+)/));
s = run('ipa_synth_regress.js --check');
line('IPA synth fixes kept', num(s, /regressed: (\d+)/));
s = run('flap_check.js --check');
line('American English flap written ɾ', num(s, /violations: (\d+)/));
s = run('implausible_polysemy_check.js --check');
line('a shared form that is a claim', num(s, /violations: (\d+)/));

s = run('route_coverage_check.js --check');
line('route colouring complete', num(s, /violations: (\d+)/));
// The word-journey arrows (word_journey.js): every arrow between mapped languages
// that hold a cell for the word, on the journey's own route, chained from the
// origin, one donor per language, and a source for the set. An arrow is a claim.
s = run('word_journey_check.js --check');
line('word journeys sourced and on the map', num(s, /violations: (\d+)/));

// A reconstruction published as an attested word. pyx held eleven of these,
// five of them LangMap's own p_sit forms with the * and prefix filed off, all
// citing a work that does not exist. Only gates corpus-only rows
// (languageKind historical-attested), because a LIVING language agreeing with
// its reconstruction is the reconstruction working. Everything found is ruled
// on once in proto_form_leak.lock.json — inherited / circular / leak — and a
// match that is not in the lock is the error.
s = run('proto_form_leak_check.js --check');
line('proto form published as attested', num(s, /violations: (\d+)/));

// One variety notating a shared form differently from its siblings — a
// missing stress mark, a diacritic nobody else in the family uses. Guatemalan
// Spanish wrote water aɣ̞wa against fourteen siblings' ˈaɣwa and nothing saw
// it until the word pages started merging identical forms. Only fires when
// the phones agree once stress and combining marks are stripped, so real
// differences (German ä, Portuguese ã) never reach it.
s = run('variety_notation_check.js --check');
line('variety notation matches its siblings', num(s, /violations: (\d+)/));

// A tonal row must not drop its Chao letters. 145 single-character cells had
// none — 五 in half the Min rows, 雪 across a dozen, 鳥 and 风 the same — which
// no other guard could see, because a missing tone is not a wrong tone. 79 were
// restored from each row's own cells of the same 調類; the rest are frozen.
s = run('sinitic_tone_present_check.js --check');
line('Sinitic tone letters present', num(s, /violations: (\d+)/), num(s, /stale: (\d+)/) ? `${num(s, /stale: (\d+)/)} lock entries stale` : '');

// A contour a Sinitic row uses exactly once is usually a neighbour's value
// copied in. Found from a reader report (齒 khí): fixing that one cell exposed
// ten more in `nan` alone, carrying Mandarin's ˧˥ and ˥˩ or Xiamen's ˨˨ and ˦˦
// while nan_xm — the same language — had the right value. The class check above
// cannot see them: it reads single-character surfaces and skips 上/去 by design.
// Ratcheted; 126 remain across the other rows.
// The lexical counterpart: a row that agrees with Mandarin where two or more of
// its own siblings do not. Caught 爸爸/媽媽 in `nan` against nan_xm's 老爸/老母.
// Traditional/simplified is normalised away first or half the report is the
// script convention behaving correctly. It cannot decide which side is wrong —
// `nan` you 你 against six siblings' 汝 is on the list and is CORRECT — so this
// is a shortlist, ratcheted.
// 10 since 2026-09: book/nan_te 书 against five Hokkien siblings' 冊 is a real
// Teochew/Hokkien lexical split, not an import — Wiktionary gives Teochew 書 ze1,
// and the cell's /tsɯ˧˧/ is exactly that reading, not Mandarin shū.
// 10 -> 11 on 2026-09-20. The new entry is `tongue|hsn_yz`, and it is counted
// rather than ALLOWed because it is a real finding, not a false positive:
// hsn_yz writes 舌头 where hsn and hsn_hy write 舌子, and its whole tongue and
// bone cells are Changsha's. It cannot be repaired by derivation — the row's
// 陽入 cells give five different contours — so it sits here, visible, until
// someone re-cuts the row. `tongue|gan` went into the tool's ALLOW block
// instead, because that one IS a genuine Gan city/countryside split.
// 11 -> 12 on 2026-09-24. The new entry is hak_cn butterfly 蝴蝶, which is an
// OLD cell: it only became visible when round 13 gave hak_hl a butterfly
// (蝶仔) and hak_tw already had 揚蝶仔, so the row finally had siblings to be
// measured against. Third time this week that filling a row exposed a defect
// somewhere else rather than creating one.
// r73 (2026-10-09): +1, hsn_yz mouth 嘴 — the row was rebuilt from MCPDict 冷水灘;
// the word choice still needs a Yongzhou dial-syn source.
// r74 (2026-10-09): +1, wuu_sz house 房子 — Wiktionary dial-syn gives 房子 for Suzhou;
// the old 屋里 means 'at home'. Agreeing with Mandarin is correct here.
// 2026-11-09 (review 674): +yue 星期日 Sunday (Wiktionary gives sing1 kei4 jat6; exposed beside the new 礼拜日 variety cells) +wuu_wz 纸 paper (dial-syn gives 紙 for Wenzhou; its Taihu siblings say 纸头)
// 2026-11-12 (review 711): +15 from the Sinitic fill of the 20 new words. Each new cell is the first word Wiktionary dial-syn lists for its town (wuu 辣椒 / 蜘蛛, hak_cn 辣椒, nan_ph 辣椒, hak_hl 蛇, wuu_jh 星期X); the yue/yue_ts 星期X and yue 大象 cells are older ones exposed by new 礼拜X / 大笨象 siblings.
// 2026-11-12 (review 719): +2 from the dial-syn recheck — yue_zs 吃 jak (Wiktionary dial-syn and MCPDict 中山 "吃飯"), and one older cell it exposed.
const LEXICAL_IMPORT_DEBT = 109;   // 2026-12-17 gap rounds 16–20: +3 — yue_nn 玉米 and yue_zs 指甲 (Wiktionary dial-syn lists them for Nanning and Zhongshan; MCPDict readings), and the older cjy_lv 玉米 exposed by the new cjy_xz 玉茭子 sibling. // 2026-12-17 gap rounds 12–13: +9 — new dial-syn dialect cells that agree with Mandarin (nan_te 地震, yue_ts 狮子, wuu_jh 纸/叔叔, wuu_hz 叔叔, wuu_wz 洗; each the word Wiktionary dial-syn or lexibank lists for that town) and three older cells exposed by new siblings. // 2026-12-17 durian (owner): +3 — 榴槤/榴梿 is the one Sinitic word for the fruit (a Hokkien loan of Malay durian; Wiktionary dial-syn and MOE dictionaries list it for Taiwan, Cantonese, Hokkien, Teochew and Hakka), so its rows agree with Mandarin by nature. 2026-12-15 gap fill round 2: +5 — nan_te 全部 all (dial-syn 全部: Chaozhou/Shantou/Jieyang), yue_nn/yue_zs 水果 fruit (dial-syn lists 水果 first for Nanning and alone for Zhongshan), nan_zz 谁 choa̍h and nan_hai 谁 tiâng who (dial-syn 誰 for Zhangzhou and Haikou; Wiktionary etymologies 5 and 3: the Zhangzhou word and a contraction of 底人). 2026-12-15 gap fill: +1 — dig 挖 in nan (Wiktionary zh-pron Hokkien ó͘, Taipei /ɔ⁵³/, MOE 挖空 óo-khang; liusinitic Xiamen ɔ53): the native Hokkien syllable, siblings nan_ph 搤 / nan_hai 掘. 2026-12-11 review 894: +3 — hak_cn 飞机/报纸 (Wiktionary Hakka; script-only, Taiwan siblings write 飛行機/報紙), cjy_xz 自行车 (dial-syn lists 自行車 for Xinzhou). 2026-12-07 batch 12: +2 — fog 雾 in nan_xm and nan_te (Wiktionary dial-syn lists 霧 for Xiamen and Chaozhou; the single character is also the Hokkien word, Quanzhou says 雾露). 2026-11-28 review 867: +1 — worm 蚯蚓 in nan_te (Wiktionary dial-syn lists 蚯蚓 for Chaozhou; Hokkien siblings say 杜蚓/猴蚓). 2026-11-28 review 865: +2 — kill 杀 in nan_hai and hak_cn (Wiktionary dial-syn lists 殺 for Haikou and Meixian; Hokkien siblings say 刣, Taiwan Hakka writes 殺). 2026-11-28 review 863: +4 — say 说/說 in nan_qz, nan_ph, wuu_hz and small 小 in nan (Wiktionary dial-syn lists them for Quanzhou, Philippine Hokkien, Hangzhou and Taipei; siblings say 讲/細). 2026-11-28 review 861: +3 — wuu 羽毛 feather and wuu/wuu_hz 沙子 sand (Wiktionary dial-syn lists them for Shanghai and Hangzhou; Jinhua/Ningbo/Wenzhou siblings say 毛/沙). 2026-11-28 reviews 857/859: +4 — full 满 in nan_xm/nan_hai (Wiktionary lists 滿 for Xiamen and Haikou; Quanzhou/Zhangzhou siblings say 滇), and hak_cn 满/烟 (script-only: Taiwan siblings write 滿/煙). 2026-11-27 review 853: +2 — wuu, wuu_sz leaf 叶子 (dial-syn lists 葉子 for Shanghai and Suzhou; siblings wuu_nb 叶瓣, wuu_wz 叶). 2026-11-19 S13: +9 — new dial-syn weekday cells in yue_dg/yue_nn (礼拜X) and wuu_jh/hak_cn (星期X) leave the older yue/yue_ts 星期X and wuu_jh cells standing beside differing siblings; all sourced. 2026-11-19 R01 re-apply (246 sourced dial-syn cells that never landed in review 758): +7 — script-only differences (hak_cn 黄, nan_xm 纸/骆驼, nan_zz 骆驼, yue_dg/yue_nn 眼泪) and dial-syn words (hsn 番茄, wuu 银河); nan_ph 彩虹/玉米 dropped. 2026-11-19: +wuu_jh 星期 week (dial-syn lists 星期 for Jinhua; the row already has 星期二/星期三). r97: +gan/gan_ja 喝 (lost their differing sibling). r102: +wuu, wuu_hz 喝 — their siblings moved to 吃 on dial-syn; Shanghai/Hangzhou 喝 itself is now an open question — and yue_ts 吃 (Taishan, dial-syn) r103: +nan, nan_xm 你好 — siblings moved to 汝好 (Wiktionary); 你好 is the MOE Taiwanese spelling, kept. 2026-10-26: +hak_cn 鲸鱼 whale (Wiktionary Hakka kîn-ǹg; its Taiwan siblings now agree in traditional form) 2026-10-27: +cjy_lv 大拇指 thumb (dial-syn lists 大拇指頭 and 大拇指 for Lishi; exposed when cjy_xz got 大拇指头) +nan_pn 哥哥 older brother (Penang ko-ko: Wiktionary zh-pron pn and a Penang Hokkien glossary) 2026-11-03: +nan_hai 银河 Milky Way (dial-syn lists only 銀河 for Haikou; Hainanese differs here from its Hokkien 河溪 siblings) +nan_te 流星 shooting star (dial-syn gives only 流星 for Chaozhou; Teochew is not the Hokkien of its 落屎星 siblings) 2026-11-04: +wuu 银河 Milky Way (dial-syn gives Shanghai 銀河, 天河 dated; exposed when wuu_jh got 天河) +hak_hl 巧克力 chocolate (dial-syn lists 巧克力 for Hsinchu Hailu; Meixian siblings say 朱古力) +wuu_hz, wuu_jh 女儿 daughter (exposed when wuu_wz was respelled 奶儿 per dial-syn; −yue 蝙蝠) +yue_nn 鸟 bird (dial-syn Nanning 雀仔, but 雀 has no Nanning reading in MCPDict or Wiktionary yet)
s = run('sinitic_lexical_import_check.js --check');
{
    const n = num(s, /mandarin-shaped cells: (\d+)/);
    line('Sinitic cells shaped like Mandarin', n > LEXICAL_IMPORT_DEBT ? n - LEXICAL_IMPORT_DEBT : 0,
        n + ' to review, budget ' + LEXICAL_IMPORT_DEBT);
}

// 114 -> 80 on 2026-09-17 (review 541). Round 3 re-cut 31 Sinitic rows against
// their own MCPDict syllabaries and paid 22 outliers; the budget follows the
// count down so the class cannot silently regrow.
const TONE_OUTLIER_DEBT = 80;
s = run('sinitic_tone_outlier_check.js --check');
{
    const n = num(s, /tone outliers: (\d+)/);
    line('Sinitic tone outliers', n > TONE_OUTLIER_DEBT ? n - TONE_OUTLIER_DEBT : 0,
        n + ' outliers, budget ' + TONE_OUTLIER_DEBT);
}

// One row spelling one level tone two ways — ˧ and ˧˧ are the same pitch, so a
// row using both is using two notations, and the minority spelling marks where
// the row was pasted from somewhere else. Exempts the genuine short-checked vs
// long-open contrast. Needs no source to fix; ratcheted because a few rows are
// near-ties where picking a side is house style, not a correction.
// 292 -> 80 on 2026-09-09. Every row whose majority spelling is at least 1.5x
// its minority was normalised to its own majority — 204 cells across 45 rows,
// no source needed, exactly as the docstring says. What is left is the two
// cases that docstring reserves: near-tie rows where picking a side is house
// style (cjy ˩x15/˩˩x13, cjy_lv 11/11, gan 1/1, hni 2/2, hak_tw, hak_cn,
// yue_gz, atb, zh_sc, hsn), and minority spellings that sit on a
// CHECKED syllable, where the short/long contrast is real and doubling it
// would be wrong (yue_nn/yue_dg ʊk˥ jɐt˥, hak_hl kut˥, cnp θit˨˨, gan_fz
// ɕyɛʔ˥˥, za ɗok˥˥, gan_yc ŋɔk̚˥˥, zh_jh kuʔ˦ and the rest).
// 80 -> 59 on 2026-09-17 (review 541), the same pass.
// 59 -> 50 on 2026-09-20 (review 545). yue_zs left the list rather than being
// waived: it was reserved above as a 4/4 tie, and it is not one. Three of its
// four ˥ sit on CHECKED syllables (骨 kʷɐt, 屋 ʊk, 一 jɐt), which the second
// clause of this same comment says are correct. Only 星 sɪŋ˥ is unchecked, so
// the real count is one ˥ against four unchecked ˥˥ (心 三 風 鼻哥) — a 1-vs-4
// minority that the tie-breaker was hiding. A row can satisfy an exemption for
// one reason and be counted for another; check which cells the tie is made of
// before reserving it.
const CHAO_NOTATION_DEBT = 52;   // 2026-12-17 gap rounds 12–14: +1 — a new Bouyei (pcc) cell shifted the row majority so one older long-level cell now counts as the minority spelling; no source gives the other spelling. // 2026-11-28 review 867: +1 — wuu worm 曲蟮 tɕʰyɪʔ˧ (Wiktionary Shanghai reading; a checked syllable written short like the row's bone/germany/we, which this check already lists)
s = run('chao_level_notation_check.js --check');
{
    const n = num(s, /minority-notation cells: (\d+)/);
    line('one level tone, two spellings', n > CHAO_NOTATION_DEBT ? n - CHAO_NOTATION_DEBT : 0,
        n + ' cells, budget ' + CHAO_NOTATION_DEBT);
}

// Two rows in one Sinitic group using the SAME SET of tone contours and nothing
// else. Whole-IPA similarity is useless here (es_ar/es_uy is 66 of 67 and that
// is correct); the tone inventory is a property of the lect, so sharing one
// exactly means one row was toned from the other. Gate at 0 for anything NEW;
// cjy/cjy_lv is carried as named debt inside the tool.
s = run('sinitic_tone_system_share_check.js --check');
{
    const known = num(s, /known debt: (\d+)/);
    line('Sinitic rows sharing a tone system', num(s, /shared tone systems: (\d+)/),
        known ? known + ' known' : '');
}

s = run('sinitic_tone_class_check.js --check');
line('Sinitic tone class per row', num(s, /violations: (\d+)/), num(s, /stale: (\d+)/) ? `${num(s, /stale: (\d+)/)} stale debt entries` : '');

s = run('export_seo_data.js --check');
line('data/*_seo.json freshness', num(s, /stale: (\d+)/));

s = run('owner_decisions_check.js');
line('owner decisions kept', num(s, /problems: (\d+)/));

s = run('build_seo_sitemaps.js --check');
line('static SEO sitemaps fresh', num(s, /stale: (\d+)/));

s = run('export_trivia_seo.js --check');
line('data/trivia_seo.json freshness', num(s, /stale: (\d+)/));

// index.php caches whole SEO pages under data/seo_stamp.txt; a stale stamp
// would keep serving the previous deploy's pages.
s = run('build_seo_stamp.js --check');
line('SEO page-cache stamp fresh (data/seo_stamp.txt)', num(s, /stale: (\d+)/));

// Sinosphere corner (/sinosphere/): post format, map links that resolve, and
// generated pages in sync with sinosphere/posts/*/post.md. See sinosphere/GUIDE.md.
{
    let o;
    try { o = cp.execSync(`python3 ${path.join(__dirname, 'build_sinosphere.py')} check 2>&1`, { encoding: 'utf8' }); }
    catch (e) { o = String(e.stdout || '') + String(e.stderr || ''); }
    line('sinosphere posts + build fresh', num(o, /sinosphere problems: (\d+)/));
}

// Old Hangul: a precomposed syllable (누) followed by a conjoining jamo (ᇈ) never
// joins into one block — it renders as 누 + a stray ᇈ. The syllable must be
// written in jamo (누ᇈ). Found in ko_mid tear ·누ᇈ·믈 (2026-11-24).
{
    const BAD = /[가-힣][ᅠ-ᇿힰ-퟿]/g;
    const ROOT = path.join(__dirname, '..');
    const files = ['data.js', 'hanmap_data.js', 'hanmap_trivia.js', 'wordmap_data.js', 'wordmap_meta.js']
        .concat(fs.readdirSync(path.join(ROOT, 'words')).filter(f => f.endsWith('.js')).map(f => 'words/' + f))
        .concat(fs.readdirSync(ROOT).filter(f => /_trivia.*\.js$/.test(f) && f !== 'hanmap_trivia.js'))
        .concat(fs.readdirSync(path.join(ROOT, 'sinosphere', 'posts')).map(d => `sinosphere/posts/${d}/post.md`));
    for (const d of fs.readdirSync(ROOT)) {
        if (/_trivia/.test(d) && fs.statSync(path.join(ROOT, d)).isDirectory()) {
            for (const f of fs.readdirSync(path.join(ROOT, d))) if (f.endsWith('.js')) files.push(d + '/' + f);
        }
    }
    let n = 0;
    for (const f of files) {
        const p = path.join(ROOT, f);
        if (!fs.existsSync(p)) continue;
        const hits = fs.readFileSync(p, 'utf8').match(BAD) || [];
        if (hits.length) console.log(`        ${f}: ${hits.slice(0, 5).join(' ')}`);
        n += hits.length;
    }
    line('Old Hangul written in jamo', n);
}

// The full validator. Its warnings are advisory; its ERRORS block the commit.
// This is what catches a bumped WM_ASSET_VERSION whose <script src=?v=N> was
// left behind — a stale-cache bug that CI, not the pre-commit hook, used to
// find. Wiring it in here means the hook finds it first.
const ERRS = /^ERRORS \((\d+)\)/m;
s = runRoot('validate_wordmap_data.js', { WM_VALIDATE_STRICT: '1' }, ERRS);
if (ERRS.test(s)) {
    line('wordmap_data validator (errors)', num(s, ERRS));
} else {
    // Twice in a row without the marker: the validator did not finish. Fail,
    // because an unrun guard is not a passing one, but say so in those words.
    line('wordmap_data validator (DID NOT RUN)', 1,
        'no ERRORS block after two attempts — the child died, most likely out of '
        + 'memory. Free some and re-run; this is not a data error.');
}

console.log(`\n${fail === 0 ? '✓ all guards clean' : '✗ ' + fail + ' guard(s) failing'}`);
process.exit(fail === 0 ? 0 : 1);
