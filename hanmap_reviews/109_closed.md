# Han Map review 109 — rally 2027-01-03 round 9 of 20 (九山秋魚足飯走黑遠無)

10 threads: nine row-group slices (reviewer → worker → reviewer re-evaluation) and one meta/gloss slice. Edits are applied by the orchestrator only when the worker verified them against the row's own cited source and the reviewer did not push back.

Applied 35 edit(s); 0 edit(s) could not be applied (current value had changed or was mistyped) and are listed at the end.

## Slice mandarin (zh,zh_sc,zh_cd,zh_cq,zh_xa,zh_km,zh_jn,zh_kf,zh_hf,zh_nj,zh_jh,zh_tj,zh_lz,zh_db,zh_wh,zh_jiao,zh_gl,dng,zh_tw,zh_yuan,zh_phagspa)

### Reviewer self-introduction (ペルソナ自己紹介)
Reviewer for Mandarin dialect rows. I compared each cell with the row's own cited MCPDict town table and Wiktionary zh-pron, and checked the closed-review decisions (68, 84, 95, 101–105) so settled questions stay closed.

### Issues found
0. 足 zh_jiao [variants] `only main zu⁵⁵ / tsu˥˥, no variants` → `add variants [{surface 'ju⁵⁵', ipa 'tsy˥˥', label '白讀'}, {surface 'zu⁵⁵', ipa 'tsu˥˥', label '文讀'}]; main stays zu⁵⁵ / tsu˥˥. Spelling follows the row's sharp-sibilant convention (酒 jiu/tsiou, 雪 xue/syə, 虹 白讀 jiang/tsiaŋ).` — The row's cited source labels two readings itself, and the cell has only the literary one. Tone 3 = 55 in this row (the 68_closed fix gave 足 zu⁵⁵). Review 102 used the same pattern to add 虹 zh_jiao variants from the table's own 文讀 mark. (source: MCPDict tools/tables/output/青島.tsv: 足 tsu3 [文讀] ; tsy3 [白讀]; medium)
1. 足 zh_sc [variants] `only main zu²¹ / tsu˨˩` → `add variants [{surface 'juo²¹', ipa 'tɕyo˨˩'}, {surface 'zu²¹', ipa 'tsu˨˩'}]. Wiktionary gives no colloquial/literary note, so use the neutral label 又讀 (as with 毛 zh_xa in review 101) unless the owner prefers 白讀/文讀. juo/tɕyo is the row's own spelling (角 文讀 juo²¹/tɕyo˨˩, 學 xuo²¹/ɕyo˨˩).` — The row's cited Wiktionary (Sichuanese) gives two readings for 足, juo2 and zu2. Only zu² is in the cell, so the native 入聲 reading tɕyo (as in 足球) is missing. (source: Wiktionary 足 zh-pron: |m-s=juo2/zu2; medium)
2. 足 zh_cd [variants] `only main zu²¹ / tsu˨˩` → `add variants [{surface 'juo²¹', ipa 'tɕyo˨˩'}, {surface 'zu²¹', ipa 'tsu˨˩'}] with the same label choice as zh_sc (neutral 又讀)` — The row cites Wiktionary (Chengdu Mandarin). Wiktionary's Sichuanese line for 足 is the Chengdu-based juo2/zu2, and the cell leaves out juo2. As a cross-check, MCPDict's 成都 table has only tɕio2 and no ts- reading, so the tɕyo-type reading is clearly the local one. (source: Wiktionary 足 zh-pron |m-s=juo2/zu2; cross-check MCPDict 成都.tsv: 足 tɕio2; medium)
3. 魚 zh_hf [ipa] `surface yu⁵⁵ / ipa y˥˥` → `ipa jy˥˥ (surface unchanged)` — The row writes MCPDict's j- glide before y on every other zero-initial y syllable: 雨 jy˨˦, 遠 jyĩ˨˦, 雲 jyən˥˥, 月 jyɐʔ˦. The cited 合肥 table gives 魚 jy2 for the main city (主城; zʮ2 is the other variety). 魚 is the only cell that drops the glide. Tone 2 = 55 is already correct. (source: MCPDict tools/tables/output/合肥.tsv: 魚 zʮ2 ; jy2 [主城]; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — The cited 青島 table labels both readings itself: 足 tsu3 文讀, tsy3 白讀. Tone 3 = 55 in this row, as confirmed in 68_closed. The spelling follows the row's sharp-sibilant convention (酒 jiu/tsiou). Variant order and labels match the 虹 zh_jiao precedent, 白讀 first. The main cell stays zu⁵⁵ / tsu˥˥. [checked: MCPDict tools/tables/output/青島.tsv lines '足 tsu3 文讀' and '足 tsy3 白讀'; hanmap_reviews/68_closed.md:77-78]
1. APPLY (applied by orchestrator) — The row cites Wiktionary, whose zh-pron gives |m-s=juo2/zu2 in both etymologies 1 and 2, with no note on which is colloquial or literary. So the neutral 又讀 label applies, following the 毛 zh_xa pattern: the main reading gets label '' and the alternate gets '又讀', one label per reading, as the recent guard requires. juo²¹/tɕyo˨˩ is the row's own spelling (角 juo²¹/tɕyo˨˩), and tone 2 = 21 for 入聲 (24_closed). The main cell stays zu²¹. [checked: en.wiktionary.org 足 raw wikitext lines 43 and 97: |m-s=juo2/zu2; hanmap_reviews/101_closed.md (毛 zh_xa 又讀 pattern)]
2. APPLY (applied by orchestrator) — This row also cites Wiktionary (Chengdu), which gives the same m-s=juo2/zu2. The MCPDict 成都 table has only tɕio2, so the tɕ- reading is clearly the local one. The spelling follows Wiktionary and the row's 角 cell (juo²¹/tɕyo˨˩), and the label choice is the same as for zh_sc. The main cell is kept. [checked: en.wiktionary.org 足 raw |m-s=juo2/zu2; MCPDict tools/tables/output/成都.tsv: 足 tɕio2]
3. APPLY (applied by orchestrator) — The 合肥 table gives 魚 zʮ2 and jy2 [主城]. The row follows the 主城 j-glide on every other zero-initial y syllable (雨 jy˨˦, 遠 jyĩ, 雲 jyən, 月 jyɐʔ), so 魚 is the only cell without it. Only the IPA changes. The surface and tone stay as they are. [checked: MCPDict tools/tables/output/合肥.tsv: 魚 zʮ2 / 魚 jy2 主城; dump of zh_hf 雨 ipa jy˨˦]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED The values match 青島.tsv (tsy3 白讀, tsu3 文讀). Tone 55 and the ts spelling follow the row's convention. The main cell is unchanged.
1. ✓ CLOSED juo²¹/tɕyo˨˩ and zu²¹/tsu˨˩ match Wiktionary juo2/zu2. The labels follow the 毛 zh_xa pattern: an empty label on the main reading and 又讀 on the alternate.
2. ✓ CLOSED This applies the same pattern as zh_sc. The reading is supported by Wiktionary m-s and cross-checked against 成都 tɕio2.
3. ✓ CLOSED jy˥˥ matches 合肥 主城 jy2 and the row's j-glide convention. The expect guard is set.

