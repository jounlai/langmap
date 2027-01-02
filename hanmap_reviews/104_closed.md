# Han Map review 104 — rally 2027-01-03 round 4 of 20 (四雪葉雞鼻兄城哭多南)

10 threads: nine row-group slices (reviewer → worker → reviewer re-evaluation) and one meta/gloss slice. Edits are applied by the orchestrator only when the worker verified them against the row's own cited source and the reviewer did not push back.

Applied 54 edit(s); 1 edit(s) could not be applied (current value had changed or was mistyped) and are listed at the end.

## Slice mandarin (zh,zh_sc,zh_cd,zh_cq,zh_xa,zh_km,zh_jn,zh_kf,zh_hf,zh_nj,zh_jh,zh_tj,zh_lz,zh_db,zh_wh,zh_jiao,zh_gl,dng,zh_tw,zh_yuan,zh_phagspa)

### Reviewer self-introduction (ペルソナ自己紹介)
A Sinitic dialectologist who checks Mandarin rows against the cited MCPDict town tables (osfans/MCPDict output TSVs) and Wiktionary's zh-pron lines (m-s, m-x, m-nj, dg), one cell at a time.

### Issues found
0. 四 zh_jiao [variants] `si⁴² / sɿ˦˨ (single reading, no variants)` → `Keep si⁴² / sɿ˦˨ as the main cell. Optionally add two variants: {surface:'si⁴²', ipa:'sɿ˦˨', label:'又讀（~箇）'} and {surface:'si²¹³', ipa:'sɿ˨˩˧', label:'又讀（第~）'}` — The row's cited MCPDict 青島 table (《青岛话音档》, tones 1=213, 2=42) gives two tonal alternates for 四: sɿ1 with the note '又 第~' and sɿ2 with the note '又 ~箇'. The row shows only the tone-42 reading, so the 213 reading used in 第四 is missing. This is low priority: Mandarin rows seldom carry 又讀 variants. Everything else checked in this slice (210 cells) agrees with its row's cited source: MCPDict tables for 西安, 昆明, 濟南, 開封, 合肥, 揚州, 蘭州, 哈爾濱, 武漢, 青島 and 柳州, and Wiktionary m-s, m-x, m-nj and dg. Two empty cells are correct: zh_lz 四 (not in the 蘭州 table) and zh_km 葉 (not in the 昆明 table, and Wiktionary has no Kunming line). zh_tw's de-retroflexed IPA (城 tsʰəŋ) follows a deliberate row-wide convention that covers all 37 zh/ch/sh/r cells, so it is not a defect. (source: MCPDict tools/tables/output/青島.tsv: '四 sɿ1 又 第~' and '四 sɿ2 又 ~箇'. Tone values are from the zh_jiao meta (1=213, 2=42).; low)

### Worker round-1 response (作業者ラウンド1)
0. HOLD — The reviewer read the source correctly, and the current main cell si⁴² / sɿ˦˨ matches the 青島 table (sɿ2), so nothing is wrong. The change would only add a tone-only 又讀 variant, and the Mandarin rows have no such convention. Across every zh_* row, variants are only 白讀/文讀 pairs or 訓讀 readings, and each of those differs in its sounds, not just its tone. The file uses the label '又讀' only twice, both in hsn_hy, and never in a Mandarin city row. Adding tone-only alternates for 四 alone would start a new convention on a single cell. To do it consistently, every 又 entry in each MCPDict city table would need the same treatment, and that is a decision for the owner, not a fix to this cell. The reviewer also marked it optional and low priority. [checked: MCPDict tools/tables/output/青島.tsv (downloaded): '四 sɿ1 又 第~' and '四 sɿ2 又 ~箇'. zh_jiao meta gives tones 1=213, 2=42. Dump: zh_jiao 四 = si⁴² / sɿ˦˨, with no variants. Survey of HAN_VARIANTS for zh_* rows.]

### Reviewer round-2 response (再評価 round-2)
0. △ ACCEPTED I'm accepting the hold. The worker checked the same 青島 table I used, and the main cell si⁴² / sɿ˦˨ matches its sɿ2 reading, so nothing is wrong. The proposal was an optional tone-only 又讀 variant. No Mandarin city row has that kind of variant, so adding it for 四 alone would start a new convention on one cell. Whether to add 又讀 readings across whole tables is a question for the owner.

**File status: CLOSED**

## Slice yue-pinghua (yue,yue_ts,yue_gz,yue_dg,yue_nn,yue_bb,yue_dz,yue_zs,yue_hk,yue_mo,cnp,cnp_gl,cnp_jh,cnp_sg)

### Reviewer self-introduction (ペルソナ自己紹介)
I review Yue and Pinghua/Tuhua readings by checking every cell against the MCPDict town table each row cites (and Wiktionary zh-pron for the Jyutping/Taishanese rows). I check the tone numbers against each row's own tone-value key.

