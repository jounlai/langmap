# Codex brief — Word Map: etymology sources for 15 loan-looking cells

## Goal
15 Word Map cells look like loanwords, but no written source we have found **states** where they come from. For each cell, find a written source that explicitly gives the word's origin: a donor language and form, or "native / inherited". If none can be found, report that.

You are the researcher here, not the editor. **Do not edit `words/*.js` or any other repo file.** Write only the two output files listed under "Output". The maintainer reviews your findings and applies them with the project's build and guard chain.

## Background: how routes work
- Each word file (`words/<word>.js`) groups its language cells into *routes*. A route is a named etymological group, for example `yangyu` = Chinese 洋芋, `ayna` = Persian āyina. The `routes:` block of each file lists the keys with labels in 19 languages. The key list for every word you need is copied below.
- A cell sits in the catch-all route (`plain`, `other` or `unknown`) until a written source **states** its origin.
- The project's rule for moving a cell into a named route has three conditions:
  1. the cell's own source, or another named etymological source, **states** the origin; or
  2. the cell is a clearly marked loan from a language whose cell is already in that route (the donor must be named); or
  3. the row is a dialect or descendant of a row already in that route, and the form matches.
- These do **not** count:
  - "Looks like" a neighbouring language's word.
  - A sound-correspondence argument of your own.
  - "Possibly", "perhaps" or "cf." etymologies.
  - Knowledge from memory with no page behind it.
  - An etymology that describes a *related* language or the standard language rather than this exact row. For example, Standard Greek κούρκα does not count for Pontic κούρκα. You may still report it, labelled as such.
- Wikipedia or Wikidata alone is not enough. Wiktionary etymology sections, published dictionaries and grammars, WOLD, etymological dictionaries, and dictionary sites with an origin field all count.

## Already checked (don't repeat these unless you have a new angle)
- English Wiktionary pages for these forms, mostly missing or with no etymology.
- The Descendants lists on the donor pages (Chinese 洋芋, Persian آینه / پنجره, Dutch maandag, Tibetan རྒྱལ་པོ, Latin ungula).
- linguapontica.gr id 9530 (κούρκα). It has no origin field.
- Hardeland 1859, *Dajacksch-deutsches Wörterbuch*: TAMBAKO has no origin.
- Renck 1977, *Yagaria Dictionary* (Pacific Linguistics C-37). Its introduction says an asterisk marks "obvious loanwords", mostly from Pidgin, some from Kate or Kafe-Kamano. Individual entries don't name the donor.
- Umnyashkin, «Этимология бытовой лексики талышского языка». It has no entry for mirror or window.
- Jacques's paper on Tibetan loans in Japhug/rGyalrong (HAL halshs-00137454). The page sat behind a bot wall. If you can open it, please do.

## Sources worth trying
Pirejko's *Талышско-русский словарь* (1976); the Giellatekno Kven dictionary (dict-fkv-nob, with etymology fields); Hansen & Hansen's *Pintupi/Luritja Dictionary*; the *Warlpiri Encyclopaedic Dictionary* and Laughren's papers on English loans; Kemp & Pope and other Occidental/Interlingue dictionaries or grammars (de Wahl's word-derivation rules); K'iche' dictionaries with etymologies (Ajpacajá Tum et al., *Diccionario K'iche'*, ALMG); Ambonese Malay dictionaries or wordlists of Dutch loans (Takaria & Pieter 1998; van Hoëvell); Bola/Pela vocabularies in 《波拉语研究》 (戴庆厦 et al.), which mark Chinese loans; Huang & Dai 1992 (《藏缅语族语言词汇》); Pontic Greek dictionaries (Παπαδόπουλος, *Ιστορικόν Λεξικόν της Ποντικής Διαλέκτου*); Dungan dictionaries (Юсуров, Имазов); Ngaju dictionaries after Hardeland.

