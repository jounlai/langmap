/**
 * fruit — new basic word (2026-12-07). Cells drafted by family, each source reopened by a check.
 * Routes by etymon added in review 890; cells without a sourced etymon stay `plain`.
 */
WORDS.fruit = {
  partial: true,
  emoji: "🍎",
  label: {
    en: "Fruit",
    ja: "果物",
    ko: "과일",
    zh: "水果",
    yue: "生果",
    vi: "Trái cây",
    th: "ผลไม้",
    id: "Buah",
    hi: "फल",
    de: "Frucht",
    fr: "Fruit",
    it: "Frutto",
    es: "Fruta",
    es_eu: "Fruta",
    es_mx: "Fruta",
    pt: "Fruta",
    pt_eu: "Fruta",
    pt_br: "Fruta",
    ru: "Плод",
    uk: "Плід",
    ar: "فاكهة",
    he: "פרי",
    sw: "Tunda",
  },
  definition: {
    en: "Fruit — the part of a plant that holds the seeds and is often eaten (a tree's fruit). The general word; not one kind of fruit, and not \"seed\" or \"berry\" where those are different words.",
    ja: "果物・実 — 種を包み、よく食べられる植物の部分（木の実）。総称で、特定の果物の名前ではなく、「種」「ベリー」が別の語ならそれでもない。",
    ko: "과일·열매 — 씨를 품고 흔히 먹는 식물의 부분(나무의 열매). 총칭이며, 특정 과일 이름이 아니고, '씨'나 '베리'가 다른 말이면 그것도 아니다.",
    zh: "水果、果实——植物包着种子、常被食用的部分（树上的果子）。总称；不是某一种水果，若“种子”“浆果”另有其词，也不是它们。",
    yue: "生果、果實——植物包住種子、成日俾人食嘅部分（樹上面嘅果）。總稱；唔係某一種生果，如果「種子」「漿果」另有詞，亦唔係佢哋。",
    vi: "Trái cây, quả — phần của cây chứa hạt và thường được ăn (quả trên cây). Từ chung; không phải tên một loại quả, cũng không phải \"hạt\" hay \"quả mọng\" nếu đó là từ khác.",
    th: "ผลไม้ ผล — ส่วนของพืชที่มีเมล็ดอยู่ข้างในและมักนำมากิน (ผลของต้นไม้) เป็นคำรวม ไม่ใช่ชื่อผลไม้ชนิดใดชนิดหนึ่ง และไม่ใช่ \"เมล็ด\" หรือ \"เบอร์รี\" หากเป็นคนละคำ",
    id: "Buah — bagian tumbuhan yang berisi biji dan sering dimakan (buah pohon). Kata umum; bukan nama satu jenis buah, dan bukan \"biji\" atau \"beri\" bila itu kata lain.",
    hi: "फल — पौधे का वह भाग जिसमें बीज होते हैं और जो अक्सर खाया जाता है (पेड़ का फल)। सामान्य शब्द; किसी एक फल का नाम नहीं, और \"बीज\" या \"बेरी\" अगर अलग शब्द हैं तो वे नहीं।",
    de: "Frucht, Obst — der Teil einer Pflanze, der die Samen trägt und oft gegessen wird (die Frucht eines Baumes). Das allgemeine Wort; keine einzelne Obstsorte und nicht „Samen“ oder „Beere“, wo das eigene Wörter sind.",
    fr: "Fruit — la partie d'une plante qui contient les graines et qu'on mange souvent (le fruit d'un arbre). Le mot général ; pas une sorte de fruit, ni « graine » ou « baie » là où ce sont d'autres mots.",
    it: "Frutto, frutta — la parte di una pianta che contiene i semi e che spesso si mangia (il frutto di un albero). La parola generale; non un singolo tipo di frutto, né «seme» o «bacca» dove sono altre parole.",
    es: "Fruta, fruto — la parte de una planta que guarda las semillas y que a menudo se come (el fruto de un árbol). La palabra general; no un tipo de fruta, ni «semilla» o «baya» donde son otras palabras.",
    es_eu: "Fruta, fruto — la parte de una planta que guarda las semillas y que a menudo se come (el fruto de un árbol). La palabra general; no un tipo de fruta, ni «semilla» o «baya» donde son otras palabras.",
    es_mx: "Fruta, fruto — la parte de una planta que guarda las semillas y que a menudo se come (el fruto de un árbol). La palabra general; no un tipo de fruta, ni «semilla» o «baya» donde son otras palabras.",
    pt: "Fruta, fruto — a parte de uma planta que guarda as sementes e que muitas vezes se come (o fruto de uma árvore). A palavra geral; não um tipo de fruta, nem «semente» ou «baga» onde são outras palavras.",
    pt_eu: "Fruta, fruto — a parte de uma planta que guarda as sementes e que muitas vezes se come (o fruto de uma árvore). A palavra geral; não um tipo de fruta, nem «semente» ou «baga» onde são outras palavras.",
    pt_br: "Fruta, fruto — a parte de uma planta que guarda as sementes e que muitas vezes se come (o fruto de uma árvore). A palavra geral; não um tipo de fruta, nem «semente» ou «baga» onde são outras palavras.",
    ru: "Плод, фрукт — часть растения, в которой семена и которую часто едят (плод дерева). Общее слово; не название одного фрукта и не «семя» или «ягода», если это другие слова.",
    uk: "Плід, фрукт — частина рослини, у якій насіння і яку часто їдять (плід дерева). Загальне слово; не назва одного фрукта і не «насінина» чи «ягода», якщо це інші слова.",
    ar: "فاكهة، ثمرة — جزء النبات الذي يحمل البذور ويُؤكل غالبًا (ثمرة الشجرة). الكلمة العامة؛ ليست اسم نوع واحد من الفاكهة، ولا «بذرة» أو «توتة» إن كانتا كلمتين أخريين.",
    he: "פרי — חלק הצמח שמכיל את הזרעים ולרוב נאכל (פרי העץ). המילה הכללית; לא שם של פרי מסוים, ולא «זרע» או «גרגר» אם אלה מילים אחרות.",
    sw: "Tunda — sehemu ya mmea yenye mbegu ambayo mara nyingi huliwa (tunda la mti). Neno la jumla; si jina la aina moja ya tunda, wala si «mbegu» ikiwa ni neno jingine.",
  },
  family: {
    ace: "buaq",
    acn: "sej",
    acw: "fakiha",
    af: "fructus",
    agt: "plain",
    agx: "yemis",
    aii: "piry",
    ak: "plain",
    aln: "plain",
    am: "plain",
    an: "fructus",
    ang: "plain",
    aqc: "plain",
    ar: "fakiha",
    ar_jo: "fakiha",
    ar_lb: "fakiha",
    ar_ps: "fakiha",
    ar_qur: "plain",
    ar_sy: "fakiha",
    ar_tn: "plain",
    as: "phala",
    ast: "fructus",
    av: "plain",
    az: "mewag",
    ba: "yemis",
    bca: "plain",
    bdk: "mewag",
    bdq: "plej",
    be: "plain",
    bg: "plain",
    bjn: "buaq",
    blr: "plain",
    blt: "maak",
    bn: "phala",
    bo: "shingtog",
    bs: "ovote",
    btx: "buaq",
    bxd: "plain",
    bzg: "buaq",
    ca: "fructus",
    ca_va: "fructus",
    cab: "plain",
    cag: "plain",
    cbk: "fructus",
    ce: "plain",
    ceb: "buna",
    cgg: "plain",
    cjy: "guo",
    ckb: "mewag",
    clk: "plain",
    cng: "sej",
    co: "fructus",
    cop: "plain",
    crs: "fructus",
    crt: "plain",
    cs: "ovote",
    csb: "plain",
    cy: "fructus",
    da: "fructus",
    dar: "plain",
    de: "fructus",
    de_at: "fructus",
    de_ch: "fructus",
    de_lu: "fructus",
    djr: "plain",
    dta: "plain",
    ee: "plain",
    el: "fructus",
    el_grc: "plain",
    el_koi: "plain",
    en: "fructus",
    en_aave: "fructus",
    en_app: "fructus",
    en_au: "fructus",
    en_brum: "fructus",
    en_ca: "fructus",
    en_ck: "fructus",
    en_est: "fructus",
    en_geordie: "fructus",
    en_ie: "fructus",
    en_in: "fructus",
    en_jam: "fructus",
    en_ke: "fructus",
    en_manc: "fructus",
    en_my: "fructus",
    en_ng: "fructus",
    en_ng2: "fructus",
    en_nz: "fructus",
    en_ph: "fructus",
    en_sco: "fructus",
    en_scouse: "fructus",
    en_sg: "fructus",
    en_south: "fructus",
    en_us: "fructus",
    en_wc: "fructus",
    en_wls: "fructus",
    en_yk: "fructus",
    en_za: "fructus",
    enm: "fructus",
    eo: "fructus",
    ers: "sej",
    es: "fructus",
    es_an: "fructus",
    es_ar: "fructus",
    es_bo: "fructus",
    es_cl: "fructus",
    es_co: "fructus",
    es_cr: "fructus",
    es_cu: "fructus",
    es_do: "fructus",
    es_ec: "fructus",
    es_gt: "fructus",
    es_hn: "fructus",
    es_mx: "fructus",
    es_ni: "fructus",
    es_pa: "fructus",
    es_pe: "fructus",
    es_pr: "fructus",
    es_py: "fructus",
    es_sv: "fructus",
    es_uy: "fructus",
    es_ve: "fructus",
    et: "plain",
    eu: "fructus",
    fa: "mewag",
    fa_clas: "mewag",
    ff: "plain",
    fi: "plain",
    fj: "buaq",
    fo: "fructus",
    fr: "fructus",
    fr_af: "fructus",
    fr_be: "fructus",
    fr_ch: "fructus",
    fr_ci: "fructus",
    fr_cm: "fructus",
    fr_ht: "fructus",
    fr_lu: "fructus",
    fr_qc: "fructus",
    fr_sn: "fructus",
    fro: "fructus",
    fud: "buaq",
    fur: "plain",
    fy: "fructus",
    ga: "plain",
    gan: "guo",
    gd: "plain",
    gez: "piry",
    gl: "fructus",
    gld: "plain",
    gmy: "plain",
    gn: "plain",
    goh: "plain",
    got: "plain",
    gqu: "plain",
    grt: "sej",
    gsw: "fructus",
    gu: "phala",
    gun: "plain",
    guu: "plain",
    guz: "plain",
    gv: "plain",
    h_vedic: "phala",
    haw: "buaq",
    hay: "plain",
    haz: "mewag",
    he: "piry",
    hi: "phala",
    hmn: "pjieu",
    hot: "plain",
    hr: "ovote",
    hsn: "guo",
    ht: "fructus",
    hu: "yemis",
    huz: "plain",
    hy: "plain",
    hyw: "plain",
    ia: "fructus",
    iba: "buaq",
    ibg: "buna",
    id: "buaq",
    ig: "plain",
    ilo: "buna",
    inh: "plain",
    io: "fructus",
    is: "plain",
    it: "fructus",
    ium: "pjieu",
    izh: "plain",
    ja: "mi",
    ja_heian: "mi",
    ja_kyo: "mi",
    jam: "fructus",
    jbo: "plain",
    jiu: "plain",
    jra: "buaq",
    jv: "buaq",
    jya: "shingtog",
    ka: "plain",
    kac: "sej",
    kde: "plain",
    kea: "fructus",
    kek: "plain",
    kgp: "plain",
    khb: "maak",
    khg: "shingtog",
    ki: "plain",
    kjg: "plej",
    kk: "yemis",
    km: "plej",
    kmc: "plain",
    kn: "pazam",
    ko: "yeol",
    ko_bus: "yeol",
    ko_jl: "yeol",
    ko_mid: "yeol",
    kpf: "plain",
    kpj: "plain",
    kr: "plain",
    krj: "fructus",
    ksb: "plain",
    kum: "yemis",
    ky: "yemis",
    la: "plain",
    lep: "plain",
    lez: "yemis",
    lg: "plain",
    lic: "plain",
    lo: "maak",
    lt: "plain",
    lv: "plain",
    mad: "buaq",
    max: "buaq",
    mbc: "plain",
    mch: "plain",
    mdr: "buaq",
    mfe: "fructus",
    mg: "buaq",
    mhy: "buaq",
    mi: "buaq",
    mic: "plain",
    mk: "ovote",
    mkz: "plain",
    ml: "pazam",
    mlm: "plain",
    mmd: "plain",
    mn: "yemis",
    mn_cn: "yemis",
    mnc: "plain",
    mni: "sej",
    mnp: "guo",
    mnw: "plain",
    moc: "plain",
    moh: "plain",
    mqy: "buaq",
    mr: "phala",
    mra: "plej",
    mrq: "buaq",
    mrw: "buna",
    ms: "buaq",
    mt: "fructus",
    mtq: "plej",
    myx: "plain",
    mzh: "plain",
    nan_ph: "guo",
    nan_qz: "guo",
    nan_zz: "guo",
    nci: "plain",
    nd: "plain",
    nds: "plain",
    ne: "phala",
    new: "sej",
    nia: "buaq",
    nij: "buaq",
    niu: "buaq",
    njo: "plain",
    nl: "fructus",
    nl_be: "fructus",
    nmf: "sej",
    nn: "fructus",
    no: "fructus",
    nog: "yemis",
    nuf: "plain",
    nv: "plain",
    ny: "plain",
    nyo: "plain",
    och: "plain",
    ojp: "mi",
    om: "plain",
    or: "phala",
    os: "plain",
    osx: "fructus",
    p_hmx: "pjieu",
    p_sit: "sej",
    pa: "phala",
    pam: "buna",
    pap: "fructus",
    paus: "buaq",
    pi_edu: "phala",
    pkp: "buaq",
    pl: "ovote",
    plg: "plain",
    pll: "plej",
    pmi: "sej",
    pnb: "phala",
    pon: "buaq",
    pqm: "plain",
    prs: "mewag",
    psem: "piry",
    pt: "fructus",
    pt_ao: "fructus",
    pt_br: "fructus",
    pt_cv: "fructus",
    pt_mo: "fructus",
    pt_mz: "fructus",
    ptai: "maak",
    pyu: "buaq",
    quy: "plain",
    qxs: "sej",
    rad: "buaq",
    rbb: "plej",
    rim: "plain",
    rm: "fructus",
    rn: "plain",
    ro: "fructus",
    rsk: "ovote",
    ru: "fructus",
    rut: "yemis",
    rwk: "plain",
    sa: "phala",
    sa_edu: "phala",
    sas: "buaq",
    sat: "plain",
    sbp: "plain",
    scn: "fructus",
    sco: "fructus",
    sd: "mewag",
    sda: "buaq",
    sga: "plain",
    shn: "maak",
    shx: "pjieu",
    si: "plain",
    sk: "ovote",
    sl: "plain",
    sm: "buaq",
    sq: "fructus",
    sr: "ovote",
    srm: "fructus",
    srn: "fructus",
    ssw: "plain",
    su: "buaq",
    sux: "plain",
    sv: "fructus",
    sw: "plain",
    swi: "plain",
    sxn: "buaq",
    syc: "piry",
    ta: "pazam",
    tab: "yemis",
    tar: "plain",
    te: "pazam",
    tet: "buaq",
    tg: "mewag",
    th: "phala",
    tkl: "buaq",
    tkr: "mewag",
    tl: "buna",
    tlh: "plain",
    tob: "plain",
    toi: "plain",
    tok: "plain",
    tpi: "fructus",
    tpn: "plain",
    tpy: "plain",
    tr: "mewag",
    trv: "plain",
    tsg: "buna",
    tt: "yemis",
    ttj: "plain",
    tvl: "buaq",
    twm: "shingtog",
    tyz: "maak",
    udi: "mewag",
    udm: "yemis",
    ug: "mewag",
    uga: "piry",
    uk: "fructus",
    ur: "phala",
    uz: "mewag",
    vi: "guo",
    vi_nom: "guo",
    vi_s: "plej",
    vo: "plain",
    wa: "fructus",
    wbt: "plain",
    wls: "buaq",
    wo: "plain",
    xct: "shingtog",
    xct_litpr: "shingtog",
    xh: "plain",
    xkz: "plain",
    xog: "plain",
    xpr: "plain",
    xul: "plain",
    yao: "plain",
    yi: "fructus",
    yo: "plain",
    yue_dg: "guo",
    yue_ts: "guo",
    za: "maak",
    zh: "guo",
    zh_cd: "guo",
    zh_hf: "guo",
    zh_jn: "guo",
    zh_km: "guo",
    zh_sc: "guo",
    zh_tang: "guo",
    zh_tw: "guo",
    zh_wenyan_edu: "guo",
    zh_xa: "guo",
    zu: "plain",
    ha: "plain",
    ku: "fakiha",
    tk: "mewag",
    yue: "guo",
    nan: "guo",
    cdo: "guo",
    my: "sej",
    yue_nn: "guo",
    yue_zs: "guo",
    nan_xm: "guo",
    nan_pn: "guo",
    nan_te: "guo",
    mga: "plain",
    prg: "plain",
    xum: "plain",
    he_mis: "piry",
    ohu: "yemis",
    kaw: "buaq",
    ota: "mewag",
    ja_edo: "plain",
    vi_han: "guo",
    oar: "piry",
    to: "buaq",
    hsb: "plain",
    dsb: "plain",
    br: "fructus",
    oc: "fructus",
    qu: "plain",
    gmh: "plain",
    crh: "mewag",
    myz: "piry",
    pzh: "plain",
    lb: "fructus",
    sc: "fructus",
    stq: "fructus",
    lmo: "fructus",
    cho: "plain",
    gag: "mewag",
    non: "plain",
    cu: "plain",
    ti: "piry",
    lus: "sej",
    bm: "plain",
    yua: "plain",
    pi: "phala",
    szl: "ovote",
    azb: "mewag",
    en_em: "fructus",
    de_lut: "fructus",
    es_sgl: "fructus",
    fr_class: "fructus",
    hbo: "piry",
    zh_yuan: "guo",
    ja_chu: "plain",
    pal: "plain",
    hy_grab: "plain",
    zh_nj: "guo",
    zh_wh: "guo",
    zh_cq: "guo",
    zh_lz: "guo",
    zh_tj: "guo",
    zh_zz: "guo",
    cjy_xz: "guo",
    cjy_lv: "guo",
    ar_sa: "fakiha",
    ar_ma: "fakiha",
    nxq: "plain",
    com: "plain",
    maw: "plain",
    alt: "yemis",
    quz: "plain",
    pis: "fructus",
    bi: "fructus",
    akk: "plain",
    ve: "plain",
    tly: "mewag",
    otk: "yemis",
    h_tagalog: "buna",
    qwc: "plain",
    it_dan: "fructus",
    ko_em: "yeol",
    sn: "plain",
    rw: "plain",
    ln: "plain",
    syl: "phala",
    ar_gulf: "fakiha",
    cnp: "guo",
    cpx: "guo",
    wuu_sz: "guo",
    wuu_wz: "guo",
    shi: "fakiha",
    nap: "fructus",
    ban: "buaq",
    luo: "plain",
    bug: "buaq",
    wuu_hz: "guo",
    wuu_jh: "guo",
    dag: "plain",
    ay: "plain",
    kha: "plain",
    ady: "plain",
    nhe: "plain",
    urh: "plain",
    tzh: "plain",
    ami: "plain",
    ja_oki: "plain",
    dtp_kzj: "plain",
    enq: "plain",
    bxr: "yemis",
    lbe: "plain",
    myv: "plain",
    mdf: "plain",
    tyv: "yemis",
    acf: "fructus",
    xal: "plain",
    rar: "buaq",
    fit: "plain",
    ch: "plain",
    olo: "fructus",
    mrj: "plain",
    lad: "fructus",
    smn: "plain",
    gcr: "fructus",
    la_late: "fructus",
    el_kath: "plain",
    orv: "plain",
    ptrk: "yemis",
    ofs: "fructus",
    ain: "plain",
    zh_jh: "guo",
    zh_db: "guo",
    ko_kp: "yeol",
    mwr: "phala",
    sid: "plain",
    zza: "mewag",
    pag: "buna",
    mak: "plain",
    gcf: "fructus",
    pdt: "fructus",
    tji: "plain",
    lhu: "plain",
    ho: "plain",
    tsz: "plain",
    ctu: "plain",
    bsk: "mewag",
    cja: "buaq",
    pwn: "plain",
    dru: "plain",
    bnn: "plain",
    tay: "plain",
    nrf: "fructus",
    mns: "plain",
    kgg: "plain",
    ruq: "plain",
    hai: "plain",
    fra_jer: "fructus",
    vot: "plain",
    slr: "yemis",
    szy: "plain",
    zh_han: "guo",
    vi_mid: "plej",
    ja_kanbun: "guo",
    cmg: "yemis",
    xng: "yemis",
    sog: "plain",
    xto: "plain",
    txb: "plain",
    pban: "plain",
    xqa: "yemis",
    tn: "plain",
    ts: "plain",
    mui: "buaq",
    gor: "plain",
    mdh: "plain",
    akl: "buna",
    vro: "plain",
    ssf: "plain",
    tao: "plain",
    tiw: "plain",
    ik: "plain",
    jup: "plain",
    orh: "plain",
    car: "plain",
    tsu: "plain",
    vep: "plain",
    kwk: "plain",
    tsi: "plain",
    p_tun: "plain",
    arc: "piry",
    ps: "plain",
    hak_tw: "guo",
    dtp: "plain",
    sgs: "plain",
    krc: "plain",
    cnh: "sej",
    tsj: "plain",
    adi: "plain",
    wym: "plain",
    win: "plain",
    chy: "plain",
    liv: "plain",
    cay: "plain",
    p_dra: "plain",
    wuu: "guo",
    hak_cn: "guo",
    ar_lev: "fakiha",
    hak_hl: "guo",
    gwc: "plain",
    ksh: "fructus",
    her: "plain",
    nch: "plain",
    lzz: "plain",
    rup: "plain",
    pmt: "buaq",
    cak: "plain",
    itz: "plain",
    lkt: "plain",
    p_viet: "plej",
    p_aav: "plej",
    pmh: "phala",
    afb: "fakiha",
    ar_sd: "fakiha",
    mai: "phala",
    so: "plain",
    sg: "plain",
    quc: "plain",
    pmy: "buaq",
    zne: "plain",
    wal: "plain",
    shy: "plain",
    rue: "plain",
    kpe: "plain",
    kj: "plain",
    cic: "plain",
    adx: "shingtog",
    wbp: "plain",
    sjd: "plain",
    p_jpn: "mi",
    p_ryu: "plain",
    egy_dem: "plain",
    xlu: "plain",
    sukh: "maak",
    okz: "plej",
  },
  family2: {
    tl: "fructus",
  },
  routes: {
    fructus: {"color":"#2563eb","emoji":"🍇","en":"Latin frūctus (fruit, Frucht, fruta)","ja":"ラテン語 frūctus (fruit, Frucht, fruta)","ko":"라틴어 frūctus (fruit, Frucht, fruta)","zh":"拉丁语 frūctus (fruit, Frucht, fruta)","yue":"拉丁語 frūctus (fruit, Frucht, fruta)","vi":"tiếng Latinh frūctus (fruit, Frucht, fruta)","th":"ภาษาละติน frūctus (fruit, Frucht, fruta)","id":"bahasa Latin frūctus (fruit, Frucht, fruta)","hi":"लातिन frūctus (fruit, Frucht, fruta)","de":"lateinisch frūctus (fruit, Frucht, fruta)","fr":"le latin frūctus (fruit, Frucht, fruta)","it":"il latino frūctus (fruit, Frucht, fruta)","es":"el latín frūctus (fruit, Frucht, fruta)","pt":"o latim frūctus (fruit, Frucht, fruta)","ru":"латинское frūctus (fruit, Frucht, fruta)","uk":"латинське frūctus (fruit, Frucht, fruta)","ar":"اللاتينية frūctus (fruit، Frucht، fruta)","he":"הלטינית frūctus (fruit, Frucht, fruta)","sw":"Kilatini frūctus (fruit, Frucht, fruta)"},
    ovote: {"color":"#dc2626","emoji":"🍏","en":"Proto-Slavic *ovoťe (ovoce, owoc, voće)","ja":"スラヴ祖語 *ovoťe (ovoce, owoc, voće)","ko":"슬라브 조어 *ovoťe (ovoce, owoc, voće)","zh":"原始斯拉夫语 *ovoťe (ovoce, owoc, voće)","yue":"原始斯拉夫語 *ovoťe (ovoce, owoc, voće)","vi":"tiếng Slav nguyên thủy *ovoťe (ovoce, owoc, voće)","th":"ภาษาสลาฟดั้งเดิม *ovoťe (ovoce, owoc, voće)","id":"Proto-Slavia *ovoťe (ovoce, owoc, voće)","hi":"आदि-स्लाव *ovoťe (ovoce, owoc, voće)","de":"urslawisch *ovoťe (ovoce, owoc, voće)","fr":"le proto-slave *ovoťe (ovoce, owoc, voće)","it":"il protoslavo *ovoťe (ovoce, owoc, voće)","es":"el protoeslavo *ovoťe (ovoce, owoc, voće)","pt":"o proto-eslavo *ovoťe (ovoce, owoc, voće)","ru":"праславянское *ovoťe (ovoce, owoc, voće)","uk":"праслов'янське *ovoťe (ovoce, owoc, voće)","ar":"السلافية الأم *ovoťe (ovoce، owoc، voće)","he":"הפרוטו-סלאבית *ovoťe (ovoce, owoc, voće)","sw":"Kislavoni asilia *ovoťe (ovoce, owoc, voće)"},
    mewag: {"color":"#7c3aed","emoji":"🍑","en":"Middle Persian mēwag (میوه, meyve, мева)","ja":"中世ペルシア語 mēwag (میوه, meyve, мева)","ko":"중세 페르시아어 mēwag (میوه, meyve, мева)","zh":"中古波斯语 mēwag (میوه, meyve, мева)","yue":"中古波斯語 mēwag (میوه, meyve, мева)","vi":"tiếng Ba Tư trung đại mēwag (میوه, meyve, мева)","th":"ภาษาเปอร์เซียกลาง mēwag (میوه, meyve, мева)","id":"bahasa Persia Pertengahan mēwag (میوه, meyve, мева)","hi":"मध्य फ़ारसी mēwag (میوه, meyve, мева)","de":"mittelpersisch mēwag (میوه, meyve, мева)","fr":"le moyen-perse mēwag (میوه, meyve, мева)","it":"il medio persiano mēwag (میوه, meyve, мева)","es":"el persa medio mēwag (میوه, meyve, мева)","pt":"o persa médio mēwag (میوه, meyve, мева)","ru":"среднеперсидское mēwag (میوه, meyve, мева)","uk":"середньоперське mēwag (میوه, meyve, мева)","ar":"الفارسية الوسطى mēwag (میوه، meyve، мева)","he":"הפרסית התיכונה mēwag (میوه, meyve, мева)","sw":"Kiajemi cha kati mēwag (میوه, meyve, мева)"},
    yemis: {"color":"#0891b2","emoji":"🍈","en":"Proto-Turkic *yẹ̄miĺč (емиш, жеміс, gyümölcs)","ja":"テュルク祖語 *yẹ̄miĺč (емиш, жеміс, gyümölcs)","ko":"튀르크 조어 *yẹ̄miĺč (емиш, жеміс, gyümölcs)","zh":"原始突厥语 *yẹ̄miĺč (емиш, жеміс, gyümölcs)","yue":"原始突厥語 *yẹ̄miĺč (емиш, жеміс, gyümölcs)","vi":"tiếng Turk nguyên thủy *yẹ̄miĺč (емиш, жеміс, gyümölcs)","th":"ภาษาเตอร์กิกดั้งเดิม *yẹ̄miĺč (емиш, жеміс, gyümölcs)","id":"Proto-Turkik *yẹ̄miĺč (емиш, жеміс, gyümölcs)","hi":"आदि-तुर्की *yẹ̄miĺč (емиш, жеміс, gyümölcs)","de":"urtürkisch *yẹ̄miĺč (емиш, жеміс, gyümölcs)","fr":"le proto-turc *yẹ̄miĺč (емиш, жеміс, gyümölcs)","it":"il prototurco *yẹ̄miĺč (емиш, жеміс, gyümölcs)","es":"el prototúrquico *yẹ̄miĺč (емиш, жеміс, gyümölcs)","pt":"o prototúrquico *yẹ̄miĺč (емиш, жеміс, gyümölcs)","ru":"пратюркское *yẹ̄miĺč (емиш, жеміс, gyümölcs)","uk":"пратюркське *yẹ̄miĺč (емиш, жеміс, gyümölcs)","ar":"التركية الأم *yẹ̄miĺč (емиш، жеміс، gyümölcs)","he":"הפרוטו-טורקית *yẹ̄miĺč (емиш, жеміс, gyümölcs)","sw":"Kituruki asilia *yẹ̄miĺč (емиш, жеміс, gyümölcs)"},
    fakiha: {"color":"#059669","emoji":"🍊","en":"Arabic فاكهة fākiha (فاكهة, فواكي)","ja":"アラビア語 فاكهة fākiha (فاكهة, فواكي)","ko":"아랍어 فاكهة fākiha (فاكهة, فواكي)","zh":"阿拉伯语 فاكهة fākiha (فاكهة, فواكي)","yue":"阿拉伯語 فاكهة fākiha (فاكهة, فواكي)","vi":"tiếng Ả Rập فاكهة fākiha (فاكهة, فواكي)","th":"ภาษาอาหรับ فاكهة fākiha (فاكهة, فواكي)","id":"Arab فاكهة fākiha (فاكهة, فواكي)","hi":"अरबी فاكهة fākiha (فاكهة, فواكي)","de":"arabisch فاكهة fākiha (فاكهة, فواكي)","fr":"l'arabe فاكهة fākiha (فاكهة, فواكي)","it":"l'arabo فاكهة fākiha (فاكهة, فواكي)","es":"el árabe فاكهة fākiha (فاكهة, فواكي)","pt":"o árabe فاكهة fākiha (فاكهة, فواكي)","ru":"арабское فاكهة fākiha (فاكهة, فواكي)","uk":"арабське فاكهة fākiha (فاكهة, فواكي)","ar":"العربية فاكهة fākiha (فاكهة، فواكي)","he":"הערבית فاكهة fākiha (فاكهة, فواكي)","sw":"Kiarabu فاكهة fākiha (فاكهة, فواكي)"},
    piry: {"color":"#b45309","emoji":"🌿","en":"Proto-Semitic *piry- (פרי, ፍሬ, ܦܐܪܐ)","ja":"セム祖語 *piry- (פרי, ፍሬ, ܦܐܪܐ)","ko":"셈 조어 *piry- (פרי, ፍሬ, ܦܐܪܐ)","zh":"原始闪米特语 *piry- (פרי, ፍሬ, ܦܐܪܐ)","yue":"原始閃米特語 *piry- (פרי, ፍሬ, ܦܐܪܐ)","vi":"tiếng Semit nguyên thủy *piry- (פרי, ፍሬ, ܦܐܪܐ)","th":"ภาษาเซมิติกดั้งเดิม *piry- (פרי, ፍሬ, ܦܐܪܐ)","id":"Proto-Semit *piry- (פרי, ፍሬ, ܦܐܪܐ)","hi":"आदि-सामी *piry- (פרי, ፍሬ, ܦܐܪܐ)","de":"ursemitisch *piry- (פרי, ፍሬ, ܦܐܪܐ)","fr":"le proto-sémitique *piry- (פרי, ፍሬ, ܦܐܪܐ)","it":"il protosemitico *piry- (פרי, ፍሬ, ܦܐܪܐ)","es":"el protosemítico *piry- (פרי, ፍሬ, ܦܐܪܐ)","pt":"o protossemítico *piry- (פרי, ፍሬ, ܦܐܪܐ)","ru":"прасемитское *piry- (פרי, ፍሬ, ܦܐܪܐ)","uk":"прасемітське *piry- (פרי, ፍሬ, ܦܐܪܐ)","ar":"السامية الأم *piry- (פרי، ፍሬ، ܦܐܪܐ)","he":"הפרוטו-שמית *piry- (פרי, ፍሬ, ܦܐܪܐ)","sw":"Kisemiti asilia *piry- (פרי, ፍሬ, ܦܐܪܐ)"},
    phala: {"color":"#ea580c","emoji":"🥭","en":"Sanskrit फल phála (फल, ফল, ผลไม้)","ja":"サンスクリット फल phála (फल, ফল, ผลไม้)","ko":"산스크리트어 फल phála (फल, ফল, ผลไม้)","zh":"梵语 फल phála (फल, ফল, ผลไม้)","yue":"梵語 फल phála (फल, ফল, ผลไม้)","vi":"tiếng Phạn फल phála (फल, ফল, ผลไม้)","th":"ภาษาสันสกฤต फल phála (फल, ফল, ผลไม้)","id":"Sanskerta फल phála (फल, ফল, ผลไม้)","hi":"संस्कृत फल phála (फल, ফল, ผลไม้)","de":"sanskritisch फल phála (फल, ফল, ผลไม้)","fr":"le sanskrit फल phála (फल, ফল, ผลไม้)","it":"il sanscrito फल phála (फल, ফল, ผลไม้)","es":"el sánscrito फल phála (फल, ফল, ผลไม้)","pt":"o sânscrito फल phála (फल, ফল, ผลไม้)","ru":"санскритское फल phála (फल, ফল, ผลไม้)","uk":"санскритське फल phála (फल, ফল, ผลไม้)","ar":"السنسكريتية फल phála (फल، ফল، ผลไม้)","he":"הסנסקריט फल phála (फल, ফল, ผลไม้)","sw":"Kisanskriti फल phála (फल, ফল, ผลไม้)"},
    pazam: {"color":"#a16207","emoji":"🍌","en":"Proto-Dravidian *paẓV- (பழம், ಹಣ್ಣು, పండు)","ja":"ドラヴィダ祖語 *paẓV- (பழம், ಹಣ್ಣು, పండు)","ko":"드라비다 조어 *paẓV- (பழம், ಹಣ್ಣು, పండు)","zh":"原始达罗毗荼语 *paẓV- (பழம், ಹಣ್ಣು, పండు)","yue":"原始達羅毗荼語 *paẓV- (பழம், ಹಣ್ಣು, పండు)","vi":"tiếng Dravida nguyên thủy *paẓV- (பழம், ಹಣ್ಣು, పండు)","th":"ภาษาดราวิเดียนดั้งเดิม *paẓV- (பழம், ಹಣ್ಣು, పండు)","id":"Proto-Dravida *paẓV- (பழம், ಹಣ್ಣು, పండు)","hi":"आदि-द्रविड़ *paẓV- (பழம், ಹಣ್ಣು, పండు)","de":"urdrawidisch *paẓV- (பழம், ಹಣ್ಣು, పండు)","fr":"le proto-dravidien *paẓV- (பழம், ಹಣ್ಣು, పండు)","it":"il protodravidico *paẓV- (பழம், ಹಣ್ಣು, పండు)","es":"el protodravídico *paẓV- (பழம், ಹಣ್ಣು, పండు)","pt":"o proto-dravídico *paẓV- (பழம், ಹಣ್ಣು, పండు)","ru":"прадравидийское *paẓV- (பழம், ಹಣ್ಣು, పండు)","uk":"прадравідійське *paẓV- (பழம், ಹಣ್ಣು, పండు)","ar":"الدرافيدية الأم *paẓV- (பழம்، ಹಣ್ಣು، పండు)","he":"הפרוטו-דרווידית *paẓV- (பழம், ಹಣ್ಣು, పండు)","sw":"Kidravidi asilia *paẓV- (பழம், ಹಣ್ಣು, పండు)"},
    maak: {"color":"#16a34a","emoji":"🥥","en":"Proto-Tai *ʰmaːkᴰ (ໝາກໄມ້, mak, mác)","ja":"タイ祖語 *ʰmaːkᴰ (ໝາກໄມ້, mak, mác)","ko":"타이 조어 *ʰmaːkᴰ (ໝາກໄມ້, mak, mác)","zh":"原始台语 *ʰmaːkᴰ (ໝາກໄມ້, mak, mác)","yue":"原始台語 *ʰmaːkᴰ (ໝາກໄມ້, mak, mác)","vi":"tiếng Thái nguyên thủy *ʰmaːkᴰ (ໝາກໄມ້, mak, mác)","th":"ภาษาไทดั้งเดิม *ʰmaːkᴰ (ໝາກໄມ້, mak, mác)","id":"Proto-Tai *ʰmaːkᴰ (ໝາກໄມ້, mak, mác)","hi":"आदि-ताई *ʰmaːkᴰ (ໝາກໄມ້, mak, mác)","de":"urtai *ʰmaːkᴰ (ໝາກໄມ້, mak, mác)","fr":"le proto-taï *ʰmaːkᴰ (ໝາກໄມ້, mak, mác)","it":"il prototai *ʰmaːkᴰ (ໝາກໄມ້, mak, mác)","es":"el prototai *ʰmaːkᴰ (ໝາກໄມ້, mak, mác)","pt":"o proto-tai *ʰmaːkᴰ (ໝາກໄມ້, mak, mác)","ru":"пратайское *ʰmaːkᴰ (ໝາກໄມ້, mak, mác)","uk":"пратайське *ʰmaːkᴰ (ໝາກໄມ້, mak, mác)","ar":"التاي الأم *ʰmaːkᴰ (ໝາກໄມ້، mak، mác)","he":"הפרוטו-טאית *ʰmaːkᴰ (ໝາກໄມ້, mak, mác)","sw":"Kitai asilia *ʰmaːkᴰ (ໝາກໄມ້, mak, mác)"},
    plej: {"color":"#9333ea","emoji":"🍐","en":"Proto-Austroasiatic *pleʔ (ផ្លែ, trái, pleʔ)","ja":"オーストロアジア祖語 *pleʔ (ផ្លែ, trái, pleʔ)","ko":"오스트로아시아 조어 *pleʔ (ផ្លែ, trái, pleʔ)","zh":"原始南亚语 *pleʔ (ផ្លែ, trái, pleʔ)","yue":"原始南亞語 *pleʔ (ផ្លែ, trái, pleʔ)","vi":"tiếng Nam Á nguyên thủy *pleʔ (ផ្លែ, trái, pleʔ)","th":"ภาษาออสโตรเอเชียติกดั้งเดิม *pleʔ (ផ្លែ, trái, pleʔ)","id":"Proto-Austroasia *pleʔ (ផ្លែ, trái, pleʔ)","hi":"आदि-ऑस्ट्रोएशियाई *pleʔ (ផ្លែ, trái, pleʔ)","de":"uraustroasiatisch *pleʔ (ផ្លែ, trái, pleʔ)","fr":"le proto-austroasiatique *pleʔ (ផ្លែ, trái, pleʔ)","it":"il protoaustroasiatico *pleʔ (ផ្លែ, trái, pleʔ)","es":"el protoaustroasiático *pleʔ (ផ្លែ, trái, pleʔ)","pt":"o proto-austro-asiático *pleʔ (ផ្លែ, trái, pleʔ)","ru":"праавстроазиатское *pleʔ (ផ្លែ, trái, pleʔ)","uk":"праавстроазійське *pleʔ (ផ្លែ, trái, pleʔ)","ar":"الأسترو آسيوية الأم *pleʔ (ផ្លែ، trái، pleʔ)","he":"הפרוטו-אוסטרו-אסייתית *pleʔ (ផ្លែ, trái, pleʔ)","sw":"Kiaustroasia asilia *pleʔ (ផ្លែ, trái, pleʔ)"},
    buaq: {"color":"#0d9488","emoji":"🍍","en":"Proto-Malayo-Polynesian *buaq (buah, hua, fua)","ja":"マレー・ポリネシア祖語 *buaq (buah, hua, fua)","ko":"말레이폴리네시아 조어 *buaq (buah, hua, fua)","zh":"原始马来-波利尼西亚语 *buaq (buah, hua, fua)","yue":"原始馬來-波利尼西亞語 *buaq (buah, hua, fua)","vi":"tiếng Malay-Polynesia nguyên thủy *buaq (buah, hua, fua)","th":"ภาษามลายู-พอลินีเชียดั้งเดิม *buaq (buah, hua, fua)","id":"Proto-Melayu-Polinesia *buaq (buah, hua, fua)","hi":"आदि-मलय-पॉलिनेशियाई *buaq (buah, hua, fua)","de":"urmalaiopolynesisch *buaq (buah, hua, fua)","fr":"le proto-malayo-polynésien *buaq (buah, hua, fua)","it":"il protomaleo-polinesiaco *buaq (buah, hua, fua)","es":"el protomalayo-polinesio *buaq (buah, hua, fua)","pt":"o proto-malaio-polinésio *buaq (buah, hua, fua)","ru":"прамалайско-полинезийское *buaq (buah, hua, fua)","uk":"прамалайсько-полінезійське *buaq (buah, hua, fua)","ar":"الملايو بولينيزية الأم *buaq (buah، hua، fua)","he":"הפרוטו-מלאו-פולינזית *buaq (buah, hua, fua)","sw":"Kimalayo-Polinesia asilia *buaq (buah, hua, fua)"},
    buna: {"color":"#db2777","emoji":"🌺","en":"Proto-Malayo-Polynesian *buŋa (bunga, bonga, vunga)","ja":"マレー・ポリネシア祖語 *buŋa (bunga, bonga, vunga)","ko":"말레이폴리네시아 조어 *buŋa (bunga, bonga, vunga)","zh":"原始马来-波利尼西亚语 *buŋa (bunga, bonga, vunga)","yue":"原始馬來-波利尼西亞語 *buŋa (bunga, bonga, vunga)","vi":"tiếng Malay-Polynesia nguyên thủy *buŋa (bunga, bonga, vunga)","th":"ภาษามลายู-พอลินีเชียดั้งเดิม *buŋa (bunga, bonga, vunga)","id":"Proto-Melayu-Polinesia *buŋa (bunga, bonga, vunga)","hi":"आदि-मलय-पॉलिनेशियाई *buŋa (bunga, bonga, vunga)","de":"urmalaiopolynesisch *buŋa (bunga, bonga, vunga)","fr":"le proto-malayo-polynésien *buŋa (bunga, bonga, vunga)","it":"il protomaleo-polinesiaco *buŋa (bunga, bonga, vunga)","es":"el protomalayo-polinesio *buŋa (bunga, bonga, vunga)","pt":"o proto-malaio-polinésio *buŋa (bunga, bonga, vunga)","ru":"прамалайско-полинезийское *buŋa (bunga, bonga, vunga)","uk":"прамалайсько-полінезійське *buŋa (bunga, bonga, vunga)","ar":"الملايو بولينيزية الأم *buŋa (bunga، bonga، vunga)","he":"הפרוטו-מלאו-פולינזית *buŋa (bunga, bonga, vunga)","sw":"Kimalayo-Polinesia asilia *buŋa (bunga, bonga, vunga)"},
    sej: {"color":"#4f46e5","emoji":"🫐","en":"Proto-Sino-Tibetan *səj (ʂə31, सि, athei)","ja":"シナ・チベット祖語 *səj (ʂə31, सि, athei)","ko":"중국티베트 조어 *səj (ʂə31, सि, athei)","zh":"原始汉藏语 *səj (ʂə31, सि, athei)","yue":"原始漢藏語 *səj (ʂə31, सि, athei)","vi":"tiếng Hán-Tạng nguyên thủy *səj (ʂə31, सि, athei)","th":"ภาษาจีน-ทิเบตดั้งเดิม *səj (ʂə31, सि, athei)","id":"Proto-Sino-Tibet *səj (ʂə31, सि, athei)","hi":"आदि-चीनी-तिब्बती *səj (ʂə31, सि, athei)","de":"ursinotibetisch *səj (ʂə31, सि, athei)","fr":"le proto-sino-tibétain *səj (ʂə31, सि, athei)","it":"il protosinotibetano *səj (ʂə31, सि, athei)","es":"el protosinotibetano *səj (ʂə31, सि, athei)","pt":"o proto-sino-tibetano *səj (ʂə31, सि, athei)","ru":"прасино-тибетское *səj (ʂə31, सि, athei)","uk":"прасино-тибетське *səj (ʂə31, सि, athei)","ar":"الصينية التبتية الأم *səj (ʂə31، सि، athei)","he":"הפרוטו-סינו-טיבטית *səj (ʂə31, सि, athei)","sw":"Kisino-Tibeti asilia *səj (ʂə31, सि, athei)"},
    pjieu: {"color":"#be123c","emoji":"🍒","en":"Proto-Hmong-Mien *pjiəuX (txiv, biouv, pi54)","ja":"ミャオ・ヤオ祖語 *pjiəuX (txiv, biouv, pi54)","ko":"몽몐 조어 *pjiəuX (txiv, biouv, pi54)","zh":"原始苗瑶语 *pjiəuX (txiv, biouv, pi54)","yue":"原始苗瑤語 *pjiəuX (txiv, biouv, pi54)","vi":"tiếng H'Mông-Miền nguyên thủy *pjiəuX (txiv, biouv, pi54)","th":"ภาษาม้ง-เมี่ยนดั้งเดิม *pjiəuX (txiv, biouv, pi54)","id":"Proto-Hmong-Mien *pjiəuX (txiv, biouv, pi54)","hi":"आदि-ह्मोंग-मियेन *pjiəuX (txiv, biouv, pi54)","de":"urhmong-mienisch *pjiəuX (txiv, biouv, pi54)","fr":"le proto-hmong-mien *pjiəuX (txiv, biouv, pi54)","it":"il proto-hmong-mien *pjiəuX (txiv, biouv, pi54)","es":"el protohmong-mien *pjiəuX (txiv, biouv, pi54)","pt":"o proto-hmong-mien *pjiəuX (txiv, biouv, pi54)","ru":"прахмонг-мьенское *pjiəuX (txiv, biouv, pi54)","uk":"прахмонг-м'єнське *pjiəuX (txiv, biouv, pi54)","ar":"الهمونغية الميانية الأم *pjiəuX (txiv، biouv، pi54)","he":"הפרוטו-המונג-מיין *pjiəuX (txiv, biouv, pi54)","sw":"Kihmong-Mien asilia *pjiəuX (txiv, biouv, pi54)"},
    guo: {"color":"#ca8a04","emoji":"🍎","en":"Old Chinese 果 (水果, 果子, 生果)","ja":"上古中国語 果 (水果, 果子, 生果)","ko":"상고 중국어 果 (水果, 果子, 生果)","zh":"上古汉语 果 (水果, 果子, 生果)","yue":"上古漢語 果 (水果, 果子, 生果)","vi":"tiếng Hán thượng cổ 果 (水果, 果子, 生果)","th":"ภาษาจีนเก่า 果 (水果, 果子, 生果)","id":"Tionghoa Kuno 果 (水果, 果子, 生果)","hi":"प्राचीन चीनी 果 (水果, 果子, 生果)","de":"altchinesisch 果 (水果, 果子, 生果)","fr":"le chinois archaïque 果 (水果, 果子, 生果)","it":"il cinese antico 果 (水果, 果子, 生果)","es":"el chino antiguo 果 (水果, 果子, 生果)","pt":"o chinês antigo 果 (水果, 果子, 生果)","ru":"древнекитайское 果 (水果, 果子, 生果)","uk":"давньокитайське 果 (水果, 果子, 生果)","ar":"الصينية القديمة 果 (水果، 果子، 生果)","he":"הסינית העתיקה 果 (水果, 果子, 生果)","sw":"Kichina cha kale 果 (水果, 果子, 生果)"},
    shingtog: {"color":"#0369a1","emoji":"🌳","en":"Tibetan ཤིང་ཏོག (ཤིང་ཏོག, ʃəŋ tok, ɕeŋ55toʔ53)","ja":"チベット語 ཤིང་ཏོག (ཤིང་ཏོག, ʃəŋ tok, ɕeŋ55toʔ53)","ko":"티베트어 ཤིང་ཏོག (ཤིང་ཏོག, ʃəŋ tok, ɕeŋ55toʔ53)","zh":"藏语 ཤིང་ཏོག (ཤིང་ཏོག, ʃəŋ tok, ɕeŋ55toʔ53)","yue":"藏語 ཤིང་ཏོག (ཤིང་ཏོག, ʃəŋ tok, ɕeŋ55toʔ53)","vi":"tiếng Tạng ཤིང་ཏོག (ཤིང་ཏོག, ʃəŋ tok, ɕeŋ55toʔ53)","th":"ภาษาทิเบต ཤིང་ཏོག (ཤིང་ཏོག, ʃəŋ tok, ɕeŋ55toʔ53)","id":"bahasa Tibet ཤིང་ཏོག (ཤིང་ཏོག, ʃəŋ tok, ɕeŋ55toʔ53)","hi":"तिब्बती ཤིང་ཏོག (ཤིང་ཏོག, ʃəŋ tok, ɕeŋ55toʔ53)","de":"tibetisch ཤིང་ཏོག (ཤིང་ཏོག, ʃəŋ tok, ɕeŋ55toʔ53)","fr":"le tibétain ཤིང་ཏོག (ཤིང་ཏོག, ʃəŋ tok, ɕeŋ55toʔ53)","it":"il tibetano ཤིང་ཏོག (ཤིང་ཏོག, ʃəŋ tok, ɕeŋ55toʔ53)","es":"el tibetano ཤིང་ཏོག (ཤིང་ཏོག, ʃəŋ tok, ɕeŋ55toʔ53)","pt":"o tibetano ཤིང་ཏོག (ཤིང་ཏོག, ʃəŋ tok, ɕeŋ55toʔ53)","ru":"тибетское ཤིང་ཏོག (ཤིང་ཏོག, ʃəŋ tok, ɕeŋ55toʔ53)","uk":"тибетське ཤིང་ཏོག (ཤིང་ཏོག, ʃəŋ tok, ɕeŋ55toʔ53)","ar":"التبتية ཤིང་ཏོག (ཤིང་ཏོག، ʃəŋ tok، ɕeŋ55toʔ53)","he":"הטיבטית ཤིང་ཏོག (ཤིང་ཏོག, ʃəŋ tok, ɕeŋ55toʔ53)","sw":"Kitibeti ཤིང་ཏོག (ཤིང་ཏོག, ʃəŋ tok, ɕeŋ55toʔ53)"},
    mi: {"color":"#e11d48","emoji":"🍑","en":"Old Japanese mï (実)","ja":"上代日本語 mï (実)","ko":"상대 일본어 mï (実)","zh":"上古日语 mï (実)","yue":"上古日語 mï (実)","vi":"tiếng Nhật thượng đại mï (実)","th":"ภาษาญี่ปุ่นเก่า mï (実)","id":"bahasa Jepang Kuno mï (実)","hi":"प्राचीन जापानी mï (実)","de":"altjapanisch mï (実)","fr":"le japonais ancien mï (実)","it":"il giapponese antico mï (実)","es":"el japonés antiguo mï (実)","pt":"o japonês antigo mï (実)","ru":"древнеяпонское mï (実)","uk":"давньояпонське mï (実)","ar":"اليابانية القديمة mï (実)","he":"היפנית העתיקה mï (実)","sw":"Kijapani cha Kale mï (実)"},
    yeol: {"color":"#65a30d","emoji":"🌰","en":"Middle Korean 열- (열매, 여·름)","ja":"中期朝鮮語 열- (열매, 여·름)","ko":"중세 한국어 열- (열매, 여·름)","zh":"中古朝鲜语 열- (열매, 여·름)","yue":"中古朝鮮語 열- (열매, 여·름)","vi":"tiếng Triều Tiên trung đại 열- (열매, 여·름)","th":"ภาษาเกาหลีกลาง 열- (열매, 여·름)","id":"Korea Pertengahan 열- (열매, 여·름)","hi":"मध्य कोरियाई 열- (열매, 여·름)","de":"mittelkoreanisch 열- (열매, 여·름)","fr":"le coréen moyen 열- (열매, 여·름)","it":"il coreano medio 열- (열매, 여·름)","es":"el coreano medio 열- (열매, 여·름)","pt":"o coreano médio 열- (열매, 여·름)","ru":"среднекорейское 열- (열매, 여·름)","uk":"середньокорейське 열- (열매, 여·름)","ar":"الكورية الوسطى 열- (열매، 여·름)","he":"הקוריאנית התיכונה 열- (열매, 여·름)","sw":"Kikorea cha kati 열- (열매, 여·름)"},
    plain: {"color":"#94a3b8","emoji":"🔤","en":"a word of its own","ja":"固有の語","ko":"고유어","zh":"自有的词","yue":"自有嘅詞","vi":"từ riêng","th":"คำเฉพาะของภาษา","id":"kata tersendiri","hi":"अपना अलग शब्द","de":"ein eigenes Wort","fr":"un mot propre","it":"una parola propria","es":"una palabra propia","pt":"uma palavra própria","ru":"собственное слово","uk":"власне слово","ar":"كلمة خاصة","he":"מילה משלה","sw":"neno lake lenyewe"},
  },
  data: {
    ace: ["boh", "bɔh"],  // Wiktionary boh (Acehnese, 1st gloss fruit), IPA /bɔh/; ABVD boh; DiACL bɔh
    acn: ["ʂə31", "ʂə˧˩"],  // lexibank suntb Achang (Longchuan) ʂə³¹ fruit; sagartst Burmish_Achang ʂə³¹ (row matches this list)
    acw: ["فاكهة", "faːkha"],  // en.wiktionary Hijazi Arabic فاكهة fākha /faːk.ha/ "fruit"
    af: ["vrug", "frœχ"],  // Wiktionary Afrikaans 'vrug' /frœχ/ 'a fruit'; Afrikaans Swadesh list; first in Wiktionary 'fruit' translations
    agt: ["mʌyan", "mʌjan"],  // ABVD mʌyan (Agta, fruit)
    agx: ["йемиш", "jemiʃ"],  // IDS Aghul йемиш "fruit" (also Koshan)
    aii: ["ܦܐܪܐ", "peːra"],  // en.wiktionary Assyrian Neo-Aramaic ܦܐܪܐ [peːʔraː ~ peːra] first gloss "fruit"
    ak: ["aduaba", "aduaba"],  // Wiktionary Akan 'aduaba' 'fruit' (only sense; aba appears only in the English translation table)
    aln: ["pemë", "pɛːm"],  // Wiktionary entry Albanian pemë "fruit tree; fruit" /pɛːm/; IE-CoR Gheg pemë
    am: ["ፍራፍሬ", "fɨrafre"],  // en.wiktionary Amharic ፍራፍሬ frafre "fruit" (translation table romanization fərafre)
    an: ["fruita", "ˈfɾujta"],  // en.Wiktionary Aragonese entry "fruita" + IPA from spelling
    ang: ["ofett", "ˈovet"],  // Wiktionary entry Old English ofett "fruit" [ˈo.vet]; IE-CoR ofet; IDS ofet (first)
    aqc: ["ахыран", "aχəran"],  // WOLD Archi aχəran "the fruit"; IDS Archi (variety 2) ахыран
    ar: ["فاكهة", "faːkiha"],  // en.wiktionary Arabic فَاكِهَة /faː.ki.ha/ first gloss "fruit" (everyday word; ثَمَرَة is the singulative "a fruit"); translation table fruit (food)
    ar_jo: ["فاكهة", "ˈfæːkhɛ"],  // en.wiktionary South Levantine Arabic entry فاكهة fākha [ˈfæːkhɛ] "fruit"
    ar_lb: ["فواكي", "fwaːke"],  // en.wiktionary North Levantine Arabic فواكي fwāke /fwaːke/ "fruit, fruits"
    ar_ps: ["فاكهة", "ˈfæːkhɛ"],  // en.wiktionary South Levantine Arabic entry فاكهة fākha [ˈfæːkhɛ] "fruit"
    ar_qur: ["ثمرة", "θamara"],  // Quranic Arabic Corpus root ث م ر: noun thamarat ثَمَرَة (1x), thamar 5x, thamarāt 16x "fruit"; en.wiktionary Arabic ثَمَرَة /θa.ma.ra/ "a fruit"
    ar_sy: ["فواكي", "fwaːke"],  // en.wiktionary North Levantine Arabic فواكي fwāke /fwaːke/ "fruit, fruits"
    ar_tn: ["غلة", "ʁællə"],  // en.wiktionary Tunisian Arabic غلة ḡallə [ˈʁæl.lə] first gloss "fruit" (فاكهة there is first "dried fruits")
    as: ["ফল", "pʰɔl"],  // Wiktionary entry Assamese ফল "fruit"; IE-CoR phôl
    ast: ["frutu", "ˈfɾutu"],  // en.Wiktionary Asturian entry "frutu" + "fruit (the seed-bearing part of a plant)"; fruta = sweet edible fruit; IPA from spelling
    av: ["пихъ", "piqχ"],  // en.wiktionary Avar пихъ piqx "fruit"; IDS Avar пихъ
    az: ["meyvə", "mejˈvæ"],  // Wiktionary meyvə (Azerbaijani noun "fruit"), IPA [mɛjvæ]; row style
    ba: ["емеш", "jɪˈmɪʃ"],  // Wiktionary емеш (Bashkir noun, 1st gloss "fruit"), IPA [jɪ̞ˈmɪ̞ʃ]; savelyev yemeš
    bca: ["ɕuilitɑsɛ", "ɕui˥˥li˥˥tɑ˨˩sɛ˦˦"],  // lexibank suntb (Sun Hongkai et al. 1991, Zangmianyu yuyin he cihui), Bai (Jianchuan) ɕui⁵⁵li⁵⁵tɑ²¹sɛ⁴⁴ fruit; row tones match this list
    bdk: ["мейве", "mejve"],  // IDS Budukh мейве "fruit"
    bdq: ["plei", "plɛːj"],  // English Wiktionary Bahnar "plei" n. fruit, /plɛːj/; fruit table plei; Sidwell Bahnaric (lexibank/sidwellbahnaric) Bahnar Pleiku/Kontum/Golar plɛːj.
    be: ["садавіна", "sadavʲiˈna"],  // Wiktionary entry садавіна "fruits (collective)"; IE-CoR sadavìna; плод also glossed fruit; IE-CoR everyday word chosen
    bg: ["плод", "pɫɔt"],  // Wiktionary entry плод "fruit (part of plant)"; IDS plód; IE-CoR plodove
    bjn: ["buah", "buah"],  // ABVD buah (Banjarese Malay)
    blr: ["ku31 pi33", "ku˧˩ pi˧˧"],  // IDS Bulang ku.31 pi.33 (fruit).
    blt: ["ꪢꪱꪀ", "maːʔ˦˥"],  // English Wiktionary Tai Dam "ꪢꪱꪀ" (mák) n. fruit, [maːʔ˦˥]; ABVD Tai Dam 1/2 maʔ⁵.
    bn: ["ফল", "pʰɔl"],  // Wiktionary ফল (Bengali noun, 1st gloss 'fruit', IPA /pʰɔl/); IE-CoR phal
    bo: ["ཤིང་ཏོག", "ɕiŋ˥to˥˨"],  // en.wiktionary entry ཤིང་ཏོག (fruit); Lhasa IPA /ɕiŋ˥˥.to˥˨/ (˥˥ written ˥ as in the row); lexibank suntb (Sun Hongkai et al. 1991, Zangmianyu yuyin he cihui) Lhasa ɕiŋ⁵⁵toʔ⁵³, lexibank sagartst (Sagar
    bs: ["voće", "ˈʋotɕe"],  // Wiktionary entry Serbo-Croatian voće "fruit" /ʋǒt͡ɕe/
    btx: ["buah", "buah"],  // ABVD buah (Karo Batak)
    bxd: ["ʃɿ35", "ʃɿ˧˥"],  // lexibank sagartst (Sagart et al. 2019 Sino-Tibetan database), Burmish_Bola ʃɿ³⁵ (the fruit) (row source list)
    bzg: ["boa", "boa"],  // ABVD boa (Favorlang/Babuza); DiACL boa
    ca: ["fruita", "ˈfɾujtə"],  // en.Wiktionary Catalan entry "fruita" + IDS/IE-CoR fruita; IPA Central
    ca_va: ["fruita", "ˈfɾujta"],  // en.Wiktionary Catalan entry "fruita" + IPA Valencia
    cab: ["hin", "hĩ"],  // Wiktionary Garifuna hin "fruit", /(h)ĩ/
    cag: ["aʔ", "aʔ"],  // IDS Nivaclé -aʔ "fruit"
    cbk: ["fruta", "ˈfɾuta"],  // en.Wiktionary Chavacano entry "fruta" + IPA from spelling
    ce: ["стом", "stom"],  // en.wiktionary Chechen стом "fruit"; IDS стом
    ceb: ["bunga", "ˈbuŋa"],  // Wiktionary bunga (Cebuano, 1st gloss fruit), IPA /ˈbuŋa/; ABVD búnga, DiACL bu:nga
    cgg: ["ekijuma", "ekidʒuma"],  // lexibank tls (Tanzania Language Survey) Rukiga ekijuma "fruit"
    cjy: ["水果", "suei˥˧ kuɤ˥˧"],  // en.wiktionary Module:dialect synonyms/zh/水果 (Taiyuan 水果); lexibank liusinitic Taiyuan 水果 suei53 kuo53; en.wiktionary 水果 zh-pron (Taiyuan /suei⁵³⁻¹¹ kuɤ⁵³/, citation tones)
    ckb: ["میوە", "miːwa"],  // Wiktionary entry Central Kurdish میوە "fruit" /miːwæ/; IE-CoR Jafi miwa
    clk: ["ɹuŋ55ɕi55", "ɹuŋ˥˥ɕi˥˥"],  // lexibank suntb (Sun Hongkai et al. 1991, Zangmianyu yuyin he cihui), Idu ɹuŋ⁵⁵ɕi⁵⁵ fruit; sagartst Deng_Yidu same
    cng: ["səʴ mi", "səʴ mi"],  // lexibank suntb (Sun Hongkai et al. 1991, Zangmianyu yuyin he cihui), Qiang (Mawo) səʴ mi fruit (row matches this list; toneless)
    co: ["fruttu", "ˈfruttu"],  // en.Wiktionary Corsican entry "fruttu" + IPA from regular spelling
    cop: ["ⲟⲩⲧⲁϩ", "utah"],  // en.wiktionary Coptic ⲟⲩⲧⲁϩ outah /uˈtah/ "fruit, crop, produce" (Sahidic/Bohairic per translation table)
    crs: ["fri", "fri"],  // WOLD Seychelles Creole fri [fɣi] (the fruit); r as row bwar
    crt: ["laʔ", "laʔ"],  // IDS Chorote laʔ (m.) "fruit"
    cs: ["ovoce", "ˈovotsɛ"],  // Wiktionary entry ovoce "fruit"; IE-CoR; IDS
    csb: ["brzôd", "bʒɞt"],  // Wiktionary entry brzôd "fruit"; IE-CoR
    cy: ["ffrwyth", "fruɨθ"],  // en.Wiktionary Welsh entry "ffrwyth" + IDS/IE-CoR ffrwyth [fruɨθ]
    da: ["frugt", "fʁ̥ɔ̝ɡ̊d̥"],  // Wiktionary Danish 'frugt' /froɡt/ [ˈfʁ̥ɔ̝ɡ̊d̥] 'fruit (seed-bearing part of a plant)' (first sense); Danish Swadesh list; IDS frugt; IE-CoR frugt
    dar: ["цӏедеш", "tsʼedeʃ"],  // IDS Dargwa цІедеш "fruit"
    de: ["Frucht", "fʁʊxt"],  // Wiktionary German 'Frucht' /frʊxt/ [fʁʊxt] 'fruit (seed-bearing part of a plant)' (first sense); German Swadesh list 'Frucht, Obst' (Frucht first); IE-CoR Frucht. Obst (IDS) is glossed 'fruit (food)',
    de_at: ["Frucht", "frʊxt"],  // Wiktionary German 'Frucht' /frʊxt/ [fʁʊxt] 'fruit (seed-bearing part of a plant)' (first sense); German Swadesh list 'Frucht, Obst' (Frucht first); IE-CoR Frucht. Obst (IDS) is glossed 'fruit (food)',
    de_ch: ["Frucht", "frʊxt"],  // Wiktionary German 'Frucht' /frʊxt/ [fʁʊxt] 'fruit (seed-bearing part of a plant)' (first sense); German Swadesh list 'Frucht, Obst' (Frucht first); IE-CoR Frucht. Obst (IDS) is glossed 'fruit (food)',
    de_lu: ["Frucht", "fʁʊxt"],  // Wiktionary German 'Frucht' /frʊxt/ [fʁʊxt] 'fruit (seed-bearing part of a plant)' (first sense); German Swadesh list 'Frucht, Obst' (Frucht first); IE-CoR Frucht. Obst (IDS) is glossed 'fruit (food)',
    djr: ["gäku", "ɡaːku"],  // lexibank bowernpny (Bowern Pama-Nyungan database) Djambarrpuyngu gäku 'fruit'; lexibank huntergatherer gäku. Yolŋu ä = long a
    dta: ["tubig", "tubiɡ"],  // robbeetsaltaic tubig (Dagur, "fruit (n.)")
    ee: ["kutsetse", "kutsetse"],  // Wiktionary entry kutsetse (Ewe; fruit), IPA /kú.t͡sé.t͡sé/; en.wiktionary fruit translations kutsetse
    el: ["φρούτο", "ˈfɾuto"],  // en.Wiktionary Greek entry "φρούτο" + IDS 'fruto/IE-CoR froýto; IPA from regular spelling
    el_grc: ["καρπός", "karpós"],  // en.Wiktionary Ancient Greek entry "καρπός" + first gloss "fruit; grain"; 5th c. BCE Attic IPA
    el_koi: ["καρπός", "karˈpos"],  // Strong's G2590 (biblehub) NT attestation; en.Wiktionary Ancient Greek entry "καρπός" + 1st c. CE Egyptian IPA line
    en: ["fruit", "fɹuːt"],  // Wiktionary 'fruit' noun 1-2 (seed-bearing / edible part of a plant) /fɹuːt/ (RP), /fɹut/ (GA); IDS/IE-CoR/WOLD English fruit; as row root [ɹuːt]
    en_aave: ["fruit", "fɹuːt"],  // Wiktionary 'fruit' noun 1-2 (seed-bearing / edible part of a plant) /fɹuːt/ (RP), /fɹut/ (GA); IDS/IE-CoR/WOLD English fruit; as row root [ɹuːt]
    en_app: ["fruit", "fɹuːt"],  // Wiktionary 'fruit' noun 1-2 (seed-bearing / edible part of a plant) /fɹuːt/ (RP), /fɹut/ (GA); IDS/IE-CoR/WOLD English fruit; as row root [ɹuːt]
    en_au: ["fruit", "fɹʉːt"],  // Wiktionary 'fruit' noun 1-2 (seed-bearing / edible part of a plant) /fɹuːt/ (RP), /fɹut/ (GA); IDS/IE-CoR/WOLD English fruit; as row root [ɹʉːt]
    en_brum: ["fruit", "fɹuːt"],  // Wiktionary 'fruit' noun 1-2 (seed-bearing / edible part of a plant) /fɹuːt/ (RP), /fɹut/ (GA); IDS/IE-CoR/WOLD English fruit; as row root [ɹuːt]
    en_ca: ["fruit", "fɹuːt"],  // Wiktionary 'fruit' noun 1-2 (seed-bearing / edible part of a plant) /fɹuːt/ (RP), /fɹut/ (GA); IDS/IE-CoR/WOLD English fruit; as row root [ɹuːt]
    en_ck: ["fruit", "fɹuːʔ"],  // Wiktionary 'fruit' noun 1-2 (seed-bearing / edible part of a plant) /fɹuːt/ (RP), /fɹut/ (GA); IDS/IE-CoR/WOLD English fruit; as row root [ɹuːʔ]
    en_est: ["fruit", "fɹuːʔ"],  // Wiktionary 'fruit' noun 1-2 (seed-bearing / edible part of a plant) /fɹuːt/ (RP), /fɹut/ (GA); IDS/IE-CoR/WOLD English fruit; as row root [ɹuːʔ]
    en_geordie: ["fruit", "fɹuːt"],  // Wiktionary 'fruit' noun 1-2 (seed-bearing / edible part of a plant) /fɹuːt/ (RP), /fɹut/ (GA); IDS/IE-CoR/WOLD English fruit; as row root [ɹuːt]
    en_ie: ["fruit", "fɹuːt"],  // Wiktionary 'fruit' noun 1-2 (seed-bearing / edible part of a plant) /fɹuːt/ (RP), /fɹut/ (GA); IDS/IE-CoR/WOLD English fruit; as row root [ɹuːt]
    en_in: ["fruit", "fruːʈ"],  // Wiktionary 'fruit' noun 1-2 (seed-bearing / edible part of a plant) /fɹuːt/ (RP), /fɹut/ (GA); IDS/IE-CoR/WOLD English fruit; as row root [ruːʈ]
    en_jam: ["fruit", "fɹuːt"],  // Wiktionary 'fruit' noun 1-2 (seed-bearing / edible part of a plant) /fɹuːt/ (RP), /fɹut/ (GA); IDS/IE-CoR/WOLD English fruit; as row root [ɹuːt]
    en_ke: ["fruit", "fɹuːt"],  // Wiktionary 'fruit' noun 1-2 (seed-bearing / edible part of a plant) /fɹuːt/ (RP), /fɹut/ (GA); IDS/IE-CoR/WOLD English fruit; as row root [ɹuːt]
    en_manc: ["fruit", "fɹuːt"],  // Wiktionary 'fruit' noun 1-2 (seed-bearing / edible part of a plant) /fɹuːt/ (RP), /fɹut/ (GA); IDS/IE-CoR/WOLD English fruit; as row root [ɹuːt]
    en_my: ["fruit", "fɹuːt"],  // Wiktionary 'fruit' noun 1-2 (seed-bearing / edible part of a plant) /fɹuːt/ (RP), /fɹut/ (GA); IDS/IE-CoR/WOLD English fruit; as row root [ɹuːt]
    en_ng: ["fruit", "fɹuːt"],  // Wiktionary 'fruit' noun 1-2 (seed-bearing / edible part of a plant) /fɹuːt/ (RP), /fɹut/ (GA); IDS/IE-CoR/WOLD English fruit; as row root [ɹuːt]
    en_ng2: ["fruit", "fɹuːt"],  // Wiktionary 'fruit' noun 1-2 (seed-bearing / edible part of a plant) /fɹuːt/ (RP), /fɹut/ (GA); IDS/IE-CoR/WOLD English fruit; as row root [ɹuːt]
    en_nz: ["fruit", "fɹʉːt"],  // Wiktionary 'fruit' noun 1-2 (seed-bearing / edible part of a plant) /fɹuːt/ (RP), /fɹut/ (GA); IDS/IE-CoR/WOLD English fruit; as row root [ɹʉːt]
    en_ph: ["fruit", "fɹut"],  // Wiktionary 'fruit' noun 1-2 (seed-bearing / edible part of a plant) /fɹuːt/ (RP), /fɹut/ (GA); IDS/IE-CoR/WOLD English fruit; as row root [ɹut]
    en_sco: ["fruit", "fɾʉt"],  // Wiktionary 'fruit' noun 1-2 (seed-bearing / edible part of a plant) /fɹuːt/ (RP), /fɹut/ (GA); IDS/IE-CoR/WOLD English fruit; Wiktionary Scotland /fɾʉt/ (used; row root is [ɹuːt])
    en_scouse: ["fruit", "fɹuːt̪s"],  // Wiktionary 'fruit' noun 1-2 (seed-bearing / edible part of a plant) /fɹuːt/ (RP), /fɹut/ (GA); IDS/IE-CoR/WOLD English fruit; as row root [ɹuːt̪s]
    en_sg: ["fruit", "fɹuːt"],  // Wiktionary 'fruit' noun 1-2 (seed-bearing / edible part of a plant) /fɹuːt/ (RP), /fɹut/ (GA); IDS/IE-CoR/WOLD English fruit; as row root [ɹuːt]
    en_south: ["fruit", "fɹuːt"],  // Wiktionary 'fruit' noun 1-2 (seed-bearing / edible part of a plant) /fɹuːt/ (RP), /fɹut/ (GA); IDS/IE-CoR/WOLD English fruit; as row root [ɹuːt]
    en_us: ["fruit", "fɹut"],  // Wiktionary 'fruit' noun 1-2 (seed-bearing / edible part of a plant) /fɹuːt/ (RP), /fɹut/ (GA); IDS/IE-CoR/WOLD English fruit; as row root [ɹut]
    en_wc: ["fruit", "fɹuːt"],  // Wiktionary 'fruit' noun 1-2 (seed-bearing / edible part of a plant) /fɹuːt/ (RP), /fɹut/ (GA); IDS/IE-CoR/WOLD English fruit; as row root [ɹuːt]
    en_wls: ["fruit", "fɾɪʊt"],  // Wiktionary 'fruit' noun 1-2 (seed-bearing / edible part of a plant) /fɹuːt/ (RP), /fɹut/ (GA); IDS/IE-CoR/WOLD English fruit; Wiktionary Wales /fɾɪʊt/ (row blue [blɪʊ])
    en_yk: ["fruit", "fɹuːt"],  // Wiktionary 'fruit' noun 1-2 (seed-bearing / edible part of a plant) /fɹuːt/ (RP), /fɹut/ (GA); IDS/IE-CoR/WOLD English fruit; as row root [ɹuːt]
    en_za: ["fruit", "fɹʉːt"],  // Wiktionary 'fruit' noun 1-2 (seed-bearing / edible part of a plant) /fɹuːt/ (RP), /fɹut/ (GA); IDS/IE-CoR/WOLD English fruit; as row root [ɹʉːt]
    enm: ["fruyt", "friu̯t"],  // Wiktionary Middle English 'fruyt' /friu̯t/ 'fruit' (first sense); Middle English Swadesh list 'fruyt, ovet' /friu̯t/ (first); IDS fruit (= alt. form of fruyt per Wiktionary)
    eo: ["frukto", "ˈfrukto"],  // English Wiktionary frukto (Esperanto) noun 'fruit'
    ers: ["sisɛ", "si˥˥sɛ˥˥"],  // lexibank suntb (Sun Hongkai et al. 1991, Zangmianyu yuyin he cihui), Ersu si⁵⁵sɛ⁵⁵ fruit
    es: ["fruta", "ˈfɾuta"],  // en.Wiktionary Spanish entry "fruta" + IDS/IE-CoR/Sabor fruta; first gloss "fruit (the seed-bearing part of a plant)"
    es_an: ["fruta", "ˈfɾuta"],  // en.Wiktionary Spanish entry "fruta" + IDS/IE-CoR/Sabor fruta; first gloss "fruit (the seed-bearing part of a plant)"; pan-Hispanic standard word, IPA in this row's style
    es_ar: ["fruta", "ˈfɾuta"],  // en.Wiktionary Spanish entry "fruta" + IDS/IE-CoR/Sabor fruta; first gloss "fruit (the seed-bearing part of a plant)"; pan-Hispanic standard word, IPA in this row's style
    es_bo: ["fruta", "ˈfɾuta"],  // en.Wiktionary Spanish entry "fruta" + IDS/IE-CoR/Sabor fruta; first gloss "fruit (the seed-bearing part of a plant)"; pan-Hispanic standard word, IPA in this row's style
    es_cl: ["fruta", "ˈfɾuta"],  // en.Wiktionary Spanish entry "fruta" + IDS/IE-CoR/Sabor fruta; first gloss "fruit (the seed-bearing part of a plant)"; pan-Hispanic standard word, IPA in this row's style
    es_co: ["fruta", "ˈfɾuta"],  // en.Wiktionary Spanish entry "fruta" + IDS/IE-CoR/Sabor fruta; first gloss "fruit (the seed-bearing part of a plant)"; pan-Hispanic standard word, IPA in this row's style
    es_cr: ["fruta", "ˈfɾuta"],  // en.Wiktionary Spanish entry "fruta" + IDS/IE-CoR/Sabor fruta; first gloss "fruit (the seed-bearing part of a plant)"; pan-Hispanic standard word, IPA in this row's style
    es_cu: ["fruta", "ˈfɾuta"],  // en.Wiktionary Spanish entry "fruta" + IDS/IE-CoR/Sabor fruta; first gloss "fruit (the seed-bearing part of a plant)"; pan-Hispanic standard word, IPA in this row's style
    es_do: ["fruta", "ˈfɾuta"],  // en.Wiktionary Spanish entry "fruta" + IDS/IE-CoR/Sabor fruta; first gloss "fruit (the seed-bearing part of a plant)"; pan-Hispanic standard word, IPA in this row's style
    es_ec: ["fruta", "ˈfɾuta"],  // en.Wiktionary Spanish entry "fruta" + IDS/IE-CoR/Sabor fruta; first gloss "fruit (the seed-bearing part of a plant)"; pan-Hispanic standard word, IPA in this row's style
    es_gt: ["fruta", "ˈfɾuta"],  // en.Wiktionary Spanish entry "fruta" + IDS/IE-CoR/Sabor fruta; first gloss "fruit (the seed-bearing part of a plant)"; pan-Hispanic standard word, IPA in this row's style
    es_hn: ["fruta", "ˈfɾuta"],  // en.Wiktionary Spanish entry "fruta" + IDS/IE-CoR/Sabor fruta; first gloss "fruit (the seed-bearing part of a plant)"; pan-Hispanic standard word, IPA in this row's style
    es_mx: ["fruta", "ˈfɾuta"],  // en.Wiktionary Spanish entry "fruta" + IDS/IE-CoR/Sabor fruta; first gloss "fruit (the seed-bearing part of a plant)"; pan-Hispanic standard word, IPA in this row's style
    es_ni: ["fruta", "ˈfɾuta"],  // en.Wiktionary Spanish entry "fruta" + IDS/IE-CoR/Sabor fruta; first gloss "fruit (the seed-bearing part of a plant)"; pan-Hispanic standard word, IPA in this row's style
    es_pa: ["fruta", "ˈfɾuta"],  // en.Wiktionary Spanish entry "fruta" + IDS/IE-CoR/Sabor fruta; first gloss "fruit (the seed-bearing part of a plant)"; pan-Hispanic standard word, IPA in this row's style
    es_pe: ["fruta", "ˈfɾuta"],  // en.Wiktionary Spanish entry "fruta" + IDS/IE-CoR/Sabor fruta; first gloss "fruit (the seed-bearing part of a plant)"; pan-Hispanic standard word, IPA in this row's style
    es_pr: ["fruta", "ˈfɾuta"],  // en.Wiktionary Spanish entry "fruta" + IDS/IE-CoR/Sabor fruta; first gloss "fruit (the seed-bearing part of a plant)"; pan-Hispanic standard word, IPA in this row's style
    es_py: ["fruta", "ˈfɾuta"],  // en.Wiktionary Spanish entry "fruta" + IDS/IE-CoR/Sabor fruta; first gloss "fruit (the seed-bearing part of a plant)"; pan-Hispanic standard word, IPA in this row's style
    es_sv: ["fruta", "ˈfɾuta"],  // en.Wiktionary Spanish entry "fruta" + IDS/IE-CoR/Sabor fruta; first gloss "fruit (the seed-bearing part of a plant)"; pan-Hispanic standard word, IPA in this row's style
    es_uy: ["fruta", "ˈfɾuta"],  // en.Wiktionary Spanish entry "fruta" + IDS/IE-CoR/Sabor fruta; first gloss "fruit (the seed-bearing part of a plant)"; pan-Hispanic standard word, IPA in this row's style
    es_ve: ["fruta", "ˈfɾuta"],  // en.Wiktionary Spanish entry "fruta" + IDS/IE-CoR/Sabor fruta; first gloss "fruit (the seed-bearing part of a plant)"; pan-Hispanic standard word, IPA in this row's style
    et: ["puuvili", "ˈpuːvili"],  // Wiktionary puuvili (Estonian noun "fruit"), IPA /ˈpuː(ˌ)vili/; IDS puuwili
    eu: ["fruitu / fruta", "fɾuitu / fɾuta"],  // Elhuyar English–Basque fruit 1 n. 'fruitu, fruta'; Basque–English fruitu 1 'fruit'; English Wiktionary fruta (Basque) 'fruit (edible part of a plant)'; IDS früta (Souletin). Two equally standard words
    fa: ["میوه", "miːˈve"],  // Wiktionary entry Persian میوه "fruit" Iran [miː.vé]; IE-CoR; IDS
    fa_clas: ["میوه", "meːwa"],  // Wiktionary entry Persian میوه Classical Persian /meː.ˈwa/
    ff: ["kandal", "kandal"],  // Wiktionary Fula 'kandal' 'fruit' (only sense)
    fi: ["hedelmä", "ˈhedelmæ"],  // Wiktionary hedelmä (Finnish noun "fruit (part of plant; food)"), IPA /ˈhedelmæ/; IDS hedelmæt
    fj: ["vua", "βua"],  // ABVD vua-na (Bau), vua ni kau (Suva); DiACL βua-
    fo: ["frukt", "fɹʊkt"],  // Wiktionary Faroese 'frukt' /ˈfɹʊkt/ 'fruit' (first sense); Faroese Swadesh list 'frukt, ávøkstur' (frukt first); IE-CoR frukt [fɹʊkt]; Wiktionary 'fruit' translations. No stress mark on monosyllables 
    fr: ["fruit", "fʁɥi"],  // en.Wiktionary French entry "fruit" + IDS/IE-CoR fruit
    fr_af: ["fruit", "fʁɥi"],  // en.Wiktionary French entry "fruit" + IDS/IE-CoR fruit; standard French word
    fr_be: ["fruit", "fʁɥi"],  // en.Wiktionary French entry "fruit" + IDS/IE-CoR fruit; standard French word
    fr_ch: ["fruit", "fʁɥi"],  // en.Wiktionary French entry "fruit" + IDS/IE-CoR fruit; standard French word
    fr_ci: ["fruit", "fʁɥi"],  // en.Wiktionary French entry "fruit" + IDS/IE-CoR fruit; standard French word
    fr_cm: ["fruit", "fʁɥi"],  // en.Wiktionary French entry "fruit" + IDS/IE-CoR fruit; standard French word
    fr_ht: ["fruit", "fʁɥi"],  // en.Wiktionary French entry "fruit" + IDS/IE-CoR fruit; standard French word
    fr_lu: ["fruit", "fʁɥi"],  // en.Wiktionary French entry "fruit" + IDS/IE-CoR fruit; standard French word
    fr_qc: ["fruit", "fʁɥi"],  // en.Wiktionary French entry "fruit" + IDS/IE-CoR fruit; standard French word
    fr_sn: ["fruit", "fʁɥi"],  // en.Wiktionary French entry "fruit" + IDS/IE-CoR fruit; standard French word
    fro: ["fruit", "fryi̯t"],  // en.Wiktionary Old French entry "fruit" + IE-CoR fruit; IPA /ˈfɾyi̯t/ with r as row
    fud: ["fua", "fua"],  // ABVD fua (Futuna, East)
    fur: ["pome", "ˈpome"],  // en.Wiktionary Friulian entry "pome" + IE-CoR pome [pome]
    fy: ["frucht", "fryːxt"],  // Wiktionary West Frisian 'frucht' /ˈfryːxt/ 'fruit'; West Frisian Swadesh list 'fruit, frucht'; Wiktionary 'fruit' translations give frucht for the plant sense and fruit for the food sense, so the plan
    ga: ["toradh", "ˈt̪ˠʌɾˠə"],  // en.Wiktionary Irish entry "toradh" + IDS toradh (first)/IE-CoR toradh; IPA Munster
    gan: ["水果", "sui˨˩˧ kuo˨˩˧"],  // en.wiktionary Module:dialect synonyms/zh/水果 (Nanchang 水果); lexibank liusinitic Nanchang 水果 sui213 kuo213 (citation tones); lexibank beidasinitic Nanchang 水果; en.wiktionary 水果 zh-pron (Nanchang /sui²¹³
    gd: ["meas", "mĩs"],  // en.Wiktionary Scottish Gaelic entry "meas" + noun "fruit"; IE-CoR meas
    gez: ["ፍሬ", "fəre"],  // en.wiktionary Geez ፍሬ fəre first gloss "fruit"
    gl: ["froito", "ˈfɾojto"],  // en.Wiktionary Galician entry "froito" + first gloss "fruit (of a plant)" (froita = "a piece of fruit")
    gld: ["амтака", "amtaka"],  // Wiktionary амтака (Nanai noun "fruit, berry"), IPA /amtaka/; robbeets amtaka
    gmy: ["𐀏𐀡", "karpos"],  // en.Wiktionary Mycenaean Greek entry "𐀏𐀡" + ka-po; IE-CoR ka-po [karpós]
    gn: ["yva", "ɨˈʋa"],  // English Wiktionary yva (Paraguayan Guarani) noun, first sense 'fruit', IPA [ɨˈʋa]; IDS and tuled list ʔa / ɨva. 'a was not used: its Wiktionary noun's first sense is 'fall'
    goh: ["obaz", "ˈobas"],  // IE-CoR Old High German obaz [obas̻] fruit; IDS obaz first. z written s as row grōz [ɡroːs]
    got: ["𐌰𐌺𐍂𐌰𐌽", "ˈakran"],  // Wiktionary Gothic 𐌰𐌺𐍂𐌰𐌽 (akran) /ˈakran/ 'fruit'; Gothic Swadesh list; IE-CoR akran; Wiktionary 'fruit' translations
    gqu: ["mei31", "mei˧˩"],  // ABVD Gelao (Wanzi) mei31 (fruit); Gelao (Dagouchang) mei31.
    grt: ["bite", "bite"],  // en.wiktionary entry bite, Garo (fruit); lexibank sagartst (Sagart et al. 2019 Sino-Tibetan database) Garo_Garo bite (the fruit)
    gsw: ["Frucht", "frʊxt"],  // IE-CoR German: Bernese 'Frucht' [frʊxt] fruit
    gu: ["ફળ", "pʰəɭ"],  // Wiktionary ફળ (Gujarati noun, 1st gloss 'fruit', IPA /ˈpʰəɭ/)
    gun: ["ʼa", "ʔa"],  // English Wiktionary 'a (Mbya Guarani) noun 'fruit' (a separate noun 'a means 'hair'); lexibank tuled Mbya ʔa (FRUIT). Apostrophe written ʼ as in the row's yʼu
    guu: ["himohimo", "himohimo"],  // IDS Yanomámi himo-himo; huntergatherer himo, himohimo
    guz: ["ritunda", "ɾitunda"],  // TLS (Nurse & Philippson 1975, Tanzanian Language Survey; lexibank tls) Gusii 'ritunda' glossed fruit. IPA derived from the spelling in the row's style (ng = ŋɡ, gh = ɣ, sh = ʃ, ny = ɲ, doubled vowel =
    gv: ["mess", "mes"],  // en.Wiktionary Manx entry "mess" + IE-CoR mess
    h_vedic: ["फलम्", "pʰɐ́lɐm"],  // Wiktionary entry Sanskrit फल n. "fruit" (nom. sg. फलम्); IE-CoR Vedic phálam; IDS
    haw: ["hua", "hua"],  // Wiktionary hua (1st gloss fruit); ABVD, IDS, WOLD, Walworth hua
    hay: ["ekiraba", "ekiraba"],  // TLS (Nurse & Philippson 1975, Tanzanian Language Survey; lexibank tls) Haya 'ekiraba' glossed fruit. IPA derived from the spelling in the row's style (ng = ŋɡ, gh = ɣ, sh = ʃ, ny = ɲ, doubled vowel = 
    haz: ["میوه", "meːwa"],  // Wiktionary entry Persian میوه Hazaragi [meː.wá]
    he: ["פרי", "pəˈʁi"],  // en.wiktionary Hebrew פְּרִי /pəˈri/ first gloss "fruit"; IPA r written ʁ as in the row (לראות liʁʔot)
    hi: ["फल", "pʰəl"],  // Wiktionary फल (Hindi noun, 1st gloss 'fruit'); IE-CoR phala
    hmn: ["txiv", "tsi˨˦"],  // English Wiktionary White Hmong "txiv" Etym. 2 n. fruit, /t͡ɕi˧˦/ (tx written ts as the row's kua txob, -v ˨˦ as tshauv); WOLD txiv (the fruit); ABVD tsi 3.
    hot: ["anuŋ", "anuŋ"],  // ABVD anuŋ (Hote, Misim)
    hr: ["voće", "ʋǒtɕe"],  // Wiktionary entry воће/voće "fruit" /ʋǒt͡ɕe/; IE-CoR
    hsn: ["水果", "ɕyei˦˩ ko˦˩"],  // en.wiktionary Module:dialect synonyms/zh/水果 (Changsha 水果); lexibank beidasinitic & lexibank liusinitic Changsha 水果 ɕyei41 ko41; en.wiktionary 水果 zh-pron (Changsha /ɕy̯e̞i̯⁴¹ ko⁴¹/)
    ht: ["fwi", "fwi"],  // en.Wiktionary Haitian Creole entry "fwi"
    hu: ["gyümölcs", "ˈɟymøltʃ"],  // Wiktionary gyümölcs (Hungarian noun, 1st gloss "fruit (typically sweet or sour edible part of a plant)"), IPA [ˈɟymølt͡ʃ]; IDS gyümölcz (old spelling)
    huz: ["пихъ", "piqχ"],  // IDS Hunzib пихъ "fruit"
    hy: ["միրգ", "miɾkʰ"],  // Wiktionary entry միրգ "fruit"; IE-CoR; IDS (pˀtuɣ, mirg)
    hyw: ["պտուղ", "bəˈduʁ"],  // Wiktionary entry պտուղ "fruit" Western /bəˈduʁ/; IE-CoR Western; IDS Western
    ia: ["fructo", "ˈfrukto"],  // English Wiktionary fructo (Interlingua) noun 'fruit', IPA /ˈfɾuk.to/ (row writes r, as in ˈɡrande)
    iba: ["buah", "buah"],  // Wiktionary buah (Iban, fruit); ABVD buah
    ibg: ["vunga", "vuŋa"],  // ABVD vunga (Ibanag, fruit)
    id: ["buah", "ˈbuah"],  // Wiktionary buah (1st gloss fruit), IPA /ˈbuah/; ABVD, DiACL, WOLD buah
    ig: ["mkpụrụ osisi", "m̩kpʊɾʊ osisi"],  // Wiktionary Igbo 'mkpụrụ osisi' 'fruit' (only sense); no tones given by the source
    ilo: ["bunga", "ˈbuŋa"],  // Wiktionary bunga (Ilocano, 1st gloss "(botany) fruit"), ilo-IPA búnga; ABVD bunga
    inh: ["сом", "som"],  // en.wiktionary Ingush сом "fruit"; IDS сом
    io: ["frukto", "ˈfrukto"],  // English Wiktionary frukto (Ido) noun, first sense 'fruit', IPA /ˈfruk.to/
    is: ["ávöxtur", "ˈauːvœxstʏr"],  // Wiktionary Icelandic 'ávöxtur' /auvœkstʏr/ 'fruit'; Icelandic Swadesh list /ˈauvœxstʏr/ (used); IE-CoR ávöxtur; first in Wiktionary 'fruit' translations
    it: ["frutto", "ˈfrutto"],  // en.Wiktionary Italian entry "frutto" + first gloss "fruit" (frutta = "fruit (food)", IDS/IE-CoR frutta)
    ium: ["biouv", "pjou˦"],  // English Wiktionary Iu Mien "biouv" n. fruit (no IPA); chenhmongmien Mien pjəu⁵³; ABVD Mien (Jiangdi) pjou52. b written p, i before a vowel j, as the row's biaa pjaː; -v ˦ as mbungv.
    izh: ["ploda", "ˈplodɑ"],  // Wiktionary ploda (Ingrian noun "fruit (any fruiting body)"), IPA /ˈplodɑ/
    ja: ["実", "mi"],  // en.wiktionary 実 (み) first gloss 'fruit (a product of fertilization in a plant)'; 精選版日本国語大辞典 (kotobank) み① 草木にみのったもの。植物の果実; ABVD Japanese (Tokyo) mi 'fruit'; lexibank robbeetsaltaic Japanese mi 'fruit 
    ja_heian: ["実", "mi"],  // 精選版日本国語大辞典 (kotobank) み① 植物の果実, citation 源氏物語 (1001‐14) '秋の田のみ'
    ja_kyo: ["実", "miː"],  // ABVD Japanese (Kyoto) mii 'fruit' (Hattori, IJAL 27); en.wiktionary 実: Kyoto dialectal accent みー míí (ref. ZAJ). Long vowel as the row's 葉 haː
    jam: ["fruut", "fɹuːt"],  // Wiktionary Jamaican Creole 'fruut' 'fruit'; Jamaican Creole Swadesh list; IDS (Limonese) frut. IPA from Cassidy–LePage spelling as row: sliip [sliːp], red [ɹɛd]
    jbo: ["grute", "ˈɡrute"],  // Lojban official gismu list (lojban.org/publications/wordlists/gismu.txt): grute 'fruit' — x1 is a fruit of species x2. Penultimate stress as in the row
    jiu: ["a33sɯ33ke33kɯ44", "a˧˧sɯ˧˧ke˧˧kɯ˦˦"],  // lexibank suntb (Sun Hongkai et al. 1991, Zangmianyu yuyin he cihui), Jinuo a³³sɯ³³ke³³kɯ⁴⁴ fruit (row matches this list)
    jra: ["boh", "bɔh"],  // ABVD boh (Jarai, fruit)
    jv: ["woh", "wɔh"],  // Wiktionary ꦮꦺꦴꦃ (Javanese, fruit; romanization woh); ABVD woh (Yogyakarta, Malang); DiACL wɔh
    jya: ["ʃəŋ tok", "ʃəŋtok"],  // lexibank suntb (Sun Hongkai et al. 1991, Zangmianyu yuyin he cihui) rGyalrong ʃəŋ tok fruit; sagartst rGyalrong_Maerkang ʃəŋ tok
    ka: ["ხილი", "xili"],  // en.wiktionary Georgian ხილი [χili] "fruit, fruits" (everyday word; ნაყოფი is "fruit (part of a plant)")
    kac: ["namsi", "nam˧˩si˧˩"],  // lexibank marrisonnaga (Marrison 1967) Jingpho nam◦si (fruit); suntb Jingpho nam³¹si³¹ fruit (sagartst gives the root si³¹)
    kde: ["litunda", "litunda"],  // lexibank tls (Tanzania Language Survey) Makonde litunda "fruit"
    kea: ["fruta", "ˈfɾuta"],  // en.Wiktionary Kabuverdianu entry "fruta" + IPA from ALUPEC spelling in row style
    kek: ["u", "u"],  // WOLD/SAbor Qʼeqchiʼ u "the fruit"
    kgp: ["ka kanẽ", "ka kanɛ̃"],  // huntergatherer Kaingang ka kanẽ; IDS ka kanɛ̃ "fruit"
    khb: ["ᦖᦱᧅ", "maːk˧˥"],  // English Wiktionary Lü "ᦖᦱᧅ" n. fruit, nut, /maːk̚˧˥/; fruit table ᦖᦱᧅ; IDS Tai Lü ma:k.9 (first element of its fruit entry).
    khg: ["ཤིང་ཏོག", "ɕʰin˥˥tʰo˥˧"],  // lexibank suntb (Sun Hongkai et al. 1991, Zangmianyu yuyin he cihui) Tibetan (Khams:Dege) ɕhin⁵⁵tho⁵³ fruit (row tree ཤིང ɕʰin˥˥ = this list); sagartst Tibetan_Batang xhĩ⁵⁵thoʔ⁵³; spelling from en.wikt
    ki: ["itunda", "itunda"],  // Wiktionary Kikuyu 'itunda' /ì.tù.ⁿdá/ 'fruit' (only sense); TLS Kikuyu 'itunda'; IPA in row style
    kjg: ["pleʔ", "pleʔ"],  // Nagaraja et al. (lexibank/nagarajakhasian) Khmu pleʔ (fruit).
    kk: ["жеміс", "ʒeˈmɪs"],  // Wiktionary жеміс (Kazakh noun, 1st gloss "fruit"); ABVD ʤemɨs; savelyev žemĭs. IPA from spelling, row style (кішкене kɪʃkeˈne)
    km: ["ផ្លែ", "pʰlae"],  // English Wiktionary Khmer "ផ្លែ" n. fruit (first sense), /pʰlae/; ABVD plae (fruit). The table's ផ្លែឈើ is glossed "fruit (of a tree)".
    kmc: ["təm33", "təm˧˧"],  // IDS (lexibank/ids) Southern Kam təm.33 (fruit); ABVD Dong, Southern gives təm33 beside tui55.
    kn: ["ಹಣ್ಣು", "haɳːu"],  // Wiktionary ಹಣ್ಣು (Kannada noun 'ripe fruit or fruit in general')
    ko: ["열매", "jʌlmɛ"],  // 표준국어대사전 (stdict.korean.go.kr) 열매1 식물이 수정한 후 씨방이 자라서 생기는 것; en.wiktionary 열매 'fruit' [jʌ̹ɭmɛ]; lexibank robbeetsaltaic Korean yelmay 'fruit (n.)'. Chose 열매 (plant fruit) over 과일 (edible fruit, defined 
    ko_bus: ["열매", "jʌlmɛ"],  // lexibank robbeetsaltaic Southern Gyeongsang yelmay 'fruit (n.)' (= standard 열매, 표준국어대사전 (stdict.korean.go.kr))
    ko_jl: ["열매", "jəlmɛ"],  // lexibank robbeetsaltaic Northern + Southern Jeolla yelmay 'fruit (n.)' (= standard 열매, 표준국어대사전 (stdict.korean.go.kr))
    ko_mid: ["여·름", "jəlɨm"],  // en.wiktionary/kaikki Middle Korean 여름〮 (yèlúm) 'fruit' /jə̀lɨ́m/; 우리말샘 여름「003」 ‘열매’의 옛말; lexibank robbeetsaltaic (Late) Middle Korean yelum 'fruit (n.)'. Tone dot written before the syllable as in the
    kpf: ["bon", "bon"],  // lexibank mcelhanonhuon and transnewguineaorg Komba bon- '(its) fruit'. Without the hyphen as the row's bit
    kpj: ["bəderatɨ", "bəderatɨ"],  // IDS Karajá bəderatɨ "fruit"
    kr: ["tada kəskabe", "tada kəskabe"],  // WOLD (Kanuri, Löhr & Wolff; lexibank wold): tádà kə̀skábè 'the fruit' (lit. 'child of tree'); the only fruit form in WOLD Kanuri
    krj: ["prutas", "pɾutas"],  // ABVD prutas (Kinaray-a, fruit)
    ksb: ["tunda", "tunda"],  // TLS (Nurse & Philippson 1975, Tanzanian Language Survey; lexibank tls) Sambaa 'tunda' glossed fruit. IPA derived from the spelling in the row's style (ng = ŋɡ, gh = ɣ, sh = ʃ, ny = ɲ, doubled vowel = 
    kum: ["емиш", "jeˈmiʃ"],  // Wiktionary емиш (Kumyk noun "fruit"); IDS емиш; savelyev yemiš
    ky: ["жемиш", "dʒeˈmiʃ"],  // Wiktionary жемиш (Kyrgyz noun "fruit, berry"); ABVD ʤemiʃ; robbeets ǰemiš
    la: ["pōmum", "ˈpoːmum"],  // en.Wiktionary Latin entry "pomum" + IDS pōmum (first)/IE-CoR pōmum; Classical IPA in row style
    lep: ["ᰣᰦᰎᰩᰳ", "ʔapɔt"],  // en.wiktionary entry ᰣᰦᰎᰩᰳ, Lepcha (fruit), tr. ʔápót, /ʔa.pɔt/ from {{lep-IPA}}; R:lep:LEED 26, Mainwaring 222-223
    lez: ["емиш", "emiʃ"],  // IDS Lezgian емиш "fruit"; DiACL emiš; translation table емиш; e- spelled as in the row (еке eke)
    lg: ["ekibala", "etʃibala"],  // Wiktionary Luganda 'ekibala' /ecíbalá/ 'fruit, agricultural produce' (first sense); TLS Luganda 'kibala' (fruit). IPA written in the row's style (kirungi tʃiruŋɡi: c as tʃ, no tones)
    lic: ["tsho:m1 tshai1", "tsʰoːm˥˧ tsʰai˥˧"],  // ABVD (lexibank/abvd) Hlai (Baoding) tsho:m1 tshai1 (fruit); IDS Hlai (Baoting) cho:m.1 chai.1. Tone 1 ˥˧ as the row's tshai1.
    lo: ["ໝາກໄມ້", "maːk˧˩ maj˥˨"],  // English Wiktionary Lao "ໝາກໄມ້" n. fruit, Vientiane [maːk̚˧˩.maj˥˨]; fruit (food) table ໝາກໄມ້; ABVD mȁːk / maːk² is its head ໝາກ (nut, fruit).
    lt: ["vaisius", "ˈvɐɪsʲʊs"],  // en.Wiktionary Lithuanian entry "vaisius" + IDS/IE-CoR vaĩsiai (pl.); Wiktionary [²ˈʋɐɪˑsʲʊ̟s] in row style
    lv: ["auglis", "ˈauɡlis"],  // en.Wiktionary Latvian entry "auglis" + IDS auglis; Wiktionary [âwɡlis] in row style
    mad: ["buwa", "buwa"],  // ABVD buwa; DiACL buwa (Madurese)
    max: ["buah", "buah"],  // ABVD buah (Ternate Pasar Malay)
    mbc: ["yekkari", "jekkari"],  // IDS / huntergatherer Macushi yekkari "fruit"
    mch: ["chööjüdüjüdü", "tʃəːhɨɾ̠ɨːhɨɾ̠ɨ"],  // Wiktionary Yeʼkwana chööjüdüjüdü "fruit" [t͡ʃəːhɨɾ̠ɨːhɨɾ̠ɨ]; IDS De'kwana čə̄hɨdɨ̄-hɨdɨ
    mdr: ["bua", "bua"],  // Wiktionary bua (Mandar, fruit), IPA /bua/ (R:mdr:Sagitta p.12)
    mfe: ["frwi", "fʁwi"],  // en.Wiktionary Mauritian Creole entry "frwi" + IPA from phonemic orthography, row style
    mg: ["voankazo", "vuanˈkazu"],  // Wiktionary voankazo (Malagasy, fruit); DiACL vua-n-kazu (Merina). IPA from the regular spelling in row style (o→u, penult stress)
    mhy: ["wuaʔ", "wuaʔ"],  // ABVD wuaʔ; Smith Borneo wuaʔ; DiACL wua
    mi: ["hua", "hua"],  // Wiktionary hua (Māori, 1st gloss fruit); ABVD, IDS, Walworth hua
    mic: ["amaloʼqoman", "amaloːɣoman"],  // Mi'gmaq/Mi'kmaq Online Talking Dictionary (mikmaqonline.org), entry page amalo'qoman 'Fruit' (noun inanimate), guide a·mal·oo·hgo·man; minijg was not used (first gloss 'berry'). ' written ʼ as in the 
    mk: ["овошје", "ˈɔvɔʃjɛ"],  // Wiktionary entry овошје "fruit"; IE-CoR ovošǰe
    mkz: ["ateisu", "ateisu"],  // lexibank ABVD Makasae ateisu 'fruit'; transnewguineaorg 'atɛ 'isu (tree + fruit). ABVD matches the row (nawa, gehe, tae, ena, rau, ira, asa, tana, ateasa)
    ml: ["പഴം", "paɻam"],  // Wiktionary പഴം (Malayalam noun, 1st gloss 'fruit')
    mlm: ["hui1", "hui˦˨"],  // ABVD Mulam (Dongmen) hui1 (fruit); IDS Mulam hui.1 (Siba çui1). Tone 1 ˦˨ as the row's fi1.
    mmd: ["la:k8 mai4", "laːk˨˦ mai˨˦"],  // ABVD (lexibank/abvd) Maonan la:k8 mai4 (fruit); IDS Maonan la:ʔ.8 mai.4. Long tone 8 ˨˦ as the row's la:k8 van1; tone 4 ˨˦ as la:u4.
    mn: ["жимс", "tɕims"],  // Wiktionary жимс (Mongolian noun "fruit"), IPA /t͡ɕims/ (үр = "seed")
    mn_cn: ["ᠵᠢᠮᠢᠰ", "dʒims"],  // Wiktionary жимс (Mongolian), "Mongolian spelling ᠵᠢᠮᠢᠰ (ǰimis)", gloss "fruit"; IPA as given there
    mnc: ["ᡨᡠᠪᡳᡥᡝ", "tubihə"],  // Wiktionary ᡨᡠᠪᡳᡥᡝ (tubihe, Manchu noun "fruit"); robbeetsaltaic tubihə (IPA from it, row style)
    mni: ["ꯍꯩ", "həi"],  // en.wiktionary entry ꯍꯩ Etym.2, Manipuri (noun: fruit), IPA [hɐj] (written həi as the row writes ꯩ: ꯃꯩ mə́i); marrisonnaga Manipuri hei (also u◦hei); R:mni:Sharma
    mnp: ["水果", "sy˨˩ kua˨˩"],  // en.wiktionary Module:dialect synonyms/zh/水果 (Jian'ou 水果); en.wiktionary 水果 zh-pron (Jian'ou /sy²¹ kua²¹/)
    mnw: ["သတ်", "sɔt"],  // English Wiktionary Mon "သတ်" n. fruit; nut; berry, /sɔt/ (via kaikki Mon dump); ABVD Mon sɔt (fruit).
    moc: ["la", "la"],  // IDS Mocoví l-a "fruit"
    moh: ["káhi", "ɡáhi"],  // Wiktionary káhi "fruit", IPA /ˈɡahi/ (stress as row accent)
    mqy: ["wua", "vua"],  // ABVD wua (Manggarai); DiACL vua; w = v as row waé vae
    mr: ["फळ", "pʰəɭ"],  // Wiktionary entry Marathi फळ "fruit"; IE-CoR phaḷa
    mra: ["pleʔ", "pleʔ"],  // IDS Mlabri pleʔ (fruit).
    mrq: ["hua", "hua"],  // ABVD hua (Marquesan; Nukuhiva)
    mrw: ["bonga", "boŋa"],  // Wiktionary bonga (Maranao, fruit); DiACL bonga; ABVD [b]oŋa
    ms: ["buah", "ˈbuah"],  // Wiktionary buah (Malay, 1st gloss fruit), IPA /ˈbuah/
    mt: ["frott", "frɔt"],  // en.wiktionary Maltese frott /frɔt/ "fruit"
    mtq: ["tlải", "tlaːj"],  // English Wiktionary Muong "tlải" n. (Mường Bi) fruit, /tlaːj³/ (Nguyễn Văn Khang et al. 2002); tone number dropped as in the row (cf. batch 11 tlời).
    myx: ["litunda", "litunda"],  // TLS (Nurse & Philippson 1975, Tanzanian Language Survey; lexibank tls) Lumasaaba 'litunda (pl. kamatunda)' glossed fruit. IPA derived from the spelling in the row's style (ng = ŋɡ, gh = ɣ, sh = ʃ, ny 
    mzh: ["lha", "ɬa"],  // WOLD/SAbor Wichí lha "the fruit"
    nan_ph: ["果子", "ke˥˥˦ tsi˥˥˦"],  // en.wiktionary Module:dialect synonyms/zh/水果 (Philippine-MN 果子); en.wiktionary 果子 zh-pron (Jinjiang, Philippines /ke⁵⁵⁴⁻²⁴ t͡si⁵⁵⁴/, citation tones)
    nan_qz: ["果子", "kə˥˥˦ tsi˥˥˦"],  // en.wiktionary Module:dialect synonyms/zh/水果 (Quanzhou 果子); en.wiktionary 果子 zh-pron (Quanzhou /kə⁵⁵⁴⁻²⁴ t͡si⁵⁵⁴/, citation tones; 'fruit')
    nan_zz: ["果子", "kue˥˧ tsi˥˧"],  // en.wiktionary Module:dialect synonyms/zh/水果 (Zhangzhou 果子); en.wiktionary 果子 zh-pron (Zhangzhou /kue⁵³⁻⁴⁴ t͡si⁵³/, citation tones)
    nci: ["xōchihcualli", "ʃoːtʃiʔˈkʷalːi"],  // English Wiktionary xochihcualli (Classical Nahuatl) 'the fruit of a tree or other plant', IPA [ʃoː.t͡ʃiʔˈkʷá.lːi]; macron spelling xōchihcualli is listed in the entry (row uses macrons: huēi, tepitōn)
    nd: ["isithelo", "isitʰelo"],  // Wiktionary entry isithelo (Northern Ndebele; fruit) via kaikki.org dump
    nds: ["Aaft", "aːft"],  // Wiktionary Low German 'Aaft' (German Low German) 'fruit'; Wiktionary 'fruit' translations (Low German 'Frucht, Aaft'; Frucht has no Low German entry). aa as row Saat [saːt]
    ne: ["फल", "pʰʌl"],  // Wiktionary entry Nepali फल "fruit" [pʰʌl]
    new: ["सि", "si"],  // en.wiktionary entry सि, Newar (fruit), IPA [si] from {{new-IPA}}
    nia: ["bua", "bua"],  // ABVD bua (Nias)
    nij: ["bua", "bua"],  // Wiktionary bua (Ngaju, fruit); ABVD bua
    niu: ["fua", "fua"],  // ABVD fua (Niue, fruit)
    njo: ["tejang", "tətʃaŋ"],  // en.wiktionary entry tejang, Chungli Ao (fruit), [tə˥.tʃaŋ˥] (tones dropped); marrisonnaga Ao Chungli te◦jang
    nl: ["vrucht", "vrʏxt"],  // Wiktionary Dutch 'vrucht' /vrʏxt/ 'fruit (often edible, seed-bearing part of a plant)' (first sense); Dutch Swadesh list 'fruit, vrucht'; IDS 'vrucht; fruit'. Wiktionary 'fruit' is the collective food
    nl_be: ["vrucht", "vrʏxt"],  // Wiktionary Dutch 'vrucht' /vrʏxt/ 'fruit (often edible, seed-bearing part of a plant)' (first sense); Dutch Swadesh list 'fruit, vrucht'; IDS 'vrucht; fruit'. Wiktionary 'fruit' is the collective food
    nmf: ["athei", "atʰei"],  // lexibank marrisonnaga (Marrison 1967) Tangkhul a◦thei (fruit); sagartst Naga_Ukhrul tʰej
    nn: ["frukt", "frʉkt"],  // Wiktionary Norwegian Nynorsk 'frukt' 'fruit ((edible) part of plant)' (first sense); IE-CoR Nynorsk frukt; Wiktionary 'fruit' translations. IPA from Wiktionary Bokmål frukt /frʉkt/ (same word)
    no: ["frukt", "frʉkt"],  // Wiktionary Norwegian Bokmål 'frukt' /frʉkt/ 'fruit (part of plant)'; Wiktionary 'fruit' translations
    nog: ["емис", "jeˈmis"],  // Wiktionary емис (Nogai noun "fruit"); IDS емис; savelyev yemis
    nuf: ["tɕhɯ55tɕhɯ55", "tɕʰɯ˥˥tɕʰɯ˥˥"],  // lexibank suntb (Sun Hongkai et al. 1991, Zangmianyu yuyin he cihui), Nusu (Bijiang) tɕhɯ⁵⁵tɕhɯ⁵⁵ fruit (row matches this list)
    nv: ["tsin bineestʼąʼ", "tsʰìn pìnèːstʼɑ̃̀ʔ"],  // English Wiktionary tsin bineestʼąʼ (Navajo) noun 'fruit (food)'; also the Navajo translation of fruit (food). IPA from the tone-marked orthography as the row does (tsin → tsʰìn as in the row's tree)
    ny: ["chipatso", "tʃipatso"],  // Wiktionary Chichewa 'chipatso' /t͡ʃiˈpá.t͡so/ 'fruit' (first sense); IPA in row style
    nyo: ["ekijuma", "ekidʒuma"],  // lexibank tls (Tanzania Language Survey) Runyoro ekijuma "fruit"
    och: ["實", "*mə.li[t]"],  // lexibank sagartst Old Chinese 'the fruit' *mə.li[t]; ABVD Old Chinese 'fruit'; en.wiktionary 實 zh-pron (Baxter–Sagart /*mə.li[t]/, BS gloss 'fruit; full')
    ojp: ["実", "mï"],  // 精選版日本国語大辞典 (kotobank) み【実】① 植物の果実, citation 古事記 (712) 歌謡 '微 (ミ)' (微 = mi₂); lexibank robbeetsaltaic Old Japanese mwi 'fruit (n.)'; en.wiktionary 実 'from Old Japanese, first attested in Kojiki'. mi₂ wr
    om: ["fuduraa", "fuduraː"],  // en.wiktionary Oromo fuduraa /ˈfʊdʊrɑ́ː/ "fruit"; translation table
    or: ["ଫଳ", "pʰɔɭɔ"],  // Wiktionary ଫଳ (Odia noun, 1st gloss 'fruit'); final inherent ɔ as in row ବଡ଼ bɔɽɔ
    os: ["дыргъ", "dɨrʁ"],  // Wiktionary entry Ossetian дыргъ "fruit"; IE-CoR Iron dyrǧ; IDS
    osx: ["fruht", "fruht"],  // IE-CoR Old Saxon fruht [fruht] fruit
    p_hmx: ["*pji̯əuˣ", "pji̯əu"],  // lexibank ABVD Proto-Hmong-Mien (Ratliff 2010, Hmong-Mien language history) *pji̯əuX 'fruit'. Tone X written ˣ and dropped from the IPA as in the row's *-bɔuˣ / bɔu (ABVD *-bɔuX)
    p_sit: ["*sey", "sej"],  // English Wiktionary Reconstruction:Proto-Sino-Tibetan/səj noun 'fruit'; the page gives Proto-Tibeto-Burman *sey (Benedict 1972; STEDT #1019). Row uses STEDT/Benedict notation (*dzya, *ti(y)); y → j as 
    pa: ["ਫਲ", "pʰəl"],  // Wiktionary ਫਲ (Punjabi noun, 1st gloss 'fruit'); IE-CoR pʰal
    pam: ["bunga", "ˈbuŋa"],  // ABVD búŋa / bunga (Kapampangan, fruit), two entries
    pap: ["fruta", "fruta"],  // en.Wiktionary Papiamentu entry "fruta" + IPA from phonemic orthography, row style
    paus: ["*buaq", "buaq"],  // lexibank ACD (Blust & Trussel, Austronesian Comparative Dictionary) PAN *buaq 'fruit' (also maR-buaq 'bear fruit'); ABVD Proto-Austronesian (Blust) *buaq FRUIT
    pi_edu: ["phala", "pʰala"],  // Wiktionary entry Pali phala "fruit (of a tree)"; IE-CoR
    pkp: ["wua", "wua"],  // ABVD wua (Pukapuka, fruit)
    pl: ["owoc", "ˈɔvɔts"],  // Wiktionary entry owoc "fruit"; IE-CoR owoce; IDS
    plg: ["hala", "hala"],  // IDS Pilagá hal-a "fruit"
    pll: ["ɓleː", "ɓleː"],  // Deepadung et al. Palaung survey (lexibank/deepadungpalaung) Namhsan ɓleː (fruit) — the doculect of the row's eat hɔm, water ʔoːm; nagarajakhasian Palaung ple.
    pmi: ["sẽ35su̵53", "sẽ˧˥sʉ˥˧"],  // lexibank suntb (Sun Hongkai et al. 1991, Zangmianyu yuyin he cihui), Pumi (Taoba) sẽ³⁵su̵⁵³ fruit (row matches this list)
    pnb: ["پھل", "pʰəl"],  // Wiktionary entry Punjabi ਫਲ "fruit", Shahmukhi spelling پھل
    pon: ["wah", "waː"],  // Wiktionary wah (Pohnpeian, "(botany) a flower or fruit"), IPA /wɐː/ written with a as the row does (mwahu mʷaːu); ABVD wah; DiACL wā
    pqm: ["minkasik", "minkasik"],  // Peskotomuhkati-Wolastoqey Language Portal dictionary (pmportal.org/dictionary/…) minkasik, noun inanimate, 'fruit'
    prs: ["میوه", "meːwa"],  // Wiktionary entry Persian میوه Dari [meː.wá]
    psem: ["*piry-", "pirj"],  // English Wiktionary Reconstruction:Proto-Semitic/piry- noun 'fruit' (Hebrew פְּרִי pri is inherited from it). y → j as in the row's *yad- → jad
    pt: ["fruto", "ˈfɾutu"],  // en.Wiktionary Portuguese entry "fruto" + ABVD fruto; first gloss "fruit" (fruta = "fruit (as a collective)", IDS/IE-CoR fruta); IPA = Wiktionary Portugal
    pt_ao: ["fruto", "ˈfɾutu"],  // en.Wiktionary Portuguese entry "fruto" + ABVD fruto; first gloss "fruit" (fruta = "fruit (as a collective)", IDS/IE-CoR fruta); IPA = Wiktionary Portugal; standard Portuguese word
    pt_br: ["fruto / fruta", "ˈfɾutu / ˈfɾutɐ"],  // en.Wiktionary Portuguese entry "fruto" + ABVD fruto; first gloss "fruit" (fruta = "fruit (as a collective)", IDS/IE-CoR fruta); IPA = Wiktionary Brazil (final r as row); Second word fruta: English Wiktionary 'fruta' (Portuguese; IPA Brazil /ˈfɾu.tɐ/, Brazil audio; noun 'fruit (as a collective); a single piece of fruit', syn. fruto; no register/regional label). Also: the Word Map's own pt_br gloss for this word is 'Fruta' (words/fruit.js). Frequency: Hermit Dave FrequencyWords 2018 pt_br (OpenSubtitles, Brazilian Portuguese) vs pt (European).
    pt_cv: ["fruto", "ˈfɾutu"],  // en.Wiktionary Portuguese entry "fruto" + ABVD fruto; first gloss "fruit" (fruta = "fruit (as a collective)", IDS/IE-CoR fruta); IPA = Wiktionary Portugal; standard Portuguese word
    pt_mo: ["fruto", "ˈfɾutu"],  // en.Wiktionary Portuguese entry "fruto" + ABVD fruto; first gloss "fruit" (fruta = "fruit (as a collective)", IDS/IE-CoR fruta); IPA = Wiktionary Portugal; standard Portuguese word
    pt_mz: ["fruto", "ˈfɾutu"],  // en.Wiktionary Portuguese entry "fruto" + ABVD fruto; first gloss "fruit" (fruta = "fruit (as a collective)", IDS/IE-CoR fruta); IPA = Wiktionary Portugal; standard Portuguese word
    ptai: ["*ʰmaːk", "ʰmaːk"],  // lexibank ABVD Proto-Tai (Pittayaporn 2009) *ʰma:k D 'fruit'. Tone letter dropped, : written ː as in the row's *mwɯː
    pyu: ["bua", "bua"],  // Wiktionary bua (Puyuma, fruit); ABVD bua (Nanwang)
    quy: ["ruru", "ɾuɾu"],  // huntergatherer (Quechua Ayacuchano) ruru "fruit"; Wiktionary ruru "fruit, seed, pit"
    qxs: ["siemə", "sie˥˥mə˥˥"],  // lexibank suntb (Sun Hongkai et al. 1991, Zangmianyu yuyin he cihui), Qiang (Taoping) sie⁵⁵mə⁵⁵ fruit (row source list)
    rad: ["boh", "bɔh"],  // ABVD boh (Rhade, fruit)
    rbb: ["plɔːj", "plɔːj"],  // Deepadung et al. Palaung survey (lexibank/deepadungpalaung) Nan Sang plɔːj (fruit) — the doculect of the row's eat hoːm, water Ɂəm; Guang Ka and Mang Bang plɔːj too.
    rim: ["ife", "ife"],  // TLS (Nurse & Philippson 1975, Tanzanian Language Survey; lexibank tls) Nyaturu (Wil) 'ife' glossed fruit. IPA derived from the spelling in the row's style (ng = ŋɡ, gh = ɣ, sh = ʃ, ny = ɲ, doubled vow
    rm: ["fritg", "fritɕ"],  // en.Wiktionary Romansh entry "fritg" + IPA from RG spelling (tg = [tɕ])
    rn: ["ikyamwa", "ikjamwa"],  // TLS (Nurse & Philippson 1975, Tanzanian Language Survey; lexibank tls) Rundi 'ikyamwa' glossed fruit (y = j as the row's byiza bjiza). IPA derived from the spelling in the row's style (ng = ŋɡ, gh = ɣ
    ro: ["fruct", "frukt"],  // en.Wiktionary Romanian entry "fruct" + WOLD fruct, IDS poamă; fruct, IE-CoR fructe; IPA from regular spelling
    rsk: ["овоц", "ˈɔvɔts"],  // Wiktionary entry Pannonian Rusyn овоц "fruit"
    ru: ["фрукт", "frukt"],  // Wiktionary entry фрукт "fruit"; IE-CoR frukty; IDS frukty (first); плод also glossed fruit (botanical); фрукт chosen as everyday word
    rut: ["емиш", "jemiʃ"],  // IDS Rutul емиш "fruit" (Ikhrek, Mukhrek, Shinaz йемиш); Rutul writes initial e as э (эккед ekːed), so е = je
    rwk: ["nunda", "nunda"],  // TLS (Nurse & Philippson 1975, Tanzanian Language Survey; lexibank tls) "Meru" (= Rwa, see back) 'nunda' glossed fruit. IPA derived from the spelling in the row's style (ng = ŋɡ, gh = ɣ, sh = ʃ, ny = ɲ
    sa: ["फलम्", "pʰɐlɐm"],  // Wiktionary entry Sanskrit फल n. "fruit" (nom. sg. फलम्); IE-CoR Vedic phálam; IDS
    sa_edu: ["फलम्", "pʰɐlɐm"],  // Wiktionary entry Sanskrit फल n. "fruit" (nom. sg. फलम्); IE-CoR Vedic phálam; IDS
    sas: ["buaq", "buaʔ"],  // ABVD buaq (Sasak, fruit)
    sat: ["ᱡᱚ", "dʒɔ"],  // English Wiktionary Santali "ᱡᱚ" (jô) n. fruit (via kaikki Santali dump); fruit (food) table ᱡᱚ; ABVD jo̲. No IPA on the page — ᱡ dʒ as the row's ᱡᱳᱢ, ᱚ ɔ as the row's ᱞᱚ lɔ.
    sbp: ["litunda", "litunda"],  // TLS (Nurse & Philippson 1975, Tanzanian Language Survey; lexibank tls) Sangu 'litunda (pl. amatunda)' glossed fruit. IPA derived from the spelling in the row's style (ng = ŋɡ, gh = ɣ, sh = ʃ, ny = ɲ, 
    scn: ["fruttu", "ˈfruttu"],  // en.Wiktionary Sicilian entry "fruttu" + IPA from regular spelling
    sco: ["fruit", "frøt"],  // Dictionaries of the Scots Language, SND 'Fruit n.' [Insular, Mid, Southern Scots frøt] 'as in English'; Scots Swadesh list fruit = fruit
    sd: ["ميوو", "meːʋoː"],  // Wiktionary ميوو (Sindhi noun 'fruit', IPA /meː.ʋoː/)
    sda: ["bua", "bua"],  // ABVD bua (Tae' S. Toraja)
    sga: ["torad", "ˈtoɾəð"],  // en.Wiktionary Old Irish entry "torad" + IDS/IE-CoR torad; IPA /ˈt̪o.ɾəð/
    shn: ["မၢၵ်ႇ", "maːk˩"],  // English Wiktionary Shan "မၢၵ်ႇ" n. fruit, /maːk̚˩/; fruit table မၢၵ်ႇ; ABVD maak2 / maːk²; IDS (N. Shan) ma:k.2.
    shx: ["pi54", "pi˥˦"],  // ABVD She (Haifeng) pi54 (fruit); chenhmongmien She tɔŋ³³pji⁵⁵; She (Lianhua) pji3.
    si: ["පලතුරු", "pələturu"],  // Wiktionary පලතුරු (Sinhala noun 'fruit'); IE-CoR palaturu
    sk: ["ovocie", "ˈɔvɔtsi̯ɛ"],  // Wiktionary entry ovocie "fruit"; IE-CoR
    sl: ["sadje", "ˈsaːdjɛ"],  // Wiktionary entry sadje "fruit" /sàːdjɛ/; IE-CoR
    sm: ["fua", "fua"],  // Wiktionary fua (Samoan, "egg; fruit"); ABVD fua; DiACL fua
    sq: ["frutë", "ˈfɾutə"],  // Wiktionary entry Albanian frutë "fruit" /fɾutə/; IE-CoR frut
    sr: ["воће", "ʋǒtɕe"],  // Wiktionary entry воће/voće "fruit" /ʋǒt͡ɕe/; IE-CoR
    srm: ["fuúta", "fuúta"],  // WOLD Saramaccan 'fuúta' [f u ú/u t a] 'the fruit'. Row writes surface = IPA
    srn: ["froktu", "ˈfroktu"],  // Wiktionary Sranan Tongo 'froktu' 'fruit'; Sranan Swadesh list; Wiktionary 'fruit' translations. IPA from spelling as row bigi [ˈbiɡi], redi [ˈredi]
    ssw: ["sitselo", "sitselo"],  // Wiktionary entry sitselo (Swazi; fruit) via kaikki.org Swazi dump; Wiktionary Appendix:Bantu Swadesh lists Swazi sí-tselo "fruit"
    su: ["buah", "buah"],  // Wiktionary buah (Sundanese, 1st gloss fruit); DiACL buah
    sux: ["𒄧", "ɡurun"],  // English Wiktionary 𒄧 (gurun) (Sumerian) noun, first sense 'fruit, flower'
    sv: ["frukt", "frɵkt"],  // Wiktionary Swedish 'frukt' /ˈfrɵkt/ 'fruit' (first sense); Swedish Swadesh list; IE-CoR frukt [frɵkt]; IDS frukt
    sw: ["tunda", "ˈtunda"],  // Wiktionary Swahili 'tunda' /ˈtu.ⁿdɑ/ 'fruit (part of a plant)' (first sense); WOLD Swahili 'tunda' (the fruit)
    swi: ["lam1", "lam˩˩"],  // ABVD Sui lam1 (fruit); IDS Sui lam.1 (first of lam.1; kai.2). Tone 1 = ˩˩.
    sxn: ["bua", "bua"],  // ABVD bua (Sangir; Tabukang)
    syc: ["ܦܐܪܐ", "peːraː"],  // en.wiktionary Classical Syriac ܦܐܪܐ pēʾrā [pe(ʔ)rɑ] first gloss "fruit"
    ta: ["பழம்", "paɻam"],  // Wiktionary பழம் (Tamil noun 'ripe fruit (or fruit in general)', IPA /pɐɻɐm/)
    tab: ["йимиш", "jimiʃ"],  // IDS Tabasaran (Southern dialect) йимиш "fruit"; translation table йимиш
    tar: ["raká", "ɾaka"],  // Lionnet (Central Tarahumara) raká "fruit"
    te: ["పండు", "paɳɖu"],  // Wiktionary పండు (Telugu noun, 1st gloss 'fruit (botany)')
    tet: ["fuan", "fuan"],  // Wiktionary fuan (Tetum, 1st gloss fruit); ABVD fuan
    tg: ["мева", "meva"],  // Wiktionary entry Tajik мева "fruit"
    th: ["ผลไม้", "pʰon˩˩˦la˦˥maːj˦˥"],  // English Wiktionary Thai "ผลไม้" n. fruit, /pʰon˩˩˦.la˦˥.maːj˦˥/; fruit (food) table ผลไม้; WOLD phǒnlamáay; IDS phon.5-la.1-ma:j.4; ABVD phon5lamaj4.
    tkl: ["fua", "fua"],  // ABVD fua (Tokelau, fruit)
    tkr: ["мейва", "mejwa"],  // IDS Tsakhur мейва "fruit" (also Gelmets)
    tl: ["bunga / prutas", "ˈbuŋa / ˈpɾutas"],  // Wiktionary bunga (1st gloss fruit), IPA /ˈbuŋa/; ABVD bunga (prutas = fruit as food, not taken); Second word prutas: English Wiktionary 'prutas' (Tagalog); KWF Pambansang Diksiyonaryo 'prutas'
    tlh: ["naH", "nɑx"],  // boQwI' data: naH n. 'fruit, vegetable', source TKDA, KGT p.89. a → ɑ as in the row, H → x
    tob: ["ala", "ala"],  // IDS Toba al-a "fruit"
    toi: ["mucelo", "mutʃelo"],  // Wiktionary entry mucelo (Tonga (Zambia); fruit, class 3), ref. Harris p.72; en.wiktionary fruit translation mucelo
    tok: ["kili", "ˈkili"],  // lipu Linku Toki Pona dictionary (api.linku.la), core word kili 'fruit, vegetable, mushroom' (first gloss fruit). Initial stress as in the row
    tpi: ["prut", "prut"],  // Wiktionary Tok Pisin 'prut' 'fruit'; Tok Pisin Swadesh list 'pikinini bilong diwai, prut' (prut is the one-word form). Row writes surface = IPA
    tpn: ["ʼybá", "ʔɨˈβa"],  // Wiktionary Old Tupi 'ybá "fruit" /ʔɨˈβa/ (< PTG *ɨˀβa); apostrophe as row ʼy
    tpy: ["deat", "deat"],  // IDS / huntergatherer Trumai deat ~ deiat
    tr: ["meyve", "mejˈve"],  // Wiktionary meyve (Turkish noun, 1st gloss "fruit"); robbeetsaltaic meyve. IPA from regular spelling, row style
    trv: ["hii", "hii"],  // ABVD hii (Seediq L04 Truku etc.); F69 hi'i
    tsg: ["bungah", "buŋah"],  // ABVD bungah (Tausug, Jolo, fruit)
    tt: ["җимеш", "ʑiˈmeʃ"],  // Wiktionary җимеш (Tatar noun "fruit"); ru.wiktionary җимеш ("плод, фрукт"); ABVD ʤemɨʃ
    ttj: ["ekijuma", "ekidʒuma"],  // Wiktionary entry ekijuma (Tooro; fruit, kernel), IPA /ekid͡ʒúma/; lexibank tls (Tanzania Language Survey) Rutooro ekijuma "fruit"
    tvl: ["fua", "fua"],  // ABVD fua (Tuvalu; Nanumea)
    twm: ["ɕeŋ55toʔ53", "ɕeŋ˥˥toʔ˥˧"],  // lexibank suntb (Sun Hongkai et al. 1991, Zangmianyu yuyin he cihui), Tshona (Mama) = Cuona Monpa ɕeŋ⁵⁵toʔ⁵³ fruit (row matches this list)
    tyz: ["mác", "maːk̚˧˥"],  // English Wiktionary Tày "mác" n. fruit, [maːk̚˧˥] (first IPA, as the row's kin kin˧˥) (via kaikki Tày dump); ABVD Tày (Cao Bằng) mak3.
    udi: ["мейваь", "mejvæ"],  // IDS Udi мейваь "fruit"
    udm: ["емыш", "jeˈmɨʃ"],  // Wiktionary емыш (Udmurt noun "fruit"), IPA [jɛˈmɯ̈ʃ]; ru.wiktionary емыш ("фрукт, плод"); IDS yemɩš
    ug: ["مېۋە", "meˈwɛ"],  // Wiktionary مېۋە (mëwe, Uyghur noun "fruit"), IPA /mewɛ/; ABVD miwɛ; robbeetsaltaic mivä. Stress per row style
    uga: ["𐎔𐎗", "piruː"],  // en.wiktionary Ugaritic 𐎔𐎗 pr /pirû/ "fruit"
    uk: ["фрукт", "frukt"],  // Wiktionary entry фрукт "fruit (part of plant)"; IE-CoR frukti
    ur: ["پھل", "pʰəl"],  // Wiktionary پھل (Urdu noun, 1st gloss 'fruit'); IE-CoR phal
    uz: ["meva", "meˈva"],  // Wiktionary meva (Uzbek noun "fruit"); robbeetsaltaic meva
    vi: ["quả", "kwaː˧˩˧"],  // English Wiktionary "quả" n. (Northern Vietnam) piece of fruit, Hà Nội [kwaː˧˩] (hỏi written ˧˩˧ as the row's nhỏ); WOLD quả (the fruit, listed first). trái is labelled South Central/Southern.
    vi_nom: ["果", "kwaː˧˩˧"],  // English Wiktionary "quả" Etym. 1: Sino-Vietnamese word from 果 (fruit); no separate Nôm listed (as batch 11 湖 hồ).
    vi_s: ["trái", "ʈaːj˧˥"],  // English Wiktionary "trái" Etym. 2 n. (chiefly South Central Vietnam, Southern Vietnam) piece of fruit, Saigon [ʈaːj˦˥]; WOLD trái (the fruit); ABVD trái (fruit). Sắc ˧˥ as the row's thấy.
    vo: ["fluk", "fluk"],  // English Wiktionary fluk (Volapük) noun 'fruit', IPA [fluk]
    wa: ["frut", "fʁy"],  // en.Wiktionary Walloon entry "frut" + /fʀy/; IE-CoR frut [fʁy]
    wbt: ["jukurta", "ɟukuʈa"],  // lexibank bowernpny (Bowern Pama-Nyungan database) Warnman jukurta 'fruit' [c u k u ʈ a]; j → ɟ as in the row's nguja → ŋuɟa
    wls: ["fua", "fua"],  // ABVD fua (Uvea, East, fruit)
    wo: ["meññeef", "mɛɲːɛːf"],  // Wiktionary Wolof 'meññeef' 'fruit' (only sense; 'doom' has 'child' as first sense, so dropped); IPA derived in the row's style (lekk lɛkː: e = ɛ, double consonant = ː, ee = ɛː)
    xct: ["ཤིང་ཏོག", "ɕiŋtok"],  // en.wiktionary entry ཤིང་ཏོག (fruit; Old Tibetan /*ɕiŋ.tok/); lexibank sagartst (Sagart et al. 2019 Sino-Tibetan database) Old Tibetan ɕiŋ+tog; suntb Written Tibetan ɕiŋ tog; marrisonnaga ʃiṅ tog (also
    xct_litpr: ["ཤིང་ཏོག", "ɕiŋto"],  // en.wiktionary entry ཤིང་ཏོག (fruit); Lhasa reading /ɕiŋ˥˥.to˥˨/ from {{bo-IPA}}, toneless as the row
    xh: ["isiqhamo", "isikǃʰaːmo"],  // Wiktionary Xhosa 'isiqhamo' [ísíkǃʰaːmo] 'fruit' (only sense); IPA in row style (igqabi iɡǃaːɓi), tones dropped
    xkz: ["za", "zɐ"],  // en.wiktionary entry ཟ, Kurtöp (noun: fruit), romanization za, [zɐ̀] (tone dropped as in the row)
    xog: ["ekibala", "ekibala"],  // lexibank tls (Tanzania Language Survey) Lusoga ekibala "fruit"
    xpr: ["bār", "baːr"],  // IE-CoR Parthian bār [b ɑː ɾ]
    xul: ["dunnong", "dunːoŋ"],  // lexibank bowernpny (Bowern Pama-Nyungan database) Ngunawal dunnong 'fruit' [d u nː o ŋ]; nn → nː as in the row's munna → munːa
    yao: ["isogosi", "isoɡosi"],  // TLS (Nurse & Philippson 1975, Tanzanian Language Survey; lexibank tls) Yao 'isogosi' glossed fruit. IPA derived from the spelling in the row's style (ng = ŋɡ, gh = ɣ, sh = ʃ, ny = ɲ, doubled vowel = l
    yi: ["פֿרוכט", "frʊxt"],  // Wiktionary Yiddish פֿרוכט [fʁʊχt] (Litvish) 'fruit'; Yiddish Swadesh list frukht; Wiktionary 'fruit' translations. r/x as row רויך [rɔɪ̯x]
    yo: ["èso", "èso"],  // Wiktionary Yoruba 'èso' 'fruit; banana' (first sense fruit; also the fruit translation table); IPA derived (low tone as written)
    yue_dg: ["生果", "sɛŋ˨˩˧ kɔ˧˥"],  // en.wiktionary Module:dialect synonyms/zh/水果 (Dongguan 生果); en.wiktionary 生果 zh-pron (Dongguan Guancheng /sɛŋ²¹³ kɔ³⁵/)
    yue_ts: ["生果", "saŋ˧˧ kᵘɔ˥˥"],  // en.wiktionary Module:dialect synonyms/zh/水果 (Taishan 生果); en.wiktionary 生果 zh-pron (Taishanese /saŋ³³ kᵘɔ⁵⁵/)
    za: ["mak", "maːk˧˥"],  // English Wiktionary Zhuang "mak" n. fruit; nut (Sawndip 𭽝 / 𰙁), /maːk˧˥/ (via kaikki Zhuang dump); fruit tables mak; ABVD Zhuang (Wuming) ma:k9.
    zh: ["水果", "ʂweɪ̯˨˩˦ kwo˨˩˦"],  // WOLD shui3guo3 'the fruit' [ʂwəi214 kwɔ214]; lexibank liusinitic Beijing 水果; en.wiktionary Module:dialect synonyms/zh/水果 (Beijing 水果 (first)); en.wiktionary 水果 zh-pron (Standard /ʂu̯eɪ̯²¹⁴ ku̯ɔ²¹⁴/, c
    zh_cd: ["水果", "suei˥˧ ko˥˧"],  // en.wiktionary Module:dialect synonyms/zh/水果 (Chengdu 水果, 果果 — 水果 first); lexibank beidasinitic Chengdu 水果 suei53 ko53; lexibank liusinitic Chengdu 水果; en.wiktionary 水果 zh-pron (Chengdu /suei⁵³ ko⁵³/)
    zh_hf: ["水果", "ʂuɪ˨˦ kʊ˨˦"],  // en.wiktionary Module:dialect synonyms/zh/水果 (Hefei 水果); lexibank beidasinitic Hefei 水果 ʂui24 kʊ24
    zh_jn: ["水果", "ʂuei˥˥ kuə˥˥"],  // en.wiktionary Module:dialect synonyms/zh/水果 (Jinan 水果, 鮮果 — 水果 first); lexibank beidasinitic Jinan 水果 ʂuei55 kuə55; lexibank liusinitic Jinan 水果
    zh_km: ["水果", "ʂuəe˥˧ kuo˥˧"],  // en.wiktionary Module:dialect synonyms/zh/水果 (Kunming 水果); lexibank beidasinitic Kunming 水果 ʂue53 kuo53
    zh_sc: ["水果", "suei˥˧ ko˥˧"],  // en.wiktionary Module:dialect synonyms/zh/水果 (Chengdu 水果, 果果 — 水果 first); lexibank beidasinitic Chengdu 水果 suei53 ko53; lexibank liusinitic Chengdu 水果; en.wiktionary 水果 zh-pron (Chengdu /suei⁵³ ko⁵³/)
    zh_tang: ["果", "kwa"],  // en.wiktionary Module:dialect synonyms/zh/水果 (Classical 果); en.wiktionary 果 zh-pron (Middle Chinese, Pulleyblank /kwaX/; first gloss 'fruit')
    zh_tw: ["水果", "ʂweɪ̯˨˩˦ kwo˨˩˦"],  // WOLD shui3guo3 'the fruit' [ʂwəi214 kwɔ214]; lexibank liusinitic Beijing 水果; en.wiktionary Module:dialect synonyms/zh/水果 (Taiwan 水果); en.wiktionary 水果 zh-pron (Standard /ʂu̯eɪ̯²¹⁴ ku̯ɔ²¹⁴/, citation t
    zh_wenyan_edu: ["果", "kʷɔː˧˥"],  // en.wiktionary Module:dialect synonyms/zh/水果 (Classical 果); en.wiktionary 果 zh-pron (Guangzhou–HK /kʷɔː³⁵/ (first); first gloss 'fruit')
    zh_xa: ["水果", "fei˥˧ kuo˥˧"],  // en.wiktionary Module:dialect synonyms/zh/水果 (Xi'an 水果, 鮮果 — 水果 first); lexibank beidasinitic Xi'an 水果 fei53 kuo53; lexibank liusinitic Xi'an 水果; en.wiktionary 水果 zh-pron (Xi'an /fei⁵³⁻²¹ kuo⁵³/, citat
    zu: ["isithelo", "isitʰeːlo"],  // Wiktionary Zulu 'isithelo' /isítʰeːlo/ 'fruit; product, result' (first sense fruit)
    ha: ["ʼyar itace", "ʔjár ítàːtʃéː"],  // WOLD Hausa ’yár̃ ítàacée "the fruit" (lit. daughter of the tree; itace = KraftChadic itā̀cē "tree"); IDS and Module:Swadesh/data/ha plural ’ya’yan itace
    ku: ["fêkî", "feːˈkiː"],  // en.Wiktionary Northern Kurdish fêkî 'fruit (part of plant)' /feːˈkiː/, borrowed from Arabic فاكهة fākiha (mêwe /meːˈwɛ/ is a synonym)
    tk: ["miwe", "miˈwe"],  // en.Wiktionary Turkmen miwe 'fruit' (borrowed from Persian میوه); en.Wiktionary fruit translations (food: miwe, iýmiş); Robbeets Altaic (lexibank) Turkmen 'fruit' iymiš, miwe; IPA from spelling, row style
    yue: ["生果", "saːŋ˥ kʷɔː˧˥"],  // en.wiktionary Module:dialect synonyms/zh/水果 'fruit' (Guangzhou 生果 first, 水果; Hong Kong 生果 first, 水果); lexibank beidasinitic Guangzhou 'fruit' ʃaŋ53 kwɔ35; en.wiktionary 生果 zh-pron (Cantonese saang1 gwo2 /saːŋ⁵⁵ kʷɔː³⁵/)
    nan: ["果子", "ke˥˧ tsi˥˧"],  // 教育部臺灣台語常用詞辭典 果子 kué-tsí/ké-tsí 水果 (listed first for 華語 水果); en.wiktionary Module:dialect synonyms/zh/水果 'fruit' (Xiamen 果子; Taipei, Kaohsiung, Tainan 水果, 果子); en.wiktionary 果子 zh-pron (Hokkien ké-chí, Taipei /ke⁵³⁻⁴⁴ t͡si⁵³/, citation tones kept)
    cdo: ["果子", "kuo˧˧ tsi˧˧"],  // en.wiktionary Module:dialect synonyms/zh/水果 'fruit' (Fuzhou 果子 first, 水果); lexibank liusinitic (Liu et al. 2007) Fuzhou 'fruit' 果子 kuo32 ʒi32 (ʒ the sandhi of ts); lexibank beidasinitic Fuzhou 'fruit' kuɔ31 tsi31; upper-rising tone written ˧˧ as the row's 倒 to˧˧
    my: ["အသီး / သစ်သီး", "ʔəθí / θɪʔθí"],  // en.wiktionary Burmese "အသီး" n. fruit (seed-bearing part of a plant), /ʔəθí/; fruit (part of plant) translation table အသီး first, also သစ်သီး; en.wiktionary သီး Etym. 1 from Proto-Sino-Tibetan *səj 'fruit' (အ- nominal prefix); Second word သစ်သီး: English Wiktionary 'သစ်သီး' (Burmese) + 'fruit' translation table; Wiktionary cites the Myanmar–English Dictionary (MLC 1993)
    yue_nn: ["水果", "ʃui˧˥ kɔ˧˥"],  // en.wiktionary Module:dialect synonyms/zh/水果 'fruit' (Nanning 水果, 生果 — 水果 first); reading MCPDict 南寧白話 水 ʃui2, 果 kɔ2 (gloss 水果)
    yue_zs: ["水果", "sɵy˨˩˧ kɔ˨˩˧"],  // en.wiktionary Module:dialect synonyms/zh/水果 'fruit' (Zhongshan 水果); reading MCPDict 中山 水 sɵy2, 果 kɔ2
    nan_xm: ["果子", "ke˥˧ tsi˥˧"],  // en.wiktionary Module:dialect synonyms/zh/水果 (Xiamen 果子); en.wiktionary 果子 'fruit', zh-pron xm: ké-chí, Xiamen /ke⁵³ t͡si⁵³/ (citation tones); lexibank beidasinitic Xiamen 'fruit' ke⁵¹tsi⁵¹
    nan_pn: ["果子", "kue˦˦˥ tsi˦˦˥"],  // en.wiktionary Module:dialect synonyms/zh/水果 (Malaysia-MN = Penang 果子 first, Malay buah); en.wiktionary 果子 zh-pron pn: kóe-chí, Penang /kue⁴⁴⁵ t͡si⁴⁴⁵/ (citation tones)
    nan_te: ["果子", "kuẽ˥˨ tsi˥˨"],  // en.wiktionary Module:dialect synonyms/zh/水果 (Chaozhou 果子 first, 生果); en.wiktionary 果子 zh-pron Teochew guên2 zi2 /kuẽ⁵² t͡si⁵²/ (citation tones); lexibank beidasinitic Chaozhou 'fruit' kũẽ⁵³tsi⁵³
    mga: ["torad", "ˈtorəð"],  // eDIL (dil.ie) s.v. torad "fruit (of tree, etc.): ce t.¤ gl. fructum, Wb. 3b29 ... trí toirthi fair cecha bliadne .i. ubla ... ┐ cnōe" https://dil.ie/; IPA: regular Middle Irish orthography, final broad -d lenited as /ð/
    prg: ["wēisin", "ˈweːisin"],  // IE-CoR, Old Prussian 'fruit' "prg fruit | wēisin | acc.sg." https://iecor.clld.org/; IPA: regular reading of the Enchiridion spelling, ē = /eː/. This is the attested accusative singular, like other inflected attested forms in the row
    xum: ["frif", "frif"],  // IE-CoR, Umbrian 'fruit' (Iguvine Tables) "xum fruit | frif | Latin script: frif (acc.pl., VIa, 42, 52, VIb 13, VIIa, 17, 30), fri (acc.pl. ...)" https://iecor.clld.org/; IPA: read as written, like the row's trif /trif/. This is the attested accusative plural
    he_mis: ["פרי", "pəˈri"],  // Mishnah Berakhot 6:1 (Sefaria, Hebrew text) "עַל פֵּרוֹת הָאִילָן אוֹמֵר "בּוֹרֵא פְּרִי הָעֵץ"" https://www.sefaria.org/Mishnah_Berakhot.6.1; IPA: vocalised Mishnah text פְּרִי, with final stress marked as in the row's nəʃiˈqa
    ohu: ["gyimilcs", "ɟimiltʃ"],  // Halotti beszéd és könyörgés (Pray Codex, c. 1192–95), hu.wikisource "Heon tilutoa wt ig fa gimilce tvl. (also gimilſtwl, gimilſben, gimilſnek)" https://hu.wikisource.org/wiki/Halotti_beszéd_és_könyörgés; IPA: the Old Hungarian reading of gimil(c)s as gyimilcs, spelled in the row's normalised style (macska /mɒtʃkɒ/)
    kaw: ["ꦮ꧀ꦮꦃ", "wwah"],  // kaikki.org Old Javanese wwah (wiktextract, citing Zoetmulder 1982) "wwah noun ['bwah', 'ꦮ꧀ꦮꦃ', 'ᬯ᭄ᬯᬄ', 'woh'] | fruit | From Proto-Malayo-Polynesian *buaq" https://kaikki.org/dictionary/Old%20Javanese/; IPA: script ꦮ꧀ꦮꦃ read as in the row's ꦮ꧀ꦮꦁ /wwaŋ/
    ota: ["میوه", "mejˈve"],  // kaikki.org Ottoman Turkish میوه (wiktextract) "میوه • (meyve or meyva) ... (botany) fruit, the seed-bearing part of a plant, often edible; derived میوه آغاجی (meyve ağacı) fruit tree" https://kaikki.org/dictionary/Ottoman%20Turkish/meaning/%D9%85/%D9%85%DB%8C/%D9%85%DB%8C%D9%88%D9%87.html; IPA: romanization meyve, with final stress as in the row's یمك /jeˈmek/
    ja_edo: ["果物", "kɯdamono"],  // 精選版 日本国語大辞典 (kotobank) くだもの "①木や草になる食用の果実。水菓子。 ... 虎寛本狂言・栗焼「夫成らばくだ物のたぐひでは御座らぬか」" https://kotobank.jp/word/果物-55456; IPA: kana くだもの, with the row's ɯ convention
    vi_han: ["果", "kwaː˧˩˧"],  // Thiều Chửu via hvdic.thivien.net "Âm Hán Việt: quả. Thiều Chửu: 'Quả, trái cây, như quả đào, quả mận, v.v.'" https://hvdic.thivien.net/whv/果; IPA: Sino-Vietnamese reading quả (hỏi tone), written like the row's 火 /hwaː˧˩˧/
    oar: ["פרי", "preː"],  // Comprehensive Aramaic Lexicon (CAL), lemma pry N "pry, pryˀ (prē, peryā) n.m. fruit; progeny. 1 fruit, produce: OfA Eg-inf, OfA Eg ... TAD D1.17 b.9 להן כלהן פרי" https://cal.huc.edu/oneentry.php?lemma=pry%20N&cits=all; IPA: CAL vocalisation prē (absolute state, as attested in the Official Aramaic Egyptian text)
    to: ["fua", "fua"],  // en.wiktionary fua (Tongan), via kaikki.org "fua Tongan noun /fu.a/ — 'fruit'" https://en.wiktionary.org/wiki/fua; IPA: dictionary IPA
    hsb: ["płód", "pwʊt"],  // en.wiktionary płód (Upper Sorbian), via kaikki.org "płód Upper Sorbian noun /ˈpwʊt/ — 'fruit (an edible fruit)'" https://en.wiktionary.org/wiki/płód; IPA: dictionary IPA
    dsb: ["płod", "pwɔt"],  // en.wiktionary płod (Lower Sorbian), via kaikki.org "płod Lower Sorbian noun [pwɔt] — 'fruit (part of plant)'" https://en.wiktionary.org/wiki/płod; IPA: dictionary IPA
    br: ["frouezh", "fʁwɛs"],  // en.wiktionary frouezh (Breton) "* {{IPA|br|/fʁwɛs/}} … {{br-noun|is=c|s=frouezhenn}} # fruits" https://en.wiktionary.org/wiki/frouezh; IPA: dictionary IPA
    oc: ["fruch", "fɾytʃ"],  // fr.wiktionary fruch (Occitan, norme classique) "'''fruch''' {{pron|fɾyt͡ʃ|oc}} {{oc-norme classique}} {{m}} # Fruit." https://fr.wiktionary.org/wiki/fruch; IPA: dictionary IPA, ligature flattened
    qu: ["ruru", "ˈɾuɾu"],  // en.wiktionary ruru (Quechua), via kaikki.org; en.wiktionary 'fruit' translation table (Quechua: ruru) "ruru Quechua noun — 'fruit, seed, pit; product, produce'" https://en.wiktionary.org/wiki/ruru; IPA: regular Southern Quechua orthography, penultimate stress as in row (yaku /ˈjaku)
    gmh: ["obez", "ˈobəs"],  // en.wiktionary obez (Middle High German), via kaikki.org "obez Middle High German noun /ˈo.bəs/ — 'fruit; a fruit'" https://en.wiktionary.org/wiki/obez; IPA: reconstruction-style IPA from Wiktionary pronunciation section
    crh: ["meyva", "mejˈva"],  // en.wiktionary meyva (Crimean Tatar), via kaikki.org "meyva Crimean Tatar noun — 'fruit'" https://en.wiktionary.org/wiki/meyva; IPA: regular Crimean Tatar orthography (y=/j/), final stress as row (aşamaq /aʃaˈmaq)
    myz: ["ࡐࡉࡓࡀ", "pira"],  // en.wiktionary ࡐࡉࡓࡀ (Classical Mandaic) "==Classical Mandaic== ===Noun=== {{head|myz|noun|tr=pira}} # fruit" https://en.wiktionary.org/wiki/ࡐࡉࡓࡀ; IPA: The source gives the transliteration pira. Read as the row reads its Wiktionary transliterations (ࡊࡅࡋ kul, ࡌࡉࡀ mia). Cognate with Aramaic pērā (CAL pry 'fruit').
    pzh: ["madu", "madu"],  // ABVD, Pazih LTs (Auran) (Li & Tsuchida) and Pazih F69 (Ferrell 1969), parameter 117 'fruit' "Pazeh-Kahabu | Pazih LTs (Auran) (Paul Jen-kuei Li, Shigeru Tsuchida) | madu ; Pazih F69 (Ferrell (1969)) | madu / madú?" https://abvd.clld.org/valuesets/266-117_fruit-266; IPA: The Li & Tsuchida practical orthography is read phonemically, as in the row (dalum /dalum/). The only F69 variant is madú, which differs from LTs only in its stress mark, and the row writes no stress. F69 buxú was not used: ABVD's editor flags it as doubtful ('Expect [buxay]').
    lb: ["Fruucht", "fʁuːχt"],  // en.wiktionary via kaikki.org (Luxembourgish) "Fruucht /fʀuːχt/ — fruit"; IPA: dictionary IPA; uvular r written ʁ as in row drénken /ˈdʁeŋkən/
    sc: ["fruttu", "ˈfruttu"],  // en.wiktionary via kaikki.org (Sardinian) "fruttu /ˈfruttu/ — fruit; fruit (food)"; IPA: dictionary IPA
    stq: ["Frucht", "frʊxt"],  // en.wiktionary via kaikki.org (Saterland Frisian) "Frucht /frʊxt/ — fruit"; IPA: dictionary IPA
    lmo: ["frut", "fryt"],  // en.wiktionary via kaikki.org (Lombard) "frut /fryt/, /frøt/ — fruit"; IPA: dictionary IPA
    cho: ["ani", "ani"],  // en.wiktionary via kaikki.org (Choctaw) "ani /aní(ʔ)/ — fruit"; IPA: dictionary IPA, accent dropped per row style
    gag: ["meyva", "mejˈva"],  // en.wiktionary via kaikki.org (Gagauz) "meyva /mʲejˈvɑ/ — fruit, a fertilization product in a plant, especially an edible one"; IPA: dictionary IPA, a written as in row ana /aˈna/
    non: ["ávǫxtr", "ˈaːvɔkstr"],  // en.wiktionary via kaikki.org (Old Norse); Zoëga s.v. ávöxtr "ávǫxtr — fruit"; IPA: normalised orthography (á = aː, ǫ = ɔ, v as row vatn /vɑtn/) [verifier: kaikki: ávǫxtr 'fruit' confirmed, but Old Norse x = /ks/ (row: Saxland /ˈsɑkslɑnd/), so ˈaːvɔxtr → ˈaːvɔkstr]
    cu: ["плодъ", "plodŭ"],  // en.wiktionary via kaikki.org (Old Church Slavonic) "плодъ — fruit"; IPA: row transliteration convention (ъ = ŭ, as хлѣбъ /xlæbŭ/)
    ti: ["ፍረ", "fɨrɐ"],  // en.wiktionary via kaikki.org (Tigrinya) "ፍረ — fruit; kernel; outcome, result"; IPA: Ge'ez syllabary reading (6th order ፍ = fɨ, 1st order ረ = rɐ)
    lus: ["thei", "tʰei"],  // en.wiktionary via kaikki.org (Mizo) "thei (noun) — fruit"; IPA: Mizo orthography th = tʰ, ei as row mei /mei/
    bm: ["den", "den"],  // en.wiktionary via kaikki.org (Bambara) "den (noun) — child; fruit"; IPA: regular Bambara orthography, tone unmarked as in row ji /dʒi/
    yua: ["ich", "itʃ"],  // en.wiktionary via kaikki.org (Yucatec Maya) "ich [ˈit͡ʃ] — eye; face; fruit"; IPA: dictionary IPA (genuine polysemy eye/face/fruit)
    pi: ["फल", "pʰala"],  // Pali Text Society Pali-English Dictionary (Rhys Davids & Stede), via DSAL "Phala1 (nt.) [cp. Vedic phala ...] 1. (lit.) fruit (of trees etc.)" https://dsal.uchicago.edu/cgi-bin/app/pali_query.py?qs=phala&searchhws=yes&matchtype=exact; IPA: PTS form phala; the row's regular Devanagari/Pali transcription (थनित /tʰanita)
    szl: ["ôwoc", "ˈwɔvɔts"],  // Wiktionary Silesian entry (ref. Silling Silesian dictionary) "ôwoc ... Noun ... fruit; Further reading: Silling" https://en.wiktionary.org/wiki/%C3%B4woc; IPA: Wiktionary /ˈwɔ.vɔt͡s/, syllable dot and tie bar dropped per row style (pić /pitɕ)
    azb: ["مئیوه", "mejˈvæ"],  // Wiktionary Azerbaijani entry meyvə IPA [mejˈvæ]; fruit" https://en.wiktionary.org/wiki/meyv%C9%99; IPA: Wiktionary IPA
    en_em: ["fruit", "fruːt"],  // King James Bible 1611 (original spelling), Genesis 1:11, Wikisource transcription "the fruit tree, yeelding fruit after his kinde" https://en.wikisource.org/wiki/Page:BibleKJV1611-002.pdf/1; IPA: row style: long uː as in moone /muːn/
    de_lut: ["Frucht", "frʊxt"],  // Luther Bible 1545 (LUTH1545), 1. Mose 1:11 "da ein jeglicher nach seiner Art Frucht trage" https://www.biblegateway.com/passage/?search=1+Mose+1&version=LUTH1545; IPA: row style: Mund /mʊnt/, Drach /drax/
    es_sgl: ["fruta", "ˈfɾuta"],  // Cervantes, Don Quijote (1605/1615), Project Gutenberg #2000 "todo género de fruta seca para vuestra merced" https://www.gutenberg.org/cache/epub/2000/pg2000.txt; IPA: row style: trueno /ˈtɾweno/
    fr_class: ["fruit", "frɥi"],  // Dictionnaire de l'Académie française 1694 (ARTFL) "FRUIT. substantif masculin. Ce que les arbres & les plantes portent, pour la propagation de leur espece" https://artflsrv04.uchicago.edu/philologic5/publicdicos/; IPA: row style: pluie /plɥi/
    hbo: ["פרי", "pəˈriː"],  // Wiktionary פרי (Hebrew, a=hbo IPA); Strong's H6529 "{{IPA|he|/pəˈriː/|a=hbo}} ... (biblical) fruit" https://en.wiktionary.org/wiki/פרי; IPA: Wiktionary Biblical Hebrew IPA
    zh_yuan: ["果", "kuɔ"],  // Zhongyuan Yinyun (1324), ytenx: 果小韻 #4182, initial 見, final 歌戈合 "小韻 果 序號 4182 聲母 見 韻母 歌戈合 韻部 歌戈 聲調 上聲" https://ytenx.org/trngyan/dzih/果; IPA: same final as 火, which the row writes xuɔ; 見 = k
    ja_chu: ["果物", "kudamono"],  // Wiktionary 果物 (sense dated from 934, citing 日本国語大辞典) "(from 934) edible fruit that grows on trees or shrubs" https://en.wiktionary.org/wiki/果物; IPA: row style: plain kana reading くだもの (no dz before a/o)
    pal: ["𐭡𐭫", "bar"],  // MacKenzie, A Concise Pahlavi Dictionary (1971) "bar [bl | N ~] fruit, produce, profit. (English index: fruit bar, bār, mēwag)" https://archive.org/details/a-concise-pahlavi-dictionary; IPA: MacKenzie transcription; bl with L for r
    hy_grab: ["պտուղ", "ptuɫ"],  // Wiktionary պտուղ (Old Armenian) "{{xcl-noun}} # fruit # (figuratively) fruit, produce, effect, result" https://en.wiktionary.org/wiki/պտուղ; IPA: row-regular orthography: ղ = ɫ (կղզի /kɫzi/, աստղ /astɫ/)
    zh_nj: ["水果", "ʂuəi˨˩˨ ko˨˩˨"],  // en.wiktionary Module:dialect synonyms/zh/水果 (Nanjing) + Wiktionary 水果 zh-pron (Nanjing) + MCPDict 南京總合 "["Nanjing"] = { "水果" }; 水果 Nanjing /ʂuəi¹¹⁻¹² ko¹¹/; MCPDict 南京: k ③果裹" https://en.wiktionary.org/wiki/水果; IPA: Segments from Wiktionary. 上聲 written ˨˩˨ as in the row's own 水 ʂuəi˨˩˨ and 火 xo˨˩˨ (MCPDict value)
    zh_wh: ["水果", "suei˦˨ ko˦˨"],  // en.wiktionary Module:dialect synonyms/zh/水果 (Wuhan) + MCPDict 武汉.tsv "["Wuhan"] = { "水果" }; MCPDict 武汉: 水 s uei 42 上; 果 k o 42 上" https://github.com/osfans/MCPDict/blob/master/tools/tables/data/武汉.tsv; IPA: MCPDict 武汉; matches the row's 水 suei˦˨ / 火 xo˦˨
    zh_cq: ["水果", "suei˦˨ ko˦˨"],  // en.wiktionary Module:dialect synonyms/zh/水果 (Chongqing) + MCPDict 重庆方言字表.tsv "["Chongqing"] = { "水果" }; MCPDict 重庆: 水 suei3, 果 ko3, 火 xo3" https://github.com/osfans/MCPDict/blob/master/tools/tables/data/重庆方言字表.tsv; IPA: MCPDict 重庆, tone 3 = ˦˨ as in the row's 水 suei˦˨ / 火 xo˦˨
    zh_lz: ["水果", "fei˦˦˨ kuɤ˦˦˨"],  // en.wiktionary Module:dialect synonyms/zh/水果 (Lanzhou) + MCPDict 蘭州.tsv (高葆泰《蘭州方言音系》) "["Lanzhou"] = { "水果" }; 蘭州: f ei 上聲 水 匪; k uɤ 上聲 果 裹" https://github.com/osfans/MCPDict/blob/master/tools/tables/data/蘭州.tsv; IPA: MCPDict 蘭州 上聲. Written ˦˦˨ as in the row's 水 fei˦˦˨ / 火 xuɤ˦˦˨
    zh_tj: ["水果", "suei˩˧ kuo˩˧"],  // en.wiktionary Module:dialect synonyms/zh/水果 (Tianjin) + MCPDict 天津话音档.tsv "["Tianjin"] = { "水果", "鮮貨" }; 天津话音档: #uo k [3]果; #uei s [3]水" https://github.com/osfans/MCPDict/blob/master/tools/tables/data/天津话音档.tsv; IPA: MCPDict 天津 上聲 (row: 水 suei˩˧, 火 xuo˩˧)
    zh_zz: ["水果", "ʂuei˥˧ kuo˥˧"],  // en.wiktionary Module:dialect synonyms/zh/水果 (Zhengzhou) + MCPDict 郑州方言志-同音字汇.tsv "["Zhengzhou"] = { "水果" }; 郑州: ʂ uei 3 水; k uo 3 戈果裹餜" https://github.com/osfans/MCPDict/blob/master/tools/tables/data/郑州方言志-同音字汇.tsv; IPA: MCPDict 郑州 tone 3. Written ˥˧ as in the row's 水 ʂuei˥˧ / 火 xuo˥˧
    cjy_xz: ["水果", "suei˧˩˧ kuɛ˧˩˧"],  // en.wiktionary Module:dialect synonyms/zh/水果 (Xinzhou) + MCPDict 忻州秀容.tsv "["Xinzhou"] = { "水果", "果子" }; 忻州秀容: #uɛ k[1]果, x[1]火; #uei s[1]水" https://github.com/osfans/MCPDict/blob/master/tools/tables/data/忻州秀容.tsv; IPA: MCPDict 忻州; matches the row's 水 suei˧˩˧ / 火 xuɛ˧˩˧
    cjy_lv: ["水果", "su˧˩˨ kuo˧˩˨"],  // en.wiktionary Module:dialect synonyms/zh/水果 (Lishi) + MCPDict 离石话同音字表 (李小平 2004) "["Lishi"] = { "水果" }; 离石: #u s ［3］…水; #uo k ［3］果裹广; 调值 ［3］312" https://github.com/osfans/MCPDict/blob/master/tools/tables/data/离石话同音字表20220511.tsv; IPA: MCPDict 离石 ［3］312. Matches the row's 水 su˧˩˨ / 火 xuo˧˩˨
    ar_sa: ["فاكهة", "faːkha"],  // en.wiktionary Hijazi Arabic فاكهة (via kaikki.org) "فاكهة (fākha) /faːk.ha/ — fruit" https://en.wiktionary.org/wiki/فاكهة; IPA: Wiktionary Hijazi IPA
    ar_ma: ["فاكية", "faːkja"],  // en.wiktionary Moroccan Arabic فاكية (via kaikki.org) "فاكية (fākya) /faːk.ja/ — dried fruit | fruit" https://en.wiktionary.org/wiki/فاكية; IPA: Wiktionary Moroccan IPA. The first gloss is 'dried fruit'; the verifier should confirm the general sense
    nxq: ["zzerqliu", "dzɚ˨˩ly˧"],  // Naxi–Chinese–English Dictionary (SIL, Webonary) "zzerqliu dzɚ²¹ly³³ COM 名 n liu 1 水果 fruit of a tree" https://www.webonary.work/naxi/?s=fruit&search=Search; IPA: dictionary IPA dzɚ²¹ly³³
    com: ["pokopi", "pokopi"],  // Comanche Dictionary (Comanche Nation / SIL, Webonary) "pokopi̠ / pokopʉ̠ berry, fruit, candy" https://www.webonary.work/comanche/?s=fruit&search=Search; IPA: regular orthography
    maw: ["walli", "walli"],  // Mampruli Dictionary (SIL Ghana, Webonary) "walli cf -wanni bunni tiwalli wali n a fruit" https://www.webonary.work/mampruli/?s=fruit&search=Search; IPA: row keeps ll as written (cf. jalli /dʒalli, sabilli /sabilli)
    alt: ["јемиш", "dʲeˈmiʃ"],  // en.wiktionary јемиш (Southern Altai) "Noun — # fodder # fruit" IPA: regular orthography in the row's style (ј = dʲ, final stress)
    quz: ["ruru", "ˈruru"],  // en.wiktionary ruru (Quechua) "Noun — # fruit, seed, pit # product, produce # egg" https://en.wiktionary.org/wiki/ruru; IPA: regular orthography with penultimate stress, in the row's style
    pis: ["frut", "frut"],  // Jourdan 2002, Pijin trilingual cultural dictionary (PL 526) "frut Variant: furut, furutu. n. fruit; fruit. Olketa frut distaem olketa suit tumas." https://openresearch-repository.anu.edu.au/bitstream/1885/146147/1/PL-526.pdf; IPA: row convention IPA = spelling
    bi: ["frut", "frut"],  // Bislama Spelling Dictionary EN-BI v1.1 (bislama.org) "fruit | frut | noun" https://bislama.org/images/dictionary/BislamaSpellingDictionary-EN-BI-v1.1.pdf; IPA: row convention IPA = spelling
    akk: ["𒄧", "inbu"],  // English Wiktionary, Akkadian 'inbum' and logogram 𒄧 (GURUN = inbum) "inbum ... # fruit, flower; 𒄧 (GURUN) sumerogram of inbum 'fruit'" https://en.wiktionary.org/wiki/inbum; IPA: normalised Akkadian inbu(m); row drops mimation in most cells (ʃattu, damqu); written with Sumerogram like 𒈬 for year
    ve: ["mutshelo", "mutʃʰelo"],  // English Wiktionary, Venda 'mutshelo' "mutshelo noun, plural mitshelo # fruit" https://en.wiktionary.org/wiki/mutshelo; IPA: regular Venda orthography (tsh = tʃʰ) as in row
    tly: ["mivə", "mivə"],  // English Wiktionary, Talysh 'mivə' "mivə noun # fruit (cognate with Persian میوه mive)" https://en.wiktionary.org/wiki/mivə; IPA: Talysh Latin orthography is phonemic; row writes IPA = spelling for such words (livə/livə)
    otk: ["𐰘𐰢𐰃𐱁", "jæmiʃ"],  // Clauson, EDPT (1972), s.v. yemiş "D yemiş (d-) 'fruit' ... Uyğ. viii ff. Bud. yemiş (so spelt) 'fruit' TT VIII K.4 ... (seven kinds of) tüş yemiş 'fruit (Hend.)' ... Xak. xı yemiş al-fawākih 'fruit', a generic term but normally used of tree fruit" https://archive.org/details/sir-gerard-clauson-an-etymological-dictionary-of-pre-thirteenth-century-turkish-; IPA: Clauson's e = ä, which the row writes æ (tilɡæn); front-series y² m i š with medial ä unwritten, as in 𐱅𐰃𐰠𐰏𐰤
    h_tagalog: ["ᜊᜓᜅ", "ˈbuŋa"],  // Noceda & Sanlúcar, Vocabulario de la lengua tagala (1754) "Bonga. pp. Fruto de qualquier árbol, ó planta. Nag, y mejor namomonga, dar fruto." https://archive.org/details/vocabulariodelal00noce; IPA: Noceda writes o for u; 'pp.' marks penultimate stress; matches modern Tagalog bunga /ˈbuŋa/
    qwc: ["ruru", "ɾuɾu"],  // González Holguín, Vocabulario de la lengua general de todo el Peru (1608) "Ruru. Riñones, fruto de árbol, pepita o hueso de fruta. ... Rurun, rurunccun. Dar fruto el árbol. / Fruta de árbol. Mallquip rurun." https://archive.org/details/vocabulariodelal01gonz; IPA: row-regular: r = ɾ as row rinri /ɾinɾi/, yawar /jawaɾ/
    it_dan: ["frutto", "ˈfrutto"],  // Enciclopedia Dantesca (Treccani), s.v. frutto "frutto: 'quanto la terra coltivata produce per alimento degli uomini e degli animali'; Conv. IV xxiv 10 the vine has leaves 'per difensione del frutto' (sense: product of the fertilised flower)" https://www.treccani.it/enciclopedia/frutto_(Enciclopedia-Dantesca)/; IPA: Regular Italian orthography, geminate written tt as in this row (freddo /ˈfreddo/)
    ko_em: ["열매", "jəlmɛ"],  // 우리말어휘역사사전 (NIKL), 열매 "열매는 18세기부터 열매와 열ᄆᆡ로 나타난다; '[實] 열매 실' ≪1752 주해천자문 22ㄴ≫; '곳과 열매ㅣ 다 번셩ᄒᆞᄂᆞ니' ≪1760 보현행원품≫" https://kdict.korean.go.kr/history/main/searchResultDetail?etymNo=12755; IPA: Row conventions: ㅕ = jə, ㅐ = ɛ (모래 /moɾɛ/)
    sn: ["muchero", "mutʃero"],  // en.wiktionary Appendix:Bantu Swadesh lists (Shona) "fruit | Shona | muchero" https://en.wiktionary.org/wiki/Appendix:Bantu_Swadesh_lists; IPA: Phonemic Shona spelling, ch = tʃ as row (chitaka /tʃitaka/)
    rw: ["imbuto", "imbuːto"],  // en.wiktionary Appendix:Bantu Swadesh lists (Rwanda) "fruit | Rwanda | imbuto [imbûto]" https://en.wiktionary.org/wiki/Appendix:Bantu_Swadesh_lists; IPA: Source tonal transcription [imbûto] marks the long vowel; row marks length (amazi /amaːzi/)
    ln: ["mbuma", "mbuma"],  // en.wiktionary 'mbuma' (Lingala) + Appendix:Bantu Swadesh lists + fruit translations "Lingala mbuma, noun: grain; fruit (borrowed from Kongo mbuma); Swadesh: fruit | Lingala | mbuma" https://en.wiktionary.org/wiki/mbuma; IPA: Row writes Lingala IPA = spelling
    syl: ["ফল", "fɔl"],  // en.wiktionary Sylheti ꠚꠟ (Syloti Nagri) + fruit translations, via kaikki.org Sylheti extract "Sylheti ꠚꠟ, noun: fruit; IPA /fɔ́l/" https://en.wiktionary.org/wiki/ꠚꠟ; IPA: Wiktionary IPA; row writes no tone (পানি /pani/); Syloti Nagri ꠚꠟ = Bengali-script ফল letter for letter
    ar_gulf: ["فاكهة", "faːkha"],  // Feghali, Gulf Arabic (2008), glossary "faakhah (19) coll.n. fruits" https://archive.org/details/gulf-arabic-the-dialects-of-kuwait-bahrain-qatar-oman-with-lexicon-and-grammar; IPA: Feghali faakhah (aa = aː; final -ah = ta marbuta, written -a)
    cnp: ["生果", "ʃiɐŋ˥˧ ko˧˧"],  // en.wiktionary Module:dialect synonyms/zh/水果 + MCPDict 南寧亭子 (Nanning Tingzi Pinghua) readings "["Nanning-P"] = { "生果", "水果", "果子" }; MCPDict 南寧亭子 生 ʃiɐŋ53, 果 ko33" https://en.wiktionary.org/wiki/Module:dialect_synonyms/zh/水果; IPA: MCPDict Tingzi Pinghua readings (same system as row 水 ʃui˧˧, 火 hu˧˧); 53 → ˥˧, 33 → ˧˧
    cpx: ["果子", "kɒ˦˥˧ tsi˦˥˧"],  // en.wiktionary Module:dialect synonyms/zh/水果 + MCPDict 莆田 readings "["Putian"] = { "果子", "青果<qq:fresh>" }; MCPDict 莆田 果 kɒ453, 子 tsi453 [(白)果子]" https://en.wiktionary.org/wiki/Module:dialect_synonyms/zh/水果; IPA: MCPDict Putian readings; 子 reading annotated for 果子 itself; 453 → ˦˥˧ as row 水 tsui˦˥˧
    wuu_sz: ["水果", "sʮ˥˩ kəu˥˩"],  // en.wiktionary Module:dialect synonyms/zh/水果 + MCPDict 蘇州 readings "["Suzhou"] = { "水果" }; MCPDict 蘇州 水 sʮ51, 果 kəuᵝ51" https://en.wiktionary.org/wiki/Module:dialect_synonyms/zh/水果; IPA: MCPDict Suzhou readings; ᵝ dropped as in row 火 həu˥˩; 水 matches row water sʮ˥˩
    wuu_wz: ["水果", "sɿ˧˥ ku˧˥"],  // en.wiktionary Module:dialect synonyms/zh/水果 + MCPDict 溫州 readings "["Wenzhou"] = { "水果" }; MCPDict 溫州 水 sɿ35, 果 ku35" https://en.wiktionary.org/wiki/Module:dialect_synonyms/zh/水果; IPA: MCPDict Wenzhou readings; 水 identical to row water sɿ˧˥
    shi: ["ⵍⴼⴰⴽⵉⵜ", "lfakit"],  // en.wiktionary (Tashelhit) lfakit "lfakit /lfakit/: fruit (fresh or dry). From Moroccan Arabic فاكية" https://en.wiktionary.org/wiki/lfakit; IPA: Wiktionary IPA /lfakit/
    nap: ["frùtto", "ˈfruttə"],  // en.wiktionary (Neapolitan) frùtto "frùtto (noun): fruit, in the broadest sense. From Latin fructus" https://en.wiktionary.org/wiki/frùtto; IPA: row rule: grave accent marks stress, final unstressed vowel → ə (tutto ˈtuttə, friddo ˈfriddə)
    ban: ["woh / buah", "woh / buah"],  // en.wiktionary (Balinese) woh; buah "woh /woh/: fruit (ᬯᭀᬄ), from Old Javanese wwah. buah /buah/: fruit (ᬩᬸᬯᬄ), doublet of woh" https://en.wiktionary.org/wiki/woh; IPA: Wiktionary IPA for both
    luo: ["lemo", "lemo"],  // Odaga, English-Dholuo Dictionary (1997) "fruit(n)...lemo." https://archive.org/details/eng-dho; IPA: Regular Dholuo spelling.
    bug: ["bua", "bua"],  // ABVD, Buginese (Soppeng dialect) "Buginese (Soppeng) fruit: bua" https://abvd.eva.mpg.de/; IPA: ABVD phonemic form.
    wuu_hz: ["水果", "sʮei˥˧ ku˥˧"],  // en.wiktionary dial-syn 水果 'fruit' (Hangzhou 水果) + MCPDict 杭州 "Dialectal synonyms of 水果 (“fruit”): ... Hangzhou 水果; MCPDict 杭州: 水 sʮei3, 果 ku3" https://en.wiktionary.org/wiki/水果; IPA: MCPDict tone 3 = 53 = ˥˧, matching row 水 sʮei˥˧
    wuu_jh: ["水果", "ɕy˥˧˥ kuɤ˥˧˥"],  // en.wiktionary dial-syn 水果 'fruit' (Jinhua 水果) + MCPDict 金華 "Dialectal synonyms of 水果 (“fruit”): ... Jinhua 水果; MCPDict 金華: 水 ɕy3, 果 kuɤ3" https://en.wiktionary.org/wiki/水果; IPA: MCPDict tone 3 = 535 = ˥˧˥, matching row 水 ɕy˥˧˥
    dag: ["binwalli", "binwalli"],  // Dagbani Dictionary (Naden), SIL Webonary "binwalli [n] :: fruit (in general), fruits" https://www.webonary.org/dagbani/; IPA: row orthography rule
    ay: ["achu", "ˈatʃu"],  // Wikcionario (es.wiktionary) achu "achu — Aimara, sustantivo: 1 (frutos) fruto. 2 (anatomía) mentón." https://es.wiktionary.org/wiki/achu; IPA: row orthography rule (ch = tʃ; penultimate stress as suma /ˈsuma)
    kha: ["soh", "sɔʔ"],  // U Nissor Singh, Khasi-English Dictionary (1906), archive.org "Soh, v. to cling, to adhere, to bear fruit; — u, n. a fruit." https://archive.org/details/khasienglishdict00singrich; IPA: row: tomato=sohsaw /sɔʔsaw (soh = /sɔʔ/)
    ady: ["пхъэшъхьэмышъхь", "pχaːʂħaməʂħ"],  // English Wiktionary, Adyghe entry пхъэшъхьэмышъхь (kaikki.org West Circassian dump) "пхъэшъхьэмышъхь (noun): fruit [pχaːʂħaməʂħ]" IPA: Wiktionary pronunciation
    nhe: ["cuatlahcayotl", "kʷatɬahˈkajotɬ"],  // English Wiktionary, Eastern Huasteca Nahuatl entry cuatlahcayotl (kaikki.org dump) "cuatlahcayotl (noun): fruit." https://en.wiktionary.org/wiki/cuatlahcayotl; IPA: regular Huasteca Nahuatl orthography (cu=kʷ, tl=tɬ, h=h), penultimate stress as row's tlacua /ˈtɬakʷa
    urh: ["omamọ", "omamɔ"],  // Ukere, Urhobo–English Dictionary, ed. Blench 2005 "omámọ1 n. fruit" https://archive.org/details/urhobodictionaryweb; IPA: phonemic orthography, ọ = ɔ; tone marks dropped as in the row
    tzh: ["sit teʼ", "sit teʔ"],  // Diccionario tzeltal de Bachajón (SIL) "fruta f sit te' dio fruta sitin, la yac' sit" https://archive.org/details/tzeltaldiccionario; IPA: regular orthography
    ami: ["heci^", "hətsiʔ"],  // 原住民族語言線上詞典 (ILRDF e-dictionary), 阿美語 "heci^ | （植物的）果實" https://e-dictionary.ilrdf.org.tw/; IPA: row orthography: e=ə, c=ts, ^=ʔ (row soleda^→soləðaʔ)
    ja_oki: ["ないむん", "naimuɴ"],  // 国立国語研究所『沖縄語辞典』(Shuri) data "naimuN ⓪ 名 「なりもの」に対応する。果実。くだもの。" https://mmsrv.ninjal.ac.jp/okinawago/; IPA: dictionary romanization naimuN, N=ɴ (row kanuɴ)
    dtp_kzj: ["tuvaʼ", "tuvaʔ"],  // Kadazan dictionary (SIL Webonary 'kadazan') "tuva' uva' fruit buah" https://www.webonary.org/kadazan/; IPA: row orthography ʼ=ʔ
    enq: ["dii", "diː"],  // Enga dictionary (SIL Webonary 'enga'; matches row ipa 'water', endangi 'mother') "dii dii n 1 fruit 2 seed 3 nut 4 grain 5 blossom" https://www.webonary.org/enga/; IPA: row convention doubled vowel = long (poo poː, yuu juː)
    bxr: ["жэмэс", "ʒemes"],  // Russian Wiktionary (kaikki ru dump), Buryat жэмэс "жэмэс noun: фрукт" IPA: regular orthography: ж=ʒ (row жэл ʒɘl, эжы eʒi),
    lbe: ["ахъулсса", "aqʰulsːa"],  // Russian Wiktionary (kaikki ru dump), Lak ахъулсса "ахъулсса noun: фрукт, плод" IPA: regular Lak orthography: (row хъян qʰjan), (row ссав sːaw)
    myv: ["эмеж", "emʲeʒ"],  // Akusanat (Uralic open dictionary, akusanat.com), entry "эмеж (N) ... sense 2: rus фрукт, fra fruit, fin hedelmä; ex. 'Пурнамс эмежть.'" IPA: regular Erzya Cyrillic reading, row style palatalised м before е as in менель mʲeɲelʲ)
    mdf: ["имож", "ˈiməʃ"],  // Akusanat, entry "имож (N), phonet iməš; sense 1 fin marja / fra baie; sense 2 fin hedelmä / fra fruit" IPA: source phonetic transcription 'iməš'; initial stress as in the row's disyllables
    tyv: ["чимис", "tʃiˈmis"],  // tyvan.ru Russian–Tuvan dictionary "плод м 1. чимис; съедобные ~ы кижи чиир чимистер ... фрукты ... фрукт, чимис" https://tyvan.ru/dictionary; IPA: regular Tuvan Cyrillic reading, final stress, ч = tʃ as in row's чечек
    acf: ["fwi", "fwi"],  // Kwéyòl Dictionary (Ministry of Education, Saint Lucia / SIL 2001) "fwi1 (var: fwitaj) N fruit. Yo ka vann tout sòt kalté fwi bò laplas. [< Fr. fruit]" http://web.archive.org/web/20120825222338/http://www.dbfrank.net/saintluciancreole/dictionary/KweyolDictionary.pdf; IPA: phonemic orthography
    xal: ["ург", "urɡə"],  // ru.wiktionary (kaikki ru dump), Kalmyk ург "ург (калмыцкий, существительное) — 1. плод; 2. родственник" IPA: regular orthography, row style for final -нг/-рг cluster (уңг → uŋɡə)
    rar: ["ʻua", "ʔua"],  // POLLEX-Online, Rarotongan reflex of AN *FUA.3A, citing Buse 1995 Cook Islands Maori Dictionary "AN.FUA.3A | ʔUa | Fruit | (Bse)" https://pollex.eva.mpg.de/language/rarotongan/; IPA: regular orthography; ʻ = ʔ as in row aʻi → aʔi
    fit: ["hetelmä", "ˈhetelmæ"],  // Meänkieli–Swedish dictionary (Nettidigisanat), 'frukt' "frukt (N) (N) frykti , (N) hetelmä" https://sanat.gtdict-02.uit.no/detail/swe/fit/frukt.html; IPA: regular orthography
    ch: ["tinekchaʼ", "tiˈnektʃaʔ"],  // Revised Chamorro-English Dictionary (IKNM/KAM), letter T "tinekcha' n. fruit (on a plant), puncture" https://natibunmarianas.org/t/; IPA: regular orthography, ch→tʃ
    olo: ["fruktu / puunandin", "ˈfruktu / ˈpuːnandin"],  // Russian–Livvi dictionary (Giellatekno Nettidigisanat) 'фрукт'; VepKar lemma 11671 fruktu "фрукт (N) puunandin сушёные фрукты kuivatut puunandimet fruktu; VepKar: fruktu ... русский: фрукт ... Kylläl oli vai kaikenluadustu fruktua" https://sanat.gtdict-02.uit.no/detail/rus/olo/%D1%84%D1%80%D1%83%D0%BA%D1%82.html; IPA: regular orthography
    mrj: ["кӹцкӹ", "ˈkɯtskɯ"],  // Горномарийско-русский словарь; Русско-горномарийский словарь 'плод' (dict.fu-lab.ru) "кӹцкӹ кӹ́цкӹ 1) ягоды черёмухи 2) собир. фрукты шукы йиш кӹцкӹ улы есть много фруктов; Russian–Hill Mari: плод 1) кӹцкӹ 2) плод" https://dict.fu-lab.ru/pagesearch?word=%D0%BA%D3%B9%D1%86%D0%BA%D3%B9&dict=174087; IPA: dictionary stress mark + orthography (ӹ→ɯ as row)
    lad: ["fruta", "fɾuta"],  // Diksionario de Ladinokomunita, Djudeo-Espanyol a Inglez (Orgun & Tinoco) "fruta: fruit." https://cursodeladino.com/wp-content/uploads/2022/06/Diksionario_Ladino_English-Orgun-Tinoco.pdf; IPA: regular Aki Yerushalayim orthography, row style (madɾe)
    smn: ["heeđâlm", "ˈheːðɐlm"],  // Giellatekno Finnish–Inari Sámi dictionary (gtfinsmn) via Sátni.org "hedelmä → heeđâlm (smn, N)" https://satni.org/; IPA: row rules: ee=/eː/, đ=/ð/, â=/ɐ/, initial stress (cf. čeelhišm /ˈtʃeːlhiʃm/, uuđâs /ˈuːðɐs/)
    gcr: ["fri", "fʁi"],  // English Wiktionary fri (Guianese Creole), citing Barthelemi 1995 Dictionnaire créole guyanais–français p. 88 "From French fruit. Noun: fruit" https://en.wiktionary.org/wiki/fri; IPA: row orthography rule r → ʁ (cf. arkansyèl /aʁkãsjɛl/)
    la_late: ["fructus", "ˈfruktos"],  // Georges / Lewis & Short via Logeion; en.Wiktionary fructus (sense 'produce, fruit', Vulgate PRO 31:16 quote) "frūctus, ūs, m. ... [[produce]], [[product]], [[fruit]] — Vulgate: 'de fructu manuum suarum'" https://en.wiktionary.org/wiki/fructus; IPA: row rule: long ū→u, final -us→-os (ursus ˈorsos)
    el_kath: ["καρπός", "karˈpos"],  // LSJ via Logeion (s.v. καρπός) "καρπός (A), ὁ, fruit" https://anastrophe.uchicago.edu/logeion-api/detail?w=καρπός; IPA: row Modern Greek reading; stress on accented syllable
    orv: ["плодъ", "plodŭ"],  // en.Wiktionary Proto-Slavic (Vasmer плод) descendants: orv плодъ "** IPA: row rule
    ptrk: ["*jēmiĺč", "jeːmiʎtʃ"],  // Clauson p.938 (yémiş); Räsänen p.197; WOT I 417–418 — via en.Wiktionary Reconstruction:Proto-Turkic/yēmilᶴč "# fruits — Uzbek yemish, Kazakh жеміс" https://en.wiktionary.org/wiki/Reconstruction:Proto-Turkic/yēmilᶴč; IPA: row writes lᶴ as ĺ/ʎ and y as j (*baĺč baʎtʃ)
    ofs: ["frucht", "fruxt"],  // Köbler, Altfriesisches Wörterbuch (koeblergerhard.de/afries/afries_f.html), s.v. frucht "frucht 10, afries., st. F. (ō), st. M. (a): nhd. Frucht; ne. fruit (N.); I.: Lw. lat. frūctus" https://www.koeblergerhard.de/afries/afries_f.html; IPA: Row convention ch -> x (dochter /ˈdoxter/, hunich /ˈhunix/)
    ain: ["ニヌㇺ", "ninum"],  // 萱野茂『アイヌ語辞典』 via アイヌ語アーカイブ (Saru); 知里『分類アイヌ語辞典 植物編』 §303 glosses ninum as 果実 "ninum ニヌㇺ【ni-num】木の実．（出典：萱野、方言：沙流）; 知里植物編 §303: ninum (ni-núm)「ニぬㇺ」[ni(木)num(粒)] 果実" https://ainugo.nam.go.jp/search/word; IPA: Romanization ninum; small ㇺ is a final m. Literally 'tree grain'.
    zh_jh: ["水果", "suei˨˩˨ ko˨˩˨"],  // en.wiktionary Module:dialect synonyms/zh/水果 (Nanjing) + MCPDict 南京新派字表.tsv "["Nanjing"] = { "水果" }; 南京新派: 水 suei 上声212, 果 ko 上声212" https://en.wiktionary.org/wiki/Module:dialect_synonyms/zh/水果; IPA: MCPDict 新南京 上声 212 = the row's 水 suei˨˩˨ / 火 xo˨˩˨
    zh_db: ["水果", "ʂweɪ̯˨˩˧ kwo˨˩˧"],  // en.wiktionary Module:dialect synonyms/zh/水果 (Harbin 水果, 水果兒) + MCPDict 哈尔滨.tsv (水 ʂ-uei [3], 果 k-uo [3]) "["Harbin"] = { "水果", "水果兒" }; 哈爾濱: 水 ʂuei T3, 果 kuo T3" https://en.wiktionary.org/wiki/Module:dialect_synonyms/zh/水果; IPA: MCPDict 哈爾濱 T3 written ˨˩˧ as the row's 水/火 [verifier: Word and tones confirmed. The IPA is rewritten to the row's own spelling of these finals: 水 ʂweɪ̯˨˩˧ and 火 xwo˨˩˧ (also 中国 kwo˨˩˧). The draft had ʂuei/kuo.]
    ko_kp: ["열매", "jʌlmɛ"],  // Robbeets et al. 2021 (lexibank robbeetsaltaic), Northern + Southern Pyongan "NorthernPyongan 211_fruitn yelmay ; SouthernPyongan 211_fruitn yelmay" https://github.com/lexibank/robbeetsaltaic; IPA: Hangul reading in the row's style (ʌ, ɛ)
    mwr: ["फळ", "pʰəɭ"],  // en.wiktionary Marwari फळ, ref. RAJ-HI-EN p. 217 "{{mwr-noun|tr=phaḷ}} # fruit" https://en.wiktionary.org/wiki/फळ; IPA: Transliteration phaḷ by the row's rule (ळ = ɭ as बादळ baːdəɭ)
    sid: ["laalo", "laːlo"],  // Yri & Pepper, Sidaama dictionary (Dictionaria 2019) ""laalo, Noun — fruit" (singulative laalcho LX000941 'fruit')" https://dictionaria.clld.org/contributions/sidaama; IPA: Dictionaria phonemic headword
    zza: ["mêwe", "meːwɛ"],  // English Wiktionary, fruit translations (part of plant) ""Zazaki: mêwe"" https://en.wiktionary.org/wiki/fruit; IPA: Row rule: ê = eː, e = ɛ (mêrde meːɾdɛ, sêşeme seːʃɛme)
    pag: ["bonga", "boˈŋa"],  // Rosetta Project, Pangasinan Swadesh List (archive.org rosettaproject_pag_swadesh-1) "fruit: boñgá (also prutas)" https://archive.org/details/rosettaproject_pag_swadesh-1; IPA: Source transcription with stress mark; ñg = /ŋ/
    mak: ["rappo", "ˈrapːo"],  // en.wiktionary Makasar entry rappo via kaikki.org Makasar dump "rappo noun: fruit (in general); IPA /ˈrapːo/ [ˈrap.pʰɔ]; Lontara ᨑᨄᨚ" https://en.wiktionary.org/wiki/rappo; IPA: Wiktionary IPA, matches row style (ammaʼ /ˈamːaʔ/)
    gcf: ["fwi", "fwi"],  // French Wiktionary, Guadeloupean Creole entry 'fwi'; English Wiktionary 'fruit' translation table (Antillean Creole fwi) "fwi {{pron|fwi|gcf}} — Fruit. (Du français fruit)" https://fr.wiktionary.org/wiki/fwi; IPA: source IPA
    pdt: ["Frucht", "fɾʊxt"],  // English Wiktionary, Plautdietsch entry 'Frucht' "Frucht f (pl. Fruchten) — fruit. 2003 De Bibel, Matäus 7:17: 'Jrod soo drajcht een gooda Boom goode Frucht'" https://en.wiktionary.org/wiki/Frucht; IPA: Read from the spelling the way the row does (Brost bɾɔst, Dochta ˈdoxta).
    tji: ["buli", "pu˧˥li˥˥"],  // Sun Hongkai 1991 (Tujia) via lexibank suntb "Tujia | fruit | pu³⁵li⁵⁵" https://github.com/lexibank/suntb; IPA: Source IPA, tones as the row writes them (35 → ˧˥, 55 → ˥˥). Romanization b = p as in the row.
    lhu: ["í-sī", "ísȉ"],  // Sun Hongkai 1991 (Black Lahu) via lexibank suntb "BlackLahu | fruit | i³⁵si¹¹" https://github.com/lexibank/suntb; IPA: Tones by the row's pairs: 35 → acute, 11 → macron (IPA ̏).
    ho: ["au huahua", "au huahua"],  // Brett et al. 1962, A Dictionary of Police Motu "fruit; au huahua — fruit, to bear: au huahua havaraia" https://archive.org/details/police-motu; IPA: regular orthography as row
    tsz: ["amanhejchakua", "amaŋextʃakʷa"],  // Lathrop 2007, Vocabulario del idioma purépecha (ILV) "fruta amanhejchakua [ama,ejchakua] / amanhejchakua fruta" https://archive.org/details/purepechadiccionario; IPA: row rules nh = ŋ (anhatapu /aŋaˈtapu), j = x, ch = tʃ, kua = kʷa
    ctu: ["yäkʼbal", "jɨkʼɓal"],  // Aulie & Aulie 1978/2009, Diccionario ch'ol (ILV) "yäc'bal s 1. fruta 2. obra / fruta f *wut, yäc'bal" https://archive.org/details/choldiccionarioed3; IPA: ä = ɨ, c' = kʼ; row writes b as ɓ (chab /tʃaɓ)
    bsk: ["miiwa", "miːwa"],  // Bechtholdt (R:bsk:Bechtholdt 'miiwa'), via en.wiktionary میوݳ (Burushaski); borrowed from Persian میوه mēwa "میوݳ tr. miiwa — [miːwa]; Noun: fruit" https://en.wiktionary.org/wiki/میوݳ; IPA: IPA stated
    cja: ["بوه", "bɔh"],  // en.wiktionary 'boh' (Western Cham), < Proto-Chamic *bɔh, PMP *buaq; ACD 'buaq' "boh — Pronunciation /bɔh/; Noun: fruit (part of plant); classifier" https://en.wiktionary.org/wiki/boh; IPA: IPA stated; Jawi spelling بوه as the row's egg cell (same word boh)
    pwn: ["vangalj", "vaŋaʎ"],  // 原住民族語言線上詞典 (北排灣語) "vangalj=水果; vangalj=果實"; IPA: row orthography rule (lj→ʎ, ng→ŋ)
    dru: ["madru", "maɖu"],  // 原住民族語言線上詞典 (霧台魯凱語) "madru=果實；果子"; IPA: row rule dr→ɖ
    bnn: ["laas", "laas"],  // 原住民族語言線上詞典 (郡群布農語) "laas=（植物的）果實"; IPA: row orthography rule
    tay: ["bway", "bwaj"],  // 原住民族語言線上詞典 (賽考利克泰雅語) "bway=水果 ; bway=果實"; IPA: row orthography rule
    nrf: ["frit", "fri"],  // Wiktionary Norman entry frit (Jersey) "frit noun | fruit | Jersey masculine"; IPA: row's Jèrriais rule: final t silent (cf. cat /ka/)
    mns: ["пил", "pil"],  // English Wiktionary, Northern Mansi пил (kaikki.org Northern Mansi dump) "пил noun: berry; fruit (in general) — IPA [ˈpil]; from Proto-Uralic *pola"; IPA: Stated IPA
    kgg: ["dzoŋdzɐŋ", "dzoŋdzɐŋ"],  // Aaley & Bodt 2020, New Kusunda data: A list of 250 concepts (CALC in Practice 3.4), via Wiktionary Appendix:Kusunda Swadesh list "54 | fruit | ʣoŋ.ʣɐŋ"; IPA: Source is phonetic IPA; syllable dots dropped and ʣ written dz as in the row (dza fire)
    ruq: ["plod", "plot"],  // English Wiktionary, Appendix:Megleno-Romanian Swadesh list "fruit = plod"; IPA: Row's regular orthography incl. final devoicing (drob /drop)
    hai: ["g̱áan", "ɢɑ́ːn"],  // English Wiktionary, Appendix:Haida Swadesh list (source: Lachler, Dictionary of Alaskan Haida) "fruit = g̱áan"; IPA: Row's regular Alaskan Haida rules: g̱ = ɢ, áa = ɑ́ː (g̱ándl /ɢándl, táan /tʰɑ́ːn)
    fra_jer: ["frit", "fri"],  // English Wiktionary, Norman frit, labelled Jersey (kaikki.org Norman dump) "frit (Jersey) masculine: fruit"; IPA: Row's regular rule: final consonant silent (pid /pi, nez /neː)
    vot: ["vilʹlʹõ", "ˈviʎːɑ"],  // Wiktionary (Votic) via kaikki.org "vilʹlʹõ (noun) /ˈviʎːɑ/: grain, cereal; fruit. From Proto-Finnic *vilja"; IPA: Pronunciation stated in the entry
    slr: ["yimiş", "jimiɕ"],  // Wiktionary (Salar) via kaikki.org "yimiş (noun) /jimiɕ/: fruit. Cognate to Turkish yemiş"; IPA: Pronunciation stated in the entry (first variant)
    szy: ["heci", "hətsi"],  // Wiktionary (Sakizaya) via kaikki.org "heci (noun) /hə.ˈt͡si/: fruit (of a plant)"; IPA: Pronunciation stated in the entry; written without stress or tie bar, as in the row (balucuʼ /balutsuʔ)
    zh_han: ["果", "kwǟ́"],  // StarLing bigchina (S. Starostin) "果 ... Eastern Han Chinese: kwǟ́ ... English meaning : fruit, result" https://starlingdb.org/cgi-bin/response.cgi?root=config&basename=%2fdata%2fchina%2fbigchina&text_character=%E6%9E%9C; IPA: StarLing Eastern Han reading, the row's system
    vi_mid: ["blái", "blaːj˧˥"],  // Alexandre de Rhodes, Dictionarium Annamiticum Lusitanum et Latinum (1651), archive.org 'tu-dien-viet-bo-la' (facsimile + 1991 Vietnamese translation) "facsimile: "blái: fruta: fructus"; translation: "BLÁI : Quả, trái."" https://archive.org/details/tu-dien-viet-bo-la; IPA: Row rules: bl cluster kept as written (blời bləːj˨˩, heart blái tim blaːj˧˥); sắc tone ˧˥
    ja_kanbun: ["果", "konomi"],  // 普及版 字通 (kotobank), 果 "[字訓] このみ・はたす・はて ... [古辞書の訓] 〔和名抄〕果 日本紀私記に云ふ、古能美（このみ）、俗に久多毛乃（くだもの）と云ふ 〔名義抄〕果 コノミ・クダモノ" https://kotobank.jp/word/%E6%9E%9C; IPA: Old dictionaries' kun このみ, written with the row's modern kun-reading rule
    cmg: ["ᠵᠢᠮᠢᠰ", "dʒimis"],  // English Wiktionary, Mongolian жимс "From Middle Mongol ᠵᠢᠮᠢᠰ, from Common Turkic *yẹ̄miš ... {{mn-noun|ᠵᠢᠮᠢᠰ}} # fruit" IPA: Script transliteration in the row's style (ᠵ = dʒ)
    xng: ["ᠵᠢᠮᠢᠰ", "dʒemiʃ"],  // 華夷譯語 (Hua-Yi yiyu, 1389), zh.wikisource; en.wiktionary жимс ""果 者迷失"; Wiktionary жимс: "From Middle Mongol ᠵᠢᠮᠢᠰ, from Common Turkic *yẹ̄miš"" https://zh.wikisource.org/wiki/華夷譯語; IPA: Read from the Chinese transcription 者迷失 je-mi-ši, as the row reads 莎那思 for hear
    sog: ["bry", "βari"],  // IE-CoR (lexibank/iecor), Sogdian, meaning 'fruit', lexeme 271-61-1 "271-61-1 | βari | phonemic βari | native bry | In general mγdy ... is well-attested and perhaps a more generic term than bry, but in C texts this only occurs in adj. derivatives." https://raw.githubusercontent.com/lexibank/iecor/master/cldf/forms.csv; IPA: IE-CoR phonemic form
    xto: ["𑀑𑀓𑁄", "oko"],  // IE-CoR (lexibank/iecor), Tocharian A, meaning 'fruit', lexeme 81-61-1 "81-61-1 | oko | phonemic oko | Borrowing from Toch. B." https://raw.githubusercontent.com/lexibank/iecor/master/cldf/forms.csv; IPA: IE-CoR phonemic form; Brahmi with the independent vowel letter 𑀑 as in the row's 𑀑𑀗𑁆𑀓𑀮𑀫𑁆
    txb: ["𑀑𑀓𑁄", "oko"],  // IE-CoR (lexibank/iecor), Tocharian B, meaning 'fruit', lexeme 82-61-1 "82-61-1 | oko | phonemic oko" https://raw.githubusercontent.com/lexibank/iecor/master/cldf/forms.csv; IPA: IE-CoR phonemic form; Brahmi spelling as in the row (𑀑𑀗𑁆𑀓𑁄𑀮𑁆𑀫𑁄)
    pban: ["*-bùmá", "-bùmá"],  // Bastin, Coupez, Mumba & Schadeberg, Bantu Lexical Reconstructions 3 (Tervuren), no. 374 "MAIN | 374 | b`um&a (bùmá) | LH | N 7/8 | fruit | A B C D H L" https://www.africamuseum.be/en/research/discover/human_sciences/culture_society/blr; IPA: BLR3 reconstruction with tones, written stem-only with asterisk as the row (*-nyìná)
    xqa: ["yemiš", "jemiʃ"],  // English Wiktionary Module:Swadesh/data/xqa no. 54 "m[54] = {{term = "يَمِشْ", tr = "yémiš"}}" https://en.wiktionary.org/wiki/Module:Swadesh/data/xqa; IPA: y = j, š = ʃ as the row's taš /taʃ/
    tn: ["leungô", "leuŋo"],  // Matumo, Setswana-English-Setswana Dictionary (1993), archive.org setswana-en "maungo N.CL.6 ma-, PL. OF leungô, DER F. ungwa ... / fruit n., leungô; maungô" https://archive.org/details/setswana-en; IPA: regular orthography; ng = ŋ as in row ngwana /ŋwana/; row writes without the dictionary's tone/quality diacritics (e.g. molôra/molora only on surface) [verifier: Confirmed: 'fruit n., leungô; maungô' (OCR reads it as /oungd). The drafter said the row drops the circumflex from surfaces, but the row keeps it (molôra /molor]
    ts: ["muhandzu", "muhandzu"],  // Ouwehand, Everyday Tsonga (1966), archive.org "mihandzu — fruit ... muhandzu leyi ya tsokombela — this fruit is sweet" https://archive.org/details/m-ouwehand-everyday-tsonga; IPA: regular Tsonga orthography as in row (dz = dz)
    mui: ["bua", "bua"],  // Zulkifly, Kamus Sederhana Bahasa Palembang (2007), archive.org "BUA buah" https://archive.org/details/kamus-sederhana-bahasa-palembang; IPA: regular orthography as in row
    gor: ["hungo", "ˈhuŋo"],  // ABVD Gorontalo (language 12); Rosetta Gorontalo Swadesh List (archive.org rosettaproject_gor_swadesh-1) "ABVD fruit: huŋo; Rosetta fruit: huŋo" https://abvd.eva.mpg.de/austronesian/language.php?id=12; IPA: Two sources agree on huŋo; penultimate stress as the row (ˈtulu, ˈbuku)
    mdh: ["unga", "ˈʔuŋa"],  // ABVD Maguindanaon (language 685) via lexibank abvd "fruit: únga" https://abvd.eva.mpg.de/austronesian/language.php?id=685; IPA: ABVD marks stress on the first syllable; initial ʔ as row ina ˈʔina, apuy ˈʔapuj
    akl: ["bunga", "ˈbuŋa"],  // ABVD Aklanon (language 43); de la Cruz & Zorc 1969 Aklanon dictionary (ERIC ED145704) "ABVD fruit: bú:ŋah; dictionary búnga(h) (n) fruit; magbúnga to bear fruit" https://abvd.eva.mpg.de/austronesian/language.php?id=43; IPA: Stress on first syllable per ABVD/dictionary; optional final h left out with the surface
    vro: ["puuvili", "ˈpuːvili"],  // Võro–Estonian dictionary synaq.org "puuvili → puu|vili -vi(l)lä (Rõugõ)" https://synaq.org/dict/index.php?vaade=raamat&syna=puuvili&suund=ev; IPA: uu=/uː/, initial stress as in row
    ssf: ["bunlhaz", "bunɬað"],  // 原住民族語言線上詞典 (ILRDF), 邵語 "bunlhaz | 肉；果實 ; makabunlhaz | 果實" https://e-dictionary.ilrdf.org.tw/; IPA: same word as row's meat=bunlhaz /bunɬað/ (one word for meat and fruit)
    tao: ["asi no kayo", "asi no kajo"],  // 原住民族語言線上詞典 (ILRDF), 雅美語 "asi no kayo | 水果 ; asi no kayo | （植物的）果實 ; asi | 果實，果肉" https://e-dictionary.ilrdf.org.tw/; IPA: row orthography y=j (koyta /kojta/)
    tiw: ["kiruti", "kiɾuti"],  // Jennifer Lee, Tiwi–English Interactive Dictionary (AuSIL) "kiruti Variant: kuruti. noun. fruit. Plural: kurutuwi" https://ausil.org.au/Dictionary/Tiwi/lexicon/main.htm; IPA: row convention r=ɾ
    ik: ["asiaq", "asiaq"],  // Wolf A. Seiler, Iñupiatun Eskimo Dictionary (SIL 2012) "asiaq n. 1) berry. 2) fruit. Variant: asriaq. asiaq saunaalik n. prune. Lit: 'fruit with a bone'." https://archive.org/details/inupiatuneskimodictionary; IPA: orthography = IPA
    jup: ["ʔág", "ʔáɡ"],  // WOLD Hup (Epps), 5-71 'the fruit' ʔág (segments ʔ á g); SIL Webonary Hup dictionary 'ág 1 n fruit' "WOLD: Hup | the fruit | ʔág | no evidence for borrowing. Webonary: "ág 1 n fruit — tɨh ág (taʼág) fruit"" https://cloud-api.webonary.org/v1/search/entry/hup?text=fruit; IPA: WOLD phonemic form (segments), the row writes surface = IPA [verifier: Confirmed in both WOLD and Webonary. The IPA must use IPA ɡ, as the row does (wɨg /wɨɡ, tǝ́g /tə́ɡ).]
    orh: ["tubiɣə", "tubiɣə"],  // WOLD Oroqen, meaning 5-71 'the fruit' "Oroqen | the fruit | tubiɣə | segments t u b i ɣ ə | clearly borrowed" https://wold.clld.org/; IPA: WOLD phonemic form; row writes surface = IPA
    car: ["epely", "epelɨ"],  // WOLD Kali'na (Renault-Lescure), meaning 5-71 'the fruit' "Kalina | the fruit | epelɨ | segments e p e l ɨ | no evidence for borrowing" https://wold.clld.org/; IPA: WOLD segments; surface writes ɨ as y like the row's WOLD-sourced tytyty/unty
    tsu: ["beahci", "beahtsi"],  // 原住民族語言線上詞典 (ILRDF), 鄒語 "beahci | 果實 (also: beahci | 結果子)" https://e-dictionary.ilrdf.org.tw/; IPA: row orthography rules c→ts (cf. acʉhʉ /atsɨhɨ)
    vep: ["plod", "plod"],  // VepKar (dictorpus.krc.karelia.ru) "plod — вепсский — существительное — плод" IPA: regular Veps orthography; monosyllables unmarked as in the row (lind)
    kwk: ["iʼxp̓a̱ʼomas", "iʔxpʼəʔomas"],  // FirstVoices Kwak'wala dictionary "i'xp̓a̱'omas | fruit" https://api.firstvoices.com/api/1.0/sites/kwakwala/search?q=fruit&domain=translation&types=word; IPA: U'mista orthography as the row reads it: a̱→ə, '→ʔ, p̓→pʼ
    tsi: ["maaya ḵʼamksiwah", "maːja qʼamksiwah"],  // FirstVoices Sm'algyax dictionary "maaya ḵ'amksiwah | fruit" https://api.firstvoices.com/api/1.0/sites/smalgyax/search?q=fruit&domain=translation&types=word; IPA: row rules aa→aː, y→j, ḵʼ→qʼ
    p_tun: ["*tube-", "tube"],  // StarLing Tungus-Manchu etymology database (tunget; EDAL) "Proto-Tungus-Manchu: *tube- Meaning: 1 fruit 2 berry 3 blue-berry ... Spoken Manchu: t́ufǝxi, t́uvǝxī 1" https://starlingdb.org/cgi-bin/response.cgi?root=config&basename=%2fdata%2falt%2ftunget&table=0&text_meaning=fruit&method_meaning=substring; IPA: Reconstruction notation read as written
    arc: ["פֵּירָא", "peːraː"],  // Comprehensive Aramaic Lexicon (CAL), lemma pyr N (fruit) "pyr, pyrˀ (pēr, pērā) n.m. fruit — JLAtg, CPA, Syr, JBA ...; TgJ Mi4:4 תְחוֹת פֵירֵי גוּפנוֹהִי 'beneath the fruit of his vines'" https://cal.huc.edu/oneentry.php?lemma=pyr%232%20N&cits=all; IPA: CAL vocalisation pērā, emphatic state like the row's מַיָּא majjaː
    ps: ["مېوه", "mewa"],  // zh.wiktionary '水果' (Pashto, tr=mewá) "{{t|ps|مېوه|f|tr=mewá}}" https://zh.wiktionary.org/wiki/水果; IPA: Source transliteration mewá with final stress; ې=e, و=w, final ه=a [verifier: Confirmed {{t|ps|مېوه|f|tr=mewá}}. The row samples carry no stress marks (obə, oɾ, moɾ), so the stress mark is removed to match the row style.]
    hak_tw: ["果子", "ko˧˩ tsɨ˧˩"],  // 教育部臺灣客家語常用詞辭典 entry 04334 果子 (via moedict.tw Hakka API) "可以生食，內含有漿液的植物果實。 四縣 go³¹zii³¹" https://www.moedict.tw/:果子; IPA: Dictionary's Sixian go³¹zii³¹ (g=/k/, z=/ts/, ii=/ɨ/), tone ³¹ = ˧˩ as in the row's 水 /sui˧˩/
    dtp: ["tuaʼ", "tuaʔ"],  // Malay Wiktionary, Kadazandusun 'tua'' (also tua'ua' 'buah-buahan') "tua' — noun — buah" https://ms.wiktionary.org/wiki/tua%27; IPA: Row orthography: final ʼ=/ʔ/ (tanaʼ /tanaʔ/). Apostrophe written as ʼ as in the row
    sgs: ["vaisios", "vaisʲɔs"],  // Czech Wiktionary, Samogitian 'vaisios' "vaisios — noun — plod" https://cs.wiktionary.org/wiki/vaisios; IPA: Row orthography: i before a vowel marks palatalisation (Paukštiu /paukʃtʲu/), o=/ɔ/
    krc: ["кёгет", "køˈɡet"],  // French Wiktionary 'fruit', translations "* {{T|krc}} : {{trad|krc|кёгет}}" https://fr.wiktionary.org/wiki/fruit; IPA: Row orthography: кё=/kø/ (кёк /køk/), stress on the last syllable
    cnh: ["thei", "tʰei"],  // STEDT lexicon, Van Bik 2009 Proto-Kuki-Chin (KVB-PKC), Lai (Hakha) "thây | fruit | Lai (Hakha) | VanBik 09 PKC (rn=443389)" https://stedt.berkeley.edu/~stedt-cgi/rootcanal.pl/search/ajax?tbl=lexicon&s=fruit&lg=Lai%20(Hakha); IPA: Van Bik phonemic transcription thây. His 'ay' is the Lai spelling 'ei': eat ʔây = row eat ei /ei/. Tone dropped because the row writes no tones.
    tsj: ["se", "se"],  // STEDT lexicon: Andvik 1993 (Tsangla, Central/Bhutan); Zhang Jichuan 1986 (Motuo) "se | fruit | Tsangla (Central) | Andvik 93; se⁵⁵ | fruit | Tsangla (Motuo) | Zhang Jichuan 86" https://stedt.berkeley.edu/~stedt-cgi/rootcanal.pl/search/ajax?tbl=lexicon&s=fruit&lg=Tsangla; IPA: Phonemic transcription in Andvik 1993. The row writes no tones.
    adi: ["aye", "aje"],  // STEDT lexicon: Sun 1993 HCST; Matisoff 1985 GSTC (Padam-Mishing [Abor-Miri]) "a-je | fruit | Padam-Mishing [Abor-Miri] | Sun J 93 HCST; a-ye | fruit | Matisoff 85 GSTC" https://stedt.berkeley.edu/~stedt-cgi/rootcanal.pl/search/ajax?tbl=lexicon&s=fruit&lg=Padam; IPA: Sun's phonemic a-je is the IPA. The spelling uses y for /j/, as in Matisoff's a-ye.
    wym: ["öbst", "øpst"],  // pl.wiktionary 'öbst' (język wilamowski), refs Latosiński 1909 p.299, Gara 2003 (alt. spelling öpst, Mojmir 1930 p.313) "öbst — rzeczownik, rodzaj nijaki: (1.1) owoce; ortografie: öpst" https://pl.wiktionary.org/wiki/%C3%B6bst; IPA: Row orthography ö = ø (mönd /mønt/); b devoiced before st as the variant spelling öpst shows and as the row devoices (kynd /kɨnt/)
    win: ["haas", "haːs"],  // Helmbrecht & Lehmann, Hocąk Learner's Dictionary (ASSidUE 21) "háas n. fruit, berries, berry. ... Haasra hokirác haanįwį. 'We have all sorts of fruits.'" https://www.christianlehmann.eu/publ/ASSidUE21.pdf; IPA: regular Hocąk orthography (aa = aː)
    chy: ["mene", "mene"],  // Cheyenne Dictionary (Fisher, Leman, Pine, Sanchez; cheyennelanguage.org lexicon) "mene 1 • ni. berry. The original meaning of 'berry' was semantically extended to other 'fruit'. ... 2 • na. fruit. (English index: fruit → mene)" https://www.cheyennelanguage.org/dictionary/lexicon.php?letter=06; IPA: regular Cheyenne orthography, no pitch marks on headword
    liv: ["pūvīļa", "ˈpuːˌviːʎɑ"],  // GiellaLT dict-fin-liv (N_finliv.xml) + English Wiktionary 'pūvīļa' "fin-liv: hedelmä → pūvīļa; Wiktionary: pūvīļa, noun, fruit (that grows on trees, bushes, etc.), /ˈpuːˌviːʎɑ/, pū (tree) + vīļa (crop)" https://github.com/giellalt/dict-fin-liv; IPA: Wiktionary pronunciation
    cay: ["ohyaʼ", "ohjaʔ"],  // Dyck, Froman, Keye & Keye 2024, A grammar and dictionary of Gayogo̱hó:nǫˀ (Cayuga), Language Science Press, Noun dictionary "[ahya] ohyaˀ ‘fruit’" https://langsci-press.org/catalog/book/398; IPA: Cayuga orthography as in row (y = j, ˀ = ʔ)
    p_dra: ["*kāj-", "kaːj"],  // StarLing Dravidian etymology database (dravet) "Proto-Dravidian: *kāj- Meaning: fruit; bear fruit" https://starling.rinet.ru/cgi-bin/response.cgi?root=config&morpho=0&basename=/data/drav/dravet&first=1&text_meaning=fruit&method_meaning=substring; IPA: Reconstruction notation; j = j as in row's hair *majir /majir
    wuu: ["水果", "sz̩˧˧ ku˦˦"],  // en.wiktionary Module:dialect synonyms/zh/水果 (Shanghai) + en.wiktionary 水果 zh-pron (Wu, Shanghai) "["Shanghai"] = { "水果" }; 水果 (Shanghai) Wugniu: 5sy-ku5; Sinological IPA (Shanghai): /sɹ̩³³ ku⁴⁴/" https://en.wiktionary.org/wiki/水果; IPA: Wiktionary Shanghai IPA with tone sandhi (33-44), as the row's other compounds (背脊 pe˧˧ tɕiɪʔ˦˦); syllabic ɹ̩ written sz̩ as in the row's 水 sz̩˧˥
    hak_cn: ["生果", "saŋ˦ kuo˧˩"],  // en.wiktionary Module:dialect synonyms/zh/水果 (Meixian) + en.wiktionary 生果 zh-pron (Hakka, Meixian); MCPDict 梅縣 生 saŋ1, 果 kuo3 "["Meixian"] = { "生果", "青果", "果作", "水果" }; 生果 (Meixian, Guangdong): sang1 guo3, Sinological IPA: /saŋ⁴⁴⁻³⁵ kuo³¹/" https://en.wiktionary.org/wiki/生果; IPA: Wiktionary Meixian IPA, citation tones (陰平 44 written ˦ as in the row's 阿姆 a˦ me˦; 上聲 31 = ˧˩ as row 水 sui˧˩)
    ar_lev: ["فاكهة", "ˈfæːkhɛ"],  // en.wiktionary فاكهة (South Levantine Arabic): tr. fākha, IPA [ˈfɛkhɛ], [ˈfæːkhɛ], 'fruit' "South Levantine Arabic فاكهة (fākha) noun: fruit — [ˈfɛkhɛ], [ˈfæːkhɛ]" https://en.wiktionary.org/wiki/فاكهة; IPA: Wiktionary South Levantine phonetic transcription (long-vowel variant), stress mark dropped as row samples have none on naːɾ/ʔimm [verifier: Confirmed. I put the stress mark back to match Wiktionary and the row, which marks stress on two-syllable words (ˈsama, ˈsane, ˈneʒme). The sibling ar_jo row al]
    hak_hl: ["果子", "ko˨˦ tsɨ˨˦"],  // 教育部臺灣客語辭典, entry 果子, 海陸腔 "果子 音讀 go ˊ zii ˊ / go 24 zii 24 釋義 草木的果實，多指可食用者而言。相似詞 水果" https://hakkadict.moe.edu.tw/search_result/?id=2159&accent=2; IPA: Hailu tone values 24 24 given by the dictionary; zii = tsɨ as in row's 自 tsʰɨ
    gwc: ["ماٞواٞ", "maːwaː"],  // Gawri–Urdu–English dictionary, SIL Webonary (gawri) "ماٞواٞ H(L) nmasc میوا fruit (also ماوہ n پھل fruit)" https://cloud-api.webonary.org/v1/search/entry/gawri?text=fruit; IPA: Row orthography: اٞ = /aː/ (پُراٞل /puraːl/, بُوماٞل /buːmaːl/)
    ksh: ["Frooch", "fʁoːx"],  // English Wiktionary, Central Franconian 'Frooch' (via kaikki.org) "Frooch noun (Ripuarian, feminine) — grain; corn (uncountable); fruit (sweet edible part of a plant) (countable) /fʀoːx/" https://en.wiktionary.org/wiki/Frooch; IPA: Wiktionary IPA /fʀoːx/, with uvular r written ʁ as in most of the row (Brot /bʁoːt/)
    her: ["otjihape", "otʃihape"],  // Kolbe 1883, An English-Herero Dictionary (archive.org 11646920bsb) "Fruit, n. Otyi-hape; ovi-hape; ovi-kuria ovihape (OCR shows 'Olyi-hape')" https://archive.org/details/11646920bsb; IPA: Kolbe's ty is modern tj = /tʃ/ in the row (otjikamba /otʃikamba/, taken from Kolbe 'Otyi-kamba'). Plural ovihape confirms class 7 otji-.
    nch: ["koatlajtli", "koaˈtɬahtɬi"],  // Spanish Wiktionary (via kaikki.org eswiktionary, Náhuatl de la Huasteca central) "koatlajtli (sust.) Fruta. /ko.aˈt͡ɬah.t͡ɬi/" https://es.wiktionary.org/wiki/koatlajtli; IPA: Stated IPA, tie bars dropped to match the row (tlitl /tɬitɬ/)
    lzz: ["ხილა", "xila"],  // English Wiktionary, Laz 'ხილა' (via kaikki.org) "ხილა (xila) noun — synonym of მეჲვა (meyva, 'fruit'). Borrowed from Georgian ხილი (xili)." https://en.wiktionary.org/wiki/ხილა; IPA: Georgian script is phonemic: ხ=x, ი=i, ლ=l, ა=a (row წკარი /tsʼkʼari/)
    rup: ["poamã", "ˈpo̯amə"],  // English Wiktionary, Aromanian 'poamã' "poamã noun — fruit (pl. poami, poame). From Latin pōma. Compare Romanian poamă." https://en.wiktionary.org/wiki/poamã; IPA: Aromanian orthography: oa = /wa/, ã = /ə/, stress on the penult like the row's apã /ˈapə/, mumã /ˈmumə/ [verifier: The word is confirmed: Aromanian noun, f., pl. poami/poame, 'fruit', from Latin pōma. For the IPA, the row writes the oa diphthong as o̯a, not wa (floari /ˈflo̯]
    pmt: ["hua", "hua"],  // POLLEX-Online, Tuamotuan reflex of AN *fua.3A "Tuamotu | AN.FUA.3A | Hua | Fruit" https://pollex.org.nz/search/?query=hua&field=entry; IPA: transparent Tuamotuan orthography, row style (vai /vai/)
    cak: ["jiqʼobʼäl", "xiqʼoˈɓəl"],  // Living Dictionaries — Kaqchikel "Jiq'ob'äl [χi.ʛo.'ɓɐl̥] noun — fruta / fruit" https://livingdictionaries.app/kaqchikel/entry/9lKezi9kbcMA8hBuYUw0; IPA: dictionary phonetic transcription normalised to row style (q' as qʼ, ä as ə as in abäj /aˈɓəx/)
    itz: ["wich cheʼ", "witʃ tʃeʔ"],  // Living Dictionaries — Itza' (also Swarthmore Itza Talking Dictionary #57) "Wich che' [wit͡ʃ t͡ʃeɁ] inal.n — fruit / fruta" https://livingdictionaries.app/itza/entry/geKYBeLBclvIxHn4WmCx; IPA: dictionary phonetic transcription
    lkt: ["waskúyeča", "waskújetʃa"],  // English Wiktionary entry waskúyeča (Lakota), via kaikki.org Lakota dump; also translation table of 'fruit' (waskuyeca) "Lakota, Noun: waskúyeča — 1. fruit 2. dessert" https://en.wiktionary.org/wiki/wask%C3%BAye%C4%8Da; IPA: Regular LLC Lakota orthography as the row uses it (accent kept, č → tʃ, y → j; cf. wašté /waʃté, wičháȟpi /witʃʰáχpi).
    p_viet: ["*p-leːʔ", "p-leːʔ"],  // StarLing Viet-Muong etymology database (vimet), note citing Ferlus 1997; also English Wiktionary trái, Etymology 2 "vimet: Proto-Viet-Muong *lVjʔ, p- Meaning: fruit ... Notes: F-97: *p-le:ʔ. Wiktionary: Northern blái 'fruit' (1651), from {{inh|vi|mkh-vie-pro|*p-leːʔ}}, from Proto-Austroasiatic *pleʔ 'fruit'" https://en.wiktionary.org/wiki/tr%C3%A1i; IPA: Ferlus reconstruction notation, keeping the hyphen as in the row's other cells (e.g. *p-lɔː /p-lɔː)
    p_aav: ["*pleʔ", "pleʔ"],  // English Wiktionary Reconstruction:Proto-Austroasiatic/pleʔ, citing Sidwell (2024) '500 Proto Austroasiatic Etyma' #AA043; Shorto 2006 #1524 *pləjʔ "Proto-Austro-Asiatic: *laj ; Meaning: fruit ; Proto-Katuic: *laj / *lɛj ; Proto-Bahnaric: *lǝj ; Proto-Vietic: *la:jʔ ; Proto-Palaungic: *laiʔ ; Proto-Khmu: *leʔ" https://starlingdb.org/cgi-bin/response.cgi?root=config&morpho=0&basename=/data/aas/aaet&first=1&text_meaning=fruit; IPA: reconstruction as printed (Peiros's notation, not Sidwell's like the rest of the row) [verifier: Peiros's aaet *laj 'fruit' does exist, but the row is built on Sidwell 2024. Sidwell has a PAA 'fruit' etymon: Wiktionary gives 'Proto-Austroasiatic: *pleʔ (Sid]
    pmh: ["फल", "pʰala"],  // Wiktionary/Kaikki Prakrit 𑀨𑀮 (phala) (Maharastri-based standard Prakrit) "𑀨𑀮 (phala, फल) noun: fruit; inherited from Ashokan Prakrit 𑀨𑀮" https://en.wiktionary.org/wiki/𑀨𑀮; IPA: regular Prakrit transliteration as in the row
    afb: ["فاكهة", "faːkha"],  // Feghali, Gulf Arabic (2008), lexicon "faakhah فاكهة coll.n. fruits" https://archive.org/details/gulf-arabic-the-dialects-of-kuwait-bahrain-qatar-oman-with-lexicon-and-grammar; IPA: Source transcription faakhah (aa = aː)
    ar_sd: ["فاكهة", "faːkha"],  // English-Arabic Vocabulary ... Anglo-Egyptian Sudan (1905) "Fruit. — Samar. Fakha." https://archive.org/details/englisharabicvoc00ameriala; IPA: Source transliteration 'Fakha'. Standard spelling فاكهة, with the long first vowel as in the Gulf/Hijazi rows (faːkha)
    mai: ["फल", "pʰəl"],  // Yogendra P. Yadav, Maithili-Nepali-English Dictionary (Nepal Academy); Rosetta Project Maithili Swadesh List "फल [phal] ना. निष्कर्ष n. fruit, effect, result; Rosetta 'fruit: phal'" https://archive.org/details/maithili-nepali-english-dictionary; IPA: Romanization in the source plus regular Devanagari reading
    so: ["miro", "miro"],  // Zorc & Osman, Somali-English Dictionary (revised) "miro (/ha) n0-m-col fruit; grain; crop" https://archive.org/details/somali-english-dictionary-revised; IPA: Regular Somali orthography
    sg: ["lê tî kêkê", "lɛ ti kɛkɛ"],  // Taber, Charles R. (1965) A Dictionary of Sango "lê tî kêkê : any fleshy fruit grown on a tree, as the mango, etc. / English–Sango: 'fruit N : (of plants) : lê N, lê tî kêkê N'" https://archive.org/details/DictionaryOfSango; IPA: Each part already appears in the row with IPA: lê /lɛ/ (eye), tî /ti/ (in feather 'kôa tî ndeke'), kêkê /kɛkɛ/ (tree)
    quc: ["uwach cheʼ", "uwatʃ tʃeʔ"],  // Allen J. Christenson, K'iche'-English Dictionary (FAMSI) "-wäch che’ (v) the fruit of a tree" http://www.famsi.org/mayawriting/dictionary/christenson/quidic_complete.pdf; IPA: Christenson's ä is written a, following the row's convention (his kämik is the row's kamik). The u- is the 3rd-person possessive used for the citation form. ch=/tʃ/ and ʼ=/ʔ/.
    pmy: ["bua", "ˈbua"],  // Kluge, A grammar of Papuan Malay (2017) "bua ‘fruit’ berbua ‘have fruit’" https://langsci-press.org/catalog/book/78; IPA: Regular orthography, penultimate stress as in the row (ˈapi).
    zne: ["zuzue", "zuzue"],  // Rosetta Project, Zande Swadesh List (archive.org) "fruit: zuzue (listed three times; also ndika, rindiŋua)" https://archive.org/download/rosettaproject_zne_swadesh-1/zne.txt; IPA: Transcription given; the most frequent form in the list.
    wal: ["ayfiya", "ajfija"],  // English Wiktionary Wolaytta entry via kaikki.org "ayfiya — noun: eye, parts of human or animal body.; fruit, fruit of plants or works.; result" https://kaikki.org/dictionary/Wolaytta/index.html; IPA: The same word and IPA as the row's eye cell ayfiya /ajfija/. The source lists fruit as a direct sense.
    shy: ["agamu", "aɡamu"],  // French Wiktionary (Chaoui) via kaikki.org frwiktionary "agamu (nom) — Fruit." https://fr.wiktionary.org/wiki/agamu; IPA: Regular Berber Latin orthography, letter for letter, as in the row (aman /aman/, yemma /jəmːa/).
    rue: ["плод", "plod"],  // Kercha (2012) Russian–Rusyn dictionary, archive.org RussianRusyn2012 "плод =плод, овоч; ... фрукт =ӧвоч; плод" https://archive.org/details/RussianRusyn2012; IPA: Monosyllable read letter for letter
    kpe: ["poa", "poa"],  // Kpelle: A Reference Handbook (1981; ERIC ED217690), lexicon "poa — fruit, flower" https://archive.org/details/ERIC_ED217690; IPA: Toneless row; read letter for letter
    kj: ["oshiimati", "oʃiːmati"],  // H. Tönjes 1910, Wörterbuch der Ovambo-Sprache: Osikuanjama–Deutsch (archive.org wrterbuchderov00toenuoft) "osiimati, das, was am Baume (omuti) wächst (ima), Frucht; omuti ou ou noiimati iua dieser Baum hat gute Früchte" https://archive.org/details/wrterbuchderov00toenuoft; IPA: Tönjes s = modern sh = ʃ, as the row writes oshipeta /oʃipeta/; ii = iː, as the row writes omaadi /omaːdi/.
    cic: ["nannawaaʼ", "nannawaːʔ"],  // English Wiktionary 'nannawaaꞌ' (Chickasaw), from nanna 'something' + waa 'to have (ripe) fruit on' + -ꞌ "IPA /nan.naˈwaːʔ/ ... Noun: fruit, vegetables (harvested produce)" https://en.wiktionary.org/wiki/nannawaaꞌ; IPA: source IPA, with syllable dots and stress dropped to match row style (okaʼ /okaʔ/); the glottal-stop letter is written ʼ as in the row
    adx: ["ཤིང་ཏོག་", "sitok"],  // STEDT database, Tibetan (Amdo: Bla-brang), Sun 1991 ZMYY rn 190849; Written Tibetan shing.thog 'fruit' (Sun J 85) "Tibetan (Amdo:Bla-brang) | si tok | fruit | Sun H 91 ZMYY; Tibetan (Written) | shing.thog | fruit" https://stedt.berkeley.edu/~stedt-cgi/rootcanal.pl/search/ajax?tbl=lexicon&s=fruit&lg=Tibetan; IPA: source transcription of Labrang Amdo; surface is the standard WT spelling shing tog
    wbp: ["miyi", "miji"],  // Warlpiri Dictionary (Laughren et al.), AuSIL online edition "miyi nm. fruit, vegetable, grain, food." https://ausil.org.au/Dictionary/Warlpiri/index.htm; IPA: Row orthography rule: y=j, as in miyalu /mijalu/. Note: the general word for plant food, glossed 'fruit' first
    sjd: ["шаннт", "ʃanːt"],  // WOLD, Kildin Saami vocabulary (Rießler) "'the fruit' (5-71): šannt, original script шаннт, segments [ʃ a nː t], gloss šennt\NMLZ [be_born\NMLZ]" https://wold.clld.org/; IPA: WOLD segments; native Cyrillic spelling given in WOLD
    p_jpn: ["*mui", "mui"],  // English Wiktionary Reconstruction:Proto-Japonic/mui (kaikki extract); Starostin, StarLing Japanese etymology (EDAL) *mú-i "Wiktionary: *mui > Old Japanese 実 mi₂ 'seed, fruit'; StarLing: 'Proto-Japanese: *mú-i Meaning: 1 body 2 self 3 fruit; Old Japanese: mi 1, 2, 3'" https://starlingdb.org/cgi-bin/response.cgi?root=config&morpho=0&basename=%2fdata%2falt%2fjapet&first=1&text_meaning=fruit&method_meaning=substring; IPA: Reconstruction as printed (accent marks dropped as in the row's *ta 'who' from EDAL)
    p_ryu: ["*mi", "mi"],  // English Wiktionary Reconstruction:Proto-Ryukyuan/mi (kaikki extract) "Proto-Ryukyuan noun *mi 'seed, fruit'; descendants Okinawan 実 mī 'seed, fruit', Kunigami 実 mī 'seed, fruit', Yoron 実 mī" https://en.wiktionary.org/wiki/Reconstruction:Proto-Ryukyuan/mi; IPA: Reconstruction notation as printed, as the row's other PR forms (*tane /tane/)
    egy_dem: ["wtḥ", "utah"],  // Coptic Dictionary Online (KELLIA/TLA), entry C5229 ⲟⲩⲧⲁϩ, etymology field (TLA Demotic lemma d1583) "C5229 ⲟⲩⲧⲁϩ N 'fruit'; etym: egy_lemma wḏḥ, demo_lemma 'wtḥ' d1583, english 'fruit', german 'Frucht'" https://coptic-dictionary.org/entry.cgi?tla=C5229; IPA: Coptic reflex ⲟⲩⲧⲁϩ (S/B), as the cop row reads it /utah/
    xlu: ["alattar-", "ˈalatːar"],  // eDiAna (LMU Munich), lemma 3555 alattar- "Luwian (Glossenkeilwörter) alattar- 'fruit' ... nom./acc. sg. a-la-at-tar-ša KUB 42.91 obv. ii 9 ... Starke 1990a:511 translates alattar=ša with 'Obst' ... The semantic assignment is thus contextually supported." https://www.ediana-remake.gwi.uni-muenchen.de/dictionary/3555; IPA: Row convention for transliterated Luwian: double consonant as length, initial stress (dakkui- /ˈdakːui/)
    sukh: ["หมาก", "m̊aːk"],  // Ram Khamhaeng inscription (Sukhothai Inscription No. 1), ประชุมจารึกสยาม ภาคที่ 1 หลักที่ 1, Thai Wikisource "กูได้ตัวเนื้อตัวปลา กูเอามาแก่พ่อกู กูได้หมากส้มหมากหวาน ... ('I got sour fruit and sweet fruit')" https://th.wikisource.org/wiki/ประชุมจารึกสยาม_ภาคที่_1/หลักที่_1; IPA: Row's rule for ห-led sonorants as voiceless (หมี /m̊iː/, หมา /m̊aː/), long aː, final k
    okz: ["ប្លេ", "pʰlɛː"],  // Jenner 2009, A Dictionary of Pre-Angkorian Khmer, s.v. ple1 "ple1 /pʰlɛː/. [Ang. phle1 ~ phley ~ ple ~ pley; mod. ផ្លែ phlē /pʰlaːɛ/ 'n. fruit ...']. 1. n. Fruit, esp. tree-fruit."; IPA: Jenner's phonemic transcription. The surface writes the transliteration ple in Khmer script.
  }
};
