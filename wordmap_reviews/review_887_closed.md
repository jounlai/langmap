# Review 887 — six new basic words: sky, lake, year, rope, sing, wash

2026-12-07. Follows review 886. Same pipeline as review 885: lexibank CLDF sheets split into 17 language-group sheets, one drafting agent per sheet, every cell reopened by a separate verifier against its named source, then my merge decisions.

## Result
720 languages, 2,657 cells (sky 520, lake 458, year 524, rope 384, sing 400, wash 371). The map has 238 words.

Verified 2,715 cells: 2,625 ok, 36 fixed, 54 dropped. I dropped 4 more after verification.

## My decisions
- **Dropped after verification:**
  - ojp lake: written 水海, and the source does not attest its reading. The usual early word was あふみ 淡海.
  - ojp sing: only the inflected 宇多比 is attested. 歌ふ in kanji+kana does not match the row's man'yōgana style.
  - zh_hf wash: the source reading is garbled (it contains a Thai character).
  - pa wash: the source IPA tʰoː˨ does not follow the row's notation (ਧ = t + low tone). Converting it would be my own derivation.
- **Verifier drops kept as drops:**
  - Sinitic localities with no dialect-usage source for 湖/唱/年, where Wiktionary gives only character readings: wuu, mnp, yue_ts/dg/nn, hak_tw/hl, cpx, nan_qz/zz/ph/pn, wuu_hz/jh, zh_km/wh/jiao/zz/lz, cnp.
  - Two sources, two words: goh rope, hy_grab year, cv sky, su sing, ceb rope, jmc sky, yrl rope.
  - First gloss is another sense: haw sing mele (song), ani lake (pond), ki sing (dance), nbl sing (agree), nmn sky (sky god), mmd lake (pond), gun lake (bed).
  - gqu: the sources are other Gelao varieties than the row's ABVD Wanzi.
  - Other drops:
    - asu year: the CLDF list is misaligned.
    - myx sing: bare stem only.
    - chr year: a counted "one year" form.
    - khb/syc wash: narrower senses.
    - wym year: no IPA given.
    - p_jpn sky: unreferenced original-research page.
- **IPA fixes:**
  - Bare affricates got tie bars (shn, th, hmn).
  - IPA g → ɡ (moc, pban, tob, xct, jup, ha, tue).
  - Stress marks removed on monosyllables (et/vep järv, kw lynn, vep voz').
  - Glottal-stop apostrophes → ʼ (itl, ksb, nym).
  - paus sing qujaS.
  - vi_c wash ɹɨə˧˩˨.

## Guards
- Level tones follow each row's habit: cjy ˩˩ → ˩ (lake, rope, year), kac ˧˧ → ˧ (rope, year).
- ojp year 登斯 təsi locked as circular: Old Japanese is the evidence that Proto-Japonic *təsi is built on, and ə for otsu-rui o is the row's notation.
- pt_br year ˈɐ̃nu allowed: Brazilian Portuguese nasalises the vowel before n, as the row already writes in ˈʃĩnɐ and ˈnõmi.
- peh is allowed a mixed script: the ABVD/Robbeets transcription uses IPA χ.
- Intra-row duplicates locked. All are sourced colexifications or homographs:
  - 해 sun/year, vi năm five/year
  - Turkic kök blue/sky, nyanja lake/sea, mn hear/sing
  - others of the same kind
- Partial-word dialect-parity budget added for the six words.
- Sinitic character-reading lock updated (zh_nj 天空 tʰien).
- Fonts:
  - Jigmo2 subset adds the Nôm 𦀊 dây, 𣳮 rửa and 𢆥 năm (now ten glyphs).
  - Noto Sans Yi and the IPA font subsets were regenerated.
- check_all: ✓ all guards clean.

Etymological routes for these six words: separate pass (review 888).

CLOSED.
