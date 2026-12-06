# Review 883 — six new basic words: who, what, all, many, round, grease

2026-12-06. Follows review 882. Same pipeline as review 881: lexibank CLDF sheets (47 repos) split into 17 language-group sheets, one drafting agent per sheet, every cell reopened by a separate verifier against its named source, then my merge decisions.

## Result
727 languages, 2,519 cells (who 583, what 543, all 347, many 369, round 323, grease 348). The map has 226 words.

Verifier pass: 2,484 ok, 29 fixed, 37 dropped, 17 dropped by me after verification.

## My decisions
- **Deferred words:** this/that (deixis systems with 2–4 terms do not fit one cell) and not (often an affix, not a word).
- **Dropped at merge:**
  - ko_kp, every cell: no North Korean source.
  - Every Sinitic 全部 "all": a compound adverb "the whole", not the quantifier.
  - all where the only source gives "everyone / all of it" or a phrase: tr, az, ti, srn, mrj, mdf, krl, vep, p_jpn, p_ryu.
  - Proto rows with one source only: pban grease, pafa many.
  - oko who, ko_bus what, ja_oki grease, tlh all, io who, af many, yue_ts who, doi what, quz/quy round, pis many.
- **Dropped after verification:** io what, enm grease, non grease, non round, mk all, ady grease, yrl what, ar_eg all, rmy all, zh_km round, och who, zh_cd grease, zh_sc grease, mi many, swi what, tdd what, sda grease.
- **Verifier drops kept as drops:** es_an (no Andalusian source, as in batch 8), en_em what/round/grease, lad who, guu who/what, and the cells where the source glossed a different sense first.
- **Kept:** ja 全て, ko 모두, and the Japanese and Korean dialect cells confirmed in JLect, kotobank and 우리말샘. Zhuang many 𫯓 and grease 𦛨 are in Sawndip object form.

## Guards
- IPA: ASCII g → ɡ in 9 cells; apostrophes unified to ʼ in luo, ckt, itl; ab ә (Cyrillic) → ə; da fedt stress mark removed (monosyllable).
- Chao level tones aligned with the row: wuu_jh, wuu_sz, wuu_hz who; zh_jh what.
- Sinitic whole-word readings locked (wuu_sz 啥人 etc., Wiktionary dialect synonyms).
- Intra-row duplicates locked: all are sourced homonyms or one interrogative glossed for both who and what (lt/lv/ltg kas, co chì, tzm ⵎⴰⵢ, hts thame, Māori/Hawaiian wai, Hungarian mi, Turkic/Uralic май "butter/grease").
- Partial-word dialect-parity budget added for the six words.
- Fonts: Jigmo2 subset now carries 𦛨 U+266E8, 𫯓 U+2BBD3, 𫢗 U+2B897; Old Persian subset regenerated for 𐎽.
- check_all: ✓ all guards clean.

CLOSED.
