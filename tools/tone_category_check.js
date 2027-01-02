#!/usr/bin/env node
/*
 * tone_category_check.js — deterministic Middle-Chinese tone-category consistency
 * auditor for HanMap Sinitic varieties.
 *
 * Each of the 61 chars is tagged with its Middle-Chinese tone (平/上/去/入) and
 * initial class (清 voiceless obstruent / 全濁 voiced obstruent / 次濁 sonorant).
 * Within a regular topolect, all chars sharing one (tone, class) cell develop the
 * SAME citation tone, so any char whose tone signature (the run of Chao tone
 * letters in its IPA) deviates from the majority of its category-mates is a
 * candidate artifact (typically a value copied from a neighbouring dialect column).
 *
 * This is a DIAGNOSTIC: it reports candidates for review, it does not edit data.
 * Run: node tools/tone_category_check.js
 */
const fs = require('fs'), vm = require('vm'), path = require('path');

// --- 1. Middle-Chinese category per char. tone: P平 S上 Q去 R入; cls: q清 z全濁 c次濁
const MC = {
  '一':['R','q'], '二':['Q','c'], '三':['P','q'], '四':['Q','q'], '五':['S','c'],
  '六':['R','c'], '七':['R','q'], '八':['R','q'], '九':['S','q'], '十':['R','z'],
  '日':['R','c'], '月':['R','c'], '山':['P','q'], '水':['S','q'], '火':['S','q'],
  '木':['R','c'], '土':['S','q'], '天':['P','q'], '地':['Q','z'], '海':['S','q'],
  '龍':['P','c'], '虎':['S','q'], '犬':['S','q'], '馬':['S','c'],
  '魚':['P','c'], '牛':['P','c'], '羊':['P','c'], '人':['P','c'],
  // 貓 and 鳥 deliberately omitted as known irregulars: 貓 is etymologically 平次濁
  // (陽平) but surfaces as 陰平 in most modern topolects; 鳥 (端/泥母 alternation +
  // taboo deformation) takes divergent tones across lects. Both are true exceptions.
  '手':['S','q'], '足':['R','q'], '目':['R','c'], '耳':['S','c'], '口':['S','q'],
  '頭':['P','z'], '心':['P','q'], '血':['R','q'], '肉':['R','c'],
  '上':['Q','z'], '下':['Q','z'],            // locative readings (departing)
  '中:1':['P','q'], '中:2':['Q','q'],        // zhōng (level) / zhòng "hit" (departing)
  '央':['P','q'], '左':['S','q'], '右':['Q','c'], '東':['P','q'], '西':['P','q'],
  '南':['P','c'], '北':['R','q'],
  '行:1':['P','z'], '行:2':['P','z'],        // xíng / háng, both 匣母 level
  '来':['P','c'], '去':['Q','q'], '見':['Q','q'], '聞':['P','c'],
  '食':['R','z'], '飲':['S','q'], '走':['S','q'], '坐':['S','z'], '立':['R','c'],
  // tier 3 (2026-10-02). 個 and 鼻 deliberately omitted, like 貓 and 鳥:
  // 鼻 is 去 in 廣韻 but read as 入 in Wu/Jin and 陽平 in Mandarin (集韻 毗必切);
  // 個 is a classifier with lect-specific tone (neutral, 入, changed tone).
  '你':['S','c'], '小':['S','q'], '多':['P','q'],  '熱':['R','c'],  '長:1':['P','z'], '長:2':['S','q'],
  // tier 4 (2026-10-02)
  '遠':['S','c'], '老':['S','c'], '冷':['S','c'], '香':['P','q'], '年':['P','c'], '女':['S','c'], '飯':['Q','z'], '雪':['R','q'],
  // tier 5 (2026-10-02)
  '綠':['R','c'], '灰':['P','q'], '雞':['P','q'], '豬':['P','q'], '蛇':['P','z'], '牙':['P','c'], '錢':['P','z'], '門':['P','c'], '有':['S','c'],
  // tier 6 (2026-10-06)
  '鐵':['R','q'],
  // tier 7 (2026-11-12)
  '百':['R','q'],
  '千':['P','q'],
  '萬':['Q','c'],
  '鼠':['S','q'],
  '兔':['Q','q'],
  '猴':['P','z'],
  '骨':['R','q'],
  '舌':['R','z'],
  '毛':['P','c'],
  '男':['P','c'],
  '父':['S','z'],
  '母':['S','c'],
  '紫':['S','q'],
  '金':['P','q'],
  '高':['P','q'],
  '新':['P','q'],
  '好':['S','q'],
  '少':['S','q'],
  '前':['P','z'],
  '後':['S','z'],
  '言':['P','c'],
  '春':['P','q'],
  '夏':['Q','z'],
  '秋':['P','q'],
  '冬':['P','q'],
  '朝':['P','q'],
  '夜':['Q','c'],
  '今':['P','q'],
  '時':['P','z'],
  // 2026-10-02: the 18 characters added to the Han Map.
  '我':['S','c'],   '大':['Q','z'],   '白':['R','z'],   '茶':['P','z'],   '飛':['P','q'],   '無':['P','c'],
  '兒':['P','c'],   '黃':['P','z'],   '家':['P','q'],   '生':['P','q'],   '不':['R','q'],   '青':['P','q'],
  '紅':['P','z'],   '黑':['R','q'],   '知':['P','q'],   '雨':['S','c'],   '石':['R','z'],   '死':['S','q'],
};
const toneName = {P:'平', S:'上', Q:'去', R:'入'};
const clsName = {q:'清', z:'全濁', c:'次濁'};

