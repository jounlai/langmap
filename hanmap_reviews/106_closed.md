# Han Map review 106 — rally 2027-01-03 round 6 of 20 (六霧年豬牙王行:2買長:1我)

10 threads: nine row-group slices (reviewer → worker → reviewer re-evaluation) and one meta/gloss slice. Edits are applied by the orchestrator only when the worker verified them against the row's own cited source and the reviewer did not push back.

Applied 17 edit(s); 0 edit(s) could not be applied (current value had changed or was mistyped) and are listed at the end.

## Slice mandarin (zh,zh_sc,zh_cd,zh_cq,zh_xa,zh_km,zh_jn,zh_kf,zh_hf,zh_nj,zh_jh,zh_tj,zh_lz,zh_db,zh_wh,zh_jiao,zh_gl,dng,zh_tw,zh_yuan,zh_phagspa)

### Reviewer self-introduction (ペルソナ自己紹介)
I am a Sinitic dialectology reviewer. I checked each Mandarin city row against the MCPDict town tables it cites, Wiktionary zh-pron (m-s, m-x, m-nj, dg) and the MOE 重編國語辭典 (via moedict), keeping to each row's own notation.

No issues found.

**File status: CLOSED**

## Slice yue-pinghua (yue,yue_ts,yue_gz,yue_dg,yue_nn,yue_bb,yue_dz,yue_zs,yue_hk,yue_mo,cnp,cnp_gl,cnp_jh,cnp_sg)

### Reviewer self-introduction (ペルソナ自己紹介)
Yue/Pinghua dialect-table reviewer. I check each cell against the MCPDict town table or Wiktionary zh-pron line that the row itself cites, and read each table's own glosses and tone keys.

