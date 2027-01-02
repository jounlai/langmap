# Han Map review 112 — rally 2027-01-03 round 12 of 20 (千鐵夜熊血茶立青好)

10 threads: nine row-group slices (reviewer → worker → reviewer re-evaluation) and one meta/gloss slice. Edits are applied by the orchestrator only when the worker verified them against the row's own cited source and the reviewer did not push back.

Applied 32 edit(s); 0 edit(s) could not be applied (current value had changed or was mistyped) and are listed at the end.

## Slice mandarin (zh,zh_sc,zh_cd,zh_cq,zh_xa,zh_km,zh_jn,zh_kf,zh_hf,zh_nj,zh_jh,zh_tj,zh_lz,zh_db,zh_wh,zh_jiao,zh_gl,dng,zh_tw,zh_yuan,zh_phagspa)

### Reviewer self-introduction (ペルソナ自己紹介)
A Mandarin dialectologist. I checked each cell in this slice against the row's own cited source: the MCPDict town tables (西安, 昆明, 濟南, 開封, 合肥, 揚州, 蘭州, 哈爾濱, 武漢, 青島, 南京, 柳州) and the Wiktionary zh-pron lines (m-s, m-x, m-nj, dg) as expanded through the API. I then checked whether each surface form agrees with its own IPA under the row's spelling rules.