## Cells
For each: word / row code, the current cell [surface, IPA], the current route, and the route keys available in that word.

### potato / bxd  — cell ["jaŋ31 ji35", "jaŋ˧˩ ji˧˥"], current route `other`
routes: `papa` = Quechua papa · Taíno batata; `earth` = named after the earth (e.g. pomme de terre); `truffle` = named after the truffle; `place` = named after a place; `alu` = Sanskrit ālu (आलू, আলু, aalu); `yangyu` = Chinese 洋芋 (洋芋, ياڭيۇ, ꑸꑽ); `yangshanyu` = Chinese 洋山芋 (洋山芋); `malingshu` = Chinese 馬鈴薯 (馬鈴薯, majlingzsuz); `fanshu` = Chinese 番薯 (番仔番薯, 洋番薯); `kentang` = Javanese kenthang (kentang, kantang); `gamja` = Sino-Korean 甘藷 gamjeo (감자, 감지); `dinnicha` = Oromo dinnicha (ድንች, dinnish); `iihs` = Proto-Mayan *iihs (is, isakʼ, kaxlan is); `bulwa` = Polish bulwa (bulvė, бульба, bùlwa); `other` = a local tuber word · or another image; `unknown` = not yet determined · needs a source

### potato / piu  — cell ["putita", "putita"], current route `other`
routes: `papa` = Quechua papa · Taíno batata; `earth` = named after the earth (e.g. pomme de terre); `truffle` = named after the truffle; `place` = named after a place; `alu` = Sanskrit ālu (आलू, আলু, aalu); `yangyu` = Chinese 洋芋 (洋芋, ياڭيۇ, ꑸꑽ); `yangshanyu` = Chinese 洋山芋 (洋山芋); `malingshu` = Chinese 馬鈴薯 (馬鈴薯, majlingzsuz); `fanshu` = Chinese 番薯 (番仔番薯, 洋番薯); `kentang` = Javanese kenthang (kentang, kantang); `gamja` = Sino-Korean 甘藷 gamjeo (감자, 감지); `dinnicha` = Oromo dinnicha (ድንች, dinnish); `iihs` = Proto-Mayan *iihs (is, isakʼ, kaxlan is); `bulwa` = Polish bulwa (bulvė, бульба, bùlwa); `other` = a local tuber word · or another image; `unknown` = not yet determined · needs a source

### potato / ygr  — cell ["gatope / patete", "ɡatope / patete"], current route `other`
routes: `papa` = Quechua papa · Taíno batata; `earth` = named after the earth (e.g. pomme de terre); `truffle` = named after the truffle; `place` = named after a place; `alu` = Sanskrit ālu (आलू, আলু, aalu); `yangyu` = Chinese 洋芋 (洋芋, ياڭيۇ, ꑸꑽ); `yangshanyu` = Chinese 洋山芋 (洋山芋); `malingshu` = Chinese 馬鈴薯 (馬鈴薯, majlingzsuz); `fanshu` = Chinese 番薯 (番仔番薯, 洋番薯); `kentang` = Javanese kenthang (kentang, kantang); `gamja` = Sino-Korean 甘藷 gamjeo (감자, 감지); `dinnicha` = Oromo dinnicha (ድንች, dinnish); `iihs` = Proto-Mayan *iihs (is, isakʼ, kaxlan is); `bulwa` = Polish bulwa (bulvė, бульба, bùlwa); `other` = a local tuber word · or another image; `unknown` = not yet determined · needs a source

### airplane / ygr  — cell ["balusi", "balusi"], current route `plain`
routes: `bird` = bird (avion, ndege, tepoztototl); `machine` = flying machine (Flugzeug, 飛行機, máy bay); `flat` = flat surface in the air (aeroplane, αεροπλάνο, eroplano); `flyer` = something that flies (uçak, літак, طائرة); `ship` = flying ship or canoe (kapal terbang, vakalele, གནམ་གྲུ); `self` = something that flies by itself (самолёт, samolot, თვითმფრინავი); `chariot` = flying chariot of the gods (விமானம், ವಿಮಾನ); `vehicle` = flying car, sky vehicle (chidí naatʼaʼí, karr-nij, jirgin sama); `balloon` = balloon (baļuun, bilun, بالون); `traverse` = one that crosses the air (ҳавопаймо, هواپیما); `other` = another image; `plain` = no image recorded

