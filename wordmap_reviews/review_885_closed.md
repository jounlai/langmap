# Review 885 — six new basic words: flower, grass, river, ice, wing, laugh

2026-12-07. Follows review 884. Same pipeline as review 883: lexibank CLDF sheets (49 repos) split into 17 language-group sheets, one drafting agent per sheet, every cell reopened by a separate verifier against its named source, then my merge decisions.

## Result
761 languages, 2,777 cells (flower 533, grass 485, river 415, ice 390, wing 462, laugh 492). The map has 232 words.

Drafted 2,845; dropped at merge 16; verifier pass 2,753 ok, 26 fixed, 50 dropped; 2 dropped by me after verification.

## My decisions
- **Deferred words:** old (age vs. worn-out senses split across languages) and day (colexified with sun in many rows). this/that/not stay deferred from batch 9.
- **Sinitic river:** empty in every Sinitic row. Wiktionary 河 has "Yellow River" first; liusinitic maps RIVER to 江; no dialect-synonym module says which of 河/江/溪 each place uses.
- **Dropped at merge:**
  - ja_chu laugh 笑ふ waɾaɸu: medial ɸ is anachronistic after ハ行転呼.
  - ce river хи: the row's water word, first gloss "water".
  - bo flower, bo grass: Lhasa contour tones do not match the row's word-tone notation.
  - fon river: the same item as LAKE in Lefebvre & Brousseau.
  - cic flower: the entry says it follows a plant name (bound form).
  - ay ice: Wiktionary and IDS differ in a vowel.
  - pjt flower puṯipulawa: single source, looks like puṯi + a loan of "flower".
  - djr laugh: single source, may be a bare root.
  - Translation-table-only cells: nmn ice, crx grass, ia grass/wing, vo ice, kbp river, bci river.
- **Dropped after verification:**
  - agr river namak: the row's fish word; the two datasets may share one source.
  - bwi flower íiwi: single source, identical to the row's salt.
- **Verifier fixes accepted:**
  - es_ar/es_uy ice ˈjelo.
  - fr_qc grass aɛ̯ʁb.
  - kw bleujen.
  - Slavic laugh reflexive citations: rsk шмеяц ше, csb smiôc sã.
  - h_vedic visarga ɦ.
  - Tuvan grass оът òt and ice дош dòʃ keep the source's low tone. Without it, grass would be homophonous with the row's fire от ot.
- **Verifier drops kept as drops:**
  - Translation-table-only cells (Shor, Dolgan, Koryak, Tigrinya, Sidamo, Wolaytta, Beja, Comorian, Tsonga, Efik and others).
  - osx/tpi river: water first.
  - pban flower/grass/wing: Wiktionary cites them with class prefixes; the row uses bare stems.
  - Two-source splits: lg grass/ice, kg laugh, lkt laugh, ku flower/ice, zh_jn wing.
- **Kept (drafter hesitations):**
  - hi ice बर्फ़: three sources give ice.
  - vi ice "nước đá / băng": both are sourced, so the cell gives both words.
  - ja 翼 tsɯbasa for wing (羽 hane is first glossed "feather"); dialect rows with only hane/hani are left empty.

## Guards
- Stress mark removed on monosyllables: fi jää, id es.
- ko_jl 얼음 written əɾɯm, following the row's ㅓ = ə.
- Tone-policy budget 58 → 60: agr flower yagkúg and jiv wing nánape follow those rows' existing habit (accent in the surface, none in the IPA).
- Sinitic character-reading lock updated: zh_nj 花 xua (new flower) vs the older ladybird 花和尚 xuɒ.
- Intra-row duplicates locked. All are sourced colexifications or homographs:
  - ice = snow: the South Asian बर्फ़ type, am በረዶ, zu iqhwa.
  - feather = wing.
  - Mande ba "mother / river".
  - vi_c/vi_s bông "cotton / flower".
  - p_jpn *pana "flower / nose".
  - Nganasan сыр "ice / salt / white".
  - Sango kongö "rainbow / flower".
  - Tonal homographs whose tones differ only in the IPA: lo ຫົວ, kac mani, lus thla.
- Partial-word dialect-parity budget added for the six words.
- Fonts:
  - The Jigmo2 subset now also carries the Nôm 𦹵 U+26E75 (cỏ) and 𫅩 U+2B169 (cánh).
  - The Tai Viet, Cuneiform and Egyptian subsets were regenerated for the new cells.
- check_all: ✓ all guards clean.

Etymological routes for these six words: separate pass (not in this review).

CLOSED.
