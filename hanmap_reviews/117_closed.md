# Han Map review 117 — rally 2027-01-03 round 17 of 20 (星江虎蝶角門讀酸前)

10 threads: nine row-group slices (reviewer → worker → reviewer re-evaluation) and one meta/gloss slice. Edits are applied by the orchestrator only when the worker verified them against the row's own cited source and the reviewer did not push back.

Applied 29 edit(s); 0 edit(s) could not be applied (current value had changed or was mistyped) and are listed at the end.

## Slice mandarin (zh,zh_sc,zh_cd,zh_cq,zh_xa,zh_km,zh_jn,zh_kf,zh_hf,zh_nj,zh_jh,zh_tj,zh_lz,zh_db,zh_wh,zh_jiao,zh_gl,dng,zh_tw,zh_yuan,zh_phagspa)

### Reviewer self-introduction (ペルソナ自己紹介)
I review Mandarin dialect data. For this slice I checked every cell against the row's own cited source: the MCPDict town tables (濟南, 開封, 合肥, 揚州, 蘭州, 哈爾濱, 武漢, 青島, 西安, 昆明) and the Wiktionary zh-pron lines m-s, m-x, m-nj and dg, including the rendered IPA and the Module:zh/data/dial-pron/角 dialect data.

### Issues found
0. 角 zh_kf [surface] `surface "jiao⁴⁴", ipa "tɕyo˦˦"` → `surface "juo⁴⁴" (IPA tɕyo˦˦ unchanged). This spells tɕyo the way zh_sc and zh_cd already do (角 文讀 juo²¹ / tɕyo˨˩). The zh_kf row has no earlier yo syllable to copy from.` — The surface does not match the cell's own IPA. 'jiao' stands for tɕiau, but the IPA and the source have tɕyo. The cited table has no tɕiau reading for 角 at all, so the pinyin spelling was carried over from Standard Mandarin. (source: MCPDict tools/tables/output/開封.tsv: '角 tɕyo3 ~落' and '角 tɕyo1 菜~'. Tone 3 = 44 per the zh_kf meta.; medium)
1. 角 zh_nj [variants] `only the main cell goq⁵ / kɔʔ˥, no variants` → `keep the main cell. Add variants [{surface:'goq⁵', ipa:'kɔʔ˥', label:'白讀', native:''}, {surface:'jioq⁵', ipa:'tɕiɔʔ˥', label:'文讀', native:''}]. The ɔ follows the row's own spelling (雀 cioq⁵ / tsʰiɔʔ˥, and the current 角 kɔʔ). The row already has a 白讀/文讀 pair (去 ki⁴⁴ / qu⁴⁴).` — The cited Wiktionary Nanjing line gives two readings and labels them itself. The cell shows only the vernacular one, so the literary reading is missing. (source: en.wiktionary 角 raw wikitext: '|m-nj=go̊q/jio̊q', '|m-nj_note=go̊q - vernacular; jio̊q - literary'. Expanded: Nanjing Pinyin goq⁵ / jioq⁵, Sinological IPA /koʔ⁵/, /t͡ɕioʔ⁵/.; medium)
2. 角 zh_jn [empty-cell] `empty` → `surface 'jue²¹³', ipa 'tɕyə˨˩˧'. Optionally also add variants [{surface:'jue²¹³', ipa:'tɕyə˨˩˧', label:''}, {surface:'jiao²¹³', ipa:'tɕiɔ˨˩˧', label:'又讀'}], using the neutral pattern of 綠 zh_jn. The spelling follows the row: 雀 que / tɕʰyə and 橋 qiao / tɕʰiɔ.` — The cell is empty, but both cited sources have 角. Wiktionary's Jinan dialect data gives exactly two readings, tɕyə213 and tɕiɔ213. Both also appear in the 濟南 table as tone 1, which is 213 in this row. tɕyə comes first in Wiktionary and is the ordinary 角 reading. The table lists six readings and marks none of them, which is probably why the new-characters batch (review 99) left the cell empty. Low severity, because picking the main reading is a judgment call. (source: Wiktionary Module:zh/data/dial-pron/角, Jinan slot: 't͡ɕyə213|t͡ɕiɔ213'. MCPDict tools/tables/output/濟南.tsv: 角 tɕia1, tɕyə1, tɕiɔ1, kə1, tɕia3, tɕyə3. 陰平 = 213 per the zh_jn meta.; low)
3. 虎 zh_sc [variants] `only the main cell fu⁵³ / fu˥˧, no variants. zh_cd is the same: fu⁵³ / fu˥˧.` → `keep the main cell. Add variants [{surface:'fu⁵³', ipa:'fu˥˧', label:''}, {surface:'hu⁵³', ipa:'xu˥˧', label:'又讀'}] to zh_sc, and the same pair to zh_cd, whose Wiktionary Sichuanese line is Chengdu-based. This follows the unlabeled-pair precedent of 足 and 龜 in these rows (reviews 109 and 113). The row writes x- as h- in the surface (蟹 hai⁵³ / xai˥˧).` — The cited Wiktionary Sichuanese (Chengdu) line gives two readings and no note on which is colloquial or literary. The cell has only fu3. (source: en.wiktionary 虎 raw wikitext: '|m-s=fu3/hu3'. Expanded: Chengdu, Sichuanese Pinyin fu³ / hu³.; low)
4. 角 zh_hf [variants] `only the main cell gaq⁴ / kɐʔ˦, no variants` → `keep the main cell. Add variants [{surface:'gaq⁴', ipa:'kɐʔ˦', label:'白讀', native:''}, {surface:'jueq⁴', ipa:'tɕyɐʔ˦', label:'文讀', native:''}]. The spelling follows the row: 雀 queq⁴ / tɕʰyɐʔ˦ and 學 xueq⁴ / ɕyɐʔ˦. The row already has 白讀/文讀 on 虹.` — The cited 合肥 table gives a second reading, tɕyɐʔ7, marked 新音 ('new reading'), which is the literary palatalised layer. Wiktionary's Hefei dialect data also lists both readings, tɕyɐʔ5 and kɐʔ5. The cell shows only kɐʔ. Low severity: the table says 新音 rather than 文, so the 白讀/文讀 label is the orchestrator's call, and 又讀 is the fallback. (source: MCPDict tools/tables/output/合肥.tsv: '角 kɐʔ7' and '角 tɕyɐʔ7 新音'. Wiktionary Module:zh/data/dial-pron/角, Hefei slot: 't͡ɕyɐʔ5|kɐʔ5'.; low)

