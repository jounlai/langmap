#!/usr/bin/env node
// Script-consistency guard: flags a WordMap surface written in a different
// writing system than the rest of its language (e.g. a lone Latin word among
// Perso-Arabic, a stray Bengali word among Latin romanizations). These are
// almost always an un-converted leftover. Run: node tools/script_consistency_check.js
const fs=require("fs"),vm=require("vm"),path=require("path");
const ROOT=path.resolve(__dirname,"..");
const c={window:{}};vm.createContext(c);c.WORDS={};
for(const f of fs.readdirSync(path.join(ROOT,"words")).filter(x=>x.endsWith(".js")))vm.runInContext(fs.readFileSync(path.join(ROOT,"words",f),"utf8"),c);
vm.runInContext(fs.readFileSync(path.join(ROOT,"wordmap_data.js"),"utf8"),c);vm.runInContext("this.LD=LANG_DATA;",c);
const W=c.WORDS,WORDS=Object.keys(W),LD=c.LD;
// Known-OK outliers: 'lang|word'. Languages whose orthography legitimately
// mixes scripts within a single word are handled by the Japanese rule below;
// list here only genuine per-cell exceptions confirmed by hand.
const EXCEPTIONS=new Set([
  "huz|fire", // Hunzib цIə — palochka typed as Latin I + schwa ə, used consistently across the whole huz entry (not a stray cell)
]);
function script(ch){const cp=ch.codePointAt(0);
  if((cp>=0x41&&cp<=0x5A)||(cp>=0x61&&cp<=0x7A)||(cp>=0xC0&&cp<=0x24F)||(cp>=0x1E00&&cp<=0x1EFF)||(cp>=0x250&&cp<=0x2AF))return"Latin";
  if(cp>=0x600&&cp<=0x6FF||cp>=0x750&&cp<=0x77F||cp>=0xFB50&&cp<=0xFDFF||cp>=0xFE70&&cp<=0xFEFF)return"Arabic";
  if(cp>=0x400&&cp<=0x52F)return"Cyrillic";
  if(cp>=0x4E00&&cp<=0x9FFF||cp>=0x3400&&cp<=0x4DBF||cp>=0xF900&&cp<=0xFAFF)return"Han";
  if(cp>=0x3040&&cp<=0x309F)return"Hiragana";if(cp>=0x30A0&&cp<=0x30FF)return"Katakana";
  if(cp>=0xAC00&&cp<=0xD7AF||cp>=0x1100&&cp<=0x11FF)return"Hangul";
  if(cp>=0x900&&cp<=0x97F)return"Devanagari";if(cp>=0x980&&cp<=0x9FF)return"Bengali";
  if(cp>=0xA00&&cp<=0xA7F)return"Gurmukhi";if(cp>=0xA80&&cp<=0xAFF)return"Gujarati";
  if(cp>=0xB00&&cp<=0xB7F)return"Odia";if(cp>=0xB80&&cp<=0xBFF)return"Tamil";
  if(cp>=0xC00&&cp<=0xC7F)return"Telugu";if(cp>=0xC80&&cp<=0xCFF)return"Kannada";
  if(cp>=0xD00&&cp<=0xD7F)return"Malayalam";if(cp>=0xD80&&cp<=0xDFF)return"Sinhala";
  if(cp>=0x590&&cp<=0x5FF)return"Hebrew";if(cp>=0xE00&&cp<=0xE7F)return"Thai";if(cp>=0xE80&&cp<=0xEFF)return"Lao";
  if(cp>=0x370&&cp<=0x3FF||cp>=0x1F00&&cp<=0x1FFF)return"Greek";if(cp>=0x530&&cp<=0x58F)return"Armenian";
  if(cp>=0x10A0&&cp<=0x10FF)return"Georgian";if(cp>=0xF00&&cp<=0xFFF)return"Tibetan";
  if(cp>=0x1000&&cp<=0x109F)return"Myanmar";if(cp>=0x1780&&cp<=0x17FF)return"Khmer";
  if(cp>=0x1200&&cp<=0x137F)return"Ethiopic";if(cp>=0x1400&&cp<=0x167F)return"Canadian";
  // 2026-09-10. Everything below was missing, and the omission did not merely
  // hide rows — it INVERTED them. A script script() cannot name counts as no
  // script at all, so Tai Dam's 35 Tai Viet surfaces were invisible and its 9
  // untransliterated Latin cells became the majority: the row was reported as
  // "Latin×9" with a single Lao outlier, i.e. the nine defects were the
  // baseline and the true script was not there. Any row in one of these
  // scripts had the same shape.
  if(cp>=0xAA80&&cp<=0xAADF)return"TaiViet";
  if(cp>=0xA000&&cp<=0xA4CF)return"Yi";
  if(cp>=0xA500&&cp<=0xA62B)return"Vai";
  if(cp>=0xAA00&&cp<=0xAA5F)return"Cham";
  if(cp>=0xABC0&&cp<=0xABFF)return"MeeteiMayek";
  if(cp>=0x1800&&cp<=0x18AF)return"Mongolian";
  if(cp>=0xA840&&cp<=0xA87F)return"Phagspa";
  if(cp>=0x700&&cp<=0x74F)return"Syriac";
  if(cp>=0x780&&cp<=0x7BF)return"Thaana";
  if(cp>=0x7C0&&cp<=0x7FF)return"NKo";
  if(cp>=0x2C80&&cp<=0x2CFF||cp>=0x3E2&&cp<=0x3EF)return"Coptic";
  if(cp>=0x16A0&&cp<=0x16FF)return"Runic";
  if(cp>=0x13A0&&cp<=0x13FF||cp>=0xAB70&&cp<=0xABBF)return"Cherokee";
  if(cp>=0x2D30&&cp<=0x2D7F)return"Tifinagh";
  if(cp>=0x1700&&cp<=0x171F)return"Tagalog";
  if(cp>=0x1B80&&cp<=0x1BBF)return"Sundanese";
  if(cp>=0xA980&&cp<=0xA9DF)return"Javanese";
  if(cp>=0x1A20&&cp<=0x1AAF)return"TaiTham";
  if(cp>=0x1950&&cp<=0x197F)return"TaiLe";
  if(cp>=0x1980&&cp<=0x19DF)return"NewTaiLue";
  if(cp>=0x1900&&cp<=0x194F)return"Limbu";
  if(cp>=0xA900&&cp<=0xA92F)return"KayahLi";
  if(cp>=0x10280&&cp<=0x1029F)return"Lycian";
  if(cp>=0x10300&&cp<=0x1032F)return"OldItalic";
  if(cp>=0x10330&&cp<=0x1034F)return"Gothic";
  if(cp>=0x10380&&cp<=0x1039F)return"Ugaritic";
  if(cp>=0x103A0&&cp<=0x103DF)return"OldPersian";
  if(cp>=0x10800&&cp<=0x1083F)return"CyproMinoan";
  if(cp>=0x10840&&cp<=0x1085F)return"ImperialAramaic";
  if(cp>=0x10900&&cp<=0x1091F)return"Phoenician";
  if(cp>=0x10980&&cp<=0x109FF)return"Meroitic";
  if(cp>=0x10A00&&cp<=0x10A5F)return"Kharoshthi";
  if(cp>=0x10A60&&cp<=0x10A7F)return"OldSouthArabian";
  if(cp>=0x10B00&&cp<=0x10B3F)return"Avestan";
  if(cp>=0x10B60&&cp<=0x10B7F)return"InscPahlavi";
  if(cp>=0x10C00&&cp<=0x10C4F)return"OldTurkic";
  if(cp>=0x10FE0&&cp<=0x10FFF)return"Elymaic";
  if(cp>=0x11000&&cp<=0x1107F)return"Brahmi";
  if(cp>=0x11F00&&cp<=0x11F5F)return"Kawi";
  if(cp>=0x12000&&cp<=0x1247F)return"Cuneiform";
  if(cp>=0x13000&&cp<=0x1342F)return"EgyptianHiero";
  if(cp>=0x14400&&cp<=0x1467F)return"AnatolianHiero";
  if(cp>=0x10000&&cp<=0x100FF)return"LinearB";
  if(cp>=0x17000&&cp<=0x18AFF)return"Tangut";
  if(cp>=0x18B00&&cp<=0x18CFF)return"Khitan";
  if(cp>=0x20000&&cp<=0x2FFFF)return"Han";   // CJK Ext B+ — Nôm, Sawndip
  return null;}