// --- 2. Sinitic spoken varieties with regular MC tone correspondence.
//        Excludes reconstructions, Sino-Xenic, and non-Sinitic languages.
const EXCLUDE = new Set([
  'och','zh_han','zh_tang','zh_yuan','zh_phagspa','zh_kanbun', // reconstructions / non-spoken
  'ko','ko_mid','ko_kp','ko_hun',
  'vi','vi_c','vi_s','vi_nom','vi_ohan',
  'ja','ja_kun','ja_ojp',
  'txg','zkt','mnc','sjo','juc','bfs','za','za_sd','dng','bo_sino',
  'pst','ptb','pko','pja','ptung','paa','ptai','pmgl','phm',
]);

// --- 3. Load data.
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'hanmap_data.js'), 'utf8') +
  '\nthis.D=HAN_DATA;this.V=HAN_VARIANTS;this.L=HAN_LIST;this.LA=HAN_LANGS;', ctx);
const D = ctx.D, L = ctx.L;
const langs = ctx.LA.filter(l => !EXCLUDE.has(l));

// --- 4. Extract the tone signature = run of Chao tone letters U+02E5..U+02E9 from IPA.
function toneSig(ipa) {
  if (ipa == null) return null;
  let s = '';
  for (const ch of String(ipa)) { const c = ch.codePointAt(0); if (c >= 0x2E5 && c <= 0x2E9) s += ch; }
  return s || null;
}