### Worker round-1 response (作業者ラウンド1)
0. HOLD — The IPA tɕyo˦˦ is correct: the 開封 table has 角 tɕyo3 (~落), and tone 3 is 44 in this row. But the zh_kf surface column does not spell the local syllable. It gives the Standard Mandarin pinyin of the matching reading, plus the Kaifeng tone. The row does this throughout: 百 bai²⁴ / pɛ˨˦, 白 bai⁵³ / pɛ˥˧. The table's gloss ~落 is 角落, which is jiǎoluò in Mandarin, so 'jiao' is the right cognate spelling under this convention. 'juo' is not standard pinyin at all; it is the Sichuan rows' spelling, not this row's. Changing this cell would mean changing the row's romanization policy (百 and 白 too), which is a convention decision, not a data error. [checked: MCPDict tools/tables/output/開封.tsv: 角 tɕyo3 ~落; 角 tɕyo1 菜~. zh_kf meta: 'the romanization spells each syllable as in standard pinyin'. Row cells 百 bai/pɛ and 白 bai/pɛ.]
1. APPLY (applied by orchestrator) — The row cites Wiktionary (Nanjing). Its raw wikitext has '|m-nj=go̊q/jio̊q' and '|m-nj_note=go̊q - vernacular; jio̊q - literary', and the dial-pron Nanjing slot reads 'koʔ5|t͡ɕioʔ5'. The cell has only the vernacular reading. The spelling follows the row, which writes o̊ as ɔ: 學 xioq⁵ / ɕiɔʔ˥. The vernacular main cell is kept, and the variant order is 白讀 then 文讀, as on 去 zh_nj. [checked: en.wiktionary 角 raw (lines 59–60); Module:zh/data/dial-pron/角 Nanjing slot koʔ5|t͡ɕioʔ5; no decision on this cell in the closed reviews]
2. APPLY (applied by orchestrator) — Two of the row's own cited sources have 角. Wiktionary's Jinan slot gives exactly 't͡ɕyə213|t͡ɕiɔ213', with tɕyə first. The 濟南 table has both readings in tone 1 (陰平 = 213), among six unmarked readings. Review 99 left no recorded reason for the empty cell. The main cell is tɕyə, the first Wiktionary reading. The unlabeled/又讀 pair copies the row's 綠 pattern. Spelling: 雀 que²¹³ / tɕʰyə˨˩˧ and 橋 qiao⁴² / tɕʰiɔ˦˨. [checked: Module:zh/data/dial-pron/角 Jinan slot; MCPDict tools/tables/output/濟南.tsv: 角 tɕia1 tɕyə1 tɕiɔ1 kə1 tɕia3 tɕyə3]
3. APPLY (applied by orchestrator) — zh_sc and zh_cd both cite Wiktionary, and its Sichuanese line (Chengdu-based) has '|m-s=fu3/hu3' with no note, so the neutral unlabeled/又讀 label applies, as on 足 (review 109). Tone 3 is 53 in these rows, and the rows write x- as h- (蟹 hai⁵³ / xai˥˧). The main cell fu⁵³ is kept. The MCPDict 成都 table has only fuᶹ3, which supports fu as the main reading. [checked: en.wiktionary 虎 raw line 39 '|m-s=fu3/hu3'; MCPDict tools/tables/output/成都.tsv: 虎 fuᶹ3]
4. APPLY (applied by orchestrator) — The row's cited 合肥 table has '角 kɐʔ7' and '角 tɕyɐʔ7 新音', and the Wiktionary Hefei slot has 't͡ɕyɐʔ5|kɐʔ5'. So the second reading is sourced twice. Neither source says 白/文, so I used the neutral unlabeled/又讀 pattern rather than 白讀/文讀, and kept the main cell gaq⁴. Spelling follows 雀 queq⁴ / tɕʰyɐʔ˦. The checked tone is ˦, the same as the current cell. [checked: MCPDict tools/tables/output/合肥.tsv; Module:zh/data/dial-pron/角 Hefei slot]

### Reviewer round-2 response (再評価 round-2)
0. △ ACCEPTED The hold is reasonable. The zh_kf meta says the surface spells each syllable as in standard pinyin (百 bai / pɛ), so 'jiao' follows the row's convention and the IPA tɕyo˦˦ is correct.
1. ✓ CLOSED Fixed correctly. The 白讀 goq⁵ / kɔʔ˥ and 文讀 jioq⁵ / tɕiɔʔ˥ variants match the Wiktionary m-nj line and its note, and the ɔ follows the row's spelling on 學.
2. ✓ CLOSED Fixed correctly. The main cell tɕyə˨˩˧ and the 又讀 tɕiɔ˨˩˧ variant match the Wiktionary Jinan slot and the 濟南 table (tone 1 = 213). The spelling follows 雀 and 橋.
3. ✓ CLOSED Fixed correctly. The unlabeled fu⁵³ plus 又讀 hu⁵³ / xu˥˧ pair matches m-s=fu3/hu3 and the pattern on 足.
4. ✓ CLOSED Fixed correctly. The neutral 又讀 label fits the table's 新音 marking. The values kɐʔ˦ and tɕyɐʔ˦ are sourced, and the spelling follows 雀.

