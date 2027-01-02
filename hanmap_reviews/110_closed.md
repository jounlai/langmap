# Han Map review 110 — rally 2027-01-03 round 10 of 20 (十石冬象心米飛紅新不)

10 threads: nine row-group slices (reviewer → worker → reviewer re-evaluation) and one meta/gloss slice. Edits are applied by the orchestrator only when the worker verified them against the row's own cited source and the reviewer did not push back.

Applied 17 edit(s); 0 edit(s) could not be applied (current value had changed or was mistyped) and are listed at the end.

## Slice mandarin (zh,zh_sc,zh_cd,zh_cq,zh_xa,zh_km,zh_jn,zh_kf,zh_hf,zh_nj,zh_jh,zh_tj,zh_lz,zh_db,zh_wh,zh_jiao,zh_gl,dng,zh_tw,zh_yuan,zh_phagspa)

### Reviewer self-introduction (ペルソナ自己紹介)
I review Mandarin dialect phonology. For every cell I check the reading against the row's own cited source, which here means the MCPDict town tables and the Wiktionary zh-pron m-s/m-x/m-nj/dg lines expanded through the API, and I check the surface spelling against the IPA under the row's own conventions.

### Issues found
0. 十 zh_nj [surface] `seq⁵ (ipa ʂʅʔ˥)` → `shiq⁵ (keep ipa ʂʅʔ˥)` — The surface has lost the retroflex initial, so it no longer matches the cell's own IPA (ʂ-) or Wiktionary's Nanjing reading. Other zh_nj cells always write ʂ/tʂ as sh/zh and the apical vowel as i: 時 shi²⁴/ʂʅ, 知 zhi³¹/tʂʅ, 舌 sheq⁵/ʂɜʔ. So the 入聲 form of ʂʅʔ should be shiq⁵. Only the surface changes: tone 5 and the q marker stay, and the IPA is already right. The closed reviews record no decision on this surface; review 26 only described the q marker convention. (source: Wiktionary 十 raw wikitext, |m-nj=shii̊q; expanded through the API this gives Nanjing Pinyin shiiq5 and Sinological IPA /ʂɻ̩ʔ⁵/. Row convention checked in hanmap_data.js against zh_nj 時, 知 and 舌.; medium)
1. 石 zh_nj [surface] `seq⁵ (ipa ʂʅʔ˥)` → `shiq⁵ (keep ipa ʂʅʔ˥)` — Same defect as 十: the surface 's-' disagrees with the cell's IPA ʂ- and with the Wiktionary Nanjing reading. The row spells ʂʅ as 'shi' (時 shi²⁴), so this should be shiq⁵. 食 zh_nj has the same seq⁵ and is outside this slice, but the orchestrator may want to apply the same fix there. (source: Wiktionary 石 raw wikitext, |m-nj=shii̊q; expanded through the API this gives Nanjing Pinyin shiiq5 and IPA /ʂɻ̩ʔ⁵/.; medium)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — I checked the dump: zh_nj 十 currently has surface seq⁵ and IPA ʂʅʔ˥. The initial s- contradicts the cell's own ʂ-. Elsewhere the row writes ʂ/tʂ as sh/zh (舌 sheq⁵, 竹 zhuq⁵, 知 zhi³¹), and where Wiktionary has the doubled apical 'ii' the row writes a single i (Wiktionary 時 m-nj=shií, row shi²⁴). Wiktionary 十 has m-nj=shii̊q, which gives shiq⁵ under the row's spelling. The tone and the q marker stay, and the IPA does not change. Review 75 restored the retroflex in the IPA only, and review 80 only set the IPA ʂʅʔ. No closed review decided the surface. I did not use sheq⁵, because the row already uses it for 舌 ʂɜʔ. Side note, not applied: 日 req⁵ (ɻʅʔ, Wiktionary rii̊q) has the same vowel inconsistency, since 熱 req⁵ is ɻɜʔ. It is outside these findings. [checked: Wiktionary 十 raw wikitext |m-nj=shii̊q; Wiktionary 時 |m-nj=shií and 知 |m-nj=zhiì to check how the row spells them; zh_nj 十/時/知/舌/竹 checked in the dump; hanmap_reviews/75_closed.md and 80_closed.md]
1. APPLY (applied by orchestrator) — Same defect as finding 0. The dump shows 石 with surface seq⁵ and IPA ʂʅʔ˥, and Wiktionary 石 has m-nj=shii̊q, so the row's spelling gives shiq⁵. I also checked 食, which is outside this slice: its zh_nj cell is the same seq⁵ / ʂʅʔ˥ and Wiktionary 食 has m-nj=shii̊q. I added the same sourced fix for it so the three homophones stay identical. [checked: Wiktionary 石 raw wikitext |m-nj=shii̊q; Wiktionary 食 raw wikitext |m-nj=shii̊q; zh_nj 石/食 checked in the dump]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED The value shiq⁵ matches the cell's IPA ʂʅʔ˥ and Wiktionary's m-nj=shii̊q. It also follows the row's own spelling: 時 shi, 舌 sheq, and a single i for Wiktionary's doubled ii.
1. ✓ CLOSED 石 is fixed the same way. Applying the same fix to the homophone 食 (Wiktionary m-nj=shii̊q) keeps the three cells identical.