// --- 4b. Verified exceptions: cells whose tone legitimately deviates from the
//         category majority (confirmed against sources / variety phonology in the
//         2026-06 tone-category audit). Listed here so the checker reports only
//         UNexplained outliers — a regression guard. `lang|char`.
const EXCEPTIONS = new Set([
  'cnp_gl|年',   // 臨桂兩江 nin1 (35) '三~,五~' counting years; nin2 (13) is 過年 (MCPDict; review 106)
  'wuu_wz|行:2', // 溫州龍灣 ɦɛ6 (22) '内行行列' (MCPDict 溫州龍灣; review 108)
  'yue_ts|石',   // 台山 siak4 /siak̚²¹/ (Wiktionary c-t; MCPDict 台山 siak9/10, a different 陽入 subclass from 十; review 109)
  'cnp_jh|三',   // 嘉禾普滿 numeral sãŋ3 (33, 文讀 '一二~'); 陰平 sɔ1 is the 三棱草 word only (MCPDict 嘉禾普滿; review 103)
  // tier 5 (2026-10-02), each checked against its source table:
  // HNT review 2026-10-15: colloquial readings that left the entering tone, and a
  // literary reading in 陰去 — each as MCPDict / Wiktionary list it:
  'cjy|六',      // 太原 everyday numeral liəu45 (MCPDict 太原), not the checked luəʔ
  'cjy|肉',      // 太原 zəu45 (MCPDict zəʊ5; Wiktionary rou3)
  'cdo|飯',      // 福州 文讀 huaŋ5 (陰去 213) — MCPDict 福州; the 白讀 is in 陽去
  'zh_xa|肉',    // 西安 ʐɤu44 去 only (MCPDict 《西安话音档》); review #25 had set 21 by the general 次濁入→陰平 rule
  'czh|上',      // 歙縣 ɕia3 (35, 上聲) for 上 '~山、~头' (MCPDict 歙縣) — the verb keeps 上聲
  'wuu_jh|犬',   // 金華 文讀 tɕʰyã 55 (MCPDict 金華), not 上聲 535
  'wuu_jh|左',   // 金華 白讀 tsuɤ 55 (MCPDict 金華) — 左 read in 陰去, as in many Wu dialects
  'zh_jiao|左',  // 膠遼 左 tsuə1 (陰平 213) in the MCPDict table the row follows
  'zh_jn|左',    // 濟南 tsuə5 (去声 21) in MCPDict 濟南, not 上声 55
  'zh_jn|足',    // 濟南 足 tsu 42 (陽平); the other reading is tɕy 213 (MCPDict 濟南)
  'mnp|聞',      // 建甌 uɔŋ 上聲 21 (MCPDict 建甌 and the 1795 建甌 table agree)
  'zh_kf|六',    // 開封 liou 312 (MCPDict 開封, 《河南开封方言语音研究》)
  'zh_kf|肉',    // 開封 ʐou 312 (same table)
  'cjy|綠',      // 太原 luəʔ7 陰入 (MCPDict 太原; Wiktionary j=lueh4) — 次濁入 in 陰入
  'mnp|豬',      // 建甌 kṳ̌ is 訓讀（豨）, another etymon (MCPDict 訓“豨”)
  'nan_hai|綠',  // 海口 文讀 lok7 陰入 beside 白讀 liak8 (MCPDict 海口)
  'wuu_nb|雞',   // 寧波 tɕi3 (上 35) in 甬江話字詞表, as listed
  'wuu_nb|豬',   // 寧波 tsʮ3 (上 35), as listed
  'cpx|月',      // Puxian vernacular 月 kuoi2 (陽平) — the stop is lost (MCPDict 仙遊 kuoi2)
  'yue_gz|女',   // 化州 nʋ̩j2 陰上 35, as the MCPDict table lists
  'yue_gz|兒',   // 化州 ȵi1 陰平 52, as listed
  'nan_sg|雨',   // Hokkien vernacular 雨 hōo is 陽去 (次濁上 白讀 -> 陽去), not 上
  'cjy_xz|虎',
  'cjy_xz|火',
  // 中国语言地图集 dialect points (provisional, fragmentary):
  'gan_yc|七',
  'czh_wy|六',
  'cpx|血',      // Puxian 血 is irregular 陽入 (Putian he6 / Xianyou hyoeh6), not 陰入
  'czh|六',      // Hui 六 lexicalised low numeral reading; no source to "correct" it
  'mnp|日', 'mnp|立', // Jian'ou 次濁入 → 陽入 ˦˨ (Wiktionary /ni⁴²/, /li⁴²/), vs 陰入 peers
  'nan_hai|九', 'nan_hai|火', // Hainanese 陰上 is a genuine LOW contour (~213), not the ˨˦˥ majority
  'nan_sg|口',               // 訓讀: cell holds colloquial 喙/嘴 chhùi (陰去), not 口's own reading
  'yue_nn|肉', 'yue_zs|肉',   // 入聲 notation: ˨ ≡ ˨˨ (short checked tone), not a tone error
  'zh_jiao|六', 'zh_jiao|肉', // Jiao-Liao 次濁入 → 去聲 ˥˧ (regular here), peers' ˦˨ is the split
  // New under-documented varieties (provisional, derived from a baseline):
  'czh_jx|六',           // Jixi Hui 次濁入 → 陽入 low, parallels czh|六
  'mnz|立',              // Min Zhong 次濁入 → 陽入, parallels mnp|立
  'msj|六', 'msj|月',    // Shao-Jiang Min 次濁入 → 陽入 (low checked tone)
  'nan_lei|足',          // Leizhou Min 陰入 cell — provisional reading pending native verification
  // Leizhou vernacular readings that left the 入聲 class, both as Wiktionary gives
  // them (mn-l): 月 bhue6 /buɛ³³/ lost its stop and joined tone 6; 木 mog4 /mɔk̚⁵/
  // is 陰入 against the 陽入 of its peers. Checked 2026-09-30 in the Min audit.
  'nan_lei|月', 'nan_lei|木',
  // Teochew 聞 is bhung6 /buŋ³⁵/ on Wiktionary (mn-t), 陽上 not 陽平.
  'nan_te|聞',
  // mnz and nan_hai were rebuilt on 2026-09-30 from MCPDict's tables, which
  // cite 《永安市志·方言》《永安方言》 and 《海口话音档》. Both of these
  // are as those tables give them: Yong'an 一 is i5 (去 24), and Haikou
  // vernacular 月 vue6 has lost its stop (陽去 33).
  'mnz|一', 'nan_hai|月',
  // Rows rebuilt 2026-09-30 from MCPDict's cited tables (Gan, Jin, Xiang, Hui,
  // Pinghua). Each value below is what that table gives; in these varieties
  // the entering tone splits by word, and a few 清 characters sit in an
  // unexpected class in the survey itself (宜春 走 tseu2, 長治 央 iaŋ). Not
  // "corrected": the checker's majority is not a source.
  'cjy_cz|央', 'cjy_cz|日', 'cjy_cz|肉', 'cjy_lv|飲', 'cjy_xz|六', 'cjy_xz|肉',
  'cnp_gl|月', 'cnp_gl|八', 'gan_fz|六', 'gan_ja|六', 'gan_yc|走',
  'gan_yt|六', 'gan_yt|月', 'hsn_hy|木', 'hsn_hy|目',
  // 2026-10-02, 18 characters added (我 大 白 茶 飛 無 兒 黃 家 生 不 青 紅 黑 知 雨 石 死).
  // Each new cell is from its row's source; the new members shift several
  // category majorities, so some old cells now stand out. All of these are
  // source-given irregulars: Cantonese 中入 (八 血 at 33), the Hakka and Wu
  // pronoun tone of 我, Jian'ou 陽平→上 (無 兒, like 紅), 不 as a toneless or
  // shifted particle, 行:2 háng in Hakka/Puxian, Taishan changed tones.
  // Rebuilt 2026-10-02 from their own MCPDict tables (yue_dg/nn/zs, wuu_jx,
  // gan): Cantonese-type 中入 八 血; Jiaxing's 3a/3b 陰上 split and its
  // sonorant 陽入 in tone 7; Nanchang 月 魚 as the table gives them.
  'gan|月', 'gan|魚', 'wuu_jx|雨', 'wuu_jx|日', 'wuu_jx|土', 'wuu_jx|犬', 'wuu_jx|口',
  'yue_dg|八', 'yue_dg|血', 'yue_nn|八', 'yue_nn|血', 'yue_zs|八', 'yue_zs|血',
  // tier 3 (2026-10-02): source-given irregulars shown up by the new cells —
  // 熱 in Jin/Loudi/Jian'ou, 下 in Hui/Yong'an (locative reading), Yong'an 你,
  // Leizhou vernacular 八 血 that lost their stop (tone 7 = 55), Jinhua 行 (as
  // the 金華 table gives it), Guilin Mandarin 中:2.
  'cjy|熱', 'hsn_ld|熱', 'mnp|熱', 'czh_jx|下', 'czh_wy|下', 'mnz|下', 'mnz|你',
  'nan_lei|八', 'nan_lei|血', 'wuu_jh|行:1', 'wuu_jh|行:2', 'zh_gl|中:2',
  // tier 4 (2026-10-02) added four more 上次濁 characters (遠 老 冷 女). That
  // class genuinely splits inside these lects — Hakka colloquial 次濁上 → 陰平
  // (你 冷 我 馬), Min colloquial → 陽去 (五 耳), Wu 陽上 mergers — so the new
  // members moved the majority and the other half of each split now shows.
  // All are as the sources give them.
  'cdo|五', 'cdo|耳', 'cjy_cz|下', 'cjy_dt|上', 'cnp_gl|上', 'cpx|五', 'cpx|耳', 'gan_yt|下', 'hak_cn|你', 'hak_cn|冷', 'hak_hl|你', 'hak_hl|冷', 'hak_hy|冷', 'hak_hy|我', 'hak_hy|馬', 'hak_tw|你', 'hak_tw|冷', 'hsn_hy|大', 'nan_pn|老', 'nan_pn|雨', 'nan_sg|多', 'nan_te|五', 'nan_te|耳', 'nan|五', 'wuu_jh|五', 'wuu_jh|耳', 'wuu_jh|馬', 'wuu_qt|下', 'wuu_qt|耳', 'wuu_qt|雨', 'wuu_sz|你', 'wuu_sz|我', 'wuu_wz|五', 'wuu_wz|耳', 'wuu|你',
  'cjy_lv|五',
  'cnp_gl|不',
  'cpx|行:2',
  'gan_yc|我',
  'hak_cn|我',
  'hak_hl|我', 'hak_hl|行:2',
  'hak_tw|我', 'hak_tw|行:2',
  'mnp|馬', 'mnp|無', 'mnp|兒',
  'msj|頭',
  'wuu|我',
  'wuu_jh|不', 'wuu_jh|黑',
  'wuu_sz|兒',
  'yue|八', 'yue|血',
  'yue_hk|八', 'yue_hk|血',
  'yue_mo|八', 'yue_mo|血',
  'yue_ts|耳',
  // Taishanese 陰入 splits 55/33; 鐵 is het 33 in MCPDict 台山 and Wiktionary (2026-10-06);
  // 八 is bat1 (33) in Wiktionary's Taishanese reading, like 百 bak1 (review rally 2026-12-10).
  'yue_ts|鐵', 'yue_ts|八',
  'zh_km|不',
  'zh_lz|無',
  // tier 7 (2026-11-12): source-given irregulars, each re-read in the row's own table.
  // 夏 文讀 / 母 in Wu leave 陽去/陽上 as MCPDict lists them (上海 ɕia5 muᵝ1, 蘇州 ɕiɑ3);
  // 毛 is 陰平 in Hakka (梅縣 mau1, 臺灣四縣/海陸 mo1) and in 宜春 Gan (mau1);
  // Cantonese 舌 sit3 is 中入 (香港 sit3/sit6, 廣州 sit7b with sit8 又音);
  // 兔 is 上 in 南昌 (tʰu3) and 陽上 in 東莞 (tʰɐu4); 臨桂兩江 百 pei3 (上);
  // 金華 千 tsʰia5/tsʰiã5 in 陰去 (both layers, like 犬 左 above); Taishan 百 pak8
  // for the numeral (一~), pak7 for 百貨 — the 陰入 split as with 鐵.
  // Old cells newly outvoted by 舌: 白 in 忻州 pæ2, 婁底 pe2, 臨桂兩江 pʰei6 (tables agree).
  // 高 in Singapore Hokkien is 訓讀（懸） kuân (Wiktionary gives no literary reading).
  'wuu|夏', 'wuu|母', 'wuu_sz|夏',
  'hak_cn|毛', 'hak_hl|毛', 'hak_tw|毛', 'gan_yc|毛',
  'yue|舌', 'yue_hk|舌', 'yue_mo|舌',
  'gan|兔', 'yue_dg|兔', 'cnp_gl|百', 'wuu_jh|千', 'yue_ts|百',
  'cjy_xz|白', 'hsn_ld|白', 'cnp_gl|白',
  'nan_sg|高',
  // Philippine Hokkien (2026-12-25): 訓讀 cells, as for nan_sg — 黑 = 烏 oo (陰平),
  // 多 = 濟 tsuē (陽去), 高 = 懸 kuînn (陽平), 肉 = bah (陰入); Wiktionary gives no
  // Philippine line for the characters' own literary readings.
  'nan_ph|黑', 'nan_ph|多', 'nan_ph|高', 'nan_ph|肉',
  // 下 hǎ is 胡雅切 (全濁上) kept as Quanzhou-type 陽上 tone 6 ˧˧ in Philippine Hokkien
  // (Wiktionary 下: qz,jj,ph:hǎ); it is outvoted only by the 胡駕切 去聲 grouping.
  'nan_ph|下',
  // Bobai Goulou Yue (2026-12-25), MCPDict 博白 table: 八 pɔt7b / 百 pak7b are the
  // long-vowel upper entering tone (下陰入 3), the Yue split by vowel length; 年 nin1
  // and 兒 ȵi1 (作詞尾, the table's only reading) are listed in 陰平 55.
  'yue_bb|八', 'yue_bb|百', 'yue_bb|年', 'yue_bb|兒',
  // Jiahe Puman Tuhua (2026-12-25), MCPDict 嘉禾普滿 table: no entering tone (入 split
  // over 1/3/5), colloquial layers off the regular reflex, and literary readings on
  // their own tones (1w/2w/5w). Each value is the table's code for the reading shown.
  'cnp_jh|一', 'cnp_jh|百', 'cnp_jh|不', 'cnp_jh|朝', 'cnp_jh|知', 'cnp_jh|央', 'cnp_jh|去',
  'cnp_jh|母', 'cnp_jh|日', 'cnp_jh|肉', 'cnp_jh|犬', 'cnp_jh|左', 'cnp_jh|兒', 'cnp_jh|聞', 'cnp_jh|言',
  // Shaoguan Lishi Tuhua (2026-12-25), MCPDict 韶關犁市 table: 不 pu5 (陰去) and 目 bɛɯ7
  // (陰入) are the table's only readings.
  'cnp_sg|不', 'cnp_sg|目',
  // Waxiang, Qingshuiping (2026-12-25), MCPDict 沅陵清水坪 table: the entering tone
  // splits (一 足 不 目 立 in 陽平 212), 次濁上 雨/有 vɐ1 in 陰平, 中:2 tsoŋ3 (~奖) —
  // each the table's code for the reading shown.
  'wxa|一', 'wxa|足', 'wxa|不', 'wxa|中:2', 'wxa|雨', 'wxa|有', 'wxa|目', 'wxa|立',
  'yue_dz|骨', 'yue_dz|四', 'yue_dz|馬', 'yue_dz|我', 'yue_dz|你', 'yue_dz|熱', 'yue_dz|犬', 'yue_dz|食',
  'wuu_xc|五', 'wuu_xc|蛇', 'wuu_xc|茶', 'wuu_xc|黃',
  'hak_she|上', 'hak_she|魚', 'hak_she|毛', 'hak_she|兒', 'hak_she|猴', 'hak_she|錢',
]);

