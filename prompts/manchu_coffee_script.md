# Manchu "coffee": find a source written in Manchu script

You are looking for a written source in this repo's "coffee" map (langmaps.com Word Map) that spells the Manchu word for **coffee (the drink)** in **Manchu script**.

**Do not edit any file in the repo.** Report only. Another agent will check and apply the result.

## Background

- The Manchu row (`mnc`) writes every cell in Manchu script with an IPA reading. For example, in `words/tea.js`: `mnc: ["ᠴᠠᡳ", "tʃai"]`.
- A row may not have a lone Latin cell. Without a Manchu-script spelling from a source, the coffee cell stays empty.
- An earlier search found two **romanized** forms, both from teaching texts:
  - `kofi`, from 满语100句 下, sentence 67: "Beye cai omimbio hasi kofi omimbio?" (https://book.manchu.work/books/常用满语100句/page/满语-100句-下)
  - `kafi`, from 臺北滿族網, 滿語教材, lesson 35: "kafi eimim喝咖啡" (https://book.manchu.work/books/臺北滿族網/page/滿語教材)
- Not found so far: the en.wiktionary coffee translations, Glosbe (inaccessible), manc-ilan.org (DNS failure) and buleku.org (empty page).

## Rules

1. **The Manchu script must be in the source itself**, as text or in a scanned page. Never convert `kofi` or `kafi` into Manchu script yourself. That is the one thing this task must not do.
2. **Sense:** the word must mean coffee the drink. It must not mean the plant, the beans or a café.
3. Give the exact quote, with a URL or the book, edition and page. If the source is a scan or image, say so and describe exactly what it shows.
4. **Möllendorff romanization:** report it if the source gives it. If the source uses another system (Abkai, Xibe/Sibe, Chinese pinyin-style), name the system. Do not convert it.
5. **Xibe (Sibe) is a separate row (`sjo`).** A Xibe-script source counts for `sjo`, not `mnc`. Report it separately and label it as Xibe.
6. If a site is behind a login or a captcha, or blocks automated access, say so and move on. Do not try to get around it.
7. "Not found", with a list of where you looked, is a useful result.

## Where to look (suggestions, in rough order)

1. **book.manchu.work.** Search the whole site for 咖啡, kofi and kafi. The pages above may have a Manchu-script version, or sibling pages may have one (an original PDF or image, or a script edition of the same lesson).
2. **Modern dictionaries:**
   - 胡增益《新满汉大词典》(1994; 2nd ed. 2020)
   - 安双成《汉满大辞典》(2007)
   - 商鸿逵等《清史满语辞典》
   - Online lookups that show script, such as manc.hu, abkai/"manju gisun" dictionary sites and the Manchu dictionary on 满文网
3. **Xibe sources** (for `sjo`, and as evidence of the modern loan):
   - 《锡伯语汉语词典》
   - 察布查尔锡伯自治县 materials
   - the 察布查尔报 newspaper (Sibe script)
4. **Manchu Wikipedia (Incubator: Wp/mnc).** A Manchu-script article or mention of 咖啡 or coffee.
5. **Qing or Republican sources.** Is there any Qing-era Manchu word for coffee, for example in 《御製增訂清文鑑》 or in translations of Western items?
6. **Modern Manchu learning materials:** textbooks, apps, social-media lesson posts or YouTube lesson captions that show `kofi`/`kafi` in script.

## Output

Give one JSON line per form you find, then a short plain-language note.

```json
{"row":"mnc|sjo","verdict":"found|not_found","script":"ᡴᠣᡶᡳ or null","romanization":"kofi","romanization_system":"Möllendorff|Abkai|other|none","sense":"coffee (drink)","sources":[{"title":"…","url_or_book":"…","page":"…","format":"text|scan|image","quote":"exact text, script included"}],"looked_at":["…"],"note":"…"}
```

If you find both `kofi` and `kafi` in script, report each one, and say which is more common and in which kind of source.
