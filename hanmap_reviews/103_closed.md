# Han Map review 103 — rally 2027-01-03 round 3 of 20 (三雨草猴耳兒國笑小西)

10 threads: nine row-group slices (reviewer → worker → reviewer re-evaluation) and one meta/gloss slice. Edits are applied by the orchestrator only when the worker verified them against the row's own cited source and the reviewer did not push back.

Applied 64 edit(s); 0 edit(s) could not be applied (current value had changed or was mistyped) and are listed at the end.

## Slice mandarin (zh,zh_sc,zh_cd,zh_cq,zh_xa,zh_km,zh_jn,zh_kf,zh_hf,zh_nj,zh_jh,zh_tj,zh_lz,zh_db,zh_wh,zh_jiao,zh_gl,dng,zh_tw,zh_yuan,zh_phagspa)

### Reviewer self-introduction (ペルソナ自己紹介)
A reviewer of Mandarin dialect phonology. I checked each cell against the row's own MCPDict town table (西安, 昆明, 濟南, 開封, 合肥, 揚州, 蘭州, 哈爾濱, 武漢, 青島) and against Wiktionary's zh-pron lines, which I expanded through the Wiktionary API to see the generated IPA.

### Issues found
0. 雨 zh_nj [ipa] `surface yi²¹² / ipa i˨˩˨` → `surface yu²¹² / ipa y˨˩˨ (keep the row's 212 上聲 value)` — The row's cited source gives the rounded vowel /y/ for 雨 in Nanjing, but the cell has unrounded i. The row itself writes y for the same 遇攝 rhyme elsewhere: 魚 yu²⁴ / y˨˦ and 去 qu⁴⁴ / tɕʰy˦˦. So 雨 is the odd one out. Its surface and IPA look like they were copied from the Kunming cell (雨 yi⁵³ / i, a variety with no y). Grepping the hanmap_reviews/*_closed.md files found no earlier decision on this cell. (source: Wiktionary 雨, zh-pron |m-nj=yǔ. Expanding it through the API gives Nanjing Pinyin yu3 and Sinological IPA /y¹¹/. Row convention checked against zh_nj 魚 and 去 in hanmap_data.js.; medium)
1. 國 dng [variants] `only one reading: гуә / gue¹ / kuə˨˦, no HAN_VARIANTS entry` → `add a second dng reading for 國: native гуй, surface gui¹, ipa kuei˨˦. This needs a neutral label such as 'variant', because Wiktionary does not say which reading is colloquial or literary.` — The row says it follows Wiktionary's Dungan entries, and Wiktionary gives two readings for 國. The row keeps only the first. This is optional: no dng row has any HAN_VARIANTS yet, so the orchestrator may choose to keep one reading per cell. (source: Wiktionary 國, zh-pron |dg=гуә1/гуй1. The API expansion gives /kuə²⁴/, /kuei²⁴/.; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — Wiktionary 雨 has |m-nj=yǔ, and the API expansion gives Nanjing Pinyin yu3 with Sinological IPA /y¹¹/. So the vowel is rounded y, and the cell's unrounded i is an error. The row already writes this rhyme as y: 魚 yu²⁴ / y˨˦ and 去 qu⁴⁴ / tɕʰy˦˦. Only the vowel changes; the row's own 上聲 212 tone stays. The hanmap_reviews/*_closed.md files record no earlier decision on zh_nj 雨. [checked: en.wiktionary.org 雨 raw wikitext (line 60 |m-nj=yǔ), zh-pron expanded through the API (Nanjing Pinyin yu3, /y¹¹/); zh_nj 魚 and 去 in the dump.]
1. HOLD — The second reading is real: Wiktionary 國 has |dg=гуә1/гуй1 and expands to /kuə²⁴/, /kuei²⁴/. But the current cell гуә / gue¹ / kuə˨˦ is Wiktionary's first reading and is correct, so nothing is wrong with the data. Adding it would create the first HAN_VARIANTS entry in the whole dng row, and the source gives no colloquial or literary label for it. That makes it a choice about how the row is presented, not an error fix, and the reviewer also marked it optional. If the owner wants it later, it is ready: native гуй, surface gui¹ (romanized like 鬼 gui², 雷 lui¹), ipa kuei˨˦, with the existing neutral label 又讀. [checked: en.wiktionary.org 國 raw wikitext (line 54 |dg=гуә1/гуй1), API expansion (Dungan /kuə²⁴/, /kuei²⁴/); variant labels used in hanmap_data.js (又讀 ×2, empty label only in single-entry ja arrays); dng romanization of уй in 鬼, 雷.]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED The edit matches the source. Wiktionary's Nanjing reading is yu3 /y/. The new values are surface yu²¹² and ipa y˨˩˨. They keep the row's 212 tone and match how the row writes 魚 and 去.
1. △ ACCEPTED The hold is reasonable. The current cell is Wiktionary's first reading and is correct. Adding the second reading would be the first variant entry in the dng row, and the source gives it no colloquial or literary label, so this is a presentation choice for the owner.

**File status: CLOSED**

## Slice yue-pinghua (yue,yue_ts,yue_gz,yue_dg,yue_nn,yue_bb,yue_dz,yue_zs,yue_hk,yue_mo,cnp,cnp_gl,cnp_jh,cnp_sg)

### Reviewer self-introduction (ペルソナ自己紹介)
A Yue and Pinghua dialectology reviewer. I checked every cell in the slice against the MCPDict town table each row cites (化州, 東莞, 南寧, 博白, 儋州白讀/文讀, 中山, 南寧亭子, 臨桂兩江, 嘉禾普滿, 韶關犁市) and checked the Cantonese, Taishanese and Dongguan cells against Wiktionary's zh-pron.