### newspaper / wbp  — cell ["pipa", "pipa"], current route `plain`
routes: `newssheet` = news + paper (newspaper, সংবাদপত্র, iphephandaba); `daily` = of the day, daily (journal, روزنامه, egunkari); `coin` = a small coin, the price of a news sheet (gazeta, газета, ጋዜጣ); `news` = simply 'news' (Zeitung, noviny, 新聞); `report` = announcing, reporting (报纸, báo, pahayagan); `round` = what comes round again (periódico, periood); `running` = running, current (krant, koerant, koran); `leaf` = a leaf, a sheet of paper (blað, թերթ, Blatt); `opinion` = 'in my view' (avis, aviisi); `time` = from 'time' (laikraštis, ajaleht, עיתון); `palm` = a palm branch stripped of its leaves (جريدة, jarida); `victory` = news of victory (ᠰᡝᡵᡴᡳᠨ); `other` = another image; `plain` = no image recorded

### sand / fkv  — cell ["hieta / santa", "ˈhietɑ / ˈsɑntɑ"], current route `plain`
routes: `samdaz` = Proto-Germanic *samdaz (sand, Sand, zand); `harena` = Latin harēna (arena, areia, rena); `sabulum` = Latin sabulum / sabulō (sable, sabbia, sablun); `pesuku` = Proto-Slavic *pěsъkъ (песок, piasek, písek); `kum` = Proto-Turkic *kum (kum, құм, qum); `elesun` = Proto-Mongolic *elesün (элс, элһэн, элсн); `raml` = Arabic رمل (رمل, ramel); `gainem` = Old Irish gainem (gaineamh, gainmheach, geinnagh); `sha` = Old Chinese 沙 *sˤraj (沙, 沙子, 沙仔); `zwuej` = Proto-Tai *zwɯəjᴬ (ทราย, ຊາຍ, သၢႆး); `skac` = Proto-Austroasiatic *skaːcʔ (ខ្សាច់, cát, caích); `valuka` = Sanskrit vālukā (বালি, वाळू, වැලි); `retra` = Sanskrit rētra (रेत, ریت, રેતી); `qenay` = Proto-Austronesian *qenay (one, anoe, unai); `pasir` = Proto-Malayo-Polynesian *pasiʀ (pasir, fasika); `buhangin` = Proto-Western Malayo-Polynesian *buhaŋin (buhangin, bunging); `tsenya` = Proto-Central Sudanic *tsenya (umusenyi, omusenyi, omusenyu); `suna` = Japanese 砂 suna (砂); `plain` = a word of its own

### mirror / tly  — cell ["ovəynə", "ovəjnə"], current route `plain`
routes: `speculum` = from Latin speculum (espejo, Spiegel); `mirari` = from Latin mīrārī (miroir, mirror); `look` = a \; `ayna` = from Persian āyina (ayna, आईना); `jing` = from Chinese 鏡 (镜子, gương); `cermin` = Malay cermin (cermin, samin); `shadow` = shadow or reflection (鏡 kagami, scáthán); `glass` = the same word as glass (kioo, កញ្ចក់); `eye` = built on the word for eye (கண்ணாடி); `toli` = Proto-Mongolic *toli (толь, tooli, ᠲᠣᠯᠢ); `keoul` = Middle Korean 거우루 (거울, 거·우루); `tezcatl` = Classical Nahuatl tezcatl (tezcatl, te̱scaꞌ, tescat); `rirpu` = Quechua rirpu (rirpu); `tokur` = Oghur Turkic тӗкӗр (tükör, тӹгӹр); `neen` = Proto-Mayan *neen ~ *nehn (néen, nen); `other` = another name; `plain` = a word of its own; `unknown` = not yet determined · needs a source

