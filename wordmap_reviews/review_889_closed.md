# Review 889 — six new basic words: back, fruit, fog, heavy, dig, spit

2026-12-07. Follows review 888. Same pipeline as review 887: lexibank CLDF sheets split into 17 language-group sheets, one drafting agent per sheet, every cell reopened by a separate verifier against its named source, then my decisions.

## Result
665 languages, about 2,430 cells (back 441, fruit 421, fog 400, heavy 471, dig 396, spit 306). The map has 244 words.

Verified 2,470 cells: 2,400 ok, 35 fixed, 34 dropped. I dropped 1 more after verification.

## My decisions
- **Words chosen:** back, fruit, fog, heavy, dig, spit. These are Swadesh-207 leftovers with one clear sense each; this/that/not/old/day stay deferred. The row context now also carries "small", so heavy follows each row's adjective citation form.
- **Japanese and Korean:**
  - Japanese fruit is 実 mi, the plant-fruit word (Wiktionary first gloss; NKD み①). 果物 is the food sense.
  - Japanese spit is 唾を吐く (WOLD "tsuba o haku"). Korean spit is 뱉다, a headword on its own in 표준국어대사전.
  - Korean fruit is 열매; 과일 is defined as an edible 열매.
  - Dialects keep only cells with a regional source: ja_kyo 重たい and 実 miː (ABVD Kyoto); Jeju 등땡이, 으남, 베다, 바끄다 (우리말샘 방언).
- **Dropped after verification:** ja_hak spit 吐く. The standard row gives 唾を吐く; bare 吐く also means "vomit", and the Fukuoka list does not narrow it.
- **Verifier drops kept as drops:**
  - The first gloss is another sense:
    - mn/mn_cn back нуруу (spine)
    - cv fruit (food)
    - lez/mrq fog (cloud)
    - mad fog (dew)
    - hil/war/tpn spit (saliva)
    - chb/moc/mbc back (lower or upper back only)
    - afb/ar_gulf fruit ميوة (dated)
  - Two sources give two different words:
    - ast back
    - bbc fruit/fog/dig
    - bug fruit
    - mqy dig
    - sas spit
    - lus back
    - mni heavy
    - peh back/fruit
    - hak_cn heavy (reading)
    - chb fruit
  - Swadesh-appendix-only: tpi back/dig.
  - A list the compiler flagged as uncertain: mqy/nia spit.
  - A composed Sinitic reading: cpx back.
  - A label that is not reconstructed for the stage: ptrk spit.
- **Verifier fixes accepted:**
  - Each row's own notation: ɾ for ר/ર/ర/ರ (hy_grab, gu, te, kn, or), tʃ/ɲtʃ in Telugu, Manggarai v and ⁿd, Tày unreleased k̚, the Ubykh translit, an Igbo tone mark, Lusoga d̪, Yucatec high tone.
  - Length and quality: no tʊŋː, is ávöxtur, scn ˈnɛɡɡja, fr_qc luːʁ.
  - vi_nom dig 陶 (Wiktionary lists it first for đào).

## Guards
- Notation:
  - IPA g → ɡ: btx, jya, tob.
  - Rapa Nui pagahaʻa now uses the row's ʻokina.
  - ko_jl 열매 written jəlmɛ, following the row's ㅓ = ə.
  - Archi note quotes the Cyrillic form, not IDS's Latin macron.
- Guard fixes:
  - glide_notation_check now knows Hungarian gy/ny/ty digraphs. gyümölcs /ˈɟymøltʃ/ had been flagged as a y-glide.
  - Sinitic Mandarin-shape debt 83 → 85: nan_xm/nan_te fog 雾 (Wiktionary dial-syn lists 霧 for Xiamen and Chaozhou).
  - Sinitic character-reading lock updated: zh_tw 水果 has a third tone 214 against the row's ˧˩˧.
  - Intra-row duplicates locked. All are sourced colexifications or homographs:
    - cloud = fog in 13 rows
    - egg = fruit (ace/jra boh, fud fua)
    - he כבד heavy/liver
    - hmn txiv fruit/father
    - my လေး four/heavy
    - Newar सि fruit/louse
- Partial-word dialect-parity budget added for the six words.
- Fonts:
  - Jigmo2 subset adds 𩩍 (cdo/nan back) and the Nôm 𦝄 lưng.
  - New Jigmo3 subset for the Nôm 𱢒 nặng (U+31892).
  - Yi, Cuneiform and Tangut subsets regenerated; their ?v= updated.
  - IPA fonts rebuilt.
- check_all: ✓ all guards clean.

Etymological routes for these six words: separate pass (review 890).

CLOSED.