### Issues found
0. 王 cnp_jh [surface] `surface "uãŋ²¹²" / ipa "uãŋ˨˩˨"` → `surface "uãŋ²¹" / ipa "uãŋ˨˩" (the 'king' reading). Optionally keep uãŋ²¹² as a second variant labelled for the surname sense.` — Wrong sense. The 嘉禾普滿 table gives two readings glossed by sense: 王 uãŋ2 '1姓' (surname) and 王 uãŋ5 '2大~' (大王, king). The character's gloss here is 'king', but the cell holds the surname reading uãŋ2 (212). Tone 5 in this table is a plain 5, not 5w (the table marks 5w explicitly), so by the row's tone key it is 21. (source: MCPDict tools/tables/output/嘉禾普滿.tsv: lines '王	uãŋ2	1姓' and '王	uãŋ5	2大~'; tone key in the row meta: 5=21; medium)
1. 霧 cnp [variants] `surface "mu²²" / ipa "mu˨˨", no variants` → `variants: [{surface "mœk⁵", ipa "mœk̚˥", label "白讀"}, {surface "mu²²", ipa "mu˨˨", label "文讀"}]. mœk⁵ comes from tone 7a=5; use the row's usual IPA for checked syllables (e.g. the 鼻 pɐt² cell).` — A colloquial reading that the source gives is missing. The 南寧亭子 table has 霧 mœk7a glossed '(語)落[lak24]~,落霧,本字霧' (colloquial 'it is foggy', with 霧 named as the etymological character), plus mu6 '霧水,大霧' and fu6 '老派' (older speakers). The row already uses 白讀/文讀 variants for this kind of split (母, 夜, 鼻, 無, 虹 …). This is optional: the note also cites Tai-Kadai comparisons, so the orchestrator may judge the 本字 claim too uncertain. (source: MCPDict tools/tables/output/南寧亭子.tsv: '霧	mœk7a	(語)落[lak24]~,落霧,本字霧…', '霧	mu6	霧水,大霧', '霧	fu6	老派'; low)
2. 年 cnp_gl [variants] `surface "nin¹³" / ipa "nin˩˧" (no variants)` → `Consider nin³⁵ / nin˧˥ (the '三~,五~' counting-years reading) as the headline, or add both readings as sense-labelled variants: nin³⁵ '三年、五年' and nin¹³ '過年'.` — The 臨桂兩江 table splits 年 by sense: nin1 (35) glossed '三~,五~' (year as a unit of counting) and nin2 (13) glossed '过~' (to celebrate New Year). The cell shows only the 過年 reading. For the gloss 'year', the counting reading arguably fits better, and it is missing altogether. (source: MCPDict tools/tables/output/臨桂兩江.tsv: '年	nin1	三~,五~' and '年	nin2	过~'; tone key in the row meta: 1=35, 2=13; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — Confirmed in the MCPDict table 嘉禾普滿: 王 uãŋ2 is glossed '1姓' (surname) and 王 uãŋ5 is glossed '2大~' (大王, king). Tone 5 is plain, not 5w, so by the row's tone key (5=21) it is uãŋ²¹. The character's gloss is 'king', so the headline should be the 大王 reading. This row's variants are all 白讀/文讀 pairs and the surname sense is not needed for this gloss, so only the headline changes. [checked: https://raw.githubusercontent.com/osfans/MCPDict/master/tools/tables/output/嘉禾普滿.tsv (lines '王\tuãŋ2\t1姓', '王\tuãŋ5\t2大~'); cnp_jh meta tone key 5=21]
1. HOLD — The source lines are as quoted, but the colloquial reading mœk7a is tagged '(語)', not '(白)'. Every 白讀/文讀 pair in the cnp row (母, 夜, 鼻, 兒, 弟, 無 mo4, 虹 kaŋ3) comes from a reading the table marks (白) or 白. The (語) readings are not used as 白讀: for example 無 mo3 '(語)南~佬' is not in the row. The note also bases its 本字 claim on Tai-Kadai comparisons (邢公畹, 陳孝玲), which points to a possible substrate word rather than a true colloquial reading of 霧. Labelling it 白讀 would break the row's convention and overstate the source, so the cell stays mu²². [checked: https://raw.githubusercontent.com/osfans/MCPDict/master/tools/tables/output/南寧亭子.tsv (霧 fu6 老派 / mœk7a (語)… / mu6 霧水,大霧; compared the (白)/(語) tagging of 無, 兒, 弟, 虹, 母, 夜, 鼻)]
2. APPLY (applied by orchestrator) — Confirmed in the MCPDict table 臨桂兩江: 年 nin1 is glossed '三~,五~' (year as a unit of counting) and 年 nin2 is glossed '过~' (New Year). By the tone key (1=35, 2=13) these are nin³⁵ and nin¹³. The cell has only the 過年 reading, and the reading for plain 'year' is missing. Other rows already use sense-labelled variants with the headline equal to the first variant (上 yue/yue_ts, 行 yue_zs/yue_nn). I made the counting-year reading the headline to match the gloss 'year', as with 王, and kept nin¹³ as the 過年 variant. [checked: https://raw.githubusercontent.com/osfans/MCPDict/master/tools/tables/output/臨桂兩江.tsv (lines '年\tnin1\t三~,五~', '年\tnin2\t过~'); cnp_gl meta tone key 1=35 2=13]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED uãŋ²¹ / uãŋ˨˩ matches 嘉禾普滿 王 uãŋ5 '2大~' with the row's tone key 5=21. Only the headline changed, which fits the row's convention of using variants for 白讀/文讀 only.
1. △ ACCEPTED The hold is reasonable. mœk7a is tagged (語), not (白), and the row builds its 白讀 variants only from readings tagged (白). The 本字 claim rests on Tai-Kadai comparisons.
2. ✓ CLOSED nin³⁵/nin˧˥ (nin1 '三~,五~') and nin¹³/nin˩˧ (nin2 '过~') match the 臨桂兩江 table and the tone key 1=35, 2=13. The headline equals the first variant and the labels follow the meaning each reading is glossed with.

**File status: CLOSED**

## Slice min (nan,nan_qz,nan_te,nan_pn,nan_xm,nan_zz,nan_hai,nan_lei,nan_sg,nan_my,nan_ph,nan_th,cdo,cdo_fa,mnp,mnz,cpx,msj)

### Reviewer self-introduction (ペルソナ自己紹介)
I reviewed the Min rows, checking every cell of the 10 characters against each row's own cited source: Wiktionary zh-pron and its rendered IPA, and the MCPDict 泉州, 雷州, 莆田, 福安, 永安, 將樂, 海口, 漳州, 汕頭 and 檳城閩南話 tables. I also looked for earlier decisions in hanmap_reviews/*_closed.md. I left out the gaps that were already decided there: the cdo_fa 六 and 長 literary readings come under the round-102 hold, which makes this a row-wide policy for unmarked readings paired with '='. The empty mnz 行:2 was settled in round 97.

### Issues found
0. 行:2 nan_lei [variants] `surface hang5 / ipa haŋ˨˨, no variants` → `variants [白讀 o5 ɔ˨˨ ; 文讀 hang5 haŋ˨˨], surface/ipa unchanged (hang5 haŋ˨˨)` — The Leizhou vernacular reading of 行 háng ('row') is missing. Wiktionary gives both readings with labels. The row already carries Wiktionary 白/文 pairs on other characters (霜, 花, 行, 夢, 少, and 五 from round 105). The 海口 row gives the same pair for this sense: 白 o2 ('一~') and 文 haŋ2. (source: Wiktionary 行 (háng) zh-pron mn-l=hang5/o5, rendered Leizhou IPA /haŋ²²/, /ɔ²²/, note 'hang5 - literary; o5 - vernacular'. MCPDict 雷州.tsv also lists 行 ɔ5 and haŋ5.; medium)
1. 行:2 cpx [variants] `surface hāng / ipa haŋ˩˩, no variants` → `add a second reading n̄g / ŋ̍˩˩ (Putian). Label it 白讀, with hāng haŋ˩˩ as 文讀, if the orchestrator accepts MCPDict's '-' mark; Wiktionary itself does not mark it as vernacular` — For 行 háng, Wiktionary gives Putian hang5 = hāng /haŋ¹¹/, which matches the current cell, plus ng5 = n̄g /ŋ̍¹¹/. The second reading is missing from the row. MCPDict 莆田 marks ŋ̍2- ('排~') as the colloquial (白) reading, with haŋ2 for '銀~'. (source: Wiktionary 行 (háng) zh-pron px=…hang5/…ng5, rendered Báⁿ-uā-ci̍ hāng /haŋ¹¹/ and n̄g /ŋ̍¹¹/ (Putian). MCPDict 莆田.tsv 行 ŋ̍2- 排~, haŋ2 銀~.; low)
2. 行:2 nan_qz [variants] `surface hâng / ipa haŋ˨˦, no variants` → `add a second reading hông / hɔŋ˨˦. MCPDict 泉州 marks hɔŋ2 with '=' (文讀), so the pair would be hâng haŋ˨˦ + 文讀 hông hɔŋ˨˦` — Wiktionary gives a second Quanzhou/Xiamen reading hông /hɔŋ²⁴/ for 行 háng, and the row does not have it. The Quanzhou town table also has hɔŋ2=, marked literary, next to haŋ2 ('銀~'). (source: Wiktionary 行 (háng) zh-pron mn=hâng/qz,xm:hông, rendered '(Hokkien: Quanzhou, Xiamen) hông /hɔŋ²⁴/'. MCPDict 泉州.tsv 行 hɔŋ2=, haŋ2 銀~.; low)
3. 行:2 nan_xm [variants] `surface hâng / ipa haŋ˨˦, no variants` → `add a second reading hông / hɔŋ˨˦ next to hâng haŋ˨˦. Wiktionary gives no 白/文 label; use the same labelling as nan_qz if that finding is accepted` — Wiktionary tags the reading hông /hɔŋ²⁴/ for Xiamen (with Quanzhou), and the row does not have it. This is the row's own cited source. (source: Wiktionary 行 (háng) zh-pron mn=hâng/qz,xm:hông, rendered '(Hokkien: Quanzhou, Xiamen) hông /hɔŋ²⁴/'.; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — Wiktionary 行 (háng) zh-pron has mn-l=hang5/o5 with mn-l_note 'hang5 - literary; o5 - vernacular'. Wiktionary is one of nan_lei's cited sources. The dump shows the current cell as hang5 / haŋ˨˨ with no variants. The IPA follows the row's own mapping: tone 5 is ˨˨ (see 行:1 gia5 kia˨˨), and Leizhou o is ɔ (see 霜 so1 sɔ˧˥). The row lists 白讀 first and 文讀 second. Its surface is often the 文讀 (44 cells), so surface/ipa stay hang5 / haŋ˨˨. Nothing in the closed reviews covers 行:2 nan_lei. [checked: en.wiktionary.org 行 raw wikitext (second zh-pron: mn-l=hang5/o5, mn-l_note); dump of nan_lei 行:2 / 行:1 / 霜]
1. HOLD — The second reading ng5 is in Wiktionary (px=...hang5/...ng5). The problem is the label. The px_note reads 'hang5 - literary; ng5 - literary', so Wiktionary calls both readings literary and does not support 白讀 for ng5. The only source for a 白讀 label is MCPDict 莆田, and cpx does not cite it (its sources are Wiktionary and 莆田話研究). Every variant needs a label, and this row has no label for an unmarked alternate reading. Adding the reading would mean choosing a label no cited source supports. Hold until 莆田話研究 is checked or the row's sources are extended. [checked: en.wiktionary.org 行 raw wikitext (px line and px_note); cpx meta sources]
2. HOLD — Wiktionary (mn=hâng/qz,xm:hông) confirms hông as a Quanzhou reading but gives it no literary/vernacular label. The 文讀 label comes only from MCPDict 泉州, which nan_qz does not cite (its sources are Wiktionary (Quanzhou) and 泉州方言志). Every variant needs a label, and the current hâng would also need one with no cited source for it. Hold until 泉州方言志 is checked or the row's sources are extended. [checked: en.wiktionary.org 行 raw wikitext (mn line, no mn_note for this sense); nan_qz meta sources; variant label inventory for nan_qz]
3. HOLD — Same as finding 2. Wiktionary gives Xiamen hông with no label, and nan_xm cites no source that classifies it (Wiktionary (Xiamen), 廈門方言詞典). The reviewer also makes the label depend on finding 2, which is held. [checked: en.wiktionary.org 行 raw wikitext (mn line); nan_xm meta sources]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED The edit matches Wiktionary mn-l=hang5/o5 with its note 'hang5 - literary; o5 - vernacular'. IPA ɔ˨˨ / haŋ˨˨ follows the row's tone-5 and o→ɔ mappings. The order (白讀 first, then 文讀) and the unchanged hang5 surface follow the row's convention.
1. △ ACCEPTED Hold is reasonable. Wiktionary's px_note labels ng5 as literary as well, and the 白 marking comes only from MCPDict 莆田, which cpx does not cite.
2. △ ACCEPTED Hold is reasonable. The 文讀 label comes only from MCPDict 泉州, which nan_qz does not cite, and Wiktionary gives no label for this sense.
3. △ ACCEPTED Hold is reasonable. This finding depends on finding 2, and none of nan_xm's cited sources gives a label.

**File status: CLOSED**

## Slice wu-hui (wuu,wuu_nb,wuu_sz,wuu_wz,wuu_qt,wuu_hz,wuu_jx,wuu_jh,wuu_xc,czh,czh_jx,czh_wy,wxa)

### Reviewer self-introduction (ペルソナ自己紹介)
A Wu and Hui dialectologist who checks every cell in the slice against the MCPDict town tables and Wiktionary zh-pron lines that each row cites, and who also reads the earlier closed rally decisions before raising anything.

### Issues found
0. 行:2 wuu_wz [surface] `hho³¹ / ɦo˧˩` → `hhe²² / ɦɛ˨˨ (MCPDict 溫州龍灣 行 ɦɛ6= '内行行列', tone 6 = 22 as in 霧 voey²²; the surface 'e' for ɛ follows 鳥 tie³⁵/tiɛ). If the rally would rather have the 銀行 sense, the alternative is hhuo³¹ / ɦuɔ˧˩, following 黃 hhuo³¹/ɦuɔ in the same row.` — None of the row's three cited Wenzhou tables gives the current rime o for 行. 溫州 (温州话音档) has 行 ɦuɔ2 銀~, ɦɛ2 ~動, ɦɛ6 品~. 龍灣 has ɦuɔ2= 银行, ɦɛ6= 内行行列, ɦɛ2= 行为/道行. 清末溫州 has ɦɔ2 同~ and ɦɛ2 ~走. Review 84 turned down ɦuɔ because 龍灣 reads 行列 as ɦɛ6, but it left in place a value that no source supports at all. In this row ɦo is the rime of 牙 ŋo, not of the 唐韻 word 行 háng. This finding raises something review 84 did not: the current value is unattested in all three sources. The source-backed reading for the 'row' sense is ɦɛ6. (source: MCPDict tables 溫州, 溫州龍灣, 清末溫州 (osfans/MCPDict tools/tables/output), all cited in wuu_wz meta; hanmap_reviews/84_closed.md; medium)
1. 我 wuu_jh [variants] `白讀 a⁵³⁵/ɑ˥˧˥, 文讀 ngo⁵³⁵/ŋo˥˧˥ (2 variants)` → `Add the third layer o⁵³⁵ / o˥˧˥, placed after ngo. Its label should keep the source's own layer numbering (MCPDict 3), not a new 白/文 label.` — The cited 金華 table (曹志耘) gives three numbered readings of 我: ɑ3 (1), ŋo3 (2), o3 (3). Wiktionary's Jinhua line agrees: |w-j=3a,3ngo,3o. The row shows only the first two. (source: MCPDict table 金華; en.wiktionary 我 zh-pron |w-j=3a,3ngo,3o; low)
2. 豬 wuu_jx [variants] `tsyu1 / tsʮ˥˩ (no variants)` → `Add the variant tsy1 / tsɿ˥˩, glossed as used in 豬玀, and keep tsyu1 as the main reading. tsy is the row's spelling for ɿ, as in 水 sɿ.` — The cited 嘉興 table gives two readings: tsɿ1 '~玀' and tsʮ1. 豬玀 is the everyday Northern Wu word for pig, so the row leaves out the reading actually used in that word. (source: MCPDict table 嘉興 (《嘉兴方言同音字汇》); low)
3. 行:2 czh_wy [variants] `xɑ̃¹¹ / xɑ̃˩˩ (no variants)` → `Add the variant xɔ̃¹¹ / xɔ̃˩˩ and keep xɑ̃¹¹ as the main reading.` — The cited 婺源 table gives two 陽平 readings for 行 in the 银行 sense: xɑ̃2 '银~' and xɔ̃2 '银~'. The row shows only one. (source: MCPDict table 婺源 (《徽州方言研究》); low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — I re-fetched all three Wenzhou tables the row cites, and none of them has the current rime o for 行. 溫州 gives ɦuɔ2 銀~, ɦɛ2 ~動, ɦɛ6 品~. 溫州龍灣 gives ɦɛ6 '内行行列', ɦɛ2 行为/道行, ɦuɔ2 银行. 清末溫州 gives ɦɛ2 ~走 and ɦɔ2 同~; ɦɔ2 is the old-table rime that the modern tables write uɔ, as in 清末 黃 ɦɔ2 against the row's 黃 ɦuɔ. In this row ɦo is only the rime of 牙 ŋo. Review 84 turned down ɦuɔ because 銀行 is not the 'row' sense, and it kept ɦo, but it never found a source for ɦo. The one source that glosses 行列 directly is 龍灣, and it gives ɦɛ6. The primary 溫州 table also has ɦɛ6, and the 'row' reading hàng 下浪切 is a departing-tone reading in 廣韻, which fits tone 6. I write tone 6 as 22, following 霧 vøy6 = voey²²/vøy˨˨ in the same row, and spell ɛ as 'e', following 鳥 tiɛ3 = tie³⁵/tiɛ˧˥. This follows the gloss in a cited source and does not reopen the ɦuɔ question. [checked: MCPDict tools/tables/output 溫州.tsv, 溫州龍灣.tsv, 清末溫州.tsv (行, 黃, 牙, 霧, 鳥); en.wiktionary 行 raw (no Wenzhou line); hanmap_reviews/84_closed.md lines 8-10; dump of wuu_wz 行:2/黃/牙/霧/鳥]
1. APPLY (applied by orchestrator) — Two row sources agree on a third reading. 金華.tsv numbers the readings of 我 as ɑ3 (1), ŋo3 (2), o3 (3), and Wiktionary, which the row also cites, has |w-j=3a,3ngo,3o. The row shows only the first two. Neither source calls o 白 or 文, so I do not invent a layer label; I give it the neutral 又讀 label, following review 101. The existing 白讀/文讀 entries are copied unchanged and the main cell stays ngo⁵³⁵. Tone 3 = 535 = ˥˧˥, as on the existing entries. [checked: MCPDict 金華.tsv (我 ɑ3 1 / ŋo3 2 / o3 3); en.wiktionary 我 raw line 80 |w-j=3a,3ngo,3o; label survey of hanmap_data.js (又讀 already used); hanmap_reviews/101_closed.md (又讀 precedent)]
2. APPLY (applied by orchestrator) — 嘉興.tsv gives 豬 as tsɿ1 '~玀' and as tsʮ1. Wiktionary's Wu line lists jx under both 1tsy and 1tsyu, so two sources agree. The row already uses variants for 20 characters. I keep the main cell tsyu1/tsʮ˥˩. The source calls neither reading 白 or 文, so both entries get the neutral 又讀 label, following review 101, and the tsɿ entry carries the source's own usage gloss in parentheses, following the existing 白讀（三棱草） pattern. The row writes ɿ as 'y', as in 水 sy3/sɿ˦˦, and tone 1 = ˥˩. [checked: MCPDict 嘉興.tsv (豬 tsɿ1 ~玀; tsʮ1); en.wiktionary 豬 raw line 58 (jx in both 1tsy and 1tsyu); dump of wuu_jx 水/豬; label survey]
3. HOLD — The second reading is real: 婺源.tsv has 行 xɑ̃2 银~ and xɔ̃2 银~. But the current cell xɑ̃¹¹ is correct, and czh_wy has no HAN_VARIANTS entries at all. Adding this would be the row's first variant pair, with two readings the source glosses identically and gives no layer for. That is a choice about how the row is presented, not an error fix; review 103 held a case like this (dng 國, cjy_dt 三). If the owner wants it later, it is ready: [{surface xɑ̃¹¹, ipa xɑ̃˩˩, label 又讀}, {surface xɔ̃¹¹, ipa xɔ̃˩˩, label 又讀}]. [checked: MCPDict 婺源.tsv (行 xɑ̃2 银~, xɔ̃2 银~, xɔ̃6 品~, ɕiɔ̃2 不~); variant-label survey (czh_wy has none); hanmap_reviews/103_closed.md HOLD precedent]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED Fixed. The new value hhe²²/ɦɛ˨˨ comes from the ɦɛ6 reading, which 龍灣 glosses as 行列. Tone 6 is written 22 as in the row's 霧, and ɛ is spelled e as in the row's 鳥. This follows a cited gloss, so it does not reopen review 84.
1. ✓ CLOSED Fixed. 金華.tsv and the Wiktionary |w-j line agree on the third reading o3. The neutral 又讀 label follows the review 101 precedent, and the tone is written the same way as on the existing entries.
2. ✓ CLOSED Fixed. 嘉興.tsv gives tsɿ1 '~玀' alongside tsʮ1. The row's y spelling for ɿ and its tone-1 marking are kept, and the main cell is unchanged.
3. △ ACCEPTED The hold is reasonable. The source glosses both readings the same way (银~) and gives no layer for either. This would also be the row's first variant, so it is a presentation choice rather than a fix, as with the review 103 precedent.

**File status: CLOSED**

## Slice hakka-gan-xiang (hak_cn,hak_tw,hak_hl,hak_hy,hak_she,gan,gan_yc,gan_ja,gan_fz,gan_yt,hsn,hsn_sf,hsn_hy,hsn_ld)

### Reviewer self-introduction (ペルソナ自己紹介)
I reviewed the Hakka, Gan and Xiang rows. I checked every cell against the MCPDict town table each row cites (南昌, 宜春, 吉安, 臨川, 鷹潭, 雙峰, 衡陽, 婁底, 景寧鄭坑) and against the zh-pron data in English Wiktionary (pfs/hrs/gd, x, x-l, and the x_note/x-l_note labels).

No issues found.

**File status: CLOSED**

## Slice jin-historical (cjy,cjy_dt,cjy_cz,cjy_lv,cjy_xz,och,zh_han,zh_tang,pst)

### Reviewer self-introduction (ペルソナ自己紹介)
Reviewer of Jin dialect readings and historical reconstructions. I check each cell against the row's own cited source: the MCPDict town tables (太原, 大同, 長治, 離石, 忻州), Wiktionary zh-pron for Jin, Baxter-Sagart 2014 via Wiktionary, and the StarLing bigchina database for Starostin's Eastern Han forms.

No issues found.

**File status: CLOSED**

## Slice japonic-koreanic (ja,ja_kun,ja_ojp,pja,ko,ko_kp,ko_hun,ko_mid,pko)

### Reviewer self-introduction (ペルソナ自己紹介)
A Japonic/Koreanic Sino-xenic reviewer. I check on-yomi layers, kun/hun glosses and Dongguk Jeongun spellings against Wiktionary's kanji, hanja and okm data and against each row's cited dictionaries.

No issues found.

**File status: CLOSED**

## Slice vietic-tai-hmong (vi,vi_c,vi_s,vi_nom,vi_ohan,za,za_sd,th,ptai,hmn,phm,paa)

### Reviewer self-introduction (ペルソナ自己紹介)
I review the Vietic, Tai and Hmong-Mien rows for consistency with their own conventions and cited sources. I checked each cell against the MCPDict 邕寧百濟壯語 table, Wiktionary vi/th/za/mww entries and the WOLD White Hmong CLDF forms.

### Issues found
0. 行:2 vi [ipa] `haŋ˨˩` → `haːŋ˨˩` — Vietnamese <a> before -ng is long /aː/. The short vowel /a/ belongs only to -nh/-ch (行:1 Hành haɲ) and to <ă>. The row writes every other -ang syllable with aː: 黃 Hoàng hwaːŋ˨˩, 腸 Tràng tɕaːŋ˨˩, 江 Giang zaːŋ˧˧, 光 Quang kwaːŋ˧˧. The sibling rows already give Hàng as haːŋ (vi_c haːŋ˦˨, vi_s haːŋ˨˩). Only vi has the short vowel. Review 04 added the cell but never ruled on vowel length. (source: Wiktionary 'hàng' (Vietnamese, {{vi-IPA}} → Hà Nội [haːŋ˨˩]); row-internal -ang cells 黃/腸/江/光; vi_c/vi_s 行:2 haːŋ; medium)
1. 行:2 vi_nom [ipa] `haŋ˨˩` → `haːŋ˨˩` — This is the same vowel-length slip in the native-layer row. vi_nom writes -ang as aːŋ everywhere else: 黃/金 vàng vaːŋ˨˩, 朝/光 sáng saːŋ˧˥. The surface 'hàng' is the same syllable as in the vi row. This finding is only about the IPA. It does not reopen whether the cell should exist (reviews 46/60). (source: Wiktionary 'hàng' ({{vi-IPA}} [haːŋ˨˩]); row-internal vi_nom cells vàng vaːŋ˨˩, sáng saːŋ˧˥; low)
2. 王 hmn [meta] `hmn 王 surface 'vaj' (va˥˨) has no HAN_LOAN_MARKS.hmn entry` → `Add HAN_LOAN_MARKS.hmn["王"] = "Middle Chinese 王 (Wiktionary: borrowed)"` — The row marks its Chinese loans in HAN_LOAN_MARKS.hmn (年, 千, 牛, 羊, 坐 …). The White Hmong 'king' word vaj is a Late Middle Chinese loan from 王, but it has no mark. Wiktionary's citation for this points to WOLD vocabulary 25. However, WOLD's own 'vaj' entries (7-15, 8-13) are 'garden' < 園, and WOLD's 'king' (19-32) is huab tais, 'clearly borrowed' from 皇太. So the note should cite Wiktionary, not WOLD. (source: Wiktionary 'vaj' (White Hmong): {{bor+|mww|ltc}} 王 'king'; WOLD CLDF forms.csv WhiteHmong 19-32 huab tais (clearly borrowed, 皇太), 7-15 vaj (園, probably borrowed); low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — Vietnamese <a> in -ang is long /aː/. Only <ă> (and <a> before -nh/-ch) is short. Every other vi cell follows this: 黃 hwaːŋ, 江 zaːŋ, 光 kwaːŋ, 腸 tɕaːŋ. The sibling rows vi_c and vi_s already give haːŋ for 行:2. Wiktionary 'hàng' uses {{vi-IPA}}, which renders Hà Nội [haːŋ˨˩]. Review 04 only added the cell and did not rule on vowel length, so this reopens no decision. [checked: dump vi/vi_c/vi_s 行:2; full scan of vi/vi_nom IPA for aŋ/aːŋ; Wiktionary hàng raw (Vietnamese, {{vi-IPA}}, vi-etym-sino 行); hanmap_reviews/04_closed.md]
1. APPLY (applied by orchestrator) — Same syllable hàng, same vowel-length slip. The vi_nom row writes <a>+ng as aːŋ (vàng vaːŋ˨˩, sáng saːŋ˧˥) and keeps short aŋ only for <ă> (trăng, trắng, răng, đắng). This fixes the IPA only. Whether the cell should exist is not reopened. [checked: dump vi_nom 行:2; scan of vi_nom IPA; Wiktionary hàng {{vi-IPA}}]
2. APPLY (applied by orchestrator) — Wiktionary 'vaj' Etymology 1 (king): {{bor+|mww|ltc}} 王 'king' or {{der|mww|cmn}} 王 wáng. Etymology 2 'garden' is the separate 園 word. So the king sense of the hmn cell is a Chinese loan with no HAN_LOAN_MARKS entry. I cite Wiktionary (not WOLD) and keep both of Wiktionary's alternatives rather than picking one. [checked: en.wiktionary.org vaj raw wikitext (White Hmong Etym 1/2); HAN_LOAN_MARKS.hmn block in hanmap_data.js; dump hmn 王 (vaj / va˥˨)]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED haːŋ˨˩ matches Wiktionary {{vi-IPA}} Hà Nội and the vi row's own -ang convention.
1. ✓ CLOSED This is an IPA-only fix. It matches vi_nom's vàng and sáng cells, which use aːŋ.
2. ✓ CLOSED The loan mark cites Wiktionary and keeps both of its etymologies (LMC, or Mandarin wáng). It does not cite WOLD, which is correct.

**File status: CLOSED**

## Slice tb-tungusic-mongolic (bfs,bo_sino,txg,ptb,mnc,sjo,juc,ptung,pmgl,zkt)

### Reviewer self-introduction (ペルソナ自己紹介)
I check Tungusic, Mongolic and Tibeto-Burman historical data cell by cell against each row's own sources: MCPDict 大理周城白語 for Bai, the Wiktionary txg-pron readings (Gong / Li Fanwen) for Tangut, and the page scans of Grube 1896 for Jurchen.

### Issues found
0. 霧 juc [empty-cell] `(empty)` → `surface "tamagi", ipa "tamaɡi", native "—"` — The cell is empty, but Grube's Glossar, a source the row cites, has the word: "tʻàh-mà-kîh, Nebel. 18. m. talman." Under the review-88 rule (Grube's syllables in the row's letters; change the cell when the structure differs), the ending -kîh in place of Manchu -n is a structural difference. This is the same case as the row's existing 長:1, where Grube's "kuŏ-mì-kîh, lang. m. golmin" became gomigi / ɡomiɡi with the l dropped and -kîh written -gi. Like towe, the row writes Grube's aspirated tʻ as plain t. ptung *tamna in the same column supports the cognate set. (source: Grube 1896, Jučen-deutsches Glossar p. 100 (archive.org 11793168bsb, page n115 scan image, right column): 'tʻàh-mà-kîh, Nebel. 18. m. talman.'; medium)
1. 王 juc [empty-cell] `(empty)` → `surface "wang", ipa "waŋ", native "—" (Chinese loan, the same as the mnc cell)` — Grube lists the Chinese loan wang 'prince/king' inside the compound "kuŏh-lûn-nì wâng, Vasallenfürst. 274. m. gurun-i wang. wang = chines." The mnc row already has 王 = wang (loan). The Jurchen cell is empty even though the cited glossary has the word, though only inside a compound. This is low priority. The orchestrator may prefer to leave the cell empty because Grube has no stand-alone entry. (source: Grube 1896, Glossar (archive.org 11793168bsb djvu text): 'kuöh-lün-ni wäng, Vasallenfürst. 274 m. gurun-i wang. wang = chines.'; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — I checked the Grube scan image, p. 100 (page n115), right column. It reads "t'àh-mà-kîh, Nebel. 18. m. talman.", which matches the reviewer's quote and the OCR text. The juc 霧 cell is empty now. The case is the same as 長 under the review-88 rule: Grube's kuŏ-mì-kîh (m. golmin) became gomigi / ɡomiɡi, and here the -kîh ending in place of Manchu -n is the same kind of structural difference. As the row does elsewhere (towe), the aspirated t' is written as plain t. The IPA uses the row's ɡ letter, as in ɡomiɡi and imaɡi. The row writes native as "—" in its Grube-only cells. No closed review covers juc 霧. [checked: Grube 1896, Jučen-deutsches Glossar p. 100, archive.org 11793168bsb page n115 (scan image read) and djvu OCR line 6695; juc meta sources; hanmap_reviews/88_closed.md; the row's 長 (gomigi/ɡomiɡi) and 雪 (imagi/imaɡi) cells]
1. HOLD — Grube has no stand-alone entry for 'king'. The word appears only inside the compound kuŏh-lûn-nì wâng 'Vasallenfürst' (m. gurun-i wang), and Grube marks wang as Chinese. Review 88 treats only words with their own glossary entry as sourced for a cell, and it emptied cells whose characters had no entry. Pulling a Chinese loan out of a compound would go past what the source states. The cell can stay empty until Kane 1989 or Jin 1984 is checked. [checked: Grube 1896 Glossar, djvu OCR lines 5828-5829 ('kuöh-lün-ni wäng, Vasallenfürst. 274 m. gurun-i wang. wang = chines.'); hanmap_reviews/88_closed.md]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED The edit sets tamagi / tamaɡi / — in the juc 霧 cell. This matches Grube p. 100 't'àh-mà-kîh, Nebel', and follows the row's own conventions: the 長 cell (gomigi/ɡomiɡi) handles -kîh the same way, the ɡ letter is used as in its other cells, aspirated t' is written plain t as in towe, and Grube-only cells have native '—'.
1. △ ACCEPTED The hold is reasonable. In Grube, wang appears only inside the compound 'Vasallenfürst', is marked as Chinese, and has no entry of its own. Under the review-88 rule, a word needs its own entry before it can fill a cell.

**File status: CLOSED**

## Slice meta-labels (cjy_lv,ja_ojp,pja,wuu_wz,zh_kf,cjy_dt)

### Reviewer self-introduction (ペルソナ自己紹介)
A Sinitic dialectology and Sino-Japanese reviewer who checks every description claim against the row's cells and cited MCPDict tables, and every gloss and sense label against the intended meaning.

### Issues found
0. 行:2 HAN_SENSE_LABELS [meta] `"he":"טור (行列)"` → `"he":"שורה (行列)"` — The Hebrew sense label says טור, which means 'column'. The Hebrew gloss for the same sense in HAN_GLOSS_I18N['行:2'] is שורה ('row'). So Hebrew UI users see 'column' in the sense switcher and 'row' in the gloss. All the other languages (en row, de Reihe, fr rangée, ru ряд, ko 줄, th แถว) and the Hebrew gloss give 'row', the 銀行/行伍 sense that every row's cell stands for (MCPDict glosses 行 xaŋ2 as 银~ in 開封, 行伍 ~伍 in 離石, 銀~ in 溫州/大同). Only this one label says 'column'. (source: HAN_GLOSS_I18N['行:2'].he = שורה in hanmap_data.js; standard Hebrew usage (שורה = row/line, טור = column); MCPDict tables 開封/離石/溫州/大同 (行 glossed 銀~ / ~伍); low)
1. (row meta) ja_ojp [meta] `borrowed from Southern Wu Chinese via Korean intermediation in the 5th–6th centuries` → `traditionally traced to the Chinese of the Wu (Jiangnan) region under the Six/Southern Dynasties (Pulleyblank: the Jiankang standard), transmitted via Baekje in the 5th–6th centuries` — 'Southern Wu Chinese' sounds like the modern Wu dialect group, and the reading_type label 'pre-Heian Wu reading' adds to that. The row's own cited Wikipedia 'Go-on' article says the layer reflects Middle Chinese. It gives the account of transmission by people from Baekje who had contact with the Wu region during the Six Dynasties, and Pulleyblank places the Wu of go-on at Jiankang (Nanjing). The description should name a historical region and period, not a dialect group. (source: Wikipedia 'Go-on' (cited in the row's sources), raw wikitext checked: 'Both go-on and kan-on reflect Middle Chinese pronunciations'; 'people from Baekje who had contact with the Wu region of southern China during the Six Dynasties'; Pulleyblank 1991:2–3 (Jiankang); low)
2. (row meta) cjy_dt [meta] `A Jin variety of Datong in northern Shanxi (Da-Bao subgroup); Jin is distinguished from Mandarin chiefly by retaining the entering tone with a glottal-stop coda.` → `A Jin variety of Datong in northern Shanxi (Da-Bao subgroup); Jin is distinguished from Mandarin chiefly by retaining the entering tone with a glottal-stop coda. The readings come from 《大同方言志》 as entered in MCPDict (漢字音典). It has five tones: 陰平 31, 陽平 313, 上 54, 去 24 and 入 32; the entering tone ends in a glottal stop (八 paʔ³², 十 ʂəʔ³²).` — This is not an error: nothing in the description is wrong. But unlike the matching MCPDict-based Jin and Mandarin rows (cjy_lv, zh_kf), it gives no tone inventory and no example, even though the row's own sources entry lists the tone values. The proposed text uses only values from the cited table and cells already in the row (八 paʔ³², 十 ʂəʔ³²; 27 of the row's 188 cells end in ʔ, all with tone 32). Optional: apply only if the rally wants the MCPDict-based rows described the same way. The description_i18n would need regenerating to match. (source: MCPDict 大同.tsv (八 paʔ7, 十 ʂəʔ7, 六 liəu5, 年 niɛ2, 買 mɛe3, 豬 tʂu1 all match the row); the row's sources entry 'Tone values: MCPDict's table for 大同 (1=31 2=313 3=54 5=24 7=32)'; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — Checked hanmap_data.js. HAN_SENSE_LABELS['行:2'].he is 'טור (行列)' (line 76860, the only occurrence). HAN_GLOSS_I18N['行:2'].he in the same file is 'שורה'. Every other language's sense label gives 'row' (de Reihe, fr Rangée, ru Ряд, ar صف, th แถว, ko 줄). טור primarily means 'column', so the Hebrew sense switcher disagrees with the Hebrew gloss. Using שורה fixes this internal inconsistency and matches the row/rank sense (銀行/行伍) the cells stand for. This is a UI-label fix only and touches no reading data. [checked: hanmap_data.js HAN_SENSE_LABELS['行:2'] (all 19 UI labels) and HAN_GLOSS_I18N['行:2'].he = שורה]
1. HOLD — I re-fetched the Wikipedia 'Go-on' raw wikitext and the reviewer quotes it correctly. It calls the Baekje/Wu-region (Six Dynasties) route 'a common account', mentions Pulleyblank's Jiankang view, and notes that Nihon Kokugo Daijiten treats the southern-origin link as a later theory. So the current 'borrowed from Southern Wu Chinese' is stated too firmly and could be misread as the modern dialect group. But it is a wording and emphasis issue, not a wrong fact: 'Southern Wu' for the Six Dynasties Wu region is a common shorthand, and closed review 02 uses it the same way. The fix would also change only description.en, leaving the other 18 description languages and the 'pre-Heian Wu reading' reading_type labels out of step. Better done as one dedicated item that rewrites all 19 languages from this source, not as a one-language text replace in this round. [checked: https://en.wikipedia.org/w/index.php?title=Go-on&action=raw (re-fetched); ja_ojp meta via dump.js; hanmap_reviews/02_closed.md (uses 'Go-on (Southern Wu)')]
2. HOLD — The reviewer agrees this is not an error. The current description is correct, and the tone values are already in the row's sources entry ('1=31 2=313 3=54 5=24 7=32'). Adding a tone inventory is an optional style change for consistency. It would also leave the 18 other description languages stale unless all are regenerated. I confirmed 八 is surface paʔ³² / ipa paʔ˧˨ in the row. But under the rally rules only clear, sourced errors are applied, so I am holding this. It can be revisited as a batch task to describe all MCPDict rows the same way, in every language. [checked: dump.js cjy_dt 八 (paʔ³² / paʔ˧˨); cjy_dt meta sources (MCPDict 大同 tone values)]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED The Hebrew label now reads שורה (行列), which matches HAN_GLOSS_I18N['行:2'].he and the sense label in every other UI language. The replacement string is correct.
1. △ ACCEPTED Holding is reasonable. This is about wording and emphasis, not a factual error. Fixing only the English would leave the other 18 description languages and the reading_type labels out of step, so it should be one dedicated item that rewrites all 19 languages from the Go-on source.
2. △ ACCEPTED This was optional and not an error. The tone values are already in the row's sources entry. It can be done later as a batch that describes all MCPDict-based rows the same way, in every language.

**File status: CLOSED**

