# Han Map review 111 — rally 2027-01-03 round 11 of 20 (百金朝鹿骨豆坐黃老個)

10 threads: nine row-group slices (reviewer → worker → reviewer re-evaluation) and one meta/gloss slice. Edits are applied by the orchestrator only when the worker verified them against the row's own cited source and the reviewer did not push back.

Applied 23 edit(s); 0 edit(s) could not be applied (current value had changed or was mistyped) and are listed at the end.

## Slice mandarin (zh,zh_sc,zh_cd,zh_cq,zh_xa,zh_km,zh_jn,zh_kf,zh_hf,zh_nj,zh_jh,zh_tj,zh_lz,zh_db,zh_wh,zh_jiao,zh_gl,dng,zh_tw,zh_yuan,zh_phagspa)

### Reviewer self-introduction (ペルソナ自己紹介)
Mandarin dialectology reviewer. I check each cell against the row's own cited MCPDict town table or Wiktionary zh-pron line, and against the row's own conventions.

### Issues found
0. 百 zh_tw [variants] `variants[0] (白讀) {surface 'bǎi', ipa 'pai˨˩˦'}` → `variants[0] ipa 'paɪ˨˩˦' (surface and label unchanged)` — The 白讀 variant repeats the main reading bǎi, but its IPA uses plain 'ai' while the main cell has 'paɪ˨˩˦'. Every other ai-syllable in the zh_tw row writes aɪ: 白 variant 'paɪ˧˥', 海 'xaɪ˨˩˦', 買 'maɪ˨˩˦', 賣 'maɪ˥˩', 來 'laɪ˧˥'. So the main cell and its own variant disagree, which breaks the row's convention. The reading itself is correct. (source: Row-internal convention in the hanmap_data.js dump (zh_tw main ipa 百 paɪ˨˩˦; HAN_VARIANTS 白 zh_tw 白讀 paɪ˧˥). Reading checked against Wiktionary 百 zh-pron |m=bǎi,bó,1nb=vernacular,2nb=literary.; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — Dump confirms 百 zh_tw main ipa 'paɪ˨˩˦' but its 白讀 variant (same reading bǎi) has 'pai˨˩˦'; 白 zh_tw main and 白讀 variant both write 'paɪ˧˥'. The reading is unchanged (Wiktionary 百 zh-pron m=bǎi,bó, vernacular/literary). This only makes the variant's notation match its own main cell and the row. 文讀 entry copied as is. [checked: node dump.js zh_tw 百,白,海 (hanmap_data.js); Wiktionary 百 zh-pron m=bǎi,bó as the reviewer cited; no zh_tw 百 entry in hanmap_reviews/*_closed.md]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED Checked against the dump. The edit changes only the 白讀 IPA from pai˨˩˦ to paɪ˨˩˦, which makes it match the main cell and the row's aɪ convention. The 文讀 entry (bó puo˧˥) and both labels are unchanged.

**File status: CLOSED**

## Slice yue-pinghua (yue,yue_ts,yue_gz,yue_dg,yue_nn,yue_bb,yue_dz,yue_zs,yue_hk,yue_mo,cnp,cnp_gl,cnp_jh,cnp_sg)

### Reviewer self-introduction (ペルソナ自己紹介)
I review Yue and Pinghua/Tuhua rows by reading the MCPDict town tables each row cites, line by line, together with the Wiktionary zh-pron Cantonese and Taishanese lines. I check tone category, sense and the 白讀/文讀 labels, and I don't care how a romanization looks as long as the row applies it consistently.

### Issues found
0. 朝 yue_dz [variants] `variants = [白讀 tsi⁴⁴ [tsi˦˦]; 文讀 sau³¹ [sau˧˩]]` → `Remove the 文讀 variant sau³¹ [sau˧˩] because it is the reading of 朝 cháo 'dynasty', not 'morning'. Keep the primary tsi⁴⁴ [tsi˦˦], which the 白讀 table glosses 今朝. The cell is then the colloquial reading only, the same pattern as 老 and 骨 in this row.` — Wrong sense. The 儋州白讀 table has two lines for 朝: 'tsi1 今朝' (the morning sense, 陟遙切, 陰平) and 'si2 朝代' (the dynasty sense, 直遙切, 陽平). The 儋州文讀 table has only 'sau2', with no gloss. Its tone 2 (陽平, 31) and s- initial match the 朝代 reading si2, not the 陰平 tone-1 morning reading. So the 文讀 variant gives the character's other reading (cháo 'dynasty'), which does not fit this cell's gloss 'morning'. (source: MCPDict tools/tables/output/儋州白讀.tsv (朝 tsi1 今朝; 朝 si2 朝代) and 儋州文讀.tsv (朝 sau2, no gloss). Tones follow the row's meta: literary 2=31, colloquial 1=44, 2=53; high)
1. 坐 yue [variants] `co5 [tsʰɔː˩˧], no variants` → `Add variants [白讀 co5 [tsʰɔː˩˧]; 文讀 zo6 [tsɔː˨]] and keep co5 as the primary` — A 白讀/文讀 pair that the source gives is missing. Wiktionary's Cantonese line for 坐 reads 'c=co5,zo6' with the note 'co5 - vernacular; zo6 - literary'. The row already carries 白讀/文讀 pairs for 生, 星, 城 and 青, and the sister rows yue_dg and yue_zs already have 坐 白讀 co5 / 文讀 zo6. (source: Wiktionary 坐 raw wikitext, zh-pron: |c=co5,zo6 |c_note=co5 - vernacular; zo6 - literary; medium)
2. 坐 yue_hk [variants] `co5 [tsʰɔː˩˧], no variants` → `Add variants [白讀 co5 [tsʰɔː˩˧]; 文讀 zo6 [tsɔː˨]] and keep co5 as the primary` — Same gap as in yue. Standard Jyutping gives 坐 both co5 (vernacular) and zo6 (literary). yue_hk already mirrors yue's 白讀/文讀 pairs for 生, 星, 城 and 青, and the rally keeps GZ, HK and Macau identical (review 21). (source: Wiktionary 坐 zh-pron: |c=co5,zo6 |c_note=co5 - vernacular; zo6 - literary (standard Jyutping, as the row's LSHK Jyutping source uses); medium)
3. 坐 yue_mo [variants] `co5 [tsʰɔː˩˧], no variants` → `Add variants [白讀 co5 [tsʰɔː˩˧]; 文讀 zo6 [tsɔː˨]] and keep co5 as the primary` — Same gap as in yue and yue_hk. The row's meta says its readings are citation forms equal to HK Cantonese, and yue_mo already has the same 白讀/文讀 pairs as yue for 生, 星, 城 and 青. (source: Wiktionary 坐 zh-pron: |c=co5,zo6 |c_note=co5 - vernacular; zo6 - literary; medium)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — Confirmed. 儋州白讀 lists 朝 tsi1 '今朝' (morning) and si2 '朝代' (dynasty). 儋州文讀 has only 朝 sau2, with no gloss. The 文讀 table keeps the two tones apart: 知母 陰平 gives ts- with tone 1 (知 tsi1, 張 tsaŋ1, 豬 tsu1), while 澄母 陽平 gives s- with tone 2 (潮 sau2, 沉/陳 sɔn2). 朝 sau2 is the same syllable as 潮 sau2, so it is the 直遙切 reading cháo 'dynasty', not 陟遙切 zhāo 'morning'. I am deleting the variants and keeping the primary tsi⁴⁴ [tsi˦˦]. That matches how the row writes its other single-reading cells (老, 骨 and 四 have no variants array). [checked: MCPDict tools/tables/output/儋州白讀.tsv and 儋州文讀.tsv (both fetched): 朝 tsi1 今朝 / si2 朝代; 文讀 朝 sau2, 潮 sau2, 超 sau1, 知 tsi1, 張 tsaŋ1. Dump: yue_dz 朝 = tsi⁴⁴ with variants 白讀 tsi⁴⁴ / 文讀 sau³¹.]
1. APPLY (applied by orchestrator) — Confirmed. Wiktionary 坐 zh-pron (first etymology) gives |c=co5,zo6 |c_note=co5 - vernacular; zo6 - literary. Wiktionary is one of the yue row's own cited sources. The row already has 白讀/文讀 pairs in the same format (生 saang1/sang1). The primary stays co5, and 白讀 comes first as in 生. The zo6 IPA tsɔː˨ follows the row's tone-6 convention (˨, as in ji6 jiː˨) and its z- = ts- mapping. [checked: en.wiktionary.org 坐 raw wikitext lines 39-40 (fetched); yue row 生 variants and tone-6 IPA cells in hanmap_data.js; dump yue 坐 = co5 / tsʰɔː˩˧, no variants]
2. APPLY (applied by orchestrator) — Same source and reasoning as finding 1. Jyutping gives 坐 co5 (vernacular) and zo6 (literary). yue_hk matches yue's 白讀/文讀 pairs (生), and the rally keeps GZ, HK and Macau the same. [checked: Wiktionary 坐 zh-pron c=co5,zo6 with c_note; dump yue_hk 坐 = co5, 生 pair same as yue]
3. APPLY (applied by orchestrator) — Same as findings 1 and 2. The yue_mo meta says its readings are citation forms equal to HK Cantonese, and the row already carries the same 生 pair. [checked: Wiktionary 坐 zh-pron; yue_mo meta LSHK note; dump yue_mo 坐 = co5, 生 pair same as yue]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED Both 儋州 tables support this. 文讀 朝 sau2 is the same syllable as 潮 sau2, which is the 澄母 陽平 reading (cháo 'dynasty'). Removing the variants leaves the colloquial reading tsi⁴⁴, glossed 今朝 ('this morning'), which fits the cell's sense.
1. ✓ CLOSED Wiktionary gives c=co5,zo6 and marks co5 as vernacular and zo6 as literary. The new value zo6 [tsɔː˨] follows the row's tone-6 convention and its z = ts mapping, and the primary stays co5.
2. ✓ CLOSED Same values as yue, so GZ, HK and Macau stay the same.
3. ✓ CLOSED Same values as yue. The row's meta says its readings equal HK Cantonese.

**File status: CLOSED**

## Slice min (nan,nan_qz,nan_te,nan_pn,nan_xm,nan_zz,nan_hai,nan_lei,nan_sg,nan_my,nan_ph,nan_th,cdo,cdo_fa,mnp,mnz,cpx,msj)

### Reviewer self-introduction (ペルソナ自己紹介)
I review Min varieties (Southern, Eastern, Pu-Xian, Northern, Central and Shao-Jiang Min). I check each cell against the sources the row itself cites, mainly Wiktionary zh-pron with its Module:cpx-pron BUC and tone tables, and the MCPDict town tables.

### Issues found
0. 坐 cpx [variants] `only surface "sē̤" [ɬø˩˩], no variants` → `variants: [{surface:"sē̤", ipa:"ɬø˩˩", label:"白讀"}, {surface:"cō̤", ipa:"tsɒ˩˩", label:"文讀"}] (main stays sē̤)` — The source gives a literary reading that the cell leaves out. In Wiktionary's px line for 坐, soe5 is vernacular (坐落, 坐久) and zor5 is literary (坐禪, 連坐). Module:cpx-pron/data spells zor5 in BUC as "cō̤". Module:cpx-pron/dialects gives Putian or = ɒ and tone 5 = 11, the same values as the row's 老 lô̤ [lɒ] and 豆 dāu [˩˩]. (source: Wiktionary 坐 (zh-pron px=pt,xy:soe5/pt,xy:zor5 with px_note); Module:cpx-pron/data buc["坐"] = {"sē̤","co̤h","cō̤"}; Module:cpx-pron/dialects tones_putian 5=¹¹, finals or=ɒ; medium)
1. 坐 nan_lei [variants] `only surface "ze6" [tsɛ˧˧], no variants` → `variants: [{surface:"ze6", ipa:"tsɛ˧˧", label:"白讀"}, {surface:"zo7", ipa:"tsɔ˥˥", label:"文讀"}] (main stays ze6)` — The row cites Wiktionary (Leizhou Pinyin), which gives 坐 as "mn-l=ze6/zo7" and notes ze6 as vernacular and zo7 as literary. The literary reading is missing. The proposed IPA follows the row's own conventions: tone 7 is ˥˥ (大 dai7 [tai˥˥], 萬 bhang7), o is ɔ (左 zo2 [tsɔ˧˩]), and z is ts. (source: Wiktionary 坐 zh-pron (mn-l=ze6/zo7; mn-l_note: ze6 - vernacular; zo7 - literary); medium)
2. 豆 nan_lei [variants] `only surface "dao1" [tau˧˥], no variants` → `variants: [{surface:"dao1", ipa:"tau˧˥", label:"白讀"}, {surface:"deu7", ipa:"tɛu˥˥", label:"文讀"}] (main stays dao1)` — The cited Wiktionary Leizhou line gives 豆 as "dao1/deu7" and notes dao1 as vernacular and deu7 as literary. The literary reading is missing. The proposed IPA follows the row: eu is ɛu (走 文讀 zeu2 [tsɛu˧˩], 雨 heu6 [hɛu˧˧]), tone 7 is ˥˥, and d is t. (source: Wiktionary 豆 zh-pron (mn-l=dao1/deu7; mn-l_note: dao1 - vernacular; deu7 - literary); medium)
3. 豆 nan_zz [variants] `only surface "tōo" [tɔ˨˨], no variants` → `variants: [{surface:"tāu", ipa:"tau˨˨", label:"白讀"}, {surface:"tōo", ipa:"tɔ˨˨", label:"文讀"}] (main stays tōo, like nan/nan_xm)` — The row's cited MCPDict 漳州 table has two readings for 豆: tɔ6 and tau6. The cell has only tɔ. Wiktionary's mn_note labels tāu vernacular and tō͘ literary. Both readings are 陽去 22, which matches the row's existing tōo [˨˨]. Neighbouring nan and nan_xm already show this 白/文 pair. (source: MCPDict tools/tables/output/漳州.tsv (豆 tɔ6; 豆 tau6); Wiktionary 豆 mn_note (tāu - vernacular; tiō/tō͘ - literary); low)
4. 坐 nan_pn [variants] `[白讀] tsē/tse˨˩ ; [文讀] tsō/tso˨˩` → `drop the 文讀 tsō variant and keep the single reading tsē [tse˨˩] (or keep it only if the Penang Hokkien Podcast source is shown to have it)` — I found the literary tsō in neither of the row's checkable sources. MCPDict 檳城閩南話 lists 坐 only as tse6. Wiktionary's 坐 line gives chō only for xm, zz and tw, not for pn. This 文讀 looks copied over from Amoy or Zhangzhou. (source: MCPDict tools/tables/output/檳城閩南話.tsv (坐 tse6 only); Wiktionary 坐 zh-pron mn= (xm,zz,tw:chō); low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — Confirmed. Wiktionary 坐 has px=pt,xy:soe5/pt,xy:zor5, and px_note marks zor5 as literary (坐禪, 連坐). Module:cpx-pron/data gives buc["坐"] = {"sē̤","co̤h","cō̤"}. The IPA follows the row's own values: 左 cô̤ is [tsɒ] and 大 dāi is [˩˩] for tone 5. Main reading stays sē̤. [checked: en.wiktionary 坐 raw (px, px_note); Module:cpx-pron/data line 1333]
1. APPLY (applied by orchestrator) — Confirmed. Wiktionary 坐 has mn-l=ze6/zo7 with mn-l_note 'ze6 - vernacular; zo7 - literary'. The IPA follows the row: tone 7 is ˥˥ (大 dai7 [tai˥˥]), o is ɔ (左 zo2 [tsɔ˧˩]), z is ts. Main reading stays ze6. [checked: en.wiktionary 坐 raw (mn-l, mn-l_note)]
2. APPLY (applied by orchestrator) — Confirmed. Wiktionary 豆 has mn-l=dao1/deu7 with mn-l_note 'dao1 - vernacular; deu7 - literary'. The IPA follows the row: eu is ɛu (走 文讀 zeu2 [tsɛu˧˩]), tone 7 is ˥˥, d is t. Main reading stays dao1. [checked: en.wiktionary 豆 raw (mn-l, mn-l_note)]
3. APPLY (applied by orchestrator) — Confirmed. MCPDict 漳州.tsv has two readings for 豆: tɔ6 and tau6. Wiktionary mn_note marks tāu vernacular and tō͘ literary, and lists zz under tō͘. Tone 6 is 22 in this row. The variant format copies the nan_xm 豆 pair. Main reading stays tōo. [checked: MCPDict tools/tables/output/漳州.tsv; en.wiktionary 豆 raw (mn, mn_note)]
4. APPLY (applied by orchestrator) — Confirmed. MCPDict 檳城閩南話.tsv lists 坐 only as tse6. Row meta says this cell was rebuilt from that table on 2026-12-25. Wiktionary's 坐 mn line has no pn entry, and its literary chō is listed only for xm, zz and tw. No checkable source gives the 文讀 tsō. The Penang Hokkien Podcast source is not machine-checkable, and the pair looks carried over from Amoy or Zhangzhou. Drop the variants and keep the single reading tsē [tse˨˩]. No closed review decided this cell. [checked: MCPDict tools/tables/output/檳城閩南話.tsv; en.wiktionary 坐 raw (mn); hanmap_reviews/*_closed.md grep]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED Edit matches the proposal: sē̤ [ɬø˩˩] is 白讀 and cō̤ [tsɒ˩˩] is 文讀, following Wiktionary px and Module:cpx-pron.
1. ✓ CLOSED Edit matches: ze6 [tsɛ˧˧] is 白讀 and zo7 [tsɔ˥˥] is 文讀, following the row's own conventions.
2. ✓ CLOSED Edit matches: dao1 [tau˧˥] is 白讀 and deu7 [tɛu˥˥] is 文讀.
3. ✓ CLOSED Edit matches MCPDict 漳州 tau6/tɔ6. The main reading stays tōo.
4. ✓ CLOSED Dropping the variants leaves the single reading tse6, which is the only one in the cited MCPDict 檳城 table.

**File status: CLOSED**

## Slice wu-hui (wuu,wuu_nb,wuu_sz,wuu_wz,wuu_qt,wuu_hz,wuu_jx,wuu_jh,wuu_xc,czh,czh_jx,czh_wy,wxa)

### Reviewer self-introduction (ペルソナ自己紹介)
A Wu/Hui dialectology reviewer. I checked each cell against the row's own cited MCPDict town table (寧波, 溫州, 青田, 杭州, 嘉興, 金華, 宣城河洲, 歙縣, 績溪, 婺源, 沅陵清水坪, plus 蘇州 and 上海 for cross-checking) and against Wiktionary zh-pron Wu lines, holding each row to its own tone and romanization conventions.

### Issues found
0. 百 wuu_sz [surface] `surface peq7 / ipa pəʔ˦˧, no variants` → `Set the main value to paq7 / pɑʔ˦˧ and add variants [{surface:'paq7', ipa:'pɑʔ˦˧', label:'白讀'}, {surface:'peq7', ipa:'pəʔ˦˧', label:'文讀'}]. The aq→ɑʔ spelling follows the row's own 白 白讀 baq8/bɑʔ˨˧ and 石 白讀 zaq8/zɑʔ˨˧. If the rally wants to keep the row's 白-style practice of putting the 文讀 in the main cell, keep peq7 as main but still add both variants.` — The cell gives only the bookish literary reading. Wiktionary 百 says sz: 7paq, 7peq, with the note '7peq - Suzhounese literary reading, only bookish/stylized usage'. MCPDict 蘇州 also lists both pɑʔ7 and pəʔ7. So the everyday numeral reading paq7 is missing, and the 白讀/文讀 pair the source gives is not recorded, unlike 白 and 石 in the same row. (source: en.wiktionary.org 百 raw zh-pron (|w=sh,hz:7paq;sz:7paq,7peq and |w_note=); MCPDict tools/tables/output/蘇州.tsv (百 pɑʔ7, 百 pəʔ7); medium)
1. 坐 wuu_jh [variants] `surface dzo¹⁴ / ipa dzo˩˦, no variants` → `Add variants [{surface:'suo⁵³⁵', ipa:'suɤ˥˧˥', label:'白讀'}, {surface:'dzo¹⁴', ipa:'dzo˩˦', label:'文讀'}] and keep dzo¹⁴ as the main value. The uɤ→'uo' spelling follows the row's 火 xuo⁵³⁵/xuɤ and 遠 白讀 yuo⁵³⁵/yɤ. Tone 3 is 535, as in the row's meta.` — The row's cited source MCPDict 金華 (曹志耘) has two readings for 坐: suɤ3 marked '1' and dzo6 marked '2'. Elsewhere in this row, reading '1' in that table is entered as 白讀 and '2' as 文讀: 大 duɤ6 '1' → 白讀 duo¹⁴, 多 tuɤ1 '1' → 白讀 tuo³³⁴, 遠 yɤ3 '1' → 白讀 yuo⁵³⁵. The colloquial reading, with a voiceless initial and upper tone (陽上 moved to 上聲), is missing from 坐. (source: MCPDict tools/tables/output/金華.tsv (坐 suɤ3 '1', 坐 dzo6 '2'; compare 大/多/遠/男 '1'/'2' entries); row's existing HAN_VARIANTS 大/多/遠 wuu_jh; medium)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — Verified. Wiktionary 百 zh-pron gives |w=sh,hz:7paq;sz:7paq,7peq, and the w_note calls 7peq the Suzhounese literary reading. MCPDict 蘇州.tsv lists 百 as both pɑʔ7 and pəʔ7. Rows 白 and 石 in wuu_sz already keep the 文讀 in the main cell and list 白讀 baq8/bɑʔ˨˧ and 文讀 beq8/bəʔ˨˧ as variants. I follow that practice, the reviewer's fallback option: the main cell stays peq7/pəʔ˦˧ and I add the paq7/pɑʔ˦˧ 白讀 and peq7/pəʔ˦˧ 文讀 variants. The tone is ˦˧, as in the existing cell. [checked: MCPDict tools/tables/output/蘇州.tsv (百 pɑʔ7; 百 pəʔ7); en.wiktionary 百 raw lines 62-63; existing HAN_VARIANTS 白/石 wuu_sz]
1. APPLY (applied by orchestrator) — Verified. MCPDict 金華.tsv, the row's cited source (曹志耘), has 坐 suɤ3 marked '1' and 坐 dzo6 marked '2'. The row enters '1'/'2' as 白讀/文讀 in 大, 多, 遠 and 男, e.g. 大 duɤ6 '1' is entered as 白讀 duo¹⁴/duɤ˩˦. The uɤ→uo spelling matches 火 xuo⁵³⁵/xuɤ˥˧˥. The meta gives tone 3 (上) as 535, so the new variant is suo⁵³⁵/suɤ˥˧˥. The main cell stays dzo¹⁴/dzo˩˦, the 文讀, as in the row's 大/多/遠. [checked: MCPDict tools/tables/output/金華.tsv (坐 suɤ3 1; 坐 dzo6 2; 大 duɤ6 1; 多 tuɤ1 1; 遠 yɤ3 1); existing HAN_VARIANTS 大/多/遠/男 and 火 wuu_jh; wuu_jh meta tone list]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED Variants paq7/pɑʔ˦˧ (白讀) and peq7/pəʔ˦˧ (文讀) match Wiktionary 百 and MCPDict 蘇州. Keeping the main cell as 文讀 follows the row's practice for 白 and 石.
1. ✓ CLOSED Variants suo⁵³⁵/suɤ˥˧˥ (白讀) and dzo¹⁴/dzo˩˦ (文讀) match MCPDict 金華, where 坐 has suɤ3 marked '1' and dzo6 marked '2'. They follow the row's existing '1'/'2' → 白讀/文讀 practice and its uo spelling.

**File status: CLOSED**

## Slice hakka-gan-xiang (hak_cn,hak_tw,hak_hl,hak_hy,hak_she,gan,gan_yc,gan_ja,gan_fz,gan_yt,hsn,hsn_sf,hsn_hy,hsn_ld)

### Reviewer self-introduction (ペルソナ自己紹介)
I am a Sinitic dialectology reviewer. I checked the Hakka, Gan and Xiang cells against each row's own MCPDict town table, against Wiktionary zh-pron data (h/gd, x, x-l), and against Module:hsn-pron-Loudi's romanization and tone mapping.

No issues found.

**File status: CLOSED**

## Slice jin-historical (cjy,cjy_dt,cjy_cz,cjy_lv,cjy_xz,och,zh_han,zh_tang,pst)

### Reviewer self-introduction (ペルソナ自己紹介)
I review Jin dialect readings and historical Chinese reconstructions. I checked each cell against the row's own cited source: MCPDict town tables (太原, 大同, 長治, 離石, and 忻州 in place of 忻州秀容, which returns 404), Wiktionary zh-pron, Wiktionary's Baxter-Sagart data modules, and StarLing (bigchina and stibet).

### Issues found
0. 骨 pst [surface] `surface "*rus" / ipa "*rus"` → `surface and ipa "*kūt"` — The row's cited source, StarLing stibet, has a record for 骨 itself: Proto-Sino-Tibetan *kūt, meaning 'bone, bone of hand', with Chinese 骨 *kūt 'bone' (Lushai kut, Kiranti *gù[t]). The current *rus is not a Proto-Sino-Tibetan form in StarLing. It is the Tibetan reflex 'rus bone' listed under a different root, PST *rɨ̄ (-t, -s) (Chinese 骸), which comes up in the meaning search for 'bone'. The meta says the row normally gives the root behind the character's word, and StarLing has that root for 骨. (source: StarLing stibet, Chinese field search '骨': Proto-Sino-Tibetan *kūt, Meaning: bone, bone of hand, Chinese: 骨 *kūt bone. Meaning search 'bone': *rāŋ / *rāk and *rɨ̄ (-t, -s) (Tibetan rus); high)
1. 豆 zh_han [empty-cell] `empty` → `surface and ipa "*d(h)wāh"` — The row's cited database has 豆. StarLing bigchina gives Eastern Han Chinese d(h)wāh. There is only one entry, and the 'bean' sense is listed first in its Russian meanings (бобы; соя). Both the 'bean' and 'vessel' senses have the same reading (MC duwH in both Baxter-Sagart entries), so this is not one of the two-reading cases the meta leaves empty (朝, 行, 長). The parenthesised (h) follows the row's existing cells 四 *s(h)jǝś, 弟 *l(h)ǝ̄́j and 蝶 *l(h)iāp. (source: StarLing bigchina, character 豆: Eastern Han Chinese: d(h)wāh; Middle Chinese dʌ̀w; Russian meaning 1) бобы; соя. Wiktionary Module:zh/data/och-pron-BS/豆: duwH for both 'bean' and 'vessel'; medium)
2. 百 cjy [variants] `surface pieh² / ipa piəʔ˨, no variants` → `variants: [{surface:'pai⁵³', ipa:'pai˥˧', label:'白讀'}, {surface:'pieh²', ipa:'piəʔ˨', label:'文讀'}]; main cell unchanged` — Both of the row's cited sources give a second, non-entering reading of 百 that the cell leaves out. Wiktionary zh-pron has |j=bai2/bieh4, and MCPDict 太原 has 百 pæᴇ3 next to piəʔ7 (tone 3 = 53). The IPA is written pai, not pæᴇ, because the row writes this rhyme as ai (海 xai˥˧, 買 mai˥˧, where the 太原 table has xæᴇ3 and mæᴇ3). Neither source labels the two readings. The open-syllable reading is the vernacular one in Jin (compare Wiktionary's vernacular notes for 百 in other varieties, and the cjy precedent 去 keh² 白讀 / qhy⁴⁵ 文讀). If the orchestrator wants a label the sources actually state, a neutral label is acceptable. (source: Wiktionary 百 zh-pron: |j=bai2/bieh4. MCPDict tools/tables/output/太原.tsv: 百 pæᴇ3; 百 piəʔ7; medium)
3. 黃 cjy_xz [variants] `surface xuɑ̃³¹ / ipa xuɑ̃˧˩, no variants` → `variants: [{surface:'xuɛ³¹', ipa:'xuɛ˧˩', label:'白讀'}, {surface:'xuɑ̃³¹', ipa:'xuɑ̃˧˩', label:'文讀'}]; main cell unchanged` — The Xinzhou table has two 陽平 readings of 黃, xuɛ2 and xuɑ̃2 (tone 2 = 31 per the row meta), and the cell shows only the nasal one. The denasalised -ɛ reading follows the usual vernacular treatment of 宕攝 in this area. The table itself does not label the two readings, so a neutral label may be preferable. (source: MCPDict tools/tables/output/忻州.tsv (忻州秀容.tsv returns 404): 黃 xuɛ2; 黃 xuɑ̃2; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — I checked StarLing stibet (the row's own source). It has a Proto-Sino-Tibetan record *kūt meaning 'bone, bone of hand', with Chinese 骨 *kūt 'bone' (Lushai kut, Kiranti *gù[t]). The current *rus is not a PST form. It is the Tibetan reflex 'rus bone' listed under PST *rɨ̄ (-t, -s), whose Chinese member is 骸, not 骨. *kūt fits both the character and the meaning 'bone', so it also meets the meta rule that a cell gives the root for the character's meaning. The macron notation matches the row (黃 *qhʷā). [checked: starlingdb.org response.cgi basename=/data/sintib/stibet: proto search 'kūt' gives PST *kūt, Meaning: bone, bone of hand, Chinese 骨 *kūt bone; meaning search 'bone' gives *rɨ̄ (-t, -s) with Tibetan rus under Chinese 骸. The Chinese-field query returned a server error, so I reached the record through the proto and meaning searches. No closed review mentions 骨 pst.]
1. APPLY (applied by orchestrator) — StarLing bigchina (the row's cited database) has 豆 with Eastern Han Chinese d(h)wāh. There is a single entry, and its Russian meaning 1 is бобы; соя. The comment says the character has been used since Late Zhou for the homonymous word *d(h)ōs 'bean(s)', so 'vessel' and 'bean' share one reading. That makes this different from the 朝/行/長 cases the meta leaves empty, where the senses have different readings. The * prefix and the parenthesised (h) follow the row's existing cells (*s(h)jǝś, *l(h)ǝ̄́j, *l(h)iāp). [checked: starlingdb.org response.cgi basename=/data/china/bigchina, character 豆: Eastern Han Chinese d(h)wāh; Middle Chinese dʌ̀w; Russian meaning 1) бобы; соя; comment on the homonymous 'bean' word. zh_han meta; grep of hanmap_data.js for (h) forms; no closed review mentions 豆 zh_han.]
2. APPLY (applied by orchestrator) — Both row sources give the second reading. Wiktionary 百 has |j=bai2/bieh4, and MCPDict 太原 has 百 pæᴇ3 and piəʔ7. Tone 3 is 53, and the row writes the pæᴇ rhyme as ai (海 xai⁵³/xai˥˧, 買 mai⁵³/mai˥˧), so the new reading is pai⁵³/pai˥˧. I do not accept the reviewer's 白讀 label, because neither source says which reading is vernacular. The 53 tone matches Mandarin 上聲 bǎi, which could just as well point to a Mandarin-influenced literary reading. Following the review-101 precedent (毛 zh_xa) for unlabelled alternates that come from Wiktionary, both entries get the existing neutral label 又讀. The main reading comes first and the main cell is unchanged. The cjy row already carries variants (去 前 青 星 虹 兄). [checked: en.wiktionary.org 百 raw wikitext line 53 |j=bai2/bieh4; MCPDict tools/tables/output/太原.tsv: 百 pæᴇ3; 百 piəʔ7; 海 xæᴇ3; 買 mæᴇ3; hanmap_reviews/101_closed.md (又讀 precedent)]
3. HOLD — Confirmed: MCPDict 忻州.tsv (the stand-in for the cited 忻州秀容, which returns 404) lists 黃 xuɛ2 and xuɑ̃2 without labels. The same table shows the same denasalised -ɛ pattern for 光 (kuɛ1 / kuɑ̃1) and 湯 (tʰɛ1 / tʰɑ̃1), and the row gives only the nasal reading for all of them. Adding an unlabelled alternate for 黃 alone would be inconsistent within the row. Review 103 held an unlabelled MCPDict alternate (三 cjy_dt) citing 90_closed and 95_closed, and the 白讀 label has no written source here. If this is wanted, it should be a row-wide 宕攝 decision (光, 湯, 黃) with a labelled source, not a single cell. [checked: MCPDict tools/tables/output/忻州.tsv: 黃 xuɛ2; 黃 xuɑ̃2; 光 kuɛ1/kuɑ̃1; 湯 tʰɛ1/tʰɑ̃1; 忻州秀容.tsv HTTP 404; hanmap_reviews/103_closed.md, 108_closed.md]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED StarLing stibet gives PST *kūt 'bone' with Chinese 骨 *kūt. *rus is the Tibetan reflex under *rɨ̄ (骸). Both surface and ipa are now set to *kūt, which is correct.
1. ✓ CLOSED StarLing bigchina has a single entry for 豆, Eastern Han d(h)wāh, so it is not a two-reading case. The new cell *d(h)wāh follows the row's existing (h) notation.
2. ✓ CLOSED I accept the neutral 又讀 label because neither source marks which reading is vernacular (precedent: review 101). The values match 太原 pæᴇ3 as written in the row's ai convention (pai⁵³/pai˥˧), and the main reading comes first.
3. △ ACCEPTED The hold is reasonable. 忻州.tsv gives the same unlabelled split for 光, 湯 and 黃, so this needs a decision for the whole row with a source that labels the readings, not a fix to one cell.

**File status: CLOSED**

## Slice japonic-koreanic (ja,ja_kun,ja_ojp,pja,ko,ko_kp,ko_hun,ko_mid,pko)

### Reviewer self-introduction (ペルソナ自己紹介)
I review Sino-Japanese on-yomi layers and Sino-Korean/Dongguk Jeongun readings. I check each cell against the row's own cited dictionary (Wiktionary ja-kanji/ko-hanja/okm dk fields) and against the labelling conventions the row already uses.

### Issues found
0. 個 ja [variants] `[{native:カ, surface:ka, ipa:ka, label:"漢音 / Kan-on"}, {native:コ, surface:ko, ipa:ko, label:"唐音 / Tō-on"}]` → `Change the カ variant's label to "漢呉音 / Kan-on, Go-on" and leave native/surface/ipa as they are. This is the row's existing label for a reading that Go-on and Kan-on share when a third layer is also listed, as with 立 リュウ, 江 コウ and 背 ハイ. Keep the コ 唐音 variant unchanged.` — Wiktionary gives Go-on か as well as Kan-on か for 個. Labelling カ as Kan-on only implies that the row has no Go-on reading, or that the Go-on reading differs. Everywhere else the row marks a reading that Go-on and Kan-on share with 漢呉音 whenever a separate Tō-on or Kan'yō-on variant sits beside it. (source: en.wiktionary.org 個 (action=raw), Japanese section: {{ja-kanji readings |goon=か |kanon=か |toon=こ}}. Row convention from a scan of HAN_VARIANTS ja labels: 漢呉音 / Kan-on, Go-on on 立, 江 and 背.; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — I checked Wiktionary 個 (action=raw). Its ja-readings block gives goon=か, kanon=か, toon=こ, so カ is both the Go-on and the Kan-on reading. The ja row already uses the label '漢呉音 / Kan-on, Go-on' (3 instances: 立, 江, 背) for a reading the two layers share when another layer sits beside it. Labelling it '漢音 / Kan-on' alone suggests 個 has no Go-on reading. I found no earlier decision on 個 ja in hanmap_reviews/*_closed.md; review 92 lists 個 among its keys but records no ja note. Only the label changes. native, surface and ipa stay as they are, and the コ 唐音 variant is copied verbatim. [checked: en.wiktionary.org/w/index.php?title=個&action=raw: {{ja-readings |goon=か |kanon=か |toon=こ}}; dump of HAN_VARIANTS ja for 個/立/江; label count in hanmap_data.js]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED The edit matches the proposal. カ is relabelled '漢呉音 / Kan-on, Go-on' and native, surface and ipa are unchanged. The コ 唐音 / Tō-on variant is kept as it was. This fits Wiktionary's ja-readings for 個 (goon=か, kanon=か, toon=こ) and the row's existing convention on 立, 江 and 背.

**File status: CLOSED**

## Slice vietic-tai-hmong (vi,vi_c,vi_s,vi_nom,vi_ohan,za,za_sd,th,ptai,hmn,phm,paa)

### Reviewer self-introduction (ペルソナ自己紹介)
I review the Vietic, Tai and Hmong-Mien rows. For this round I checked the za cells against MCPDict's 邕寧百濟壯語.tsv, the Sawndip, Thai, White Hmong and Nôm cells against their Wiktionary entries (za-head, etymology sections and vi Nôm lists), and the Proto-Tai and Proto-Hmong-Mien cells against the Pittayaporn and Ratliff forms those entries cite. I also checked every cell against its row's own internal conventions.

### Issues found
0. 金 phm [empty-cell] `empty` → `surface "*kjeəm", ipa "*kjeəm"` — The cell is empty, but the row's only cited source reconstructs this word at the Proto-Hmong-Mien level. The row leaves a cell empty only when Ratliff has the word just for Proto-Hmongic or just for Proto-Mienic. Here Wiktionary cites Ratliff 2010 p. 275 for PHM (hmx-pro) *kjeəm 'gold', which is also where White Hmong kub, already in the hmn 金 cell, comes from. Tone A is unmarked in Ratliff's notation, so no X or H is added. No closed review records a decision on phm 金. (source: en.wiktionary.org/w/index.php?title=kub&action=raw (White Hmong, Etymology 1): 'From {{inh|mww|hmx-pro|*kjeəm|t=gold}}, {{bor+|mww|och|-}} {{och-l|金}}' <ref R:hmx-pro:Ratliff 2010 page=275>; medium)
1. 朝 ptai [surface] `surface "*ɟaw.C", ipa "*ɟaw˥˩"` → `surface "*ɟaːw.C", ipa "*ɟaːw˥˩"` — Wiktionary's Thai entry เช้า 'early morning' gives the Proto-Tai etymon as *ɟaːwꟲ, with a long vowel, and its pronunciation respelling is ช้าว, which is also long. The row has a short *ɟaw. The other Proto-Tai forms in this set match Wiktionary exactly (*roːjꟲ, *keːᴮ, *naŋᴮ, *ʰlɯəŋᴬ, *kwɯəŋᴬ, *C̥.dukᴰ, *ʔalᴬ), so this looks like a lost length mark. One caution: Zhuang caeux has a short vowel, so please check Pittayaporn 2009 if it is at hand. (source: en.wiktionary.org/w/index.php?title=เช้า&action=raw: 'From {{inh|th|tai-pro|*ɟaːwꟲ||early morning}}'; {{th-pron|ช้าว}}; medium)
2. 金 hmn [meta] `kub / ku˥, no HAN_LOAN_MARKS.hmn entry` → `Add HAN_LOAN_MARKS.hmn['金'] = "Old Chinese 金 (Ratliff 2010, via Wiktionary; WOLD)"` — The row marks its Chinese loans in HAN_LOAN_MARKS.hmn: 百, 千, 鐵, 年, 牛, 羊, 雞, 舌, 坐 and others. kub 'gold' is borrowed from Old Chinese 金, according to both Ratliff 2010 and WOLD as cited on Wiktionary, but it has no mark. Thai คำ for the same word is already treated as an Old Chinese loan in the th row. (source: en.wiktionary.org/w/index.php?title=kub&action=raw: '{{bor+|mww|och|-}} {{och-l|金|gold, metal}}' with refs Ratliff 2010 p. 275 and wold.livingsources.org/vocabulary/25; low)
3. 黃 hmn [meta] `daj / da˥˨, no HAN_LOAN_MARKS.hmn entry` → `Add HAN_LOAN_MARKS.hmn['黃'] = "Old Chinese 黃 (Ratliff 2010, via Wiktionary)"` — daj 'yellow' is a loan from Old Chinese 黃 according to Ratliff 2010 as cited on Wiktionary, but it has no mark, unlike the row's other sourced loans. The phm cell should stay empty, because Wiktionary gives *ɢʷaŋᴬ only for Proto-Hmongic (hmn-pro), not for Proto-Hmong-Mien. (source: en.wiktionary.org/w/index.php?title=daj&action=raw: '{{inh+|mww|hmn-pro|*ɢʷaŋᴬ|t=yellow}}, {{bor+|mww|och|-}} {{och-l|黃|yellow}}' <ref Ratliff 2010 p. 243>; low)
4. 黃 vi_nom [native] `黄` → `黃` — For the adjective vàng 'yellow', Wiktionary lists the Nôm forms as 黃 first, then 黄. 鐄 is listed only for the noun sense 'gold', which the row already uses for 金. The row otherwise takes the first form listed for the sense; for example, 豆 đậu uses 豆 itself. The cell has the second-listed variant 黄 instead of 黃, which is also the headword character. (source: en.wiktionary.org/w/index.php?title=vàng&action=raw: '{{vi-adj|[[黃]], [[黄]]}}', '{{vi-noun|鐄}}'; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — Wiktionary 'kub' (White Hmong, Etymology 1) gives {{inh|mww|hmx-pro|*kjeəm|t=gold}} and cites Ratliff 2010 p. 275. hmx-pro is the Proto-Hmong-Mien code, so this is a PHM-level form from the row's only cited source, and the row's leave-empty rule (Proto-Hmongic-only or Proto-Mienic-only words) does not apply. There is no tone mark, so the tone is A, which the row leaves unmarked. The row puts the same string in surface and ipa, as in 新 *tshji̯əŋ and 高 *-hri̯əŋ (reviews 108/110). No closed review covers phm 金. [checked: en.wiktionary.org/w/index.php?title=kub&action=raw line 114; phm meta (Ratliff 2010, X/H notation, empty-cell rule); dump of phm 金 (empty); grep of hanmap_reviews/*_closed.md]
1. HOLD — The long vowel on Wiktionary's เช้า page does not match Wiktionary's own parallel entries. Thai เ-า words with tone C are given with a short Proto-Tai *aw: เท้า *dawꟲ, เหล้า *ʰlawꟲ, ข้าว *C̬.qawꟲ (and เก้า *kɤwꟲ). เท้า is respelled long in modern Thai just as เช้า is (ช้าว). The cognates the same page lists, Lao ເຊົ້າ and Zhuang caeux, both have short vowels. In Thai spelling, เ-า reflects historical short *aw. So *ɟaːwꟲ looks like a slip on that one page, and the row's *ɟaw.C fits the reflexes. I could not check Pittayaporn 2009 directly. Without it the change has no reliable source, so the cell stays as it is. [checked: en.wiktionary raw: เช้า (*ɟaːwꟲ; cognates ເຊົ້າ, caeux), เท้า (*dawꟲ), เหล้า (*ʰlawꟲ), ข้าว (*C̬.qawꟲ), เก้า (*kɤwꟲ); dump of ptai 朝]
2. APPLY (applied by orchestrator) — Wiktionary 'kub' has {{bor+|mww|och|-}} {{och-l|金|gold, metal}} with a reference to Ratliff 2010 p. 275, so kub is sourced as a loan from Old Chinese. The row marks its other sourced Chinese loans in HAN_LOAN_MARKS.hmn as plain strings of the form 'Old/Middle Chinese X (source)', for example 百 'Middle Chinese 百 (Ratliff 2010, via Wiktionary)'. Wiktionary also cites a WOLD archive URL, but I did not see WOLD's borrowing status for this word myself, so the mark cites only Ratliff via Wiktionary. It goes after the last entry, 王. [checked: en.wiktionary.org/w/index.php?title=kub&action=raw line 114; HAN_LOAN_MARKS.hmn block in hanmap_data.js]
3. APPLY (applied by orchestrator) — Wiktionary 'daj' has {{inh+|mww|hmn-pro|*ɢʷaŋᴬ}}, {{bor+|mww|och|-}} {{och-l|黃|yellow}} with a reference to Ratliff 2010 p. 243, so daj is sourced as an Old Chinese loan. The mark uses the row's existing format. The phm 黃 cell correctly stays empty, because the reconstruction is Proto-Hmongic only (hmn-pro). [checked: en.wiktionary.org/w/index.php?title=daj&action=raw line 118; HAN_LOAN_MARKS.hmn block]
4. APPLY (applied by orchestrator) — Wiktionary 'vàng' lists the adjective as {{vi-adj|[[黃]], [[黄]]}}, with 黃 first, and keeps 鐄 for the noun sense 'gold', which the row already uses for 金. The row's cells otherwise use the first-listed form, the same as the headword where it applies (茶 chè, 頭, 貓). git log -S shows that 黄 came in with the original bulk add (00bb20ffb), not from any decision. No closed review covers vi_nom 黃/黄. The existing loanMark on this cell is keyed on 黃 and is unaffected. [checked: en.wiktionary.org/w/index.php?title=vàng&action=raw lines 20, 31; vi_nom native column scan; git log -S; grep of closed reviews]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED phm 金 is set to *kjeəm in both surface and ipa. This is the hmx-pro form Wiktionary 'kub' cites from Ratliff 2010 p. 275. Tone A stays unmarked, and surface matching ipa follows the row's convention.
1. △ ACCEPTED The hold is reasonable. Wiktionary's parallel tone-C entries have short *aw (เท้า *dawꟲ, เหล้า *ʰlawꟲ, ข้าว *C̬.qawꟲ), and the Lao and Zhuang cognates are short too. Without Pittayaporn 2009 checked directly, the change has no reliable source.
2. ✓ CLOSED The loan mark for 金 is added in the row's existing format and cites only Ratliff via Wiktionary, which the worker actually checked.
3. ✓ CLOSED The loan mark for 黃 is added with Ratliff 2010 p. 243 via Wiktionary. The phm 黃 cell correctly stays empty, because the form is Proto-Hmongic only.
4. ✓ CLOSED vi_nom 黃 is changed from 黄 to 黃, the first-listed adjective form on Wiktionary 'vàng'. The expect value matched the current cell.

**File status: CLOSED**

## Slice tb-tungusic-mongolic (bfs,bo_sino,txg,ptb,mnc,sjo,juc,ptung,pmgl,zkt)

### Reviewer self-introduction (ペルソナ自己紹介)
Reviewer for the Tibeto-Burman, Tungusic and Mongolic rows. I checked each cell against the row's own cited source: MCPDict 大理周城白語 for bfs, Wiktionary Tangut glyph entries for txg glosses, and earlier closed reviews for the juc, mnc and pmgl conventions.

No issues found.

**File status: CLOSED**

## Slice meta-labels (bfs,ko_mid,ptb,yue_mo,zh_sc,hmn)

### Reviewer self-introduction (ペルソナ自己紹介)
Reviewer for the meta-labels slice. I check the meta descriptions against the row cells and the character glosses against standard dictionaries, and I only raise points I could check against a written source.

### Issues found
0. 鹿 he [meta] `"he":"צבי"` → `"he":"אייל"` — In HAN_GLOSS_I18N['鹿'] the Hebrew gloss is צבי. In modern Hebrew this word means 'gazelle'. Using it for 'deer' (Cervidae) is marked as proscribed, and the standard word for deer is אייל (ʾayyál). Hebrew UI users would read the 鹿 card as 'gazelle'. The other 18 UI glosses all mean deer (Hirsch, cerf, олень, أيل, シカ …). The closed reviews have no decision on this. (source: en.wiktionary.org צבי (raw wikitext, checked): sense 1 '# [[gazelle]]'; sense 2 '{{lb|he|proscribed}} [[deer]] (Cervidae)' with '{{synonyms|he|אייּל}}'. en.wiktionary 'deer' translations (checked): 'Hebrew: {{t+|he|איל|m|tr='ayál|alt=אייל \ אַיָּל}}'.; medium)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — Confirmed. HAN_GLOSS_I18N['鹿'] has "he":"צבי", and it is the only he:צבי in the file. I re-fetched the en.wiktionary raw wikitext for צבי: sense 1 is 'gazelle', and sense 2 is labelled {{lb|he|proscribed}} deer (Cervidae), with the synonym אייּל. The translation table on en.wiktionary 'deer' gives Hebrew {{t+|he|איל|m|tr='ayál|alt=אייל \ אַיָּל}}. So a Hebrew reader would take the current gloss as 'gazelle'. The other 17 UI glosses in this entry all mean deer. No closed review made a decision on the Hebrew gloss for 鹿. Following the file's unpointed style, the new value is אייל, the unpointed alt form given on Wiktionary. [checked: en.wiktionary.org/w/index.php?title=צבי&action=raw (Hebrew section: lines 21, 26, 27); en.wiktionary.org/w/index.php?title=deer&action=raw (line 268, Hebrew translation); grep of hanmap_reviews/*_closed.md for צבי/אייל (no hits)]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED The edit's old string matches exactly one place in hanmap_data.js. The new value אייל is the unpointed alt form that en.wiktionary gives for the standard Hebrew word for 'deer'. צבי means 'gazelle', and Wiktionary marks its 'deer' sense as proscribed. The fix is correct.

**File status: CLOSED**

