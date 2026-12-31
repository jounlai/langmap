# Han Map review 99 — fifty new characters, regrouped picker, character search

2027-01-01. Owner asked for 50 new characters at once, chosen to be interesting on the map: wide dialect variation, an interesting meaning or shape, slightly unusual — but only characters every row's sources actually cover. Then a clearer grouping and, if useful, search.

## Choice of characters

Candidates were scored on 15 MCPDict town tables (北京 太原 南昌 長沙 蘇州 上海 溫州 福州 潮州 梅縣 廣州 台山 南寧 成都 …): coverage (in all 14–15 tables) and the number of distinct readings, plus Unihan coverage for ja/ko/vi. Picked for spread across the picker:

星 風 雲 雷 虹 霜 霧 川 江 光 · 象 鹿 熊 龜 蝶 蟲 雀 燕 鴨 蟹 · 米 豆 酒 鹽 粥 · 背 腸 尾 角 · 兄 弟 王 神 鬼 · 車 船 橋 書 國 城 · 笑 哭 讀 學 夢 買 賣 · 甜 酸 苦

## Method

13 row groups (6 MCPDict, 3 Wiktionary zh-pron, historical Chinese, ja/ko, vi/th/bo, native & proto rows). Each row had a pack with its meta, sources and every existing cell — for MCPDict rows, each existing cell paired with its table line, so the drafter copied the row's own tone-code → tone-letter and romanization mapping. One drafter + one verifier per group (keep / fix / drop; drops listed in the verifier output). Then a mechanical check: every MCPDict-row IPA re-derived from the table with the tone map learned from the row's 141 existing pairs (remaining mismatches were row conventions — zh_hf ᴇ→ɛ, zh_xa ai→æ, yue_dz 白/文 tables — or rows whose primary source is Wiktionary: nan_lei, nan_pn, nan_zz).

5,106 cells, 89–114 rows per character.

## Settled by me

- zh_jh 雲: table has yɪ̃2 and yⁱɲ2, no note; the first is used (superscript ⁱ trips the digit guard).
- ja 風: Wiktionary goon ふ, ふう — one Go-on per row (フウ); 雀 kan'yōon じゃく, じゃん — じゃく kept (じゃん is 麻雀 only).
- wuu_jx 苦 kʰəuᵝ3b → ˧˨˧ like 土 口 草 犬 (DEBT entry added).
- ko_mid 豆 ·뚜ᇢ rewritten in jamo.
- 虹 in gan_yt / hsn_sf / hsn_ld is the 降-type reading — the only one those tables have, and the everyday word there.
- ko_mid: only cells with a 東國正韻 / hanja-dongguk source (21); ja_ojp 兄 and 鹽 dropped (no row pattern for kwi-ya / ye-).

## Groups

numbers · sky · land · plants · time · zodiac · animals · body · people · food · life · motion · mind · actions · colors · taste · qualities · direction · grammar (19, was 11). "nature" split into sky / land / plants; zodiac animals apart from other creatures; actions split into motion / senses & learning / everyday actions; taste & temperature out of qualities.

## Search

Picker search box: character + simplified/shinjitai forms, every UI-language gloss, pinyin, every row's surface/native/variant reading, folded (diacritics, tone digits and letters, punctuation removed; katakana → hiragana, kana voicing kept). Whole-word hits win over prefix hits. Enter picks the first hit.

CLOSED.
