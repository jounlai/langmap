# Review rally 2026-12 — rounds 4 and 5 (closed)

Rounds 4 and 5 of the owner's 10 (2026-12-10) produced 681 edits. All were applied except one, which was merged by hand: rounds 4 and 5 had both inserted the same CSS rule into trivia_reader.js, so the copy was removed and the two tap-target rules were merged into one.

## Reading material, English and Japanese (60 articles)
- **Range:**
  - Round 4: hiccup → fish (the word stories).
  - Round 5: hello → mother.
- **Edits:** unmeasured superlatives cut ("the most feared name in European history", "one of the most stable words"), framing openers cut ("opens a door", "a good story of its own"), run-ons and long paragraphs split, Japanese 翻訳調 removed.
- **Facts kept:** numbers, forms and buttons are unchanged, checked by script.

## Data
- **Word Order Map, egy:**
  - 70 hieroglyph spellings used the forearm sign 𓂝 (ꜥ) where their own transliteration has the vulture ꜣ; they now have 𓄿.
  - ꜥnḫ "living" was spelled 𓂋𓈖𓐍; it now starts with the forearm 𓂝, as its transliteration ꜥnḫ requires.
- **Word Order Map, other rows:**
  - fa #53 had a doubled ZWNJ.
  - ga #92 dumpaí → domplagáin (Foclóir).
- **Language metadata:**
  - Pins sat away from the town their own row names: Udi in Nij, Jaqaru in Tupe, North Frisian in Bredstedt, Nzima in Axim, Hote, and ten more in round 5. They were moved using Wikipedia or Glottolog coordinates.
  - Subgroups that do not exist were corrected against Glottolog (Tsakhur, Hdi, Daba).
  - Udi now lists Georgia and Norman lists France, as their descriptions say.
  - The Itbayaten ISO claim was corrected.
- **Han Map:** 6 Kunming, Chongqing and Nanning cells were brought in line with the MCPDict tables that the rows cite.

## UI
- **namemap.html:**
  - "Qurʼan" was left in Latin letters in the background text in ar, he, hi, ru, uk, zh, yue, ko and th (85 places); it is now translated.
  - Two CSS fixes.
- **timemap.html:** no more synthetic italics on historical labels in non-Latin scripts.
- **Shared trivia reader:** letter-spacing is normal for CJK, Thai and Arabic eyebrows, and phone tap targets are larger.

CLOSED.
