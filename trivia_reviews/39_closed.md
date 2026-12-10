# Review rally 2026-12 — round 1 (closed)

This is the first of the owner's 10 rounds (2026-12-10). Each agent returned edits, and they were applied serially; all 325 matched exactly once.

## Reading material, English and Japanese (30 articles, 291 edits)
- Covers Pirahã → PIE.
- **Most AI-sounding article:** nicaraguan-sign-language opened on "Imagine being a linguist…"; it now starts with the facts.
- **Elsewhere:**
  - framing openers removed ("Stranger still");
  - self-importance endings cut (Sentinelese);
  - run-on sentences split;
  - Japanese 翻訳調 and 体言止め runs cleaned up.
- **Facts kept:** numbers, forms, buttons and quotes are unchanged, checked by script.

## Data
- **Speaker counts:** 12 languages in the ja → nl slice of wordmap_meta.js now state the same speaker type and source as their own prose and description, from the cited figure (Ethnologue, census).
  - The structured block showed L2 figures as L1, for example the Hindi-belt and Arabic rows.
  - Several Ethnologue numbers were out of date, and some "Ethnologue" figures were really a census figure.
- **Han Map:** the 22 registers built from MCPDict (gan_*, cjy_*, hsn_*, czh_*, …) match MCPDict cell for cell, so no edits.

## UI (wordmap.html, styles.css)
- **Language search list:**
  - The code badge no longer overflows into the next row.
  - The list is no longer painted under the route legend.
  - In Arabic and Hebrew it reads right to left, with Latin names and English glosses isolated.
- **Trivia modal:** in Arabic and Hebrew the bars, bullets, blockquotes and sources box sit on the reading-start side.
- **Summaries and blockquotes** are no longer set in synthetic italic for Japanese, Korean, Chinese, Thai, Arabic, Hindi and Hebrew. Slanted kana and Hangul are hard to read.
- **Phone menu separator** is straight.
- **Counts:**
  - Page descriptions said 167 words and 1,197 languages; they now say 244 words and 1,218 languages.
  - tree.html and ordermap.html said 1,197 languages; they now say 1,218 too.
- **Notes for a later round:**
  - letter-spacing on the trivia eyebrow in Thai and Japanese;
  - the filter "Clear" button shape;
  - phone tap targets that were made compact on purpose;
  - the first label draw takes up to 3 s of main-thread time on a slow machine.

CLOSED.