### window / tly  — cell ["pencə", "pendʒə"], current route `plain`
routes: `wind` = built on the wind (window, vindue, ventana); `fenestra` = from Latin fenestra (Fenster, fenêtre, finestra); `eye` = built on the eye (окно, ikkuna, 窓); `door` = a little door, or beside one (janela, dirisha, παράθυρο); `panjara` = from Persian panjara (pencere, ფანჯარა); `chuang` = Chinese 窗 (창문, сонхо, 窗仔); `khidki` = Sanskrit khaṭakkikā (खिड़की, కిటికీ, khirki); `maskot` = Ge'ez መስኮት (መስኮት, maskoote); `shubbak` = Arabic شباك (شباك, ሽባክ); `taqa` = Arabic طاقة (tieqa, taga, takɔrɔ); `hallon` = Northwest Semitic ḥln (חלון, 𐎈𐎍𐎐); `prozor` = Slavic *prozorъ (prozor, прозорец); `balko` = Lombardic balko (balcon, barcun); `glas` = Norse glas (láse, klaase, klasi); `langa` = Baltic *langa- (langas, logs, lanxto); `igalaq` = Proto-Eskimo *ə(l)ɣalə(Г) (igalaaq, igaliq, egaleq); `other` = another image; `plain` = a word of its own; `unknown` = not yet determined · needs a source

### turkey / pnt  — cell ["κούρκα", "ˈkurka"], current route `unknown`
routes: `india` = named for India · the Indies; `peru` = named for Peru; `turkey` = named for Turkey; `elsewhere` = named for another foreign place; `kurka` = Turkic *körkä (күркә, kurka, кӑркка); `akaach` = Proto-Mayan *ʔakʼ.aach (akʼach, akʼatx); `pavo` = Latin pāvō 'peacock' (pavo, pavu, pabo); `huoji` = Chinese 火雞 'fire chicken' (火鸡, 火雞); `shichimencho` = Sino-Japanese 七面鳥 'seven-faced bird' (七面鳥, 칠면조); `local` = its own word · descriptive or native; `unknown` = not yet determined · needs a source

### nail / ie  — cell ["ungul", "ˈuŋɡul"], current route `plain`
routes: `noghs` = Proto-Indo-European *h₃nṓgʰs (νύχι, եղունգ, nagas); `naglaz` = Proto-Germanic *naglaz (nail, Nagel, nagel); `unguis` = Latin unguis (unguis, ongle, uña); `angwina` = Proto-Celtic *angʷīnā (ewin, ionga, ingen); `nogut` = Proto-Slavic *nogъtь (ноготь, nokat, nehet); `nakha` = Sanskrit नख nakhá (नख, নখ, ਨਹੁੰ); `naxs` = Proto-Iranian *Hnā́xš (ناخن, نینۆک, ных); `tupr` = Proto-Semitic *ṯ̣upr- (ظفر, ጥፍር, ציפורן); `tirngak` = Proto-Turkic *tïrŋak (tırnak, тырмак, чӗрне); `kimusun` = Proto-Mongolic *kïmusun (хумс, хумсн, kimčə); `kunce` = Proto-Uralic *künče (kynsi, köröm, гыж); `kuskus` = Proto-Austronesian *kuSkuS (kuku, kuko, matikuku); `okvr` = Proto-Dravidian *okVr (ಉಗುರು, గోరు, *okVr); `krap` = Proto-Sino-Tibetan *krap (指甲, 掌甲, 手指甲); `plain` = a word of its own

