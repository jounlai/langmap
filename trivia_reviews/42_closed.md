# Review rally 2026-12 — rounds 7 and 9 (closed)

Rounds 7 and 9 of the owner's 10 (2026-12-10) produced 449 edits (286 + 163). All applied cleanly.

## Reading material, English and Japanese (60 articles)
- **Range:**
  - Round 7: husband → dragon (Word Map), kanbun → korea-kuk-ja (Han Map).
  - Round 9: clerical-change → wu-zetian (Han Map), John → Joseph (Name Map).
- **Edits:** long paragraphs and run-ons split, rhetorical-question openers replaced by the fact, self-summarising closers and 〜のである endings cut, headings matched to their sections (Tangut "Digital Encoding", Khitan without the question mark), unmeasured superlatives softened (Chữ Nôm "best-known work").
- **Facts kept:** numbers, forms and buttons unchanged, checked by script. Titles are unchanged (a title changes in all 19 languages or not at all).

## Data
- **Han Map:**
  - 熱 Old Japanese go-on netu → neti (ネチ), as the row writes every -t final (舌 ゼチ, 雪 セチ).
  - 父 Nanning Tingzi Pinghua fu³³ → fu²², the cited table's reading for "father" (³³ is the honorific sense).
  - 上 Zhongyuan Yinyun keeps the -i- medial (ʂiaŋ), as 長 does.
  - 八 Taiyuan IPA pɐʔ, 坐 Middle Korean IPA ts͈, 熱 kan-on IPA [dzetsɯ], 茶 Old Sino-Vietnamese Hanoi [tɕ], 女 Quanzhou lír [lɯ] (the lú/lír split had no source).
- **Time Map:**
  - The Nepal (Vikram Samvat) table ran out at the end of 2083 VS (14 April 2027); 2084 and 2085 VS added (Hamro Patro, nepali-date-converter and bikram-sambat agree day for day). Note updated in 19 UIs; I18N_VERSION 10 → 11.
  - Bahá'í row returned nothing from January 2065; fixed. Byzantine years ≥ 10000 AM fixed.
- **Language metadata:**
  - Belgian Dutch had shown the Osage description in all 19 UIs since a41117fd4 (2026-07-23); nl_be text restored and the intended correction applied to osa.
  - Duplicate keys silently dropping sources (aau, qxq) and a dead unattestedReason (kpf) merged.
  - Glottolog: Alsatian alsa1241, Walliser German (Upper Wallis) corrected.
  - Krio L1/L2 split per Ethnologue 27; Wichita "Extinct as L1 (last speaker d. 2016)".
  - Old Japanese did have voiced (prenasalized) obstruents; ojp description fixed in en/ja/ko/zh.
  - Penang "UNESCO City of Gastronomy" claim removed; Tupi: Anchieta's 1595 grammar is not the earliest in South America (Santo Tomás 1560).
- **Word Map Egyptian row:** all 112 cells checked sign by sign; none has the 𓂝/𓄿 slip found in the Word Order Map.

## UI
- **SEO pages (seo/lib.php, needs the manual deploy):** RTL breadcrumbs pointed backwards; trivia tables broke words mid-word on phones; top-bar links, language select and pronunciation buttons under 32 px; hub subtitle and footer jargon ("server-rendered, crawlable") rewritten plainly in EN/JA.
- **tree.html:** 36 historic/minority-script native names (cuneiform, Egyptian, Tangut, Gothic, Old Turkic, Yi, Mongolian, Brahmi) were tofu on phones; the self-hosted subsets are now declared. Expand/collapse buttons 32 px.
- **ipa_synth.html:** example chips translated in the Japanese UI.
- **/sinosphere/:** topic chips and tag links 32 px tall.

## Left open (owner's call or needs a source)
- Han Map: ptai 骨 presyllable; gan 飛/灰/手 vs the MCPDict Nanchang table; yue_mo 死 main reading; nan_th cells missing from the cited table; ko_hun 三.
- Metadata: nan_pn, pam, tig, tji speaker counts disagree between sources; gor region (Gorontalo province since 2000); yue_gz subgroup.
- Osage has no self-hosted font subset (tofu on phones).
- 17 translations still carry some EN/JA wording that was cut (superlatives in chu-nom, cjkv-false-friends closer).

CLOSED.