### Issues found
0. 三 cnp_jh [surface] `surface sɔ⁴⁵ / ipa sɔ˦˥ (main reading), variants 白讀 sɔ⁴⁵ / 文讀 sãŋ³³` → `Make the numeral reading the main cell: surface sãŋ³³, ipa sãŋ˧˧. Keep sɔ⁴⁵ only as a variant, labelled so it shows it is the 三棱草 (sedge) reading, e.g. 白讀（三棱草）. The meta description's example '三 sɔ⁴⁵ / sãŋ³³' may need the same note.` — The MCPDict 嘉禾普滿 table glosses its two readings of 三: 'sɔ1- ~棱草:莎草' and 'sãŋ3= 一二~'. So the colloquial sɔ⁴⁵ is found only in the plant name 三棱草 (sedge), and 'three' as a number is sãŋ³³. The cell now shows the sedge-word syllable as the headline reading for the numeral. (source: MCPDict tools/tables/output/嘉禾普滿.tsv, rows for 三 (from 《湖南嘉禾普满土话同音字汇》); medium)
1. 兒 yue_nn [variants] `surface ji4 / ipa ji˨˩, no variants` → `Add variants 白讀 ji1 / ji˥˥ (乞兒, 貓兒, 鬼兒, used as a diminutive suffix) and 文讀 ji4 / ji˨˩ (兒童, 幼兒). Keep ji4 as the main cell. This matches how the cnp 兒 cell is already built from the sister table 南寧亭子.` — The row's cited 南寧 table gives 兒 two glossed readings: 'ji1 (白)乞~…老派可作小稱詞綴，貓~、雀~、鬼~(小孩兒)' and 'ji4 兒童，幼兒'. The cell keeps only the literary ji4 and drops the colloquial reading the source marks (白), even though the Nanning Pinghua row (cnp) shows the same split as 白讀 ȵi⁵⁵ / 文讀 ȵi²¹. (source: MCPDict tools/tables/output/南寧.tsv, rows for 兒 (南寧話單字音表); low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — Confirmed. The table limits sɔ⁴⁵ to the plant name 三棱草 (sedge); the numeral 一二三 is sãŋ³³. So the main cell now becomes sãŋ³³ / sãŋ˧˧. The sedge reading stays as a variant with a gloss in its label. Labels with a gloss already exist in the data ('白讀 (sun/day)', '呉音 / Go-on（南無）'). I did not change the meta description. Its example '三 sɔ⁴⁵ / sãŋ³³' still shows a real colloquial/literary pair, and it appears in 19 UI languages, so editing it is not needed to fix the data. [checked: MCPDict tools/tables/output/嘉禾普滿.tsv: '三 sɔ1- ~棱草:莎草' and '三 sãŋ3= 一二~' (tone 1=45, 3=33 per row meta)]
1. APPLY (applied by orchestrator) — Confirmed. The row's own cited table marks ji1 as (白), and ji4 is the literary reading. Variants follow the row's existing format (e.g. 雪 and 女: 白讀 first, then 文讀, with Jyutping-style surface and tone-letter IPA). The main cell stays ji4. [checked: MCPDict tools/tables/output/南寧.tsv: '兒 ji1 (白)乞~…老派可作小稱詞綴,貓~、雀~、鬼~' and '兒 ji4 兒童,幼兒' (tone 1=55, 4=21 per row meta)]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED The main cell is now sãŋ³³ / sãŋ˧˧. The sedge reading sɔ⁴⁵ stays as a variant with a gloss in its label. Tone values match the row meta (1=45, 3=33). I agree that the meta example pair can stay.
1. ✓ CLOSED Variants added: 白讀 ji1 / ji˥˥ and 文讀 ji4 / ji˨˩. They match the 南寧 table's tone values (1=55, 4=21), and the main cell is still ji4.

**File status: CLOSED**

## Slice min (nan,nan_qz,nan_te,nan_pn,nan_xm,nan_zz,nan_hai,nan_lei,nan_sg,nan_my,nan_ph,nan_th,cdo,cdo_fa,mnp,mnz,cpx,msj)

### Reviewer self-introduction (ペルソナ自己紹介)
A Min dialectologist who checks each cell against the row's own cited sources. For this slice that meant the MCPDict town tables (汕頭, 漳州, 泉州, 海口, 雷州, 福州, 福安, 永安, 將樂, 建甌, 莆田, 檳城閩南話) and the zh-pron blocks in Wiktionary for 耳, 西, 猴, 草, 雨 and 兒. All findings are missing literary (文讀) or vernacular (白讀) readings that two sources agree on.