function surfScript(s){const cnt={};for(const ch of String(s)){const sc=script(ch);if(sc)cnt[sc]=(cnt[sc]||0)+1;}let best=null,bn=0;for(const[k,v] of Object.entries(cnt)){if(v>bn){bn=v;best=k;}}return best;}
const CHECK=process.argv.includes("--check");

// ---- the rule ----
// A row writes in ONE script. Every row that does not must be listed here, by
// name, with the reason. That is the whole rule, and it replaced a pair of
// numeric budgets (54 stray cells, 110 partial) on 2026-09-13 because the
// owner had reported the same row — pal, three Latin cells among 51 in
// Inscriptional Pahlavi — more than once and it kept not getting fixed.
//
// It kept not getting fixed because a number cannot be read. `54` does not say
// which rows, why they are there, or what would close them, so nothing ever
// dropped out of it and a new offender could slip in while the total stayed
// under budget. A list has to be argued with: to add a row you have to write
// the sentence, and a row whose sentence is "needs an orthography source"
// stays visible until someone finds one.
//
// Each entry says what is actually wrong, so the next person can pick one up
// without re-deriving it. Delete an entry when the row is clean; the guard
// will tell you if you deleted one too early.
const MIXED_OK = {
  // --- deliberate: the row's orthography really is mixed ---
  // Qiang rows write Sun Hongkai's (1991) transcription, which uses IPA χ for the uvular fricative (bəχmu,
  // χai tshu). A short word made only of χ and a vowel (yellow χaχa, χɑ) reads as Greek to the classifier.
  // Gap rally R02, 2026-11-17.
  qxs: 'Sun 1991 transcription uses IPA χ',
  cng: 'Sun 1991 transcription uses IPA χ',
  // Bonan (Bao'an) is written as ABVD / Robbeets transcribe it, with IPA χ (χəra); lake χu is a
  // short word of only χ and a vowel, which reads as Greek. 2026-12-07, review 887.
  peh: 'ABVD/Robbeets transcription uses IPA χ',
  // Sogdian is cited in the standard scholarly transliteration (Gharib, Sims-Williams), which
  // writes β γ δ θ with Greek letters inside Latin text. r108, 2026-10-15.
  sog: 'Sogdian transliteration uses Greek β γ δ θ by convention',
  // These two are NOT waiting to be converted, unlike everything below the
  // next divider. Both rows declare romanisation in meta.script, and the one
  // word involved has no Han spelling in the source at all — so there is
  // nothing to convert them TO, and a Han cell would have to be invented.
  nan: "Taiwanese: 1 Latin cell, `chocolate` = chio͘-kó͘-lè-tò͘ (POJ), among 77 Han. " +
       "meta.script is already 'Traditional Chinese / Pe̍h-ōe-jī (POJ)'. 教育部臺灣台語常用詞辭典 " +
       "entry 20528 has NO 漢字 field — it prints the romanisation alone and glosses it " +
       "\u501f\u81ea\u65e5\u8a9e\u300c\u30c1\u30e7\u30b3\u30ec\u30fc\u30c8\u300d. The Han form 芝居力 exists but en.wiktionary marks it " +
       "'dated in Taiwanese Hokkien', and writing 巧克力 instead would silently convert a " +
       "Japanese borrowing into a Mandarin one. Do not convert; the alternative is an empty cell. Later Latin cells: dopamine tô-phá-mín, sushi sú-sih (Japanese loan; iTaigi writes it in romanisation only, r-2026-10-11).",
  nan_pn: "Penang Hokkien: 1 Latin cell, `chocolate` = coklat, among 64 Han. meta.script is " +
       "already 'Han characters / Latin (mixed)'. The word is the Malay one taken whole; " +
       "en.wiktionary lemmatises it at `coklat` and its own Penang example sentences embed " +
       "the Latin inside Han text (我較合意食烏 coklat). There is no Han candidate, not even a dated one.",
  // --- needs an orthography source before the Latin cells can be converted ---
  // (yrk, arc, unr, yai and mn_cn were here and are gone on 2026-09-24: all
  //  five came back clean, which is the list doing what it was built to do.
  //  yrk's Nenets `earth`, unr's one Devanagari cell, yai's two Cyrillic and
  //  mn_cn's one Cyrillic were all converted in the rounds since; arc simply
  //  stopped mixing. The checker reported each as stale before it was removed.)
  // (pal was here and is gone: its three Latin cells were converted from
  //  MacKenzie's Concise Pahlavi Dictionary, pp. 6, 90, 94, on 2026-09-13 —
  //  the first row the list moved off by naming what it needed.)
  // (blt, iru, rhg and xsr left on 2026-10-01, flag round r23flags: Tai Dam's
  //  Latin cells converted to Tai Viet from the Tai Dam dictionary's letter key;
  //  Irula's Tamil cells romanised from DEDR / ASJP / LSI Tamil Nadu 2011;
  //  Rohingya ear কান → han from both Rohingya Bibles; Sherpa's Devanagari
  //  `we` respelled in Tibetan from a Sherpa dictionary.)
  vai: "Vai: 11 Latin among 29 Vai syllabary; only `three` had an exact sourced spelling in this pass.",
  yuy: "East Yugur: 1 Latin among 39 Cyrillic.",
  ale: "Aleut: 2 Latin among 40 Cyrillic.",
  huz: "Hunzib: 1 Latin among 46 Cyrillic — and see the EXCEPTIONS entry below; the palochka case is separate.",
  kho: "Khotanese: 1 Latin among 30 Brahmi.",
  cop: "Coptic: 3 Greek letters among 55 Coptic — ϭ ϣ are Demotic-derived and may belong; needs a Coptic orthography ruling.",
  onw: "Old Nubian: 1 Greek among 34 Coptic — same question as cop.",
  oar: "Old Aramaic: 5 Imperial Aramaic among 48 Hebrew — the mirror of arc, and the two rows should be settled together.",
  zkt: "Khitan: 4 Khitan among 19 Latin — the row is mostly Latin transcription because the script is undeciphered.",
  xlu: "Luwian: 8 Anatolian Hieroglyphs among 10 Latin — same shape as zkt.",
  za:  "Zhuang: 8 Han among 48 Latin — Sawndip beside the Latin orthography.",
  bfq: "Badaga: 3 Tamil among 41 Latin.",
  haj: "Hajong: 2 Bengali among 38 Latin.",
  pi_edu: "Pali (pedagogical): 1 Devanagari among 58 Latin.",
  kaa: "Karakalpak: 1 Cyrillic among 59 Latin.",
  yue: "Cantonese: 2 Latin among 66 Han — atsign (at) and the Wi-Fi loan, both written in Latin in Cantonese text.",
  zh: "Mandarin: 1 Latin among 85 Han — the Wi-Fi loan, written in Latin in Chinese text (read wāi-fài).",
  zh_db: "Northeastern Mandarin: 1 Latin among 76 Han — the same Wi-Fi loan as `zh`, and\n         for the same reason. The row only started reporting when round 9 filled nine of\n         its Han cells and settled which script it is in; the Latin cell was always there.",
  // These four write the Wi-Fi loan in Latin even though the row is otherwise
  // native-script and the reading is native (Japanese wai-fai, Russian vajfaj,
  // etc.). The everyday written form really is "Wi-Fi"; see words/wifi.js.
  ja: "Japanese: 1 Latin among the Han/kana row — the Wi-Fi loan, written \"Wi-Fi\" in Japanese text (read ワイファイ).",
  ja_osa: "Osaka Japanese: 1 Latin among the Han/kana row — the Wi-Fi loan, written \"Wi-Fi\" as in Japanese text (read ワイファイ); added 2026-10-03 for dialect parity with ja.",
  ja_aom: "Aomori Japanese: 1 Latin among the Han/kana row — the Wi-Fi loan, written \"Wi-Fi\" as in Japanese text (read ワイファイ); added 2026-10-03 for dialect parity with ja.",
  ja_hak: "Hakata Japanese: 1 Latin among the Han/kana row — the Wi-Fi loan, written \"Wi-Fi\" as in Japanese text (read ワイファイ); added 2026-10-03 for dialect parity with ja.",
  ja_kyo: "Kyoto Japanese: 1 Latin among the Han/kana row — the Wi-Fi loan, written \"Wi-Fi\" as in Japanese text (read ワイファイ); added 2026-10-03 for dialect parity with ja.",
  ja_hir: "Hiroshima Japanese: 1 Latin among the Han/kana row — the Wi-Fi loan, written \"Wi-Fi\" as in Japanese text (read ワイファイ); added 2026-10-03 for dialect parity with ja.",
  ja_kg: "Kagoshima Japanese: 1 Latin among the Han/kana row — the Wi-Fi loan, written \"Wi-Fi\" as in Japanese text (read ワイファイ); added 2026-10-03 for dialect parity with ja.",
  ja_sd: "Sendai Japanese: 1 Latin among the Han/kana row — the Wi-Fi loan, written \"Wi-Fi\" as in Japanese text (read ワイファイ); added 2026-10-03 for dialect parity with ja.",
  ko: "Korean: USB 메모리 (usbstick, 2026-11-12) keeps the letters USB in Latin, as Korean text writes it (read 유에스비).",
  wuu: "Shanghainese: U盘 (usbstick, 2026-11-12), the Mandarin word with the Latin letter U, as written in Chinese text.",
  zh_tw: "Taiwan Mandarin: 1 Latin among the Han row — the Wi-Fi loan, written in Latin in Chinese text (read wāi-fài), as zh.",
  el: "Greek: 1 Latin among the Greek row — Wi-Fi, usually written in Latin in Greek text (read γουάι-φάι).",
  be: "Belarusian: 1 Latin among the Cyrillic row — Wi-Fi, usually written in Latin, as in Russian (read вайфай).",
  ru: "Russian: 1 Latin among Cyrillic — the Wi-Fi loan, usually written \"Wi-Fi\" (informal вайфай).",
  uk: "Ukrainian: 1 Latin among Cyrillic — the Wi-Fi loan, usually written \"Wi-Fi\".",
  bg: "Bulgarian: 1 Latin among Cyrillic — the Wi-Fi loan, written \"Wi-Fi\" in bg.wikipedia running text (transcription уайфай). r69, 2026-10-08.",
  ba: "Bashkir: 1 Latin among Cyrillic — the Wi-Fi loan, written \"Wi-Fi\" as in the kaa/kk/tk rows and in Russian. Review 819, 2026-11-20.",
  he: "Hebrew: 1 Latin among Hebrew — the Wi-Fi loan, usually written \"Wi-Fi\" in Hebrew text.",
};