### Issues found
0. 葉 cnp_gl [empty-cell] `(empty: no surface/ipa)` → `surface i¹³, ipa i˩˧` — The row's own cited table has the character, but the cell is empty. The MCPDict 臨桂兩江 table (《临桂两江平话同音字汇》) lists 葉 i2 with no gloss. Tone 2 = 陽平 13 under the row's key (1=35 2=13 3=33 5=53 6=31 7=5). This matches how the row already handles 陽入 characters, which merge into 陽平 13: 六 li¹³, 十 ʃe¹³, 木 mu¹³. The sibling row yue_gz is rightly empty here (化州 table lacks 葉). cnp_sg is empty on purpose (only a 9b changed-tone reading). cnp_gl has no such reason. (source: https://raw.githubusercontent.com/osfans/MCPDict/master/tools/tables/output/臨桂兩江.tsv (line: 葉\ti2); medium)
1. 鼻 cnp_gl [surface] `surface pʰei¹³, ipa pʰei˩˧ (no variants)` → `main surface pʰiəŋ¹³ / ipa pʰiəŋ˩˧ (the 'nose' reading). Optionally keep pʰei¹³ / pʰei˩˧ as a variant labelled by its compound (鼻涕)` — Wrong sense. The character's gloss is 'nose'. The cited table gives two readings, each tied to a word: 鼻 pʰei2 '~涕' (鼻涕 'snot') and 鼻 pʰiəŋ2 '~子' (鼻子 'nose'). The cell shows the 鼻涕 reading, so it gives the snot word rather than the nose word. Both readings are tone 2 = 13, so only the syllable changes. (source: https://raw.githubusercontent.com/osfans/MCPDict/master/tools/tables/output/臨桂兩江.tsv (lines: 鼻\tpʰei2\t~涕 ; 鼻\tpʰiəŋ2\t~子); medium)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — I checked the row's cited MCPDict 臨桂兩江 table and found 葉	i2 with no gloss. Tone 2 = 13 under the row's tone key. Other 陽入 characters in the same table (六 li2, 十 ʃe2, 木 mu2) already appear in the row as ¹³/˩˧, so this cell follows the same pattern. No closed review decision covers this cell. [checked: https://raw.githubusercontent.com/osfans/MCPDict/master/tools/tables/output/臨桂兩江.tsv (葉	i2)]
1. APPLY (applied by orchestrator) — The table has two entries, 鼻 pʰei2 '~涕' and 鼻 pʰiəŋ2 '~子'. The gloss is 'nose', so the reading to show is the one tied to 鼻子, pʰiəŋ2. The cell currently shows the 鼻涕 reading. Both readings are tone 2 = 13. The row has no HAN_VARIANTS entries anywhere, so I only changed the main cell and did not add a variant. No closed review decision covers this cell. [checked: https://raw.githubusercontent.com/osfans/MCPDict/master/tools/tables/output/臨桂兩江.tsv (鼻	pʰei2	~涕 ; 鼻	pʰiəŋ2	~子)]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED i¹³/i˩˧ matches the table's 葉 i2 under the row's key (2=13).
1. ✓ CLOSED The cell now shows the nose (鼻子) reading, pʰiəŋ¹³/pʰiəŋ˩˧. Adding no variant is fine because the row has no variants.

**File status: CLOSED**

## Slice min (nan,nan_qz,nan_te,nan_pn,nan_xm,nan_zz,nan_hai,nan_lei,nan_sg,nan_my,nan_ph,nan_th,cdo,cdo_fa,mnp,mnz,cpx,msj)

### Reviewer self-introduction (ペルソナ自己紹介)
A Min dialectologist checking each cell against the row's own cited source. For the MCPDict-based rows (海口, 福安, 漳州, 汕頭, 永安, 將樂) I read the town tables line by line, and for the Hokkien and Fuzhou rows I checked Wiktionary zh-pron, both the raw wikitext and the rendered IPA.

### Issues found
0. 葉 nan_hai [variants] `surface iap8, ipa iap̚˧; variants: 訓讀（箬） hio6 hio˧˧ and 文讀 iap8 iap̚˧` → `Change the 文讀 variant (and the main cell if it should follow 文讀) to ɗiap7 / ɗiap̚˥, following the table's 陰入 = 5. iap8 is the surname reading: either drop it or keep it only with a 姓 gloss, not as the 文讀 of 'leaf'.` — The row's cited source, the MCPDict 海口 table, gives two readings under 葉: 'ɗiap7 中~' (the general literary reading) and 'iap8 姓' (the surname only). The data uses the surname reading as the 文讀 of 葉 'leaf', which is the wrong sense. (source: osfans/MCPDict tools/tables/output/海口.tsv, rows for 葉: 'ɗiap7 中~' and 'iap8 姓'. 箬 is hio6 '樹~:樹葉' there, which matches the existing 訓讀 variant.; medium)
1. 葉 cdo_fa [variants] `surface jik², ipa jik̚˨, no variants` → `Add variants: 訓讀（箬） nik² / nik̚˨, then 文讀 jik² / jik̚˨. This matches the 訓讀（箬） pattern the row set already uses for 葉 (nan, nan_xm, nan_hai, cdo …).` — The cited 福安 table lists a second reading under 葉 itself, 'nik8 訓"箬"', and also gives 箬 as nik8. Tone 8 is 2 in this row. This is the everyday word for 'leaf', and it is missing. (source: osfans/MCPDict 福安.tsv: 葉 jik8; 葉 nik8 訓“箬”; 箬 nik8. The row meta gives tone 8 = 2.; medium)
2. 多 cdo_fa [variants] `surface tɔ³³², ipa tɔ˧˧˨, no variants` → `Add variants: 訓讀（濟） sɛ²³ / sɛ˨˧, then 文讀 tɔ³³² / tɔ˧˧˨. This parallels cdo 多 (訓讀（濟） sâ̤ sa˨˦˨).` — The cited 福安 table lists 多 'sɛ6 訓', the colloquial 'many' word (written 濟 elsewhere), with tone 6 = 23. It is missing here, while the Fuzhou row has the same 訓讀（濟） variant. (source: osfans/MCPDict 福安.tsv: 多 tɔ1; 多 sɛ6 訓. The row meta gives tone 6 = 23. MCPDict 福州.tsv has the same pattern: 多 sa6 訓.; medium)
3. 四 nan_zz [variants] `surface sì, ipa si˨˩, no variants` → `Add variants: 白讀 sì / si˨˩ and 文讀 sù / su˨˩.` — The row's cited MCPDict 漳州 table gives 'si5-' (白) and 'su5=' (文). Wiktionary also lists Zhangzhou sù as the literary reading, /su²¹/. The 文讀 is missing. (source: osfans/MCPDict 漳州.tsv: 四 si5- and su5=. Wiktionary 四 zh-pron, mn line: 'xm,zz,…:sù', with the note 'sì - vernacular; sù/sìr - literary'. Rendered IPA (Zhangzhou): /su²¹/.; low)
4. 四 nan_qz [variants] `surface sì, ipa si˦˩, no variants` → `Add variants: 白讀 sì / si˦˩ and 文讀 sìr / sɯ˦˩.` — Wiktionary (Quanzhou), which this row cites, gives the literary reading sìr, rendered as /sɯ⁴¹/ for Quanzhou. It is missing, even though the row already uses the 'ir/ɯ' spelling elsewhere (豬 tir). (source: Wiktionary 四 zh-pron: 'qz,…:sìr', with the note 'sù/sìr - literary'. Rendered IPA (Quanzhou): /sɯ⁴¹/. It agrees with MCPDict 泉州.tsv: 四 si5- ~周, sɯ5 ~肢.; low)
5. 四 nan_xm [variants] `surface sì, ipa si˨˩, no variants` → `Add variants: 白讀 sì / si˨˩ and 文讀 sù / su˨˩.` — Wiktionary (Xiamen), which this row cites, gives the literary reading sù, rendered as /su²¹/ for Xiamen. It is missing, although the row gives 白/文 pairs for 雪, 兄, 城 and 哭. (source: Wiktionary 四 zh-pron: 'xm,zz,ct,zp,tw,sg,pn:sù', 'sù/sìr - literary'. Rendered IPA (Xiamen, Zhangzhou, …): /su²¹/.; low)
6. 四 cdo [variants] `surface sé, ipa sɛi˨˩˧, no variants` → `Add variants: 白讀 sé / sɛi˨˩˧ and 文讀 sé̤ṳ / søy˨˩˧.` — Wiktionary (Min Dong), which this row cites, gives 'sé / sé̤ṳ' with the note 'sé - vernacular; sé̤ṳ - literary', and IPA /sɛi²¹³/ and /søy²¹³/. The literary reading is missing. (source: Wiktionary 四 zh-pron: md=sé/sé̤ṳ. Rendered Bàng-uâ-cê IPA: /sɛi²¹³/, /søy²¹³/. Note: 'sé - vernacular; sé̤ṳ - literary'.; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — MCPDict 海口.tsv gives 葉 'ɗiap7 中~' (the general literary reading) and 'iap8 姓' (surname only), so iap8 is not the 文讀 of the character. ɗiap7 uses the row's 陰入 convention (e.g. 竹 ɗiɔk7 ɗiɔk̚˥). The main cell follows 文讀 as in the row's other 訓讀/文讀 pairs (多). 箬 hio6 '樹~:樹葉' confirms the existing 訓讀 variant. No closed review covers nan_hai 葉. [checked: osfans/MCPDict tools/tables/output/海口.tsv: 葉 ɗiap7 中~ ; 葉 iap8 姓 ; 箬 hio6 樹~:樹葉]
1. APPLY (applied by orchestrator) — 福安.tsv lists 葉 nik8 訓“箬” and 箬 nik8. Tone 8 is ²/˨ in this row (jik² jik̚˨). This follows the 訓讀（箬） + 文讀 pattern used for 葉 in nan_*/cdo. The main cell stays jik². [checked: osfans/MCPDict 福安.tsv: 葉 jik8 ; 葉 nik8 訓“箬” ; 箬 nik8]
2. APPLY (applied by orchestrator) — 福安.tsv lists 多 sɛ6 訓. Tone 6 is ²³/˨˧ in this row (e.g. 大 to²³ to˨˧). This parallels cdo 多 訓讀（濟） sâ̤, which rests on 福州.tsv 多 sa6 訓. The main cell stays tɔ³³². [checked: osfans/MCPDict 福安.tsv: 多 tɔ1 ; 多 sɛ6 訓 ; 福州.tsv 多 sa6 訓]
3. APPLY (applied by orchestrator) — 漳州.tsv gives 四 si5- (白) and su5= (文). Wiktionary's mn line has 'xm,zz,...:sù' with the note 'sì - vernacular; sù/sìr - literary'. 陰去 21 gives su˨˩. Labels follow the row's 白讀/文讀 pairs (百, 千, 鼠). [checked: MCPDict 漳州.tsv 四 si5-, su5= ; en.wiktionary 四 raw zh-pron mn / mn_note]
4. APPLY (applied by orchestrator) — Wiktionary has 'qz,...:sìr' as the literary reading. MCPDict 泉州.tsv agrees: 四 si5- ~周, sɯ5 ~肢. The row uses ir/ɯ (鼠 sír sɯ) and 陰去 ˦˩. [checked: en.wiktionary 四 raw zh-pron ; MCPDict 泉州.tsv 四 si5- ~周 / sɯ5 ~肢]
5. APPLY (applied by orchestrator) — Wiktionary mn line 'xm,...:sù' with the note that Xiamen sù is literary. Xiamen 陰去 is ˨˩, matching the current si˨˩. This is the same pattern as the row's other 白讀/文讀 pairs. [checked: en.wiktionary 四 raw zh-pron mn / mn_note]
6. APPLY (applied by orchestrator) — Wiktionary has md=sé/sé̤ṳ with md_note 'sé - vernacular; sé̤ṳ - literary'. 陰去 is a lax (松韻) rime, so e̤ṳ is /øy/, with tone ˨˩˧ as in the current sɛi˨˩˧ (fixed in review 68). Labels follow cdo's 白讀/文讀 pairs (百, 父). [checked: en.wiktionary 四 raw zh-pron md / md_note]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED ɗiap7 / ɗiap̚˥ matches MCPDict 海口 '中~' and the row's 陰入 convention (竹 ɗiɔk7). The 姓 reading is gone, and the 訓讀 hio6 stays.
1. ✓ CLOSED 福安 nik8 訓“箬” is now nik² / nik̚˨, with 文讀 jik² kept.
2. ✓ CLOSED 福安 sɛ6 訓 is now sɛ²³ / sɛ˨˧, which matches tone 6 = 23.
3. ✓ CLOSED The 漳州 白讀 si5- and 文讀 su5= are added with tone ˨˩.
4. ✓ CLOSED Quanzhou 文讀 sìr / sɯ˦˩ is added, matching Wiktionary and 泉州.tsv.
5. ✓ CLOSED Xiamen 文讀 sù / su˨˩ is added, per Wiktionary.
6. ✓ CLOSED Fuzhou 文讀 sé̤ṳ / søy˨˩˧ is added, per Wiktionary's md_note.

**File status: CLOSED**

## Slice wu-hui (wuu,wuu_nb,wuu_sz,wuu_wz,wuu_qt,wuu_hz,wuu_jx,wuu_jh,wuu_xc,czh,czh_jx,czh_wy,wxa)

### Reviewer self-introduction (ペルソナ自己紹介)
Reviewer checking Wu and Hui dialect rows against the MCPDict town tables the rows themselves cite. I look for readings the source gives that are missing, and for cells that no cited source supports.

### Issues found
0. 南 wuu_jh [variants] `surface nan³¹³ / ipa nã˧˩˧, no variants` → `add variants [白讀: noe³¹³ / nɤ˧˩˧ ; 文讀: nan³¹³ / nã˧˩˧]. Keep the main cell as it is, or follow the row's choice of main reading. The romanization oe = ɤ is taken from the row's own 馬 moea⁵³⁵ = mɤa˥˧˥.` — The cited 金華 table gives two layers for 南: nɤ2 marked '1' and nã2 marked '2'. The row already reads 1 as 白讀 and 2 as 文讀 in 雪, 葉, 城 and 多. Only the 文讀 is present here; the 白讀 is missing. (source: MCPDict tools/tables/output/金華.tsv: 南 nɤ2 (1), 南 nã2 (2). Tone 2 = 陽平 313, as in the row's meta.; medium)
1. 四 wuu_jh [variants] `surface sy⁵⁵ / ipa sɿ˥˥, no variants` → `add variants [白讀: si⁵⁵ / si˥˥ ; 文讀: sy⁵⁵ / sɿ˥˥]` — The cited 金華 table gives 四 si5 marked '1' (白讀) and sɿ5 marked '2' (文讀). The row has only the 文讀 and leaves out the 白讀, which it does give for the same contrast in 雪, 城 and 多. (source: MCPDict tools/tables/output/金華.tsv: 四 si5 (1), 四 sɿ5 (2). Tone 5 = 陰去 55.; medium)
2. 鼻 wuu_hz [surface] `surface biq8 / ipa bieʔ˨, variants [白讀 baq8 / baʔ˨ ; 文讀 biq8 / bieʔ˨]` → `clear the cell and its variants unless someone names a written Hangzhou source that has 鼻. An empty cell is acceptable when the row's source lacks the character.` — The row cites only MCPDict table 杭州 (《杭州话音档》/汉语多功能字库). That table has no entry for 鼻, and Wiktionary's zh-pron for 鼻 has no Wu readings either. The cell, including its 白讀/文讀 pair, has no checkable source. It came in with an early batch commit (ee53b755d, 'tier 3 … 鼻'), and no closed review records a decision on it. (source: MCPDict tools/tables/output/杭州.tsv (no 鼻 row; checked with grep); en.wiktionary 鼻 zh-pron (no w= field); low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — This is a sourced 白讀 gap. I changed the surface the reviewer proposed: the row writes a bare ɤ as 'o' (男 no³¹³ nɤ˧˩˧, 酸 so), while 'oea' appears only in the ɤa rhyme of 馬. So the 白讀 surface is no³¹³, not noe³¹³. The main cell stays 文讀, as in 男, 雪 and 多. [checked: MCPDict tools/tables/output/金華.tsv: 南 nɤ2 (1), 南 nã2 (2); 男 has the same two layers and the row already gives 男 the variants 白讀 no³¹³/nɤ˧˩˧ and 文讀 nan³¹³/nã˧˩˧]
1. APPLY (applied by orchestrator) — The cited table gives two layers and the cell has only the 文讀. I added the 白讀 si⁵⁵/si˥˥ and kept the main cell as 文讀, following the row's pattern for 雪 and 多. [checked: MCPDict 金華.tsv: 四 si5 (1), 四 sɿ5 (2); tone 5 = 陰去 55 per the row's meta]
2. APPLY (applied by orchestrator) — The row cites only the MCPDict 杭州 table (《杭州话音档》), and that table has no 鼻. Wiktionary has no Wu reading for 鼻 either. The cell and its 白讀/文讀 pair have no checkable source, so I cleared them. An empty cell is fine when the row's source lacks the character. [checked: MCPDict 杭州.tsv (4558 lines, 0 hits for 鼻 with grep -c); en.wiktionary 鼻 raw wikitext (zh-pron has no Wu field); hanmap_reviews/*_closed.md (no record of a wuu_hz 鼻 decision)]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED Verified. 男 in wuu_jh already has 白讀 no³¹³/nɤ˧˩˧, so the worker's surface no³¹³ is correct by the row's own convention. The main cell stays 文讀.
1. ✓ CLOSED The 白讀 si⁵⁵/si˥˥ matches 金華.tsv si5 (1). Tone 5 is 陰去 55.
2. ✓ CLOSED The cited 杭州 table has no 鼻 and Wiktionary gives no Wu reading, so the cell and its variants were cleared. An empty cell is fine here.

**File status: CLOSED**

## Slice hakka-gan-xiang (hak_cn,hak_tw,hak_hl,hak_hy,hak_she,gan,gan_yc,gan_ja,gan_fz,gan_yt,hsn,hsn_sf,hsn_hy,hsn_ld)

### Reviewer self-introduction (ペルソナ自己紹介)
Reviewer for the Hakka, Gan and Xiang rows. I checked every cell against the row's own cited source: the MCPDict town tables (南昌, 宜春, 吉安, 臨川, 鷹潭, 景寧鄭坑, 雙峰, 衡陽, 婁底) and the Wiktionary zh-pron data (pfs / hrs Hailu / gd Meixian, x= Changsha, x-l= Loudi).

### Issues found
0. 葉 gan [ipa] `iɛt˥` → `iɛt̚˥` — This is the only checked syllable in the gan row whose IPA has no unreleased mark. Every other stop-final cell in the row has it (雪 ɕyot̚˥, 一 it̚˥, 八 pat̚˥, 鼻 pʰit̚˨˩ and the rest). The reading itself matches the table: 葉 iɛt7, with tone 7 = 5. (source: MCPDict 南昌.tsv: 葉 iɛt7. Compared against the row's other IPA values in hanmap_data.js.; low)
1. 葉 gan_fz [ipa] `iɛp˦` → `iɛp̚˦` — This is the only checked syllable in the gan_fz row whose IPA has no unreleased mark. The rest of the row has it (十 sip̚˦, 舌 set̚˦, 雪 ɕyɛt̚˧˨, 鴨 ap̚˧˨). The reading matches the table: 葉 iɛp8, with tone 8 = 4. (source: MCPDict 臨川.tsv: 葉 iɛp8. Compared against the row's other IPA values in hanmap_data.js.; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — MCPDict 南昌.tsv gives 葉 iɛt7, and the row's tone table maps 7 to 5, so the reading is correct. This is the only checked syllable among the row's 24 stop-final IPA cells that lacks the unreleased mark ̚. The fix only brings it into line with the row's convention. No closed review has a decision on 葉 in gan. [checked: https://raw.githubusercontent.com/osfans/MCPDict/master/tools/tables/output/南昌.tsv (葉 iɛt7); gan row IPA scan in hanmap_data.js; grep of hanmap_reviews/*_closed.md]
1. APPLY (applied by orchestrator) — MCPDict 臨川.tsv gives 葉 iɛp8, and the row's tone table maps 8 to 4, so the reading is correct. This is the only checked syllable among the row's 15 stop-final IPA cells that lacks the unreleased mark ̚. The fix only brings it into line with the row's convention. No closed review has a decision on 葉 in gan_fz. [checked: https://raw.githubusercontent.com/osfans/MCPDict/master/tools/tables/output/臨川.tsv (葉 iɛp8); gan_fz row IPA scan in hanmap_data.js; grep of hanmap_reviews/*_closed.md]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED The edit changes only the unreleased mark. iɛt˥ becomes iɛt̚˥, which matches MCPDict 南昌 (iɛt7, tone 7 = 5) and the way the rest of the row is written.
1. ✓ CLOSED The edit changes only the unreleased mark. iɛp˦ becomes iɛp̚˦, which matches MCPDict 臨川 (iɛp8, tone 8 = 4) and the way the rest of the row is written.

**File status: CLOSED**

## Slice jin-historical (cjy,cjy_dt,cjy_cz,cjy_lv,cjy_xz,och,zh_han,zh_tang,pst)

### Reviewer self-introduction (ペルソナ自己紹介)
A reviewer of Jin dialects and historical Chinese phonology. I compare each Jin cell with the MCPDict town table its row cites, and each reconstruction row with the system it cites: Baxter-Sagart, Starostin or the Qieyun.

No issues found.

**File status: CLOSED**

## Slice japonic-koreanic (ja,ja_kun,ja_ojp,pja,ko,ko_kp,ko_hun,ko_mid,pko)

### Reviewer self-introduction (ペルソナ自己紹介)
Reviewer for the Japonic/Koreanic slice. I checked Sino-Japanese layers, kun/hun readings and Dongguk Jeongun forms against Wiktionary's ja-readings, ko-hanja and hanja-ety data, and against each row's own internal conventions.

### Issues found
0. 四 ko_hun [surface] `ne / nɛ / 네` → `neok / nʌk̚ / 넉` — The Hanja 새김 (hun) for 四 is 넉 (넉 사), not the prenominal numeral 네. Wiktionary gives the modern hun as {{ko-hanja|넉|사}}, and the historical 새김 is hun=넉 ᄉᆞ in Hunmong Jahoe (雜語#하33B), Gwangju Cheonjamun and Sinjeung Yuhap. Review 86 left this as an open item ('ko_hun 三 세, 四 네 against 석, 넉') and never settled it. It is not a closed decision. 一 한 and 二 두 already match their dictionary 새김 (한 일, 두 이), so 네 is the outlier and not a row convention. (source: Wiktionary 四 (raw wikitext, Korean section: {{ko-hanja|넉|사}}; {{hanja-hunmong|ᄉᆞ|so|雜語#하33B|hun=넉 ᄉᆞ}}); hanmap_reviews/86_closed.md open list; medium)
1. 葉 ko_mid [ipa] `jʌp̚˥` → `jəp̚˥` — The IPA breaks the row's own vowel convention. Everywhere else in ko_mid, ㅕ is written jə (見 ·견 kjən˥, 石 ·쎡 s͈jək̚˥, 年 년 njən˩, 天 텬 tʰjən˩), and ʌ is kept for ㆍ (四 ·ᄉᆞ sʌ˥, 根 ᄀᆞᆫ kʌn˩). 葉 ·엽 (Dongguk Jeongun 엽〮 yép, per Wiktionary hanja-ety) has ㅕ, so its IPA should be jəp̚˥. As written, jʌp̚ reads as if the vowel were ㆍ. (source: Wiktionary 葉 hanja-ety dk={{okm-l|엽〮|yép}}; ko_mid row convention (見, 石, 年, 天 cells in hanmap_data.js); low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — Wiktionary 四 (raw wikitext, fetched) gives the modern hun as {{ko-hanja|넉|사}}. It also gives the historical 새김 hun=넉 ᄉᆞ in Hunmong Jahoe (雜語#하33B), the Gwangju Cheonjamun and Sinjeung Yuhap. I found no source that gives 네 as the 새김 of 四. Review 45 #10 deferred this for a design decision and review 86 left it open, so it was never closed. The row's own values set the form: RR romanization (neok), and ㅓ written ʌ (다섯 tasʌt̚, 열 jʌl), so the IPA is nʌk̚. The dump confirms the current value is ne / nɛ / 네. Follow-up, not applied here: Wiktionary gives 三 as {{ko-hanja|셋|삼}}, so the current 세 is also unsourced. It should get its own finding. [checked: https://en.wiktionary.org/w/index.php?title=四&action=raw (Korean section); hanmap_reviews/45_closed.md #10; hanmap_reviews/86_closed.md open list; dump of ko_hun 一二三四五六十]
1. APPLY (applied by orchestrator) — Wiktionary 葉 hanja-ety gives dk={{okm-l|엽〮|yép}}, and the native cell ·엽 has ㅕ. I checked every ko_mid IPA value in hanmap_data.js. ㅕ is written jə in all other cases (kjən˥ 見, s͈jək̚˥ 石, njən˩ 年, tʰjən˩ 天, sjəŋ˩ and more), while ʌ appears only with ㆍ (sʌ˥ 四, kʌn˩ 根, lʌj˩, hʌj˩˥). jʌp̚˥ is the only ㅕ written with ʌ, so it breaks the row's convention. The tone ˥ matches the one-dot 去聲 in ·엽 and stays unchanged. [checked: https://en.wiktionary.org/w/index.php?title=葉&action=raw (hanja-ety dk); grep of all ko_mid IPA values in hanmap_data.js; dump of 葉 ko_mid]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED Backed by Wiktionary's modern hun 넉 사 and the historical hun=넉 attestations. The values fit the ko_hun row: RR surface neok, and ㅓ written as ʌ in the IPA as elsewhere in the row (tasʌt̚, jʌl, sʌɲʌk̚), so nʌk̚ and native 넉. Follow-up: 三 is currently 세 but Wiktionary gives 셋 삼; it needs its own finding.
1. ✓ CLOSED 葉 ·엽 has ㅕ, and the row writes ㅕ as jə everywhere else (ʌ only for ㆍ), so jəp̚˥ is correct. The ˥ tone stays unchanged.

**File status: CLOSED**

## Slice vietic-tai-hmong (vi,vi_c,vi_s,vi_nom,vi_ohan,za,za_sd,th,ptai,hmn,phm,paa)

### Reviewer self-introduction (ペルソナ自己紹介)
Reviewer for Vietic, Tai and Hmong-Mien rows. I check Hán-Việt dialect IPA against Wiktionary's vi-IPA output, Sino-Zhuang cells against the MCPDict 邕寧百濟壯語 table, Sawndip and Thai forms against Wiktionary's za-head and etymology sections, and the reconstructions against each row's own notation.

No issues found.

**File status: CLOSED**

## Slice tb-tungusic-mongolic (bfs,bo_sino,txg,ptb,mnc,sjo,juc,ptung,pmgl,zkt)

### Reviewer self-introduction (ペルソナ自己紹介)
I review Tungusic, Mongolic and Tibeto-Burman historical lexicography. For each cell I checked the row's own cited sources: MCPDict 大理周城白語, Li Fanwen through Wiktionary's txg-pron, and the page scans of Grube 1896.

### Issues found
0. 兄 juc [empty-cell] `(empty)` → `surface "ahunwen", ipa "axunwen", native "—" (Grube's syllables, read with the row's letters under the review-88 rule). If the orchestrator would rather not keep the extra syllable, the fallback is "ahun".` — The juc row cites Grube 1896, and Grube's Jučen-deutsches Glossar has this word. The entry reads "ʼá-hûn-wēn, älterer Bruder 286. Kš. ʼá-hû-tʻieh. m. ahôn." The cell is still empty, although review 88 fills juc cells that have a Grube entry. The -wēn syllable is a structural difference from Manchu ahūn, so under the row's rule it should be kept. (source: Grube, Die Sprache und Schrift der Jučen (1896), Glossar; archive.org 11793168bsb, scan page n104 (I read the scan image, not the OCR); medium)
1. 城 juc [empty-cell] `(empty)` → `surface "heceni", ipa "xetʃeni", native "—"` — Grube's Glossar reads "hēi-čʻē-nì, Stadt. 33. m. hecin" (= Manchu hecen, which the mnc row has). The cell is empty even though the cited source has the word. The final -ni is a structural difference from Manchu, so the Jurchen form is not a copy of Manchu. (source: Grube 1896, Glossar; archive.org 11793168bsb, scan page n108 (scan image checked); medium)
2. 雞 juc [empty-cell] `(empty)` → `surface "tiho", ipa "tixo", native "—"` — Grube's Glossar reads "tʻi-huô, Huhn. 161. vgl. m. coko". The Jurchen word differs from Manchu coko, so it is not a Manchu copy, and the cell is empty although the cited source has it. The ptung row's *tiaku for this character supports the cognate. (source: Grube 1896, Glossar; archive.org 11793168bsb, scan page n116 (scan image checked); medium)
3. 哭 juc [empty-cell] `(empty)` → `surface "sanggo-", ipa "saŋɡo-", native "—". This follows the row's custom for verbs: a bare stem, with Grube's verbal suffix -lù dropped, as in dondi- and umi-. If the orchestrator counts a/o among the differences a Chinese transcription cannot show, use "songgo-".` — Grube's Glossar reads "sāng-kuō-lù, weinen. 460. songgo-mbi". The cell is empty although the cited source has the word. (source: Grube 1896, Glossar; archive.org 11793168bsb, scan page n113 (scan image checked); medium)
4. 鼻 juc [empty-cell] `(empty)` → `surface "šuangki", ipa "ʃuaŋki", native "—" (Grube's syllables taken literally; Grube gives no Manchu equivalent)` — Grube's Glossar reads "šuāng-kîh, Nase. 501." The cell is empty although the cited source has the word. This is low priority because Grube gives no Manchu match to anchor the vowels. The orchestrator may prefer to leave it empty until Kane 1989 is opened. (source: Grube 1896, Glossar; archive.org 11793168bsb, scan page n114 (scan image checked); low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — I checked the Grube scan image (n104, Glossar p. 89). It reads "'á-hûn-wēn, älterer Bruder 286. Kš. 'á-hû-tʻieh. m. ahôn." The juc cell is empty. Under the review-88 rule (Grube's syllables in the row's letters; a cell changes on a structural difference), the extra -wen syllable counts, so the form is ahunwen. Grube gives the same -wēn ending for 'younger brother': tèu-wúh-wēn, m. deo. IPA follows the row's h→x convention (indahun/indaxun). No closed review covers juc 兄. [checked: Grube 1896 Glossar, archive.org 11793168bsb page n104 (scan image); juc meta sources; hanmap_reviews/88_closed.md]
1. APPLY (applied by orchestrator) — I checked the scan image (n108, p. 93). It reads "hēi-čʻē-nì, Stadt. 33. m. hecin." The cell is empty. The final -ni is a structural difference from Manchu hecen, so the Jurchen form is heceni. IPA follows the row's c→tʃ and h→x conventions (haca-/xatʃa-) and keeps e as e (mederin). One caveat: on the same page Grube says the -nì in hàn-'ān-nì may be the Manchu genitive suffix. The row's rule still keeps Grube's syllables. [checked: Grube 1896 Glossar, archive.org 11793168bsb page n108 (scan image)]
2. APPLY (applied by orchestrator) — I checked the scan image (n116, p. 101). It reads "tʻi-huô, Huhn. 161. vgl. m. coko." The cell is empty, and the word is lexically different from Manchu coko. The row writes Grube's aspirated tʻ as t (火 tʻōh-wèi → towe) and huô as ho, which gives tiho, IPA tixo. [checked: Grube 1896 Glossar, archive.org 11793168bsb page n116 (scan image)]
3. APPLY (applied by orchestrator) — I checked the scan image (n113, p. 98). It reads "sāng-kuō-lù, weinen. 460. songgo-mbi." The cell is empty. As with dondi- and umi-, verbs take a bare stem with -lù dropped. The review-88 exemption list covers only l/r, o/u, t/d and k/g. An a/o difference is not on that list, and a Chinese transcription can show it (sāng vs sōng), so Grube's a is kept: sanggo-. Writing ng+k as ngg follows the row's existing forms (inenggi, ninggu). [checked: Grube 1896 Glossar, archive.org 11793168bsb page n113 (scan image)]
4. HOLD — The scan confirms "šuāng-kîh, Nase. 501." (n114, p. 99), but Grube gives no Manchu match. Without one, the vowels and the medial cluster cannot be settled, and the IPA would be a guess. The reviewer's 'šuangki' also breaks the row's ng+k→ngg rendering (sanggo-, ninggu), so the romanization itself is open. Leave the cell empty until Kane 1989 or Jin 1984 is opened. The row's description allows empty cells. [checked: Grube 1896 Glossar, archive.org 11793168bsb page n114 (scan image)]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED ahunwen / axunwen matches Grube's 'á-hûn-wēn under the review-88 rule. It also uses the row's h→x IPA convention.
1. ✓ CLOSED heceni / xetʃeni follows Grube's hēi-čʻē-nì and the row's c→tʃ convention. The final -ni is a structural difference, so the cell is kept.
2. ✓ CLOSED tiho / tixo follows Grube's tʻi-huô. The row writes Grube's aspirated tʻ as plain t, as in towe.
3. ✓ CLOSED sanggo- / saŋɡo- is the bare stem and keeps Grube's a. An a/o difference is not on the review-88 exemption list. The ngg spelling matches the row's other forms.
4. △ ACCEPTED Holding this cell is reasonable. Grube gives no Manchu equivalent to anchor the vowels or the ng+k rendering, so the IPA would be a guess. Leave it until Kane 1989 is checked.

**File status: CLOSED**

## Slice meta-labels (gan_yt,ja,paa,wuu_nb,zh_jiao,mnz)

### Reviewer self-introduction (ペルソナ自己紹介)
I review metadata and glosses for the Han Map. I check every example quoted in a row description against the row's live cells and MCPDict tables, and I read the 19-language gloss strings for wrong senses.

### Issues found
0. (meta) ja [meta] `漢音 (Kan-on) was borrowed in the 7th–9th c. CE directly from the Tang court standard of Chang'an by Japanese envoys and student-monks. It became the prestige scholarly reading and dominates Sino-Japanese vocabulary today (経 kei, 男 dan, 行 kō). Signature feature: devoicing of Go-on voiced initials (g→k, b→h, d→t).` → `The row shows the Sino-Japanese on-yomi layers as separate labelled readings. 呉音 (Go-on) is the older layer, borrowed before the Tang and kept especially in Buddhist vocabulary (南 nan, 兄 kyō). 漢音 (Kan-on) was borrowed in the 7th–9th c. CE directly from the Tang court standard of Chang'an by Japanese envoys and student-monks. It became the prestige scholarly reading and dominates Sino-Japanese vocabulary today (経 kei, 男 dan, 行 kō). It devoices Go-on voiced initials (g→k, b→h, d→t: 鼻 bi → hi) and denasalises m/n (男 nan → dan). A few characters also have a later 唐音 (Tō-on) reading (兄 hin). (The same change is needed in the other 18 description languages.)` — The row's reading_type is 'Sino-Japanese on-yomi', and its cells show Go-on, Kan-on and Tō-on variants side by side: 兄 ケイ/キョウ/ヒン, 南 ダン/ナン/ナ, 鼻 ヒ/ビ, 雪 セツ/セチ. The description covers only the Kan-on layer, so a reader cannot tell what the 呉音 and 唐音 labels mean (review 02 already noted that this Kan-on-only description is misleading). The description's own example 男 dan does not show the 'devoicing' it calls the signature feature. Go-on nan → Kan-on dan is denasalisation, a Kan-on feature the description never mentions. (source: en.wiktionary.org raw wikitext, checked: 南 ja-readings goon=なん/な, kanon=だん; 兄 goon=きょう, kanon=けい, toon=ひん. The row's own cells: 鼻 Kan-on ヒ / Go-on ビ; 南 Kan-on ダン / Go-on ナン. hanmap_reviews/02_closed.md line 101 records the earlier concern about this description.; medium)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — Confirmed. The ja row's reading_type is Sino-Japanese on-yomi, and its cells carry separate 漢音/呉音/唐音 labels (兄 ケイ/キョウ/ヒン, 南 ダン/ナン/ナ). The description covers only Kan-on, so the 呉音 and 唐音 labels are never explained. Its own example 男 dan shows denasalisation (Go-on nan → Kan-on dan), which the text never mentions, not the devoicing it calls the signature feature. I kept every existing sentence unchanged and added text around it in all 19 languages: an opening sentence on the labelled layers and Go-on (older, pre-Tang, strongest in Buddhist vocabulary), then at the end a devoicing example (鼻 bi → hi, from the row's own cells), a denasalisation sentence (男 nan → dan) and a Tō-on sentence (兄 hin). Each edit replaces a whole language string; I checked that every old string occurs exactly once. This is a new written source and the reviewer's own item, not a re-opening: 02_closed line 101 only noted the Kan-on emphasis. [checked: en.wiktionary.org raw wikitext, fetched today: 南 goon=なん/な, kanon=だん; 兄 goon=きょう, kanon=けい, toon=ひん; 男 goon=なん, kanon=だん. en.wikipedia.org 'Go-on' raw wikitext (citing NINJAL ことば研究館, Shibatani 1990 pp.120–121): an early layer older than kan-on, common in Buddhist vocabulary, with go-on/kan-on/tōsō-on as the three historical layers. The row's own cells (via dump.js): 鼻 Kan-on ヒ / Go-on ビ; 南 Kan-on ダン / Go-on ナン; 兄 Tō-on ヒン. hanmap_reviews/02_closed.md line 101.]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED The edit keeps the existing sentences and adds correct text in all 19 languages. It explains Go-on and Tō-on, and adds the 鼻 bi→hi devoicing example and the 男 nan→dan denasalisation example. Each example agrees with the row's cells and with Wiktionary's ja-readings (南 goon なん / kanon だん; 兄 goon きょう / kanon けい / toon ひん).

**File status: CLOSED**

## Edits not applied (the IPA was then set to nʌk̚ by hand, matching the applied surface neok / 넉)
- {"op": "set_cell", "finding": 0, "char": "四", "code": "ko_hun", "field": "ipa", "expect": "nɛ", "value": "nʌk̚"} — expect mismatch: current=ne