### cheese / quc  — cell ["kexoʼ", "keʃoʔ"], current route `plain`
routes: `caseus` = Latin cāseus (Käse, cheese, queso, keju, チーズ); `formaticum` = Latin formāticus 'made in a mould' (fromage, formaggio); `ost` = Norse ost (ost, ostur, juusto); `syr` = Slavic сыр, Baltic sūris; `panir` = Persian پنیر panīr (peynir, պանիր, पनीर); `jubn` = Arabic جبن, Hebrew גבינה (one root); `tyros` = Greek τυρός, τυρί; `milk` = a kind of milk (sour, firm, curdled); `bislaq` = Proto-Turkic *bïšlaq (pishloq, бишлакъ, бяслаг); `ciyd` = Alanic *ciɣd (цыхт, sajt, šajto); `nisa` = Proto-Lezgic *nisːa(j) (ниси, нис, нисе); `other` = another image; `plain` = a word of its own; `unknown` = not yet determined · needs a source

### monday / abs  — cell ["har mandag", "har mandaɡ"], current route `other`
routes: `moon` = the moon's day; `count` = a number in the week; `after` = the day after Sunday; `other` = another name; `unknown` = not yet determined · needs a source

### king / jya  — cell ["rɟjɐl po", "rɟjɐlpo"], current route `plain`
routes: `reg` = the old root of rēx and rājā (roi, rey, राजा, raja); `kin` = Germanic *kuningaz (king, König, kuningas); `karl` = from the name Karl, Charlemagne (король, król, király); `caesar` = from Caesar (цар); `shah` = Persian šāh, pādšāh (شاه, патша); `malik` = Semitic malk- (ملك, מלך); `wang` = Chinese 王 (王, 国王, 왕); `khan` = the khan (хаан, хан); `haji` = Old Javanese haji (hari, hadi, ari); `nkosi` = Proto-Bantu *nkócì (inkosi, kgoši, hosi); `kumu` = Proto-Bantu *-kúmú (mfumu, imfumu); `negus` = Ge'ez ንጉሥ (ንጉሥ, ንጉስ, nugus); `agellid` = Proto-Berber *a-ǵăllid (agellid, ⴰⴳⵍⵍⵉⴷ, ašellid); `mepe` = Georgian-Zan *me-up-e (მეფე, მაფა); `tagavor` = Old Armenian թագաւոր (թագավոր, thagar); `rgyalpo` = Classical Tibetan རྒྱལ་པོ (རྒྱལ་པོ, jepo); `basileus` = Ancient Greek βασιλεύς (βασιλιάς, vãsilje); `vua` = Proto-Vietnamese *t-puə (vua, ꞗua, ꪜꪺ); `kjun` = Middle Chinese 君 kjun (ขุน, ၶုၼ်ႁေႃၶမ်း, kun ho kam); `qariki` = Proto-Polynesian *qariki (ʻariki, ariʻi, aliki); `mansa` = Manding mansa (mansa, masa, mansoo); `other` = another origin; `plain` = a word with no recorded image; `unknown` = not yet determined · needs a source

### tobacco / nij  — cell ["tambako", "tambako"], current route `plain`
routes: `tabaco` = Spanish and Portuguese tabaco; `tanbaku` = Persian tanbākū; `smoke` = a word for smoke; `medicine` = a medicine; `mahy` = Proto-Mayan *mahy (may, moy, mahy); `kuhtz` = Greater Lowland Mayan *kʼuhtz (kʼuutz, kʼujts, kʼutz); `pipac` = Proto-Uto-Aztecan *pipaC (piva, yá, iyetl); `ahsemaawa` = Proto-Algonquian *ahseːmaːwa (asemaa, séma, wdamô); `petym` = Proto-Tupi-Guarani *pe-tɨm (petỹ, petyma, pitima); `other` = another name; `plain` = a word of its own; `unknown` = not yet determined · needs a source

