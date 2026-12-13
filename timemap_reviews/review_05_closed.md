# TimeMap Review 05 — Ming card, "after Chongzhen" (2026-12-14)

Trigger: a Facebook reader asked whether the map means 崇祯399年 or 崇祯后399年.
The year label is right: 崇禎 n年 with 1628 = 1, the map's rule that ended
calendars keep counting (2026 = 399).

The card's "used" line was not. Since the first commit (526fa58f4, 2026-10-05)
it said "Joseon Korea kept counting years 'after Chongzhen' for over two
centuries", with no recorded source, and reviews 01–04 passed it unchecked.
Joseon's official documents used Qing era names; the Chongzhen dating was a
scholarly custom, and no written source found gives "two centuries" or an end
date.

Source used: National Museum of Korea, Medieval–Early Modern gallery panel on
Yi Ik's Seongho-jip (2024), transcribed at https://dapsa.kr/blog/?p=128790 :
「명의 정통을 계승한다는 의미에서 청 황제들의 연호를 기록하는 대신에
'숭정기원'을 사용했다」, with Yi Ik (1681–1763) worrying about the custom's
effect on relations with the Qing. Checked and not usable: encykorea
E0029863, 우리역사넷 「하늘을 대신하는 왕의 호칭, 연호」 (neither mentions
it); ko.wikipedia 숭정제 (unsourced section).

Fixed in all 19 languages (timemap_calendars.js + timemap_i18n/*.js):
"in the 18th century, Joseon scholars still dated years by the Chongzhen era
rather than by the Qing emperors' era names". Versions: calendars v27, i18n 12.

CLOSED.
