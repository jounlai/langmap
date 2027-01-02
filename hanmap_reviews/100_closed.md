# Han Map review 100 — Old Sino-Vietnamese (古漢越語) and Southern readings — CLOSED 2027-01-02

Owner asked: mark Old Sino-Vietnamese words in the Vietnamese native-word row, and look for more (mạng/mệnh type too), using Vietnamese domestic sources; 10 parallel research threads.

## Method
- Wiktionary vi-etym-sino flags (preMC / nat / hv=n) on every vi_nom word and every Nôm reading of the 191 characters → candidate list.
- 10 research agents: Vietnamese journals (Ngôn ngữ, VNU journals, ĐHSP TP.HCM), textbooks, WOLD (Alves 2009). PDFs read in full text; key tables re-checked by hand (Nguyễn Đình Hiền 2016 table p. 102; Đào Duy Tùng 2012 pp. 108–109).
- Rule: tag only when a named written source links the word to THIS character as an old/nativized loan and no explicit counter-source outweighs it.

## Applied — HAN_LOAN_MARKS.vi_nom {kind:'osv'} (map tag 古漢越, legend row)
chè 茶, xe 車, hè 夏, vàng 黃, tía 紫, cầu 橋, thỏ 兔, tim 心, đọc 讀, khóc 哭, xanh 青, lạnh 冷, mèo 貓, cầu vồng 虹, rồng 龍 — sources in hanmap_data.js per entry.
Decision: one label. Alves & Vũ Đức Nghiệu (Ngôn ngữ 2025/1) argue the "Hán Việt Việt hóa" class is Old Sino-Vietnamese, so cầu/vồng/xanh/thỏ (which older works call nativized) are also tagged 古漢越. Code still supports kind:'nat' (越化) if wanted later.

## Applied — HAN_VARIANTS.vi_s (正 standard + variant)
sanh 生 (南, Southern dialect form — not taboo); nhơn 人, hường 紅, huê 花 (諱, Đào Duy Tùng 2012); ngoạt 月 (諱, Ngô Đức Thọ 1997 p. 49 via Kondo Mika); thời 時 (諱, Tự Đức; Huỳnh Tịnh Của 1895 via Nguyễn Cung Thông). nhứt/nhựt/huỳnh were already the vi_s cells. IPA follows the row's existing Southern conventions (-anh→an, h- dropped before w, ơn→əːŋ).

## Not applied (held, with reason)
- muôn 萬, giờ 時, én 燕: Wiktionary only; no domestic source found.
- mưa 雨: one table (Nguyễn Đình Hiền 2016) vs mainstream native etymology.
- sắt 鐵, rượu 酒: WOLD "probably borrowed" vs Wiktionary Proto-Vietic.
- cháo 粥: Nguyễn Ngọc San lists it as Môn-Khmer.
- Words not in a map cell (different sense): nhì 二, tư 四, bạc 白, góc 角, ngà 牙, khó 苦, nhang 香, đúng 中, nồm 南.
- mạng/mệnh 命: the character is not on the map.