### Issues found
0. 血 zh_kf [surface] `surface xue²⁴ / ipa ɕiɛ˨˦` → `surface xie²⁴ (keep ipa ɕiɛ˨˦)` — The surface does not match its own IPA. The source and the IPA both have the unrounded rhyme iɛ, but the surface spells the rounded yɛ rhyme as 'xue'. Elsewhere zh_kf spells ɕyɛ as xue (學 xue⁵³/ɕyɛ, 雪 xue²⁴/ɕyɛ) and tʰiɛ as tie (鐵 tie²⁴/tʰiɛ), so under the row's own spelling ɕiɛ should be xie. Other rows with the same unrounded reading already write xie (zh_xa 血 xie²¹/ɕiɛ, zh_wh 血 xie²¹³/ɕie). Only the surface changes; the tone and IPA stay. (source: MCPDict tools/tables/output/開封.tsv: the only entry for 血 is 'ɕiɛ1', tone 1 = 24 per the zh_kf meta. The row's spelling was checked in hanmap_data.js against zh_kf 學, 雪 and 鐵.; medium)
1. 血 zh_gl [surface] `surface xue³¹ / ipa xye˧˩` → `surface hue³¹ (keep ipa xye˧˩)` — The IPA initial is the velar x-. zh_gl usually writes velar x- as 'h' in the surface, including before i/y: 熊 hiong/xioŋ, 兄 hiong/xioŋ, 香 hiang/xiaŋ, 學 hio/xio, 行:1 hin/xiᵊn. Only 血 xue/xye and 下/夏 xia/xia break this pattern. Written 'xue', 血 reads as the palatal ɕye, which the cited source does not give. This is a low-priority spelling fix. The orchestrator may want to handle 下 and 夏 the same way, or treat all three together as one decision on the row's spelling. (source: MCPDict tools/tables/output/柳州.tsv: '血 xye2' (velar x-, 陽平 = 31 in this row). The row's spelling was checked in hanmap_data.js against zh_gl 熊, 兄, 香, 學 and 行:1.; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — The current cell is xue²⁴ / ɕiɛ˨˦. MCPDict 開封.tsv has only '血 ɕiɛ1', and tone 1 = 24 in this row, so the IPA is correct. The surface is wrong for this row: zh_kf writes ɕyɛ as xue (學 xue⁵³, 雪 xue²⁴) and unrounded -iɛ as -ie (鐵 tie²⁴). So ɕiɛ should be spelled xie²⁴. Only the surface changes. The closed reviews 25 and 24 dealt with q-stripping and tones, not this spelling. [checked: https://raw.githubusercontent.com/osfans/MCPDict/master/tools/tables/output/開封.tsv (血 ɕiɛ1; 學 ɕyɛ2; 雪 ɕyɛ1; 鐵 tʰiɛ1); zh_kf cells in hanmap_data.js]
1. APPLY (applied by orchestrator) — MCPDict 柳州.tsv gives 血 xye2 (velar x-, 陽平 31), 下 xia5 and 夏 xia5, so all three IPA values are correct. zh_gl has 21 cells whose IPA starts with velar x-. In 18 of them the surface writes h-, including before i (香 hiang, 熊 hiong, 兄 hiong, 學 hio, 行:1 hin). The row writes the y-rhyme as 'ue' (雪 sue/sye). Only 血 xue, 下 xia and 夏 xia use x-, and x- reads as palatal ɕ, which the row's own description rules out: it says k-/kʰ-/h- stay velar before i and y. So this is a spelling error, not a convention choice. I fixed all three together so the row is consistent: 血 hue³¹, 下 hia²⁴, 夏 hia²⁴. The IPA and tones stay as they are. Closed review 24 only settled 下 on the literary reading, not its spelling. [checked: https://raw.githubusercontent.com/osfans/MCPDict/master/tools/tables/output/柳州.tsv (血 xye2; 下 xia5; 夏 xia5; 學 xio2; 熊 xioŋ2; 香 xiaŋ1); full scan of zh_gl cells with x- IPA in hanmap_data.js; zh_gl meta description; hanmap_reviews/24_closed.md]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED xie²⁴ matches the IPA ɕiɛ˨˦ under zh_kf spelling (ɕyɛ=xue, tʰiɛ=tie). The IPA is unchanged. MCPDict 開封 gives ɕiɛ1.
1. ✓ CLOSED hue³¹, hia²⁴ and hia²⁴ follow zh_gl's rule that velar x- is written h (熊 hiong, 香 hiang, 學 hio) and y is written ue (雪 sue). The IPA and tones are unchanged and agree with 柳州.tsv (xye2, xia5).

**File status: CLOSED**

## Slice yue-pinghua (yue,yue_ts,yue_gz,yue_dg,yue_nn,yue_bb,yue_dz,yue_zs,yue_hk,yue_mo,cnp,cnp_gl,cnp_jh,cnp_sg)

### Reviewer self-introduction (ペルソナ自己紹介)
A Yue and Pinghua dialectologist. I checked each cell in this slice against the MCPDict town table its row cites, using the tone key in the row's meta. For the Wiktionary-based rows (yue, yue_ts) I also checked the zh-pron raw wikitext.

### Issues found
0. 血 yue_ts [variants] `surface hut2 / ipa hut̚˥˥, no variants` → `Keep the headline hut2 / hut̚˥˥ (the row puts the literary reading first, as in 青 ten1). Add variants: 白讀 hut1 / hut̚˧˧, then 文讀 hut2 / hut̚˥˥.` — A colloquial reading is missing. The row's main cited source, Wiktionary (Taishanese), gives two readings for 血 and labels them: hut1 is vernacular and hut2 is literary. The cell has only the literary hut2 (55). The vernacular hut1 (tone 1 = 33) is missing, yet the row pairs 白讀 and 文讀 readings this way elsewhere (青 tiang1 / ten1). MCPDict 台山 agrees: it has 血 hut7 and 血 hut8 glossed '口语:流~' (colloquial). The IPA format follows 鐵 het1 / het̚˧˧ in the same row. (source: https://en.wiktionary.org/w/index.php?title=血&action=raw : '|c-t=hut1,hut2' and '|c-t_note=hut1 - vernacular; hut2 - literary'; Wiktionary Taishanese tone key 1=33, 2=55; MCPDict tools/tables/output/台山.tsv: '血 hut7', '血 hut8 口语:流~'; medium)
1. 千 cnp_jh [variants] `surface tsʰei⁴⁵ / ipa tsʰei˦˥, no variants` → `Keep the headline tsʰei⁴⁵ / tsʰei˦˥. Add variants: 白讀 tsʰei⁴⁵ / tsʰei˦˥, then 文讀 tsʰiãŋ³³ / tsʰiãŋ˧˧.` — A literary reading is missing. The cited MCPDict table 嘉禾普滿 has two readings for 千: tsʰei1 '一~' (colloquial, tone 1 = 45) and tsʰiãŋ3= '~万'. The '=' mark means a literary reading, the same mark as 青 tsʰiə̃ŋ3= '~山', which the row already shows as 文讀 tsʰiə̃ŋ³³. The row pairs 白讀 and 文讀 readings throughout (青, 錢 tsʰei²¹² / tsʰiãŋ²¹, 香, 高 …), and the row description cites exactly this kind of pair (三 sɔ⁴⁵ / sãŋ³³). 千 has only the colloquial reading. (source: https://raw.githubusercontent.com/osfans/MCPDict/master/tools/tables/output/嘉禾普滿.tsv : '千\ttsʰiãŋ3=\t~万', '千\ttsʰei1\t一~', '青\ttsʰiə̃ŋ3=\t~山'; cnp_jh meta tone key 1=45, 3=33; medium)
2. 夜 cnp_gl [variants] `surface io³¹ / ipa io˧˩, no variants` → `Add sense-labelled variants in the same style as 年 in this row: 一夜・兩夜 io⁵³ / io˥˧, and 宵夜・昨夜 io³¹ / io˧˩. Keep the headline io³¹.` — A sense-split reading is missing. The cited table 臨桂兩江 gives 夜 io5 (53) glossed '一~两~', meaning 'night' as a counted unit, and io6 (31) glossed '宵~,昨~'. The cell has only io³¹. Review 110 settled the parallel case 年 nin1 '三~,五~' / nin2 '过~' by adding sense-labelled variants, so the same fix applies here. (source: https://raw.githubusercontent.com/osfans/MCPDict/master/tools/tables/output/臨桂兩江.tsv : '夜\tio5\t一~两~', '夜\tio6\t宵~,昨~'; cnp_gl meta tone key 5=53, 6=31; existing cnp_gl 年 variants (三年・五年 / 過年); low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — Review 95 held this with only MCPDict as evidence. There is now a new source: Wiktionary's Taishanese entry names both readings ('|c-t=hut1,hut2', note 'hut1 - vernacular; hut2 - literary'). MCPDict 台山 agrees: it has 血 hut7 with no gloss and 血 hut8 '口语:流~'. 鐵 is het8 in MCPDict and het1 ˧˧ in the row, so hut8 = hut1 = 33. That matches the row's existing 青 白/文 pair and its IPA format. The headline stays hut2. [checked: en.wiktionary.org 血 action=raw lines 50-51; MCPDict tools/tables/output/台山.tsv (血 hut7, 血 hut8 口语:流~, 鐵 het8); hanmap_reviews/95_closed.md hold line]
1. APPLY (applied by orchestrator) — MCPDict 嘉禾普滿 has 千 tsʰiãŋ3= '~万' and 千 tsʰei1 '一~'. The '=' literary mark matches 青 tsʰiə̃ŋ3=, which the row already shows as 文讀 ³³. The meta tone key gives 1=45 and 3=33. No closed review covers cnp_jh 千. [checked: MCPDict tools/tables/output/嘉禾普滿.tsv (千, 青, 錢 lines); cnp_jh meta tone key]
2. APPLY (applied by orchestrator) — MCPDict 臨桂兩江 has 夜 io5 '一~两~' and io6 '宵~,昨~'. The meta tone key gives 5=53 and 6=31. This is the same pattern as the existing 年 sense variants (三年・五年 / 過年), and the labels follow the row's traditional-character style. The headline io³¹ stays. [checked: MCPDict tools/tables/output/臨桂兩江.tsv (夜 io5/io6, 年 nin1/nin2); cnp_gl meta tone key; existing cnp_gl 年 variants]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED The variants match the Wiktionary c-t note (hut1 vernacular, hut2 literary) and MCPDict 台山 (hut8 '口语:流~'). The IPA format matches 鐵 het1 ˧˧, and the headline hut2 is kept.
1. ✓ CLOSED The 白讀 tsʰei⁴⁵ and 文讀 tsʰiãŋ³³ values match 嘉禾普滿 tsʰei1 '一~' and tsʰiãŋ3= '~万' under the meta tone key (1=45, 3=33).
2. ✓ CLOSED The sense variants io⁵³ and io³¹ match 臨桂兩江 io5 '一~两~' and io6 '宵~,昨~' (tone key 5=53, 6=31). The labels follow the style of the existing 年 variants.

**File status: CLOSED**

## Slice min (nan,nan_qz,nan_te,nan_pn,nan_xm,nan_zz,nan_hai,nan_lei,nan_sg,nan_my,nan_ph,nan_th,cdo,cdo_fa,mnp,mnz,cpx,msj)

### Reviewer self-introduction (ペルソナ自己紹介)
I review Min (Hokkien, Teochew, Eastern, Northern, Pu-Xian, Shao-Jiang) readings. I checked each row against its own cited sources: the MCPDict town tables (漳州, 汕頭, 海口, 福安, 永安, 將樂, 檳城閩南話, 莆田, 福州) and the Wiktionary zh-pron wikitext, including the Sinological IPA on the rendered page.

### Issues found
0. 血 cdo [variants] `surface háik / ipa haiʔ˨˦, no variants` → `add variants [{surface:'háik', ipa:'haiʔ˨˦', label:'白讀'}, {surface:'hiék', ipa:'hiɛʔ˨˦', label:'文讀'}] and keep háik as the main cell` — The row's cited source gives a colloquial/literary pair for 血, but the row has only the colloquial reading. The IPA follows this row's own 陰入 convention (鐵 tiék = tʰiɛʔ˨˦). (source: Wiktionary 血 zh-pron: |md=háik/hiék, md_note 'háik - vernacular; hiék - literary'; rendered Fuzhou IPA /haiʔ²⁴/, /hiɛʔ²⁴/. Also MCPDict 福州.tsv: 血 haiʔ7- (白) / hieʔ7 (文); medium)
1. 血 cpx [variants] `surface hā̤ / ipa he˩˩, no variants` → `add variants [{surface:'hā̤', ipa:'he˩˩', label:'白讀'}, {surface:'he̤h', ipa:'hœʔ˨˩', label:'文讀'}] and keep hā̤ as the main cell` — The literary reading the source gives is missing. Other cpx cells (鐵, 茶, 好, 青, 千) already carry 白讀/文讀 pairs. The source supplies the Báⁿ-uā-ci̍ spelling he̤h and the Putian IPA /hœʔ²¹/, which matches the row's 陰入 value (鐵 teh = tʰɛʔ˨˩). (source: Wiktionary 血 rendered Puxian section (Putian): Pouseng hoeh6, Báⁿ-uā-ci̍ he̤h, Sinological IPA /hœʔ²¹/; px_note 'he6 - vernacular; hoeh6/hyoeh6/hieh6 - literary'. Also MCPDict 莆田.tsv: 血 he6- / hœʔ7; medium)
2. 熊 nan_zz [variants] `surface hîm / ipa him˩˧, no variants` → `add variants [{surface:'hîm', ipa:'him˩˧', label:'白讀'}, {surface:'hiông', ipa:'hiɔŋ˩˧', label:'文讀'}]` — The row's cited MCPDict Zhangzhou table gives both readings, and the sibling rows nan, nan_qz and nan_xm already carry the hîm 白讀 / hiông 文讀 pair. The IPA uses this row's 陽平 ˩˧ and its existing ɔŋ spelling. (source: MCPDict 漳州.tsv: 熊 him2 / 熊 hiɔŋ2. Wiktionary 熊: |mn=hîm/hiông, mn_note 'hîm - vernacular; hiông - literary'; low)
3. 血 nan_pn [variants] `surface khueh / ipa kʰueʔ˧; variants [hueh 白讀, hiat 文讀]` → `variants [{surface:'khueh', ipa:'kʰueʔ˧', label:'白讀'}, {surface:'hueh', ipa:'hueʔ˧', label:'白讀（又）'}, {surface:'hiat', ipa:'hiɛt̚˧', label:'文讀'}]` — The main cell khueh does not appear anywhere in the variant list. Where variants are shown, the table's first-listed reading is lost. The 白讀（又） label follows the pattern nan_ph already uses. (source: MCPDict 檳城閩南話.tsv: 血 kʰueʔ7 (listed first), 血 hueʔ7; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — Both sources confirm a vernacular/literary pair. Wiktionary 血 |md=háik/hiék has md_note 'háik - vernacular; hiék - literary'. MCPDict 福州.tsv lists 血 haiʔ7- (白) and hieʔ7. The row's 陰入 is written hiék = hiɛʔ˨˦, the same as 鐵 tiék tʰiɛʔ˨˦ and 百 báik paiʔ˨˦. The main cell háik stays. [checked: MCPDict 福州.tsv (fetched); Wiktionary 血 raw wikitext, zh-pron md/md_note]
1. APPLY (applied by orchestrator) — Wiktionary 血 gives px pt:he6 (vernacular) and pt:hoeh6 (literary). Pouseng oeh is BUC e̤h. MCPDict 莆田.tsv gives 血 he6- / hœʔ7. The IPA and spelling follow the row's own 陰入 pattern, as in 雪 cpx sē̤ ɬø˩˩ 白讀 / se̤h ɬœʔ˨˩ 文讀. So the literary form is he̤h hœʔ˨˩. The main cell hā̤ stays. [checked: MCPDict 莆田.tsv (fetched); Wiktionary 血 raw px/px_note; existing cpx 雪/鐵 variants]
2. APPLY (applied by orchestrator) — MCPDict 漳州.tsv (a cited source of this row) lists 熊 him2 and hiɔŋ2. Wiktionary 熊 has mn=hîm/hiông with the note 'hîm - vernacular; hiông - literary'. The row's 陽平 is ˩˧, and it already writes ɔŋ (龍 liɔŋ˩˧). The main cell hîm stays, as the reviewer proposed. [checked: MCPDict 漳州.tsv (fetched); Wiktionary 熊 raw mn/mn_note; nan_zz IPA survey]
3. APPLY (applied by orchestrator) — MCPDict 檳城閩南話.tsv (cited by this row) lists 血 kʰueʔ7 first, then hueʔ7. The main cell khueh is missing from its own variant list; only 5 cells in the whole dataset have this mismatch. Both readings are vernacular, so 白讀 / 白讀（又） follows the existing nan_ph/nan_qz pattern. The hueh and hiat entries are copied unchanged. [checked: MCPDict 檳城閩南話.tsv (fetched); data-wide main-vs-variant mismatch scan; 白讀（又） usage in nan_ph/nan_qz]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED Applied as proposed: háik haiʔ˨˦ is 白讀 and hiék hiɛʔ˨˦ is 文讀. The IPA follows the row's 陰入 convention. Both Wiktionary md_note and MCPDict 福州 support the pair.
1. ✓ CLOSED hā̤ he˩˩ is 白讀 and he̤h hœʔ˨˩ is 文讀. This matches Wiktionary pt:hoeh6 (BUC he̤h, /hœʔ²¹/) and MCPDict 莆田 hœʔ7. The spelling follows the row's 雪 pattern.
2. ✓ CLOSED hîm him˩˧ is 白讀 and hiông hiɔŋ˩˧ is 文讀. Both come from MCPDict 漳州 him2/hiɔŋ2, and the row's 陽平 ˩˧ is kept.
3. ✓ CLOSED The main cell khueh kʰueʔ˧ is now the first variant, followed by hueh (白讀（又）) and hiat (文讀) copied unchanged. This matches the order in MCPDict 檳城.

**File status: CLOSED**

## Slice wu-hui (wuu,wuu_nb,wuu_sz,wuu_wz,wuu_qt,wuu_hz,wuu_jx,wuu_jh,wuu_xc,czh,czh_jx,czh_wy,wxa)

### Reviewer self-introduction (ペルソナ自己紹介)
I am a Wu and Hui dialect reviewer. I checked each cell against the MCPDict town table or Wiktionary zh-pron data that the row itself cites, and I use the row's own romanisation and tone-letter conventions.

### Issues found
0. 茶 wuu_jh [variants] `surface dzua³¹³ / ipa dzuɑ˧˩˧, no variants` → `keep primary; add variants [{surface:'dzua³¹³', ipa:'dzuɑ˧˩˧', label:'白讀'}, {surface:'dza³¹³', ipa:'dzɑ˧˩˧', label:'文讀'}]` — The row's cited 金華 table gives 茶 two readings: dzuɑ2 marked 1 (colloquial) and dzɑ2 marked 2 (literary). Only the colloquial one is shown. The row already splits 1/2 into 白讀/文讀 for 千, 鐵, 貓 (review 107), 大, 家 and 牙. Both readings are 陽平 313, and the a/ua spelling follows 大 da¹⁴/dɑ and 家 kua/kuɑ. The row says its primary is the 文讀, so the orchestrator may prefer to switch the primary to dza³¹³; note that 牙 keeps its primary ia (文). Wiktionary 茶 w-j=2dzua,2dza confirms the two readings. (source: MCPDict tools/tables/output/金華.tsv: 茶 dzuɑ2 '1'; 茶 dzɑ2 '2'. en.wiktionary 茶 action=raw: |w-j=2dzua,2dza; medium)
1. 血 wuu_jh [variants] `surface xuoq⁴ / ipa ɕyəʔ˦, no variants` → `keep primary xuoq⁴ / ɕyəʔ˦ (文讀); add variants [{surface:'xyuo⁵⁵', ipa:'ɕyɤ˥˥', label:'白讀'}, {surface:'xuoq⁴', ipa:'ɕyəʔ˦', label:'文讀'}]` — The cited 金華 table has a colloquial reading for 血, ɕyɤ5 marked 1 (陰去 55, no glottal coda), next to the literary ɕyəʔ7 marked 2. This is the same pattern the row already shows for 鐵: 白讀 thia⁵⁵ tʰia˥˥ and 文讀 thiq⁴ tʰiəʔ˦, from the table's tʰia5 '1' / tʰiəʔ7 '2'. The spelling yɤ → 'yuo' copies the row's 遠 yuo/yɤ, 犬 qyuo/tɕʰyɤ and 船 zhyuo/ʑyɤ. The initial x- is my own analogy, because the row writes ɕ as x- in xuoq. Wiktionary w-j lists only 7shiuq, so the 白讀 rests on the MCPDict table alone. (source: MCPDict tools/tables/output/金華.tsv: 血 ɕyɤ5 '1'; 血 ɕyəʔ7 '2'. Compare 鐵 tʰia5 '1' / tʰiəʔ7 '2', already in the row as 白讀/文讀; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — Confirmed in the 金華 table: 茶 has dzuɑ2 '1' (白) and dzɑ2 '2' (文). Wiktionary also gives w-j=2dzua,2dza. The row already uses 1=白讀 and 2=文讀 for 鐵, and every split entry in the row (大, 家, 牙, 千, 遠, 船, 犬, 雪, 鐵) puts the 文讀 as the primary. So the variants are added and the primary moves to dza³¹³ / dzɑ˧˩˧. The spelling ɑ→a follows 大 da/dɑ and 牙 ua/uɑ. [checked: MCPDict tools/tables/output/金華.tsv (fetched): 茶 dzuɑ2 1; 茶 dzɑ2 2. en.wiktionary 茶 raw: w-j=2dzua,2dza. Row meta tone 陽平313.]
1. APPLY (applied by orchestrator) — Confirmed in the 金華 table: 血 has ɕyɤ5 '1' (白, 陰去55) and ɕyəʔ7 '2' (文). This is the same pattern as 鐵 tʰia5/tʰiəʔ7, which the row already splits into 白讀/文讀. Spelling follows the row: ɕ→x (香 xiang, 血 xuoq) and yɤ→yuo (犬 qyuo/tɕʰyɤ, 船 zhyuo, 遠 yuo), so ɕyɤ→xyuo. The 文讀 primary stays as it is. Wiktionary lists only the literary reading, but the row's own cited MCPDict 金華 source has the colloquial one. [checked: MCPDict tools/tables/output/金華.tsv (fetched): 血 ɕyɤ5 1; 血 ɕyəʔ7 2; 鐵 tʰia5 1 / tʰiəʔ7 2. Row meta tone 陰去55.]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED Edit matches the 金華 table (dzuɑ2 '1' / dzɑ2 '2') and Wiktionary w-j=2dzua,2dza. Moving the primary to the 文讀 dza³¹³ follows the row's rule that the 文讀 is the primary. The 白讀/文讀 variant values are correct.
1. ✓ CLOSED The variants match the 金華 table (ɕyɤ5 '1' / ɕyəʔ7 '2'). The 文讀 primary xuoq⁴ is unchanged. The spelling xyuo⁵⁵ follows the row's own x- and yuo conventions.

**File status: CLOSED**

## Slice hakka-gan-xiang (hak_cn,hak_tw,hak_hl,hak_hy,hak_she,gan,gan_yc,gan_ja,gan_fz,gan_yt,hsn,hsn_sf,hsn_hy,hsn_ld)

### Reviewer self-introduction (ペルソナ自己紹介)
I review Hakka, Gan and Xiang dialect data. For this slice I checked every cell against the row's own cited source: the MCPDict town tables (景寧鄭坑, 南昌, 宜春, 吉安, 臨川, 鷹潭, 雙峰, 衡陽, 婁底), English Wiktionary zh-pron (h=, x=, x-l=) and the 小學堂 客語 entries for 深圳(沙頭角).

### Issues found
0. 夜 hak_cn [surface] `surface "ia", ipa "ia˥˧"` → `surface "ya". Keep the IPA ia˥˧ and the tone (去聲, no diacritic in Pha̍k-fa-sṳ).` — The row uses Pha̍k-fa-sṳ romanization, where the zero-initial i- syllable is written with y-. Wiktionary 夜 gives pfs=ya and gd=ya4. This cell is the only hak_cn surface that spells it 'i'. The row's 14 other cells of the same kind all use y-: 一 yit, 葉 ya̍p, 羊 yòng, 央 yông, 右 yu, 飲 yím, 兒 yì, 雨 yí, 遠 yán, 有 yû, 雲 yùn, 熊 yùng, 燕 yan, 鹽 yàm. The reading and tone are right (Meixian 去 53); only the spelling breaks the row's convention. The sister rows already use y-: hak_hl has yà. Other notes, no action needed: all hak_hy cells match 小學堂 深圳(沙頭角) (千 tsʰen33, 鐵 tʰet21, 血 het21, 立 lit55, 夜 za42, 熊 zuŋ11, 茶 tsʰa11, 青 tsʰiaŋ33, 好 hau31). gan_fz 血 ɕyɛt differs from the 臨川 table's ȵyɛt7, but that table swaps ȵ and ɕ across -yɛt (月 ɕyɛt8, 雪 ȵyɛt7), and the row already corrects 月 to ȵyɛt, so I left 血 alone. The empty cells are empty in their sources too: gan_yc 千, gan_yt 熊, gan_ja 立 and 好 are not in their tables. (source: en.wiktionary.org 夜 raw wikitext, zh-pron |h=pfs=ya;hrs=h:rha˖;gd=ya4. Row scan of hak_cn surfaces starting with i/y, done with node on hanmap_data.js.; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — Wiktionary 夜 zh-pron gives Hakka pfs=ya (gd=ya4). I scanned the row: all 14 other hak_cn surfaces with a zero-initial i- syllable use y- in Pha̍k-fa-sṳ (一 yit, 葉 ya̍p, 右 yu, 燕 yan, …), so 'ia' is the only spelling that breaks the convention. 去聲 takes no diacritic in Pha̍k-fa-sṳ (same as 右 yu and 燕 yan). The IPA ia˥˧ stays, because the row already pairs y- surfaces with i-/j- IPA (葉 ya̍p / iap̚˥). No closed review covers hak_cn 夜. [checked: en.wiktionary.org 夜 raw wikitext line 48: |h=pfs=ya;hrs=h:rha˖;gd=ya4; node scan of HAN_DATA[*].surface.hak_cn; dump.js hak_cn 夜 (current surface 'ia', ipa 'ia˥˧')]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED Edit sets hak_cn 夜 surface ia→ya, IPA ia˥˧ kept. This matches Wiktionary pfs=ya and the row's y- spelling for zero-initial i- syllables.

**File status: CLOSED**

## Slice jin-historical (cjy,cjy_dt,cjy_cz,cjy_lv,cjy_xz,och,zh_han,zh_tang,pst)

### Reviewer self-introduction (ペルソナ自己紹介)
I review Jin dialect data and historical Chinese reconstructions. For each row I check the cells against the sources that row cites: the MCPDict town tables (太原, 大同, 長治, 離石, and 忻州 because 忻州秀容.tsv returns 404), Wiktionary's och-pron-BS modules for Baxter-Sagart and Baxter MC, and zh-pron |j= lines.

No issues found.

**File status: CLOSED**

## Slice japonic-koreanic (ja,ja_kun,ja_ojp,pja,ko,ko_kp,ko_hun,ko_mid,pko)

### Reviewer self-introduction (ペルソナ自己紹介)
Reviewer for the Japonic and Koreanic rows. I check each cell against the row's own sources: Wiktionary ja-readings for the Go-on/Kan-on layers, the okm-l dk readings in hanja-ety for 東國正韻 ko_mid, and ko-hanja for the Korean hun.

No issues found.

**File status: CLOSED**

## Slice vietic-tai-hmong (vi,vi_c,vi_s,vi_nom,vi_ohan,za,za_sd,th,ptai,hmn,phm,paa)

### Reviewer self-introduction (ペルソナ自己紹介)
Reviewer of Vietic, Tai and Hmong-Mien rows in the Han Map. I checked each cell against the row's own cited sources: the MCPDict 邕寧百濟壯語 table, the Zhuang, Thai, Vietnamese and White Hmong entries on Wiktionary (Pittayaporn 2009 page references, za-head Sawndip lists), and the earlier closed reviews.

### Issues found
0. 夜 za_sd [native] `(no native) surface hwnz, ipa hɯn˧˩` → `native 腋` — za_sd is a native-script row, and apart from a few loans that have no attested Sawndip form (千 cien, 鐵 diet, 百, 萬, 金, 秋, 冬), every cell carries a Sawndip form. hwnz is not one of those exceptions. Wiktionary's za-head for hwnz 'night' lists Sawndip forms, and the first one, 腋, is a BMP character any font can show. The row rule is to use the first-listed form that a font can render, so 腋 belongs in native. (source: en.wiktionary.org 'hwnz' (Zhuang): {{za-head|noun|腋|恨|𭿉|⿺夜瓦|𲤒|𣈋}} # night; etymology from Proto-Tai *ɣɯːnᴬ; medium)
1. 青 ptai [empty-cell] `(empty)` → `surface *xiəw.A, ipa *xiəw˧` — The ptai row gives the Proto-Tai word for each character's meaning (夜 *ɣɯːn.A, 熊 *hmwɯj.A, 好 *ɗɤj.A), taken from Pittayaporn 2009, which is the row's own cited source. Pittayaporn reconstructs 'green' as *xiəwᴬ, yet the 青 cell is empty. The proposal follows the row's notation: tone category after a dot, and A written ˧ in the IPA. (source: en.wiktionary.org 'เขียว' Etymology 1: {{inh+|th|tai-pro|*xiəwᴬ||green}}, ref Pittayaporn 2009, The Phonology of Proto-Tai, p. 342; Zhuang 'heu' entry also derives from Proto-Tai *xiəwᴬ; medium)
2. 茶 za_sd [empty-cell] `(empty)` → `surface caz, ipa ɕa˧˩ (no native: the tea sense has no attested Sawndip form)` — The ordinary Zhuang word for tea is caz, attested in Wiktionary (a cited source of the row), yet the cell is empty. The ptai row already has *ɟaː.A for 茶 on the same etymology. The IPA follows the za-pron values this row already uses: c = ɕ as in cib ɕip̚; tone z = ˧˩ as in hwnz and lungz; bare a = a as in ma and laj. za-head lists no Sawndip form for the tea noun, so native stays empty, as in 千 cien and 鐵 diet. 茶 appears only under the separate classifier etymology, so it should not be used for native. (source: en.wiktionary.org 'caz' (Zhuang) Etymology 1: From Proto-Tai *ɟaːᴬ 'tea', from Middle Chinese 茶; {{za-head|noun}} # tea; tea plant; tea (drink); low)
3. 立 za_sd [empty-cell] `(empty)` → `surface ndwn, ipa ɗɯn˨˦ (no native: no Sawndip form listed)` — The Standard Zhuang verb for 'to stand' is ndwn, attested in Wiktionary (a cited source of the row), yet the cell is empty. The IPA follows the row's za-pron values: nd = ɗ as in ndwen ɗɯːn and ndei ɗei; short w = ɯ as in gwn kɯn; tone 1 = ˨˦. No Sawndip form is listed, so native stays empty, as in 千 and 鐵. (source: en.wiktionary.org 'ndwn' (Zhuang): {{za-head|verb}} # to stand; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — Wiktionary's hwnz entry (Zhuang, inherited from Proto-Tai *ɣɯːnᴬ 'night', not a loan) has {{za-head|noun|腋|恨|𭿉|⿺夜瓦|𲤒|𣈋}}. 腋 is listed first and is a BMP character, so it renders. The row rule is to use the first-listed form a font can render. The Latin-only cells in this row are limited to Chinese loans with no listed form (千 鐵 百 萬 金 秋 冬), and hwnz is neither a loan nor unlisted. No closed review mentions za_sd 夜. Only native changes; surface hwnz and ipa hɯn˧˩ stay. [checked: en.wiktionary.org/w/index.php?title=hwnz&action=raw (Zhuang section); za_sd meta (first-listed renderable form rule); dump: native absent; grep hanmap_reviews/*_closed.md (no hit)]
1. APPLY (applied by orchestrator) — Wiktionary's เขียว entry, Etymology 1, has {{inh+|th|tai-pro|*xiəwᴬ||green}} with a citation to Pittayaporn 2009, The Phonology of Proto-Tai, p. 342. Pittayaporn 2009 is one of the row's own cited sources. Wiktionary's Zhuang heu entry, which the za_sd 青 cell already uses, is also inherited from *xiəwᴬ. The ptai row already has exactly this form for 綠 (surface *xiəw.A, ipa *xiəw˧), so the notation and IPA are copied from an existing cell: tone category after a dot, A written ˧. No closed review covers ptai 青. [checked: en.wiktionary.org เขียว raw (Pittayaporn 2009 p.342 ref); en.wiktionary.org heu raw (Zhuang, from *xiəwᴬ green); dump: ptai 青 empty, ptai 綠 *xiəw.A / *xiəw˧]
2. APPLY (applied by orchestrator) — Wiktionary's caz entry, Etymology 1, derives the word from Proto-Tai *ɟaːᴬ 'tea', itself from Middle Chinese 茶. The noun's za-head lists no Sawndip form. 茶 appears only in the za-head of Etymology 3, the classifier 'clump', so it must not go in native. Being a Chinese loan with no listed Sawndip form, caz fits the row's existing Latin-only exceptions (千 cien, 鐵 diet, and so on). The IPA follows both Module:za-pron and existing cells: c = ɕ (cib ɕip̚, cwz ɕɯ˧˩); bare open a = a (ma ma˨˦, bya pʲa˨˦; za-pron lists 'a' → a/aː); tone z = ˧˩ (hwnz hɯn˧˩, lungz luŋ˧˩). Result: ɕa˧˩. [checked: en.wiktionary.org/w/index.php?title=caz&action=raw (Zhuang Ety 1-3); Module:za-pron raw; dump of za_sd cells]
3. HOLD — The ndwn entry does exist as cited ({{za-head|verb}} # to stand), and the proposed IPA ɗɯn˨˦ fits the row's conventions (nd = ɗ as in ndwen; closed w = ɯ as in gwn/mbwn; unmarked tone = ˨˦). But the entry lists no Sawndip form. za_sd is a native-script row, and its only Latin-only cells are Chinese loans with no attested form. ndwn is a native Zhuang word, so a Sawndip spelling almost certainly exists in 古壯字字典, which I could not check. Adding it in Latin only would create a lone Latin cell for a native word, against the native-script surface rule. An empty cell is acceptable when the row's sources lack the native form. Revisit once a Sawndip form for ndwn can be cited from 古壯字字典 or a za-head. [checked: en.wiktionary.org/w/index.php?title=ndwn&action=raw (Zhuang: verb, no za-head forms); za_sd meta; dump of existing Latin-only za_sd cells (all Sino loans)]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED native 腋 set. It is the first renderable form in the za-head for hwnz, and surface and ipa are unchanged.
1. ✓ CLOSED *xiəw.A / *xiəw˧ copies the existing ptai 綠 cell. Source: Pittayaporn 2009 p.342, as cited on Wiktionary's เขียว page.
2. ✓ CLOSED caz / ɕa˧˩ follows za-pron and the existing cells. Native stays empty because the tea noun lists no Sawndip form, and 茶 appears only under the classifier etymology.
3. △ ACCEPTED The hold is reasonable. ndwn is a native word, not a loan, so a Latin-only cell would break the native-script rule. Revisit once a Sawndip form for ndwn can be cited.

**File status: CLOSED**

## Slice tb-tungusic-mongolic (bfs,bo_sino,txg,ptb,mnc,sjo,juc,ptung,pmgl,zkt)

### Reviewer self-introduction (ペルソナ自己紹介)
A reviewer of Sino-Tibetan, Tungusic and Mongolic rows who checks each cell against the row's own cited source. I use MCPDict for Bai and Wiktionary's Gong/Li Fanwen readings for Tangut, and I treat the row's existing notation as binding.

No issues found.

**File status: CLOSED**

## Slice meta-labels (bo_sino,mnc,ptung,yue_nn,zh_tang,yue_bb)

### Reviewer self-introduction (ペルソナ自己紹介)
I review metadata and labels for the Han Map rally. I check the wording of each row's description, reading_type and romanization against the row's own cells and against the sources it cites (MCPDict town tables, Wiktionary, Wikipedia).

### Issues found
0. (meta) yue_bb [meta] `HAN_LANG_META.yue_bb.reading_type.vi = "Tiếng Việt Câu Lậu (Bác Bạch)"` → `"Việt ngữ Câu Lậu (Bác Bạch)"` — In Vietnamese, "Tiếng Việt" means the Vietnamese language, so this label reads as "Goulou Vietnamese". The sister row yue_gz uses the unambiguous Sino-Vietnamese "Việt ngữ Hóa Châu (Cao Dương)", and yue uses "Tiếng Quảng Đông — Việt ngữ". The yue_bb vi description itself has to explain "tiếng Việt (Yue)", which shows the ambiguity. (source: In-file comparison: HAN_LANG_META.yue_gz.reading_type.vi and yue.reading_type.vi; yue_bb.description.vi ("là tiếng Việt (Yue)"); the en label is "Goulou Yue (Bobai)"; medium)
1. (meta) bo_sino [meta] `HAN_LANG_META.bo_sino.reading_type.de = "Sinojusche Lesungen im modernen Tibetisch (Lhasa-Standard)"` → `"Lesungen chinesischer Schriftzeichen im modernen Tibetisch (Lhasa-Standard)"` — "Sinojusche" is not a German word; it is a garbled form. The proposed text reuses the wording of the row's own German description, which opens "Lesungen chinesischer Schriftzeichen im modernen Standardtibetisch (Lhasa-Dialekt)". It matches en "Modern Tibetan Sino-reading (Lhasa)". (source: bo_sino.description.de in hanmap_data.js; standard German vocabulary (no lexeme "sinojusch"); medium)
2. (meta) bo_sino [meta] `bo_sino sources[0].note = "Phonology of Lhasa Tibetan; tone system (high flat 55, high falling 53, low rising 13, low falling-rising 132)."` → `"Phonology of Lhasa Tibetan; tone system (high flat 55, high falling 53, low rising 13, low rising-falling 132)."` — The contour 132 rises and then falls, so "falling-rising" contradicts its own digits. The cited article (Standard Tibetan, which redirects to Lhasa Tibetan) describes the low tone as "flat or rising-falling contour, the latter being a tone that rises to a medium level before falling again". (source: en.wikipedia Lhasa Tibetan, section Tones (raw wikitext checked 2027-01-03); low)
3. (meta) zh_tang [meta] `HAN_LANG_META.zh_tang.romanization.name = "Baxter notation (schematic tones)"` → `"IPA (Baxter 1992 categories, schematic tone contours)"` — The cells are not in Baxter notation. For 千 the cell is tsʰen¹²³ / tsʰen˩˨˧, while Baxter's transcription is tshen. Earlier reviews (01–04_closed) converted leftover Baxter ASCII cells (ljuwk, sywij, tuwng) to IPA. That makes IPA the row's convention, so the label misdescribes every cell. (source: en.wiktionary 千, Middle Chinese box: Baxter 'tshen' (Module:zh/data/ltc-pron/千 = 清先四開 平); hanmap_reviews/01_closed.md items on Baxter-ASCII outliers; low)
4. (meta) bo_sino [meta] `HAN_LANG_META.bo_sino.description_en begins "Sino-Tibetan reading of Chinese characters as used in modern Standard (Lhasa) Tibetan"` → `"Tibetan reading of Chinese characters as used in modern Standard (Lhasa) Tibetan"` — "Sino-Tibetan" is the name of the language family that includes both Chinese and Tibetan. Using it for the stratum of Chinese loan readings is misleading, and it is not parallel with Sino-Japanese or Sino-Korean, which the same description cites. The fr/it/es/pt/ru/uk reading_type labels copy the same ambiguity (e.g. fr "Lectures sino-tibétaines en tibétain moderne"); wording closer to en "Modern Tibetan Sino-reading" (e.g. fr "Lectures sino-xéniques en tibétain moderne") would avoid the clash. (source: en.wikipedia Sino-Tibetan languages (family name); the row's own en reading_type "Modern Tibetan Sino-reading (Lhasa)"; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — Confirmed: yue_bb.reading_type.vi is "Tiếng Việt Câu Lậu (Bác Bạch)", which reads as Goulou Vietnamese. The sister row yue_gz uses "Việt ngữ Hóa Châu (Cao Dương)", and yue uses "— Việt ngữ". Changing the label to "Việt ngữ" follows the file's own convention. The string occurs once. [checked: dump of HAN_LANG_META yue_bb/yue_gz/yue reading_type.vi; yue_bb description.vi]
1. APPLY (applied by orchestrator) — Confirmed: the de label is "Sinojusche Lesungen ...", and "Sinojusche" is not a German word. The replacement reuses the row's own de description wording ("Lesungen chinesischer Schriftzeichen im modernen Standardtibetisch"). The string occurs once. [checked: bo_sino.reading_type.de and description.de in hanmap_data.js]
2. APPLY (applied by orchestrator) — The cited Wikipedia article (Standard Tibetan redirects to Lhasa Tibetan) says the low tone can be "flat or rising-falling contour, the latter being a tone that rises to a medium level before falling again". The contour 132 also rises and then falls. So "falling-rising" contradicts both the article and its own digits. [checked: en.wikipedia Lhasa Tibetan raw wikitext, Tones section (fetched 2027-01-03)]
3. APPLY (applied by orchestrator) — All 191 zh_tang surface cells are IPA (tsʰen¹²³, liuɪk, dʑip, ɲiɪt), not Baxter ASCII. Closed reviews 01 (#7) and 14 converted the last Baxter digraphs (tsh) to IPA ʰ. The romanization authority already credits Baxter for the categories, so the name should say IPA. The string occurs once. [checked: zh_tang romanization object {name, authority: 'William H. Baxter (categories)', year 1992}; scan of all zh_tang surfaces; hanmap_reviews/01_closed.md #7, 14_closed.md]
4. APPLY (applied by orchestrator) — "Sino-Tibetan" is the name of the language family (the row's own family field says "Sino-Tibetan > Tibetic"), so calling the loan-reading stratum "Sino-Tibetan reading" is misleading. The fix drops "Sino-" from the en description. The fr/it/es/pt/ru/uk labels are reworded with each language's own description wording ("Lectures des caractères chinois ..."), the same approach as the de fix. I left he alone because its description wording is itself doubtful. Every old string occurs once. [checked: bo_sino description_en, family, reading_type and description in fr/it/es/pt/ru/uk]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED vi label now says Việt ngữ, matching yue_gz.
1. ✓ CLOSED de label reuses the wording of the row's own description.
2. ✓ CLOSED Now 'rising-falling 132', matching the Wikipedia Tones section and the digits.
3. ✓ CLOSED Name now matches the IPA cells; Baxter is still credited for the categories.
4. ✓ CLOSED en and the fr/it/es/pt/ru/uk labels follow each language's own description wording. Italian 'Lezioni' stays, as the file uses it throughout.

**File status: CLOSED**

