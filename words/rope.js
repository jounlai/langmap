/**
 * rope — new basic word (2026-12-07). Cells drafted by family, each source reopened by a check.
 * Routes by etymon to follow in a separate pass; until then every cell is `plain`.
 */
WORDS.rope = {
  partial: true,
  emoji: "🪢",
  label: {
    en: "Rope",
    ja: "縄",
    ko: "밧줄",
    zh: "绳子",
    yue: "繩",
    vi: "Dây thừng",
    th: "เชือก",
    id: "Tali",
    hi: "रस्सी",
    de: "Seil",
    fr: "Corde",
    it: "Corda",
    es: "Cuerda",
    es_eu: "Cuerda",
    es_mx: "Cuerda",
    pt: "Corda",
    pt_eu: "Corda",
    pt_br: "Corda",
    ru: "Верёвка",
    uk: "Мотузка",
    ar: "حبل",
    he: "חבל",
    sw: "Kamba",
  },
  definition: {
    en: "Rope — a thick cord of twisted fibres for tying or pulling (a long rope). Where one everyday word covers rope and string, that word; not \"thread\" for sewing where that is a different word.",
    ja: "縄 — 繊維をより合わせた、物を縛ったり引いたりする太いひも（長い縄）。縄とひもを一語で言うならその語。縫い物の「糸」が別の語ならそれではない。",
    ko: "밧줄 — 섬유를 꼬아 만든, 묶거나 끄는 데 쓰는 굵은 줄(긴 밧줄). 밧줄과 끈을 한 단어로 말하면 그 단어. 바느질하는 '실'이 다른 말이면 그것이 아니다.",
    zh: "绳子——纤维拧成、用来捆绑或拉拽的粗绳（一根长绳子）。若绳和细绳是同一个日常词，就用那个词；若缝纫用的“线”另有其词，则不是它。",
    yue: "繩——纖維扭成、用嚟綁嘢或者拉嘢嘅粗繩（一條長繩）。如果繩同細繩係同一個日常詞，就用嗰個；如果縫嘢用嘅「線」另有詞，就唔係嗰個。",
    vi: "Dây thừng — sợi dây to bện từ sợi, dùng để buộc hay kéo (một sợi dây thừng dài). Nếu một từ thông dụng chỉ cả dây thừng lẫn dây nhỏ thì là từ đó; không phải \"chỉ\" để may nếu đó là từ khác.",
    th: "เชือก — เส้นใยที่ฟั่นเป็นเส้นหนาไว้สำหรับมัดหรือดึง (เชือกยาว) ถ้ามีคำใช้ทั่วไปคำเดียวสำหรับเชือกเส้นใหญ่และเส้นเล็ก ก็ใช้คำนั้น ไม่ใช่ \"ด้าย\" สำหรับเย็บผ้าหากเป็นคนละคำ",
    id: "Tali — untaian serat yang dipilin tebal untuk mengikat atau menarik (tali panjang). Bila satu kata sehari-hari mencakup tali besar dan kecil, kata itu; bukan \"benang\" untuk menjahit bila itu kata lain.",
    hi: "रस्सी — रेशों को बटकर बनी मोटी डोरी, बाँधने या खींचने के लिए (एक लंबी रस्सी)। अगर रस्सी और डोरी के लिए एक ही आम शब्द है तो वही; सिलाई का \"धागा\" अगर अलग शब्द है तो वह नहीं।",
    de: "Seil — eine dicke gedrehte Schnur aus Fasern zum Binden oder Ziehen (ein langes Seil). Wo ein Alltagswort Seil und Schnur zugleich bezeichnet, dieses Wort; nicht „Faden“ zum Nähen, wo das ein eigenes Wort ist.",
    fr: "Corde — un gros cordon de fibres torsadées pour attacher ou tirer (une longue corde). Là où un seul mot courant couvre corde et ficelle, ce mot ; pas le « fil » à coudre là où c'est un autre mot.",
    it: "Corda — un grosso cordone di fibre ritorte per legare o tirare (una corda lunga). Dove una sola parola comune copre corda e spago, quella; non il «filo» per cucire dove è un'altra parola.",
    es: "Cuerda — un cordón grueso de fibras torcidas para atar o tirar (una cuerda larga). Donde una sola palabra común cubre cuerda y cordel, esa; no el «hilo» de coser donde es otra palabra.",
    es_eu: "Cuerda — un cordón grueso de fibras torcidas para atar o tirar (una cuerda larga). Donde una sola palabra común cubre cuerda y cordel, esa; no el «hilo» de coser donde es otra palabra.",
    es_mx: "Cuerda — un cordón grueso de fibras torcidas para atar o tirar (una cuerda larga). Donde una sola palabra común cubre cuerda y cordel, esa; no el «hilo» de coser donde es otra palabra.",
    pt: "Corda — um cordão grosso de fibras torcidas para amarrar ou puxar (uma corda comprida). Onde uma só palavra comum cobre corda e barbante, essa; não a «linha» de costura onde é outra palavra.",
    pt_eu: "Corda — um cordão grosso de fibras torcidas para amarrar ou puxar (uma corda comprida). Onde uma só palavra comum cobre corda e barbante, essa; não a «linha» de costura onde é outra palavra.",
    pt_br: "Corda — um cordão grosso de fibras torcidas para amarrar ou puxar (uma corda comprida). Onde uma só palavra comum cobre corda e barbante, essa; não a «linha» de costura onde é outra palavra.",
    ru: "Верёвка — толстый шнур из скрученных волокон, чтобы связывать или тянуть (длинная верёвка). Если одно обиходное слово означает и верёвку, и бечёвку, то оно; не «нитка» для шитья, если это другое слово.",
    uk: "Мотузка — товстий шнур зі скручених волокон, щоб зв'язувати чи тягти (довга мотузка). Якщо одне звичайне слово означає і мотузку, і шворку, то воно; не «нитка» для шиття, якщо це інше слово.",
    ar: "حبل — جديلة غليظة من الألياف المفتولة للربط أو الجرّ (حبل طويل). إن كانت كلمة شائعة واحدة تشمل الحبل والخيط الغليظ فهي تلك؛ ليست «الخيط» للخياطة إن كانت كلمة أخرى.",
    he: "חבל — פתיל עבה של סיבים שזורים לקשירה או למשיכה (חבל ארוך). אם מילה יומיומית אחת מכסה חבל וחוט עבה, אותה מילה; לא «חוט» לתפירה אם זו מילה אחרת.",
    sw: "Kamba — uzi mnene wa nyuzi zilizosokotwa wa kufunga au kuvuta (kamba ndefu). Ikiwa neno moja la kawaida linamaanisha kamba kubwa na ndogo, ni hilo; si «uzi» wa kushona ikiwa ni neno jingine.",
  },
  family: {
    abs: "plain",
    ace: "plain",
    acn: "plain",
    adt: "plain",
    adx: "plain",
    ady: "plain",
    af: "plain",
    agt: "plain",
    agx: "plain",
    aii: "plain",
    ak: "plain",
    akb: "plain",
    alt: "plain",
    am: "plain",
    ang: "plain",
    ani: "plain",
    aoz: "plain",
    aqc: "plain",
    ar: "plain",
    ar_qur: "plain",
    arc: "plain",
    arp: "plain",
    av: "plain",
    ay: "plain",
    ba: "plain",
    ban: "plain",
    bbc: "plain",
    be: "plain",
    bew: "plain",
    bg: "plain",
    bjn: "plain",
    blc: "plain",
    blr: "plain",
    bn: "plain",
    bo: "plain",
    bor: "plain",
    br: "plain",
    bs: "plain",
    btx: "plain",
    bxd: "plain",
    ca: "plain",
    ca_va: "plain",
    cdo: "plain",
    ce: "plain",
    ch: "plain",
    chk: "plain",
    cho: "plain",
    chr: "plain",
    cjy: "plain",
    clk: "plain",
    cng: "plain",
    co: "plain",
    cpx: "plain",
    crh: "plain",
    crt: "plain",
    cy: "plain",
    dak: "plain",
    dar: "plain",
    dbq: "plain",
    de: "plain",
    de_at: "plain",
    de_ch: "plain",
    de_lu: "plain",
    dje: "plain",
    djr: "plain",
    dsb: "plain",
    dta: "plain",
    dtp: "plain",
    dtp_kzj: "plain",
    ee: "plain",
    el: "plain",
    el_grc: "plain",
    el_koi: "plain",
    en: "plain",
    en_aave: "plain",
    en_app: "plain",
    en_au: "plain",
    en_brum: "plain",
    en_ca: "plain",
    en_ck: "plain",
    en_est: "plain",
    en_geordie: "plain",
    en_ie: "plain",
    en_in: "plain",
    en_jam: "plain",
    en_ke: "plain",
    en_manc: "plain",
    en_my: "plain",
    en_ng: "plain",
    en_ng2: "plain",
    en_nz: "plain",
    en_ph: "plain",
    en_sco: "plain",
    en_scouse: "plain",
    en_sg: "plain",
    en_south: "plain",
    en_us: "plain",
    en_wc: "plain",
    en_wls: "plain",
    en_yk: "plain",
    en_za: "plain",
    enm: "plain",
    enq: "plain",
    eo: "plain",
    es: "plain",
    es_an: "plain",
    es_ar: "plain",
    es_bo: "plain",
    es_cl: "plain",
    es_co: "plain",
    es_cu: "plain",
    es_do: "plain",
    es_ec: "plain",
    es_pe: "plain",
    es_pr: "plain",
    es_py: "plain",
    es_uy: "plain",
    et: "plain",
    eu: "plain",
    fa: "plain",
    fi: "plain",
    fj: "plain",
    fr: "plain",
    fr_af: "plain",
    fr_be: "plain",
    fr_ch: "plain",
    fr_ci: "plain",
    fr_cm: "plain",
    fr_ht: "plain",
    fr_lu: "plain",
    fr_qc: "plain",
    fr_sn: "plain",
    fro: "plain",
    fy: "plain",
    gan: "plain",
    gay: "plain",
    gl: "plain",
    gmh: "plain",
    gor: "plain",
    grt: "plain",
    guc: "plain",
    ha: "plain",
    hak_cn: "plain",
    hak_hl: "plain",
    hak_tw: "plain",
    haw: "plain",
    hbo: "plain",
    hch: "plain",
    he: "plain",
    hi: "plain",
    hmn: "plain",
    hot: "plain",
    hr: "plain",
    hsn: "plain",
    hts: "plain",
    hu: "plain",
    hy: "plain",
    iba: "plain",
    ibg: "plain",
    id: "plain",
    ilo: "plain",
    io: "plain",
    is: "plain",
    it: "plain",
    ium: "plain",
    ivv: "plain",
    ja: "plain",
    ja_edo: "plain",
    ja_hak: "plain",
    ja_heian: "plain",
    ja_kg: "plain",
    ja_kyo: "plain",
    ja_oki: "plain",
    jam: "plain",
    jbo: "plain",
    jio: "plain",
    jiu: "plain",
    jra: "plain",
    jup: "plain",
    jv: "plain",
    ka: "plain",
    kac: "plain",
    kbd: "plain",
    kek: "plain",
    khg: "plain",
    ki: "plain",
    kjg: "plain",
    kjj: "plain",
    kk: "plain",
    km: "plain",
    kmc: "plain",
    ko: "plain",
    ko_mid: "plain",
    kpf: "plain",
    kpj: "plain",
    kpv: "plain",
    kr: "plain",
    ktz: "plain",
    ky: "plain",
    la: "plain",
    lb: "plain",
    lbe: "plain",
    lez: "plain",
    lkt: "plain",
    lmo: "plain",
    lo: "plain",
    loz: "plain",
    lt: "plain",
    lus: "plain",
    mas: "plain",
    max: "plain",
    mbc: "plain",
    mch: "plain",
    mdf: "plain",
    mg: "plain",
    mhy: "plain",
    mi: "plain",
    min: "plain",
    mk: "plain",
    mkz: "plain",
    mlm: "plain",
    mni: "plain",
    moc: "plain",
    mpj: "plain",
    mra: "plain",
    mrw: "plain",
    ms: "plain",
    mt: "plain",
    mui: "plain",
    my: "plain",
    myv: "plain",
    na: "plain",
    nan: "plain",
    nan_ph: "plain",
    nan_te: "plain",
    nan_xm: "plain",
    nch: "plain",
    nci: "plain",
    nd: "plain",
    nds: "plain",
    nhe: "plain",
    nia: "plain",
    nij: "plain",
    niu: "plain",
    njo: "plain",
    nl: "plain",
    nl_be: "plain",
    nso: "plain",
    nuf: "plain",
    nv: "plain",
    ny: "plain",
    nys: "plain",
    nzm: "plain",
    och: "plain",
    oj: "plain",
    ojp: "plain",
    om: "plain",
    or: "plain",
    ota: "plain",
    p_jpn: "plain",
    p_ryu: "plain",
    pa: "plain",
    pam: "plain",
    pao: "plain",
    pap: "plain",
    paus: "plain",
    pdc: "plain",
    peh: "plain",
    piu: "plain",
    pjt: "plain",
    plg: "plain",
    pll: "plain",
    pon: "plain",
    ppl: "plain",
    prs: "plain",
    ps: "plain",
    psem: "plain",
    pt: "plain",
    pt_ao: "plain",
    pt_br: "plain",
    pt_cv: "plain",
    pt_mo: "plain",
    pt_mz: "plain",
    pzh: "plain",
    qu: "plain",
    quy: "plain",
    quz: "plain",
    rad: "plain",
    rap: "plain",
    rar: "plain",
    rm: "plain",
    rmy: "plain",
    ro: "plain",
    rsk: "plain",
    ru: "plain",
    rup: "plain",
    rut: "plain",
    sa: "plain",
    sa_edu: "plain",
    sad: "plain",
    sah: "plain",
    sas: "plain",
    sat: "plain",
    scn: "plain",
    sd: "plain",
    sg: "plain",
    shn: "plain",
    shu: "plain",
    shx: "plain",
    si: "plain",
    sm: "plain",
    so: "plain",
    sq: "plain",
    sr: "plain",
    srm: "plain",
    ssf: "plain",
    ssw: "plain",
    stq: "plain",
    su: "plain",
    sv: "plain",
    sw: "plain",
    swi: "plain",
    sxn: "plain",
    syc: "plain",
    szy: "plain",
    ta: "plain",
    tao: "plain",
    tar: "plain",
    te: "plain",
    tet: "plain",
    tg: "plain",
    th: "plain",
    tkr: "plain",
    tl: "plain",
    tlh: "plain",
    tn: "plain",
    to: "plain",
    tob: "plain",
    toi: "plain",
    tpi: "plain",
    tpy: "plain",
    tr: "plain",
    trn: "plain",
    trv: "plain",
    ts: "plain",
    tsg: "plain",
    ttj: "plain",
    tue: "plain",
    tvl: "plain",
    ty: "plain",
    tzo: "plain",
    udi: "plain",
    umb: "plain",
    ur: "plain",
    vi: "plain",
    vi_c: "plain",
    vi_nom: "plain",
    vi_s: "plain",
    wbp: "plain",
    wbt: "plain",
    wmt: "plain",
    wo: "plain",
    wuu: "plain",
    wuu_sz: "plain",
    wuu_wz: "plain",
    xct: "plain",
    xct_litpr: "plain",
    xh: "plain",
    yap: "plain",
    yi: "plain",
    yo: "plain",
    yue: "plain",
    za: "plain",
    zh: "plain",
    zh_cd: "plain",
    zh_db: "plain",
    zh_hf: "plain",
    zh_jn: "plain",
    zh_km: "plain",
    zh_nj: "plain",
    zh_sc: "plain",
    zh_tw: "plain",
    zh_xa: "plain",
    zu: "plain",
  },
  routes: {
    plain: {"color":"#94a3b8","emoji":"🔤","en":"a word of its own","ja":"固有の語","ko":"고유어","zh":"自有的词","yue":"自有嘅詞","vi":"từ riêng","th":"คำเฉพาะของภาษา","id":"kata tersendiri","hi":"अपना अलग शब्द","de":"ein eigenes Wort","fr":"un mot propre","it":"una parola propria","es":"una palabra propia","pt":"uma palavra própria","ru":"собственное слово","uk":"власне слово","ar":"كلمة خاصة","he":"מילה משלה","sw":"neno lake lenyewe"},
  },
  data: {
    abs: ["tali", "tali"],  // ABVD Melayu Ambon (#170) tali 'rope'
    ace: ["taloe", "taloe"],  // ABVD Acehnese (#648) taloe 'rope'; ACD Acehnese taloe 'rope, line, string, cord'
    acn: ["toi31", "toi˧˩"],  // lexibank suntb Achang (Longchuan) toi³¹ rope + sagartst toi³¹ the rope
    adt: ["ita", "ita"],  // lexibank bowernpny (Adnyamathanha) ita 'rope'
    adx: ["ཐག་པ་", "tʰaχkwa"],  // Wiktionary entry ཐག་པ (rope); lexibank sagartst Tibetan_Xiahe thaχ kwa (the rope); cf. row ལག་པ་ laχkwa
    ady: ["кӏапсэ", "tʃʼaːpsa"],  // en.wiktionary кӏапсэ (West Circassian noun: rope; IPA [t͡ʃʼaːpsa]); johanssonsoundsymbolic kʼaapsa (ROPE)
    af: ["tou", "tœu̯"],  // Wiktionary Afrikaans 'tou' /tœu̯/ 'a rope'; Afrikaans Swadesh list tou, koord (tou first); Wiktionary 'rope' translations
    agt: ["lubid", "lubid"],  // ABVD Agta (#409) lubid 'rope'
    agx: ["тӏил", "tʼil"],  // IDS тІил (Aghul, rope, cord)
    aii: ["ܚܒܠܐ", "xawla"],  // en.wiktionary ܚܒܠܐ (Assyrian Neo-Aramaic noun: rope, cord; IPA Standard [xawlaː])
    ak: ["ahoma", "ahoma"],  // en.Wiktionary Akan entry "ahoma" (rope; telephone line; twine)
    akb: ["tali", "tali"],  // ABVD Angkola (#863) tali 'rope'
    alt: ["буу", "buː"],  // Wiktionary entry буу Etym.2 (cord, rope); Savelyev Turkic bu: 'rope' (South Altay)
    am: ["ገመድ", "ɡəməd"],  // en.wiktionary ገመድ (Amharic noun: rope; tr gämäd)
    ang: ["rāp", "rɑːp"],  // Wiktionary Old English rāp (rope) /rɑːp/; IDS rāp (first)
    ani: ["рошан", "roʃan"],  // IDS рошан (Andi, rope, cord)
    aoz: ["tani", "tani"],  // ABVD Atoni (#42) tani 'rope'; ACD Atoni tani
    aqc: ["баӏкӏон", "baˤkʼon"],  // IDS баІкІон (Archi variety 2, rope, cord); WOLD baˤkʼon (the rope)
    ar: ["حبل", "ħabl"],  // en.wiktionary حبل (Arabic noun: a rope, a cable, a cord)
    ar_qur: ["حبل", "ħabl"],  // corpus.quran.com Quran Dictionary root ح ب ل: noun ḥabl حَبْل 7 times, glossed rope (3:103, 3:112); en.wiktionary حبل (Quran 50:16 cited)
    arc: ["חבלא", "ħablaː"],  // en.wiktionary חבלא (Aramaic, Pronunciation 1 noun: rope, cord; IPA /ħablɑʔ/)
    arp: ["séénook", "séːnoːk"],  // en.Wiktionary Arapaho entry "séénook" (rope; refs EAD p.60-1, DAL p.171; alt sé·no·k)
    av: ["квар", "kʷar"],  // IDS квар (Avar, rope, cord; same in Khunzakh and most dialects)
    ay: ["wiska", "ˈwiska"],  // lexibank IDS (Aymara) wiska 'rope, cord'; lexibank johanssonsoundsymbolic wiska 'ROPE'
    ba: ["бау", "baw"],  // Wiktionary entry бау (rope, cord, string), IPA [bɑw]; Savelyev Turkic baw
    ban: ["tali", "tali"],  // ABVD Balinese (#1) tali 'rope'; DiACL Bali tali
    bbc: ["tali", "tali"],  // ABVD Toba Batak (#188) tali 'rope'; ACD Toba Batak tali
    be: ["вяроўка", "vʲaˈrou̯ka"],  // Wiktionary вяроўка (rope) IPA
    bew: ["tali", "ˈtali"],  // ABVD Betawi Malay (Tengahan dialect) (#1686) tali 'rope'
    bg: ["въже", "vɐˈʒɛ"],  // Wiktionary въже (rope) IPA; IDS vəžé (first)
    bjn: ["tali", "tali"],  // ABVD Banjarese Malay (#150) tali 'rope'
    blc: ["qʼlscw", "qʼlsxʷ"],  // en.Wiktionary Nuxalk entry "q’lscw" (rope, IPA /qʼlsxʷ/) + IDS Bella Coola ROPE -ḳˀlsxʷ
    blr: ["mu51", "mu˥˩"],  // IDS (lexibank/ids) Bulang mu.51 (rope, cord) — the IDS list this row is drawn from.
    bn: ["দড়ি", "doɽi"],  // Wiktionary entry দড়ি (string, rope, cord), IPA /do.ɽi/
    bo: ["ཐག་པ", "tʰa˥˨pa˥"],  // Wiktionary entry ཐག་པ (rope); Lhasa IPA /tʰa˥˨.pa˥˥/ from {{bo-IPA}}
    bor: ["bukigu", "bukiɡu"],  // lexibank johanssonsoundsymbolic (Bororo) bukigu 'ROPE'
    br: ["kordenn", "ˈkɔrdɛn"],  // en.Wiktionary Breton entry "kordenn" + IDS kordenn (first)
    bs: ["uže", "ˈuʒe"],  // Wiktionary Serbo-Croatian uže (rope, cord) /ûʒe/, tone dropped per row
    btx: ["tali", "tali"],  // ABVD Karo Batak (#661) tali; ACD Karo Batak tali 'rope'
    bxd: ["tṵi35", "tṵi˧˥"],  // lexibank sagartst Burmish_Bola tṵi³⁵ (the rope)
    ca: ["corda", "ˈkɔrdə"],  // en.Wiktionary Catalan entry "corda" + IDS corda; IPA Central
    ca_va: ["corda", "ˈkɔɾða"],  // en.Wiktionary Catalan entry "corda" + IPA Valencia [ˈkɔɾ.ða]
    cdo: ["索", "sɔʔ˨˦"],  // en.wiktionary Module:dialect synonyms/zh/繩子 (Fuzhou 索); lexibank beidasinitic (Beijing Univ. Hanyu fangyan cihui) & lexibank liusinitic (Liu et al. 2007) Fuzhou 索; en.wiktionary 索 zh-pron (Fuzhou /sɔʔ
    ce: ["муш", "muʃ"],  // IDS муш, чуха (Chechen, rope, cord; first item); IDS Akkin муш; en.wiktionary муш (Chechen noun: rope; IPA /ˈmuʃ/)
    ch: ["tåli", "ˈtɑli"],  // ABVD Chamorro (#18) tali 'rope'; Wiktionary Chamorro tali (alt. spelling of tåli); DiACL tale
    chk: ["sáán", "saːn"],  // ABVD Chuukese (#175) sáán 'rope'; ACD Chuukese sään 'rope'
    cho: ["asita", "asiːta"],  // en.Wiktionary Choctaw entry "asita" (rope; cho-noun-v asīta / asiitá'); length from the entry's asīta
    chr: ["ᏍᏕᏱᏛ", "sdejidə̃"],  // Wiktionary ᏍᏕᏱᏛ (Cherokee, tr. sdeyidv, 'rope (thick, strong string)')
    cjy: ["绳子", "səŋ˩ tsəʔ˨"],  // en.wiktionary Module:dialect synonyms/zh/繩子 (Taiyuan 繩子); en.wiktionary 繩子 zh-pron (Taiyuan /səŋ¹¹ t͡səʔ²/)
    clk: ["ɑ55tɕe55mbɹɑŋ35", "ɑ˥˥tɕe˥˥mbɹɑŋ˧˥"],  // lexibank suntb Idu ɑ⁵⁵tɕe⁵⁵mbɹɑŋ³⁵ rope; sagartst Deng_Yidu same form
    cng: ["bir̥a", "bir̥a"],  // lexibank suntb Qiang (Mawo) bir̥a rope
    co: ["corda", "ˈkɔrda"],  // en.Wiktionary Corsican entry "corda"
    cpx: ["索", "ɬo˩˩"],  // en.wiktionary Module:dialect synonyms/zh/繩子 (Putian 索); en.wiktionary 索 zh-pron (Putian vernacular so5 /ɬo¹¹/)
    crh: ["arqan", "arˈqan"],  // Wiktionary entry arqan (rope); Savelyev Turkic ? arḳan
    crt: ["nijek", "nijek"],  // IDS (lexibank ids) Chorote ROPE niyek (f.)
    cy: ["rhaff", "r̥aːf"],  // en.Wiktionary Welsh entry "rhaff" + IDS rhaff
    dak: ["wíkhaŋ", "wíkʰã"],  // en.Wiktionary Dakota entry "wíkhaŋ" (rope); kh→kʰ as row čháŋ/phéta
    dar: ["гьая", "haja"],  // IDS гьая (Dargwa, rope, cord)
    dbq: ["mìše", "mìʃe"],  // kraftchadic (Daba): mìše [m ì ʃ e], rope
    de: ["Seil", "zaɪ̯l"],  // Wiktionary German 'Seil' /zaɪ̯l/ 'rope, line, cord'; first in Wiktionary 'rope' translations (Seil, Tau, Schnur); IDS first (Seil; Tau; Strick; Schnur); Swadesh list Leine, Seil, Strick (alphabetical)
    de_at: ["Seil", "saɛ̯l"],  // Wiktionary German 'Seil' 'rope, line, cord', /saɛ̯l/ (Austria); first in Wiktionary 'rope' translations; IDS first
    de_ch: ["Seil", "saɪl"],  // Wiktionary German 'Seil' /zaɪ̯l/ 'rope, line, cord'; first in 'rope' translations; IDS first. Swiss s- as in Wiktionary See /seː/ (Switzerland) and row sehen [ˈseːən]; diphthong as row Baum [baʊm]
    de_lu: ["Seil", "zaɪ̯l"],  // Wiktionary German 'Seil' /zaɪ̯l/ 'rope, line, cord'; first in Wiktionary 'rope' translations; IDS first (Seil; Tau; Strick; Schnur). Row style as de: Baum [baʊ̯m]
    dje: ["korfo", "korfo"],  // lexibank johanssonsoundsymbolic Zarma ROPE korfo [k o r f o].
    djr: ["wuthirri", "wut̪iri"],  // lexibank bowernpny (Djambarrpuyngu) wuthirri 'rope'; th = t̪ as in the row's gurtha
    dsb: ["powrjoz", "ˈpowrʲɔs"],  // Wiktionary Lower Sorbian powrjoz (rope) IPA; WOLD powrjoz (the rope)
    dta: ["de:s", "deːs"],  // Robbeets Altaic (lexibank robbeetsaltaic) de:s (Dagur, rope)
    dtp: ["tali", "tali"],  // ABVD Bundu Dusun (Central Dusun) (#495) tali 'rope'
    dtp_kzj: ["tahi", "tahi"],  // Smith Borneo Kadazan Kimanis tahi 'rope'; ACD Kadazan Dusun tahi 'rope'
    ee: ["ka", "ka"],  // Wiktionary entry ka (Ewe; cord, rope, string), IPA /kà/
    el: ["σχοινί", "sçiˈni"],  // en.Wiktionary Greek entry "σχοινί" + IDS ski'ni (σκοινί variant, Wiktionary [sciˈni]); IPA of σχοινί from regular spelling
    el_grc: ["σχοινίον", "skʰoi̯níon"],  // en.Wiktionary Ancient Greek entry "σχοινίον" + gloss "small rope, cord"; 5th c. BCE Attic IPA
    el_koi: ["σχοινίον", "skʰyˈnion"],  // Strong's G4979 (biblehub) NT attestation; en.Wiktionary Ancient Greek entry "σχοινίον" + 1st c. CE Egyptian-Koine IPA line (the one matching row χείρ kʰir)
    en: ["rope", "ɹəʊp"],  // Wiktionary 'rope' noun 1 (thick strings twisted together) /ɹəʊp/ (RP), /ɹoʊp/ (GA), /ɹəʉp/ (AU), /ɹɐʉp/ (NZ), /ɾop/ (Scotland), /ɾoːp/ (Wales); IDS/WOLD English rope. Accent vowel as in the row's own 
    en_aave: ["rope", "ɹoʊp"],  // Wiktionary 'rope' noun 1 (thick strings twisted together) /ɹəʊp/ (RP), /ɹoʊp/ (GA), /ɹəʉp/ (AU), /ɹɐʉp/ (NZ), /ɾop/ (Scotland), /ɾoːp/ (Wales); IDS/WOLD English rope. Accent vowel as in the row's own 
    en_app: ["rope", "ɹoʊp"],  // Wiktionary 'rope' noun 1 (thick strings twisted together) /ɹəʊp/ (RP), /ɹoʊp/ (GA), /ɹəʉp/ (AU), /ɹɐʉp/ (NZ), /ɾop/ (Scotland), /ɾoːp/ (Wales); IDS/WOLD English rope. Accent vowel as in the row's own 
    en_au: ["rope", "ɹəʉp"],  // Wiktionary 'rope' noun 1 (thick strings twisted together) /ɹəʊp/ (RP), /ɹoʊp/ (GA), /ɹəʉp/ (AU), /ɹɐʉp/ (NZ), /ɾop/ (Scotland), /ɾoːp/ (Wales); IDS/WOLD English rope. Accent vowel as in the row's own 
    en_brum: ["rope", "ɹʌʊp"],  // Wiktionary 'rope' noun 1 (thick strings twisted together) /ɹəʊp/ (RP), /ɹoʊp/ (GA), /ɹəʉp/ (AU), /ɹɐʉp/ (NZ), /ɾop/ (Scotland), /ɾoːp/ (Wales); IDS/WOLD English rope. Accent vowel as in the row's own 
    en_ca: ["rope", "ɹoʊp"],  // Wiktionary 'rope' noun 1 (thick strings twisted together) /ɹəʊp/ (RP), /ɹoʊp/ (GA), /ɹəʉp/ (AU), /ɹɐʉp/ (NZ), /ɾop/ (Scotland), /ɾoːp/ (Wales); IDS/WOLD English rope. Accent vowel as in the row's own 
    en_ck: ["rope", "ɹæʊp"],  // Wiktionary 'rope' noun 1 (thick strings twisted together) /ɹəʊp/ (RP), /ɹoʊp/ (GA), /ɹəʉp/ (AU), /ɹɐʉp/ (NZ), /ɾop/ (Scotland), /ɾoːp/ (Wales); IDS/WOLD English rope. Accent vowel as in the row's own 
    en_est: ["rope", "ɹəʊp"],  // Wiktionary 'rope' noun 1 (thick strings twisted together) /ɹəʊp/ (RP), /ɹoʊp/ (GA), /ɹəʉp/ (AU), /ɹɐʉp/ (NZ), /ɾop/ (Scotland), /ɾoːp/ (Wales); IDS/WOLD English rope. Accent vowel as in the row's own 
    en_geordie: ["rope", "ɹoːp"],  // Wiktionary 'rope' noun 1 (thick strings twisted together) /ɹəʊp/ (RP), /ɹoʊp/ (GA), /ɹəʉp/ (AU), /ɹɐʉp/ (NZ), /ɾop/ (Scotland), /ɾoːp/ (Wales); IDS/WOLD English rope. Accent vowel as in the row's own 
    en_ie: ["rope", "ɹoːp"],  // Wiktionary 'rope' noun 1 (thick strings twisted together) /ɹəʊp/ (RP), /ɹoʊp/ (GA), /ɹəʉp/ (AU), /ɹɐʉp/ (NZ), /ɾop/ (Scotland), /ɾoːp/ (Wales); IDS/WOLD English rope. Accent vowel as in the row's own 
    en_in: ["rope", "roːp"],  // Wiktionary 'rope' noun 1 (thick strings twisted together) /ɹəʊp/ (RP), /ɹoʊp/ (GA), /ɹəʉp/ (AU), /ɹɐʉp/ (NZ), /ɾop/ (Scotland), /ɾoːp/ (Wales); IDS/WOLD English rope. Accent vowel as in the row's own 
    en_jam: ["rope", "ɹoːp"],  // Wiktionary 'rope' noun 1 (thick strings twisted together) /ɹəʊp/ (RP), /ɹoʊp/ (GA), /ɹəʉp/ (AU), /ɹɐʉp/ (NZ), /ɾop/ (Scotland), /ɾoːp/ (Wales); IDS/WOLD English rope. Accent vowel as in the row's own 
    en_ke: ["rope", "ɹoːp"],  // Wiktionary 'rope' noun 1 (thick strings twisted together) /ɹəʊp/ (RP), /ɹoʊp/ (GA), /ɹəʉp/ (AU), /ɹɐʉp/ (NZ), /ɾop/ (Scotland), /ɾoːp/ (Wales); IDS/WOLD English rope. Accent vowel as in the row's own 
    en_manc: ["rope", "ɹɔʊp"],  // Wiktionary 'rope' noun 1 (thick strings twisted together) /ɹəʊp/ (RP), /ɹoʊp/ (GA), /ɹəʉp/ (AU), /ɹɐʉp/ (NZ), /ɾop/ (Scotland), /ɾoːp/ (Wales); IDS/WOLD English rope. Accent vowel as in the row's own 
    en_my: ["rope", "ɹoːp"],  // Wiktionary 'rope' noun 1 (thick strings twisted together) /ɹəʊp/ (RP), /ɹoʊp/ (GA), /ɹəʉp/ (AU), /ɹɐʉp/ (NZ), /ɾop/ (Scotland), /ɾoːp/ (Wales); IDS/WOLD English rope. Accent vowel as in the row's own 
    en_ng: ["rope", "ɹoːp"],  // Wiktionary 'rope' noun 1 (thick strings twisted together) /ɹəʊp/ (RP), /ɹoʊp/ (GA), /ɹəʉp/ (AU), /ɹɐʉp/ (NZ), /ɾop/ (Scotland), /ɾoːp/ (Wales); IDS/WOLD English rope. Accent vowel as in the row's own 
    en_ng2: ["rope", "ɹoːp"],  // Wiktionary 'rope' noun 1 (thick strings twisted together) /ɹəʊp/ (RP), /ɹoʊp/ (GA), /ɹəʉp/ (AU), /ɹɐʉp/ (NZ), /ɾop/ (Scotland), /ɾoːp/ (Wales); IDS/WOLD English rope. Accent vowel as in the row's own 
    en_nz: ["rope", "ɹɐʉp"],  // Wiktionary 'rope' noun 1 (thick strings twisted together) /ɹəʊp/ (RP), /ɹoʊp/ (GA), /ɹəʉp/ (AU), /ɹɐʉp/ (NZ), /ɾop/ (Scotland), /ɾoːp/ (Wales); IDS/WOLD English rope. Accent vowel as in the row's own 
    en_ph: ["rope", "ɹoʊp"],  // Wiktionary 'rope' noun 1 (thick strings twisted together) /ɹəʊp/ (RP), /ɹoʊp/ (GA), /ɹəʉp/ (AU), /ɹɐʉp/ (NZ), /ɾop/ (Scotland), /ɾoːp/ (Wales); IDS/WOLD English rope. Accent vowel as in the row's own 
    en_sco: ["rope", "ɹop"],  // Wiktionary 'rope' noun 1 (thick strings twisted together) /ɹəʊp/ (RP), /ɹoʊp/ (GA), /ɹəʉp/ (AU), /ɹɐʉp/ (NZ), /ɾop/ (Scotland), /ɾoːp/ (Wales); IDS/WOLD English rope. Accent vowel as in the row's own 
    en_scouse: ["rope", "ɹəʊp"],  // Wiktionary 'rope' noun 1 (thick strings twisted together) /ɹəʊp/ (RP), /ɹoʊp/ (GA), /ɹəʉp/ (AU), /ɹɐʉp/ (NZ), /ɾop/ (Scotland), /ɾoːp/ (Wales); IDS/WOLD English rope. Accent vowel as in the row's own 
    en_sg: ["rope", "ɹoːp"],  // Wiktionary 'rope' noun 1 (thick strings twisted together) /ɹəʊp/ (RP), /ɹoʊp/ (GA), /ɹəʉp/ (AU), /ɹɐʉp/ (NZ), /ɾop/ (Scotland), /ɾoːp/ (Wales); IDS/WOLD English rope. Accent vowel as in the row's own 
    en_south: ["rope", "ɹoʊp"],  // Wiktionary 'rope' noun 1 (thick strings twisted together) /ɹəʊp/ (RP), /ɹoʊp/ (GA), /ɹəʉp/ (AU), /ɹɐʉp/ (NZ), /ɾop/ (Scotland), /ɾoːp/ (Wales); IDS/WOLD English rope. Accent vowel as in the row's own 
    en_us: ["rope", "ɹoʊp"],  // Wiktionary 'rope' noun 1 (thick strings twisted together) /ɹəʊp/ (RP), /ɹoʊp/ (GA), /ɹəʉp/ (AU), /ɹɐʉp/ (NZ), /ɾop/ (Scotland), /ɾoːp/ (Wales); IDS/WOLD English rope. Accent vowel as in the row's own 
    en_wc: ["rope", "ɹəʊp"],  // Wiktionary 'rope' noun 1 (thick strings twisted together) /ɹəʊp/ (RP), /ɹoʊp/ (GA), /ɹəʉp/ (AU), /ɹɐʉp/ (NZ), /ɾop/ (Scotland), /ɾoːp/ (Wales); IDS/WOLD English rope. Accent vowel as in the row's own 
    en_wls: ["rope", "ɾoːp"],  // Wiktionary 'rope' noun 1 (thick strings twisted together) /ɹəʊp/ (RP), /ɹoʊp/ (GA), /ɹəʉp/ (AU), /ɹɐʉp/ (NZ), /ɾop/ (Scotland), /ɾoːp/ (Wales); IDS/WOLD English rope. Accent vowel as in the row's own 
    en_yk: ["rope", "ɹoːp"],  // Wiktionary 'rope' noun 1 (thick strings twisted together) /ɹəʊp/ (RP), /ɹoʊp/ (GA), /ɹəʉp/ (AU), /ɹɐʉp/ (NZ), /ɾop/ (Scotland), /ɾoːp/ (Wales); IDS/WOLD English rope. Accent vowel as in the row's own 
    en_za: ["rope", "ɹəʊp"],  // Wiktionary 'rope' noun 1 (thick strings twisted together) /ɹəʊp/ (RP), /ɹoʊp/ (GA), /ɹəʉp/ (AU), /ɹɐʉp/ (NZ), /ɾop/ (Scotland), /ɾoːp/ (Wales); IDS/WOLD English rope. Accent vowel as in the row's own 
    enm: ["rop", "rɔːp"],  // Wiktionary Middle English 'rop' /rɔːp/ 'a cord or string (rope)'; Middle English Swadesh list rop /rɔ̝ːp/, line; IDS rop first; Wiktionary 'rope' translations
    enq: ["momó", "momó"],  // lexibank abvd (Enga) momó 'rope'; lexibank transnewguineaorg (Enga) momó 'rope'
    eo: ["ŝnuro", "ˈʃnuro"],  // Wiktionary ŝnuro (Esperanto 'cord, string'; the rope translation on English rope; one word covers rope/cord)
    es: ["cuerda", "ˈkweɾða"],  // en.Wiktionary Spanish entry "cuerda" + IDS cuerda; Sabor cuerda (soga also listed)
    es_an: ["cuerda", "ˈkweɾða"],  // en.Wiktionary Spanish entry "cuerda" + IDS cuerda; Sabor cuerda (soga also listed); pan-Hispanic standard word, IPA per Wiktionary pronunciation in this row's style
    es_ar: ["cuerda", "ˈkweɾða"],  // en.Wiktionary Spanish entry "cuerda" + IDS cuerda; Sabor cuerda (soga also listed); pan-Hispanic standard word, IPA per Wiktionary pronunciation in this row's style
    es_bo: ["cuerda", "ˈkweɾða"],  // en.Wiktionary Spanish entry "cuerda" + IDS cuerda; Sabor cuerda (soga also listed); pan-Hispanic standard word, IPA per Wiktionary pronunciation in this row's style
    es_cl: ["cuerda", "ˈkweɾða"],  // en.Wiktionary Spanish entry "cuerda" + IDS cuerda; Sabor cuerda (soga also listed); pan-Hispanic standard word, IPA per Wiktionary pronunciation in this row's style
    es_co: ["cuerda", "ˈkweɾða"],  // en.Wiktionary Spanish entry "cuerda" + IDS cuerda; Sabor cuerda (soga also listed); pan-Hispanic standard word, IPA per Wiktionary pronunciation in this row's style
    es_cu: ["cuerda", "ˈkweɾða"],  // en.Wiktionary Spanish entry "cuerda" + IDS cuerda; Sabor cuerda (soga also listed); pan-Hispanic standard word, IPA per Wiktionary pronunciation in this row's style
    es_do: ["cuerda", "ˈkweɾða"],  // en.Wiktionary Spanish entry "cuerda" + IDS cuerda; Sabor cuerda (soga also listed); pan-Hispanic standard word, IPA per Wiktionary pronunciation in this row's style
    es_ec: ["cuerda", "ˈkweɾða"],  // en.Wiktionary Spanish entry "cuerda" + IDS cuerda; Sabor cuerda (soga also listed); pan-Hispanic standard word, IPA per Wiktionary pronunciation in this row's style
    es_pe: ["cuerda", "ˈkweɾða"],  // en.Wiktionary Spanish entry "cuerda" + IDS cuerda; Sabor cuerda (soga also listed); pan-Hispanic standard word, IPA per Wiktionary pronunciation in this row's style
    es_pr: ["cuerda", "ˈkweɾða"],  // en.Wiktionary Spanish entry "cuerda" + IDS cuerda; Sabor cuerda (soga also listed); pan-Hispanic standard word, IPA per Wiktionary pronunciation in this row's style
    es_py: ["cuerda", "ˈkweɾða"],  // en.Wiktionary Spanish entry "cuerda" + IDS cuerda; Sabor cuerda (soga also listed); pan-Hispanic standard word, IPA per Wiktionary pronunciation in this row's style
    es_uy: ["cuerda", "ˈkweɾða"],  // en.Wiktionary Spanish entry "cuerda" + IDS cuerda; Sabor cuerda (soga also listed); pan-Hispanic standard word, IPA per Wiktionary pronunciation in this row's style
    et: ["köis", "ˈkøis"],  // Wiktionary entry köis (rope); IDS köis (rope, cord)
    eu: ["soka", "s̺oka"],  // Wiktionary soka (Basque 'rope'); IDS ṣoka 'rope, cord'; IPA in row style (s = s̺)
    fa: ["طناب", "tæˈnɒːb"],  // Wiktionary طناب (rope) Iran [t̪ʰæ.nɒ́ːb̥]; IDS tænɑb (first)
    fi: ["köysi", "ˈkøysi"],  // Wiktionary entry köysi (rope: thick, strong string); IDS köüsi (rope)
    fj: ["dali", "ndali"],  // Wiktionary entry dali 'rope, cord, string'; ABVD Fijian (Bau) (#11) dali
    fr: ["corde", "kɔʁd"],  // en.Wiktionary French entry "corde" + IDS corde
    fr_af: ["corde", "kɔʁd"],  // en.Wiktionary French entry "corde" + IDS corde; standard French word
    fr_be: ["corde", "kɔʁd"],  // en.Wiktionary French entry "corde" + IDS corde; standard French word
    fr_ch: ["corde", "kɔʁd"],  // en.Wiktionary French entry "corde" + IDS corde; standard French word
    fr_ci: ["corde", "kɔʁd"],  // en.Wiktionary French entry "corde" + IDS corde; standard French word
    fr_cm: ["corde", "kɔʁd"],  // en.Wiktionary French entry "corde" + IDS corde; standard French word
    fr_ht: ["corde", "kɔʁd"],  // en.Wiktionary French entry "corde" + IDS corde; standard French word
    fr_lu: ["corde", "kɔʁd"],  // en.Wiktionary French entry "corde" + IDS corde; standard French word
    fr_qc: ["corde", "kɔʁd"],  // en.Wiktionary French entry "corde" + IDS corde; standard French word
    fr_sn: ["corde", "kɔʁd"],  // en.Wiktionary French entry "corde" + IDS corde; standard French word
    fro: ["corde", "ˈkɔrdə"],  // en.Wiktionary Old French entry "corde" + IPA from spelling as row arbre ˈarbrə
    fy: ["tou", "tɔu̯"],  // Wiktionary West Frisian 'tou' /tɔu̯/ 'rope'; West Frisian Swadesh list rope = tou
    gan: ["绳子", "sɨn˦˥ tsɿ"],  // lexibank liusinitic (Liu et al. 2007) Nanchang 繩子 sɨn45 tsɿ0; lexibank beidasinitic (Beijing Univ. Hanyu fangyan cihui) Nanchang 繩子; en.wiktionary Module:dialect synonyms/zh/繩子 (Nanchang 繩子, 索子 — 繩子 f
    gay: ["tali", "tali"],  // ABVD Gayo (#6) tali 'rope'
    gl: ["corda", "ˈkɔɾða"],  // en.Wiktionary Galician entry "corda" + [ˈkɔɾ.ð̞ɐ] in row style
    gmh: ["seil", "sei̯l"],  // Middle High German Swadesh list rope = seil; IDS seil first. Diphthong as row stein [stei̯n]
    gor: ["buwatulo", "buwaˈtulo"],  // ABVD Gorontalo (#12) buwatulo 'rope'; DiACL Gorontalo buwatulo
    grt: ["dori", "dori"],  // lexibank sagartst Garo_Garo dori (the rope)
    guc: ["jiiku", "hiːku"],  // en.Wiktionary Wayuu entry "jiiku" (rope) + hubercolumbian Wayuu ROPE híiku; j=h as row ajapü→ahapɨ
    ha: ["igiya", "íɡíjàː"],  // en.wiktionary igiya (Hausa noun: rope, string; igiyā̀); WOLD ígíyàa (the rope); IDS igiya
    hak_cn: ["索", "sɔk˩"],  // lexibank beidasinitic (Beijing Univ. Hanyu fangyan cihui) Meixian 索 sɔk21; lexibank liusinitic (Liu et al. 2007) Meixian 索 sok1; en.wiktionary Module:dialect synonyms/zh/繩子 (Meixian 索仔, 索嫲, 索); en.wik
    hak_hl: ["索仔", "sok˥ ə˥˥"],  // en.wiktionary Module:dialect synonyms/zh/繩子 (Hsinchu (Zhudong, Hailu) 索仔); en.wiktionary 索仔 zh-pron (Hailu /sok⁵⁻² ə⁵⁵/, citation tones)
    hak_tw: ["索仔", "sok˨ e˧˩"],  // en.wiktionary Module:dialect synonyms/zh/繩子 (Miaoli 索仔); en.wiktionary 索仔 zh-pron (Sixian /sok̚² e³¹/)
    haw: ["kaula", "kaula"],  // Wiktionary entry kaula 'rope, cord, string'; ABVD; IDS; WOLD kaula 'the rope'
    hbo: ["חבל", "ˈħɛːvɛl"],  // en.wiktionary חבל (Hebrew noun: rope; Tiberian Hebrew /ˈħɛbɛl/ [ˈħɛːvɛl])
    hch: ["kaunári", "kaunari"],  // lexibank utoaztecan (Huichol) kaunári 'rope'
    he: ["חבל", "ˈχevel"],  // en.wiktionary חבל (Hebrew Etym.1 noun: rope; Modern Hebrew IPA /ˈχe.vel/)
    hi: ["रस्सी", "ɾəsːiː"],  // Wiktionary entry रस्सी (rope, cord); IPA from Wiktionary Urdu رسی /ɾəsː.iː/ (same word)
    hmn: ["hlua", "l̥ua˧"],  // English Wiktionary White Hmong "hlua" n. rope, /l̥uə̯˧/ (ua written as batch-10 luag lua˧˩); WOLD hlua (the rope); ABVD hlua 5.
    hot: ["yak", "jak"],  // ABVD Hote (Misim dialect) (#1392) yak 'rope' (Muzzey dictionary)
    hr: ["uže", "ûʒe"],  // Wiktionary Serbo-Croatian uže/уже (rope, cord) /ûʒe/
    hsn: ["绳子", "sən˩˧ tsɿ"],  // lexibank beidasinitic (Beijing Univ. Hanyu fangyan cihui) & lexibank liusinitic (Liu et al. 2007) Changsha 繩子 sən13 tsɿ0; en.wiktionary Module:dialect synonyms/zh/繩子 (Changsha 繩子, 索子 — 繩子 first)
    hts: ["tacce", "taŋ͜ǀ̃ˀe"],  // English Wiktionary entry tacce (Hadza noun, masc. 'rope, belt, strap'; IPA /taŋ͜ǀ̃ˀe/); lexibank johanssonsoundsymbolic Hadza ROPE t̪aᵑǀʔeja (same root).
    hu: ["kötél", "ˈkøteːl"],  // Wiktionary entry kötél (rope); IDS kötél (rope, cord)
    hy: ["պարան", "pɑˈɾɑn"],  // Wiktionary Armenian պարան (rope) Eastern IPA; IDS pˀaran (first, Eastern)
    iba: ["tali", "tali"],  // ABVD Iban (#28) tali 'rope'; ACD Iban tali 'rope, cord'
    ibg: ["lubig", "lubiɡ"],  // ABVD Ibanag (#279) lubig 'rope'
    id: ["tali", "ˈtali"],  // Wiktionary entry tali (rope, thick strong string); ABVD; WOLD tali 'the rope'
    ilo: ["tali", "taˈli"],  // ABVD Ilokano (#288) tali; ACD Ilokano talí 'rope, cable, cord'; DiACL talí
    io: ["kordo", "ˈkordo"],  // Wiktionary kordo (Ido 'rope, cord, line, string', IPA /ˈkordo/)
    is: ["reipi", "ˈreiːpɪ"],  // Wiktionary Icelandic 'reipi' 'rope'; Icelandic Swadesh list reipi /ˈreipɪ/; Wiktionary 'rope' translations
    it: ["corda", "ˈkɔrda"],  // en.Wiktionary Italian entry "corda" + IDS corda; long stressed open vowel as in row
    ium: ["hlaang", "ɬaːŋ˧"],  // English Wiktionary Iu Mien "hlaang" n. rope, cord, string (no IPA); chenhmongmien Mien ɬaːŋ³³; ABVD Mien (Jiangdi) ɬa:ŋ33. Unmarked tone written ˧ as the row's wuom.
    ivv: ["pinospos", "pinospos"],  // ABVD Ivatan, Basco Dialect (#427) pinospos 'rope'
    ja: ["縄 / 綱", "nawa / tsɯna"],  // en.wiktionary 縄 (なわ 'a rope') and 綱 (つな 'rope'); WOLD gives both nawa and tsuna for ROPE; ABVD Tokyo tsuna, Kyoto nawa; 精選版 日本国語大辞典 (kotobank.jp) 縄: '太いものは綱' — both everyday, so A / B
    ja_edo: ["縄", "nawa"],  // 精選版 日本国語大辞典 (kotobank.jp) なわ【縄】①(イ) 説経節・さんせう太夫 (1640頃) 'かけたるなわ'
    ja_hak: ["縄 / 綱", "nawa / tsɯna"],  // robbeetsaltaic (lexibank) Fukuoka rope = nawa and tsuna (both listed); spelling as en.wiktionary 縄/綱
    ja_heian: ["縄 / 綱", "naɸa / tuna"],  // 精選版 日本国語大辞典 (kotobank.jp) なわ（なは）【縄】① 石山寺本瑜伽師地論平安初期点 (850頃) 索(ナハ); つな【綱】① 枕草子 (10C終) 御つな; en.wiktionary 縄 hhira なは
    ja_kg: ["縄 / 綱", "nawa / tsɯna"],  // robbeetsaltaic (lexibank) Kagoshima rope = nawa and tsuna (both listed); spelling as en.wiktionary 縄/綱
    ja_kyo: ["縄", "nawa"],  // ABVD 'Japanese (Kyoto)' rope = nawa; spelling as en.wiktionary 縄 (なわ)
    ja_oki: ["綱", "tɕina"],  // en.wiktionary 綱, Okinawan section (kun ちな, 'rope'; also page ちな: Okinawan 綱 'rope'); robbeetsaltaic (lexibank) Okinawa Shuri rope = cina
    jam: ["ruop", "ɹuop"],  // Wiktionary Jamaican Creole Swadesh list rope = ruop; IDS (Limonese) rʊɔp. IPA from Cassidy–LePage spelling as row: stuon [stuon], rien [ɹien]
    jbo: ["skori", "ˈskori"],  // jbovlaste skori: 'x1 is cord/cable/rope/line/twine/cordage'
    jio: ["tɯi", "tɯi˥"],  // ABVD (lexibank/abvd) Jiamao tɯi1 (rope); Jiamao (Lingshui) tɯi51. Tone 1 = ˥ as the row's maŋ1; the row writes the surface without the tone number.
    jiu: ["a33phi35", "a˧˧pʰi˧˥"],  // lexibank suntb Jinuo a³³phi³⁵ rope
    jra: ["tơ̆lơi", "tələj"],  // ABVD Jarai (#744) tơ̆lơi 'rope'; ACD Jarai teley 'rope, string'
    jup: ["tɨ́t", "tɨ́t"],  // WOLD Hup ROPE tɨ́t + huntergatherer Hup tɨ́t (cord, vine)
    jv: ["tali", "tali"],  // Wiktionary entry ꦠꦭꦶ 'rope' (romanization tali); ABVD (#20) tali; DiACL tali
    ka: ["თოკი", "tʰokʼi"],  // en.wiktionary თოკი (Georgian noun: rope, cord); johanssonsoundsymbolic tʼokhi (ROPE)
    kac: ["sumri", "sum˧ʒi˧"],  // lexibank marrisonnaga Jingpho sum◦ri rope; suntb Jingpho sum³³ʒi³³ rope
    kbd: ["кӏапсэ", "tʃʼaːpsa"],  // en.wiktionary кӏапсэ (East Circassian noun: rope; IPA Standard Kabardian [t͡ʃʼaːpsa])
    kek: ["kʼaam", "kʼaːm"],  // WOLD Q'eqchi' ROPE k’aam + johanssonsoundsymbolic kʼaam
    khg: ["ཐག་པ", "tʰa˥˥pa˥˧"],  // lexibank suntb Khams:Dege tha⁵⁵pa⁵³ (rope), sagartst Batang thɑ⁵⁵pa⁵³; spelling from Wiktionary entry ཐག་པ (rope)
    ki: ["mũkanda", "mokanda"],  // en.Wiktionary Kikuyu entry "mũkanda" (rope; /mòkàⁿdá/), tones dropped
    kjg: ["cməʔ", "cməʔ"],  // Nagaraja et al. Khasian/Palaungic (lexibank/nagarajakhasian) Khmu cməʔ (rope); Sidwell Vietic (lexibank/sidwellvietic) Khmu Cuang cməʔ (rope/cord).
    kjj: ["инкӏ", "inkʼ"],  // IDS инкІ (Khinalug, rope, cord)
    kk: ["арқан", "ɑrˈqɑn"],  // Wiktionary entry арқан (rope), IPA /ɑrˈqɑn/; ABVD ɑrqɑn
    km: ["ខ្សែ", "kʰsae"],  // English Wiktionary Khmer "ខ្សែ" n. line, rope, string, cord, wire, /kʰsae/; rope table ខ្សែ (also ពួរ "rope, cable"); ABVD Khmer ksae (rope); IDS Surin Khmer ksɛ:.
    kmc: ["lam33", "lam˧˧"],  // ABVD (lexibank/abvd) Dong, Southern lam33 (rope); IDS Southern Kam lam.33 (rope, cord).
    ko: ["밧줄", "pat̚t͈ɕul"],  // en.wiktionary 밧줄 ('rope'); Johansson soundsymbolic patʔʃul ROPE
    ko_mid: ["·줄", "tsul"],  // en.wiktionary 줄 Ety.2 ('string, rope'): from Middle Korean 줄〮 cwúl, 석보상절; robbeetsaltaic (lexibank) (Late) Middle Korean cwul 'rope'
    kpf: ["tâk", "tɐk"],  // lexibank mcelhanonhuon (Komba) tâk 'rope'; lexibank transnewguineaorg tâk 'rope'
    kpj: ["reroti", "reroti"],  // IDS (lexibank ids) Karajá ROPE reroti; lɔɨsana (?) (second form queried by the source)
    kpv: ["гез", "ɡez"],  // Wiktionary entry гез (rope); IDS gez
    kr: ["je", "dʒe"],  // WOLD (lexibank wold, Kanuri, Central Kanuri, Yerwa) 'the rope' jê [dʒ e]; lexibank johanssonsoundsymbolic Kanuri ROPE je̞. Tone dropped per row habit.
    ktz: ["tau", "tau"],  // lexibank johanssonsoundsymbolic Ju'hoan ROPE tau [t a u]. No tone given by the source.
    ky: ["аркан", "arˈqan"],  // Wiktionary entry аркан (rope); ABVD arqan
    la: ["fūnis", "ˈfuːnis"],  // en.Wiktionary Latin entry "fūnis" + IDS fūnis (first; restis also); Classical IPA in row style
    lb: ["Seel", "zeːl"],  // Wiktionary Luxembourgish 'Seel' /zeːl/ 'rope, cord'; Wiktionary 'rope' translations
    lbe: ["хьхьа", "xːa"],  // IDS хьхьа (Lak, rope, cord)
    lez: ["еб", "eb"],  // IDS еб (эб), мерез (Lezgian, rope, cord; first item); DiACL eb (ROPE); en.wiktionary еб (Lezgi noun: rope)
    lkt: ["wíkȟaŋ", "wíkˣã"],  // en.Wiktionary Lakota entry "wíkȟaŋ" (rope); kȟ→kˣ as row tȟ/pȟ→tˣ/pˣ; johanssonsoundsymbolic ROPE wikxã same word
    lmo: ["corda", "ˈkɔrda"],  // en.Wiktionary Lombard entry "corda"
    lo: ["ເຊືອກ", "sɯːə̯k˥˨"],  // English Wiktionary Lao "ເຊືອກ" n. rope; string; cord; thread, Vientiane [sɯːə̯k̚˥˨]; ABVD Lao sɨ̑aːk / sɯək⁵ (rope).
    loz: ["muhala", "muhala"],  // lexibank sawkatokaleya Lozi muhala "rope"
    lt: ["virvė", "ˈvʲɪrʲvʲeː"],  // en.Wiktionary Lithuanian entry "virvė" + IDS vir̃vė; Wiktionary [²ˈʋʲɪrʲˑʋʲeː] in row style (v, no tone/half-length)
    lus: ["hrui", "r̥ui"],  // lexibank marrisonnaga Lushai hrui rope; sagartst Mizo_Lushai r̥ui (the rope)
    mas: ["olgosoi", "olɠosoi"],  // Payne & Ole-Kotikash, Maa (Maasai) Dictionary online, pages.uoregon.edu/maasai/Maa Lexicon ol-gosôî n. 'Rope'; lexibank johanssonsoundsymbolic Maasai ROPE olɠosoi (IPA). Hyphen and tones dropped as in
    max: ["tali", "tali"],  // ABVD Ternate (Pasar-Lingua franca) (#652) tali 'rope'
    mbc: ["eʔseusa", "eʔseusa"],  // IDS (lexibank ids) Macushi ROPE eʔseusa
    mch: ["aʼto", "aʔto"],  // en.Wiktionary Ye'kwana entry "a'to" (rope, twine, string; IPA [aʔto]) + IDS De'kwana ROPE āʔto
    mdf: ["пикс", "piks"],  // Wiktionary entry пикс (Moksha: rope)
    mg: ["tady", "ˈtadi"],  // Wiktionary entry tady 'rope, string'; ABVD Merina (#92) tády; WOLD tàdy 'the rope'
    mhy: ["tadi", "tadi"],  // ABVD Ma'anyan (#215) tadi 'rope'; ACD tadi; DiACL tadi
    mi: ["taura", "tauɾa"],  // Wiktionary entry taura 'rope'; ABVD (#85) taura; IDS taura
    min: ["tali", "tali"],  // ABVD Minangkabau (#172) tali 'rope'
    mk: ["јаже", "ˈjaʒɛ"],  // Wiktionary јаже (rope) IPA
    mkz: ["tali", "tali"],  // lexibank abvd (Makasae) tali 'rope'
    mlm: ["luk7", "luk˥˥"],  // ABVD (lexibank/abvd) Mulam (Siba) luk7 (rope); IDS Mulam luk.7 (rope, cord); Mulam (Dongmen) has voiceless l̥uk7. Tone 7 = ˥˥ as the row's hɣop7.
    mni: ["ꯊꯧꯔꯤ", "tʰəwɾi"],  // Wiktionary entry ꯊꯧꯔꯤ (rope), IPA [tʰɐwɾi]; lexibank marrisonnaga Manipuri thouri rope
    moc: ["laɲik", "laɲik"],  // IDS (lexibank ids) Mocoví ROPE l-aɲik
    mpj: ["mirrilyi", "miriʎi"],  // lexibank bowernpny (Martu Wangka) mirrilyi 'rope'
    mra: ["tar", "tar"],  // IDS (lexibank/ids) Mlabri tar (rope, cord).
    mrw: ["tali", "tali"],  // Wiktionary entry tali 'rope'; ABVD (#86); ACD tali 'rope, cord, string, twine'
    ms: ["tali", "ˈtali"],  // Wiktionary entry tali (rope); ABVD Melayu (#468) tali; ACD Malay tali 'rope; cord'
    mt: ["ħabel", "ˈħabɛl"],  // en.wiktionary ħabel (Maltese noun: rope; IPA /ˈħa.bɛl/)
    mui: ["tali", "tali"],  // ABVD Palembang Malay (#655) tali 'rope' (Palembang = Musi variety)
    my: ["ကြိုး", "tɕó"],  // Wiktionary entry ကြိုး Etym.2 (rope, string, cord); IPA {{my-IPA}} (tie bar dropped); lexibank suntb WB kro³, sagartst Rangoon tɕo⁵⁵
    myv: ["пикс", "piks"],  // Wiktionary entry пикс (rope); IDS piks (rope, cord)
    na: ["dorop", "dorop"],  // ABVD Nauru (#97) dorop 'rope' (noted as English loan)
    nan: ["索仔", "soʔ˧˨ a˥˧"],  // en.wiktionary Module:dialect synonyms/zh/繩子 (Taiwan points Kaohsiung/Yilan/Taichung/Tainan/Lukang 索仔); en.wiktionary 索仔 zh-pron (Taipei /so(ʔ)³²⁻⁴⁴ a⁵³/, citation tones kept)
    nan_ph: ["索", "soʔ˥"],  // en.wiktionary Module:dialect synonyms/zh/繩子 (Philippine-MN (Manila) 索); en.wiktionary 索 zh-pron (vernacular soh, Philippines /soʔ⁵/)
    nan_te: ["索", "soʔ˨"],  // en.wiktionary Module:dialect synonyms/zh/繩子 (Chaozhou 索); lexibank beidasinitic (Beijing Univ. Hanyu fangyan cihui) Chaozhou 索; en.wiktionary 索 zh-pron (Teochew /soʔ²/)
    nan_xm: ["索仔", "soʔ˧˨ a˥˧"],  // lexibank liusinitic (Liu et al. 2007) Xiamen 索仔 soʔ32 a53; lexibank beidasinitic (Beijing Univ. Hanyu fangyan cihui) Xiamen 索仔; en.wiktionary Module:dialect synonyms/zh/繩子 (Xiamen 索仔, 索 — 索仔 first); e
    nch: ["mekatl", "ˈmekatɬ"],  // Wiktionary mekatl (Central Huasteca Nahuatl, 'rope')
    nci: ["mecatl", "ˈmekatɬ"],  // Wiktionary mecatl (Classical Nahuatl, 'cord, rope'; IPA /ˈmekat͡ɬ/); lexibank utoaztecan mekaa-tl 'rope'
    nd: ["intambo", "intambo"],  // Wiktionary entry intambo (Northern Ndebele; rope) via kaikki.org dump
    nds: ["Reep", "reːp"],  // Wiktionary Low German 'Reep' 'rope'. IPA from regular spelling as row: Steen [steːn], Snee [sneː]
    nhe: ["mecatl", "ˈmekatɬ"],  // Wiktionary mecatl (Eastern Huasteca Nahuatl, 'rope, cord')
    nia: ["tali", "tali"],  // ABVD Nias (#104) tali 'rope'; ACD Nias tali 'rope, cord, string'
    nij: ["tali", "tali"],  // ABVD Dayak Ngaju (#154) tali 'rope'
    niu: ["toua", "toua"],  // ABVD Niue (#247) toua 'rope, cord'
    njo: ["lisü", "lisə"],  // lexibank marrisonnaga Ao Chungli lisü rope
    nl: ["touw", "tɑu̯"],  // Wiktionary Dutch 'touw' /tɑu̯/ 'rope' (first sense); Swadesh list touw tɔuw; IDS touw first; WOLD touw
    nl_be: ["touw", "tɔuw"],  // Wiktionary Dutch 'touw' /tɑu̯/ 'rope'; Dutch Swadesh list touw [tɔuw]; IDS/WOLD touw. Written as row zout [zɔut], sneeuw [sneːw]
    nso: ["mogala", "moɣala"],  // Wiktionary entry mogala (Northern Sotho; rope)
    nuf: ["bə̃ɹ35lə̃ɹ35", "bə̃ɹ˧˥lə̃ɹ˧˥"],  // lexibank suntb Nusu (Bijiang) bə̃ɹ³⁵lə̃ɹ³⁵ rope
    nv: ["tłʼóół", "tɬʼóːɬ"],  // Wiktionary tłʼóół (Navajo, 'rope, cord, twine, string'; IPA /t͡ɬʼóːɬ/)
    ny: ["chingwe", "tʃiŋɡwe"],  // sawkatokaleya Chewa ROPE chingwe [tʃʰ i ŋ gʷ e]
    nys: ["madji", "madʒi"],  // lexibank bowernpny (Nyungar) madji 'rope'; dj = dʒ as in the row's bidjar
    nzm: ["heria", "heria"],  // lexibank marrisonnaga Zeme heria rope
    och: ["繩", "*Cə-m.rəŋ"],  // lexibank sagartst Old Chinese 'the rope'; ABVD Old Chinese rope; en.wiktionary 繩 zh-pron (Baxter–Sagart /*Cə-m.rəŋ/)
    oj: ["biiminakwaan", "biːminakwaːn"],  // Wiktionary biiminakwaan (Ojibwe, 'rope')
    ojp: ["奈波", "napa"],  // 精選版 日本国語大辞典 (kotobank.jp) なわ（なは）【縄】①(イ): 万葉集 20・4429 '奈波(ナハ)絶つ駒'; robbeetsaltaic (lexibank) Old Japanese napa; en.wiktionary 縄 < *napa
    om: ["funyoo", "fuɲoː"],  // en.wiktionary funyoo (Oromo noun: rope; IPA /ˈfʊɲóː/)
    or: ["ଦଉଡ଼ି", "dɔuɽi"],  // Wiktionary entry ଦଉଡ଼ି (rope)
    ota: ["ایپ", "ip"],  // Wiktionary entry ایپ (tr. ip; string, cord, rope)
    p_jpn: ["*tuna", "tuna"],  // Wiktionary Reconstruction:Proto-Japonic/tuna ('rope')
    p_ryu: ["*tuna", "tuna"],  // Wiktionary Reconstruction:Proto-Ryukyuan/tuna ('rope')
    pa: ["ਰੱਸੀ", "ɾəsːiː"],  // Wiktionary entry ਰੱਸੀ (rope, string, cord), IPA /ɾəs.iː/ (gemination written as row does for ੱ)
    pam: ["lubid", "ˈlubid"],  // ABVD Kapampangan (#33) lúbid 'rope'; ACD Kapampangan lúbid 'rope'
    pao: ["tɨkappu", "tɨkapːu"],  // utoaztecan Northern Paiute ROPE tɨkappu; double consonant → ː as row punni→punːi
    pap: ["kabuya", "kabuja"],  // en.Wiktionary Papiamentu entry "kabuya" + IPA from phonemic orthography, row style (no stress)
    paus: ["*CaliS", "CaliS"],  // lexibank acd *CaliS 'rope, cord, twine, string' (PAN); lexibank abvd Proto-Austronesian *CaliS 'rope'
    pdc: ["Schtrick", "ʃtrɪk"],  // Wiktionary Pennsylvania German 'Schtrick' 'rope'. IPA from spelling as row: Schtee [ʃteː], Fisch [fɪʃ]
    peh: ["desuŋ", "desuŋ"],  // ABVD Bao'an 保安语 desuŋ (rope)
    piu: ["ruupa", "ɻuːpa"],  // lexibank bowernpny (Pintupi-Luritja) ruupa 'rope' (loan)
    pjt: ["ruupa", "ˈɻuːpa"],  // lexibank bowernpny (Pitjantjatjara) ruupa 'rope' (loan)
    plg: ["laɲik", "laɲik"],  // IDS (lexibank ids) Pilagá ROPE l-aɲik
    pll: ["vər", "vər"],  // Nagaraja et al. Khasian/Palaungic (lexibank/nagarajakhasian) Palaung vər (rope).
    pon: ["sahl", "saːl"],  // ABVD Ponapean (#179) sahl 'rope'; ACD Pohnpeian sahl 'rope, cord, line, string'; DiACL sāl
    ppl: ["mekat", "ˈmekat"],  // lexibank utoaztecan (Pipil) meka-t 'rope' (morpheme hyphen removed)
    prs: ["طناب", "tanɑːb"],  // Wiktionary Persian طناب (rope), Dari formal IPA [t̪ʰä.nɑ́ːb]
    ps: ["پړی", "ˈpəɽai"],  // Wiktionary Pashto پړی (rope, cord, string) /ˈpəɽai/
    psem: ["*ḥabl-", "ħabl"],  // Wiktionary Reconstruction:Proto-Semitic/ḥabl- ('rope'); Arabic حبل page
    pt: ["corda", "ˈkɔɾdɐ"],  // en.Wiktionary Portuguese entry "corda" + IDS/ABVD corda; IPA = Wiktionary Portugal
    pt_ao: ["corda", "ˈkɔɾdɐ"],  // en.Wiktionary Portuguese entry "corda" + IDS/ABVD corda; IPA = Wiktionary Portugal
    pt_br: ["corda", "ˈkɔʁdɐ"],  // en.Wiktionary Portuguese entry "corda" + IDS/ABVD corda; IPA = Wiktionary Brazil
    pt_cv: ["corda", "ˈkɔɾdɐ"],  // en.Wiktionary Portuguese entry "corda" + IDS/ABVD corda; IPA = Wiktionary Portugal
    pt_mo: ["corda", "ˈkɔɾðɐ"],  // en.Wiktionary Portuguese entry "corda" + IDS/ABVD corda; IPA = Wiktionary Portugal (phonetic [ˈla.ɣu]/[ˈkɔɾ.ðɐ] as row uses ɣ/β)
    pt_mz: ["corda", "ˈkɔɾdɐ"],  // en.Wiktionary Portuguese entry "corda" + IDS/ABVD corda; IPA = Wiktionary Portugal
    pzh: ["saris", "saɾis"],  // ABVD Pazih LTs (Auran) (#760) saris 'rope'; ACD Pazeh saris 'rope, cord, string'
    qu: ["waska", "ˈwaska"],  // Wiktionary waska (Quechua, noun 'rope, whip, cable, cord'); lexibank huntergatherer (Ayacucho) waska 'rope/string'; WOLD Imbabura waska 'the rope'
    quy: ["waska", "waska"],  // crossandean Ayacucho ROPE waska + en.Wiktionary Quechua entry "waska" (rope, whip, cable, cord) + huntergatherer Ayacuchano waska
    quz: ["waskha", "ˈwaskʰa"],  // crossandean Cuzco ROPE waskha + en.Wiktionary Quechua entry "waska" (rope, whip, cable, cord; lists waskha as the Cusco form) / entry "waskha"
    rad: ["klei", "klej"],  // ABVD Rhade (#741) klei 'rope'; ACD Rhade kley
    rap: ["taura", "tauɾa"],  // Wiktionary entry taura 'rope'; ABVD (#264); IDS taura; DiACL taura
    rar: ["taura", "tauɾa"],  // ABVD Rarotongan (#58) taura 'rope, cord'
    rm: ["suga", "ˈsuɡa"],  // en.Wiktionary Romansh entry "suga" + Rumantsch Grischun; IPA from spelling
    rmy: ["šelo", "ʃelo"],  // IDS Romani 'rope, cord' šelo; DiACL Lovara ROPE šelo, Kelderash šelo/šêlo
    ro: ["frânghie", "frɨnˈɡie"],  // en.Wiktionary Romanian entry "frânghie" + IDS frînghie (first), WOLD frânghie; funie also listed
    rsk: ["штранґ", "ʃtraŋk"],  // Wiktionary Pannonian Rusyn штранґ (rope, cord) IPA
    ru: ["верёвка", "vʲɪˈrʲɵfkə"],  // Wiktionary верёвка (rope, line) IPA; IDS verëvka (first)
    rup: ["funi", "ˈfuni"],  // en.Wiktionary Aromanian entry "funi" + IPA from spelling
    rut: ["ухур", "uχur"],  // IDS ухур (Rutul, rope, cord)
    sa: ["रज्जुः", "ɾɐddʑuh"],  // Wiktionary Sanskrit रज्जु (a rope, cord), nom. sg.; IDS rajju (first)
    sa_edu: ["रज्जुः", "ɾɐddʑuh"],  // Wiktionary Sanskrit रज्जु (a rope, cord), nom. sg.; IDS rajju
    sad: ["ku", "ku"],  // lexibank johanssonsoundsymbolic Sandawe ROPE ku [k u].
    sah: ["быа", "bɯa"],  // Wiktionary entry быа (rope, belt, cord); Savelyev Turkic/Robbeets Altaic (lexibank robbeetsaltaic) bïa 'rope'
    sas: ["tali", "tali"],  // ABVD Sasak (#185) tali; ACD Sasak tali 'rope'
    sat: ["ᱵᱟᱵᱮᱨ", "baber"],  // English Wiktionary Santali "ᱵᱟᱵᱮᱨ" (baber) n. rope (via kaikki Santali dump); ABVD Santali baber (rope). No IPA on the page; the Ol Chiki spelling is read as the row's ᱵᱮᱥ bes.
    scn: ["corda", "ˈkɔrda"],  // en.Wiktionary Sicilian entry "corda"
    sd: ["رسو", "rəso"],  // Wiktionary entry رسو (thick rope), tr. raso
    sg: ["kamba", "kamba"],  // Wiktionary entry kamba (Sango; rope)
    shn: ["ၸိူၵ်ႈ", "tɕɤk˧˨"],  // English Wiktionary Shan "ၸိူၵ်ႈ" n. rope, /t͡ɕɤk̚˧˧˨/ (˧˧˨ written ˧˨ as the row's တူၼ်ႈ ton˧˨); ABVD Shan tsɤk3; IDS cə:k.4.
    shu: ["حبل", "habil"],  // en.wiktionary حبل, Chadian Arabic section (noun: rope; tr habil)
    shx: ["li11", "li˩˩"],  // ABVD (lexibank/abvd) She (Haifeng) li11 (rope). (She (Lianhua) nji5/nui5 and chenhmongmien She ni³³ are other varieties.)
    si: ["කඹය", "kaᵐbəjə"],  // Wiktionary entry කඹය (rope, cable), IPA [kaᵐbəjə]
    sm: ["maea", "maea"],  // ABVD Samoan (#118) maea 'rope'; DiACL maea
    so: ["xarig", "ħariɡ"],  // en.wiktionary xarig (Somali noun: rope)
    sq: ["litar", "liˈtaɾ"],  // Wiktionary Albanian litar (rope) /liˈtaɾ/
    sr: ["уже", "ûʒe"],  // Wiktionary Serbo-Croatian uže/уже (rope, cord) /ûʒe/
    srm: ["tatái", "tatái"],  // WOLD Saramaccan 'tatái' [t a t á i] 'the rope'. Row writes surface = IPA
    ssf: ["qlhiw", "qɬiw"],  // ABVD Thao B96 (#241) qlhiw 'rope'
    ssw: ["intsambo", "intsambo"],  // Wiktionary entry intsambo (Swazi; rope, string) via kaikki.org Swazi dump
    stq: ["Roop", "roːp"],  // Wiktionary Saterland Frisian 'Roop' /ˈroːp/ 'rope, cord'; Wiktionary 'rope' translations
    su: ["tali", "tali"],  // Wiktionary entry tali 'rope'; ABVD (#284); DiACL tali
    sv: ["rep", "reːp"],  // Wiktionary Swedish 'rep' /ˈreːp/ 'rope'; Swedish Swadesh list rope = rep; Wiktionary 'rope' translations; IDS rep first
    sw: ["kamba", "ˈkamba"],  // en.Wiktionary Swahili entry "kamba" (Etym. 1: rope, cord, string) + WOLD/johanssonsoundsymbolic ROPE kamba
    swi: ["laak7", "laːk˥˥"],  // ABVD (lexibank/abvd) Sui laak7 (rope); IDS Sui la:k.7 (rope, cord). Tone 7 = ˥˥ as the row's n̥ak7.
    sxn: ["tali", "tali"],  // ABVD Sangir (#183) tali 'rope'
    syc: ["ܚܒܠܐ", "ħaβlaː"],  // en.wiktionary ܚܒܠܐ (Classical Syriac noun: rope, cord; IPA [ħavlɑ], tr ḥaḇlā)
    szy: ["kaos", "kaos"],  // ABVD Sakizaya (#801) kaos 'rope'
    ta: ["கயிறு", "kajirɯ"],  // Wiktionary entry கயிறு (rope, cord, string…); Johansson kajiɾu
    tao: ["ovid", "ovid"],  // ABVD Yami (#254) ovid 'rope'; ACD Yami ovid 'rope, string'
    tar: ["wíila", "wiila"],  // utoaztecan Tarahumara ROPE wíila; accent dropped in IPA as row baʼwí→baʔwi
    te: ["తాడు", "t̪aːɖu"],  // Wiktionary entry తాడు (rope, cord, string)
    tet: ["tali", "tali"],  // Wiktionary entry tali 'rope'; ACD Tetun tali 'rope, cord, string'
    tg: ["арғамчин", "arɣamˈtʃin"],  // Wiktionary Tajik арғамчин (rope) /arɣamˈt͡ʃin/
    th: ["เชือก", "tɕʰɯa̯k˥˩"],  // English Wiktionary Thai "เชือก" n. rope; string; cord; thread, /t͡ɕʰɯa̯k̚˥˩/; WOLD chʉ̂ak (the rope); ABVD chɯək3; IDS chɨak.3.
    tkr: ["туӏ", "tuˤ"],  // IDS туІ (Tsakhur, rope, cord)
    tl: ["lubid / tali", "ˈlubid / ˈtaliʔ"],  // Wiktionary entry lubid 'rope' and tali (talì) 'rope; string'; ABVD #277 gives both lubid and táliq, #408 lubid; DiACL lūbid
    tlh: ["tlhegh", "tɬɛɣ"],  // boQwI' data (klingon-assistant-data): tlhegh n. 'line, rope'
    tn: ["mogala", "moχala"],  // en.Wiktionary Tswana entry "mogala" (rope)
    to: ["maea", "maea"],  // ABVD Tongan (#136) maea 'rope'; DiACL maea; IDS lists maea
    tob: ["laɲik", "laɲik"],  // IDS (lexibank ids) Toba ROPE l-aɲik
    toi: ["ingoye", "iŋɡoje"],  // Wiktionary entry ingoye (Tonga (Zambia); rope)
    tpi: ["rop", "rop"],  // Wiktionary Tok Pisin 'rop' 'string; vine' (one everyday word for rope/string); Tok Pisin Swadesh list rope = rop, lain. Row writes surface = IPA
    tpy: ["sauken", "sauken"],  // IDS (lexibank ids) Trumai ROPE (ha) sauken = huntergatherer
    tr: ["ip", "ip"],  // Wiktionary entry ip (string, rope-type cordage) IPA /ip/; Johansson sound-symbolic ROPE ɪp; Robbeets Altaic (lexibank robbeetsaltaic) ip 'rope'
    trn: ["ikoropi", "ikoɾopi"],  // lexibank IDS (Trinitario) ikoropi 'rope, cord'
    trv: ["snuyuk", "snujuk"],  // ABVD Seediq L04 (Truku) (#823) snuyuk 'rope'
    ts: ["ntambu", "ntambu"],  // en.Wiktionary Tsonga entry "ntambu" (cl. 9/10, rope)
    tsg: ["lubid", "lubid"],  // ABVD Tausug, Jolo Dialect (#452) lubid 'rope'; ACD Tausug lubid
    ttj: ["omuguha", "omuɡuha"],  // Wiktionary entry omuguha (Tooro; rope, cord), IPA /omuɡúha/
    tue: ["pũũgʉ̃dʉpo", "pũũɡɨ̃dɨˈpo"],  // IDS (lexibank ids) Tuyuca ROPE pũũ-gɨ̃-dɨ'po; johansson pũũgɨ̃dɨpo; hubercolumbian pũũdɨpó (short variant); ' → ˈ as row oko/oˈko
    tvl: ["maea", "maea"],  // ABVD Tuvalu (#163) maea 'rope'; ABVD Nanumea (#753) maea
    ty: ["taura", "tauɾa"],  // Wiktionary entry taura 'rope'; ABVD (#173, #1636); DiACL taura
    tzo: ["laso", "laso"],  // WOLD Zinacantán Tzotzil laso 'the rope' (marked clearly borrowed, from Spanish lazo)
    udi: ["каьндуьр", "kændyr"],  // IDS каьндуьр (Udi, rope, cord)
    umb: ["ukolo", "ukolo"],  // Wiktionary entry ukolo (Umbundu; rope)
    ur: ["رسی", "ɾəsːiː"],  // Wiktionary entry رسی (rope; cord), IPA /ɾəsː.iː/
    vi: ["dây", "zəj˧"],  // English Wiktionary "dây" n. rope; cord; wire; string, Hà Nội [zəj˧˧]; WOLD dây (the rope); ABVD dây (rope).
    vi_c: ["dây", "jəj˥"],  // English Wiktionary "dây" rope; cord, Huế [jəj˧˧]; ngang ˥.
    vi_nom: ["𦀊", "zəj˧"],  // English Wiktionary "dây" headword Nôm (𦀊, 絏) — first listed.
    vi_s: ["dây", "jəj˧"],  // English Wiktionary "dây" rope; cord, Saigon [jəj˧˧].
    wbp: ["jirripirdi", "ɟiripiɽi"],  // lexibank bowernpny (Warlpiri) jirripirdi 'rope'; rd = ɽ as in the row's jarda
    wbt: ["mirrlyi", "mirʎi"],  // lexibank bowernpny (Warnman) mirrlyi 'rope'; ly = ʎ as in the row's kalyu
    wmt: ["juntu", "ˈɟuntu"],  // lexibank huntergatherer (Walmajarri) juntu 'rope/string'; lexibank bowernpny (Southern Walmajarri) juntu 'rope'
    wo: ["buum", "buːm"],  // en.Wiktionary Wolof entry "buum" (rope, cord)
    wuu: ["绳", "zəŋ˨˧"],  // en.wiktionary Module:dialect synonyms/zh/繩子 (Shanghai 繩, 繩子 — 繩 first); en.wiktionary 繩 'Dialectal data' table (Phonetic Database of Modern Chinese Dialects; Shanghai zəŋ23)
    wuu_sz: ["绳", "zən˩˧"],  // en.wiktionary Module:dialect synonyms/zh/繩子 (Suzhou 繩); lexibank liusinitic (Liu et al. 2007) Suzhou 繩 zən13; en.wiktionary 繩 'Dialectal data' table (Phonetic Database of Modern Chinese Dialects; Suzh
    wuu_wz: ["绳", "zeŋ˧˩"],  // en.wiktionary Module:dialect synonyms/zh/繩子 (Wenzhou 繩); lexibank beidasinitic (Beijing Univ. Hanyu fangyan cihui) & lexibank liusinitic (Liu et al. 2007) Wenzhou 繩; en.wiktionary 繩 'Dialectal data' t
    xct: ["ཐག་པ", "tʰakpa"],  // Wiktionary entry ཐག་པ (rope; Old Tibetan *tʰak.pa); lexibank sagartst tʰag+pa, suntb thag pa
    xct_litpr: ["ཐག་པ", "tʰakpa"],  // Wiktionary entry ཐག་པ (rope); Lhasa reading /tʰa(k̚)ˀ.pa/ from {{bo-IPA}}, written like the row's ལག་པ lakpa
    xh: ["intambo", "intaːmbo"],  // en.Wiktionary Xhosa entry "intambo" (rope, cord; IPA [íⁿtaːᵐb̥o̤]), tones dropped
    yap: ["tael", "taːl"],  // ABVD Yapese (#77) tael 'rope'; ACD Yapese tael 'rope; string'
    yi: ["שטריק", "ʃtrɪk"],  // Wiktionary Yiddish שטריק 'rope, cord'; Yiddish Swadesh list rope = shtrik, shnur; Wiktionary 'rope' translations. IPA from YIVO spelling as row: ר = r, י = ɪ
    yo: ["okùn", "okũ̀"],  // en.Wiktionary Yoruba entry "okun", Etym. 4 okùn: string, rope
    yue: ["繩", "sɪŋ˨˩"],  // lexibank beidasinitic (Beijing Univ. Hanyu fangyan cihui) & lexibank liusinitic (Liu et al. 2007) Guangzhou 繩; en.wiktionary Module:dialect synonyms/zh/繩子 (Guangzhou 繩, 索 — 繩 first); en.wiktionary 繩 z
    za: ["cag", "ɕaːk˧"],  // English Wiktionary Zhuang "cag" n. rope; string; cord (Sawndip 𰫦 …), /ɕaːk˧/ (via kaikki Zhuang dump); ABVD Zhuang (Wuming) ɕa:k8; rope table cag.
    zh: ["绳子", "ʂəŋ˧˥ tsɨ"],  // lexibank beidasinitic (Beijing Univ. Hanyu fangyan cihui) Beijing 繩子 ʂəŋ35 tsɿ0; en.wiktionary Module:dialect synonyms/zh/繩子 (Beijing 繩子; Taiwan 繩子); en.wiktionary 繩子 zh-pron (Standard shéngzi); WOLD 
    zh_cd: ["绳子", "suən˨˩ tsɿ˥˧"],  // lexibank liusinitic (Liu et al. 2007) Chengdu 繩子 suən21-55 tsɿ53 (citation tones); lexibank beidasinitic (Beijing Univ. Hanyu fangyan cihui) Chengdu 繩子 suən tsɿ53; en.wiktionary Module:dialect synonym
    zh_db: ["绳子", "ʂəŋ˨˦ tsɿ"],  // lexibank liusinitic (Liu et al. 2007) Harbin 繩子 ʂəŋ24 tsɿ0; en.wiktionary Module:dialect synonyms/zh/繩子 (Harbin 繩子)
    zh_hf: ["绳", "ʂən˥˥"],  // lexibank beidasinitic (Beijing Univ. Hanyu fangyan cihui) Hefei 繩 ʂən55; en.wiktionary Module:dialect synonyms/zh/繩子 (Hefei 繩, 繩子 — 繩 first)
    zh_jn: ["绳子", "ʂəŋ˦˨ tsɿ"],  // lexibank beidasinitic (Beijing Univ. Hanyu fangyan cihui) Jinan 繩子 ʂəŋ42 tsɿ0; lexibank liusinitic (Liu et al. 2007) Jinan 繩子; en.wiktionary Module:dialect synonyms/zh/繩子 (Jinan 繩子)
    zh_km: ["索子", "suo˧˩ tsɿ˥˧"],  // lexibank beidasinitic (Beijing Univ. Hanyu fangyan cihui) Kunming 索子 suo31 tsɿ53
    zh_nj: ["绳子", "ʂə̃˨˦ tsɿ"],  // en.wiktionary Module:dialect synonyms/zh/繩子 (Nanjing 繩子); lexibank liusinitic (Liu et al. 2007) Nanjing 繩子; en.wiktionary 繩子 zh-pron (Nanjing /ʂə̃²⁴⁻¹¹ t͡sɹ̩/)
    zh_sc: ["绳子", "suən˨˩ tsɹ̩˥˧"],  // lexibank liusinitic (Liu et al. 2007) Chengdu 繩子 suən21-55 tsɿ53 (citation tones); lexibank beidasinitic (Beijing Univ. Hanyu fangyan cihui) Chengdu 繩子 suən tsɿ53; en.wiktionary Module:dialect synonym
    zh_tw: ["繩子", "ʂəŋ˧˥ tsɨ"],  // lexibank beidasinitic (Beijing Univ. Hanyu fangyan cihui) Beijing 繩子 ʂəŋ35 tsɿ0; en.wiktionary Module:dialect synonyms/zh/繩子 (Beijing 繩子; Taiwan 繩子); en.wiktionary 繩子 zh-pron (Standard shéngzi); WOLD 
    zh_xa: ["绳子", "ʂəŋ˨˦ tsɿ"],  // lexibank beidasinitic (Beijing Univ. Hanyu fangyan cihui) Xi'an 繩子 ʂəŋ24 tsɿ0; en.wiktionary Module:dialect synonyms/zh/繩子 (Xi'an 繩子); Liu has bare 繩
    zu: ["intambo", "intambo"],  // en.Wiktionary Zulu entry "intambo" (rope, cord; string, thread)
  }
};
