# Wordmap Review #893 — kiss: two legend axes (meaning / lineage)

Owner 2026-12-10: the kiss legend mixed meaning classes ("built on 'mouth'", "the same word as smell") with lineage classes ("Latin bāsium", "Proto-Turkic *öp-"). Pick one, or make it multi-axis. Follow-up: meaning is the more interesting one.

Decision: two axes, with meaning as the main (default) axis. The legend now has a two-button switch (発想 | 系統). The reader's choice is kept across words (localStorage `wm-route-axis`).

## Mechanism (generic, opt-in per word)
- `WORDS[id].axisLabel` names the main axis. `WORDS[id].axes.<key> = {label, family, routes}` holds each extra axis.
- `applyRouteAxis()` in wordmap.html swaps the chosen axis into `family`/`routes`, so markers, legend, blink and compare all follow it.
- Validator [#WS18]: every row with a main route has a route on each axis, each value names a route of that axis, and both axes have labels.
- tools/trivia_count_check.js also counts axis routes, so stories may quote either axis.

## Data (544 cells, 5 parallel agents, sources reopened per cell)
Meaning: sound 215, smell 46, mouth 33, love 11, greet 8, peace 8, touch 7, suck 4, other 10, plain (no image recorded) 202.
- sound: Germanic *kussaz "appears to be onomatopoeic" (Kroonen, EDPG 313); Latin bāsium "probably Celtic, from an expressive root *bu-" (de Vaan, EDL 69). Loans take their source word's image.
- touch: Proto-Semitic *našaḳ- "be joined, in close contact" (נשיקה, ܢܘܫܩܬܐ); Tamil முத்து "unite, join; kiss"; Albanian puth < PIE *puḱ- "press together" (DPEWA).
- suck: Latvian skūpsts < sūkstīt (LEV); Edo Japanese 口吸; Chungli Ao mesep; Yucatec tsʼuʼutsʼ.
- other: Galician bico "beak", Frisian tút "snout", Seychellois/Mauritian anbras "embrace", Punjabi ਮਿੱਠੀ "sweet", Laz ჯუნა, Xhosa phuza "drink", Zulu qabula "refresh", Sudanese Arabic قبلة.

Lineage: the existing kus, basium, bosa, cumb, op, nasaq, muttu, mucha, ljub, phile, tsim, plus new keys:
- celovati: Proto-Slavic *cělovati
- pax: Latin pācem
- hajek: Malayo-Polynesian *hajək
- sogi: Polynesian *soŋi
- cium: Malay cium
- huun: Vietic–Katuic *huːɲ
- cuup: Proto-Tai *cuːp
- cum: Chamic *cum

Etyma with fewer than 4 cells are `plain`.

32 cells keep their earlier lineage by form, with no source reopened this session. They are English-kiss loans in creoles and Pacific rows, Romance regional bāsium forms, and rsk. Their image follows the source word.

Story counts: kiss basium 73 → 74; coffee qahwa 661 → 660 (Lahu coffee removed earlier today). Both updated in 19 languages.

Not done: no browser check of the switch was possible in this session (headless browser run not permitted); owner to eyeball on desktop and phone.
