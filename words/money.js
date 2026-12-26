/**
 * Money — what you pay with, and what each language thinks it is made of.
 * 
 * PARTIAL WORD (🧪). Some languages still call money by its metal: French argent,
 * Welsh arian and Irish airgead are 'silver', Hebrew כסף too, Thai เงิน and Lao
 * ເງິນ also, and Japanese 金 is 'gold, metal'. Others use the name of one coin:
 * Spanish dinero and Italian denaro from the Roman dēnārius, Turkish para, Persian
 * پول, Hindi पैसा and Swahili pesa, Danish penge from the penny, Polish pieniądze,
 * Chinese 钱. English money itself comes from Monēta, the Roman goddess whose
 * temple housed the mint. German Geld is 'payment'. Others are older still: Finnish
 * raha goes back to a word for a squirrel skin, Samoan tupe and Tongan paʻanga
 * were toys. Chains from Wiktionary. Routes:
 *   silver  a word for silver or gold (argent, כסף, เงิน)
 *   coin    the name of a coin or the mint (dinero, para, पैसा, money)
 *   pay     a word for payment (Geld, geld)
 *   other   another image (raha, tupe)
 *   plain   a word of its own
 */
WORDS.money = {
  partial: true,
  emoji: "💰",
  label: {
    en: "Money",
    ja: "お金",
    ko: "돈",
    zh: "钱",
    yue: "錢",
    vi: "Tiền",
    th: "เงิน",
    id: "Uang",
    hi: "पैसा",
    de: "Geld",
    fr: "Argent",
    it: "Denaro",
    es: "Dinero",
    es_eu: "Dinero",
    es_mx: "Dinero",
    pt: "Dinheiro",
    pt_eu: "Dinheiro",
    pt_br: "Dinheiro",
    ru: "Деньги",
    uk: "Гроші",
    ar: "نقود",
    he: "כסף",
    sw: "Pesa",
  },
  definition: {
    en: "Money — what people pay with. Many languages still name it after a metal: French argent and Hebrew כסף are 'silver', Japanese 金 is 'gold'. Others use the name of a single coin, like dinero from the Roman denarius, or Hindi पैसा. German Geld means payment, and English money goes back to the Roman mint.",
    ja: "お金 — 支払いに使うもの。今も金属の名で呼ぶ言語は多く、フランス語 argent とヘブライ語 כסף は「銀」、日本語の 金 は「金属」である。ローマのデナリウスに由来する dinero やヒンディー語 पैसा のように硬貨の名を使う言語もある。ドイツ語 Geld は「支払い」の意で、英語 money はローマの造幣所にさかのぼる。",
    ko: "돈 — 값을 치르는 데 쓰는 것. 지금도 금속 이름으로 부르는 언어가 많아서, 프랑스어 argent과 히브리어 כסף는 ‘은’, 일본어 金은 ‘금’이다. 로마의 데나리우스에서 온 dinero나 힌디어 पैसा처럼 동전 이름을 쓰는 언어도 있다. 독일어 Geld는 ‘지불’이고, 영어 money는 로마의 조폐소로 거슬러 올라간다.",
    zh: "钱——人们用来支付的东西。许多语言至今用金属来称呼它：法语 argent 和希伯来语 כסף 意为“银”，日语 金 意为“金”。另一些语言用某种钱币的名字，比如源自罗马第纳留斯的 dinero，或印地语 पैसा。德语 Geld 意为“支付”，英语 money 则可追溯到罗马的铸币所。",
    yue: "錢——人哋用嚟畀錢嘅嘢。好多語言到今日都用金屬嚟叫佢：法文 argent 同希伯來文 כסף 解「銀」，日文 金 解「金」。另一啲語言用某種錢幣嘅名，例如源自羅馬第納留斯嘅 dinero，或者印地文 पैसा。德文 Geld 解「支付」，英文 money 就可以追溯到羅馬嘅鑄幣所。",
    vi: "Tiền — thứ người ta dùng để trả. Nhiều ngôn ngữ vẫn gọi nó theo tên kim loại: argent của tiếng Pháp và כסף của tiếng Do Thái nghĩa là “bạc”, 金 của tiếng Nhật là “vàng”. Có tiếng dùng tên một đồng tiền, như dinero từ đồng denarius của La Mã, hay पैसा của tiếng Hindi. Geld của tiếng Đức nghĩa là sự chi trả, còn money của tiếng Anh bắt nguồn từ xưởng đúc tiền La Mã.",
    th: "เงิน — สิ่งที่คนใช้จ่าย หลายภาษายังเรียกตามชื่อโลหะ เช่น argent ในภาษาฝรั่งเศสและ כסף ในภาษาฮีบรูแปลว่า “เงิน (โลหะ)” 金 ในภาษาญี่ปุ่นแปลว่า “ทอง” บางภาษาใช้ชื่อเหรียญ เช่น dinero จากเหรียญเดนาริอุสของโรมัน หรือ पैसा ในภาษาฮินดี Geld ในภาษาเยอรมันแปลว่าการชำระ ส่วน money ในภาษาอังกฤษย้อนไปถึงโรงกษาปณ์ของโรมัน",
    id: "Uang — alat untuk membayar. Banyak bahasa masih menamainya menurut logam: argent dalam bahasa Prancis dan כסף dalam bahasa Ibrani berarti “perak”, 金 dalam bahasa Jepang berarti “emas”. Bahasa lain memakai nama satu mata uang logam, seperti dinero dari denarius Romawi, atau पैसा dalam bahasa Hindi. Geld dalam bahasa Jerman berarti pembayaran, dan money dalam bahasa Inggris berasal dari percetakan uang Romawi.",
    hi: "पैसा — जिससे लोग भुगतान करते हैं। कई भाषाएँ अब भी इसे धातु के नाम से पुकारती हैं: फ़्रांसीसी argent और हिब्रू כסף का अर्थ ‘चाँदी’ है, जापानी 金 का ‘सोना’। दूसरी भाषाएँ किसी सिक्के का नाम लेती हैं, जैसे रोमन देनारियस से dinero, या हिंदी पैसा। जर्मन Geld का अर्थ भुगतान है, और अंग्रेज़ी money रोमन टकसाल तक जाता है।",
    de: "Geld — das, womit man bezahlt. Viele Sprachen benennen es noch nach einem Metall: französisch argent und hebräisch כסף heißen „Silber“, japanisch 金 „Gold“. Andere nehmen den Namen einer Münze, wie dinero vom römischen Denar oder Hindi पैसा. Deutsch Geld bedeutet Zahlung, und englisch money führt zurück zur römischen Münzstätte.",
    fr: "Argent — ce avec quoi on paie. Beaucoup de langues le nomment encore d'après un métal : le français argent et l'hébreu כסף désignent le métal, et le japonais 金 désigne l'or. D'autres prennent le nom d'une pièce, comme dinero, du denier romain, ou le hindi पैसा. L'allemand Geld veut dire paiement, et l'anglais money remonte à l'atelier monétaire de Rome.",
    it: "Denaro — ciò con cui si paga. Molte lingue lo chiamano ancora come un metallo: il francese argent e l'ebraico כסף sono «argento», il giapponese 金 è «oro». Altre usano il nome di una moneta, come denaro dal denario romano, o l'hindi पैसा. Il tedesco Geld vuol dire pagamento, e l'inglese money risale alla zecca romana.",
    es: "Dinero — aquello con lo que se paga. Muchas lenguas aún lo llaman como un metal: el francés argent y el hebreo כסף son «plata», el japonés 金 es «oro». Otras usan el nombre de una moneda, como dinero, del denario romano, o el hindi पैसा. El alemán Geld significa pago, y el inglés money se remonta a la ceca romana.",
    es_eu: "Dinero — aquello con lo que se paga. Muchas lenguas aún lo llaman como un metal: el francés argent y el hebreo כסף son «plata», el japonés 金 es «oro». Otras usan el nombre de una moneda, como dinero, del denario romano, o el hindi पैसा. El alemán Geld significa pago, y el inglés money se remonta a la ceca romana.",
    es_mx: "Dinero — aquello con lo que se paga. Muchas lenguas aún lo llaman como un metal: el francés argent y el hebreo כסף son «plata», el japonés 金 es «oro». Otras usan el nombre de una moneda, como dinero, del denario romano, o el hindi पैसा. El alemán Geld significa pago, y el inglés money se remonta a la ceca romana.",
    pt: "Dinheiro — aquilo com que se paga. Muitas línguas ainda o chamam por um metal: o francês argent e o hebraico כסף são “prata”, o japonês 金 é “ouro”. Outras usam o nome de uma moeda, como dinheiro, do denário romano, ou o hindi पैसा. O alemão Geld significa pagamento, e o inglês money remonta à casa da moeda romana.",
    pt_eu: "Dinheiro — aquilo com que se paga. Muitas línguas ainda o chamam por um metal: o francês argent e o hebraico כסף são “prata”, o japonês 金 é “ouro”. Outras usam o nome de uma moeda, como dinheiro, do denário romano, ou o hindi पैसा. O alemão Geld significa pagamento, e o inglês money remonta à casa da moeda romana.",
    pt_br: "Dinheiro — aquilo com que se paga. Muitas línguas ainda o chamam por um metal: o francês argent e o hebraico כסף são “prata”, o japonês 金 é “ouro”. Outras usam o nome de uma moeda, como dinheiro, do denário romano, ou o hindi पैसा. O alemão Geld significa pagamento, e o inglês money remonta à casa da moeda romana.",
    ru: "Деньги — то, чем платят. Многие языки до сих пор называют их по металлу: французское argent и ивритское כסף значат «серебро», японское 金 — «золото». Другие берут название монеты, как dinero от римского денария или хинди पैसा. Немецкое Geld значит «плата», а английское money восходит к римскому монетному двору.",
    uk: "Гроші — те, чим платять. Багато мов досі називають їх за металом: французьке argent та івритське כסף означають «срібло», японське 金 — «золото». Інші беруть назву монети, як dinero від римського денарія чи гінді पैसा. Німецьке Geld означає «плата», а англійське money сягає римського монетного двору.",
    ar: "النقود — ما يدفع به الناس. ما زالت لغات كثيرة تسميها باسم معدن: فالفرنسية argent والعبرية כסף تعنيان «الفضة»، واليابانية 金 تعني «الذهب». وتستعمل لغات أخرى اسم عملة واحدة، مثل dinero من الدينار الروماني، أو الهندية पैसा. والألمانية Geld تعني الدفع، والإنجليزية money ترجع إلى دار سك النقود الرومانية.",
    he: "כסף — מה שמשלמים בו. שפות רבות עדיין קוראות לו על שם מתכת: argent הצרפתית ו-כסף העברית הן המתכת כסף, 金 היפנית היא ״זהב״. אחרות משתמשות בשם של מטבע, כמו dinero מהדינר הרומי, או पैसा בהינדי. Geld הגרמנית פירושה תשלום, ו-money האנגלית חוזרת למטבעה הרומית.",
    sw: "Pesa — kitu cha kulipia. Lugha nyingi bado huiita kwa jina la madini: argent ya Kifaransa na כסף ya Kiebrania ni “fedha”, 金 ya Kijapani ni “dhahabu”. Nyingine hutumia jina la sarafu, kama dinero kutoka denari ya Kirumi, au पैसा ya Kihindi. Geld ya Kijerumani ni malipo, na money ya Kiingereza inarudi kwenye kiwanda cha sarafu cha Roma.",
  },
  family: {
    enf: "plain",
    abs: "coin",
    agx: "coin",
    bdk: "coin",
    tab: "coin",
    tk: "coin",
    kjj: "coin",
    tkr: "coin",
    am: "plain",
    ti: "plain",
    ani: "silver",
    aqc: "silver",
    rut: "coin",
    huz: "plain",
    udi: "coin",
    ay: "silver",
    qu: "silver",
    ban: "coin",
    bew: "coin",
    bin: "plain",
    ch: "other",
    ceb: "coin",
    war: "coin",
    chr: "plain",
    cic: "plain",
    cjs: "coin",
    crh: "coin",
    crs: "coin",
    fo: "coin",
    gcr: "silver",
    gv: "silver",
    haw: "coin",
    ia: "coin",
    ig: "plain",
    inh: "coin",
    kab: "coin",
    kek: "coin",
    kjh: "coin",
    krc: "coin",
    kum: "coin",
    lg: "coin",
    lld: "coin",
    mg: "plain",
    nog: "coin",
    om: "plain",
    pap: "coin",
    pcm: "coin",
    rcf: "silver",
    rm: "coin",
    rmy: "plain",
    rom: "plain",
    ruq: "coin",
    rw: "coin",
    shn: "silver",
    si: "plain",
    so: "plain",
    sq: "coin",
    tum: "coin",
    ur: "coin",
    vec: "coin",
    vep: "other",
    wo: "silver",
    yo: "plain",
    zza: "coin",
    ja: "silver",
    ko: "plain",
    ko_jeju: "plain",
    lo: "silver",
    th: "silver",
    km: "silver",
    hi: "coin",
    kk: "coin",
    zh: "coin",
    yue: "coin",
    vi: "coin",
    ne: "coin",
    bn: "coin",
    fa: "coin",
    he: "silver",
    pl: "coin",
    ru: "coin",
    uk: "coin",
    be: "coin",
    sl: "coin",
    hr: "coin",
    mn: "silver",
    lv: "plain",
    ltg: "plain",
    bg: "coin",
    de: "pay",
    fr: "silver",
    dz: "silver",
    ak: "silver",
    alt: "coin",
    as: "coin",
    ace: "coin",
    iba: "coin",
    su: "coin",
    tet: "plain",
    mi: "coin",
    nso: "coin",
    st: "pay",
    nd: "mal",
    sn: "mal",
    chk: "coin",
    pot: "silver",
    oj: "silver",
    lkt: "silver",
    ckb: "coin",
    kbd: "plain",
    pau: "plain",
    szy: "plain",
    ckv: "plain",
    ami: "plain",
    tao: "plain",
    dtp: "plain",
    blt: "silver",
    kl: "plain",
    iu: "plain",
    srn: "coin",
    pjt: "coin",
    kok: "coin",
    ab: "plain",
    af: "pay",
    ar: "coin",
    an: "coin",
    hy: "plain",
    ast: "coin",
    av: "silver",
    az: "coin",
    bqi: "coin",
    bal: "silver",
    ba: "coin",
    eu: "coin",
    br: "silver",
    my: "coin",
    rue: "coin",
    ca: "coin",
    ce: "coin",
    ny: "coin",
    cv: "coin",
    kw: "silver",
    cs: "coin",
    da: "coin",
    dv: "coin",
    nl: "pay",
    myv: "coin",
    eo: "coin",
    et: "other",
    fj: "other",
    fi: "other",
    gag: "coin",
    gl: "coin",
    ka: "coin",
    el: "plain",
    ht: "silver",
    ha: "plain",
    hu: "coin",
    is: "other",
    io: "other",
    id: "plain",
    ga: "silver",
    it: "coin",
    xal: "silver",
    kn: "coin",
    krl: "other",
    kg: "plain",
    ky: "coin",
    lez: "coin",
    ln: "plain",
    lt: "coin",
    liv: "other",
    lb: "pay",
    mk: "coin",
    ms: "plain",
    ml: "coin",
    mt: "coin",
    mr: "coin",
    mfe: "silver",
    mdf: "coin",
    nv: "coin",
    nap: "coin",
    niv: "plain",
    or: "coin",
    os: "coin",
    ps: "coin",
    pis: "coin",
    pt: "coin",
    pa: "coin",
    ro: "coin",
    sm: "other",
    sat: "other",
    gd: "silver",
    scn: "coin",
    sk: "coin",
    es: "coin",
    sw: "coin",
    sv: "coin",
    tl: "coin",
    tg: "coin",
    ta: "coin",
    tt: "coin",
    te: "plain",
    tpi: "coin",
    tr: "coin",
    tyv: "coin",
    aoz: "plain",
    udm: "other",
    ug: "coin",
    uz: "coin",
    vo: "coin",
    cy: "silver",
    sah: "other",
    yi: "pay",
    zu: "mal",
    fkv: "other",
    olo: "coin",
    sma: "other",
    smj: "other",
    se: "other",
    smn: "other",
    sms: "plain",
    sjd: "plain",
    mrj: "coin",
    mhr: "coin",
    kpv: "other",
    koi: "coin",
    kca: "plain",
    mns: "plain",
    sel: "plain",
    yrk: "plain",
    nio: "plain",
    ku: "coin",
    hyw: "plain",
    aln: "coin",
    no: "coin",
    nn: "coin",
    en: "coin",
    bxr: "silver",
    evn: "plain",
    gld: "plain",
    ket: "coin",
    ykg: "plain",
    itl: "plain",
    ckt: "plain",
    ess: "coin",
    bsk: "coin",
    ady: "coin",
    ddo: "plain",
    lbe: "silver",
    dar: "silver",
    dsb: "coin",
    es_cr: "coin",
    es_hn: "coin",
    es_ni: "coin",
    es_sv: "coin",
    fr_lu: "silver",
    fr_cm: "silver",
    de_lu: "pay",
    en_ng2: "coin",
    es_bo: "coin",
    es_py: "coin",
    es_pa: "coin",
    en_my: "coin",
    en_wls: "coin",
    en_jam: "coin",
    en_ng: "coin",
    en_ph: "coin",
    en_ke: "coin",
    fr_sn: "silver",
    fr_ci: "silver",
    fr_ht: "silver",
    pt_mz: "coin",
    nl_be: "pay",
    en_us: "coin",
    en_ca: "coin",
    en_za: "coin",
    de_ch: "pay",
    pt_ao: "coin",
    ca_va: "coin",
    es_mx: "coin",
    prs: "coin",
    en_aave: "coin",
    en_au: "coin",
    de_at: "pay",
    gsw: "pay",
    wae: "pay",
    ksh: "pay",
    en_app: "coin",
    en_in: "coin",
    en_sco: "coin",
    en_yk: "coin",
    en_ck: "coin",
    en_geordie: "coin",
    en_brum: "coin",
    en_manc: "coin",
    en_wc: "coin",
    en_est: "coin",
    en_sg: "coin",
    fr_af: "silver",
    es_co: "coin",
    es_cl: "coin",
    es_ar: "coin",
    es_cu: "coin",
    es_pe: "coin",
    es_an: "coin",
    ext: "coin",
    gsw_w: "pay",
    dtp_kzj: "plain",
    es_pr: "coin",
    es_do: "coin",
    es_gt: "coin",
    es_ec: "coin",
    es_uy: "coin",
    es_ve: "coin",
    la: "other",
    ota: "coin",
    mnc: "plain",
    khb: "silver",
    got: "coin",
    lad: "coin",
    jv: "coin",
    cjy: "coin",
    lep: "silver",
    bo: "silver",
    cu: "coin",
    fy: "pay",
    ang: "other",
    cdo: "coin",
    enm: "coin",
    pcc: "silver",
    gan: "coin",
    tyz: "silver",
    sce: "plain",
    za: "coin",
    wuu: "coin",
    yai: "coin",
    sga: "silver",
    hsn: "coin",
    mnp: "coin",
    aer: "other",
    ain: "plain",
    yap: "plain",
    to: "other",
    arc: "silver",
    wuu_sz: "coin",
    wuu_nb: "coin",
    wuu_jh: "coin",
    bar: "pay",
    cro: "coin",
    ee: "other",
    mh: "coin",
    new: "plain",
    osp: "coin",
    osx: "other",
    pdt: "pay",
    ssf: "plain",
    tn: "mal",
    wym: "pay",
    syc: "silver",
    pdc: "pay",
    slr: "other",
    lzz: "coin",
    afb: "coin",
    aa: "silver",
    uga: "silver",
    csb: "coin",
    co: "coin",
    rmt: "coin",
    hns: "plain",
    crn: "coin",
    fro: "coin",
    stq: "pay",
    grt: "coin",
    ium: "plain",
    aii: "silver",
    xh: "mal",
    lij: "coin",
    ofs: "pay",
    tsg: "silver",
    yur: "plain",
    vot: "other",
    pwn: "plain",
    tar: "unknown",
    blc: "coin",
    kky: "other",
    tzo: "silver",
    szl: "coin",
    ks: "coin",
    moh: "other",
    urh: "plain",
    ve: "pay",
    myp: "other",
    hsb: "coin",
    rif: "coin",
    sd: "coin",
    xkz: "plain",
    txg: "plain",
    ilo: "coin",
    tru: "plain",
    osc: "plain",
    rgn: "coin",
    ttj: "other",
    ii: "plain",
    guc: "plain",
    cho: "coin",
    shi: "coin",
    akk: "silver",
    mch: "silver",
    cay: "plain",
    dng: "coin",
    mez: "silver",
    tiw: "coin",
    kpy: "plain",
    rki: "coin",
    iru: "coin",
    acw: "coin",
    li: "coin",
    ki: "coin",
    mui: "coin",
    mnw: "plain",
    ko_kp: "plain",
    ko_bus: "plain",
    ko_yb: "plain",
    en_south: "coin",
    en_ie: "coin",
    fr_qc: "silver",
    fr_be: "silver",
    fr_ch: "silver",
    ko_hg: "plain",
    ko_jl: "plain",
    lij_t: "coin",
    sr: "coin",
    bs: "coin",
    en_nz: "coin",
    en_scouse: "coin",
    pt_br: "coin",
    pt_cv: "coin",
    pt_mo: "coin",
    ja_osa: "silver",
    ja_hak: "silver",
    ja_kyo: "silver",
    ja_hir: "silver",
    ja_kg: "silver",
    ja_sd: "silver",
    zh_tw: "coin",
    zh_db: "coin",
    vi_c: "coin",
    vi_s: "coin",
    ar_eg: "coin",
    ar_gulf: "coin",
    ar_sa: "coin",
    ar_iq: "coin",
    ar_ma: "coin",
    ar_tn: "coin",
    ar_jo: "coin",
    ar_ps: "coin",
    ar_lev: "coin",
    ar_sy: "coin",
    ar_lb: "coin",
    ar_sd: "coin",
    el_koi: "silver",
    la_late: "other",
    egy_dem: "silver",
    vi_mid: "coin",
    mn_cn: "coin",
    adx: "silver",
    khg: "silver",
    mjg: "plain",
    mvf: "plain",
    peh: "silver",
    ybe: "plain",
    ahk: "silver",
    atb: "silver",
    blr: "plain",
    bru: "silver",
    duu: "silver",
    ers: "plain",
    hmn: "silver",
    hni: "silver",
    jiu: "silver",
    kdt: "silver",
    kjg: "silver",
    kmc: "coin",
    kxm: "silver",
    lhu: "silver",
    lic: "coin",
    lis: "silver",
    mlm: "other",
    mra: "coin",
    mtq: "coin",
    nuf: "silver",
    nxq: "plain",
    prk: "silver",
    th_isan: "silver",
    tji: "coin",
    wbm: "silver",
    yiz: "plain",
    agt: "silver",
    bik: "coin",
    bjn: "coin",
    bts: "coin",
    cbk: "coin",
    cia: "coin",
    gor: "coin",
    hil: "coin",
    ivv: "coin",
    mad: "coin",
    mak: "coin",
    min: "coin",
    mrw: "silver",
    pam: "other",
    pyu: "plain",
    pzh: "plain",
    sda: "coin",
    trv: "plain",
    acn: "silver",
    bgq: "coin",
    gu: "coin",
    kac: "silver",
    kgg: "other",
    kha: "coin",
    lif: "plain",
    mwr: "coin",
    nag: "coin",
    njo: "plain",
    nmf: "coin",
    nzm: "coin",
    rkt: "coin",
    syl: "coin",
    tdh: "plain",
    thr: "coin",
    twm: "silver",
    el_grc: "silver",
    el_kath: "plain",
    xib: "plain",
    cnh: "coin",
    hne: "coin",
    ksw: "plain",
    lus: "coin",
    nia: "coin",
    ar_qur: "mal",
    cop: "silver",
    egy: "silver",
    hbo: "silver",
    he_mis: "coin",
    oar: "silver",
    sux: "silver",
    xpu: "silver",
    hy_grab: "silver",
    sog: "coin",
    txb: "coin",
    eve: "silver",
    ja_oki: "coin",
    jam: "coin",
    kim: "silver",
    koy: "coin",
    orh: "plain",
    h_tagalog: "other",
    h_vedic: "other",
    obr: "silver",
    pi: "coin",
    sa: "other",
    sa_edu: "other",
    sukh: "silver",
    xct: "silver",
    xct_litpr: "silver",
    abq: "coin",
    doi: "coin",
    kaa: "coin",
    khv: "plain",
    pnb: "coin",
    skr: "coin",
    sva: "coin",
    och: "coin",
    vi_han: "coin",
    vi_nom: "coin",
    xqa: "coin",
    zh_tang: "coin",
    zh_wenyan_edu: "coin",
    zh_yuan: "coin",
    ja_chu: "coin",
    ja_edo: "silver",
    ja_heian: "coin",
    ja_kanbun: "coin",
    ko_em: "plain",
    ko_mid: "plain",
    azb: "coin",
    kry: "coin",
    qxq: "coin",
    tig: "mal",
    de_lut: "pay",
    en_em: "coin",
    gmh: "pay",
    goh: "coin",
    non: "other",
    bm: "plain",
    dje: "plain",
    ff: "silver",
    mlq: "plain",
    ses: "plain",
    siz: "coin",
    ttq: "silver",
    tzm: "coin",
    es_sgl: "coin",
    fr_class: "silver",
    it_dan: "coin",
    mga: "silver",
    ohu: "coin",
    dag: "coin",
    deg: "plain",
    dnj: "silver",
    dyu: "plain",
    ekp: "plain",
    fon: "plain",
    ibb: "plain",
    izz: "plain",
    kbp: "plain",
    kpe: "plain",
    kri: "coin",
    maw: "coin",
    spp: "plain",
    sus: "plain",
    tem: "plain",
    tiv: "plain",
    chb: "silver",
    nci: "coin",
    qwc: "silver",
    p_hmx: "coin",
    bem: "coin",
    bum: "coin",
    dbq: "plain",
    kam: "coin",
    kde: "coin",
    kmb: "plain",
    kr: "plain",
    lue: "plain",
    lun: "mal",
    luo: "coin",
    mas: "coin",
    sg: "plain",
    sid: "plain",
    tll: "coin",
    her: "plain",
    kqn: "mal",
    loz: "coin",
    nbl: "mal",
    ndc: "mal",
    seh: "plain",
    ssw: "mal",
    swb: "plain",
    toi: "mal",
    ts: "mal",
    umb: "plain",
    vmw: "plain",
    yao: "plain",
    fra_jer: "coin",
    frr: "pay",
    fur: "coin",
    lmo: "coin",
    nrf: "coin",
    oc: "silver",
    pms: "coin",
    acf: "silver",
    djk: "coin",
    srm: "coin",
    fit: "other",
    ie: "coin",
    prg: "coin",
    sco: "silver",
    vro: "other",
    agu: "plain",
    bzj: "coin",
    chf: "silver",
    ctu: "silver",
    hch: "coin",
    itz: "silver",
    mam: "plain",
    ngu: "coin",
    nhe: "coin",
    nhw: "coin",
    nhx: "coin",
    poh: "coin",
    toc: "coin",
    tsz: "coin",
    tzh: "silver",
    yua: "silver",
    zap: "plain",
    abe: "coin",
    chy: "other",
    cr: "silver",
    hai: "silver",
    mic: "silver",
    tlh: "plain",
    tok: "coin",
    tsi: "coin",
    agr: "plain",
    arn: "silver",
    bor: "coin",
    cag: "coin",
    cak: "plain",
    car: "silver",
    crt: "silver",
    cuk: "silver",
    emp: "silver",
    gn: "other",
    guu: "silver",
    jup: "coin",
    kgp: "plain",
    kpj: "coin",
    moc: "plain",
    pbb: "plain",
    plg: "plain",
    quy: "silver",
    quz: "silver",
    rap: "coin",
    rar: "coin",
    shp: "silver",
    tca: "coin",
    tob: "plain",
    trn: "silver",
    tue: "coin",
    ty: "coin",
    xav: "other",
    bbl: "silver",
    bi: "coin",
    bzh: "coin",
    enq: "coin",
    gil: "coin",
    ho: "coin",
    hui: "coin",
    hwc: "coin",
    iso: "plain",
    kmu: "coin",
    mai: "coin",
    mbc: "silver",
    meu: "coin",
    mpj: "coin",
    mxv: "plain",
    nys: "other",
    piu: "coin",
    pmy: "plain",
    pon: "coin",
    roo: "coin",
    tcs: "coin",
    toj: "silver",
    wbp: "coin",
    yux: "plain",
    acu: "plain",
    ake: "silver",
    crk: "silver",
    gym: "plain",
    ixl: "plain",
    kos: "coin",
    kxv: "coin",
    maz: "coin",
    nch: "coin",
    otq: "other",
    quc: "plain",
    wal: "plain",
    bzd: "plain",
    djr: "coin",
    huv: "coin",
    jiv: "plain",
    mcf: "plain",
    yle: "plain",
    arq: "coin",
    cab: "coin",
    th_n: "silver",
    xed: "silver",
    fai: "coin",
    tmh: "silver",
    bci: "silver",
    jbo: "coin",
    mus: "other",
    nzi: "plain",
    efi: "plain",
    gcf: "silver",
    pag: "coin",
    tcy: "coin",
    wls: "other",
    ach: "coin",
    ada: "silver",
    aja: "plain",
    fan: "plain",
    gaa: "silver",
    kxc: "plain",
    mos: "coin",
    tvl: "other",
    win: "plain",
    kea: "coin",
    kj: "plain",
    nez: "silver",
    ng: "plain",
    ngl: "coin",
    omc: "plain",
    akb: "coin",
    bbc: "coin",
    bug: "coin",
    ljp: "coin",
    nij: "coin",
    sas: "coin",
    niu: "other",
    bho: "coin",
    xmf: "coin",
    bxd: "silver",
    mmd: "other",
    swi: "coin",
    lua: "coin",
    rup: "coin",
    bej: "plain",
    hak_hl: "coin",
    hak_tw: "coin",
    nan_qz: "coin",
    yue_ts: "coin",
    zh_cd: "coin",
    zh_hf: "coin",
    zh_jn: "coin",
    zh_tj: "coin",
    zh_wh: "coin",
    zh_xa: "coin",
    ssy: "mal",
    hak_cn: "coin",
    nan: "coin",
    nan_ph: "coin",
    nan_xm: "coin",
    nan_zz: "coin",
    ar_ye: "plain",
    ja_aom: "coin",
    ayl: "coin",
    nan_te: "coin",
    wuu_hz: "other",
    wuu_wz: "other",
    zh_jh: "coin",
    zh_nj: "other",
    mix: "plain",
    mixtec: "plain",
    ote: "other",
    cpx: "coin",
    usp: "plain",
    cni: "plain",
    dak: "silver",
    din: "plain",
    fud: "coin",
    hop: "other",
    kln: "coin",
    mrq: "coin",
    nus: "plain",
    sdo: "coin",
    suk: "coin",
    teo: "plain",
    awa: "coin",
    bfq: "coin",
    bgc: "coin",
    gbm: "coin",
    gum: "plain",
    gun: "silver",
    kfr: "coin",
    ter: "plain",
    xnr: "coin",
    mdh: "plain",
    mni: "plain",
    mzh: "other",
    rtm: "coin",
    tkl: "other",
    bsq: "plain",
    men: "plain",
    mnk: "plain",
    nds: "pay",
    bnn: "plain",
    mhy: "coin",
    tay: "plain",
    hif: "coin",
    hoc: "coin",
    clk: "plain",
    sc: "coin",
    wa: "coin",
    tdd: "plain",
    guz: "coin",
    akl: "coin",
    krj: "coin",
    jra: "silver",
    rad: "silver",
    rsk: "coin",
    izh: "other",
    shu: "coin",
    btx: "coin",
    mqy: "coin",
    cng: "plain",
    gqu: "plain",
    shx: "coin",
    dds: "plain",
    ale: "plain",
    hay: "coin",
    bah: "coin",
    blk: "plain",
    dyo: "plain",
    ets: "plain",
    hno: "coin",
    luz: "coin",
    vmf: "pay",
    mwk: "plain",
    adi: "plain",
    agq: "plain",
    aiw: "plain",
    ker: "plain",
    mkz: "plain",
    alq: "silver",
    dbl: "coin",
    kqz: "other",
    kaw: "silver",
    cmg: "silver",
    fa_clas: "coin",
    yue_dg: "coin",
    zh_sc: "coin",
    nan_hai: "coin",
    hsn_hy: "coin",
    dsh: "plain",
    com: "silver",
    pcd: "silver",
    tsu: "plain",
    rn: "coin",
    pnt: "coin",
    dru: "plain",
    jya: "plain",
    nrf_gg: "coin",
    qxs: "plain",
    bca: "coin",
    zh_han: "coin",
    ptrk: "plain",
    esu: "plain",
    aau: "plain",
    osa: "silver",
    crx: "plain",
    zh_zz: "coin",
    mwl: "coin",
    juc: "plain",
    tly: "coin",
    tpn: "silver",
    kwk: "plain",
    rmf: "plain",
    arp: "plain",
  },
  family2: {
    zh_jh: "other",
    es_uy: "silver",
    es_cr: "silver",
    es_cl: "silver",
    es_bo: "silver",
    es_ar: "silver",
    km: "coin",
    ms: "coin",
  },
  routes: {
    silver: {"color":"#64748b","emoji":"🥈","en":"a word for silver or gold (argent, כסף, เงิน)","ja":"銀や金を指す語（argent, כסף, เงิน）","ko":"은이나 금을 뜻하는 말 (argent, כסף, เงิน)","zh":"指银或金的词（argent, כסף, เงิน）","yue":"指銀或者金嘅詞（argent, כסף, เงิน）","vi":"từ chỉ bạc hoặc vàng (argent, כסף, เงิน)","th":"คำที่หมายถึงเงินหรือทอง (argent, כסף, เงิน)","id":"kata untuk perak atau emas (argent, כסף, เงิน)","hi":"चाँदी या सोने का शब्द (argent, כסף, เงิน)","de":"ein Wort für Silber oder Gold (argent, כסף, เงิน)","fr":"un mot pour l'argent métal ou l'or (argent, כסף, เงิน)","it":"una parola per l'argento o l'oro (argent, כסף, เงิน)","es":"una palabra para la plata o el oro (argent, כסף, เงิน)","pt":"uma palavra para a prata ou o ouro (argent, כסף, เงิน)","ru":"слово для серебра или золота (argent, כסף, เงิน)","uk":"слово для срібла чи золота (argent, כסף, เงิน)","ar":"كلمة للفضة أو الذهب (argent, כסף, เงิน)","he":"מילה לכסף המתכת או לזהב (argent, כסף, เงิน)","sw":"neno la fedha au dhahabu (argent, כסף, เงิน)"},
    coin: {"color":"#d97706","emoji":"🪙","en":"the name of a coin or the mint (dinero, para, पैसा)","ja":"硬貨や造幣所の名（dinero, para, पैसा）","ko":"동전이나 조폐소의 이름 (dinero, para, पैसा)","zh":"钱币或铸币所的名字（dinero, para, पैसा）","yue":"錢幣或者鑄幣所嘅名（dinero, para, पैसा）","vi":"tên một đồng tiền hay xưởng đúc (dinero, para, पैसा)","th":"ชื่อเหรียญหรือโรงกษาปณ์ (dinero, para, पैसा)","id":"nama uang logam atau percetakannya (dinero, para, पैसा)","hi":"किसी सिक्के या टकसाल का नाम (dinero, para, पैसा)","de":"der Name einer Münze oder Münzstätte (dinero, para, पैसा)","fr":"le nom d'une pièce ou de l'atelier monétaire (dinero, para, पैसा)","it":"il nome di una moneta o della zecca (dinero, para, पैसा)","es":"el nombre de una moneda o de la ceca (dinero, para, पैसा)","pt":"o nome de uma moeda ou da casa da moeda (dinero, para, पैसा)","ru":"название монеты или монетного двора (dinero, para, पैसा)","uk":"назва монети чи монетного двору (dinero, para, पैसा)","ar":"اسم عملة أو دار سك (dinero, para, पैसा)","he":"שם של מטבע או של מטבעה (dinero, para, पैसा)","sw":"jina la sarafu au kiwanda chake (dinero, para, पैसा)"},
    pay: {"color":"#16a34a","emoji":"🤝","en":"a word for payment (Geld, geld)","ja":"支払いを指す語（Geld, geld）","ko":"지불을 뜻하는 말 (Geld, geld)","zh":"指支付的词（Geld, geld）","yue":"指支付嘅詞（Geld, geld）","vi":"từ chỉ sự chi trả (Geld, geld)","th":"คำที่หมายถึงการชำระ (Geld, geld)","id":"kata untuk pembayaran (Geld, geld)","hi":"भुगतान का शब्द (Geld, geld)","de":"ein Wort für Zahlung (Geld, geld)","fr":"un mot pour le paiement (Geld, geld)","it":"una parola per il pagamento (Geld, geld)","es":"una palabra para el pago (Geld, geld)","pt":"uma palavra para o pagamento (Geld, geld)","ru":"слово для платы (Geld, geld)","uk":"слово для плати (Geld, geld)","ar":"كلمة للدفع (Geld, geld)","he":"מילה לתשלום (Geld, geld)","sw":"neno la malipo (Geld, geld)"},
    mal: {"color":"#be185d","emoji":"🌙","en":"Arabic مال (imali, mari, maal)","ja":"アラビア語 مال (imali, mari, maal)","ko":"아랍어 مال (imali, mari, maal)","zh":"阿拉伯语 مال (imali, mari, maal)","yue":"阿拉伯語 مال (imali, mari, maal)","vi":"tiếng Ả Rập مال (imali, mari, maal)","th":"ภาษาอาหรับ مال (imali, mari, maal)","id":"bahasa Arab مال (imali, mari, maal)","hi":"अरबी مال (imali, mari, maal)","de":"arabisch مال (imali, mari, maal)","fr":"l'arabe مال (imali, mari, maal)","it":"l'arabo مال (imali, mari, maal)","es":"el árabe مال (imali, mari, maal)","pt":"o árabe مال (imali, mari, maal)","ru":"арабское مال (imali, mari, maal)","uk":"арабське مال (imali, mari, maal)","ar":"العربية مال (imali، mari، maal)","he":"הערבית مال (imali, mari, maal)","sw":"Kiarabu مال (imali, mari, maal)"},
    other: {"color":"#7c3aed","emoji":"✨","en":"another image","ja":"ほかのイメージ","ko":"다른 이미지","zh":"其他意象","yue":"其他意象","vi":"hình ảnh khác","th":"ภาพอื่น","id":"gambaran lain","hi":"कोई और छवि","de":"ein anderes Bild","fr":"une autre image","it":"un'altra immagine","es":"otra imagen","pt":"outra imagem","ru":"другой образ","uk":"інший образ","ar":"صورة أخرى","he":"דימוי אחר","sw":"taswira nyingine"},
    plain: {"color":"#94a3b8","emoji":"💬","en":"a word of its own","ja":"固有の語","ko":"고유어","zh":"自有的词","yue":"自有嘅詞","vi":"từ riêng","th":"คำเฉพาะของภาษา","id":"kata tersendiri","hi":"अपना अलग शब्द","de":"ein eigenes Wort","fr":"un mot propre","it":"una parola propria","es":"una palabra propia","pt":"uma palavra própria","ru":"собственное слово","uk":"власне слово","ar":"كلمة خاصة","he":"מילה משלה","sw":"neno lake lenyewe"},
    unknown: {"color":"#b45309","emoji":"❓","en":"not yet determined · needs a source","ja":"未判定 · 出典待ち","ko":"미판정 · 출처 필요","zh":"尚未判定 · 待查证","yue":"重未判定 · 等考證","vi":"chưa xác định · cần nguồn","th":"ยังไม่ระบุ · รอแหล่งอ้างอิง","id":"belum ditentukan · perlu sumber","hi":"अनिर्धारित · स्रोत चाहिए","de":"noch offen · Beleg fehlt","fr":"non déterminé · source manquante","it":"non determinato · manca la fonte","es":"sin determinar · falta la fuente","pt":"por determinar · falta a fonte","ru":"не определено · нужен источник","uk":"не визначено · потрібне джерело","ar":"لم يُحدَّد بعد · بحاجة إلى مصدر","he":"טרם נקבע · דרוש מקור","sw":"haijabainishwa · chanzo kinahitajika"},
  },
  data: {
    enf: ["byasi", "bʲasi"],  // From northeuralex enf бяси (row romanisation).
    abs: ["kepeng", "kəpeŋ"],
    agx: ["пул", "pul"],
    bdk: ["пул", "pul"],
    tab: ["пул", "pul"],
    tk: ["pul", "pul"],
    kjj: ["пыл", "pɨl"],  // Route by resemblance to the neighbouring forms (bqi); no etymology of its own.
    tkr: ["пыл", "pɨl"],  // Route by resemblance to the neighbouring forms (bqi); no etymology of its own.
    am: ["ገንዘብ", "ɡənzəb"],
    ti: ["ገንዘብ", "ɡɐnzɐb"],
    ani: ["орси", "orsi"],
    aqc: ["арси", "arsi"],
    rut: ["тангабыр", "tanɡabɨr"],  // Route by resemblance to the neighbouring forms (kk); no etymology of its own.
    huz: ["окро", "okro"],  // No opened source supports the route.
    udi: ["таьнгаь", "tæŋɡæ"],  // Route by resemblance to the neighbouring forms (kk); no etymology of its own.
    ay: ["qullqi", "ˈquʎqi"],  // Route by resemblance to the neighbouring forms (qu); no etymology of its own.
    qu: ["qullqi", "ˈquʎqi"],
    ban: ["pipis", "pipis"],
    bew: ["duit", "duit"],
    bin: ["igho", "iɣo"],
    ch: ["salape", "salape"],
    ceb: ["kwarta", "ˈkwaɾta"],
    war: ["kwarta", "ˈkwaɾta"],  // Route by resemblance to the neighbouring forms (ceb); no etymology of its own.
    chr: ["ᎠᏕᎳ", "adela"],
    cic: ["taʼosso", "taʔosːo"],
    cjs: ["ақча", "aqtʃa"],  // Route by resemblance to the neighbouring forms (kk,ky); no etymology of its own.
    crh: ["aqça", "aqˈtʃa"],  // Route by resemblance to the neighbouring forms (kk,ky); no etymology of its own.
    crs: ["pesa", "pesa"],
    fo: ["pengar", "ˈpɛŋːaɹ"],  // Route by resemblance to the neighbouring forms (no); no etymology of its own.
    gcr: ["lajan", "laʒã"],  // Route by resemblance to the neighbouring forms (ht,mfe); no etymology of its own.
    gv: ["argid", "ˈarɡid"],
    haw: ["kālā", "kaːlaː"],
    ia: ["moneta", "moˈneta"],
    ig: ["egō", "éɡō"],
    inh: ["ахча", "axtʃa"],  // Route by resemblance to the neighbouring forms (ky); no etymology of its own.
    kab: ["idrimen", "idrimən"],
    kek: ["tumin", "tumin"],
    kjh: ["ахча", "axˈtʃa"],  // Route by resemblance to the neighbouring forms (ky); no etymology of its own.
    krc: ["ахча", "axˈtʃa"],  // Route by resemblance to the neighbouring forms (ky); no etymology of its own.
    kum: ["акъча", "aqˈtʃa"],  // Route by resemblance to the neighbouring forms (kk,ky); no etymology of its own.
    lg: ["ssente", "sːente"],
    lld: ["muneida", "muˈnɛida"],
    mg: ["vola", "ˈvula"],  // No opened source supports the route.
    nog: ["акша", "aqˈʃa"],  // Route by resemblance to the neighbouring forms (kk,ba,ky); no etymology of its own.
    om: ["qarshii / maallaqa", "kʼarʃiː / maːlːakʼa"],  // Second word maallaqa: Tilahun Gamta, Comprehensive Oromo-English Dictionary (COED) 2004 (archive.org oromoo-coed), s.v. maallaqa; Mawadza & Ayanso, Oromo-English/English-Oromo Dictionary & Phrasebook 2017 (archive.org english-oromo); IPA from the Qubee table in en.wikipedia 'Oromo language' (q=kʼ, doubled letters = length/gemination, as in the row's kʼarʃiː)
    pap: ["plaka / sèn", "plaka / sɛn"],  // second word sèn: English Wiktionary, 'sèn' and 'plaka' (Papiamentu) https://en.wiktionary.org/wiki/sèn (2026-12-17)
    pcm: ["mọní", "mɔni"],
    rcf: ["larzan", "larzã"],  // Route by resemblance to the neighbouring forms (mfe); no etymology of its own.
    rm: ["munaida", "muˈnaidə"],
    rmy: ["love", "love"],
    rom: ["love", "love"],
    ruq: ["pari", "pari"],
    rw: ["amafaranga", "amafaɾaŋɡa"],
    shn: ["ငိုၼ်း", "ŋɯn˥"],  // Also means silver; from Proto-Southwestern Tai *ŋɯənᴬ, from Old Chinese 銀 (Wiktionary).
    si: ["මුදල්", "mudal"],
    so: ["lacag", "laʕaɡ"],
    sq: ["para", "ˈpaɾa"],
    tum: ["ndalama", "ndalama"],
    ur: ["پیسہ", "pɛːsaː"],
    vec: ["monéda", "moˈneda"],
    vep: ["raha", "raha"],
    wo: ["xaalis", "xaːlis"],
    yo: ["owó", "owó"],
    zza: ["pere", "pɛrɛ"],
    ja: ["お金", "okane"],  // Also 'gold, metal'.
    ko: ["돈", "ton"],
    ko_jeju: ["돈", "ton"],
    lo: ["ເງິນ", "ŋɤn˧˥"],  // Also 'silver'; from Proto-Southwestern Tai *ŋɯənᴬ, from Old Chinese 銀 'silver' — cognate with Sino-Vietnamese ngân (as in ngân hàng 銀行 'bank') and Japanese 銀 gin (Wiktionary เงิน).
    th: ["เงิน", "ŋɤn˧"],  // Also 'silver'; from Proto-Southwestern Tai *ŋɯənᴬ, from Old Chinese 銀 'silver' — cognate with Sino-Vietnamese ngân (as in ngân hàng 銀行 'bank') and Japanese 銀 gin (Wiktionary เงิน).
    km: ["ប្រាក់ / លុយ", "prak / luj"],  // Second word លុយ: en.wiktionary.org: លុយ (Khmer, Etymology 2) and 'money' translation table
    hi: ["पैसा", "pɛːsaː"],
    kk: ["ақша", "ɑqˈʃɑ"],  // Ultimately from Proto-Turkic *āk 'white'.
    zh: ["钱", "tɕʰjɛn˧˥"],  // Originally a coin.
    yue: ["錢", "tsʰiːn˧˥"],
    vi: ["tiền", "tiən˨˩"],  // Sino-Vietnamese, from 錢.
    ne: ["पैसा", "pʌisa"],
    bn: ["টাকা", "ʈaka"],
    fa: ["پول", "puːl"],
    he: ["כסף", "ˈkesef"],  // The word for silver; compare Akkadian kaspum.
    pl: ["pieniądze", "pʲɛˈɲɔndzɛ"],
    ru: ["деньги", "ˈdʲenʲɡʲɪ"],  // From a Turkic source; compare Kazakh теңге.
    uk: ["гроші", "ˈɦrɔʃi"],
    be: ["грошы", "ˈɣroʂɨ"],
    sl: ["denar", "dɛˈnaːr"],
    hr: ["novac", "nǒʋats"],  // Named after a new coinage (novi denarii); archaic sense "coin" (Wiktionary).
    mn: ["мөнгө", "mɵŋɡ"],
    lv: ["nauda", "ˈnauda"],
    ltg: ["nauda", "ˈnauda"],
    bg: ["пари", "ˈpari"],
    de: ["Geld", "ɡɛlt"],  // From Old High German gelt 'payment'.
    fr: ["argent", "aʁʒɑ̃"],  // Inherited from the word for silver.
    dz: ["དངུལ", "ŋyː˥"],
    ak: ["sika", "sika"],
    alt: ["акча", "akˈtʃa"],  // Route by resemblance to the neighbouring forms (ky,tyv); no etymology of its own.
    as: ["পইচা", "pɔisa"],  // Route by resemblance to the neighbouring forms (ne,mr,or); no etymology of its own.
    ace: ["peng", "peŋ"],
    iba: ["duit", "duit"],
    su: ["duit", "duit"],  // A reader also gives picis (ᮕᮤᮎᮤᮞ᮪); Indonesian/Malay picis is an old small coin, from Persian پشیز 'small' (Wiktionary). No Sundanese dictionary entry found yet.
    tet: ["osan", "osan"],
    mi: ["moni", "moni"],
    nso: ["tšhelete", "tʃʰelete"],
    st: ["tjhelete", "tʃʰelete"],
    nd: ["imali", "imali"],
    sn: ["mari", "mari"],
    chk: ["moni", "moni"],
    pot: ["zhonya", "ʃonja"],
    oj: ["zhooniyaa", "ʒoːnijaː"],
    lkt: ["mázaska", "mázaska"],
    ckb: ["پارە", "paːɾə"],  // Route by resemblance to the neighbouring forms (ruq,sq,zza); no etymology of its own.
    kbd: ["уэн", "wan"],
    pau: ["diall", "dialː"],
    szy: ["kalisiw", "kalisiw"],
    ckv: ["kelisiw", "kəlisiw"],
    ami: ["pida", "piða"],
    tao: ["nizpi", "nizpi"],
    dtp: ["tusin", "tusin"],  // Wiktionary (Central Dusun) tusin 'money; cash', borrowed from Brunei Malay usin; a native-speaker reader gives usin as well.
    blt: ["ꪹꪉꪷꪙ", "ŋən˥"],
    kl: ["aningaasat", "aniŋaːsat"],
    iu: ["ᑮᓇᐅᔭᖅ", "kiːnaujaq"],
    srn: ["moni", "ˈmoni"],
    pjt: ["mani", "ˈmani"],
    kok: ["दुडू", "duɖuː"],
    ab: ["аԥара", "apʰara"],
    af: ["geld", "χɛlt"],
    ar: ["نقود", "nuquːd"],  // Plural of نقد 'cash'.
    an: ["diners", "diˈnes"],
    hy: ["փող", "pʰoʁ"],
    ast: ["dineru", "diˈneɾu"],
    av: ["гӏарац", "ʕarats"],
    az: ["pul", "pul"],
    bqi: ["پیل", "piːl"],
    bal: ["زر", "zərː"],
    ba: ["аҡса", "ɑqˈsɑ"],
    eu: ["diru", "diɾu"],
    br: ["arc'hant", "ˈarɣãnt"],
    my: ["ပိုက်ဆံ", "paɪʔsʰàɴ"],  // Borrowed from Hindi पैसा.
    rue: ["гроші", "ˈhroʃji"],
    ca: ["diners", "diˈnes"],  // Route by resemblance to the neighbouring forms (an); no etymology of its own.
    ce: ["ахча", "ˈaːxtʃa"],  // Route by resemblance to the neighbouring forms (ky); no etymology of its own.
    ny: ["ndalama", "daˈɽama"],  // Ultimately from Arabic دراهم 'dirhams'.
    cv: ["укҫа", "ukɕa"],  // Route by resemblance to the neighbouring forms (tyv); no etymology of its own.
    kw: ["arghans", "ˈarxans"],
    cs: ["peníze", "ˈpɛɲiːzɛ"],  // Plural of peníz 'coin'.
    da: ["penge", "ˈpɛŋə"],  // A plural of penning 'coin', related to English penny.
    dv: ["ފައިސާ", "faisaː"],
    nl: ["geld", "ɣɛlt"],
    myv: ["ярмак", "jarmak"],
    eo: ["mono", "ˈmono"],
    et: ["raha", "ˈrɑhɑ"],  // From Proto-Finnic *raha.
    fj: ["ilavo", "ilaβo"],  // Borrowed from Tongan lafo; originally a round playing piece.
    fi: ["raha", "ˈrɑhɑ"],  // From Proto-Finnic *raha, borrowed from Germanic *skrahā 'squirrel skin'.
    gag: ["para", "paˈra"],
    gl: ["diñeiro", "diˈɲejɾo"],
    ka: ["ფული", "pʰuli"],  // From Old Georgian ფოლი.
    el: ["χρήματα / λεφτά", "ˈxɾimata / leˈfta"],  // second word λεφτά: Wiktionary (Greek) https://en.wiktionary.org/wiki/%CE%BB%CE%B5%CF%86%CF%84%CE%AC#Greek (2026-12-17)
    ht: ["lajan", "laʒã"],
    ha: ["kuɗi", "kúɗíː"],
    hu: ["pénz", "peːnz"],
    is: ["fé", "fjɛː"],
    io: ["pekunio", "pekunio"],
    id: ["uang", "ˈuaŋ"],
    ga: ["airgead", "ˈɑɾʲəɟədˠ"],  // From Old Irish argat 'silver'.
    it: ["denaro / soldi", "deˈnaro / ˈsɔldi"],  // From Latin dēnārius.; second word soldi: Wiktionary (Italian) https://en.wiktionary.org/wiki/soldi#Italian (2026-12-17)
    xal: ["мөңгн", "møŋˈɡən"],
    kn: ["ಹಣ / ದುಡ್ಡು", "haɳa / duɖːu"],  // Second word ದುಡ್ಡು: en.wiktionary.org/wiki/ದುಡ್ಡು (borrowed from Dutch duit, a coin)
    krl: ["raha", "ˈrɑhɑ"],
    kg: ["mbongo", "mbonɡo"],
    ky: ["акча", "ɑqˈtʃɑ"],
    lez: ["пул", "pul"],
    ln: ["mbongo / mosolo", "mbonɡo / mosolo"],  // second word mosolo: English Wiktionary, 'mosolo' (Lingala); 'money' translation table lists Lingala mbongo, mosolo https://en.wiktionary.org/wiki/mosolo (2026-12-17)
    lt: ["pinigai", "pʲɪnʲɪˈɡɐɪ"],
    liv: ["rǭ’", "rɔːˀ"],
    lb: ["Geld", "ɡælt"],
    mk: ["пари", "ˈpari"],
    ms: ["wang / duit", "waŋ / ˈduit"],  // Second word duit: Kamus Dewan Edisi Keempat via PRPM (prpm.dbp.gov.my, 'duit'); en.wiktionary 'duit' (Malay) and 'money' translation table (Malay: wang, duit)
    ml: ["പണം", "paɳam"],
    mt: ["flus", "fluːs"],
    mr: ["पैसा", "pəisa"],
    mfe: ["larzan", "lɑːzɑ̃"],
    mdf: ["ярмакт", "jarmakt"],
    nv: ["béeso", "pêːsò"],  // Route by resemblance to the neighbouring forms (crs,ur,hi); no etymology of its own.
    nap: ["sordi", "ˈsɔrda"],
    niv: ["чӽа", "cʰχæ"],
    or: ["ପଇସା", "pɔisa"],
    os: ["ӕхца", "æxtsa"],  // Route by resemblance to the neighbouring forms (cv,tt); no etymology of its own.
    ps: ["پيسې", "paiˈse"],
    pis: ["selen", "selen"],
    pt: ["dinheiro", "diˈɲɐjɾu"],  // From a coin of little value, from Vulgar Latin.
    pa: ["ਪੈਸਾ", "ˈpɛːsaː"],  // Route by resemblance to the neighbouring forms (crs,ur,hi); no etymology of its own.
    ro: ["bani", "banʲ"],
    sm: ["tupe", "tupe"],  // A word broadened from 'toy'.
    sat: ["ᱠᱟᱹᱣᱰᱤ", "kəwɖi"],
    gd: ["airgead", "ˈaˈɾakʲit"],
    scn: ["dinaru", "diˈnaru"],
    sk: ["peniaze", "ˈpeɲɪ̯aze"],
    es: ["dinero", "diˈneɾo"],  // From Latin dēnārius.
    sw: ["pesa", "ˈpesa"],  // Borrowed from Hindi पैसा.
    sv: ["pengar", "ˈpɛŋːar"],  // Route by resemblance to the neighbouring forms (no); no etymology of its own.
    tl: ["pera / kuwarta", "ˈpeɾa / kuˈwaɾta"],  // Wiktionary pera 'money; cash', from Spanish perra (the perra gorda / perra chica coins); Wiktionary kuwarta 'money; cash' < Spanish cuarta (also spelled kwarta). A reader says these two are the most common; salapi (shown here before) is the formal word.
    tg: ["пул", "pul"],
    ta: ["பணம்", "paɳam"],
    tt: ["акча", "akˈtɕa"],  // Route by resemblance to the neighbouring forms (ky,tyv); no etymology of its own.
    te: ["డబ్బు", "ɖabːu"],
    tpi: ["mani", "mani"],
    tr: ["para", "paˈɾa"],  // From Persian پاره, a coin.
    tyv: ["акша", "akˈʃa"],
    aoz: ["noni", "noni"],
    udm: ["коньдон", "koɲˈdon"],
    ug: ["پۇل", "pul"],
    uz: ["pul", "pul"],
    vo: ["mon", "mon"],  // Route by resemblance to the neighbouring forms (pcm,mi,chk); no etymology of its own.
    cy: ["arian", "ˈarjan"],  // From Old Welsh argant 'silver'.
    sah: ["харчы", "xarˈtʃɯ"],
    yi: ["געלט", "ɡɛlt"],
    zu: ["imali", "imaːli"],
    fkv: ["raha", "ˈrɑhɑ"],
    olo: ["dengat", "ˈdeŋːat"],  // Route by resemblance to the neighbouring forms (ru); no etymology of its own.
    sma: ["vierhtie", "ˈβiɛrhtiɛ"],
    smj: ["ruhta", "ˈrʊhtɑ"],
    se: ["ruhta", "ˈruhtɑ"],
    smn: ["ruttâ", "ˈrutːɐ"],
    sms: ["teä´ǧ´ǧ", "ˈtɛaɟɟʝʲɘ"],  // No opened source supports the route.
    sjd: ["те̄ӈӈьк", "tʲeːŋːjk"],  // No opened source supports the route.
    mrj: ["окса", "ˈoksɑ"],  // Route by resemblance to the neighbouring forms (cv); no etymology of its own.
    mhr: ["окса", "okˈsa"],  // Route by resemblance to the neighbouring forms (cv); no etymology of its own.
    kpv: ["сьӧм", "ɕɘm"],  // Also 'fish scale', one word in Wiktionary (Uralic *śëme, cf. Finnish suomu 'scale').
    koi: ["деньга", "ɟeɲɡa"],  // Route by resemblance to the neighbouring forms (ru); no etymology of its own.
    kca: ["вох", "wox"],
    mns: ["олн", "oln"],
    sel: ["ӄөмта", "qømta"],
    yrk: ["еся", "jesʲa"],
    nio: ["бадяˮ", "bɐdʲɐʔ"],
    ku: ["pere", "pɛˈrɛ"],
    hyw: ["փող", "pʰoʁ"],
    aln: ["para", "paɾa"],
    no: ["penger", "ˈpɛŋər"],
    nn: ["pengar", "ˈpɛŋːɑr"],  // Route by resemblance to the neighbouring forms (da,no); no etymology of its own.
    en: ["money", "ˈmʌnɪ"],  // From Old French moneie, from Latin monēta.
    bxr: ["мүнгэн", "myŋɡeŋ"],
    evn: ["мэӈур", "məŋur"],  // No opened source supports the route.
    gld: ["диха", "diɣa"],
    ket: ["день", "dʲɛɲ"],
    ykg: ["поӻодэ", "poʁode"],
    itl: ["упкʼэʼл", "upkʔeʔl"],
    ckt: ["манэман", "maneman"],
    ess: ["манит", "manit"],  // Route by resemblance to the neighbouring forms (pjt,tpi,en_my); no etymology of its own.
    bsk: ["paisá", "paiˈsa"],
    ady: ["ахъщ", "aːχɕ"],
    ddo: ["мицхир", "mitsʼχir"],
    lbe: ["арцу", "artsu"],
    dar: ["арц", "arts"],
    dsb: ["pjenjeze", "ˈpʲɛnʲɛzɛ"],
    es_cr: ["dinero / plata", "diˈneɾo / ˈplata"],  // Second word plata: Revista Herencia (Universidad de Costa Rica) Vol. 22(1), 15-42, 2009, '…por UNA PESETA se arrempujaron… Uso y desuso de una moneda en Costa Rica' (abstract), https://revistas.ucr.ac.cr/index.php/herencia/article/download/10325/9714/14685; en.wiktionary 'plata' (Spanish Noun sense 2)
    es_hn: ["dinero", "diˈneɾo"],
    es_ni: ["dinero", "diˈneɾo"],
    es_sv: ["dinero", "diˈneɾo"],
    fr_lu: ["argent", "aʁʒɑ̃"],
    fr_cm: ["argent", "aʁʒɑ̃"],
    de_lu: ["Geld", "ɡɛlt"],
    en_ng2: ["money", "ˈmʌnɪ"],
    es_bo: ["dinero / plata", "diˈneɾo / ˈplata"],  // Second word plata: en.Wiktionary plata (Spanish) https://en.wiktionary.org/wiki/plata#Spanish ; Diccionario de americanismos (ASALE) plata https://www.asale.org/damer/plata
    es_py: ["dinero", "diˈneɾo"],
    es_pa: ["dinero", "diˈneɾo"],
    en_my: ["money", "ˈmanɪ"],
    en_wls: ["money", "ˈmʌnɪ"],
    en_jam: ["money", "ˈmɵnɪ"],
    en_ng: ["money", "ˈmɔnɪ"],
    en_ph: ["money", "ˈmʌnɪ"],
    en_ke: ["money", "ˈmʌnɪ"],
    fr_sn: ["argent", "aʁʒɑ̃"],
    fr_ci: ["argent", "aʁʒɑ̃"],
    fr_ht: ["argent", "aʁʒɑ̃"],
    pt_mz: ["dinheiro", "diˈɲejɾu"],
    nl_be: ["geld", "ɣɛlt"],
    en_us: ["money", "ˈmʌnɪ"],
    en_ca: ["money", "ˈmʌnɪ"],
    en_za: ["money", "ˈmʌnɪ"],
    de_ch: ["Geld", "ɡɛlt"],
    pt_ao: ["dinheiro", "diˈɲejɾu"],
    ca_va: ["diners", "diˈnes"],  // Route by resemblance to the neighbouring forms (an); no etymology of its own.
    es_mx: ["dinero", "diˈneɾo"],
    prs: ["پول", "puːl"],
    en_aave: ["money", "ˈmʌnɪ"],
    en_au: ["money", "ˈmɐnɪ"],
    de_at: ["Geld", "ɡɛlt"],
    gsw: ["Geld", "ɡɛlt"],
    wae: ["Geld", "ɡalt"],
    ksh: ["Geld", "ɡɛlt"],
    en_app: ["money", "ˈmʌnɪ"],
    en_in: ["money", "ˈmʌnɪ"],
    en_sco: ["money", "ˈmʌnɪ"],
    en_yk: ["money", "ˈmʊnɪ"],
    en_ck: ["money", "ˈmɐnɪ"],
    en_geordie: ["money", "ˈmʊnɪ"],
    en_brum: ["money", "ˈmʊnɪ"],
    en_manc: ["money", "ˈmʊnɪ"],
    en_wc: ["money", "ˈmʌnɪ"],
    en_est: ["money", "ˈmʌnɪ"],
    en_sg: ["money", "ˈmanɪ"],
    fr_af: ["argent", "aʁʒɑ̃"],
    es_co: ["dinero", "diˈneɾo"],
    es_cl: ["dinero / plata", "diˈneɾo / ˈplata"],  // Second word plata: en.Wiktionary plata (Spanish) https://en.wiktionary.org/wiki/plata#Spanish ; Diccionario de americanismos (ASALE) plata https://www.asale.org/damer/plata
    es_ar: ["dinero / plata", "diˈneɾo / ˈplata"],  // Second word plata: Wiktionary 'plata' (Spanish), noun sense 2, https://en.wiktionary.org/wiki/plata#Spanish; Wiktionary Thesaurus:dinero, https://en.wiktionary.org/wiki/Thesaurus:dinero; IPA from Wiktionary's plata pronunciation template. The Diccionario de americanismos entry for plata (asale.org/damer/plata) has many Argentine and Uruguayan phrases built on plata = money (plata chica, plata dulce, la plata llama la plata).
    es_cu: ["dinero", "diˈneɾo"],
    es_pe: ["dinero", "diˈneɾo"],
    es_an: ["dinero", "diˈneɾo"],
    ext: ["dinero", "diˈneɾo"],
    gsw_w: ["Geld", "ɡɛlt"],
    dtp_kzj: ["tusin", "tusin"],
    es_pr: ["dinero", "diˈneɾo"],
    es_do: ["dinero", "diˈneɾo"],
    es_gt: ["dinero", "diˈneɾo"],
    es_ec: ["dinero", "diˈneɾo"],
    es_uy: ["dinero / plata", "diˈneɾo / ˈplata"],  // Second word plata: Wiktionary 'plata' (Spanish noun sense 3) and Wiktionary Thesaurus:dinero; Diccionario de americanismos (ASALE), s.v. plata, https://www.asale.org/damer/plata
    es_ve: ["dinero", "diˈneɾo"],
    la: ["pecūnia", "peˈkuːnia"],  // From pecū 'cattle': money as 'having cattle'.
    ota: ["پاره", "paˈɾa"],  // Borrowed from Persian پاره 'piece'; also the name of a coin.
    mnc: ["ᠵᡳᡥᠠ", "dʒixa"],  // Inherited from Proto-Tungusic *ǯiaka; no image is recorded for it, so it counts as a word of its own.
    khb: ["ᦇᦹᧃ", "ŋɯn˥˩"],  // Also means silver; from Old Chinese 銀 'silver'.
    got: ["𐍃𐌺𐌰𐍄𐍄𐍃", "skatːs"],  // The word for a denarius, used loosely for money.
    lad: ["paras", "ˈpaɾas"],  // A plural noun, from Ottoman Turkish پاره para, from Persian 'coin, money'.
    jv: ["dhuwit", "ɖuwit"],  // Borrowed from Dutch duit, a small Dutch coin; the polite (krama) word is yatra.
    cjy: ["钱", "tɕʰie˩"],  // Originally the name of a coin, as in Mandarin.
    lep: ["ᰀᰩᰮ", "kɔm"],  // Also means silver; compare Old Chinese 金 'gold, money'.
    bo: ["དངུལ", "ŋyː˥"],  // Also the word for silver.
    cu: ["пѣнѧѕь", "pænɛ̃dzĭ"],  // Also 'penny, coin'; borrowed into Slavic from Germanic *panningaz, the source of penny.
    fy: ["jild", "jɪlt"],  // From Proto-West Germanic *geld 'reward, gift, money', the same word as German Geld.
    ang: ["feoh", "feox"],  // Also 'livestock, cattle' and 'property'; the source of English fee.
    cdo: ["钱", "tsieŋ˥˧"],  // The Chinese 錢, originally a coin, read in Fuzhou.
    enm: ["moneye", "muˈnæi̯ə"],  // From Anglo-Norman muneie, from Latin moneta, a doublet of mynt.
    pcc: ["nganz", "ŋɐn˩˩"],  // Also the word for silver; from Old Chinese 銀 'silver', like Thai ngən.
    gan: ["钱", "tɕʰiɛn˨˦"],  // The Chinese 錢, originally a coin, read in Nanchang.
    tyz: ["bạc", "ɓaːk̚˧˨ʔ"],  // Also the word for silver; borrowed from Vietnamese bạc 'silver'; ngần is a synonym.
    sce: ["baer", "pɑˈɚ"],  // No image is recorded for it, so it counts as a word of its own.
    za: ["cienz", "ɕiːn˧˩"],  // From Chinese 錢; it also means a copper coin. ngaenz 'silver' is used for money too.
    wuu: ["铜钿", "doŋ˨˨ di˦˦"],  // Literally 'copper coin'; 钞票 'banknote' is also used.
    yai: ["pul", "pul"],  // Borrowed from Tajik пул.
    sga: ["argat", "ˈarɣəd"],  // The same word means silver, from Proto-Celtic *argantom.
    hsn: ["钱", "tɕiẽ˩˧"],  // The Chinese word 錢, originally a coin.
    mnp: ["钱", "tsiŋ˧˧"],  // The Chinese word 錢, originally a coin.
    aer: ["apwerte", "apʷəʈə"],  // The same word means rock, stone and hill.
    ain: ["イチェン", "itɕen"],  // No image is recorded for it, so it counts as a word of its own.
    yap: ["salpiy", "salpij"],  // No image is recorded for it, so it counts as a word of its own.
    to: ["paʻanga", "paʔaŋa"],  // Also the name of a creeper bean whose flat seeds were used in a game, like Samoan tupe.
    arc: ["כַּסְפָּא", "kaspaː"],
    wuu_sz: ["铜钿", "doŋ˨˨˧ di˨˨˧"],  // Literally 'copper coins', the Wu word for money.
    wuu_nb: ["铜钿", "doŋ˧˩˧ di˩˩˧"],  // Literally 'copper coins', the Wu word for money.
    wuu_jh: ["铜钿", "doŋ˧˩˧ die˧˩˧"],  // Literally 'copper coins', the Wu word for money.
    bar: ["Göd", "ɡœːd"],  // From Old High German gelt, from a root meaning 'to pay'; the same word as German Geld.
    cro: ["bálaa", "báːlaː"],  // Borrowed from English money, from Latin monēta 'mint'; it also means dollar.
    ee: ["ga", "ɡa"],  // The word for metal, which also means money.
    mh: ["jāān", "tʲæjænʲ"],  // Borrowed from English cent; it means cents, money and a fund.
    new: ["ध्यबा", "dʱjəba"],  // No image is recorded for it, so it counts as a word of its own.
    osp: ["dineros", "diˈneɾos"],  // The plural of dinero, a coin, from Latin dēnārius; the entry gives 'money' for the plural.
    osx: ["fehu", "ˈfehu"],  // The word for cattle and property, which also meant money, like Old English feoh.
    pdt: ["Jelt", "jɛlt"],  // From Middle Low German gelt, Old Saxon geld; the same word as German Geld.
    ssf: ["tuali", "tuali"],  // No image is recorded for it, so it counts as a word of its own.
    tn: ["madi", "madi"],  // Seemingly a wanderword from Swahili mali 'wealth'; the same form also means blood.
    wym: ["giełd", "ɡiewt"],  // Ultimately from Proto-Germanic *geldą, the same word as German Geld.
    syc: ["ܟܣܦܐ", "kɛspɑ"],  // The word for silver also means money, as Hebrew כסף does.
    pdc: ["Geld", "ɡɛlt"],  // The same word as German Geld, from Old High German gelt.
    slr: ["heli", "heli"],  // From Mongolian гуул, 'copper'.
    lzz: ["ფარა", "pʰara"],  // Borrowed from Ottoman Turkish para, from Persian pâre, the name of a coin.
    afb: ["فلوس", "fluːs"],  // The plural of fils, the name of a coin.
    aa: ["lakqó", "lakʕo"],  // Lakqo means both money and silver.
    uga: ["𐎋𐎒𐎔", "kaspu"],  // The word for silver also means money, as Hebrew כסף does.
    csb: ["pieniądz", "ˈpjɛɲɔ̃ts"],  // Inherited from the Proto-Slavic word for a coin, like Polish pieniądz.
    co: ["dinaru", "diˈnaru"],  // From Latin dēnārius, the name of a Roman coin.
    rmt: ["ple", "ple"],  // Borrowed from Persian پول pol, the name of a coin.
    hns: ["dhuku", "dʱuku"],  // No origin is recorded for it, so it counts as a word of its own.
    crn: ["túmiin", "ˈtumiːn"],  // Borrowed through Nahuatl from Spanish tomín, the name of a coin worth an eighth of a peso.
    fro: ["monoie", "muˈnojə"],  // From earlier moneie, inherited from Latin monēta, 'the mint'.
    stq: ["Jield", "jild"],  // From Proto-Germanic geldą 'payment', like German Geld.
    grt: ["tangka", "taŋka"],  // Compare Bengali টাকা, the name of a coin.
    ium: ["nyaanh", "ɲaːn˧˩"],  // No image is recorded for it, so it counts as a word of its own.
    aii: ["ܟܸܣܦܵܐ", "kɪspa"],  // The same word once meant silver.
    xh: ["imali", "imaːli"],  // From Swahili mali, ultimately from Arabic مال 'wealth'.
    lij: ["palanche", "paˈlaŋke"],  // Related to Italian palanca, from Spanish blanca, a small copper coin.
    ofs: ["ield", "jeld"],  // From Proto-Germanic geldą, from a root meaning 'to repay'.
    tsg: ["pilak", "piˈlak"],  // The same word means silver; borrowed from Malay pirak, an old form of perak.
    yur: ["cheeek", "tʃiːk"],  // No image is recorded for it, so it counts as a word of its own.
    vot: ["raha", "ˈraha"],  // From Proto-Finnic raha, borrowed from Proto-Germanic skrahā 'squirrel skin'.
    pwn: ["paisu", "paisu"],  // No etymology is given, so it counts as a word of its own.
    tar: ["winomí", "winomi"],  // Compare O'odham vainom 'metal, iron'; the source gives no etymology of its own.
    blc: ["taala", "taːla"],  // Borrowed from Chinook Jargon dala.
    kky: ["nambal", "nambal"],  // The same word means stone.
    tzo: ["takʼin", "takʼin"],  // The same word means metal and bell.
    szl: ["piniōndze", "piˈɲondzɛ"],  // Plural of piniōndz 'currency', the Slavic coin word borrowed from Germanic, like Polish pieniądze.
    ks: ["پونٛسٕہ", "põːsɨh"],  // It also means one paisa, the coin.
    moh: ["ohwístaʼ", "ohwístaʔ"],  // The same word means metal.
    urh: ["igho", "iɣo"],  // Cognate with Edo ígho and Isoko ugho 'money'; no image is recorded for it.
    ve: ["tshelede", "tʃʰelede"],  // From Afrikaans geld, the same word as German Geld.
    myp: ["kapiigá", "kapiiɡá"],  // The same word means paper; it also names a banknote.
    hsb: ["pjenjezy", "ˈpʲɛjɲɛzɨ"],  // Plural of pjenjez 'coin', the Slavic coin word borrowed from Germanic.
    rif: ["ⵔⴻⴼⵔⵓⵙ", "rəfrʊs"],  // Borrowed from Moroccan Arabic فلوس flūs, the plural of a small coin.
    sd: ["پيسو", "pɛːsoː"],  // Borrowed from Urdu پیسہ paisa, the name of a small coin; it also means 'paisa'.
    xkz: ["tiru", "tiru"],  // Related to Dzongkha ཏི་རུ ti ru. No image is recorded for it, so it counts as a word of its own.
    txg: ["𘔭", "dzjɨj˧"],  // No image is recorded for it, so it counts as a word of its own.
    ilo: ["kuarta", "ˈkwaɾta"],  // Borrowed from Spanish cuarta; Cebuano and Waray have the same word.
    tru: ["ܟܠܠܐ", "kalla"],  // No image is recorded for it, so it counts as a word of its own.
    osc: ["eitiuvam", "eitiuwam"],  // Attested in the accusative; it also means 'a fine'. Its origin is uncertain (de Vaan suggests 'that which goes', livestock, then money), so it counts as a word of its own.
    rgn: ["dinêṟ", "diˈneːr"],  // The same word as Italian denaro, from the Roman dēnārius.
    ttj: ["ensimbi", "ensíːmbi"],  // First the cowrie shell, once used as money; from Proto-Bantu *ncímbɪ́ 'iron; cowry'.
    ii: ["ꎆꃀ", "dʐɯ˧˧ mo˨˩"],  // No image is recorded for it, so it counts as a word of its own.
    guc: ["neerü", "neːrɨ"],  // No image is recorded for it, so it counts as a word of its own.
    cho: ["iskʋli", "iskəli"],  // Borrowed from French escalin, an old coin.
    shi: ["ⴰⵇⴰⵔⵉⴹ", "aqaridˤ"],  // Borrowed from Arabic قيراط 'carat', an old coin; its first sense is 'copper coin'.
    akk: ["𒆬𒌓", "kaspu"],  // The word for silver, also money; written with the logogram KUG.BABBAR.
    mch: ["jüdata", "hʷɨɾ̠aːta"],  // Borrowed from Spanish plata 'silver, money'.
    cay: ["ohwíhsdaʼ", "ohwíhsdaʔ"],  // Compare Mohawk ohwístaʼ; no image is recorded for it.
    dng: ["чян", "tɕʰiæ̃˨˦"],  // Cognate with Chinese 錢 qián.
    mez: ["sūniyan", "suːnijan"],  // From Proto-Algonquian *šoᐧliyaᐧw 'money, silver'; it still means both.
    tiw: ["wurrupiya", "wuɾupija"],  // From Makasar rupia, ultimately the rupee, a silver coin.
    kpy: ["пылвынто", "pəlvənto"],  // No image is recorded for it, so it counts as a word of its own.
    rki: ["ဖေ့သာ", "pʰḭθà"],  // Likely borrowed from Hindi पैसा paisā.
    iru: ["paṇa", "paɳa"],  // Borrowed from Sanskrit पण paṇa, like Tamil பணம்.
    acw: ["فلوس", "fuluːs"],  // Route by resemblance to the neighbouring forms; no etymology of its own.
    li: ["Mönnt", "mønt"],  // From Latin monēta.
    ki: ["mbeca", "ᵐbɛːɕaꜜ"],
    mui: ["sén", "sen"],  // Borrowed from Dutch cent.
    mnw: ["ဗဳ", "pi̤"],
    ko_kp: ["돈", "ton"],
    ko_bus: ["돈", "ton"],
    ko_yb: ["돈", "ton"],
    en_south: ["money", "ˈmʌnɪ"],
    en_ie: ["money", "ˈmʌnɪ"],
    fr_qc: ["argent", "aʁʒɑ̃"],
    fr_be: ["argent", "aʁʒɑ̃"],
    fr_ch: ["argent", "aʁʒɑ̃"],
    ko_hg: ["돈", "ton"],
    ko_jl: ["돈", "ton"],
    lij_t: ["palanche", "paˈlaŋke"],
    sr: ["новац", "nǒʋats"],  // From nov 'new', after a new coinage; паре is the informal word.
    bs: ["novac", "ˈnoʋats"],  // From nov 'new', after a new coinage; pare is the informal word.
    en_nz: ["money", "ˈmɐni"],  // The same word as standard English.
    en_scouse: ["money", "ˈmʊnɪ"],  // The same word as standard English.
    pt_br: ["dinheiro", "dʒĩˈɲejɾu"],  // The same word as European Portuguese.
    pt_cv: ["dinheiro", "diˈɲejɾu"],  // The same word as European Portuguese.
    pt_mo: ["dinheiro", "diˈɲɐjɾu"],  // The same word as European Portuguese.
    ja_osa: ["お金", "okane"],  // O- + kane 'metal'; the national word, which Osaka speech uses as well.
    ja_hak: ["お金", "okane"],  // O- + kane 'metal'; the national word, which Hakata speech uses as well.
    ja_kyo: ["お金", "okane"],  // O- + kane 'metal'; the national word, which Kyoto speech uses as well.
    ja_hir: ["お金", "okane"],  // O- + kane 'metal'; the national word, which Hiroshima speech uses as well.
    ja_kg: ["お金", "okane"],  // O- + kane 'metal'; the national word, which Kagoshima speech uses as well.
    ja_sd: ["お金", "oɡane"],  // O- + kane 'metal'; the national word, which Sendai speech uses as well, with the Tohoku voicing of k.
    zh_tw: ["錢", "tɕʰjɛn˧˥"],  // 錢, first the name of a coin. The standard word, used in Taiwan as well; reading as the zh row's own cell.
    zh_db: ["钱", "tɕʰjɛn˨˦"],  // 钱, first the name of a coin. The standard word, which Northeastern Mandarin uses as well; reading as the zh row's own cell (Northeastern Mandarin reads these words as the standard does).
    vi_c: ["tiền", "tiəŋ˦˨"],  // The same word as standard Vietnamese.
    vi_s: ["tiền", "tiəŋ˨˩"],  // The same word as standard Vietnamese.
    ar_eg: ["فلوس", "filuːs"],  // Plural of fils, a small coin, from Byzantine Greek follis.
    ar_gulf: ["فلوس", "fluːs"],  // Plural of fils, a small coin, from Byzantine Greek follis.
    ar_sa: ["فلوس", "fluːs"],  // Plural of fils, a small coin, from Byzantine Greek follis.
    ar_iq: ["فلوس", "fluːs"],  // Plural of fils, a small coin, from Byzantine Greek follis.
    ar_ma: ["فلوس", "fluːs"],  // Plural of fals, a small coin, from Byzantine Greek follis.
    ar_tn: ["فلوس", "fluːs"],  // Plural of fals, a small coin, from Byzantine Greek follis.
    ar_jo: ["مصاري / فلوس", "masˤaːri / fluːs"],  // Plural of maṣri 'Egyptian': first the Egyptian coins.; Second word فلوس: English Wiktionary, فلوس, South Levantine Arabic section (ajp). Pronunciation flūs /fluːs/.
    ar_ps: ["مصاري", "masˤaːri"],  // Plural of maṣri 'Egyptian': first the Egyptian coins.
    ar_lev: ["مصاري", "masˤaːɾi"],  // Plural of maṣri 'Egyptian': first the Egyptian coins.
    ar_sy: ["مصاري", "masˤaːri"],  // Plural of maṣri 'Egyptian': first the Egyptian coins.
    ar_lb: ["مصاري", "masˤaːɾi"],  // Plural of maṣri 'Egyptian': first the Egyptian coins.
    ar_sd: ["قروش", "ɡuruːʃ"],  // Plural of qirš 'piastre', from Ottoman Turkish.
    el_koi: ["ἀργύριον", "arˈɡyrion"],
    la_late: ["pecunia", "peˈkunja"],
    egy_dem: ["ḥḏ", "hat"],
    vi_mid: ["tiền", "tiən˨˩"],
    mn_cn: ["ᠵᠣᠭᠤᠰ", "dʒɔːs"],
    adx: ["དངུལ", "hŋu"],  // Also 'silver'.
    khg: ["དངུལ", "ŋu˥˥"],  // Also 'silver'.
    mjg: ["seeri", "seːri"],
    mvf: ["seeri", "seeri"],
    peh: ["miaŋgu", "miaŋɡu"],
    ybe: ["menik", "menik"],
    ahk: ["pyu", "pʰju˥"],  // Also 'silver' and 'white'.
    atb: ["ngùn", "ŋun˥˩"],
    blr: ["ka31 mɨi51", "ka˧˩ mɨi˥˩"],  // IDS 801 Bulang (Peiros) ka.31 mɨi.51, the doculect this row's other IDS cells come from.
    bru: ["práq", "praʔ"],  // Also the word for silver.
    duu: ["ŋul", "ŋul"],  // The same word as silver.
    ers: ["badʐɛ", "ba˥˥dʐɛ˥˥"],  // No image is recorded for it, so it counts as a word of its own.
    hmn: ["nyiaj", "ɲia˥˨"],  // Wiktionary (White Hmong) nyiaj 'silver; money, cash', from Proto-Hmongic *ɲʷi̯ən 'silver', a loan of Middle Chinese 銀 (Ratliff 2010). A reader also gives txiaj, from Chinese 錢; no written source found yet.
    hni: ["piul", "pʰju˥˥"],
    jiu: ["phu31lo31", "pʰu˧˩lo˧˩"],  // phu31 is the silver word (phɹu31).
    kdt: ["praʔ", "praʔ"],
    kjg: ["kmuːl", "kmuːl"],
    kmc: ["sin212", "sin˨˩˨"],  // Borrowed from Chinese 钱.
    kxm: ["ប្រាក់", "praʔ"],
    lhu: ["phu", "pʰu"],  // Sun 1991 (Black Lahu) phu³³, the same word as silver. Spelling is derived: tone marks converted using the row's own pairs (53 ^, 54 ^ʼ, 31 grave, 35 acute, 21 grave with glottal, 11 macron).
    lic: ["tsi:n1", "tsiːn˥˧"],  // From Chinese 錢.
    lis: ["phu", "pʰu˦˦"],
    mlm: ["phjau5", "pʰjau˦˦"],
    mra: ["sa taŋ", "sa taŋ"],  // Thai satang, the coin.
    mtq: ["xiến", "siən"],
    nuf: ["ŋui35ɑ55", "ŋui˧˥ɑ˥˥"],  // The same word as silver.
    nxq: ["jelye", "tɕə˥ʑə˧"],  // Sun 1991 (Lijiang Naxi) tɕə⁵⁵ʑə³³. Naxi spelling is derived; the source is IPA.
    prk: ["māe", "ma̤ɯ"],
    th_isan: ["เงิน", "ŋɤn˧˥˨"],  // The same word as silver.
    tji: ["tongqian", "tʰoŋ˨˩tɕʰian˨˩"],  // Chinese 铜钱, copper coins.
    wbm: ["mau", "maɯ"],
    yiz: ["ʐimo", "ʐi˨˨mo˨˨"],
    agt: ["pirak", "pirak"],  // Also silver.
    bik: ["kwarta", "ˈkwaɾta"],
    bjn: ["duit", "duit"],
    bts: ["duit", "duit"],
    cbk: ["cen", "sen"],  // from Hokkien 錢 chîⁿ
    cia: ["doi", "doi"],
    gor: ["doyi", "doji"],
    hil: ["kwarta", "ˈkwaɾta"],
    ivv: ["kartos", "kartos"],  // From Spanish cuartos 'coins'.
    mad: ["pèssè", "pɛssɛ"],
    mak: ["doeʼ", "ˈdoeʔ"],  // From Dutch duit, a small coin.
    min: ["pitih", "pitih"],  // From pitis, an old small coin.
    mrw: ["pirak", "pirak"],  // Also silver.
    pam: ["salapi", "salapi"],  // The same word as Tagalog salapi.
    pyu: ["paisu", "paisu"],
    pzh: ["paray", "paɾaj"],
    sda: ["doiʼ", "doiʔ"],  // From Dutch duit, a small coin.
    trv: ["pila", "pila"],
    acn: ["ŋui55", "ŋui˥˥"],  // The same word as 'silver'.
    bgq: ["पीसा", "piːsaː"],
    gu: ["પૈસા", "ˈpəisaː"],
    kac: ["gumhpraw", "kum˧˩pʰʒo˧˩"],  // Also 'silver'.
    kgg: ["gimi", "ɡimi"],  // Watters traces it to gimi haq, 'female leaf'.
    kha: ["ka tyngka", "ka təŋka"],
    lif: ["ᤕᤠᤱ", "jaŋ"],
    mwr: ["रूपिया", "ruːpijaː"],
    nag: ["poisa", "poisa"],
    njo: ["sen", "sen"],  // No image is recorded for it, so it counts as a word of its own.
    nmf: ["lupa", "lupa"],
    nzm: ["boisa", "boisa"],
    rkt: ["টাকা", "ʈaka"],
    syl: ["টেকা", "ʈexa"],
    tdh: ["खउलुङ", "kʰauluŋ"],
    thr: ["पैसा", "pɛːsaː"],
    twm: ["ŋyː55", "ŋyː˥˥"],
    el_grc: ["ἀργύριον", "arɡýrion"],
    el_kath: ["χρήματα", "ˈxrimata"],
    xib: ["śalir", "salir"],  // śalir is read as 'money, coin' (perhaps silver money) from coin legends like iltiŕta-śalir-ban and from sums on lead plaques.
    cnh: ["tangka", "taŋka"],
    hne: ["पईसा", "pəisaː"],
    ksw: ["စ့", "se"],
    lus: ["pawisa", "pɔisa"],  // Borrowed from Hindi paisā, a coin.
    nia: ["kefe", "kefe"],
    ar_qur: ["مال", "maːl"],
    cop: ["ϩⲁⲧ", "hat"],
    egy: ["𓌉𓋞𓈓", "hedʒ"],  // There were no coins yet; prices were reckoned in weights of silver, and ḥḏ 'silver' later became Coptic ϩⲁⲧ 'money'.
    hbo: ["כסף", "ˈkɛsɛf"],
    he_mis: ["מעות", "maˈʕot"],
    oar: ["כסף", "kasp"],
    sux: ["𒆬𒌓", "kuɡbabːar"],
    xpu: ["𐤊𐤎𐤐", "kasp"],
    hy_grab: ["արծաթ", "aɾtsatʰ"],
    sog: ["pn", "pan"],
    txb: ["𑀘𑀸𑀦𑁂", "tɕaːne"],
    eve: ["мэӈэн", "məŋən"],  // The same word means silver; from Mongolic *meŋgün.
    ja_oki: ["銭", "dʑiɴ"],
    jam: ["moni", "mɔni"],
    kim: ["моӈгүн", "moŋɡyn"],  // The same word as silver.
    koy: ["deenga", "diːnɡa"],  // From Russian деньги.
    orh: ["dʒiɣa", "dʒiɣa"],
    h_tagalog: ["ᜐᜎᜉᜒ", "salaˈpiʔ"],
    h_vedic: ["निष्क", "niʂkɐ"],  // There were no coins yet; a niṣka, a gold neck-piece, was the Rigveda's measure of wealth and gift, and later the name of a coin.
    obr: ["ငုယ်", "ŋuj"],  // Pagan reckoned prices in weighed silver; ငုယ် is that silver.
    pi: ["कहापण", "kahaːpaɳa"],
    sa: ["धन", "dʱɐnɐ"],
    sa_edu: ["धनम्", "dʱɐnɐm"],
    sukh: ["เงิน", "ŋɤn"],  // Sukhothai traders paid in silver; เงิน 'silver' is the word that later came to mean money.
    xct: ["དངུལ", "dŋul"],
    xct_litpr: ["དངུལ", "ŋyː"],
    abq: ["ахча", "aχtɕa"],
    doi: ["पैसा", "pɛːsaː"],
    kaa: ["aqsha", "aqʃa"],
    khv: ["ос", "os"],
    pnb: ["پیسہ", "pɛːsaː"],
    skr: ["پیسہ", "pɛːsaː"],
    sva: ["თეთრ", "tʰetʰr"],  // Literally "white", the old Georgian silver coin tetri.
    och: ["錢", "*N-ts[a][n]"],
    vi_han: ["錢", "tiən˨˩"],
    vi_nom: ["錢", "tiən˨˩"],
    xqa: ["yarmaq", "jarmaq"],
    zh_tang: ["錢", "dzian"],
    zh_wenyan_edu: ["錢", "tsʰiːn˨˩"],
    zh_yuan: ["錢", "tsʰiɛn"],
    ja_chu: ["銭", "ʑeni"],
    ja_edo: ["金", "kane"],
    ja_heian: ["銭", "seni"],
    ja_kanbun: ["錢", "zeni"],
    ko_em: ["돈", "ton"],
    ko_mid: [":돈", "ton"],
    azb: ["پول", "pul"],
    kry: ["pul", "pul"],
    qxq: ["para", "pɑˈrɑ"],
    tig: ["ማል", "mal"],  // Also 'property, wealth'.
    de_lut: ["Geld", "ɡɛlt"],
    en_em: ["money", "ˈmʊni"],
    gmh: ["gelt", "ɡɛlt"],  // It also meant payment or income, its older sense.
    goh: ["skaz", "skats"],
    non: ["fé", "feː"],
    bm: ["wari", "wari"],
    dje: ["nooru", "noːru"],
    ff: ["kaalisi", "kaːlisi"],
    mlq: ["wori", "woɾi"],
    ses: ["nooru", "noːru"],
    siz: ["ləgṛúʃ", "ləɡˈrˤuʃ"],
    ttq: ["azrǝf", "azˤrəf"],
    tzm: ["ⵉⴷⵔⵉⵎⵏ", "idrimn"],
    es_sgl: ["dinero", "diˈneɾo"],
    fr_class: ["argent", "arʒɑ̃"],
    it_dan: ["danari", "daˈnari"],
    mga: ["argat", "ˈarɣəd"],
    ohu: ["pénz", "peːnz"],
    dag: ["liɣiri", "liɣiri"],  // The plural of laɣifu, the cowry shell once used as coin.
    deg: ["okpoki", "okpoki"],
    dnj: ["wʌ́ʌ̏", "wʌ́ʌ̏"],  // Also silver, the metal.
    dyu: ["wari", "wari"],
    ekp: ["ọwayị", "ɔwajɪ"],
    fon: ["akwɛ́", "akʷɛ́"],
    ibb: ["akuk", "akuk"],
    izz: ["okpoga", "okpoɡa"],
    kbp: ["liidiye", "liːdije"],
    kpe: ["sɛŋ-kau", "sɛŋ kau"],
    kri: ["mɔni", "mɔni"],
    maw: ["ligri", "liɡri"],  // The plural of la'afu, the cowry shell once used as coin.
    spp: ["wyɛ́rɛŋi", "wjɛ́rɛŋi"],
    sus: ["kɔbiri", "kɔbiri"],
    tem: ["akala", "akala"],  // No image is recorded for it, so it counts as a word of its own.
    tiv: ["inyaregh", "iɲareɣ"],
    chb: ["nyia", "nɨia"],  // The word nyia meant precious metal, gold and silver, and so money.
    nci: ["tomīn", "ˈtomiːn"],
    qwc: ["qullqi", "quʎqi"],  // Qullqi is silver; the colonial dictionaries also give it for coined money.
    p_hmx: ["*dzi̯en", "dzi̯en"],  // Borrowed from Chinese 錢.
    bem: ["indalama", "indalama"],
    bum: ["moné", "mone"],
    dbq: ["cedè", "tʃedè"],
    kam: ["mbesa", "mbɛsa"],  // Like Swahili pesa, from Hindustani paisā.
    kde: ["dihela", "dihela"],
    kmb: ["kitadi", "kitadi"],
    kr: ["kunguna", "kuŋɡuna"],
    lue: ["lumbongo", "lumboŋɡo"],
    lun: ["mali", "mali"],
    luo: ["pesa", "pesa"],  // Through Swahili pesa, from Hindustani paisā (a coin).
    mas: ["ɛmpisai", "ɛmpɪsai"],
    sg: ["nginza", "ŋɡinza"],
    sid: ["woxe", "wotʼe"],
    tll: ["falanga", "falaŋɡa"],  // From the franc.
    her: ["otjimariva", "otʃimariva"],
    kqn: ["mali", "mali"],  // As Zulu imali, from Swahili mali, Arabic مال 'wealth'.
    loz: ["sheleñi", "ʃeleŋi"],
    nbl: ["imali", "imali"],
    ndc: ["mare", "mare"],
    seh: ["kobiri", "kobiri"],
    ssw: ["imali", "imali"],
    swb: ["marike", "marike"],
    toi: ["mali", "mali"],
    ts: ["mali", "mali"],  // As Zulu imali, from Swahili mali, Arabic مال 'wealth'.
    umb: ["olombongo", "olomboŋɡo"],
    vmw: ["musurukhu", "musuɾukʰu"],
    yao: ["mbiya", "mbija"],
    fra_jer: ["sou", "su"],
    frr: ["giilj", "ɡiːlʲ"],  // Route by resemblance to the neighbouring forms (German Geld, West Frisian jild); no etymology of its own.
    fur: ["bêçs", "beːtʃs"],
    lmo: ["danee", "daˈneː"],  // Route by resemblance to the neighbouring forms (Italian denaro, Spanish dinero); no etymology of its own.
    nrf: ["sou", "su"],
    oc: ["argent", "aɾˈdʒen"],
    pms: ["dné", "dne"],
    acf: ["lajan", "laʒã"],
    djk: ["moni", "moni"],
    srm: ["mö́ni", "mɔ́ni"],
    fit: ["raha", "ˈrɑhɑ"],
    ie: ["moné", "moˈne"],
    prg: ["penningans", "ˈpeninɡans"],
    sco: ["siller", "ˈsɪlər"],
    vro: ["raha", "ˈrɑhɑ"],
    agu: ["poq", "poq"],
    bzj: ["moni", "moni"],
    chf: ["takʼin", "takʼin"],
    ctu: ["takʼiñ", "takʼiɲ"],  // Also 'metal'.
    hch: ["tumini", "tumini"],
    itz: ["takʼin", "takʼin"],
    mam: ["pwaq", "pwaq"],
    ngu: ["tomin", "ˈtomin"],
    nhe: ["tomi", "ˈtomi"],  // From Spanish tomín, an old coin.
    nhw: ["tomi", "ˈtomi"],  // From Spanish tomín, an old coin.
    nhx: ["tomi̱n", "tomiːn"],  // From Spanish tomín, an old coin.
    poh: ["tumiin", "tumiːn"],
    toc: ["tumin", "tumin"],
    tsz: ["tumina", "tumina"],
    tzh: ["takʼin", "takʼin"],  // Also 'metal, iron'.
    yua: ["taakʼin", "taːkʼin"],
    zap: ["bidxichi", "bidʒitʃi"],
    abe: ["môni", "mɔ̃ni"],
    chy: ["maʼkaata", "maʔkaːta"],  // Also 'metal'.
    cr: ["ᓲᓂᔮᐤ", "soːnijaːw"],
    hai: ["dáalaa", "dɑ́ːlaː"],
    mic: ["suliewei", "suliewej"],
    tlh: ["Huch", "xutʃ"],
    tok: ["mani", "ˈmani"],
    tsi: ["daala", "daːla"],
    agr: ["kuichik", "kuˈitʃik"],
    arn: ["plata", "plata"],
    bor: ["diero", "dieɾo"],
    cag: ["peso", "peso"],
    cak: ["pwäq", "pwəq"],
    car: ["pyrata", "pɨɾata"],  // Borrowed from Spanish plata 'silver'.
    crt: ["ot-ʔa", "otʔa"],  // Built on ot 'silver, iron'.
    cuk: ["mani", "mani"],
    emp: ["parata", "paɾata"],
    gn: ["pirapire / viru", "piɾapiˈɾe / ʋiˈɾu"],  // Literally 'fish skin' (pira + pire).; second word viru: English Wiktionary, 'viru' (Paraguayan Guaraní) https://en.wiktionary.org/wiki/viru (2026-12-17)
    guu: ["pɾata", "pɾata"],
    jup: ["jénu", "jénu"],
    kgp: ["jãnkamy", "jãnkamɨ"],
    kpj: ["nieru", "nieru"],  // From Portuguese dinheiro.
    moc: ["lam", "lam"],
    pbb: ["vxyu", "βʲu"],
    plg: ["laikawa", "laikawa"],
    quy: ["qullqi", "quʎqi"],
    quz: ["qullqi", "ˈquʎqi"],
    rap: ["moni", "moni"],  // From English money.
    rar: ["moni", "moni"],
    shp: ["koriki", "koɻiki"],
    tca: ["dĩẽru", "dĩẽɾu"],  // From Spanish dinero.
    tob: ["alom", "alom"],
    trn: ["prata", "pɾata"],  // Borrowed from Spanish plata 'silver'.
    tue: ["dĩyeru", "dĩˈjeɾu"],  // From Portuguese dinheiro.
    ty: ["moni", "moni"],
    xav: ["robʼuiprazé", "ɾɔbʔuipɾaˈzɛ"],  // Literally 'thing for buying'.
    bbl: ["ტათებ", "tʼateb"],  // The same word as 'silver'.
    bi: ["mane", "mane"],  // From English money; vatu, the currency, is also used for money.
    bzh: ["monë", "mone"],
    enq: ["muni", "muni"],
    gil: ["mwane", "mʷane"],  // Borrowed from English money.
    ho: ["moni", "moni"],  // From English money.
    hui: ["muni", "muni"],  // From English money, as Tok Pisin mani.
    hwc: ["money", "mʌni"],
    iso: ["ugho", "uɣo"],
    kmu: ["mone", "mone"],
    mai: ["पैसा", "pɛːsaː"],
    mbc: ["pɨrata", "pɨrata"],
    meu: ["moni", "moni"],
    mpj: ["mani", "mani"],
    mxv: ["xuʼun", "ʃuʔun"],
    nys: ["boya", "boja"],  // The same word means stone.
    piu: ["mani", "mani"],
    pmy: ["uang", "ˈuaŋ"],
    pon: ["mwohni", "mʷoːni"],
    roo: ["moni", "moni"],
    tcs: ["mani", "mani"],
    toj: ["takʼin", "takʼin"],
    wbp: ["tala", "tala"],
    yux: ["поҥдэ", "poŋdə"],
    acu: ["kuikia", "kuikia"],
    ake: ["pïrata", "pɨɾata"],
    crk: ["ᓲᓂᔮᐤ", "soːnijaːw"],
    gym: ["ngwian", "ŋwian"],
    ixl: ["puaj", "puaχ"],
    kos: ["mani", "mani"],
    kxv: ["ṭaka", "ʈaka"],
    maz: ["merio", "meɾio"],
    nch: ["tomi", "ˈtomi"],
    otq: ["bojä", "bohã"],
    quc: ["pwaq", "pwaq"],
    wal: ["miishshaa", "miːʃːaː"],
    bzd: ["inuköl", "inukʊl"],
    djr: ["rrupiya", "rupija"],  // From Makassarese rupia, a coin name.
    huv: ["tomiün", "tomiɨn"],  // From Spanish tomín, a coin.
    jiv: ["kuit", "kuit"],
    mcf: ["piucquid", "pjukkid"],
    yle: ["ndapî", "ɳɖapɨ"],  // Also the island's shell money.
    arq: ["دراهم", "draːhəm"],
    cab: ["seínsu", "ˈseinsu"],  // From English cents.
    th_n: ["เงิน", "ŋɤn˧"],
    xed: ["tsedi", "tsedi"],  // Also means silver.
    fai: ["moni", "moni"],
    tmh: ["ⴰⵥⵔⴼ", "azˤrəf"],
    bci: ["sika", "sika"],
    jbo: ["jdini", "ˈʒdini"],
    mus: ["cvto-kunawv", "tʃəto konawə"],  // Literally 'stone beads'.
    nzi: ["ezukoa", "ezukoa"],
    efi: ["okuk", "okuk"],
    gcf: ["lajan", "laʒã"],
    pag: ["kuarta", "kwaɾta"],
    tcy: ["ದುಡ್ಡು", "duɖɖu"],
    wls: ["paʻaga", "paʔaŋa"],
    ach: ["cente", "tʃɛntɛ"],
    ada: ["sika", "sika"],
    aja: ["eho", "eho"],
    fan: ["mono", "mono"],
    gaa: ["shika", "ʃika"],
    kxc: ["kaasha", "kaːʃa"],
    mos: ["ligdi", "liɡdi"],
    tvl: ["tupe", "tupe"],
    win: ["žuura", "ʒuːɾa"],
    kea: ["dinheru", "diˈɲeɾu"],
    kj: ["oshimaliwa", "oʃimaliwa"],
    nez: ["kícuy", "kítsuj"],
    ng: ["oshimaliwa", "oʃimaliwa"],
    ngl: ["ekhorowa", "ekʰoɾowa"],
    omc: ["xllaxll", "ɬaɬ"],
    akb: ["hepeng", "hepeŋ"],
    bbc: ["hepeng", "hepeŋ"],
    bug: ["dowi", "dowi"],
    ljp: ["duit", "duit"],
    nij: ["duit", "duit"],
    sas: ["képéng", "kepeŋ"],
    niu: ["tupe", "tupe"],
    bho: ["पइसा", "pəisaː"],
    xmf: ["ფარა", "pʰara"],
    bxd: ["ŋø55", "ŋø˥˥"],  // The word for silver, also used for money (Wiktionary).
    mmd: ["phja:u5", "pʰjaːu˦˦"],
    swi: ["ɕen2", "ɕen˧˩"],
    lua: ["makuta", "makuta"],
    rup: ["pãradzi", "pəˈradzi"],
    bej: ["ashta", "aʃta"],
    hak_hl: ["錢", "tsʰien˥˥"],
    hak_tw: ["錢", "tsʰien˩˩"],
    nan_qz: ["钱", "tsĩ˨˦"],
    yue_ts: ["钱", "tʰen˨˨"],
    zh_cd: ["钱", "tɕʰiɛn˨˩"],
    zh_hf: ["钱", "tɕʰĩ˦˥"],
    zh_jn: ["钱", "tɕʰiɛ̃˦˨"],
    zh_tj: ["钱", "tɕʰian˦˥"],
    zh_wh: ["钱", "tɕʰiɛn˨˩˧"],
    zh_xa: ["钱", "tɕʰiã˨˦"],
    ssy: ["maal", "maːl"],
    hak_cn: ["钱", "tsʰien˩˩"],
    nan: ["錢", "tsĩ˨˦"],  // 銀 gîn 'silver' is also used for money, as in 偌濟銀 'how much' (Wiktionary 銀: cash, money).
    nan_ph: ["錢", "tsĩ˨˦"],
    nan_xm: ["钱", "tsĩ˨˦"],
    nan_zz: ["钱", "tsĩ˩˧"],  // The colloquial reading of 錢; 鐳 lûi is also said.
    ar_ye: ["زلط", "ˈzalatˤ"],
    ja_aom: ["じぇんこ", "dʑeŋko"],
    ayl: ["فلوس", "fluːs"],
    nan_te: ["镭", "lui˥˥"],  // Originally 'copper cash'.
    wuu_hz: ["钞票", "tsʰɔ˥˧ pʰiɔ˦˦˥"],  // Literally 'banknote'.
    wuu_wz: ["钞票", "tsʰuɔ˧˧ pʰiɛ˥˨"],  // Literally 'banknote'.
    zh_jh: ["钱 / 钞票", "tɕʰian˩˧ / tsʰaɔ˧˩ pʰiaɔ˦˦"],  // Second word 钞票: en.wiktionary Module:dialect_synonyms/zh/錢 (Nanjing, Yangzhou); IPA: MCPDict 南京新派字表 钞 tsʰaɔ 阴平 (~票), 票 pʰiaɔ 去
    zh_nj: ["钞票", "tʂʰɔ˧˩ pʰiɔ˦"],  // Literally 'banknote'.
    mix: ["xuʼun", "ʃũ̌ʔũ̄"],
    mixtec: ["xuʼun", "ʃuʔũ"],
    ote: ["bojä", "bohã"],
    cpx: ["镭", "lui˥˧˧"],  // Borrowed from Malay duit, from Dutch duit, a copper coin.
    usp: ["pwaq", "pwaq"],
    cni: ["kireki", "kiɾeki"],
    dak: ["mázaska", "mázaska"],  // 'white metal', silver
    din: ["wëu", "weu"],
    fud: ["falā", "falaː"],
    hop: ["siiva", "siːva"],  // also 'metal'
    kln: ["robisiek", "robisiek"],
    mrq: ["moni", "moni"],
    nus: ["yio̱w", "jiɔw"],
    sdo: ["duit", "duit"],
    suk: ["hela", "hela"],
    teo: ["ikapun", "ikapun"],
    awa: ["पइसा", "pəisaː"],
    bfq: ["ɦəɳə", "ɦəɳə"],  // Linguistic Survey of India, Tamil Nadu, Badaga chapter p. 136 "ɦəɳə money" (review 874)
    bgc: ["पईसा", "pəisaː"],
    gbm: ["पैसा", "pɛsaː"],
    gum: ["an", "an"],
    gun: ["peráta", "peˈɾata"],
    kfr: ["પૈસો", "pəisoː"],
    ter: ["tiûketi", "tiˈuːketi"],
    xnr: ["पैसा", "pɛːsaː"],
    mdh: ["kulta", "kulta"],
    mni: ["ꯁꯦꯟ", "sen"],  // Sharma, Learners' Manipuri-English Dictionary (DSAL) ꯁꯦꯟ sen /sen/ 'money', variant sel; a homonym sen means 'bell metal; metal'. Was ꯁꯦꯜ sel.
    mzh: ["chinaj tʼoj", "tʃinax tʼox"],
    rtm: ["mone", "mone"],
    tkl: ["tupe", "tupe"],
    bsq: ["wíɖí", "wíɖí"],
    men: ["navo", "navo"],
    mnk: ["kodoo", "kodoː"],
    nds: ["Geld", "ɡɛlt"],
    bnn: ["sui", "sui"],  // No image is recorded for it, so it counts as a word of its own.
    mhy: ["duwit", "duwit"],  // From Dutch duit, the name of a small coin.
    tay: ["pilaʼ", "pilaʔ"],  // No image is recorded for it, so it counts as a word of its own.
    hif: ["paisa", "pɛːsaː"],
    hoc: ["taka", "ʈaka"],  // From the old coin name ṭaṅka (rupee).
    clk: ["e55ŋi55", "e˥˥ŋi˥˥"],  // No image is recorded.
    sc: ["dinare", "diˈnare"],
    wa: ["cwårs", "kwɔːʀ"],  // The plural of cwår, an old coin.
    tdd: ["ᥔᥨᥝᥴ", "so˧˥"],
    guz: ["ebesa", "ɛβɛːsa"],
    akl: ["kwarta", "ˈkwaɾta"],
    krj: ["kwarta", "kwaɾta"],
    jra: ["prăk", "pɾak"],
    rad: ["prăk kăk", "prak kak"],  // also ngăn đah
    rsk: ["пенєж", "ˈpɛɲɛʃ"],
    izh: ["raha", "ˈrɑhɑ"],
    shu: ["قرس", "ɡurus"],  // From قرش, a coin
    btx: ["duit", "duit"],  // also sen
    mqy: ["séng", "seŋ"],  // also doi, ringgi
    cng: ["dzi ku", "dzi ku"],  // lexibank suntb (Qiang, Mawo).
    gqu: ["piŋ13", "piŋ˩˧"],  // IDS (Qau Kelao).
    shx: ["tsʰin31", "tsʰin˧˩"],  // lexibank chenhmongmien (She).
    dds: ["kɛɛlɛ", "kɛːlɛ"],  // lexibank baf2 (Donno So).
    ale: ["qichitix̂", "qitʃitiχ"],  // NorthEuraLex (Dellert et al. 2020, lexibank CLDF), Aleut [ale], concept 422_money: qichiti-x́ (review 875: row rebuilt in Alaskan Latin, Eastern)
    hay: ["amahela", "amaela"],  // Kaji, S. (1998) Haya Vocabulary (ハヤ語語彙集), ILCAA, Tokyo Univ. of Foreign Studies, https://tufs.repo.nii.ac.jp/record/2001.
    bah: ["money", "mʌni"],  // Holm & Shilling (1982) Dictionary of Bahamian English (archive.org dictionaryofbaha00holm, full-text search).
    blk: ["ရွဉ်", "rə̤n˧˩"],  // English Wiktionary Pa'o Karen lemmas; Luangthongkum Karen (CLDF luangthongkumkaren, Northern Pa-O); LSI Taungthu.
    dyo: ["bagori", "baɡori"],  // Sapir, J.D. & B. Goudjabi, Kujamaat Jóola–French–English Dictionary (1994–2011), https://uva.theopenscholar.com/kujamaat.
    ets: ["ikpeghọlọ", "ikpeɣɔlɔ"],  // Elimelech, B. (1976) A Tonal Grammar of Etsako, UCLA Working Papers in Phonetics 35, Appendix A 'A Comparative Wordlist'.
    hno: ["پیسے", "pɛːseː"],  // Bashir & Conners (2019) A Descriptive Grammar of Hindko, Panjabi, and Saraiki (archive.org copy).
    luz: ["pil", "pil"],  // Persian Wikipedia 'گویش لری جنوبی' vocabulary table (https://fa.wikipedia.org/wiki/لری_جنوبی).
    vmf: ["Geld", "ɡɛld"],  // Fränkisches Wörterbuch (WBF, BAdW) via Bayerns Dialekte Online.
    mwk: ["wori", "woɾi"],  // Creissels 2009, Le malinké de Kita (via EvoLex Mande comparative dictionary, V. Vydrin).
    adi: ["abal", "abal"],  // Pertin, Osik (2009) Adi Dictionary (Gomusune), partial A–M (rogerblench.info; archived https://web.archive.org/web/20150.
    agq: ["úkúa", "úkúa"],  // Attia, Lilian Mbi (2004) Borrowing and Standardization in Aghem, Maîtrise dissertation, University of Yaoundé I (MPI Lan.
    aiw: ["solli", "solːi"],  // Aaraph-Amraph-Ingliz Kaps'et Keez, Qasstemissi Shirik (Aari-Amharic-English Vocabulary List, 2nd ed., Kyoto Univ., 2023;.
    ker: ["soloy", "sōlɔ́j"],  // Pearce, Mary (2007) The interaction of tone with voicing and foot structure: evidence from Kera phonetics and phonology..
    mkz: ["lawa", "lawa"],  // Correia, Adérito J. (2011) Describing Makasae: a Trans-New Guinea language of East Timor. PhD thesis, University of West.
    alq: ["shòniyà", "ʃoːnijaː"],  // McGregor, Ernest. Algonquin Pocket Dictionary (Kitigan Zibi Anishinabeg, 2021 ed. of the Algonquin Lexicon), https://kit.
    dbl: ["mani", "ˈmani"],  // Dixon, R. M. W. (2025) The Anatomy of Avoidance, Data base 2: Complete lexicon of Dyirbal Jalnguy (De Gruyter), col. 6 =.
    kqz: ["marib", "marib"],  // du Plessis, Menán (2018) Kora: A Lost Khoisan Language of the Early Cape and the Gariep (UNISA Press), ch. 6 Kora-Englis.
    kaw: ["ꦥꦶꦫꦏ꧀", "pirak"],  // Wiktionary Old Javanese pirak (Austroasiatic loan, cf. Khmer ប្រាក់) "pirak — Noun: silver; money (syn. artha, dhana, pisis ...); wealth" https://en.wiktionary.org/wiki/pirak; IPA: Regular transliteration pirak, row convention (final consonant with pangkon)
    cmg: ["ᠮᠥᠩᠭᠦ", "møŋɡy"],  // en.wiktionary мөнгө (Mongolian script ᠮᠥᠩᠭᠦ mönggü) "ᠮᠥᠩᠭᠦ (mönggü): 1. silver 2. money" IPA: Row's style: ö = ø, ü = y, ng = ŋ (ᠮᠥᠰᠦᠨ /møsyn/, ᠠᠷᠰᠯᠠᠩ /arslaŋ/)
    fa_clas: ["پول", "puːl"],  // Steingass, Comprehensive Persian-English Dictionary (1892), DSAL "پول pūl, A bridge; a small piece of copper coin; money; ... pūli naqd ready money" https://dsal.uchicago.edu/cgi-bin/app/steingass_query.py?qs=%D9%BE%D9%88%D9%84&searchhws=yes; IPA: Steingass transliteration pūl; row style uː (دود /duːd/)
    yue_dg: ["钱", "tsʰin˨˩"],  // English Wiktionary, 錢 (sense 'money; cash'), zh-pron Cantonese Dongguan "Dongguan, Jyutping++: cin4; Sinological IPA /t͡sʰin²¹/" https://en.wiktionary.org/wiki/錢; IPA: Wiktionary Dongguan IPA given on the 錢 'money' entry
    zh_sc: ["钱", "tɕʰiɛn˨˩"],  // English Wiktionary, 錢: zh-pron (Chengdu, Sichuanese) and Dialectal synonyms of 錢 (money) "Chengdu, Sichuanese Pinyin qian2: /t͡ɕʰiɛn²¹/; dial-syn: Southwestern Mandarin Chengdu 錢, 數數" https://en.wiktionary.org/wiki/錢; IPA: Wiktionary Sichuanese (Chengdu) Sinological IPA, written with tone letters
    nan_hai: ["钱", "tsi˧˩"],  // English Wiktionary, 錢: Dialectal synonyms (money) and Dialectal data "dial-syn: Southern Min Wenchang 錢; Singapore (Hainanese) 錢; Dialectal data: Haikou (Hainanese) /t͡si³¹/" https://en.wiktionary.org/wiki/錢; IPA: Wiktionary Haikou reading (the row follows Haikou, e.g. 水 tui˨˩˧)
    hsn_hy: ["钱", "tɕi̯ɛn˩˩"],  // English Wiktionary, 錢 (sense 'money'), zh-pron Xiang Hengyang "Hengyang, Wiktionary: jien2; Sinological IPA /t͡ɕi̯ɛn¹¹/; dial-syn Xiang: Changsha 錢, Shuangfeng 錢" https://en.wiktionary.org/wiki/錢; IPA: Wiktionary Hengyang Sinological IPA, written with tone letters
    dsh: ["bire", "bire"],  // Daasanach Dictionary (SIL Ethiopia, Webonary) "bíre bɪ́ɾɛ̀ N money pesa /Kúún ye bíre ma ká shiinyka.../" https://www.webonary.work/daasanach/?s=money&search=Search; IPA: dictionary IPA bɪ́ɾɛ̀ simplified to the row's style (no tone or ATR)
    com: ["puhihwi", "puhihwi"],  // Comanche Dictionary (Webonary) "puhihwi money, gold, metal, dollar ... puhiwi kahni bank; money house" https://www.webonary.work/comanche/?s=money&search=Search; IPA: regular orthography
    pcd: ["argint", "aʁʒɛ̃"],  // fr.wiktionary (Picard section) via kaikki.org frwiktionary Picard dump, entry 'argint' "argint — Nom commun (picard): « Argent. »" https://fr.wiktionary.org/wiki/argint; IPA: Row orthography rule: -int = /ɛ̃/ (dint /dɛ̃/, chint /ʃɛ̃/), g before i = /ʒ/, r = /ʁ/
    tsu: ["yupasʉ", "jupasɨ"],  // 原住民族語言線上詞典 (e-dictionary.ilrdf.org.tw), 鄒語 "yupasʉ = 錢，財富" https://e-dictionary.ilrdf.org.tw/; IPA: CIP orthography by the row's rules (y=j, ʉ=ɨ)
    rn: ["amahera", "amaheɾa"],  // matana.de Kirundi Study & Dictionary "money ▶ (from German Heller) amahera (from French Franc) ifarānga, amafaranga" https://www.matana.de/index1.php?deep&q=money; IPA: Spelling read as the row (r = ɾ; no macron = short). Source notes a German Heller loan
    pnt: ["άσπρα", "ˈaspra"],  // Kykkidis, Ιδίωμα Χαψίκιοϊ και Περιχώρων, via linguapontica.gr id 18650 "άσπρα (τα) [Ουσιαστικό] Προφορά: άσπρα — νομίσματα" https://linguapontica.gr/word/?id=18650; IPA: orthography; gloss is 'coins', the plural used for money
    dru: ["paisu", "paisu"],  // 原住民族語言線上詞典 (ILRDF e-dictionary), 霧台魯凱語 "paisu | 霧台魯凱語 | 錢 (variant paysu)" https://e-dictionary.ilrdf.org.tw/; IPA: letters read as written
    jya: ["zᴇn", "zᴇn"],  // Sun Hongkai et al. 1991 (lexibank suntb), Maerkang rGyalrong "485_money | money | zᴇn"; IPA: Source transcription
    nrf_gg: ["sous", "su"],  // English Wiktionary, Norman sous, labelled Guernsey (kaikki.org Norman dump) "sous (Guernsey) masculine plural, plural-only: money"; IPA: Row's regular rule ou = u, final s silent (nous /nu)
    qxs: ["ɕidzie", "ɕi˧˧dzie˨˦˩"],  // Sun 1991 (lexibank suntb), Qiang (Taoping) "money=ɕi³³dzie²⁴¹" https://github.com/lexibank/suntb; IPA: stated in source; tone letters as in row (241 = ˨˦˩ like row stone)
    bca: ["tse", "tse˨˩"],  // Sun 1991 (lexibank suntb), Bai (Jianchuan) "money=tse²¹" https://github.com/lexibank/suntb; IPA: stated in source; tone letters as in row
    zh_han: ["錢", "ʒjan"],  // StarLing database bigchina (S. Starostin), character 錢 "Character: 錢 ... Eastern Han Chinese: ʒjan ... Middle Chinese: ʒjen ... English meaning: money [Zhanguo]" https://starlingdb.org/cgi-bin/response.cgi?root=config&basename=\data\china\bigchina; IPA: StarLing Eastern Han reading, as the row
    ptrk: ["*yarmak", "jarmak"],  // English Wiktionary Reconstruction:Proto-Turkic/yarmak, citing Clauson EDPT p. 969 "# money # coin. Possibly from Tocharian. Compare Tocharian B yarm 'measure'. <ref>Clauson page 969 yarma:k</ref>; descendants Old Anatolian Turkish یرمق yarmaq, Kazakh жармақ" https://en.wiktionary.org/wiki/Reconstruction:Proto-Turkic/yarmak; IPA: Row rule y = j, k after back vowel kept k (*kulkak kulkak)
    esu: ["aki", "aki"],  // Jacobson, Yup'ik Eskimo Dictionary (ANLC 1984): 'aki, akiq, akiun coin, money'; English index 'aki money' "aki, akiq, akiun coin, money + akiutaituq don't have any money" https://archive.org/details/micro_IA41153349_0993; IPA: regular orthography [verifier: Jacobson, line 3657: 'aki, akiq, akiun coin, money'. The first-listed form is aki, and the English index (line 35933) lists 'aki money'. The examples use the in]
    aau: ["pie / meinowon", "pie / meinowon"],  // SIL PNG Abau dictionary (Webonary, abau) "pie [n] money, exchange value | ex: Huok kamon hokwe hakwe pie nonok e nan. = I think to sell this one pig for money.; meinowon [CMPND.N] half of stones, money | ex: Hiykwe hyo mein-owon me lonok-yaw. = He gathered all h" https://www.webonary.org/abau/; IPA: regular orthography; ei kept as ei, as the row does (kyei /kjei/)
    osa: ["mą́zeska", "mã́zeska"],  // Osage dictionary (Webonary, osage) "𐓀𐒰͘𐓒𐒷𐓆𐒼𐒰 [noun] money; coin; silver" https://www.webonary.org/osage/; IPA: pronunciation field transliterated
    crx: ["sooniya", "soːnija"],  // Poser, Nak'albun Carrier Dictionary, entry 003394 "sooniya N money, precious metal (IPA [sunija])" http://www.nakalbundictionary.org/NakalbunCarrierDictionary/Entries/003394.html; IPA: row writes oo as oː
    zh_zz: ["钱", "tsʰian˦˨"],  // en.wiktionary 錢, Dialectal data (Zhengzhou) + Dialectal synonyms of 錢 'money' (Central Plains Mandarin Wanrong 錢, Xi'an 錢, Luoyang 錢兒) "Dialectal data 錢: Zhengzhou /t͡sʰian⁴²/" https://en.wiktionary.org/wiki/錢; IPA: Zhengzhou reading from Wiktionary, tone 42 written ˦˨. The affricate is written without a tie bar, as in the row's 脊梁 tsi
    mwl: ["denheiro", "dɨˈɲɐjɾu"],  // pt.wiktionary 'denheiro' (Mirandês); pt.wiktionary 'dinheiro' translation table (mwl: denheiro) "{{paroxítona|de|nhei|ro|língua=mwl}}, {{m}} # dinheiro" https://pt.wiktionary.org/wiki/denheiro; IPA: Stress given (paroxítona). Row rules: pretonic e = ɨ (benir /bɨˈniɾ/), ei = ɐj and nh = ɲ (pequeinho /pɨˈkɐjɲu/), final o = u
    juc: ["jieha", "dʒiexa"],  // StarLing tunget *ǯiaka '1 coin, money', Jurchen ǯie-xa (575) "Proto-Tungus-Manchu: *ǯiaka Meaning: 1 coin, money 2 valuables ... Jurchen: ǯie-xa (575) 1" https://starlingdb.org/cgi-bin/response.cgi?root=config&basename=/data/alt/tunget&text_meaning=money; IPA: row writes ǯ as j and IPA dʒ, e as ə (jefu /dʒəfu) [verifier: Word confirmed. Row writes x as h in the surface. Row keeps 'ie' as ie in IPA (betie /bətie), so IPA dʒiexa, not dʒiəxa.]
    tly: ["pül", "pyl"],  // Russian Wiktionary Talysh entry пүл (kaikki.org ruwiktionary Talysh extract); en.wiktionary money translations: Talysh pül (Anbaran), pul (Asalem) "пүл (Талышский) noun — деньги" https://kaikki.org/ruwiktionary/Талышский/index.html; IPA: ү = ü /y/ in the Talysh alphabet; phonemic spelling
    tpn: ["itaîuba", "itaˈjuβa"],  // Wiktionary Old Tupi itaîuba (kaikki.org Old Tupi dump) "itaîuba [i.taˈju.β̞a] — gold; (broadly) coin; (broadly) money: 'Aimõdar ahẽ xeitajubari[…]'. From itá ('stone') + îub ('yellow') + -a"; IPA: IPA printed in the entry
    kwk: ["dala", "dala"],  // FirstVoices Kwak̓wala dictionary, entry 6943aee0-9ec9-4e5c-9a2f-efddf18e863a "dala — money or to carry something (dalanukw 'money, has or to have')" https://api.firstvoices.com/api/1.0/sites/kwakwala/dictionary/6943aee0-9ec9-4e5c-9a2f-efddf18e863a; IPA: row orthography rule (surface = IPA)
    rmf: ["louvo", "ˈlou̯vo"],  // Opetushallitus, Finnish Romani course 'Džaha – lähdetään', chapter 8 "dosta louvo (tarpeeksi rahaa)" https://www.oph.fi/fi/oppimateriaali/romanikieli/dzaha-lahdetaan/kirjan-luvut/8-luku; IPA: Regular row orthography; diphthong written with non-syllabic mark as in the row's vauro /vau̯ro/
    arp: ["beiʼci3eiʼi", "beiʔtʃiθeiʔi"],  // Cowell et al., Dictionary of the Arapaho Language, 4th ed. (2012) "MONEY bei'ci3ei'i; my money: nebe'ci3eiwo; I have money: hiibei'ci3eibinoo" https://homewitharapaho.wordpress.com/wp-content/uploads/2015/03/arapaho-dictionary1.pdf; IPA: Row orthography: c = tʃ, 3 = θ, ' = ʔ (as GOLD beʼbeiʼci3eʼ /beʔbeiʔtʃiθeʔ/)
  },
};