**File status: CLOSED**

## Slice yue-pinghua (yue,yue_ts,yue_gz,yue_dg,yue_nn,yue_bb,yue_dz,yue_zs,yue_hk,yue_mo,cnp,cnp_gl,cnp_jh,cnp_sg)

### Reviewer self-introduction (ペルソナ自己紹介)
I review Yue and Pinghua dialect data. I checked all 140 cells in this slice against each row's own cited source: the MCPDict town tables 化州, 東莞, 南寧, 博白, 儋州白讀/文讀, 中山, 南寧亭子, 臨桂兩江, 嘉禾普滿 and 韶關犁市, converted with each row's tone map, and Wiktionary zh-pron for the Cantonese and Taishanese readings.

### Issues found
0. 石 yue_ts [surface] `surface siak5 / ipa siak̚˧˨` → `surface siak4 / ipa siak̚˨˩` — Wrong tone. The row cites Wiktionary (Taishanese). Wiktionary's zh-pron for 石 gives |c-t=siak4, which it renders as /siak̚²¹/. The row has tone 5 (32) instead, the tone that 十 sip5 /sip̚³²/ correctly carries. MCPDict 台山 also puts 石 in a different 陽入 subclass from 十: it lists 石 as siak9 and siak10, and 十 as sip9. So 石 should not share 十's tone. Review 91 held this item ('yue_ts 石 tone') without recording a source-based reason. This report adds the row's own cited source, checked directly: the raw wikitext and the rendered page both say siak4 = ²¹. (source: Wiktionary 石, raw wikitext (|c-t=siak4) and rendered REST HTML (Taishanese siak4, Sinological IPA /siak̚²¹/); compare 十 |c-t=sip5 → /sip̚³²/; MCPDict tools/tables/output/台山.tsv: 石 siak9, 石 siak10, 十 sip9; medium)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — I checked the row's own cited source, Wiktionary (Taishanese), directly. The raw wikitext for 石 has |c-t=siak4, and the rendered REST HTML shows 'Taishanese, Taicheng: siak4, Sinological IPA /siak̚²¹/'. For comparison, 十 has |c-t=sip5, which renders as ³². The current cell is siak5 / siak̚˧˨ (confirmed by dump), so it carries 十's tone by mistake. Review 91 listed 'yue_ts 石 tone' as held but gave no source-based reason, so this source check is new evidence and the item can be re-opened. The fix follows the row's existing convention for tone-4 entering syllables: 葉 is yiap4 / jiap̚˨˩, with digit 4 in the surface and ˨˩ in Chao letters in the IPA. [checked: https://en.wiktionary.org/w/index.php?title=石&action=raw (|c-t=siak4); https://en.wiktionary.org/api/rest_v1/page/html/石 (siak4 /siak̚²¹/); 十 raw (|c-t=sip5); dump of yue_ts 石/十/食/白; the yue_ts 葉 cell yiap4 jiap̚˨˩ for the row convention; hanmap_reviews/91_closed.md hold line]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED The edit matches the row's cited Wiktionary Taishanese reading, siak4 /siak̚²¹/. It also follows the row's convention for tone-4 entering syllables (葉 yiap4 / jiap̚˨˩): digit 4 in the surface and ˨˩ in the IPA. The expect values match the current cell.

**File status: CLOSED**

## Slice min (nan,nan_qz,nan_te,nan_pn,nan_xm,nan_zz,nan_hai,nan_lei,nan_sg,nan_my,nan_ph,nan_th,cdo,cdo_fa,mnp,mnz,cpx,msj)

### Reviewer self-introduction (ペルソナ自己紹介)
A Min dialectologist checking each Min row against the sources it cites: MCPDict town tables for 海口, 福安, 永安, 將樂, 汕頭, 雷州, 漳州 and 檳城閩南話, and Wiktionary zh-pron for Hokkien, Teochew, Leizhou, Fuzhou, Jian'ou and Pu-Xian. I compare tone categories against each row's own tone-value conventions.

No issues found.

**File status: CLOSED**

## Slice wu-hui (wuu,wuu_nb,wuu_sz,wuu_wz,wuu_qt,wuu_hz,wuu_jx,wuu_jh,wuu_xc,czh,czh_jx,czh_wy,wxa)

### Reviewer self-introduction (ペルソナ自己紹介)
A reviewer of Wu and Hui dialect data who checks each cell against the row's own cited MCPDict town table, with Wiktionary's Wu zh-pron as a cross-check.

### Issues found
0. 不 wuu_jx [variants] `surface peq7 / ipa pəʔ˥, no variants` → `Keep the main cell peq7 / pəʔ˥. Add variants [{native:'', surface:'veq8', ipa:'vəʔ˩˨', label:'白讀'}, {native:'', surface:'peq7', ipa:'pəʔ˥', label:'文讀'}]` — The row's cited source marks 白/文 readings for 不. It gives pəʔ7 as '(文)' with the example 無~ and vəʔ8 as '(白) 同勿', the colloquial Wu negator. The row already adds 白讀/文讀 variants wherever the 嘉興 table labels them (日 gniq7/zeq8, 鳥, 人, 耳, 魚, 兒 and others), so leaving this pair out breaks the row's own convention. Tone 8 = 12 per the row meta, giving vəʔ˩˨ (cf. 十 zeq8 / zəʔ˩˨). The surface veq8 uses the same romanization the row uses for əʔ (peq, zeq). The third entry, pieʔ7 '(又) ~過', is a marginal alternate and does not need adding. (source: MCPDict 嘉興.tsv (《嘉兴方言同音字汇》), https://raw.githubusercontent.com/osfans/MCPDict/master/tools/tables/output/嘉興.tsv, rows: 不 pəʔ7 '(文)|無~:沒有'; 不 vəʔ8 '(白)同勿'; 不 pieʔ7 '(又)~過'; 勿 vəʔ8. Row meta tone map 7=5, 8=12.; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — I downloaded 嘉興.tsv again. It has 不 pəʔ7 '(文)|無~:沒有', 不 vəʔ8 '(白)同勿' and 不 pieʔ7 '(又)~過', and 勿 is vəʔ8. The dump shows wuu_jx 不 is peq7 / pəʔ˥ with no variants. The row adds 白讀/文讀 pairs wherever the source labels them, and 日 keeps the 文 reading zeq8 as its main cell, so here too the main cell stays peq7. Tone 8 = 12 per the row meta gives ˩˨, which matches 十 zeq8 / zəʔ˩˨. The row already writes a v initial as 'v' (聞 ven2 vəŋ˧˩, 尾 vi4), so the surface is veq8. The (又) pieʔ7 reading is not marked 白 or 文, so it is left out. No closed review covers wuu_jx 不. [checked: https://raw.githubusercontent.com/osfans/MCPDict/master/tools/tables/output/嘉興.tsv (不/勿 rows); wuu_jx meta tone map (7=5, 8=12); dump of wuu_jx 不/十/日; existing v-initial surfaces 聞 ven2, 尾 vi4; grep of hanmap_reviews/*_closed.md]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED The edit matches the source exactly. 嘉興.tsv gives 不 vəʔ8 (白, 同勿) and pəʔ7 (文). Tone 8 = ˩˨ per the row meta, and the surface veq8 follows the row's v/eq conventions. The main cell stays peq7 / pəʔ˥.

**File status: CLOSED**

## Slice hakka-gan-xiang (hak_cn,hak_tw,hak_hl,hak_hy,hak_she,gan,gan_yc,gan_ja,gan_fz,gan_yt,hsn,hsn_sf,hsn_hy,hsn_ld)

### Reviewer self-introduction (ペルソナ自己紹介)
I am a Sinitic dialectologist focused on Hakka, Gan and Xiang. I check each cell against the row's own MCPDict table or Wiktionary zh-pron, one cell at a time, and hold each row to its own conventions for white/literary readings and tones.

### Issues found
0. 飛 gan [surface] `surface fuai⁴² / ipa fuai˦˨` → `surface fɨi⁴² / ipa fɨi˦˨` — Wrong reading. This is the Nanchang reading of 灰 (the gan row's 灰 cell is also fuai⁴² / fuai˦˨), apparently copied onto 飛 by mistake. The row's cited source, MCPDict table 南昌 (《南昌方言同音字汇》), gives 飛 fɨi1 (tone 1 = 42), the same syllable as 非 fɨi1 and 肥 fɨi5. Wiktionary's zh-pron for 飛 also has Nanchang g=fi1 (no -u- glide, no -a-). The ɨ matches the row's own usage (十 sɨt, 不 pɨt). The IPA must change with the surface. (source: MCPDict tools/tables/output/南昌.tsv: '飛	fɨi1', '非	fɨi1', '肥	fɨi5'; en.wiktionary 飛 zh-pron |g=fi1; high)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — Checked it against the source and it holds. The row's cited MCPDict 南昌 table has 飛 fɨi1, the same syllable as 非 fɨi1 (肥 is fɨi5). In the row meta tone 1 is 42, so the cell should be fɨi⁴² / fɨi˦˨. Wiktionary zh-pron also gives g=fi1. The current fuai⁴² has no support in the row's source. Side note for the orchestrator, not acted on here: the same table gives 灰 as fɨi1 as well, so the gan 灰 cell (fuai⁴²) may also need a look in a separate finding. [checked: raw.githubusercontent.com/osfans/MCPDict/master/tools/tables/output/南昌.tsv (飛 fɨi1, 非 fɨi1, 肥 fɨi5, 灰 fɨi1); en.wiktionary.org 飛 raw zh-pron |g=fi1; the gan row's meta tone map (1=42)]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED The edit values fɨi⁴² / fɨi˦˨ match what the row's MCPDict 南昌 table gives for 飛 (fɨi1), using the row's own tone map where tone 1 = 42. This is the same fix I proposed. Worth a separate look: the gan 灰 cell, which the worker also flagged.

**File status: CLOSED**

## Slice jin-historical (cjy,cjy_dt,cjy_cz,cjy_lv,cjy_xz,och,zh_han,zh_tang,pst)

### Reviewer self-introduction (ペルソナ自己紹介)
I work on Jin dialectology and historical Chinese phonology. I checked each cell against the MCPDict town table the row cites (太原, 大同, 長治, 離石; for the 忻州秀容 row I used 忻州.tsv, because the cited table name returns 404). I also checked Wiktionary's och-pron-BS data modules, the StarLing bigchina Eastern Han field, and StarLing stibet, and I checked each row's internal spelling conventions.

No issues found.

**File status: CLOSED**

## Slice japonic-koreanic (ja,ja_kun,ja_ojp,pja,ko,ko_kp,ko_hun,ko_mid,pko)

### Reviewer self-introduction (ペルソナ自己紹介)
I review Japonic and Koreanic Sino-xenic readings. I checked each cell against the Wiktionary ja-readings, ko-hanja and Dongguk Jeongun (dk) data, and against each row's internal conventions.

No issues found.

**File status: CLOSED**

## Slice vietic-tai-hmong (vi,vi_c,vi_s,vi_nom,vi_ohan,za,za_sd,th,ptai,hmn,phm,paa)

### Reviewer self-introduction (ペルソナ自己紹介)
Reviewer for the Vietic, Tai and Hmong-Mien rows. I checked the Hán-Việt dialect IPA against each row's own conventions, the Sino-Zhuang cells against MCPDict's 邕寧百濟壯語 table, the Sawndip, Thai and White Hmong cells against their Wiktionary entries (za-head, etymology sections and Module:za-pron), and the reconstruction rows against the Ratliff and Pittayaporn forms those entries cite.

### Issues found
0. 新 phm [empty-cell] `(empty)` → `surface *tshji̯əŋ / ipa *tshji̯əŋ (tone A, so unmarked under the row's convention)` — The row's only cited source, Ratliff 2010, reconstructs 'new' at the Proto-Hmong-Mien level, not just for Proto-Hmongic. Wiktionary's White Hmong entry tshiab says 'From Proto-Hmong-Mien *tshji̯əŋ (new)', citing Ratliff 2010 pp. 207 and 280. The hmn row already has tshiab for 新, so the two rows would line up. The row's rule is to leave a cell empty only when Ratliff has the word just for Proto-Hmongic or Proto-Mienic, and that is not the case here. (source: en.wiktionary.org 'tshiab' (White Hmong): {{inh|mww|hmx-pro|*tshji̯əŋ|t=new}}, ref R:hmx-pro:Ratliff 2010 pp. 207; 280; medium)
1. 米 phm [empty-cell] `(empty)` → `surface *hmeiX / ipa *hmeiX (Ratliff tone B written X, as in 火 *douX, 魚 *mbrəuX)` — Ratliff 2010 reconstructs a Proto-Hmong-Mien word for rice and compares it directly with Chinese 米. Wiktionary's White Hmong entry mov says 'From Proto-Hmong-Mien *hmeiᴮ. Cognate with Iu Mien hmeiv and Chinese 米 (rice)', citing Ratliff 2010 pp. 40–41. In the row's notation, tone B is written X. (source: en.wiktionary.org 'mov' (White Hmong): {{inh|mww|hmx-pro|*hmei<sup>B</sup>}}, cognate {{cog|zh|米|t=rice}}, ref R:hmx-pro:Ratliff 2010 pp. 40-1; medium)
2. 心 za_sd [native] `心` → `𦙦 (U+26666)` — The row's rule is to use the Sawndip form listed first for the sense, as long as a font can show it. Wiktionary's Zhuang entry sim ('heart', borrowed from Middle Chinese 心) gives 𦙦 as the only Sawndip head form for the heart senses. It does not list 心 at all; 𱃤 and ⿰飠心 appear only under the separate sense 'filling'. 𦙦 is a CJK Ext-B character, and the row already uses Ext-B forms such as 𤡸 for ciengh. The bare 心 looks like a default value that no source supports. If this is applied, the Sawndip/HanaMinB font subset will need rebuilding. (source: en.wiktionary.org 'sim' (Zhuang): {{za-head|noun|𦙦}} # heart (organ) / heart (seat of emotions); za-head forms are sourced to 古壯字字典; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — Wiktionary's White Hmong entry tshiab gives 'new' as inherited from {{inh|mww|hmx-pro|*tshji̯əŋ|t=new}}, citing Ratliff 2010 pp. 207 and 280. hmx-pro is the Proto-Hmong-Mien code, so this is a PHM-level form, not one reconstructed only for Proto-Hmongic, and the row's leave-empty rule does not apply. There is no superscript tone mark, so the tone is A, which the row leaves unmarked. The tsh- spelling matches the row's existing 灰 *tshju̯əiX. The entry also notes a link to Middle Chinese 清, and the row already carries loan-compared forms such as 錢 and 龍. No closed review mentions phm 新. [checked: en.wiktionary.org/w/index.php?title=tshiab&action=raw (White Hmong etymology line); phm meta (Ratliff 2010, tone X/H notation, rule for empty cells); existing phm cells via the dump]
1. APPLY (applied by orchestrator) — Wiktionary's White Hmong entry mov gives 'rice' as {{inh|mww|hmx-pro|*hmei<sup>B</sup>}}, cognate with Iu Mien hmeiv and Chinese 米, citing Ratliff 2010 pp. 40-41. That makes it a PHM-level reconstruction. The row writes tone B as X, as in 火 *douX, 牙 *hmjinX and 聞 *hnəumX, so the form here is *hmeiX. The surface===ipa convention is kept. No closed review mentions phm 米. [checked: en.wiktionary.org/w/index.php?title=mov&action=raw (White Hmong section); phm meta notation; existing phm cells]
2. APPLY (applied by orchestrator) — Wiktionary's Zhuang entry sim (borrowed from Middle Chinese 心) gives {{za-head|noun|𦙦}} as the only head form for the senses heart (organ), heart (seat of emotions), mind and centre. 𱃤 and ⿰飠心 appear only under the separate sense 'filling', and bare 心 is not listed anywhere. The row's stated rule is to use the first-listed form that a font can render. 𦙦 is a CJK Ext-B character and HanaMinB covers Ext-B, so it can render. Only native changes; surface sim and ipa θim˨˦ stay. Follow-up: after applying, rebuild the HanaMinB/Sawndip font subset so U+26666 is included. No closed review mentions za_sd 心. [checked: en.wiktionary.org/w/index.php?title=sim&action=raw (Zhuang section); za_sd meta (rule for first-listed renderable form, za-head sourced to 古壯字字典)]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED phm 新 is now *tshji̯əŋ in both surface and ipa. This matches the PHM form (hmx-pro) in Wiktionary's tshiab entry, which cites Ratliff 2010 pp. 207 and 280. Tone A is left unmarked, as the row does elsewhere.
1. ✓ CLOSED phm 米 is now *hmeiX in both surface and ipa. This is the *hmeiᴮ form from Wiktionary's mov entry (Ratliff 2010 pp. 40-41), with tone B written X as the row does elsewhere.
2. ✓ CLOSED za_sd 心 native is now 𦙦. This follows the single za-head form for the heart senses in Wiktionary's sim entry. Surface and ipa are unchanged. The HanaMinB font subset still needs rebuilding so it includes U+26666.

**File status: CLOSED**

## Slice tb-tungusic-mongolic (bfs,bo_sino,txg,ptb,mnc,sjo,juc,ptung,pmgl,zkt)

### Reviewer self-introduction (ペルソナ自己紹介)
Reviewer for the Tibeto-Burman, Tungusic and Mongolic rows (Bai MCPDict table, Tangut, PTB, Manchu/Sibe/Jurchen, proto-Tungusic/Mongolic, Khitan). I check each cell against the row's own cited source and do not reopen closed decisions.

No issues found.

**File status: CLOSED**

## Slice meta-labels (cnp_gl,ko_kp,ptai,yue_hk,zh_phagspa,nan_ph)

### Reviewer self-introduction (ペルソナ自己紹介)
A Sinitic dialectologist and UI-localization reviewer. I check whether each row's meta description, reading_type labels and character glosses agree with the row's own cells and cited sources in all 19 UI languages.

### Issues found
0. (meta) cnp_gl [meta] `"vi":"Pinghua Quguilbei"` → `"vi":"Bình thoại Quế Bắc"` — The Vietnamese reading_type for this row is a garbled non-word ('Quguilbei'). The row's own Vietnamese description already renders 桂北片 as 'nhóm Quế Bắc' and the language as 'Bình thoại', so the label should match. 'Pinghua Quguilbei' is the only label of this kind in hanmap_data.js. (source: hanmap_data.js HAN_LANG_META.cnp_gl.description.vi ('Tiếng Bình thoại miền bắc Quảng Tây, thuộc nhóm Quế Bắc (桂北片)'); Sino-Vietnamese readings 桂 Quế, 北 Bắc, 平話 Bình thoại; medium)
1. (meta) cnp_gl [meta] `"fr":"Pinghua de Guilin nord"` → `"fr":"Pinghua du nord du Guangxi (Guibei)"` — This is a mistranslation. 桂北 (Guibei) means northern Guangxi (桂 is the short name for Guangxi), not northern Guilin. The row's own English and French descriptions say 'Northern Guangxi Pinghua' and 'Pinghua du nord du Guangxi'. The label therefore contradicts the description shown next to it. (source: HAN_LANG_META.cnp_gl.description_en ('Northern Guangxi Pinghua, in the 桂北片 of 平話和土話 in the Language Atlas of China') and description.fr; medium)
2. (meta) cnp_gl [meta] `"es":"Pinghua de Guilin Norte"` → `"es":"Pinghua del norte de Guangxi (Guibei)"` — Same mistranslation as in French. 桂北 means northern Guangxi, not northern Guilin. The Spanish description of the same row says 'Pinghua del norte de Guangxi'. (source: HAN_LANG_META.cnp_gl.description.es ('Pinghua del norte de Guangxi, clasificado en el 桂北片 ...'); description_en; medium)
3. 十 cnp_gl [meta] `It has six tones: 陰平 35, 陽平 13, 上 33, 陰去 53, 陽去 31, 入 5. Checked syllables have no final stop (北 po⁵, 七 tsʰe⁵),` → `It has six tones: 陰平 35, 陽平 13, 上 33, 陰去 53, 陽去 31, 入 5. Checked syllables have no final stop, and only some of them keep the 入 tone 5 (北 po⁵, 七 tsʰe⁵); many others have merged into other tones (十 ʃe¹³, 石 ʃi¹³, 不 pæ³³),` — The description suggests that old checked syllables carry the 入 tone 5. In the row's own cells, most checked characters do not: 十 ʃe¹³, 石 ʃi¹³, 六 li¹³ and 立 li¹³ are in tone 2 (13), and 不 pæ³³ is in tone 3 (33). These cells are correct per the cited source, so the description is what misleads. The same sentence appears in all 19 description languages and should get the parallel clarification. (source: MCPDict tools/tables/output/臨桂兩江.tsv: 十 ʃe2, 石 ʃi2, 不 pæ3, 北 po7, 七 tsʰe7 (row meta tone map 2=13, 3=33, 7=5); low)
4. (meta) cnp_gl [meta] `"th":"ภาษาปิงฮวาเกวยเบย"` → `"th":"ภาษาผิงฮว่ากุ้ยเป่ย"` — The Thai reading_type transliterates Guibei as 'เกวยเบย' and Pinghua as 'ปิงฮวา'. Both disagree with the row's own Thai description, which writes ผิงฮว่า and renders 桂 as กุ้ย (กุ้ยหลิน for Guilin). เกวยเบย does not match the Mandarin Guìběi. (source: HAN_LANG_META.cnp_gl.description.th ('ภาษาผิงฮว่าทางเหนือของกว่างซี ... เมืองกุ้ยหลิน'); low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — I checked: the current vi label 'Pinghua Quguilbei' is not a real word, and it appears only once in hanmap_data.js. The row's own vi description uses Bình thoại and Quế Bắc (桂北片), and the sibling row cnp uses 'Bình thoại' in its vi label. The Sino-Vietnamese readings are 桂 Quế, 北 Bắc, 平話 Bình thoại. [checked: hanmap_data.js HAN_LANG_META.cnp_gl.reading_type.vi and description.vi; HAN_LANG_META.cnp.reading_type.vi]
1. APPLY (applied by orchestrator) — Mistranslation. 桂北 means northern Guangxi, not northern Guilin. The row's en/zh/ja labels (Guibei Pinghua / 桂北平話) and the fr description ('Pinghua du nord du Guangxi') confirm this. [checked: HAN_LANG_META.cnp_gl reading_type (all langs), description.fr, description_en]
2. APPLY (applied by orchestrator) — Same mistranslation as in fr. The es description of this row says 'Pinghua del norte de Guangxi'. [checked: HAN_LANG_META.cnp_gl.description.es, reading_type.es]
3. HOLD — I re-fetched MCPDict 臨桂兩江.tsv, and the data side is confirmed: 十 ʃe2, 石 ʃi2, 六 li2, 立 li2, 不 pæ3, 北 po7, 七 tsʰe7, and also 食 ʃo2, 百 pei3, 白 pʰei6. So old checked syllables are spread over tones 2, 3, 6 and 7. Closed review 104 already records the 陽入→陽平 13 merger for this row. Still, the current sentence is not false. It says checked syllables lack a final stop and gives two valid tone-5 examples. It reads as a misleading simplification, not a sourced error. Fixing it would mean rewriting one sentence in all 19 description languages, including ar/he/hi/sw. That belongs in a dedicated description pass (with a regen of any generated description files), not in a label-fix round. Cells are unaffected. [checked: https://raw.githubusercontent.com/osfans/MCPDict/master/tools/tables/output/臨桂兩江.tsv; hanmap_reviews/104_closed.md]
4. APPLY (applied by orchestrator) — The Thai label 'ปิงฮวาเกวยเบย' does not match Mandarin Guìběi, and it disagrees with the row's own Thai description, which uses ผิงฮว่า and กุ้ย (กุ้ยหลิน) for 桂. 北 běi → เป่ย is the standard Thai transliteration (cf. เป่ยจิง). The string is unique in the file. [checked: HAN_LANG_META.cnp_gl.description.th, reading_type.th]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED 'Bình thoại Quế Bắc' matches the row's vi description and the Sino-Vietnamese readings.
1. ✓ CLOSED 桂北 = northern Guangxi. The new fr value matches description.fr.
2. ✓ CLOSED The new es value matches description.es.
3. △ ACCEPTED The cells are correct and the sentence is a simplification, not a false statement. Holding is reasonable: a 19-language rewrite of the description belongs in a dedicated description pass.
4. ✓ CLOSED ผิงฮว่า and กุ้ย match the row's Thai description. เป่ย is the standard Thai spelling for 北.

**File status: CLOSED**


## Orchestrator note
- 心 za_sd native 𦙦 reverted to 心: the glyph is not in the served Sawndip subset (BabelStone Han lacks it; the hanmap.html font comment records this exact choice), so the row would show tofu. Held until a font subset carries U+26666.
