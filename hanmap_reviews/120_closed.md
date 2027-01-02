# Han Map review 120 — rally 2027-01-03 round 20 of 20 (雲森蛇頭女船飲熱中:2)

10 threads: nine row-group slices (reviewer → worker → reviewer re-evaluation) and one meta/gloss slice. Edits are applied by the orchestrator only when the worker verified them against the row's own cited source and the reviewer did not push back.

Applied 40 edit(s); 0 edit(s) could not be applied (current value had changed or was mistyped) and are listed at the end.

## Slice mandarin (zh,zh_sc,zh_cd,zh_cq,zh_xa,zh_km,zh_jn,zh_kf,zh_hf,zh_nj,zh_jh,zh_tj,zh_lz,zh_db,zh_wh,zh_jiao,zh_gl,dng,zh_tw,zh_yuan,zh_phagspa)

### Reviewer self-introduction (ペルソナ自己紹介)
I review the Mandarin city-dialect rows. I check each cell against the row's own cited source: MCPDict town tables for xa/km/jn/kf/hf/jh/lz/db/wh/jiao, and Wiktionary zh-pron, including the rendered Nanjing, Sichuanese, Xi'an and Dungan IPA. I keep each row's spelling and IPA conventions as they are.

### Issues found
0. 女 zh_nj [ipa] `surface li²¹² / ipa li˨˩˨` → `surface lü²¹² / ipa ly˨˩˨ (keep the row's 212 上聲 tone and its l- initial for the n/l merger; only the vowel changes)` — The vowel should be rounded. The row's cited Wiktionary (Nanjing) gives |m-nj=lǚ, and the rendered page has Nanjing Pinyin lü3 with Sinological IPA /ly¹¹/. The row already writes this rhyme as y: 雨 yu²¹²/y, 魚 yu²⁴/y, 去 qu⁴⁴/tɕʰy. Review 103 made the same i→y fix for 雨 zh_nj on the same source. I found no closed decision on 女 zh_nj. (source: en.wiktionary.org 女, raw wikitext |m-nj=lǚ; API parse of the page: Nanjing Pinyin (numbered) lü3, Sinological IPA /ly¹¹/; precedent hanmap_reviews/103_closed.md (雨 zh_nj); medium)
1. 飲 zh_hf [ipa] `surface yin²⁴ / ipa iən˨˦` → `ipa jiən˨˦ (surface unchanged)` — The cited MCPDict 合肥 table gives 飲 as jiən3 (also jiən2 for 飲湯 and jiən5 for the verb). Tone 3 = 24 matches the cell. The row writes this zero initial as j- everywhere else (葉 jiɐʔ, 夜 ji, 燕 jĩ, 鹽 jĩ, 右 jiɤɯ, 有 jiɤɯ, 雲 jyən), so 飲 is the only cell that drops it. (source: MCPDict tools/tables/output/合肥.tsv: 飲 jiən3; 飲 jiən2 ~湯丨米湯也; 飲 jiən5 動詞; low)
2. 蛇 zh_jn [variants] `single reading she⁴² / ʂə˦˨, no variants` → `keep the main cell; add variants [{native:'', surface:'she⁴²', ipa:'ʂə˦˨', label:''}, {native:'', surface:'sha⁴²', ipa:'ʂa˦˨', label:'又讀'}]` — The cited MCPDict 濟南 table lists two 陽平 readings for 蛇 with no marks: ʂə2 and ʂa2 (tone 2 = 42). The cell has only the first. Review 113 accepted the same pattern for 綠 zh_jn: unmarked second reading, first label '' and second '又讀'. I did not label it 白讀 because the table does not say so. (source: MCPDict tools/tables/output/濟南.tsv: 蛇 ʂə2; 蛇 ʂa2; precedent hanmap_reviews/113_closed.md item 4 (綠 zh_jn); low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — Wiktionary 女 raw wikitext has |m-nj=lǚ, so the Nanjing vowel is rounded y, not i. The row keeps the l- initial for the n/l merger and writes 上聲 as 212, as in 雨 yu²¹²/y˨˩˨. So only the vowel changes: lü²¹² / ly˨˩˨. The surface lü follows Nanjing Pinyin lü3. No closed decision on 女 zh_nj; review 103 made the same fix for 雨. [checked: en.wiktionary.org/w/index.php?title=女&action=raw line 58 '|m-nj=lǚ'; dump zh_nj 女 li²¹²/li˨˩˨ and 雨 yu²¹²/y˨˩˨]
1. APPLY (applied by orchestrator) — MCPDict 合肥.tsv lists 飲 jiən3, plus jiən2 (~湯) and jiən5 (動詞). The row writes this zero initial as j- (夜 ji5, 葉 jiɐʔ7, and 雨 jy˨˦ in the dump), so iən is missing its j-. Tone 3 = 24 matches the cell. IPA only; the surface stays. [checked: raw.githubusercontent.com osfans/MCPDict tools/tables/output/合肥.tsv: 飲 jiən3 / jiən2 / jiən5; 夜 ji5; 葉 jiɐʔ7]
2. APPLY (applied by orchestrator) — MCPDict 濟南.tsv lists 蛇 ʂə2 and ʂa2 with no marks (tone 2 = 陽平 42). This is the same neutral pattern used for 綠 zh_jn in review 113: the first reading gets an empty label and the second gets 又讀. The main cell she⁴²/ʂə˦˨ stays. The row has no existing 蛇 variants. [checked: raw.githubusercontent.com osfans/MCPDict tools/tables/output/濟南.tsv: 蛇 ʂə2; 蛇 ʂa2; HAN_VARIANTS 綠 zh_jn in hanmap_data.js; hanmap_reviews/113_closed.md item 4]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED lü²¹² / ly˨˩˨ matches Wiktionary |m-nj=lǚ. It keeps the row's l- initial and 212 tone, as in 雨 y˨˩˨.
1. ✓ CLOSED jiən˨˦ matches MCPDict 合肥 jiən3 and the row's j- convention.
2. ✓ CLOSED The variants match 濟南 ʂə2 and ʂa2, using the ''/又讀 labels from 綠 zh_jn (review 113). The main cell stays.

**File status: CLOSED**

## Slice yue-pinghua (yue,yue_ts,yue_gz,yue_dg,yue_nn,yue_bb,yue_dz,yue_zs,yue_hk,yue_mo,cnp,cnp_gl,cnp_jh,cnp_sg)

### Reviewer self-introduction (ペルソナ自己紹介)
I review Yue and Pinghua/Tuhua dialect data. I checked every cell against the row's own cited MCPDict town table, using that table's own tone numbering, and against Wiktionary zh-pron for the Cantonese and Taishanese rows.

### Issues found
0. 中:2 cnp_jh [variants] `surface tʃyə̃ŋ²¹ / ipa tʃyə̃ŋ˨˩, no variants` → `keep main tʃyə̃ŋ²¹, add sense-labelled variants as the row already does for 無: [{surface:'tʃyə̃ŋ²¹', ipa:'tʃyə̃ŋ˨˩', label:'中獎'}, {surface:'tʃyə̃ŋ¹³', ipa:'tʃyə̃ŋ˩˧', label:'中毒'}]` — The source gives two readings for departing-tone 中: tʃyə̃ŋ5 '~奖' (tone 5 = 21) and tʃyə̃ŋ5w '~毒'. The w tone is the row's literary-reading tone, 5w = 13. The cell shows only the first. The row's own 無 cell gives two unmarked sense readings from the same table (u²¹² 無憂無慮 / u²¹ 無聊), so this cell should too. Because the table has no -/= marks on these two readings, sense labels are safer than 白讀/文讀. (source: MCPDict table 嘉禾普滿 (osfans/MCPDict tools/tables/output/嘉禾普滿.tsv): 中 tʃyə̃ŋ5 '1~奖'; 中 tʃyə̃ŋ5w '2~毒'. Tone values from the row meta: 5=21, 5w=13; medium)
1. 森 yue_ts [variants] `surface sem1 / ipa sem˧˧, no variants` → `add a second reading sem3 / sem˨˨ next to sem1 / sem˧˧ (or at least note that it exists). Keep sem1 as the main reading, since Wiktionary lists it first` — Two of the row's cited sources attest a low-level reading: Wiktionary Taishanese gives sem1 and sem3, and the MCPDict 台山 table gives only sem4 (陽平 22, which is Wiktionary's tone 3). The cell shows only sem1 (33). This is not an error, only a missing second reading, so low severity. (source: Wiktionary 森 raw wikitext zh-pron |c-t=sem1,sem3; MCPDict table 台山 (台山.tsv): 森 sem4; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — The source gives two departing-tone readings for 'hit' 中, separated by sense and with no 白/文 mark. The cell has only the first. Following the row's 無 convention, I keep the main reading tʃyə̃ŋ²¹ and add sense-labelled variants, with the labels in traditional characters and ~ expanded. 5w = 13 comes from the row's own tone key, so it gives ˩˧ / ¹³. [checked: MCPDict 嘉禾普滿.tsv (fetched): 中 tʃyə̃ŋ5 '1~奖'; 中 tʃyə̃ŋ5w '2~毒' (also tʃyə̃ŋ1 ~国, tʃyə̃ŋ3 当~ belong to 中:1). Row meta tone key: 5=21, 5w=13. Row precedent: 無 from the same table (u2 ~忧无虑 / u5 ~聊) is stored as sense-labelled variants 無憂無慮 / 無聊. No closed review touches cnp_jh 中:2 (review 12 concerned the surface romanization of cnp, a different row).]
1. HOLD — The current sem1 / sem˧˧ matches the first Wiktionary reading, so nothing is wrong. A second variant would need a label, and neither source gives one: Wiktionary lists the two readings with no note, and MCPDict has only sem4 with no gloss. Labelling them 白讀/文讀 or by sense would be made up, and adding an unlabelled pair would break the row's always-labelled convention. I am holding until a source says how sem1 and sem3 differ. [checked: Wiktionary 森 raw wikitext (fetched): |c-t=sem1,sem3 with no label or sense. MCPDict 台山.tsv (fetched): 森 sem4 with an empty gloss column. Every existing yue_ts variant set (有 知 我 青 血 上 虹 城) carries a 白讀/文讀 or sense label.]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED The edit matches 嘉禾普滿.tsv: 中 has tʃyə̃ŋ5 ~奖 and tʃyə̃ŋ5w ~毒. In the row's own tone key, 5 = 21 and 5w = 13. The main reading tʃyə̃ŋ²¹ stays, and the new sense labels 中獎 / 中毒 follow how the row already stores 無.
1. △ ACCEPTED The hold is reasonable. Wiktionary lists sem1 and sem3 with no label or sense, and the 台山 table has only sem4 with no gloss. Any label would be made up, and this row labels every variant. The current sem1 is correct.

**File status: CLOSED**

## Slice min (nan,nan_qz,nan_te,nan_pn,nan_xm,nan_zz,nan_hai,nan_lei,nan_sg,nan_my,nan_ph,nan_th,cdo,cdo_fa,mnp,mnz,cpx,msj)

### Reviewer self-introduction (ペルソナ自己紹介)
I review Sinitic dialectology for the Min slice. I check each cell against the row's own cited sources: Wiktionary zh-pron readings and rendered IPA, and the MCPDict town tables for 汕頭, 漳州, 海口, 福安, 永安, 將樂, 莆田, 泉州, 福州 and 建甌. I only report what a source I actually opened states.

### Issues found
0. 中:2 nan_te [variants] `dong3 [toŋ˨˩˧] (no variants)` → `Add variants 白讀 dêng3 [teŋ˨˩˧] and 文讀 dong3 [toŋ˨˩˧]. The main cell can stay dong3 or switch to the 白讀, following how nan_te handles other doublets such as 女 and 熱.` — Both of the row's cited sources give a vernacular/literary pair for the 去聲 reading 中 zhòng 'hit'. Only the literary reading is shown. (source: Wiktionary 中 (second zh-pron, zhòng): mn-t=dong3/dêng3, note 'dong3 - literary; dêng3 - vernacular', rendered IPA /toŋ²¹³/, /teŋ²¹³/. MCPDict 汕頭.tsv (cited by the row): 中 teŋ3 and toŋ3 文.; medium)
1. 中:2 nan [variants] `tiòng [tiɔŋ˩˩] (no variants)` → `Add variants 白讀 tìng [tiɪŋ˩˩] and 文讀 tiòng [tiɔŋ˩˩]. The Taipei value and the iɪŋ spelling match this row's existing convention (星 sing siɪŋ˦˦, 城 sîng siɪŋ˨˦).` — The row's cited Wiktionary gives a Taiwanese vernacular reading for 中 zhòng 'hit'. Only the literary reading is shown. (source: Wiktionary 中 (zhòng zh-pron): mn=ml,jj,tw:tiòng/ml,jj,tw:tèng, note 'tiòng - literary; tèng - vernacular'. Rendered: Tâi-lô tìng, Sinological IPA (Taipei) /tiɪŋ¹¹/.; medium)
2. 頭 cpx [variants] `táu [tʰau˩˧] (no variants)` → `Add variants 白讀 táu [tʰau˩˧] and 文讀 tá̤u [tʰieu˩˧]. This row already uses 白讀/文讀 variants, e.g. 二, 三, 五, 六.` — The row's cited Wiktionary gives a Putian literary reading for 頭 alongside the vernacular one. Only the vernacular is shown. (source: Wiktionary 頭: px=pt,xy:tao2/pt,xy:tieo2, px_note 'tao2 - vernacular; tieo2 - literary'. Rendered Putian: tieo2 = Báⁿ-uā-ci̍ tá̤u, Sinological IPA /tʰieu¹³/ (tao2 = táu /tʰau¹³/). MCPDict 莆田.tsv agrees: tʰau2- and tʰiau2.; medium)
3. 蛇 nan_ph [variants] `tsuâ [tsua˨˦] (no variants)` → `Add variants 白讀 tsuâ [tsua˨˦] and 文讀 siâ [sia˨˦], matching how this row already treats 熱 (白讀 lua̍h / 文讀 lia̍t).` — The row's meta says that where a character has both a vernacular and a literary reading, both are shown as variants. Wiktionary tags both readings of 蛇 for Philippine Hokkien, but the literary siâ is missing. (source: Wiktionary 蛇: mn=ml,tw,jj,yc,ph,md:chôa/siâ, mn_note 'chôa - vernacular; siâ - literary'. The ph tag covers both readings.; medium)
4. 頭 nan [ipa] `surface thâu, ipa missing (HAN_DATA['頭'].ipa.nan undefined); variants 白讀 thâu [tʰau˨˦], 文讀 thiô [tʰio˨˦]` → `ipa tʰau˨˦ (the same cell's own 白讀 variant value)` — The main cell has a surface but no IPA, so surface and IPA disagree. This is systemic: 29 nan cells have a surface with no IPA (馬, 鳥, 目, 耳, 口, 手, 血, 肉, 人, 走, 坐, 見, 食, 上, 下, 央, 東, 西 and others). Only 頭 is in this round's character set. (source: Internal consistency check on hanmap_data.js (HAN_DATA surface present, ipa absent). The value comes from the cell's own HAN_VARIANTS entry, which matches Wiktionary 頭 (thâu, vernacular).; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — Confirmed in both of the row's sources. Wiktionary 中, second zh-pron, has mn-t=dong3/dêng3 with the note 'dong3 - literary; dêng3 - vernacular', rendered IPA /toŋ²¹³/, /teŋ²¹³/. MCPDict 汕頭.tsv has 中 teŋ3 and toŋ3 文. I added a 白讀/文讀 pair. The main cell stays dong3 (the 文讀), because nan_te keeps the 文讀 as its main reading for 熱 (riag8) and 女 (ni2). Tone 3 stays ˨˩˧ as in the current cell. [checked: en.wiktionary 中 raw and rendered (zhòng section); MCPDict 汕頭.tsv lines 中 teŋ3 / 中 toŋ3 文; dump of nan_te 中:2, 熱, 女]
1. APPLY (applied by orchestrator) — Confirmed. Wiktionary 中 (zhòng) has mn=ml,jj,tw:tiòng/ml,jj,tw:tèng with the note 'tiòng - literary; tèng - vernacular'. It renders Tâi-lô tìng with Sinological IPA (Taipei) /tiɪŋ¹¹/. The iɪŋ spelling matches the row's 星 sing siɪŋ˦˦ and 城 sîng siɪŋ˨˦. The main cell stays tiòng. [checked: en.wiktionary 中 rendered Hokkien section; dump of nan 星, 城]
2. APPLY (applied by orchestrator) — Confirmed. Wiktionary 頭 has px=pt,xy:tao2/pt,xy:tieo2 with the note 'tao2 - vernacular; tieo2 - literary'. It renders Putian tieo2 as Báⁿ-uā-ci̍ tá̤u, /tʰieu¹³/, and tao2 as táu, /tʰau¹³/. cpx already records 白讀/文讀 variants (三, 星, 城). The main cell táu (the 白讀) is unchanged. [checked: en.wiktionary 頭 raw and rendered Pu-Xian section; dump of cpx 星, 城]
3. APPLY (applied by orchestrator) — Confirmed. Wiktionary 蛇 has mn=ml,tw,jj,yc,ph,md:chôa/siâ with the note 'chôa - vernacular; siâ - literary'. The ph tag covers both readings. The row's meta says both readings are shown as variants, as for 熱. The rendered siâ IPA is /sia²⁴/, the same 陽平 contour as the row's tsuâ tsua˨˦. The main cell stays tsuâ. [checked: en.wiktionary 蛇 raw and rendered; nan_ph meta; dump of nan_ph 熱]
4. APPLY (applied by orchestrator) — Dump confirms HAN_DATA['頭'].ipa.nan is undefined while the surface is thâu. The cell's own 白讀 variant thâu has tʰau˨˦, and Wiktionary lists thâu as vernacular (/tʰau²⁴/). The same fix was applied in review 107 #5 (貓 nan). Only 頭 is changed here. The other 28 cells are outside this round's character set. [checked: dump of nan 頭; hanmap_reviews/107_closed.md #5 precedent; en.wiktionary 頭]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED The 白讀 dêng3 teŋ˨˩˧ and 文讀 dong3 toŋ˨˩˧ pair matches Wiktionary and MCPDict 汕頭. Keeping the 文讀 as the main cell follows how nan_te handles 熱 and 女.
1. ✓ CLOSED tìng tiɪŋ˩˩ matches the Taipei IPA that Wiktionary renders. The variant pair is correct.
2. ✓ CLOSED The 文讀 tá̤u tʰieu˩˧ matches the Putian form Wiktionary renders. The tone letters follow the row's existing ˩˧.
3. ✓ CLOSED siâ sia˨˦ is tagged ph in Wiktionary, and its 陽平 contour matches tsuâ.
4. ✓ CLOSED The IPA tʰau˨˦ comes from the cell's own 白讀 variant, following the review 107 precedent.

**File status: CLOSED**

## Slice wu-hui (wuu,wuu_nb,wuu_sz,wuu_wz,wuu_qt,wuu_hz,wuu_jx,wuu_jh,wuu_xc,czh,czh_jx,czh_wy,wxa)

### Reviewer self-introduction (ペルソナ自己紹介)
I review Wu and Hui dialect data. I check every cell against the MCPDict town table or the Wiktionary zh-pron data the row itself cites, and I flag a cell only when the row's own source disagrees with it.

No issues found.

**File status: CLOSED**

## Slice hakka-gan-xiang (hak_cn,hak_tw,hak_hl,hak_hy,hak_she,gan,gan_yc,gan_ja,gan_fz,gan_yt,hsn,hsn_sf,hsn_hy,hsn_ld)

### Reviewer self-introduction (ペルソナ自己紹介)
Reviewer for Hakka, Gan and Xiang rows. I checked each cell against the row's own cited MCPDict town table (南昌, 宜春, 吉安, 臨川, 鷹潭, 雙峰, 衡陽, 婁底, 景寧鄭坑, plus 梅縣 and 長沙 for comparison) and against the Wiktionary zh-pron wikitext. I also checked earlier decisions in the closed reviews.

### Issues found
0. 飲 hak_she [surface] `surface im³⁵ / ipa im˧˥` → `Empty the cell, which is what gan_yt 飲 already is. If the orchestrator prefers to keep it, gan_yt should get in³⁵ on the same grounds. Either way the two rows should match.` — The row's only source, MCPDict 景寧鄭坑, lists 飲 just once, as 'im3' with the note '米汤'. That is the noun 'rice water', not the verb 'drink' that this map shows. Review 97 turned down the same kind of entry for gan_yt ('gan_yt 飲: in3 glossed 米汤 (noun rice water), not drink sense'), and gan_yt is still empty. The She cell rests on the same sense-restricted gloss, so the two rows are treated differently for the same evidence. (source: raw.githubusercontent.com/osfans/MCPDict/master/tools/tables/output/景寧鄭坑.tsv: '飲\tim3\t米汤' (no other 飲 line); 鷹潭.tsv: '飲\tin3\t米汤'; hanmap_reviews/97_closed.md line 37; medium)
1. 森 hak_cn [ipa] `surface sêm / ipa sɛm˦˦` → `ipa sem˦˦ (surface sêm unchanged)` — Everywhere else in this row, Pha̍k-fa-sṳ ê is written [e] in the IPA: 生 sên sen˦˦, 星 sên sen˦˦, 天 thiên tʰien˦˦, 千 chhiên tsʰien˦˦, 雞 kê ke˦˦. 森 is the only cell that uses [ɛ]. The Meixian source also has a mid e vowel here, and the sister row hak_hl writes the same sêm as sem˥˧. (source: MCPDict 梅縣.tsv: '森\tsem1'; Wiktionary 森 zh-pron |h=pfs=sêm;...;gd=sêm1; row scan of hak_cn surfaces containing ê, run with node on hanmap_data.js; low)
2. 熱 gan_fz [variants] `main let³² / let̚˧˨; variants 白讀 ȵiɛt⁴ / ȵiɛt̚˦ and 文讀 let³² / let̚˧˨` → `Hold the 文讀 label on let³², or drop the 白讀/文讀 pair and keep let³² as the only reading, following the review 95/101 rule on pairs the source does not label` — In the 臨川 table both readings of 熱 carry the '-' (白讀) mark: 'ȵiɛt8-' and 'let7-'. This is not how the row's real pairs look. For 日, 肉 and 人 the l- reading has no mark (日 lit7, 肉 luʔ7, 人 lin2), and the row's 文讀 label for those comes from that unmarked reading. Nothing in the source supports calling let³² 文讀 for 熱. (source: MCPDict 臨川.tsv: '熱\tȵiɛt8-', '熱\tlet7-' compared with '日\tȵit8-', '日\tlit7' and '肉\tȵiuʔ8-', '肉\tluʔ7'; hanmap_reviews/101_closed.md (hold on 白/文 labels for unlabelled pairs, citing reviews 95 and 90); low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — MCPDict 景寧鄭坑.tsv has one line for 飲, 'im3' with the gloss 米汤. That is the noun 'rice water', not the verb 'drink' this map shows. Review 97 (97_closed.md line 37) already refused the same entry for gan_yt ('in3 glossed 米汤'), and gan_yt is still empty. So the She cell has no source for the 'drink' sense. Emptying it (surface and ipa) brings it into line with gan_yt. An empty cell is fine when the row's source lacks the character in this sense. [checked: raw.githubusercontent.com/osfans/MCPDict/master/tools/tables/output/景寧鄭坑.tsv: only '飲\tim3\t米汤'; 鷹潭.tsv: '飲\tin3\t米汤'; hanmap_reviews/97_closed.md:37; dump: hak_she 飲 im³⁵/im˧˥, gan_yt 飲 empty]
1. APPLY (applied by orchestrator) — I scanned every hak_cn cell. Pha̍k-fa-sṳ ê comes out as [e] in all of them (天 tʰien˦˦, 生 sen˦˦, 星 sen˦˦, 雞 ke˦˦, 千 tsʰien˦˦), and so does plain e (頭 tʰeu, 北 pet, 黑 het). 森 sɛm˦˦ is the only hak_cn IPA with ɛ. The sources have a mid e here too: MCPDict 梅縣 gives sem1 and Wiktionary gives pfs=sêm, hrs=h:semˋ, gd=sêm1. The surface sêm stays as it is. [checked: MCPDict 梅縣.tsv '森\tsem1'; en.wiktionary.org 森 raw wikitext line 37 '|h=pfs=sêm;hrs=h:semˋ;gd=sêm1'; node scan of hak_cn IPA for e/ɛ in hanmap_data.js]
2. APPLY (applied by orchestrator) — MCPDict 臨川.tsv marks both readings of 熱 with the 白讀 '-' mark: 'ȵiɛt8-' and 'let7-'. For 日, 肉 and 人, the row's 文讀 label comes from the one reading that has no mark (lit7, luʔ7, lin2). 熱 has no unmarked reading, so calling let³² 文讀 has no support. Labelling both 白讀 would break the one-reading-per-label rule. Reviews 90, 95 and 101 settled that pairs without a usable source label are cut to one reading. I am keeping the current main cell let³²/let̚˧˨, which the source attests, and deleting the variants. No closed review covers gan_fz 熱. [checked: MCPDict 臨川.tsv: '熱\tȵiɛt8-', '熱\tlet7-', '日\tȵit8-', '日\tlit7', '肉\tȵiuʔ8-', '肉\tluʔ7', '人\tȵin2-', '人\tlin2'; hanmap_reviews/101_closed.md:100; dump of gan_fz 熱/日/肉/人]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED Both hak_she 飲 fields are now empty. This matches gan_yt and the review 97 ruling on the 米汤 gloss.
1. ✓ CLOSED The ipa is now sem˦˦, which fits the row's ê→[e] convention and MCPDict 梅縣 sem1. The surface is unchanged.
2. ✓ CLOSED The variants are removed and the main cell let³²/let̚˧˨ stays. This follows the rule from reviews 90/95/101 for pairs the source does not label. 臨川 marks both readings of 熱 with '-'.

**File status: CLOSED**

## Slice jin-historical (cjy,cjy_dt,cjy_cz,cjy_lv,cjy_xz,och,zh_han,zh_tang,pst)

### Reviewer self-introduction (ペルソナ自己紹介)
Reviewer of Jin dialect readings and historical Chinese reconstructions. I checked each cell against the row's own cited source: the MCPDict tables 太原, 大同, 長治, 離石 and 忻州 (忻州秀容 returns 404), the Jin |j= lines in Wiktionary zh-pron, the Baxter-Sagart data in Wiktionary's och-pron-BS modules, StarLing bigchina for the Eastern Han forms and StarLing stibet for the pst forms.

### Issues found
0. 熱 pst [empty-cell] `empty` → `surface and ipa "*cha"` — The row's cited source has a root for this character's meaning, so the cell does not need to be empty. A StarLing stibet meaning search for 'hot' returns one record: Proto-Sino-Tibetan *cha 'hot' (Tibetan cha 'hot', chad 'heat'; Burmese LB *cha 'warm, hot'; Lushai sa; Kiranti *chò(-s)). The record gives no Chinese reflex. The row meta says each cell is 'the reconstructed root for the character's meaning, which is not always the root behind the Chinese word itself', and the row has filled cells this way before: 貓 in review 107 and 鼠 in review 115 (APPLY). StarLing gives the form without brackets, so it should be copied exactly. Severity is low because the record lists no Chinese cognate. No closed review has ruled on 熱 in the pst row. (source: StarLing stibet (starlingdb.org/cgi-bin/response.cgi, basename=/data/sintib/stibet), text_meaning=hot: 'Proto-Sino-Tibetan: *cha; Meaning: hot; Tibetan: cha hot, chad heat, chan hot, warm; Burmese: LB *cha warm, hot; Lushai: sa (sat) be hot; Kiranti: *chò(-s); Comments: PG *chà hot; Sh. 54; Ben. 27.' Precedent: hanmap_reviews/115_closed.md (鼠 pst *ruak APPLY), 107_closed.md (貓 pst); low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — The dump shows the pst cell for 熱 is empty. I re-ran the StarLing stibet meaning search for 'hot' (substring match). It returns 3 records, and only one has the plain meaning 'hot': Proto-Sino-Tibetan *cha (Tib. cha 'hot', chad 'heat'; LB *cha 'warm, hot'; Lushai sa; Kiranti *chò(-s); PG *chà). The other two are *ƛāŋ 'steam, hot liquid' (湯) and *ʔŭk 'warm, hot' (燠), and each is tied to a different Chinese word. The row meta says each cell is 'the reconstructed root for the character's meaning, which is not always the root behind the Chinese word itself'. The row already fills cells from meaning searches with no Chinese reflex: 鼠 *ruak (review 115, APPLY) and 貓 (review 107). StarLing gives the form without brackets, so I copy it as is. A text_chin=熱 search got 'server may be busy', so I could not confirm that no record is filed under the character itself. No closed review rules on 熱 in the pst row. [checked: starlingdb.org/cgi-bin/response.cgi basename=/data/sintib/stibet text_meaning=hot (3 records: *cha 'hot'; *ƛāŋ 'steam, hot liquid' 湯; *ʔŭk 'warm, hot' 燠); hanmap_reviews/115_closed.md #1 (鼠 pst precedent); row meta via dump.js]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED The edit sets both surface and ipa to '*cha'. That matches the StarLing stibet record for 'hot' exactly, with no brackets, and it follows the row's rule of filling cells by meaning (鼠 in review 115, 貓 in review 107). The worker checked the two other hits from the substring search (*ƛāŋ 湯 and *ʔŭk 燠) and set them aside correctly, because each is tied to a different Chinese word.

**File status: CLOSED**

## Slice japonic-koreanic (ja,ja_kun,ja_ojp,pja,ko,ko_kp,ko_hun,ko_mid,pko)

### Reviewer self-introduction (ペルソナ自己紹介)
A reviewer of Sino-Japanese and Sino-Korean historical phonology. I check on-yomi layers (Go-on, Kan-on, Tō-on, Kan'yō-on), kun and hun glosses, and Dongguk Jeongun readings against the Wiktionary ja-readings and ko-hanja data and each row's own conventions.

No issues found.

**File status: CLOSED**

## Slice vietic-tai-hmong (vi,vi_c,vi_s,vi_nom,vi_ohan,za,za_sd,th,ptai,hmn,phm,paa)

### Reviewer self-introduction (ペルソナ自己紹介)
I review the Vietic, Tai and Hmong-Mien rows. I check each cell against the row's own cited sources: MCPDict 邕寧百濟壯語 for za, Wiktionary Zhuang za-head entries for za_sd, Wiktionary Vietnamese/Nôm and Proto-Tai/Proto-Austroasiatic entries for the rest, and the closed reviews so settled holds are not re-opened.

### Issues found
0. 中:2 hmn [surface] `surface "ntaus", ipa "ⁿdau˨˩"` → `surface "raug", ipa "ɻau˨˩ˀ". Build the IPA from the row's own conventions: -g = low breathy/creaky tone, as the row already uses for the -m ˨˩ˀ in niam. Check this against Heimbach before applying. If the orchestrator cannot confirm the IPA, keep ntaus.` — The sense of 中:2 is 命中 'hit (a target) / be correct'. White Hmong ntaus is the general verb 'to strike, beat'. The word for 'hit the mark, be correct' is raug. Wiktionary derives raug from Proto-Hmongic *drɔᶜ 'to hit a target' (Ratliff 2010, pp. 125, 210, 282) and glosses it 'correct, accurate' and 'to incur, be afflicted with'. ntaus matches the 'strike' half of the gloss but not 命中. (source: en.wiktionary.org/w/index.php?title=raug&action=raw (White Hmong: {{inh|mww|hmn-pro|*drɔᶜ|t=to hit a target}}, Adjective: correct, accurate; ref R:hmx-pro:Ratliff 2010). The row cites Wiktionary White Hmong entries. ntaus has no Wiktionary entry.; low)
1. 飲 ptai [surface] `surface "*ɗɯːm.A", ipa "*ɗɯːm˧"` → `surface "*ɗɯːm.B", ipa "*ɗɯːm˨" (the row's B value, as in 女 *meː.B / ˨). Apply only if the orchestrator can confirm the tone category in Pittayaporn 2009.` — Every reflex cited for this etymon points to tone category B, not A. Thai ดื่ม is a mid-class initial with mai ek, which is B1. Lao ດື່ມ also has mai ek, so B1. Zhuang ndumq has -q, which is tone 5 = B1. Review 57 (F24) set *ɗɯːmᴬ by saying Pittayaporn has this form, but quoted no page. Wiktionary has no Proto-Tai page for this etymon. Category A has no support in the cognate set. (source: en.wiktionary.org ดื่ม raw wikitext: Etymology 'Cognate with {{cog|lo|ດື່ມ}}, {{cog|khb|ᦡᦹᧄᧈ}}, {{cog|za|ndumq}}' (no Proto-Tai reconstruction given). Wiktionary has no Reconstruction:Proto-Tai page under ɗ- for 'drink' (allpages listing: ɗaŋᴬ, ɗrwajᴬ, ɗwɤːjᴬ, ɗwɯːᴬ only). hanmap_reviews/57_closed.md F24.; low)

### Worker round-1 response (作業者ラウンド1)
0. HOLD — 中:2's row gloss is plain 'hit'. ntaus ('to strike, hit') fits that gloss, so the cell is a reasonable choice of word, not a clear error. raug's Wiktionary senses are mostly 'encounter / incur / correct'; it would only fit a narrower 命中 reading. The proposed IPA is also wrong. In White Hmong RPA, -g is the low breathy tone (about ˧˩ with breathy voice), while -m is the low creaky/checked tone (˨˩ˀ). So 'ɻau˨˩ˀ' mixes up -g with -m. I could not check Heimbach for a correct IPA, and the IPA rule is binding. Keep ntaus. [checked: dump of hmn 中:2 (ntaus / ⁿdau˨˩, gloss 'hit'); en.wiktionary raug raw (inh hmn-pro *drɔᶜ 'to hit a target'; senses encounter/incur/correct); hmn meta sources (Heimbach 1979, WOLD, Wiktionary)]
1. APPLY (applied by orchestrator) — Every attested reflex points to tone category B1, none to A. Thai ดื่ม has a mid-class initial ด with mai ek, which is B1. Lao ດື່ມ also has mai ek. Tai Lü ᦡᦹᧄᧈ has tone mark ᧈ, the B-series mark. Zhuang ndumq ends in -q, tone 5, which is B1. Review 57 F24 fixed the root (*ɣɯn to *ɗɯːm), and that stays. But the 'ᴬ' it added had no page citation, and no Tai reflex set supports it. A reconstruction's tone category is fixed by its reflexes, so .A cannot stand against a uniform B1 set. I could not open Pittayaporn 2009 directly. The row's B convention (.B with IPA ˨) is confirmed by 女 *meː.B/˨, 四 *siː.B/˨, 坐 *naŋ.B/˨ and others. [checked: en.wiktionary ดื่ม raw (cognates lo ດື່ມ, khb ᦡᦹᧄᧈ, za ndumq); en.wiktionary ດື່ມ raw; hanmap_reviews/57_closed.md F24; ptai row dump of all .B cells for convention]

### Reviewer round-2 response (再評価 round-2)
0. △ ACCEPTED Keeping the cell is reasonable. The row's gloss for 中:2 is plain 'hit', and ntaus means 'to strike, hit'. The worker is also right about my proposed IPA: in White Hmong RPA, -g is the low breathy tone and -m is the creaky/checked tone, so 'ɻau˨˩ˀ' was wrong. Nobody has checked Heimbach for the correct IPA, so this cell should not change.
1. ✓ CLOSED The edit matches every cited reflex: Thai ดื่ม, Lao ດື່ມ, Tai Lü ᦡᦹᧄᧈ and Zhuang ndumq all point to tone B1. The new values *ɗɯːm.B and *ɗɯːm˨ follow the row's B convention, as in 女 *meː.B/˨. The root *ɗɯːm set in review 57 is kept.

**File status: CLOSED**

## Slice tb-tungusic-mongolic (bfs,bo_sino,txg,ptb,mnc,sjo,juc,ptung,pmgl,zkt)

### Reviewer self-introduction (ペルソナ自己紹介)
I review Tungusic and Sino-Tibetan material against the sources each row cites: MCPDict town tables for Bai, and Grube's Jučen-deutsches Glossar for Jurchen. I report only what those sources show.

### Issues found
0. 雲 juc [empty-cell] `(empty)` → `surface tugi / ipa tuɡi / native —` — The row cites Grube (1896), Jučen-deutsches Glossar, and that glossary has the character: 'tüh-kih, Wolken. 6. m. tugi' (archive.org 11793168bsb, djvu text line 6848). The Jurchen form matches Manchu, so under the row's stated rule the Manchu spelling tugi is kept. The IPA follows the row's g→ɡ convention (長:1 gomigi→ɡomiɡi), and the mnc row has the same 'tugi / tuɡi'. (source: Grube, Die Sprache und Schrift der Jučen (1896), Jučen-deutsches Glossar, entry tüh-kih 'Wolken' (no. 6), 'm. tugi'; https://archive.org/download/11793168bsb/11793168bsb_djvu.txt; medium)
1. 女 juc [empty-cell] `(empty)` → `surface hehe / ipa xexe / native —` — Grube's glossary has 'höi-hei-oh nich-rh-mä, Weib. 299. m. hehe niyalma' (djvu line 5514). The first word is the Manchu-matching hehe 'woman' (niyalma means 'person'). The row already has 人 niarma from the same glossary, and the mnc row has 女 hehe. The IPA follows the row's h→x convention (orho→orxo, meihe→meixe); juc keeps e as e, not ə (meixe). (source: Grube 1896, Jučen-deutsches Glossar, entry 'höi-hei-oh nich-rh-mä, Weib' (no. 299), 'm. hehe niyalma'; archive.org 11793168bsb djvu text; low)
2. 熱 juc [empty-cell] `(empty)` → `surface halhun / ipa xalxun / native — (the orchestrator should confirm the romanization against Kane 1989 before applying)` — Grube's glossary has 'hah-lu-wen, heiss. 92.' (djvu line 5433), so the row's own source attests the 'hot' sense. Grube gives no Manchu equivalent here. The proposed spelling reads the transcription as the cognate of Manchu halhūn, written without the macron as the row does (indahun). Because that spelling is my reading of Grube's transcription and not a form the source prints, apply it only if Kane (1989) confirms it. (source: Grube 1896, Jučen-deutsches Glossar, entry 'hah-lu-wen, heiss' (no. 92); archive.org 11793168bsb djvu text; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — Grube 1896, Jučen-deutsches Glossar (djvu line 6848) has 'tüh-kih, Wolken. 6. m. tugi' (the OCR reads 'tugt'). The two syllables tu-gi match Manchu tugi, so the row's stated rule keeps the Manchu spelling. The IPA uses ɡ as the row does (gomigi→ɡomiɡi, segi→seɡi), and native '—' follows every other juc cell. The cell is currently empty, and no closed review covers juc 雲. [checked: archive.org 11793168bsb djvu text, line 6848; the juc row's cells via hanmap_data.js]
1. HOLD — Grube's entry is 'höi-hei-oh nich-rh-mä, Weib. 299. m. hehe niyalma'. The Jurchen first element is transcribed in three syllables (höi-hei-oh), so it does not plainly match the two-syllable Manchu hehe. Grube's 'm. hehe niyalma' is the Manchu equivalent of the whole compound, not a reading of the Jurchen form. The row writes the glossary's Jurchen form wherever it differs from Manchu (人 = niarma, not niyalma), so the right spelling of the extra -oh syllable has to come from Kane 1989 or Jin 1984. I could not consult either, and Wiktionary 女 has no Jurchen entry. Leave the cell empty for now. [checked: Grube djvu lines 5514-5515; Wiktionary 女 raw wikitext (no Jurchen)]
2. HOLD — Grube attests 'hah-lu-wen, heiss. 92.' but gives no Manchu equivalent. 'halhun' is the reviewer's own reading of the transcription, and the reviewer also asks for Kane 1989 confirmation. The transcription ha-lu-wen does not directly show the -lh- cluster. I could not check Kane, and Wiktionary 熱 has no Jurchen entry. Writing 'halhun' would mean guessing the form, so the cell stays empty. [checked: Grube djvu line 5433; Wiktionary 熱 raw wikitext (no Jurchen)]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED tugi / tuɡi / — matches Grube's 'tüh-kih, Wolken. 6. m. tugi' and follows the row's g→ɡ and native '—' conventions.
1. △ ACCEPTED Holding is reasonable. The Jurchen 'höi-hei-oh' has three syllables and Grube's 'm. hehe niyalma' gives the Manchu for the whole compound, so the Jurchen spelling needs Kane 1989 or Jin 1984.
2. △ ACCEPTED Holding is reasonable. Grube prints no Manchu equivalent for 'hah-lu-wen', so 'halhun' would be my reading of it. I said in the finding that Kane 1989 should confirm it first.

**File status: CLOSED**

## Slice meta-labels (hak_cn,nan_te,wuu,zh_gl,hak_hy,zh_han)

### Reviewer self-introduction (ペルソナ自己紹介)
A Sinitic dialectology reviewer who checks that row descriptions agree with the row's own cells, and checks gloss translations in all 19 UI languages.

### Issues found
0. (meta) zh_gl [meta] `(酒 tsiɐu, 久 kiɐu)` → `(酒 tsiəu, 九 kiəu)` — The zh_gl description quotes IPA that does not match the row. The row writes this final as -iəu in every case: 酒 ziu⁵³ [tsiəu˥˧], 九 giu⁵³ [kiəu˥˧], 秋 [tsʰiəu˦˦], and also 頭 [tʰəu˧˩]. It never uses ɐ. 久 is not a map character, so it cannot be checked against the row. 九 is on the map, makes the same sharp/rounded (尖團) contrast, and has a checked cell. The same string '酒 tsiɐu, 久 kiɐu' (with '、' or '،' as the separator in the ja/zh/yue/ar texts) appears in all 19 description languages, and each one needs the same replacement. (source: hanmap_data.js zh_gl cells: HAN_DATA['酒'].ipa.zh_gl = 'tsiəu˥˧', HAN_DATA['九'].ipa.zh_gl = 'kiəu˥˧', 秋 'tsʰiəu˦˦'; 久 has no HAN_DATA entry; medium)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — Confirmed with the dump. Every zh_gl cell writes this final as -iəu: 酒 tsiəu˥˧, 九 kiəu˥˧, 秋 tsʰiəu˦˦. 頭 is tʰəu˧˩. No zh_gl cell uses ɐ. So the '酒 tsiɐu, 久 kiɐu' example in the description contradicts the row's own IPA. 久 has no HAN_DATA entry. 九 is also a 見母 (velar) character like 久, so it shows the same sharp/rounded (尖團) contrast, and it has a checked cell. The string appears exactly 19 times, once in each description language (en ja ko zh zh-Hant/yue vi th id hi de fr it es pt ru uk ar he sw). Each one gets its own unique replace_text edit. Each language keeps its own separator, including the ja/zh full-width '、' with no space and the Arabic '،'. Only the IPA and the example character change; all other text stays as it is. The source is the row's own IPA cells, which already follow 蓝庆元《柳州方言研究》. No prior closed-review decision covers this text. [checked: dump.js zh_gl 酒,九,秋,頭 (HAN_DATA ipa.zh_gl), grep of hanmap_data.js (19 occurrences), hanmap_reviews/*_closed.md grep for zh_gl]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED Edits have not been applied yet. The file still contains all 19 occurrences of '久 kiɐu'/'tsiɐu', one per description language. The 19 replacement strings are correct. The new values tsiəu and 九 kiəu match the row's own cells (酒 tsiəu˥˧, 九 kiəu˥˧). Each language keeps its own separator.

**File status: CLOSED**