**File status: CLOSED**

## Slice yue-pinghua (yue,yue_ts,yue_gz,yue_dg,yue_nn,yue_bb,yue_dz,yue_zs,yue_hk,yue_mo,cnp,cnp_gl,cnp_jh,cnp_sg)

### Reviewer self-introduction (ペルソナ自己紹介)
Yue/Pinghua dialectology reviewer. I checked every cell mechanically against each row's own MCPDict town table, reading the tone values from the row meta, and checked the Cantonese and Taishanese rows against Wiktionary zh-pron and CUHK.

### Issues found
0. 秋 yue_bb [variants] `surface tʰau⁵⁵ / ipa tʰau˥˥ (no variants)` → `Keep tʰau⁵⁵ as the main reading. Add a second reading tsʰau⁵⁵ / tsʰau˥˥ next to it. The table gives no label for either reading, so the applier chooses the label, as was done for 虹 in review 102. tʰ- for 精-group initials is the Goulou colloquial type; tsʰ- is the standard type.` — The 博白 table lists two readings for 秋, tʰau1 and tsʰau1, but the cell shows only tʰau. The same kind of unlabelled double reading was added as a variant for 虹 in this row (102_closed.md item 2). (source: MCPDict tools/tables/output/博白.tsv: '秋	tʰau1' and '秋	tsʰau1' (tone 1=55 per row meta); precedent hanmap_reviews/102_closed.md #2; low)
1. 無 cnp_jh [variants] `surface u²¹² / ipa u˨˩˨ (no variants)` → `Keep u²¹² (無忧无虑) as the main reading. Add a second reading u²¹ / u˨˩ labelled by its word, e.g. '無聊'. Do not label it 白讀/文讀, because the table marks neither reading with '-' or '='.` — The 嘉禾普滿 table gives 無 two readings that differ only in tone, each tied to a word: u2 (212) in 无忧无虑 and u5 (21) in 無聊. The cell shows only the first. (source: MCPDict tools/tables/output/嘉禾普滿.tsv: '無	u2	1~忧无虑' and '無	u5	2~聊' (tones 2=212, 5=21 per row meta); low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — I fetched 博白.tsv. It has two lines for 秋, '秋 tʰau1' and '秋 tsʰau1', with no gloss and no -/= mark, and tone 1 is 55 per the row meta. The cell has only tʰau⁵⁵. The second reading is sourced, but the reviewer's labelling claim is not. The table does not mark either line as 白 or 文, and no written source says tʰ- is the Goulou colloquial type. The 虹 precedent in 102 #2 relied on a dataset-wide convention backed by Wiktionary for 虹 specifically, and nothing like that covers 秋. So I do not use 白讀/文讀. I follow the neutral pattern zh_xa 毛 uses: primary with an empty label, plus the alternate labelled 又讀. tʰau⁵⁵ stays primary because the table lists it first. One caveat: 秋 is the only one of the row's 精/清-group characters I checked (清 千 草 菜 青 七 寸 村 醋 粗 錯) that has tʰ- at all. [checked: MCPDict tools/tables/output/博白.tsv (fetched): 秋 tʰau1 ; 秋 tsʰau1; row meta tone 1=55; hanmap_reviews/102_closed.md #2; existing zh_xa 毛 variants ['' / 又讀]]
1. APPLY (applied by orchestrator) — I fetched 嘉禾普滿.tsv. It has '無 u2 1~忧无虑' and '無 u5 2~聊', and neither carries the w literary-tone mark. So tone 2 is 212 and tone 5 is 21, per the row meta. The cell has only u²¹². Both readings are tied to a word in the table and neither is marked -/=, so I label them by their words rather than 白讀/文讀. The dataset already has word labels of this kind, e.g. 上面・在上 and 走（go / walk）. I wrote the labels in the traditional characters the dataset uses: 無憂無慮 and 無聊. Primary stays u²¹². [checked: MCPDict tools/tables/output/嘉禾普滿.tsv (fetched): 無 u2 1~忧无虑 ; 無 u5 2~聊; row meta tone map 2=212 5=21]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED The tsʰau⁵⁵/tsʰau˥˥ variant matches the '秋 tsʰau1' line in 博白.tsv, and tone 1=55 per the row meta. I agree with the neutral ''/又讀 label: the table marks neither line as 白讀 or 文讀. tʰau⁵⁵ stays primary because the table lists it first.
1. ✓ CLOSED u²¹²/u˨˩˨ (無憂無慮) and u²¹/u˨˩ (無聊) match the 嘉禾普滿.tsv lines 'u2 1~忧无虑' and 'u5 2~聊', with 2=212 and 5=21 per the row meta. The word labels are in traditional characters and there is no 白讀/文讀 labelling, as I asked.

**File status: CLOSED**

## Slice min (nan,nan_qz,nan_te,nan_pn,nan_xm,nan_zz,nan_hai,nan_lei,nan_sg,nan_my,nan_ph,nan_th,cdo,cdo_fa,mnp,mnz,cpx,msj)

### Reviewer self-introduction (ペルソナ自己紹介)
I review Min dialect data against each row's own cited sources. For this slice I checked every cell against the MCPDict town tables (汕頭, 漳州, 海口, 福安, 永安, 將樂, 檳城閩南話, 雷州), the Wiktionary zh-pron wikitext with its *_note labels, and the rendered Module IPA.

### Issues found
0. 魚 cpx [variants] `surface "hṳ́" ipa "hy˩˧", no variants` → `variants [{surface:"hṳ́", ipa:"hy˩˧", label:"白讀"}, {surface:"gṳ́", ipa:"ky˩˧", label:"文讀"}]; main cell unchanged` — The row's source gives a vernacular/literary pair for 魚 but the cell has only the vernacular reading. The cpx row keeps 白讀/文讀 pairs everywhere else (九, 飯, 遠, 無, 三, 星, 鼠 …). (source: Wiktionary 魚 raw: |px=pt,xy:hy2/pt,xy:gy2 and |px_note=hy2 - vernacular; gy2 - literary. Rendered Module:cpx-pron gives Putian gy2 = BUC gṳ́ /ky¹³/, matching the row's hṳ́ /hy¹³/.; medium)
1. 山 cpx [variants] `surface "suaⁿ" ipa "ɬua˥˧˧", no variants` → `variants [{surface:"suaⁿ", ipa:"ɬua˥˧˧", label:"白讀"}, {surface:"sang", ipa:"ɬaŋ˥˧˧", label:"文讀"}]; main cell unchanged` — The literary reading sang1 is missing. The row already uses this exact syllable for 三 文讀 (sang, ɬaŋ˥˧˧). (source: Wiktionary 山 raw: |px=pt,nr:sua1/…/pt,jk,nr,dh,xy,ft,yy:sang1 and |px_note=sua1/suo1/suann1 - vernacular; sang1 - literary. Rendered page gives Putian sang1 = BUC sang /ɬaŋ⁵³³/.; medium)
2. 山 nan_lei [variants] `surface "sua1" ipa "sua˧˥", no variants` → `variants [{surface:"sua1", ipa:"sua˧˥", label:"白讀"}, {surface:"sang1", ipa:"saŋ˧˥", label:"文讀"}]; main cell unchanged` — The literary reading is missing. The nan_lei row keeps 白讀/文讀 pairs elsewhere (三 sa1/sam1, 星, 光, 霜, 飯, 遠, 無 …). (source: Wiktionary 山 raw: |mn-l=sua1/sang1 and |mn-l_note=sua1 - vernacular; sang1 - literary. Rendered IPA is /sua³⁵/, /saŋ³⁵/. MCPDict 雷州.tsv also lists 山 saŋ1.; medium)
3. 魚 nan_lei [variants] `surface "hu5" ipa "hu˨˨", no variants` → `variants [{surface:"hu5", ipa:"hu˨˨", label:"白讀"}, {surface:"yi5", ipa:"zi˨˨", label:"文讀"}]; main cell unchanged` — The literary reading yi5 is missing. The row writes Leizhou y- as IPA z-, as in 遠 yieng7 [zieŋ˥˥] and 雲 yieng5 [zieŋ˨˨]. (source: Wiktionary 魚 raw: |mn-l=hu5/yi5 and |mn-l_note=hu5 - vernacular; yi5 - literary. Rendered IPA is /hu²²/, /zi²²/. MCPDict 雷州.tsv also lists 魚 zi5.; medium)
4. 走 nan_lei [variants] `surface "zao2" ipa "tsau˧˩", no variants` → `variants [{surface:"zao2", ipa:"tsau˧˩", label:"白讀"}, {surface:"zeu2", ipa:"tsɛu˧˩", label:"文讀"}]; main cell unchanged` — The literary reading given by the row's source is missing. (source: Wiktionary 走 raw: |mn-l=zao2/zeu2 and |mn-l_note=zao2 - vernacular; zeu2 - literary. Rendered IPA is /t͡sau³¹/, /t͡sɛu³¹/.; low)
5. 走 cdo [variants] `surface "cāu" ipa "tsau˧˧", no variants` → `variants [{surface:"cāu", ipa:"tsau˧˧", label:"白讀"}, {surface:"cēu", ipa:"tsɛu˧˧", label:"文讀"}]; main cell unchanged` — The Fuzhou literary reading is missing. The cdo row keeps pairs for 九 gāu/giū, 飯, 遠 and 無. (source: Wiktionary 走 raw: |md=cāu/cēu and |md_note=cāu - vernacular; cēu - literary. Rendered IPA is /t͡sau³³/, /t͡sɛu³³/.; low)
6. 走 cpx [variants] `surface "câu" ipa "tsau˦˥˧", no variants` → `variants [{surface:"câu", ipa:"tsau˦˥˧", label:"白讀"}, {surface:"câ̤u", ipa:"tsieu˦˥˧", label:"文讀"}]; main cell unchanged` — The literary reading zieo3 is missing. The BUC spelling câ̤u and IPA come from the rendered Module and match the row's own 猴 há̤u [hieu]. Wiktionary also gives zou3, marked 'newer literary (to die)'; it is a sense-specific reading and should be left out. (source: Wiktionary 走 raw: |px=pt,xy:zao3/pt,xy:zieo3/pt,xy:zou3 and |px_note=zao3 - vernacular; zieo3 - literary (e.g. 走狗). Rendered Putian: zieo3 = BUC câ̤u /t͡sieu⁴⁵³/.; low)
7. 走 msj [variants] `surface "tseu⁵¹" ipa "tseu˥˩", no variants` → `variants [{surface:"tsɿ⁵¹", ipa:"tsɿ˥˩", label:"白讀"}, {surface:"tseu⁵¹", ipa:"tseu˥˩", label:"文讀"}]; main cell tseu⁵¹ unchanged` — The row's cited table marks tseu3 as literary ('=') and gives a second reading, tsɿ3, glossed 跑 ('run'). This is the everyday colloquial 走, and it is missing. The msj row keeps 白讀/文讀 pairs elsewhere (魚, 飯, 遠, 千, 天, 雞 …). Tone 3 = 51 per the row's meta. (source: MCPDict tools/tables/output/將樂.tsv: '走 tseu3=' and '走 tsɿ3 跑'; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — Wiktionary 魚 raw has |px=pt,xy:hy2/pt,xy:gy2 with the note 'hy2 - vernacular; gy2 - literary'. The rendered Putian entry gives gy2 = BUC gṳ́ /ky¹³/. The tone matches the current hṳ́ /hy˩˧/, and the row keeps 白讀/文讀 pairs elsewhere. Main cell unchanged. [checked: en.wiktionary 魚 action=raw plus the rendered page via the parse API]
1. APPLY (applied by orchestrator) — Wiktionary 山 raw has |px=…pt,…:sang1 with the note 'sang1 - literary'. The rendered Putian entry gives BUC sang /ɬaŋ⁵³³/, the same syllable the row already uses for 三 文讀. [checked: en.wiktionary 山 raw plus rendered page]
2. APPLY (applied by orchestrator) — Wiktionary 山 raw has |mn-l=sua1/sang1 with the note 'sang1 - literary'. The rendered IPA is /sua³⁵/, /saŋ³⁵/. MCPDict 雷州.tsv also lists 山 saŋ1. [checked: en.wiktionary 山 raw plus rendered page; MCPDict 雷州.tsv]
3. APPLY (applied by orchestrator) — Wiktionary 魚 raw has |mn-l=hu5/yi5 with the note 'yi5 - literary'. The rendered IPA is /hu²²/, /zi²²/. MCPDict 雷州.tsv lists 魚 zi5. The row already writes y- as z-. [checked: en.wiktionary 魚 raw plus rendered page; MCPDict 雷州.tsv]
4. APPLY (applied by orchestrator) — Wiktionary 走 raw has |mn-l=zao2/zeu2 with the note 'zeu2 - literary'. The rendered IPA is /t͡sau³¹/, /t͡sɛu³¹/. The row writes ts without a tie bar. [checked: en.wiktionary 走 raw plus rendered page]
5. APPLY (applied by orchestrator) — Wiktionary 走 raw has |md=cāu/cēu with the note 'cēu - literary'. The rendered IPA is /t͡sau³³/, /t͡sɛu³³/, which matches the current main cell tsau˧˧. [checked: en.wiktionary 走 raw plus rendered page]
6. APPLY (applied by orchestrator) — Wiktionary 走 raw gives zieo3 as literary (e.g. 走狗). The rendered Putian entry is BUC câ̤u /t͡sieu⁴⁵³/, the same tone as the main cell câu tsau˦˥˧. The sense-specific zou3 ('to die') is left out, as the reviewer proposed. [checked: en.wiktionary 走 raw plus rendered page]
7. APPLY (applied by orchestrator) — MCPDict 將樂.tsv has '走 tseu3=' (literary) and '走 tsɿ3 跑'. The row already labels an unmarked counterpart to an '=' reading as 白讀 (雞 ke1 / ki1=). Tone 3 = 51 per the meta. Main cell tseu⁵¹ unchanged; the row's main cells are mixed between 白讀 and 文讀 (飯, 遠, 千, 雞 use 文讀). [checked: raw.githubusercontent MCPDict tools/tables/output/將樂.tsv]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED Edit matches the proposal (hṳ́/hy˩˧ 白讀, gṳ́/ky˩˧ 文讀).
1. ✓ CLOSED sang/ɬaŋ˥˧˧ 文讀 added, matching the row's 三.
2. ✓ CLOSED sang1/saŋ˧˥ 文讀 added, confirmed by MCPDict 雷州.
3. ✓ CLOSED yi5/zi˨˨ 文讀 added; follows the row's y-→z- convention.
4. ✓ CLOSED zeu2/tsɛu˧˩ 文讀 added.
5. ✓ CLOSED cēu/tsɛu˧˧ 文讀 added.
6. ✓ CLOSED câ̤u/tsieu˦˥˧ 文讀 added; sense-specific zou3 left out.
7. ✓ CLOSED tsɿ⁵¹ 白讀 / tseu⁵¹ 文讀 per 將樂.tsv; main cell unchanged.

**File status: CLOSED**

## Slice wu-hui (wuu,wuu_nb,wuu_sz,wuu_wz,wuu_qt,wuu_hz,wuu_jx,wuu_jh,wuu_xc,czh,czh_jx,czh_wy,wxa)

### Reviewer self-introduction (ペルソナ自己紹介)
I review Wu and Hui dialects, and I check every cell against the row's own MCPDict town table. I only propose a change when the table spells out the reading or the 白/文 split.

### Issues found
0. 九 wuu_wz [ipa] `surface jiau³⁵ / ipa tɕiau˧˥` → `surface jau³⁵ / ipa tɕau˧˥. The spelling follows this row's own j+a romanization: 金/今 jang³³ = tɕaŋ.` — The row cites the MCPDict 溫州 table (溫州话音档) and says it was cross-checked with 清末溫州 and 溫州龍灣. Both 溫州 and 清末溫州 give 九 as tɕau3, with no -i- medial. Only the Longwan suburban table has tɕiau3. The cell follows the minority suburban reading. The same 溫州 table also has the same final for the homophones 久/韭 tɕau3, 球 dʑau2 and 舅 dʑau4. (source: MCPDict 溫州.tsv: 九 tɕau3, 久 tɕau3, 韭 tɕau3. 清末溫州.tsv: 九 tɕau3. 溫州龍灣.tsv: 九 tɕiau3 数词.; medium)
1. 山 wuu_jh [variants] `surface sa³³⁴ / ipa sɑ˧˧˦, no variants` → `add variants [{surface:'sa³³⁴', ipa:'sɑ˧˧˦', label:'白讀'}, {surface:'san³³⁴', ipa:'sã˧˧˦', label:'文讀'}]. Keep the headword as it is, or make it the 文讀 to match 三/飯. Spelling follows this row's 飯 va¹⁴/van¹⁴.` — The cited 金華 table gives 山 two readings: sɑ1 marked '1' (白) and sã1 marked '2' (文). The cell shows only the colloquial one. This row already gives the a/an split as 白讀/文讀 variants for 飯 and 遠, and review 103 added the same split to 三 from the same table. (source: MCPDict 金華.tsv: 山 sɑ1 '1', 山 sã1 '2' (same marking as 飯 vɑ6 1 / vã6 2). Precedent: hanmap_reviews/103_closed.md #2 (三 wuu_jh).; medium)
2. 秋 wxa [variants] `surface tɕʰiɐ⁵⁵ / ipa tɕʰiɐ˥˥, no variants` → `add variants [{surface:'tɕʰiɐ⁵⁵', ipa:'tɕʰiɐ˥˥', label:'白讀'}, {surface:'tɕʰiou⁵⁵', ipa:'tɕʰiou˥˥', label:'文讀'}]. Keep the headword tɕʰiɐ⁵⁵, since it is the 'autumn' sense.` — The cited 沅陵清水坪 table has two readings for 秋. tɕʰiɐ1 carries MCPDict's '-' (白) mark and is glossed 交~:立秋. tɕʰiou1 is glossed ~千. This row already turns the table's -/= marks into 白讀/文讀 variants (毛 mo⁵³/mɔu³³, 不 pɐ²¹²/pu²¹²). One caveat: tɕʰiou1 has no '=' mark, so the 文讀 label is inferred from the pair. If the orchestrator wants explicit marking on both readings, this can be skipped. (source: MCPDict 沅陵清水坪.tsv: 秋 tɕʰiou1 '~千'; 秋 tɕʰiɐ1- '交~:立秋'. Compare 毛 mɔu5= / mo7-.; low)
3. 魚 wuu [variants] `surface ng6 / ipa ŋ̍˨˧, no variants` → `add variants [{surface:'ng6', ipa:'ŋ̍˨˧', label:'白讀'}, {surface:'yu6', ipa:'ɦy˨˧', label:'文讀'}]. Keep the headword ng6.` — Shanghainese 魚 has a colloquial ŋ̍ and a literary ɦy. The neighbouring rows wuu_nb and wuu_jx already show the same pair as 白讀/文讀 variants, and this row does the same for 無 (m6/vu6). Caveat: I could not fetch Wiktionary (the row's cited source) in this run, because the fetch was blocked. The supporting source here is MCPDict's 上海 table, which is not among this row's cited sources. The orchestrator should confirm against Wiktionary's Shanghai zh-pron before applying. (source: MCPDict 上海.tsv: 魚 ɦy6; 魚 ŋ6- ('-' = 白).; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — The row's main cited table (MCPDict 溫州, 温州话音档) and the 清末溫州 cross-check both give 九 as tɕau3. Only the suburban 溫州龍灣 table has tɕiau3. The row already follows the main table's -i-less forms, for example 金 jang³³/tɕaŋ˧˧, where 龍灣 has tɕiaŋ1. Tone 3 = ³⁵ stays unchanged. [checked: MCPDict 溫州.tsv: 九 tɕau3, 久 tɕau3. 清末溫州.tsv: 九 tɕau3. 溫州龍灣.tsv: 九 tɕiau3 数词, 金 tɕiaŋ1.]
1. APPLY (applied by orchestrator) — The cited 金華 table marks 山 sɑ1 as '1' (白) and sã1 as '2' (文). That is the same marking as 飯 vɑ6 1 / vã6 2, which this row already shows as 白讀/文讀 variants, and as 三, done in review 103. I keep the headword sa³³⁴ because 'mountain' is the colloquial sense. Spellings follow 飯 va¹⁴/vɑ and van¹⁴/vã. [checked: MCPDict 金華.tsv: 山 sɑ1 '1', 山 sã1 '2'. hanmap_reviews/103_closed.md #2.]
2. HOLD — In the 沅陵清水坪 table, 秋 tɕʰiɐ1 is marked '-' (白), but tɕʰiou1 '~千' has no '=' mark. All nine of this row's existing 白讀/文讀 pairs (毛, 不, 生, 家, 大, 木, 地, 食, 學) have an explicit '=' on the 文 side. Labelling tɕʰiou1 as 文讀 would be an inference the source does not make, and the reviewer flagged the same caveat. The headword tɕʰiɐ⁵⁵ is correct as it is. [checked: MCPDict 沅陵清水坪.tsv: 秋 tɕʰiou1 ~千; 秋 tɕʰiɐ1- 交~:立秋. Precedent pairs all carry -/= marks.]
3. APPLY (applied by orchestrator) — I checked the row's own cited source, Wiktionary 魚 zh-pron. It gives w=sh:6ng … sh:6yu, with w_note 'ng/ngei - colloquial; yu - literary'. MCPDict 上海 agrees (ɦy6; ŋ6-). The IPA ɦy˨˧ follows this row's convention: 月 yuq8 = ɦyɪʔ, tone 6 = ˨˧. It also matches wuu_nb 魚 and this row's 無 m6/vu6 pair. I keep the headword ng6. [checked: en.wiktionary.org 魚 raw wikitext zh-pron |w= and |w_note=. MCPDict 上海.tsv: 魚 ɦy6, 魚 ŋ6-.]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED jau³⁵/tɕau˧˥ matches the main 溫州 table and the 清末溫州 cross-check. It also follows the row's j+a spelling.
1. ✓ CLOSED The 白/文 variants follow the 金華 table's 1/2 marks. Spellings match 飯 in the same row. The headword stays sa³³⁴.
2. △ ACCEPTED The hold is reasonable. The table gives no '=' mark on tɕʰiou1, and the row's existing pairs all carry explicit marks.
3. ✓ CLOSED The worker checked the row's cited source: Wiktionary w_note says ng is colloquial and yu is literary. ɦy˨˧ matches the row's tone-6 convention.

**File status: CLOSED**

## Slice hakka-gan-xiang (hak_cn,hak_tw,hak_hl,hak_hy,hak_she,gan,gan_yc,gan_ja,gan_fz,gan_yt,hsn,hsn_sf,hsn_hy,hsn_ld)

### Reviewer self-introduction (ペルソナ自己紹介)
I review Hakka, Gan and Xiang dialect data. I checked every cell against the row's own cited source: the MCPDict town tables (景寧鄭坑, 南昌, 宜春, 吉安, 臨川, 鷹潭, 雙峰, 衡陽, 婁底), English Wiktionary zh-pron (h=, x=, x-l=) together with Module:hsn-pron-Loudi, and the 小學堂 客語 database entries for 梅縣 and 深圳(沙頭角).

### Issues found
0. 秋 hsn_ld [surface] `surface "cio⁴⁴", ipa "tsʰio˦˦"` → `surface "ciou⁴⁴", ipa "tsʰi̯ʊ˦˦"` — Wiktionary 秋 has no Loudi (x-l=) line, so this cell comes from the MCPDict 婁底 fallback: 秋 tsʰio1. The row's meta says such readings are 'converted to the same romanization', but this cell was not converted. It keeps MCPDict's raw final 'io' in both surface and IPA. Everywhere else in the row, MCPDict's 'io' is written as the Wiktionary final 'iou' [i̯ʊ]. Examples: 酒 (MCPDict tsio3) → ziou / tsi̯ʊ; 手 (ɕio3) → xiou / ɕi̯ʊ; 牛 (nio2) → niou / ni̯ʊ; 肉 (nio5) → niou / ni̯ʊ; 九 (MCPDict tɕio3, Wiktionary x-l=jiou3) → jiou / tɕi̯ʊ. The current cell also contradicts itself: in Module:hsn-pron-Loudi the final 'io' is [i̯ɔ] (finalConv io = i̯ɔ), so the surface 'cio' does not match the IPA 'tsʰio' either. It also gives 秋 a different final from 酒, 九 and 手, which share a final with it in the source. The initial tsʰ (spelled c) and tone 44 (tone 1) are correct. (source: MCPDict tools/tables/output/婁底.tsv (秋 tsʰio1; 酒 tsio3; 手 ɕio3; 九 tɕio3); en.wiktionary 九 x-l=jiou3 and 秋 (no x-l line); Module:hsn-pron-Loudi finalConv (io = i̯ɔ, iou = i̯ʊ); medium)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — Confirmed. Wiktionary 秋 has a zh-pron block but no x-l= line, so this cell comes from the MCPDict 婁底 fallback (秋 tsʰio1). The row's meta says fallback readings are converted to the Wiktionary romanization, but this cell kept the raw 'io'. Wherever MCPDict writes 'io', the rest of the row writes iou [i̯ʊ]: 酒 tsio3 → ziou⁴²/tsi̯ʊ˦˨, 手 ɕio3 → xiou⁴²/ɕi̯ʊ˦˨, 九 tɕio3 → jiou⁴²/tɕi̯ʊ˦˨, 牛 nio2 → niou¹³/ni̯ʊ˩˧, 肉 nio5 → niou³⁵/ni̯ʊ˧˥. Module:hsn-pron-Loudi maps io to i̯ɔ and iou to i̯ʊ, so the current IPA 'tsʰio' does not match either spelling. The initial c/tsʰ and tone 44 are unchanged. No closed review has ruled on this cell. [checked: MCPDict tools/tables/output/婁底.tsv (秋 tsʰio1, 酒 tsio3, 手 ɕio3, 九 tɕio3, 牛 nio2, 肉 nio5); en.wiktionary 秋 raw (zh-pron block, no x-l=); Module:hsn-pron-Loudi finalConv (io=i̯ɔ, iou=i̯ʊ); dump of hsn_ld 秋/酒/手/九/牛/肉; grep of hanmap_reviews/*_closed.md]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED The edit sets surface to ciou⁴⁴ and IPA to tsʰi̯ʊ˦˦, which is what I proposed. The other 'io' readings from MCPDict in this row were converted the same way (酒 ziou/tsi̯ʊ, 手 xiou/ɕi̯ʊ, 九 jiou/tɕi̯ʊ). The initial and tone are unchanged.

**File status: CLOSED**

## Slice jin-historical (cjy,cjy_dt,cjy_cz,cjy_lv,cjy_xz,och,zh_han,zh_tang,pst)

### Reviewer self-introduction (ペルソナ自己紹介)
I am a reviewer of Jin dialects and historical Chinese phonology. I checked the five Jin rows against their cited MCPDict town tables (太原, 大同, 長治, 離石, 忻州), and the och and zh_tang rows against Baxter 1992 and Baxter-Sagart 2014 as quoted on Wiktionary, each measured against the row's own notation.

### Issues found
0. 足 zh_tang [surface] `surface "tsiuɪk" / ipa "tsiuɪk̚"` → `surface "tsiuok" / ipa "tsiuok̚"` — 足 is 精母 燭韻 三等 入聲. Baxter 1992 gives tsjowk, the same final as 綠 ljowk. This row writes 燭 as -iuok (綠 liuok) and the 鍾 rhyme, which pairs with it, as -iuoŋ (龍 liuoŋ). The -iuɪk it now has is the row's spelling of the 屋韻 三等 final (六 liuɪk, 竹 ʈiuɪk, 目 miuɪk, 肉 ɲiuɪk, 粥 tɕiuɪk; Baxter -juwk), so 足 currently reads as if it were in the 屋 rhyme. Review 47 changed the surface to match an IPA value that was already wrong; its own reviewer noted that 燭 is not -uɪk. The new evidence here is the 綠 parallel inside the same row, with Baxter tsjowk and ljowk and Zhengzhang tsɨok̚ and lɨok̚ showing one final for both. (source: Wiktionary 足 and 綠 (Middle Chinese: Baxter tsjowk and ljowk; Zhengzhang /t͡sɨok̚/ and /lɨok̚/); the row's own 綠 liuok and 龍 liuoŋ; hanmap_reviews/47_closed.md #6; medium)
1. 秋 zh_tang [surface] `surface "tsʰiu¹²³" / ipa "tsʰiu˩˨˧"` → `surface "tsʰiuɪ¹²³" / ipa "tsʰiuɪ˩˨˧"` — 秋 is 清母 尤韻 平聲, with Baxter 1992 tshjuw, the same final as 酒 tsjuwX. This row writes the 尤 and 有 final as -iuɪ: 酒 tsiuɪ²¹⁴, 九 kiuɪ²¹⁴, 手 ɕiuɪ²¹⁴, 有 and 右 ɦiuɪ²¹⁴. Its -iu is kept for the 虞韻 (無 miu, 雨 ɦiu, 父 biu, 霧 miu). So tsʰiu puts 秋 in the 虞 rhyme, and it no longer matches 酒, which has the same initial group and final. No closed review covers 秋 in zh_tang (review 92 listed 秋 among its keys but made no zh_tang decision on it). (source: Wiktionary 秋 and 酒 (Middle Chinese: Baxter tshjuw and tsjuwX; Zhengzhang /t͡sʰɨu/ and /t͡sɨuX/); the row's own 酒 tsiuɪ²¹⁴ and 無 miu¹²³; medium)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — Wiktionary Module:zh/data/ltc-pron/足 lists the entering reading as 精鍾三開 入即玉, the same rhyme as 綠 (來鍾三開 入力玉), while 六 is 來東三開 入力竹. This row writes 燭 as -iuok (綠 liuok, with 龍 liuoŋ for the paired 鍾 rhyme) and 屋三 as -iuɪk (六 竹 目 肉 粥). So 足 tsiuɪk is a rhyme error. Review 47 #6 only changed the surface to match an IPA value that was already wrong; its own note said 燭 is not -uɪk. The 綠 parallel inside the row is the new evidence. The fix keeps the row's convention: no tone digit for entering tone, and k̚ in the IPA. [checked: Wiktionary Module:zh/data/ltc-pron/足, /綠, /六 (Guangyun fanqie 即玉 and 力玉 vs 力竹); row scan of zh_tang -iuok/-iuɪk finals; hanmap_reviews/47_closed.md #6]
1. APPLY (applied by orchestrator) — Wiktionary Module:zh/data/ltc-pron/秋 gives 清尤三開 平七由, and 酒 gives 精尤三開 上子酉. It is the same 尤 rhyme. A scan of the row shows every 尤/有 character written -iuɪ (酒 九 手 有 右), with -iu kept only for 虞/麌 (無 雨 父). tsʰiu is the one exception and puts 秋 in the 虞 rhyme. No closed review made a zh_tang decision on 秋. The tone value ¹²³/˩˨˧ stays as it is. [checked: Wiktionary Module:zh/data/ltc-pron/秋 and /酒 (Guangyun 七由切, 子酉切); row scan of zh_tang -iu/-iuɪ finals; grep of hanmap_reviews/*_closed.md for 秋]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED 足 is 燭 rhyme (即玉切), so it takes the same final as 綠 liuok. The new tsiuok / tsiuok̚ follows the row's entering-tone convention.
1. ✓ CLOSED 秋 is 尤 rhyme (七由切), the same final as 酒 tsiuɪ. The new tsʰiuɪ¹²³ / tsʰiuɪ˩˨˧ keeps the tone unchanged.

**File status: CLOSED**

## Slice japonic-koreanic (ja,ja_kun,ja_ojp,pja,ko,ko_kp,ko_hun,ko_mid,pko)

### Reviewer self-introduction (ペルソナ自己紹介)
I review Sino-Japanese on-yomi layers and Sino-Korean/Middle Korean hanja readings. For each cell I check the row's own cited source (Wiktionary ja-readings and ko-hanja, closed-review history) and keep the row's own conventions.

### Issues found
0. 足 ja [variants] `variants [{native ソク, surface soku, ipa sokɯ, label ""}] (Review 02 collapsed 漢音 ショク and 呉音 ソク into one unlabelled ソク)` → `variants [{native ショク, surface shoku, ipa ɕokɯ, label 漢音 / Kan-on}, {native ソク, surface soku, ipa sokɯ, label 呉音 / Go-on}]` — The row's cited source, Wiktionary, gives the Kan-on of 足 as しょく (and しゅ for the 去聲 'excessive' sense) and the Go-on as そく (and す). So 漢音 ショク is attested; it is not an error. Review 02 removed it on the claim that 'MC 精母 ts- cannot yield ɕ-'. That claim is wrong: 精母 3rd-division 燭韻 syllables regularly take Kan-on ショク (compare 続 ショク(漢)/ゾク(呉), 俗 ショク(漢)/ゾク(呉)). This is a new written source that review 02 did not check. The proposal gives one reading per label for the 'foot' sense. The dialect rows (ja_kgs/ja_okn/ja_thk) are derived from ソク and should stay as they are. (source: Wiktionary 足 raw wikitext, {{ja-readings |goon=す, そく |kanon=しゅ, しょく}} (fetched 2027-01-03). Prior decision: hanmap_reviews/02_closed.md #7.; medium)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — I re-fetched the Wiktionary 足 raw wikitext. Wiktionary is a source this row cites, and its entry reads {{ja-readings |goon=す, そく |kanon=しゅ, しょく}}, so 漢音 しょく is attested in the row's own source. Review 02 removed ショク on the claim that MC 精母 ts- cannot give ɕ-. That claim is wrong. In 燭韻 the Kan-on regularly comes out as ショク even after dental sibilant initials. Wiktionary shows the same split for 粟 (goon そく / kanon しょく; 粟 is in the same 精-group of initials), 続 and 俗 (goon ぞく / kanon しょく). So this is a new written source that review 02 did not check, and its reasoning no longer holds. One caveat: review 02 quoted 漢字源 as giving 「[漢・呉]ソク」, which does not record the separate Kan-on. I did not check 漢字源 myself. Where one cited source merges the two layers and another separates them, the row's convention (labelled separate 漢音/呉音 layers, as for 手 and 食) favours showing both. The new variants follow the 食 pattern: ショク / shoku / ɕokɯ / 漢音 / Kan-on and ソク / soku / sokɯ / 呉音 / Go-on, one reading per label, with only the 'foot' sense's -ku readings and not 去聲 しゅ/す. HAN_DATA ja and the dialect rows (ja_kgs/ja_okn/ja_thk) stay as they are, since they come from the common reading ソク. [checked: https://en.wiktionary.org/w/index.php?title=足&action=raw (ja-readings, fetched 2027-01-03). Also the Wiktionary entries for 粟, 続 and 俗 (kanon しょく), the current value from dump.js (single unlabelled ソク), and hanmap_reviews/02_closed.md #7/N1]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED The edit matches the row's source. Wiktionary 足 gives kanon しょく and goon そく. The new values (ショク/shoku/ɕokɯ labelled 漢音 / Kan-on, ソク/soku/sokɯ labelled 呉音 / Go-on) follow the existing pattern of the ja 食 variants, with one reading per label. The dialect rows and HAN_DATA ja are unchanged.

**File status: CLOSED**

## Slice vietic-tai-hmong (vi,vi_c,vi_s,vi_nom,vi_ohan,za,za_sd,th,ptai,hmn,phm,paa)

### Reviewer self-introduction (ペルソナ自己紹介)
Reviewer for the Vietic, Tai and Hmong-Mien rows. I checked every cell against each row's own cited source: the MCPDict table 邕寧百濟壯語, Wiktionary Zhuang {{za-head}} and vi-readings entries, and RPA and Pittayaporn conventions. I also checked each cell against the row's internal conventions across the whole dataset.

No issues found.

**File status: CLOSED**

## Slice tb-tungusic-mongolic (bfs,bo_sino,txg,ptb,mnc,sjo,juc,ptung,pmgl,zkt)

### Reviewer self-introduction (ペルソナ自己紹介)
I reviewed the Tibeto-Burman, Tungusic and Mongolic rows. I checked each cell against the sources it cites: MCPDict town tables for Bai, Wiktionary's Li Fanwen/Gong readings for Tangut, and the earlier closed reviews for the juc, sjo and zkt conventions.

No issues found.

**File status: CLOSED**

## Slice meta-labels (czh_wy,ko_hun,pst,yue_gz,zh_nj,za_sd)

### Reviewer self-introduction (ペルソナ自己紹介)
I review metadata and glosses for the Han Map. I check each row's description claims against its own cells and cited tables, and read the gloss translations in all 19 UI languages for wrong meanings.

### Issues found
0. (meta) pst [meta] `"ja": "漢蔵祖語（再構建）"` → `"ja": "漢蔵祖語（再構）"` — In HAN_LANG_META.pst.reading_type.ja, 再構建 is not the Japanese linguistics term. It is a calque of Chinese 重构/构拟. Japanese uses 再構 (or 再建), and the row's own Japanese description already says 再構された共通祖語. The same string 再構建 appears in the ptb, pkr and pjp reading_type.ja values (蔵緬祖語／朝鮮祖語／日本祖語（再構建）), so the orchestrator may want to fix all four together. This is a wording nit; no cell data changes. (source: ja.wikipedia 祖語 (raw wikitext, checked): uses [[再構 (言語学)|再構]], 再構形 and [[再建 (言語学)|再建]], never 再構建. The pst row's own description_ja also uses 再構された.; low)

### Worker round-1 response (作業者ラウンド1)
0. APPLY (applied by orchestrator) — Checked ja.wikipedia 祖語 raw wikitext: it uses 再構 / 再構形 / 再建 and never 再構建, which is a calque of Chinese 重构/构拟. hanmap_data.js already uses 再構 elsewhere, for example in the och reading_type ('バクスター＝サガール再構'), the khitan row ('契丹語再構形') and the pst description ('再構された'). A grep found 10 instances of 再構建, not the 4 the reviewer named. They are the reading_type.ja of pst, ptb, pkr, pjp, the Tungusic, Austroasiatic, Tai, Mongolic and Hmong-Mien proto rows, plus one sentence in the Tungusic description_ja. I am fixing all 10 the same way. This changes wording only; no cells change. [checked: https://ja.wikipedia.org/w/index.php?title=祖語&action=raw; hanmap_data.js HAN_LANG_META (lines 48018, 48753, 49764-50264)]

### Reviewer round-2 response (再評価 round-2)
0. ✓ CLOSED All 10 edits turn 再構建 into 再構. That matches ja.wikipedia 祖語 and the file's own wording elsewhere (och, khitan, pst description). Only wording changes; no cells change.

**File status: CLOSED**