### Issues found
0. 西 nan_ph [variants] `surface se [se˧˧] | 文讀:se[se˧˧]; 白讀:si[si˧˧]` → `add 白讀 sai [sai˧˧], the everyday vernacular reading for 'west', and make it the first variant and probably the surface. Keep si as the limited vernacular reading, as in 西瓜 si-koe. Keep 文讀 se.` — The row has no sai. In Wiktionary's zh-pron for 西 (Etymology 1), mn=sai/se/si has no dialect tags, so it covers Philippine Hokkien too, and mn_note says: 'sai - vernacular; se - literary; si - vernacular (limited, e.g. 西瓜)'. The row keeps only the limited si as its 白讀. The ph-tagged 'ml,tw,ph:se' line belongs to Etymology 2, a different sense. (source: en.wiktionary.org 西 (action=raw), zh-pron Etymology 1: |mn=sai/se/si, |mn_note; medium)
1. 猴 cdo [variants] `gàu [kau˥˧] (no variants)` → `variants 白讀 gàu [kau˥˧]; 文讀 hèu [hɛu˥˧]` — The literary reading is missing. Wiktionary gives md=gàu/hèu, and MCPDict 福州 gives kau2- (vernacular) and hɛu2= (literary), both in 陽平, which this row writes as ˥˧. (source: Wiktionary 猴 zh-pron |md=gàu/hèu; MCPDict 福州.tsv: 猴 kau2- / hɛu2=; medium)
2. 耳 cdo [variants] `ngê [ŋɛi˨˦˨] (no variants)` → `variants 白讀 ngê [ŋɛi˨˦˨]; 文讀 ngī [ŋi˧˧]` — The literary reading is missing. Wiktionary gives md=ngê/ngī, and MCPDict 福州 gives ŋɛi6- (vernacular) and ŋi3= (literary). Tone 3 is 上聲 33, the same tone as this row's 小 siēu [sieu˧˧]. (source: Wiktionary 耳 zh-pron |md=ngê/ngī; MCPDict 福州.tsv: 耳 ŋɛi6- / ŋi3=; medium)
3. 耳 nan_te [variants] `hin6 [hĩ˧˥] (no variants)` → `variants 白讀 hin6 [hĩ˧˥]; 文讀 re2 [dzɯ˥˨] (MCPDict's IPA; the orchestrator should check the row's r- IPA convention, since 兒 ri5 is written [ʑi])` — The literary reading is missing. Wiktionary gives mn-t=hin6/re2, and MCPDict 汕頭 gives hĩ6 and dzɯ2 marked 文. (source: Wiktionary 耳 zh-pron |mn-t=hin6/re2; MCPDict 汕頭.tsv: 耳 hĩ6 / dzɯ2 文; medium)
4. 西 nan_te [variants] `sai1 [sai˧˧] (no variants)` → `variants 白讀 sai1 [sai˧˧]; 文讀 si1 [si˧˧]` — The literary reading is missing. Wiktionary gives mn-t=sai1/si1, and MCPDict 汕頭 gives sai1 and ɕi1 marked 文. This row writes s before i, as in 小 siao2 [siau]. (source: Wiktionary 西 zh-pron |mn-t=sai1/si1; MCPDict 汕頭.tsv: 西 sai1 / ɕi1 文; medium)
5. 耳 nan_lei [variants] `hi6 [hi˧˧] (no variants)` → `variants 白讀 hi6 [hi˧˧]; 文讀 lu5 [lu˨˨] (tone 5 as in this row's 兒 lu5 [lu˨˨])` — The literary reading is missing. The row cites Wiktionary (Leizhou), which gives mn-l=hi6/lu5, and MCPDict 雷州 also lists hi6 and lu5. The same gap exists for 西: Wiktionary gives mn-l=sai1/xi1 and MCPDict 雷州 gives sai1/si1, but the row has only sai1. (source: Wiktionary 耳 zh-pron |mn-l=hi6/lu5 (and 西 |mn-l=sai1/xi1); MCPDict 雷州.tsv; low)
6. 猴 cdo_fa [variants] `kau²² [kau˨˨] (no variants)` → `variants 白讀 kau²² [kau˨˨]; 文讀 hɛu²² [hɛu˨˨]` — The row's only cited source, the MCPDict 福安 table, gives two readings: kau2 and hɛu2= ('=' marks literary; tone 2 is 22). The row keeps only kau. (source: MCPDict 福安.tsv: 猴 kau2 / hɛu2=; low)
7. 草 cdo_fa [variants] `tsʰou⁴² [tsʰou˦˨] (no variants)` → `variants 白讀 tsʰou⁴² [tsʰou˦˨]; 文讀 tsʰɔ⁴² [tsʰɔ˦˨]` — The row's cited MCPDict 福安 table gives tsʰou3 and tsʰɔ3= (literary; tone 3 is 42). The literary reading is missing. For comparison, the Fuzhou row shows both chāu and chō̤. (source: MCPDict 福安.tsv: 草 tsʰou3 / tsʰɔ3=; low)