### woman / dng  — cell ["фунү", "fu˦ny˥˩"], current route `plain`
routes: `gwen` = Proto-Indo-European *gʷḗn (žena, kvinna, γυναίκα); `frawjon` = Proto-Germanic *frawjǭ (Frau, vrouw, frou); `wib` = Proto-West Germanic *wīb (wīf, wīb, Wieuw); `wifmann` = Old English wīfmann (woman, uman, uma); `femina` = Latin fēmina (femme, femna, fanm); `mulier` = Latin mulier (mujer, mulher, muller); `domina` = Latin domina (donna, dona); `nainen` = Proto-Finnic *nainën (nainen, naine, nain); `nison` = Proto-Samic *nisōn (nisu, nissoon, нызан); `imraa` = Arabic امرأة (امرأة, مرة, mara); `antat` = Proto-Semitic *ʔanṯ-at- (אישה, ܐܢܬܬܐ, 𐎀𐎘𐎚); `awrat` = Classical Persian عورت (औरत, عورت, ਔਰਤ); `ayal` = Classical Persian عیال (aýal, ayol, аял); `xatun` = Proto-Turkic *xātun (kadın, хатын, qadın); `stri` = Sanskrit स्त्री (स्त्री, ស្ត្រី, itthi); `mukadi` = Proto-Bantu *mʊ̀kádí (omukazi, mosadi, mukadzi); `bahi` = Proto-Austronesian *bahi (babae, fafine, wahine); `ethkwewa` = Proto-Algonquian *eθkwe·wa (iskwew, ikwe, kwé); `arnar` = Proto-Eskimo *aʀnaʀ (arnaq, ᐊᕐᓇᖅ, аӷнаӄ); `ixoq` = Central Mayan *ʔix.oq (ixoq, ixöq, ixq); `nyin` = Proto-Southwestern Tai *ʰɲiŋᴬ (ຜູ້ຍິງ, ผู้หญิง, ᦍᦲᧂ); `nu` = Old Chinese 女 *nraʔ (女人, 女, 여자); `chabo` = Min Chinese 查某 (查某); `plain` = a word of its own

Row names:
- bxd Bola (Luxi)
- piu Pintupi-Luritja
- ygr Yagaria
- wbp Warlpiri
- fkv Kven: the cell is "hieta / santa"; the question is about **santa**, the second word
- tly Talysh
- pnt Pontic Greek
- ie Interlingue (Occidental)
- quc K'iche'
- abs Ambonese Malay
- jya rGyalrong (Maerkang)
- nij Ngaju
- dng Dungan

## Output
1. `codex_out/loan_routes.json`: a JSON array with one object per cell, all 15 cells:
```json
{
  "word": "potato",
  "lang": "bxd",
  "verdict": "found | partial | not_found",
  "stated_origin": "e.g. 'Chinese 洋芋 yángyù' or 'native' (null if not found)",
  "source": "author, title, year, page/entry",
  "url": "a link you actually opened",
  "quote": "the exact words from the source that state the origin, in the source's language",
  "applies_to_this_row": true,
  "suggested_route": "a key from the list above, or null",
  "notes": "anything the maintainer should weigh, e.g. a donor that matches no existing key"
}
```
   - `found`: the origin is stated for this exact row.
   - `partial`: the origin is stated only for a related variety, or only "loan" with no donor named.
   - `not_found`: no source states it.

   **Quote only what you actually opened.** If a PDF or page needs a login, a CAPTCHA, or "verify you are human", stop there and log it as unreachable. Don't try to get around it.
2. `codex_out/loan_routes_report.md`: a short summary. One line per cell with the verdict and source, then a list of every source you tried that failed or was unreachable, so the next attempt doesn't repeat them.

## Rules
- Never guess or fill from memory. A `not_found` with a good list of what you checked is a useful result.
- Use a generic User-Agent, e.g. `Mozilla/5.0 (compatible; research-bot)`. Don't send personal or project details to any site.
- Don't change the cell's form or IPA, even if you find a better spelling. Put that in `notes`.
