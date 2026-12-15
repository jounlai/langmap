# Coffee follow-up check (from Facebook comments, 2026-12-15)

You are checking a few cells of the "coffee" map in this repo (langmaps.com Word Map). Readers left comments on a Facebook post about how "coffee" is said across Asia. Some comments claim forms that the map does not show. Your job is to find **written sources** that confirm or reject each claim.

**Do not edit any file in the repo.** Report only. Another agent will apply the results.

## Rules

1. **Never guess.** Every form you report must come from a written source you actually opened: a dictionary, Wiktionary, a grammar, a word list or a paper. Give the URL, or the book with its page.
2. **A Facebook comment is not a source.** Comments only tell you where to look.
3. **IPA:** quote the source's pronunciation. If the source has none, write `ipa: null`. Never build IPA yourself.
4. **Script:** if the row uses a native script (Manchu script, Han characters), give the form in that script, as the source writes it.
5. **Sense:** the word must mean the drink coffee in everyday use. It must not mean the plant, the beans, a café or a colour.
6. If a page is behind a login or a captcha, or blocks automated access, say so and move on. Do not try to get around it.
7. If you find nothing, say "not found" and list where you looked. That is a useful result.

## Where the data is

- `words/coffee.js`, in the `data:` block. Each cell looks like this: `code: ["surface", "ipa"],  // source comment`.
- Language metadata (name and script) is in `wordmap_meta.js` under `LANG_DATA['<code>']`.

## Items to check

| # | Code | Language | Map now | Comment's claim | What to find |
|---|------|----------|---------|-----------------|--------------|
| 1 | `mnc` (and `sjo`) | Manchu (and Xibe/Sibe) | no cell | "Where's the Manchu?" | Any attested Manchu or Xibe word for coffee, in Manchu script with Möllendorff romanization. Possible places: Hu Zengyi 《新满汉大词典》, modern Xibe dictionaries, Xibe newspapers or textbooks (察布查尔), Wiktionary, Norman's *A Comprehensive Manchu-English Dictionary*. A modern loan such as *kafi* is acceptable if it is attested. |
| 2 | `ban` | Balinese | `kopi` (no source comment) | "Balinese: kopi/kupi" | A source for `kopi`, ideally with Balinese script ᬓᭀᬧᬶ and register. Also find out whether `kupi` is attested as Balinese, for example in the BASAbali Wiki dictionary or the Kamus Bali–Indonesia (Balai Bahasa Bali). |
| 3 | `tl` | Tagalog | `kape` (no source comment) | "Standard Tagalog spells it Kapi" | The standard spelling from the UP Diksiyonaryong Filipino or a KWF dictionary, with stress, such as kapé. Also find out whether `kapi` is an attested standard or variant spelling. |
| 4 | `vi_nom` | Vietnamese in Chữ Nôm | `咖啡` | "Vietnam first called it 洋茶 (dương trà)" | Is cà phê written 咖啡 in Nôm sources, or with other characters? Is 洋茶 dương trà attested as an old word for coffee, and where (a 19th-century dictionary such as Taberd or Génibrel, or a Nôm dictionary)? |
| 5 | `nan_pn` | Penang Hokkien | `咖啡` ko˧˧ pi˧˧ (no source comment) | "In SG/MY Hokkien it is kopi" | The Penang Hokkien form for coffee, for example from Tan Siew Imm's *Penang Hokkien–English Dictionary* or penanghokkien.com, with its romanization and tones. Does it match ko-pi? |

## Output

Give one JSON line per item, then a short note in plain language.

```json
{"item":1,"code":"mnc","verdict":"found|not_found|contradicts_map","surface":"…","ipa":null,"romanization":"…","sense":"coffee (drink)","sources":[{"title":"…","url":"…","quote":"exact text from the page"}],"looked_at":["url or book", "…"],"note":"…"}
```

- `verdict` takes one of three values:
  - `found`: a form is attested.
  - `not_found`: you found nothing after searching.
  - `contradicts_map`: a source says the current cell is wrong.
- `quote` must be copied exactly from the source. Do not paraphrase it.