### Worker round-1 response (作業者ラウンド1)
0. HOLD — The nan_ph row uses only Wiktionary readings that carry a Philippine (ph) tag. Commit 72a494b23 took 西 se/si from the ph-tagged compound 西瓜 (mn=...ph:si-koe / ...ph:se-koe). The untagged Etymology 1 line mn=sai/se/si is generic Hokkien, not ph-specific evidence. I checked the compounds 西爿, 西北, 西南, 西邊, 西洋 and 東西: none has a ph-tagged sai; they are tagged xm/tw/zz/qz/ml/twv only. Adding sai needs a ph-tagged source or Tsai 2017, and I have neither. [checked: en.wiktionary 西 Etymology 1/2 (action=raw); 西瓜, 西爿, 西北, 西南, 西邊, 西洋, 東西 mn= lines; git log of 72a494b23]
1. APPLY (applied by orchestrator) — Both sources agree. Wiktionary gives md=gàu/hèu and MCPDict 福州 gives 猴 kau2- (vernacular) and hɛu2= (literary). 陽平 is ˥˧ in this row. The surface stays gàu. [checked: Wiktionary 猴 zh-pron |md=gàu/hèu; MCPDict 福州.tsv]
2. APPLY (applied by orchestrator) — Wiktionary gives md=ngê/ngī and MCPDict 福州 gives 耳 ŋɛi6- and ŋi3=. This row writes 上聲 as ˧˧ (小 siēu sieu˧˧). The surface stays ngê. [checked: Wiktionary 耳 zh-pron |md=ngê/ngī; MCPDict 福州.tsv]
3. APPLY (applied by orchestrator) — Wiktionary gives mn-t=hin6/re2 and MCPDict 汕頭 lists hĩ6 and dzɯ2. The reviewer said dzɯ2 is marked 文, but MCPDict leaves it unmarked. The 文讀 label follows Wiktionary's Hokkien mn_note for the same character, which calls the n-/j- (日母) readings literary. The IPA follows the row's own mapping: r is always ʑ (二 ri6 ʑi, 熱 ruah8 ʑuaʔ), e is ɯ (你 le2 lɯ˥˨), and tone 2 is ˥˨. So re2 becomes ʑɯ˥˨. [checked: Wiktionary 耳 |mn-t=hin6/re2; MCPDict 汕頭.tsv 耳 hĩ6 / dzɯ2; nan_te row conventions (二, 熱, 你)]
4. APPLY (applied by orchestrator) — Wiktionary Etymology 1 gives mn-t=sai1/si1 and MCPDict 汕頭 gives 西 sai1 and ɕi1 marked 文. The row writes s before i (小 siao2 siau) and tone 1 as ˧˧. The old se variant was rightly dropped in the Min sweep; si1 is the attested literary reading. [checked: Wiktionary 西 |mn-t=sai1/si1; MCPDict 汕頭.tsv]
5. APPLY (applied by orchestrator) — For 耳, Wiktionary gives mn-l=hi6/lu5 and MCPDict 雷州 lists hi6 and lu5. lu5 takes the row's tone 5 value (兒 lu5 lu˨˨). For 西, Wiktionary gives mn-l=sai1/xi1 and MCPDict 雷州 gives sai1/si1. The row spells s before i as x with IPA s (小 xiao2 siau) and writes tone 1 as ˧˥ (西 sai1 sai˧˥). The labels follow the row's existing 白/文 pattern (草 co2/cao2). [checked: Wiktionary 耳 |mn-l=hi6/lu5, 西 |mn-l=sai1/xi1; MCPDict 雷州.tsv]
6. APPLY (applied by orchestrator) — The row's cited MCPDict 福安 table gives 猴 kau2 and hɛu2= ('=' marks literary). Tone 2 is 22. This follows the row's existing variant pattern (耳 ŋei²³ 白讀 / ŋi⁴² 文讀). [checked: MCPDict 福安.tsv]
7. APPLY (applied by orchestrator) — MCPDict 福安 gives 草 tsʰou3 and tsʰɔ3= (literary). Tone 3 is 42. [checked: MCPDict 福安.tsv]

### Reviewer round-2 response (再評価 round-2)
0. △ ACCEPTED The hold is reasonable. The nan_ph row only uses readings with a ph tag, and no ph-tagged source gives sai.
1. ✓ CLOSED 
2. ✓ CLOSED 
3. ✓ CLOSED The IPA ʑɯ˥˨ follows the row's own r→ʑ and e→ɯ mapping. I accept the worker's correction that MCPDict does not mark dzɯ2 as 文.
4. ✓ CLOSED 
5. ✓ CLOSED 
6. ✓ CLOSED 
7. ✓ CLOSED 

**File status: CLOSED**

## Slice wu-hui (wuu,wuu_nb,wuu_sz,wuu_wz,wuu_qt,wuu_hz,wuu_jx,wuu_jh,wuu_xc,czh,czh_jx,czh_wy,wxa)

### Reviewer self-introduction (ペルソナ自己紹介)
I review Wu and Hui dialect data. I checked every cell in the slice against the row's own cited MCPDict town table and against the Wu section of Wiktionary's zh-pron.