**File status: CLOSED**

## Slice yue-pinghua (yue,yue_ts,yue_gz,yue_dg,yue_nn,yue_bb,yue_dz,yue_zs,yue_hk,yue_mo,cnp,cnp_gl,cnp_jh,cnp_sg)

### Reviewer self-introduction (ペルソナ自己紹介)
I review Yue and Pinghua dialects. For this slice I checked every cell against the MCPDict town table each row cites (台山, 化州, 東莞, 南寧, 博白, 儋州白讀/文讀, 中山, 南寧亭子, 臨桂兩江, 嘉禾普滿, 韶關犁市) and against Wiktionary zh-pron (c, c-t, c-dg).

### Issues found
0. 角 yue_ts [empty-cell] `(empty)` → `surface gok1, ipa kɔk̚˧˧` — The cell is empty, but the row's cited MCPDict 台山 table has the character. Its plain, unglossed entry is kɔk8. The other entries are 2b (豆~) and 10b (菱~), which are changed tones, and 10 (三~, ~落). Other yue_ts cells show how table tones map to row tones: table 8 = row tone 1 = 33 (鐵 het8 → het1 het̚˧˧; 百 pak8 '一~' → bak1 pak̚˧˧; 八 pat8 → bat1). Table 7 = row tone 2 = 55 (國 kɔk7 → gok2 kɔk̚˥˥). So 角 kɔk8 becomes gok1 / kɔk̚˧˧, spelled like the row's 國 gok2. This also fits the regular 下陰入 reflex (Cantonese gok3, Taishan 八 bat1). Wiktionary's c-t field for 角 is blank, which probably explains the gap. No closed review mentions 角 for yue_ts. (source: MCPDict tools/tables/output/台山.tsv: 角 kɔk2b 豆~; 角 kɔk8 (no gloss); 角 kɔk10 三~,~落; 角 kɔk10b 菱~. Mapping checked in the same table: 鐵 het8, 百 pak8, 國 kɔk7, against yue_ts cells het1/bak1/gok2. Wiktionary 角 raw: no c-t value.; medium)
1. 星 yue_ts [variants] `surface lhen1 / ipa ɬen˧˧, no variants` → `Keep headline lhen1 / ɬen˧˧ (literary headline, as in 青 ten1 and 城 sen3). Add variants: 白讀 lhiang1-4 / ɬiaŋ˨˩, then 文讀 lhen1 / ɬen˧˧. The orchestrator should pick the surface spelling for the changed tone: Wiktionary's verbatim 'lhiang1-4', or 'lhiang4' to keep the row's digit=contour pattern.` — The cell is missing its colloquial reading. The row's main cited source, Wiktionary (Taishanese), gives |c-t=lhiang1-4,lhen1 with the note 'lhiang1-4 - vernacular; lhen1 - literary'. The rendered Sinological IPA is /ɬiaŋ³³⁻²¹/, /ɬen³³/. The row already pairs 白讀/文讀 this way for 青 (tiang1/ten1) and 城 (siang3/sen3). The row's other cited source, MCPDict 台山, confirms the reading as 星 ɬiaŋ5. Table tone 5 is row tone 4 = 21 (review 108: 馬 ma5 = c-t ma4), which matches the ⁻²¹ surface of the changed tone. So the IPA is ɬiaŋ˨˩. No yue_ts cell has a changed tone yet, so the spelling of the surface needs a decision. (source: https://en.wiktionary.org/w/index.php?title=星&action=raw ('|c-t=lhiang1-4,lhen1', '|c-t_note=lhiang1-4 - vernacular; lhen1 - literary'); rendered page IPA /ɬiaŋ³³⁻²¹/, /ɬen³³/; MCPDict tools/tables/output/台山.tsv: 星 ɬen1, 星 ɬiaŋ5; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — The dump shows the yue_ts 角 cell is empty. The row's cited MCPDict 台山 table has 角 kɔk8 with no gloss; the other entries are changed tones 2b/10b and tone 10 in 三~. I checked the tone mapping against cells in this row: 鐵 het8 is het1 het̚˧˧, 百 pak8 (一~) is bak1 pak̚˧˧, 八 pat8 is bat1 pat̚˧˧, and 國 kɔk7 is gok2 kɔk̚˥˥. So table tone 8 is row tone 1, ˧˧, and 角 becomes gok1 / kɔk̚˧˧, spelled like 國 gok2. Wiktionary's |c-t= is empty, which is why the cell was never filled. No closed review mentions 角 for yue_ts. [checked: MCPDict tools/tables/output/台山.tsv (角 kɔk2b/kɔk8/kɔk10/kɔk10b; 鐵 het8; 百 pak8; 八 pat8; 國 kɔk7); Wiktionary 角 raw (|c-t= empty); dump of yue_ts 角,鐵,百,八,國]
1. APPLY (applied by orchestrator) — Wiktionary's raw wikitext gives |c-t=lhiang1-4,lhen1 with the note 'lhiang1-4 - vernacular; lhen1 - literary'. MCPDict 台山 independently lists 星 ɬen1 and ɬiaŋ5. In this row, table tone 5 is row tone 4 ˨˩ (馬 ma5 is ma4 ᵐba˨˩, review 108). So the colloquial reading is ɬiaŋ˨˩, and 'lhiang4' follows the row's digit=contour convention, supported directly by MCPDict's plain tone-5 entry. I used lhiang4, not the verbatim 'lhiang1-4', because no yue_ts cell uses hyphenated sandhi notation. The headline stays literary lhen1 / ɬen˧˧, and the variant pair follows the 白讀/文讀 pattern of 青 and 城. [checked: https://en.wiktionary.org/w/index.php?title=星&action=raw (|c-t=lhiang1-4,lhen1; c-t_note); MCPDict 台山.tsv (星 ɬen1, 星 ɬiaŋ5; 馬 ma5); dump of yue_ts 星, 馬 ma4 ᵐba˨˩, 城 variants structure]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED Applied gok1 / kɔk̚˧˧. This matches the plain 台山 entry kɔk8 and the row's mapping of table tone 8 to row tone 1 (鐵, 百, 八).
1. ✓ CLOSED Added the pair 白讀 lhiang4 / ɬiaŋ˨˩ and 文讀 lhen1 / ɬen˧˧; the headline stays literary. The IPA agrees with Wiktionary's sandhi-final ²¹ and with MCPDict's tone-5 entry. The spelling lhiang4 follows the row's digit-equals-contour convention, which is a reasonable choice.

**File status: CLOSED**

## Slice min (nan,nan_qz,nan_te,nan_pn,nan_xm,nan_zz,nan_hai,nan_lei,nan_sg,nan_my,nan_ph,nan_th,cdo,cdo_fa,mnp,mnz,cpx,msj)

### Reviewer self-introduction (ペルソナ自己紹介)
I review Southern, Eastern, Northern and Central Min rows by checking each cell against the row's own cited sources: MCPDict town tables (汕頭, 海口, 漳州, 福安, 永安, 將樂, 檳城閩南話) and the Wiktionary zh-pron raw wikitext. I only raise gaps that a cited source actually lists.

### Issues found
0. 蝶 nan_zz [variants] `surface tia̍p, ipa tiap̚˩˨˩, no variants` → `Add variants [白讀 ia̍h / iaʔ˩˨˩ ; 文讀 tia̍p / tiap̚˩˨˩]. Keep tia̍p as the main cell, as nan, nan_qz and nan_xm do for 蝶. The tone follows the row's own 陽入 121, as in 學 o̍h oʔ˩˨˩ and the 白讀 舌 tsi̍h tsiʔ˩˨˩.` — The vernacular reading ia̍h (尾蝶 'butterfly') is missing. nan, nan_qz and nan_xm already show the 白讀 ia̍h / 文讀 tia̍p pair. The row's own MCPDict Zhangzhou table lists iaʔ8 next to tiap8. (source: MCPDict tools/tables/output/漳州.tsv: 蝶 tiap8 ; 蝶 iaʔ8 '替字,尾~:蝴蝶'. Wiktionary 蝶 action=raw: |mn=ia̍h/tia̍p, |mn_note=ia̍h - vernacular; tia̍p - literary. Caveat: MCPDict marks iaʔ8 as 替字 (a stand-in character), so the orchestrator may prefer to hold this.; low)
1. 星 nan_pn [variants] `surface tshenn, ipa tsʰɛ̃˦˦, no variants` → `Add variants [白讀 tshenn / tsʰɛ̃˦˦ ; 文讀 sing / seŋ˦˦]. This copies the row's own 生 pair exactly (白讀 senn sɛ̃˦˦ / 文讀 sing seŋ˦˦).` — Wiktionary, a source the row cites, tags Penang for both chheⁿ (vernacular) and seng (literary), but the row shows only the vernacular reading. The row already records 白讀/文讀 pairs for about 50 characters, including the parallel 生. (source: Wiktionary 星 action=raw line 55: |mn=...zz,ct,yl,tn,kh,tc,sg,pn:chheⁿ/.../ml,jj,na,ha,yc,zp,tw,pn:seng, and line 56: seng - literary. Caveat: MCPDict 檳城閩南話.tsv has only 星 tsʰɛ̃1, so only the Wiktionary source supports the literary reading.; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — The row's own cited table (MCPDict 漳州.tsv) lists 蝶 iaʔ8 ('尾~:蝴蝶') next to tiap8. Wiktionary 蝶 gives |mn=ia̍h/tia̍p with the note 'ia̍h - vernacular; tia̍p - literary'. The 替字 note means the etymon is uncertain, but the reading itself is attested. nan, nan_qz and nan_xm already carry the same 白讀 ia̍h / 文讀 tia̍p pair. The tone uses the row's 陽入 121 (˩˨˩), as in 舌 白讀 tsi̍h tsiʔ˩˨˩ and 學 o̍h oʔ˩˨˩. The main cell is unchanged. No closed review covers 蝶 in this row. [checked: MCPDict tools/tables/output/漳州.tsv (fetched): '蝶 tiap8', '蝶 iaʔ8 替字,尾~:蝴蝶'; Wiktionary 蝶 action=raw lines 31-32; dump of nan/nan_qz/nan_xm 蝶 and of nan_zz 舌/學]
1. APPLY (applied by orchestrator) — Wiktionary, which this row cites, tags pn for both chheⁿ (vernacular) and seng (literary) under 星. The row's 生 pair gives the Penang literary form exactly: sing / seŋ˦˦ (the Wiktionary 生 entry also tags pn for seng). MCPDict 檳城閩南話 has only the vernacular tsʰɛ̃1 for 星, so it neither confirms nor contradicts the literary reading. The main cell stays as tshenn, matching the nan_zz 星 layout (白讀 first, 文讀 second). [checked: Wiktionary 星 action=raw lines 55-56 (pn:chheⁿ ... pn:seng; 'seng - literary'); Wiktionary 生 line 81 (pn:seng); MCPDict 檳城閩南話.tsv: 星 tsʰɛ̃1, 生 sɛ̃1- / seŋ1=; dump of nan_pn 生]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED The edit matches the proposal. It adds 白讀 ia̍h iaʔ˩˨˩ and 文讀 tia̍p tiap̚˩˨˩, and the main cell is unchanged. Both readings are listed in 漳州.tsv. The tone follows the row's 陽入.
1. ✓ CLOSED The edit matches the proposal and copies the row's 生 pair: 白讀 tshenn tsʰɛ̃˦˦ and 文讀 sing seŋ˦˦. Wiktionary tags pn for seng (literary).

**File status: CLOSED**

## Slice wu-hui (wuu,wuu_nb,wuu_sz,wuu_wz,wuu_qt,wuu_hz,wuu_jx,wuu_jh,wuu_xc,czh,czh_jx,czh_wy,wxa)

### Reviewer self-introduction (ペルソナ自己紹介)
I review Wu and Huizhou rows, and I check every cell against the row's own cited MCPDict town table or Wiktionary zh-pron data. I only report a change when the cited source itself shows it.

### Issues found
0. 江 wuu_sz [variants] `surface kaon1 / ipa kɑ̃˦˦, no variants` → `Keep the main cell kaon1 / kɑ̃˦˦. Add variants [{surface:'kaon1', ipa:'kɑ̃˦˦', label:'白讀'}, {surface:'ciaon1', ipa:'tɕiɑ̃˦˦', label:'文讀'}]. The IPA follows the row's own aon = ɑ̃ spelling (kaon1 = kɑ̃˦˦) and tone 1 = ˦˦. The same 白讀/文讀 pair is already used for 江 in the Shanghai row (kaon1 / cian1).` — The Suzhou literary reading of 江 is missing. The row cites Wiktionary (Suzhou Wu), which gives both sz:1kaon and sz:1ciaon. MCPDict 蘇州 also lists tɕiɑ̃1 alongside kɑ̃1. This row already records 白讀/文讀 pairs for 26 characters (家 ka1/cia1, 花 ho1/hua1, 下 gho6/shia3), so the missing 文讀 is a gap. (source: en.wiktionary 江 raw zh-pron, line 63: |w=...;sh,sz,...:1kaon;sz,cm:1ciaon;... MCPDict tools/tables/output/蘇州.tsv: 江 kɑ̃1, 江 tɕiɑ̃1, 江 tɕiã1; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — I checked both sources. The en.wiktionary 江 zh-pron |w= line has sz in both sh,sz,...:1kaon and sz,cm:1ciaon. The MCPDict 蘇州.tsv table lists 江 as kɑ̃1, tɕiɑ̃1 and tɕiã1. So Suzhou has both a colloquial (白讀) and a literary (文讀) reading, and the row already marks such pairs (家 has ka1 白讀 and cia1 文讀). The dump shows wuu_sz 江 = kaon1 / kɑ̃˦˦ with no variants. The IPA tɕiɑ̃˦˦ copies MCPDict's tɕiɑ̃1 and writes tone 1 as ˦˦, as the row already does (kaon1 = kɑ̃˦˦, cia1 = tɕiɑ˦˦). The main cell stays the 白讀 kaon1, as in the Shanghai (wuu) row. No closed review touches wuu_sz 江. [checked: https://en.wiktionary.org/w/index.php?title=江&action=raw (line 63, |w=); https://raw.githubusercontent.com/osfans/MCPDict/master/tools/tables/output/蘇州.tsv (江 rows); dump of wuu_sz 江 and 家]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED The edit is correct. The main cell stays kaon1 / kɑ̃˦˦. The 文讀 variant ciaon1 / tɕiɑ̃˦˦ matches Wiktionary's sz:1ciaon, moved into the row's digit-final style, and MCPDict 蘇州 tɕiɑ̃1, with tone 1 written ˦˦ as elsewhere in the row. The 白讀/文讀 labels follow the row's existing pairs.

**File status: CLOSED**

## Slice hakka-gan-xiang (hak_cn,hak_tw,hak_hl,hak_hy,hak_she,gan,gan_yc,gan_ja,gan_fz,gan_yt,hsn,hsn_sf,hsn_hy,hsn_ld)

### Reviewer self-introduction (ペルソナ自己紹介)
I review Hakka, Gan and Xiang dialect data. For this slice I checked every cell against the row's own cited source: the MCPDict town tables (景寧鄭坑, 南昌, 宜春, 吉安, 臨川, 鷹潭, 雙峰, 衡陽, 婁底) and English Wiktionary zh-pron (h= pfs/hrs/gd, x=, x-l= with their _note labels). 小學堂 did not respond, so the 沙頭角 cells were not re-checked this round.

No issues found.

**File status: CLOSED**

## Slice jin-historical (cjy,cjy_dt,cjy_cz,cjy_lv,cjy_xz,och,zh_han,zh_tang,pst)

### Reviewer self-introduction (ペルソナ自己紹介)
I review the Jin and historical rows. I check each cell against the row's own cited MCPDict town table (大同, 長治, 離石, 忻州, 太原) and against Wiktionary's Baxter–Sagart and Middle Chinese data modules. StarLing did not respond this session, so I did not check the zh_han and pst cells.

### Issues found
0. 前 cjy [variants] `白讀 variant: surface jie¹¹, ipa tɕie˩˩ (文讀 is qhie¹¹ / tɕʰiɛ˩˩)` → `白讀 variant ipa tɕiɛ˩˩ (surface jie¹¹ unchanged)` — The IPA for the 白讀 variant has the vowel e, but the source has ɛ. In this row the romanization 'ie' stands for iɛ, as in the 文讀 qhie¹¹ = tɕʰiɛ˩˩, so the IPA does not match its own surface. (source: MCPDict output/太原.tsv: 前 tɕiɛ1- (白) / tɕʰiɛ1= (文); medium)
1. 角 cjy_xz [empty-cell] `empty` → `main tɕiɛʔ⁴³ / ipa tɕiɛʔ˦˧, plus variants tɕiɔ³¹³ / tɕiɔ˧˩˧ and tɕiɛʔ⁴³ / tɕiɛʔ˦˧. The source does not mark either reading as 白 or 文. Round 1xx labeled 去 in this row 白讀/文讀 by inference, so the orchestrator should choose labels the same way or use neutral ones.` — The row's own cited source has 角, so the cell should not be empty. The source gives two readings and glosses neither. tɕiɛʔ7 is the regular entering-tone reading (清入), and tɕiɔ1 is the shu-sheng reading (tone 1 = 313). (source: MCPDict output/忻州.tsv: 角 tɕiɔ1; 角 tɕiɛʔ7. Raw data/忻州秀容.tsv: line 195 tɕ[1]…角…, line 392 tɕ[7]…脚觉角…; medium)
2. 虎 cjy_dt [variants] `xu⁵⁴ / xu˥˦ (no variants)` → `Keep main xu⁵⁴. Add variants: label '老~' (老虎) xuəʔ³² / xuəʔ˧˨, and label '~皮' xu⁵⁴ / xu˥˦.` — The source gives a separate reading for 'tiger' in its everyday word 老虎: xuəʔ, entering tone 7 = 32. xu3 is glossed only for 虎皮. The cell shows only the 虎皮 reading. (source: MCPDict output/大同.tsv: 虎 xu3 '~皮'; 虎 xuəʔ7 '老~'. Tone values from the row meta: 3=54, 7=32.; low)
3. 星 cjy_xz [variants] `ɕiəŋ³¹³ / ɕiəŋ˧˩˧ (no variants)` → `Add variants: ɕi³¹³ / ɕi˧˩˧ (colloquial, no nasal) and ɕiəŋ³¹³ / ɕiəŋ˧˩˧. This matches the 白讀/文讀 pattern that the cjy and cjy_lv rows already use for 星, but the source does not label these readings.` — The source lists a second, non-nasal reading of 星 that the cell leaves out. cjy (ɕi/ɕiŋ) and cjy_lv (sɿ/ɕiʌŋ) already show both readings as variants. (source: MCPDict output/忻州.tsv: 星 ɕi1; 星 ɕiəŋ1. Raw data/忻州秀容.tsv: line 19 ɕ[1]…星腥, line 340 ɕ[1]…星腥醒…; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — MCPDict 太原.tsv gives 前 tɕiɛ1- (白) and tɕʰiɛ1= (文). The 白讀 variant's IPA tɕie˩˩ has e where the source has ɛ, and the row writes 'ie' for iɛ (the 文讀 qhie¹¹ = tɕʰiɛ˩˩). Only the 白讀 ipa changes. The surface and the 文讀 entry stay as they are. [checked: MCPDict tools/tables/output/太原.tsv (fetched): 前 tɕiɛ1-; 前 tɕʰiɛ1=; dump of cjy 前]
1. APPLY (applied by orchestrator) — The row's cited source has 角, so the cell should not be empty. 忻州.tsv gives 角 tɕiɔ1 and 角 tɕiɛʔ7 with no glosses. The raw 忻州秀容 data files 角 under tɕ[1] (line 195) and under tɕ[7] with 脚觉 (line 392), again with no 白/文 marks. Tone values come from the meta: 1=313, 7=43. Main cell is tɕiɛʔ⁴³, the regular entering-tone reading. Neither source says which reading is vernacular, so I follow the review-111 precedent for unglossed alternates and label both variants with the neutral 又讀. The main reading comes first. I'm not using 白讀/文讀. [checked: MCPDict tools/tables/output/忻州.tsv: 角 tɕiɔ1; 角 tɕiɛʔ7. tools/tables/data/忻州秀容.tsv lines 195 and 392. cjy_xz meta tone values. hanmap_reviews/111_closed.md (又讀 precedent)]
2. APPLY (applied by orchestrator) — MCPDict 大同.tsv gives 虎 xu3 '~皮' and 虎 xuəʔ7 '老~'. Meta tones are 3=54 and 7=32. The cell currently shows only the 虎皮 reading, and 'tiger' itself, as in 老虎, is read xuəʔ³². The main cell stays xu⁵⁴ and both readings become variants. No variant label anywhere in the data contains '~', so I write the labels as full words, '虎皮' and '老虎', in the style of cjy_xz 下 ('上下'/'下降'). The main reading comes first. [checked: MCPDict tools/tables/output/大同.tsv: 虎 xu3 ~皮; 虎 xuəʔ7 老~. cjy_dt meta tone values. Variant label survey across HAN_VARIANTS]
3. APPLY (applied by orchestrator) — 忻州.tsv gives 星 ɕi1 and ɕiəŋ1. In the raw 忻州秀容 data, 星 appears at line 19 (ɕ[1] next to 西稀) and at line 340 (ɕ[1] next to 心星醒). Neither source marks 白 or 文. Taiyuan's table marks its ɕi as 白, but that comes from a different source, so I follow the review-111 precedent and use the neutral 又讀 label for both variants. The main reading ɕiəŋ comes first and the main cell is unchanged. [checked: MCPDict tools/tables/output/忻州.tsv: 星 ɕi1; 星 ɕiəŋ1. tools/tables/data/忻州秀容.tsv lines 19 and 340. hanmap_reviews/111_closed.md]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED Only the 白讀 ipa changes, to tɕiɛ˩˩. That matches 太原.tsv tɕiɛ1- and the row's own ie=iɛ convention. Surface and 文讀 are unchanged.
1. ✓ CLOSED Main tɕiɛʔ⁴³/˦˧ and the variants tɕiɛʔ7 and tɕiɔ1 (313) match 忻州.tsv and the meta tone values. The neutral 又讀 label fits the review-111 precedent for unglossed readings.
2. ✓ CLOSED Main xu⁵⁴ is kept, and the variants 虎皮 xu˥˦ and 老虎 xuəʔ˧˨ match the 大同.tsv glosses and tones 3=54 and 7=32. Writing the labels as full words follows the house style.
3. ✓ CLOSED Variants ɕiəŋ˧˩˧ and ɕi˧˩˧ both come from 忻州.tsv. The neutral 又讀 label is right because the source gives no 白/文 mark. The main cell is unchanged.

**File status: CLOSED**

## Slice japonic-koreanic (ja,ja_kun,ja_ojp,pja,ko,ko_kp,ko_hun,ko_mid,pko)

### Reviewer self-introduction (ペルソナ自己紹介)
Reviewer of Sino-Japanese and Sino-Korean layers. I check ja on-yomi layers (Go-on, Kan-on, Kan'yō-on), kun-yomi, historical-kana Old Japanese Go-on, Dongguk Jeongun readings, and hanja hun/eum against Wiktionary ja-readings, ko-hanja and okm entries.

No issues found.

**File status: CLOSED**

## Slice vietic-tai-hmong (vi,vi_c,vi_s,vi_nom,vi_ohan,za,za_sd,th,ptai,hmn,phm,paa)

### Reviewer self-introduction (ペルソナ自己紹介)
I review Tai, Vietic and Hmong-Mien data. I checked each cell against its row's cited sources: the MCPDict 邕寧百濟壯語 table, Wiktionary Vietnamese, Thai, Zhuang and White Hmong entries, and the Ratliff, Pittayaporn and Sidwell forms as Wiktionary cites them.

### Issues found
0. 江 za_sd [empty-cell] `(empty)` → `surface dah / ipa ta˧ / native 汏 (same word the row already gives for 川: dah/ta˧/汏)` — 江 'large river' is empty, but the row's own cited source has the everyday Zhuang word for river, with Sawndip forms listed. 江 is one of the 50 characters added in the latest batch. The row already fills the same word under 川, and vi_nom does the same thing (sông 滝 under both 川 and 江). The Sawndip form is the first one listed, 汏, matching the row's rule of taking the first listed form a font can render. The IPA follows the row's 川 cell. (source: en.wiktionary 'dah' (Zhuang, raw wikitext): Etymology 1, from Proto-Tai *daːᴮ 'river'; {{za-head|noun|汏|㳠|𭰃|他|驮|…}}, sense 'river'. Row already has 川 za_sd = dah / ta˧ / 汏.; low)
1. 江 hmn [empty-cell] `(empty)` → `surface dej / ipa de˥˨ (same as the row's 川 cell)` — 江 'large river' is empty, but the row's cited sources (Heimbach 1979; Wiktionary White Hmong) give dej for both 'water' and 'stream, river'. The row already uses dej / de˥˨ for 川. 江 is a new character from the latest batch, and other native-word rows (vi_nom sông) fill it with the same word as 川. (source: en.wiktionary 'dej' (White Hmong, raw wikitext): senses '# water', '# stream, river'; reference {{R:mww:Heimbach|page=34}}; etymology from Proto-Hmongic *ɢlæwᴬ 'river' (Ratliff 2010:274). Row already has 川 hmn = dej / de˥˨.; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — The dump shows 江 za_sd is empty and 川 za_sd = dah / ta˧ / 汏. The Wiktionary 'dah' Zhuang entry (Etymology 1, from Proto-Tai *daːᴮ 'river') has {{za-head|noun|汏|㳠|𭰃|...}} with the sense 'river'. 汏 is the first form listed and it renders, so it meets the row's first-renderable-form rule. IPA is copied from the row's existing 川 cell, not guessed. This is the row's own cited source (Wiktionary za-head, taken from 古壯字字典). No closed review covers 江 for za_sd. [checked: en.wiktionary.org/w/index.php?title=dah&action=raw (Zhuang section); row meta sources; dump of 江/川 za_sd]
1. APPLY (applied by orchestrator) — The dump shows 江 hmn is empty and 川 hmn = dej / de˥˨. The Wiktionary 'dej' White Hmong entry has the senses '# water' and '# stream, river', cites {{R:mww:Heimbach|page=34}}, and gives the etymology Proto-Hmongic *ɢlæwᴬ 'river'. Heimbach and Wiktionary are both among the row's own cited sources. IPA is copied from the row's existing 川 cell. No closed review covers 江 for hmn. [checked: en.wiktionary.org/w/index.php?title=dej&action=raw (White Hmong section, Heimbach p.34 ref); row meta sources; dump of 江/川 hmn]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED The edits match what I proposed: dah / ta˧ / 汏. They come from Wiktionary's 'dah' za-head entry (first renderable Sawndip form) and the IPA is copied from the row's own 川 cell.
1. ✓ CLOSED The edits match what I proposed: dej / de˥˨. They come from Wiktionary's 'dej' entry (sense 'stream, river', Heimbach p.34) and the IPA is copied from the row's own 川 cell.

**File status: CLOSED**

## Slice tb-tungusic-mongolic (bfs,bo_sino,txg,ptb,mnc,sjo,juc,ptung,pmgl,zkt)

### Reviewer self-introduction (ペルソナ自己紹介)
I review Tungusic and Mongolic rows, checking Möllendorff spelling and IPA against each row's own conventions, and I compare the Bai row against its MCPDict town table.

### Issues found
0. 虎 juc [ipa] `surface tasha; ipa taʃa; native —` → `ipa tasxa (surface tasha unchanged)` — The juc row says its forms are written in Möllendorff letters. In Möllendorff, 'sh' in tasha is s followed by h, not the digraph š, which is written š. Every other juc cell writes h as x: liwaha→liwaxa, šaha→ʃaxa, ilha→ilxa, abha→abxa, bethe→betxe. It also writes š as ʃ, so taʃa would mean the spelling 'taša'. Review 108 fixed this same s+h→š misreading in the mnc 虎 cell (now ᡨᠠᠰᡥᠠ, tasxa) and in the native script of sjo 虎, but it missed the juc 虎 cell, which still has the old IPA. (source: Wiktionary raw ᡨᠠᠰᡥᠠ (Manchu 'tiger', spelled s+h, citing Norman 2013), checked. Checked juc row IPA by a script over hanmap_data.js (liwaxa, ʃaxa, ilxa, betxe …). Review 108 APPLY note for the same misreading in mnc/sjo 虎 (hanmap_reviews/108_closed.md lines 219–226).; medium)
1. 星 juc [empty-cell] `(empty)` → `surface ošiha; ipa oʃïxa (as given by Wiktionary; orchestrator may normalise ï to the row's plain i if preferred); native —` — The juc row cites 'Wiktionary: Jurchen language entries', and Wiktionary has a Jurchen entry for 'star'. It is oʃïxa, inherited from Proto-Tungusic *xosikta, with Manchu usiha as its descendant. Both of those forms are already in this dataset (ptung 星 *xōsikta, mnc 星 usiha). The surface uses the row's own letter conventions: š for ʃ, as in 耳 šaha/ʃaxa, and h for x. The native cell follows the row's convention of '—'. (source: Wiktionary raw page oʃïxa (Jurchen noun 'star', from Proto-Tungusic *xosikta, after Alonso de la Fuente 2013, 北方人文研究 6 p.122; descendant mnc ᡠᠰᡳᡥᠠ usiha), checked. Wiktionary raw ᡠᠰᡳᡥᠠ gives the same cognate, 'compare juc oʃïxa'.; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — The juc row meta says its forms are written in Möllendorff letters, and that the Manchu spelling is kept where the glossary form matches Manchu. tasha is the Manchu spelling ᡨᠠᠰᡥᠠ, which is s+h. The mnc 虎 cell already has IPA tasxa after review 108. Every other juc cell writes h as x and š as ʃ: 耳 šaha gives ʃaxa and 足 bethe gives betxe. So taʃa would be the IPA of a spelling 'taša', which is not what the surface says. This fixes the IPA only; the surface stays. [checked: Wiktionary raw ᡨᠠᠰᡥᠠ (Manchu noun 'tiger', citing Norman 2013), fetched. Dumped the juc and mnc 虎 cells. Listed every juc cell with a script to confirm the h→x and š→ʃ convention (ilha ilxa, abha abxa, liwaha liwaxa, šaha ʃaxa).]
1. APPLY (applied by orchestrator) — The row cites 'Wiktionary: Jurchen language entries' as a source, and Wiktionary has a Jurchen noun oʃïxa 'star'. Its etymology is from Proto-Tungusic *xosikta after Alonso de la Fuente 2013, with Manchu usiha as the descendant. The IPA is copied exactly from the source; I kept ï and did not normalise it, because IPA is never guessed. The surface follows the row's letter conventions (š for ʃ, h for x, as in 耳 šaha) and writes ï as plain i, since the row uses Möllendorff-style letters and none of its cells has ï. The native cell uses the row's '—' convention. [checked: Wiktionary raw oʃïxa (==Jurchen==, noun 'star', from tuw-pro *xosikta, ref. Alonso de la Fuente 2013, 北方人文研究 6 p.122; descendant mnc ᡠᠰᡳᡥᠠ usiha), fetched. Wiktionary raw ᡠᠰᡳᡥᠠ ('compare juc oʃïxa'), fetched. Confirmed from the dump that juc 星 is empty now.]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED The IPA is now tasxa. That matches the s+h spelling ᡨᠠᠰᡥᠠ, the row's h→x convention, and the mnc 虎 cell as fixed in review 108. The surface stays tasha.
1. ✓ CLOSED The cell was filled from the row's cited source, the Wiktionary Jurchen entry oʃïxa. The IPA is copied exactly. The surface ošiha uses the row's letters (š for ʃ, h for x). The native cell is '—'.

**File status: CLOSED**

## Slice meta-labels (czh,nan_pn,vi_nom,zh_cd,zh_yuan,yue_dz)

### Reviewer self-introduction (ペルソナ自己紹介)
Han Map reviewer for meta and glosses. I check row descriptions against the row's own cells and cited sources, and check character glosses across the 19 UI languages.

### Issues found
0. - czh [meta] `Kichina Hui — Shexian/Tunxi (kusini mwa Anhui)` → `Kichina Hui — Shexian (kusini mwa Anhui)` — The Swahili reading_type still says 'Shexian/Tunxi', left over from the older mixed Hui row. The row is now Shexian only: it is built on the MCPDict 歙縣 table (《歙县话音档》). Review 82 recorded 'czh (Shexian only — Tunxi is another Hui subgroup)'. Every other UI language's reading_type says Shexian only (e.g. en 'Hui Chinese — Shexian (southern Anhui)'), and so do the Swahili description and the region field. (source: HAN_LANG_META.czh.sources (MCPDict 歙縣 table); hanmap_reviews/82_closed.md line 17; the row's other 18 reading_type strings; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — I checked this. HAN_LANG_META.czh.sources cites only the MCPDict 歙縣 table (《歙县话音档》). The region field says Shexian, and the other 18 reading_type strings all say Shexian only. Review 82 (line 17) records 'czh (Shexian only — Tunxi is another Hui subgroup)'. So the Swahili 'Shexian/Tunxi' is left over from the older row. The substring occurs exactly once in hanmap_data.js (line 47988). [checked: hanmap_data.js czh meta (sources, region, reading_type for all 19 UIs); hanmap_reviews/82_closed.md line 17]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED The edit is correct. The old string occurs once in hanmap_data.js, at line 47988. The new value, 'Kichina Hui — Shexian (kusini mwa Anhui)', matches the Swahili description ('Kichina Hui cha Shexian (歙縣)…'), the row's MCPDict 歙縣 source and the other 18 UI reading_type strings. The edit is not applied yet; the orchestrator will apply it.

**File status: CLOSED**

