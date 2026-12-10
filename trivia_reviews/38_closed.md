# Review rally 2026-12 — rounds 2 and 3 (closed)

The owner asked (2026-12-10) for 10 review rounds over the existing data. The rounds also make the reading material less AI-sounding and easier to read, and review the other data and the UI. Each round's agents returned edits, which were applied serially. A text edit was applied only if its old text matched exactly once.

## Reading material, English and Japanese (60 articles, 290 edits)
- **Round 2:** Archi → Linear B, 30 articles.
- **Round 3:** Rosetta → honey, 30 articles.
- **Most articles were already clean** from the 2026-08-31 pass. The edits:
  - split run-on sentences (EN over about 40 words, JA over about 80 characters, semicolon and dash chains);
  - cut framing, and a few headings that the body does not support (eskimo-snow-words "Where the real richness is" → "The ice vocabulary");
  - cleaned up Japanese 体言止め runs and 翻訳調.
- **Facts kept:** every edit keeps its numbers and HTML tags, checked by script.
- **Out of scope:** the 17 translations were not touched.

## Data
- **Han Map, 43 fixes** in zh, zh_tw, yue, yue_ts, wuu*, hak*, och, zh_tang, ko, vi and others, checked against Wiktionary zh-pron and the Baxter–Sagart och module.
  - The fixes are missing readings and tone or initial slips against the register's own sibling characters.
  - Taishanese 八 is bat1 (33), like 百. tone_category_check now lists it as an exception, sourced.
- **Time Map:**
  - Mongolian Шаргачин → Шарагчин, as the other four odd-year colours and the Mongolian press write it.
  - Bahá'í Persian ایّام‌ها → ایّام‌ها joined properly.
- **Name Map:** Korean Margaret 마르가리타 is romanised Mareugarita under Revised Romanization, as in review_01.
- **Word Order Map:** in #1 zh_song, 裡 → 裏, as in every other sentence of the row.

## UI
- **hanmap.html:** in Arabic, the trivia modal's accent bars, bullets, blockquotes, sources box and back button now use logical sides. Tap targets on phones are now at least 32 px.
- **Hub (index.html, hub.js):**
  - Sumerian, Etruscan and Tangut icons now draw with the self-hosted subset fonts instead of an empty box.
  - The count pill no longer breaks inside a number.
  - The Han character of the day shows its gloss in the UI language, and hub search finds characters by that gloss.
  - Larger tap targets on phones.
- **progress.html and changelog.html:**
  - Tap targets on phones.
  - The changelog now names the word order map and gives the Han Map's 109 languages.
  - The month bar reads 2026-11 – 2026-12.
- **Open, for the owner:**
  - wordmap.html and tree.html titles say 1,197 languages; the hub and progress page say 1,218.
  - On Linux WebKit, the Etruscan subset glyph does not draw; worth checking on a real iPhone.

CLOSED.