### Issues found
0. 耳 wuu [variants] `surface gher6 / ipa ɦəl˨˧, no variants` → `add variants [{surface:'gni6', ipa:'ɲi˨˧', label:'白讀'}, {surface:'gher6', ipa:'ɦəl˨˧', label:'文讀'}]; keep main gher6 (same pattern as this row's 兒 cell, which already has gni6 白讀 / gher6 文讀)` — Both cited sources give a colloquial ȵi reading for Shanghainese 耳, but it is missing. The row already splits 兒 the same way, so 耳 is the inconsistent one. (source: Wiktionary 耳 zh-pron |w= 'sh,...:6gni; ... sh,jd:6gher'; MCPDict 上海.tsv: 耳 əl6 and 耳 ȵi6- ('-' marks 白讀); medium)
1. 耳 wuu_jh [variants] `surface er⁵³⁵ / ipa əl˥˧˥, no variants` → `add variants [{surface:'ng⁵³⁵', ipa:'ŋ̍˥˧˥', label:'白讀'}, {surface:'er⁵³⁵', ipa:'əl˥˧˥', label:'文讀'}]` — The cited 金華 table gives two readings, marked 1 and 2. In this row, 1 is mapped to 白讀 and 2 to 文讀 (兒 ŋ̍2 '1' → ng³¹³ 白讀, əl2 '2' → er³¹³ 文讀; 尾 ŋ̍3 '1' → ng⁵³⁵ 白讀). The colloquial syllabic-ŋ reading of 耳 is missing. The tone is unchanged (3 = 535), so the earlier tone hold in a closed review is not affected. (source: MCPDict 金華.tsv (曹志耘《吴语婺州方言研究》): 耳 əl3 '2'; 耳 ŋ̍3 '1'; medium)
2. 三 wuu_jh [variants] `surface san³³⁴ / ipa sã˧˧˦, no variants` → `add variants [{surface:'sa³³⁴', ipa:'sɑ˧˧˦', label:'白讀'}, {surface:'san³³⁴', ipa:'sã˧˧˦', label:'文讀'}]; spelled the same way as this row's 萬 va¹⁴/vɑ vs van¹⁴/vã` — The cited 金華 table has an un-nasalised colloquial reading sɑ1, marked '1' (白), alongside sã1, marked '2' (文). Only the literary reading is shown. Every other 山/咸攝 cell in this row already has the a/an 白/文 split (萬, 男, 千, 年). (source: MCPDict 金華.tsv: 三 sɑ1 '1'; 三 sã1 '2'; medium)
3. 兒 czh_jx [variants] `surface n̩⁴⁴ / ipa n̩˦˦, no variants` → `add variants [{surface:'n̩⁴⁴', ipa:'n̩˦˦', label:'白讀'}, {surface:'ẽ⁴⁴', ipa:'ẽ˦˦', label:'文讀'}]` — The cited 績溪 table gives a second, literary reading ẽ2 (as in 兒童) next to n̩2. Neighbouring row czh (歙縣) already shows the same pair, n̩ 白讀 / ɛ 文讀. The table marks ẽ only by its gloss (~童), not with a 文 label, so this is low priority. (source: MCPDict 績溪.tsv (《徽州方言研究》): 兒 n̩2; 兒 ẽ2 '~童'; low)
4. 耳 czh_jx [variants] `surface ẽ²¹³ / ipa ẽ˨˩˧, no variants` → `add variants [{surface:'n̩²¹³', ipa:'n̩˨˩˧', label:'白讀'}, {surface:'ẽ²¹³', ipa:'ẽ˨˩˧', label:'文讀'}] (nɤ²¹³ is the other 耳朵 form the table lists)` — The cell shows only the reading-pronunciation ẽ. The cited table gives two more readings, nɤ3 and n̩3, both glossed ~朵 (耳朵, 'ear'), which is exactly what this character means on the map. The table gives no explicit 白/文 labels, hence low priority. (source: MCPDict 績溪.tsv: 耳 ẽ3; 耳 nɤ3 '~朵'; 耳 n̩3 '~朵'; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — Both the cited Wiktionary entry and the MCPDict table give a colloquial gni6 for Shanghainese. The variants copy the row's existing 兒 cell exactly (gni6/ɲi˨˧ 白讀, gher6/ɦəl˨˧ 文讀). The main cell is unchanged. [checked: MCPDict 上海.tsv: 耳 əl6 and 耳 ȵi6- ('-' marks 白讀, the same marking as 兒 ȵi6-). Wiktionary 耳 zh-pron |w=sh,...:6gni; sh,jd:6gher]
1. APPLY (applied by orchestrator) — The table gives a second reading marked '1' (colloquial). It has the same tone as the current cell, so the tone hold in 07_closed #13 is not touched. The spelling copies this row's 尾 白讀 (ng⁵³⁵/ŋ̍˥˧˥). [checked: MCPDict 金華.tsv: 耳 əl3 '2', 耳 ŋ̍3 '1'. The row maps '1' to 白讀 and '2' to 文讀, as in 尾 ŋ̍3 '1' → ng⁵³⁵ 白讀, 兒, 萬, 男, 千 and 年]
2. APPLY (applied by orchestrator) — The colloquial reading sɑ1 ('1') is in the cited table but missing here. The spelling follows the row's a/an pattern for 白/文 (萬 va¹⁴/vɑ vs van¹⁴/vã). [checked: MCPDict 金華.tsv: 三 sɑ1 '1', 三 sã1 '2']
3. HOLD — The 績溪 table labels 白读/文读 wherever it means to, and it gives no label for 兒. Calling ẽ 文讀 would be a guess from the neighbouring row, not from this row's source. [checked: MCPDict 績溪.tsv: 兒 n̩2; 兒 ẽ2 '~童'. Other entries in the same table carry explicit 文读/白读 labels in the gloss column (言, 我, 去), and the row's existing variants were made only from those labels. 歙縣.tsv, the czh row's source, does mark its pair with -/=, but 績溪 does not.]
4. HOLD — The table gives no 白/文 labels. There are also two colloquial 耳朵 forms (nɤ and n̩), and the reviewer's proposal picks n̩ without a source. One reading per label cannot be set up from this table, so the cell is left as it is. [checked: MCPDict 績溪.tsv: 耳 ẽ3; 耳 nɤ3 '~朵'; 耳 n̩3 '~朵'. There is no 白读/文读 label, although the table uses such labels elsewhere.]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED Variants match the row's 兒 pattern and the 上海.tsv ȵi6- reading.
1. ✓ CLOSED ng⁵³⁵/ŋ̍˥˧˥ 白讀 follows 尾. Tone unchanged.
2. ✓ CLOSED sa³³⁴/sɑ˧˧˦ 白讀 follows the 萬 a/an convention.
3. △ ACCEPTED The 績溪 table gives no 文/白 label, so holding is reasonable.
4. △ ACCEPTED There are two unlabeled 耳朵 forms, so one reading per label cannot be set up from the table.

**File status: CLOSED**

## Slice hakka-gan-xiang (hak_cn,hak_tw,hak_hl,hak_hy,hak_she,gan,gan_yc,gan_ja,gan_fz,gan_yt,hsn,hsn_sf,hsn_hy,hsn_ld)

### Reviewer self-introduction (ペルソナ自己紹介)
A Sinitic dialectology reviewer who checked each Hakka, Gan and Xiang cell against the row's own cited source: the MCPDict town tables (景寧鄭坑, 南昌, 宜春, 吉安, 臨川, 鷹潭, 雙峰, 衡陽, 婁底), Wiktionary zh-pron (the h=, x= and x-l= fields) and the MOE Taiwanese Hakka dictionary through moedict /h/.

No issues found.

**File status: CLOSED**

## Slice jin-historical (cjy,cjy_dt,cjy_cz,cjy_lv,cjy_xz,och,zh_han,zh_tang,pst)

### Reviewer self-introduction (ペルソナ自己紹介)
I review Jin dialects and historical Chinese. For every cell I compare the value against the row's own cited source: MCPDict town tables, Wiktionary zh-pron, and Starostin's StarLing bigchina database.

### Issues found
0. 三 cjy_dt [variants] `surface "sæ³¹", ipa "sæ˧˩", no variants` → `Keep the main cell sæ³¹ / sæ˧˩. Optionally add two variants: [{surface "sa³¹", ipa "sa˧˩"}, {surface "sæ³¹", ipa "sæ˧˩"}]. This should be done only if an unlabeled alternate reading (又讀) fits the row's conventions, because the source does not mark either reading as 白讀 or 文讀. If unlabeled alternates are not allowed, make no change.` — The row's cited source gives 三 two tone-1 readings, and the row shows only one. In MCPDict output 大同.tsv, 三 appears as 'sa1' (listed first) and as 'sæ1'. The underlying 大同同音字表.tsv (from 《大同方言志》) puts 三 in both homophone lists, 'sa1' (沙鯊痧裟砂紗三) and 'sæ1' (三參山衫刪). Neither reading is labeled. The current sæ³¹ is correct; only the sa³¹ reading is missing. (source: MCPDict tools/tables/output/大同.tsv (三 sa1; 三 sæ1) and tools/tables/data/大同同音字表.tsv, lines 72 and 226; low)

### Worker round-1 response (作業者ラウンド1)
0. HOLD — Confirmed: MCPDict 大同.tsv lists 三 twice, sa1 and sæ1, and neither is labeled. The current cell sæ³¹ / sæ˧˩ matches one of them. The data has no 又讀 or unlabeled-alternate variant convention, and no variant label in hanmap_data.js contains 又 or alt. hanmap_reviews/90_closed.md records that unlabelled alternates were reduced to one reading, and 95_closed.md held 白/文 labels that MCPDict does not give. Adding an unlabeled pair, or inventing a 白/文 label, would go against these recorded decisions. The reviewer said to make no change if unlabeled alternates are not allowed, and they are not, so the cell stays as it is. [checked: https://raw.githubusercontent.com/osfans/MCPDict/master/tools/tables/output/大同.tsv (三 sa1; 三 sæ1, both unlabeled); dump of cjy_dt 三; hanmap_reviews/90_closed.md, 95_closed.md]

### Reviewer round-2 response (再評価 round-2)
0. △ ACCEPTED The source gives two unlabeled readings, sa1 and sæ1, and the current sæ³¹ matches one of them. The row has no convention for unlabeled alternate readings (see 90_closed.md and 95_closed.md), so holding is consistent with the conditional in my finding.

**File status: CLOSED**

## Slice japonic-koreanic (ja,ja_kun,ja_ojp,pja,ko,ko_kp,ko_hun,ko_mid,pko)

### Reviewer self-introduction (ペルソナ自己紹介)
I'm a reviewer of Sino-Japanese and Sino-Korean readings. I check on-yomi strata, Dongguk Jeongun spellings and hun/kun glosses against Wiktionary's ja-readings, okm and hanja-dongguk data, and against the rulings already closed in hanmap_reviews.

No issues found.

**File status: CLOSED**

## Slice vietic-tai-hmong (vi,vi_c,vi_s,vi_nom,vi_ohan,za,za_sd,th,ptai,hmn,phm,paa)

### Reviewer self-introduction (ペルソナ自己紹介)
I review Vietic, Tai and Hmong-Mien rows. I check every cell against the row's own cited source (MCPDict town tables, Wiktionary za/mww/th entries) and against the tone and IPA conventions already used elsewhere in the same row.

### Issues found
0. 國 za [empty-cell] `empty (no surface/ipa)` → `surface "kuk⁵⁵", ipa "kuk̚˥˥"` — The cell is empty, but the row's own source has the character. MCPDict table 邕寧百濟壯語 lists `國 kuk7b`, and the row meta gives tone 7b=55. The row writes other 7b syllables the same way: 北 pɐk⁵⁵ / pɐk̚˥˥, 竹 tɕok⁵⁵ / tɕok̚˥˥, 黑 hɐk⁵⁵ / hɐk̚˥˥. No closed review records a decision to leave za 國 empty. (source: https://raw.githubusercontent.com/osfans/MCPDict/master/tools/tables/output/邕寧百濟壯語.tsv (line: 國	kuk7b); tone values from the row meta for the same table; medium)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — I fetched the MCPDict table 邕寧百濟壯語 and it has the line 國	kuk7b. The row meta gives tone 7b as 55. The row already writes its other 7b syllables as surface X⁵⁵ with ipa X̚˥˥, as in 北 pɐk7b, which is pɐk⁵⁵ / pɐk̚˥˥, and the table lists 北, 竹 and 黑 the same way. The dump shows za 國 is empty right now. I found no closed review that decides to leave za 國 empty. [checked: https://raw.githubusercontent.com/osfans/MCPDict/master/tools/tables/output/邕寧百濟壯語.tsv (國 kuk7b; 北 pɐk7b, 竹 tɕok7b, 黑 hɐk7b), the za row meta tone list, and grep of hanmap_reviews/*_closed.md]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED The cell was empty before the edit. The new values kuk⁵⁵ / kuk̚˥˥ use tone 7b=55, which is the value in the row meta. They are written the same way as the row's other 7b syllables, for example 北 pɐk⁵⁵ / pɐk̚˥˥. The worker cited the MCPDict table 邕寧百濟壯語 line 國 kuk7b as the source.

**File status: CLOSED**

## Slice tb-tungusic-mongolic (bfs,bo_sino,txg,ptb,mnc,sjo,juc,ptung,pmgl,zkt)

### Reviewer self-introduction (ペルソナ自己紹介)
I review Tibeto-Burman, Tungusic and Mongolic material, checking every cell against the row's own cited sources: the MCPDict table for Bai, STEDT/Matisoff for PTB, and Wiktionary Tangut entries. Before flagging anything I check the closed rally decisions.

### Issues found
0. 西 sjo [meta] `description_en (and all 18 translated descriptions, e.g. hanmap_data.js:49264-49273): "Manchu *ki, *ke, *gi, *ge palatalize to /tɕ, dʑ/ after vowels (so muke 'water' → /mutɕə/, wargi 'west' → /wartɕi/)"` → `Drop the wargi example in every UI language and keep only muke → /mutɕə/, e.g. "(so muke 'water' → /mutɕə/)". Also note that the g in wargi comes after r, not after a vowel.` — The row's own description contradicts its 西 cell. The cell is sjo 西 wargi with IPA warɡi, and the 東/南/北 -gi cells have IPA -ɡi too. hanmap_reviews/37_closed.md #3 decided to revert the -tɕi IPA to -ɡi, but the description still gives /wartɕi/ as its example, so the map shows a different IPA from the one the meta text promises. (source: hanmap_reviews/37_closed.md item 3 (sjo 東/西/南/北 IPA -tɕi→-ɡi, accepted); current sjo cells 西 warɡi, 東 dərɡi, 南 dʑulərɡi, 北 amarɡi; medium)
1. 雨 ptb [empty-cell] `(empty)` → `surface *r/s/g-wa, ipa *r/s/g-wa` — The cell is empty, but the row's cited source has the etymon. STEDT (cited in ptb sources) has root #2080 *r/s/g-wa 'WATER / RAIN' with 228 records. It is a well-attested PTB root (Matisoff HPTB *r-wa 'rain'). The row writes IPA the same as the surface, so the IPA is the same string. (source: STEDT etyma search 'rain' (stedt.johnblowe.com rootcanal ajax, tag 2080: r/s/g-wa, WATER / RAIN, 228 recs); low)
2. 猴 ptb [empty-cell] `(empty)` → `surface *m(y/r)uk, ipa *m(y/r)uk` — The cell is empty, but STEDT (a cited ptb source) gives root #2462 *m(y/r)uk 'MONKEY' with 171 records. This is the main PTB monkey etymon (Matisoff *myuk). (source: STEDT etyma search 'monkey' (tag 2462: m(y/r)uk, MONKEY, 171 recs); low)
3. 兒 ptb [empty-cell] `(empty)` → `surface *za-n, ipa *za-n` — The cell is empty, but STEDT (a cited ptb source) gives root #1012 *za-n 'CHILD / OFFSPRING / PERSON / NOUN SUFFIX' with 190 records, the standard PTB 'child' etymon. Another option is the allofam form from tag 428, *tsa-n ⪤ *za-n. (source: STEDT etyma search 'child' (tag 1012: za-n, 190 recs; tag 428: tsa-n ⪤ za-n); low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — hanmap_reviews/37_closed.md #3 set the sjo -gi IPA back to velar [ɡi] (東 dərɡi, 西 warɡi, 南 dʑulərɡi, 北 amarɡi, confirmed in the dump). The description still uses wargi → /wartɕi/ as its example in all 19 UI texts, so the meta text contradicts the 西 cell. The example also breaks the description's own 'after vowels' condition, because the g in wargi comes after r. I removed only the wargi clause in each language and kept muke → /mutɕə/, which matches the sjo 水 cell IPA mutɕə. Each old string is unique in hanmap_data.js. No other edit leaves a trailing comma or gap. [checked: hanmap_reviews/37_closed.md lines 46-50 and 247; dump of sjo 西/水 cells; hanmap_data.js lines 49264-49282 (19 occurrences of wartɕi)]
1. APPLY (applied by orchestrator) — The ptb row cites STEDT as a source. STEDT etymon #2080 is 'PTB *r/s/g-wa WATER / RAIN', which I checked on the live page. The row writes ipa the same as surface (106/106 filled cells) and uses STEDT slash notation (e.g. 竹 *r/g/s-pʷa), so the form is copied exactly as STEDT gives it. [checked: https://stedt.berkeley.edu/~stedt-cgi/rootcanal.pl/etymon/2080]
2. APPLY (applied by orchestrator) — STEDT etymon #2462 is 'PTB *m(y/r)uk MONKEY', citing Matisoff 2003 HPTB (p. 611). Both are cited ptb sources. The cell was empty, and surface and ipa take the same string, following the row's convention. [checked: https://stedt.berkeley.edu/~stedt-cgi/rootcanal.pl/etymon/2462]
3. APPLY (applied by orchestrator) — STEDT etymon #1012 is 'PTB *za-n CHILD / OFFSPRING / PERSON / NOUN SUFFIX', which is allofam 1a of #428 *tsa-n ⪤ *za-n. 兒 is glossed 'child'. I used the main #1012 form as the reviewer proposed, and surface and ipa take the same string. [checked: https://stedt.berkeley.edu/~stedt-cgi/rootcanal.pl/etymon/1012 and /etymon/428]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED The wargi clause is removed from all 19 UI descriptions and muke → /mutɕə/ is kept, so the text now agrees with the 37_closed #3 -ɡi IPA.
1. ✓ CLOSED STEDT #2080 *r/s/g-wa. surface===ipa follows the row's convention.
2. ✓ CLOSED STEDT #2462 *m(y/r)uk (HPTB). The form is copied exactly.
3. ✓ CLOSED STEDT #1012 *za-n. The form is copied exactly.

**File status: CLOSED**

## Slice meta-labels (gan_fz,hsn,nan_zz,wuu_jx,zh_jh,nan_lei)

### Reviewer self-introduction (ペルソナ自己紹介)
A Sinitic dialectology reviewer who checks whether a row's meta description matches the phonology in its own cells and in a cited reference, and who also checks gloss translations across the UI languages.

### Issues found
0. (meta) hsn [meta] `New Xiang (Changsha) has largely devoiced them but retains -n/-ng distinction and 6 tones. No -p/-t/-k codas — checked tone became a glottal stop or merged.` → `New Xiang (Changsha) has largely devoiced them. Old -ng has merged into -n except after the rounded vowel (光 kuan, 上 ʂan, 冷 lən, but 東 tʊŋ). There are 6 tones. The -p/-t/-k codas are gone, but the old checked syllables keep a tone of their own, 入 24 (十, 八, 一, 國 all ²⁴). Apply the same change to every translated description (ja/ko/zh/yue/vi/th/id/hi/… currently say 保持-n/-ng区別 / 入声は喉門閉鎖音化または合流).` — The description contradicts the row's own cells. (1) It says Changsha keeps the -n/-ng distinction, but in the hsn cells -ŋ turns up only after ʊ (龍 lʊŋ, 東 tʊŋ, 紅 xʊŋ). Old -ŋ has become -n everywhere else: 光 kuan, 上 ʂan, 江 tɕiæn, 王 uan, 冷 lən, 星 sin, 生 sən. (2) It says the checked tone 'became a glottal stop or merged'. But no hsn cell has ʔ, and every old checked syllable sits in its own 入 tone 24 (十 ʂʅ˨˦, 八 pa˨˦, 一 i˨˦, 國 kuɤ˨˦, 六 ləu˨˦), so the tone did not merge. Closed reviews 12 and 66 have already noted that hsn 入 is '²⁴, with no coda' and did not raise this wording. (source: hanmap_data.js hsn cells (dumped); English Wikipedia 'Changsha dialect' (raw wikitext): its table of finals has only -n as a nasal coda (ian, uan, in, ən, yn …), and its tone table lists ru sheng (入聲) 24 as a separate tone; medium)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — I confirmed both contradictions between the description and the cells. (1) In the hsn cells -ŋ appears only after ʊ: 東 tʊŋ, 龍 lʊŋ, 紅 xʊŋ, 兄 ɕiʊŋ. Old -ng is -n everywhere else: 光 kuan, 上 ʂan, 江 tɕiæn, 王 uan, 冷 lən, 星 sin, 生 sən. English Wikipedia 'Changsha dialect' agrees. Its table of finals lists only -n and nasalized vowels as nasal endings, with -oŋ/-ioŋ as the only -ŋ finals, and it says younger speakers turn even those into -ən/-in. So 'retains -n/-ng distinction' is wrong. (2) The same Wikipedia tone chart lists ru sheng (入聲) as a separate 6th tone, 24. Every old checked syllable in the cells has ˨˦ (十 八 一 國 六 日 月 …), so 'or merged' is wrong. One correction to the reviewer: Wikipedia writes that tone as ˨˦ʔ, so it does record a glottal stop. I therefore did not write 'no glottal stop'. The new text only says the 入 tone survives as a tone of its own, 24, which the cells and the source both support. I rewrote the clause in all 19 description languages. While rewriting it, I also fixed two mistranslations of 'devoiced' in the same sentence: it 'assibilato' became 'desonorizzate', and ar 'جهّرها' ('voiced them') became 'أفقدها الجهر'. For sw I split the edit into two smaller replacements. The sw text contains a stray Cyrillic 'а' in 'kodа', and splitting keeps that word outside both replaced strings, so the exact-match strings stay safe to copy. [checked: hanmap_data.js hsn cells (full dump of all chars); en.wikipedia.org Changsha_dialect raw wikitext (finals table, line on -oŋ/-ioŋ → -ən/-in in younger speech, tone chart with ru sheng ˨˦ʔ 24); hanmap_reviews closed files grepped for hsn description decisions (none found)]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED The edits fix both contradictions across all 19 languages. Old -ng is now -n except after a rounded vowel, and 入 survives as its own tone, 24. Both points are consistent with the hsn cells and the Changsha dialect page on English Wikipedia. The worker was right to leave out 'no glottal stop', because Wikipedia writes the tone as ˨˦ʔ. The it and ar fixes for 'devoiced' are also correct.

**File status: CLOSED**