// Two tiers, one defect. A minority script in a row is either a stray cell
// (<=3) or a row that never finished being converted (4+). The old code
// dropped the second silently — `if(n>3)continue;` — on the theory that more
// than three cells must be deliberate. Tai Dam is why that theory is wrong: 9
// of its 45 surfaces sat in untransliterated Latin (earth i name rain snow
// stone we wheel white) among 35 in Tai Viet, and the cap said nothing. The
// bigger the leak, the quieter this guard was.
//
// Japonic orthography genuinely mixes kanji and kana, and every ja_* row does
// it. That is the one exemption, and it is a rule rather than a list.
const JAPONIC=/^(ja|ja_[a-z0-9]+)$/;
function japonicMix(code,dom,sc){
  if(!JAPONIC.test(code))return false;
  const kana=x=>x==="Hiragana"||x==="Katakana";
  return (dom==="Han"&&kana(sc))||(kana(dom)&&(sc==="Han"||kana(sc)));
}

const flags=[],partial=[];
for(const[code,d] of Object.entries(LD)){
  const per={},wScr={};
  // A cell is either [surface, ipa] or a rich {form, ipa, …} evidence object.
  // Reading e[0] on the 22 rich cells yielded undefined, which stringifies to the
  // Latin word "undefined" — that is where `och / n99 = undefined  (Latin among
  // Han×56)` came from. A checker defect, not a data one (2026-08-30 review).
  const surfOf = (e) => (Array.isArray(e) ? e[0] : (e && e.form));
  for(const w of WORDS){const e=W[w].data[code];const sf=surfOf(e);if(!sf||sf==='—')continue;const b=surfScript(sf);if(!b)continue;wScr[w]=b;per[b]=(per[b]||0)+1;}
  const scripts=Object.entries(per).sort((a,b)=>b[1]-a[1]);if(scripts.length<2)continue;
  const[dom,domN]=scripts[0];if(domN<5)continue;
  for(const[sc,n] of scripts.slice(1)){
    if(dom==="Han"&&(sc==="Hiragana"||sc==="Katakana")&&!JAPONIC.test(code))continue; // zh/ko rows quoting kana
    if(japonicMix(code,dom,sc))continue;
    const words=Object.entries(wScr).filter(([w,ws])=>ws===sc).map(([w])=>w)
      .filter(w=>!EXCEPTIONS.has(code+"|"+w));
    if(!words.length)continue;
    if(n>3){partial.push({code,name:d.name,outlier:sc,n,dom,domN,words});continue;}
    for(const w of words)flags.push({code,name:d.name,word:w,surface:surfOf(W[w].data[code]),outlier:sc,dom,domN});
  }
}
const partialCells=partial.reduce((a,p)=>a+p.words.length,0);

