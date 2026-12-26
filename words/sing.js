/**
 * sing — new basic word (2026-12-07). Cells drafted by family, each source reopened by a check.
 * Routes by etymon added in review 888; cells without a sourced etymon stay `plain`.
 */
WORDS.sing = {
  partial: true,
  emoji: "🎤",
  label: {
    en: "Sing",
    ja: "歌う",
    ko: "노래하다",
    zh: "唱",
    yue: "唱",
    vi: "Hát",
    th: "ร้องเพลง",
    id: "Bernyanyi",
    hi: "गाना",
    de: "Singen",
    fr: "Chanter",
    it: "Cantare",
    es: "Cantar",
    es_eu: "Cantar",
    es_mx: "Cantar",
    pt: "Cantar",
    pt_eu: "Cantar",
    pt_br: "Cantar",
    ru: "Петь",
    uk: "Співати",
    ar: "غنّى",
    he: "לשיר",
    sw: "Kuimba",
  },
  definition: {
    en: "Sing — to make music with the voice (to sing a song). The everyday verb; not \"chant\" or \"recite\" where those are different words, and not a bird's \"call\" where that is a different word.",
    ja: "歌う — 声で音楽を奏でること（歌を歌う）。日常の動詞で、「唱える」「吟じる」が別の語ならそれではなく、鳥の「鳴く」が別の語ならそれでもない。",
    ko: "노래하다 — 목소리로 음악을 내는 것(노래를 부르다). 일상적인 동사이며, '읊다'나 '외다'가 다른 말이면 그것이 아니고, 새의 '울다'가 다른 말이면 그것도 아니다.",
    zh: "唱——用嗓音发出音乐（唱一首歌）。日常动词；若“吟诵”“念”另有其词，则不是它们；若鸟“叫”另有其词，也不是它。",
    yue: "唱——用把聲發出音樂（唱一首歌）。日常動詞；如果「吟誦」「念」另有詞，就唔係佢哋；如果雀仔「叫」另有詞，亦唔係嗰個。",
    vi: "Hát — tạo ra âm nhạc bằng giọng (hát một bài hát). Động từ thông dụng; không phải \"ngâm\" hay \"tụng\" nếu đó là từ khác, cũng không phải chim \"hót\" nếu đó là từ khác.",
    th: "ร้องเพลง — ทำดนตรีด้วยเสียง (ร้องเพลงหนึ่งเพลง) เป็นคำกริยาที่ใช้ทั่วไป ไม่ใช่ \"สวด\" หรือ \"ท่อง\" หากเป็นคนละคำ และไม่ใช่นก \"ร้อง\" หากเป็นคนละคำ",
    id: "Bernyanyi — membuat musik dengan suara (menyanyikan lagu). Kata kerja sehari-hari; bukan \"melantunkan\" atau \"membaca\" bila itu kata lain, dan bukan burung \"berkicau\" bila itu kata lain.",
    hi: "गाना — आवाज़ से संगीत बनाना (एक गीत गाना)। रोज़मर्रा की क्रिया; \"जपना\" या \"पाठ करना\" अगर अलग शब्द हैं तो वे नहीं, और चिड़िया का \"चहकना\" अगर अलग शब्द है तो वह भी नहीं।",
    de: "Singen — mit der Stimme Musik machen (ein Lied singen). Das Alltagsverb; nicht „rezitieren“ oder „psalmodieren“, wo das eigene Wörter sind, und nicht das „Rufen“ eines Vogels, wo das ein eigenes Wort ist.",
    fr: "Chanter — faire de la musique avec la voix (chanter une chanson). Le verbe courant ; pas « psalmodier » ou « réciter » là où ce sont d'autres mots, ni le « cri » d'un oiseau là où c'est un autre mot.",
    it: "Cantare — fare musica con la voce (cantare una canzone). Il verbo comune; non «salmodiare» o «recitare» dove sono altre parole, né il «verso» di un uccello dove è un'altra parola.",
    es: "Cantar — hacer música con la voz (cantar una canción). El verbo común; no «salmodiar» o «recitar» donde son otras palabras, ni el «gorjeo» de un pájaro donde es otra palabra.",
    es_eu: "Cantar — hacer música con la voz (cantar una canción). El verbo común; no «salmodiar» o «recitar» donde son otras palabras, ni el «gorjeo» de un pájaro donde es otra palabra.",
    es_mx: "Cantar — hacer música con la voz (cantar una canción). El verbo común; no «salmodiar» o «recitar» donde son otras palabras, ni el «gorjeo» de un pájaro donde es otra palabra.",
    pt: "Cantar — fazer música com a voz (cantar uma canção). O verbo comum; não «salmodiar» ou «recitar» onde são outras palavras, nem o «piar» de um pássaro onde é outra palavra.",
    pt_eu: "Cantar — fazer música com a voz (cantar uma canção). O verbo comum; não «salmodiar» ou «recitar» onde são outras palavras, nem o «piar» de um pássaro onde é outra palavra.",
    pt_br: "Cantar — fazer música com a voz (cantar uma canção). O verbo comum; não «salmodiar» ou «recitar» onde são outras palavras, nem o «piar» de um pássaro onde é outra palavra.",
    ru: "Петь — издавать голосом музыку (петь песню). Обиходный глагол; не «читать нараспев» или «декламировать», если это другие слова, и не птичье «кричать», если это другое слово.",
    uk: "Співати — видавати голосом музику (співати пісню). Звичайне дієслово; не «читати наспів» чи «декламувати», якщо це інші слова, і не пташине «кричати», якщо це інше слово.",
    ar: "غنّى — أن يُخرج الإنسان الموسيقى بصوته (غنّى أغنية). الفعل الشائع؛ ليس «رتّل» أو «أنشد» إن كانتا كلمتين أخريين، ولا «تغريد» الطائر إن كان كلمة أخرى.",
    he: "לשיר — להפיק מוזיקה בקול (לשיר שיר). הפועל היומיומי; לא «לזמר בטקס» או «לדקלם» אם אלה מילים אחרות, ולא «ציוץ» של ציפור אם זו מילה אחרת.",
    sw: "Kuimba — kutoa muziki kwa sauti (kuimba wimbo). Kitenzi cha kawaida; si «kughani» au «kukariri» ikiwa ni maneno mengine, wala si «kulia» kwa ndege ikiwa ni neno jingine.",
  },
  family: {
    acf: "keh2n",
    ady: "plain",
    af: "singwanan",
    aii: "plain",
    ain: "plain",
    an: "keh2n",
    ang: "singwanan",
    ani: "plain",
    apw: "plain",
    aqc: "plain",
    ar: "plain",
    ar_jo: "plain",
    ar_ma: "plain",
    arn: "plain",
    as: "gayati",
    ast: "keh2n",
    av: "plain",
    ba: "yir",
    bar: "singwanan",
    bdk: "plain",
    be: "peti",
    bg: "peti",
    blc: "plain",
    blr: "plain",
    bn: "gayati",
    br: "keh2n",
    bs: "peti",
    bsk: "plain",
    bum: "plain",
    bxd: "plain",
    bxr: "dawu",
    ca: "keh2n",
    ca_va: "keh2n",
    cak: "plain",
    cbk: "keh2n",
    cdo: "chang",
    ce: "plain",
    ceb: "keh2n",
    cgg: "plain",
    cho: "plain",
    cjy: "chang",
    clk: "plain",
    co: "keh2n",
    crs: "keh2n",
    crt: "plain",
    cs: "peti",
    csb: "peti",
    cu: "peti",
    cuk: "plain",
    cv: "yir",
    cy: "keh2n",
    da: "singwanan",
    dak: "plain",
    dar: "plain",
    ddo: "plain",
    de: "singwanan",
    de_at: "singwanan",
    de_ch: "singwanan",
    de_lu: "singwanan",
    dsb: "peti",
    dta: "dawu",
    ebu: "plain",
    ee: "plain",
    egl: "keh2n",
    el: "plain",
    el_grc: "plain",
    el_koi: "plain",
    emp: "plain",
    en: "singwanan",
    en_aave: "singwanan",
    en_app: "singwanan",
    en_au: "singwanan",
    en_brum: "singwanan",
    en_ca: "singwanan",
    en_ck: "singwanan",
    en_est: "singwanan",
    en_geordie: "singwanan",
    en_ie: "singwanan",
    en_in: "singwanan",
    en_jam: "singwanan",
    en_ke: "singwanan",
    en_manc: "singwanan",
    en_my: "singwanan",
    en_ng: "singwanan",
    en_ng2: "singwanan",
    en_nz: "singwanan",
    en_ph: "singwanan",
    en_sco: "singwanan",
    en_scouse: "singwanan",
    en_sg: "singwanan",
    en_south: "singwanan",
    en_us: "singwanan",
    en_wc: "singwanan",
    en_wls: "singwanan",
    en_yk: "singwanan",
    en_za: "singwanan",
    enm: "singwanan",
    eo: "keh2n",
    ers: "plain",
    es: "keh2n",
    es_an: "keh2n",
    es_ar: "keh2n",
    es_bo: "keh2n",
    es_cl: "keh2n",
    es_co: "keh2n",
    es_cr: "keh2n",
    es_cu: "keh2n",
    es_do: "keh2n",
    es_ec: "keh2n",
    es_gt: "keh2n",
    es_hn: "keh2n",
    es_mx: "keh2n",
    es_ni: "keh2n",
    es_pa: "keh2n",
    es_pe: "keh2n",
    es_pr: "keh2n",
    es_py: "keh2n",
    es_sv: "keh2n",
    es_uy: "keh2n",
    es_ve: "keh2n",
    et: "laula",
    ewo: "plain",
    fa: "plain",
    fi: "laula",
    fo: "singwanan",
    fr: "keh2n",
    fr_af: "keh2n",
    fr_be: "keh2n",
    fr_ch: "keh2n",
    fr_ci: "keh2n",
    fr_cm: "keh2n",
    fr_ht: "keh2n",
    fr_lu: "keh2n",
    fr_qc: "keh2n",
    fr_sn: "keh2n",
    frr_amr: "singwanan",
    fur: "keh2n",
    fy: "singwanan",
    ga: "keh2n",
    gan: "chang",
    gcf: "keh2n",
    gcr: "keh2n",
    gd: "plain",
    gez: "plain",
    gil: "plain",
    gl: "keh2n",
    gld: "plain",
    gmh: "singwanan",
    gn: "plain",
    goh: "singwanan",
    gsw: "singwanan",
    gu: "gayati",
    guz: "plain",
    ha: "plain",
    hak_cn: "chang",
    hay: "plain",
    hch: "plain",
    he: "plain",
    hi: "gayati",
    hr: "peti",
    hsb: "peti",
    hsn: "chang",
    ht: "keh2n",
    hu: "plain",
    huz: "plain",
    hy: "plain",
    hy_grab: "plain",
    hyw: "plain",
    ia: "keh2n",
    id: "plain",
    ilo: "keh2n",
    inh: "plain",
    io: "keh2n",
    is: "singwanan",
    it: "keh2n",
    itl: "plain",
    izh: "laula",
    ja: "plain",
    ja_hak: "plain",
    ja_heian: "plain",
    jam: "singwanan",
    jbo: "plain",
    jiu: "plain",
    jmc: "jimba",
    jup: "plain",
    ka: "plain",
    kam: "plain",
    kca: "plain",
    kde: "jimba",
    kea: "keh2n",
    kek: "plain",
    ket: "plain",
    kg: "jimba",
    khb: "plain",
    kj: "jimba",
    kjg: "plain",
    kjh: "plain",
    kjj: "plain",
    kl: "plain",
    km: "plain",
    kmc: "plain",
    kn: "patu",
    ko: "plain",
    ko_bus: "plain",
    koi: "plain",
    kpj: "plain",
    kpv: "plain",
    kr: "plain",
    krc: "yir",
    krl: "laula",
    ksb: "jimba",
    kum: "yir",
    kw: "keh2n",
    ky: "yir",
    la: "keh2n",
    lad: "keh2n",
    lb: "singwanan",
    lbe: "plain",
    lez: "plain",
    lg: "jimba",
    lij: "keh2n",
    liv: "laula",
    lkt: "plain",
    lmo: "keh2n",
    ln: "jimba",
    lt: "plain",
    ltg: "plain",
    lus: "plain",
    lv: "plain",
    mas: "plain",
    mdf: "plain",
    mfe: "keh2n",
    mg: "plain",
    mhr: "plain",
    mi: "plain",
    mk: "peti",
    ml: "patu",
    mlm: "plain",
    mn: "dawu",
    mn_cn: "dawu",
    mnc: "plain",
    moc: "plain",
    mqy: "plain",
    mr: "gayati",
    mra: "plain",
    mrj: "plain",
    ms: "plain",
    mt: "keh2n",
    myv: "plain",
    nan: "chang",
    nan_xm: "chang",
    nap: "keh2n",
    nci: "plain",
    nds: "singwanan",
    ne: "gayati",
    nha: "plain",
    nio: "plain",
    niv: "plain",
    nl: "singwanan",
    nl_be: "singwanan",
    nmf: "plain",
    nn: "singwanan",
    no: "singwanan",
    nog: "yir",
    non: "singwanan",
    nrf: "keh2n",
    nso: "plain",
    ny: "jimba",
    nyn: "plain",
    nyo: "plain",
    oc: "keh2n",
    och: "plain",
    olo: "plain",
    om: "plain",
    or: "gayati",
    orh: "plain",
    os: "plain",
    osp: "keh2n",
    osx: "singwanan",
    ote: "plain",
    p_dra: "patu",
    pa: "gayati",
    pao: "plain",
    pap: "keh2n",
    paus: "plain",
    pban: "jimba",
    pbb: "plain",
    pdc: "singwanan",
    pl: "peti",
    plg: "plain",
    pll: "plain",
    pms: "keh2n",
    pon: "plain",
    ppl: "plain",
    prs: "plain",
    pt: "keh2n",
    pt_ao: "keh2n",
    pt_br: "keh2n",
    pt_cv: "keh2n",
    pt_mo: "keh2n",
    pt_mz: "keh2n",
    qu: "plain",
    quy: "plain",
    quz: "plain",
    rim: "jimba",
    rm: "keh2n",
    rmy: "plain",
    ro: "keh2n",
    rsk: "peti",
    rtm: "plain",
    ru: "peti",
    rup: "keh2n",
    sa: "gayati",
    sa_edu: "gayati",
    sah: "yir",
    sat: "plain",
    sbp: "jimba",
    sc: "keh2n",
    scn: "keh2n",
    sd: "gayati",
    se: "lavlo",
    sel: "plain",
    sga: "keh2n",
    si: "plain",
    sjd: "lavlo",
    sk: "peti",
    sl: "peti",
    sm: "plain",
    sma: "lavlo",
    smj: "lavlo",
    smn: "lavlo",
    sms: "lavlo",
    sn: "jimba",
    sq: "keh2n",
    sr: "peti",
    srm: "plain",
    srn: "singwanan",
    ssf: "plain",
    st: "plain",
    stq: "singwanan",
    suk: "jimba",
    sv: "singwanan",
    sw: "jimba",
    swb: "jimba",
    syc: "plain",
    szl: "peti",
    ta: "patu",
    te: "patu",
    th: "plain",
    tl: "keh2n",
    tlh: "plain",
    to: "plain",
    tob: "plain",
    tpn: "plain",
    tpy: "plain",
    tr: "plain",
    tsi: "plain",
    tt: "yir",
    ttj: "plain",
    tue: "plain",
    tum: "jimba",
    ty: "plain",
    tyv: "yir",
    tzm: "plain",
    udi: "plain",
    udm: "plain",
    uk: "peti",
    ur: "gayati",
    ve: "jimba",
    vec: "keh2n",
    vep: "plain",
    vi: "haat",
    vi_c: "haat",
    vi_nom: "haat",
    vi_s: "haat",
    vo: "keh2n",
    vro: "laula",
    wa: "keh2n",
    wuu_sz: "chang",
    wuu_wz: "chang",
    xal: "dawu",
    xh: "plain",
    xog: "jimba",
    yao: "jimba",
    yi: "singwanan",
    ykg: "plain",
    yo: "plain",
    yrk: "plain",
    yrl: "plain",
    yue: "chang",
    za: "chang",
    zdj: "plain",
    zh: "chang",
    zh_cd: "chang",
    zh_db: "chang",
    zh_jn: "chang",
    zh_nj: "chang",
    zh_sc: "chang",
    zh_tw: "chang",
    zh_xa: "chang",
    zu: "plain",
    am: "plain",
    ug: "plain",
    kk: "plain",
    az: "plain",
    tg: "plain",
    uz: "plain",
    lo: "plain",
    my: "plain",
    mga: "keh2n",
    got: "singwanan",
    orv: "peti",
    xpr: "plain",
    xum: "keh2n",
    ota: "yir",
    vi_han: "plain",
    p_ine: "singwanan",
    xng: "dawu",
    myz: "plain",
    eu: "plain",
    hak_tw: "chang",
    haw: "plain",
    zh_wenyan_edu: "plain",
    fro: "keh2n",
    la_late: "keh2n",
    ar_ps: "plain",
    wo: "plain",
    yua: "plain",
    mnp: "chang",
    hak_hl: "chang",
    cpx: "chang",
    pi_edu: "gayati",
    fa_clas: "plain",
    ace: "plain",
    oj: "plain",
    sco: "singwanan",
    ohu: "plain",
    omc: "plain",
    pi: "gayati",
    vot: "laula",
    azb: "plain",
    frr: "singwanan",
    ja_kanbun: "plain",
    de_lut: "singwanan",
    en_em: "singwanan",
    es_sgl: "keh2n",
    fr_class: "keh2n",
    qwc: "plain",
    so: "plain",
    ik: "plain",
    myp: "plain",
    lep: "plain",
    pcd: "keh2n",
    pnb: "gayati",
    fra_jer: "keh2n",
    h_vedic: "gayati",
    dv: "plain",
    gv: "plain",
    cop: "plain",
    ak: "plain",
    alt: "yir",
    evn: "plain",
    grt: "plain",
    kok: "gayati",
    mrw: "plain",
    rif: "plain",
    eve: "plain",
    tkl: "plain",
    rhg: "gayati",
    mwl: "keh2n",
    pal: "plain",
    egy: "plain",
    emy: "plain",
    yue_dg: "chang",
    nan_qz: "chang",
    zh_jiao: "chang",
    hsn_hy: "chang",
    zh_cq: "chang",
    zh_hf: "chang",
    zh_km: "chang",
    zh_tj: "chang",
    zh_kf: "chang",
    yue_zs: "chang",
    nan_hai: "chang",
    cjy_lv: "chang",
    gan_yc: "chang",
    gan_ja: "chang",
    it_dan: "keh2n",
    el_kath: "plain",
    ko_mid: "plain",
    ko_em: "plain",
    ja_chu: "plain",
    zh_yuan: "chang",
    zh_jh: "chang",
    ki: "plain",
    kab: "plain",
    umb: "jimba",
    nbl: "plain",
    nhe: "plain",
    maw: "plain",
    urh: "plain",
    ami: "plain",
    ja_oki: "plain",
    dtp_kzj: "plain",
    enq: "plain",
    her: "plain",
    ab: "plain",
    nch: "plain",
    ksh: "singwanan",
    gag: "plain",
    pwn: "plain",
    bi: "singwanan",
    mh: "plain",
    ckv: "plain",
    szy: "plain",
    tsu: "plain",
    tao: "plain",
    pyu: "plain",
    fud: "plain",
    niu: "plain",
    ie: "keh2n",
    fkv: "laula",
    chy: "plain",
    arc: "plain",
    hbo: "plain",
    ojp: "plain",
    zh_tang: "plain",
    sog: "plain",
    hit: "plain",
    wic: "plain",
    rw: "plain",
    tn: "plain",
    ar_lb: "plain",
    mos: "plain",
    dag: "plain",
    ngl: "plain",
    hoc: "plain",
    unr: "plain",
    quc: "plain",
    kmb: "jimba",
    mni: "plain",
    pnt: "plain",
    njo: "plain",
    mdr: "plain",
    crk: "plain",
    cr: "plain",
    acn: "plain",
    cng: "plain",
    pmi: "plain",
    cic: "plain",
    khv: "plain",
    gqu: "plain",
    qxs: "plain",
    bca: "plain",
    yur: "plain",
    zh_han: "plain",
    vi_mid: "haat",
    cmg: "dawu",
    ofs: "singwanan",
    ja_edo: "plain",
    kaw: "plain",
    ts: "jimba",
    mui: "plain",
    nxq: "plain",
    ets: "plain",
    rar: "plain",
    bnn: "plain",
    tay: "plain",
    trv: "plain",
    esu: "plain",
    bm: "plain",
    pqm: "plain",
    wbp: "plain",
    chr: "plain",
    ruq: "keh2n",
    xqa: "plain",
    pmh: "gayati",
    p_tun: "plain",
    ar_sd: "plain",
    ar_lev: "plain",
    ar_sy: "plain",
    hmn: "plain",
    ban: "plain",
    tk: "plain",
    li: "plain",
    iba: "plain",
    crh: "plain",
    tet: "keh2n",
    tsz: "plain",
    cab: "plain",
    fax: "plain",
    yai: "plain",
    toj: "plain",
    chf: "plain",
    hai: "plain",
    p_hmx: "plain",
    akk: "plain",
    p_kor: "plain",
    th_isan: "plain",
    afb: "plain",
    bem: "plain",
    sg: "plain",
    kri: "singwanan",
    rom: "plain",
    bjn: "plain",
    bew: "plain",
    min: "plain",
    mad: "plain",
    pmy: "plain",
    guc: "plain",
    nv: "plain",
    lld: "keh2n",
    gay: "plain",
    dng: "chang",
    win: "plain",
    p_viet: "haat",
    he_mis: "plain",
    txg: "plain",
    pafa: "plain",
    txb: "plain",
    ff: "plain",
    nan_zz: "chang",
    nan_te: "chang",
    dje: "plain",
    bfa: "plain",
    zap: "plain",
    ho: "plain",
    mhy: "plain",
    tcs: "singwanan",
    ygr: "plain",
    jya: "plain",
  },
  routes: {
    singwanan: {"color":"#2563eb","emoji":"🎤","en":"Proto-Germanic *singwaną (sing, singen, sjunga)","ja":"ゲルマン祖語 *singwaną (sing, singen, sjunga)","ko":"게르만 조어 *singwaną (sing, singen, sjunga)","zh":"原始日耳曼语 *singwaną (sing, singen, sjunga)","yue":"原始日耳曼語 *singwaną (sing, singen, sjunga)","vi":"tiếng German nguyên thủy *singwaną (sing, singen, sjunga)","th":"ภาษาเจอร์แมนิกดั้งเดิม *singwaną (sing, singen, sjunga)","id":"Proto-Jermanik *singwaną (sing, singen, sjunga)","hi":"आदि-जर्मनिक *singwaną (sing, singen, sjunga)","de":"urgermanisch *singwaną (sing, singen, sjunga)","fr":"le proto-germanique *singwaną (sing, singen, sjunga)","it":"il protogermanico *singwaną (sing, singen, sjunga)","es":"el protogermánico *singwaną (sing, singen, sjunga)","pt":"o protogermânico *singwaną (sing, singen, sjunga)","ru":"прагерманское *singwaną (sing, singen, sjunga)","uk":"прагерманське *singwaną (sing, singen, sjunga)","ar":"الجرمانية الأم *singwaną (sing، singen، sjunga)","he":"הפרוטו-גרמאנית *singwaną (sing, singen, sjunga)","sw":"Kijerumani asilia *singwaną (sing, singen, sjunga)"},
    keh2n: {"color":"#dc2626","emoji":"🎶","en":"Proto-Indo-European *keh₂n- (cantar, chanter, canu)","ja":"印欧祖語 *keh₂n- (cantar, chanter, canu)","ko":"인도유럽 조어 *keh₂n- (cantar, chanter, canu)","zh":"原始印欧语 *keh₂n- (cantar, chanter, canu)","yue":"原始印歐語 *keh₂n- (cantar, chanter, canu)","vi":"tiếng Ấn-Âu nguyên thủy *keh₂n- (cantar, chanter, canu)","th":"ภาษาอินโด-ยูโรเปียนดั้งเดิม *keh₂n- (cantar, chanter, canu)","id":"Proto-Indo-Eropa *keh₂n- (cantar, chanter, canu)","hi":"आदि-भारोपीय *keh₂n- (cantar, chanter, canu)","de":"urindogermanisch *keh₂n- (cantar, chanter, canu)","fr":"le proto-indo-européen *keh₂n- (cantar, chanter, canu)","it":"il protoindoeuropeo *keh₂n- (cantar, chanter, canu)","es":"el protoindoeuropeo *keh₂n- (cantar, chanter, canu)","pt":"o proto-indo-europeu *keh₂n- (cantar, chanter, canu)","ru":"праиндоевропейское *keh₂n- (cantar, chanter, canu)","uk":"праіндоєвропейське *keh₂n- (cantar, chanter, canu)","ar":"الهندو-أوروبية الأم *keh₂n- (cantar، chanter، canu)","he":"הפרוטו-הודו-אירופית *keh₂n- (cantar, chanter, canu)","sw":"Kihindi-Kiulaya asilia *keh₂n- (cantar, chanter, canu)"},
    peti: {"color":"#7c3aed","emoji":"🪕","en":"Proto-Slavic *pěti (петь, śpiewać, pjevati)","ja":"スラヴ祖語 *pěti (петь, śpiewać, pjevati)","ko":"슬라브 조어 *pěti (петь, śpiewać, pjevati)","zh":"原始斯拉夫语 *pěti (петь, śpiewać, pjevati)","yue":"原始斯拉夫語 *pěti (петь, śpiewać, pjevati)","vi":"tiếng Slav nguyên thủy *pěti (петь, śpiewać, pjevati)","th":"ภาษาสลาฟดั้งเดิม *pěti (петь, śpiewać, pjevati)","id":"Proto-Slavia *pěti (петь, śpiewać, pjevati)","hi":"आदि-स्लाव *pěti (петь, śpiewać, pjevati)","de":"urslawisch *pěti (петь, śpiewać, pjevati)","fr":"le proto-slave *pěti (петь, śpiewać, pjevati)","it":"il protoslavo *pěti (петь, śpiewać, pjevati)","es":"el protoeslavo *pěti (петь, śpiewać, pjevati)","pt":"o proto-eslavo *pěti (петь, śpiewać, pjevati)","ru":"праславянское *pěti (петь, śpiewać, pjevati)","uk":"праслов'янське *pěti (петь, śpiewać, pjevati)","ar":"السلافية الأم *pěti (петь، śpiewać، pjevati)","he":"הפרוטו-סלאבית *pěti (петь, śpiewać, pjevati)","sw":"Kislavoni asilia *pěti (петь, śpiewać, pjevati)"},
    yir: {"color":"#b45309","emoji":"🐎","en":"Proto-Turkic *yïr (йырлау, җырлау, ырдоо)","ja":"テュルク祖語 *yïr (йырлау, җырлау, ырдоо)","ko":"튀르크 조어 *yïr (йырлау, җырлау, ырдоо)","zh":"原始突厥语 *yïr (йырлау, җырлау, ырдоо)","yue":"原始突厥語 *yïr (йырлау, җырлау, ырдоо)","vi":"tiếng Turk nguyên thủy *yïr (йырлау, җырлау, ырдоо)","th":"ภาษาเตอร์กิกดั้งเดิม *yïr (йырлау, җырлау, ырдоо)","id":"Proto-Turkik *yïr (йырлау, җырлау, ырдоо)","hi":"आदि-तुर्की *yïr (йырлау, җырлау, ырдоо)","de":"urtürkisch *yïr (йырлау, җырлау, ырдоо)","fr":"le proto-turc *yïr (йырлау, җырлау, ырдоо)","it":"il prototurco *yïr (йырлау, җырлау, ырдоо)","es":"el prototúrquico *yïr (йырлау, җырлау, ырдоо)","pt":"o prototúrquico *yïr (йырлау, җырлау, ырдоо)","ru":"пратюркское *yïr (йырлау, җырлау, ырдоо)","uk":"пратюркське *yïr (йырлау, җырлау, ырдоо)","ar":"التركية الأم *yïr (йырлау، җырлау، ырдоо)","he":"הפרוטו-טורקית *yïr (йырлау, җырлау, ырдоо)","sw":"Kituruki asilia *yïr (йырлау, җырлау, ырдоо)"},
    dawu: {"color":"#0891b2","emoji":"🏇","en":"Proto-Mongolic *dawu-la- (дуулах, дуулаха, дуулх)","ja":"モンゴル祖語 *dawu-la- (дуулах, дуулаха, дуулх)","ko":"몽골 조어 *dawu-la- (дуулах, дуулаха, дуулх)","zh":"原始蒙古语 *dawu-la- (дуулах, дуулаха, дуулх)","yue":"原始蒙古語 *dawu-la- (дуулах, дуулаха, дуулх)","vi":"tiếng Mông Cổ nguyên thủy *dawu-la- (дуулах, дуулаха, дуулх)","th":"ภาษามองโกลดั้งเดิม *dawu-la- (дуулах, дуулаха, дуулх)","id":"Proto-Mongolik *dawu-la- (дуулах, дуулаха, дуулх)","hi":"आदि-मंगोलियाई *dawu-la- (дуулах, дуулаха, дуулх)","de":"urmongolisch *dawu-la- (дуулах, дуулаха, дуулх)","fr":"le proto-mongol *dawu-la- (дуулах, дуулаха, дуулх)","it":"il protomongolo *dawu-la- (дуулах, дуулаха, дуулх)","es":"el protomongol *dawu-la- (дуулах, дуулаха, дуулх)","pt":"o protomongol *dawu-la- (дуулах, дуулаха, дуулх)","ru":"прамонгольское *dawu-la- (дуулах, дуулаха, дуулх)","uk":"прамонгольське *dawu-la- (дуулах, дуулаха, дуулх)","ar":"المغولية الأم *dawu-la- (дуулах، дуулаха، дуулх)","he":"הפרוטו-מונגולית *dawu-la- (дуулах, дуулаха, дуулх)","sw":"Kimongolia asilia *dawu-la- (дуулах, дуулаха, дуулх)"},
    gayati: {"color":"#ea580c","emoji":"🪷","en":"Sanskrit गायति (CDIAL 4135) (गाना, গাওয়া, ગાવું)","ja":"サンスクリット गायति (CDIAL 4135) (गाना, গাওয়া, ગાવું)","ko":"산스크리트어 गायति (CDIAL 4135) (गाना, গাওয়া, ગાવું)","zh":"梵语 गायति (CDIAL 4135) (गाना, গাওয়া, ગાવું)","yue":"梵語 गायति (CDIAL 4135) (गाना, গাওয়া, ગાવું)","vi":"tiếng Phạn गायति (CDIAL 4135) (गाना, গাওয়া, ગાવું)","th":"ภาษาสันสกฤต गायति (CDIAL 4135) (गाना, গাওয়া, ગાવું)","id":"Sanskerta गायति (CDIAL 4135) (गाना, গাওয়া, ગાવું)","hi":"संस्कृत गायति (CDIAL 4135) (गाना, গাওয়া, ગાવું)","de":"sanskritisch गायति (CDIAL 4135) (गाना, গাওয়া, ગાવું)","fr":"le sanskrit गायति (CDIAL 4135) (गाना, গাওয়া, ગાવું)","it":"il sanscrito गायति (CDIAL 4135) (गाना, গাওয়া, ગાવું)","es":"el sánscrito गायति (CDIAL 4135) (गाना, গাওয়া, ગાવું)","pt":"o sânscrito गायति (CDIAL 4135) (गाना, গাওয়া, ગાવું)","ru":"санскритское गायति (CDIAL 4135) (गाना, গাওয়া, ગાવું)","uk":"санскритське गायति (CDIAL 4135) (गाना, গাওয়া, ગાવું)","ar":"السنسكريتية गायति (CDIAL 4135) (गाना، গাওয়া، ગાવું)","he":"הסנסקריט गायति (CDIAL 4135) (गाना, গাওয়া, ગાવું)","sw":"Kisanskriti गायति (CDIAL 4135) (गाना, গাওয়া, ગાવું)"},
    patu: {"color":"#a16207","emoji":"🌶️","en":"Proto-Dravidian *pāṭu (பாடு, ಹಾಡು, పాడు)","ja":"ドラヴィダ祖語 *pāṭu (பாடு, ಹಾಡು, పాడు)","ko":"드라비다 조어 *pāṭu (பாடு, ಹಾಡು, పాడు)","zh":"原始达罗毗荼语 *pāṭu (பாடு, ಹಾಡು, పాడు)","yue":"原始達羅毗荼語 *pāṭu (பாடு, ಹಾಡು, పాడు)","vi":"tiếng Dravida nguyên thủy *pāṭu (பாடு, ಹಾಡು, పాడు)","th":"ภาษาดราวิเดียนดั้งเดิม *pāṭu (பாடு, ಹಾಡು, పాడు)","id":"Proto-Dravida *pāṭu (பாடு, ಹಾಡು, పాడు)","hi":"आदि-द्रविड़ *pāṭu (பாடு, ಹಾಡು, పాడు)","de":"urdrawidisch *pāṭu (பாடு, ಹಾಡು, పాడు)","fr":"le proto-dravidien *pāṭu (பாடு, ಹಾಡು, పాడు)","it":"il protodravidico *pāṭu (பாடு, ಹಾಡು, పాడు)","es":"el protodravídico *pāṭu (பாடு, ಹಾಡು, పాడు)","pt":"o proto-dravídico *pāṭu (பாடு, ಹಾಡು, పాడు)","ru":"прадравидийское *pāṭu (பாடு, ಹಾಡು, పాడు)","uk":"прадравідійське *pāṭu (பாடு, ಹಾಡು, పాడు)","ar":"الدرافيدية الأم *pāṭu (பாடு، ಹಾಡು، పాడు)","he":"הפרוטו-דרווידית *pāṭu (பாடு, ಹಾಡು, పాడు)","sw":"Kidravidi asilia *pāṭu (பாடு, ಹಾಡು, పాడు)"},
    jimba: {"color":"#65a30d","emoji":"🥁","en":"Proto-Bantu *-jɪ́mba (kuimba, okuyimba, koyémba)","ja":"バントゥー祖語 *-jɪ́mba (kuimba, okuyimba, koyémba)","ko":"반투 조어 *-jɪ́mba (kuimba, okuyimba, koyémba)","zh":"原始班图语 *-jɪ́mba (kuimba, okuyimba, koyémba)","yue":"原始班圖語 *-jɪ́mba (kuimba, okuyimba, koyémba)","vi":"tiếng Bantu nguyên thủy *-jɪ́mba (kuimba, okuyimba, koyémba)","th":"ภาษาบันตูดั้งเดิม *-jɪ́mba (kuimba, okuyimba, koyémba)","id":"Proto-Bantu *-jɪ́mba (kuimba, okuyimba, koyémba)","hi":"आदि-बांटू *-jɪ́mba (kuimba, okuyimba, koyémba)","de":"urbantu *-jɪ́mba (kuimba, okuyimba, koyémba)","fr":"le proto-bantou *-jɪ́mba (kuimba, okuyimba, koyémba)","it":"il protobantu *-jɪ́mba (kuimba, okuyimba, koyémba)","es":"el protobantú *-jɪ́mba (kuimba, okuyimba, koyémba)","pt":"o protobantu *-jɪ́mba (kuimba, okuyimba, koyémba)","ru":"прабантуское *-jɪ́mba (kuimba, okuyimba, koyémba)","uk":"прабантуське *-jɪ́mba (kuimba, okuyimba, koyémba)","ar":"البانتوية الأم *-jɪ́mba (kuimba، okuyimba، koyémba)","he":"הפרוטו-בנטו *-jɪ́mba (kuimba, okuyimba, koyémba)","sw":"Kibantu asilia *-jɪ́mba (kuimba, okuyimba, koyémba)"},
    laula: {"color":"#0d9488","emoji":"❄️","en":"Proto-Finnic *lauladak (laulaa, laulma, loulõ)","ja":"フィン祖語 *lauladak (laulaa, laulma, loulõ)","ko":"핀 조어 *lauladak (laulaa, laulma, loulõ)","zh":"原始芬兰语支 *lauladak (laulaa, laulma, loulõ)","yue":"原始芬蘭語支 *lauladak (laulaa, laulma, loulõ)","vi":"tiếng Finn nguyên thủy *lauladak (laulaa, laulma, loulõ)","th":"ภาษาฟินนิกดั้งเดิม *lauladak (laulaa, laulma, loulõ)","id":"Proto-Finnik *lauladak (laulaa, laulma, loulõ)","hi":"आदि-फ़िनिक *lauladak (laulaa, laulma, loulõ)","de":"urostseefinnisch *lauladak (laulaa, laulma, loulõ)","fr":"le proto-finnique *lauladak (laulaa, laulma, loulõ)","it":"il protofinnico *lauladak (laulaa, laulma, loulõ)","es":"el protofínico *lauladak (laulaa, laulma, loulõ)","pt":"o protofínico *lauladak (laulaa, laulma, loulõ)","ru":"праприбалтийско-финское *lauladak (laulaa, laulma, loulõ)","uk":"прабалтійсько-фінське *lauladak (laulaa, laulma, loulõ)","ar":"الفنلندية الأم *lauladak (laulaa، laulma، loulõ)","he":"הפרוטו-פינית *lauladak (laulaa, laulma, loulõ)","sw":"Kifini asilia *lauladak (laulaa, laulma, loulõ)"},
    lavlo: {"color":"#be185d","emoji":"🛷","en":"Proto-Samic *lāvlōtēk (lávlut, ла̄ввлэ, lávllot)","ja":"サーミ祖語 *lāvlōtēk (lávlut, ла̄ввлэ, lávllot)","ko":"사미 조어 *lāvlōtēk (lávlut, ла̄ввлэ, lávllot)","zh":"原始萨米语 *lāvlōtēk (lávlut, ла̄ввлэ, lávllot)","yue":"原始薩米語 *lāvlōtēk (lávlut, ла̄ввлэ, lávllot)","vi":"tiếng Sami nguyên thủy *lāvlōtēk (lávlut, ла̄ввлэ, lávllot)","th":"ภาษาซามีดั้งเดิม *lāvlōtēk (lávlut, ла̄ввлэ, lávllot)","id":"Proto-Sami *lāvlōtēk (lávlut, ла̄ввлэ, lávllot)","hi":"आदि-सामी *lāvlōtēk (lávlut, ла̄ввлэ, lávllot)","de":"ursamisch *lāvlōtēk (lávlut, ла̄ввлэ, lávllot)","fr":"le proto-same *lāvlōtēk (lávlut, ла̄ввлэ, lávllot)","it":"il protosami *lāvlōtēk (lávlut, ла̄ввлэ, lávllot)","es":"el protosami *lāvlōtēk (lávlut, ла̄ввлэ, lávllot)","pt":"o protossami *lāvlōtēk (lávlut, ла̄ввлэ, lávllot)","ru":"прасаамское *lāvlōtēk (lávlut, ла̄ввлэ, lávllot)","uk":"прасаамське *lāvlōtēk (lávlut, ла̄ввлэ, lávllot)","ar":"السامي الأم *lāvlōtēk (lávlut، ла̄ввлэ، lávllot)","he":"הפרוטו-סאמית *lāvlōtēk (lávlut, ла̄ввлэ, lávllot)","sw":"Kisami asilia *lāvlōtēk (lávlut, ла̄ввлэ, lávllot)"},
    haat: {"color":"#64748b","emoji":"🎵","en":"Proto-Vietic *haːt (hát, 喝)","ja":"ベト祖語 *haːt (hát, 喝)","ko":"비엣 조어 *haːt (hát, 喝)","zh":"原始越芒语 *haːt (hát, 喝)","yue":"原始越芒語 *haːt (hát, 喝)","vi":"tiếng Việt-Mường nguyên thủy *haːt (hát, 喝)","th":"ภาษาเวียตติกดั้งเดิม *haːt (hát, 喝)","id":"Proto-Vietik *haːt (hát, 喝)","hi":"आदि-वियतिक *haːt (hát, 喝)","de":"urvietisch *haːt (hát, 喝)","fr":"le proto-viétique *haːt (hát, 喝)","it":"il protovietico *haːt (hát, 喝)","es":"el protovietico *haːt (hát, 喝)","pt":"o proto-vietico *haːt (hát, 喝)","ru":"правьетское *haːt (hát, 喝)","uk":"правʼєтське *haːt (hát, 喝)","ar":"الفيتية الأم *haːt (hát، 喝)","he":"הפרוטו-וייטית *haːt (hát, 喝)","sw":"Kivietiki asilia *haːt (hát, 喝)"},
    chang: {"color":"#9333ea","emoji":"🏮","en":"Chinese 唱 (唱, ciengq)","ja":"中国語 唱 (唱, ciengq)","ko":"중국어 唱 (唱, ciengq)","zh":"汉语 唱 (唱, ciengq)","yue":"漢語 唱 (唱, ciengq)","vi":"tiếng Hán 唱 (唱, ciengq)","th":"ภาษาจีน 唱 (唱, ciengq)","id":"Tionghoa 唱 (唱, ciengq)","hi":"चीनी 唱 (唱, ciengq)","de":"chinesisch 唱 (唱, ciengq)","fr":"le chinois 唱 (唱, ciengq)","it":"il cinese 唱 (唱, ciengq)","es":"el chino 唱 (唱, ciengq)","pt":"o chinês 唱 (唱, ciengq)","ru":"китайское 唱 (唱, ciengq)","uk":"китайське 唱 (唱, ciengq)","ar":"الصينية 唱 (唱، ciengq)","he":"הסינית 唱 (唱, ciengq)","sw":"Kichina 唱 (唱, ciengq)"},
    plain: {"color":"#94a3b8","emoji":"🔤","en":"a word of its own","ja":"固有の語","ko":"고유어","zh":"自有的词","yue":"自有嘅詞","vi":"từ riêng","th":"คำเฉพาะของภาษา","id":"kata tersendiri","hi":"अपना अलग शब्द","de":"ein eigenes Wort","fr":"un mot propre","it":"una parola propria","es":"una palabra propia","pt":"uma palavra própria","ru":"собственное слово","uk":"власне слово","ar":"كلمة خاصة","he":"מילה משלה","sw":"neno lake lenyewe"},
  },
  data: {
    acf: ["chanté", "ʃãte"],  // en.Wiktionary Antillean Creole entry "chanté" + IPA from spelling as row manjé mãʒe
    ady: ["орэд къэӏон", "warad qaʔʷan"],  // NorthEuraLex орэ́д къэӏо́н [warad + qaʔʷan] (Adyghe, sing)
    af: ["sing", "səŋ"],  // Wiktionary Afrikaans 'sing' /səŋ/ 'to sing'; Afrikaans Swadesh list
    aii: ["ܙܡܪ", "zaːmer"],  // en.wiktionary ܙܡܪ (Assyrian Neo-Aramaic verb ܙܵܡܹܪ: to sing; IPA Standard [zɑːmerː])
    ain: ["シノッチャキ", "sinottɕaki"],  // Wiktionary via kaikki: シノッチャキ / sinotcaki (Ainu verb 'to sing', IPA /si.not.t͡ʃa.ki/); lexibank northeuralex shinotcha-ki 'sing'; IPA in row style (チ = tɕ as in チカㇷ゚)
    an: ["cantar", "kanˈtaɾ"],  // en.Wiktionary Aragonese entry "cantar"
    ang: ["singan", "ˈsiŋɡɑn"],  // Wiktionary Old English singan (to sing, chant) [ˈsiŋ.ɡɑn]; IDS singan (first), IE-CoR singan
    ani: ["кечӏи къору", "ketʃʼi qʼoru"],  // IDS кечІи къору (Andi, sing)
    apw: ["haʼdoʼaał", "haʔdoʔaːɬ"],  // en.Wiktionary Western Apache entry "ha’do’aał" (sing, IPA [xaʔtoʔaːɬ]); ’ written ʼ as in row yoʼįį
    aqc: ["хабус", "χabus"],  // IDS хабус (Archi, sing); WOLD χabus (to sing)
    ar: ["غنى", "ɣannaː"],  // en.wiktionary غنى (Arabic form II verb غَنَّى: to sing); NorthEuraLex غنى [ɣannaː]
    ar_jo: ["غنّى", "ˈɣanna"],  // en.wiktionary غنى, South Levantine Arabic section (verb, head غنّى: to sing; IPA ˈɣan.na)
    ar_ma: ["يغني", "jɣanni"],  // en.wiktionary غنى, Moroccan Arabic section (verb: to sing; non-past يغني yḡanni given in the headword)
    arn: ["üḻkantun", "ɨl̪kantun"],  // WOLD Mapudungun üḻkantun 'to sing'; lexibank IDS ɨlkan-tu 'sing'
    as: ["গোৱা", "ɡʊa"],  // Wiktionary Assamese গোৱা (to sing) /ɡʊɑ/; row writes ɑ as a
    ast: ["cantar", "kanˈtaɾ"],  // en.Wiktionary Asturian entry "cantar"
    av: ["кечӏ ахӏизе", "ketʃʼ aħize"],  // IDS кечІ ахІизе (Avar, sing)
    ba: ["йырлау", "jɯrˈɫaw"],  // Wiktionary entry йырлау (to sing); NorthEuraLex йырлау
    bar: ["singa", "siŋɐ"],  // Wiktionary Bavarian singa (to sing) /ˈsiŋɐ/ (row omits stress)
    bdk: ["къону", "qonu"],  // IDS къону (Budukh, sing)
    be: ["спяваць", "sʲpʲaˈvatsʲ"],  // Wiktionary спяваць (to sing) IPA (tie bar dropped per row); IE-CoR, NorthEuraLex
    bg: ["пея", "ˈpɛjɐ"],  // Wiktionary пея (to sing; 1sg citation like row ям/спя) IPA; IDS péja, IE-CoR, NorthEuraLex
    blc: ["nuyamł", "nujamɬ"],  // en.Wiktionary Nuxalk entry "nuyamlh" (to sing, IPA /nujamɬ/) + IDS Bella Coola SING nuyamł-is (first form)
    blr: ["ka31 pə51", "ka˧˩ pə˥˩"],  // IDS (lexibank/ids) Bulang ka.31 pə.51 (sing) — the IDS list this row is drawn from.
    bn: ["গাওয়া", "ɡaoa"],  // Wiktionary entry গাওয়া (to sing); NorthEuraLex গাওয়া; IE-CoR gāoẏā [ɡaoa]
    br: ["kanañ", "ˈkɑ̃ːnã"],  // en.Wiktionary Breton entry "kanañ" + IDS/NorthEuraLex kanañ (IPA NorthEuraLex [kɑ̃ːnã])
    bs: ["pjevati", "ˈpjeʋati"],  // Wiktionary Serbo-Croatian pjevati (ijekavian, to sing) /pjêʋati/, tone dropped per row
    bsk: ["ġar-", "ʁar"],  // lexibank northeuralex (Burushaski) ġar [ʁar] 'sing'; stem hyphen added as on the row's other verbs (ṣi-, min-)
    bum: ["yia", "jia"],  // lexibank grollemundbantu A74a Bulu yia "sing"
    bxd: ["tʰɔ55", "tʰɔ˥˥"],  // lexibank sagartst Burmish_Bola tʰɔ⁵⁵ (to sing)
    bxr: ["дуулаха", "duːlaxa"],  // Wiktionary entry дуулаха (to sing), IPA /dʊː.la.χa/
    ca: ["cantar", "kənˈta"],  // en.Wiktionary Catalan entry "cantar" + IDS/IE-CoR/NorthEuraLex cantar; IPA Central
    ca_va: ["cantar", "kanˈtaɾ"],  // en.Wiktionary Catalan entry "cantar" + IPA Valencia
    cak: ["bʼixan", "ɓiʃan"],  // en.Wiktionary Kaqchikel entry "bʼixan" (to sing; refs ¿La ütz awäch? p.208, Tijonïk Oxlajuj Aj p.17); intransitive form like row waʼin
    cbk: ["canta", "kanˈta"],  // en.Wiktionary Chavacano entry "canta" + IPA as Wiktionary (k for c)
    cdo: ["唱", "tsʰuɔŋ˨˩˧"],  // lexibank liusinitic (Liu et al. 2007) Fuzhou 唱; en.wiktionary 唱 zh-pron (Fuzhou /t͡sʰuɔŋ²¹³/)
    ce: ["лекха", "leqa"],  // IDS лекха (Chechen, sing; first item); en.wiktionary лекха Etym.2 (Chechen verb: to sing); NorthEuraLex лакха [ləqə]
    ceb: ["kanta", "ˈkanta"],  // Wiktionary entry kanta verb 'to sing'; DiACL Cebuano kanta
    cgg: ["kweshongora", "kweʃoŋɡora"],  // lexibank tls (Tanzania Language Survey) Rukiga kweshongora "sing"; lexibank grollemundbantu JE14 kweʃongora
    cho: ["taloa", "taloːwa"],  // en.Wiktionary Choctaw entry "taloa" (verb: sing) + entry "talowa" (to sing, IPA /taloːwá(h)/, lists taloa as traditional spelling); row uses traditional spelling (impa, ishko); stress dropped as row h
    cjy: ["唱", "tsʰɒ̃˦˥"],  // lexibank liusinitic (Liu et al. 2007) Taiyuan 唱 tsʰɒ̃45; en.wiktionary 唱 zh-pron (Taiyuan /t͡sʰɒ̃⁴⁵/)
    clk: ["ɑ55ɕeŋ55", "ɑ˥˥ɕeŋ˥˥"],  // lexibank suntb Idu ɑ⁵⁵ɕeŋ⁵⁵ sing; sagartst Deng_Yidu same form
    co: ["cantà", "kanˈta"],  // en.Wiktionary Corsican entry "cantà" + Wiktionary /kãˈta/ in row style
    crs: ["sante", "sãte"],  // WOLD Seychelles Creole sante [sãte]
    crt: ["kejnisjen", "kejnisjen"],  // IDS (lexibank ids) Chorote SING -keynisyen
    cs: ["zpívat", "ˈspiːvat"],  // Wiktionary zpívat (to sing) IPA; IE-CoR, NorthEuraLex
    csb: ["spiéwac", "ˈspjevats"],  // Wiktionary Kashubian spiéwac (to chant, to sing) IPA; IE-CoR spiewac (sing)
    cu: ["пѣти", "pæti"],  // Wiktionary OCS пѣти (to sing); IDS pěti, IE-CoR pěti [p æ t i]
    cuk: ["namakke", "namake"],  // constenlachibchan San Blas Kuna SING na-makke; kk→k in IPA as row takke→take
    cv: ["юрла", "jurla"],  // Wiktionary entry юрла (to sing); NorthEuraLex юрла
    cy: ["canu", "ˈkanɨ"],  // en.Wiktionary Welsh entry "canu" + IDS/IE-CoR/NorthEuraLex canu; IPA North Wales
    da: ["synge", "ˈsøŋə"],  // Wiktionary Danish 'synge' /ˈsøŋə/ 'sing'; Danish Swadesh list; IDS synge; IE-CoR/NorthEuraLex synge [søŋə]
    dak: ["dowáŋ", "dowã́"],  // en.Wiktionary Dakota entry "dowáŋ" (intransitive: to sing)
    dar: ["далайикӏес", "dalajikʼes"],  // IDS далайикІес (Dargwa, sing)
    ddo: ["хъалӏа", "qχatɬa"],  // NorthEuraLex хъалӏа [qχatɬa] (Tsez, sing); IDS хъІалІа (Tsez Sagada & Mokok, sing)
    de: ["singen", "ˈzɪŋən"],  // Wiktionary German 'singen' /ˈzɪŋən/ 'to sing'; Swadesh list /ˈzɪŋən/; IDS/IE-CoR/NorthEuraLex singen
    de_at: ["singen", "ˈsɪŋɛn"],  // Wiktionary German 'singen' 'to sing', /ˈsɪŋɛn/ (Austria); Swadesh list; IDS/IE-CoR/NorthEuraLex singen
    de_ch: ["singen", "ˈsɪŋən"],  // Wiktionary German 'singen' /ˈzɪŋən/ 'to sing'; Swadesh list; IDS/IE-CoR/NorthEuraLex singen. Swiss s- as in row sehen [ˈseːən] and Wiktionary See /seː/ (Switzerland)
    de_lu: ["singen", "ˈzɪŋən"],  // Wiktionary German 'singen' /ˈzɪŋən/ 'to sing'; Swadesh list /ˈzɪŋən/; IDS/IE-CoR/NorthEuraLex singen
    dsb: ["spiwaś", "ˈspʲiwaɕ"],  // Wiktionary Lower Sorbian spiwaś (to sing) IPA; IE-CoR, WOLD
    dta: ["do:le-", "doːle"],  // Robbeets Altaic (lexibank robbeetsaltaic) do:le- (Dagur, sing)
    ebu: ["kwina", "kwina"],  // tls Embu SING kwina + grollemundbantu E52_Embu -ina
    ee: ["dzi ha", "dzi ha"],  // Wiktionary entry dzi ha (Ewe; to sing), IPA /d͡zì hà/
    egl: ["cantèr", "kaŋˈtɛːr"],  // Wiktionary Emilian cantèr (to sing) /kaŋˈtɛːr/
    el: ["τραγουδώ", "tɾaɣuˈðo"],  // en.Wiktionary Greek entry "τραγουδώ" + NorthEuraLex/IE-CoR τραγουδώ
    el_grc: ["ᾄδειν", "áːi̯deːn"],  // en.Wiktionary Ancient Greek entry "ᾄδω" + lemma ᾄδω /áːi̯.dɔː/, infinitive per row; accent unchanged; 5th c. BCE Attic IPA
    el_koi: ["ᾄδειν", "ˈadin"],  // Strong's G103 (biblehub) NT attestation; en.Wiktionary Ancient Greek entry "ᾄδω" + 1st c. CE Egyptian-Koine IPA line (the one matching row χείρ kʰir); infinitive per row
    emp: ["trɨ̃ã", "trɨ̃ã"],  // IDS (lexibank ids) Embera SING trɨ̃ã- + hubercolumbian Darién tʰɾɨ̃a
    en: ["sing", "sɪŋ"],  // Wiktionary 'sing' verb 1 (produce musical sounds with one's voice) /ˈsɪŋ/; IDS/IE-CoR/NorthEuraLex/WOLD English sing. Accent vowel as in the row's own cells: king [kɪŋ]
    en_aave: ["sing", "sɪŋ"],  // Wiktionary 'sing' verb 1 (produce musical sounds with one's voice) /ˈsɪŋ/; IDS/IE-CoR/NorthEuraLex/WOLD English sing. Accent vowel as in the row's own cells: king [kɪŋ]
    en_app: ["sing", "sɪŋ"],  // Wiktionary 'sing' verb 1 (produce musical sounds with one's voice) /ˈsɪŋ/; IDS/IE-CoR/NorthEuraLex/WOLD English sing. Accent vowel as in the row's own cells: king [kɪŋ]
    en_au: ["sing", "sɪŋ"],  // Wiktionary 'sing' verb 1 (produce musical sounds with one's voice) /ˈsɪŋ/; IDS/IE-CoR/NorthEuraLex/WOLD English sing. Accent vowel as in the row's own cells: king [kɪŋ]
    en_brum: ["sing", "sɪŋ"],  // Wiktionary 'sing' verb 1 (produce musical sounds with one's voice) /ˈsɪŋ/; IDS/IE-CoR/NorthEuraLex/WOLD English sing. Accent vowel as in the row's own cells: king [kɪŋ]
    en_ca: ["sing", "sɪŋ"],  // Wiktionary 'sing' verb 1 (produce musical sounds with one's voice) /ˈsɪŋ/; IDS/IE-CoR/NorthEuraLex/WOLD English sing. Accent vowel as in the row's own cells: king [kɪŋ]
    en_ck: ["sing", "sɪŋ"],  // Wiktionary 'sing' verb 1 (produce musical sounds with one's voice) /ˈsɪŋ/; IDS/IE-CoR/NorthEuraLex/WOLD English sing. Accent vowel as in the row's own cells: king [kɪŋ]
    en_est: ["sing", "sɪŋ"],  // Wiktionary 'sing' verb 1 (produce musical sounds with one's voice) /ˈsɪŋ/; IDS/IE-CoR/NorthEuraLex/WOLD English sing. Accent vowel as in the row's own cells: king [kɪŋ]
    en_geordie: ["sing", "sɪŋ"],  // Wiktionary 'sing' verb 1 (produce musical sounds with one's voice) /ˈsɪŋ/; IDS/IE-CoR/NorthEuraLex/WOLD English sing. Accent vowel as in the row's own cells: king [kɪŋ]
    en_ie: ["sing", "sɪŋ"],  // Wiktionary 'sing' verb 1 (produce musical sounds with one's voice) /ˈsɪŋ/; IDS/IE-CoR/NorthEuraLex/WOLD English sing. Accent vowel as in the row's own cells: king [kɪŋ]
    en_in: ["sing", "sɪŋ"],  // Wiktionary 'sing' verb 1 (produce musical sounds with one's voice) /ˈsɪŋ/; IDS/IE-CoR/NorthEuraLex/WOLD English sing. Accent vowel as in the row's own cells: king [kɪŋ]
    en_jam: ["sing", "sɪŋ"],  // Wiktionary 'sing' verb 1 (produce musical sounds with one's voice) /ˈsɪŋ/; IDS/IE-CoR/NorthEuraLex/WOLD English sing. Accent vowel as in the row's own cells: king [kɪŋ]
    en_ke: ["sing", "sɪŋ"],  // Wiktionary 'sing' verb 1 (produce musical sounds with one's voice) /ˈsɪŋ/; IDS/IE-CoR/NorthEuraLex/WOLD English sing. Accent vowel as in the row's own cells: king [kɪŋ]
    en_manc: ["sing", "sɪŋ"],  // Wiktionary 'sing' verb 1 (produce musical sounds with one's voice) /ˈsɪŋ/; IDS/IE-CoR/NorthEuraLex/WOLD English sing. Accent vowel as in the row's own cells: king [kɪŋ]
    en_my: ["sing", "sɪŋ"],  // Wiktionary 'sing' verb 1 (produce musical sounds with one's voice) /ˈsɪŋ/; IDS/IE-CoR/NorthEuraLex/WOLD English sing. Accent vowel as in the row's own cells: king [kɪŋ]
    en_ng: ["sing", "sɪŋ"],  // Wiktionary 'sing' verb 1 (produce musical sounds with one's voice) /ˈsɪŋ/; IDS/IE-CoR/NorthEuraLex/WOLD English sing. Accent vowel as in the row's own cells: king [kɪŋ]
    en_ng2: ["sing", "sɪŋ"],  // Wiktionary 'sing' verb 1 (produce musical sounds with one's voice) /ˈsɪŋ/; IDS/IE-CoR/NorthEuraLex/WOLD English sing. Accent vowel as in the row's own cells: king [kɪŋ]
    en_nz: ["sing", "səŋ"],  // Wiktionary 'sing' verb 1 (produce musical sounds with one's voice) /ˈsɪŋ/; IDS/IE-CoR/NorthEuraLex/WOLD English sing. Accent vowel as in the row's own cells: king [kəŋ]
    en_ph: ["sing", "sɪŋ"],  // Wiktionary 'sing' verb 1 (produce musical sounds with one's voice) /ˈsɪŋ/; IDS/IE-CoR/NorthEuraLex/WOLD English sing. Accent vowel as in the row's own cells: king [kɪŋ]
    en_sco: ["sing", "sɪŋ"],  // Wiktionary 'sing' verb 1 (produce musical sounds with one's voice) /ˈsɪŋ/; IDS/IE-CoR/NorthEuraLex/WOLD English sing. Accent vowel as in the row's own cells: king [kɪŋ]
    en_scouse: ["sing", "sɪŋ"],  // Wiktionary 'sing' verb 1 (produce musical sounds with one's voice) /ˈsɪŋ/; IDS/IE-CoR/NorthEuraLex/WOLD English sing. Accent vowel as in the row's own cells: king [kɪŋ]
    en_sg: ["sing", "sɪŋ"],  // Wiktionary 'sing' verb 1 (produce musical sounds with one's voice) /ˈsɪŋ/; IDS/IE-CoR/NorthEuraLex/WOLD English sing. Accent vowel as in the row's own cells: king [kɪŋ]
    en_south: ["sing", "sɪŋ"],  // Wiktionary 'sing' verb 1 (produce musical sounds with one's voice) /ˈsɪŋ/; IDS/IE-CoR/NorthEuraLex/WOLD English sing. Accent vowel as in the row's own cells: king [kɪŋ]
    en_us: ["sing", "sɪŋ"],  // Wiktionary 'sing' verb 1 (produce musical sounds with one's voice) /ˈsɪŋ/; IDS/IE-CoR/NorthEuraLex/WOLD English sing. Accent vowel as in the row's own cells: king [kɪŋ]
    en_wc: ["sing", "sɪŋ"],  // Wiktionary 'sing' verb 1 (produce musical sounds with one's voice) /ˈsɪŋ/; IDS/IE-CoR/NorthEuraLex/WOLD English sing. Accent vowel as in the row's own cells: king [kɪŋ]
    en_wls: ["sing", "sɪŋ"],  // Wiktionary 'sing' verb 1 (produce musical sounds with one's voice) /ˈsɪŋ/; IDS/IE-CoR/NorthEuraLex/WOLD English sing. Accent vowel as in the row's own cells: king [kɪŋ]
    en_yk: ["sing", "sɪŋ"],  // Wiktionary 'sing' verb 1 (produce musical sounds with one's voice) /ˈsɪŋ/; IDS/IE-CoR/NorthEuraLex/WOLD English sing. Accent vowel as in the row's own cells: king [kɪŋ]
    en_za: ["sing", "sɪŋ"],  // Wiktionary 'sing' verb 1 (produce musical sounds with one's voice) /ˈsɪŋ/; IDS/IE-CoR/NorthEuraLex/WOLD English sing. Accent vowel as in the row's own cells: king [kɪŋ]
    enm: ["singen", "ˈsinɡən"],  // Wiktionary Middle English 'syngen' /ˈsinɡən/ 'to sing' (singen listed as its alternative form); Middle English Swadesh list singen /ˈsinɡən/; IDS singen first. Spelling with i as Swadesh list and IDS
    eo: ["kanti", "ˈkanti"],  // Wiktionary kanti (Esperanto 'to sing')
    ers: ["ɡɑ", "ɡɑ˥˥"],  // lexibank suntb Ersu gɑ⁵⁵ sing
    es: ["cantar", "kanˈtaɾ"],  // en.Wiktionary Spanish entry "cantar" + IDS/IE-CoR/NorthEuraLex/Sabor cantar
    es_an: ["cantar", "kanˈtah"],  // en.Wiktionary Spanish entry "cantar" + IDS/IE-CoR/NorthEuraLex/Sabor cantar; pan-Hispanic standard word, IPA per Wiktionary pronunciation in this row's style; final -r rendered as in this row's comer/
    es_ar: ["cantar", "kanˈtaɾ"],  // en.Wiktionary Spanish entry "cantar" + IDS/IE-CoR/NorthEuraLex/Sabor cantar; pan-Hispanic standard word, IPA per Wiktionary pronunciation in this row's style
    es_bo: ["cantar", "kanˈtaɾ"],  // en.Wiktionary Spanish entry "cantar" + IDS/IE-CoR/NorthEuraLex/Sabor cantar; pan-Hispanic standard word, IPA per Wiktionary pronunciation in this row's style
    es_cl: ["cantar", "kanˈtaɾ"],  // en.Wiktionary Spanish entry "cantar" + IDS/IE-CoR/NorthEuraLex/Sabor cantar; pan-Hispanic standard word, IPA per Wiktionary pronunciation in this row's style
    es_co: ["cantar", "kanˈtaɾ"],  // en.Wiktionary Spanish entry "cantar" + IDS/IE-CoR/NorthEuraLex/Sabor cantar; pan-Hispanic standard word, IPA per Wiktionary pronunciation in this row's style
    es_cr: ["cantar", "kanˈtaɾ"],  // en.Wiktionary Spanish entry "cantar" + IDS/IE-CoR/NorthEuraLex/Sabor cantar; pan-Hispanic standard word, IPA per Wiktionary pronunciation in this row's style
    es_cu: ["cantar", "kanˈtaɾ"],  // en.Wiktionary Spanish entry "cantar" + IDS/IE-CoR/NorthEuraLex/Sabor cantar; pan-Hispanic standard word, IPA per Wiktionary pronunciation in this row's style
    es_do: ["cantar", "kanˈta"],  // en.Wiktionary Spanish entry "cantar" + IDS/IE-CoR/NorthEuraLex/Sabor cantar; pan-Hispanic standard word, IPA per Wiktionary pronunciation in this row's style; final -r rendered as in this row's comer/
    es_ec: ["cantar", "kanˈtaɾ"],  // en.Wiktionary Spanish entry "cantar" + IDS/IE-CoR/NorthEuraLex/Sabor cantar; pan-Hispanic standard word, IPA per Wiktionary pronunciation in this row's style
    es_gt: ["cantar", "kanˈtaɾ"],  // en.Wiktionary Spanish entry "cantar" + IDS/IE-CoR/NorthEuraLex/Sabor cantar; pan-Hispanic standard word, IPA per Wiktionary pronunciation in this row's style
    es_hn: ["cantar", "kanˈtaɾ"],  // en.Wiktionary Spanish entry "cantar" + IDS/IE-CoR/NorthEuraLex/Sabor cantar; pan-Hispanic standard word, IPA per Wiktionary pronunciation in this row's style
    es_mx: ["cantar", "kanˈtaɾ"],  // en.Wiktionary Spanish entry "cantar" + IDS/IE-CoR/NorthEuraLex/Sabor cantar; pan-Hispanic standard word, IPA per Wiktionary pronunciation in this row's style
    es_ni: ["cantar", "kanˈtaɾ"],  // en.Wiktionary Spanish entry "cantar" + IDS/IE-CoR/NorthEuraLex/Sabor cantar; pan-Hispanic standard word, IPA per Wiktionary pronunciation in this row's style
    es_pa: ["cantar", "kanˈtaɾ"],  // en.Wiktionary Spanish entry "cantar" + IDS/IE-CoR/NorthEuraLex/Sabor cantar; pan-Hispanic standard word, IPA per Wiktionary pronunciation in this row's style
    es_pe: ["cantar", "kanˈtaɾ"],  // en.Wiktionary Spanish entry "cantar" + IDS/IE-CoR/NorthEuraLex/Sabor cantar; pan-Hispanic standard word, IPA per Wiktionary pronunciation in this row's style
    es_pr: ["cantar", "kanˈtal"],  // en.Wiktionary Spanish entry "cantar" + IDS/IE-CoR/NorthEuraLex/Sabor cantar; pan-Hispanic standard word, IPA per Wiktionary pronunciation in this row's style; final -r rendered as in this row's comer/
    es_py: ["cantar", "kanˈtaɾ"],  // en.Wiktionary Spanish entry "cantar" + IDS/IE-CoR/NorthEuraLex/Sabor cantar; pan-Hispanic standard word, IPA per Wiktionary pronunciation in this row's style
    es_sv: ["cantar", "kanˈtaɾ"],  // en.Wiktionary Spanish entry "cantar" + IDS/IE-CoR/NorthEuraLex/Sabor cantar; pan-Hispanic standard word, IPA per Wiktionary pronunciation in this row's style
    es_uy: ["cantar", "kanˈtaɾ"],  // en.Wiktionary Spanish entry "cantar" + IDS/IE-CoR/NorthEuraLex/Sabor cantar; pan-Hispanic standard word, IPA per Wiktionary pronunciation in this row's style
    es_ve: ["cantar", "kanˈtaɾ"],  // en.Wiktionary Spanish entry "cantar" + IDS/IE-CoR/NorthEuraLex/Sabor cantar; pan-Hispanic standard word, IPA per Wiktionary pronunciation in this row's style
    et: ["laulma", "ˈlɑulmɑ"],  // Wiktionary entry laulma (to sing); IDS laulma
    ewo: ["yia", "jia"],  // lexibank grollemundbantu A72a Ewondo yia "sing"
    fa: ["آواز خواندن", "ʔɒːˈvɒːz xɒːnˈdæn"],  // Wiktionary آواز خواندن (to sing) Iran IPA; NorthEuraLex, IE-CoR, IDS ɑvɑz-xɑndæn
    fi: ["laulaa", "ˈlɑulɑː"],  // Wiktionary entry laulaa (to sing); NorthEuraLex laulaa
    fo: ["syngja", "ˈsɪɲtʃa"],  // Wiktionary Faroese 'syngja' 'to sing'; Faroese Swadesh list; IE-CoR syngja [sɪɲdʒ̊a]; voiceless affricate written tʃ as row síggja [ˈsʊtʃːa]
    fr: ["chanter", "ʃɑ̃te"],  // en.Wiktionary French entry "chanter" + IDS/IE-CoR/NorthEuraLex chanter
    fr_af: ["chanter", "ʃɑ̃te"],  // en.Wiktionary French entry "chanter" + IDS/IE-CoR/NorthEuraLex chanter; standard French word
    fr_be: ["chanter", "ʃɑ̃te"],  // en.Wiktionary French entry "chanter" + IDS/IE-CoR/NorthEuraLex chanter; standard French word
    fr_ch: ["chanter", "ʃɑ̃te"],  // en.Wiktionary French entry "chanter" + IDS/IE-CoR/NorthEuraLex chanter; standard French word
    fr_ci: ["chanter", "ʃɑ̃te"],  // en.Wiktionary French entry "chanter" + IDS/IE-CoR/NorthEuraLex chanter; standard French word
    fr_cm: ["chanter", "ʃɑ̃te"],  // en.Wiktionary French entry "chanter" + IDS/IE-CoR/NorthEuraLex chanter; standard French word
    fr_ht: ["chanter", "ʃɑ̃te"],  // en.Wiktionary French entry "chanter" + IDS/IE-CoR/NorthEuraLex chanter; standard French word
    fr_lu: ["chanter", "ʃɑ̃te"],  // en.Wiktionary French entry "chanter" + IDS/IE-CoR/NorthEuraLex chanter; standard French word
    fr_qc: ["chanter", "ʃãte"],  // en.Wiktionary French entry "chanter" + IDS/IE-CoR/NorthEuraLex chanter; standard French word; row writes ɑ̃ as ã
    fr_sn: ["chanter", "ʃɑ̃te"],  // en.Wiktionary French entry "chanter" + IDS/IE-CoR/NorthEuraLex chanter; standard French word
    frr_amr: ["schong", "ʃɔŋ"],  // Wiktionary North Frisian schong (to sing, Föhr-Amrum) [ʃɔŋ]
    fur: ["cjantâ", "canˈtaː"],  // en.Wiktionary Friulian entry "cjantâ" + IE-CoR cjantâ
    fy: ["sjonge", "ˈsjoŋə"],  // Wiktionary West Frisian 'sjonge' /ˈsjoŋə/ 'to sing'; West Frisian Swadesh list; Wiktionary 'sing' translations
    ga: ["can", "kan̪ˠ"],  // en.Wiktionary Irish entry "can" + IDS/IE-CoR/NorthEuraLex can
    gan: ["唱", "tsʰɔŋ˨˩˧"],  // lexibank liusinitic (Liu et al. 2007) Nanchang 唱 tsʰɔŋ213; en.wiktionary 唱 zh-pron (Nanchang /t͡sʰɔŋ²¹³/)
    gcf: ["chanté", "ʃãte"],  // en.Wiktionary Antillean Creole entry "chanté" + IPA from spelling as row manjé mãʒe
    gcr: ["chanté", "ʃãte"],  // en.Wiktionary Guianese Creole entry "chanté" + IPA from spelling as row manjé mãʒe
    gd: ["seinn", "ʃɤ̃ĩɲ"],  // en.Wiktionary Scottish Gaelic entry "seinn" + IE-CoR seinn
    gez: ["ዘመረ", "zamara"],  // en.wiktionary ዘመረ (Ge'ez verb: to sing)
    gil: ["anene", "anene"],  // DiACL Kiribati anene 'sing'
    gl: ["cantar", "kanˈtaɾ"],  // en.Wiktionary Galician entry "cantar"
    gld: ["дяриори", "dʲariɔri"],  // NorthEuraLex дяриори (Nanai, sing); Robbeets Altaic (lexibank robbeetsaltaic) ʤare-
    gmh: ["singen", "ˈsiŋɡən"],  // Wiktionary Middle High German 'singen' 'to sing'; MHG Swadesh list; IDS singen; IE-CoR singen [siŋɡən]
    gn: ["purahéi", "puɾaˈhei"],  // Wiktionary purahéi (Paraguayan Guarani, verb 'to sing'; IPA /puɾaˈhei/); lexibank IDS pura'hei 'sing'; tuled purahéj
    goh: ["singan", "ˈsiŋɡan"],  // Wiktionary Old High German 'singan' 'to sing'; OHG Swadesh list; IDS (gi)singan; IE-CoR singan [siŋɡan]
    gsw: ["singe", "ˈsɪŋːə"],  // IE-CoR German: Bernese 'singe' [sɪŋːə] sing. Stress mark as row ässe [ˈæsə]
    gu: ["ગાવું", "ɡaːʋũ"],  // Wiktionary entry ગાવું (to sing)
    guz: ["gotera", "ɡoteɾa"],  // tls Gusii SING gotera + grollemundbantu JE42_Gusii -tera
    ha: ["rera waƙa", "ɽéːrà wáːkʼàː"],  // WOLD réerà wáaƙàa [ɽ éeː r à + w áa kʼ àa] (to sing); IDS rera wakˀa (sing)
    hak_cn: ["唱", "tsʰɔŋ˥˧"],  // lexibank liusinitic (Liu et al. 2007) Meixian 唱 tsʰoŋ53; en.wiktionary 唱 zh-pron (Meixian /t͡sʰɔŋ⁵³/)
    hay: ["okuhooya", "okuhoːja"],  // grollemundbantu JE22_Haya ku-hooya + tls Haya (ku)hooya; augment o- as in okulya
    hch: ["kwika", "kʷika"],  // lexibank utoaztecan (Huichol) kwika 'sing'
    he: ["לשיר", "laˈʃiʁ"],  // en.wiktionary שר (Hebrew verb: to sing; conjugation table infinitive לָשִׁיר); NorthEuraLex שר
    hi: ["गाना", "ɡaːnaː"],  // Wiktionary entry गाना Etym.2 verb 'to sing'; NorthEuraLex गाना; IE-CoR gānā
    hr: ["pjevati", "pjêʋati"],  // Wiktionary Serbo-Croatian pjevati (to sing, ijekavian) /pjêʋati/; IE-CoR, NorthEuraLex
    hsb: ["spěwać", "ˈspɪwatʃ"],  // IE-CoR spěwać [s p ɪ w ɑ̈ tʃ] (Sorbian: Upper, sing)
    hsn: ["唱", "tsʰan˦˥"],  // lexibank liusinitic (Liu et al. 2007) Changsha 唱; en.wiktionary 唱 zh-pron (Changsha new-style /t͡sʰan⁴⁵/)
    ht: ["chante", "ʃãte"],  // en.Wiktionary Haitian Creole entry "chante"
    hu: ["énekelni", "ˈeːnɛkɛlni"],  // Wiktionary entry énekel (to sing), infinitive énekelni in its conjugation table; NorthEuraLex énekel
    huz: ["илӏа", "itɬa"],  // IDS илІа (Hunzib, sing)
    hy: ["երգել", "jeɾˈkʰel"],  // Wiktionary Armenian երգել (to sing) Eastern IPA; IE-CoR, NorthEuraLex, IDS
    hy_grab: ["երգեմ", "eɾɡem"],  // Wiktionary Old Armenian երգեմ (to sing); 1sg citation like row ուտեմ
    hyw: ["երգել", "jɛɾˈkʰɛl"],  // Wiktionary Armenian երգել Western [jeɾkʰél]; IE-CoR Western [j ɛ ɾ kʰ ɛ l]
    ia: ["cantar", "kanˈtar"],  // Wiktionary cantar (Interlingua 'to sing', IPA /kanˈtar/)
    id: ["menyanyi", "məˈɲaɲi"],  // WOLD Indonesian menyanyi 'to sing'; DiACL Indonesian menyanyi; Wiktionary menyanyi = active of nyanyi; meN- form as row's melihat
    ilo: ["agkanta", "aɡˈkanta"],  // DiACL Ilokano agkánta 'sing'
    inh: ["лакха", "laqa"],  // IDS лакха (Ingush, sing); en.wiktionary лакха (Ingush verb: to sing)
    io: ["kantar", "kanˈtar"],  // Wiktionary kantar (Ido 'to sing', IPA /kanˈtar/)
    is: ["syngja", "ˈsɪɲca"],  // Wiktionary Icelandic 'syngja' 'to sing'; Icelandic Swadesh list /ˈsinca/; IE-CoR syngja [sɪɲca]; NorthEuraLex [sɪɲcɑ]
    it: ["cantare", "kanˈtaːre"],  // en.Wiktionary Italian entry "cantare" + IDS/IE-CoR/NorthEuraLex cantare; long stressed open vowel as in row
    itl: ["чаӄаʼӆкас", "tʃaqaʔɬkas"],  // NorthEuraLex чаӄа’ӆкас (Itelmen, sing)
    izh: ["laulaa", "ˈlɑulɑː"],  // Wiktionary entry laulaa (Ingrian: to sing)
    ja: ["歌う", "ɯtaɯ"],  // en.wiktionary うたう/歌う ('to sing'); NorthEuraLex 歌う [ɯtaɯ]; WOLD utau; 精選版 日本国語大辞典 (kotobank.jp) うたう【歌】
    ja_hak: ["歌う", "ɯtaɯ"],  // robbeetsaltaic (lexibank) Fukuoka sing = utau; spelling as en.wiktionary 歌う
    ja_heian: ["歌ふ", "utaɸu"],  // 精選版 日本国語大辞典 (kotobank.jp) うたう（うたふ）【歌】[1]①(イ) 源氏物語 若紫 'うたふ'; en.wiktionary うたう (hist. うたふ, bungo yodan)
    jam: ["sing", "sɪŋ"],  // Wiktionary Jamaican Creole 'sing' 'to sing'; Jamaican Creole Swadesh list; IDS (Limonese) sɩŋ. IPA as row king [kɪŋ]
    jbo: ["sanga", "ˈsanɡa"],  // jbovlaste sanga: 'x1 sings/chants x2 to audience x3'
    jiu: ["kɹɐ44", "kɹɐ˦˦"],  // lexibank suntb Jinuo kɹɐ⁴⁴ sing
    jmc: ["nyiimba", "ɲiːmba"],  // grollemundbantu E621B_Machame ɲiimba + tls Machame nyiimba
    jup: ["yamhĩdɔʔ", "jamhĩdɔʔ"],  // WOLD Hup SING yamhĩdɔʔ- (segments j a m h ĩ d ɔ ʔ)
    ka: ["მღერა", "mɣera"],  // en.wiktionary მღერა (Georgian verbal noun of მღერის: singing); NorthEuraLex მღერის (sing)
    kam: ["kwina", "kwina"],  // tls Kamba_kitu SING ina;kwina + grollemundbantu E55_Kamba_Mach (kw)ina
    kca: ["арыты", "ˈarɯtɯ"],  // NorthEuraLex арыты (Northern Khanty, sing); IDS ar̃ɨtɨ
    kde: ["kwimba", "kwimba"],  // lexibank tls (Tanzania Language Survey) Makonde kwimba "sing"; lexibank grollemundbantu P23 Simakonde kwimba "sing"
    kea: ["kanta", "ˈkɐ̃ta"],  // en.Wiktionary Kabuverdianu entry "kanta" + IPA from ALUPEC spelling in row style
    kek: ["bʼichank", "ɓitʃank"],  // WOLD Q'eqchi' SING b'ichank (-k infinitive as row ilok); final kʰ not written, as row
    ket: ["иʼль", "jiʔʎ"],  // Wiktionary entry иʼль Etym. 'song; singing (action nominal)'; NorthEuraLex иʼль 'sing'; WOLD iˀl 'to sing'
    kg: ["kuyimbila", "kujimbila"],  // en.Wiktionary Kongo entry "yimbila" (to sing) + grollemundbantu H16_Kikongo yimbila; infinitive ku- as in kudia
    khb: ["ᦃᧇ", "xap˧˥"],  // English Wiktionary Lü "ᦃᧇ" Etym. 2 v. to sing, /xap̚˧˥/ (via kaikki Lü dump); IDS Tai Lü xap.7 (sing).
    kj: ["okwiimba", "okwiːmba"],  // Wiktionary entry imba (Kwanyama; to sing), infinitive okwiimba given in headword
    kjg: ["təːm", "təːm"],  // Nagaraja et al. Khasian/Palaungic (lexibank/nagarajakhasian) Khmu təːm (to sing).
    kjh: ["сарнирға", "sarnirˈɣa"],  // Wiktionary entry сарнирға (to sing), IPA /sar.nír.ʁa/; Savelyev Turkic sarna
    kjj: ["ликӏуьври", "likʼyvri"],  // IDS ликІуьври (Khinalug, sing)
    kl: ["erinarsorpoq", "eʁinaʁsoʁpoq"],  // Wiktionary entry erinarsorpoq (intransitive: sings); NorthEuraLex erinarsorpoq
    km: ["ច្រៀង", "criəŋ"],  // English Wiktionary Khmer "ច្រៀង" v. to sing, /criəŋ/; sing table ច្រៀង.
    kmc: ["to323", "to˧˨˧"],  // IDS (lexibank/ids) Southern Kam to.323 (sing). Tone 323 = ˧˨˧ as the row's mak323.
    kn: ["ಹಾಡು", "haːɖu"],  // Wiktionary entry ಹಾಡು verb (to sing); NorthEuraLex ಹಾಡು
    ko: ["노래하다", "noɾɛɦada"],  // en.wiktionary 노래하다 ('to sing a song'); NorthEuraLex 노래하다 [noɾɛɦada] 'sing'. 부르다 not used: it means 'sing' only with 노래(를) 부르다 (WT 부르다 sense 4 'to sing, to chant' after call/name)
    ko_bus: ["노래하다", "noɾɛɦada"],  // robbeetsaltaic (lexibank) Southern Gyeongsang sing = nolayha-; spelling en.wiktionary 노래하다
    koi: ["сьывны", "ɕɨvnɨ"],  // NorthEuraLex сьывны (Komi-Permyak, sing)
    kpj: ["awinɨ", "awinɨ"],  // IDS (lexibank ids) Karajá SING awinɨ
    kpv: ["сьывны", "ˈɕɨvnɨ"],  // Wiktionary entry сьывны (to sing); NorthEuraLex сьывны
    kr: ["kaiya yetə", "kaija jetə"],  // WOLD (lexibank wold, Kanuri, Central Kanuri, Yerwa) 'to sing' kàíyà yétə́ (WOLD gives this phrase as the verb SING; 'the song' = káíyá). Tones dropped per row habit.
    krc: ["джырларгъа", "dʒɯrlarˈʁa"],  // Wiktionary entry джырларгъа (to sing, crow); Savelyev Turkic ǰïrla
    krl: ["laulua", "ˈlɑulua"],  // NorthEuraLex laulua (North Karelian, sing)
    ksb: ["kuimba", "kuimba"],  // grollemundbantu G23_Sambaa kuimba + tls Sambaa kuimba
    kum: ["йырламакъ", "jɯrlaˈmaq"],  // Wiktionary entry йырламакъ (to sing); IDS йырламакъ
    kw: ["kana", "ˈkana"],  // en.Wiktionary Cornish entry "kana" + IE-CoR Late Cornish kana; IPA from spelling
    ky: ["ырдоо", "ɯrˈdoː"],  // Wiktionary entry ырдоо (to sing); Savelyev Turkic ïrda
    la: ["canere", "ˈkanere"],  // en.Wiktionary Latin entry "canō" + lemma canō; IDS/IE-CoR canere; Classical IPA in row style
    lad: ["kantar", "kantaɾ"],  // en.Wiktionary Ladino entry "kantar" + IPA from phonemic spelling, row style (no stress)
    lb: ["sangen", "ˈzɑŋən"],  // Wiktionary Luxembourgish 'sangen' /ˈzɑŋən/ 'to sing'; Wiktionary 'sing' translations
    lbe: ["балай тӏун", "balaj tʼun"],  // NorthEuraLex балай тӏун [balaj tʼun] (Lak, sing); IDS балай тІун (Lak, sing)
    lez: ["мани лугьун", "mani luhun"],  // NorthEuraLex мани лугьун [mani luhun]; IDS мани лугьун (Lezgian, sing)
    lg: ["okuyimba", "okujimba"],  // grollemundbantu/tls JE15_Luganda ku-yimba; augment o- as in okulya
    lij: ["cantâ", "kaŋˈtaː"],  // en.Wiktionary Ligurian entry "cantâ"
    liv: ["loulõ", "ˈloulə"],  // Wiktionary entry loulõ (Livonian: to sing); NorthEuraLex loulõ
    lkt: ["lowáŋ", "lowã́"],  // en.Wiktionary Lakota entry "lowáŋ" (to sing); aŋ→ã as row
    lmo: ["cantà", "kãːˈta"],  // en.Wiktionary Lombard entry "cantà" + Milanese IPA; IE-CoR Milanese cantàa
    ln: ["koyémba", "kojémba"],  // en.Wiktionary Lingala entry "yémba" (to sing) + grollemundbantu C36d_Lingala -yémba; infinitive ko- as in kolía
    lt: ["dainuoti", "dɐɪˈnuɔtʲɪ"],  // en.Wiktionary Lithuanian entry "dainuoti" + IDS/IE-CoR/NorthEuraLex dainuoti
    ltg: ["dzīduot", "ˈdzʲiːduɔtʲ"],  // en.Wiktionary Latgalian entry "dzīduot" + IE-CoR [dzʲiːduɔtʲ]
    lus: ["zai", "zai"],  // Wiktionary entry zai, Mizo (to sing); lexibank marrisonnaga/sagartst zai (to sing)
    lv: ["dziedāt", "ˈdziɛdɑːt"],  // en.Wiktionary Latvian entry "dziedāt" + IDS/IE-CoR/NorthEuraLex dziedāt (IPA NorthEuraLex)
    mas: ["arany", "araɲ"],  // Payne & Ole-Kotikash, Maa (Maasai) Dictionary online, pages.uoregon.edu/maasai/Maa Lexicon a-rány v. 'To sing' (a-okó [North] is 'sing about one's exploits', not used). Hyphen/tone dropped as in row v
    mdf: ["морамс", "ˈmorams"],  // Wiktionary entry морамс (to sing), IPA /morɑms/; NorthEuraLex морамс
    mfe: ["sante", "sãte"],  // en.Wiktionary Mauritian Creole entry "sante" + IPA from spelling as row manze mãze
    mg: ["mihira", "miˈhira"],  // WOLD Malagasy mihìra 'to sing'; DiACL Malagasy mi-hira
    mhr: ["мураш", "muˈraʃ"],  // NorthEuraLex мура́ш (Meadow Mari, sing); IDS mu'r̃aš
    mi: ["waiata", "waiata"],  // Wiktionary entry waiata verb 'to sing'; IDS Maori waiata-tia 'sing'
    mk: ["пее", "ˈpɛɛ"],  // Wiktionary пее (to sing; 3sg citation like row јаде) IPA; IE-CoR pee
    ml: ["പാടുക", "paːɖuɡa"],  // Wiktionary entry പാടുക (to sing); NorthEuraLex പാടുക [paːɖuga]
    mlm: ["thja:ŋ5", "tʰjaːŋ˦˦"],  // IDS (lexibank/ids) Mulam thja:ŋ.5 (sing); th written tʰ. Tone 5 = ˦˦ as the row's fa5.
    mn: ["дуулах", "dʊːlax"],  // Wiktionary entry дуулах Etym.2 (to sing)
    mn_cn: ["ᠳᠤᠭᠤᠯᠠᠬᠤ", "duɣulaχu"],  // Wiktionary дуулах (Mongolian), Mongolian-script spelling ᠳᠤᠭᠤᠯᠠᠬᠤ; IPA reads the script, as this row does.
    mnc: ["ᡠᠴᡠᠯᡝᠮᠪᡳ", "utʃuləmbi"],  // Wiktionary entry ᡠᠴᡠᠯᡝᠮᠪᡳ (to sing); NorthEuraLex uculembi
    moc: ["joʔwen", "joʔwen"],  // IDS (lexibank ids) Mocoví SING y-oʔwen
    mqy: ["dere", "dere"],  // DiACL Manggarai dere 'sing'
    mr: ["गाणे", "ɡaːɳe"],  // Wiktionary Marathi गाणे (verb: to sing) /ɡa.ɳe/; IE-CoR gāṇe
    mra: ["rɔŋ phleŋ", "rɔŋ pʰleŋ"],  // IDS (lexibank/ids) Mlabri rɔŋ phleŋ (sing); ph written pʰ as the row's pha dam.
    mrj: ["мыраш", "məraʃ"],  // NorthEuraLex мыраш (Hill Mari, sing)
    ms: ["nyanyi", "ˈɲaɲi"],  // Wiktionary entry nyanyi verb 'to sing', ms-IPA /ˈɲaɲi/; ACD Malay mə-ñañi 'to sing'; base form as row's lihat
    mt: ["kanta", "ˈkanta"],  // en.wiktionary kanta (Maltese verb: to sing; IPA /ˈkan.ta/)
    myv: ["морамс", "morams"],  // Wiktionary entry морамс (to sing); NorthEuraLex морамс; IDS mor̃ams
    nan: ["唱", "tsʰiũ˩˩"],  // en.wiktionary 唱 zh-pron (Hokkien vernacular chhiùⁿ, Taipei /t͡sʰiũ¹¹/); lexibank liusinitic (Liu et al. 2007) Xiamen 唱 tsʰiũ21 (same word)
    nan_xm: ["唱", "tsʰiũ˨˩"],  // lexibank liusinitic (Liu et al. 2007) Xiamen 唱 tsʰiũ21; en.wiktionary 唱 zh-pron (Xiamen /t͡sʰiũ²¹/)
    nap: ["cantà", "kanˈta"],  // en.Wiktionary Neapolitan entry "cantà" + alt. of cantare "to sing"; IE-CoR cantà [kanta]
    nci: ["cuīca", "ˈkʷiːka"],  // Wiktionary cuica (Classical Nahuatl, head cuīca, intr. 'to sing'; IPA /kʷiːka/); lexibank utoaztecan kwiika 'sing'
    nds: ["singen", "ˈzɪŋən"],  // Wiktionary Low German 'singen' 'to sing'; Wiktionary 'sing' translations (Low German: singen). IPA from spelling as row: Sünn [zʏn], swimmen [ˈsvɪmən]
    ne: ["गाउनु", "ɡaːunu"],  // Wiktionary Nepali गाउनु (to sing) [ɡäu̯nu]; IE-CoR gāunu
    nha: ["wada", "wada"],  // lexibank bowernpny (Nhanta) wada- 'sing' (stem; row verbs cited without hyphen, e.g. ngala, nha)
    nio: ["кәйӈиˮся", "kəjŋiʔsʲɐ"],  // NorthEuraLex кәйӈиˮся (Nganasan, sing)
    niv: ["луд", "lud"],  // lexibank northeuralex луд [lud] 'sing' (also лудь); Wiktionary луд 'to sing' (labelled East Sakhalin) — -д citation like иньд/рад
    nl: ["zingen", "ˈzɪŋə"],  // Wiktionary Dutch 'zingen' /ˈzɪ.ŋə(n)/ 'to sing'; Swadesh list ˈzɪŋə; IDS/IE-CoR/NorthEuraLex/WOLD zingen. -n dropped as row eten [ˈeːtə]
    nl_be: ["zingen", "ˈzɪŋən"],  // Wiktionary Dutch 'zingen' /ˈzɪ.ŋə(n)/ 'to sing'; Swadesh list; IDS/IE-CoR/NorthEuraLex/WOLD zingen. -n kept as row eten [ˈeːtən]
    nmf: ["lasa", "lasa"],  // lexibank marrisonnaga Tangkhul lasa (to sing)
    nn: ["syngja", "ˈsʏɲʝɑ"],  // Wiktionary Norwegian Nynorsk 'syngja' /²sʏɲ.ʝɑ/ 'to sing' (synge is listed there as its alternative form; IE-CoR gives synge). a-infinitive as row eta [ˈeːtɑ]
    no: ["synge", "ˈsʏŋə"],  // Wiktionary Norwegian Bokmål 'synge' 'to sing'; NorthEuraLex synge [sʏŋə]; Wiktionary 'sing' translations
    nog: ["йырлав", "jɯrˈlaw"],  // IDS йырлав (Nogai, sing); Savelyev Turkic yïrla
    non: ["syngja", "ˈsyŋɡjɑ"],  // Wiktionary Old Norse 'syngja' 'to sing' (syngva also listed: variant of the same verb); Old Norse Swadesh list syngva, syngja; IE-CoR Old Icelandic syngja [syŋɡja]. ɑ as row eta [ˈetɑ]
    nrf: ["chanter", "ʃɑ̃te"],  // Wiktionary Norman chanter (to sing, Jersey); IPA from spelling
    nso: ["go bina", "ɣo bina"],  // Wiktionary entry bina (Northern Sotho; to sing)
    ny: ["kuimba", "kuimba"],  // en.Wiktionary Chichewa entries "imba" (to sing) and "kuimba" (infinitive of -imba) + grollemundbantu N31_Chewa imba
    nyn: ["kweshongora", "kweʃoŋɡora"],  // lexibank tls (Tanzania Language Survey) Runyankore kweshongora "sing"; lexibank grollemundbantu JE13 kweʃongora
    nyo: ["kwesongora", "kwesoŋɡora"],  // lexibank tls (Tanzania Language Survey) Runyoro kwesongora "sing"; lexibank grollemundbantu JE11 kwesongora
    oc: ["cantar", "kanˈta"],  // en.Wiktionary Occitan entry "cantar" + IPA [kanˈta]
    och: ["歌", "*[k]ˤaj"],  // lexibank sagartst Old Chinese 'to sing' *[k]ˤaj; en.wiktionary 歌 zh-pron (Baxter–Sagart /*[k]ˤaj/)
    olo: ["pajattua", "ˈpajattua"],  // NorthEuraLex pajattua (Olonets Karelian, sing)
    om: ["weeddisuu", "weːdːisuː"],  // en.wiktionary weeddisuu (Oromo verb: to sing)
    or: ["ଗାଇବା", "ɡaːibaː"],  // Wiktionary entry ଗାଇବା (to sing)
    orh: ["dʒaːnda", "dʒaːnda"],  // WOLD dʒa:nda- (Oroqen, to sing); Robbeets Altaic (lexibank robbeetsaltaic) ʤaːndaː-
    os: ["зарын", "zarɨn"],  // Wiktionary Ossetian зарын (to sing); IDS зарын; IE-CoR zaryn
    osp: ["cantar", "kanˈtaɾ"],  // en.Wiktionary Old Spanish entry "cantar" + IE-CoR cantar
    osx: ["singan", "ˈsiŋɡan"],  // Wiktionary Old Saxon 'singan' 'to sing'; IE-CoR singan [siŋɡan]; Wiktionary 'sing' translations
    ote: ["tuhu", "tuhu"],  // WOLD Otomi SING tuhu = sabor
    p_dra: ["*pāṭu", "paːʈu"],  // Wiktionary Reconstruction:Proto-Dravidian/pāṭu (verb 'to sing'); Tamil பாடு page
    pa: ["ਗਾਉਣਾ", "ɡaːʊɳaː"],  // Wiktionary entry ਗਾਉਣਾ (to sing, chant); IE-CoR gāuṇā
    pao: ["tɨnikkwɨ", "tɨnikːwɨ"],  // utoaztecan Northern Paiute SING tɨnikkwɨ
    pap: ["kanta", "kanta"],  // en.Wiktionary Papiamentu entry "kanta" + IPA from phonemic orthography, row style (no stress)
    paus: ["*quyaS", "qujaS"],  // lexibank acd *quyaS 'to sing; song, tune, melody' (PAN)
    pban: ["*-jɪ́mba", "-jɪ́mba"],  // Wiktionary Reconstruction:Proto-Bantu/-jɪ́mba (BLR 3361, 'to sing'); lexibank tls **-yi/mb- 'sing'
    pbb: ["mem", "mem"],  // lexibank ids (Páez) mem- 'sing'; lexibank hubercolumbian mem 'sing'
    pdc: ["singe", "ˈsɪŋə"],  // Wiktionary Pennsylvania German 'singe' 'to sing'. IPA from spelling as row: esse [ˈɛsə], schwimme [ˈʃvɪmə], Sunn [sʊn]
    pl: ["śpiewać", "ˈɕpjɛvatɕ"],  // Wiktionary śpiewać (to sing) IPA; IDS, IE-CoR, NorthEuraLex
    plg: ["dʔonaʁan", "dʔonaʁan"],  // IDS (lexibank ids) Pilagá SING 'd-ʔon-aʁan; y-'oʔon (first form, as row eat de-'keʔe→dekeʔe; same root)
    pll: ["ŋir", "ŋir"],  // Nagaraja et al. Khasian/Palaungic (lexibank/nagarajakhasian) Palaung ŋir (to sing).
    pms: ["canté", "kaŋˈte"],  // en.Wiktionary Piedmontese entry "canté"
    pon: ["koul", "koul"],  // DiACL Ponapean 'sing' koul (first of koul, melikāka)
    ppl: ["takwika", "taˈkʷika"],  // lexibank utoaztecan (Pipil) takwika 'sing'
    prs: ["آواز خواندن", "ɑːwɑːz xɑːndan"],  // Wiktionary Persian آواز خواندن (to sing), Dari formal IPA
    pt: ["cantar", "kɐ̃ˈtaɾ"],  // en.Wiktionary Portuguese entry "cantar" + IDS/IE-CoR/NorthEuraLex cantar; IPA = Wiktionary Portugal
    pt_ao: ["cantar", "kɐ̃ˈtaɾ"],  // en.Wiktionary Portuguese entry "cantar" + IDS/IE-CoR/NorthEuraLex cantar; IPA = Wiktionary Portugal
    pt_br: ["cantar", "kɐ̃ˈtaʁ"],  // en.Wiktionary Portuguese entry "cantar" + IDS/IE-CoR/NorthEuraLex cantar; IPA = Wiktionary Brazil
    pt_cv: ["cantar", "kɐ̃ˈtaɾ"],  // en.Wiktionary Portuguese entry "cantar" + IDS/IE-CoR/NorthEuraLex cantar; IPA = Wiktionary Portugal
    pt_mo: ["cantar", "kɐ̃ˈtaɾ"],  // en.Wiktionary Portuguese entry "cantar" + IDS/IE-CoR/NorthEuraLex cantar; IPA = Wiktionary Portugal
    pt_mz: ["cantar", "kɐ̃ˈtaɾ"],  // en.Wiktionary Portuguese entry "cantar" + IDS/IE-CoR/NorthEuraLex cantar; IPA = Wiktionary Portugal
    qu: ["takiy", "ˈtakij"],  // Wiktionary takiy (Quechua, verb 'to sing'); WOLD Imbabura takina 'to sing'
    quy: ["takiy", "takij"],  // en.Wiktionary Quechua entry "takiy" (verb: to sing; to play an instrument; to dance (Ayacucho))
    quz: ["takiy", "ˈtakij"],  // en.Wiktionary Quechua entry "takiy" (verb: to sing; to play an instrument; to dance (Ayacucho))
    rim: ["uimba", "uimba"],  // grollemundbantu F32_Nyaturucha SING u-imba (Nyaturuwil guimba)
    rm: ["chantar", "tʃanˈtar"],  // en.Wiktionary Romansh entry "chantar" + IPA [tʃanˈtar]
    rmy: ["gilabel", "ɡilabel"],  // DiACL Lovara SING gilabel (also ďilabel), Kelderash gilabal/džilabel; IDS gʸilaba-
    ro: ["a cânta", "a kɨnˈta"],  // en.Wiktionary Romanian entry "cânta" + IE-CoR/WOLD a cânta
    rsk: ["шпивац", "ˈʃpivats"],  // Wiktionary Pannonian Rusyn шпивац (to sing) IPA (tie bar dropped per row)
    rtm: ["maka", "maka"],  // IDS Rotuman maka 'sing'; DiACL maka
    ru: ["петь", "pʲetʲ"],  // Wiktionary петь (to sing) IPA; IDS, IE-CoR, NorthEuraLex
    rup: ["cãntu", "ˈkɨntu"],  // en.Wiktionary Aromanian entry "cãntu" + 1sg citation as row dormu/ved
    sa: ["गायति", "ɡaːjɐti"],  // Wiktionary Sanskrit गायति (to sing) /ɡɑː.jɐ.t̪i/; IDS gāyati, IE-CoR gā-
    sa_edu: ["गायति", "ɡaːjɐti"],  // Wiktionary Sanskrit गायति (to sing); IDS, IE-CoR
    sah: ["ыллаа", "ɯlːaː"],  // Wiktionary entry ыллаа (to sing), IPA /ɨl.lɑː/; NorthEuraLex ыллаа
    sat: ["ᱫᱩᱨᱟᱹᱝ", "durəŋ"],  // English Wiktionary Santali "ᱫᱩᱨᱟᱹᱝ" (durăṅ) v. to sing, [durəŋ] (via kaikki Santali dump).
    sbp: ["kiyimba", "kijimba"],  // grollemundbantu G61_Sangu kiyimba + tls Sangu kiyimba
    sc: ["cantare", "kanˈtare"],  // en.Wiktionary Sardinian entry "cantare" + LSC/Logudorese; IPA from spelling
    scn: ["cantari", "kanˈtari"],  // en.Wiktionary Sicilian entry "cantari"
    sd: ["ڳائڻ", "ɠɑɪɳʊ"],  // Wiktionary entry ڳائڻ (to sing), IPA [ɠɑɪɳʊ]
    se: ["lávlut", "ˈlaːvlut"],  // Wiktionary entry lávlut (to sing); NorthEuraLex lávlut
    sel: ["сумпыӄа", "sumpɨqa"],  // NorthEuraLex сумпыӄа (Northern Selkup, sing); IDS sumpɨḳo
    sga: ["canaid", "ˈkanəðʲ"],  // en.Wiktionary Old Irish entry "canaid" + IE-CoR canaid
    si: ["ගයනවා", "ɡajənəʋaː"],  // Wiktionary entry ගයනවා (to sing); IE-CoR gayanavā
    sjd: ["ла̄ввлэ", "laːvːle"],  // Wiktionary entry ла̄ввлэ (to sing), IPA /ˈlaːvːlɛ/; NorthEuraLex ла̄ввлэ; WOLD lāvvle
    sk: ["spievať", "ˈspɪ̯eʋac"],  // Wiktionary spievať (to sing) IPA; IE-CoR, NorthEuraLex
    sl: ["peti", "ˈpeːti"],  // Wiktionary peti (to sing) /pèːti/; IE-CoR, NorthEuraLex
    sm: ["pese", "pese"],  // DiACL Samoan 'sing' pese (first of pese, fofoŋa, sāusaunoa)
    sma: ["laavlodh", "ˈlɑːβludh"],  // NorthEuraLex laavlodh [l ɑː β l u d h] (Southern Sami, sing)
    smj: ["lávllot", "ˈlavlːuɔt"],  // Wiktionary entry lávllot (to sing); NorthEuraLex lávllot [l a v lː uɔ t]
    smn: ["lávluđ", "ˈlævluð"],  // NorthEuraLex lávluđ [l æ v l u ð] (Inari Sami, sing)
    sms: ["läullad", "ˈlaulːɒd"],  // NorthEuraLex läullad [l au lː ɒ d] (Skolt Sami, sing)
    sn: ["kuimba", "kuimba"],  // grollemundbantu S11_Shona SING -imba; infinitive ku- as in kudya
    sq: ["këndoj", "kənˈdɔj"],  // Wiktionary Albanian këndoj (to sing) /kənˈdɔj/; NorthEuraLex, IE-CoR
    sr: ["певати", "pêʋati"],  // Wiktionary Serbo-Croatian певати/pevati (to sing, ekavian) /pêʋati/
    srm: ["kandá", "kandá"],  // WOLD Saramaccan 'kandá' [k a nd á] 'to sing'. Row writes surface = IPA
    srn: ["singi", "ˈsiŋi"],  // Wiktionary Sranan Tongo 'singi' 'to sing' (verb, first); Sranan Swadesh list. IPA from spelling as row: fisi [ˈfisi], winti [ˈwinti]
    ssf: ["maqaquyash", "maqaqujaθ"],  // ACD Thao ma-qa-quyash 'to sing'; DiACL Thao maqaqú:yiŝ
    st: ["ho bina", "ho bina"],  // en.Wiktionary Sotho entry "bina" (to sing); infinitive ho as in ho ja
    stq: ["sjunge", "ˈsjʊŋə"],  // Wiktionary Saterland Frisian 'sjunge' /ˈsjʊŋə/ 'to sing'
    suk: ["kwimba", "kwimba"],  // grollemundbantu F21_Sukuma kwimba + tls Sukuma kwimba (sing)
    sv: ["sjunga", "ˈɧɵŋːa"],  // Wiktionary Swedish 'sjunga' /²ɧɵŋa/ [²ɧɵŋːa] 'to sing'; Swadesh list; IE-CoR/NorthEuraLex sjunga [ɧɵŋːa]; tonal-accent digit written as ˈ as row äta [ˈɛːta]
    sw: ["kuimba", "kuˈimba"],  // en.Wiktionary Swahili entry "imba" (sw-verb, infinitive kuimba: to sing) + WOLD -imba + grollemundbantu G42_Swahili imba
    swb: ["uhimba", "uhimba"],  // grollemundbantu G44D_Maore SING -hímba; u- as in ula/unwa; tone dropped as in row
    syc: ["ܙܡܪ", "zmar"],  // en.wiktionary ܙܡܪ (Classical Syriac verb: to sing; IPA [z(ə)mar])
    szl: ["śpiywać", "ˈɕpjɪvatɕ"],  // Wiktionary Silesian śpiywać (to sing) IPA
    ta: ["பாடு", "paːɖɯ"],  // Wiktionary entry பாடு (to sing, chant); NorthEuraLex பாடு
    te: ["పాడు", "paːɖu"],  // Wiktionary entry పాడు (to sing); NorthEuraLex పాడు
    th: ["ร้องเพลง", "rɔːŋ˦˥pʰleːŋ˧"],  // English Wiktionary Thai "ร้องเพลง" v. to sing (a song), /rɔːŋ˦˥.pʰleːŋ˧/; IDS rɔ:ŋ.4 phle:ŋ.1 (sing). Bare ร้อง is first glossed "to utter loud sounds: to cry, to roar".
    tl: ["kumanta / umawit", "kumanˈta / ʔuˈmawit"],  // Wiktionary entry kumanta (kumantá) 'to sing' and umawit 'to sing' (both actor-focus like kumain/uminom); DiACL āwit
    tlh: ["bom", "bom"],  // boQwI' data (klingon-assistant-data): bom v. 'sing, chant'
    to: ["hiva", "hiva"],  // Wiktionary entry hiva verb 'to sing'; IDS Tongan hiva 'sing'; DiACL hiva
    tob: ["iʔon", "iʔon"],  // IDS (lexibank ids) Toba SING i-ʔon
    tpn: ["nheʼengar", "ɲeʔeŋaɾ"],  // en.Wiktionary Old Tupi entry "nhe'engar" (to sing) + TuLeD Tupinambá SING ɲeʔeŋgaɾ (IPA = TuLeD segments); ' written ʼ as row ʼu, ʼy
    tpy: ["ual", "ual"],  // IDS (lexibank ids) Trumai SING (ha) ual
    tr: ["şarkı söylemek", "ʃaɾˈkɯ søjleˈmec"],  // Wiktionary entry şarkı söylemek (to sing); NorthEuraLex şarkı söylemek
    tsi: ["liimi", "liːmi"],  // IDS (lexibank ids) Tsimshian SING liimi
    tt: ["җырлау", "ʑɤrˈlaw"],  // NorthEuraLex җырлау [dʑ ɤ r l au] (Tatar, sing)
    ttj: ["kwesongora / kuzina", "kwesoŋɡora / kuzina"],  // lexibank tls (Tanzania Language Survey) Rutooro "kwesongora/kuzina" "sing"; lexibank grollemundbantu JE12 kwesongora; Wiktionary entry zina (Tooro; to sing), IPA /zína/
    tue: ["basa", "baˈsa"],  // IDS (lexibank ids) Tuyuca SING ba'sa; hubercolumbian basá; ' → ˈ as row oko/oˈko
    tum: ["kwimba", "kwimba"],  // Wiktionary entry imba (Tumbuka; to sing); infinitive kwimba per en.wiktionary sing translation (alt=kwimba)
    ty: ["hīmene", "hiːmene"],  // DiACL Tahitian hīmene 'sing'
    tyv: ["ырлаар", "ɯrˈlaːr"],  // Wiktionary entry ырлаар (to sing; stem ырла-); Savelyev Turkic ïrla
    tzm: ["ⵉⵔⵉⵔ", "irir"],  // en.wiktionary ⵉⵔⵉⵔ (Central Atlas Tamazight verb: to sing; IPA /irir/)
    udi: ["маъгъпсун", "maˤʁpsun"],  // IDS маъгъпсун (Udi, sing)
    udm: ["кырӟаны", "kɨrdʑaˈnɨ"],  // Wiktionary entry кырӟаны (to sing); NorthEuraLex кырӟаны; IDS kɩr̃ǰʸanɩ
    uk: ["співати", "sʲpʲiˈʋate"],  // Wiktionary співати (to sing) IPA; IE-CoR, NorthEuraLex
    ur: ["گانا", "ɡaːnaː"],  // Wiktionary entry گانا Etym.2 verb 'to sing'; IE-CoR gānā
    ve: ["u imba", "u imba"],  // en.Wiktionary Venda entry "imba" (to sing) + grollemundbantu S21_Venda -imba; infinitive u as in u ḽa
    vec: ["cantar", "kanˈtar"],  // en.Wiktionary Venetan entry "cantar" + IPA from regular spelling as row (magnàr)
    vep: ["pajatada", "ˈpajatada"],  // NorthEuraLex pajatada (Veps, sing)
    vi: ["hát", "haːt˧˥"],  // English Wiktionary "hát" v. to sing, Hà Nội [haːt̚˧˦]; WOLD hát (to sing). Sắc written ˧˥ as the row's tốt tot˧˥.
    vi_c: ["hát", "haːk˧˦"],  // English Wiktionary "hát" to sing, Huế [haːk̚˦˧˥]; sắc before a stop written ˧˦ as the row's tốt tok˧˦.
    vi_nom: ["喝", "haːt˧˥"],  // English Wiktionary "hát" headword Nôm (咭, 喝, 𠺴, 欱) — first listed.
    vi_s: ["hát", "haːk˧˥"],  // English Wiktionary "hát" to sing, Saigon [haːk̚˦˥]; sắc ˧˥ as the row's thấy.
    vo: ["kanitön", "kaniˈtøn"],  // Wiktionary kanitön (Volapük 'to sing'); final stress as in the row
    vro: ["laulma", "ˈlɑulmɑ"],  // Wiktionary entry laulma (Võro: to sing)
    wa: ["tchanter", "tʃãte"],  // en.Wiktionary Walloon entry "tchanter" + IE-CoR tchanter
    wuu_sz: ["唱", "tsʰɑ̃˥˩˧"],  // lexibank liusinitic (Liu et al. 2007) Suzhou 唱; en.wiktionary 唱 'Dialectal data' table (Phonetic Database of Modern Chinese Dialects; Suzhou tsʰɑ̃513)
    wuu_wz: ["唱", "tɕʰi˦˨"],  // lexibank liusinitic (Liu et al. 2007) Wenzhou 唱 tɕʰi; en.wiktionary 唱 'Dialectal data' table (Phonetic Database of Modern Chinese Dialects; Wenzhou tɕʰi42)
    xal: ["дуулх", "duːlˈxə"],  // Wiktionary entry дуулх verb (to sing), IPA /duːlˈxə/; NorthEuraLex дуулх
    xh: ["ukucula", "ukuǀula"],  // en.Wiktionary Xhosa entry "cula" (to sing) + grollemundbantu S41_Xhosa ukucula
    xog: ["kwemba", "kwemba"],  // lexibank tls (Tanzania Language Survey) Lusoga kw-emba "sing"; lexibank grollemundbantu JE16 Lusoga kw-emba
    yao: ["kwimba", "kwimba"],  // grollemundbantu P21_Yao kw-imba + tls Yao kw-imba
    yi: ["זינגען", "ˈzɪnɡn̩"],  // Wiktionary Yiddish זינגען /ˈzɪn.ɡn̩/ [ˈzɪŋ.ɡŋ̩] 'to sing'; Yiddish Swadesh list zingen
    ykg: ["йахта-", "jaxta"],  // NorthEuraLex йахта- (Northern Yukaghir, sing)
    yo: ["kọrin", "kɔɾĩ"],  // en.Wiktionary Yoruba entry "kọrin" (to sing; kọ + orin "song")
    yrk: ["хыноць", "xɨnoːtsʲ"],  // NorthEuraLex хыноць (Tundra Nenets, sing); IDS xɨnoc̷ʸ
    yrl: ["nheengari", "ɲeːŋˈɡaɾi"],  // Wiktionary nheengari (Nheengatu, 'To sing'); lexibank tuled ɲeeŋgári 'SING'
    yue: ["唱", "tsʰœːŋ˧"],  // lexibank liusinitic (Liu et al. 2007) Guangzhou 唱 tsʰœŋ33; en.wiktionary 唱 zh-pron (Guangzhou–HK /t͡sʰœːŋ³³/)
    za: ["ciengq", "ɕiːŋ˧˥"],  // English Wiktionary Zhuang "ciengq" v. to sing (Sawndip 𰖊 …), /ɕiːŋ˧˥/ (via kaikki Zhuang dump); sing table ciengq.
    zdj: ["uheza", "uheza"],  // grollemundbantu G44a_Ngazija SING -heza + en.Wiktionary English "sing" translation (Ngazidja Comorian heza, alt. uheza); u- as in ulala
    zh: ["唱", "ʈʂʰaŋ˥˩"],  // WOLD chang4 [ʈʂʰaŋ51] 'to sing'; lexibank liusinitic (Liu et al. 2007) Beijing 唱 tʂʰɑŋ51; en.wiktionary 唱 zh-pron (Standard /ʈ͡ʂʰɑŋ⁵¹/); NorthEuraLex gives phrase 唱歌
    zh_cd: ["唱", "tsʰaŋ˨˩˧"],  // lexibank liusinitic (Liu et al. 2007) Chengdu 唱 tsʰaŋ213; en.wiktionary 唱 zh-pron (Chengdu /t͡sʰaŋ²¹³/)
    zh_db: ["唱", "ʈʂʰaŋ˥˧"],  // lexibank liusinitic (Liu et al. 2007) Harbin 唱 tʂʰaŋ53; en.wiktionary 唱 'Dialectal data' table (Phonetic Database of Modern Chinese Dialects; Harbin ʈʂʰaŋ53)
    zh_jn: ["唱", "tʂʰaŋ˨˩"],  // lexibank liusinitic (Liu et al. 2007) Jinan 唱; en.wiktionary 唱 'Dialectal data' table (Phonetic Database of Modern Chinese Dialects; Jinan ʈʂʰaŋ21)
    zh_nj: ["唱", "tʂʰaŋ˦"],  // lexibank liusinitic (Liu et al. 2007) Nanjing 唱; en.wiktionary 唱 'Dialectal data' table (Phonetic Database of Modern Chinese Dialects; Nanjing ʈʂʰaŋ44)
    zh_sc: ["唱", "tsʰaŋ˨˩˧"],  // lexibank liusinitic (Liu et al. 2007) Chengdu 唱 tsʰaŋ213; en.wiktionary 唱 zh-pron (Chengdu /t͡sʰaŋ²¹³/)
    zh_tw: ["唱", "ʈʂʰaŋ˥˩"],  // WOLD chang4 [ʈʂʰaŋ51] 'to sing'; lexibank liusinitic (Liu et al. 2007) Beijing 唱 tʂʰɑŋ51; en.wiktionary 唱 zh-pron (Standard /ʈ͡ʂʰɑŋ⁵¹/); NorthEuraLex gives phrase 唱歌
    zh_xa: ["唱", "tʂʰɑŋ˦˦"],  // lexibank liusinitic (Liu et al. 2007) Xi'an 唱 tʂʰɑŋ44; en.wiktionary 唱 'Dialectal data' table (Phonetic Database of Modern Chinese Dialects; Xi'an ʈʂʰaŋ44)
    zu: ["ukucula", "ukuǀula"],  // en.Wiktionary Zulu entry "cula" (to sing, to chant) + grollemundbantu S42_Zulu -cula; infinitive uku- as in ukudla
    am: ["መዘመር", "məzəmər"],  // en.wiktionary Amharic መዘመር (tr mäzämär) "to sing"; root ዘመረ "to sing; to chant" (< Proto-Semitic *zamar-); Module:Swadesh/data/am መዘመር (sing translations also ዘፈነ). Infinitive as the row's መብላት
    ug: ["ناخشا ئېيتماق", "nɑxˈʃɑ ejtˈmɑq"],  // en.Wiktionary sing translations (Uyghur ئىرلىماق, ناۋا قىلماق, ناخشا ئېيتماق); Savelyev Turkic (lexibank) Uyghur 'sing' naχša eyt (nadzip1968); IPA row style
    kk: ["өлең айту", "øˈleŋ ɑjˈtuw"],  // en.Wiktionary sing translations (Kazakh: өлең айту, өлеңдету); Savelyev Turkic (lexibank) Kazakh 'sing' ayt; IPA from spelling, row style (ішу ɪˈʃuw)
    az: ["oxumaq", "oxuˈmɑx"],  // en.Wiktionary Azerbaijani oxumaq '3. to sing' [oxuˈmɑx]; en.Wiktionary sing translations (oxumaq); NorthEuraLex oxumaq; Savelyev Turkic (lexibank) oχu
    tg: ["сурудан", "suruˈdan"],  // en.Wiktionary Tajik сурудан 'to sing, to chant' /surudan/; en.Wiktionary sing translations (хондан, сурудан кардан); verb stress as row (хӯрдан xɵrˈdan)
    uz: ["kuylamoq", "kujlaˈmɒq"],  // en.Wiktionary sing translations (Uzbek: kuylamoq, qoʻshiq aytmoq); IPA from spelling, row style
    lo: ["ຮ້ອງເພງ", "hɔːŋ˥˨ pʰeːŋ˧˥"],  // English Wiktionary 'sing' translation table Lao ຮ້ອງເພງ, ຮ້ອງ; SEAlang Lao dictionary ຮ້ອງເພງ hɔ̂ːŋpʰéːŋ 'to sing, to perform a song'. Same word as the th row's ร้องเพลง
    my: ["သီချင်းဆို", "θətɕʰɪ́ɴsʰò"],  // en.wiktionary 'sing' translation table Burmese သီချင်းဆို 'lit. say a song'; en.wiktionary သီချင်း n. song /θət͡ɕʰɪ́ɴ/ + ဆို as the row's 'say' ဆို sʰò
    mga: ["canaid", "ˈkanəðʲ"],  // eDIL (dil.ie) s.v. canaid "sings, recites. With céol: cansit ceól, LU 3274 ... Of birds: canaid na héanlaithe séis" https://dil.ie/; IPA: regular Middle Irish orthography, -aid as /əðʲ/ like the row's ithid
    got: ["𐍃𐌹𐌲𐌲𐍅𐌰𐌽", "ˈsiŋɡwan"],  // IE-CoR (Heggarty, Anderson, Scarborough), Gothic 'sing'. Gothic Bible Eph 5:19 (via Wiktionary) "IE-CoR: Gothic sing | siggwan | ˈsiŋɡwan | 𐍃𐌹𐌲𐌲𐍅𐌰𐌽 ; Eph 5:19 '𐍃𐌹𐌲𐌲𐍅𐌰𐌽𐌳𐌰𐌽𐍃 𐌹𐌽 𐌷𐌰𐌹𐍂𐍄𐌰𐌼' = singing ... in your heart" https://iecor.clld.org/; IPA: IE-CoR phonemic transcription
    orv: ["пѣти", "pʲeti"],  // IE-CoR, Old Novgorod 'sing'. ru.wiktionary пѣти (orv), citing the Слово о полку Игореве "IE-CoR: sing | pěti | ˈpʲetʲi | пѣти ; ru.wiktionary: 'петь ... Дѣвици поютъ на Дунаи' (Слово о походе Игоревом)" https://iecor.clld.org/; IPA: ѣ as /ʲe/, as in the row's снѣгъ /snʲeɡŭ/
    xpr: ["bāš-", "baːʃ"],  // IE-CoR, Parthian 'sing' "xpr sing | bāšēd | baːʃeːd | bʾšyd | attested bʾšyd PRS.IND.2PL" https://iecor.clld.org/; IPA: IE-CoR phonemic form, given as a bare stem like the row's eat and drink
    xum: ["kanetu", "ˈkanetu"],  // IE-CoR, Umbrian 'sing' (Iguvine Tables) "xum sing | kanetu | Native script: kanetu (3.sg.imptv., IV 29). Latin script: procanurent" https://iecor.clld.org/; IPA: transliteration read as written, with initial stress like the row's ˈutur. This is the attested imperative form
    ota: ["ایرلامق", "ɯɾlaˈmak"],  // kaikki.org Ottoman Turkish ایرلامق (wiktextract) "Forms: ırlamak [romanization], ارلامق [alternative] ... (transitive) to sing, to produce musical or harmonious sounds with one's voice" https://kaikki.org/dictionary/Ottoman%20Turkish/; IPA: romanization ırlamak, with infinitive stress as in the row's یمك /jeˈmek/ and اولدرمك /øldyrˈmek/
    vi_han: ["歌", "kaː˧˧"],  // Thiều Chửu / Trần Văn Chánh via hvdic.thivien.net "Âm Hán Việt: ca. Thiều Chửu: 'Ngợi hát, như ca thi 歌詩 ngâm thơ'; Trần Văn Chánh: 'Hát: 放聲歌唱 Cất cao tiếng hát'" https://hvdic.thivien.net/whv/歌; IPA: Sino-Vietnamese reading ca (ngang tone), written like the row's 沙 /saː˧˧/
    p_ine: ["*sengʷʰ-", "senɡʷʰ"],  // Wiktionary Reconstruction:Proto-Indo-European/sengʷʰ-, citing Kroonen, Etymological Dictionary of Proto-Germanic s.v. *singwan- p.437 and Beekes EDG s.v. ὀμφή p.1081 "*sengʷʰ- root: # to recite # to sing ... *séngʷʰ-e-ti thematic root present > Proto-Germanic *singwaną" https://en.wiktionary.org/wiki/Reconstruction:Proto-Indo-European/sengʷʰ-; IPA: Reconstruction notation written the way the row writes its roots (lie *legʰ-/leɡʰ, snow *sneygʷʰ-/snejɡʷʰ): root without the hyphen, g→ɡ
    xng: ["ᠳᠠᠭᠤᠯᠠ", "daula"],  // 華夷譯語 (1389), 人事門, zh.wikisource "唱 倒剌" https://zh.wikisource.org/wiki/華夷譯語; IPA: 倒剌 dau-la is the 14th-c. reading of daγula- 'sing', with intervocalic γ already gone. The row does the same for drink: ᠤᠭᠤ/uu. Script spelling daγula, IPA from the transcription
    myz: ["ࡆࡌࡀࡓ", "zmar"],  // Comprehensive Aramaic Lexicon (CAL), entry zmr (a/a) vb. 'to sing' (Drower/Macuch 169b) "zmr (a/a) vb. to sing ... G pəˁal to sing ... Common (except: OA, OfA, BA, MidAr) ... Page refs.: Drower/Macuch: 169b" https://cal.huc.edu/oneentry.php?lemma=zmr%20V&cits=all; IPA: Perfect 3ms zmar from CAL's a/a vowel class, shaped like the row's akal/dmak. CAL gives no separate Mandaic vowel note, so the class is the general one. The verifier should check D/M 169b
    eu: ["abestu", "abes̺tu"],  // English Wiktionary abestu (via kaikki); Basque in the translation table of 'sing' "abestu: to sing. IPA /abes̺tu/ [a.β̞es̺.t̪u]" https://en.wiktionary.org/wiki/abestu; IPA: Wiktionary phonemic IPA; the row uses s̺ the same way (ikus̺i)
    hak_tw: ["唱歌", "tsʰoŋ˥˥ ko˨˦"],  // 臺灣客家語常用詞辭典 (MOE) for 唱 and 歌, via moedict.tw; Wiktionary 唱歌 (Hakka Sixian) "唱：發出歌聲。例：唱山歌。四縣 cong⁵⁵; 歌 四縣 go²⁴; Wiktionary 唱歌 'to sing (songs)' Sixian /t͡sʰoŋ⁵⁵ ko²⁴/" https://www.moedict.tw/h/唱; IPA: MOE Sixian syllables and Wiktionary Sixian IPA, in the row's style (長 tsʰoŋ˩˩)
    haw: ["mele", "mele"],  // English Wiktionary mele (Hawaiian); Hawaiian in the 'sing' translation table "mele verb: to sing, chant; noun: chant, song, poem. IPA /ˈme.le/" https://en.wiktionary.org/wiki/mele; IPA: Wiktionary /ˈme.le/, no stress mark as in the row
    zh_wenyan_edu: ["歌", "kɔː˥"],  // 粵語審音配詞字庫 (CUHK); usage in 論語·述而 「子與人歌而善，必使反之，而後和之」 "歌 g o 1 ... 歌唱, 歌曲 ... 英譯: song, lyrics; sing, chant; 《論語》「子與人歌而善」" https://humanum.arts.cuhk.edu.hk/Lexis/lexi-can/search.php?q=%BAq; IPA: jyutping go1 written in the row's style (火 fɔː˧˥; tone 1 ˥)
    fro: ["chanter", "tʃanˈter"],  // Wiktionary (Old French entry 'chanter') "Old French chanter, from Latin cantāre; IPA /t͡ʃanˈteːɾ/ (/kan-/ northern); # to pray (to God) # to sing" https://en.wiktionary.org/wiki/chanter; IPA: dictionary IPA written in the row's simpler style (laver /laˈver/, mangier /manˈdʒjer/)
    la_late: ["cantare", "kanˈtare"],  // Wiktionary Latin 'canto' (cantō, cantāre, frequentative of canō); Lewis & Short s.v. canto "cantō … From canō 'sing' + -tō (frequentative). # syn. of canō: to sing, recite, play; Descendants: sc cantare, it/co cantà, ro cânta …" https://en.wiktionary.org/wiki/canto; IPA: regular Latin spelling written like the row's infinitives (manducare /manduˈkare/); stress on the long ā of the infinitive ending
    ar_ps: ["يغنّي", "ˈjɣanni"],  // Wiktionary, South Levantine Arabic 'غنّى' (audio al-Lidd), conjugation table "South Levantine Arabic غنّى (ḡanna) II, IPA /ɣan.na/ — to sing. Subjunctive 3sg m يغنّي (yḡanni)" https://en.wiktionary.org/wiki/غنى; IPA: the 3sg subjunctive form yḡanni from the source table, matching the row's form (يضحك ˈjidˤħak)
    wo: ["woy", "wɔj"],  // fr.wiktionary, Wolof entry 'woy' "Wolof: nom woy — chant ou poème chanté; verbe woy — Chanter." https://fr.wiktionary.org/wiki/woy; IPA: regular Wolof spelling: o = /ɔ/ (as in the row's ndox /ndɔx/), y = /j/
    yua: ["kʼaay", "kʼàːj"],  // Wiktionary, Yucatec Maya entry 'kʼaay' "IPA /kʼàːj/ … Noun: a song … Verb (intransitive): to sing" https://en.wiktionary.org/wiki/kʼaay; IPA: dictionary IPA with tone, as the row writes taal /tàːl/
    mnp: ["唱", "tsʰiɔŋ˧˧"],  // en.wiktionary 唱, Jian'ou reading "Northern Min (Jian'ou) Sinological IPA: /t͡sʰiɔŋ³³/" https://en.wiktionary.org/wiki/唱; IPA: dictionary IPA; single-character 唱 as in the other Sinitic rows (zh, gan, hsn, wuu_sz 唱)
    hak_hl: ["唱", "tʃʰoŋ˩˩"],  // en.wiktionary 唱 / 唱歌, Hailu Hakka reading "Hakka (Hailu, incl. Zhudong) Sinological IPA: /t͡ʃʰoŋ¹¹/; 唱歌 /t͡ʃʰoŋ¹¹ ko⁵³/" https://en.wiktionary.org/wiki/唱; IPA: dictionary IPA, tone 11 as in the row (奶 nen˩˩)
    cpx: ["唱", "tsʰieu˦˨"],  // en.wiktionary 唱 and 唱歌, Putian reading "唱 Putian: /t͡sʰieu⁴²/ (also literary /t͡sʰyɒŋ⁴²/); 唱歌 Putian: /t͡sʰieu⁴²⁻⁵⁵ kɒ⁵³³/" https://en.wiktionary.org/wiki/唱歌; IPA: dictionary IPA, colloquial reading (the one used in 唱歌 'sing a song'), citation tone without sandhi as in the row
    pi_edu: ["gāyati", "ɡaːjati"],  // PTS Pali-English Dictionary s.v. Gāyati (via DSAL) "Gāyati [Vedic gai, gāyate] to sing, to recite, often comb. w. naccati to dance; … fut. gāyissati" https://dsal.uchicago.edu/cgi-bin/app/pali_query.py?qs=gāyati; IPA: regular Pali romanization, 3sg present as in the row (hasati /hasati/, dadāti /dadaːti/)
    fa_clas: ["سرودن", "suruːdan"],  // Wiktionary, Persian 'سرودن' (Classical reading from the fa-IPA template; from Middle Persian srūdan, cites MacKenzie) "{{fa-IPA|surūdan}} … Verb سُرودَن — # to sing, chant # to recite # to compose" https://en.wiktionary.org/wiki/سرودن; IPA: classical transliteration surūdan, written like the row's infinitives (مردن murdan, خندیدن xandiːdan)
    ace: ["meulagu", "mɯlaɡu"],  // Wiktionary, Acehnese 'meulagu', citing Daud & Durie 1999 p. 19 "Acehnese, Verb: meulagu — To sing. References: Daud & Durie 1999, page 19" https://en.wiktionary.org/wiki/meulagu; IPA: regular Acehnese spelling eu = /ɯ/, as the row writes it (aneuk /anɯʔ/, seumantông /sɯmantoŋ/)
    oj: ["nagamo", "naɡamo"],  // Ojibwe People's Dictionary, entry nagamo vai "nagamo vai — s/he sings; ninagam 1s ind; nagamo 3s ind; nagamod 3s conj; Stem: /nagamo-/" https://ojibwe.lib.umn.edu/main-entry/nagamo-vai; IPA: regular double-vowel spelling (short vowels only here), as in the row (makwa /makwa/)
    sco: ["sing", "sɪŋ"],  // Dictionaries of the Scots Language (SND) s.v. SING v.1 "SING, verb 1; adverb; noun 1. Scots †forms in pr.p. singan(d) … Scots usages: … singin-cake, singin e'en (Hogmanay, when children went round the doors singing songs for cakes)" https://dsl.ac.uk/entry/snd/sing_v1_adv_n1; IPA: same spelling and vowel as the row's drink /drɪŋk/; DSL gives no special Scots pronunciation for this word
    ohu: ["énekel", "eːnɛkɛl"],  // Új magyar etimológiai szótár (ÚESz), entry ének, derivative ~el "ének ... Sz: ... ~el 1372 u./ Enekleſt [sz.] (JókK. 74) | ~lés 1372 u./ Enekleſt (JókK. 74)" https://uesz.nytud.hu/files/uesz-E.pdf; IPA: Hungarian orthography (é=eː, e=ɛ); 3sg citation form like the row's mond; verb attested via derivative in Jókai Codex
    omc: ["fill", "fiʎ"],  // Urban, M. 2021, Bull. IFEA 50(2), Cuadro 1, row 'sing / cantar' (<fill>, from the De la Carrera 1644 or Middendorf 1892 column; the extracted table does not show which) "sing | cantar | Montjoy <Guchean> | Middendorf (1892) <fill> | Brüning (2004) <gä́tšk>, <kétšk>, <kötšk>" https://doi.org/10.4000/bifea.13465; IPA: Row reads ll as ʎ (mellu /meʎu/); form is from Middendorf 1892 (no Carrera form given in the table) [verifier: I read the article PDF. Cuadro 1 has the row 'sing cantar <Guchean> <fill> <gä́tšk>, <kétšk>, <kötšk>', so the word and its meaning are confirmed. The drafter's]
    pi: ["गायति", "ɡaːjati"],  // Pali Text Society Pali-English Dictionary, via DSAL "Gāyati [Vedic gai, gāyate] to sing, to recite, often comb w. naccati to dance" https://dsal.uchicago.edu/cgi-bin/app/pali_query.py?qs=g%C4%81yati&searchhws=yes&matchtype=exact; IPA: PTS gāyati; row rules y=j (सुरिय /surija), ā=aː, 3sg citation
    vot: ["laula", "ˈlaulɑː"],  // Wiktionary Votic entry (kaikki.org extract) "laula (verb) /ˈlɑu̯lɑː/ :: to sing | to cry" https://en.wiktionary.org/wiki/laula; IPA: Wiktionary /ˈlɑu̯lɑː/ adapted to row style (a for short a, final long ɑː as in kurra /ˈkurɑː)
    azb: ["اوخوماق", "oxuˈmɑɡ"],  // Wiktionary Azerbaijani entry oxumaq (classical Arabic spelling) IPA [oxuˈmɑx]; translation 'sing: oxumaq'" https://en.wiktionary.org/wiki/oxumaq; IPA: Wiktionary [oxuˈmɑx] with row final -ɑɡ convention
    frr: ["schunge", "ˈʃʊŋə"],  // Wiktionary North Frisian entry (Mooring) "schunge (Mooring) [ˈʃʊŋə] to sing" https://en.wiktionary.org/wiki/schunge; IPA: Wiktionary IPA, Mooring-labelled (row is Mooring: wååder, iilj)
    ja_kanbun: ["歌ふ", "ɯtaɯ"],  // デジタル大辞泉 (kotobank) 歌う / 漢字項目 歌 "うた・う〔うたふ〕【歌う／謡う…】［動ワ五（ハ四）］１ 音楽的な高低・調子などをつけて発声する; 歌 ［訓］うた うたう" https://kotobank.jp/word/%E6%AD%8C%E3%81%86; IPA: historical kana うたふ read as row does 食らふ /kɯɾaɯ
    de_lut: ["singen", "ˈzɪŋən"],  // Luther Bible 1545, Exodus 15:1 "JCh wil dem HERRN singen / Denn er hat ein herrliche That gethan" https://www.bibel-online.net/buch/luther_1545_letzte_hand/2_mose/15/; IPA: Row-regular (initial s = z as in Saltz zalts, Sonne ˈzɔnə)
    en_em: ["sing", "siŋ"],  // King James Bible (1611), Exodus 15:1 "I will sing unto the LORD, for he hath triumphed gloriously" https://www.gutenberg.org/cache/epub/10/pg10.txt; IPA: Row-regular: i before ŋ as in drinke driŋk
    es_sgl: ["cantar", "kanˈtaɾ"],  // Cervantes, Don Quijote I (1605) "De esa manera, Antonio, bien podrás hacernos placer de cantar un poco" https://www.gutenberg.org/cache/epub/2000/pg2000.txt; IPA: Row-regular
    fr_class: ["chanter", "ʃɑ̃te"],  // La Fontaine, Fables (1668) "Il entendit chanter un coq du voisinage." https://www.gutenberg.org/cache/epub/56327/pg56327.txt; IPA: Row-regular (manger mɑ̃ʒe)
    qwc: ["takiy", "takij"],  // González Holguín, Vocabulario (1607/1608) "Taquini, o taquicuni. Cantar solo sin baylar … Cantar. Taquini taquicuni." https://archive.org/details/vocabvlario-qqichua-de-holguin-1607; IPA: Holguín Taquini → takiy (row normalisation)
    so: ["hees", "heːs"],  // en.wiktionary heesid / hees (Somali); sing translations 'Somali: heesid' "heesid: From hees (“to sing”) +‎ -id (“the act of”) ... the act of singing; hees f song" https://en.wiktionary.org/wiki/heesid; IPA: regular Somali spelling (ee = eː as hooyo hoːjo); imperative stem as row (cun, qosol)
    ik: ["atuqtuq", "atuqtuq"],  // Seiler, Iñupiatun Eskimo Dictionary (SIL 2012) "atuq- vi. 1) to sing. ... English index: sing, to ~ vi. atuq- (1)." https://static1.squarespace.com/static/58929ed817bffc5e4d930b78/t/61958cc63307101642669087/1637190868466/In%CC%83upiatun+Eskimo+Dictionary%E2%80%94NANA.pdf; IPA: row cites verbs in 3sg intransitive (-tuq after consonant stem, cf. imiqtuq 'drink'); stem atuq- + -tuq; orthography phonemic. Note: inflected citation built by row convention
    myp: ["xisaí", "ʔisaí"],  // Everett 1983, vocabulary appendix (VERBOS) and §verbs; also fr.wiktionary xisaí "cantar ... xi saí; text: xísa- "cantar" [+V] (fr.wikt: xisaí — Chanter.)"; IPA: row orthography rule x=ʔ; verb cited like row's eat xohoái
    lep: ["ᰋᰬᰵ", "tʰeŋ"],  // French Wiktionary, entry ᰋᰬᰵ (lepcha) "ᰋᰬᰵ \tʰeŋ\ (verbe) — Chanter." https://fr.wiktionary.org/wiki/ᰋᰬᰵ; IPA: source IPA
    pcd: ["canter", "kɑ̃te"],  // French Wiktionary, entry canter (picard) "canter (verbe) — Chanter." https://fr.wiktionary.org/wiki/canter; IPA: Picard orthography as used in row: an=ɑ̃ (langue→lɑ̃ɡ), infinitive -er=e (pié→pje)
    pnb: ["گاݨا", "ɡaːɳaː"],  // en.wiktionary گانا (Punjabi), Etymology 2 verb "{{pa-verb|i|gur=ਗਾਣਾ|head=گاݨا}} # to sing; IPA /ɡäː.ɳäː/" https://en.wiktionary.org/wiki/گانا; IPA: Wiktionary IPA /ɡäː.ɳäː/, written as in the row (ɳ, aː)
    fra_jer: ["chanter", "ʃɑ̃ˈte"],  // en.wiktionary chanter (Norman), via kaikki.org "chanter: (Jersey) to sing" https://en.wiktionary.org/wiki/chanter; IPA: regular orthography; the row writes mangi /mɑ̃ˈʒi/ with final stress
    h_vedic: ["गायति", "ɡáːjɐti"],  // en.wiktionary गायति (Sanskrit); fr.wiktionary chanter, translations "{{sa-verb|tr=gā́yati|गै|1|P|present}} # to sing, recite, chant" https://en.wiktionary.org/wiki/गायति; IPA: accented transliteration gā́yati, written in the row style (पिबति píbɐti)
    dv: ["ލަވަކިޔުން", "lavakijun"],  // en.wiktionary ލަވަކިޔުން (Dhivehi) "{{dv-verb}} # to sing; IPA /lavakijun/" https://en.wiktionary.org/wiki/ލަވަކިޔުން; IPA: Wiktionary IPA; verbal noun in -un as in the row (ކެއުން keun)
    gv: ["kiaull", "kʲoːl"],  // en.wiktionary kiaull (Manx); sing, translations "kiaull verb: sing; IPA /kʲoːl/; translations: Manx: kiaull" https://en.wiktionary.org/wiki/kiaull; IPA: Wiktionary IPA
    cop: ["ϩⲱⲥ", "hoːs"],  // en.wiktionary ϩⲱⲥ (Coptic), via kaikki.org "ϩⲱⲥ verb: to sing" https://en.wiktionary.org/wiki/ϩⲱⲥ; IPA: regular Coptic letter values as in the row (ϫⲱ tʃoː, ⲟⲩⲱⲙ uoːm: ⲱ = oː, ϩ = h)
    ak: ["to dwom", "to dʑʷom"],  // en.wiktionary to dwom (Akan), via kaikki.org "to dwom verb: to sing" https://en.wiktionary.org/wiki/to_dwom; IPA: regular Akan orthography (dw = dʑʷ; the row writes ogya as odʑa)
    alt: ["ырдаар", "ɯrˈdaːr"],  // en.wiktionary ырдаар (Southern Altai), via kaikki.org "ырдаар verb: to sing a song" IPA: regular Altai orthography; aorist citation with final stress as in the row (ичер iˈtʃer, келер keˈler)
    evn: ["икэми", "ikəːmiː"],  // en.wiktionary икэми (Evenki), via kaikki.org "икэми verb: to sing; IPA /ikəːmiː/" IPA: Wiktionary IPA
    grt: ["ring·a", "riŋʔa"],  // en.wiktionary ring·a (Garo), via kaikki.org "ring·a verb: to sing" https://en.wiktionary.org/wiki/ring·a; IPA: Garo orthography as in the row (raised dot = ʔ; the row has ringa riŋa 'drink' as a separate word)
    kok: ["गावप", "ɡaːʋəp"],  // en.wiktionary गावप (Konkani), via kaikki.org "गावप verb: to sing; [ɡɑːʋəp]" https://en.wiktionary.org/wiki/गावप; IPA: Wiktionary transcription; same -प infinitive as the row's खावप kʰaːʋəp
    mrw: ["sengal", "səŋal"],  // en.wiktionary sengal (Maranao); sing, translations "Maranao: {{t|mrw|sengal}}; sengal verb: to sing" https://en.wiktionary.org/wiki/sengal; IPA: regular Maranao orthography (e = ə, ng = ŋ); bare root as in the row (kan, minom)
    rif: ["ⵖⴻⵏⵏⴻⵊ", "ɣənːəʒ"],  // WOLD (Kossmann, Tarifiyt Berber) 'to sing'; en.wiktionary Tarifit ɣennej "WOLD: ɣənnəž, segments ɣ ə nː ə ʒ, 'no evidence for borrowing'; Wiktionary: ɣennej [ʁɐn.nəʒ] 'to sing'" https://wold.clld.org/language/7; IPA: WOLD phonemic segments; Tifinagh per row (ⵖ ɣ, ⴻ ə, ⵊ ʒ)
    eve: ["икэдэй", "ikəːdəj"],  // en.wiktionary Even икэдэй (икэ̄дэй) "икэ̄дэй, ikə̄dəj /i.kəː.dəj/ 'to sing'; cognate Evenki икэ̄мӣ"; IPA: Wiktionary IPA; row verb form -дэй as эмдэй
    tkl: ["pehe / lagi", "pehe / laŋi"],  // en.wiktionary Tokelauan pehe and lagi "pehe /ˈpe.he/ 'to sing' (from PPn *pese); lagi [ˈla.ŋi] 'to sing'"; IPA: Wiktionary IPA, stress dropped per row (mātua maːtua)
    rhg: ["gaá", "ɡaː"],  // en.wiktionary Rohingya gaá "gaá (verb) 'sing' (Hanifi 𐴒𐴝𐴦𐴀)"; IPA: row orthography aá = aː (saá saː)
    mwl: ["cantar", "kɐ̃ˈtaɾ"],  // en.wiktionary sing translations: Mirandese cantar "Mirandese: {{t|mwl|cantar}}"; IPA: row orthography: pretonic nasal a = ɐ̃ (eilefante ɐjlɨˈfɐ̃tɨ), final r = ɾ (comer kuˈmeɾ)
    pal: ["𐭮𐭫𐭥𐭲𐭭", "sruːdan"],  // English Wiktionary, Persian سرودن, etymology "From Middle Persian slwtn' (srūdan, “to sing, recite, play”)" https://en.wiktionary.org/wiki/سرودن; IPA: Transcription srūdan given by source; Book Pahlavi slwtn' rendered letter-by-letter (s l w t n, -tn = -dan as in row 𐭧𐭥𐭫𐭲𐭭 xwardan)
    egy: ["𓎛𓎿𓋴𓏭𓀁", "hesi"],  // English Wiktionary, Egyptian ḥsj (verb), headword H-Hz-s-y-A2 "ḥsj, 3ae-inf. verb, 'to sing' (intransitive/transitive); modern Egyptological /hɛsi/, 'hesi'" https://en.wiktionary.org/wiki/ḥsj; IPA: Source's Egyptological pronunciation in row style (ḥ→h, j→i)
    emy: ["kʼay", "kʼaj"],  // Boot, The Updated Preliminary Classic Maya–English Vocabulary (Mesoweb 2009) "k'ay- iv. to sing » K'AY > k'ay- ; k'ayam ag. singer » k'a-ya-ma (CHN T1L Lintel 1)" https://www.mesoweb.com/resources/vocabulary/Vocabulary-2009.01.pdf; IPA: Bare root like row weʼ/way; y=j, ʼ for glottal as in row kʼahkʼ
    yue_dg: ["唱", "tʃʰœŋ˦˦˧"],  // MCPDict 漢語方言發音字典, point 東莞 (char table from 《东莞方言调查报告》) "東莞: 唱 tʃʰœŋ5"; IPA: Point reading; tone number converted via that point's tone table (agrees with row samples 水/火)
    nan_qz: ["唱", "tsʰiũ˦˩"],  // MCPDict 漢語方言發音字典, point 泉州 (char table from 《泉州方言与文化》) "泉州: 唱 tsʰiũ5 ((白)*唱*歌)"; IPA: Point reading; tone number converted via that point's tone table (agrees with row samples 水/火)
    zh_jiao: ["唱", "tʃʰaŋ˦˨"],  // MCPDict 漢語方言發音字典, point 青島 (char table from 《青岛话音档》) "青島: 唱 tʃʰaŋ2"; IPA: Point reading; tone number converted via that point's tone table (agrees with row samples 水/火)
    hsn_hy: ["唱", "tɕʰian˧˨˦"],  // MCPDict 漢語方言發音字典, point 衡陽 (char table from 《湖南省志·第二十五卷·方言志·上册》《衡阳方言》) "衡陽: 唱 tɕʰian5"; IPA: Point reading; tone number converted via that point's tone table (agrees with row samples 水/火)
    zh_cq: ["唱", "tsʰɑŋ˨˩˧"],  // MCPDict 漢語方言發音字典, point 重慶 (char table from 《重庆方言志》《重庆市志》) "重慶: 唱 tsʰɑŋ5"; IPA: Point reading; tone number converted via that point's tone table (agrees with row samples 水/火)
    zh_hf: ["唱", "tʂʰɑ̃˥˩"],  // MCPDict 漢語方言發音字典, point 合肥 (char table from 母語者製表) "合肥: 唱 tʂʰɑ̃5"; IPA: Point reading; tone number converted via that point's tone table (agrees with row samples 水/火)
    zh_km: ["唱", "tʂʰᴀ̃˨˩˨"],  // MCPDict 漢語方言發音字典, point 昆明 (char table from 《现代汉语方言音库·昆明话音档》、复旦中华文明数据中心、语保工程) "昆明: 唱 tʂʰᴀ̃4"; IPA: Point reading; tone number converted via that point's tone table (agrees with row samples 水/火)
    zh_tj: ["唱", "tʂʰɑŋ˥˧"],  // MCPDict 漢語方言發音字典, point 天津 (char table from 《天津话音档》) "天津: 唱 tʂʰɑŋ5 (1)"; IPA: Point reading; tone number converted via that point's tone table (agrees with row samples 水/火)
    zh_kf: ["唱", "tʂʰaŋ˧˩˨"],  // MCPDict 漢語方言發音字典, point 開封 (char table from 《河南开封方言语音研究》) "開封: 唱 tʂʰaŋ5"; IPA: Point reading; tone number converted via that point's tone table (agrees with row samples 水/火)
    yue_zs: ["唱", "tsʰœŋ˧˧"],  // MCPDict 漢語方言發音字典, point 中山 (char table from 自製、《珠江三角洲方言调查报告》、《澳门粤语音系的历史变迁及其成因》) "中山: 唱 tsʰœŋ3"; IPA: Point reading; tone number converted via that point's tone table (agrees with row samples 水/火)
    nan_hai: ["唱", "sio˧˥"],  // MCPDict 漢語方言發音字典, point 海口 (char table from 《海口话音档》) "海口: 唱 sio5 (白)"; IPA: Point reading; tone number converted via that point's tone table (agrees with row samples 水/火)
    cjy_lv: ["唱", "tsʰɔ˥˨"],  // MCPDict 漢語方言發音字典, point 離石 (char table from 《离石方言音系》) "離石: 唱 tsʰɔ5"; IPA: Point reading; tone number converted via that point's tone table (agrees with row samples 水/火)
    gan_yc: ["唱", "tʃʰoŋ˧˧"],  // MCPDict 漢語方言發音字典, point 宜春 (char table from 《宜春话字表》) "宜春: 唱 tʃʰoŋ2"; IPA: Point reading; tone number converted via that point's tone table (agrees with row samples 水/火)
    gan_ja: ["唱", "tsʰɔŋ˩˩"],  // MCPDict 漢語方言發音字典, point 吉安 (char table from 《客赣方言比较研究》) "吉安: 唱 tsʰɔŋ2"; IPA: Point reading; tone number converted via that point's tone table (agrees with row samples 水/火)
    it_dan: ["cantare", "kanˈtare"],  // Enciclopedia Dantesca (Treccani), s.v. cantare "cantare (intr.): 'modulare armonicamente la voce secondo un motivo o un tema musicale'; Pg II 47 'cantavan tutti insieme ad una voce'" https://www.treccani.it/enciclopedia/cantare_(Enciclopedia-Dantesca)/; IPA: Regular Italian orthography, infinitive as in this row (volare /voˈlare/, mangiare /manˈdʒare/)
    el_kath: ["ᾄδω", "ˈaðo"],  // Βικιλεξικό (el.wiktionary), s.v. άδω (Babiniotis 2002) "άδω: μονοτονικό του ᾄδω (αρχαία και καθαρεύουσα), συνηρημένος αττικός τύπος του ἀείδω; μεταφράσεις → τραγουδώ" https://el.wiktionary.org/wiki/άδω; IPA: Modern Greek reading of the polytonic spelling as used by this row (ἀκούω /aˈkuo/): ᾄ = /a/, δ = /ð/
    ko_mid: ["놀애ᄒᆞ다", "nolɦajhʌta"],  // 우리말어휘역사사전 (NIKL), 노래하다 "'노래하다'는 15세기부터 '놀애ᄒᆞ다'와 '눌애ᄒᆞ다'로 나타난다; '오ᄂᆞᆳ나래 도로 슬픈 놀애ᄒᆞ노라' ≪1481 두시언해 23:17ㄴ≫ (今日復悲歌)" https://kdict.korean.go.kr/history/main/searchResultDetail?etymNo=2514; IPA: Row conventions: ㅇ after ㄹ = ɦ (·울에 /ulɦəj/), ㆍ = ʌ, ᄒᆞ다 = hʌta (ᄀᆞᄃᆞᆨᄒᆞ다 /kʌtʌkʰʌta/); source gives no tone marks, left undotted like other undotted row cells
    ko_em: ["노래ᄒᆞ다", "noɾɛhʌda"],  // 우리말어휘역사사전 (NIKL), 노래하다 "18세기 노래ᄒᆞ-: '내 널로 ᄒᆞ야금 노래ᄒᆞ라 ᄒᆞ되' ≪1736 여사서언해 4:37ㄱ≫" https://kdict.korean.go.kr/history/main/searchResultDetail?etymNo=2514; IPA: Row conventions: 모래 /moɾɛ/ (ㅐ = ɛ, intervocalic ㄹ = ɾ), ᄒᆞ = hʌ, voiced -da (ᄎᆞ다 /tɕʰʌda/)
    ja_chu: ["歌ふ", "utaɸu"],  // 普及版 字通 (kotobank), 歌 — 古辞書の訓 (類聚名義抄) "〔名義抄〕歌 ウタ・ウタフ・ウタウタフ／倭歌 ヤマトウタ" https://kotobank.jp/word/歌; IPA: Kana ウタフ with the Middle Japanese ハ-row value ɸ as in this row (食ふ /kuɸu/)
    zh_yuan: ["唱", "tʂʰiaŋ"],  // MCPDict, 中原音韻 column (韻典網 / 小學堂 / nk2028 zhongyuan-data) "中原音韻 唱: tʃʰiaŋ4 / tʂʰiaŋ4 / tʂʰjaŋ4 … (去聲)" https://github.com/osfans/MCPDict; IPA: Second reconstruction column, the one this row uses throughout (水 ʂui, 火 xuɔ, 母 mu); row writes no tones
    zh_jh: ["唱", "tʂʰã˦˦"],  // lexibank liusinitic Nanjing-12_sing-1 tsʰɑ̃⁴⁴ "Nanjing 12_sing 唱 tsʰɑ̃⁴⁴"; IPA: source tone digits to Chao letters [verifier: Confirmed. The row writes the 宕-rhyme after 章-initials as retroflex + ã (长 tʂʰã˩˧, 丈 tʂã˦˦, 站 tʂã˦˦; an earlier verifier note asked for the same). Otherwise 唱 w]
    ki: ["kũina", "koina"],  // en.wiktionary Kikuyu ina (via kaikki.org) "ina verb 'to sing' /ina/" https://en.wiktionary.org/wiki/ina; IPA: Wiktionary /ina/ + the row's infinitive prefix kũ- /ko/ (kũrĩa koɾea, kũnyua koɲua); no Dahl's-law voicing before n
    kab: ["ecnu", "əʃnu"],  // Dallet, Dictionnaire kabyle-français 1982, root CN "+ ecnu ... icennu ; yecna, cniy, ur yecni -eccna | Chanter." https://archive.org/details/dictionnaire-kabyle-francais; IPA: row rules c→ʃ (amcic /amʃiʃ/), e→ə; Dallet citation form like the row's efk/enɣ/ečč
    umb: ["okwimba", "okwimba"],  // W. H. Sanders & W. E. Fay, Vocabulary of the Umbundu Language (1885), archive.org vocabularyumbun00faygoog: 'Imba, v. a., throw; sing.' "Imba, v. a., throw ; sing." https://archive.org/details/vocabularyumbun00faygoog; IPA: infinitive oku- + imba → okw- as the row's okwiya 'come'; Umbundu orthography read as written (okulya /okulja/) [verifier: The archive.org item vocabularyumbun00faygoog is Sanders & Fay, Vocabulary of the Umbundu Language (1885), not Stover; it has 'Imba, v. a., throw; sing.' The in]
    nbl: ["ukuvuma", "ukuvuma"],  // en.wiktionary vuma (Southern Ndebele): 'to agree; to sing' (https://en.wiktionary.org/wiki/vuma) "vuma verb: to sing" https://en.wiktionary.org/wiki/-vuma; IPA: uku- infinitive as in the row; regular spelling [verifier: The surface and IPA are correct, but the source page was wrong: -vuma has no Southern Ndebele section, while 'vuma' lists 'to sing'. The uku- infinitive follows]
    nhe: ["huica", "ˈwika"],  // Wiktionary (en), Eastern Huasteca Nahuatl entry huica, via kaikki.org "huica verb — to sing." https://en.wiktionary.org/wiki/huica; IPA: Row orthography rule: hu = w, c before a = k, penultimate stress (hueyi /ˈweji, tlacua /ˈtɬakʷa)
    maw: ["yuum", "juːm"],  // Webonary Mampruli Dictionary (William Haun, SIL Ghana) "yuum 2 ... v to sing I da kyeoosi ma, n da naa n-zaali i soori, ni sufupeelli, ni yuuma" https://www.webonary.org/mampruli/; IPA: row orthography (y→j, double vowel→ː as in yuuri /juːri)
    urh: ["so", "so"],  // Webonary Urhobo–English dictionary "so 2 Intransitive Verb sing" https://www.webonary.org/urhobo/; IPA: row orthography (plain vowels; verbs as bare stems like eat=re)
    ami: ["romadiw", "romaðiw"],  // 原住民族語言線上詞典 (ILRDF e-dictionary), 阿美語 "romadiw | 唱歌 (also radiw 歌；唱歌)" https://e-dictionary.ilrdf.org.tw/; IPA: row orthography: d=ð (cidal→tsiðal)
    ja_oki: ["うたゆん", "ʔutajuɴ"],  // 国立国語研究所『沖縄語辞典』(Shuri) data "?uta=juN ① 1.（他）歌う。声に節をつけて歌う。" https://mmsrv.ninjal.ac.jp/okinawago/; IPA: dictionary romanization ?utajuN, ?=ʔ, N=ɴ
    dtp_kzj: ["humozou", "humozou"],  // Kadazan dictionary (SIL Webonary 'kadazan') "humozou hozou (to) sing menyanyi" https://www.webonary.org/kadazan/; IPA: regular orthography as in row (z=z: zou)
    enq: ["wee lenge", "weː leŋɡe"],  // Enga dictionary (SIL Webonary 'enga') "wee lenge v sing" https://www.webonary.org/enga/; IPA: row convention ee=eː, ng=ŋɡ (lenge 'eye' leŋɡe)
    her: ["okuimbura", "okuimbura"],  // Viehe, Grammatik des Otjiherero nebst Wörterbuch (1897), archive.org grammatikdesotji00viehuoft "okuimbura kuovanatje ... das Singen der Kinder; eimburiro, Plur. omaimburiro, S., Lied, Gesang; v. imbura." https://archive.org/details/grammatikdesotji00viehuoft; IPA: regular orthography, row infinitive oku- (okuzuva)
    ab: ["ашәаҳәара", "aʃʷaħʷara"],  // Russian Wiktionary (kaikki ru dump), Abkhaz ашәаҳәара "ашәаҳәара verb: петь" IPA: regular orthography: шә=ʃʷ (row анышә anəʃʷ), (row аҳәара aħʷara)
    nch: ["kuika", "ˈkʷika"],  // English Wiktionary (kaikki dump), Central Huasteca Nahuatl kuika "kuika verb: to sing." https://en.wiktionary.org/wiki/kuika; IPA: regular orthography ku+V=kʷ (row kuakuaj kʷakʷah), penultimate stress
    ksh: ["singe", "ˈzɪŋə"],  // koelsch-woerterbuch.de 'singe' ""singe Kölsch – singen Hochdeutsch" (e.g. 'Loss mer singe', 'Wenn mir Kölsche singe')" https://www.koelsch-woerterbuch.de/; IPA: row orthography rules: initial s before a vowel = z (Sonn /zɔn/, Salz /zalts/, sage /ˈzaːɣə/), short i = ɪ and nk/ng = ŋ (drinke /ˈdʁɪŋkə/), final e = ə
    gag: ["çalmaa", "tʃalˈmaː"],  // Rosetta Project Gagauz Swadesh List; fr.wiktionary çalıcı (gagaouze) "Rosetta: "sing: çalmak"; fr.wikt: çalıcı, nom commun, "Chanteur." (agent noun of çal-)" https://archive.org/details/rosettaproject_gag_swadesh-1; IPA: row verb citation -maa = maː with final stress (uçmaa /utʃˈmaː/, kazmaa /kazˈmaː/); ç = tʃ
    pwn: ["semenay", "səmənaj"],  // 原住民族語言線上詞典 (e-dictionary.ilrdf.org.tw), 北排灣語 "semenay | 詞根 semenay | 北排灣語 | 唱歌" https://e-dictionary.ilrdf.org.tw/; IPA: row orthography rules (e→ə, y→j as in row qayaqayam /qajaqajam)
    bi: ["singsing", "siŋsiŋ"],  // Bislama Spelling Dictionary BI-EN v1.1 (bislama.org) "singsing / verb / sing" https://bislama.org/images/dictionary/BislamaSpellingDictionary-BI-EN-v1.1.pdf; IPA: regular orthography, ng→ŋ as in row (tang /taŋ)
    mh: ["al", "ɰælʲ"],  // Abo, Bender, Capelle & DeBrum, Marshallese-English Dictionary (online MED, trussel2.com) "al₁ {hal}. n. al.; v. intr. ... song; music; sing; carol. 'Ej al ke rainiin?' Does she sing today?" http://www.trussel2.com/MOD/MED2A.htm; IPA: MED Bender phonemes {hal} converted with en.wiktionary Module:mh-pronunc (mh-ipa-rows) phonemic output /ɰælʲ/, same system as row (kuuj {kiwij} /kiwitʲ)
    ckv: ["satezay", "satəzaj"],  // 原住民族語言線上詞典 (e-dictionary.ilrdf.org.tw), 噶瑪蘭語 "satezay = 唱歌" https://e-dictionary.ilrdf.org.tw/; IPA: CIP orthography read by the row's rules (e=ə, y=j)
    szy: ["mudadiw", "mudadiw"],  // 原住民族語言線上詞典 (e-dictionary.ilrdf.org.tw), 撒奇萊雅語 "mudadiw = 唱歌" https://e-dictionary.ilrdf.org.tw/; IPA: CIP orthography by the row's rules
    tsu: ["pasunaenva", "pasunaenva"],  // 原住民族語言線上詞典 (e-dictionary.ilrdf.org.tw), 鄒語 "pasunaenva = 唱歌" https://e-dictionary.ilrdf.org.tw/; IPA: CIP orthography by the row's rules
    tao: ["mianoanood", "mianoanood"],  // 原住民族語言線上詞典 (e-dictionary.ilrdf.org.tw), 雅美語 "mianoanood = 唱歌" https://e-dictionary.ilrdf.org.tw/; IPA: CIP orthography by the row's rules
    pyu: ["semenay", "səmənaj"],  // 原住民族語言線上詞典 (e-dictionary.ilrdf.org.tw), 卑南語 (南王卑南語) "semenay [南王卑南語] = 唱歌 (senay 唱歌)" https://e-dictionary.ilrdf.org.tw/; IPA: CIP orthography by the row's mapping (e=ə, y=j); -em- actor form like row mekan, tremekel
    fud: ["sua", "sua"],  // POLLEX, East Futuna, Biggs (Bgs) "PN.SUA.1 | Sua | Sing | (Bgs)" https://pollex.eva.mpg.de/language/east-futuna/; IPA: regular orthography
    niu: ["lologo", "loloŋo"],  // POLLEX, Niue, Sperlich (Sph) "PN.LOLOGO | Lologo | Sing, song | (Sph)" https://pollex.eva.mpg.de/language/niue/; IPA: g = ŋ as in the row (lagi /laŋi)
    ie: ["cantar", "kanˈtar"],  // en.wiktionary Appendix:Interlingue Swadesh list "142 | to sing | cantar" https://en.wiktionary.org/wiki/Appendix:Interlingue_Swadesh_list; IPA: c before a = k; infinitive stressed before the final consonant (trincar trinˈkar)
    fkv: ["laulaat", "ˈlɑulɑːt"],  // Kven–Norwegian dictionary (Nettidigisanat, Giellatekno) "synge (verb) 1. (verb) laulaat 2. (verb) veisata" https://sanat.gtdict-02.uit.no/nob/fkv/?lookup=synge; IPA: Row orthography: a = ɑ, aa = ɑː
    chy: ["némené", "némené"],  // Cheyenne Dictionary (Chief Dull Knife College) "-némené vai. sing, make music. É-néméne. He is singing." https://www.cheyennelanguage.org/dictionary/lexicon.php; IPA: Stem as citation form, letters read as written (row mésehe)
    arc: ["זְמַר", "zmar"],  // Comprehensive Aramaic Lexicon, zmr V "zmr (a/a) vb. to sing — G pəˁal 'to sing', Common (except OA, OfA, BA, MidAr); EchR כל דזמר זימרא" https://cal.huc.edu/oneentry.php?lemma=zmr%20V&cits=all; IPA: G perfect 3ms like row אֲכַל ʔaχal, שְׁתִי ʃtiː (no shewa vowel written in IPA)
    hbo: ["שר", "ʃɔːr"],  // Brown-Driver-Briggs, [שִׁיר] verb (via Bible Hub H7891) "[שִׁיר] verb sing … Qal Perfect 3masculine singular שָׁר Psalm 7:1; Imperfect 3ms יָשִׁיר Exodus 15:1" https://biblehub.com/hebrew/7891.htm; IPA: Qal perfect 3ms like the row's בא bɔː; Tiberian qameṣ = ɔː as in row
    ojp: ["歌ふ", "utapu"],  // 精選版 日本国語大辞典 (kotobank), うた・う うたふ【歌・謡・唄・謳】 "① 声に節を付けて歌詞を唱える。[初出の実例]「この御酒を 醸みけむ人は その鼓 臼に立てて 宇多比 (ウタヒ) つつ 醸みけれかも」(古事記（712）中・歌謡)" https://kotobank.jp/word/%E6%AD%8C%E3%81%86-440093; IPA: phonographic 宇多比 u-ta-pi in the Kojiki song; conclusive utapu with p for later h as the row (pana, papi)
    zh_tang: ["歌", "ka"],  // English Wiktionary 歌, Middle Chinese table (古俄切) "Fanqie 古俄切 Baxter ka ... Edwin Pulleyblank /ka/" https://en.wiktionary.org/wiki/%E6%AD%8C; IPA: Pulleyblank EMC as the row (火 hwa, 果 kwa), tone dropped
    sog: ["srʾw-", "sraːw"],  // IE-CoR, Sogdian, 'sing' "srāw | sraːu̯ | srʾw | cf. MS pʾš- (Indian loanword via Parthian bʾš-)" https://raw.githubusercontent.com/lexibank/iecor/master/cldf/forms.csv; IPA: IE-CoR phonemic; written as a stem with hyphen like the row's verbs (xwr-, xnt-)
    hit: ["𒅖𒄩𒈠𒄿", "isxamai"],  // IE-CoR, Hittite, 'sing' (citing HW² I 121-128) "išḫamai- / išḫami- | native iš-ḫa-ma-i | Cf. HW² I 121-128 s.v. išḫamai- 'singen, besingen'" https://raw.githubusercontent.com/lexibank/iecor/master/cldf/forms.csv; IPA: 3sg. like the row's verbs (𒂊𒆪𒍣 ekutsi); ḫ = x as row (xarsar)
    wic: ["kiraːh", "kiɾaːh"],  // Parks, Douglas R. 1979. The Northern Caddoan Languages: Their Subgrouping and Time Depths. Nebraska History 60:197–213, Table 3 (100-word list; Wichita data from David S. Rood), no. 98 "kira:h" https://history.nebraska.gov/wp-content/uploads/2017/12/doc_publications_NH1979NorthernLang.pdf; IPA: row rule r → ɾ
    rw: ["kuririmba", "kuɾiɾimba"],  // Iriza Kinyarwanda-English and English-Kinyarwanda Dictionary (2006) "kuririmba v. 1 • sing; utter musical sounds; intone; chant" https://archive.org/details/IrizaKinyarwandaEngishAndEnglishKinyarwandaDictionary; IPA: orthography r=ɾ (row style)
    tn: ["go opela", "χo opela"],  // Brown, Secwana Dictionary (English-Secwana part) "Sing, v.i., and t., Opéla; ... dance tune, bina" https://archive.org/details/secwanadictionar00brow; IPA: go = χo as in the row's infinitives; opela by regular orthography
    ar_lb: ["يغنّي", "jɣanni"],  // Crow, Arabic Manual, Syrian dialect (1901), vocabulary in Beirut pronunciation "sing, v. a. bghanni, ghannait, ghanni" https://archive.org/details/cu31924026888903; IPA: Crow's bghanni (present 1sg) changed to the row's 3sg form without b- (ياكل jaːkol). gh = ɣ, nn = geminate.
    mos: ["yɩɩle", "jɪːle"],  // SIL Webonary Mooré dictionary "yɩɩle: chanter | sing" https://cloud-api.webonary.org/v1/search/entry/moore?text=sing; IPA: Row rule: ɩ = ɪ (zɩɩm zɪːm), y = j, doubled vowel = ː.
    dag: ["yili", "jili"],  // Dagbani–English dictionary, SIL Webonary (webonary.org/dagbani), entry yili 4 "yili 4 pl. yinda; yilibu 3 v to sing" https://cloud-api.webonary.org/v1/search/entry/dagbani?text=sing; IPA: Dagbani orthography y=/j/, as in the row (fly=yiɣi /jiɣi/)
    ngl: ["wiipa", "wiːpa"],  // Lomwe–English dictionary, SIL Webonary (webonary.org/lomwe). Its eat olya, drink owurya, water mahi and stone nluku match the row "wiipa 1 v sing" https://cloud-api.webonary.org/v1/search/entry/lomwe?text=sing; IPA: doubled vowel = long vowel. Verb in the o-/w- infinitive like the row's olya, owurya
    hoc: ["durang", "duraŋ"],  // Burrows, Ho Grammar with Vocabulary (1915), archive.org hogrammarwithvoc00burruoft "durang - to sing (list of verbs used intransitively); song (n. i.) ... durang" https://archive.org/details/hogrammarwithvoc00burruoft; IPA: ng=/ŋ/; romanization read letter for letter, as in the row (eat jom /dʒom/)
    unr: ["durang", "duraŋ"],  // Bhaduri, A Mundari-English Dictionary (1931) "Duràṅg—song; to sing. Varieties of songs are: Gena, Jadur, Japi ..." https://archive.org/details/dli.calcutta.10338; IPA: ṅg/ng=/ŋ/; the grave accent on a is left out, as the row writes plain letters
    quc: ["bʼixonik", "ɓiʃonik"],  // Christenson, K'iche'-English Dictionary (FAMSI) "bixonik (v) to sing; to sigh" http://www.famsi.org/mayawriting/dictionary/christenson/quidic_complete.pdf; IPA: b → bʼ /ɓ/; x=/ʃ/ as in the row (xikin /ʃikin/); -ik citation form
    kmb: ["kuimba", "kuimba"],  // Chatelain, Kimbundu Grammar / Grammatica elementar do Kimbundu (1888), archive.org kimbundugrammar00chatgoog "-imba, cantar, to sing muimbu, cantiga, song ; text: 'o mbiji iakexile mu kuimba' (the fish was singing)" https://archive.org/details/kimbundugrammar00chatgoog; IPA: ku- infinitive like the row (kudya, kunwa); the infinitive kuimba is attested in the book's texts
    mni: ["ꯁꯛꯄ", "səkpə"],  // English Wiktionary ꯁꯛ (Manipuri) "ꯁꯛ verb: to sing — IPA [sɐk]" https://en.wiktionary.org/wiki/ꯁꯛ; IPA: Wiktionary [sɐk]. Row citation form verb + -ꯄ/ꯕ with the inherent vowel written ə (drink ꯊꯛꯄ /tʰəkpə/)
    pnt: ["τραγωδώ", "traɣoˈðo"],  // Athanasiadis, Λεξικό της Ποντιακής Διαλέκτου, via linguapontica.gr id 6548 "τραγωδώ [Ρήμα] Προφορά: τραγωδώ — τραγουδώ ... Τραγωδώ τραγωδία με το ποίο καρδία." https://linguapontica.gr/word/?id=6548; IPA: orthography; γ = ɣ, δ = ð as in the row's θεγατέρα, οστούδιν
    njo: ["aten", "atən"],  // English Wiktionary, Chungli Ao entry aten "aten (verb) 'to sing', IPA /a˧.tɯn˧/" https://en.wiktionary.org/wiki/aten; IPA: Stated IPA, tones dropped, ɯ→ə as in the row
    mdr: ["maqelong", "maʔelɔŋ"],  // English Wiktionary, Mandar entry maqelong (ref. Sagitta, p. 17) "maqelong /maʔelɔŋ/: to sing" https://en.wiktionary.org/wiki/maqelong; IPA: Stated IPA
    crk: ["ᓂᑲᒧᐤ", "nikamow"],  // itwêwina Plains Cree dictionary, search 'nikamow' "nikamow ... RapidWords category: Sing (4.2.3.3) ... WordNet category: (v) sing#1 VAI-1 ... nikamo- s/he sings CW Cree: Words" https://itwewina.altlab.app/search?q=nikamow; IPA: Regular SRO; 3sg VAI citation like the row's sleep ᓂᐹᐤ /nipaːw
    cr: ["ᓂᑲᒧᐤ", "nikamow"],  // itwêwina Plains Cree dictionary, search 'nikamow' (also AECD and Maskwacîs Dictionary) "nikamo- s/he sings CW Cree: Words ... AECD Alberta Elders' Cree Dictionary ... MD Maskwacîs Dictionary" https://itwewina.altlab.app/search?q=nikamow; IPA: Regular SRO; 3sg VAI citation as row (ᓂᐹᐤ nipaːw)
    acn: ["siaŋ35nai35", "siaŋ˧˥nai˧˥"],  // Sun Hongkai et al. 1991 Zangmianyu yuyin he cihui, via lexibank suntb (Achang, Longchuan) "Achang | sing | siaŋ³⁵nai³⁵ (Sun1991)" https://github.com/lexibank/suntb; IPA: Source phonetic transcription; Chao numerals → tone letters as in row (ti55 /ti˥˥)
    cng: ["ʐɑʴ mɑ tʃə", "ʐɑ˞ mɑ tʃə"],  // Sun 1991 via lexibank suntb (Qiang, Mawo) "MawoQiang | sing | ʐɑʴ mɑ tʃə" https://github.com/lexibank/suntb; IPA: Source phonetic transcription, toneless like the row (tsə, mə); ʴ rendered as IPA rhoticity ˞. Note: tʃə is also the row's kill
    pmi: ["le35pu̵53", "le˧˥pʉ˥˧"],  // Sun 1991 via lexibank suntb (Pumi, Taoba) "TaobaPumi | sing | le³⁵pu̵⁵³" https://github.com/lexibank/suntb; IPA: Source transcription; u̵ → ʉ and tone letters as in the row's husband pu̵35tshɛ35 /pʉ˧˥tsʰɛ˧˥
    cic: ["taloowa", "taloːwa"],  // English Wiktionary (Chickasaw) via kaikki.org "taloowa | verb | to sing" https://kaikki.org/dictionary/Chickasaw/; IPA: Munro-Willmond orthography as in the row: doubled vowel = long vowel
    khv: ["кӏечӏи беза", "kʼetʃʼi beza"],  // IDS Khwarshi (Khwarshi dialect) via lexibank/ids "sing | кІечІи беза | kʼečʼi beza" https://github.com/lexibank/ids; IPA: IDS phonemic, č→tʃ
    gqu: ["tau31", "tau˧˩"],  // IDS Qau Kelao via lexibank/ids "sing | tau.31" https://github.com/lexibank/ids; IPA: IDS phonemic with tone numbers; row writes digits in surface, tone letters in IPA
    qxs: ["ʑo", "ʑo˨˦˩"],  // Sun Hongkai et al. 1991 (lexibank suntb), Taoping Qiang "TaopingQiang 683_sing: ʑo²⁴¹"; IPA: Sun 1991 transcription; 241 → ˨˦˩ as in the row
    bca: ["tɕi", "tɕi˨˩"],  // Sun Hongkai et al. 1991 (lexibank suntb), Jianchuan Bai "JianchuanBai 683_sing: tɕi²¹"; IPA: Sun 1991 transcription. The surface is the same as the row's many (tɕi˥˥), but the tone differs.
    yur: ["ruerowokʼ", "ɹuɹɔwɔkʼ"],  // Wiktionary (Yurok) via kaikki.org "ruerowok' (verb) /ɹuɹɔwɔkʼ/: sing"; IPA: Pronunciation stated in the entry
    zh_han: ["歌", "kǟ"],  // StarLing Chinese characters database (Starostin), bigchina, 歌 "Character: 歌 ... Eastern Han Chinese: kǟ ... Middle Chinese: kâ ... English meaning: to sing" https://starlingdb.org/cgi-bin/response.cgi?root=config&basename=/data/china/bigchina&text_character=歌; IPA: Starostin's Eastern Han reading as given
    vi_mid: ["hát", "haːt˧˥"],  // Alexandre de Rhodes, Dictionarium Annamiticum Lusitanum et Latinum (1651), archive.org 'tu-dien-viet-bo-la' "facsimile: "hát : cantar: canto, as. truiện hát ... đàn hát: tanger e cantar"; translation: "HÁT : Hát. Truiện hát : Truyện hát"" https://archive.org/details/tu-dien-viet-bo-la; IPA: Row rules: a = aː, sắc tone on a -t syllable ˧˥ (cát kaːt˧˥)
    cmg: ["ᠳᠠᠭᠤᠯᠠ-", "daɣula-"],  // Wiktionary Module:Swadesh/data/cmg no. 141; English Wiktionary дуулах (Mongolian), inherited from Classical Mongolian "Swadesh cmg m[141] = ᠳᠠᠭᠤᠯᠠᠬᠤ; дуулах: # to sing ... inherited from Classical Mongolian ..., from Proto-Mongolic *daxula-" https://en.wiktionary.org/wiki/Module:Swadesh/data/cmg; IPA: Transliteration daγula(qu); stem with a hyphen; ɣ as in the row (ᠲᠣᠯᠤᠭᠠᠢ toluɣai)
    ofs: ["siunga", "ˈsjuŋɡa"],  // Köbler, Altfriesisches Wörterbuch, s.v. siunga "siunga 6, sionga, singa, afries., st. V. (3a): nhd. singen; ne. sing; ... L.: Hh 94b, Rh 1016a" https://www.koeblergerhard.de/afries/afries_s.html; IPA: iu = ju as in the row (fiūr fjuːr), ng = ŋɡ; infinitive as the row (eta)
    ja_edo: ["歌う", "utaɯ"],  // 精選版 日本国語大辞典 (kotobank) うた・う【歌・謡・唄・謳】 "〘他動詞 ワ行五（ハ四）〙① 声に節を付けて歌詞を唱える … (古事記, 源氏物語, 平家物語 …); [2]①(ロ) 「もし金がなけりゃ引摺って行てうたはすのぢゃ」(歌舞伎・花雪恋手鑑（1833）)" https://kotobank.jp/word/%E6%AD%8C%E3%81%86; IPA: Kana reading うたう, read as the row's 笑う waɾaɯ (word-final ɯ)
    kaw: ["ꦄꦔꦶꦢꦸꦁ", "aŋiduŋ"],  // Zoetmulder, Old Javanese-English Dictionary (SEAlang OJED) 864:5 kiduṅ "kiduṅ 864:5 1. song … aṅiduṅ, aṅidu-ṅiduṅ, paṅiduṅ 864:5.4 (avs) to sing" http://sealang.net/ojed/search.pl?service=entry&form=short&facet=head&query=ki%E1%B8%8Du%E1%B9%85; IPA: ṅ = ŋ; actor-voice verb form cited as the row does for verbs (ꦒꦸꦩꦸꦪꦸ ɡumuju, ꦭꦸꦩꦏꦸ lumaku)
    ts: ["ku yimbelela", "ku jimbelela"],  // Lee et al. 2021, ICULD-0022 Xitsonga: Words from Cuenod, archive.org "yimbelela — to sing (verb list, aligned with 'to sing')" https://archive.org/details/iculd-0022-xitsonga-cuenod; IPA: regular orthography; row verbs in ku- infinitive (ku dya, ku nwa); y = j
    mui: ["nyanyi", "ɲaɲi"],  // Zulkifly, Kamus Sederhana Bahasa Palembang (2007), archive.org "NYANYI nyanyi" https://archive.org/details/kamus-sederhana-bahasa-palembang; IPA: regular orthography; row verbs bare (makan, minum); ny = ɲ
    nxq: ["zzer", "dzɚ˧"],  // Naxi–Chinese–English dictionary, SIL Webonary (webonary.org/naxi) "zzer 1 dzɚ³³ COM ndzɚ³³ OLD 动 vt 唱（歌） to sing (a song)" https://cloud-api.webonary.org/v1/search/entry/naxi?text=sing; IPA: Dictionary IPA (common form), tone 33 → ˧
    ets: ["piokha", "pioxa"],  // Etsako (Yekhee)–English dictionary, SIL Webonary "piokha [pioxa] v Sing" https://cloud-api.webonary.org/v1/search/entry/etsako?text=sing; IPA: Dictionary IPA
    rar: ["ʻīmene", "ʔiːmene"],  // Dictionary of Cook Islands Languages (cookislandsdictionary.com), Rarotonga(n) entry ‘īmene "‘īmene — Rarotonga(n) 1. (-a, -‘ia). Sing (a song). 'Auraka e āva 'ua mē 'īmene. Don't shout when singing" https://www.cookislandsdictionary.com/search?keywords=sing&dictionary=Action; IPA: regular Rarotongan orthography as in row (ʻ = ʔ, macron = long vowel; cf. aʻi /aʔi, māmā /maːmaː)
    bnn: ["kahuzas", "kahuðas"],  // 原住民族語言線上詞典 (ILRDF e-dictionary), 布農語 郡群布農語 "kahuzas 唱歌; pakahuzasun 請唱歌; sinkahuzas 歌；歌聲" https://e-dictionary.ilrdf.org.tw/; IPA: row's Bunun rule z=ð
    tay: ["mqwas", "mqwas"],  // 原住民族語言線上詞典 (ILRDF e-dictionary), 泰雅語 賽考利克泰雅語 "mqwas (root pqwas) 唱歌、讀書; mquwas/mqwas 讀書 唱" https://e-dictionary.ilrdf.org.tw/; IPA: regular orthography as in row
    trv: ["muuyas", "muujas"],  // 原住民族語言線上詞典 (ILRDF e-dictionary), 太魯閣語 "muuyas (root uyas) 唱歌; uyas 唱（唱歌）、音樂" https://e-dictionary.ilrdf.org.tw/; IPA: row's Truku orthography y=j (cf. qsiya /qsija/)
    esu: ["aturtuq", "atuʁtuq"],  // Jacobson, Yup'ik Eskimo Dictionary (ANLC 1984) "atuq useful thing and atur- to use; to wear; to sing … aturtuq he is using something; he is singing" https://archive.org/details/micro_IA41153349_0993; IPA: row's orthography r=ʁ; 3sg intransitive like qavartuq /qavaʁtuq/ (homonym of 'use/wear')
    bm: ["dɔnkili da", "dɔ̃kili da"],  // An ka taa Bambara/Jula dictionary (Coleman Donaldson), dictionary.ankataa.com "dɔ̀nkili da sing; chanter." https://dictionary.ankataa.com/search.php?input=sing&search=english; IPA: Bambara orthography: n before a consonant marks a nasal vowel (the row's dun /dũ/); tones dropped as in the row
    pqm: ["lintu", "lintu"],  // Peskotomuhkati-Wolastoqey Language Portal (pmportal.org) dictionary "lintu ⇒ s/he sings, s/he sings thus; lintuwakon ⇒ song" https://pmportal.org/search?query=lintu; IPA: Regular orthography as the row writes it; intransitive 3sg form like the row's mitsu
    wbp: ["yunparni", "junpaɳi"],  // Warlpiri Dictionary (Warlpiri Lexicon Project, 2019 lexicon printout), compounds and examples using yunparni (the y-section headword is missing from this printout) "rangkarr-rdangkarr-yunparni vc2t. sing until dawn. ... juyurdurlu-yunparni vc2t. curse, work sorcery. Upon someone by singing them. ... It is said this snake sings (pirntina ... kanyanu yunparni)" https://archive.org/details/warlpiridictionary; IPA: Row orthography: y = j, rn = ɳ (ngarni /ŋaɳi/); nonpast -rni like the row's ngarni. Confirmed only through compounds and an example: verifier should check a headword source
    chr: ["ᏕᎧᏃᎩᎠ", "tekanokiʔa"],  // Cherokee-English Dictionary online (cherokeedictionary.net, from Feeling 1975) "ᏕᎧᏃᎩᎠ dekanogia de²kạ³no²gi³ɂa — he's singing; ᎤᎵᏨᏓᏆᏓ ᏚᏂᏃᎩᏒ ᏗᏂᏃᎩᏍᎩ. The singers sang all night." https://www.cherokeedictionary.net/; IPA: Source transcription with glottal ɂ; d/g written t/k as in the row's ᎠᏗᏔᏍᎦ /aːtiːtʰaska/; tones dropped
    ruq: ["căntari", "kənˈtari"],  // Th. Capidan, Dicționar meglenoromân, s.v. Cont vb. I (archive.org OCR): 'Derivate: căntári f., căntát ... căntătură f. = cântare' "Cont vb. I. Cânt. ... Să contă cucu ... [Derivate: cǫntari f. ... căntătură f. = cântare] — Din lat. canto, -are" https://archive.org/details/capidan-theodor-dictionar-meglenoroman-scan_202508; IPA: row convention for verbal nouns in -ari (măncari /mənˈkari/), ǫ = ɔ (pǫini /ˈpɔini/) [verifier: The headword Cont is confirmed, but the listed verbal noun is căntári: in the unstressed syllable the root ǫ becomes ă. The draft's cǫntari is not attested. The]
    xqa: ["yırla-", "jɯrla"],  // Clauson 1972, s.v. ırla:- "ırla:- Den. V. fr. 1 ır; 'to sing, recite' ... Xak. xı er yırla:dı: taġannā'l-racul uġniya 'the man sang a song' Kaş. III 308 (yırlar, yırla:ma:k)" https://archive.org/details/sir-gerard-clauson-an-etymological-dictionary-of-pre-thirteenth-century-turkish-; IPA: Kashgari's Karakhanid form with y- (Kaş. III 308); y = j, ı = ɯ like the row's yaqšı /jaqʃɯ; stem hyphen as the row's yi- /ji
    pmh: ["गा", "ɡaː"],  // H. D. T. Sheth, Pāia-sadda-mahaṇṇavo, p. 291 (DSAL) "गा gā, गाअ gāa सक गै १ गाना, आलापना। २ वर्णन करना। ३ श्लाघा करना। गाइ, गाअइ (हे ४, ६)" https://dsal.uchicago.edu/cgi-bin/app/sheth_query.py?qs=गा&searchhws=yes; IPA: Verb stem as the row writes खा /kʰaː
    p_tun: ["*ikē-", "ikeː"],  // EDAL, StarLing Tungus-Manchu etymology database (tunget) "Proto-Tungus-Manchu: *ikē- Meaning: 1 to sing 2 to sing obscene songs, blackguard ... Evenki: ikē- 1 Even: ikē- 1 Negidal: ixē- 1 Literary Manchu: jeke- 2 Nanai: īkē- 1 Oroch: ike- 1 Udighe: jexe- 1 Comments: ТМС 1, 301" https://starlingdb.org/cgi-bin/response.cgi?root=config&basename=/data/alt/tunget&first=1&text_meaning=sing&method_meaning=substring; IPA: ē = eː as the row's *sēkse /seːkse; stem hyphen dropped as *ʒep- /dʒep
    ar_sd: ["يغني", "jiɣanni"],  // Dickins, Sudanese Arabic dictionary (xlsx); also Amery 1905 English-Arabic Vocabulary for the Anglo-Egyptian Sudan 'Sing. Ghanna' "sing\chant? | #anna (passive: [it–]) | yi#anniy | [vt?]" https://www.phil.muni.cz/linguistica/dickins/dickins-sudanese-arabic-dictionary.xlsx; IPA: Dickins gives the imperfect yi#anniy (# = ɣ); row cites verbs as imperfect 3sg (ياكل jaːkul); final -iy shortened word-finally as in the row
    ar_lev: ["يغني", "jɣanni"],  // English Wiktionary غنى, South Levantine Arabic section "{{ajp-IPA|ḡanna<p:ˈɣan.na>}} ... {{ajp-verb|head=غنّى|II|tr=ḡanna|pres=بغنّي|prestr=biḡanni}} # to sing" https://en.wiktionary.org/wiki/غنى; IPA: Wiktionary present biḡanni; the row cites the bare imperfect 3sg (cf. pres بسمع bismaʕ → يسمع jismaʕ in the row), so yḡanni = jɣanni
    ar_sy: ["يغنّي", "jɣanni"],  // Crow, F. E. 'Arabic Manual: a colloquial handbook in the Syrian dialect' (Luzac, 1901), English–Arabic vocabulary, archive.org arabicmanualcoll00crowuoft "sing, v. a. bghanni, ghannait, ghanni" https://archive.org/details/arabicmanualcoll00crowuoft; IPA: Crow's transliteration of the present bghanni (b-prefix imperfect); the row cites verbs in the 3sg imperfect without b- (يغسّل /jɣassil/, يبزق /jibzuʔ/), so it is written as jɣanni
    hmn: ["hu nkauj", "hu˧ ᵑɡau˥˨"],  // English Wiktionary, White Hmong 'nkauj' (Etymology 3, citing Heimbach, White Hmong–English Dictionary p.152); French Wiktionary 'chanter' translations "nkauj: a song, melody … Derived terms: hu nkauj 'to sing (a song)'; fr.wiktionary chanter: {{trad|mww|hu nkauj}}" https://en.wiktionary.org/wiki/nkauj; IPA: Regular RPA orthography, read the way the row reads it: no final letter = mid tone ˧, final -j = ˥˨, nk = prenasalized ᵑɡ (like nt → ⁿd, npl → ᵐbl in the row)
    ban: ["magending", "maɡəndiŋ"],  // German Wiktionary, entry 'magending' (Balinesisch), citing Sutjaja, Tuttle Concise Balinese Dictionary, s.v. 'gending', p.118; also the de 'singen' translation table "magending (Balinesisch) Verb … Bedeutungen: [1] singen; Stamm: gending; Referenz: Sutjaja: Tuttle Concise Balinese Dictionary, unter „gending“, Seite 118" https://de.wiktionary.org/wiki/magending; IPA: Balinese Latin orthography as the row reads it: unaccented e in a closed syllable = pepet ə (row: gulem /ɡuləm/, kerug /kəruɡ/), ng = ŋ; gending is the Javanese-Balinese ɡəndiŋ
    tk: ["aýdym aýtmak", "ajˈdɯm ajtˈmak"],  // French Wiktionary 'chanter' translations; Russian Wiktionary 'петь' translations; English Wiktionary 'aýdym' (song, from aýtmak; refs Enedilim, Webonary) "fr: {{trad-|tk|aýdym aýtmak}}; ru: |tk=[[saýramak]]; [[aýdym aýtmak]]; en: aýdym # song" https://en.wiktionary.org/wiki/ayd%C3%BDm; IPA: Regular Turkmen Latin orthography (ý = j, y = ɯ), final stress as the row writes it (ýyldyz /jɯlˈdɯz/, gazmak /ɡazˈmak/). saýramak is left out because it is used for birds
    li: ["zinge", "ˈzɪŋə"],  // Dutch Wiktionary (Limburgs) 'zinge'; Russian Wiktionary (Limburgish) 'zinge' "zinge | verb | zingen; zinge | verb | петь" https://kaikki.org/nlwiktionary/Limburgs/index.html; IPA: row orthography rule: drinke /drɪŋkə/, séëne /zeə̯nə/ (z = z, i before ng = ɪ, final e = ə)
    iba: ["belagu", "bəlaɡu"],  // Malay Wiktionary (kaikki mswiktionary, Bahasa Iban) 'belagu' "belagu | verb | berlagu; bernyanyi; melagu; menyanyi" https://kaikki.org/mswiktionary/Bahasa%20Iban/index.html; IPA: row orthography rule: prefix be- = bə (terebai /tərəbai), g = ɡ
    crh: ["yırlamaq", "jɯrlaˈmaq"],  // Russian Wiktionary 'петь' translation table; English Wiktionary 'sing' translations "ru: |crh=[[yırlamaq]] ; en: * Crimean Tatar: {{t|crh|yırlamaq}}" https://ru.wiktionary.org/wiki/петь; IPA: Regular Crimean Tatar Latin orthography: y = /j/, ı = /ɯ/, q = /q/. Final stress as in the row's verbs (yuqlamaq /juqlaˈmaq/).
    tet: ["kanta / hananu", "kanta / hananu"],  // Russian Wiktionary 'петь' translation table; English Wiktionary 'hananu' (Tetum) "ru: |tet=[[hananu]], [[kanta]] ; en hananu: # sing" https://en.wiktionary.org/wiki/hananu; IPA: Regular Tetum orthography, letter for letter (row style: nehan /nehan/)
    tsz: ["pireni", "piɾeni"],  // Lathrop, Vocabulario del idioma purépecha (ILV, 2nd ed. 2007), archive.org purepechadiccionario "pireni cantar ... pirekua canción ... cantador pireri / cantar pireni" https://archive.org/details/purepechadiccionario; IPA: row orthography rule: r = ɾ (as karani /kaɾani/), verbs in -ni as in the row
    cab: ["eremuha", "eɾemuha"],  // Reyes, Garüdia: Garifuna Trilingual Dictionary (2012), archive.org garudia "eremuha (e-re-mu-ha), tr.v. sing; next to aremuhati (a-re-mu-ha-ti), n. singer, and uremu (u-re-mu), n. song/chant" https://archive.org/details/garudia; IPA: row orthography rule: r = ɾ; verb citation as in the row (ichiga, iabinha)
    fax: ["cantal", "kanˈtal"],  // DICCIONARIU A FALA (2021 print edition, afala.fp.tul.cz) "cantar m. cantal [LMV], v. cantal [LMV]" https://afala.fp.tul.cz/images/download/DICCIONARIU_A_FALA_version_papel_2021.pdf; IPA: Regular Fala orthography, -al infinitive stressed as in the row's cumel /kuˈmel/
    yai: ["žoy", "ʒoj"],  // Andreev & Peshchereva 1957 Yaghnobi–Russian dictionary, entry žoy- and index "žoy- : žóyta : žóyna : žóyak читать, петь; учиться; index: петь žoy-; xofizi kun-" https://archive.org/details/1957-; IPA: Bare stem as in the row (žaw /ʒaw/); ž = ʒ, y = j
    toj: ["tsʼebʼani", "tsʼeɓani"],  // Lenkersdorf, Diccionario español–tojolabal, 3rd ed. (archive.org) "cantar. 1 - ts’eb’ani, ‘a’a junuk. Vamos a cantar. ‘oj ts’eb’anukotik." https://archive.org/details/Diccionario.Espanol.Tojolabal.3ra.Edicion.Carlos.Lenkersdorf; IPA: Lenkersdorf citation form as the row uses (jaki, ʼaʼa); bʼ = ɓ as in the row's bʼak /ɓak/
    chf: ["kʼayeʼ", "kʼajeʔ"],  // Keller & Luciano, Diccionario Chontal de Tabasco (SIL; archive.org chontaltabascodiccionario) "c’aye' vt cantar ...; chen c'ay vi cantar [vt: c'aye']" https://archive.org/details/chontaltabascodiccionario; IPA: Dictionary c' written kʼ as in the row's modern spelling (dictionary c'uxe' → row kʼuxeʼ 'eat'); the vt -eʼ form matches the row's eat
    hai: ["kʼajúu", "kʼadʒúː"],  // Lachler, Dictionary of Alaskan Haida (2010) "k'ajúu vb. to sing (X) SP: k'ajúu|gang DP: k'ajúu|gan ... ·K'ajúu hlaa! Sing!" https://uafanlc.alaska.edu/Online/HAA004L2010/Haida_dictionary.pdf; IPA: Row orthography: j=dʒ, ʼ=ejective, úu=úː (cf. row gujáangaa ɡudʒɑ́ːŋaː)
    p_hmx: ["*Gæw", "ɢæw"],  // Ratliff 2010, Hmong-Mien Language History, §5-6.3 PHM *G- "PHM *G- … 1. 號 sing/cry out *Gæw ken2 - qua2 ha2 ʁiA - - ha:u2 ha:u2 hjau3; '號 háo ‘to shout/cry out’ > HM *Gæw ‘to sing/cry out’'" https://openresearch-repository.anu.edu.au/items/9b3869b5-2fce-4363-85a6-4ee98ae7c70c/full; IPA: Ratliff's G = voiced uvular stop, written ɢ in IPA; no tone letter printed
    akk: ["𒍝𒈠𒊒𒌝", "zamaːrum"],  // English Wiktionary zamārum (Akkadian), citing CAD s.v. zamāru A "zamārum verb: to sing (with or without instrumental accompaniment); phonetic spelling 𒍝𒈠𒊒𒌝 za-ma-ru-um; logograms 𒂡 ŠIR₃, 𒌇 DU₁₂" https://en.wiktionary.org/wiki/zamārum; IPA: Normalised Akkadian zamārum read regularly (ā = aː), mimated form as row's alaːkum
    p_kor: ["*ɨrp-", "ɨrp"],  // StarLing Korean etymology database (EDAL) "Proto-Korean: *ɨrp- Meaning: to chant, sing songs" https://starlingdb.org/cgi-bin/response.cgi?root=config&basename=/data/alt/koret&text_meaning=sing&method_meaning=substring; IPA: Reconstruction letters as IPA; verb-stem hyphen kept in the surface only, as the row's *mek- /mek
    th_isan: ["ขับ", "kʰap̚˨˦"],  // esan108.com พจนานุกรมภาษาอีสาน (ปรีชา พิณทอง) + Typhoon Isan phonetic dictionary "ขับ แปลว่า ร้อง, ลำ การร้องลำทำเพลงเรียก ขับ … ภาษาอังกฤษ : to sing; Typhoon: ขับ kʰ a p̚ ˨˦" https://esan108.com/dict/view/ขับ; IPA: Typhoon Isan dictionary IPA
    afb: ["غنى", "ɣanna"],  // Feghali, Gulf Arabic (2008), phonology (realization of غ as q) "ɣassal ~ qassal to wash; ɣanna ~ qanna to sing" https://archive.org/details/gulf-arabic-the-dialects-of-kuwait-bahrain-qatar-oman-with-lexicon-and-grammar; IPA: Feghali transliteration ɣanna (perfect 3sg, the form the row uses for شرب)
    bem: ["ukwimba", "ukwimba"],  // en.wiktionary '-imba' (Bemba, after Hoch 1998 p.36) + GATITOS en_bem.tsv "Wiktionary Bemba: '{{head|bem|verb|head=-imba}} # to sing'; GATITOS: 'sing imba'" https://en.wiktionary.org/wiki/imba; IPA: written in the row's infinitive form: uku- becomes ukw- before a vowel (row ukwisa 'come', ukunwa); Bemba spelling read letter for letter
    sg: ["hë bîâ", "he bia"],  // GATITOS en_sg.tsv (sing\the bia) + SIL Webonary Sango dictionary hë / bîâ "sing he bia" https://huggingface.co/datasets/FrancophonIA/gatitos/blob/main/data/en_sg.tsv; IPA: Sango spelling read letter for letter, without tones, as the row does [verifier: Confirmed. Webonary has 'hë bîâ' = chanter (sing), phonetic [he bi.a]. The surface now uses the dictionary's tone marks, as the row writes kambîri and bê. The I]
    kri: ["siŋ", "siŋ"],  // GATITOS en_kri.tsv "sing siŋ" https://huggingface.co/datasets/FrancophonIA/gatitos/blob/main/data/en_kri.tsv; IPA: Krio phonemic spelling (row drink driŋk)
    rom: ["gilabel", "ɡilabel"],  // GATITOS en_rom.tsv "sing gilabel" https://huggingface.co/datasets/FrancophonIA/gatitos/blob/main/data/en_rom.tsv; IPA: Romani common orthography read letter for letter; 3sg form, the same as the row's xal 'eats' and phenel 'says'
    bjn: ["banyanyi", "baɲaɲi"],  // GATITOS en_bjn.tsv "sing banyanyi" https://huggingface.co/datasets/FrancophonIA/gatitos/blob/main/data/en_bjn.tsv; IPA: ny = ɲ, as in the row's banyu baɲu
    bew: ["nyanyi", "ɲaɲi"],  // GATITOS en_bew.tsv "sing nyanyi" https://huggingface.co/datasets/FrancophonIA/gatitos/blob/main/data/en_bew.tsv; IPA: ny = ɲ (row enyaʼ əˈɲaʔ)
    min: ["manyanyi", "maɲaɲi"],  // GATITOS en_min.tsv "sing manyanyi" https://huggingface.co/datasets/FrancophonIA/gatitos/blob/main/data/en_min.tsv; IPA: ny = ɲ; ma- verb form as in the row's mambaka
    mad: ["anyanyi", "aɲaɲi"],  // GATITOS en_mad.tsv "sing anyanyi" https://huggingface.co/datasets/FrancophonIA/gatitos/blob/main/data/en_mad.tsv; IPA: ny = ɲ
    pmy: ["menyanyi", "mɛˈɲaɲi"],  // Kluge 2017, A grammar of Papuan Malay, lexicon appendix "menyanyi mɛ.ˈɲa.ɲi v.bi sing" https://zenodo.org/api/records/376415/files/final.pdf/content; IPA: source IPA
    guc: ["eeʼirajaa", "eːʔiɾahaː"],  // D. M. Captain & L. B. Captain, Diccionario básico ilustrado Wayuunaiki-Español (SIL / Fundación para el Desarrollo de los Pueblos Marginados, 2005), archive.org "ee’irajaa v.i., v.t. cantar. / cantar v.intr., v.tr. ee'irajaa." https://archive.org/details/diccionarioguajirowayuunaiki; IPA: Wayuu orthography as the row uses it: ' = /ʔ/ (written ʼ in the row), j = /h/, doubled vowel = long, r = /ɾ/ as in siruma /siɾuma/. Citation form in -aa like ekaa and antaa.
    nv: ["hashtaał", "hɑ̀ʃtʰɑ̀ːɬ"],  // English Wiktionary via Kaikki: Navajo hataał (verb) paradigm "hataał verb: he/she is singing, chanting; hashtaał [first-person imperfective singular]; hataał /hɑ̀tʰɑ̀ːɬ/" https://kaikki.org/dictionary/Navajo/; IPA: Wiktionary IPA for hataał /hɑ̀tʰɑ̀ːɬ/ with 1sg sh added. Navajo spelling is phonemic and marks no tone = low tone. The row uses 1sg imperfective forms (yishą́, yiishhash)
    lld: ["cianté", "tʃanˈte"],  // Vocabolar dl ladin leterar (Micurà de Rü), Wikisource, entry cianté "cianté Ⓔ CANTĀRE ... grd. cianté ... Ⓘ cantare Ⓓ singen" https://wikisource.org/wiki/Vocabolar_dl_ladin_leterar/Vocabolar/Ca-cl; IPA: Gherdëina orthography as the row uses it: ci=/tʃ/ (cian /tʃaŋ/), é=/e/ (dé /de/), final stress marked like maië /maˈjə/
    gay: ["benyanyi", "bəɲaɲi"],  // Kamus Bahasa Indonesia–Bahasa Gayo (1996), entry nyanyi "nya.nyi v nyanyi ... bernyanyi v benyanyi" https://commons.wikimedia.org/wiki/File:Kamus_Bahasa_Indonesia-Bahasa_Gayo_II.pdf; IPA: Gayo e=/ə/ (row: jema /dʒəma/), ny=/ɲ/ (munyiut /muɲiut/); an intransitive prefixed verb, like the row's muralan and munawé
    dng: ["чон", "tʂʰɑŋ˦"],  // English Wiktionary 唱, zh-pron Dungan field "唱 zh-pron: |dg=чон3" https://en.wiktionary.org/wiki/唱; IPA: tone 3 = ˦ (row дян /tiæ̃˦/). -он = ɑŋ as in җонфу /tʂɑŋ˦ fu/, and ч = tʂʰ as in чы /tʂʰɻ̩/
    win: ["nąąwą́", "nãːˈwã"],  // Helmbrecht & Lehmann 2006, Hocąk Learner's Dictionary "sing v.intr. nąąwą́. (1) (nąąwą, nąšnąwą́) perceptual auditory" https://www.christianlehmann.eu/publ/ASSidUE21.pdf; IPA: row orthography; accent rendered as stress like row (mąąxíwi /mãːˈxiwi)
    p_viet: ["*haːt", "haːt"],  // English Wiktionary, Vietnamese hát (verb 'to sing'), etymology 1 "Inherited from Proto-Vietic *haːt ... to sing" https://en.wiktionary.org/wiki/hát; IPA: The reconstruction letters are IPA, as in the row.
    he_mis: ["שר", "ʃar"],  // Jastrow Dictionary (Sefaria lexicon), s.v. שִׁיר I "to sing. Ber. 14ᵇ ושַׁרְנוּ לך and we sang (praises) unto thee. Snh. 91ᵇ ... שָׁר לא נאמר אלא יָשִׁיר" https://www.sefaria.org/api/words/שיר; IPA: Jastrow's pointing שָׁר, the Qal participle. The row gives verbs as participles (אוכל ʔoxel, אומר ʔomer).
    txg: ["𗀱", "pʰio˧˥"],  // English Wiktionary 𗀱 (Tangut) "Gong Hwang-cherng: *phio²; Li Fanwen (2008): *phio² — to sing; to chant" https://en.wiktionary.org/wiki/𗀱; IPA: ph is written pʰ as in the row (pʰə˧˥). Tone 2 is ˧˥.
    pafa: ["*sVyVr-", "sVjVr"],  // StarLing Afroasiatic etymology database (afaset, Orel/Stolbova-Militarev) "Proto-Afro-Asiatic: *sVyVr- Meaning: sing Semitic: *šVyVr- Western Chadic: *syar- 'song' 1, 'sing' 2 East Chadic: *sVyVr- 'sing' Omotic: *sur-" https://starlingdb.org/cgi-bin/response.cgi?root=config&basename=/data/semham/afaset&first=1&text_meaning=sing&method_meaning=substring; IPA: Reconstruction as printed (V = unspecified vowel), y = j
    txb: ["𑀧𑀺", "pi"],  // English Wiktionary, Tocharian B pi- (kaikki.org Tocharian B dump) "pi- (Tocharian B) verb: to sing" https://en.wiktionary.org/wiki/pi-#Tocharian_B; IPA: Transparent transliteration; verb root given bare as in the row's burn sälp- 𑀲𑀮𑁆𑀧𑁆 /səlp
    ff: ["yimde", "jimde"],  // Peace Corps, [Pulaar Language Manual], 1987 (ERIC ED290339; archive.org micro_IA41153058_0719), glossary "yimde to sing" https://archive.org/details/micro_IA41153058_0719; IPA: Pulaar spelling is phonemic and y = j, as in the row's yiite /jiːte/. The -de infinitive matches the row's ñaamde and yarude.
    nan_zz: ["唱歌", "tsʰiɔ̃˨˩ kua˦˦"],  // English Wiktionary, entry 唱歌: Hokkien (Zhangzhou) pronunciation "(Hokkien: Zhangzhou) … Sinological IPA (Zhangzhou): /t͡sʰiɔ̃²¹⁻⁵³ kua⁴⁴/" https://en.wiktionary.org/wiki/唱歌; IPA: Zhangzhou reading as given in the source. Citation tones without sandhi and ts for t͡s follow the row's style (水 tsui˥˧, 老 lau˨˨).
    nan_te: ["唱歌", "tsʰio˨˩˧ kua˧˧"],  // English Wiktionary, entry 唱歌: Teochew pronunciation "(Teochew, Peng'im): ciang3 go1 / cio3 gua1 … Sinological IPA (key): /t͡sʰiaŋ²¹³⁻⁵⁵ ko³³/, /t͡sʰio²¹³⁻⁵⁵ kua³³/" https://en.wiktionary.org/wiki/唱歌; IPA: I used the colloquial reading cio3 gua1 as the everyday form. Citation tones are written in the row's style (阿 a˧˧, 水 tsui˥˨).
    dje: ["doonu", "doːnu"],  // fr.wiktionary 'doonu' (Zarma), kaikki fr extract "doonu (verbe) 'Chanter.' pron. \dòo.nù\" https://fr.wiktionary.org/wiki/doonu; IPA: fr.wiktionary pronunciation \dòo.nù\; tones dropped per row style, oo = ː as in row (boosu /boːsu)
    bfa: ["yolo", "jolo"],  // J. Owen, Bari Grammar and Vocabulary (1908) "sing, yolo, pres. yoyolo, perf. ayulo, i. yolom, pass. yolo." https://archive.org/details/barigrammarvocab00owenrich; IPA: Owen: consonant y = English y. Pure vowels.
    zap: ["ruundaʼ", "ɾuːndaʔ"],  // V. Pickett et al., Vocabulario zapoteco del Istmo (SIL/ILV 2007) "cantar / canta ruunda'; (el gallo) ribidxiaa" https://archive.org/details/vocabulario-zapoteco-del-istmo; IPA: The habitual 3rd-person form is the entry form, as in the row (ruuyaʼ, rasi). uu = long u, final ' = glottal stop, simple r = ɾ.
    ho: ["ane abia", "ane abia"],  // A Dictionary of Police Motu (1961), archive.org police-motu "sing, to: ane abia; Motu–English: ane: song, hymn / ane abia: to sing" https://archive.org/details/police-motu; IPA: Row convention: surface = IPA, letters at face value
    mhy: ["numet", "numet"],  // Gudai, A Grammar of Maanyan (1985), archive.org 313-maanyan "numet 'to sing' (tumet 'k.o. song'); 'Other examples are numet "to sing", nanrik "to dance"'" https://archive.org/details/313-maanyan; IPA: Phonemic orthography, letters at face value. The row uses active N- forms for verbs (ŋikit, ŋadi)
    tcs: ["sing", "siŋ"],  // Shnukal (1988) Broken, PL C-107, dictionary (PDF p.212) "sing 2 v.i. [Eng. sing] to sing." https://openresearch-repository.anu.edu.au/items/da5314c4-58bd-4214-b6f9-ea027e3c0b68; IPA: Shnukal p.12: 'ng as n in English sing'; row writes king /kiŋ/
    ygr: ["yoke hu", "joke hu"],  // Renck (1977) Yagaria Dictionary, PL C-37 (PDF p.240) "yóke n 2 song. ... yóke hu- v to sing." https://openresearch-repository.anu.edu.au/items/6eb45c69-0075-46d8-9c8b-420290e7aadf; IPA: y→j per row; verb cited as bare stem like row's say=hu, sleep=ouʼ hao
    jya: ["kʰɐ bʒə ka-pa", "kʰɐbʒəkapa"],  // STEDT database, rGyalrong (Maerkang), Huang & Dai 1992 TBL, rn 405289 "rGyalrong (Maerkang) | khɐ bʒə kɑ pɑ | sing | Huang and Dai 92 TBL" https://stedt.berkeley.edu/~stedt-cgi/rootcanal.pl/search/ajax?tbl=lexicon&s=sing&lg=Maerkang; IPA: source transcription, written the way the row writes it. The row comes from the same TBL source (eat: TBL kɑ zɑ = row ka-za; hair: TBL tɑ ko rȵᴇ = row ta ko rȵᴇ). So ɑ→a, kh→kʰ, the ka- infinitive is hyphenated, and the IPA is run together
  }
};