// --- 5. For each variety, group chars by MC cell, find majority tone, flag outliers.
const candidates = [];
for (const lang of langs) {
  // collect {char, sig} per char that has an IPA
  const cells = [];
  for (const c of L) {
    const ipa = (D[c].ipa || {})[lang];
    const sig = toneSig(ipa);
    if (sig) cells.push({ char: c, sig, ipa, mc: MC[c] });
  }
  if (cells.length < 8) continue; // variety too sparse to judge
  // group by MC cell
  const groups = {};
  for (const x of cells) { if (!x.mc) continue; const k = x.mc[0] + x.mc[1]; (groups[k] = groups[k] || []).push(x); }
  for (const [k, arr] of Object.entries(groups)) {
    if (arr.length < 5) continue; // need a solid majority; small groups (≤4) are too noisy
    const cnt = {}; for (const x of arr) cnt[x.sig] = (cnt[x.sig] || 0) + 1;
    const sorted = Object.entries(cnt).sort((a, b) => b[1] - a[1]);
    const [majSig, majN] = sorted[0];
    if (majN < Math.ceil(arr.length * 0.7)) continue; // need ≥70% agreement to call a majority
    for (const x of arr) {
      if (x.sig !== majSig) {
        if (EXCEPTIONS.has(lang + '|' + x.char)) continue; // verified legitimate deviation
        candidates.push({
          lang, char: x.char, cell: toneName[x.mc[0]] + clsName[x.mc[1]],
          got: x.sig, expected: majSig, ipa: x.ipa,
          peers: arr.filter(y => y.sig === majSig).map(y => y.char).join('') ,
          groupSize: arr.length, majN,
        });
      }
    }
  }
}

// --- 6. Report.
candidates.sort((a, b) => a.lang < b.lang ? -1 : a.lang > b.lang ? 1 : 0);
const byLang = {};
for (const c of candidates) (byLang[c.lang] = byLang[c.lang] || []).push(c);
console.log(`Scanned ${langs.length} Sinitic varieties × ${L.length} chars.`);
console.log(`Tone-category OUTLIER candidates: ${candidates.length} (across ${Object.keys(byLang).length} varieties)\n`);
for (const [lang, list] of Object.entries(byLang)) {
  console.log(`### ${lang} (${list.length})`);
  for (const c of list)
    console.log(`   ${c.char.padEnd(5)} ${c.cell}  ipa ${JSON.stringify(c.ipa).padEnd(14)} tone ${c.got} ≠ category-majority ${c.expected}  (peers ${c.peers}, ${c.majN}/${c.groupSize})`);
  console.log('');
}
fs.writeFileSync('/tmp/tone_candidates.json', JSON.stringify(candidates, null, 1));
console.log('candidates -> /tmp/tone_candidates.json');
