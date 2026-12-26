/**
 * rope — new basic word (2026-12-07). Cells drafted by family, each source reopened by a check.
 * Routes by etymon added in review 888; cells without a sourced etymon stay `plain`.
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
    abs: "calis",
    ace: "calis",
    acn: "plain",
    adt: "plain",
    adx: "thagpa",
    ady: "plain",
    af: "tawwa",
    agt: "lubid",
    agx: "plain",
    aii: "habl",
    ak: "plain",
    akb: "calis",
    alt: "plain",
    am: "plain",
    ang: "raipaz",
    ani: "plain",
    aoz: "calis",
    aqc: "plain",
    ar: "habl",
    ar_qur: "habl",
    arc: "habl",
    arp: "plain",
    av: "plain",
    ay: "plain",
    ba: "plain",
    ban: "calis",
    bbc: "calis",
    be: "plain",
    bew: "calis",
    bg: "uze",
    bjn: "calis",
    blc: "plain",
    blr: "plain",
    bn: "plain",
    bo: "thagpa",
    bor: "plain",
    br: "chorda",
    bs: "uze",
    btx: "calis",
    bxd: "plain",
    ca: "chorda",
    ca_va: "chorda",
    cdo: "suo",
    ce: "plain",
    ch: "calis",
    chk: "calis",
    cho: "plain",
    chr: "plain",
    cjy: "sheng",
    clk: "plain",
    cng: "plain",
    co: "chorda",
    cpx: "suo",
    crh: "plain",
    crt: "plain",
    cy: "plain",
    dak: "plain",
    dar: "plain",
    dbq: "plain",
    de: "saila",
    de_at: "saila",
    de_ch: "saila",
    de_lu: "saila",
    dje: "plain",
    djr: "plain",
    dsb: "plain",
    dta: "plain",
    dtp: "calis",
    dtp_kzj: "calis",
    ee: "plain",
    el: "plain",
    el_grc: "plain",
    el_koi: "plain",
    en: "raipaz",
    en_aave: "raipaz",
    en_app: "raipaz",
    en_au: "raipaz",
    en_brum: "raipaz",
    en_ca: "raipaz",
    en_ck: "raipaz",
    en_est: "raipaz",
    en_geordie: "raipaz",
    en_ie: "raipaz",
    en_in: "raipaz",
    en_jam: "raipaz",
    en_ke: "raipaz",
    en_manc: "raipaz",
    en_my: "raipaz",
    en_ng: "raipaz",
    en_ng2: "raipaz",
    en_nz: "raipaz",
    en_ph: "raipaz",
    en_sco: "raipaz",
    en_scouse: "raipaz",
    en_sg: "raipaz",
    en_south: "raipaz",
    en_us: "raipaz",
    en_wc: "raipaz",
    en_wls: "raipaz",
    en_yk: "raipaz",
    en_za: "raipaz",
    enm: "raipaz",
    enq: "plain",
    eo: "plain",
    es: "chorda",
    es_an: "chorda",
    es_ar: "chorda",
    es_bo: "chorda",
    es_cl: "chorda",
    es_co: "chorda",
    es_cu: "chorda",
    es_do: "chorda",
    es_ec: "chorda",
    es_pe: "chorda",
    es_pr: "chorda",
    es_py: "chorda",
    es_uy: "chorda",
    et: "plain",
    eu: "plain",
    fa: "plain",
    fi: "plain",
    fj: "calis",
    fr: "chorda",
    fr_af: "chorda",
    fr_be: "chorda",
    fr_ch: "chorda",
    fr_ci: "chorda",
    fr_cm: "chorda",
    fr_ht: "chorda",
    fr_lu: "chorda",
    fr_qc: "chorda",
    fr_sn: "chorda",
    fro: "chorda",
    fy: "tawwa",
    gan: "sheng",
    gay: "calis",
    gl: "chorda",
    gmh: "saila",
    gor: "plain",
    grt: "plain",
    guc: "plain",
    ha: "plain",
    hak_cn: "suo",
    hak_hl: "suo",
    hak_tw: "suo",
    haw: "taura",
    hbo: "habl",
    hch: "plain",
    he: "habl",
    hi: "rasmi",
    hmn: "plain",
    hot: "plain",
    hr: "uze",
    hsn: "sheng",
    hts: "plain",
    hu: "plain",
    hy: "plain",
    iba: "calis",
    ibg: "plain",
    id: "calis",
    ilo: "calis",
    io: "chorda",
    is: "raipaz",
    it: "chorda",
    ium: "plain",
    ivv: "plain",
    ja: "napa",
    ja_edo: "napa",
    ja_hak: "napa",
    ja_heian: "napa",
    ja_kg: "napa",
    ja_kyo: "napa",
    ja_oki: "plain",
    jam: "raipaz",
    jbo: "plain",
    jio: "plain",
    jiu: "plain",
    jra: "calis",
    jup: "plain",
    jv: "calis",
    ka: "plain",
    kac: "plain",
    kbd: "plain",
    kek: "plain",
    khg: "thagpa",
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
    lb: "saila",
    lbe: "plain",
    lez: "plain",
    lkt: "plain",
    lmo: "chorda",
    lo: "cuak",
    loz: "plain",
    lt: "plain",
    lus: "plain",
    mas: "plain",
    max: "calis",
    mbc: "plain",
    mch: "plain",
    mdf: "plain",
    mg: "calis",
    mhy: "calis",
    mi: "taura",
    min: "calis",
    mk: "uze",
    mkz: "calis",
    mlm: "plain",
    mn_cn: "plain",
    mni: "plain",
    moc: "plain",
    mpj: "plain",
    mra: "plain",
    mrw: "calis",
    ms: "calis",
    mt: "habl",
    mui: "calis",
    my: "plain",
    myv: "plain",
    na: "raipaz",
    nan: "suo",
    nan_ph: "suo",
    nan_te: "suo",
    nan_xm: "suo",
    nch: "mecatl",
    nci: "mecatl",
    nd: "plain",
    nds: "raipaz",
    nhe: "mecatl",
    nia: "calis",
    nij: "calis",
    niu: "taura",
    njo: "plain",
    nl: "tawwa",
    nl_be: "tawwa",
    nso: "plain",
    nuf: "plain",
    nv: "plain",
    ny: "plain",
    nys: "plain",
    nzm: "plain",
    och: "sheng",
    oj: "plain",
    ojp: "napa",
    om: "plain",
    or: "plain",
    ota: "plain",
    p_jpn: "plain",
    p_ryu: "plain",
    pa: "rasmi",
    pam: "lubid",
    pao: "plain",
    pap: "plain",
    paus: "calis",
    pdc: "plain",
    peh: "plain",
    piu: "raipaz",
    pjt: "raipaz",
    plg: "plain",
    pll: "plain",
    pon: "calis",
    ppl: "mecatl",
    prs: "plain",
    ps: "plain",
    psem: "habl",
    pt: "chorda",
    pt_ao: "chorda",
    pt_br: "chorda",
    pt_cv: "chorda",
    pt_mo: "chorda",
    pt_mz: "chorda",
    pzh: "calis",
    qu: "plain",
    quy: "plain",
    quz: "plain",
    rad: "calis",
    rap: "taura",
    rar: "taura",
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
    sas: "calis",
    sat: "plain",
    scn: "chorda",
    sd: "rasmi",
    sg: "plain",
    shn: "cuak",
    shu: "habl",
    shx: "plain",
    si: "plain",
    sm: "plain",
    so: "plain",
    sq: "plain",
    sr: "uze",
    srm: "plain",
    ssf: "plain",
    ssw: "plain",
    stq: "raipaz",
    su: "calis",
    sv: "raipaz",
    sw: "plain",
    swi: "plain",
    sxn: "calis",
    syc: "habl",
    szy: "plain",
    ta: "plain",
    tao: "lubid",
    tar: "plain",
    te: "plain",
    tet: "calis",
    tg: "plain",
    th: "cuak",
    tkr: "plain",
    tl: "lubid",
    tlh: "plain",
    tn: "plain",
    to: "plain",
    tob: "plain",
    toi: "plain",
    tpi: "raipaz",
    tpy: "plain",
    tr: "plain",
    trn: "plain",
    trv: "plain",
    ts: "plain",
    tsg: "lubid",
    ttj: "plain",
    tue: "plain",
    tvl: "plain",
    ty: "taura",
    tzo: "plain",
    udi: "plain",
    umb: "plain",
    ur: "rasmi",
    vi: "day",
    vi_c: "day",
    vi_nom: "day",
    vi_s: "day",
    wbp: "plain",
    wbt: "plain",
    wmt: "plain",
    wo: "plain",
    wuu: "sheng",
    wuu_sz: "sheng",
    wuu_wz: "sheng",
    xct: "thagpa",
    xct_litpr: "thagpa",
    xh: "plain",
    yap: "calis",
    yi: "plain",
    yo: "plain",
    yue: "sheng",
    za: "cuak",
    zh: "sheng",
    zh_cd: "sheng",
    zh_db: "sheng",
    zh_hf: "sheng",
    zh_jn: "sheng",
    zh_km: "suo",
    zh_nj: "sheng",
    zh_sc: "sheng",
    zh_tw: "sheng",
    zh_xa: "sheng",
    zu: "plain",
    ceb: "lubid",
    pl: "plain",
    uk: "plain",
    cs: "plain",
    sk: "plain",
    da: "plain",
    no: "plain",
    mn: "plain",
    ug: "plain",
    ku: "plain",
    az: "plain",
    tk: "plain",
    tt: "plain",
    uz: "plain",
    es_mx: "mecatl",
    es_ve: "mecatl",
    es_gt: "mecatl",
    ht: "chorda",
    kn: "plain",
    ml: "plain",
    mr: "plain",
    gu: "plain",
    mga: "plain",
    he_mis: "habl",
    kaw: "calis",
    vi_han: "sheng",
    orv: "uze",
    sl: "plain",
    ga: "plain",
    lv: "plain",
    nn: "plain",
    fo: "raipaz",
    ast: "plain",
    fur: "chorda",
    oc: "chorda",
    wa: "chorda",
    cv: "plain",
    es_cr: "mecatl",
    es_hn: "mecatl",
    es_ni: "mecatl",
    es_sv: "mecatl",
    zh_wenyan_edu: "sheng",
    bzg: "plain",
    ar_jo: "habl",
    ar_ps: "habl",
    ar_lev: "habl",
    ar_ma: "habl",
    la_late: "plain",
    sga: "plain",
    cu: "uze",
    pi_edu: "plain",
    fa_clas: "plain",
    mfe: "chorda",
    ie: "chorda",
    el_kath: "plain",
    it_dan: "chorda",
    ja_kanbun: "plain",
    pi: "plain",
    fr_class: "chorda",
    h_vedic: "plain",
    pal: "plain",
    qwc: "plain",
    bik: "lubid",
    war: "lubid",
    as: "rasmi",
    ne: "rasmi",
    os: "plain",
    izh: "plain",
    hyw: "plain",
    kum: "plain",
    vep: "plain",
    srn: "plain",
    ar_eg: "habl",
    nan_zz: "suo",
    cic: "plain",
    shi: "plain",
    hit: "plain",
    slr: "plain",
    bbl: "plain",
    fax: "chorda",
    syl: "rasmi",
    mag: "plain",
    sco: "raipaz",
    pnb: "rasmi",
    mnc: "plain",
    kok: "plain",
    aa: "plain",
    akk: "plain",
    sux: "plain",
    egl: "chorda",
    ltg: "plain",
    xmf: "plain",
    ket: "plain",
    eve: "plain",
    rom: "plain",
    sid: "plain",
    car: "plain",
    crk: "plain",
    cr: "plain",
    egy: "plain",
    osx: "saila",
    ko_jl: "plain",
    de_lut: "saila",
    st: "plain",
    ar_tn: "chorda",
    ln: "plain",
    tzm: "plain",
    rif: "plain",
    gn: "plain",
    zza: "plain",
    mzn: "plain",
    lg: "plain",
    mos: "plain",
    pcc: "plain",
    sc: "plain",
    wuu_jh: "sheng",
    yue_gz: "suo",
    yue_zs: "sheng",
    nan_pn: "suo",
    kea: "chorda",
    li: "tawwa",
    shy: "plain",
    kha: "plain",
    szl: "plain",
    cbk: "mecatl",
    dv: "plain",
    mam: "plain",
    tzh: "plain",
    zap: "plain",
    gag: "plain",
    ab: "plain",
    acf: "plain",
    pwn: "plain",
    dru: "calis",
    bnn: "plain",
    tay: "plain",
    xal: "plain",
    mrj: "plain",
    mh: "plain",
    bi: "raipaz",
    lad: "chorda",
    olo: "plain",
    krl: "plain",
    crs: "chorda",
    smn: "plain",
    ckv: "plain",
    cro: "plain",
    chy: "plain",
    sms: "plain",
    vo: "plain",
    pms: "chorda",
    pura: "plain",
    ptrk: "plain",
    non: "plain",
    p_ine: "plain",
    cop: "plain",
    egy_dem: "plain",
    ofs: "saila",
    gez: "habl",
    xqa: "plain",
    ain: "plain",
    zh_jh: "sheng",
    ff: "plain",
    yao: "plain",
    kg: "plain",
    din: "plain",
    kab: "plain",
    lua: "plain",
    ar_sy: "habl",
    ngl: "plain",
    dag: "plain",
    pnt: "plain",
    pdt: "plain",
    arn: "plain",
    ho: "plain",
    ctu: "plain",
    tsz: "plain",
    cab: "plain",
    pmi: "plain",
    twm: "thagpa",
    kl: "plain",
    gun: "plain",
    sjd: "plain",
    mns: "plain",
    jya: "plain",
    mzh: "plain",
    orh: "plain",
    qxs: "plain",
    ers: "plain",
    bca: "plain",
    yuy: "plain",
    ybe: "plain",
    dlg: "plain",
    cjs: "plain",
    hop: "plain",
    acu: "plain",
    kos: "calis",
    p_dra: "plain",
    zh_han: "sheng",
    pmh: "plain",
    cmg: "plain",
    p_hmx: "plain",
    pmng: "plain",
    p_aav: "plain",
    zh_tang: "sheng",
    zh_yuan: "sheng",
    juc: "plain",
    chb: "plain",
    ar_iq: "habl",
    mdh: "calis",
    mnw: "plain",
    lhu: "plain",
    ach: "plain",
    tsj: "plain",
    pyu: "plain",
    yur: "plain",
    bm: "plain",
    pqm: "plain",
    mus: "plain",
    osa: "plain",
    tsu: "plain",
    pkp: "taura",
    mic: "plain",
    kwk: "plain",
    tsi: "plain",
    vi_mid: "day",
    ar_sd: "habl",
    rw: "plain",
    bho: "rasmi",
    yua: "plain",
    nhw: "mecatl",
    inh: "plain",
    bdq: "plain",
    tyv: "plain",
    gd: "raipaz",
    an: "chorda",
    yrk: "plain",
    fkv: "plain",
    smj: "plain",
    vot: "plain",
    ik: "plain",
    liv: "plain",
    evn: "plain",
    ptai: "cuak",
    ckb: "plain",
    mak: "plain",
    tll: "plain",
    ses: "plain",
    kaa: "plain",
    krc: "plain",
    udm: "plain",
    hif: "rasmi",
    tly: "plain",
    sgs: "plain",
    ami: "plain",
    gwc: "plain",
    her: "plain",
    lld: "chorda",
    iu: "plain",
    vro: "plain",
    gv: "plain",
    tkl: "plain",
    mrq: "taura",
    dng: "sheng",
    ckt: "plain",
    gld: "plain",
    p_viet: "plain",
    pmay: "plain",
    goh: "saila",
    es_sgl: "plain",
    pkar: "plain",
    p_kor: "plain",
    pafa: "plain",
    nus: "plain",
    pag: "plain",
    tem: "plain",
    myp: "plain",
    kmh: "plain",
    rtm: "plain",
    ohu: "plain",
    en_em: "raipaz",
  },
  family2: {
    sr: "plain",
    tl: "calis",
    es_mx: "chorda",
    es_ve: "chorda",
    es_gt: "chorda",
  },
  routes: {
    raipaz: {"color":"#2563eb","emoji":"🪢","en":"Proto-Germanic *raipaz (rope, rep, reipi)","ja":"ゲルマン祖語 *raipaz (rope, rep, reipi)","ko":"게르만 조어 *raipaz (rope, rep, reipi)","zh":"原始日耳曼语 *raipaz (rope, rep, reipi)","yue":"原始日耳曼語 *raipaz (rope, rep, reipi)","vi":"tiếng German nguyên thủy *raipaz (rope, rep, reipi)","th":"ภาษาเจอร์แมนิกดั้งเดิม *raipaz (rope, rep, reipi)","id":"Proto-Jermanik *raipaz (rope, rep, reipi)","hi":"आदि-जर्मनिक *raipaz (rope, rep, reipi)","de":"urgermanisch *raipaz (rope, rep, reipi)","fr":"le proto-germanique *raipaz (rope, rep, reipi)","it":"il protogermanico *raipaz (rope, rep, reipi)","es":"el protogermánico *raipaz (rope, rep, reipi)","pt":"o protogermânico *raipaz (rope, rep, reipi)","ru":"прагерманское *raipaz (rope, rep, reipi)","uk":"прагерманське *raipaz (rope, rep, reipi)","ar":"الجرمانية الأم *raipaz (rope، rep، reipi)","he":"הפרוטו-גרמאנית *raipaz (rope, rep, reipi)","sw":"Kijerumani asilia *raipaz (rope, rep, reipi)"},
    saila: {"color":"#0891b2","emoji":"⚓","en":"Proto-Germanic *sailą (Seil, seil, Seel)","ja":"ゲルマン祖語 *sailą (Seil, seil, Seel)","ko":"게르만 조어 *sailą (Seil, seil, Seel)","zh":"原始日耳曼语 *sailą (Seil, seil, Seel)","yue":"原始日耳曼語 *sailą (Seil, seil, Seel)","vi":"tiếng German nguyên thủy *sailą (Seil, seil, Seel)","th":"ภาษาเจอร์แมนิกดั้งเดิม *sailą (Seil, seil, Seel)","id":"Proto-Jermanik *sailą (Seil, seil, Seel)","hi":"आदि-जर्मनिक *sailą (Seil, seil, Seel)","de":"urgermanisch *sailą (Seil, seil, Seel)","fr":"le proto-germanique *sailą (Seil, seil, Seel)","it":"il protogermanico *sailą (Seil, seil, Seel)","es":"el protogermánico *sailą (Seil, seil, Seel)","pt":"o protogermânico *sailą (Seil, seil, Seel)","ru":"прагерманское *sailą (Seil, seil, Seel)","uk":"прагерманське *sailą (Seil, seil, Seel)","ar":"الجرمانية الأم *sailą (Seil، seil، Seel)","he":"הפרוטו-גרמאנית *sailą (Seil, seil, Seel)","sw":"Kijerumani asilia *sailą (Seil, seil, Seel)"},
    tawwa: {"color":"#65a30d","emoji":"🧶","en":"Proto-Germanic *tawwą (touw, tou)","ja":"ゲルマン祖語 *tawwą (touw, tou)","ko":"게르만 조어 *tawwą (touw, tou)","zh":"原始日耳曼语 *tawwą (touw, tou)","yue":"原始日耳曼語 *tawwą (touw, tou)","vi":"tiếng German nguyên thủy *tawwą (touw, tou)","th":"ภาษาเจอร์แมนิกดั้งเดิม *tawwą (touw, tou)","id":"Proto-Jermanik *tawwą (touw, tou)","hi":"आदि-जर्मनिक *tawwą (touw, tou)","de":"urgermanisch *tawwą (touw, tou)","fr":"le proto-germanique *tawwą (touw, tou)","it":"il protogermanico *tawwą (touw, tou)","es":"el protogermánico *tawwą (touw, tou)","pt":"o protogermânico *tawwą (touw, tou)","ru":"прагерманское *tawwą (touw, tou)","uk":"прагерманське *tawwą (touw, tou)","ar":"الجرمانية الأم *tawwą (touw، tou)","he":"הפרוטו-גרמאנית *tawwą (touw, tou)","sw":"Kijerumani asilia *tawwą (touw, tou)"},
    chorda: {"color":"#d97706","emoji":"🎻","en":"Latin chorda (corda, corde, cuerda)","ja":"ラテン語 chorda (corda, corde, cuerda)","ko":"라틴어 chorda (corda, corde, cuerda)","zh":"拉丁语 chorda (corda, corde, cuerda)","yue":"拉丁語 chorda (corda, corde, cuerda)","vi":"tiếng Latinh chorda (corda, corde, cuerda)","th":"ภาษาละติน chorda (corda, corde, cuerda)","id":"bahasa Latin chorda (corda, corde, cuerda)","hi":"लातिन chorda (corda, corde, cuerda)","de":"lateinisch chorda (corda, corde, cuerda)","fr":"le latin chorda (corda, corde, cuerda)","it":"il latino chorda (corda, corde, cuerda)","es":"el latín chorda (corda, corde, cuerda)","pt":"o latim chorda (corda, corde, cuerda)","ru":"латинское chorda (corda, corde, cuerda)","uk":"латинське chorda (corda, corde, cuerda)","ar":"اللاتينية chorda (corda، corde، cuerda)","he":"הלטינית chorda (corda, corde, cuerda)","sw":"Kilatini chorda (corda, corde, cuerda)"},
    uze: {"color":"#4f46e5","emoji":"🪆","en":"Proto-Slavic *ǫže (въже, uže, јаже)","ja":"スラヴ祖語 *ǫže (въже, uže, јаже)","ko":"슬라브 조어 *ǫže (въже, uže, јаже)","zh":"原始斯拉夫语 *ǫže (въже, uže, јаже)","yue":"原始斯拉夫語 *ǫže (въже, uže, јаже)","vi":"tiếng Slav nguyên thủy *ǫže (въже, uže, јаже)","th":"ภาษาสลาฟดั้งเดิม *ǫže (въже, uže, јаже)","id":"Proto-Slavia *ǫže (въже, uže, јаже)","hi":"आदि-स्लाव *ǫže (въже, uže, јаже)","de":"urslawisch *ǫže (въже, uže, јаже)","fr":"le proto-slave *ǫže (въже, uže, јаже)","it":"il protoslavo *ǫže (въже, uže, јаже)","es":"el protoeslavo *ǫže (въже, uže, јаже)","pt":"o proto-eslavo *ǫže (въже, uže, јаже)","ru":"праславянское *ǫže (въже, uže, јаже)","uk":"праслов'янське *ǫže (въже, uže, јаже)","ar":"السلافية الأم *ǫže (въже، uže، јаже)","he":"הפרוטו-סלאבית *ǫže (въже, uže, јаже)","sw":"Kislavoni asilia *ǫže (въже, uže, јаже)"},
    habl: {"color":"#ca8a04","emoji":"🐪","en":"Proto-Semitic *ḥabl- (حبل, חבל, ħabel)","ja":"セム祖語 *ḥabl- (حبل, חבל, ħabel)","ko":"셈 조어 *ḥabl- (حبل, חבל, ħabel)","zh":"原始闪米特语 *ḥabl- (حبل, חבל, ħabel)","yue":"原始閃米特語 *ḥabl- (حبل, חבל, ħabel)","vi":"tiếng Semit nguyên thủy *ḥabl- (حبل, חבל, ħabel)","th":"ภาษาเซมิติกดั้งเดิม *ḥabl- (حبل, חבל, ħabel)","id":"Proto-Semit *ḥabl- (حبل, חבל, ħabel)","hi":"आदि-सामी *ḥabl- (حبل, חבל, ħabel)","de":"ursemitisch *ḥabl- (حبل, חבל, ħabel)","fr":"le proto-sémitique *ḥabl- (حبل, חבל, ħabel)","it":"il protosemitico *ḥabl- (حبل, חבל, ħabel)","es":"el protosemítico *ḥabl- (حبل, חבל, ħabel)","pt":"o protossemítico *ḥabl- (حبل, חבל, ħabel)","ru":"прасемитское *ḥabl- (حبل, חבל, ħabel)","uk":"прасемітське *ḥabl- (حبل, חבל, ħabel)","ar":"السامية الأم *ḥabl- (حبل، חבל، ħabel)","he":"הפרוטו-שמית *ḥabl- (حبل, חבל, ħabel)","sw":"Kisemiti asilia *ḥabl- (حبل, חבל, ħabel)"},
    calis: {"color":"#15803d","emoji":"🌴","en":"Proto-Austronesian *CaliS (tali, tady, saris)","ja":"オーストロネシア祖語 *CaliS (tali, tady, saris)","ko":"오스트로네시아 조어 *CaliS (tali, tady, saris)","zh":"原始南岛语 *CaliS (tali, tady, saris)","yue":"原始南島語 *CaliS (tali, tady, saris)","vi":"tiếng Nam Đảo nguyên thủy *CaliS (tali, tady, saris)","th":"ภาษาออสโตรนีเซียนดั้งเดิม *CaliS (tali, tady, saris)","id":"Proto-Austronesia *CaliS (tali, tady, saris)","hi":"आदि-ऑस्ट्रोनेशियाई *CaliS (tali, tady, saris)","de":"uraustronesisch *CaliS (tali, tady, saris)","fr":"le proto-austronésien *CaliS (tali, tady, saris)","it":"il protoaustronesiano *CaliS (tali, tady, saris)","es":"el protoaustronesio *CaliS (tali, tady, saris)","pt":"o proto-austronésio *CaliS (tali, tady, saris)","ru":"праавстронезийское *CaliS (tali, tady, saris)","uk":"праавстронезійське *CaliS (tali, tady, saris)","ar":"الأسترونيزية الأم *CaliS (tali، tady، saris)","he":"הפרוטו-אוסטרונזית *CaliS (tali, tady, saris)","sw":"Kiaustronesia asilia *CaliS (tali, tady, saris)"},
    lubid: {"color":"#0f766e","emoji":"🛥️","en":"Proto-Philippine *lúbid (lubid, ovid)","ja":"フィリピン祖語 *lúbid (lubid, ovid)","ko":"필리핀 조어 *lúbid (lubid, ovid)","zh":"原始菲律宾语 *lúbid (lubid, ovid)","yue":"原始菲律賓語 *lúbid (lubid, ovid)","vi":"tiếng Philippines nguyên thủy *lúbid (lubid, ovid)","th":"ภาษาฟิลิปปินดั้งเดิม *lúbid (lubid, ovid)","id":"Proto-Filipina *lúbid (lubid, ovid)","hi":"आदि-फ़िलिपीनी *lúbid (lubid, ovid)","de":"urphilippinisch *lúbid (lubid, ovid)","fr":"le proto-philippin *lúbid (lubid, ovid)","it":"il protofilippino *lúbid (lubid, ovid)","es":"el protofilipino *lúbid (lubid, ovid)","pt":"o proto-filipino *lúbid (lubid, ovid)","ru":"прафилиппинское *lúbid (lubid, ovid)","uk":"прафіліппінське *lúbid (lubid, ovid)","ar":"الفلبينية الأم *lúbid (lubid، ovid)","he":"הפרוטו-פיליפינית *lúbid (lubid, ovid)","sw":"Kifilipino asilia *lúbid (lubid, ovid)"},
    taura: {"color":"#c026d3","emoji":"🌊","en":"Proto-Polynesian *taura (taura, kaula, toua)","ja":"ポリネシア祖語 *taura (taura, kaula, toua)","ko":"폴리네시아 조어 *taura (taura, kaula, toua)","zh":"原始波利尼西亚语 *taura (taura, kaula, toua)","yue":"原始波利尼西亞語 *taura (taura, kaula, toua)","vi":"tiếng Polynesia nguyên thủy *taura (taura, kaula, toua)","th":"ภาษาพอลินีเชียนดั้งเดิม *taura (taura, kaula, toua)","id":"Proto-Polinesia *taura (taura, kaula, toua)","hi":"आदि-पॉलिनेशियाई *taura (taura, kaula, toua)","de":"urpolynesisch *taura (taura, kaula, toua)","fr":"le proto-polynésien *taura (taura, kaula, toua)","it":"il protopolinesiano *taura (taura, kaula, toua)","es":"el protopolinesio *taura (taura, kaula, toua)","pt":"o proto-polinésio *taura (taura, kaula, toua)","ru":"праполинезийское *taura (taura, kaula, toua)","uk":"праполінезійське *taura (taura, kaula, toua)","ar":"البولينيزية الأم *taura (taura، kaula، toua)","he":"הפרוטו-פולינזית *taura (taura, kaula, toua)","sw":"Kipolinesia asilia *taura (taura, kaula, toua)"},
    cuak: {"color":"#a16207","emoji":"🐘","en":"Proto-Tai *ɟɤːkᴰ (เชือก, ເຊືອກ, cag)","ja":"タイ祖語 *ɟɤːkᴰ (เชือก, ເຊືອກ, cag)","ko":"타이 조어 *ɟɤːkᴰ (เชือก, ເຊືອກ, cag)","zh":"原始台语 *ɟɤːkᴰ (เชือก, ເຊືອກ, cag)","yue":"原始台語 *ɟɤːkᴰ (เชือก, ເຊືອກ, cag)","vi":"tiếng Thái nguyên thủy *ɟɤːkᴰ (เชือก, ເຊືອກ, cag)","th":"ภาษาไทดั้งเดิม *ɟɤːkᴰ (เชือก, ເຊືອກ, cag)","id":"Proto-Tai *ɟɤːkᴰ (เชือก, ເຊືອກ, cag)","hi":"आदि-ताई *ɟɤːkᴰ (เชือก, ເຊືອກ, cag)","de":"urtai *ɟɤːkᴰ (เชือก, ເຊືອກ, cag)","fr":"le proto-taï *ɟɤːkᴰ (เชือก, ເຊືອກ, cag)","it":"il prototai *ɟɤːkᴰ (เชือก, ເຊືອກ, cag)","es":"el prototai *ɟɤːkᴰ (เชือก, ເຊືອກ, cag)","pt":"o proto-tai *ɟɤːkᴰ (เชือก, ເຊືອກ, cag)","ru":"пратайское *ɟɤːkᴰ (เชือก, ເຊືອກ, cag)","uk":"пратайське *ɟɤːkᴰ (เชือก, ເຊືອກ, cag)","ar":"التاي الأم *ɟɤːkᴰ (เชือก، ເຊືອກ، cag)","he":"הפרוטו-טאית *ɟɤːkᴰ (เชือก, ເຊືອກ, cag)","sw":"Kitai asilia *ɟɤːkᴰ (เชือก, ເຊືອກ, cag)"},
    thagpa: {"color":"#f59e0b","emoji":"🏵️","en":"Tibetan ཐག་པ (ཐག་པ, ཐག་པ་)","ja":"チベット語 ཐག་པ (ཐག་པ, ཐག་པ་)","ko":"티베트어 ཐག་པ (ཐག་པ, ཐག་པ་)","zh":"藏语 ཐག་པ (ཐག་པ, ཐག་པ་)","yue":"藏語 ཐག་པ (ཐག་པ, ཐག་པ་)","vi":"tiếng Tạng ཐག་པ (ཐག་པ, ཐག་པ་)","th":"ภาษาทิเบต ཐག་པ (ཐག་པ, ཐག་པ་)","id":"bahasa Tibet ཐག་པ (ཐག་པ, ཐག་པ་)","hi":"तिब्बती ཐག་པ (ཐག་པ, ཐག་པ་)","de":"tibetisch ཐག་པ (ཐག་པ, ཐག་པ་)","fr":"le tibétain ཐག་པ (ཐག་པ, ཐག་པ་)","it":"il tibetano ཐག་པ (ཐག་པ, ཐག་པ་)","es":"el tibetano ཐག་པ (ཐག་པ, ཐག་པ་)","pt":"o tibetano ཐག་པ (ཐག་པ, ཐག་པ་)","ru":"тибетское ཐག་པ (ཐག་པ, ཐག་པ་)","uk":"тибетське ཐག་པ (ཐག་པ, ཐག་པ་)","ar":"التبتية ཐག་པ (ཐག་པ، ཐག་པ་)","he":"הטיבטית ཐག་པ (ཐག་པ, ཐག་པ་)","sw":"Kitibeti ཐག་པ (ཐག་པ, ཐག་པ་)"},
    day: {"color":"#16a34a","emoji":"🎋","en":"Vietnamese dây (dây, 𦀊)","ja":"ベトナム語 dây (dây, 𦀊)","ko":"베트남어 dây (dây, 𦀊)","zh":"越南语 dây (dây, 𦀊)","yue":"越南語 dây (dây, 𦀊)","vi":"tiếng Việt dây (dây, 𦀊)","th":"ภาษาเวียดนาม dây (dây, 𦀊)","id":"Vietnam dây (dây, 𦀊)","hi":"वियतनामी dây (dây, 𦀊)","de":"vietnamesisch dây (dây, 𦀊)","fr":"le vietnamien dây (dây, 𦀊)","it":"il vietnamita dây (dây, 𦀊)","es":"el vietnamita dây (dây, 𦀊)","pt":"o vietnamita dây (dây, 𦀊)","ru":"вьетнамское dây (dây, 𦀊)","uk":"в’єтнамське dây (dây, 𦀊)","ar":"الفيتنامية dây (dây، 𦀊)","he":"הווייטנאמית dây (dây, 𦀊)","sw":"Kivietnamu dây (dây, 𦀊)"},
    sheng: {"color":"#b91c1c","emoji":"🏮","en":"Old Chinese 繩 (繩, 绳子, 绳)","ja":"上古中国語 繩 (繩, 绳子, 绳)","ko":"상고 중국어 繩 (繩, 绳子, 绳)","zh":"上古汉语 繩 (繩, 绳子, 绳)","yue":"上古漢語 繩 (繩, 绳子, 绳)","vi":"tiếng Hán thượng cổ 繩 (繩, 绳子, 绳)","th":"ภาษาจีนเก่า 繩 (繩, 绳子, 绳)","id":"Tionghoa Kuno 繩 (繩, 绳子, 绳)","hi":"प्राचीन चीनी 繩 (繩, 绳子, 绳)","de":"altchinesisch 繩 (繩, 绳子, 绳)","fr":"le chinois archaïque 繩 (繩, 绳子, 绳)","it":"il cinese antico 繩 (繩, 绳子, 绳)","es":"el chino antiguo 繩 (繩, 绳子, 绳)","pt":"o chinês antigo 繩 (繩, 绳子, 绳)","ru":"древнекитайское 繩 (繩, 绳子, 绳)","uk":"давньокитайське 繩 (繩, 绳子, 绳)","ar":"الصينية القديمة 繩 (繩، 绳子، 绳)","he":"הסינית העתיקה 繩 (繩, 绳子, 绳)","sw":"Kichina cha kale 繩 (繩, 绳子, 绳)"},
    suo: {"color":"#7c2d12","emoji":"🏮","en":"Old Chinese 索 (索, 索仔, 索子)","ja":"上古中国語 索 (索, 索仔, 索子)","ko":"상고 중국어 索 (索, 索仔, 索子)","zh":"上古汉语 索 (索, 索仔, 索子)","yue":"上古漢語 索 (索, 索仔, 索子)","vi":"tiếng Hán thượng cổ 索 (索, 索仔, 索子)","th":"ภาษาจีนเก่า 索 (索, 索仔, 索子)","id":"Tionghoa Kuno 索 (索, 索仔, 索子)","hi":"प्राचीन चीनी 索 (索, 索仔, 索子)","de":"altchinesisch 索 (索, 索仔, 索子)","fr":"le chinois archaïque 索 (索, 索仔, 索子)","it":"il cinese antico 索 (索, 索仔, 索子)","es":"el chino antiguo 索 (索, 索仔, 索子)","pt":"o chinês antigo 索 (索, 索仔, 索子)","ru":"древнекитайское 索 (索, 索仔, 索子)","uk":"давньокитайське 索 (索, 索仔, 索子)","ar":"الصينية القديمة 索 (索، 索仔، 索子)","he":"הסינית העתיקה 索 (索, 索仔, 索子)","sw":"Kichina cha kale 索 (索, 索仔, 索子)"},
    napa: {"color":"#9333ea","emoji":"🌸","en":"Proto-Japonic *napa (縄 / 綱, 縄, 奈波)","ja":"日琉祖語 *napa (縄 / 綱, 縄, 奈波)","ko":"일본류큐 조어 *napa (縄 / 綱, 縄, 奈波)","zh":"原始日本语 *napa (縄 / 綱, 縄, 奈波)","yue":"原始日本語 *napa (縄 / 綱, 縄, 奈波)","vi":"tiếng Nhật nguyên thủy *napa (縄 / 綱, 縄, 奈波)","th":"ภาษาญี่ปุ่นดั้งเดิม *napa (縄 / 綱, 縄, 奈波)","id":"Proto-Japonik *napa (縄 / 綱, 縄, 奈波)","hi":"आदि-जापानी *napa (縄 / 綱, 縄, 奈波)","de":"urjaponisch *napa (縄 / 綱, 縄, 奈波)","fr":"le proto-japonique *napa (縄 / 綱, 縄, 奈波)","it":"il protogiapponico *napa (縄 / 綱, 縄, 奈波)","es":"el protojapónico *napa (縄 / 綱, 縄, 奈波)","pt":"o protojapônico *napa (縄 / 綱, 縄, 奈波)","ru":"праяпонское *napa (縄 / 綱, 縄, 奈波)","uk":"праяпонське *napa (縄 / 綱, 縄, 奈波)","ar":"اليابانية الأم *napa (縄 / 綱، 縄، 奈波)","he":"הפרוטו-יפונית *napa (縄 / 綱, 縄, 奈波)","sw":"Kijapani asilia *napa (縄 / 綱, 縄, 奈波)"},
    mecatl: {"color":"#1e3a8a","emoji":"🌵","en":"Classical Nahuatl mecatl (mecatl, mekatl, mekat)","ja":"古典ナワトル語 mecatl (mecatl, mekatl, mekat)","ko":"고전 나와틀어 mecatl (mecatl, mekatl, mekat)","zh":"古典纳瓦特尔语 mecatl (mecatl, mekatl, mekat)","yue":"古典納瓦特爾語 mecatl (mecatl, mekatl, mekat)","vi":"tiếng Nahuatl cổ điển mecatl (mecatl, mekatl, mekat)","th":"ภาษานาวัตล์คลาสสิก mecatl (mecatl, mekatl, mekat)","id":"bahasa Nahuatl Klasik mecatl (mecatl, mekatl, mekat)","hi":"शास्त्रीय नाहुआत्ल mecatl (mecatl, mekatl, mekat)","de":"klassisch-nahuatl mecatl (mecatl, mekatl, mekat)","fr":"le nahuatl classique mecatl (mecatl, mekatl, mekat)","it":"il nahuatl classico mecatl (mecatl, mekatl, mekat)","es":"el náhuatl clásico mecatl (mecatl, mekatl, mekat)","pt":"o náuatle clássico mecatl (mecatl, mekatl, mekat)","ru":"классическое науатль mecatl (mecatl, mekatl, mekat)","uk":"класичне науатль mecatl (mecatl, mekatl, mekat)","ar":"الناواتلية الكلاسيكية mecatl (mecatl، mekatl، mekat)","he":"הנאוואטל הקלאסית mecatl (mecatl, mekatl, mekat)","sw":"Kinahuatl cha kale mecatl (mecatl, mekatl, mekat)"},
    rasmi: {"color":"#ea580c","emoji":"🪷","en":"Sanskrit रश्मि raśmí (रस्सी, ਰੱਸੀ, رسی)","ja":"サンスクリット रश्मि raśmí (रस्सी, ਰੱਸੀ, رسی)","ko":"산스크리트어 रश्मि raśmí (रस्सी, ਰੱਸੀ, رسی)","zh":"梵语 रश्मि raśmí (रस्सी, ਰੱਸੀ, رسی)","yue":"梵語 रश्मि raśmí (रस्सी, ਰੱਸੀ, رسی)","vi":"tiếng Phạn रश्मि raśmí (रस्सी, ਰੱਸੀ, رسی)","th":"ภาษาสันสกฤต रश्मि raśmí (रस्सी, ਰੱਸੀ, رسی)","id":"Sanskerta रश्मि raśmí (रस्सी, ਰੱਸੀ, رسی)","hi":"संस्कृत रश्मि raśmí (रस्सी, ਰੱਸੀ, رسی)","de":"sanskritisch रश्मि raśmí (रस्सी, ਰੱਸੀ, رسی)","fr":"le sanskrit रश्मि raśmí (रस्सी, ਰੱਸੀ, رسی)","it":"il sanscrito रश्मि raśmí (रस्सी, ਰੱਸੀ, رسی)","es":"el sánscrito रश्मि raśmí (रस्सी, ਰੱਸੀ, رسی)","pt":"o sânscrito रश्मि raśmí (रस्सी, ਰੱਸੀ, رسی)","ru":"санскритское रश्मि raśmí (रस्सी, ਰੱਸੀ, رسی)","uk":"санскритське रश्मि raśmí (रस्सी, ਰੱਸੀ, رسی)","ar":"السنسكريتية रश्मि raśmí (रस्सी، ਰੱਸੀ، رسی)","he":"הסנסקריט रश्मि raśmí (रस्सी, ਰੱਸੀ, رسی)","sw":"Kisanskriti रश्मि raśmí (रस्सी, ਰੱਸੀ, رسی)"},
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
    hch: ["kaunári", "kaunaɾi"],  // lexibank utoaztecan (Huichol) kaunári 'rope'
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
    mn_cn: ["ᠣᠯᠤᠰᠤ", "olusu"],  // Wiktionary олс (Mongolian), Mongolian-script spelling ᠣᠯᠤᠰᠤ; IPA reads the script, as this row does.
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
    sr: ["уже / конопац", "ûʒe / kǒnopats"],  // Wiktionary Serbo-Croatian uže/уже (rope, cord) /ûʒe/; Second word конопац: en.wiktionary 'конопац' (Serbo-Croatian, sh-IPA ко̀нопац): rope, cord
    srm: ["tatái", "tatái"],  // WOLD Saramaccan 'tatái' [t a t á i] 'the rope'. Row writes surface = IPA
    ssf: ["qlhiw", "qɬiw"],  // ABVD Thao B96 (#241) qlhiw 'rope'
    ssw: ["intsambo", "intsambo"],  // Wiktionary entry intsambo (Swazi; rope, string) via kaikki.org Swazi dump
    stq: ["Roop", "roːp"],  // Wiktionary Saterland Frisian 'Roop' /ˈroːp/ 'rope, cord'; Wiktionary 'rope' translations
    su: ["tali", "tali"],  // Wiktionary entry tali 'rope'; ABVD (#284); DiACL tali
    sv: ["rep", "reːp"],  // Wiktionary Swedish 'rep' /ˈreːp/ 'rope'; Swedish Swadesh list rope = rep; Wiktionary 'rope' translations; IDS rep first
    sw: ["kamba", "ˈkamba"],  // en.Wiktionary Swahili entry "kamba" (Etym. 1: rope, cord, string) + WOLD/johanssonsoundsymbolic ROPE kamba
    swi: ["laak7", "laːk˧˥"],  // ABVD (lexibank/abvd) Sui laak7 (rope); IDS Sui la:k.7 (rope, cord). Tone 7 = ˥˥ as the row's n̥ak7.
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
    ceb: ["lubid", "ˈlubid"],  // en.wiktionary Cebuano lubid "rope" (< Proto-Philippine *lúbid); rope translations lubid; ABVD Cebuano (#153) písi "rope" (string, not taken)
    pl: ["lina", "ˈlina"],  // en.Wiktionary 'rope' translations (thick, strong string: lina, sznur) + Polish entry lina /ˈli.na/ 'line, rope, cord', borrowed from Middle High German līne
    uk: ["мотузка", "moˈtuzkɐ"],  // en.Wiktionary 'rope' translations (вірьовка, мотузка, шворка, верве́чка) + Ukrainian entry мотузка [moˈtuzkɐ] 'rope', from Proto-Slavic *motovǫzъ; chosen over вірьовка, which Wiktionary marks as borrowed from Russian верёвка
    cs: ["lano / provaz", "ˈlano / ˈprovas"],  // en.Wiktionary 'rope' translations (thick, strong string: lano) + Czech entry lano [ˈlano] 'rope, cable', from Middle High German lanne; provaz [ˈprovas] 'rope, cord' is the thinner cord; Second word provaz: English Wiktionary 'provaz' and 'lano' (Czech); wordfreq Czech
    sk: ["lano", "ˈlanɔ"],  // en.Wiktionary 'rope' translations (thick, strong string: lano) + Slovak entry lano /ˈɫanɔ/ 'rope, cable', from Middle High German lanne; l as in the row's popol
    da: ["tov", "tˢɒw"],  // en.Wiktionary 'rope' translations (tov, reb) + Danish entry tov /tɔv/ [tˢɒw] 'rope', from Old Norse tog, taug (Proto-Germanic *taugō); reb has no Danish entry to give its pronunciation
    no: ["tau", "tæʉ̯"],  // en.Wiktionary 'rope' translations (Bokmål tau, rep, reip) + Bokmål entry tau /tæʉ̯/ 'a rope', from Danish toug, Old Norse tog; rep has no pronunciation in its entry
    mn: ["олс", "ɔɮs"],  // en.Wiktionary Mongolian олс 'hemp, rope, chain' (script ᠣᠯᠤᠰᠤ as mn_cn row); en.Wiktionary rope translations (Mongolian олс); IPA from spelling, row style (халуун xaɮʊːŋ)
    ug: ["ئارقان", "ɑrˈqɑn"],  // en.Wiktionary Uyghur ئارقان 'lasso, rope' /ʔɑrqɑn/; en.Wiktionary rope translations (ئارقان, ئارغامچا)
    ku: ["ben", "bɛn"],  // en.Wiktionary Northern Kurdish ben 'string, rope'; en.Wiktionary rope translations (Northern Kurdish ben, benik); IPA per row
    az: ["kəndir", "cænˈdiɾ"],  // en.Wiktionary Azerbaijani kəndir 'rope, cord, string'; en.Wiktionary rope translations (kəndir); Savelyev Turkic (lexibank) 'rope' ip, kändir; IPA from spelling, row style (yemək jeˈmæc)
    tk: ["ýüp", "jyp"],  // en.Wiktionary rope translations (Turkmen: tanap, ýüp); Savelyev Turkic (lexibank) Turkmen 'rope' yüp [jyp]; Robbeets Altaic (lexibank) yüp
    tt: ["бау", "baw"],  // en.Wiktionary Tatar бау 'rope, line' (< Proto-Turkic *bā- 'to bind'); Savelyev Turkic (lexibank) Tatar 'rope' baw
    uz: ["arqon", "arˈqɒn"],  // en.Wiktionary rope translations (Uzbek: arqon, argʻamchi); Savelyev Turkic (lexibank) Uzbek 'rope' arḳɔn; Robbeets Altaic (lexibank) arḳɔn; IPA row style
    es_mx: ["mecate / cuerda", "meˈkate / ˈkweɾða"],  // en.Wiktionary mecate 'rope, cord' (tagged Central America, Mexico, Philippines, Venezuela) /meˈkate/, borrowed from Nahuatl mecatl; Diccionario de americanismos mecate I.1 'soga o cuerda hecha de fibra natural' (Mx, Gu, Ve and others); cuerda is the pan-Hispanic word (en.Wiktionary cuerda /ˈkweɾda/, IDS cuerda)
    es_ve: ["mecate / cuerda", "meˈkate / ˈkweɾða"],  // en.Wiktionary mecate 'rope, cord' (tagged Central America, Mexico, Philippines, Venezuela) /meˈkate/, borrowed from Nahuatl mecatl; Diccionario de americanismos mecate I.1 'soga o cuerda hecha de fibra natural' (Mx, Gu, Ve and others); cuerda is the pan-Hispanic word (en.Wiktionary cuerda /ˈkweɾda/, IDS cuerda)
    es_gt: ["mecate / cuerda", "meˈkate / ˈkweɾða"],  // en.Wiktionary mecate 'rope, cord' (tagged Central America, Mexico, Philippines, Venezuela) /meˈkate/, borrowed from Nahuatl mecatl; Diccionario de americanismos mecate I.1 'soga o cuerda hecha de fibra natural' (Mx, Gu, Ve and others); cuerda is the pan-Hispanic word (en.Wiktionary cuerda /ˈkweɾda/, IDS cuerda)
    ht: ["kòd", "kɔd"],  // English Haitian-Creole Science Dictionary (Educa Vision, 1996; archive.org kreyol-science) 'rope: kòd' (My First English-Haitian Creole Illustrated Dictionary (Educa Vision, 2017; archive.org 1st-diksyone) prints kod); Haitian Wikipedia article Kòd (= en Rope); from French corde; IPA from the phonemic spelling
    kn: ["ಹಗ್ಗ", "haɡːa"],  // Wiktionary rope trans ಹಗ್ಗ; Kittel ಹಗ್ಗ 2 'a rope' (Tbh. of pragraha)
    ml: ["കയർ", "kajaɾ"],  // Wiktionary കയർ 'coir; thick rope' /kɐjɐr/ (compare Tamil கயிறு)
    mr: ["दोरी", "doɾiː"],  // Wiktionary rope trans दोरी; Berntsen दोरी 'rope, clothesline'; Molesworth दोरी 'A string, cord, or small rope'
    gu: ["દોરડું", "doɾɖũ"],  // Wiktionary rope trans દોરડું; GujaratiLexicon rope: 'રાંઢું, દોરડું …'. IPA from spelling
    mga: ["tét", "tʲeːd"],  // English Wiktionary, Old Irish tét (Milan glosses attest gen. pl. tétae) "tét m — cord; rope; string. IPA /ˈt̠ʲeːd̪/" https://en.wiktionary.org/wiki/t%C3%A9t; IPA: Wiktionary /ˈt̠ʲeːd̪/, written the row's simpler way (dét → dʲeːd, no stress mark on monosyllables)
    he_mis: ["חבל", "ˈħevel"],  // Jastrow (Sefaria lexicon), s.v. חֶבֶל "חֶבֶל — rope, a measure of dimensions, rope's length. … Erub. V, 4 אין מודדין אלא בח׳ … B. Bath. VII, 2" https://www.sefaria.org/Jastrow; IPA: Jastrow's pointing (segolate ḥével), with the row's ħ for ח (חמה ħamːa) and v for spirant bet (כוכב koˈxav)
    kaw: ["ꦠꦭꦶ", "tali"],  // Zoetmulder, Old Javanese–English Dictionary (SEAlang OJED), entry tali 1909:6; also English Wiktionary kaw tali (< PMP *talih) "tali 1909:6 — rope, cord, string; bond, tie … tatali, tali-tali 1909:6.10 rope, band, girdle" http://sealang.net/ojed/; IPA: regular romanization to IPA; Javanese script by the row's convention (ꦮꦫꦶꦃ warih)
    vi_han: ["繩", "tʰaŋ˨˩"],  // English Wiktionary 繩, Vietnamese Hán-Nôm readings (vi-readings: thừng, thằng, xằng); 繩 'string; rope' "Vietnamese readings: thừng, thằng, xằng; Chinese definition: string; rope" https://en.wiktionary.org/wiki/%E7%B9%A9; IPA: Sino-Vietnamese reading thằng (huyền tone ˨˩, as in the row's 虹 hồng hoŋ͡m˨˩); th → tʰ as in 水 tʰwi
    orv: ["ужь", "ˈuʒĭ"],  // en.wiktionary Old East Slavic ѫжь (alternative form ужь), from Proto-Slavic *ǫžь 'rope' "===Alternative forms=== * {{alter|orv|ужь}} ... ====Noun==== # rope"; IPA: Wiktionary gives /ˈõʑɪ/ ~ /ˈuʑɪ/; written in the row's yer style, like мужь /ˈmuʒĭ/. The East Slavic spelling ужь was used rather than the OCS-style ѫжь
    sl: ["vrv", "ʋərʋ"],  // SSKJ², fran.si "vŕv -í ž (ȓ) izdelek iz spletenih ali sesukanih rastlinskih vlaken, žic za povezovanje, privezovanje: vrv se je pretrgala ... dolga, močna vrv" https://fran.si/iskanje?View=1&Query=vrv; IPA: SSKJ ŕ/ȓ = long stressed syllabic r, read [əːr]; final v written ʋ as the row does (dolg /dɔːʋk/) [verifier: SSKJ² has 'vŕv -í ž (ȓ) izdelek iz spletenih ali sesukanih rastlinskih vlaken ... dolga, močna vrv', so the word is right. The IPA drops the length mark to matc]
    ga: ["téad", "tʲeːd̪ˠ"],  // Ó Dónaill, Foclóir Gaeilge–Béarla (teanglann.ie); Wiktionary téad "téad, f. (gs. téide, npl. ~a, gpl. ~). 1. Rope. ~ a theannadh, a scaoileadh, to tighten, loosen, let out, a rope. Wiktionary: /tʲeːd̪ˠ/ (Connacht, Ulster)" https://www.teanglann.ie/en/fgb/t%C3%A9ad; IPA: Wiktionary Connacht/Ulster pronunciation, matching the row's IPA style
    lv: ["virve", "ˈvirvɛ"],  // Tēzaurs.lv (from LLVV) "virve sieviešu dzimtes 5. deklinācijas lietvārds ... Samērā resns, parasti tekstilšķiedru, auklu, savijums. Virves vilkšana. Avoti: LLVV" https://tezaurs.lv/virve; IPA: regular Latvian spelling, initial stress; final e written ɛ as the row does (māte /ˈmaːtɛ/)
    nn: ["tau", "tœʊ"],  // Nynorskordboka (ordbokene.no, article 77764) "tau n (tauet, tau, taua) — 'reip som er tjukkare enn line og snor, men tynnare …' (norr. tog)" https://ord.uib.no/nn/article/77764.json; IPA: regular Norwegian spelling: au = /æʉ/ [verifier: The article confirms tau, n (tauet, tau, taua), and the Wiktionary 'rope' table lists nn tau first. The row writes au as œʊ (aust /œʊst/), not æʉ, so the IPA is]
    fo: ["reip", "ɹaiːp"],  // English Wiktionary reip (Faroese); Faroese in the 'rope' translation table (reip, tog) "reip (Faroese) noun: rope" https://en.wiktionary.org/wiki/reip; IPA: regular Faroese spelling: ei = /ai/, long before a single consonant; r written ɹ as the row does (eldur /ˈɛltʊɹ/)
    ast: ["soga", "ˈsoɣa"],  // English Wiktionary soga (Asturian); Asturian in the 'rope' translation table (cuerda, soga) "soga (Asturian) noun: rope. IPA /ˈsoɣa/ [ˈso.ɣa]" https://en.wiktionary.org/wiki/soga; IPA: Wiktionary IPA, same style as the row (ˈaɣwa)
    fur: ["cuarde", "ˈkwarde"],  // English Wiktionary cuarde (Friulian); Friulian in the 'rope' translation table "cuarde (Friulian) noun: rope" https://en.wiktionary.org/wiki/cuarde; IPA: regular Friulian spelling (cu = /kw/, penultimate stress, final e = /e/), as in the row's ˈaɡe
    oc: ["còrda", "ˈkɔɾdɔ"],  // English Wiktionary 'rope' translation table (Occitan còrda) "rope — thick, strong string: Occitan: còrda" https://en.wiktionary.org/wiki/rope; IPA: regular Occitan spelling: ò = /ɔ/, unstressed final -a = /ɔ/ as in the row (aiga /ˈajɡɔ/) [verifier: The table lists còrda with a linked entry (t+). The row writes r before a consonant as ɾ (arbre /ˈaɾbɾe/, ors /uɾs/), so ˈkɔrdɔ becomes ˈkɔɾdɔ.]
    wa: ["coide", "kwat"],  // English Wiktionary coide (Walloon) "coide (Walloon) noun: rope. IPA /kwat/" https://en.wiktionary.org/wiki/coide; IPA: Wiktionary IPA
    cv: ["вӗрен", "ʋɘren"],  // English Wiktionary вӗрен (Chuvash) "вӗрен (Chuvash) noun: rope" IPA: regular Chuvash spelling in the row's style: в = ʋ (вӑрӑм /ʋərəm/), ӗ = ɘ (ӗҫ /ɘɕ/)
    es_cr: ["mecate", "meˈkate"],  // English Wiktionary mecate (Spanish), with a Central America label "mecate m. (Central America, Mexico, Philippines, Venezuela) rope, cord. Borrowed from a Nahuan language; cf. Classical Nahuatl mecatl. IPA /meˈkate/" https://en.wiktionary.org/wiki/mecate; IPA: Wiktionary IPA. Note: the variety label is 'Central America' (I could not open DLE: it is behind Cloudflare)
    es_hn: ["mecate", "meˈkate"],  // English Wiktionary mecate (Spanish), with a Central America label "mecate m. (Central America, Mexico, Philippines, Venezuela) rope, cord. IPA /meˈkate/" https://en.wiktionary.org/wiki/mecate; IPA: Wiktionary IPA; the regional label covers Honduras
    es_ni: ["mecate", "meˈkate"],  // English Wiktionary mecate (Spanish), with a Central America label "mecate m. (Central America, Mexico, Philippines, Venezuela) rope, cord. IPA /meˈkate/" https://en.wiktionary.org/wiki/mecate; IPA: Wiktionary IPA; the regional label covers Nicaragua
    es_sv: ["mecate", "meˈkate"],  // English Wiktionary mecate (Spanish), with a Central America label "mecate m. (Central America, Mexico, Philippines, Venezuela) rope, cord. IPA /meˈkate/" https://en.wiktionary.org/wiki/mecate; IPA: Wiktionary IPA; the regional label covers El Salvador
    zh_wenyan_edu: ["繩", "sɪŋ˨˩"],  // 粵語審音配詞字庫 (CUHK); usage in 周易·繫辭下 「上古結繩而治」 "繩 s ing 4 ... 繩索, 準繩 ... 英譯: rope, string, cord; 《易·繫辭下》「上古結繩而治」" https://humanum.arts.cuhk.edu.hk/Lexis/lexi-can/search.php?q=%C3%B7; IPA: jyutping sing4 written in the row's style (星 sɪŋ˥; tone 4 ˨˩ as in 雲 wɐn˨˩)
    bzg: ["arat", "arat"],  // Happart's Favorlang Vocabulary (Medhurst tr.) in Campbell 1896, s.v. arat; also under taggargar ('fr. takkar and arrat, a rope') "arat, tow, lint, a rope, a cord (lighted for matchlock ; hence a match)." https://archive.org/download/cu31924026424675/cu31924026424675_djvu.txt; IPA: Letters read as written, as elsewhere in the row. The source also spells it arrat, but arat is the headword. Caution: the entry's first senses are tow/lint, but 'a rope, a cord' is glossed directly.
    ar_jo: ["حبل", "ˈħabil"],  // en.wiktionary Module:Swadesh/data/ajp item 61 "m[61] حبل tr ḥabil ipa /ˈħa.bil/"; IPA: Swadesh list IPA
    ar_ps: ["حبل", "ˈħabil"],  // en.wiktionary Module:Swadesh/data/ajp item 61 "m[61] حبل tr ḥabil ipa /ˈħa.bil/"; IPA: Swadesh list IPA
    ar_lev: ["حبل", "ˈħabil"],  // en.wiktionary Module:Swadesh/data/ajp item 61 "m[61] حبل tr ḥabil ipa /ˈħa.bil/"; IPA: Swadesh list IPA
    ar_ma: ["حبل", "ħbal"],  // en.wiktionary Module:Swadesh/data/ary item 61 "m[61] قنبة qannba /qan.nba/; حبل ḥbal /ħbal/; كوردة kūrda /kuːr.da/"; IPA: Swadesh list IPA (the list also gives قنبة and كوردة)
    la_late: ["funis", "ˈfunes"],  // en.wiktionary funis (Latin) "la-IPA fūnis; # rope, cord, line"; IPA: Row convention ĭ→e as canis ˈkanes
    sga: ["tét", "tʲeːd"],  // en.wiktionary tét (Old Irish, Etymology 1; cf. eDIL tét) "sga-noun m # cord # rope # string"; IPA: Old Irish orthography: postvocalic t = /d/, é = /eː/, t before e palatal
    cu: ["ѫже", "ɔ̃ʒe"],  // en.wiktionary ѫже (Old Church Slavonic) + en rope translations (OCS ѫже) "cu-noun n # rope # handcuff, fetter"; IPA: OCS orthography: ѫ = nasal back vowel ǫ, ж = ʒ
    pi_edu: ["rajju", "radʒːu"],  // en.wiktionary rajju (Pali) "pi-noun f # rope; cord; line"; IPA: Pali orthography; geminate as ː like row's aggi aɡːi
    fa_clas: ["رسن", "rasan"],  // en.wiktionary رسن (Persian; Bayhaqi quote; R:fa:Steingass) "رسن: fa-IPA ra`san # (archaic) rope, string, cord; طناب: fa-IPA ta`nāb # rope"; IPA: Wiktionary fa-IPA (classical values, as row's آب aːb) [verifier: رسن rasan is confirmed as the classical word: an 11th-century Bayhaqi quote, from Middle Persian rasan, Steingass. The Wiktionary entry for طناب says it is an A]
    mfe: ["lakord", "lakɔʁd"],  // en.wiktionary lakord (Mauritian Creole) "# rope, string"; IPA: Phonemic Kreol orthography [verifier: Word confirmed: en.wiktionary lakord (Mauritian Creole) # rope, string (Baker 1987, Carpooran 2011). The row writes r as ʁ (drwat dʁwat, bwar bwaʁ), so the IPA ]
    ie: ["corde", "ˈkorde"],  // Haas English–Occidental dictionary (ie.wiktionary appendix r) "ROPE -- n. corde, fune." https://ie.wiktionary.org/wiki/Apéndice:anglés-interlingue_r; IPA: Orthography rule: c before o = k; stress on the vowel before the last consonant (cf. monte /ˈmonte/)
    el_kath: ["σχοινίον", "sçiˈnion"],  // Greek Wiktionary σχοινίον (grc) and σχοινί "σχοινί < μεσαιωνική σχοινί(ον) < αρχαία σχοινίον; ΔΦΑ sçiˈni" https://el.wiktionary.org/wiki/σχοινί; IPA: Learned -ίον form with the modern reading of σχοινί /sçiˈni/, like the row's δένδρον and ᾠόν
    it_dan: ["corda", "ˈkɔrda"],  // Dante, Inferno XVI 106 (it.wikisource) "Io avea una corda intorno cinta" https://it.wikisource.org/wiki/Divina_Commedia/Inferno/Canto_XVI; IPA: Regular Tuscan reading; the modern it row gives corda /ˈkɔrda/
    ja_kanbun: ["綱", "tsɯna"],  // 学研全訳古語辞典 (Weblio古語辞典) 綱 "つな【綱】名詞 ① つな。縄の太いもの。" https://kobun.weblio.jp/content/綱; IPA: Kana reading つな in the row's IPA (tsɯ)
    pi: ["रज्जु", "radʒːu"],  // PTS Pali–English Dictionary p. 562 "Rajju (f.) [Vedic rajju, cp. Lat. restis rope] a cord, line, rope S ii. 128; Vin ii. 120" https://dsal.uchicago.edu/cgi-bin/app/pali_query.py?qs=rajju; IPA: Regular Pali romanization to IPA with the row's gemination style (aɡːi, asːu)
    fr_class: ["corde", "kɔrd"],  // Dictionnaire de l'Académie française, 1re éd. (1694), via ARTFL/DVLF; also Nicot, Thresor (1606) "CORDE. s. f. Tortis ordinairement de chanvre. On en fait aussi de cotton, de laine, de soye ... Grosse corde. petite corde." https://dvlf.uchicago.edu/mot/corde; IPA: row-regular classical French (row vert vɛrt, mère mɛːr: final e mute)
    h_vedic: ["रज्जुः", "rɐ́dʑdʑuɦ"],  // Monier-Williams, Sanskrit-English Dictionary (Cologne), s.v. rajju, p. 861 "rájju f. ... a rope, cord, string, line, RV. &c. &c." https://www.sanskrit-lexicon.uni-koeln.de/scans/MWScan/2020/web/webtc/indexcaller.php; IPA: MW accented form rájju; nominative with visarga as row अग्निः /ɐɡníɦ
    pal: ["𐭫𐭮𐭭", "rasan"],  // ru.wiktionary (Pahlavi entries, wiktextract dump): rasan 'верёвка'; MacKenzie CPD spelling lsn "rasan — верёвка (noun)" https://ru.wiktionary.org/wiki/rasan; IPA: Pahlavi transcription rasan; row writes r with 𐭫 (𐭮𐭥𐭧𐭫 suxr)
    qwc: ["waska", "waska"],  // González Holguín, Vocabulario (1608), Spanish-Quechua part "Soga o cordel Huasca." https://archive.org/details/vocabulariodelal01gonz; IPA: row normalised spelling (hua- = wa)
    bik: ["lubid", "ˈlubid"],  // English Wiktionary lubid (Central Bikol) "{{bcl-noun|lúbid}} # rope; cord # string; twine" https://en.wiktionary.org/wiki/lubid; IPA: Accented headword lúbid gives the stress; regular Bikol orthography, as in the row's tubig /ˈtubiɡ
    war: ["lubid", "lubid"],  // English Wiktionary lubid (Waray-Waray) "Waray-Waray … {{war-noun}} # rope" https://en.wiktionary.org/wiki/lubid; IPA: Regular Waray orthography; the source marks no stress, so it is left unmarked as in the row's kalayo /kalajo
    as: ["ৰছী", "ɹɔsi"],  // English Wiktionary ৰছী (Assamese); rope translation table (Assamese: জৰী, ৰছী, ডোৰ) "ৰছী … # root, cord (as-noun-clso rosi)" https://en.wiktionary.org/wiki/ৰছী; IPA: Wiktionary as-IPA /ɹɔ.si/
    ne: ["रसी", "rʌsi"],  // English Wiktionary रसी (Nepali; refs Nepal Academy बृहत् शब्दकोश), synonym डोरी "रसी {{ne-noun}} # rope" https://en.wiktionary.org/wiki/रसी; IPA: Wiktionary ne-IPA [rʌsi]
    os: ["бӕндӕн", "bændæn"],  // English Wiktionary бӕндӕн (Ossetian); rope translation table "бӕндӕн {{os-noun}} # rope, cord" IPA: Regular Ossetian Cyrillic as in the row's дон /don
    izh: ["köys", "ˈkøys"],  // English Wiktionary köys (Ingrian); rope translation table "köys {{head|izh|noun}} # rope" https://en.wiktionary.org/wiki/köys; IPA: Regular Ingrian orthography, initial stress as in the row's vesi /ˈʋesi
    hyw: ["պարան", "bɑɾɑn"],  // English Wiktionary պարան (Armenian, with Western pronunciation) "# rope, cord, line, string … /bɑˈɾɑn/ [bɑɾɑ́n]" https://en.wiktionary.org/wiki/պարան; IPA: Wiktionary hy-IPA Western /bɑˈɾɑn/, without stress like the row's կրակ /ɡɾɑɡ
    kum: ["аркъан", "arˈqan"],  // English Wiktionary аркъан (Kumyk) "аркъан {{head|kum|noun}} # rope, cord (thick twisted fiber)" IPA: Regular Kumyk Cyrillic final stress as in the row's ана /aˈna
    vep: ["nor", "nor"],  // English Wiktionary nor (Veps) "Veps … {{head|vep|noun}} # rope" https://en.wiktionary.org/wiki/nor; IPA: Regular Veps Latin orthography, as in the row's mam /mam
    srn: ["titei", "tːei"],  // English Wiktionary titei (Sranan Tongo); rope translation table "titei {{srn-IPA|ttei}} … # rope — IPA /tːei̯/" https://en.wiktionary.org/wiki/titei; IPA: Wiktionary srn-IPA /tːei̯/
    ar_eg: ["حبل", "ħabl"],  // en.wiktionary 'rope' translation table (thick, strong string), Egyptian Arabic line "Egyptian Arabic: حبل m (ḥabl)" https://en.wiktionary.org/wiki/rope; IPA: Read from Wiktionary's Egyptian Arabic transliteration ḥabl using the row's rule ḥ = ħ (as in حرية ħorˈrejːa). A monosyllable, so no stress mark
    nan_zz: ["索", "soʔ˧˨"],  // English Wiktionary 索 (Hokkien soh, vernacular 'rope') "Pe̍h-ōe-jī: soh … Sinological IPA (Xiamen, Zhangzhou, Taipei, Kinmen, Singapore): /soʔ³²/ … soh - vernacular" https://en.wiktionary.org/wiki/索; IPA: Wiktionary Zhangzhou Sinological IPA
    cic: ["ishtalakchiʼ", "iʃtalaktʃiʔ"],  // English Wiktionary, Chickasaw lemma ishtalakchiꞌ "ishtalakchiꞌ noun — 1. cord 2. leash 3. rope" https://en.wiktionary.org/wiki/ishtalakchi%EA%9E%8C; IPA: regular Chickasaw orthography (sh=ʃ, ch=tʃ, ʼ=ʔ) as used in row
    shi: ["ⵉⵣⵉⴽⵔ", "izikr"],  // English Wiktionary, Tashelhit lemma izikr "izikr noun — rope; /izikr/ (Medieval Tashelhit form ازكر)" https://en.wiktionary.org/wiki/izikr; IPA: Wiktionary IPA
    hit: ["𒅖𒄭𒈠𒀀𒀸", "isximaːs"],  // English Wiktionary, Hittite lemma iš-ḫi-ma-a-aš "𒅖𒄭𒈠𒀀𒀸 (iš-ḫi-ma-a-aš) noun — cord, rope; from PIE *sh₂i-mḗn-s" https://en.wiktionary.org/wiki/%F0%92%85%96%F0%92%84%AD%F0%92%88%A0%F0%92%80%80%F0%92%80%B8; IPA: row convention š→s, ḫ→x, plene →ː
    slr: ["urxan", "urχɑn"],  // English Wiktionary, Salar lemma urxan "urxan noun — rope; /urχɑn/, /orχɑn/" https://en.wiktionary.org/wiki/urxan; IPA: Wiktionary IPA
    bbl: ["თოკ", "tokʼ"],  // English Wiktionary, Bats lemma თოკ "თოკ (toḳ) noun — rope; /ˈtokʼ/" https://en.wiktionary.org/wiki/%E1%83%97%E1%83%9D%E1%83%99; IPA: Wiktionary IPA
    fax: ["corda", "ˈkoɾda"],  // English Wiktionary, Fala lemma corda "corda noun — rope, cord; /ˈkoɾda/" https://en.wiktionary.org/wiki/corda; IPA: Wiktionary IPA
    syl: ["রছি", "ɾɔsi"],  // English Wiktionary, Sylheti lemma ꠞꠍꠤ (rosí) "ꠞꠍꠤ (rosí) noun — rope; /ɾɔsi/" https://en.wiktionary.org/wiki/%EA%A0%9E%EA%A0%8D%EA%A0%A4; IPA: Wiktionary IPA; ꠍ = Bengali ছ (row মাছ /mas)
    mag: ["उबनी", "ubəniː"],  // English Wiktionary, Magahi lemma 𑂇𑂥𑂢𑂲 (ubanī) "𑂇𑂥𑂢𑂲 (ubanī) noun — rope" https://en.wiktionary.org/wiki/%F0%91%82%87%F0%91%82%A5%F0%91%82%A2%F0%91%82%B2; IPA: romanization ubanī; row keeps medial ə (मछरी /mətʃʰəriː)
    sco: ["raip", "rep"],  // Dictionaries of the Scots Language, SND 'Raip n., v.1' "RAIP, noun; verb1. Also rape; raep; rep; reap; reip ... [rep; rɛp] ... 1. As in English; specif. applied to a straw or hay rope" https://dsl.ac.uk/entry/snd/raip_n_v1; IPA: DSL phonetic transcription [rep]
    pnb: ["رسّی", "ɾəsːiː"],  // English Wiktionary, Punjabi ਰੱਸੀ (Shahmukhi رسّی) "Shahmukhi رسّی; IPA /ɾəs.iː/; rope, string, cord" https://en.wiktionary.org/wiki/ਰੱਸੀ; IPA: Wiktionary IPA /ɾəs.iː/, gemination written as ː per row convention (کتا kʊtːaː)
    mnc: ["ᡶᡠᡨᠠ", "futa"],  // English Wiktionary, Manchu ᡶᡠᡨᠠ (futa) "futa, IPA [fu.tʰä]; noun: rope; string; from Proto-Tungusic *pute" https://en.wiktionary.org/wiki/ᡶᡠᡨᠠ; IPA: Wiktionary IPA, written in the row's plain transliteration style (ᡨᡠᠸᠠ tuwa)
    kok: ["दोरी", "doːɾiː"],  // English Wiktionary, Konkani दोरी "Konkani: IPA [doːɾiː]; noun (f): string, rope" https://en.wiktionary.org/wiki/दोरी; IPA: Wiktionary IPA
    aa: ["akátta", "aˈkatːa"],  // English Wiktionary 'akatta' (headword akátta, pl. akootá; refs Parker 1985 p.37, Capomazza 1907) "akatta (noun) — rope; IPA /aˈkatːa/" https://en.wiktionary.org/wiki/akatta; IPA: Wiktionary phonemic IPA; matches row style (iˈna) [verifier: Confirmed: noun 'rope', aa-IPA renders /aˈkatːa/. The surface needs the accent from the headword, akátta, because the row writes accented citation forms (iná, á]
    akk: ["𒈥𒅗𒋢", "markasu"],  // English Wiktionary 'markasum' citing CAD markasu and CDA markasu "markasum, alt. markasu — bond, tie; rope, cable; spellings 𒈥𒅗𒋢 mar-ka-su, 𒈥𒅗𒋧 mar-ka-sum" https://en.wiktionary.org/wiki/markasum; IPA: Akkadian transliteration; row uses mimation-less -u forms (kalbu, zunnu)
    sux: ["𒂠", "eʃ"],  // English Wiktionary 𒂠, Sumerian Etymology 4 "noun tr=eš₂ — a rope, string" https://en.wiktionary.org/wiki/𒂠; IPA: transliteration eš₂ → /eʃ/ (index number dropped, as for other row cells)
    egl: ["côrda", "ˈkoːrda"],  // English Wiktionary, Emilian 'côrda' (tagged Bologna) "côrda (Bologna) — rope; string; cord. IPA /ˈkoːrda/" https://en.wiktionary.org/wiki/côrda; IPA: Wiktionary IPA
    ltg: ["vērve", "ˈvʲæːrvʲæ"],  // English Wiktionary, Latgalian 'vērve' "vērve (noun, f.) — rope, cord. IPA [ˈvʲæ̀ːrvʲæ]; cognate Latvian virve, Lithuanian virvė" https://en.wiktionary.org/wiki/vērve; IPA: Wiktionary IPA, tone mark dropped to match row style
    xmf: ["თოკი", "tʰokʼi"],  // English Wiktionary 'თოკი' Mingrelian section (Kajaia p.603) "თოკი (noun) — rope, cord. See Georgian თოკი (toḳi)" https://en.wiktionary.org/wiki/თოკი; IPA: regular Georgian-script reading as used in the row (წყარი /tsʼqʼari/) [verifier: Confirmed: Mingrelian noun 'rope, cord', plural თოკეფი. The row reads თ as tʰ (თუთა tʰutʰa, თირი tʰiri, თუნთი tʰuntʰi), so the IPA becomes tʰokʼi.]
    ket: ["аӈ", "aŋ"],  // English Wiktionary, Ket 'аӈ'; WOLD Ket (Vajda) 'the rope' àŋ "аӈ (noun, neuter) — rope, cord; garter. IPA [aŋ̥˥˩]. Inherited from Proto-Yeniseian *aˀəŋə; WOLD: the rope = àŋ" https://wold.clld.org/; IPA: Wiktionary IPA and WOLD segments a ŋ; tone not marked, as in the row
    eve: ["усӣ", "usiː"],  // English Wiktionary 'уси' (headword усӣ; Tsintsius 1952) "уси (noun) — rope" IPA: regular Even Cyrillic reading as used in the row (энин /enin/) [verifier: Confirmed: Even noun 'rope'. The headword has a long ī, and the row marks length with a macron (ока̄т okaːt), so the cell becomes усӣ /usiː/.]
    rom: ["śelo", "ʃelo"],  // English Wiktionary, Romani 'śelo'; WOLD Selice Romani 'the rope' šéllo "śelo (noun, m.) — rope. Inherited from Sanskrit शुल्ब (śulba)" https://en.wiktionary.org/wiki/śelo; IPA: row reads ś as /ʃ/ (śing /ʃiŋɡ/); stress left unmarked as for jilo, kirmo
    sid: ["siiwo", "siːwo"],  // English Wiktionary, Sidamo 'siiwo', citing Kawachi 2007 p.64 and SAED "siiwo (noun, f., pl. siibba) — rope. IPA /ˈsiːwo/" https://en.wiktionary.org/wiki/siiwo; IPA: Wiktionary IPA, stress mark dropped to match row (ɡiːra)
    car: ["kurawa", "kuɾawa"],  // WOLD Kali'na vocabulary (Renault-Lescure), vocabulary/38, meaning 9.19 'the rope': kulawa (no evidence for borrowing) "the rope: kulawa (no evidence for borrowing); kapuya (clearly borrowed)" https://wold.clld.org/vocabulary/37; IPA: WOLD segments k u l a w a [verifier: Confirmed in WOLD, but the cited URL vocabulary/37 is Imbabura Quechua; the correct one is vocabulary/38. The row respells WOLD l as r/ɾ throughout (WOLD siliko]
    crk: ["ᐲᒥᓇᐦᒁᐣ", "piːminahkwaːn"],  // itwêwina Plains Cree dictionary (Cree: Words; Maskwacîs Dictionary) "pîminahkwân ᐲᒥᓇᐦᒁᐣ NI-1 — rope (CW, MD); cord" https://itwewina.altlab.app/search?q=pîminahkwân; IPA: regular SRO reading
    cr: ["ᐲᒥᓇᐦᒁᐣ", "piːminahkwaːn"],  // itwêwina Plains Cree dictionary (CW, MD); the cr row uses Plains Cree forms "pîminahkwân ᐲᒥᓇᐦᒁᐣ — rope; cord" https://itwewina.altlab.app/search?q=pîminahkwân; IPA: regular SRO reading
    egy: ["𓈖𓍇𓏌𓅱𓎛𓍢", "nuːh"],  // Wiktionary Egyptian entry nwḥ (via kaikki.org dump) "nwḥ noun: "rope, cord"; hieroglyphs n:U19-nw-w-H-V1; pronunciation /nuːh/" https://kaikki.org/dictionary/Egyptian/; IPA: Egyptological pronunciation given by the source (matches row muː, huːt)
    osx: ["sēl", "seːl"],  // Gerhard Köbler, Altsächsisches Wörterbuch (online) ""sêl * 2, as., st. N. (a): nhd. Seil, Strick (M.) (1), Zügel (M.); ne. rope (N.), bridle (N.); ÜG.: lat. lorum GlPP; Q.: GlPP, H (830) ... B.: H Dat. Pl. selun 2313"" https://www.koeblergerhard.de/as/as_s.html; IPA: Regular row orthography (long vowel macron → ː, as gōd ɡoːd); Heliand attestation
    ko_jl: ["바줄", "padʑul"],  // 국립국어원 우리말샘, 지역어 entry 바-줄 "바-줄 「001」 「명사」 「방언」 ‘밧줄’의 방언(전남)." https://opendict.korean.go.kr/search/searchResult?query=바줄; IPA: Regular reading. Intervocalic ㅈ is dʑ as in the row (모가지 moɡadʑi)
    de_lut: ["Seil", "zaɪ̯l"],  // Luther Bible 1545 (letzte Hand), Josua 2:18 and 2:21, via bibel-online.net "Wenn wir komen ins Land / vnd du nicht dis rote Seil in das fenster knüpffest ... Vnd sie knüpfft das rote Seil ins fenster." https://www.bibel-online.net/buch/luther_1545_letzte_hand/josua/2/; IPA: Row conventions: initial s before a vowel is voiced (Sonne ˈzɔnə, Sand zant) and ei is aɪ̯ (Eys aɪ̯s). Monosyllables carry no stress mark
    st: ["mohala", "mohala"],  // English Wiktionary, Sotho entry 'mohala' (kaikki Sotho dump) "mohala class 3/4 (plural mehala) — rope" https://en.wiktionary.org/wiki/mohala; IPA: Regular Sesotho orthography (h = /h/), as row's mohodi /mohodi/
    ar_tn: ["كوردة", "kuːrdə"],  // English Wiktionary, Tunisian Arabic entry كوردة (kaikki Tunisian dump) "كوردة (kūrdə) f (plural كوردات kūrdēt) [ˈkuːr.də] — rope. Borrowed from French corde." https://en.wiktionary.org/wiki/%D9%83%D9%88%D8%B1%D8%AF%D8%A9; IPA: Wiktionary IPA [ˈkuːr.də], dots/stress dropped as in row's ياكل /jeːkəl/
    ln: ["nsinga", "nsiŋɡa"],  // fr.wiktionary nsinga (kaikki frwiktionary Lingala); Freelang Lingala "nsinga: corde, fil, câble \ˈⁿsi˩.ⁿɡa˩\ | Freelang: rope nsi nga" https://fr.wiktionary.org/wiki/nsinga; IPA: source IPA: both syllables low (no accent in row spelling); ng = ŋɡ as in row (molinga /moliŋɡa)
    tzm: ["ⴰⵙⵇⵇⵏ", "asqːn"],  // English Wiktionary, Central Atlas Tamazight 'ⴰⵙⵇⵇⵏ' "ⴰⵙⵇⵇⵏ (m.): rope. Syn. ⵉⵣⵉⴽⵔ, ⴰⴳⴰⵜⵓ" https://en.wiktionary.org/wiki/ⴰⵙⵇⵇⵏ; IPA: Wiktionary tzm-IPA /asqqn/ [æsəqːn̪̩]; geminate as ː per row style (/iɡnːa/)
    rif: ["ⴰⵙⵖⵓⵏ", "ɛsʁʊn"],  // English Wiktionary, Tarifit 'asɣun' "asɣun (m., pl. iseɣwan): rope. Syn. tamrirt" https://en.wiktionary.org/wiki/asɣun; IPA: Wiktionary rif-pr [ɛs.ʁʊn]
    gn: ["sã", "sã"],  // English Wiktionary, Paraguayan Guarani 'sã' "sã: 1. rope 2. string — IPA /sã/ [ˈsã]" https://en.wiktionary.org/wiki/sã; IPA: Wiktionary IPA
    zza: ["wesar", "wɛsaɾ"],  // English Wiktionary, Zazaki 'wesar' "wesar: 1. spring (season) 2. rope" https://en.wiktionary.org/wiki/wesar; IPA: row orthography rule: e = ɛ (hewr /hɛwɾ), r = ɾ
    mzn: ["رسن", "ræsən"],  // English Wiktionary, Mazanderani 'رسن' "رسن: rope — IPA /ræsən/" https://en.wiktionary.org/wiki/رسن; IPA: Wiktionary IPA
    lg: ["omuguwa", "omuɡuwa"],  // English-Luganda dictionary (Stranger-Johannessen & Caezaria Public Library, 2008, archive.org) "rope omuguwa" https://archive.org/details/English-lugandaDictionary; IPA: Row orthography rule (g→ɡ, no tones, as eggi eɡːi)
    mos: ["wĩiri", "wĩːri"],  // SIL Webonary Mooré dictionary "wĩiri n :: corde | string, rope, cord, thread" https://cloud-api.webonary.org/v1/search/entry/moore?text=rope; IPA: Row orthography rule
    pcc: ["xah", "ɕa˧"],  // Luodian Bouyei Dictionary (SIL, Webonary) "xah1 n :: Rope." https://cloud-api.webonary.org/v1/search/entry/bouyei?text=rope; IPA: Row rule: x = ɕ (xaz ɕa˩˩), tone h = ˧
    sc: ["fune", "ˈfune"],  // Puddu, Ditzionàriu de sa limba e de sa cultura sarda, entry fune "fune ... zenias de fune: funi de spartu, de cannau ... Etymon ltn. fune(m) Translations French corde English rope Spanish cuerda, soga Italian fune, còrda German Seil." https://ditzionariu.nor-web.eu/en/faeddu/fune; IPA: Transparent Sardinian spelling, penultimate stress as in row (abba /ˈabba/, bonu /ˈbonu/)
    wuu_jh: ["绳", "ʑiŋ˧˩˧"],  // en.wiktionary dial-syn 繩子 'string; rope; cord' (Jinhua 繩) + MCPDict 金華 "Dialectal synonyms of 繩子 (“string; rope; cord”): ... Jinhua 繩; MCPDict 金華: 繩 ʑiŋ2" https://en.wiktionary.org/wiki/繩子; IPA: MCPDict tone 2 = 313 = ˧˩˧, as row 熊 ioŋ˧˩˧; simplified script as row
    yue_gz: ["索", "ɬu̯ɔk̚˧˧"],  // en.wiktionary dial-syn 繩子 (Huazhou (Xin'an) 索) + MCPDict 化州 "Dialectal synonyms of 繩子 (“string; rope; cord”): ... Huazhou (Xin'an) 索; MCPDict 化州: 索 ɬu̯ɔk̚8" https://en.wiktionary.org/wiki/繩子; IPA: MCPDict 化州 tone 8 (下陰入) = 33, written ˧˧ as row 血 fɪt̚˧˧
    yue_zs: ["繩", "sɪŋ˥˩"],  // en.wiktionary dial-syn 繩子 (Zhongshan (Shiqi) 繩) + MCPDict 中山（石岐） "Dialectal synonyms of 繩子 (“string; rope; cord”): ... Zhongshan (Shiqi) 繩; MCPDict 中山: 繩 sɪŋ4" https://en.wiktionary.org/wiki/繩子; IPA: MCPDict 中山 tone 4 (陽平) = 51 = ˥˩, as row 熊 hʊŋ˥˩
    nan_pn: ["索", "soʔ˧"],  // en.wiktionary dial-syn 繩子 (Penang (Hokkien) 索, 索仔) + MCPDict 馬來西亞檳城閩南話 "Dialectal synonyms of 繩子: ... Penang (Hokkien) 索, 索仔; MCPDict 檳城閩南話: 索 soʔ7" https://en.wiktionary.org/wiki/繩子; IPA: MCPDict tone 7; row writes [7] as ˧ (腹肚 pak˧, 國 kɔk˧)
    kea: ["kórda", "ˈkɔɾda"],  // en.wiktionary kórda (Kabuverdianu), via kaikki.org dump "kórda (noun) — rope" https://en.wiktionary.org/wiki/kórda; IPA: Phonemic ALUPEC spelling, ó = stressed open ɔ (row ósu /ˈɔsu/), r = ɾ as row téra
    li: ["touw", "tɒu̯"],  // Limburgish Wiktionary 'touw' "touw v of ó (Nederlands: touw, koord); Mofers 'touw /tɒ̀u̯/ — e get diekker kaord van kemp of vlas'" https://li.wiktionary.org/wiki/touw; IPA: Source IPA /tɒ̀u̯/ with the tone accent removed
    shy: ["asɣun", "asɣun"],  // French Wiktionary 'asɣun' (Chaoui) "== chaoui == Nom: asɣun (أَسْغُونْ, ⴰⵙⵖⵓⵏ) — Corde." https://fr.wiktionary.org/wiki/as%C9%A3un; IPA: The spelling is phonemic and maps letter for letter
    kha: ["tyllai", "təlːai"],  // U Nissor Singh, Khasi-English Dictionary; English-Khasi 'Rope n. U tyllai' "Tyllai, u, n. a rope. / Tyllai-snwali, u, n. a rope in a plough" https://archive.org/details/khasienglishdict00singrich; IPA: From the row's spelling rules: y=ə, double consonant ː (row pylleng /pəlːeŋ/)
    szl: ["sznōra", "ˈʂnora"],  // Wiktionary (en), Silesian entry sznōra, via kaikki.org Silesian dump "sznōra f — rope, cord; IPA /ˈʂno.ra/; borrowed from German Schnur" https://en.wiktionary.org/wiki/szn%C5%8Dra; IPA: Source IPA /ˈʂno.ra/, syllable dot removed
    cbk: ["mecate", "meˈkate"],  // Wiktionary (en), Chavacano entry mecate, via kaikki.org "mecate noun — rope; inherited from Philippine Spanish mecate ('rope')" https://en.wiktionary.org/wiki/mecate; IPA: Row's Spanish-based spelling rule: penultimate stress for a vowel-final word
    dv: ["ވާ", "ʋaː"],  // Wiktionary (en), Dhivehi entry ވާ, via kaikki.org "ވާ noun — rope; IPA /ʋaː/" https://en.wiktionary.org/wiki/%DE%88%DE%A7; IPA: Source IPA /ʋaː/, and the row also writes ވ as ʋ (ވިލާ /ʋilaː)
    mam: ["aqwil", "aqwil"],  // ALMG Diccionario bilingüe Mam (2010); ALMG Vocabulario Mam (2003) "2010: 'AQWIL || Lazo s. Lazo. Cuerda que se utiliza para amarrar diversas cosas'; 2003: 'Lazo. Aqul, aqwil, saqb'aq.'" https://archive.org/details/diccionario-bilingu-e-del-idioma-maya-mam; IPA: Regular row orthography (q = uvular stop, as in row qan)
    tzh: ["chʼajan", "tʃʼahan"],  // Slocum et al., Diccionario tzeltal de Bachajón (1999) "ch'ajan s lazo, cuerda, reata; mecate m chi, ch'ajan" https://archive.org/details/tzeltaldiccionario; IPA: chʼ→tʃʼ as in the row's chʼichʼ. ILV h→j /h/.
    zap: ["doo", "doː"],  // Pickett et al., Vocabulario zapoteco del Istmo (2007) "mecate, el doo; cuerda, la doo; suelta la cuerda rudii doo" https://archive.org/details/vocabulario-zapoteco-del-istmo; IPA: Double vowel long
    gag: ["ip", "ip"],  // en.wiktionary ip (Gagauz), via kaikki.org "ip /ip/ noun — string, any fiber long, thin, and flexible, thread; rope, yarn, cord. From Proto-Turkic *yïp"; IPA: Wiktionary IPA /ip/
    ab: ["ашаха", "aʂaχa"],  // Multitran Russian–Abkhaz dictionary, верёвка: 'gen. а-шаха; obs. а-ша' "верёвка n — gen. а-шаха; obs. а-ша" IPA: regular Abkhaz orthography in row style (ш = ʃ as in ашьха; х = χ as in ахы aχə) [verifier: The word is confirmed. In this row plain ш is ʂ (ахәша aχʷaʂa, ашкәакәа aʂkʷʼakʷʼa); ʃ is reserved for шь/шә. So aʃaχa becomes aʂaχa.]
    acf: ["kab", "kab"],  // Kwéyòl Dictionary (Ministry of Education, Saint Lucia / SIL 2001) "kab N cable, rope. Machin kannòt-la koupé tout kab nas-la. / English index: rope N kab." http://web.archive.org/web/20120825222338/http://www.dbfrank.net/saintluciancreole/dictionary/KweyolDictionary.pdf; IPA: phonemic orthography
    pwn: ["qadjai", "qaɟai"],  // 原住民族語言線上詞典, 北排灣語 "qadjai = 繩子" https://e-dictionary.ilrdf.org.tw/; IPA: row rule dj→ɟ (djamuq→ɟamuq)
    dru: ["calrisi", "tsaɭisi"],  // 原住民族語言線上詞典, 霧台魯凱語 "calrisi = 繩子" https://e-dictionary.ilrdf.org.tw/; IPA: row rules c→ts, lr→ɭ (calringa→tsaɭiŋa)
    bnn: ["dun", "dun"],  // 原住民族語言線上詞典, 郡群布農語 "dun = 繩索 (also duun = 繩；線)" https://e-dictionary.ilrdf.org.tw/; IPA: regular orthography as row
    tay: ["snyu / gasil", "snju / ɡasil"],  // 原住民族語言線上詞典, 賽考利克泰雅語 "snyu = 繩子 ; gasil = 繩子" https://e-dictionary.ilrdf.org.tw/; IPA: row rules y→j, g→ɡ
    xal: ["деесн", "deːsn̩"],  // Russian Wiktionary (kaikki.org ru dump), Калмыцкий "деесн noun: верёвка" IPA: regular Cyrillic, final as row давсн dawsn̩, ясн jasn̩
    mrj: ["кӓндыра", "kændəra"],  // Russian Wiktionary (kaikki.org ru dump), Горномарийский "кӓндыра noun: верёвка (also вӹран: верёвка)" IPA: regular Cyrillic as row: ы→ə (мыны ˈmənə)
    mh: ["to", "tˠɛw"],  // Marshallese-English Online Dictionary (MOD), entry to₆ "to₆ {tew}. n. al.; n. constr. toin. rope; string; tether." https://ling.lll.hawaii.edu/dicts/MOD/MED2T.htm; IPA: MED phonemic {tew}; t→tˠ, e→ɛ as in row piteto {piteytew}→pʲitˠɛjtˠɛw
    bi: ["rop", "rop"],  // Bislama Spelling Dictionary v1.1 (bislama.org), BI-EN "rop — noun — rope" https://bislama.org/images/dictionary/BislamaSpellingDictionary-BI-EN-v1.1.pdf; IPA: phonemic spelling; row IPA = surface
    lad: ["kuedra", "ˈkweðɾa"],  // Kantoniko Ladino dictionary data (words/kuedra.yaml) "ladino: kuedra — inglez: rope; kasteyano: cuerda; turko: ip" https://github.com/kantoniko/ladino-diksionaryo-data; IPA: regular spelling; dr→ðɾ as in row piedra→ˈpjeðɾa
    olo: ["nuoru", "ˈnuoru"],  // VepKar dictionary, lemma 49685 (nuoro) "фонетические варианты: nuoru (Новописьменный ливвиковский, Ведлозерский, Видлицкий, Сямозерский, Тулмозерский) значение: веревка; английский: rope; cord" http://dictorpus.krc.karelia.ru/ru/dict/lemma/49685; IPA: regular Livvi spelling; uo as in row sanuo→ˈsanuo
    krl: ["nuora", "ˈnuorɑ"],  // VepKar dictionary, lemma 25054 "nuora, собственно карельское наречие, существительное: 1) веревка 2) продольник; английский: rope; cord" http://dictorpus.krc.karelia.ru/ru/dict/lemma/25054; IPA: regular spelling; a→ɑ as in row kala→ˈkɑlɑ
    crs: ["lakord", "lakɔːd"],  // WOLD, Seychelles Creole vocabulary, meaning 9.19 the rope "the rope: lakord, segments l a k ɔː d, < French la corde (also basten, labaka)" https://wold.clld.org/vocabulary/7; IPA: WOLD segments l a k ɔː d; same r-vocalisation style as row lekors→lekɔːs
    smn: ["kievđâ", "ˈkievðɐ"],  // Giellatekno dict-smn-fin, N_smnfin.xml "kievđâ — köysi, nuora, liekanaru" https://github.com/giellalt/dict-smn-fin; IPA: Row orthography: ie→ie (kietâ ˈkietɐ), đ→ð, â→ɐ
    ckv: ["Rais", "ʁais"],  // en.wiktionary Rais (Kavalan) "Rais Noun: # rope; string" https://en.wiktionary.org/wiki/Rais; IPA: Row orthography R→ʁ (Ramaz ʁaˈmaz, Rinang ʁinaŋ)
    cro: ["bishiáxpe", "biʃiáχpe"],  // Crow Dictionary (dictionary.crowlanguage.org) "rope: bishiáxpe; bishiáxpe iilakaaeé 'lead rope'" https://dictionary.crowlanguage.org/; IPA: Row orthography sh→ʃ, x→χ
    chy: ["heévaho", "heévaho"],  // Cheyenne Dictionary (Fisher et al.), entry heévaho (page 03, after e3554) "heévaho na. Gram: pl rope, lariat. made of fibers, for example, from hemp; such as soft rope." https://www.cheyennelanguage.org/dictionary/lexicon/03.htm; IPA: row rule: plain letters as IPA, acute kept
    sms: ["nueʹrr", "ˈnuɛrːʲɘ"],  // Giellatekno Norwegian–Skolt Sámi (gtnobsms) and Finnish–Skolt Sámi (gtfinsms) dictionaries via Sátni.org "tau (N) → nueʹrr; nuora (N) → vääđđ, nueʹrr" https://satni.org/; IPA: row rule: ueʹCC → uɛCːʲɘ (cf. kueʹll /ˈkuɛlːʲɘ/)
    vo: ["jain", "ʃaˈin"],  // Wood, Dictionary of Volapük (1889), English–Volapük part "Rope: jaiin; glefad; jain; lejain. ... Rope-making: jainen." https://archive.org/details/dictionaryofvola00woodiala; IPA: Volapük j = /ʃ/ (row jamod /ʃaˈmod/); separate vowels with final stress (row rein /reˈin/)
    pms: ["còrda", "ˈkɔrda"],  // Sant'Albino, Gran dizionario piemontese-italiano (1859) "Còrda. Corda, fune. Fila di lino, di seta e per lo più di ca[napa]" https://archive.org/details/grandizionariopi00sant; IPA: row rule: ò → ɔ (cf. pòrpo /ˈpɔrpu/)
    pura: ["*käwde", "kæwde"],  // en.Wiktionary Reconstruction:Proto-Uralic/käwde citing Aikio, New and Old Samoyed Etymologies (Part 2), FUF 56 (2006) "# rope, strap" https://en.wiktionary.org/wiki/Reconstruction:Proto-Uralic/käwde; IPA: row rule ä→æ (*täwde tæwde)
    ptrk: ["*jïp", "jɯp"],  // Clauson p.870 (yıp); ESTJa (Sevortyan) IV p.28; Räsänen p.204 — via en.Wiktionary Reconstruction:Proto-Turkic/yïp "# string, cord, rope, line ... Turkish ip, Kazakh жіп" https://en.wiktionary.org/wiki/Reconstruction:Proto-Turkic/yïp; IPA: row writes y as j and ï as ɯ (*jāĺïl jaːʎɯl)
    non: ["taug", "tɑuɣ"],  // Zoëga, Concise Dictionary of Old Icelandic (cited on en.Wiktionary taug, Old Norse) "taug — # string, rope" https://en.wiktionary.org/wiki/taug; IPA: row rule au→ɑu, g after vowel→ɣ (auga ˈɑuɣɑ, frjádagr …ɑɣr)
    p_ine: ["*sh₂imṓ", "sh₂imóː"],  // en.Wiktionary Reconstruction:Proto-Indo-European/sh₂imṓ (paradigm per Yates 2022) "# something that binds # cord, rope" https://en.wiktionary.org/wiki/Reconstruction:Proto-Indo-European/sh₂imṓ; IPA: row rule ṓ→óː (*pṓds póːds)
    cop: ["ⲛⲟⲩϩ", "nuh"],  // Coptic Dictionary Online (KELLIA/TLA), entry C2644 "C2644 ⲛⲟⲩϩ N 'rope, cord' (forms ⲛⲟⲩϩ S, ⲛⲱϩ S, ⲛⲟϩ B); etym. Demotic nwḥ 'rope (gen.)'" https://coptic-dictionary.org/entry/C2644; IPA: Row rule: ⲟⲩ = u (ⲙⲟⲩ /mu), ϩ = h (ⲙⲏϩ /meːh)
    egy_dem: ["nwḥ", "nuh"],  // Coptic Dictionary Online etymology field (from TLA Demotic lemma d3100) "demo_lemma 'nwḥ', demo_num d3100, english 'rope (gen.)' → Coptic ⲛⲟⲩϩ 'rope, cord'" https://coptic-dictionary.org/entry/C2644; IPA: Row convention gives Demotic lemmas the Coptic reflex as IPA (mw /moːu from ⲙⲟⲟⲩ); Coptic ⲛⲟⲩϩ = /nuh/ as in cop row
    ofs: ["sēl", "seːl"],  // Köbler, Altfriesisches Wörterbuch (koeblergerhard.de) "sēl 1 und häufiger, sēle, afries., st. N. (a): nhd. Seil; ne. rope" https://www.koeblergerhard.de/afries/afries_s.html; IPA: Regular spelling, ē = /eː/ (row fērra /ˈfeːrːa)
    gez: ["ሐብል", "ħabl"],  // Leslau, Comparative Dictionary of Geʿez (1987), s.v. ḥabala "ḥabl (pl. ʾaḥbāl) 'string, cord, rope, snare ...' (ḥabla rəst 'rope serving to measure land')" https://archive.org/details/leslau-comparative-dictionary-of-geez-1987; IPA: Leslau transliteration ḥabl; ḥ → ħ as in ሐዲስ /ħaddiːs
    xqa: ["uruq", "uruq"],  // Clauson 1972, s.v. 1 uruk: 'Xak. xı uruk al-šaṭan "rope" Kaş. I 66; six o.o. translated al-ḥabl "rope, cord"' "uruk 'rope' ... Xak. xı uruk al-šaṭan 'rope' Kaş. I 66; six o.o. translated al-ḥabl 'rope, cord'" https://archive.org/details/sir-gerard-clauson-an-etymological-dictionary-of-pre-thirteenth-century-turkish-; IPA: Regular transliteration [verifier: The word is confirmed in Clauson. The row writes back-vowel k as q (qara, qız, balıq, osruq, qurut, qulqaq), so Clauson's uruk becomes uruq /uruq.]
    ain: ["トゥㇱ", "tus"],  // 田村『アイヌ語沙流方言辞典』 via アイヌ語アーカイブ (Saru); 萱野 has tus-etupsi 縄端 "tus 1 トゥㇱ 【名】綱､ ロープ(｢ロップ｣)。tus tuy トゥㇱ トゥイ 綱が切れた｡; tus 'etupsi トゥㇱエトゥㇷ゚シ【tus-etupsi】縄端（萱野）" https://ainugo.nam.go.jp/search/word; IPA: Romanization tus; small ㇱ is a final s, as in the row's ニㇱ nis.
    zh_jh: ["绳子", "sən˩˧ tsɿ"],  // lexibank liusinitic (Liu et al. 2007), Nanjing "Nanjing,113_rope,sən¹³⁻¹¹ tsɿ⁰,繩 子" https://github.com/lexibank/liusinitic; IPA: Citation tone 陽平 13 → ˩˧ and neutral 子 tsɿ, as the row's 孩子 xɛ˩˧ tsɿ from the same source
    ff: ["ɓoggol", "ɓoɡːol"],  // English Wiktionary Fula 'ɓoggol' (kaikki Fula extract) "ɓoggol noun — cord, string; cable, telephone line" https://en.wiktionary.org/wiki/ɓoggol; IPA: Regular orthography: double consonant = length as row nebbam nebːam
    yao: ["lukonji", "lukondʒi"],  // Hetherwick, A Handbook of the Yao Language (1902), English–Yao vocabulary "Rope, lukonji (pl. ngonji); of palm leaves, lukwambala." https://archive.org/details/ahandbookyaolan00hethgoog; IPA: Row rule j = dʒ (ukunje → ukundʒe, mbeju → mbedʒu)
    kg: ["nsinga", "nsiŋɡa"],  // Bentley 1887 (San Salvador spelling nxinga) + en.Wiktionary Kongo ǹsìnga "Bentley: 'Rope, n., nxinga, 4; ngonji, 2; nkwasa, 2; mpangula, 2.' Wiktionary Kongo nsinga: 'twine, twisted cord, string; rope' (< Proto-Bantu *cìngà)" https://en.wiktionary.org/wiki/nsinga; IPA: Row rule ng = ŋɡ (menga → meŋɡa, nsingu → nsiŋɡu)
    din: ["yuen", "juen"],  // SIL English–Dinka dictionary (Brisco, from Duerksen 2005), English index "yuen yuen SC Pl: yu'ii'n n. rope. (others: kuiel SWr 'rope of hide', dau 'grass cord')" https://archive.org/details/englishdinkadictionary; IPA: Row rule y = j; the only entry glossed plain 'rope'
    kab: ["amrar", "amrar"],  // Huyghe, Dictionnaire kabyle-français (Qamus qbaili-rumi), 2nd ed. "amrar, pl. im-ren, subs., forte corde, câble." https://archive.org/details/kabyledictionnaire; IPA: Row orthography rule (Latin Kabyle spelling read letter for letter)
    lua: ["muoshi", "muoʃi"],  // Morrison, Grammar and Dictionary of the Buluba-Lulua Language (1906) "Rope, n., muoxi, 2; muxinga, 2; mukudi, 2. (x = sh)" https://archive.org/details/grammardictionar00morr; IPA: Source says x = sh; row sh = ʃ
    ar_sy: ["حبل", "ħabl"],  // Crow, Arabic Manual … Syrian dialect (1901) "rope, n. habl p. hibal (hibel)." https://archive.org/details/arabicmanualcoll00crowuoft; IPA: Source transliteration; ح = ħ
    ngl: ["mukoyi", "mukoji"],  // SIL Webonary Lomwe dictionary "mukoyi 1 n rope" https://cloud-api.webonary.org/v1/search/entry/lomwe?text=rope; IPA: Row rule: y→j
    dag: ["gabiga", "ɡabiɡa"],  // SIL Webonary Dagbani dictionary "gabiga 1 pl. gabisi 1 n a rope, cord" https://cloud-api.webonary.org/v1/search/entry/dagbani?text=rope; IPA: Row rule: g→ɡ
    pnt: ["σκοινίν", "ʃciˈnin"],  // Athanasiadis, Λεξικό της Ποντιακής Διαλέκτου; Kirykopoulos, Λεξικό της Ποντιακής Διαλέκτου, via linguapontica.gr id 6011 "σκοινίν (το) [Ουσιαστικό] Γραφή στην Ποντιακή: σ̌κοινίν — σχοινί ... Μακρύν σ̌κοινίν μη δι’ τ’ ατέν" https://linguapontica.gr/word/?id=6011; IPA: orthography; the source writes σ̌ (= ʃ), and σκ before i gives ʃc as in the row's σκύλος ˈʃcilos; οι = i
    pdt: ["Strank", "stɾaŋk"],  // English Wiktionary Strank (Plautdietsch) "Strank m — rope, cord. From Middle Low German strank" https://en.wiktionary.org/wiki/Strank; IPA: orthography: initial st = ʃt, r = ɾ as in the row's Broot bɾoːt, nk = ŋk as in drinken [verifier: en.wiktionary Strank (pdt) 'rope, cord' confirmed. IPA changed: both existing pdt cells with initial st- are written [st] (Stiern stiːɾn, Steen stɔɪn); ʃ is use]
    arn: ["zef", "ðef"],  // WOLD, Mapudungun vocabulary, meaning 'the rope' "the rope | zef | segments z e f | no evidence for borrowing" https://wold.clld.org/vocabulary/41; IPA: WOLD segments; z is the interdental fricative written ð by the row (llampüzkeñ ʎampɨðkeɲ)
    ho: ["kwanau / varo", "kʷanau / varo"],  // A Dictionary of Police Motu (SIL 1962), archive.org police-motu "rope, a: kwanau, varo / kwanau: rope / varo, varovaro: rope, cord, string, vine, thread" https://archive.org/details/police-motu; IPA: phonemic orthography as in the row [verifier: Confirmed: 'rope, a: kwanau, varo', 'kwanau: rope', 'varo, varovaro: rope, cord, string, vine, thread'. The row writes kw as kʷ (head kwarana /kʷarana), so the ]
    ctu: ["chʼajan", "tʃʼahan"],  // Aulie & Aulie, Diccionario Ch'ol (SIL), archive.org choldiccionarioed3 "com'esan vt 1. acortar Yom laj com'esan jini ch'ajan. Debemos acortar el mecate. / Mi lac jich' lampara ti ch'ajan. Colgamos la lampara con mecate." https://archive.org/details/choldiccionarioed3; IPA: j = h, ch' = tʃʼ as in the row (head jol /hol). Headword ch'ajan is also glossed 'capulin cimarron (arbol que se usa para amarrar)'; the examples use it for mecate
    tsz: ["sïndari", "sɨndaɾi"],  // Lathrop, Vocabulario del idioma purépecha (SIL, 2nd e-ed. 2007), archive.org purepechadiccionario, p. 29 "lazo sïndari [sÄndari]" https://archive.org/details/purepechadiccionario; IPA: ï = ɨ, r = ɾ as in the row (water itsï /iˈtsɨ). Checked on the page image, not only the OCR
    cab: ["gurudu", "ɡuɾudu"],  // Reyes, Garüdia: Garifuna Trilingual Dictionary (2012), archive.org garudia, p. 253 (English–Garifuna–Spanish) "rope, n. — gurudu (gu-ru-du), n. — cuerda, n." https://archive.org/details/garudia; IPA: g = ɡ, r = ɾ as in the row. Read from the page image
    pmi: ["bʐẽ35", "bʐẽ˧˥"],  // Sun 1991 via lexibank suntb (TaobaPumi) "TaobaPumi 422_rope 绳子: bʐẽ³⁵"; IPA: source transcription
    twm: ["thek55pᴀ53", "tʰek˥˥pᴀ˥˧"],  // Sun 1991 via lexibank suntb (MamaTshona) "MamaTshona 422_rope 绳子: thek⁵⁵pᴀ⁵³"; IPA: source transcription
    kl: ["allunaasaq", "aɬːunaːsaq"],  // Ordbogen Dansk-Grønlandsk (2003), Oqaasileriffik "reb sb ... et ene tyndere allunaasaq tykkere pituutaq"; IPA: regular orthography; ll = ɬː and aa = aː as in row (nillertoq /niɬːeχtoq/)
    gun: ["xã", "ʃã"],  // Wiktionary Mbyá Guaraní entry xã; en.wiktionary 'rope' translations "xã noun | rope, string"; IPA: row rule x = ʃ
    sjd: ["нӯррь", "nuːrʲː"],  // en.wiktionary (kaikki.org Kildin Sami) 'нӯррь' "нӯррь [noun] /ˈnuːrʲː/ — rope" https://kaikki.org/dictionary/Kildin%20Sami/; IPA: stated IPA /ˈnuːrʲː/; row writes monosyllables without stress
    mns: ["ква̄лыг", "ˈkʷaːlɪɣ"],  // en.wiktionary (kaikki.org Northern Mansi) 'ква̄лыг' "ква̄лыг [noun] [kʷaːlɪɣ] — rope" https://kaikki.org/dictionary/Northern%20Mansi/; IPA: stated phonetic [kʷaːlɪɣ]; row puts initial stress on polysyllables
    jya: ["tə-brᴇ", "təbrᴇ"],  // Sun Hongkai et al. 1991 via lexibank/suntb "MaerkangrGyalrong | rope | tə brᴇ" https://github.com/lexibank/suntb; IPA: Sun 1991 transcription
    mzh: ["niyokw", "nijokʷ"],  // WOLD Wichí vocabulary via lexibank/wold "Wichi | the rope | niyokw | segments n i j o kʷ" https://wold.clld.org/; IPA: WOLD segments
    orh: ["ʊrkʊn / uʃikən", "ʊrkʊn / uʃikən"],  // WOLD Oroqen vocabulary via lexibank/wold (two entries for 'the rope') "Oroqen | the rope | uʃikən; Oroqen | the rope | ʊrkʊn" https://wold.clld.org/; IPA: WOLD segments
    qxs: ["bʐe", "bʐe˧˧"],  // Sun 1991 (lexibank suntb), Taoping Qiang "rope 绳子: bʐe³³"; IPA: Sun IPA, tone letters
    ers: ["pʂɿ / vɑi", "pʂɿ˥˥ / vɑi˥˥"],  // Sun 1991 (lexibank suntb), Ersu "rope 绳子: pʂɿ⁵⁵; vɑi⁵⁵ (two forms listed)"; IPA: Sun IPA, tone letters
    bca: ["so", "so˦˦"],  // Sun 1991 (lexibank suntb), Jianchuan Bai "rope 绳子: so⁴⁴"; IPA: Sun IPA, tone letters
    yuy: ["diisən", "diːsən"],  // Robbeets 2021 (robbeetstriangulation) Shira-Yughur + ABVD Eastern Yugu "rope (n.): diisən; ABVD diisən"; IPA: Robbeets transcription; doubled vowel = long as row (søønə /søːnə)
    ybe: ["paɣ", "paɣ"],  // Robbeets 2021 (robbeetstriangulation), WestYugur "rope (n.): paɣ; uruḳ; (kemǰer) yep"; IPA: Robbeets transcription as row
    dlg: ["быа", "bɯa"],  // Robbeets 2021 (robbeetstriangulation), Dolgan "rope (n.): bïa"; IPA: ы = ɯ as row
    cjs: ["пағ", "paɣ"],  // Robbeets 2021 (robbeetstriangulation), Shor "rope (n.): paɣ"; IPA: ɣ = ғ as row (тағ /taɣ)
    hop: ["wikpangwa", "wikpaŋʷa"],  // lexibank utoaztecan, Hopi "rope: wíkpaŋwa"; IPA: ngw = ŋʷ as row (ungwa /ʔɨŋʷa)
    acu: ["chapik", "tʃapik"],  // NorthPeruLex (lexibank northperulex), Achuar "rope: chápik [tʃ a p i k]"; IPA: source segments
    kos: ["sucl", "səl"],  // ABVD, Kusaie (Kosraean) "rope: sucl; səl"; IPA: ABVD gives phonemic səl
    p_dra: ["*nār-", "naːr"],  // StarLing Dravidian etymology database (dravet, G. Starostin) "Proto-Dravidian: *nār- Meaning: rope; Proto-South Dravidian: *nār-; Proto-Telugu: *nār-; Proto-Kolami-Gadba: *nār-; Proto-Gondi-Kui: *nā̆r-" https://starlingdb.org/cgi-bin/response.cgi?root=config&basename=/data/drav/dravet&text_meaning=rope&method_meaning=substring; IPA: Reconstruction copied, ā = aː, hyphen dropped as in the row
    zh_han: ["繩", "źǝŋ"],  // StarLing Chinese characters database (bigchina, S. Starostin) "Character: 繩 ... Western Han Chinese: lǝŋ; Eastern Han Chinese: źǝŋ; Middle Chinese: źiŋ; English meaning: string, rope, line; to continue" https://starlingdb.org/cgi-bin/response.cgi?root=config&basename=\data\china\bigchina&text_character=繩; IPA: Starostin Eastern Han reading as in the row; 繩 is also the och row's rope
    pmh: ["रज्जु", "radʒːu"],  // H. D. T. Sheth, Paia-sadda-mahannavo, p. 704 (DSAL) "रज्जु rajju स्त्री रज्जु १ रस्सी (पाअ; उवा)" https://dsal.uchicago.edu/cgi-bin/app/sheth_query.py?qs=रज्जु&searchhws=yes; IPA: jj = dʒː as in the row's मज्जार /madʒːaːra/
    cmg: ["ᠳᠡᠭᠡᠰᠦ", "deɡesy"],  // StarLing Mongolic etymology database (monget), citing Lessing p. 244 "Proto-Mongolian: *deɣe-sü Meaning: rope; Written Mongolian: degesü(n) (L 244); Middle Mongolian: de'esun 'thread' (HY 19), disun (MA)" https://starlingdb.org/cgi-bin/response.cgi?root=config&basename=/data/alt/monget&text_meaning=rope&method_meaning=substring; IPA: Letter-by-letter reading of degesü in the row's style (ᠭᠡᠳᠡᠰᠦ /ɡedesy/)
    p_hmx: ["*hljaŋ", "hljaŋ"],  // Ratliff 2010, Hmong-Mien Language History, via ABVD Proto-Hmong-Mien (lexibank abvd language 739) "Proto-Hmong-Mien | 65_rope | *hljaŋ | rope/sash/cord" https://raw.githubusercontent.com/lexibank/abvd/master/cldf/forms.csv; IPA: Reconstruction letters as IPA, as the row does (*hljo /hljo); tone A unmarked
    pmng: ["*deɣesü", "deɣesy"],  // StarLing monget (EDAL) "Proto-Mongolian: *deɣe-sü Meaning: rope Russian meaning: веревка Written Mongolian: degesü(n) (L 244) Middle Mongolian: de'esun 'thread' (HY 19), dēsūn (Lig.VMI)" https://starlingdb.org/cgi-bin/response.cgi?root=config&basename=/data/alt/monget&text_meaning=rope&method_meaning=substring; IPA: Hyphen dropped as the row does with EDAL forms; ü → y
    p_aav: ["*ksɛːʔ", "ksɛːʔ"],  // en.wiktionary Reconstruction:Proto-Austroasiatic/ksɛːʔ, citing Sidwell 2024 #AA255 "Proto-Austroasiatic: *ksɛːʔ (Sidwell, 2024, #AA255). Noun # string # cord # rope" https://en.wiktionary.org/wiki/Reconstruction:Proto-Austroasiatic/ksɛːʔ; IPA: Reconstruction letters as IPA, as the row (*ɕaːm /ɕaːm)
    zh_tang: ["繩", "ʑiŋ"],  // en.wiktionary 繩, Middle Chinese reconstructions table (Baxter zying; Pulleyblank) "Middle Chinese: zying ... Reconstructions: Zhengzhang /ʑɨŋ/, Pan Wuyun /ʑɨŋ/, Edwin Pulleyblank /ʑiŋ/; Baxter–Sagart: Middle Chinese ‹zying›, English 'string, cord'" https://en.wiktionary.org/wiki/繩; IPA: Pulleyblank's value, as the row follows (年 /nɛn/)
    zh_yuan: ["繩", "ʂiəŋ"],  // MCPDict 汉字音典, 中原音韻 table "繩 ʃiəŋ2/ʂiəŋ2/ʂjeŋ2/ʂjɨŋ2/ʂiŋ2" https://github.com/osfans/MCPDict/blob/master/tools/tables/output/中原音韻.tsv; IPA: Column 2 without tone digit, as the row does (誰 ʂui2 → ʂui, 水 ʂui3 → ʂui)
    juc: ["futa", "futa"],  // Kane 1989, The Sino-Jurchen Vocabulary of the Bureau of Interpreters, via lexibank oskolskayatungusic (Jurchen) "Jurchen | 91_ropen | futa | Kane1989;Oskolskaya2021" https://github.com/lexibank/oskolskayatungusic; IPA: Letters at face value, as the row
    chb: ["chihize", "tʃihize"],  // IDS Muisca (María Stella González de Pérez), lexibank ids 9-190 'rope, cord' "chb | 9-190 rope, cord | chihize | Translated as 'cabuya'. Also 'cabuya de paja' ... | alt. ṣihic̷̣e" https://github.com/lexibank/ids; IPA: Row-regular Muisca reading: ch = tʃ (chuta /tʃuta), z = z (zemonsuca /zemonsuka)
    ar_iq: ["حبل", "ħabil"],  // Alkalesi, Modern Iraqi Arabic: A Textbook, glossary for the folk tale reading (idh-dhiib mit9allig bil-habil) "habil / hbaal (S/P) rope/s" https://archive.org/details/modern-iraqi-arabic-a-textbook-by-yasin-m-alkalesi; IPA: Source transcription habil. Alkalesi writes ħ as h; the Arabic spelling is حبل.
    mdh: ["tali", "tali"],  // SEAlang Library Maguindanao dictionary "tali noun rope; temali noun rope (root tali 1)" http://sealang.net/maguindanao/dictionary.htm; IPA: regular orthography; stress unmarked in source so none written (row has unstressed cells, e.g. kuda)
    mnw: ["ဇုက်", "cɜ̀k"],  // Shorto, Dictionary of Modern Spoken Mon (SEAlang Library Mon); ABVD Mon id 683 "ဇုက် cɜ̀k noun String, cord, rope, lashing, creeper.; ABVD 65_rope cɜ̀k" http://sealang.net/mon/dictionary.htm; IPA: Shorto transcription, same system as row (ဍာ် ɗaik, ဗြဲ pròa)
    lhu: ["câʼ", "tsâʔ"],  // Matisoff 72 LTSR via STEDT; Sun Hongkai 1991 ZMYY (Lahu Black) "câʔ | rope / string | Lahu (Black) | Matisoff 72 LTSR | 58; ᴀ³⁵khɛ³³tsᴀ⁵⁴ | rope | Sun H 91" https://stedt.berkeley.edu/; IPA: Matisoff romanization converted as row (c→ts)
    ach: ["tol", "toːl"],  // Blackings (2009) Acholi–English / English–Acholi Dictionary "tol [tóól] noun string, rope" https://archive.org/details/660918768-acholi-english-english-acholi-dictionary-pdfdrive; IPA: bracketed pronunciation [tóól] (long vowel; tones not written in row)
    tsj: ["do", "do"],  // Sun Hongkai et al. 1991, via lexibank suntb (Motuo Tsangla) "MotuoTsangla 422_rope: do" https://github.com/lexibank/suntb; IPA: Source IPA
    pyu: ["trali", "ʈaɭi"],  // 原住民族語言線上詞典 (ILRDF e-dictionary), 卑南語 南王卑南語 "trali | 南王卑南語 | 繩" https://e-dictionary.ilrdf.org.tw/; IPA: row rule tr→ʈ, l→ɭ (cf. tralun /ʈaɭun, lima /ɭima)
    yur: ["pekcheech", "pektʃitʃ"],  // Yurok Language Project online dictionary (UC Berkeley) "pekcheech thread, string, rope" https://linguistics.berkeley.edu/~yurok/; IPA: row rules ch→tʃ, ee→i (cf. mech /metʃ, kopeen /kɔpin)
    bm: ["juru", "dʒuru"],  // Bamadaba / Dictionnaire bambara-français-anglais (Webonary 'bambara') "juru 1 n corde, fil, lien, cordeau — rope, string, strap, line" https://www.webonary.org/bambara/; IPA: row rule j→dʒ (cf. joli /dʒoli)
    pqm: ["ahpap", "ahpap"],  // Peskotomuhkati-Wolastoqey Language Portal "ahpap — rope, cord; 'The rope tangled up.'" https://pmportal.org/search?query=rope; IPA: row orthography = IPA
    mus: ["eswvnakv", "iswənáːkə"],  // Muscogee (Creek) Dictionary, Martin & Mauldin (Webonary) "eswvnakv is-waná:-ka noun rope" https://www.webonary.org/muscogee/; IPA: source phonemic; row v→ə
    osa: ["wéðį", "wéðĩ"],  // Osage Dictionary (Webonary 'osage') "𐓏𐒷𐓍𐒻͘ / 𐓏𐒷́𐓍𐒻͘ noun rope, cord, lariat" https://www.webonary.org/osage/; IPA: script transliteration (𐓍 = ð, ͘ nasal)
    tsu: ["teesi", "teesi"],  // 原住民族語言線上詞典 (ILRDF), 鄒語 "teesi | 繩子 ; teesi | 繩索" https://e-dictionary.ilrdf.org.tw/; IPA: regular orthography read as written
    pkp: ["taula", "taula"],  // POLLEX-Online, entry PN.TAURA (Pukapuka, Mta) "Pukapuka | Taula | Rope, thread, yarn" https://pollex.org.nz/entry/taura/; IPA: regular orthography read as written
    mic: ["aʼpapi", "aːbabi"],  // Mi'gmaq/Mi'kmaq Online Talking Dictionary "a'papi — Translation: Rope — noun animate — Meanings: rope, fishing line — Pronunciation Guide: aa·ba·bi" https://mikmaqonline.org/entries/a/a'papi/a'papi.html; IPA: dictionary pronunciation guide (as row piʼgun /biːɡun)
    kwk: ["da̱na̱m", "dənəm"],  // FirstVoices Kwak'wala dictionary "da̱na̱m | rope" https://api.firstvoices.com/api/1.0/sites/kwakwala/search?q=rope&domain=translation&types=word; IPA: U'mista orthography: a̱→ə
    tsi: ["dee", "deː"],  // FirstVoices Sm'algyax dictionary "dee | line; rope" https://api.firstvoices.com/api/1.0/sites/smalgyax/search?q=rope&domain=translation&types=word; IPA: doubled vowel long, as in the row (goom /ɡoːm)
    vi_mid: ["dêy", "ðej˧"],  // Alexandre de Rhodes, Dictionarium Annamiticum Lusitanum et Latinum (1651), archive.org 'tu-dien-viet-bo-la' (facsimile + 1991 translation) "facsimile: "dây; vide dêy." / "dêy: corda ... đứt dêy: quebrar a corda: funem dirumpi"; translation: "DÊY : Dây. Đứt dêy : Dây bị đứt."" https://archive.org/details/tu-dien-viet-bo-la; IPA: de Rhodes spelling kept as the row does (blái, tlòn, dĕơi); row rules d = ð (dài /ðaːj˨˩/, da /ðaː˧/), ê = e, final y = j, no tone mark = ngang ˧
    ar_sd: ["حبل", "ħabil"],  // Dickins, Sudanese Arabic dictionary (xlsx); Amery 1905 'Rope. Habl' "rope\cord | Habil | Hubaal\Hibaal" https://www.phil.muni.cz/linguistica/dickins/dickins-sudanese-arabic-dictionary.xlsx; IPA: Dickins romanization Habil, H = ħ
    rw: ["umugozi", "umuɡozi"],  // Iriza Kinyarwanda-English and English-Kinyarwanda Dictionary (2006) "umugozi n. bond; bindings; fastenings; rope; cord; chains ... / rope injishi; umurunga; urutsinga; umugozi." https://archive.org/details/IrizaKinyarwandaEngishAndEnglishKinyarwandaDictionary; IPA: Regular Kinyarwanda spelling read as the row does
    bho: ["रसरी", "rəsriː"],  // Grierson, Bihar Peasant Life (1885), §115 Ordinary ropes, archive.org cu31924072688025 "115. B. Ordinary ropes. — An ordinary rope is rasā, rasrī, dor, dorī, or jemwar. jor is also used" https://archive.org/details/cu31924072688025; IPA: Grierson romanization rasrī; Devanagari read with final schwa deletion as in the row
    yua: ["suum", "suːm"],  // Aulex español–maya 'soga'/'cuerda'; fr.wiktionary 'suum' (yua); es.wiktionary 'cuerda' (yua: sum) "soga : suum; cuerda : suum; fr: suum — Corde." https://aulex.org/es-myn/?busca=soga; IPA: Yucatec spelling is regular: a doubled vowel is long, as in the row's kʼáakʼ /kʼaːkʼ
    nhw: ["mekatl", "ˈmekatɬ"],  // es.wiktionary 'mekatl' (nhw section) "== nhw == sustantivo: soga, cuerda, lazo." https://es.wiktionary.org/wiki/mekatl; IPA: Nahuatl spelling: tl = /tɬ/, penultimate stress, as in the row's yolotl /ˈjolotɬ
    inh: ["муш", "muʃ"],  // ru.wiktionary 'верёвка' translations "|inh=[[муш]]" https://ru.wiktionary.org/wiki/%D0%B2%D0%B5%D1%80%D1%91%D0%B2%D0%BA%D0%B0; IPA: Ingush Cyrillic: ш = /ʃ/, as in the row (хий /xiː)
    bdq: ["tơlei", "təlɛːj"],  // Banker et al. 1979 Bahnar dictionary (Ban1979:C:1629-1), SEAlang MKCD "Ban1979:C:1629-1 | təlɛɛj | tơlei | rope, string, cord | Bahnar [Pleiku]" http://sealang.net/monkhmer/dictionary/; IPA: phonemic form in the source, doubled vowel → ː as in the row's water
    tyv: ["хендир", "xenˈdir"],  // ru.wiktionary 'хендир' (Tuvan) "= {{-tyv-}} = ... ==== Значение ==== # верёвка; верёвка: |tyv=[[хендир]]; [[чеп]]" https://ru.wiktionary.org/wiki/хендир; IPA: regular Tuvan Cyrillic (х=x, е=e), no stress mark, like the row's суг /suɣ [verifier: Confirmed: the ru.wiktionary Tuvan entry gives the meaning '# верёвка'. Most of the row's polysyllabic cells mark Tuvan final stress (ава aˈβa, улуг uˈluɣ, кара]
    gd: ["ròpa", "ˈr̪ˠɔːʰpə"],  // Am Faclair Beag (faclair.com), entry ròpa "ròpa /Rɔːhbə/ fir. iol. -nnan 1 rope 2 rope (knitting pattern) 3 bundle of seaweed" https://www.faclair.com/?txtSearch=rope; IPA: Source IPA /Rɔːhbə/ (Faclair notation: R = velarised r̪ˠ, hb = preaspirated unaspirated stop) rewritten in the row's en.wiktionary-style notation, e.g. uisge /ˈɯʃkʲə/
    an: ["cuerda / soga", "ˈkweɾða / ˈsoɣa"],  // Aragonario, Gobierno de Aragón dictionary, entries cuerda and soga "cuerda s. f.: cuerda; bagueta, baguera, baga ... | soga s. f.: baga, soga" https://aragonario.aragon.es/search/?q=cuerda&l=es-ar; IPA: Regular Aragonese spelling with the row's Spanish-style lenition (fuego /ˈfweɣo/): intervocalic d→ð, g→ɣ
    yrk: ["иня", "inʲa"],  // Russian Wiktionary, верёвка, translations (Nenets) "|yrk=[[иня]]; [[понггъева иня]]; [[хурко]]" https://ru.wiktionary.org/wiki/%D0%B2%D0%B5%D1%80%D1%91%D0%B2%D0%BA%D0%B0; IPA: Regular Nenets Cyrillic spelling, я after consonant = palatalised + /a/, as in the row's небя /nʲebʲa/
    fkv: ["köysi", "ˈkøysi"],  // Giellatekno/Kainun institutti Norwegian–Kven dictionary (giellalt/dict-nob-fkv, N_nobfkv.xml) "tau -> köysi, touvi; rep -> köysi" https://raw.githubusercontent.com/giellalt/dict-nob-fkv/main/src/N_nobfkv.xml; IPA: Regular Kven (Finnic) spelling, read the way the row reads vesi /ˈʋesi/: stress on the first syllable, ö=ø
    smj: ["bádde", "ˈbadːɛ"],  // Giellatekno Norwegian–Lule Sámi dictionary (N_nobsmj.xml) "<l pos="N" src="fad">tau</l> ... <t pos="N">bádde</t>" https://raw.githubusercontent.com/giellalt/dict-nob-smj/main/src/N_nobsmj.xml; IPA: Read on the pattern of the row's vaddet /ˈvadːɛt/ (á=a, dd=dː, final e=ɛ)
    vot: ["rihma", "ˈrihma"],  // Vadja keele sõnaraamat (EKI Votic dictionary), rihma "rihma ... 1. köis | vn канат; верёвка; привязь ... paksu rihma jäme köis" https://arhiiv.eki.ee/dict/vadja/index.cgi?Q=k%C3%B6is&F=V; IPA: Regular Votic spelling read like the row's tappa /ˈtɑpːɑ/: stress on the first syllable, h=h, a=ɑ [verifier: The EKI entry gives rihma '1. köis | канат; верёвка'. The word is confirmed. The row writes a as /a/, not ɑ (vihma /ˈvihma/, tuhka /ˈtuhka/), so the IPA becomes]
    ik: ["akłunaaq", "akɬunaːq"],  // Seiler, Iñupiatun Eskimo Dictionary (SIL, 2012, NANA PDF), p. 35 "akłunaaq n. rope. See: aliq." https://static1.squarespace.com/static/58929ed817bffc5e4d930b78/t/61958cc63307101642669087/1637190868466/In%CC%83upiatun+Eskimo+Dictionary%E2%80%94NANA.pdf; IPA: Regular Iñupiaq spelling (ł=ɬ, aa=aː); spelling checked against the rendered page image
    liv: ["kieuž", "ˈkieuʒ"],  // livonian.tech Livonian dictionary ""cord a) kieuž s 112 (rope, cord) [One] spins a rope... Kīeta kie'ddõrtõb"; also "coil of rope kieud|leņtš"" https://www.livonian.tech/en/search-results/?search=cord&style=dict&lang=eng; IPA: Orthography: ie diphthong as in the row's tīeratõks ˈtiːerɑtəks; ž = ʒ (ve'ž vɛˀʒ)
    evn: ["хэркэвун", "xərkəwun"],  // Vasilevich, Эвенкийско-русский словарь (1940), archive.org ""хэркэвун верёвка, завязка"; "хэркэ-мй связать, завязать"" https://archive.org/details/evenkijskorusskijtungusskorusskijslo1; IPA: Row conventions: х = x, э = ə, в = w (тэве̄н təweːn)
    ptai: ["*ɟɤːk", "ɟɤːk"],  // Pittayaporn, P. (2009) The Phonology of Proto-Tai, Cornell PhD diss., Appendix glossary item 336 "336 rope, cord ... PT ... *ɟɤ:k (Siamese cʰɯəkDL2)" https://ecommons.cornell.edu/server/api/core/bitstreams/891c300b-5f3f-40ad-ab14-147911ca58c1/content; IPA: Reconstruction notation as printed; tone letter dropped and ':' written ː as the row does elsewhere (e.g. *wɤjA -> *wɤj)
    ckb: ["گوریس", "ɡuɾiːs"],  // ku.wiktionary (Soranî) گوریس and gurîs, via kaikki.org kuwiktionary Soranî dump "گوریس (navdêr) — werîs, bizîng; gurîs (navdêr) — werîs" https://ku.wiktionary.org/wiki/گوریس; IPA: Latin form gurîs (u short, î long). Row rules: single و = u, ی = iː, single r = ɾ (هەموو /hamuː/, ئاگر /ʔaːɡɪɾ/).
    mak: ["otereʼ", "ˈotereʔ"],  // English Wiktionary (via kaikki.org Makasar dump), entry otereʼ "otereʼ noun /ˈotereʔ/ — a rope, cord (length of twisted strands); cognate Malay untir 'to plait, twist'" https://en.wiktionary.org/wiki/otere%CA%BC; IPA: Wiktionary phonemic IPA
    tll: ["okodi", "okodi"],  // Dictionnaire Otetela-Anglais (Museu, Ukunda, Chappell) "okodi, ekodi, n. 2, vine, rope" https://archive.org/details/20240917_20240917_0156; IPA: Regular Tetela orthography
    ses: ["karfu", "karfu"],  // fr.wiktionary 'karfu' (koyraboro senni); fr.wiktionary 'corde' translations "karfu — nom: Corde." https://fr.wiktionary.org/wiki/karfu; IPA: Regular orthography
    kaa: ["jip", "ʒip"],  // Wiktionary Appendix:Karakalpak Swadesh list; Appendix:Kipchak Swadesh lists "61 rope: jip" https://en.wiktionary.org/wiki/Appendix:Karakalpak_Swadesh_list; IPA: Row rule: j = ʒ (jawın ʒaˈwɯn)
    krc: ["аркъан", "arˈqan"],  // Wiktionary Appendix:Kipchak Swadesh lists (Karachay-Balkar column) "61 rope ... Karachay-Balkar: arqan, jip, bau" https://en.wiktionary.org/wiki/Appendix:Kipchak_Swadesh_lists; IPA: Translit. arqan = Cyrillic аркъан (къ = q); Turkic final stress as in the row's ана /aˈna
    udm: ["гозы", "ɡoˈzɨ"],  // Wiktionary Appendix:Udmurt Swadesh list "61 rope: гозы (gozy)" https://en.wiktionary.org/wiki/Appendix:Udmurt_Swadesh_list; IPA: Regular Cyrillic reading; final stress as in the row (гондыр ɡonˈdɨr)
    hif: ["rassi", "rəsːi"],  // Wiktionary Appendix:Fiji Hindi Swadesh list "61 rope: rassi" https://en.wiktionary.org/wiki/Appendix:Fiji_Hindi_Swadesh_list; IPA: Row rule: a = ə, doubled consonant = long (amma /əmːaː)
    tly: ["jiə", "ʒiə"],  // Wiktionary Appendix:Talysh Swadesh list "61 rope: jiə" https://en.wiktionary.org/wiki/Appendix:Talysh_Swadesh_list; IPA: Talysh Latin j = ʒ; ə as in the row's muə /muə
    sgs: ["šniurs", "ʃnʲurs"],  // Wiktionary Appendix:Samogitian Swadesh list "61 rope: šniurs, štrekis" https://en.wiktionary.org/wiki/Appendix:Samogitian_Swadesh_list; IPA: Lithuanian-type spelling: š = ʃ, ni before u = nʲ
    ami: ["calay", "tsalaj"],  // 蔡中涵 Amis–Chinese dictionary (amis.moedict.tw/s) "calay — 繩子，繩索。Calay no paliding. 牛車的纜繩。" https://amis.moedict.tw/s/calay.json; IPA: Row orthography rules c=ts, y=j (row koliciw /kolitsiw/, tomay /tomaj/)
    gwc: ["کھاٞریٹ", "kʰaːreːʈ"],  // Gawri–Urdu–English dictionary, SIL Webonary (gawri) "کھاٞریٹ 1 H(L) nfem رسی rope" https://cloud-api.webonary.org/v1/search/entry/gawri?text=rope; IPA: Row orthography: کھ = /kʰ/, اٞ = /aː/, plain ی = /eː/ (دید /deːd/), ٹ = /ʈ/ (اُوٹ /uːʈ/)
    her: ["ongoze", "oŋɡoze"],  // Kolbe 1883, An English-Herero Dictionary (archive.org 11646920bsb) "Rope, n. O-ngoze." https://archive.org/details/11646920bsb; IPA: Row rule ng = ŋɡ (ongu /oŋɡu/, ongara /oŋɡara/)
    lld: ["corda", "ˈkorda"],  // Videsott, Vocabolar dl ladin leterar (2020), Wikisource, entry 'corda' "corda … gad. corda mar. corda grd. corda fas. corda … s.f. … treccia di fili attorcigliati, usata per legare, tirare, sostenere … Ⓘ corda, fune Ⓓ Schnur, Seil" https://wikisource.org/wiki/Vocabolar_dl_ladin_leterar/Vocabolar/Co-cu; IPA: Regular orthography: c+o = /k/; o before r written /o/ as in the row's amor /aˈmor/; stress on the penultimate syllable.
    iu: ["ᐊᑦᑐᓈᖅ", "atːunaːq"],  // Tusaalanga (Pirurvik Centre) Inuktitut glossary "attunaaq | ᐊᑦᑐᓈᖅ | rope" https://www.tusaalanga.ca/glossary?search=rope; IPA: The source gives a Roman spelling. Geminate tt = /tː/ as in the row's ᑭᑦᑐᓯᖅ /kitːusiq/; aa = /aː/.
    vro: ["köüdś", "køydsʲ"],  // Võro–Estonian dictionary, synaq.org (Jüvä Sullõv et al.), Estonian→Võro lookup 'köis' "köis — köüdś köüdse köüst 39 … poiss ronib köit mööda üles — poisś roni köüst piten üles" http://synaq.org/dict/index.php?vaade=raamat&syna=k%C3%B6is&suund=ev; IPA: Regular Võro orthography as the row uses it: ö=/ø/, ü=/y/, ś = palatalised /sʲ/ (cf. täüs' /tæysʲ/, Śaksamaa /sʲɑksɑmɑː/).
    gv: ["tead", "teːd"],  // English Wiktionary, Manx entry 'tead' (via kaikki.org Manx dump) "tead noun /teːd/ — rope | string (of musical instrument) | line | guy" https://en.wiktionary.org/wiki/tead; IPA: Wiktionary pronunciation /teːd/
    tkl: ["maea", "maea"],  // POLLEX-Online, Tokelauan (Simona, Sma), PN.MAEA.1 "PN.MAEA.1 | Maea | Rope, cord | (Sma)" https://pollex.eva.mpg.de/language/tokelau/; IPA: regular Tokelauan spelling; surface = IPA as in the row (vai, afi)
    mrq: ["touʻa", "touʔa"],  // POLLEX-Online, Marquesas (Dordillon, Dln; Atl), PN.TAURA "PN.TAURA | Touʔa | Corde, grosse corde. Corde, rope [Northwest Marquesan Dialect] (Atl) | (Dln)" https://pollex.eva.mpg.de/language/marquesas/; IPA: source ʔ written ʻ as the row does (kiʻi /kiʔi/); NW Marquesan form
    dng: ["шынзы", "ʂəŋ˨˦ tsɹ̩˥˩"],  // English Wiktionary 繩子, zh-pron Dungan field "繩子 zh-pron: |dg=шын1зы2" https://en.wiktionary.org/wiki/繩子; IPA: tone 1 = ˨˦ and tone 2 = ˥˩. -ын = əŋ as in вынхуа /vəŋ˨˦ xua˥˩/, and -зы = tsɹ̩ as in хэзы /xɛ˨˦ tsɹ̩˥˩/
    ckt: ["ӈилгын", "ŋilɣən"],  // Russian Wiktionary, Chukchi entry ңилгын (via kaikki.org ruwiktionary) "ңилгын (noun) — верёвка" https://ru.wiktionary.org/wiki/ңилгын; IPA: regular Chukchi Cyrillic: ӈ = ŋ, г = ɣ, ы = ə (row: мимыԓ /miməɬ/, ытԓьа /ətɬʔa/). Wiktionary's ң is normalised to the row's ӈ
    gld: ["топто / соптанги", "topto / soptanɡi"],  // Russian Wiktionary, entry топто (Нанайский); English Wiktionary, entry соптанги (Nanai), both via kaikki.org extracts "топто — Нанайские существительные: «верёвка»; соптанги (soptangi) — noun: rope; from Proto-Tungusic *subi 'to tie'" https://en.wiktionary.org/wiki/соптанги; IPA: Wiktionary transliteration soptangi, and Nanai Cyrillic as the row already writes it (нг → nɡ, as in минган /minɡan/ and а̄нгиа /aːnɡia/)
    p_viet: ["*ʒaːk", "ʒaːk"],  // StarLing Viet-Muong etymology database (vimet), citing Ferlus 1997 "Proto-Viet-Muong: *ʒa:k Meaning: rope. Vietnamese: chạc 'piece of rope'; Muong dialect: cak.5; Proto-Ruc: *ca:k.4 ... Ruc meaning: rope. Notes: F-97: *ʒa:k" https://starlingdb.org/cgi-bin/response.cgi?root=config&morpho=0&basename=/data/aas/vimet&first=1&text_meaning=rope&method_meaning=substring; IPA: Ferlus's reconstruction as printed. The vowel length colon is written as ː, as the row does (water *ɗaːk).
    pmay: ["*kʼahaanh", "kʼahaːŋ"],  // Kaufman 2003, A Preliminary Mayan Etymological Dictionary (FAMSI), section ROPE, p. 960 "ROPE — pM *k'ahaanh, etc. [multiple reconstructions]; pYu *k'ahn < *k'ajnh: YUK kaan 'mecate, cuerda, lazo, soga'; MOP k'an 'mecate, cuerda, lazo'; pCh *ch'ajan 'rope, vine'" http://www.famsi.org/reports/01051/pmed.pdf; IPA: nh is written ŋ and aa as aː, as the row does (*nhaah /ŋaːh; *kaʔnh /kaʔŋ). Kaufman marks this as one of several possible reconstructions.
    goh: ["seil", "seil"],  // Köbler, Althochdeutsches Wörterbuch (online), entry seil "seil 57, ahd., st. N. (a): nhd. Seil, Schnur (F.) (1), Strick (M.) (1), Tau (N.), stärkeres Seil ... ne. rope (N.), string (N.); ÜG.: lat. funiculus Gl, N, funis Gl, N, NGl, restis Gl, N, rudens Gl" http://www.koeblergerhard.de/ahd/ahd_s.html; IPA: Regular OHG orthography as the row writes it, with the diphthong spelled out (guot /ɡuot; fiur /fiur).
    es_sgl: ["soga", "ˈsoɣa"],  // Cervantes, Don Quijote (Project Gutenberg #2000), Part II ch. 22 "llevaba determinado de entrar en ella, era menester proverse de sogas, para atarse y descolgarse en su profundidad" https://www.gutenberg.org/cache/epub/2000/pg2000.txt; IPA: Regular Spanish orthography. Intervocalic g is written ɣ as the row does (agua /ˈaɣwa; fuego /ˈfweɣo).
    pkar: ["*bac̣-", "batsʼ"],  // Starostin, StarLing Kartvelian etymology database (kartet) "Proto-Kartvelian: *bac̣- ... Russian meaning: веревка English meaning: rope Georgian: bac̣ari; bac̣ḳi 'dünner Faden'" https://starlingdb.org/cgi-bin/response.cgi?root=config&basename=/data/kart/kartet&first=1&text_meaning=rope&method_meaning=substring; IPA: Reconstruction as printed; c̣ = tsʼ as in the row's *c̣q̇al- /tsʼqʼal
    p_kor: ["*pa", "pa"],  // Starostin, StarLing Korean etymology database (koret; KED 701) "Proto-Korean: *pa ... Meaning: rope, string Russian meaning: веревка Modern Korean: pa" https://starlingdb.org/cgi-bin/response.cgi?root=config&basename=/data/alt/koret&first=1&text_meaning=rope&method_meaning=substring; IPA: Reconstruction notation as printed
    pafa: ["*sib-", "sib"],  // StarLing Afroasiatic etymology database (afaset, Orel/Stolbova-Militarev) "Proto-Afro-Asiatic: *sib- Meaning: rope Semitic: *šibb- 'belt' 1, 'rope, thin cloth' 2 East Chadic: *sib- 'rope' 1 ... High East Cushitic: *sib- 'string, rope'" https://starlingdb.org/cgi-bin/response.cgi?root=config&basename=/data/semham/afaset&first=1&text_meaning=rope&method_meaning=substring; IPA: Reconstruction notation as printed
    nus: ["rok", "rok"],  // Rosetta Project, Nuer Swadesh List "rope: rok" https://archive.org/details/rosettaproject_nus_swadesh-1; IPA: Regular Nuer orthography
    pag: ["lubir", "luˈbir"],  // Rosetta Project, Pangasinan Swadesh List "rope: lobír" https://archive.org/details/rosettaproject_pag_swadesh-1; IPA: Rosetta stress-marked form; o → u as in row danum
    tem: ["ra-beŋa", "rabeŋa"],  // Rosetta Project, Temne Swadesh List "rope: r˗abéŋa; rope: rɑ˗beŋɑ" https://archive.org/details/rosettaproject_tem_swadesh-1; IPA: Rosetta transcription
    myp: ["tioiai", "tioiai"],  // fr.wiktionary 'tioiai' (Pirahã), collected by Daniel L. Everett "tioiai (nom commun) : Corde. / Ligne." https://fr.wiktionary.org/wiki/tioiai; IPA: orthography rule: all letters map to the same IPA symbol (as in the row's taahoasi /taahoasi/)
    kmh: ["mñ", "məɲ"],  // Pawley & Bulmer 2011, A Dictionary of Kalam, English–Kalam finderlist "rope – mñ ; length of rope – mñ bol ; piece of rope – mñ day" https://openresearch-repository.anu.edu.au/handle/1885/209981; IPA: the row's own reading of mñ in rain 'mñmon' /məɲmon/
    rtm: ["lū", "luː"],  // Howard et al., English–Rotuman wordlist based on Churchward 1940 "rope lu lū" https://rotuma.net/os/English-Rotuman_wordlist.pdf; IPA: Churchward's macron marks a long vowel: ū = uː
    ohu: ["kötél", "køteːl"],  // Új magyar etimológiai szótár (ÚESz), entry köt, derivative ~él "Sz: ~él 1086 ? [szn.] (PRT. 8: 270) ... 1372 u./ 'vastag zsineg, madzag | Seil, Strick' (JókK. 60)" https://uesz.nytud.hu/files/uesz-K.pdf; IPA: Hungarian orthography as the row reads it (ö = ø, é = eː, as in kenyér /kɛɲeːr/)
    en_em: ["rope", "roːp"],  // King James Bible 1611 (original spelling), Judges 16:11-12, Open Bible Data KJB-1611 "If they bind me fast with newe ropes that neuer were occupied ... Delilah therfore tooke new ropes, and bound him therewith" https://freely-given.org/OBD/KJB-1611/byC/JDG_C16.htm; IPA: Row-regular Early Modern English: ME long open o = oː (bone /boːn/)
  }
};
