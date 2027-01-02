# Han Map review 118 — rally 2027-01-03 round 18 of 20 (光木兔蟲人錢學苦後)

10 threads: nine row-group slices (reviewer → worker → reviewer re-evaluation) and one meta/gloss slice. Edits are applied by the orchestrator only when the worker verified them against the row's own cited source and the reviewer did not push back.

Applied 12 edit(s); 1 edit(s) could not be applied (current value had changed or was mistyped) and are listed at the end.

## Slice mandarin (zh,zh_sc,zh_cd,zh_cq,zh_xa,zh_km,zh_jn,zh_kf,zh_hf,zh_nj,zh_jh,zh_tj,zh_lz,zh_db,zh_wh,zh_jiao,zh_gl,dng,zh_tw,zh_yuan,zh_phagspa)

### Reviewer self-introduction (ペルソナ自己紹介)
I review Mandarin dialect data and check each cell against the row's own cited MCPDict town table or the Wiktionary zh-pron line (m-s, m-x, m-nj, dg).

### Issues found
0. 學 zh_db [variants] `surface xue²⁴ / ipa ɕyɛ˨˦, no variants` → `Keep xue²⁴ / ɕyɛ˨˦ as the main cell and add variants [{native:'', surface:'xiao²⁴', ipa:'ɕiau˨˦', label:'白讀'}, {native:'', surface:'xue²⁴', ipa:'ɕyɛ˨˦', label:'文讀'}]` — The row's cited MCPDict 哈爾濱 table gives two readings for 學: 'ɕiau2-' and 'ɕyɛ2'. The '-' suffix is MCPDict's 白讀 marker. zh_db already uses this marker to build a 白讀/文讀 pair for 雀 (table 'tɕʰiau3-' → 白讀 qiao²¹³, 'tɕʰyɛ5' → 文讀 que⁵³), and zh_tj 學 has the same xiao/xue pair. So the colloquial xiáo reading is missing here. Tone 2 = 24 per the zh_db meta. (source: https://raw.githubusercontent.com/osfans/MCPDict/master/tools/tables/output/哈爾濱.tsv: '學 ɕiau2-' and '學 ɕyɛ2'; compare '雀 tɕʰiau3- 家~儿' / '雀 tɕʰyɛ5' and the existing HAN_VARIANTS['雀'].zh_db; medium)
1. 錢 zh_hf [variants] `surface qian⁵⁵ / ipa tɕʰĩ˥˥, no variants` → `Optionally keep qian⁵⁵ / tɕʰĩ˥˥ as the main cell (文讀) and add a 白讀 variant {native:'', surface:'si⁵⁵', ipa:'si˥˥', label:'白讀'}` — The row's cited MCPDict 合肥 table has a second entry for 錢, 'si2', noted '白讀:贏~丨或「sĩ」丨東門以東' (colloquial, as in 贏錢; also sĩ; east of the East Gate). So the source gives a labelled 白讀 that the row lacks. Low priority: the note limits it to part of the city and it appears only in set phrases. Tone 2 = 陽平 55 in this row (蟲 chong⁵⁵, 人 ren⁵⁵). (source: https://raw.githubusercontent.com/osfans/MCPDict/master/tools/tables/output/合肥.tsv: '錢 tɕʰĩ2' and '錢 si2 白讀:贏~丨或「sĩ」丨東門以東'; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — Confirmed in the MCPDict 哈爾濱 table: 學 has 'ɕiau2-' and 'ɕyɛ2'. The '-' suffix is MCPDict's 白讀 marker, and this row already builds a 白讀/文讀 pair from it for 雀 (tɕʰiau3- → qiao²¹³ 白讀). Tone 2 = 陽平 24 per the row's meta. The main cell stays xue²⁴. No closed-review decision touches zh_db 學. [checked: https://raw.githubusercontent.com/osfans/MCPDict/master/tools/tables/output/哈爾濱.tsv (學 ɕiau2- / 學 ɕyɛ2; 雀 tɕʰiau3- 家~儿 / 雀 tɕʰyɛ5); existing HAN_VARIANTS 雀.zh_db and 虹.zh_db]
1. HOLD — The 合肥 table does list '錢 si2 白讀:贏~丨或「sĩ」丨東門以東', but its own note limits the reading to the set phrase 贏錢 and to one part of the city (east of the East Gate), and it gives a second form, sĩ. So it is not a general city-wide 白讀 like this row's 虹 pair. Also, in this row's romanization 'si' already stands for apical sɿ (四 si⁵³ sɿ˥˧, 西, 死), so surface 'si⁵⁵' for plain [si] would clash with the row's convention. The reviewer marked it optional and low priority. Keep the current cell. [checked: https://raw.githubusercontent.com/osfans/MCPDict/master/tools/tables/output/合肥.tsv (錢 tɕʰĩ2; 錢 si2 白讀:贏~丨或「sĩ」丨東門以東); zh_hf surface conventions in hanmap_data.js]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED The edit matches the 哈爾濱 table (ɕiau2- for 白讀, ɕyɛ2 for 文讀). It uses tone 2 = 24 and follows the same labelling as the existing 雀 zh_db pair. The main cell is unchanged.
1. △ ACCEPTED The hold is reasonable. The source limits the reading to the phrase 贏錢 and to the area east of the East Gate. Writing it as 'si' would also clash with this row's use of 'si' for apical sɿ.

**File status: CLOSED**

## Slice yue-pinghua (yue,yue_ts,yue_gz,yue_dg,yue_nn,yue_bb,yue_dz,yue_zs,yue_hk,yue_mo,cnp,cnp_gl,cnp_jh,cnp_sg)

### Reviewer self-introduction (ペルソナ自己紹介)
A reviewer of Yue and Pinghua/Tuhua dialect data who checks every cell against the row's own cited MCPDict table, or against Wiktionary zh-pron for Jyutping and Taishanese, and reads MCPDict tone-category numbers through each row's tone-value key.

### Issues found
0. 苦 cnp_sg [variants] `surface fu³⁵ / ipa fu˧˥, no variants` → `Keep fu³⁵ as the main cell and add two variants labelled by sense, following the row's own 上 precedent (labels 上面/上山): {surface fu³⁵, ipa fu˧˥, label 苦瓜} and {surface kʰu³⁵, ipa kʰu˧˥, label 苦味}. Do not label them 白讀/文讀: the table marks only fu3 with '-' and does not mark kʰu3 with '='.` — For 苦 in the sense 'bitter', the row's cited source gives two readings with the same tone: fu3- in 苦瓜 and kʰu3 in 苦味. The cell shows only fu³⁵. The row already lists paired readings as variants elsewhere (我, 去, 星, 上). (source: MCPDict table 韶關犁市.tsv (osfans/MCPDict master, tools/tables/output): '苦 fu3- ~瓜' and '苦 kʰu3 ~味'. Tone 3 = 35 in the row's tone key.; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — Checked the MCPDict table 韶關犁市.tsv myself. It has '苦	fu3-	~瓜' and '苦	kʰu3	~味', so 苦 has two readings in tone 3, which the row's tone key gives as 35. The cell shows only fu³⁵. The 上 cell already labels its variants by example word (上面/上山), so I follow that. I do not use 白讀/文讀: the table marks only fu3 with '-' and puts no '=' on kʰu3. The main cell stays fu³⁵. I found no earlier closed decision on cnp_sg 苦. [checked: https://raw.githubusercontent.com/osfans/MCPDict/master/tools/tables/output/韶關犁市.tsv (苦 fu3- ~瓜; 苦 kʰu3 ~味); row meta tone key 3=35]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED The edit matches the source. 韶關犁市.tsv gives 苦 fu3- ~瓜 and 苦 kʰu3 ~味, and tone 3 is 35 in the row's tone key. The worker kept the main cell as fu³⁵, added two variants labelled by sense (苦瓜/苦味) the same way the row labels 上, and did not use 白讀/文讀 labels. The values match the row's conventions.

**File status: CLOSED**

## Slice min (nan,nan_qz,nan_te,nan_pn,nan_xm,nan_zz,nan_hai,nan_lei,nan_sg,nan_my,nan_ph,nan_th,cdo,cdo_fa,mnp,mnz,cpx,msj)

### Reviewer self-introduction (ペルソナ自己紹介)
A Min dialectologist who checks every cell against the row's own cited MCPDict table or Wiktionary zh-pron line, and checks that the romanization matches the IPA under each row's own spelling conventions.

### Issues found
0. 後 msj [variants] `HAN_VARIANTS 後.msj = [{白讀 fy⁵¹ /fy˥˩/}, {文讀 xeu²³¹ /xeu˨˧˩/}]; main cell xeu²³¹ /xeu˨˧˩/` → `Delete the 白讀 fy⁵¹ variant and keep only xeu²³¹ /xeu˨˧˩/. Either drop the variants array or leave a single unlabelled reading.` — This row has one source, MCPDict 將樂, and that table gives 後 only as xeu6 (tone 6 = 231). The table has no fy reading for 後. fy3 is listed there for 許 (surname), and this row's 雨 variant is fy⁵¹. So the 白讀 reading belongs to another character and was probably copied across. The 文讀 label on xeu²³¹ is also unsupported, because the table marks no literary/colloquial split for 後. (source: MCPDict tools/tables/output/將樂.tsv: '後 xeu6' (only entry); '許 fy3 姓', '許 ʃy3='; high)
1. 學 cpx [variants] `白讀 surface 'eo̍h', ipa /o˩˧/` → `白讀 surface 'eó' (ipa /o˩˧/ unchanged)` — The surface and IPA disagree. In this row's Hinghwa spelling, a vertical line plus final -h marks a 陽入 syllable ending in a glottal stop (e.g. 鹿 lo̤̍h /lɒʔ˦/). The IPA, though, is a 陽平 13 open syllable with no stop, and the sources support the IPA. The row writes /o/ as 'eo' (死 seô /ɬo/, 紫 ceô /tso/) and 陽平 with an acute accent (門 meóng /mɔŋ˩˧/). So the 白讀 surface should be 'eó'. (source: MCPDict 莆田.tsv: '學 o2-' (colloquial, tone 2 = 陽平) and '學 haʔ8'; Wiktionary 學 px_note: 'o2 - vernacular; hah7 - literary'; medium)
2. 木 cpx [variants] `only main cell ba̍h /paʔ˦/, no variants` → `Add variants 白讀 ba̍h /paʔ˦/ and 文讀 bo̤̍h /pɒʔ˦/ (spelled like this row's 鹿 lo̤̍h /lɒʔ˦/). Keep the main cell.` — Wiktionary, which this row cites, gives a colloquial/literary pair for Putian and Xianyou: bah7 (vernacular) and borh7 (literary; Pu-Xian Pinyin 'or' = /ɒ/). MCPDict 莆田 has pɒʔ8, which confirms the literary /pɒʔ/. Review 29 skipped a 'mor̍h' spelling for the main cell because -r is not a Hinghwa convention. This proposal is different: it adds the missing 文讀 variant and spells it with the row's own o̤ = /ɒ/ convention. (source: Wiktionary 木 (raw): '|px=pt,jk,nr,xy,yy,ft:bah7/pt,jk,nr,xy,yy,ft:borh7', px_note 'bah7 - vernacular; borh7 - literary'; MCPDict 莆田.tsv '木 pɒʔ8'; low)
3. 人 cdo_fa [variants] `only jeiŋ²² /jeiŋ˨˨/, no variants` → `Add variants 訓讀（儂） nœŋ²² /nœŋ˨˨/ and 文讀 jeiŋ²² /jeiŋ˨˨/, matching how cdo, cpx, nan_hai, nan_te and nan_lei handle 人` — This row's only source, MCPDict 福安, explicitly lists 人 with a 訓讀 reading from 儂, tone 2 = 22. The other Min rows whose tables give the same note all carry a 訓讀（儂） variant, a label settled in review 71. cdo_fa lacks it. Review 102's HOLD on '=' marks concerns 白/文 pairs and does not apply here, because this is a 訓讀 that the table labels explicitly. (source: MCPDict 福安.tsv: '人 jeiŋ2', '人 nœŋ2 訓“儂”', '儂 nœŋ2 人'; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — The table gives 後 only as xeu6. The 白讀 fy⁵¹ variant belongs to 雨/許, not 後, and the table marks no 白/文 split for 後. Delete the variants entry (set_variants with no variants array) and keep the main cell xeu²³¹ /xeu˨˧˩/ unchanged. [checked: MCPDict tools/tables/output/將樂.tsv (the row's only cited source): 後 has one entry, 'xeu6'. fy3 is listed under 許 (surname) and under 雨 (fy3-). Tone 6 = 231 according to the row meta.]
1. HOLD — The current 白讀 surface 'eo̍h' with /o˩˧/ matches Wiktionary's own Hinghwa BUC output and IPA exactly. Wiktionary encodes this reading as a tone-7 open syllable, which its module maps to 13, and writes it in BUC with the vertical line and -h. So the surface is not a template error. The reviewer's 'eó' spelling is the reviewer's own derivation from the o2 note, and no written source gives it. Keep the sourced value. [checked: Wiktionary 學, raw text and rendered page: px=pt,xy:o7/pt,xy:hah7. Wiktionary renders the Putian reading as Pouseng Ping'ing o7, Báⁿ-uā-ci̍ 'eo̍h', IPA /o¹³/ (Xianyou /o²⁴/). MCPDict 莆田.tsv: 學 o2-, haʔ8.]
2. APPLY (applied by orchestrator) — The row's cited source, Wiktionary, gives the literary reading bo̤̍h /pɒʔ⁴/ in BUC, and MCPDict confirms /pɒʔ/. This is a new written spelling, not the 'mor̍h' that review 29 skipped. Add the 白讀/文讀 pair and keep the main cell ba̍h. [checked: Wiktionary 木, raw text: px=...:bah7/...:borh7, px_note 'bah7 - vernacular; borh7 - literary'. The rendered page gives Báⁿ-uā-ci̍ 'ba̍h' /paʔ⁴/ and 'bo̤̍h' /pɒʔ⁴/. MCPDict 莆田.tsv: 木 pɒʔ8.]
3. APPLY (applied by orchestrator) — The row's only source explicitly lists the 訓讀 儂 reading under 人. It follows the pattern that review 104 applied to cdo_fa 葉 (訓讀（箬）) and 多 (訓讀（濟）), and the label settled in review 71 for the other Min rows. Keep the main cell jeiŋ²². [checked: MCPDict 福安.tsv: 人 jeiŋ2; 人 nœŋ2 訓“儂”; 儂 nœŋ2 人. Tone 2 = 22 according to the row meta.]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED Dropping the variants leaves xeu²³¹ /xeu˨˧˩/, which is the only reading the 將樂 table gives for 後.
1. △ ACCEPTED Wiktionary's own Hinghwa romanization gives 'eo̍h' with /o¹³/, encoded as o7, so the current cell follows a written source. The 'eó' spelling was my own derivation and no source gives it.
2. ✓ CLOSED ba̍h /paʔ˦/ (白讀) and bo̤̍h /pɒʔ˦/ (文讀) match Wiktionary's rendered romanization, and MCPDict 莆田 has pɒʔ8, which confirms the literary reading.
3. ✓ CLOSED The 訓讀（儂） nœŋ²² and 文讀 jeiŋ²² values match MCPDict 福安 and the label settled in review 71.

**File status: CLOSED**

## Slice wu-hui (wuu,wuu_nb,wuu_sz,wuu_wz,wuu_qt,wuu_hz,wuu_jx,wuu_jh,wuu_xc,czh,czh_jx,czh_wy,wxa)

### Reviewer self-introduction (ペルソナ自己紹介)
Reviewer for Wu/Hui/Waxiang in Han Map round 118. I checked all 117 cells in the wu-hui slice against each row's cited MCPDict town table and Wiktionary zh-pron, and read the earlier *_closed.md decisions so as not to re-open them.

### Issues found
0. 人 wuu_jh [variants] `surface nying³¹³ / ipa ȵiŋ˧˩˧, no variants` → `Add variants [{native:'', surface:'nying³¹³', ipa:'ȵiŋ˧˩˧', label:'白讀'}, {native:'', surface:'zhing³¹³', ipa:'ʑiŋ˧˩˧', label:'文讀'}]. The row usually puts the 文讀 as the headline (千/男/牙/舌), so the orchestrator may also move the headline to zhing³¹³. The romanization and IPA follow the row's own cell 神 zhing³¹³ / ʑiŋ˧˩˧.` — Both sources the row cites give a colloquial and a literary reading, but the cell has only the colloquial one. In the MCPDict 金華 table, '1' marks the colloquial reading and '2' the literary one (review 107_closed already confirmed this by citing 人 ȵiŋ 1 / ʑiŋ 2). The row already splits 白讀/文讀 this way for 千, 男, 牙, 舌 and 貓. (source: MCPDict tools/tables/output/金華.tsv: '人 ȵiŋ2 1', '人 ʑiŋ2 2' (tone 2 = 陽平 313 per row meta). Wiktionary 人 raw wikitext: |w-j=2gnin,2zhin; medium)
1. 人 wuu_sz [variants] `surface gnin2 / ipa ɲin˨˨˧, no variants` → `Add variants [{native:'', surface:'gnin2', ipa:'ɲin˨˨˧', label:'白讀'}, {native:'', surface:'zen2', ipa:'zən˨˨˧', label:'文讀'}] and keep gnin2 as the headline. zen2 / zən˨˨˧ copies the row's own cells 神 and 城.` — Wiktionary, one of the row's cited sources, gives Suzhou both gnin (colloquial) and zen (literary). The cell leaves out the 文讀. The sister rows wuu, wuu_nb and wuu_jx already carry this 白讀/文讀 pair for 人. (source: Wiktionary 人 raw wikitext: |w=...sz,...:2gnin;...sz,...:2zen... with |w_note=gnin - colloquial; zen ... - literary; medium)
2. 學 czh_jx [variants] `surface xoʔ³² / ipa xoʔ˧˨, no variants` → `Add variants [{native:'', surface:'xoʔ³²', ipa:'xoʔ˧˨', label:'白讀'}, {native:'', surface:'ɕyoʔ³²', ipa:'ɕyoʔ˧˨', label:'文讀'}] and keep the headline xoʔ³².` — The row's cited 績溪 table gives two readings of 學: xoʔ7 in 中~ (the everyday word 中學) and ɕyoʔ7 in 化~ (化學, the learned word). The cell has only the first. Review 101_closed set the precedent for this row: 生 sɑ̃/sẽi got 白讀/文讀 variants. The sister row czh (歙縣) already shows 學 as xɔ/ɕiɔ. (source: MCPDict tools/tables/output/績溪.tsv: '學 xoʔ7 中~', '學 ɕyoʔ7 化~' (tone 7 = 32 per row meta); low)
3. 人 czh_jx [variants] `surface iɑ̃⁴⁴ / ipa iɑ̃˦˦, no variants` → `Add variants [{native:'', surface:'ȵiɑ̃⁴⁴', ipa:'ȵiɑ̃˦˦', label:'白讀'}, {native:'', surface:'iɑ̃⁴⁴', ipa:'iɑ̃˦˦', label:'文讀'}] and keep the headline iɑ̃⁴⁴.` — The 績溪 table gives iɑ̃2 for ~民 (人民, literary) and ȵiɑ̃2 for 新~ 'bride' (colloquial, keeping the old 日母 nasal). The cell shows only the literary reading. The neighbouring row czh (歙縣) has the same split, and the data already records it as variants 白讀 niʌ̃ / 文讀 iʌ̃. (source: MCPDict tools/tables/output/績溪.tsv: '人 iɑ̃2 ~民', '人 ȵiɑ̃2 新~:新娘' (tone 2 = 44 per row meta); low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — Both cited sources give the colloquial and literary pair. The 文讀 romanization and IPA copy the row's own 神 zhing³¹³ / ʑiŋ˧˩˧. I kept the headline at nying³¹³ because that is the minimal change, and the everyday word 'person' uses the colloquial reading. The orchestrator may move the headline to 文讀 to match 千 and 學 if it wants strict row consistency. [checked: MCPDict 金華.tsv: 人 ȵiŋ2 '1', 人 ʑiŋ2 '2'; Wiktionary 人 |w-j=2gnin,2zhin; review 107_closed confirms 1=colloquial, 2=literary]
1. APPLY (applied by orchestrator) — The row's cited Wiktionary source gives Suzhou 2zen as the literary reading. The form copies the row's 神 zen2 / zən˨˨˧. Headline stays gnin2. [checked: Wiktionary 人 raw: |w=...sz...:2gnin;...sz...:2zen, with w_note gnin colloquial / zen literary]
2. APPLY (applied by orchestrator) — The row's own table gives two readings. This follows the precedent in 101_closed (生 czh_jx 白讀/文讀). Headline stays xoʔ³². [checked: MCPDict 績溪.tsv: 學 xoʔ7 中~, 學 ɕyoʔ7 化~ (tone 7 = 32)]
3. APPLY (applied by orchestrator) — The row's own table shows the literary reading in 人民 and the colloquial reading, with the 日母 nasal kept, in 新人 'bride'. This matches czh's 白讀/文讀 split. Headline stays iɑ̃⁴⁴. [checked: MCPDict 績溪.tsv: 人 iɑ̃2 ~民, 人 ȵiɑ̃2 新~:新娘 (tone 2 = 44)]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED The edit adds 白讀 nying³¹³/ȵiŋ˧˩˧ and 文讀 zhing³¹³/ʑiŋ˧˩˧, which match 金華.tsv and the row's own 神 cell. The headline is still the colloquial reading, which is fine.
1. ✓ CLOSED The 白讀 gnin2 / 文讀 zen2 pair matches the Wiktionary w_note. zen2/zən˨˨˧ copies the row's own 神 cell.
2. ✓ CLOSED The values match 績溪.tsv (xoʔ7 in 中~, ɕyoʔ7 in 化~, tone 7 = 32) and follow the 101_closed precedent.
3. ✓ CLOSED The values match 績溪.tsv (ȵiɑ̃2 in 新~, iɑ̃2 in ~民, tone 2 = 44). This is the same split as the czh row.

**File status: CLOSED**

## Slice hakka-gan-xiang (hak_cn,hak_tw,hak_hl,hak_hy,hak_she,gan,gan_yc,gan_ja,gan_fz,gan_yt,hsn,hsn_sf,hsn_hy,hsn_ld)

### Reviewer self-introduction (ペルソナ自己紹介)
Sinitic dialectology reviewer. I checked every cell in the slice against the row's own cited source: the MCPDict town tables (南昌, 宜春, 吉安, 臨川, 鷹潭, 雙峰, 衡陽, 婁底, 景寧鄭坑), Wiktionary zh-pron (g, h, x, x-l) and Module:hsn-pron-Loudi.

### Issues found
0. 苦 hak_cn [variants] `surface fú / ipa fu˧˩, no variants` → `add two variants: fú / fu˧˩ and khú / kʰu˧˩. Main cell stays as is. Only use 白讀/文讀 labels if the orchestrator accepts them without a Meixian-specific note. hak_she's own source, 景寧鄭坑, labels fu as 白 and kʰu as 文.` — The cited Wiktionary gives two Meixian readings for 苦, but the row shows only fu. The source gives no vernacular/literary note for Hakka 苦 (unlike 口, where review 105 used h_note). So the second reading is attested, but its label is an inference. (source: Wiktionary 苦 zh-pron: |h=pfs=fú/khú;hrs=h:fuˊ/h:kuˊ;gd=fu3/ku3 (no h_note); low)
1. 苦 hak_hl [variants] `surface fú / ipa fu˨˦, no variants` → `add two variants: fú / fu˨˦ and khú / kʰu˨˦ (Hailu 上聲 24). Same caveat on labels as for hak_cn.` — The Hailu HRS data in the cited Wiktionary entry gives two readings, fuˊ and kuˊ. The row has only fu. (source: Wiktionary 苦 zh-pron: hrs=h:fuˊ/h:kuˊ (Hailu, ˊ = 上聲 24); low)
2. 學 hsn_ld [variants] `surface xiou¹³ / ipa ɕi̯ʊ˩˧, no variants` → `add a second reading ho³⁵ / xʊ˧˥ (MCPDict xo5 written in the row's romanization; MCPDict o = Wiktionary ou/ʊ, as in 木 mo5 → mou⁴ mʊ). Use 白讀/文讀 labels only with a source; the sister row hsn_sf 雙峰 marks xʊ5- as 白 (~舌).` — Wiktionary has no x-l entry for 學, so this cell falls back to MCPDict 婁底, which lists two readings: ɕio2 and xo5. The row shows only the 陽平 reading. The source gives no label, so the fix is attested but low priority. (source: MCPDict 婁底.tsv: 學 ɕio2 / 學 xo5; Wiktionary 學 has |x= only (no |x-l=); low)

### Worker round-1 response (作業者ラウンド1)
0. HOLD — The second reading is real. Wiktionary 苦 gives |h=pfs=fú/khú … gd=fu3/ku3 with no h_note, unlike 口, where review 105 had an explicit literary/vernacular note. Every hak_cn variant (10 pairs) is labelled 白讀/文讀, so adding khú would mean either inventing a label or breaking the row's label convention. hak_she's 白/文 labels come from a different variety (景寧鄭坑) and cannot be carried over. The row's other cited dictionary (the Hakka Affairs Council / MOE dictionary) treats ku as a separate word meaning 難以忍受/極/貧窮, not as a literary reading of 'bitter' (see finding 1). So the main cell fú is correct for the gloss 'bitter', and no label can be sourced. Hold until a Meixian source labels the two readings. [checked: https://en.wiktionary.org/w/index.php?title=苦&action=raw (line 42: |h=pfs=fú/khú;hrs=h:fuˊ/h:kuˊ;gd=fu3/ku3, no h_note); hanmap_reviews/105_closed.md (口 precedent, based on h_note); label inventory of hak_cn variants (only 白讀/文讀)]
1. HOLD — hak_hl cites 臺灣客家語常用詞辭典 (海陸腔). That dictionary, via the moedict.tw /h/ data, has two separate entries for 苦. Entry 03131 is 五味之一 / 'bitter', with 海 fu²⁴. Entry 07213 means 難以忍受 / 極 / 貧窮, with 海 ku²⁴. So the two readings split by meaning, and neither is marked as a 文讀 or 白讀 of the other. For this character's gloss 'bitter', the row's own source supports only fu²⁴, which matches the current cell fú / fu˨˦. Adding khú as a 文讀 variant would misrepresent the source. Wiktionary's hrs=h:fuˊ/h:kuˊ has no note either. [checked: https://www.moedict.tw/h/苦.json (MOE 臺灣客家語常用詞辭典 data: entry 03131 'bitter' 海⃞fu²⁴; entry 07213 難以忍受/貧窮 海⃞ku²⁴); Wiktionary 苦 raw line 42]
2. HOLD — MCPDict 婁底.tsv does list 學 ɕio2 and 學 xo5, both without notes. This table carries no 白/文 labels for any character (熱, 黃, 生 and 日 are also unlabelled). All 13 existing hsn_ld variant pairs are labelled 白讀/文讀, so those labels must come from another source. Labelling xo5 as 白讀 would be an inference taken from the sister row hsn_sf (雙峰, a different source and town). The row's Loudi spelling of x before o, and the tone 5 → ³⁵ mapping for this variant, would also need checking against Module:hsn-pron-Loudi, which has no entry for 學. Hold until a Loudi source (e.g. 《娄底方言研究》) labels the two readings. The current main cell ɕio2 → xiou¹³ / ɕi̯ʊ˩˧ matches the table. [checked: https://raw.githubusercontent.com/osfans/MCPDict/master/tools/tables/output/婁底.tsv (學 ɕio2; 學 xo5; no labels anywhere in the table); https://en.wiktionary.org/w/index.php?title=學&action=raw (only |x=xio6, no |x-l=); hsn_ld variant label inventory]

### Reviewer round-2 response (再評価 round-2)
0. △ ACCEPTED Hold is reasonable. Wiktionary has no h_note for 苦. The row's label convention would force an unsourced 白/文 label, and MOE splits ku by meaning.
1. △ ACCEPTED Hold is reasonable. MOE Hakka dictionary lists fu²⁴ (bitter) and ku²⁴ (難以忍受/貧窮) as separate entries, so for the gloss 'bitter' the current cell fu is correct.
2. △ ACCEPTED Hold is reasonable. The MCPDict 婁底 table has no 白/文 labels, every existing variant pair in the row is labelled, and carrying labels over from 雙峰 would be an inference.

**File status: CLOSED**

## Slice jin-historical (cjy,cjy_dt,cjy_cz,cjy_lv,cjy_xz,och,zh_han,zh_tang,pst)

### Reviewer self-introduction (ペルソナ自己紹介)
I review historical Sinitic phonology and Jin dialects. For each cell I checked the row's own cited source: the MCPDict town tables, the Baxter-Sagart data on Wiktionary, StarLing bigchina for the Eastern Han row and StarLing stibet for Proto-Sino-Tibetan.

### Issues found
0. 木 pst [surface] `surface *sĭŋ / ipa *sĭŋ` → `surface *mōk / ipa *mōk` — The row's own source has a root for 木 itself. StarLing stibet gives Proto-Sino-Tibetan *mōk, meaning 'tree', with the Chinese reflex 木 *mhōk and Karen *mV and Tujia moŋ as comparanda. The cell instead shows *sĭŋ, a different 'tree' root that is not connected to 木 in the database. The row meta says a cell uses a meaning-based root only when the root behind the Chinese word is not available. Here it is available, so the cell should give the cognate root. This is the same practice the row follows for 蟲 *ƛŭŋ, whose stibet entry lists 蟲 *Łhuŋ. I found no closed review that mentions pst 木, *sĭŋ or *mōk. (source: StarLing Sino-Tibetan database (starlingdb.org, /data/sintib/stibet), search by Chinese 木: 'Proto-Sino-Tibetan: *mōk; Meaning: tree; Chinese: 木 *mhōk; Comments: Attested also in Karen *mV, Tujia kha.4 moŋ.4 tree'. A meaning search for 'tree' returns both *sĭŋ and *mōk, and only *mōk lists 木.; medium)
1. 學 cjy_dt [variants] `surface ɕyaʔ³² / ipa ɕyaʔ˧˨, no variants` → `variants: [{surface:'ɕiɐo³¹³', ipa:'ɕiɐo˧˩˧', label:'白讀'}, {surface:'ɕyaʔ³²', ipa:'ɕyaʔ˧˨', label:'文讀'}]; main cell unchanged` — The cited 大同 table lists 學 twice, each with a gloss. ɕyaʔ7 is glossed '~習、~校' and ɕiɐo2 is glossed '上~'. The row meta gives 2=313 and 7=32. The everyday non-entering reading (上學 'go to school') is missing. Sister row cjy_lv already labels the same reading type for 學 (ɕiou⁴⁴) as 白讀, and there the source itself marks it '-'. The glosses here separate the two uses, as in 虹 cjy_dt (review 102, applied with sister-row labels). This is not the unglossed, unlabelled case held in review 103 (三) or 108 (土). Caveat: the 大同 table does not write 白/文 itself, so the orchestrator may prefer to hold this under the 103/108 precedent. (source: MCPDict tools/tables/output/大同.tsv: '學 ɕyaʔ7 ~習、~校' and '學 ɕiɐo2 上~'. Precedent: 離石.tsv '學 ɕiou2-' (the existing cjy_lv 白讀) and hanmap_reviews/102_closed.md (虹 cjy_dt).; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — I checked StarLing stibet, the row's own source. An exact meaning search for 'tree' returns one record: Proto-Sino-Tibetan *mōk, 'tree', Chinese 木 *mhōk, with a comment citing Karen *mV and Tujia moŋ. An exact proto search for '*sĭŋ' returns 0 records, and a substring meaning search for 'wood' does not bring it up either. *mōk fits both the character and its meaning, so it also meets the meta rule ('root for the character's meaning'). The same situation was applied in review 111 (骨 *rus to *kūt). The macron notation matches the row. No closed review decides pst 木. [checked: starlingdb.org response.cgi basename=/data/sintib/stibet: text_meaning=tree (Equal) gives *mōk / tree / 木 *mhōk; text_proto=*sĭŋ gives 0 records; text_chin=木 gives 0 records (the Chinese field query does not match); text_meaning=wood (substring) gives *rɨaŋ, *tɨ̆m(H), *śaj, *ƛăjH. Dump: pst 木 = *sĭŋ / *sĭŋ. hanmap_reviews/111_closed.md (骨 precedent).]
1. APPLY (applied by orchestrator) — Confirmed: 大同.tsv lists 學 ɕyaʔ7 '~習、~校' and 學 ɕiɐo2 '上~'. The row meta gives 2=313 and 7=32. Unlike the held 三 (103) and 土 (108) cases, the two readings here carry glosses that separate the everyday use from the learned one, and the 白讀 label has a written source in a sister row for this same reading type. MCPDict 離石.tsv marks 學 ɕiou2 with '-' (MCPDict's 白 marker), and cjy_lv already shows it as 白讀 ɕiou⁴⁴ next to 文讀 ɕiəʔ²³. This is the standard review 102 used to apply 虹 cjy_dt, where the 大同 table was unlabelled and the label came from sister rows. The main cell stays unchanged. The variant order and empty native field follow the cjy_lv / 虹 entries. [checked: MCPDict tools/tables/output/大同.tsv (學 ɕyaʔ7 ~習、~校; 學 ɕiɐo2 上~); 離石.tsv (學 ɕiəʔ8; xəʔ8- ~担:模仿; ɕiou2- 教也,学也); dump of cjy_dt and cjy_lv 學; hanmap_reviews/102_closed.md (虹 cjy_dt APPLY), 103_closed.md and 108_closed.md (HOLD precedents, told apart).]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED The edit sets pst 木 to *mōk in both surface and ipa. That matches StarLing stibet ('tree', Chinese 木 *mhōk) and the row's macron notation.
1. ✓ CLOSED The variants match 大同.tsv: 白讀 ɕiɐo2 = 313 = ˧˩˧ and 文讀 ɕyaʔ7 = 32 = ˧˨. The labels follow the sister row cjy_lv and the 虹 precedent from review 102. The main cell is unchanged.

**File status: CLOSED**

## Slice japonic-koreanic (ja,ja_kun,ja_ojp,pja,ko,ko_kp,ko_hun,ko_mid,pko)

### Reviewer self-introduction (ペルソナ自己紹介)
Reviewer for the Japonic and Koreanic rows. I compare Sino-Japanese layer labels against Wiktionary ja-readings, and the Dongguk Jeongun-style Middle Korean spellings against the 1466 救急方諺解 readings that Wiktionary lists as historical readings. I apply each row's own conventions.

No issues found.

**File status: CLOSED**

## Slice vietic-tai-hmong (vi,vi_c,vi_s,vi_nom,vi_ohan,za,za_sd,th,ptai,hmn,phm,paa)

### Reviewer self-introduction (ペルソナ自己紹介)
A comparative Southeast Asian philologist who reads Hán-Việt and Nôm, Sino-Zhuang and Sawndip, and the Proto-Tai and Proto-Hmong-Mien reconstructions. I check each cell against the source the row itself cites and against the row's own notation.

No issues found.

**File status: CLOSED**

## Slice tb-tungusic-mongolic (bfs,bo_sino,txg,ptb,mnc,sjo,juc,ptung,pmgl,zkt)

### Reviewer self-introduction (ペルソナ自己紹介)
Reviewer for the Tibeto-Burman, Tungusic and Mongolic rows (Bai, Tibetan, Tangut, PTB, Manchu, Sibe, Jurchen, Proto-Tungusic, Proto-Mongolic, Khitan). I checked each row against its own cited sources: the MCPDict 大理周城白語 table, Wiktionary Tangut, Manchu and Xibe entries, and the closed-review decisions.

### Issues found
0. 人 juc [ipa] `surface "niarma" / ipa "njalma"` → `ipa "njarma" (surface niarma unchanged)` — The IPA no longer matches the surface. Review 88 changed the surface from Manchu niyalma to Grube's niarma (commit 8df9acf27), but the IPA was left as the old Manchu-based njalma. So the surface has r where the IPA has l. Every other juc cell writes its IPA as a direct reading of its surface (biya→bija, aniya→anja, emiyen→emijen, uliyen→uljen), so niarma should be read as njarma. This changes the IPA only; the surface settled in review 88 is not reopened. (source: hanmap_reviews/88_closed.md (人 niarma, from Grube 1896 Jučen-deutsches Glossar); row-wide juc surface/IPA dump from hanmap_data.js showing the ia→ja, iya→ja convention; medium)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — I confirmed the mismatch with the dump: the juc cell for 人 has surface niarma but IPA njalma. Review 88 (hanmap_reviews/88_closed.md, line 7) changed the surface to Grube's niarma and left the IPA as the old Manchu-based njalma. Every other juc cell's IPA is a direct reading of its surface. I listed all 57 cells where surface and IPA differ, and in each one the difference comes only from spelling conventions (h→x, j→dʒ, ng→ŋ, y→j, and i before a vowel→j as in aniya→anja and niyengniyeri→njeŋnjeri). This is the only cell where a consonant (r vs l) differs. The fix changes only that one letter, l to r, and keeps the nj- onset this cell already had. The surface settled in review 88 is not reopened. Review 08 accepted njalma only as the IPA for the mnc (Manchu) surface niyalma, so it does not cover the juc surface niarma. [checked: hanmap_reviews/88_closed.md line 7 (人 niarma from Grube 1896, Jučen-deutsches Glossar); hanmap_reviews/08_closed.md #7 (mnc njalma, a different row); row-wide juc surface/IPA dump from hanmap_data.js]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED The edit changes the juc IPA for 人 from njalma to njarma, as proposed. It now reads the surface niarma that review 88 settled, and it follows the row's convention of i before a vowel written as j. The surface is left unchanged.

**File status: CLOSED**

## Slice meta-labels (dng,nan_qz,vi_ohan,zh_cq,zkt,wuu_xc)

### Reviewer self-introduction (ペルソナ自己紹介)
I'm a Sinitic dialectology reviewer. I checked the row descriptions against the row's own cells and cited sources (MCPDict 宣城河洲), and checked the multilingual glosses for plain mistranslations.

No issues found.

**File status: CLOSED**

## Edits not applied
- {"op": "set_cell", "finding": 0, "char": "人", "code": "juc", "field": "ipa", "value": "njarma", "expect": "njalma"} — expect mismatch: current=niarma

## Orchestrator follow-up
- 人 juc IPA: `njalma` → `njarma`. The worker's edit was correct, but the automatic apply step failed because the script looked up the wrong key. I applied it by hand; it now reads the surface niarma directly.
- 星/角 cjy_xz: both variants had the label 又讀 (DUP_LABEL). The main reading, which matches the surface, now has the label "".
