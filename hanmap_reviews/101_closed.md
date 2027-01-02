# Han Map review 101 — rally 2027-01-03 round 1 of 20 (一雷竹馬毛父橋生冷央)

10 threads: nine row-group slices (reviewer → worker → reviewer re-evaluation) and one meta/gloss slice. Edits are applied by the orchestrator only when the worker verified them against the row's own cited source and the reviewer did not push back.

Applied 70 edit(s); 0 edit(s) could not be applied (current value had changed or was mistyped) and are listed at the end.

## Slice mandarin (zh,zh_sc,zh_cd,zh_cq,zh_xa,zh_km,zh_jn,zh_kf,zh_hf,zh_nj,zh_jh,zh_tj,zh_lz,zh_db,zh_wh,zh_jiao,zh_gl,dng,zh_tw,zh_yuan,zh_phagspa)

### Reviewer self-introduction (ペルソナ自己紹介)
A Mandarin dialectologist who checks each city row cell by cell against its own cited MCPDict town table and Wiktionary zh-pron output (m-x, m-nj, dg lines, with the rendered Sinological IPA).

### Issues found
0. 生 zh_nj [surface] `surface "seng³¹" / ipa "səŋ˧˩"` → `surface "sheng³¹" / ipa "ʂəŋ˧˩". This keeps the row's own -əŋ spelling for this rhyme (根 kəŋ, 門 məŋ, 神 ʂəŋ) and only fixes the initial. The other option is Wiktionary's exact form, ʂə̃˧˩.` — Wrong initial. 生 belongs to the 莊組 initials, which Nanjing keeps retroflex. The row already does this for 山 ʂã and 霜 ʂuã, which are also 莊組, and Wiktionary gives ʂ- for 生. 森 is correctly left as s-, because Wiktionary gives sèn for it. (source: Wiktionary 生, zh-pron |m-nj=shèn; rendered Nanjing Pinyin shèn (shen1), Sinological IPA /ʂə̃³¹/. The same page's 森 entry has |m-nj=sèn, so s- there is correct.; medium)
1. 毛 zh_xa [variants] `single reading, surface "mao²⁴" / ipa "mau˨˦", no variants` → `Add HAN_VARIANTS[毛].zh_xa = [{surface "mao²⁴", ipa "mau˨˦"}, {surface "mu²⁴", ipa "mu˨˦"}]. Use a neutral label such as 又讀, because Wiktionary does not say whether mú is the 白讀 or the 文讀.` — One of the row's cited sources gives a second reading that the row leaves out. Wiktionary lists the Xi'an readings as máo / mú, with IPA /mau²⁴/ and /mu²⁴/. The MCPDict 西安 table has only mau2, so this is an optional addition, not a correction. The row already keeps more than one reading elsewhere, for 後 and 蛇. (source: Wiktionary 毛, zh-pron |m-x=máo/mú; rendered Guanzhong Pinyin máo / mú, Sinological IPA /mau²⁴/, /mu²⁴/. MCPDict 西安.tsv has 毛 mau2 only.; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — Wiktionary 生 zh-pron has |m-nj=shèn, so the initial is retroflex ʂ-. The row's 莊組 cells already use it (山 shan/ʂã) and so does 神 (shen/ʂəŋ). Because the source spells the syllable shèn, and 神 gives the row a shen²⁴ precedent, the surface becomes shen³¹ rather than the reviewer's sheng³¹. The IPA keeps the row's -əŋ rhyme (神 ʂəŋ, 根 kəŋ), so only the initial changes. 森 stays s- (Wiktionary sèn). [checked: en.wiktionary.org 生 raw wikitext, line |m-nj=shèn; row meta sources are Wiktionary (Nanjing) and 南京方言詞典; hanmap_reviews grep found no closed decision on 生 zh_nj]
1. APPLY (applied by orchestrator) — Wiktionary, which the row cites, gives 毛 |m-x=máo/mú. MCPDict 西安 has only mau2, so the variant is added while the main cell stays mau²⁴, and both readings come from a row source. Wiktionary does not say whether mú is 白讀 or 文讀, so both entries get the neutral label 又讀, which is already used twice in hanmap_data.js. The IPA follows the row's contour-letter convention. [checked: en.wiktionary.org 毛 raw wikitext, line |m-x=máo/mú; MCPDict tools/tables/output/西安.tsv: 毛 mau2; review 96_closed touched ptai 毛 only]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED Wiktionary gives m-nj=shèn, so ʂ- is correct. The row already spells 神 as shen with IPA ʂəŋ, so the surface shen³¹ with IPA ʂəŋ˧˩ follows the row's own convention.
1. ✓ CLOSED Wiktionary (a row source) gives m-x máo/mú. The main cell stays as MCPDict's mau2, the neutral 又讀 label fits, and the IPA uses the row's tone letters.

**File status: CLOSED**

## Slice yue-pinghua (yue,yue_ts,yue_gz,yue_dg,yue_nn,yue_bb,yue_dz,yue_zs,yue_hk,yue_mo,cnp,cnp_gl,cnp_jh,cnp_sg)

### Reviewer self-introduction (ペルソナ自己紹介)
Yue and Pinghua dialectology reviewer. I checked each MCPDict-derived row line by line against its own town table and tone key, and checked the Jyutping and Taishanese rows against the Wiktionary zh-pron data.

No issues found.

**File status: CLOSED**

## Slice min (nan,nan_qz,nan_te,nan_pn,nan_xm,nan_zz,nan_hai,nan_lei,nan_sg,nan_my,nan_ph,nan_th,cdo,cdo_fa,mnp,mnz,cpx,msj)

### Reviewer self-introduction (ペルソナ自己紹介)
I review Min-family readings, checking each cell against the row's own cited sources (Wiktionary zh-pron for the Wiktionary-based rows, the osfans/MCPDict town tables for MCPDict-based rows) and against the row's own romanization and IPA conventions.

### Issues found
0. 一 cpx [surface] `surface "i", ipa "i˨˩"` → `surface "ih", ipa "iʔ˨˩"` — 一 is a 陰入 syllable and keeps its glottal stop in Putian. The row's other 陰入 cells write -h / -ʔ (七 chih [tsʰiʔ˨˩], 竹 de̤h [tœʔ˨˩], 北 bah [paʔ˨˩]), but 一 lacks both the h in the surface and the ʔ in the IPA. The tone value ˨˩ is already correct. (source: Wiktionary 一 zh-pron |px=pt:ih6; MCPDict 莆田.tsv 一 iʔ7; high)
1. 一 cpx [variants] `no variants (the other Min rows with a 蜀 source carry 訓讀（蜀）)` → `variants: [{surface:"so̍h", ipa:"ɬɔʔ˦", label:"訓讀（蜀）"}, {surface:"ih", ipa:"iʔ˨˩", label:"文讀"}]` — The row's cited source gives the everyday numeral 蜀 reading for 一. nan, nan_te, cdo, mnp and the other rows all show it as 訓讀（蜀）, but it is missing here. The 陽入 tone ˦ and the o = [ɔ] spelling follow the row's own conventions (六 la̍h [laʔ˦]). (source: Wiktionary 一 zh-pron second block |px=pt:soh7; MCPDict 莆田.tsv 蜀 ɬɔʔ8 "一"; medium)
2. 馬 nan_te, nan_lei [variants] `nan_te: only surface "bhê2" [be˥˨], no variants; nan_lei: only surface "bhe2" [bɛ˧˩], no variants` → `nan_te variants: [{surface:"bhê2", ipa:"be˥˨", label:"白讀"}, {surface:"ma2", ipa:"ma˥˨", label:"文讀"}]; nan_lei variants: [{surface:"bhe2", ipa:"bɛ˧˩", label:"白讀"}, {surface:"ma2", ipa:"ma˧˩", label:"文讀"}]` — The source gives both a vernacular and a literary reading, but only the vernacular is shown. Sister rows nan, nan_xm, nan_zz, nan_hai and nan_pn all show the 白/文 pair be/ma for 馬. (source: Wiktionary 馬: |mn-t=bhê2/ma2/ma6 (ma2 - literary) and |mn-l=bhe2/ma2 (ma2 - literary); MCPDict 汕頭.tsv 馬 ma2 文, 雷州.tsv 馬 ma2; medium)
3. 馬 cpx [variants] `only surface "bô̤" [pɒ˦˥˧], no variants` → `variants: [{surface:"bô̤", ipa:"pɒ˦˥˧", label:"白讀"}, {surface:"mâ", ipa:"ma˦˥˧", label:"文讀"}]` — The literary reading is missing. Tone 3 is written â / ˦˥˧ as in the row's 九 gâu [kau˦˥˧]. (source: Wiktionary 馬 |px=pt,xy:bor3/pt,xy:ma3, px_note "bor3 - vernacular; ma3 - literary"; MCPDict 莆田.tsv 馬 pɒ3- / ma3; medium)
4. 央 nan_te [variants] `only surface "iang1" [iaŋ˧˧], no variants` → `variants: [{surface:"ng1", ipa:"ŋ̍˧˧", label:"白讀"}, {surface:"iang1", ipa:"iaŋ˧˧", label:"文讀"}]` — The vernacular ng1 (as in 中央) is missing. nan, nan_xm, nan_zz, nan_qz, nan_sg and nan_my all show 白讀 ng. The syllabic-nasal IPA follows the row's own 黃 ng5 [ŋ̍˥˥]. (source: Wiktionary 央 |mn-t=iang1/ng1 (ng1 - vernacular, e.g. 中央); MCPDict 汕頭.tsv 央 ŋ̍1 白 / iaŋ1; medium)
5. 央 nan_lei [variants] `only surface "iang1" [iaŋ˧˥], no variants` → `variants: [{surface:"o1", ipa:"ɔ˧˥", label:"白讀"}, {surface:"iang1", ipa:"iaŋ˧˥", label:"文讀"}]` — The vernacular reading is missing. The sister row nan_hai already shows 央 白讀 o1. The IPA ɔ follows the row's own 毛 mo5 [mɔ˨˨]. (source: Wiktionary 央 |mn-l=iang1/o1 (o1 - vernacular, e.g. 中央); MCPDict 雷州.tsv 央 ɔ1 / iaŋ1; medium)
6. 央 mnp [variants] `only surface "ió̤ng" [iɔŋ˥˦], no variants` → `variants: [{surface:"ó̤ng", ipa:"ɔŋ˥˦", label:"白讀"}, {surface:"ió̤ng", ipa:"iɔŋ˥˦", label:"文讀"}]` — The source gives a second reading ó̤ng, which MCPDict marks as colloquial (當~), but it is missing here. (source: Wiktionary 央 |mb=ió̤ng/ó̤ng; MCPDict 建甌.tsv 央 iɔŋ1= 中~ / ɔŋ1- 當~; low)
7. 央 cpx, mnz [variants] `cpx: only surface "io̤ng" [yɒŋ˥˧˧]; mnz: only surface "iam" [iam˦˨]` → `cpx variants: [{surface:"ng", ipa:"ŋ̍˥˧˧", label:"白讀"}, {surface:"io̤ng", ipa:"yɒŋ˥˧˧", label:"文讀"}]; mnz variants: [{surface:"m̩", ipa:"m̩˦˨", label:"白讀"}, {surface:"iam", ipa:"iam˦˨", label:"文讀"}]` — Both rows are missing the limited vernacular syllabic-nasal reading used in 中央. For cpx, the ŋ̍ IPA follows the row's own 黃 ńg [ŋ̍˩˧]. For mnz, the row writes its surface as the IPA without the tone mark. (source: cpx: Wiktionary 央 |px=…/pt,jk,dh,xy,yy,ft:ng1 (vernacular, 中央), MCPDict 莆田.tsv 央 ŋ̍1- 中~; mnz (its cited source is the MCPDict 永安 table): 永安.tsv 央 m̩1 中~ / iam1; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — The cpx cell is surface "i" [i˨˩] with no glottal coda. Both sources give a 陰入 syllable: Wiktionary |px=pt:ih6 and MCPDict 莆田 一 iʔ7. The row writes its other 陰入 cells with -h / -ʔ˨˩ (七 chih tsʰiʔ˨˩, 竹 de̤h, 北 bah), so 一 should be ih [iʔ˨˩]. Closed review 29 only recorded that this cell was empty; it made no decision on the form. [checked: Wiktionary 一 raw (line 86 |px=pt:ih6); MCPDict 莆田.tsv 一 iʔ7]
1. APPLY (applied by orchestrator) — Wiktionary's second zh-pron block gives |px=pt:soh7, and MCPDict 莆田 has 蜀 ɬɔʔ8- glossed 一. Tone 8 (陽入) is ˦ in this row (六 la̍h laʔ˦), and BUC marks 陽入 with a vertical line, so the form is so̍h. The variant layout copies nan_te and mnp: 訓讀（蜀） first, then 文讀 matching the main cell (ih after finding 0). [checked: Wiktionary 一 raw (line 214 |px=pt:soh7); MCPDict 莆田.tsv 蜀 ɬɔʔ8- 一]
2. APPLY (applied by orchestrator) — Wiktionary gives mn-t=bhê2/ma2 (ma2 literary) and mn-l=bhe2/ma2 (ma2 literary). MCPDict agrees: 汕頭 馬 ma2 marked 文, and 雷州 馬 ma2. The tone-2 IPA follows each row's own 九 (nan_te kau˥˨, nan_lei kau˧˩). The main cells stay vernacular, which matches the existing main values. ma6 ("careless", a dialectal sense) is left out as a different meaning. [checked: Wiktionary 馬 raw (lines 64-67); MCPDict 汕頭.tsv, 雷州.tsv]
3. APPLY (applied by orchestrator) — Wiktionary gives px=pt,xy:bor3/pt,xy:ma3 with the note that ma3 is literary, and MCPDict 莆田 has 馬 pɒ3- / ma3. BUC tone 3 is written with a circumflex, as in the row's 九 gâu kau˦˥˧. [checked: Wiktionary 馬 raw (lines 68-69); MCPDict 莆田.tsv]
4. APPLY (applied by orchestrator) — Wiktionary gives mn-t=iang1/ng1, with ng1 marked vernacular (limited, 中央). MCPDict 汕頭 has 央 ŋ̍1 marked 白. The syllabic nasal follows the row's 黃 ng5 ŋ̍, and tone 1 is ˧˧ as in the existing iaŋ˧˧. [checked: Wiktionary 央 raw (lines 55-56); MCPDict 汕頭.tsv]
5. APPLY (applied by orchestrator) — Wiktionary gives mn-l=iang1/o1, with o1 marked vernacular (limited, 中央). MCPDict 雷州 has 央 ɔ1. The row writes o as ɔ (毛 mo5 mɔ˨˨), and tone 1 is ˧˥ as in the existing cell. [checked: Wiktionary 央 raw (lines 57-58); MCPDict 雷州.tsv]
6. APPLY (applied by orchestrator) — Wiktionary (the row's cited source) gives mb=ió̤ng/ó̤ng. MCPDict 建甌 marks iɔŋ1= 中~ and ɔŋ1- 當~; in MCPDict '-' means vernacular and '=' means literary, the same marking 莆田 uses for 央 ŋ̍1- 中~. The row writes ó̤ as ɔ, and tone 1 is ˥˦. [checked: Wiktionary 央 raw (line 51); MCPDict 建甌.tsv]
7. APPLY (applied by orchestrator) — cpx: Wiktionary lists ng1 for pt as vernacular (limited, 中央), and MCPDict 莆田 has 央 ŋ̍1- 中~. BUC tone 1 is unmarked and tone 1 is ˥˧˧ as in the existing cell; the ŋ̍ follows the row's 黃 ńg. mnz: its cited source, the MCPDict 永安 table, has 央 m̩1 中~ / iam1. The row writes its surface as the IPA without the tone (hum/um), and tone 1 is ˦˨. [checked: Wiktionary 央 raw (lines 59-60); MCPDict 莆田.tsv, 永安.tsv]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED ih [iʔ˨˩] matches Wiktionary px=pt:ih6 and MCPDict 莆田 iʔ7.
1. ✓ CLOSED so̍h [ɬɔʔ˦] 訓讀（蜀） plus 文讀 ih, as proposed.
2. ✓ CLOSED nan_te and nan_lei now have the 白/文 pair be/ma with each row's own tone-2 IPA.
3. ✓ CLOSED bô̤/mâ pair, tone ˦˥˧.
4. ✓ CLOSED ng1 [ŋ̍˧˧] 白讀 added.
5. ✓ CLOSED o1 [ɔ˧˥] 白讀 added.
6. ✓ CLOSED ó̤ng [ɔŋ˥˦] 白讀, following MCPDict's '-' vernacular mark.
7. ✓ CLOSED cpx ng [ŋ̍˥˧˧] and mnz m̩ [m̩˦˨] added, matching the sources.

**File status: CLOSED**

## Slice wu-hui (wuu,wuu_nb,wuu_sz,wuu_wz,wuu_qt,wuu_hz,wuu_jx,wuu_jh,wuu_xc,czh,czh_jx,czh_wy,wxa)

### Reviewer self-introduction (ペルソナ自己紹介)
A Wu and Hui dialectology reviewer. I check each cell against the MCPDict town table or the Wiktionary source the row itself cites.

### Issues found
0. 生 czh_jx [variants] `surface "sɑ̃³¹" / ipa "sɑ̃˧˩", no variants` → `Add variants: 白讀 {surface "sɑ̃³¹", ipa "sɑ̃˧˩"} and 文讀 {surface "sẽi³¹", ipa "sẽi˧˩"}. Keep the headline as sɑ̃³¹.` — The row's own source, the MCPDict 績溪 table, gives two readings of 生: the plain sɑ̃1 and sẽi1, annotated 学~ (the literary reading used in 學生). The cell shows only the colloquial reading. Sister rows that have the same split already carry 白讀/文讀 variants (czh 歙縣 sɛ/sʌ̃; wuu_nb sã/səŋ). (source: MCPDict tools/tables/output/績溪.tsv: '生 sɑ̃1' and '生 sẽi1 学~'. Tone 1 = 31 per the row meta.; medium)
1. 馬 wuu [variants] `surface "mo6" / ipa "mo˨˧", no variants` → `Add variants: 白讀 {surface "mo6", ipa "mo˨˧"} and 文讀 {surface "ma6", ipa "ma˨˧"}. Keep the headline as mo6.` — Both sources give Shanghainese 馬 a literary ma6 beside the colloquial mo6, and the cell has only mo6. The row already uses this variant pattern for 生 (san1/sen1). (source: Wiktionary 馬 zh-pron: '|w=sh,jd,nb:6ma;sh,sz,fy,jd,ks,nb:6mo'. MCPDict 上海.tsv: '馬 ma6' and '馬 muˠ6-' (the '-' marks 白讀).; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — The row's own cited source has a second, literary reading sẽi1 marked 学~, and the cell leaves it out. The headline stays on the colloquial sɑ̃³¹, following the row's existing form. The variants use the row's superscript-tone surface and tone-letter IPA. [checked: MCPDict tools/tables/output/績溪.tsv (fetched): '生	sɑ̃1' and '生	sẽi1	学~'; row meta tone 1=31. Dump confirms czh_jx 生 = sɑ̃³¹/sɑ̃˧˩ with no variants. Sister rows czh and wuu_nb already use 白讀/文讀 for 生. No prior closed-review decision on 績溪 生 (77/83 closed checked).]
1. APPLY (applied by orchestrator) — Wiktionary, one of the row's cited sources, and MCPDict Shanghai both give a literary ma6 beside the colloquial mo6. The variants follow the row's 白讀/文讀 pattern (as for 生 san1/sen1) and its Wugniu+IPA conventions, and the headline stays mo6. [checked: MCPDict 上海.tsv (fetched): '馬	ma6' and '馬	muˠ6-' ('-' = 白讀). Wiktionary 馬 zh-pron: '|w=sh,jd,nb:6ma;sh,sz,fy,jd,ks,nb:6mo'. Dump confirms wuu 馬 = mo6/mo˨˧ with no variants. The row's Wugniu 'a' maps to IPA a with tone 6 = ˨˧ (see existing variants 牙 nga6 ŋa˨˧, 大 da6 da˨˧).]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED The edit matches the 績溪.tsv readings sɑ̃1 (白讀) and sẽi1 学~ (文讀). Tone 1 = 31 follows the row's own conventions, and the headline stays sɑ̃³¹.
1. ✓ CLOSED The edit matches Wiktionary (6ma / 6mo) and MCPDict 上海.tsv (ma6 / muˠ6-). It uses the row's Wugniu surface and its tone-6 ˨˧ IPA, and the headline stays mo6.

**File status: CLOSED**

## Slice hakka-gan-xiang (hak_cn,hak_tw,hak_hl,hak_hy,hak_she,gan,gan_yc,gan_ja,gan_fz,gan_yt,hsn,hsn_sf,hsn_hy,hsn_ld)

### Reviewer self-introduction (ペルソナ自己紹介)
Reviewer of Hakka, Gan and Xiang rows. I checked every cell against the row's own MCPDict table (景寧鄭坑, 南昌, 宜春, 吉安, 臨川, 鷹潭, 雙峰, 衡陽, 婁底) or its Wiktionary zh-pron data (h=, x=, x-l=), comparing initials, rimes, tone digits and labels.

### Issues found
0. 生 gan_yc [variants] `surface saŋ³⁵ / ipa saŋ˧˥, no variants` → `Add variants [{surface:'saŋ³⁵', ipa:'saŋ˧˥', label:'白讀'}, {surface:'sen³⁵', ipa:'sen˧˥', label:'文讀'}]. Keep saŋ³⁵ as the main cell. Tone 1 = 35 per the row's own tone key.` — The row's cited source has two readings for 生, sen1 and saŋ1, and the row shows only saŋ. The source does not label them. Labelling saŋ as 白讀 and sen as 文讀 follows the usual Gan split and what the map already does for unlabelled pairs: the hsn_ld 生 senn/sonn cell and the gan_fz/gan/hsn_sf 生 cells, which have saŋ as 白讀 and -en as 文讀. If the orchestrator wants no inferred labels, it can leave the cell as it is. (source: MCPDict table 宜春 (《宜春话字表》), osfans/MCPDict tools/tables/output/宜春.tsv: rows '生 sen1' and '生 saŋ1'. Neither row has a note.; low)

### Worker round-1 response (作業者ラウンド1)
0. HOLD — The two readings are real, but the 白讀/文讀 labels would be inferred. The row's only cited source does not give them. The map already has a recorded decision (review 95, nan_lei 冷) to hold 白/文 labels when the MCPDict table leaves the pair unlabelled, and the rows built from MCPDict (review 90) reduce unlabelled alternates to one reading. Labels on gan_fz, gan, hsn_sf and hsn_ld come from those rows' own sources, so they do not count as a source for Yichun. The current cell, saŋ³⁵, is attested and correct, so I am keeping it as it is. This can be reopened if a labelled Yichun source turns up, such as 《宜春话字表》 itself or a 宜春方言 study that marks 白/文. [checked: MCPDict 宜春.tsv (osfans/MCPDict tools/tables/output/宜春.tsv): '生 sen1' and '生 saŋ1', neither with a note. Dump: gan_yc 生 = saŋ³⁵/saŋ˧˥ and gan_yc has no HAN_VARIANTS entries at all. Closed-review precedent: hanmap_reviews/95_closed.md ('Held: nan_lei 冷 白/文 labels with no source (MCPDict unlabelled)') and hanmap_reviews/90_closed.md ('Unlabelled alternates were reduced to one reading').]

### Reviewer round-2 response (再評価 round-2)
0. △ ACCEPTED I'm accepting the hold. The Yichun MCPDict table lists both readings, sen1 and saŋ1, with no labels, so calling them 白讀 and 文讀 would be a guess. Review 95 already held unlabelled pairs like this one (nan_lei 冷). The current cell, saŋ³⁵, appears in the source and is correct. This can be reopened if a Yichun source that labels the two readings turns up.

**File status: CLOSED**

## Slice jin-historical (cjy,cjy_dt,cjy_cz,cjy_lv,cjy_xz,och,zh_han,zh_tang,pst)

### Reviewer self-introduction (ペルソナ自己紹介)
I review Jin dialect readings and historical reconstructions. For each row I compare the cells against the source the row itself cites: the MCPDict town tables 大同/長治/離石/忻州/太原, and for Old Chinese the Baxter-Sagart data as Wiktionary gives it.

### Issues found
0. 生 cjy_lv [variants] `surface sʌŋ²⁴ / ipa sʌŋ˨˦, no variants` → `variants: [{surface:'ɕiɛ²⁴', ipa:'ɕiɛ˨˦', label:'白讀'}, {surface:'sʌŋ²⁴', ipa:'sʌŋ˨˦', label:'文讀'}]; main cell unchanged` — The cited 離石 table gives this character two readings, one marked 文 ('=') and one marked 白 ('-'). The row already carries both readings as 白讀/文讀 variants for 26 other characters (毛, 冷, 行:1, 星, 青 ...), so the 白讀 is missing here. It is the same ɕiɛ white-reading final the row already has for 行:1 ɕiɛ⁴⁴ and 冷 liɛ³¹². (source: MCPDict tools/tables/output/離石.tsv: '生 sʌŋ1=' and '生 ɕiɛ1- ~汉:生人' (tone 1 = 24 per the row's meta); medium)
1. 父 cjy_lv [variants] `surface xu⁵² / ipa xu˥˨, no variants` → `variants: [{surface:'xu⁴⁴', ipa:'xu˦˦', label:'白讀'}, {surface:'xu⁵²', ipa:'xu˥˨', label:'文讀'}]; main cell unchanged` — The cited 離石 table marks xu5 as 文 ('=') and gives a second reading, xu2, marked 白 ('-'), which appears in 師父. This is the same '-'/'=' marking the row already turns into 白讀/文讀 variants everywhere else, but here the 白讀 was left out. (source: MCPDict tools/tables/output/離石.tsv: '父 xu5=' and '父 xu2- ~师' (2 = 44, 5 = 52 per the row's meta); low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — The live MCPDict 離石.tsv has '生 sʌŋ1=' and '生 ɕiɛ1- ~汉:生人'. The row's meta gives tone 1 = 24. The current cell is sʌŋ²⁴ with no variants, which the dump confirms. I'm adding the 白讀/文讀 pair in the same format as 冷 and leaving the main cell as it is. [checked: https://raw.githubusercontent.com/osfans/MCPDict/master/tools/tables/output/離石.tsv; dump of cjy_lv 生/冷; grep of hanmap_reviews/*_closed.md found no cjy_lv decision on 生 or 父]
1. APPLY (applied by orchestrator) — The live MCPDict 離石.tsv has '父 xu5=' and '父 xu2- ~师'. The row's meta gives 2 = 44 and 5 = 52. The current cell is xu⁵² with no variants. I'm adding 白讀 xu⁴⁴ and 文讀 xu⁵² and leaving the main cell as it is. [checked: https://raw.githubusercontent.com/osfans/MCPDict/master/tools/tables/output/離石.tsv; dump of cjy_lv 父]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED The edit matches 離石.tsv: 生 ɕiɛ1- is the 白讀 and sʌŋ1= is the 文讀, and tone 1 is 24 per the row's meta. It uses the same format as the row's other 白讀/文讀 pairs, such as 冷, and the main cell is unchanged.
1. ✓ CLOSED The edit matches 離石.tsv: 父 xu2- (as in 師父) is the 白讀 at 44 and xu5= is the 文讀 at 52, per the row's meta. The main cell xu⁵² is unchanged.

**File status: CLOSED**

## Slice japonic-koreanic (ja,ja_kun,ja_ojp,pja,ko,ko_kp,ko_hun,ko_mid,pko)

### Reviewer self-introduction (ペルソナ自己紹介)
A Japanese–Korean historical phonology reviewer who checks Sino-Japanese and Sino-Korean layers, native hun and kun readings, and Dongguk Jeongun spellings against each row's own conventions and cited references.

### Issues found
0. 央 ko_hun [ipa] `surface gaunde / ipa kaundɛ / native 가운데` → `ipa kaunde (and the same fix for 中:1 ko_hun, which has the same kaundɛ)` — The last syllable 데 has ㅔ, not ㅐ. This row writes ㅔ as [e] and ㅐ as [ɛ]: 雷 우레 is uɾe and 竹 대나무 is tɛnamu. So kaundɛ disagrees with its own Hangul and surface (gaunde) under the row's conventions. Only the IPA needs changing. The reading 가운데 itself is supported (hanmap_reviews/45_closed.md #7, which cites 訓蒙字會 가운데 앙). (source: The cell's own native 가운데 and surface gaunde; the row's own vowel convention in 雷 ko_hun (우레 → uɾe) and 竹 ko_hun (대나무 → tɛnamu); the Hangul letter ㅔ = /e/; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — Checked with the dump. 央 ko_hun and 中:1 ko_hun both have native 가운데 and surface gaunde, but their IPA is kaundɛ. I scanned every ko_hun cell with ㅔ or ㅐ, and the row is consistent everywhere else: ㅔ is [e] (세 se, 메 me, 우레 uɾe, 벌레 pʌlle, 게 ke, 수레 suɾe, 이제 idʑe, 제비 tɕebi) and ㅐ is [ɛ] (개 kɛ, 새 sɛ, 대나무 tɛnamu, 아래 aɾɛ). So the final 데 must be [de], and only the IPA changes. The reading 가운데 itself is settled in hanmap_reviews/45_closed.md #7, so I am not re-opening it. The same scan found one more cell with this error that the reviewer did not list: 四 ko_hun 네 / ne / nɛ. It is the same ㅔ-as-ɛ slip, with the same evidence (its own Hangul and surface), so I am fixing it too: nɛ becomes ne. [checked: dump.js output for ko_hun 央, 中:1, 雷, 竹; a scan of all HAN_DATA ko_hun cells containing ㅔ or ㅐ (decomposed jamo U+1166/U+1162); hanmap_reviews/45_closed.md #7]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED Checked with the dump. 四 ko_hun has native 네 and surface ne, so IPA ne fits the row's ㅔ=[e] convention, and the same goes for kaunde in 央 and 中:1. All three edits are correct.

**File status: CLOSED**

## Slice vietic-tai-hmong (vi,vi_c,vi_s,vi_nom,vi_ohan,za,za_sd,th,ptai,hmn,phm,paa)

### Reviewer self-introduction (ペルソナ自己紹介)
I review Vietic, Tai and Hmong-Mien material. I check each cell against the row's own cited sources: MCPDict 邕寧百濟壯語, Pittayaporn/Wiktionary Proto-Tai, Ratliff 2010 (as cited on Wiktionary), Heimbach/Wiktionary White Hmong, and the Wiktionary vi-etym-sino flags.

### Issues found
0. 父 phm [empty-cell] `(empty)` → `surface *pjaX, ipa *pjaX (this row writes the Ratliff form in both fields)` — The row's only source is Ratliff 2010, and Ratliff reconstructs Proto-Hmong-Mien 'father, male' *pjaX, which is the ancestor of the hmn cell txiv. Because this is a full Proto-Hmong-Mien form and not a Proto-Hmongic-only one, the row's leave-empty rule does not apply. Wiktionary also notes it is 'likely related to 父'. (source: en.wiktionary 'txiv' (White Hmong): {{inh|mww|hmx-pro|*pjaX|t=father, male}}, likely related to zh 父; ref R:hmx-pro:Ratliff 2010 pp. 35, 284; medium)
1. 央 ptai [empty-cell] `(empty)` → `surface *klaːŋ.A, ipa *klaːŋ˧ (same values as the row's 中:1 cell)` — Proto-Tai *klaːŋᴬ means 'middle, center', which is the exact sense of 央. The row already uses this form for 中:1 but leaves 央 empty. Review 57 F12 raised this and it was skipped with no reason given. The new source here is the Wiktionary Proto-Tai entry, whose descendants include Thai กลาง. (source: en.wiktionary Reconstruction:Proto-Tai/klaːŋᴬ ('middle, center'; descendants include th กลาง); en.wiktionary กลาง: {{inh|th|tai-pro|*klaːŋᴬ||middle}}; low)
2. 央 hmn [empty-cell] `(empty)` → `surface nruab nrab, ipa ᶯɖua˥ ᶯɖa˥ (same values as the row's 中:1 cell)` — The row's everyday White Hmong word for 'middle' is already in the 中:1 cell (nruab nrab, taken from Heimbach). 央 'centre, middle' is left empty, even though phm fills both 中:1 and 央 with the same *ntroŋ. The two rows disagree with each other for the same sense. (source: Row's own cited Heimbach 1979, as already used for hanmap_data.js 中:1 hmn = 'nruab nrab' / 'ᶯɖua˥ ᶯɖa˥'. I could not check Heimbach directly online; Wiktionary has no 'nruab nrab' entry.; low)
3. 橋 vi_ohan [empty-cell] `(empty)` → `surface cầu, ipa kəw˨˩ (same values as the vi_nom cell)` — Review 100 (closed 2027-01-02) tagged vi_nom cầu as an Old Sino-Vietnamese loan of 橋 (古漢越). The parallel words in the same batch already have vi_ohan cells (茶 chè, 車 xe, 夏 hè, 黃 vàng, 紫 tía, 兔 thỏ, 冷 lạnh, 貓 mèo, 龍 rồng), but 橋 does not. The Old Sino-Vietnamese row therefore misses a word the file itself marks as Old Sino-Vietnamese. If this is done, 讀 đọc, 哭 khóc, 青 xanh and 虹 cầu vồng have the same gap (outside this slice). (source: en.wiktionary 'cầu': {{vi-etym-sino|橋|bridge|nat=y|kiều}}; loanMark src on 橋 vi_nom: Bùi Thị Duyên Hà 2012; Wang Li 1948 p. 75; Alves & Vũ Đức Nghiệu, Ngôn ngữ 2025(1); Wikipedia 'Sino-Vietnamese vocabulary' (Wang Li 1948 layer; Alves 2009b); low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — Wiktionary txiv (both White and Green Hmong) gives {{inh|hmx-pro|*pjaX|t=father, male}} and cites Ratliff 2010 pp. 35, 284. This is a Proto-Hmong-Mien form from the row's only cited source, so the row's leave-empty rule for Proto-Hmongic-only forms does not apply. The row writes tone B as X and puts the same string in surface and ipa (compare 火 *douX, 家 *prəuX). No closed review covers phm 父. [checked: en.wiktionary txiv raw wikitext (Etymology 1, ref R:hmx-pro:Ratliff 2010 pp. 35; 284); phm meta; other phm cells, where surface===ipa]
1. APPLY (applied by orchestrator) — The row already uses Pittayaporn's *klaːŋ.A / *klaːŋ˧ 'middle' for 中:1. Wiktionary's Proto-Tai/klaːŋᴬ entry glosses it 'middle, center', which is exactly 央, with descendants th กลาง, lo ກາງ, shn ၵၢင်. Review 57 F12 records no hold reason (it was only counted among 18 policy/skip items), so this does not re-open a reasoned decision. The values are copied from the row's own 中:1 cell. [checked: en.wiktionary Reconstruction:Proto-Tai/klaːŋᴬ; en.wiktionary กลาง ({{inh|th|tai-pro|*klaːŋᴬ||middle}}); hanmap_reviews/57_closed.md F12/F23 and the dev response; ptai 中:1 cell]
2. APPLY (applied by orchestrator) — The row's own cited source, Ratliff 2009 in WOLD, lists White Hmong meaning 12-37 'the middle' as 'nrub nrab, nruab nrab' (center-half), so the 央 'centre/middle' sense is sourced directly. The values are copied from the row's 中:1 cell (nruab nrab / ᶯɖua˥ ᶯɖa˥), which keeps the row's IPA conventions. Note: 中:1 hmn has a loanMark ('nrab < Old Chinese 中 *truŋ, WOLD: clearly borrowed'). The orchestrator may want to add the same HAN_LOAN_MARKS entry for 央 hmn; set_cell cannot express that, so it is not included here. [checked: WOLD CLDF forms.csv WhiteHmong-12-37-1 ('nrub nrab, nruab nrab', Borrowed '1. clearly borrowed', Hmong-Mien *ntroŋ); parameters.csv 12-37 = 'the middle'; hmn 中:1 cell]
3. APPLY (applied by orchestrator) — The row's own cited source Alves 2009 (WOLD Vietnamese) dates cầu 'the bridge' (10-74) to Age 'Han Dynasty', i.e. the pre-Tang stratum this row shows, and says it is 'probably a doublet related to the ... Tang Dynasty literary Sino-Vietnamese reading kiều'. That is the same WOLD pattern as tim, vàng, xe, lạnh and thỏ, which already have vi_ohan cells. One caveat: WOLD's borrowed score field for this entry reads '5. no evidence for borrowing', which contradicts its own comment. Review 100's loanMark (Bùi Thị Duyên Hà 2012; Alves & Vũ Đức Nghiệu 2025) backs the Old Sino-Vietnamese tag, and the row's convention is the modern Quốc Ngữ form with the vi_nom IPA. 讀, 哭 and 青 are outside this slice and were not touched. Note that WOLD dates xanh 'Tang Dynasty'. [checked: WOLD CLDF forms.csv Vietnamese-10-74-1 (cầu, Age Han Dynasty, doublet of kiều) and parameters.csv 10-74 = 'the bridge'; en.wiktionary cầu Etymology 2 ({{vi-etym-sino|橋|bridge|nat=y|kiều}}); hanmap_reviews/100_closed.md; 橋 vi_nom loanMark; vi_ohan meta]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED *pjaX is Ratliff's Proto-Hmong-Mien form, cited through Wiktionary txiv. surface===ipa and the X tone notation both follow the row's convention.
1. ✓ CLOSED The values match the row's existing 中:1 cell exactly (*klaːŋ.A / *klaːŋ˧).
2. ✓ CLOSED The values match the hmn 中:1 cell (nruab nrab / ᶯɖua˥ ᶯɖa˥), and WOLD 12-37 supports the meaning. A loanMark for 央 hmn is optional follow-up for the orchestrator.
3. ✓ CLOSED The values match vi_nom 橋 (cầu / kəw˨˩). WOLD dates cầu to the Han Dynasty layer, and the review 100 loanMark backs the Old Sino-Vietnamese tag.

**File status: CLOSED**

## Slice tb-tungusic-mongolic (bfs,bo_sino,txg,ptb,mnc,sjo,juc,ptung,pmgl,zkt)

### Reviewer self-introduction (ペルソナ自己紹介)
I review historical and comparative linguistics for Tibeto-Burman, Tungusic and Mongolic. I check every cell against the row's own cited source: the MCPDict Zhoucheng table for Bai, and Gong/Li Fanwen readings via Wiktionary txg-pron for Tangut. For the proto rows I use Matisoff/STEDT as Wiktionary cites them.

### Issues found
0. 毛 ptb [empty-cell] `(empty)` → `surface *r-maːw / ipa *r-maːw (Matisoff, STEDT). A non-cognate alternative would be *g-mul ⪤ *s-mul` — The PTB cell for 毛 is empty, but the row's cited source (Matisoff/STEDT) has a reconstruction for 'hair'. Wiktionary's Reconstruction:Proto-Sino-Tibetan/r-maːw gives 'Proto-Tibeto-Burman: *r-maːw (Matisoff, STEDT)', glossed 'hair'. Reconstruction:Proto-Sino-Tibetan/r-murl says Chinese 毛 is 'probably from PTB *r-maːw'. So that form is the 毛 cognate, while *mul is cognate with 眉. The row already fills other Matisoff/STEDT body and nature items (雷, 竹, 馬, 橋, 冷). No closed review has decided on ptb 毛. The ⪤ notation already appears in the row, in 冷. (source: https://en.wiktionary.org/w/index.php?title=Reconstruction:Proto-Sino-Tibetan/r-maːw&action=raw and .../r-murl&action=raw (both cite Matisoff, STEDT); low)
1. 毛 bfs [variants] `ma1 / ma˥ (only reading)` → `Keep ma1 / ma˥ as the main reading. Optionally add a sense variant ma2 / ma˨˩ labelled 獸毛, or leave it out on purpose` — MCPDict 大理周城白語 has two rows for 毛: 'ma1 毛;頭髮' and 'ma2 獸毛'. The cell shows only ma1, which is correct as the main reading. The gloss 'hair, fur' also covers the animal-fur reading ma2, which the source gives separately. Note that bfs has no HAN_VARIANTS entries anywhere, so adding one would be new for this row. Review 97 handled a similar bfs sense split (長:2) through split-sense keys, not variants. This is low priority and may be left as is. (source: https://raw.githubusercontent.com/osfans/MCPDict/master/tools/tables/output/大理周城白語.tsv: '毛\tma1\t毛;頭髮' and '毛\tma2\t獸毛'; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — I checked Wiktionary Reconstruction:Proto-Sino-Tibetan/r-maːw myself. It gives 'Proto-Tibeto-Burman: *r-maːw (Matisoff, STEDT)', glossed 'hair', and lists OC 毛 *C.mˁaw among its descendants. The r-murl page says 'Chinese 毛 is probably from PTB *r-maːw'. Matisoff and STEDT are the row's own cited sources, and the row already writes long vowels with ː (花 *baːr, 遠 *dzyaːl, 鼻 *s-naːr). No closed review covers ptb 毛, and the dump shows the cell is empty. I fill only *r-maːw. The *g-mul ⪤ *s-mul set is a different etymon: it is the 眉 cognate, so it should not be joined with ⪤ here. The row writes surface and IPA identically. [checked: https://en.wiktionary.org/w/index.php?title=Reconstruction:Proto-Sino-Tibetan/r-maːw&action=raw ; .../r-murl&action=raw ; hanmap_data.js ptb cells (dump + full row listing)]
1. HOLD — MCPDict 大理周城白語 confirms two rows for 毛: 'ma1 毛;頭髮' and 'ma2 獸毛'. The current cell ma1 / ma˥ matches the main reading, so there is no error. The bfs row has no HAN_VARIANTS entries anywhere, and review 97 handled bfs sense splits another way. Adding a sense variant would be a new convention for this row, and the reviewer also marks it optional. Leaving it as is. [checked: https://raw.githubusercontent.com/osfans/MCPDict/master/tools/tables/output/大理周城白語.tsv ; dump of bfs 毛]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED The edit sets ptb 毛 to surface and IPA *r-maːw. This matches Wiktionary Reconstruction:Proto-Sino-Tibetan/r-maːw, which cites Matisoff and STEDT, and the row's own ː convention. The worker was right to leave out *g-mul ⪤ *s-mul, because that set is the 眉 cognate.
1. △ ACCEPTED The current ma1 / ma˥ matches MCPDict's main reading. Adding a sense variant would be a new convention for bfs, and I had marked it optional, so the hold is reasonable.

**File status: CLOSED**

## Slice meta-labels (gan_yc,hak_hl,nan_th,wuu_hz,och,hsn_sf)

### Reviewer self-introduction (ペルソナ自己紹介)
A Sinitic dialectology reviewer who checks every phonological claim in a row's description against the row's own cells and cited tables, and who also reads the UI glosses in several languages.

### Issues found
0. (meta) nan_th [meta] `Voiced initials are kept (馬 be, 牛 gu, 二 zi), as are nasal vowels (三 sã) and final -p (十 sip).` → `It has the voiced initials b, g, z (馬 be, 牛 gu, 二 zi), which come from Middle Chinese nasal and 日 initials, not from the old voiced stops; it keeps nasal vowels (三 sã) and final -p (十 sip). (Apply the same fix to ja 有声の頭子音が保たれ / zh 保留浊声母 / ko 유성 두음이 유지되고 / vi Phụ âm đầu hữu thanh được giữ / de Stimmhafte Anlaute bleiben erhalten and the other UI languages.)` — 'Kept' says these are retained Middle Chinese voiced initials, the same claim the Wu/Old Xiang descriptions make. That is wrong for Teochew. 馬 has Middle Chinese initial 明 m-, and Wiktionary gives Teochew bhê2 (vernacular) next to ma2 (literary), so the b- comes from a denasalised nasal. The Middle Chinese voiced obstruents did lose their voicing in this row's own cells: 地 (定 d-) is ti¹¹ and 茶 (澄) is te⁵⁵. The examples are real b/g/z initials, but calling them 'kept' misleads readers who compare this row with the voiced-initial descriptions for wuu_hz and hsn_sf. (source: Wiktionary 馬 zh-pron (mn-t=bhê2/ma2/ma6; vernacular vs literary note); row nan_th cells 地 ti¹¹, 茶 te⁵⁵ (dump.js); Middle Chinese initials per Wiktionary/Guangyun; medium)
1. (meta) hak_hl [meta] `Has 7 tones (one more than Sixian) and palatalized sibilants (sh/zh/ch like Mandarin) where Sixian has plain ones.` → `Has 7 tones (one more than Sixian) and a palato-alveolar series zh/ch/sh/y [tʃ tʃʰ ʃ ʒ] (竹 zhuk tʃuk̚, 一 yit ʒit̚) where Sixian has plain ts/tsʰ/s or zero. (Also fix ko 구개음화된 치찰음, de palatalisierte Sibilanten, vi sibilant khẩu cái hóa, ja 口蓋化した歯擦音; zh already correctly says 舌叶.)` — These are palato-alveolar initials, not palatalised ones. The row's own IPA writes them tʃ/ʃ/ʒ (竹 tʃuk̚˥, 一 ʒit̚˥), and the zh description correctly calls them 舌叶 sounds. 'Like Mandarin' adds to the confusion, because Mandarin zh/ch/sh are retroflex, not palato-alveolar. The de and vi texts go further and say Sixian 'lacks' these sibilants, when Sixian simply has ts/s in the same words. (source: Row hak_hl cells 竹 zhuk /tʃuk̚˥/, 一 yit /ʒit̚˥/ (dump.js); the row's own zh description (舌叶塞擦音); en.wikipedia 'Hailu dialect' (confirms 7 tones, Xie & Huang 2012 p.119; no inventory that contradicts this); low)
2. 央 (gloss) [meta] `"sw":"kitovu"` → `"sw":"katikati"` — The basic meaning of Swahili kitovu is 'navel'. 'Centre' is only its figurative use (kitovu cha mji). For the same 中央 sense, HAN_SENSE_LABELS 中:1 uses 'Katikati (中央)', so the 央 gloss is both misleading and inconsistent with that label. (source: hanmap_data.js HAN_SENSE_LABELS["中:1"].sw = "Katikati (中央)"; standard Swahili lexicography (TUKI Kamusi: kitovu = navel); low)
3. 毛 (gloss) [meta] `"sw":"nywele"` → `"sw":"manyoya, nywele"` — The English gloss is 'hair, fur' (body hair and animal fur, since head hair is 髮). Swahili nywele means head hair specifically. Fur and body hair is manyoya, so the Swahili gloss misses the fur sense that the other languages cover (ru шерсть, fr poil, es pelo). (source: HAN_DATA["毛"].en.gloss = "hair, fur"; TUKI Kamusi (nywele = hair of the head; manyoya = fur/feathers); low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — Confirmed. The b/g/z initials come from Middle Chinese nasal and 日 initials: 馬 is 明 with Wiktionary mn-t bhê2 (vernacular) next to ma2 (literary), 牛 is 疑 with mn-t ghu5, and 二 is 日 with mn-t ri6. The row's own cells show that the Middle Chinese voiced obstruents lost their voicing: 地 ti¹¹ and 茶 te⁵⁵. So 'kept' misleads readers. Each of the 19 UI sentences is rewritten to say the initials come from nasal and 日 initials, that the old voiced obstruents became voiceless (地 ti, 茶 te), and that nasal vowels and -p are kept. The examples and the rest of each description are unchanged. No closed review covers this. [checked: Wiktionary raw 馬 (mn-t=bhê2/ma2/ma6), 牛 (mn-t=ghu5), 二 (mn-t=ri6/ri7/no6); dump.js nan_th 地 ti¹¹, 茶 te⁵⁵, 馬 be⁵³, 牛 gu⁵⁵, 二 zi³⁵]
1. APPLY (applied by orchestrator) — Confirmed from the row's own IPA: 竹 zhuk tʃuk̚˥, 一 yit ʒit̚˥, 中 zhûng tʃuŋ˥˧, 水 shúi ʃui˨˦. These are palato-alveolar consonants, not palatalized ones. Mandarin zh/ch/sh are retroflex, so 'like Mandarin' is wrong. The sister row hak_tw (Sixian) has 竹 tsuk and 一 it. The ja and ko texts were also garbled: they said Sixian uses these sounds. All 19 UI clauses are rewritten to describe a palato-alveolar series zh/ch/sh/y [tʃ tʃʰ ʃ ʒ], give the row's examples, and contrast them with Sixian ts/tsʰ/s or no initial, using hak_tw 竹 zug and 一 id. The 7-tone claim is unchanged. [checked: dump.js hak_hl 竹/一/中:1/水 and hak_tw 竹 zug5 tsuk̚˨, 一 id5 it̚˨; hak_hl description block (all 19 UI languages)]
2. HOLD — Wiktionary (Swahili) lists 'focus, center' as a sense of kitovu, alongside navel. So kitovu for 央 'centre' is not an error. The other languages gloss 央 as 'centre' (pusat, Zentrum, центр), which matches kitovu better than katikati ('middle'). The sense label 中:1 is a different entry, so the two need not match.
3. APPLY (applied by orchestrator) — According to Wiktionary, nywele is the plural of unywele, which means hair on the human head. Manyoya is the plural of unyoya, which covers fur and animal hair. The 毛 gloss in other languages means body hair or fur (ru шерсть, th ขน, id bulu), so adding manyoya fills the missing fur sense. The old string is unique in the file. [checked: Wiktionary raw nywele, unywele, unyoya (Swahili sections); hanmap_data.js 毛 gloss line]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED All 19 UI sentences now say the b/g/z initials come from Middle Chinese nasal and 日 initials, and that the old voiced obstruents became voiceless (地 ti, 茶 te). This matches the row's cells and Wiktionary mn-t bhê2/ghu5/ri6.
1. ✓ CLOSED The sounds are now called palato-alveolar (舌叶/后部歯茎) [tʃ tʃʰ ʃ ʒ], with examples from the row's own IPA and a contrast against hak_tw's ts/s and zero initial. The wrong 'like Mandarin' comparison is gone in every language.
2. △ ACCEPTED The hold is reasonable. Swahili Wiktionary lists 'centre/focus' as a sense of kitovu, and the 中:1 sense label is a separate entry, so the two do not need to match.
3. ✓ CLOSED 'manyoya, nywele' covers both fur and hair, matching the en gloss 'hair, fur'.

**File status: CLOSED**