// The rule, applied: a row not in MIXED_OK may not mix scripts at all.
const offenders = new Map();
for (const f of flags) offenders.set(f.code, (offenders.get(f.code) || 0) + 1);
for (const p of partial) offenders.set(p.code, (offenders.get(p.code) || 0) + p.words.length);
const unlisted = [...offenders.entries()].filter(([c]) => !(c in MIXED_OK));
const stale = Object.keys(MIXED_OK).filter(c => !offenders.has(c));

if(CHECK){
  console.log("rows mixing scripts without a MIXED_OK entry: "+unlisted.length);
  for (const [c, n] of unlisted) console.log("  "+c+"  "+n+" cell(s) — add a MIXED_OK entry saying why, or convert them");
  for (const c of stale) console.log("  note: MIXED_OK entry '"+c+"' is clean now — delete it");
  console.log("stray-script surfaces: "+flags.length);
  console.log("partially-converted rows: "+partial.length+" ("+partialCells+" cells)");
  for(const f of flags)console.log("  "+f.code+" / "+f.word+" = "+JSON.stringify(f.surface)+"  ("+f.outlier+" among "+f.dom+"×"+f.domN+")");
  for(const p of partial)console.log("  * "+p.code+" "+p.name+": "+p.outlier+"×"+p.n+" among "+p.dom+"×"+p.domN+" — "+p.words.join(" "));
  process.exit(0);
}
console.log("script consistency — a surface must be written in its row's script\n");
console.log("STRAY (<=3 cells in a foreign script): "+flags.length);
for(const f of flags)console.log("  "+f.code+" / "+f.word+" = "+JSON.stringify(f.surface)+"  ("+f.outlier+" among "+f.dom+"×"+f.domN+")");
console.log("\nPARTIALLY CONVERTED (4+ cells, the tier the old cap hid): "+partial.length+" row(s), "+partialCells+" cells");
for(const p of partial)console.log("  "+p.code.padEnd(10)+String(p.name).slice(0,26).padEnd(27)+p.outlier+"×"+p.n+" among "+p.dom+"×"+p.domN+"\n"+" ".repeat(12)+p.words.join(" "));
