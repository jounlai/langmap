/**
 * stand — new basic word (2026-11-28). Cells drafted by family, each source reopened by a check.
 * Routes by etymon to follow in a separate pass; until then every cell is `plain`.
 */
WORDS.stand = {
  partial: true,
  emoji: "🧍",
  label: {
    en: "Stand",
    ja: "立つ",
    ko: "서다",
    zh: "站",
    yue: "企",
    vi: "Đứng",
    th: "ยืน",
    id: "Berdiri",
    hi: "खड़ा होना",
    de: "Stehen",
    fr: "Se tenir debout",
    it: "Stare in piedi",
    es: "Estar de pie",
    es_eu: "Estar de pie",
    es_mx: "Estar de pie",
    pt: "Estar de pé",
    pt_eu: "Estar de pé",
    pt_br: "Estar de pé",
    ru: "Стоять",
    uk: "Стояти",
    ar: "وقف",
    he: "לעמוד",
    sw: "Kusimama",
  },
  definition: {
    en: "Stand — to be upright on the feet. Where a language has one verb for stand and stand up, that verb counts here. The verb is shown in the form each language row uses for eat and drink.",
    ja: "立つ — 足で体をまっすぐ支えていること。「立っている」と「立ち上がる」を一語で言う言語では、その語がここに入る。動詞は、各言語の行が「食べる」「飲む」に使う形で載せる。",
    ko: "서다 — 발로 몸을 곧게 지탱하는 것. '서 있다'와 '일어서다'를 한 낱말로 부르는 언어에서는 그 낱말이 여기에 든다.동사는 각 언어 행이 '먹다' '마시다'에 쓰는 형태로 싣는다.",
    zh: "站——用脚把身体直立撑住。若一种语言的“站着”和“站起来”是同一个动词，就收这个词。动词采用各语言行在“吃”“喝”中所用的形式。",
    yue: "企——用腳企直撐住身體。如果一種語言「企住」同「企起身」係同一個動詞，就收呢個詞。動詞用每個語言行喺「食」「飲」度用嘅形式。",
    vi: "Đứng — giữ thân thẳng trên hai chân. Nếu một ngôn ngữ dùng một động từ cho \"đang đứng\" và \"đứng dậy\", từ đó được tính ở đây. Động từ được ghi theo dạng mà mỗi hàng ngôn ngữ dùng cho \"ăn\" và \"uống\".",
    th: "ยืน — ตั้งตัวตรงอยู่บนเท้า หากภาษาใดใช้คำเดียวสำหรับ \"ยืนอยู่\" และ \"ลุกขึ้นยืน\" คำนั้นนับรวมที่นี่ คำกริยาใช้รูปเดียวกับที่แต่ละแถวภาษาใช้กับ \"กิน\" และ \"ดื่ม\"",
    id: "Berdiri — tegak di atas kaki. Bila satu kata kerja dipakai untuk \"sedang berdiri\" dan \"bangkit berdiri\", kata itu dihitung di sini. Kata kerja ditulis dalam bentuk yang dipakai tiap baris bahasa untuk \"makan\" dan \"minum\".",
    hi: "खड़ा होना — पैरों पर सीधा रहना। जहाँ \"खड़े रहना\" और \"उठ खड़े होना\" के लिए एक ही क्रिया है, वह यहाँ गिनी जाती है। क्रिया उसी रूप में दी गई है जो हर भाषा की पंक्ति \"खाना\" और \"पीना\" के लिए रखती है।",
    de: "Stehen — aufrecht auf den Füßen sein. Wo ein Verb stehen und aufstehen umfasst, zählt es hier. Das Verb steht in der Form, die jede Sprachzeile für essen und trinken verwendet.",
    fr: "Se tenir debout — être droit sur ses pieds. Là où un même verbe signifie être debout et se lever, il compte ici. Le verbe est donné sous la forme que chaque ligne de langue emploie pour manger et boire.",
    it: "Stare in piedi — stare dritti sui piedi. Dove un solo verbo significa stare in piedi e alzarsi, conta qui. Il verbo è dato nella forma che ogni riga usa per mangiare e bere.",
    es: "Estar de pie — mantenerse erguido sobre los pies. Donde un verbo abarca estar de pie y levantarse, cuenta aquí. El verbo aparece en la forma que cada fila de lengua usa para comer y beber.",
    es_eu: "Estar de pie — mantenerse erguido sobre los pies. Donde un verbo abarca estar de pie y levantarse, cuenta aquí. El verbo aparece en la forma que cada fila de lengua usa para comer y beber.",
    es_mx: "Estar de pie — mantenerse erguido sobre los pies. Donde un verbo abarca estar de pie y levantarse, cuenta aquí. El verbo aparece en la forma que cada fila de lengua usa para comer y beber.",
    pt: "Estar de pé — manter-se ereto sobre os pés. Onde um verbo abrange estar de pé e levantar-se, conta aqui. O verbo aparece na forma que cada linha de língua usa para comer e beber.",
    pt_eu: "Estar de pé — manter-se ereto sobre os pés. Onde um verbo abrange estar de pé e levantar-se, conta aqui. O verbo aparece na forma que cada linha de língua usa para comer e beber.",
    pt_br: "Estar de pé — manter-se ereto sobre os pés. Onde um verbo abrange estar de pé e levantar-se, conta aqui. O verbo aparece na forma que cada linha de língua usa para comer e beber.",
    ru: "Стоять — держаться прямо на ногах. Где один глагол значит и «стоять», и «встать», он здесь учитывается. Глагол дан в той форме, в какой каждая строка языка даёт «есть» и «пить».",
    uk: "Стояти — триматися прямо на ногах. Де одне дієслово означає і «стояти», і «встати», воно тут ураховується. Дієслово подано в тій формі, у якій кожен рядок мови подає «їсти» і «пити».",
    ar: "وقف — الانتصاب على القدمين. حيث يجمع فعل واحد معنى الوقوف والنهوض يُحسب هنا. يُعطى الفعل بالصيغة التي يستعملها كل سطر لغوي لـ«أكل» و«شرب».",
    he: "לעמוד — להיות זקוף על הרגליים. כשפועל אחד משמש ל\"עומד\" ול\"קם\", הוא נחשב כאן. הפועל ניתן בצורה שכל שורה משתמשת בה ל\"לאכול\" ו\"לשתות\".",
    sw: "Kusimama — kuwa wima kwa miguu. Kitenzi kimoja kikitumika kwa kusimama na kuinuka, kinahesabiwa hapa. Kitenzi kimeandikwa katika umbo ambalo kila mstari wa lugha hutumia kwa \"kula\" na \"kunywa\".",
  },
  family: {
    aa: "plain",
    abs: "plain",
    ace: "plain",
    acn: "rjap",
    adt: "plain",
    ady: "plain",
    af: "steh",
    agt: "plain",
    agx: "plain",
    ain: "plain",
    ak: "plain",
    akb: "plain",
    alt: "tur",
    am: "plain",
    ami: "plain",
    ang: "steh",
    ani: "plain",
    aqc: "plain",
    ar: "plain",
    arn: "plain",
    as: "plain",
    az: "tur",
    azb: "tur",
    ba: "tur",
    ban: "plain",
    bdk: "plain",
    be: "steh",
    bej: "plain",
    bg: "steh",
    bik: "plain",
    bjn: "plain",
    blc: "plain",
    blr: "plain",
    bn: "plain",
    bs: "steh",
    bto: "plain",
    btx: "plain",
    bxd: "plain",
    bxr: "plain",
    cab: "plain",
    cak: "plain",
    cdo: "khia",
    ce: "plain",
    ceb: "plain",
    chr: "plain",
    cjy: "zhan",
    ckb: "steh",
    ckt: "plain",
    cnh: "plain",
    cni: "plain",
    cnp: "khia",
    cpx: "khia",
    crh: "tur",
    cs: "steh",
    cu: "steh",
    cv: "tur",
    cy: "steh",
    da: "steh",
    dar: "plain",
    de: "steh",
    de_at: "steh",
    de_ch: "steh",
    dru: "plain",
    dsb: "steh",
    dta: "plain",
    dtp: "plain",
    ebu: "plain",
    ee: "plain",
    el: "steh",
    en: "steh",
    en_aave: "steh",
    en_app: "steh",
    en_au: "steh",
    en_brum: "steh",
    en_ca: "steh",
    en_ck: "steh",
    en_est: "steh",
    en_geordie: "steh",
    en_ie: "steh",
    en_in: "steh",
    en_jam: "steh",
    en_ke: "steh",
    en_manc: "steh",
    en_ng: "steh",
    en_nz: "steh",
    en_ph: "steh",
    en_sco: "steh",
    en_scouse: "steh",
    en_sg: "steh",
    en_south: "steh",
    en_us: "steh",
    en_wc: "steh",
    en_wls: "steh",
    en_yk: "steh",
    en_za: "steh",
    enm: "steh",
    enq: "plain",
    eo: "steh",
    et: "saistak",
    eu: "plain",
    evn: "ili",
    fa: "steh",
    fa_clas: "steh",
    ff: "plain",
    fi: "saistak",
    fo: "steh",
    fra_jer: "plain",
    frr: "steh",
    fur: "steh",
    fy: "steh",
    ga: "steh",
    gag: "tur",
    gan: "khia",
    gd: "steh",
    gez: "plain",
    gil: "plain",
    gmh: "steh",
    gn: "plain",
    goh: "steh",
    gor: "plain",
    got: "steh",
    gqu: "plain",
    grt: "plain",
    gsw: "steh",
    guz: "plain",
    gv: "steh",
    h_vedic: "steh",
    hak_cn: "khia",
    hak_hl: "khia",
    hak_tw: "khia",
    haw: "plain",
    hi: "plain",
    hil: "plain",
    hmn: "plain",
    hot: "plain",
    hr: "steh",
    hsn: "zhan",
    ht: "plain",
    hu: "plain",
    hui: "plain",
    huz: "plain",
    hy: "plain",
    ia: "steh",
    ibg: "plain",
    id: "plain",
    ii: "rjap",
    ilo: "plain",
    inh: "plain",
    is: "steh",
    itb: "plain",
    itl: "plain",
    ium: "plain",
    izh: "saistak",
    ja: "plain",
    ja_heian: "plain",
    ja_oki: "plain",
    jio: "plain",
    jiu: "plain",
    jra: "plain",
    jv: "plain",
    ka: "plain",
    kab: "plain",
    kam: "plain",
    kbd: "plain",
    kca: "plain",
    kde: "plain",
    kek: "plain",
    ket: "plain",
    kgg: "plain",
    khv: "plain",
    ki: "plain",
    kk: "tur",
    kl: "plain",
    km: "plain",
    kmc: "plain",
    kn: "nil",
    ko: "plain",
    ko_em: "plain",
    ko_jeju: "plain",
    ko_mid: "plain",
    koi: "plain",
    kos: "plain",
    kpf: "plain",
    kpv: "plain",
    krc: "tur",
    krj: "plain",
    krl: "saistak",
    ksb: "plain",
    ksh: "steh",
    kw: "steh",
    ky: "tur",
    la: "steh",
    la_late: "steh",
    lbe: "plain",
    lez: "plain",
    lg: "plain",
    lhu: "plain",
    li: "steh",
    lic: "plain",
    liv: "plain",
    ln: "plain",
    lt: "steh",
    lus: "plain",
    lv: "steh",
    max: "plain",
    mch: "plain",
    mdf: "plain",
    mdh: "plain",
    meu: "plain",
    mg: "plain",
    mhr: "plain",
    mi: "plain",
    mk: "steh",
    ml: "nil",
    mlm: "plain",
    mmd: "plain",
    mn: "plain",
    mn_cn: "plain",
    mnc: "ili",
    mnp: "khia",
    mns: "plain",
    mqy: "plain",
    mra: "plain",
    ms: "plain",
    my: "rjap",
    myx: "plain",
    mzh: "plain",
    nan: "khia",
    nan_hai: "khia",
    nan_ph: "khia",
    nan_pn: "khia",
    nan_te: "khia",
    nan_xm: "khia",
    nan_zz: "khia",
    nci: "plain",
    nds: "steh",
    ne: "plain",
    nha: "plain",
    nia: "plain",
    nij: "plain",
    nio: "plain",
    niv: "plain",
    nl: "steh",
    nmf: "plain",
    nn: "steh",
    no: "steh",
    nog: "tur",
    non: "steh",
    nv: "plain",
    nyn: "plain",
    nzm: "plain",
    och: "rjap",
    oj: "plain",
    olo: "plain",
    orh: "ili",
    orv: "steh",
    os: "plain",
    osx: "steh",
    ota: "tur",
    ote: "plain",
    otk: "tur",
    p_dra: "nil",
    p_ine: "steh",
    p_sit: "rjap",
    p_tun: "ili",
    pag: "plain",
    pam: "plain",
    pao: "plain",
    pap: "plain",
    pau: "plain",
    pban: "plain",
    pbb: "plain",
    pdc: "steh",
    pi_edu: "steh",
    pjt: "plain",
    pl: "steh",
    pll: "plain",
    pmi: "plain",
    prs: "steh",
    ptrk: "tur",
    pzh: "plain",
    qu: "plain",
    quc: "plain",
    quy: "plain",
    quz: "plain",
    rad: "plain",
    rbb: "plain",
    rn: "plain",
    rsk: "steh",
    ru: "steh",
    ruq: "steh",
    rut: "plain",
    rw: "plain",
    sa: "steh",
    sa_edu: "steh",
    sah: "tur",
    sat: "plain",
    sbp: "plain",
    sco: "steh",
    sda: "plain",
    se: "plain",
    sel: "plain",
    shx: "plain",
    si: "steh",
    sjd: "plain",
    sk: "steh",
    sl: "steh",
    sm: "plain",
    sma: "plain",
    smj: "plain",
    sr: "steh",
    srh: "plain",
    srm: "plain",
    ssf: "plain",
    stq: "steh",
    suk: "plain",
    sux: "plain",
    sv: "steh",
    sw: "plain",
    ta: "nil",
    tab: "plain",
    tet: "plain",
    th: "plain",
    tk: "tur",
    tkr: "plain",
    tlh: "plain",
    to: "plain",
    tpi: "steh",
    tpn: "plain",
    tr: "tur",
    tsg: "plain",
    tsi: "plain",
    tt: "tur",
    ttj: "plain",
    tue: "plain",
    twm: "plain",
    ty: "plain",
    tyv: "tur",
    udm: "plain",
    ug: "tur",
    uk: "steh",
    ur: "plain",
    uz: "tur",
    vep: "saistak",
    vi: "plain",
    vi_c: "plain",
    vi_han: "rjap",
    vi_s: "plain",
    vro: "saistak",
    wbp: "plain",
    wls: "plain",
    wuu: "rjap",
    wuu_hz: "rjap",
    wuu_jh: "khia",
    wuu_nb: "rjap",
    wuu_sz: "rjap",
    wuu_wz: "khia",
    wym: "steh",
    xal: "plain",
    xul: "plain",
    yao: "plain",
    ygr: "plain",
    yi: "steh",
    ykg: "plain",
    yrk: "plain",
    yrl: "plain",
    yue: "khia",
    yue_dg: "khia",
    yue_nn: "khia",
    yue_ts: "khia",
    yue_zs: "khia",
    za: "plain",
    zh: "zhan",
    zh_cd: "zhan",
    zh_db: "zhan",
    zh_han: "rjap",
    zh_hf: "zhan",
    zh_jh: "zhan",
    zh_jn: "zhan",
    zh_lz: "zhan",
    zh_nj: "zhan",
    zh_sc: "zhan",
    zh_tang: "rjap",
    zh_tj: "zhan",
    zh_tw: "zhan",
    zh_wenyan_edu: "rjap",
    zh_wh: "zhan",
    zh_xa: "zhan",
    zh_yuan: "rjap",
    zu: "plain",
    he: "plain",
    tl: "plain",
    sq: "plain",
    ku: "plain",
    tg: "steh",
    es: "steh",
    es_an: "steh",
    es_mx: "plain",
    es_co: "plain",
    es_cl: "plain",
    es_ar: "plain",
    es_pe: "plain",
    es_do: "plain",
    es_ve: "plain",
    es_ec: "plain",
    es_gt: "plain",
    es_cu: "plain",
    pt: "steh",
    pt_br: "steh",
    it: "steh",
    ro: "steh",
    ca: "steh",
    scn: "steh",
    fr: "plain",
    fr_af: "plain",
    fr_qc: "plain",
    lo: "plain",
    pa: "plain",
    te: "nil",
    or: "plain",
    mr: "plain",
    gu: "plain",
    es_cr: "plain",
    es_hn: "plain",
    es_ni: "plain",
    es_sv: "plain",
    es_bo: "plain",
    es_pa: "plain",
    es_pr: "plain",
    es_uy: "plain",
    es_py: "steh",
    fr_lu: "plain",
    fr_cm: "plain",
    fr_sn: "plain",
    fr_ci: "plain",
    fr_ht: "plain",
    fr_be: "plain",
    fr_ch: "plain",
    pt_mo: "steh",
    pt_mz: "steh",
    pt_cv: "steh",
    pt_ao: "steh",
    ca_va: "steh",
    kaw: "plain",
    ja_edo: "plain",
    oar: "plain",
    myz: "plain",
    ar_qur: "plain",
    xlu: "steh",
    xpr: "steh",
    peo: "steh",
    xum: "steh",
    ps: "plain",
    csb: "steh",
    su: "plain",
    so: "plain",
    xng: "plain",
    jbo: "plain",
    lb: "steh",
    hy_grab: "plain",
    io: "steh",
    rup: "steh",
    el_grc: "steh",
    el_koi: "steh",
    pi: "steh",
    hbo: "plain",
    ja_kanbun: "plain",
    ja_chu: "plain",
    ojp: "plain",
    szl: "steh",
    ofs: "steh",
    ie: "steh",
    fr_class: "plain",
    de_lut: "steh",
    nan_qz: "khia",
    yo: "plain",
    kum: "tur",
    myv: "plain",
    hyw: "plain",
    ar_ps: "plain",
    yug: "plain",
    cic: "plain",
    zdj: "plain",
    lep: "plain",
    acw: "plain",
    pnb: "plain",
    mrw: "plain",
    bar: "steh",
    rif: "plain",
    tzm: "plain",
    njo: "plain",
    tkl: "plain",
    yur: "plain",
    chk: "plain",
    dak: "plain",
    jup: "plain",
    mdr: "plain",
    egy: "plain",
    qwc: "plain",
    ko_kp: "plain",
    ko_jl: "plain",
    ko_hg: "plain",
    th_n: "plain",
    ja_kg: "plain",
    ja_hak: "plain",
    ar_iq: "plain",
    ar_gulf: "plain",
    st: "plain",
    ar_jo: "plain",
    afb: "plain",
    zh_km: "zhan",
    shi: "plain",
    sid: "plain",
    mos: "plain",
    pcc: "plain",
    mak: "plain",
    aii: "plain",
    fj: "plain",
    pnt: "steh",
    urh: "plain",
    tzh: "plain",
    ab: "plain",
    acf: "plain",
    kjh: "tur",
    rar: "plain",
    tvl: "plain",
    cr: "plain",
    crk: "plain",
    fit: "saistak",
    mrj: "plain",
    bi: "steh",
    crs: "plain",
    smn: "plain",
    sms: "plain",
    cro: "plain",
    mrq: "plain",
    pmt: "plain",
    fud: "plain",
    fkv: "saistak",
    vot: "saistak",
    chy: "plain",
    el_kath: "steh",
    pura: "plain",
    p_toc: "plain",
    paus: "plain",
    sga: "steh",
    hit: "plain",
    txb: "plain",
    xto: "plain",
    gan_ja: "zhan",
    ar_tn: "plain",
    arq: "plain",
    min: "plain",
    sg: "plain",
    shu: "plain",
    teo: "plain",
    nd: "plain",
    ssw: "plain",
    nbl: "plain",
    mni: "plain",
    mam: "plain",
    pis: "steh",
    dtp_kzj: "plain",
    tsz: "plain",
    cho: "plain",
    nrf: "plain",
    gun: "plain",
    dng: "zhan",
    vo: "steh",
    duu: "plain",
    jya: "rjap",
    gld: "ili",
    qxs: "plain",
    ers: "plain",
    bca: "plain",
    nuf: "plain",
    clk: "plain",
    djr: "plain",
    tao: "plain",
    pyu: "plain",
    szy: "plain",
    ckv: "plain",
    ale: "plain",
    enf: "plain",
    yux: "plain",
    dlg: "tur",
    cjs: "tur",
    yuy: "plain",
    ybe: "tur",
    ame: "plain",
    hop: "plain",
    vi_mid: "plain",
    he_mis: "plain",
    arc: "plain",
    es_sgl: "steh",
    syc: "plain",
    vi_nom: "plain",
    p_hmx: "plain",
    mai: "plain",
    wo: "plain",
    ny: "plain",
    tn: "plain",
    ts: "plain",
    pwn: "plain",
    bnn: "plain",
    tay: "plain",
    trv: "plain",
    esu: "plain",
    ik: "plain",
    auj: "plain",
    mic: "plain",
    tsu: "plain",
    dbl: "plain",
    osc: "steh",
    pal: "steh",
    zgh: "plain",
    dje: "plain",
    shy: "plain",
    hif: "plain",
    co: "steh",
    hsb: "steh",
    akk: "plain",
    pmng: "plain",
    pmay: "plain",
    p_viet: "plain",
    p_kor: "plain",
    uga: "plain",
    fro: "steh",
    skr: "plain",
    jam: "steh",
    kmb: "plain",
    tyz: "plain",
    kha: "plain",
    unr: "plain",
    de_lu: "steh",
    rue: "steh",
    ho: "plain",
    xsr: "plain",
    lzz: "plain",
    kfa: "plain",
    kwk: "plain",
    niu: "plain",
    rap: "plain",
    win: "plain",
    rtm: "plain",
    xqa: "tur",
    cop: "plain",
    egy_dem: "plain",
    sukh: "plain",
    pkar: "plain",
    it_dan: "steh",
    pcm: "steh",
    hne: "plain",
    syl: "plain",
    pmy: "plain",
    kru: "plain",
    bbc: "plain",
    wa: "plain",
    gcf: "plain",
    ctu: "plain",
    kj: "plain",
    tcs: "steh",
    ohu: "plain",
    en_em: "steh",
    ave: "steh",
    kho: "steh",
  },
  routes: {
    steh: {"color":"#2563eb","emoji":"🧍","en":"Proto-Indo-European *steh₂- (stand, stāre, стоять)","ja":"印欧祖語 *steh₂- (stand, stāre, стоять)","ko":"인도유럽 조어 *steh₂- (stand, stāre, стоять)","zh":"原始印欧语 *steh₂- (stand, stāre, стоять)","yue":"原始印歐語 *steh₂- (stand, stāre, стоять)","vi":"tiếng Ấn-Âu nguyên thủy *steh₂- (stand, stāre, стоять)","th":"ภาษาอินโด-ยูโรเปียนดั้งเดิม *steh₂- (stand, stāre, стоять)","id":"Proto-Indo-Eropa *steh₂- (stand, stāre, стоять)","hi":"आदि-हिंद-यूरोपीय *steh₂- (stand, stāre, стоять)","de":"urindogermanisch *steh₂- (stand, stāre, стоять)","fr":"l'indo-européen commun *steh₂- (stand, stāre, стоять)","it":"il protoindoeuropeo *steh₂- (stand, stāre, стоять)","es":"el protoindoeuropeo *steh₂- (stand, stāre, стоять)","pt":"o proto-indo-europeu *steh₂- (stand, stāre, стоять)","ru":"праиндоевропейское *steh₂- (stand, stāre, стоять)","uk":"праіндоєвропейське *steh₂- (stand, stāre, стоять)","ar":"الهندو-أوروبية الأم *steh₂- (stand، stāre، стоять)","he":"הפרוטו-הודו-אירופית *steh₂- (stand, stāre, стоять)","sw":"Kihindi-Kiulaya asilia *steh₂- (stand, stāre, стоять)"},
    tur: {"color":"#d97706","emoji":"🐎","en":"Proto-Turkic *tur- (durmak, тұру, turmoq)","ja":"テュルク祖語 *tur- (durmak, тұру, turmoq)","ko":"튀르크 조어 *tur- (durmak, тұру, turmoq)","zh":"原始突厥语 *tur- (durmak, тұру, turmoq)","yue":"原始突厥語 *tur- (durmak, тұру, turmoq)","vi":"tiếng Turk nguyên thủy *tur- (durmak, тұру, turmoq)","th":"ภาษาเตอร์กิกดั้งเดิม *tur- (durmak, тұру, turmoq)","id":"Proto-Turkik *tur- (durmak, тұру, turmoq)","hi":"आदि-तुर्की *tur- (durmak, тұру, turmoq)","de":"urtürkisch *tur- (durmak, тұру, turmoq)","fr":"le proto-turc *tur- (durmak, тұру, turmoq)","it":"il prototurco *tur- (durmak, тұру, turmoq)","es":"el prototurco *tur- (durmak, тұру, turmoq)","pt":"o proto-túrquico *tur- (durmak, тұру, turmoq)","ru":"пратюркское *tur- (durmak, тұру, turmoq)","uk":"пратюркське *tur- (durmak, тұру, turmoq)","ar":"التركية الأم *tur- (durmak، тұру، turmoq)","he":"הפרוטו-טורקית *tur- (durmak, тұру, turmoq)","sw":"Kiturkiki asilia *tur- (durmak, тұру, turmoq)"},
    nil: {"color":"#be185d","emoji":"🌶️","en":"Proto-Dravidian *nil- (நில், ನಿಲ್ಲು, നിൽക്കുക)","ja":"ドラヴィダ祖語 *nil- (நில், ನಿಲ್ಲು, നിൽക്കുക)","ko":"드라비다 조어 *nil- (நில், ನಿಲ್ಲು, നിൽക്കുക)","zh":"原始达罗毗荼语 *nil- (நில், ನಿಲ್ಲು, നിൽക്കുക)","yue":"原始達羅毗荼語 *nil- (நில், ನಿಲ್ಲು, നിൽക്കുക)","vi":"tiếng Dravida nguyên thủy *nil- (நில், ನಿಲ್ಲು, നിൽക്കുക)","th":"ภาษาดราวิเดียนดั้งเดิม *nil- (நில், ನಿಲ್ಲು, നിൽക്കുക)","id":"Proto-Dravida *nil- (நில், ನಿಲ್ಲು, നിൽക്കുക)","hi":"आदि-द्रविड़ *nil- (நில், ನಿಲ್ಲು, നിൽക്കുക)","de":"urdravidisch *nil- (நில், ನಿಲ್ಲು, നിൽക്കുക)","fr":"le proto-dravidien *nil- (நில், ನಿಲ್ಲು, നിൽക്കുക)","it":"il protodravidico *nil- (நில், ನಿಲ್ಲು, നിൽക്കുക)","es":"el protodravídico *nil- (நில், ನಿಲ್ಲು, നിൽക്കുക)","pt":"o proto-dravídico *nil- (நில், ನಿಲ್ಲು, നിൽക്കുക)","ru":"прадравидийское *nil- (நில், ನಿಲ್ಲು, നിൽക്കുക)","uk":"прадравідійське *nil- (நில், ನಿಲ್ಲು, നിൽക്കുക)","ar":"الدرافيدية الأم *nil- (நில்، ನಿಲ್ಲು، നിൽക്കുക)","he":"הפרוטו-דרווידית *nil- (நில், ನಿಲ್ಲು, നിൽക്കുക)","sw":"Kidravidi asilia *nil- (நில், ನಿಲ್ಲು, നിൽക്കുക)"},
    ili: {"color":"#0891b2","emoji":"🦌","en":"Proto-Tungusic *ïlï- (ᡳᠯᡳᠮᠪᡳ, илми, ɪlɪ)","ja":"ツングース祖語 *ïlï- (ᡳᠯᡳᠮᠪᡳ, илми, ɪlɪ)","ko":"퉁구스 조어 *ïlï- (ᡳᠯᡳᠮᠪᡳ, илми, ɪlɪ)","zh":"原始通古斯语 *ïlï- (ᡳᠯᡳᠮᠪᡳ, илми, ɪlɪ)","yue":"原始通古斯語 *ïlï- (ᡳᠯᡳᠮᠪᡳ, илми, ɪlɪ)","vi":"tiếng Tungus nguyên thủy *ïlï- (ᡳᠯᡳᠮᠪᡳ, илми, ɪlɪ)","th":"ภาษาตุงกูสิกดั้งเดิม *ïlï- (ᡳᠯᡳᠮᠪᡳ, илми, ɪlɪ)","id":"Proto-Tungus *ïlï- (ᡳᠯᡳᠮᠪᡳ, илми, ɪlɪ)","hi":"आदि-तुंगुसी *ïlï- (ᡳᠯᡳᠮᠪᡳ, илми, ɪlɪ)","de":"urtungusisch *ïlï- (ᡳᠯᡳᠮᠪᡳ, илми, ɪlɪ)","fr":"le proto-toungouse *ïlï- (ᡳᠯᡳᠮᠪᡳ, илми, ɪlɪ)","it":"il prototunguso *ïlï- (ᡳᠯᡳᠮᠪᡳ, илми, ɪlɪ)","es":"el prototungús *ïlï- (ᡳᠯᡳᠮᠪᡳ, илми, ɪlɪ)","pt":"o proto-tungúsico *ïlï- (ᡳᠯᡳᠮᠪᡳ, илми, ɪlɪ)","ru":"пратунгусское *ïlï- (ᡳᠯᡳᠮᠪᡳ, илми, ɪlɪ)","uk":"пратунгуське *ïlï- (ᡳᠯᡳᠮᠪᡳ, илми, ɪlɪ)","ar":"التونغوسية الأم *ïlï- (ᡳᠯᡳᠮᠪᡳ، илми، ɪlɪ)","he":"הפרוטו-טונגוסית *ïlï- (ᡳᠯᡳᠮᠪᡳ, илми, ɪlɪ)","sw":"Kitungusi asilia *ïlï- (ᡳᠯᡳᠮᠪᡳ, илми, ɪlɪ)"},
    saistak: {"color":"#4f46e5","emoji":"🌲","en":"Proto-Finnic *saistak (seisoa, seisma, saisma)","ja":"フィン祖語 *saistak (seisoa, seisma, saisma)","ko":"핀어파 조어 *saistak (seisoa, seisma, saisma)","zh":"原始芬兰语支 *saistak (seisoa, seisma, saisma)","yue":"原始芬蘭語支 *saistak (seisoa, seisma, saisma)","vi":"tiếng Finn nguyên thủy *saistak (seisoa, seisma, saisma)","th":"ภาษาฟินนิกดั้งเดิม *saistak (seisoa, seisma, saisma)","id":"Proto-Finnik *saistak (seisoa, seisma, saisma)","hi":"आदि-फ़िनिक *saistak (seisoa, seisma, saisma)","de":"urfinnisch *saistak (seisoa, seisma, saisma)","fr":"le proto-finnique *saistak (seisoa, seisma, saisma)","it":"il protofinnico *saistak (seisoa, seisma, saisma)","es":"el protofínico *saistak (seisoa, seisma, saisma)","pt":"o proto-fínico *saistak (seisoa, seisma, saisma)","ru":"праприбалтийско-финское *saistak (seisoa, seisma, saisma)","uk":"праприбалтійсько-фінське *saistak (seisoa, seisma, saisma)","ar":"الفنلندية الأم *saistak (seisoa، seisma، saisma)","he":"הפרוטו-פינית *saistak (seisoa, seisma, saisma)","sw":"Kifini asilia *saistak (seisoa, seisma, saisma)"},
    rjap: {"color":"#7c3aed","emoji":"🏮","en":"Proto-Sino-Tibetan *kV-r(j)əp (立, ရပ်, ꉆ)","ja":"シナ・チベット祖語 *kV-r(j)əp (立, ရပ်, ꉆ)","ko":"중국티베트 조어 *kV-r(j)əp (立, ရပ်, ꉆ)","zh":"原始汉藏语 *kV-r(j)əp (立, ရပ်, ꉆ)","yue":"原始漢藏語 *kV-r(j)əp (立, ရပ်, ꉆ)","vi":"tiếng Hán-Tạng nguyên thủy *kV-r(j)əp (立, ရပ်, ꉆ)","th":"ภาษาซิโน-ทิเบตันดั้งเดิม *kV-r(j)əp (立, ရပ်, ꉆ)","id":"Proto-Sino-Tibet *kV-r(j)əp (立, ရပ်, ꉆ)","hi":"आदि-चीनी-तिब्बती *kV-r(j)əp (立, ရပ်, ꉆ)","de":"ursinotibetisch *kV-r(j)əp (立, ရပ်, ꉆ)","fr":"le proto-sino-tibétain *kV-r(j)əp (立, ရပ်, ꉆ)","it":"il protosinotibetano *kV-r(j)əp (立, ရပ်, ꉆ)","es":"el protosinotibetano *kV-r(j)əp (立, ရပ်, ꉆ)","pt":"o proto-sino-tibetano *kV-r(j)əp (立, ရပ်, ꉆ)","ru":"прасино-тибетское *kV-r(j)əp (立, ရပ်, ꉆ)","uk":"прасино-тибетське *kV-r(j)əp (立, ရပ်, ꉆ)","ar":"الصينية التبتية الأم *kV-r(j)əp (立، ရပ်، ꉆ)","he":"הפרוטו-סינו-טיבטית *kV-r(j)əp (立, ရပ်, ꉆ)","sw":"Kisino-Tibeti asilia *kV-r(j)əp (立, ရပ်, ꉆ)"},
    khia: {"color":"#ea580c","emoji":"🍵","en":"Chinese 徛 (徛)","ja":"中国語 徛 (徛)","ko":"중국어 徛 (徛)","zh":"汉语 徛 (徛)","yue":"漢語 徛 (徛)","vi":"tiếng Hán 徛 (徛)","th":"ภาษาจีน 徛 (徛)","id":"bahasa Tionghoa 徛 (徛)","hi":"चीनी 徛 (徛)","de":"chinesisch 徛 (徛)","fr":"le chinois 徛 (徛)","it":"il cinese 徛 (徛)","es":"el chino 徛 (徛)","pt":"o chinês 徛 (徛)","ru":"китайское 徛 (徛)","uk":"китайське 徛 (徛)","ar":"الصينية 徛 (徛)","he":"הסינית 徛 (徛)","sw":"Kichina 徛 (徛)"},
    zhan: {"color":"#dc2626","emoji":"🚉","en":"Chinese 站 (站)","ja":"中国語 站 (站)","ko":"중국어 站 (站)","zh":"汉语 站 (站)","yue":"漢語 站 (站)","vi":"tiếng Hán 站 (站)","th":"ภาษาจีน 站 (站)","id":"bahasa Tionghoa 站 (站)","hi":"चीनी 站 (站)","de":"chinesisch 站 (站)","fr":"le chinois 站 (站)","it":"il cinese 站 (站)","es":"el chino 站 (站)","pt":"o chinês 站 (站)","ru":"китайское 站 (站)","uk":"китайське 站 (站)","ar":"الصينية 站 (站)","he":"הסינית 站 (站)","sw":"Kichina 站 (站)"},
    plain: {"color":"#94a3b8","emoji":"🔤","en":"a word of its own","ja":"固有の語","ko":"고유어","zh":"自有的词","yue":"自有嘅詞","vi":"từ riêng","th":"คำเฉพาะของภาษา","id":"kata tersendiri","hi":"अपना अलग शब्द","de":"ein eigenes Wort","fr":"un mot propre","it":"una parola propria","es":"una palabra propia","pt":"uma palavra própria","ru":"собственное слово","uk":"власне слово","ar":"كلمة خاصة","he":"מילה משלה","sw":"neno lake lenyewe"},
  },
  data: {
    aa: ["soolé", "soːle"],  // en.wiktionary soole (Afar); stand translations.
    abs: ["badiri", "badiri"],  // ABVD.
    ace: ["dong", "dɔŋ"],  // ABVD.
    acn: ["ʑap55", "ʑap˥˥"],  // lexibank suntb / sagartst / peirosst / lamanisoic; STEDT; Wiktionary.
    adt: ["yuwa-", "juwa"],  // lexibank bowernpny.
    ady: ["щытын", "ɕətən"],  // Wiktionary.
    af: ["staan", "stɑːn"],  // Wiktionary (+lexibank).
    agt: ["mʌgtayuk", "mʌɡtajuk"],  // ABVD.
    agx: ["гъузанас", "ʁuzanas"],  // lexibank IDS.
    ain: ["アㇱ", "as"],  // Wiktionary.
    ak: ["gyina", "dʑina"],  // en.wiktionary gyina (Akan).
    akb: ["diri", "diri"],  // ABVD.
    alt: ["турар", "tuˈrar"],  // Wiktionary (en) translation table + Wiktionary entry (kaikki.org) + Savelyev Turkic (lexibank).
    am: ["መቆም", "məkʼom"],  // Module:Swadesh/data/am; en.wiktionary መቆም.
    ami: ["tumireng", "tumiɾəŋ"],  // ABVD.
    ang: ["standan", "ˈstɑndɑn"],  // Wiktionary + IE-CoR.
    ani: ["зуди вигъиду", "zudi wiʁidu"],  // lexibank IDS.
    aqc: ["оцис", "otsis"],  // lexibank IDS/WOLD.
    ar: ["وقف", "waqafa"],  // en.wiktionary stand translations; NorthEuraLex; Swadesh ar.
    arn: ["witrapüran", "wiʈʂapɨɻan"],  // lexibank WOLD.
    as: ["থিয় হোৱা", "tʰiɔ ɦʊa"],  // Wiktionary.
    az: ["durmaq", "durˈmɑx"],  // Wiktionary (en) translation table + Wiktionary entry (kaikki.org) + NorthEuraLex.
    azb: ["دورماق", "durˈmɑɡ"],  // Wiktionary az entry Arabic-script variant ({{az-variant}}) + Wiktionary (en) translation table.
    ba: ["тороу", "toˈrow"],  // Wiktionary (en) translation table + Wiktionary entry (kaikki.org) + NorthEuraLex.
    ban: ["majujuk", "madʒudʒuk"],  // ABVD.
    bdk: ["агъми йихьар", "aʁmi jixar"],  // lexibank IDS.
    be: ["стаяць", "staˈjatsʲ"],  // Wiktionary + NorthEuraLex/IE-CoR.
    bej: ["gada", "ɡada"],  // Module:Swadesh/data/bej.
    bg: ["стоя", "stoˈjɤ"],  // Wiktionary + IDS.
    bik: ["tindog", "tinˈdoɡ"],  // Wiktionary.
    bjn: ["badiri", "badiri"],  // ABVD.
    blc: ["łm", "ɬm"],  // IDS.
    blr: ["ćɔŋ51", "tɕɔŋ˥˩"],  // Peiros Austroasiatic (lexibank/peirosaustroasiatic).
    bn: ["দাঁড়ানো", "dãɽano"],  // Wiktionary; NorthEuraLex.
    bs: ["stajati", "ˈstajati"],  // Wiktionary + NorthEuraLex.
    bto: ["tindog", "tinˈdoɡ"],  // ABVD.
    btx: ["cinder", "tʃindər"],  // lexibank ABVD.
    bxd: ["jɛʔ55", "jɛʔ˥˥"],  // lexibank sagartst/peirosst.
    bxr: ["зогсохо", "zoɡsoxo"],  // NorthEuraLex + Robbeets et al. triangulation.
    cab: ["ararama", "aɾaɾama"],  // lexibank walkerarawakan (Garifuna).
    cak: ["paʼeʼ", "paʔeʔ"],  // Wiktionary.
    cdo: ["徛", "kʰiɛ˨˦˨"],  // Wiktionary dial-syn + Wiktionary + MCPDict + lexibank.
    ce: ["латта", "latta"],  // Wiktionary.
    ceb: ["tindog", "ˈtindoɡ"],  // Wiktionary.
    chr: ["ᎦᏙᎦ", "ɡadoɡa"],  // Wiktionary.
    cjy: ["站", "tsæ̃˦˥"],  // Wiktionary dial-syn + Wiktionary + MCPDict.
    ckb: ["وەستان", "wastaːn"],  // Wiktionary (translation table); DiACL; IE-CoR.
    ckt: ["вэтчатвак", "wettɕatwak"],  // lexibank northeuralex.
    cnh: ["dir", "dir"],  // lexibank sagartst / peirosst.
    cni: ["nokatia", "nokatia"],  // lexibank walkerarawakan (Asháninka).
    cnp: ["徛", "ki˨˦"],  // Wiktionary dial-syn + MCPDict.
    cpx: ["徛", "kʰyɒ˩˩"],  // Wiktionary dial-syn + Wiktionary + MCPDict + lexibank.
    crh: ["turmaq", "turˈmaq"],  // Wiktionary (en) translation table + Wiktionary entry (kaikki.org) + Savelyev Turkic (lexibank).
    cs: ["stát", "staːt"],  // Wiktionary + NorthEuraLex/IE-CoR.
    cu: ["стоꙗти", "stojati"],  // Wiktionary.
    cv: ["тӑр", "tər"],  // NorthEuraLex + Savelyev Turkic (lexibank).
    cy: ["sefyll", "ˈsɛvɨɬ"],  // Wiktionary (+lexibank).
    da: ["stå", "sd̥ɔˀ"],  // Wiktionary (+lexibank).
    dar: ["тӏашилзес", "tʼaʃilzes"],  // lexibank IDS.
    de: ["stehen", "ˈʃteːən"],  // Wiktionary (+lexibank).
    de_at: ["stehen", "ˈʃteːən"],  // Wiktionary (+lexibank).
    de_ch: ["stehen", "ˈʃteːən"],  // Wiktionary (+lexibank).
    dru: ["waidi", "waidi"],  // ABVD.
    dsb: ["stojaś", "ˈstɔjaɕ"],  // Wiktionary + WOLD/IE-CoR.
    dta: ["bai-", "bai"],  // Robbeets et al. triangulation + Starostin Altaic (lexibank).
    dtp: ["ingkakat", "iŋkakat"],  // ABVD.
    ebu: ["kũrũgama", "koɾoɣama"],  // lexibank tls Embu.
    ee: ["tsitrɛ", "tsitrɛ"],  // en.wiktionary stand translations; tsitrɛ (Ewe).
    el: ["στέκομαι", "ˈstekome"],  // Wiktionary + NorthEuraLex.
    en: ["stand", "stænd"],  // Wiktionary (+lexibank).
    en_aave: ["stand", "stæːnd"],  // Wiktionary (+lexibank).
    en_app: ["stand", "stænd"],  // Wiktionary (+lexibank).
    en_au: ["stand", "stæːnd"],  // Wiktionary (+lexibank).
    en_brum: ["stand", "stand"],  // Wiktionary (+lexibank).
    en_ca: ["stand", "stænd"],  // Wiktionary (+lexibank).
    en_ck: ["stand", "stænd"],  // Wiktionary (+lexibank).
    en_est: ["stand", "stænd"],  // Wiktionary (+lexibank).
    en_geordie: ["stand", "stand"],  // Wiktionary (+lexibank).
    en_ie: ["stand", "stand"],  // Wiktionary (+lexibank).
    en_in: ["stand", "stænɖ"],  // Wiktionary (+lexibank).
    en_jam: ["stand", "stand"],  // Wiktionary (+lexibank).
    en_ke: ["stand", "stænd"],  // Wiktionary (+lexibank).
    en_manc: ["stand", "stand"],  // Wiktionary (+lexibank).
    en_ng: ["stand", "stænd"],  // Wiktionary (+lexibank).
    en_nz: ["stand", "stænd"],  // Wiktionary (+lexibank).
    en_ph: ["stand", "stænd"],  // Wiktionary (+lexibank).
    en_sco: ["stand", "stand"],  // Wiktionary (+lexibank).
    en_scouse: ["stand", "stand"],  // Wiktionary (+lexibank).
    en_sg: ["stand", "stɛn"],  // Wiktionary (+lexibank).
    en_south: ["stand", "stæːənd"],  // Wiktionary (+lexibank).
    en_us: ["stand", "stænd"],  // Wiktionary (+lexibank).
    en_wc: ["stand", "stand"],  // Wiktionary (+lexibank).
    en_wls: ["stand", "stand"],  // Wiktionary (+lexibank).
    en_yk: ["stand", "stand"],  // Wiktionary (+lexibank).
    en_za: ["stand", "stænd"],  // Wiktionary (+lexibank).
    enm: ["stonden", "ˈstɔndən"],  // Wiktionary (+lexibank).
    enq: ["katenge", "kateŋɡe"],  // lexibank ABVD/transnewguineaorg.
    eo: ["stari", "ˈstari"],  // Wiktionary.
    et: ["seisma", "ˈseismɑ"],  // Wiktionary (en) translation table + Wiktionary entry (kaikki.org) + NorthEuraLex.
    eu: ["zutik egon", "s̻utik eɣon"],  // Wiktionary translation table.
    evn: ["илми", "ilmiː"],  // Wiktionary (en) translation table + Wiktionary entry (kaikki.org) + NorthEuraLex.
    fa: ["ایستادن", "iːstɒːˈdæn"],  // Wiktionary; NorthEuraLex; IDS.
    fa_clas: ["ایستادن", "eːstaːdan"],  // Wiktionary.
    ff: ["daraade", "daɾaːde"],  // en.wiktionary daragol (Fula).
    fi: ["seisoa", "ˈseisoɑ"],  // Wiktionary (en) translation table + Wiktionary entry (kaikki.org) + NorthEuraLex.
    fo: ["standa", "ˈstanta"],  // Wiktionary (+lexibank).
    fra_jer: ["dréchi", "dreˈʃi"],  // Wiktionary (kaikki).
    frr: ["stönje", "ˈstœnʲə"],  // Wiktionary.
    fur: ["stâ", "staː"],  // Wiktionary (kaikki) + DiACL.
    fy: ["stean", "stɪə̯n"],  // Wiktionary (kaikki) + DiACL.
    ga: ["seas", "ʃasˠ"],  // Wiktionary (kaikki) + IDS + NorthEuraLex.
    gag: ["durmaa", "durˈmaː"],  // Wiktionary entry (kaikki.org) + Robbeets et al. triangulation.
    gan: ["徛", "tɕʰi˨˩"],  // Wiktionary dial-syn + Wiktionary + MCPDict.
    gd: ["seas", "ʃes"],  // Wiktionary (kaikki) + DiACL.
    gez: ["ቆመ", "kʼoːma"],  // en.wiktionary stand translations; ቆመ (Ge'ez); kitchensemitic.
    gil: ["teirake", "teiɾake"],  // ABVD.
    gmh: ["stân", "staːn"],  // Wiktionary (kaikki) + IDS + IE-CoR.
    gn: ["ñemboʼy", "ɲẽmboˈʔɨ"],  // Wiktionary.
    goh: ["stān", "staːn"],  // Wiktionary (kaikki) + IDS + IE-CoR.
    gor: ["timihulo", "timiˈhulo"],  // ABVD.
    got: ["𐍃𐍄𐌰𐌽𐌳𐌰𐌽", "ˈstandan"],  // Wiktionary (kaikki) + IDS + DiACL + IE-CoR.
    gqu: ["ku33", "ku˧˧"],  // ABVD (lexibank/abvd CLDF).
    grt: ["chadenga", "tʃadeŋa"],  // Wiktionary; lexibank peirosst; STEDT Burling.
    gsw: ["stah", "ʃtɒː"],  // Wiktionary (kaikki) + IE-CoR.
    guz: ["gotenena", "ɡotenena"],  // lexibank TLS.
    gv: ["shassoo", "ˈʃazu"],  // DiACL + IE-CoR.
    h_vedic: ["तिष्ठति", "tíʂʈʰɐti"],  // Wiktionary.
    hak_cn: ["徛", "kʰi˦"],  // Wiktionary dial-syn + Wiktionary + MCPDict.
    hak_hl: ["徛", "kʰi˥˧"],  // Wiktionary dial-syn + Wiktionary.
    hak_tw: ["徛", "kʰi˨˦"],  // Wiktionary dial-syn + Wiktionary.
    haw: ["kū", "kuː"],  // Wiktionary.
    hi: ["खड़ा होना", "kʰəɽaː hoːnaː"],  // Wiktionary (translation table); NorthEuraLex; LSI.
    hil: ["tindog", "tindoɡ"],  // ABVD.
    hmn: ["sawv ntsug", "ʂaɨ˨˦ ᶯdʐu˧˩"],  // WOLD (lexibank/wold).
    hot: ["vadiŋ", "vadiŋ"],  // ABVD.
    hr: ["stajati", "stǎjati"],  // Wiktionary + NorthEuraLex.
    hsn: ["站", "tsan˦˥"],  // Wiktionary dial-syn + Wiktionary + MCPDict.
    ht: ["kanpe", "kãpe"],  // Wiktionary.
    hu: ["állni", "ˈaːlni"],  // Wiktionary (en) translation table + Wiktionary entry (kaikki.org) + NorthEuraLex.
    hui: ["heya", "heja"],  // lexibank transnewguineaorg.
    huz: ["беча", "betʃa"],  // lexibank IDS.
    hy: ["կանգնել", "kɑnɡˈnel"],  // Wiktionary + NorthEuraLex.
    ia: ["star", "star"],  // Wiktionary.
    ibg: ["tumaddag", "tumadːaɡ"],  // lexibank ABVD.
    id: ["berdiri", "bərˈdiri"],  // Wiktionary.
    ii: ["ꉆ", "hi˥"],  // Wiktionary; STEDT Sun ZMYY / Huang&Dai.
    ilo: ["agtakder", "ʔaɡtakˈdəɾ"],  // ABVD.
    inh: ["латта", "latta"],  // Wiktionary.
    is: ["standa", "ˈstanta"],  // Wiktionary (kaikki) + NorthEuraLex + IE-CoR.
    itb: ["mittaʼnek", "mittaʔnɨk"],  // ABVD.
    itl: ["тҳзокас", "tχzokas"],  // NorthEuraLex.
    ium: ["souv", "sou˦"],  // Wiktionary.
    izh: ["seissa", "ˈseisːɑ"],  // Wiktionary.
    ja: ["立つ", "tatsɯ"],  // Wiktionary (en) translation table + Wiktionary entry (kaikki.org) + WOLD.
    ja_heian: ["立つ", "tatu"],  // 精選版 日本国語大辞典 (kotobank.jp) + Robbeets et al. triangulation (Old Japanese).
    ja_oki: ["立ちゅん", "tatɕuɴ"],  // Wiktionary Okinawan entry (kaikki.org) + Robbeets et al. triangulation (Okinawa Shuri).
    jio: ["suːn", "suːn˥"],  // ABVD (lexibank/abvd CLDF).
    jiu: ["xɛ55", "xɛ˥˥"],  // lexibank peirosst / lamanisoic; STEDT.
    jra: ["dơgŭ", "dəɡuʔ"],  // lexibank ABVD.
    jv: ["ngadeg", "ŋadəɡ"],  // ABVD.
    ka: ["დგომა", "dɡoma"],  // Wiktionary.
    kab: ["bedd", "bədː"],  // Module:Swadesh/data/kab.
    kam: ["kũũngama", "koːŋɡama"],  // lexibank tls Kamba_kitu.
    kbd: ["тэджын", "tadʒən"],  // Wiktionary.
    kca: ["ӆойты", "ˈɬojtɯ"],  // NorthEuraLex + IDS (lexibank).
    kde: ["kwimila", "kwimila"],  // lexibank tls Makonde; Mabia.
    kek: ["xaqliik", "ʃaqliːk"],  // lexibank wold + sabor.
    ket: ["инь", "jiɲ"],  // NorthEuraLex + WOLD.
    kgg: ["dʰuŋ", "dʰuŋ"],  // lexibank ABVD/wustphylogenies.
    khv: ["багьбеча", "bahbetʃa"],  // lexibank IDS.
    ki: ["kũrũgama", "koɾoːɣama"],  // en.wiktionary rũgama (Kikuyu).
    kk: ["тұру", "tʊˈruw"],  // Wiktionary (en) translation table + Wiktionary entry (kaikki.org) + NorthEuraLex.
    kl: ["sikingavoq", "sikiŋavoq"],  // NorthEuraLex.
    km: ["ឈរ", "cʰɔː"],  // Wiktionary.
    kmc: ["jun55", "jun˥˥"],  // ABVD (lexibank/abvd CLDF).
    kn: ["ನಿಲ್ಲು", "nilːu"],  // Wiktionary; NorthEuraLex.
    ko: ["서다", "sʌda"],  // Wiktionary (en) translation table + Wiktionary entry (kaikki.org) + NorthEuraLex.
    ko_em: ["셔다", "sjəda"],  // 우리말어휘역사사전 (kdict.korean.go.kr/history).
    ko_jeju: ["사다", "sada"],  // 우리말샘 (opendict.korean.go.kr).
    ko_mid: ["셔·다", "sjəta"],  // Wiktionary Middle Korean entry (kaikki.org) + 우리말어휘역사사전 (kdict.korean.go.kr/history).
    koi: ["сулавны", "sulavnɨ"],  // NorthEuraLex + Wiktionary + UraLex.
    kos: ["tu", "tu"],  // ABVD.
    kpf: ["kin-", "kin"],  // lexibank mcelhanonhuon/transnewguineaorg.
    kpv: ["сулавны", "ˈsulavnɨ"],  // NorthEuraLex + IDS.
    krc: ["турургъа", "tururˈʁa"],  // Wiktionary.
    krj: ["matindog", "matindoɡ"],  // lexibank ABVD.
    krl: ["seisuo", "ˈseisuo"],  // NorthEuraLex + Wiktionary + UraLex.
    ksb: ["kughooka", "kuɣoːka"],  // lexibank tls Sambaa.
    ksh: ["stonn", "ʃtɔn"],  // Wiktionary (kaikki).
    kw: ["sevel", "ˈsɛvɛl"],  // Wiktionary (kaikki) + DiACL + IE-CoR.
    ky: ["туруу", "tuˈruː"],  // Wiktionary + ABVD.
    la: ["stāre", "ˈstaːre"],  // Wiktionary (kaikki) + IDS + NorthEuraLex + IE-CoR.
    la_late: ["stare", "ˈstare"],  // Wiktionary.
    lbe: ["ацӏан", "atsʼan"],  // lexibank IDS/northeuralex.
    lez: ["акъвазун", "aqʷazun"],  // lexibank IDS/northeuralex.
    lg: ["okuyimirira", "okujimirira"],  // Appendix:Bantu Swadesh lists; lexibank tls.
    lhu: ["hú", "hú"],  // STEDT Matisoff 72/74; Sun ZMYY.
    li: ["schtoë", "ʃtɔə̯"],  // Wiktionary (kaikki).
    lic: ["tsu:n1", "tsuːn˥˧"],  // ABVD (lexibank/abvd CLDF).
    liv: ["pī’lõ", "ˈpiːˀlə"],  // NorthEuraLex.
    ln: ["kotɛ́lɛmɛ", "kotɛ́lɛmɛ"],  // en.wiktionary tɛ́lɛmɛ (Lingala); Appendix:Bantu Swadesh lists.
    lt: ["stovėti", "stoːˈvʲeːtʲɪ"],  // Wiktionary + NorthEuraLex.
    lus: ["ding", "diŋ"],  // Wiktionary; lexibank.
    lv: ["stāvēt", "ˈstaːvɛːt"],  // Wiktionary + ASJP.
    max: ["badiri", "badiri"],  // ABVD.
    mch: ["aanümü", "aːnɨmɨ"],  // Wiktionary.
    mdf: ["ащемс стяда", "ˈaɕtɕʲems ˈstʲada"],  // NorthEuraLex.
    mdh: ["tindeg", "ˈtindəɡ"],  // ABVD.
    meu: ["gini", "ɣini"],  // ABVD.
    mg: ["mitsangana", "miˈtsaŋɡana"],  // WOLD.
    mhr: ["шогаш", "ʃoˈɡaʃ"],  // NorthEuraLex + IDS.
    mi: ["tū", "tuː"],  // Wiktionary.
    mk: ["стои", "ˈstɔi"],  // Wiktionary + IE-CoR.
    ml: ["നിൽക്കുക", "nilkːuɡa"],  // Wiktionary; NorthEuraLex.
    mlm: ["taŋ4", "taŋ˨˦"],  // ABVD (lexibank/abvd CLDF).
    mmd: ["tsən2", "tsən˨˧˩"],  // ABVD (lexibank/abvd CLDF).
    mn: ["зогсох", "tsɔɡsəx"],  // Wiktionary + NorthEuraLex.
    mn_cn: ["ᠵᠣᠭᠰᠤᠬᠤ", "dʒoɣsuχu"],  // Wiktionary.
    mnc: ["ᡳᠯᡳᠮᠪᡳ", "ilimbi"],  // Wiktionary + NorthEuraLex.
    mnp: ["徛", "kyɛ˦˨"],  // Wiktionary dial-syn + Wiktionary + MCPDict.
    mns: ["лю̄люӈкве", "ˈʎuːʎuŋkʷe"],  // NorthEuraLex + IDS.
    mqy: ["hesé", "həse"],  // ABVD (lexibank abvd).
    mra: ["jɨn", "jɨn"],  // Peiros Austroasiatic (lexibank/peirosaustroasiatic).
    ms: ["berdiri", "bərˈdiri"],  // Wiktionary.
    my: ["ရပ်", "jaʔ"],  // Wiktionary; lexibank.
    myx: ["khukhwiima", "kʰukʰwiːma"],  // lexibank tls.
    mzh: ["takasit", "takasit"],  // WOLD (lexibank wold).
    nan: ["徛", "kʰia˧˧"],  // Wiktionary dial-syn + Wiktionary + MCPDict.
    nan_hai: ["徛", "xia˧˧"],  // Wiktionary dial-syn + MCPDict.
    nan_ph: ["徛", "kʰia˧˧"],  // Wiktionary dial-syn + Wiktionary.
    nan_pn: ["徛", "kʰia˨˩"],  // Wiktionary dial-syn + Wiktionary + MCPDict.
    nan_te: ["徛", "kʰia˧˥"],  // Wiktionary dial-syn + Wiktionary.
    nan_xm: ["徛", "kʰia˨˨"],  // Wiktionary dial-syn + Wiktionary + MCPDict.
    nan_zz: ["徛", "kʰia˨˨"],  // Wiktionary dial-syn + Wiktionary + MCPDict.
    nci: ["ihca", "ˈiʔka"],  // Wiktionary + lexibank.
    nds: ["stahn", "stɒːn"],  // Wiktionary (kaikki) + DiACL.
    ne: ["उभिनु", "ubʱinu"],  // Wiktionary.
    nha: ["igada", "iɡada"],  // Bowern Pama-Nyungan (lexibank bowernpny).
    nia: ["maoso", "maoso"],  // ABVD.
    nij: ["mendeng", "mendeŋ"],  // ABVD.
    nio: ["нәнсыди", "nənsɨdʲi"],  // NorthEuraLex + UraLex.
    niv: ["кыпрдь", "kɨprɟ"],  // NorthEuraLex (lexibank).
    nl: ["staan", "staːn"],  // Wiktionary (kaikki) + IDS + WOLD + NorthEuraLex.
    nmf: ["nganing", "ŋaniŋ"],  // lexibank peirosst / marrisonnaga; LSI.
    nn: ["stå", "stoː"],  // Wiktionary (kaikki) + DiACL + IE-CoR.
    no: ["stå", "stoː"],  // Wiktionary (kaikki) + DiACL + IE-CoR.
    nog: ["турув", "tuˈruw"],  // IDS.
    non: ["standa", "ˈstandɑ"],  // Wiktionary (kaikki) + IDS + DiACL + IE-CoR.
    nv: ["sézį́", "sɛ́zɪ̃́"],  // Wiktionary.
    nyn: ["kwemerera", "kwemerera"],  // lexibank tls.
    nzm: ["sap", "sap"],  // lexibank peirosst / marrisonnaga; STEDT.
    och: ["立", "*k.rəp"],  // Wiktionary (Baxter–Sagart) + lexibank.
    oj: ["niibawi", "niːbawi"],  // Wiktionary.
    olo: ["seizuo", "ˈseizuo"],  // NorthEuraLex.
    orh: ["ɪlɪ", "ɪlɪ"],  // WOLD + Johansson.
    orv: ["стоꙗти", "stojati"],  // Wiktionary + IE-CoR.
    os: ["лӕууын", "læwwɨn"],  // IDS; IE-CoR; DiACL.
    osx: ["standan", "ˈstandan"],  // Wiktionary (kaikki) + DiACL + IE-CoR.
    ota: ["طورمق", "turˈmak"],  // Wiktionary.
    ote: ["ʼba̲i", "ʔbɔi"],  // lexibank wold + sabor (Otomi).
    otk: ["𐱃𐰆𐰺-", "tur"],  // Wiktionary.
    p_dra: ["*nil-", "nil"],  // Wiktionary (reconstruction).
    p_ine: ["*steh₂-", "steh₂"],  // Wiktionary (reconstruction, kaikki).
    p_sit: ["*kV-r(j)əp", "kV-r(j)əp"],  // Wiktionary (reconstruction, kaikki).
    p_tun: ["*ïlï-", "ɯlɯ"],  // Wiktionary (reconstruction).
    pag: ["unlaguey", "ʔunlaɡəj"],  // ABVD.
    pam: ["tikdo", "tikˈdoʔ"],  // ABVD.
    pao: ["wɨnɨ", "wɨnɨ"],  // Wiktionary + lexibank.
    pap: ["para", "ˈpara"],  // Wiktionary.
    pau: ["dechor", "ðəˈʔoɾ"],  // ABVD.
    pban: ["*-jɪ́ma", "-jɪ́ma"],  // Wiktionary (reconstruction, kaikki).
    pbb: ["yuhu", "juhu"],  // IDS (lexibank ids).
    pdc: ["schteh", "ʃteː"],  // Wiktionary (kaikki).
    pi_edu: ["tiṭṭhati", "tiʈːʰati"],  // Wiktionary.
    pjt: ["ngaranyi", "ˈŋaraɲi"],  // Bowern Pama-Nyungan (lexibank bowernpny).
    pl: ["stać", "statɕ"],  // Wiktionary + NorthEuraLex/IE-CoR/IDS.
    pll: ["ɟəŋ", "ɟəŋ"],  // Nagaraja et al. Khasian/Palaungic (lexibank/nagarajakhasian).
    pmi: ["tə55ɕɪ̃35", "tə˥˥ɕɪ̃˧˥"],  // STEDT Sun ZMYY.
    prs: ["ایستادن", "istɑːdan"],  // Wiktionary.
    ptrk: ["*tur-", "tur"],  // Wiktionary (reconstruction, kaikki).
    pzh: ["kizeh", "kizəh"],  // ABVD.
    qu: ["sayay", "ˈsajaj"],  // Wiktionary.
    quc: ["takʼalik", "takʼalik"],  // Wiktionary translation table.
    quy: ["sayay", "sajaj"],  // lexibank huntergatherer (Quechua Ayacuchano) + crossandean (Ayacucho).
    quz: ["sayay", "ˈsajaj"],  // lexibank crossandean (Cuzco) + Wiktionary.
    rad: ["dơng", "dəŋ"],  // ABVD (lexibank abvd).
    rbb: ["ʥɔŋ", "dʑɔŋ"],  // Deepadung et al. Palaung survey (lexibank/deepadungpalaung CLDF).
    rn: ["guhagarara", "ɡuhaɡaɾaɾa"],  // Wiktionary Bantu Swadesh.
    rsk: ["стац", "stats"],  // Wiktionary.
    ru: ["стоять", "stɐˈjatʲ"],  // Wiktionary + NorthEuraLex.
    ruq: ["stari", "ˈstari"],  // IE-CoR + Saenko Romance.
    rut: ["лузун", "luzun"],  // IDS (lexibank ids).
    rw: ["guhagarara", "ɡuhaɡaɾaɾa"],  // Wiktionary Bantu Swadesh.
    sa: ["तिष्ठति", "tiʂʈʰɐti"],  // Wiktionary; IDS; IE-CoR.
    sa_edu: ["तिष्ठति", "tiʂʈʰɐti"],  // Wiktionary.
    sah: ["тур", "tur"],  // Wiktionary.
    sat: ["ᱛᱮᱝᱜᱳ", "teŋɡo"],  // Wiktionary (via kaikki.org).
    sbp: ["kiyima", "kijima"],  // lexibank tls.
    sco: ["staund", "stɑnd"],  // Wiktionary (kaikki).
    sda: ["bendan", "bendan"],  // ABVD.
    se: ["čuožžut", "ˈtʃuodʒːut"],  // NorthEuraLex + UraLex + Wiktionary.
    sel: ["ныӈкыӄа", "nɨŋkɨqa"],  // NorthEuraLex + IDS.
    shx: ["sɤ44", "sɤ˦˦"],  // ABVD (lexibank/abvd CLDF).
    si: ["හිටිනවා", "hiʈinəʋaː"],  // Wiktionary; LSI; DiACL.
    sjd: ["чуэннче", "tʃuenːtʃe"],  // NorthEuraLex + UraLex + WOLD.
    sk: ["stáť", "staːc"],  // Wiktionary + NorthEuraLex/IE-CoR.
    sl: ["stati", "ˈstaːti"],  // Wiktionary + NorthEuraLex/IE-CoR.
    sm: ["tū", "tuː"],  // ABVD.
    sma: ["tjåadtjodh", "ˈtʃoɒtʃːudh"],  // NorthEuraLex + UraLex.
    smj: ["tjuodtjot", "ˈtʃuɔdtʃuɔt"],  // NorthEuraLex.
    sr: ["стајати", "stǎjati"],  // Wiktionary + DiACL.
    srh: ["wareevd", "waɾɵvd"],  // IE-CoR; LSI.
    srm: ["taámpu", "taámpu"],  // lexibank wold (Saramaccan).
    ssf: ["ilhilhi", "iɬiɬi"],  // ABVD.
    stq: ["stounde", "ˈstoːu̯ndə"],  // Wiktionary (kaikki).
    suk: ["gwimila", "ɡwimila"],  // Wiktionary Bantu Swadesh + tls.
    sux: ["𒁺", "ɡub"],  // Wiktionary.
    sv: ["stå", "stoː"],  // Wiktionary (kaikki) + IDS + NorthEuraLex + IE-CoR.
    sw: ["kusimama", "kusiˈmama"],  // Wiktionary.
    ta: ["நில்", "nil"],  // Wiktionary; NorthEuraLex.
    tab: ["дийигъуб", "dijiʁub"],  // IDS (lexibank ids).
    tet: ["hamriik", "hamriːk"],  // Wiktionary.
    th: ["ยืน", "jɯːn˧"],  // Wiktionary (via kaikki.org).
    tk: ["durmak", "durˈmak"],  // Wiktionary + Savelyev.
    tkr: ["ипеззарас", "ipezːaras"],  // IDS (lexibank ids).
    tlh: ["Qam", "qχɑm"],  // Wiktionary (Appendix:Klingon).
    to: ["tuʻu", "tuʔu"],  // ABVD.
    tpi: ["sanap", "sanap"],  // Wiktionary.
    tpn: ["ʼam", "ʔam"],  // Wiktionary + lexibank.
    tr: ["durmak", "duɾˈmak"],  // NorthEuraLex + Wiktionary.
    tsg: ["timindug", "timinduɡ"],  // ABVD.
    tsi: ["haaytk", "haːjtk"],  // IDS + johanssonsoundsymbolic.
    tt: ["тору", "toˈru"],  // NorthEuraLex + Wiktionary.
    ttj: ["kwemerra", "kwemera"],  // lexibank tls + Wiktionary.
    tue: ["dũkũ", "dũkũ"],  // Huber & Reed Colombian (lexibank hubercolumbian).
    twm: ["lᴀŋ13", "lᴀŋ˩˧"],  // STEDT Sun ZMYY.
    ty: ["tiʻa", "tiʔa"],  // Wiktionary.
    tyv: ["турар", "tuˈrar"],  // Wiktionary + Savelyev.
    udm: ["сылыны", "sɨlɨˈnɨ"],  // NorthEuraLex + Wiktionary + IDS.
    ug: ["تۇرماق", "turˈmɑq"],  // Wiktionary + ABVD.
    uk: ["стояти", "stoˈjate"],  // Wiktionary + NorthEuraLex/IE-CoR.
    ur: ["کھڑا ہونا", "kʰəɽaː hoːnaː"],  // Wiktionary; IE-CoR.
    uz: ["turmoq", "turˈmɒq"],  // NorthEuraLex + Wiktionary.
    vep: ["seišta", "ˈseiʃta"],  // NorthEuraLex + UraLex.
    vi: ["đứng", "ɗɨŋ˧˥"],  // Wiktionary (via kaikki.org).
    vi_c: ["đứng", "ɗɨŋ˨˦"],  // Wiktionary (via kaikki.org).
    vi_han: ["立", "ləp˨˩"],  // Wiktionary 立 (Vietnamese).
    vi_s: ["đứng", "ɗɨŋ˧˥"],  // Wiktionary (via kaikki.org).
    vro: ["saisma", "ˈsɑismɑ"],  // UraLex.
    wbp: ["karrimi", "karimi"],  // Wiktionary.
    wls: ["tuʻu", "tuʔu"],  // ABVD.
    wuu: ["立", "liɪʔ˩˨"],  // Wiktionary dial-syn + Wiktionary + MCPDict.
    wuu_hz: ["立", "lieʔ˨"],  // Wiktionary dial-syn + Wiktionary + MCPDict.
    wuu_jh: ["徛", "kɛ˥˧˥"],  // Wiktionary dial-syn + Wiktionary + MCPDict.
    wuu_nb: ["立", "liɪʔ˩˨"],  // Wiktionary dial-syn + Wiktionary + MCPDict.
    wuu_sz: ["立", "liɪʔ˧"],  // Wiktionary dial-syn + Wiktionary + MCPDict.
    wuu_wz: ["徛", "ɡe˧˦"],  // Wiktionary dial-syn + MCPDict.
    wym: ["śtejn", "ʃtɛjn"],  // Wiktionary (kaikki).
    xal: ["зогсх", "tsɔɡsxə"],  // NorthEuraLex.
    xul: ["dhariyiri", "d̪aɹijiɹi"],  // Bowern Pama-Nyungan (lexibank bowernpny).
    yao: ["kwima", "kwima"],  // lexibank tls.
    ygr: ["heti", "heti"],  // transnewguinea.org (lexibank).
    yi: ["שטיין", "ʃtɛɪ̯n"],  // Wiktionary (kaikki) + DiACL.
    ykg: ["аӻуол-", "aʁuol"],  // NorthEuraLex.
    yrk: ["нусь", "nusʲ"],  // NorthEuraLex + IDS.
    yrl: ["puãmu", "puˈãmu"],  // lexibank huntergatherer + tuled + gerarditupi.
    yue: ["徛", "kʰei˩˧"],  // Wiktionary dial-syn + Wiktionary.
    yue_dg: ["徛", "kʰɐi˧˦"],  // Wiktionary dial-syn + Wiktionary + MCPDict.
    yue_nn: ["徛", "kʰi˨˦"],  // Wiktionary dial-syn + MCPDict.
    yue_ts: ["徛", "kʰei˧˧"],  // Wiktionary dial-syn + Wiktionary.
    yue_zs: ["徛", "kʰi˨˩˧"],  // Wiktionary dial-syn + MCPDict.
    za: ["ndwn", "ɗɯn˨˦"],  // Wiktionary.
    zh: ["站", "ʈʂan˥˩"],  // Wiktionary dial-syn + Wiktionary + lexibank.
    zh_cd: ["站", "tsan˨˩˧"],  // Wiktionary dial-syn + Wiktionary + MCPDict.
    zh_db: ["站", "ʈʂan˥˧"],  // Wiktionary dial-syn + Wiktionary + MCPDict.
    zh_han: ["立", "rǝp"],  // Starling bigchina.
    zh_hf: ["站", "tʂɐ̃˥˩"],  // Wiktionary dial-syn + Wiktionary + MCPDict.
    zh_jh: ["站", "tʂã˦˦"],  // Wiktionary dial-syn + Wiktionary + MCPDict.
    zh_jn: ["站", "tʂã˨˩"],  // Wiktionary dial-syn + Wiktionary + MCPDict.
    zh_lz: ["站", "tʂɛn˩˧"],  // Wiktionary dial-syn + Wiktionary + MCPDict.
    zh_nj: ["站", "tʂã˦"],  // Wiktionary dial-syn + Wiktionary + MCPDict.
    zh_sc: ["站", "tsan˨˩˧"],  // Wiktionary dial-syn + Wiktionary + MCPDict.
    zh_tang: ["立", "lip"],  // Wiktionary (Pulleyblank EMC).
    zh_tj: ["站", "tsan˥˧"],  // Wiktionary dial-syn + Wiktionary + MCPDict.
    zh_tw: ["站", "ʈʂan˥˩"],  // Wiktionary dial-syn + Wiktionary + lexibank.
    zh_wenyan_edu: ["立", "lɐp˨"],  // Wiktionary 立 (Cantonese).
    zh_wh: ["站", "tsan˧˥"],  // Wiktionary dial-syn + Wiktionary + MCPDict.
    zh_xa: ["站", "tsã˥˥"],  // Wiktionary dial-syn + Wiktionary + MCPDict.
    zh_yuan: ["立", "li"],  // MCPDict 中原音韻.
    zu: ["ukuma", "ukuma"],  // Wiktionary.
    he: ["לעמוד", "laʔaˈmod"],  // en.wiktionary Hebrew עָמַד /(ʕ)amad/ "(of a person) to stand (to support oneself on the feet in an erect position)"; stand translations עָמַד; NorthEuraLex עמד [amad]; infinitive as the row's לאכול. IPA of the infinitive spelled in row style (לאכול leʔeˈχol)
    tl: ["tumayo", "tumaˈjoʔ"],  // en.wiktionary Tagalog tumayo (tl-pr tumayô) "to stand; to stand up"; Module:Swadesh/data/tl tumayo; ABVD Tagalog (#277, #408) tumayo (also tumindig; stand translations tindig)
    sq: ["rri në këmbë", "ri nə ˈkəmbə"],  // IE-CoR Standard Albanian stand = rri në këmbë 'stay on (one's) feet'; en.Wiktionary 'stand' translations and NorthEuraLex stand = rri [ri]; Albanian entries në [nə] 'on' and këmbë /kəm.bə/ 'leg, foot'; 1sg as row ha, fle, ulem
    ku: ["rabûn", "rɑːˈbuːn"],  // en.Wiktionary stand translations (to support oneself on the feet in an erect position, Northern Kurdish: rabûn); en.Wiktionary rabûn 'to get up' /rɑːˈbuːn/
    tg: ["истодан", "istoˈdan"],  // en.Wiktionary Tajik истодан 'to stand' (< Classical Persian ایستادن, PIE *steh₂- as Persian row); en.Wiktionary stand translations (support oneself on the feet: истодан); IPA from phonemic spelling, row verb stress
    es: ["estar de pie", "esˈtaɾ ðe ˈpje"],  // en.Wiktionary estar de pie 'to stand (to be upright, support oneself on the feet)' /esˌtaɾ de ˈpje/ [esˌt̪aɾ ð̞e ˈpje]; NorthEuraLex and Saenko Romance (Castilian) estar de pie; estar < Latin stāre
    es_an: ["estar de pie", "ehˈtah ðe ˈpje"],  // en.Wiktionary estar de pie 'to stand' /esˌtaɾ de ˈpje/; NorthEuraLex/Saenko (Castilian) estar de pie; peninsular form (the Latin American pararse is not used in Spain, per Diccionario de americanismos parar(se) 2, which lists only American countries); IPA in this row's style (coda s and final r as in the row's este /ˈehte/, volar /boˈlah/)
    es_mx: ["pararse", "paˈɾaɾse"],  // Diccionario de americanismos parar(se) I.2 'ponerse alguien de pie' (Mx, Gu, Cu, RD, Co, Ve, Ec, Pe, Ch, Ar and others); en.Wiktionary parar 'to stand up' (tagged Caribbean, Central America, Chile, Colombia, Mexico, Rioplatense, Venezuela), pararse /paˈɾaɾse/; the row gives sit as the reflexive sentarse, so the matching reflexive verb; < Latin parāre
    es_co: ["pararse", "paˈɾaɾse"],  // Diccionario de americanismos parar(se) I.2 'ponerse alguien de pie' (Mx, Gu, Cu, RD, Co, Ve, Ec, Pe, Ch, Ar and others); en.Wiktionary parar 'to stand up' (tagged Caribbean, Central America, Chile, Colombia, Mexico, Rioplatense, Venezuela), pararse /paˈɾaɾse/; the row gives sit as the reflexive sentarse, so the matching reflexive verb; < Latin parāre
    es_cl: ["pararse", "paˈɾaɾse"],  // Diccionario de americanismos parar(se) I.2 'ponerse alguien de pie' (Mx, Gu, Cu, RD, Co, Ve, Ec, Pe, Ch, Ar and others); en.Wiktionary parar 'to stand up' (tagged Caribbean, Central America, Chile, Colombia, Mexico, Rioplatense, Venezuela), pararse /paˈɾaɾse/; the row gives sit as the reflexive sentarse, so the matching reflexive verb; < Latin parāre
    es_ar: ["pararse", "paˈɾaɾse"],  // Diccionario de americanismos parar(se) I.2 'ponerse alguien de pie' (Mx, Gu, Cu, RD, Co, Ve, Ec, Pe, Ch, Ar and others); en.Wiktionary parar 'to stand up' (tagged Caribbean, Central America, Chile, Colombia, Mexico, Rioplatense, Venezuela), pararse /paˈɾaɾse/; the row gives sit as the reflexive sentarse, so the matching reflexive verb; < Latin parāre
    es_pe: ["pararse", "paˈɾaɾse"],  // Diccionario de americanismos parar(se) I.2 'ponerse alguien de pie' (Mx, Gu, Cu, RD, Co, Ve, Ec, Pe, Ch, Ar and others); en.Wiktionary parar 'to stand up' (tagged Caribbean, Central America, Chile, Colombia, Mexico, Rioplatense, Venezuela), pararse /paˈɾaɾse/; the row gives sit as the reflexive sentarse, so the matching reflexive verb; < Latin parāre
    es_do: ["pararse", "paˈɾaɾse"],  // Diccionario de americanismos parar(se) I.2 'ponerse alguien de pie' (Mx, Gu, Cu, RD, Co, Ve, Ec, Pe, Ch, Ar and others); en.Wiktionary parar 'to stand up' (tagged Caribbean, Central America, Chile, Colombia, Mexico, Rioplatense, Venezuela), pararse /paˈɾaɾse/; the row gives sit as the reflexive sentarse, so the matching reflexive verb; < Latin parāre
    es_ve: ["pararse", "paˈɾaɾse"],  // Diccionario de americanismos parar(se) I.2 'ponerse alguien de pie' (Mx, Gu, Cu, RD, Co, Ve, Ec, Pe, Ch, Ar and others); en.Wiktionary parar 'to stand up' (tagged Caribbean, Central America, Chile, Colombia, Mexico, Rioplatense, Venezuela), pararse /paˈɾaɾse/; the row gives sit as the reflexive sentarse, so the matching reflexive verb; < Latin parāre
    es_ec: ["pararse", "paˈɾaɾse"],  // Diccionario de americanismos parar(se) I.2 'ponerse alguien de pie' (Mx, Gu, Cu, RD, Co, Ve, Ec, Pe, Ch, Ar and others); en.Wiktionary parar 'to stand up' (tagged Caribbean, Central America, Chile, Colombia, Mexico, Rioplatense, Venezuela), pararse /paˈɾaɾse/; the row gives sit as the reflexive sentarse, so the matching reflexive verb; < Latin parāre
    es_gt: ["pararse", "paˈɾaɾse"],  // Diccionario de americanismos parar(se) I.2 'ponerse alguien de pie' (Mx, Gu, Cu, RD, Co, Ve, Ec, Pe, Ch, Ar and others); en.Wiktionary parar 'to stand up' (tagged Caribbean, Central America, Chile, Colombia, Mexico, Rioplatense, Venezuela), pararse /paˈɾaɾse/; the row gives sit as the reflexive sentarse, so the matching reflexive verb; < Latin parāre
    es_cu: ["pararse", "paˈɾaɾse"],  // Diccionario de americanismos parar(se) I.2 'ponerse alguien de pie' (Mx, Gu, Cu, RD, Co, Ve, Ec, Pe, Ch, Ar and others); en.Wiktionary parar 'to stand up' (tagged Caribbean, Central America, Chile, Colombia, Mexico, Rioplatense, Venezuela), pararse /paˈɾaɾse/; the row gives sit as the reflexive sentarse, so the matching reflexive verb; < Latin parāre
    pt: ["estar de pé", "ɨʃˈtaɾ dɨ ˈpɛ"],  // en.Wiktionary de pé 'standing (in an erect position)' /dɨ ˈpɛ/ (Portugal) and estar /(i)ʃˈtaɾ/ (Portugal); 'stand' translation table estar em pé; NorthEuraLex estar em pé; estar < Latin stāre
    pt_br: ["estar de pé", "isˈtaʁ dʒi ˈpɛ"],  // en.Wiktionary de pé 'standing (in an erect position)' /d͡ʒi ˈpɛ/ (Brazil) and estar /isˈta(ʁ)/ (Brazil); 'stand' translation table estar em pé; estar < Latin stāre
    it: ["stare in piedi", "ˈstaːre im ˈpjɛːdi"],  // en.Wiktionary stare in piedi 'to stand; to be standing' /ˈsta.re im ˈpjɛ.di/; NorthEuraLex and Saenko Romance (Standard Italian) stare in piedi; vowel length as in the row's sedere /seˈdeːre/; stare < Latin stāre
    ro: ["a sta în picioare", "a sta ɨn piˈtʃo̯are"],  // Saenko Romance (Romanian) a sta în picioare; en.Wiktionary sta 'to stand' (< Latin stāre) and 'stand' translation table sta, sta în picioare; NorthEuraLex sta; picior /piˈt͡ʃor/
    ca: ["estar dret", "əsˈta ˈðɾɛt"],  // en.Wiktionary estar dret 'to stand; to be standing' [əsˈta ˈðɾɛt] (Central); Saenko Romance (Central, North-Western, Minorcan Catalan) estar dret; 'stand' translation table estar dret; estar < Latin stāre
    scn: ["stari addritta", "ˈstari aˈɖɖɽitta"],  // Saenko Romance stand: Messinese stari addritta [stˈaɾɨ a ɖːɽˈitːa], Catanian stari additta ~ addritta (Palermitan stari a gritta); stari < Latin stāre; retroflex dr as in the row's dragu /ˈʈɽaɡu/
    fr: ["être debout", "ɛtʁ dəbu"],  // en.Wiktionary être debout 'stand (be upright, support oneself on the feet)' /ɛ.tʁə d(ə).bu/; NorthEuraLex être debout; 'stand' translation table être debout, se tenir debout (standard French)
    fr_af: ["être debout", "ɛtʁ dəbu"],  // en.Wiktionary être debout 'stand (be upright, support oneself on the feet)' /ɛ.tʁə d(ə).bu/; NorthEuraLex être debout; 'stand' translation table être debout, se tenir debout (standard French)
    fr_qc: ["être debout", "ɛːtʁ dəbu"],  // en.Wiktionary être debout 'stand (be upright on the feet)' /ɛ.tʁə d(ə).bu/, être also /ɛːtʁ/; NorthEuraLex être debout; standard French phrase, long ɛː as in the row's arbre /aːʁbʁ/
    lo: ["ຍືນ", "ɲɯːn˧˥"],  // English Wiktionary 'stand' (support oneself on the feet) translation table Lao ຍືນ; ABVD Lao yɨ̀ːn / jɯːn² 'to stand'; SEAlang Lao dictionary spells ຍືນ ɲɨ́ːn (high tone ˧˥, as the row's ນອນ nɔːn˧˥). Same word as Thai ยืน
    pa: ["ਖੜ੍ਹਨਾ", "kʰəɽ˥naː"],  // Wiktionary ਖੜ੍ਹਨਾ 'to stand' /kʰə́ɽ.näː/ [ˈkʰəɽ˥.näː]; Maya Singh ਖਲੋਣਾ 'To stand … i.q. Khaṛoṉá'; same root as Urdu کھڑا ہونا
    te: ["నిలుచు", "nilutʃu"],  // Wiktionary నిలుచు 'to stand' /nilut͡ɕu/ (from Proto-Dravidian *nil); NorthEuraLex STAND నిలుచు
    or: ["ଠିଆ ହେବା", "ʈʰiaː ɦebaː"],  // Praharaj (DSAL) ଠିଆ '1. Standing up' + ହେବା 'to be' (ଠିଆ ହେବା 'to stand'); Praharaj's etymology is uncertain, so no route. IPA from spelling
    mr: ["उभे राहणे", "ubʱe ɾaːɦɳe"],  // Berntsen (DSAL) उभे 'erect, standing upright. ० राहणे 1. to stand up. 2. to stand'; Molesworth उभा 'Erect or upright'. IPA in row style
    gu: ["ઊભું રહેવું", "uːbʱũ ɾəɦeʋũ"],  // GujaratiLexicon stand: 'ઊભા હોવું, ઊભા થવું, (સ્થિર) ઊભા રહેવું'; Wiktionary ઊભું 'standing, erect, upright' /ˈu.bʱũ/ (< Sanskrit ūrdhvá) + રહેવું 'to stay'. Cited in the neuter like row સારું
    es_cr: ["pararse", "paˈɾaɾse"],  // Diccionario de americanismos parar(se) I.2 'ponerse alguien de pie' (Mx, Gu, Ho, ES, Ni, CR, Pa, Cu, RD, PR, Co, Ve, Ec, Pe, Bo, Ch, Ar, Ur — CR listed); en.Wiktionary parar 'to stand up' (intransitive; tagged Mexico, Central America, Caribbean, Colombia, Venezuela, Andes, Chile, Rioplatense), pararse /paˈɾaɾse/; reflexive like the row's sentarse; < Latin parāre
    es_hn: ["pararse", "paˈɾaɾse"],  // Diccionario de americanismos parar(se) I.2 'ponerse alguien de pie' (Mx, Gu, Ho, ES, Ni, CR, Pa, Cu, RD, PR, Co, Ve, Ec, Pe, Bo, Ch, Ar, Ur — Ho listed); en.Wiktionary parar 'to stand up' (intransitive; tagged Mexico, Central America, Caribbean, Colombia, Venezuela, Andes, Chile, Rioplatense), pararse /paˈɾaɾse/; reflexive like the row's sentarse; < Latin parāre
    es_ni: ["pararse", "paˈɾaɾse"],  // Diccionario de americanismos parar(se) I.2 'ponerse alguien de pie' (Mx, Gu, Ho, ES, Ni, CR, Pa, Cu, RD, PR, Co, Ve, Ec, Pe, Bo, Ch, Ar, Ur — Ni listed); en.Wiktionary parar 'to stand up' (intransitive; tagged Mexico, Central America, Caribbean, Colombia, Venezuela, Andes, Chile, Rioplatense), pararse /paˈɾaɾse/; reflexive like the row's sentarse; < Latin parāre
    es_sv: ["pararse", "paˈɾaɾse"],  // Diccionario de americanismos parar(se) I.2 'ponerse alguien de pie' (Mx, Gu, Ho, ES, Ni, CR, Pa, Cu, RD, PR, Co, Ve, Ec, Pe, Bo, Ch, Ar, Ur — ES listed); en.Wiktionary parar 'to stand up' (intransitive; tagged Mexico, Central America, Caribbean, Colombia, Venezuela, Andes, Chile, Rioplatense), pararse /paˈɾaɾse/; reflexive like the row's sentarse; < Latin parāre
    es_bo: ["pararse", "paˈɾaɾse"],  // Diccionario de americanismos parar(se) I.2 'ponerse alguien de pie' (Mx, Gu, Ho, ES, Ni, CR, Pa, Cu, RD, PR, Co, Ve, Ec, Pe, Bo, Ch, Ar, Ur — Bo listed); en.Wiktionary parar 'to stand up' (intransitive; tagged Mexico, Central America, Caribbean, Colombia, Venezuela, Andes, Chile, Rioplatense), pararse /paˈɾaɾse/; reflexive like the row's sentarse; < Latin parāre
    es_pa: ["pararse", "paˈɾaɾse"],  // Diccionario de americanismos parar(se) I.2 'ponerse alguien de pie' (Mx, Gu, Ho, ES, Ni, CR, Pa, Cu, RD, PR, Co, Ve, Ec, Pe, Bo, Ch, Ar, Ur — Pa listed); en.Wiktionary parar 'to stand up' (intransitive; tagged Mexico, Central America, Caribbean, Colombia, Venezuela, Andes, Chile, Rioplatense), pararse /paˈɾaɾse/; reflexive like the row's sentarse; < Latin parāre
    es_pr: ["pararse", "paˈɾaɾse"],  // Diccionario de americanismos parar(se) I.2 'ponerse alguien de pie' (Mx, Gu, Ho, ES, Ni, CR, Pa, Cu, RD, PR, Co, Ve, Ec, Pe, Bo, Ch, Ar, Ur — PR listed); en.Wiktionary parar 'to stand up' (intransitive; tagged Mexico, Central America, Caribbean, Colombia, Venezuela, Andes, Chile, Rioplatense), pararse /paˈɾaɾse/; reflexive like the row's sentarse; < Latin parāre
    es_uy: ["pararse", "paˈɾaɾse"],  // Diccionario de americanismos parar(se) I.2 'ponerse alguien de pie' (Mx, Gu, Ho, ES, Ni, CR, Pa, Cu, RD, PR, Co, Ve, Ec, Pe, Bo, Ch, Ar, Ur — Ur listed); en.Wiktionary parar 'to stand up' (intransitive; tagged Mexico, Central America, Caribbean, Colombia, Venezuela, Andes, Chile, Rioplatense), pararse /paˈɾaɾse/; reflexive like the row's sentarse; < Latin parāre
    es_py: ["estar parado", "esˈtaɾ paˈɾaðo"],  // Diccionario de americanismos parado I.2 'referido a persona, que está de pie' (Py listed; Paraguay is NOT among the countries of parar(se) I.2 'ponerse de pie', so pararse is not used here); en.Wiktionary estar de pie 'to stand' gives the synonym estar parado, and parado 'standing'; 'stand' translation table estar parado; estar /esˈtaɾ/ < Latin stāre (as in the Spanish row's estar de pie), parado /paˈɾado/ [paˈɾa.ð̞o]
    fr_lu: ["être debout", "ɛtʁ dəbu"],  // en.Wiktionary être debout 'stand (be upright, support oneself on the feet)' /ɛ.tʁə d(ə).bu/, no regional label; 'stand' translation table être debout, se tenir debout; NorthEuraLex être debout (standard French phrase, as in the fr/fr_af/fr_qc rows; no variety-specific alternative found)
    fr_cm: ["être debout", "ɛtʁ dəbu"],  // en.Wiktionary être debout 'stand (be upright, support oneself on the feet)' /ɛ.tʁə d(ə).bu/, no regional label; 'stand' translation table être debout, se tenir debout; NorthEuraLex être debout (standard French phrase, as in the fr/fr_af/fr_qc rows; no variety-specific alternative found)
    fr_sn: ["être debout", "ɛtʁ dəbu"],  // en.Wiktionary être debout 'stand (be upright, support oneself on the feet)' /ɛ.tʁə d(ə).bu/, no regional label; 'stand' translation table être debout, se tenir debout; NorthEuraLex être debout (standard French phrase, as in the fr/fr_af/fr_qc rows; no variety-specific alternative found)
    fr_ci: ["être debout", "ɛtʁ dəbu"],  // en.Wiktionary être debout 'stand (be upright, support oneself on the feet)' /ɛ.tʁə d(ə).bu/, no regional label; 'stand' translation table être debout, se tenir debout; NorthEuraLex être debout (standard French phrase, as in the fr/fr_af/fr_qc rows; no variety-specific alternative found)
    fr_ht: ["être debout", "ɛtʁ dəbu"],  // en.Wiktionary être debout 'stand (be upright, support oneself on the feet)' /ɛ.tʁə d(ə).bu/, no regional label; 'stand' translation table être debout, se tenir debout; NorthEuraLex être debout (standard French phrase, as in the fr/fr_af/fr_qc rows; no variety-specific alternative found)
    fr_be: ["être debout", "ɛtʁ dəbu"],  // en.Wiktionary être debout 'stand (be upright, support oneself on the feet)' /ɛ.tʁə d(ə).bu/, no regional label; 'stand' translation table être debout, se tenir debout; NorthEuraLex être debout (standard French phrase, as in the fr/fr_af/fr_qc rows; no variety-specific alternative found)
    fr_ch: ["être debout", "ɛtʁ dəbu"],  // en.Wiktionary être debout 'stand (be upright, support oneself on the feet)' /ɛ.tʁə d(ə).bu/, no regional label; 'stand' translation table être debout, se tenir debout; NorthEuraLex être debout (standard French phrase, as in the fr/fr_af/fr_qc rows; no variety-specific alternative found)
    pt_mo: ["estar de pé", "ɨʃˈtaɾ dɨ ˈpɛ"],  // Dicionário Priberam pé: locution de pé 'levantado' (also em pé), no regional label (Priberam marks Angolan/Mozambican/Brazilian usages when they differ); en.Wiktionary de pé 'standing' /dɨ ˈpɛ/ (Portugal), estar /(i)ʃˈtaɾ/ (Portugal); standard Portuguese phrase, European-norm pronunciation as in this row; estar < Latin stāre
    pt_mz: ["estar de pé", "ɨʃˈtaɾ dɨ ˈpɛ"],  // Dicionário Priberam pé: locution de pé 'levantado' (also em pé), no regional label (Priberam marks Angolan/Mozambican/Brazilian usages when they differ); en.Wiktionary de pé 'standing' /dɨ ˈpɛ/ (Portugal), estar /(i)ʃˈtaɾ/ (Portugal); standard Portuguese phrase, European-norm pronunciation as in this row; estar < Latin stāre
    pt_cv: ["estar de pé", "ɨʃˈtaɾ dɨ ˈpɛ"],  // Dicionário Priberam pé: locution de pé 'levantado' (also em pé), no regional label (Priberam marks Angolan/Mozambican/Brazilian usages when they differ); en.Wiktionary de pé 'standing' /dɨ ˈpɛ/ (Portugal), estar /(i)ʃˈtaɾ/ (Portugal); standard Portuguese phrase, European-norm pronunciation as in this row; estar < Latin stāre
    pt_ao: ["estar de pé", "ɨʃˈtaɾ dɨ ˈpɛ"],  // Dicionário Priberam pé: locution de pé 'levantado' (also em pé), no regional label (Priberam marks Angolan/Mozambican/Brazilian usages when they differ); en.Wiktionary de pé 'standing' /dɨ ˈpɛ/ (Portugal), estar /(i)ʃˈtaɾ/ (Portugal); standard Portuguese phrase, European-norm pronunciation as in this row; estar < Latin stāre
    ca_va: ["estar dret", "esˈtaɾ ˈðɾet"],  // en.Wiktionary estar dret 'to stand; to be standing' [esˈtaɾ ˈðɾet] (Valencia); dret 'upright, erect, standing' [ˈdɾet] (Valencia, Northwestern), entry cites the Diccionari normatiu valencià; AVL DNV dret [dɾét]; estar < Latin stāre
    kaw: ["ꦄꦔꦢꦼꦒ꧀", "aŋadəɡ"],  // Zoetmulder OJED, adĕg 12:5 "aṅadĕg 12:5.3 to stand, stand upright, stand still, remain standing, in a vertical position" http://sealang.net/ojed/; IPA: Old Javanese romanization (ṅ = ŋ, ĕ = ə), a- actor form like row amaŋan
    ja_edo: ["立つ", "tatsɯ"],  // 精選版 日本国語大辞典 (kotobank), た・つ【立・起・建】 "「イエガ tatçu (タツ)」(日葡辞書 1603‐04) ... 「すぐにたって見やう」(滑稽本・八笑人（1820‐49）四)" https://kotobank.jp/word/%E7%AB%8B%E3%81%A4-561151; IPA: kana reading たつ, Nippo jisho romanization tatçu; row IPA style
    oar: ["קם", "qaːm"],  // CAL, qwm vb. 'to rise; to stand; to last' — Zakkur a3 (Old Aramaic) "qwm (a/u) vb. to rise; to stand; to last ... (1) to be present OA ... Zak.a3: wqm | ˁmy | whmlkny | bˁlšm[yn : Belshamain stood (with me)" https://cal.huc.edu/oneentry.php?lemma=qwm%20V&cits=all; IPA: perfect 3ms of hollow root, CAL vocalization qām
    myz: ["ࡒࡀࡌ", "qam"],  // CAL, qwm vb. — Mandaic citations "(3) to rise from sleep, wake up Qumran, Syr, JBA, Man ... JohnBook 54:10: qam ˁudnai mn mišma : my ears stopped hearing ... (1) to be stuck, stay in one place, remain ... Man" https://cal.huc.edu/oneentry.php?lemma=qwm%20V&cits=all; IPA: Mandaic perfect 3ms qam, same pattern as row's say ࡀࡌࡀࡓ amar
    ar_qur: ["قام", "qaːma"],  // Quranic Arabic Corpus dictionary, root ق و م (form I verb qāma, 33 times) "33 times as the form I verb qāma (قَامَ) ... (2:20:13) qāmū they stand; (2:275:8) yaqūmu stands" https://corpus.quran.com/qurandictionary.jsp?q=qwm; IPA: Vocalised citation form qāma, the 3sg perfect, like the row's eat أكل /ʔakala/ and drink شرب /ʃariba/
    xlu: ["tā-", "taː"],  // eDiAna lemma 1401 /ta-(i)/; IE-CoR Luvian 'stand' tā(i)- (CL ta-a-i) "eDiAna 1401: Hieroglyphic Luwian /ta-(i)/, ta-, CRUS 'to (come to) stand'; 3sg pres /tai/ ta-i (SULTANHAN §39). IE-CoR: xlu stand | tā(i)- | ta-a-i (CL), 3.sg.pres.act." https://www.ediana.gwi.uni-muenchen.de/dictionary.php?lemma=1401; IPA: The Cuneiform Luwian plene spelling ta-a-i shows a long vowel, given as /taː/ (IE-CoR tā(i)-). This is a stem cell, as for sit: no infinitive is attested.
    xpr: ["īšt-", "iːʃt"],  // IE-CoR, Parthian, meaning 'stand' "xpr stand | īštēd | phonemic iːʃteːd | native ʿštyd | AF ʿyšt-, past ʿ(y)štʾd- (Durkin-Meisterernst 2004: 94 reads išt-/ēšt-)" https://iecor.clld.org/; IPA: IE-CoR phonemic /iːʃteːd/ with the 3sg ending removed. Durkin-Meisterernst reads the vowel as išt-/ēšt-, so its length is a reading choice; IE-CoR's reading is followed here.
    peo: ["𐏃𐏁𐎫", "hiʃta"],  // IE-CoR, Old Persian, meaning 'stand' (Kent-based data) "peo stand | hišta | phonemic hiʃta | native 𐏃𐏁𐎫 | The word 𐏃𐏁𐎫𐎫𐎹 : <hštty> is commonly read as 3pl. hištanti" https://iecor.clld.org/; IPA: IE-CoR gives the phonemic form /hiʃta/ and the cuneiform spelling 𐏃𐏁𐎫. The cell stays in Old Persian cuneiform like the row's other cells (give=𐎭𐎭𐎠𐎬𐎢𐎺).
    xum: ["stahitu", "ˈstahitu"],  // IE-CoR, Umbrian, meaning 'stand' "xum stand | stahu | Native script: staheren (3.pl.fut., Ib 19), Latin script: stahitu (3.sg.imptv., VIb 56), stahituto (3.pl.imptv., VIb 53)" https://iecor.clld.org/; IPA: The 3sg future imperative stahitu was chosen to match the row's titu, and it is read letter by letter as the row does. Caveat: intervocalic Umbrian h may only mark a hiatus or a long vowel.
    ps: ["درېدل", "dredəl"],  // English Wiktionary 'درېدل' (Pashto) "درېدل (dredël) — intransitive: to stand, to stop; IPA /d̪re.ˈd̪əl/" https://en.wiktionary.org/wiki/درېدل; IPA: Wiktionary IPA, simplified to the row's style (خوړل /xwaɽəl/: no dental or stress marks)
    csb: ["stojec", "ˈstɔjɛts"],  // English Wiktionary 'stojec' (Kashubian) "stojec (impf; pf stac) — intransitive: to stand (to be positioned vertically; on one's feet)" https://en.wiktionary.org/wiki/stojec; IPA: Kashubian orthography (c=ts, as in the row's jesc /jɛsts/); stress on the first syllable
    su: ["nangtung", "naŋtuŋ"],  // English Wiktionary 'nangtung' (Sundanese) "nangtung — (loma) to stand" https://en.wiktionary.org/wiki/nangtung; IPA: Sundanese phonemic spelling (ng=ŋ), read the way the row does (dahar /dahar/)
    so: ["istaag", "istaːɡ"],  // English Wiktionary 'istaag' (Somali) "istaag — verb: to stop; to stand up" https://en.wiktionary.org/wiki/istaag; IPA: Somali orthography: aa=aː; imperative citation form as in the row (cun /ʕun/)
    xng: ["ᠪᠠᠶᠢ", "baji"],  // Nugteren, H. 2011. Mongolic Phonology and the Qinghai-Gansu Languages (LOT 289), Comparative Supplement s.v. *baï- "*baï- 'to stand still, to stop, to pause'. ... MMo SH baiyi- H12, HY bayi- M39, Muq bai- P109b, bayi- P115a. WM bayi- L72b." https://www.lotpublications.nl/Documents/289_fulltext.pdf; IPA: The Hua-yi yiyu form bayi- is given as a bare stem, as in the row's come ᠢᠷᠡ /ire/, which uses the same source. Caveat: Nugteren's gloss is 'stand still, stop'; *bos- is 'get up, stand up'.
    jbo: ["sanli", "ˈsanli"],  // Official Lojban gismu list "sanli sa'i stand x1 stands [is vertically oriented] on surface x2" https://www.lojban.org/publications/wordlists/gismu.txt; IPA: Regular Lojban orthography, penultimate stress (as row)
    lb: ["stoen", "ˈʃtoːən"],  // Lëtzebuerger Online Dictionnaire (LOD) STOEN1; Wiktionary stoen "stoen (VRB), ipa ʃtˈoːən; Wiktionary: to stand (to be upright)" https://lod.lu/artikel/STOEN1; IPA: LOD IPA field (stress mark normalised to word-initial)
    hy_grab: ["կամ", "kam"],  // Wiktionary (Old Armenian section of կամ) "{{head|xcl|verb|id=stand}} # to stand, to be standing; to remain" https://en.wiktionary.org/wiki/կամ; IPA: Row gives verbs in 1sg present (ուտեմ utem); regular orthography
    io: ["stacar", "staˈtsar"],  // Wiktionary (Ido stacar) "IPA /staˈt͡sar/ # (intransitive) to stand (upright), be standing" https://en.wiktionary.org/wiki/stacar; IPA: Wiktionary IPA
    rup: ["stau", "staw"],  // Wiktionary (Aromanian stau) "{{rup-verb|pres3s=sta|pp=statã}} # to stay, stop # to reside # to stand" https://en.wiktionary.org/wiki/stau; IPA: Regular Aromanian orthography; 1sg lemma as row
    el_grc: ["ἑστάναι", "hestánai̯"],  // Pape, Griechisch-Deutsches Handwörterbuch, and LSJ via Logeion (ἵστημι) "Pape: intr. sind perf. ἕστηκα ... mit Präs.- u. Impft.-Bdtg, ich stehe; Middle Liddell: II intr. to stand, Lat. sto" https://logeion.uchicago.edu/ἵστημι; IPA: Row's Attic reconstruction (ἐσθίειν estʰíeːn, καθεύδειν katʰěu̯deːn); perfect infinitive ἑστάναι = 'to stand'
    el_koi: ["στήκειν", "ˈste̝kin"],  // Abbott-Smith, Manual Greek Lexicon of the NT; LSJ (στήκω) via Logeion "Abbott-Smith: στήκω late Pres., formed from perf. ἕστηκα ... = ἵστημι, to stand: Mk 3:31 11:25, Jo 1:26" https://logeion.uchicago.edu/στήκω; IPA: Row's Koine rule: η=e̝, ει=i (καθῆσθαι kaˈtʰe̝stʰɛ, ἐσθίειν esˈtʰiin)
    pi: ["तिट्ठति", "tiʈːʰati"],  // en.wiktionary tiṭṭhati (Pali, root ṭhā) "tiṭṭhati ... # to stand" https://en.wiktionary.org/wiki/tiṭṭhati; IPA: regular spelling; gemination as ː like रुक्ख /rukːʰa/
    hbo: ["עמד", "ʕɔːˈmað"],  // Brown-Driver-Briggs via biblehub Strong's H5975 "עָמַד 520 take one's stand, stand" https://biblehub.com/hebrew/5975.htm; IPA: Tiberian vocalization עָמַד, perfect 3ms like the row's אכל /ʔɔːˈχal/
    ja_kanbun: ["立つ", "tatsɯ"],  // デジタル大辞泉 漢字項目「立」(kotobank) "りつ【立】［漢字項目］ ［訓］たつ たてる … １ 足場を定めてたつ" https://kotobank.jp/word/立; IPA: 訓 たつ in modern pronunciation (row: 月 /tsɯki/)
    ja_chu: ["立つ", "tatsu"],  // en.wiktionary 立つ (ONCOJ L031043, first attested in Kojiki 712) + 日本国語大辞典「立つ」 with 伊勢物語 example "# to stand, to stand up, to rise; 「浪のいと白くたつを見て」(伊勢物語（10C前）七)" https://en.wiktionary.org/wiki/立つ; IPA: row's convention for つ (月 /tsuki/)
    ojp: ["立つ", "tatu"],  // en.wiktionary 立つ, citing ONCOJ entry tat- (L031043); 日本国語大辞典 Kojiki/Man'yōshū examples 多都 (タツ) "From Old Japanese. ONCOJ entry=tat- number=L031043. First attested in the Kojiki of 712 CE. # to stand, to stand up" https://en.wiktionary.org/wiki/立つ; IPA: OJ phonographic 多都 = tatu, in the row's style (龍 /tatu/)
    szl: ["stŏć", "stɔtɕ"],  // en.wiktionary stŏć (Silesian) "# (intransitive) to stand; IPA /stɔt͡ɕ/" https://en.wiktionary.org/wiki/stŏć; IPA: Wiktionary IPA (first variant), tie bar dropped as in the row's pić /pitɕ/
    ofs: ["standa", "ˈstanda"],  // Köbler, Altfriesisches Wörterbuch "standa 70 und häufiger, stonda, afries., st. V. (6): nhd. stehen … ne. stand (V.), stay (V.)" https://www.koeblergerhard.de/afries/afries_s.html; IPA: regular Old Frisian spelling, the row's convention (sitta /ˈsitta/)
    ie: ["star", "star"],  // ie.wiktionary star (Interlingue) "{{ie-verb-ar|sta}} (íntransitiv) … en: to stand; fr: être debout; de: stehen" https://ie.wiktionary.org/wiki/star; IPA: regular Interlingue spelling, the row's rule (manjar /manˈʒar/)
    fr_class: ["estre debout", "ɛtr dəbu"],  // Nicot, Thresor de la langue francoyse 1606 s.v. Debout; Académie française 1694 s.v. DEBOUT (ARTFL Dictionnaires d'autrefois) "Nicot 1606: 'Debout, Estre ou se tenir debout sur ses pieds, Stare.' Académie 1694: 'Debout. adv. Sur pied, sur ses pieds. Il est debout, debout sur ses pieds. se tenir debout.'" https://artflsrv04.uchicago.edu/philologic5/publicdicos/; IPA: Period spelling estre (cf. row's isle, roy), s silent; the modern fr row has être debout /ɛtʁ dəbu/, here with the row's r
    de_lut: ["stehen", "ˈʃteːən"],  // Grimm, Deutsches Wörterbuch s.v. stehen A.2.a.α, citing Luther (Weimarer Ausgabe 24, 575) and Luther's Bible (DWDS) "so das der leib nicht kan auff den fuͤssen stehen (Luther 24, 575, 26 Weim. ausg.); und David der koͤnig stund auff seinen fuͤssen und sprach (1. chron. 29, 2)" https://www.dwds.de/wb/dwb/stehen; IPA: Regular, like the modern de row's stehen /ˈʃteːən/; infinitive like the row's essen, trincken
    nan_qz: ["徛", "kʰia˨˨"],  // en.wiktionary 徛 (Hokkien pron) + Dialectal synonyms of 站 'to stand' "(Hokkien: Quanzhou, Jinjiang, Dehua, Philippines) POJ khiǎ — Sinological IPA (Quanzhou): /kʰia²²/; dial-syn: 'Quanzhou 徛'" https://en.wiktionary.org/wiki/徛; IPA: Wiktionary Quanzhou IPA; the row writes this tone as ˨˨ (咬 ka˨˨)
    yo: ["dúró", "dúɾó"],  // en.wiktionary duro (Yoruba) "IPA: /dú.ɾó/ Verb dúró … (intransitive) to stand: Ó dúró bí igi. ― It stood like a tree." https://en.wiktionary.org/wiki/duro; IPA: Wiktionary IPA
    kum: ["турмакъ", "turˈmaq"],  // en.wiktionary турмакъ (Kumyk) "Verb турмакъ • (turmaq) to stand; to stand up; to live, to reside" IPA: regular Kumyk spelling in the row style (олтурмакъ olturˈmaq, ашамакъ aʃaˈmaq)
    myv: ["аштемс", "aʃtʲems"],  // en.wiktionary аштемс (Erzya) "IPA: /aʃtʲems/ Verb аштемс (aštems) … to stay, be located … to stand" IPA: Wiktionary IPA
    hyw: ["կենալ", "ɡeˈnɑl"],  // en.wiktionary կենալ (Armenian) "(Western Armenian) IPA: /ɡeˈnɑl/ … Verb կենալ (kenal) (archaic or Western Armenian) to stand, be standing" https://en.wiktionary.org/wiki/կենալ; IPA: Wiktionary Western Armenian IPA
    ar_ps: ["يوقف", "ˈjuːʔaf"],  // en.wiktionary وقف (South Levantine Arabic) "وقف (wiʔif) 'to stand, to be standing', IPA (Urban) /wi.ʔif/ … subjunctive m يوقف (yūʔaf)" https://en.wiktionary.org/wiki/وقف; IPA: Urban (q→ʔ) form, as in the row's يقعد ˈjoʔʕod; bare imperfective 3sg
    yug: ["ифын", "ifɨn"],  // Starostin, Yeniseian etymology database (StarLing yenet), entry Proto-Yenisseian *ʔipɨn "Proto-Yenisseian: *ʔipɨn (~x-) Meaning: to stand Ket: īn Yug: ifɨn 6; tīp, tífɨŋ 'to stop still' Comments: ССЕ 194. Werner 1, 393-394" https://starlingdb.org/cgi-bin/response.cgi?root=config&basename=%2fdata%2fyenisey%2fyenet&table=0&text_meaning=stand&method_meaning=substring&single=1; IPA: IPA taken from the database's transcription ifɨn, the citation form of the verb, the same kind of form as сий /sij/ 'eat' and доп /dɔp/ 'drink'. Cyrillic: ɨ → ы as in оксы.
    cic: ["híkkiʼya", "híkːiʔja"],  // en.wiktionary 'híkkiꞌya' (Chickasaw), via kaikki extract "híkkiꞌya verb: to stand; to stand in. X-grade of hika. IPA /hík.kiʔ.ja/" https://en.wiktionary.org/wiki/h%C3%ADkki%EA%9E%8Cya; IPA: Wiktionary IPA /hík.kiʔ.ja/, geminate written ː as in row (ittiʼ /itːiʔ)
    zdj: ["uhima", "uhima"],  // fr.wiktionary 'être debout' translations "* {{T|zdj}} : {{trad|zdj|uhima}}" https://fr.wiktionary.org/wiki/%C3%AAtre_debout; IPA: Regular orthography; infinitive u-/hu- like row verbs (ulala, hula)
    lep: ["ᰌᰧᰵᰶ", "diŋ"],  // fr.wiktionary 'être debout' translations "* {{T|lep}} : {{trad|lep|ᰌᰧᰵᰶ}}" https://fr.wiktionary.org/wiki/%C3%AAtre_debout; IPA: ᰌ d, ᰧ i, ᰵ final ŋ (ᰣᰫᰵ /ʔuŋ), ran not transcribed as in row
    acw: ["يوقف", "jiwɡaf"],  // en.wiktionary وقف (Hijazi Arabic) "IPA /wa.ɡaf/ /wi.ɡif/; np=يِوْقَف nptr=yiwgaf — # to stop # to stand" https://en.wiktionary.org/wiki/وقف; IPA: Wiktionary IPA plus the imperfect transliteration yiwgaf, in the row's imperfect 3sg
    pnb: ["کھلونا", "kʰəloːɳaː"],  // en.wiktionary ਖਲੋਣਾ (Punjabi), Shahmukhi alt "pa-verb sha=کھلونا — # to stand # to stop, halt, wait" https://en.wiktionary.org/wiki/ਖਲੋਣਾ; IPA: regular reading of khaloṇā in the row's style (eat کھانا /kʰaːɳaː/)
    mrw: ["tindeg", "tindəɡ"],  // en.wiktionary tindeg (Maranao) "mrw-verb tindëg — # to stand" https://en.wiktionary.org/wiki/tindeg; IPA: the headword tindëg marks e = ə; regular orthography otherwise, in the row's style (minom)
    bar: ["steh", "ʃdeː"],  // Wiktionary (Bavarian entry 'steh', via kaikki.org wiktextract) "steh — verb: to stand (to be upright, support oneself on the feet in an erect position); IPA /ˈʃd̥eː/"; IPA: Wiktionary /ˈʃd̥eː/, written in the row's plain style (no devoicing diacritic, no stress mark on one syllable)
    rif: ["ⴱⴻⴷⴷ", "bədː"],  // WOLD Tarifiyt Berber 'to stand' ƀədd + Wiktionary Tarifit 'bedd' [βədː] "WOLD: to stand | ƀədd | β ə dː; Wiktionary: bedd — to stand, to stand up"; IPA: WOLD/Wiktionary [βədː], written phonemic as /bədː/ like the row's other cells; ⴻ for schwa, as the row writes (ⵜⵉⵖⵎⴻⵙⵜ)
    tzm: ["ⴱⴷⴷ", "bədː"],  // Wiktionary (Central Atlas Tamazight entry 'ⴱⴷⴷ', via kaikki.org) "ⴱⴷⴷ — to stand; to stop; IPA /bdd/ [βəd̪(ː)]"; IPA: Wiktionary /bdd/ [βəd̪(ː)], written phonemic as /bədː/
    njo: ["noktak", "nuktak"],  // Wiktionary (Chungli Ao entry 'noktak', via kaikki.org) "noktak — verb: to stand; /nuk˩.tak˧/"; IPA: Wiktionary /nuk˩.tak˧/ without tones
    tkl: ["tū", "tuː"],  // Wiktionary (Tokelauan entry 'tū', via kaikki.org) "tū — verb (intransitive): to stand; to stop; [ˈtuː]"; IPA: Wiktionary [ˈtuː]
    yur: ["ʼooloʼopekʼ", "ʔɔːlɔʔɔpekʼ"],  // Wiktionary (Yurok entry "'oolo'opek'", via kaikki.org; also 'stand' translation table) "'oolo'opek' — verb: stand; /ʔɔːlɔʔɔpekʼ/"; IPA: Wiktionary /ʔɔːlɔʔɔpekʼ/; the same -pekʼ verb form as the row's eat (nepekʼ) and drink (ʼahspekʼ)
    chk: ["uta", "uta"],  // Wiktionary (Chuukese entry 'uta', via kaikki.org) "uta — verb: to stand up"; IPA: Chuukese spelling read the way the row reads it, letter for letter
    dak: ["nážiŋ", "náʒĩ"],  // Wiktionary (Dakota entry 'nážį'), respelled in the row's iŋ orthography "nážį — verb: stand, be standing"; IPA: Dakota spelling read in its own system (ž = ʒ, į = ĩ) [verifier: Wiktionary dak 'nážį': stand, be standing, confirmed. Row writes nasal i as iŋ (íŋyaŋ, siŋté), not į; respelled]
    jup: ["gʼet", "ɡʼet"],  // WOLD Hup, 'to stand' "Hup | to stand | g’et- | g’ e t"; IPA: WOLD verb stem; glottalised stop written with ʼ, as the row does (dʼapṹh)
    mdr: ["mekkeqdeq", "mɛkːɛʔdɛʔ"],  // Wiktionary Mandar entry 'mekkeqdeq'; 'stand' translation table "mekkeqdeq — verb: to stand; IPA /mɛkːɛʔdɛʔ/"; IPA: Wiktionary pronunciation /mɛkːɛʔdɛʔ/
    egy: ["𓊢𓂝𓂻", "aːhaː"],  // en.wiktionary ꜥḥꜥ (refs Egyptian lexicon; Coptic ⲱϩⲉ descendant); hieroglyph codes from the Wiktionary head aHa-a:D54 via the WikiHiero table (aHa=P6, a=D36) "ꜥḥꜥ ... Verb: (intransitive) to stand up (+ r: to rise up against)" https://en.wiktionary.org/wiki/ꜥḥꜥ; IPA: Row's Egyptological reading: ꜥ→aː (row rꜥ raː, wꜥ waː, ꜥb aːb), ḥ→h (nḥt nehet); ꜥḥꜥ→aːhaː
    qwc: ["sayay", "sajaj"],  // Arte y vocabulario en la lengua general del Peru (Antonio Ricardo, Lima 1603), Quechua–Spanish part "Sayani. estar en pie, o al[çarse]" https://archive.org/details/arteyvocabulario00barc; IPA: Citation form sayani (1sg) → infinitive -y like row mikhuy/tiyay; y→j as in row tijaj
    ko_kp: ["서다", "sʌda"],  // Robbeets et al. 2021 (lexibank robbeetsaltaic) Northern + Southern Pyongan; 우리말샘 서다「001」 "45_standv NorthernPyongan se- ; SouthernPyongan se-; 우리말샘: 서다 [서다] 사람이나 동물이 발을 땅에 대고 다리를 쭉 뻗으며 몸을 곧게 하다" https://opendict.korean.go.kr/search/searchResult?query=서다; IPA: 우리말샘 pronunciation [서다]; ʌ as in the row's 먹다 mʌk̚t͈a
    ko_jl: ["서다", "səda"],  // Robbeets et al. 2021 (lexibank robbeetsaltaic) Northern Jeolla; 우리말샘 서다 "45_standv NorthernJeolla se- 'stand (v.)' (Southern Jeolla innata = 인나다, '일어나다'의 방언 per 우리말샘, i.e. 'get up')" https://opendict.korean.go.kr/search/searchResult?query=서다; IPA: 우리말샘 [서다]; the row writes ㅓ as ə (버터 pətʰə)
    ko_hg: ["서다", "sʌda"],  // Robbeets et al. 2021 (lexibank robbeetsaltaic) Northern + Southern Hamgyong; 우리말샘 서다 "45_standv NorthernHamgyong se- ; SouthernHamgyong se- 'stand (v.)'" https://github.com/lexibank/robbeetsaltaic; IPA: 우리말샘 [서다]; ʌ as in the row's 먹다 mʌk̚t͈a
    th_n: ["ยืน", "jɯːn˧"],  // IDS (lexibank/ids, Peiros) Khamuang (Chiang Mai variety) "404 stand | jɨ:n.2" https://github.com/lexibank/ids; IPA: IDS tone 2 = row mid ˧ (นอน nɔ:n.2 = row nɔːn˧); ɯ as the row writes it (เลือด lɯat)
    ja_kg: ["立っ", "taʔ"],  // Robbeets et al. 2021 (lexibank robbeetsaltaic) Kagoshima; Wikipedia 'Kagoshima verb conjugations' "robbeetsaltaic 45_standv Kagoshima taʔ; Wikipedia: 立つ tatsu (stand) → 立っ taʔ" https://en.wikipedia.org/wiki/Kagoshima_verb_conjugations; IPA: Source transcription taʔ; final ʔ as the row writes it (右 miʔ, 火っ çiʔ)
    ja_hak: ["立つ", "tatsɯ"],  // Robbeets et al. 2021 (lexibank robbeetsaltaic) Fukuoka "45_standv Fukuoka tatsu 'stand (v.)'" https://github.com/lexibank/robbeetsaltaic; IPA: Row style: ɯ and ts as in ドイツ doitsɯ
    ar_iq: ["يوگف", "joːɡaf"],  // en.wiktionary وگف (Iraqi Arabic) "Iraqi Arabic: {{IPA|acm|/wi.ɡaf/}} Verb wigaf, np يوگف nptr yōgaf: to stop; to stand" https://en.wiktionary.org/wiki/وگف; IPA: Non-past transliteration yōgaf, given in the row's non-past citation form (ياكل jaːkul)
    ar_gulf: ["يقوم", "jiɡuːm"],  // en.wiktionary قام (Gulf Arabic) "Gulf Arabic: alter گام gām; {{IPA|afb|/ɡɑːm/|a=Kuwait}}; Verb tr=gām np=يقوم: to stand (up); syn وقف wigaf" https://en.wiktionary.org/wiki/قام; IPA: Gulf q = ɡ per the entry's IPA and alternative spelling گام; non-past yi- prefix as in the row's يمشي jimʃi
    st: ["ho ema", "ho ema"],  // English Wiktionary, Sotho entry 'ema' (kaikki Sotho dump) + 'stand' translation table (Sotho: ema) "ema verb — to stand. From Proto-Bantu *-jɪ́ma." https://en.wiktionary.org/wiki/ema; IPA: Regular orthography with infinitive ho, as row's ho tseba /ho tseba/
    ar_jo: ["وقف", "ˈwiʔif"],  // English Wiktionary, South Levantine Arabic entry وقف (kaikki dump) "وقف (wiʔif) I (present بوقف būʔaf) /wi.ʔif/ [ˈwi.ʔɪf], /wi.ɡif/ — to stand, to be standing" https://en.wiktionary.org/wiki/%D9%88%D9%82%D9%81; IPA: Wiktionary IPA in the row's perfect + stress style (ˈʕirif)
    afb: ["وقف", "wiɡaf"],  // Feghali, Gulf Arabic (2008), lexicon (covers Qatar) ""wigaf imperf. yoogaf v. to stand; to stop"" https://archive.org/details/gulf-arabic-the-dialects-of-kuwait-bahrain-qatar-oman-with-lexicon-and-grammar; IPA: Lexicon transcription wigaf (g = ɡ, written ق as in row حرق ħɪrəɡ); perfect 3sg per row
    zh_km: ["站", "tʂᴀ̃˨˩˨"],  // lexibank beidasinitic Kunming 572_standstandup "Kunming 572_standstandup tʂã¹³ 站" https://github.com/lexibank/beidasinitic; IPA: qusheng = row's ˨˩˨ (大 tᴀ˨˩˨), vowel ᴀ̃ as in row's 蓝 lᴀ̃˧˩
    shi: ["ⴱⴷⴷ", "bdː"],  // en.wiktionary Tashelhit bdd (kaikki.org dump) "bdd verb /bdː/ — to stand, to stand up, to get up; from Proto-Berber *ăβdəd" https://en.wiktionary.org/wiki/bdd; IPA: Wiktionary IPA; geminate written ː as in row (ⵛⵛ ʃː)
    sid: ["uurri", "uːrːi"],  // Dictionaria, Sidaama dictionary "ʔuurri | uurri | Verb | stand; stop (itr.); be arranged (market day)" https://dictionaria.clld.org/contributions/sidaama; IPA: Dictionaria headword. Given in the dictionary's -i citation form, as the row's wash hayishshi; the row's eat/drink use -a (ita, aga), so the verifier may want to align it
    mos: ["yalse", "jalse"],  // SIL Webonary Mooré dictionary "yalse v :: se tenir debout | stand upright | interrompre, suspendre, s'arrêter" https://cloud-api.webonary.org/v1/search/entry/moore?text=stand; IPA: Row orthography rule (y = j)
    pcc: ["ndunl", "ɗun˨˦"],  // Luodian Bouyei Dictionary (SIL, Webonary) "ndunl v :: To stand." https://cloud-api.webonary.org/v1/search/entry/bouyei?text=stand; IPA: Row rule: nd = ɗ (ndil ɗi˨˦), tone l = ˨˦
    mak: ["ammenteng", "amˈmenteŋ"],  // en.wiktionary (Kaikki dump, Makasar) ammenteng "ammenteng (verb) 'to stand; to stand upright'" https://en.wiktionary.org/wiki/ammenteng; IPA: Regular Makasar orthography (ng = ŋ, penultimate stress) as in the row's ammempo /amˈmempo/
    aii: ["ܩܐܡ", "qaːjim"],  // Wiktionary (en), Assyrian Neo-Aramaic entry ܩܐܡ (qāˀēm), via kaikki.org; also the translation table for English 'stand' (ܩܵܝܹܡ qayem) "ܩܵܐܹܡ (qāˀēm) verb — to rise, arise, get up; stand, stand up; IPA [qɑːjemː], [qɑːjɪm]" https://en.wiktionary.org/wiki/%DC%A9%DC%90%DC%A1; IPA: Source variant [qɑːjɪm], in the row's verb style (die ܡܐܬ /maːjit): ɑː → aː, ɪ → i
    fj: ["tu", "tu"],  // Wiktionary (en), Fijian entry tu, via kaikki.org "tu verb — to stand (to be upright on feet); example 'Tu! Tu cake!'; IPA /tu/" https://en.wiktionary.org/wiki/tu; IPA: Source IPA /tu/
    pnt: ["στέκω", "ˈsteko"],  // Athanasiadis, Λεξικό της Ποντιακής Διαλέκτου, via linguapontica.gr (id 10270) "στέκω [Ρήμα] ... στέκομαι ... Προέλευση: το μεσαιωνικό στέκω ... ἵστημι" https://linguapontica.gr/word/?id=10270; IPA: orthography; 1sg citation
    urh: ["mudia", "mudia"],  // Ukere, Urhobo–English Dictionary, ed. Blench 2005 "mudia v.t stand" https://archive.org/details/urhobodictionaryweb; IPA: phonemic orthography; bare verb like the row's eat=re, drink=da
    tzh: ["tejkʼanel", "tehkʼanel"],  // Diccionario tzeltal de Bachajón (SIL) "parar vt, vi 1. tehc'anel (estar de pie)" https://archive.org/details/tzeltaldiccionario; IPA: old SIL h = j /h/, c' = kʼ; -el form like the row's verbs
    ab: ["агылара", "aɡəlara"],  // en.wiktionary агылара (Abkhaz), via kaikki.org "агылара verb — stand (cf. row амрагылара 'east', lit. sun-rising)"; IPA: Regular Abkhaz orthography (ы = ə), masdar in -ра like row ажәра aʒʷra
    acf: ["doubout", "dubut"],  // Kwéyòl Dictionary (ed. D. Frank, 2001) "doubout V 1) to stand. Nou tout té ni pou doubout lè Gouvènè-a wivé."; IPA: regular orthography (ou=u)
    kjh: ["турарға", "turarˈɣa"],  // ru.wiktionary (kaikki ru dump), Khakas турарға "турарға (хакасский, глагол) — стоять" IPA: regular orthography, row infinitive style (узирға → uzirˈɣa)
    rar: ["tū", "tuː"],  // POLLEX-Online, Rarotongan reflex of AN *TUQU.1 (Buse 1995) "AN.TUQU.1 | Tuu | Stand, upright, to be | (Bse)" https://pollex.eva.mpg.de/language/rarotongan/; IPA: regular orthography; long vowel with macron as in row māmā → maːmaː
    tvl: ["tuu", "tuː"],  // POLLEX-Online, Tuvaluan reflex of AN *TUQU.1 (Ranby 1980, A Nanumea Lexicon) "AN.TUQU.1 | Tuu | Stand (as opposed to sitting or walking); stop, of a movement | (Rby)" https://pollex.eva.mpg.de/language/tuvalu/; IPA: regular orthography; doubled vowel = long (row maatua → maːtua). Source is the Nanumea dialect lexicon; Jackson's fakatu 'make stand up' (same entry set) shows the same root
    cr: ["ᓃᐸᐏᐤ", "niːpawiw"],  // itwêwina Plains Cree dictionary (Wolvengrey, Cree: Words 2001) "nîpawiw VAI-1 — s/he stands, s/he stands upright, s/he stands erect CW" https://itwewina.altlab.app/word/nîpawiw/; IPA: SRO nîpawiw, regular (î = iː); West-Cree syllabics as in row ᓂᑳᐏᕀ
    crk: ["ᓃᐸᐏᐤ", "niːpawiw"],  // itwêwina Plains Cree dictionary (Wolvengrey, Cree: Words 2001) "nîpawiw VAI-1 — s/he stands, s/he stands upright, s/he stands erect CW" https://itwewina.altlab.app/word/nîpawiw/; IPA: SRO nîpawiw, regular (î = iː); West-Cree syllabics as in row
    fit: ["seisoa", "ˈseisoɑ"],  // Swedish–Meänkieli dictionary (Giellatekno, Nettidigisanat), lookup stå "stå (V) … 3. (V) seisoa Je,Kie,To , (V) seisua Je … stå stilla seisoa rauhassa" https://sanat.gtdict-02.uit.no/swe/fit/?lookup=stå; IPA: Row orthography (Finnic spelling, ɑ as in kala /ˈkɑlɑ/); the variant marked for all three dialect areas
    mrj: ["шалгаш", "ʃalɣaʃ"],  // Akusanat (open Uralic dictionary), entry "= шалгаш (V) = … fin seisoa, seisoskella, viipyä, oleskella … stress ша•лгаш" IPA: Regular Cyrillic reading in row style (г after a consonant = ɣ as каргыж /karɣəʒ/; -аш infinitive unmarked as толаш /tolaʃ/)
    bi: ["stanap", "stanap"],  // Bislama Spelling Dictionary EN-BI v1.1 (bislama.org) "stand stanap verb / stand up stanemap verb to stand up" https://bislama.org/images/dictionary/BislamaSpellingDictionary-EN-BI-v1.1.pdf; IPA: Row convention IPA = spelling
    crs: ["debout", "debut"],  // WOLD Seychelles Creole vocabulary (Michaelis & Rosalie), meaning 'to stand' "SeychellesCreole to stand | debout | d e b u t" https://wold.clld.org/vocabulary/7; IPA: WOLD segments d e b u t
    smn: ["čuážžuđ", "ˈtʃuadʒːuð"],  // Giellatekno dict-smn-fin; en.wiktionary čuážžuđ (Inari Sami) "čuážžuđ — seistä; Wiktionary: čuážˈžuđ # to stand (from Proto-Samic *čuońčōtēk)" https://en.wiktionary.org/wiki/čuážžuđ; IPA: Row orthography: uá→ua (puáttiđ ˈpuatːið), žž→dʒː, đ→ð
    sms: ["čuâǯǯad", "ˈtʃuɐddʒɒd"],  // Giellatekno fin-sms V_finsms.xml; NorthEuraLex Skolt Sami 'stand' "seistä → čuâǯǯad ; čueǯǯad; NEL čuâǯ'ǯad [tʃ u ɐ d dʒ ɒ d]" https://github.com/giellalt/dict-fin-sms; IPA: NorthEuraLex segments
    cro: ["iluú", "iluú"],  // Crow Dictionary (dictionary.crowlanguage.org): iluú — to stand up "stand: iluú, iluualaaché ...; iluú — to stand up" https://dictionary.crowlanguage.org/; IPA: Row maps aá → áː (baawaalaáche baːwaːláːtʃe); uú → úː [verifier: Crow Dictionary confirms iluú = 'to stand up'. The IPA should keep the vowel as written. Most row cells with a short vowel followed by an accented one do this: ]
    mrq: ["tu", "tu"],  // POLLEX-Online Marquesas (Dordillon) "Tu. Tuu (Mtu). | Etre debout, se tenir debout, droit. Se tenir immobile ... | (Dln)" https://pollex.org.nz/language/marquesas/; IPA: Letter-by-letter (Dordillon's spelling)
    pmt: ["tū", "tuː"],  // POLLEX-Online Tuamotu (Stimson) "Tuu | Stand, upright, to be | (Stn); Fakatuu, hakatuu | Set upright, cause to stand up" https://pollex.org.nz/language/tuamotu/; IPA: POLLEX double vowel = long; row macron convention
    fud: ["tuʻu", "tuʔu"],  // POLLEX-Online East Futuna (Moyse-Faurie) "Tuʔu | Stand, upright, to be | (Mfr)" https://pollex.org.nz/language/east-futuna/; IPA: ʻ = ʔ as in the row (ʻuli ʔuli)
    fkv: ["seissoot", "ˈseisːoːt"],  // Kven–Norwegian dictionary (Nettidigisanat), lookup stå "stå (verb) (verb) seissoot" https://sanat.gtdict-02.uit.no/nob/fkv/?lookup=stå; IPA: Row orthography: ss = sː, oo = oː
    vot: ["sõisoa", "ˈsɤisoa"],  // Vadja keele sõnaraamat (EKI), s.v. sõisoa¹ "sõisoa ¹ L P M Kõ Po Lu Li … 1. (püsti) seista | vn стоять (стоймя) K noorõt sõisovaᴅ, vanad issuvaᴅ" https://arhiiv.eki.ee/dict/vadja/index.cgi?Q=sõisoa&F=M; IPA: Row orthography: õ = ɤ (row tširjõ /ˈtʃirjɤ/)
    chy: ["amóeóóʼe", "amóeóːʔe"],  // Cheyenne Dictionary (Chief Dull Knife College) "-amóeóó'e vai. stand, stand (there). … É-amóeóó'e. He was (just) standing (there)." https://www.cheyennelanguage.org/dictionary/lexicon.php; IPA: Row convention: doubled vowel = ː (row náhkoʼéehe /náhkoʔéːhe/), ʼ = ʔ
    el_kath: ["ἵσταμαι", "ˈistame"],  // LSJ / Grieks-Nederlands via Logeion (s.v. ἵστημι) "ἵστημι ... med. ἵσταμαι (intr. stand)" https://anastrophe.uchicago.edu/logeion-api/detail?w=ἵστημι; IPA: row Modern Greek reading: αι→e, middle citation form like ἔρχομαι ˈerxome
    pura: ["*sańśa-", "saɲɕa"],  // en.Wiktionary Reconstruction:Proto-Uralic/sańśa- citing Aikio 2002, UEW, HPUL, Uralonet 873 "# to stand (syn. *salkɜ-)" https://en.wiktionary.org/wiki/Reconstruction:Proto-Uralic/sańśa-; IPA: row rule ń→ɲ, ś→ɕ (*küńele kyɲele)
    p_toc: ["*stäm-", "stəm"],  // Adams 2013, Dictionary of Tocharian B pp.184–186 (via en.Wiktionary Reconstruction:Proto-Tocharian/stäm-) "# to stand — Toch. A ṣtäm-, Toch. B stäm-" https://en.wiktionary.org/wiki/Reconstruction:Proto-Tocharian/stäm-; IPA: row rule ä→ə (*näut- nəut)
    paus: ["*diRi", "diRi"],  // Blust & Trussel, Austronesian Comparative Dictionary (acd.clld.org; CLDF lexibank/acd), cognate set 30364 "PAN *diRi "to stand"; note: Kavalan qiRi, miRi "to stand (up)"" https://acd.clld.org/cognatesets/30364; IPA: IPA: row copies the reconstruction letters (as *qabu → qabu)
    sga: ["sissidir", "ˈsʲisʲəðʲəɾʲ"],  // English Wiktionary, Old Irish sissidir (via kaikki.org Old Irish extract) "sissidir verb "to stand" /ˈsʲi.sʲə.ðʲəɾʲ/; verbal noun sessam "standing"" https://en.wiktionary.org/wiki/sissidir; IPA: source IPA, syllable dots removed as in the row (saidid ˈsaðʲəðʲ)
    hit: ["𒅈𒋫𒊑", "artari"],  // English Wiktionary Hittite (via kaikki.org Hittite extract; Kloekhorst-based etymologies), 𒅈𒋫𒊑 "𒅈𒋫𒊑 (ar-ta-ri /artari/) verb "to stand by, be standing, be present"; from PIE *h₃r̥tó" https://en.wiktionary.org/wiki/𒅈𒋫𒊑; IPA: source /artari/; 3sg present as the row's verbs (e-ku-zi, wa-a-ki)
    txb: ["𑀓𑀮𑁆𑀬𑁆", "kəʎ"],  // English Wiktionary Tocharian B käly- (Adams 2013 pp. 184-186) "käly- verb "to stand"; from Proto-Tocharian *käly- (whence also Tocharian A käly-) < PIE *kelH-" https://en.wiktionary.org/wiki/käly-; IPA: Brahmi spelled from the transliteration as in the row (ä = inherent vowel, IPA ə as 𑀢𑀭𑁆𑀓𑀭𑁆 tərkər; final consonant with virama) [verifier: 'To stand' confirmed. IPA changed from kəlj to kəʎ: the row writes 𑀮𑁆𑀬 (ly) as ʎ (salt 𑀲𑀮𑁆𑀬𑀺𑀬𑁂 saʎije, right ɕwaːʎaj).]
    xto: ["𑀓𑀮𑁆𑀬𑁆", "kəʎ"],  // English Wiktionary Tocharian A käly- "käly- verb "to stand"; from Proto-Tocharian *käly- (whence also Tocharian B käly-)" https://en.wiktionary.org/wiki/käly-; IPA: Brahmi spelled from the transliteration as in the row (ä = inherent vowel, IPA ə as 𑀢𑀭𑁆𑀓𑀭𑁆 tərkər; final consonant with virama) [verifier: 'To stand' confirmed. IPA changed from kəlj to kəʎ: the row writes ly as ʎ (seed ɕəktaːʎi, right ɕaːʎi).]
    gan_ja: ["站", "tsan˩˩"],  // MCPDict 漢字音典, 吉安 table "站 tsan2 立 (a second line reads 站 tsan2 车~)" https://github.com/osfans/MCPDict; IPA: Tone 2 is written ˩˩, as in the row's 茶 tsʰa˩˩ (茶 tsʰa2) and 来 lɔi˩˩. The table glosses this 站 as 立 'stand', which tells it apart from the 车站 'station' sense.
    ar_tn: ["يقوم", "jquːm"],  // Wiktionary Tunisian Arabic قام; derja.ninja قام "Wiktionary: قام [qɐːm] qām 'to stand up' (conj. class ou); derja.ninja: قام 9am 'to get up, stand up', imperfect يقوم y9wm" https://en.wiktionary.org/wiki/%D9%82%D8%A7%D9%85; IPA: hollow-u verb, imperfect jquːm exactly parallel to the row's يقول /jquːl
    arq: ["وقف", "wqəf"],  // Rosetta Project, Algerian Spoken Swadesh List "stand: -wqəf" https://archive.org/details/rosettaproject_arq_swadesh-1; IPA: source verb stem wqəf = past 3sg (same pattern as row's شرب /ʃrəb ↔ list -ʃrˁəb)
    min: ["tagak", "taɡaʔ"],  // van der Toorn 1891, Minangkabausch-Maleisch-Nederlandsch woordenboek "taga' overeind, opgericht, stand, staan; managa'kan overeind doen staan" https://archive.org/details/minangkabauschm00toorgoog; IPA: Row rule: final k = /ʔ/ (amak /amaʔ, rancak /rantʃaʔ); g = /ɡ/
    sg: ["luti", "luti"],  // Taber, A Dictionary of Sango (1965) "luti V: to stand, to stand up - opp. duti; English side: stand V: luti V" https://archive.org/details/DictionaryOfSango; IPA: Taber's phonemic spelling, letter for letter; row style without tones
    shu: ["وقف", "wiɡif"],  // SIL Chadian Arabic–English Lexicon 2016 "wigif vi. to stand; impf: yagiif; impr: agiif"; IPA: lexicon romanization, ق = g
    teo: ["akibwo", "akibwo"],  // Kitching 1915, Handbook of the Ateso Language "-bwo, aki-, v. n., to stand"; IPA: stem + listed infinitive prefix aki-; regular orthography
    nd: ["ukuma", "ukuma"],  // en.Wiktionary Northern Ndebele -ma (via kaikki.org) "ma (verb) -má: to stand. From Proto-Bantu *-jɪ́ma."; IPA: row's infinitive uku- + stem written as IPA (ukulala /ukulala)
    ssw: ["kuma", "kuma"],  // en.Wiktionary Swazi -ma (via kaikki.org) "ma (verb) -́ma: to stand; to stop, to wait. From Proto-Bantu *-jɪ́ma."; IPA: row's infinitive ku- + stem (kumba /kumba)
    nbl: ["ukujama", "ukudʒama"],  // en.Wiktionary Southern Ndebele -jama (via kaikki.org) "jama (verb) -jama: to stand"; IPA: row's infinitive uku-; j = dʒ as in inja /indʒa
    mni: ["ꯂꯦꯞꯄ", "leppə"],  // en.Wiktionary Manipuri ꯂꯦꯞ (via kaikki.org) "ꯂꯦꯞ (lep) verb [lep]: to stand; to stop, cease"; IPA: stated IPA [lep] + -pə after a stop as in the row (ꯊꯛꯄ /tʰəkpə)
    mam: ["txʼikebʼil", "ʈʂʼikeɓil"],  // Comunidad Lingüística Mam (ALMG), Diccionario bilingüe Mam–Castellano, PDF p.514 "TX'IKEB'IL || v.i. Pararse verticalmente. O'kxix tkub' tx'ike te xjal tuj qb'eye … El señor se paró en nuestro camino" https://web.classicistranieri.com/es-biblioteca/Idiomas%20Mayas/Maya%20Mam/Diccionario%20Mam%20(1).pdf; IPA: ALMG orthography, txʼ → ʈʂʼ (row dog txʼyan /ʈʂʼjan); -il verb form like row walk bʼetil, swim xnuʼxil
    pis: ["stanap", "stanap"],  // Jourdan & Maebiru, Pijin: A Trilingual Cultural Dictionary (PL 526), PDF p.249 "stanap act. vi. From: Eng. stand up. 1) stand; tenir debout. Hem stanap long saetrod …" https://openresearch-repository.anu.edu.au/bitstream/1885/146147/1/PL-526.pdf; IPA: phonemic spelling, IPA = spelling as in row
    dtp_kzj: ["mingkakat", "miŋkakat"],  // SIL Webonary Kadazan dictionary, root ingkakat "ingkakat (to) stand berdiri ... mingkakat (to) rise, stand, get up berdiri" https://cloud-api.webonary.org/v1/search/entry/kadazan?text=stand; IPA: row rule ng→ŋ; m- verb form like row eat mangakan
    tsz: ["anháxurhini", "aˈŋaʃuɽini"],  // Lathrop, Vocabulario del idioma purépecha (ILV 2007): 'anhaxurhini [aŋašuɽini] pararse'; Spanish side 'pararse anháxurhini [aŋašuɽini]' "anhaxurhini [aŋašuɽini] pararse ... (Español–Purépecha) pararse anháxurhini" https://archive.org/details/purepechadiccionario; IPA: source bracket form; row rule nh→ŋ (anhatapu /aŋaˈtapu/), x→ʃ, rh→ɽ [verifier: The word is confirmed on the page image. The surface has an acute accent on á, which the row turns into a stress mark (anhatapu /aŋaˈtapu/), so the IPA needs ˈ ]
    cho: ["hikia", "hikia"],  // Byington, A Dictionary of the Choctaw Language (1915) "hikia, v. a. i. sing., to stand, Josh. 3: 13 … hikia, n., that which stands; a stand. hikia, a., standing, as hatak hikia." https://archive.org/details/choctawlanguag00byinrich; IPA: Row orthography, read letter for letter (singular-subject verb, like the row's sit bininli)
    nrf: ["dréchi", "dreʃi"],  // English Wiktionary (via kaikki.org Norman dump), dréchi (Jersey); dréchier (Cotentin) IPA /dre.ʃi/ "dréchi — verb: (Jersey) to stand upright. From Vulgar Latin *dīrēctiāre. | dréchier — to stand; IPA /dre.ʃi/ (Cotentin)" https://en.wiktionary.org/wiki/dr%C3%A9chi; IPA: Row rules é = e and ch = ʃ (as in chanter /ʃɑ̃te/). The Cotentin cognate dréchier has the same stated IPA /dre.ʃi/. Wiktionary's sténer and stanner (Jersey) mean 'endure' and 'support', so I did not use them.
    gun: ["ʼã", "ʔã"],  // English Wiktionary (kaikki.org Mbya Guarani dump), 'ã (verb) "'ã /ˈʔã/ — verb: to stand (to support oneself on the feet in an erect position). Inherited from Proto-Tupi-Guarani *ʔam." https://en.wiktionary.org/wiki/%27%C3%A3; IPA: IPA stated in the entry. Stress is not written on the monosyllable.
    dng: ["зан", "tsæ̃˦"],  // en.wiktionary 站 (zh-pron Dungan field) "站 ... ... # to stand" https://en.wiktionary.org/wiki/站; IPA: tone 3 = ˦ (row сы3 'four' sɹ̩˦); ан = æ̃ (row сан sæ̃); з = ts (row зуә tsuə)
    vo: ["stanön", "staˈnøn"],  // Wood, Dictionary of Volapük (1889); vo.wiktionary stanön "Wood: 'Stand, to : stanön'; vo.wiktionary stanön: '{{t|en|stand}}'" https://archive.org/download/dictionaryofvola00woodiala; IPA: regular Volapük verb in -ön, stress on final syllable as row seadön /seaˈdøn, fidön /fiˈdøn
    duu: ["pɑʔdɑŋ", "pɑʔdɑŋ"],  // Sun Hongkai et al. 1991 via lexibank suntb (Trung) "Trung-569_stand: pɑ̆ʔ⁵⁵dɑŋ⁵⁵" https://github.com/lexibank/suntb; IPA: row convention: Sun forms with tones and breves dropped
    jya: ["ka-rjap", "karjap"],  // Sun Hongkai et al. 1991 via lexibank suntb (Maerkang rGyalrong) "MaerkangrGyalrong-569_stand: ka_rjap" https://github.com/lexibank/suntb; IPA: row verb style ka-za /kaza, ka-rma /karma
    gld: ["илиори", "iliori"],  // en.wiktionary илиори (Nanai) via kaikki.org; 'stand' translation table gives или- "илиори (verb) :: to stand" IPA: Nanai Cyrillic read letter by letter as row омиори /omiori
    qxs: ["ʐi", "ʐi˥˥"],  // Sun 1991 藏缅语语音和词汇 (lexibank suntb) (TaopingQiang) "TaopingQiang stand: ʐi⁵⁵" https://github.com/lexibank/suntb; IPA: Sun 1991 transcription, Chao tone letters
    ers: ["ndzɑ", "ndzɑ˥˥"],  // Sun 1991 藏缅语语音和词汇 (lexibank suntb) (Ersu) "Ersu stand: ndzɑ⁵⁵" https://github.com/lexibank/suntb; IPA: Sun 1991 transcription, Chao tone letters
    bca: ["tsɯ", "tsɯ˧˩"],  // Sun 1991 藏缅语语音和词汇 (lexibank suntb) (JianchuanBai) "JianchuanBai stand: tsɯ³¹" https://github.com/lexibank/suntb; IPA: Sun 1991 transcription, Chao tone letters
    nuf: ["dzɔ̃35", "dzɔ̃˧˥"],  // Sun 1991 藏缅语语音和词汇 (lexibank suntb) (BijiangNusu) "BijiangNusu stand: dzɔ̃³⁵" https://github.com/lexibank/suntb; IPA: Sun 1991 transcription, Chao tone letters
    clk: ["de55", "de˥˥"],  // Sun 1991 藏缅语语音和词汇 (lexibank suntb) (Idu) "Idu stand: de⁵⁵" https://github.com/lexibank/suntb; IPA: Sun 1991 transcription, Chao tone letters [verifier: suntb Idu 569_stand de⁵⁵ confirmed; Huang 1992 attribution not reopened, source trimmed to Sun]
    djr: ["dhärra", "d̪aːra"],  // Yolŋu Matha Dictionary (Charles Darwin University), Word search "dhärra stand (upright)" https://yolngudictionary.cdu.edu.au/Word_search.php; IPA: Yolŋu practical orthography read by the row's regular rule (dh=d̪, th=t̪, dj=ɟ, rr=r, ä=aː, '=ʔ)
    tao: ["tomanek", "tomanək"],  // 原住民族語言線上詞典 (e-dictionary.ilrdf.org.tw) 雅美語 "tomanek (root tanek) 站著" https://e-dictionary.ilrdf.org.tw/; IPA: Tao orthography, e=ə; actor-focus form like the row's koman/minom
    pyu: ["karetigir", "karətiɡir"],  // 原住民族語言線上詞典 (e-dictionary.ilrdf.org.tw) 卑南語 "karetigir (root retigir) 站；站立" https://e-dictionary.ilrdf.org.tw/; IPA: Puyuma orthography, e=ə
    szy: ["mutizeng", "mutizəŋ"],  // 原住民族語言線上詞典 (e-dictionary.ilrdf.org.tw) 撒奇萊雅語 "mutizeng (root tizeng) 站立" https://e-dictionary.ilrdf.org.tw/; IPA: Sakizaya orthography, e=ə, ng=ŋ (row mueneng /muənəŋ/)
    ckv: ["miRi", "miʁi"],  // 原住民族語言線上詞典 (e-dictionary.ilrdf.org.tw) 噶瑪蘭語 "miRi 站；站立" https://e-dictionary.ilrdf.org.tw/; IPA: Kavalan orthography, R=ʁ as in the row (Ramaz /ʁaˈmaz/)
    ale: ["hax̂talix", "hɑχtɛlix"],  // NorthEuraLex (Dellert et al. 2020) "Aleut stand: hax́ta-lix [hɑχtɛlix]" https://github.com/lexibank/northeuralex; IPA: NELex IPA; -lix verb form like the row (inulix) [verifier: NELex stehen hax́ta-lix confirmed; x́ written x̂ as in the row]
    enf: ["neɕ", "nɛɕʲ"],  // NorthEuraLex (Dellert et al. 2020) "Forest Enets stand: нэҫь [nɛɕʲ]" https://github.com/lexibank/northeuralex; IPA: NELex IPA; ҫь romanised ɕ like the row (kodiɕ)
    yux: ["оҕоо-", "oχoː"],  // NorthEuraLex (Dellert et al. 2020) "Southern Yukaghir stand: oġō- [oχoː]" https://github.com/lexibank/northeuralex; IPA: NELex IPA; as in the row (йоҕул, йоҥжоо-)
    dlg: ["тур", "tur"],  // Robbeets et al. 2021 (lexibank robbeetstriangulation) "Dolgan stand: tur" https://github.com/lexibank/robbeetstriangulation; IPA: verb stem like the row (ис, утуй)
    cjs: ["тур", "tur"],  // Robbeets et al. 2021 (lexibank robbeetstriangulation) "Shor stand: tur" https://github.com/lexibank/robbeetstriangulation; IPA: verb stem like the row (иш, узу)
    yuy: ["bai", "bai"],  // Robbeets et al. 2021 (lexibank robbeetstriangulation) "Shira-Yughur stand: bai- (also dʒoGGui)" https://github.com/lexibank/robbeetstriangulation; IPA: verb stem like the row (ede, nda)
    ybe: ["tur", "tur"],  // Robbeets et al. 2021 (lexibank robbeetstriangulation) "West Yugur stand: tur" https://github.com/lexibank/robbeetstriangulation; IPA: verb stem like the row (ji, ič)
    ame: ["t̃eñets", "tʲeɲets"],  // Peña 2024 Yanesha wordlist via lexibank northperulex "Yanesha' stand: tʲeɲets" https://github.com/lexibank/northperulex; IPA: IPA from Peña 2024; spelled in the row's Yanesha orthography (ñ=ɲ, ch=tʃ, ll=ʎ, sh=ʃ, t̃=tʲ, p̃=pʲ)
    hop: ["wunu", "wɨnɨ"],  // Miller 1967/1988 via Wheeler 2014 / Miller 1984 (lexibank wheelerutoaztecan, utoaztecan) "Hopi stand: wí̵nɨ (Miller 1984); Orayvi Hopi wɯnɯ" https://github.com/lexibank/wheelerutoaztecan; IPA: Hopi orthography u=ɨ as in the row (puuwi /pɨːwi/)
    vi_mid: ["đứng", "ɗɨŋ˧˥"],  // de Rhodes, Dictionarium Annamiticum Lusitanum et Latinum (1651), archive.org 'tu-dien-viet-bo-la' "facsimile: "đứng: estar em pè: stare ... đứng lại: parar: subsistere ... đứng lên"; translation: "ĐỨNG : Đứng. Đứng lại"" https://archive.org/details/tu-dien-viet-bo-la; IPA: Row-regular: đ = ɗ (đen ɗɛn˧), ư = ɨ (tlứng tlɨŋ˧˥), sắc ˧˥
    he_mis: ["עומד", "ʕomed"],  // Mishnah, Berakhot 5:1 and Pirkei Avot 1:2 (Sefaria, vocalized text) "אֵין עוֹמְדִין לְהִתְפַּלֵּל אֶלָּא מִתּוֹךְ כֹּבֶד רֹאשׁ (Ber. 5:1); הָעוֹלָם עוֹמֵד (Avot 1:2)" https://www.sefaria.org/Mishnah_Berakhot.5.1; IPA: Vocalized participle עוֹמֵד; ע = ʕ as in the row (עוף ʕof)
    arc: ["קָם", "qaːm"],  // Comprehensive Aramaic Lexicon (CAL), lemma qwm V "qwm (a/u) vb. to rise; to stand; to last ... to stand, to be raised up — Common Aramaic; Dan 7:16 קִרְבֵת עַל־חַד מִן־קָאֲמַיָּא" https://cal.huc.edu/oneentry.php?lemma=qwm%20V&cits=all; IPA: G-stem 3ms perfect qām, the citation form the row uses for verbs (מִית miːθ, אֲתָא ʔaθaː)
    es_sgl: ["estar en pie", "esˈtaɾ en ˈpje"],  // Cervantes, Don Quijote (1605/1615), Project Gutenberg #2000 "y, aunque él quisiera sentarse y ponerse en la silla, no podía sino estar en pie; Sentóse don Quijote, y quedábase Sancho en pie" https://www.gutenberg.org/cache/epub/2000/pg2000.txt; IPA: Row-regular orthography (like the modern es cell estar de pie /esˈtaɾ ðe ˈpje/, with the period preposition en)
    syc: ["ܩܡ", "qaːm"],  // Comprehensive Aramaic Lexicon (CAL), lemma qwm (a/u) vb. "qwm (a/u) vb. to rise; to stand; to last … 2 to stand, to be raised up … P 2K13:21 ܘܩܡ ܥܠ ܪ̈ܓܠܘܗܝ … In Biblical Hebrew קום is "to arise, stand up" while "to stand, stop" is עמד. In Aramaic קום is used for both of these s" https://cal.huc.edu/oneentry.php?lemma=qwm%20V&cits=all; IPA: Pe'al 3ms perfect qām, cited like the row's other verbs (ܫܡܥ /ʃmaʕ, ܝܬܒ /ʔiθeβ); long ā written aː
    vi_nom: ["𥪸", "ɗɨŋ˧˥"],  // English Wiktionary đứng (Vietnamese), headword chữ Nôm list "đứng (𥪸, 𨅸, 等, 頂) … to stand; IPA (Hà Nội) ʔɗɨŋ˧˦" https://en.wiktionary.org/wiki/đứng; IPA: First-listed Nôm as the row does (𦝄 lưng); IPA as the row writes sắc tone ˧˥ and ɗ (渃 nɨək˧˥)
    p_hmx: ["*sjouˣ", "sjou"],  // Ratliff 2010, Hmong-Mien Language History, onset 2.28 PHM *sj- "2.28 *sj- PHM *sj- 1. light(weight) *-sji̯eu 2. to stand/get up *sjouX 3. 暑 warm *sji̯ouX" https://openresearch-repository.anu.edu.au/items/9b3869b5-2fce-4363-85a6-4ee98ae7c70c/full; IPA: Tone X → ˣ, dropped in IPA as the row's *douˣ /dou
    mai: ["ठाढ़ होएब", "ʈʰaːɽʱ ɦoeb"],  // Yadava, Prajna Maithili-Nepali-English Dictionary (Nepal Academy 2017) "ठाढ़ होएब [tharh ho'eb] अ. क्रि; उभिनु vi. to stand, stand up, be erect" https://archive.org/details/maithili-nepali-english-dictionary; IPA: source transliteration; row verb form -ब (खाएब /kʰaːeb/), ढ़ = ɽʱ, ह = ɦ as in row
    wo: ["taxaw", "taxaw"],  // fr.wiktionary taxaw (Wolof) "taxaw — Verbe — 1. Arrêter. 2. Se tenir debout." https://fr.wiktionary.org/wiki/taxaw; IPA: Wolof orthography regular (x = /x/, a = /a/), as row ndox /ndɔx/
    ny: ["kuima", "kuima"],  // Laws, An English-Nyanja Dictionary of the Nyanja Language Spoken in British Central Africa (1894) "Stand, v. i. Ku ima. Stand thou, Ima. Stand ye, Imani." https://archive.org/details/anenglishnyanja00lawsgoog; IPA: orthographic; row joins ku- (kudya /kudja/)
    tn: ["go ema", "χo ema"],  // John Brown, Secwana Dictionary (1895) "Stand, to. Ema. To cause to stand, emisa; he has stood, o eme" https://archive.org/details/secwanadictiona00browgoog; IPA: row infinitive go /χo/ + orthographic ema
    ts: ["ku yima", "ku jima"],  // Lee et al. 2021, ICULD-0022 Xitsonga: Words from Cuenod (Cuenod 1967 words checked by a native speaker) "TSOV-0312 yima Verb H 2 to stand up, halt" https://archive.org/details/iculd-0022-xitsonga-cuenod; IPA: orthographic; row infinitive ku (ku dya /ku dʲa/)
    pwn: ["malingdjelj", "maɭiŋɟəʎ"],  // 原住民族語言線上詞典 (ILRDF e-dictionary), 排灣語 北排灣語 "malingdjelj (root lingdjelj-) 站著; namalingdjelj 站立" https://e-dictionary.ilrdf.org.tw/; IPA: row's Paiwan orthography rules: l=ɭ, ng=ŋ, dj=ɟ, e=ə, lj=ʎ (cf. qudjilj /quɟiʎ, qulu /quɭu, temekel /təməkəɭ)
    bnn: ["matuduldul", "matuduldul"],  // 原住民族語言線上詞典 (ILRDF e-dictionary), 布農語 郡群布農語, matuduldul 站著 "matuduldul 站著; duldul 站立; patuduldul 使站立" https://e-dictionary.ilrdf.org.tw/; IPA: row's Bunun (Isbukun) rule l=ɬ (cf. maluspingaz /maɬuspiŋað/) [verifier: ILRDF confirms 郡群 matuduldul 站著. The IPA is corrected: the row writes l as plain /l/ in almost every cell (vali, unul, ikul, malung /maluŋ/, simal, kalat). Only]
    tay: ["msʼurux", "msʔurux"],  // 原住民族語言線上詞典 (ILRDF e-dictionary), 泰雅語 賽考利克泰雅語 "msʼurux (root sʼurux) 站立 / 站著; minsʼurux 站立" https://e-dictionary.ilrdf.org.tw/; IPA: row's Squliq orthography ʼ=ʔ (cf. qsyaʼ /qsjaʔ/); AF m- form like mnbuw drink
    trv: ["mhiyug", "mhijuɡ"],  // 原住民族語言線上詞典 (ILRDF e-dictionary), 太魯閣語 "mhiyug (root hiyug) 站立; hiyug 站立" https://e-dictionary.ilrdf.org.tw/; IPA: row's Truku orthography y=j, g=ɡ (cf. baga /baɡa/)
    esu: ["nangengqauq", "naŋəŋqauq"],  // Jacobson, Yup'ik Eskimo Dictionary (ANLC 1984) "nanger- standing (root: postural) * nangengqauq he is standing; nangertuq he stood up" https://archive.org/details/micro_IA41153349_0993; IPA: row's orthography ng=ŋ, e=ə; 3sg form like the row's verbs
    ik: ["qichaqtuq", "qitʃaqtuq"],  // Seiler, Iñupiatun Eskimo Dictionary (SIL, 2012) "qichaq- vi. to stand, to maintain an upright position on one's feet. Syn: makit-. Variant: qikaq-." https://static1.squarespace.com/static/58929ed817bffc5e4d930b78/t/61958cc63307101642669087/1637190868466/In%CC%83upiatun+Eskimo+Dictionary%E2%80%94NANA.pdf; IPA: Row's 3sg form: q-stem + -tuq (aggiqtuq, uunaqtuq); ch=tʃ
    auj: ["vdə́d", "vdəd"],  // van Putten 2014, A Grammar of Awjila Berber, lexicon root VDD "vdə́d [v.ccc] 'to stop; to stand; to stand up' ... ◃dveddétt-ká 'do not stand up!' — cf. Kb. bdəd 'to stand up'" https://archive.org/details/361-awjila-berber; IPA: van Putten transcription; verb cited as imperative stem like the row's əčč / šu; one vowel, so no stress mark
    mic: ["gaqamit", "ɡaxamit"],  // Mi'gmaq/Mi'kmaq Online Talking Dictionary, entry gaqamit "gaqamit — Translation: He/she is standing; verb animate intransitive; Meanings: stand; Pronunciation Guide: ga·hga·mit" https://www.mikmaqonline.org/entries/g/gaqamit/gaqamit.html; IPA: pronunciation guide ga·hga·mit; q → x as in the row (gaqtugwaw → ɡaxtuɡwaw); animate 3sg like the row's verbs (nepat, epit)
    tsu: ["yacʼʉ", "jatsʔɨ"],  // 原住民族語言線上詞典 (ILRDF e-dictionary), 鄒語 (Tsou) "yacʼʉ — 站著 (standing, to stand)" https://e-dictionary.ilrdf.org.tw/; IPA: Tsou orthography as the row reads it: y = j, c = ts, ʼ = ʔ, ʉ = ɨ (chumu → tsumu, sʼosʼo → sʔosʔo)
    dbl: ["janay", "ˈɟanaj"],  // Rosetta Project, Dyirbal Swadesh List (rosettaproject_dbl_swadesh-1) "stand: ɟanay (bracketed alternant [dindal])" https://archive.org/details/rosettaproject_dbl_swadesh-1; IPA: list gives IPA ɟanay; written j for ɟ as in the row (janggay → ˈɟaŋɡaj); verb root like the row's eat/drink
    osc: ["staít", "stait"],  // IE-CoR (lexibank/iecor CLDF), Oscan, meaning 'stand' "stand | Oscan | staít | Native script: staít (3.sg.pres., TA B 22), stahínt (3.pl.pres., Cp 25)" https://github.com/lexibank/iecor; IPA: Row orthography rule: í in a diphthong read as i (deíkum /deikum/, maatreís /maːtreis/); attested 3sg present form, the row also uses attested inflected forms (maatreís, numneís)
    pal: ["𐭠𐭩𐭮𐭲𐭠𐭲𐭭", "eːstaːdan"],  // IE-CoR (lexibank/iecor CLDF), Middle Persian 'stand'; English Wiktionary ایستادن etymology citing MacKenzie, A Concise Pahlavi Dictionary p. 31 "IE-CoR: "īstēd | ʿystyd | AF ʿst-, past ʿystʾd-; ZP ʾyst-, past ʾystʾt- (note: Durkin-Meisterernst 2004: 99 transcribes ēstēd/estēd)"; Wiktionary: "Inherited from Middle Persian ē̆stādan (YKOYMWNtn') [MacKenzie p. 31]"" https://en.wiktionary.org/wiki/%D8%A7%DB%8C%D8%B3%D8%AA%D8%A7%D8%AF%D9%86; IPA: MacKenzie infinitive ē̆stādan read with ē and ā as the row does (daːdan, aːmadan); spelling is the ZP phonetic past stem ʾystʾt- + infinitive -n (row writes infinitives phonetically, e.g. 𐭣𐭠𐭲𐭭 dʾtn /daːdan/)
    zgh: ["ⴱⴷⴷ", "bədː"],  // IRCAM, Dictionnaire général de la langue amazighe (2017) "5759. [bdd] v. — se mettre debout, se lever, se relever | s'arrêter" https://archive.org/details/dictionnaire-general-de-la-langue-amazighe-ircam; IPA: IRCAM transcription bdd; doubled letter as length and schwa as the row writes them (ⴳⵏ ɡən, ⵛⵛ ʃː); verb stem form as the row's eat ⵛⵛ
    dje: ["kay", "kaj"],  // French Wiktionary (Zarma), via kaikki.org frwiktionary dump "kay (verbe) : S'arrêter. | Se tenir debout." https://fr.wiktionary.org/wiki/kay; IPA: Zarma orthography, y = /j/; plain letters as in the row (haŋ, bu)
    shy: ["ibed", "ibəd"],  // French Wiktionary (kaikki frwiktionary, Chaoui) 'ibed' "ibed | verb | Se mettre debout." https://kaikki.org/frwiktionary/Chaoui/index.html; IPA: row orthography rule: e = ə (isem /isəm); imperative stem like eat = ečč
    hif: ["kharraa ho", "kʰəɽaː ɦo"],  // Fiji Hindi–English Dictionary (archive.org) "kharra n. standing [from Hindi]; kharraa ho v. stand up" https://archive.org/details/fiji-hindi-english-dictionary; IPA: row orthography: kh=/kʰ/, rr=/ɽ/ (ghorra /ɡʱoɽaː/), h=/ɦ/; imperative ho like the row's khao/suno
    co: ["stà arrittu", "sta arˈrittu"],  // INFCOR (Banca di dati di a lingua corsa, ADECEC) "arrittu | debout | arri.ttu | avv. Verticalmente, in pedi: stà, tenesi arrittu." https://infcor.adecec.net/; IPA: INFCOR pronunciation fields stà. and arri.ttu; regular Corsican orthography
    hsb: ["stać", "statʃ"],  // Polish Wiktionary, stać, translations (1.1 'stand on one's feet') "* górnołużycki: (1.1) [[stać]]" https://pl.wiktionary.org/wiki/sta%C4%87; IPA: Regular Upper Sorbian spelling, ć = /tʃ/ as in the row's mać /matʃ/; monosyllable unmarked
    akk: ["𒄿𒍪𒊻𒍪𒌝", "izuzzum"],  // English Wiktionary izuzzum (Akkadian), citing CAD s.v. uzuzzu and CDA s.v. izuzzum "izuzzum verb: to stand up, be erect, upright; to stop moving, stand still … phon=𒄿𒍪𒊻𒍪𒌝 i-zu-uz-zu-um; sum=𒁺 GUB" https://en.wiktionary.org/wiki/izuzzum; IPA: Normalised form read regularly; double zz geminate
    pmng: ["*baji-", "baji"],  // Starostin, Tower of Babel: Mongolian etymology (monget) "Proto-Mongolian: *baji- Meaning: to stand, stay, be located ... Written Mongolian: baji- ... Middle Mongolian: bai'ji- (SH) ... Khalkha: baj-" https://starlingdb.org/cgi-bin/response.cgi?root=config&basename=/data/alt/monget&text_meaning=stand&method_meaning=substring; IPA: reconstruction notation; verb with hyphen like the row's *ide- /ide
    pmay: ["*waʔ", "waʔ"],  // Kaufman 2003, Preliminary Mayan Etymological Dictionary (FAMSI), section STANDING "pM *wa7 ... pCh *wa7 P // standing upright [K&N 608]; CHR wa7 parado; MAM wa7 v parar" http://www.famsi.org/reports/01051/pmed.pdf; IPA: Kaufman 7→ʔ as in the row. Note: positional root; homophonous with the row's eat *waʔ
    p_viet: ["*tɨŋʔ", "tɨŋʔ"],  // Starostin, Tower of Babel: Viet-Muong etymology (vimet) "Proto-Viet-Muong: *tɨŋʔ Meaning: stand ... Vietnamese: đứng Thomon: tɨŋ.343ʔ Tum: tǝŋ.21" https://starlingdb.org/cgi-bin/response.cgi?root=config&basename=/data/aas/vimet&text_meaning=stand&method_meaning=substring; IPA: reconstruction notation as printed (row style *meːʔ /meːʔ)
    p_kor: ["*syə-", "sjə"],  // Starostin, Tower of Babel: Korean etymology (koret), *sjǝ́- 'stand' (Nam 303, KED 1023) "Proto-Korean: *sjǝ́- Meaning: stand ... Modern Korean: sɨ-, sǝ- Middle Korean: sjǝ́- Comments: Nam 303, KED 1023" https://starlingdb.org/cgi-bin/response.cgi?root=config&basename=/data/alt/koret&text_meaning=stand&method_meaning=substring; IPA: reconstruction notation; IPA without pitch marks as in the row (water *mɨr = Starostin *mɨ́r) [verifier: The word is confirmed. The surface is rewritten in the row's notation: pitch marks dropped (as in road *kirh from Starostin *kírh), sj→sy and ǝ→ə (as in island ]
    uga: ["𐎖𐎎", "qaːma"],  // English Wiktionary, Ugaritic 𐎖𐎎 "Ugaritic Verb {{head|uga|verb|ts=qâma}} # to arise, stand up, get up. Compare Hebrew קָם qām, Arabic قَامَ" https://en.wiktionary.org/wiki/𐎖𐎎; IPA: from the printed vocalized transcription qâma (â = long a), in the row's vocalized style (drink 𐎌𐎚𐎊 /ʃataju)
    fro: ["ester", "esˈter"],  // CNRTL/TLFi, ester (étymologie): 'a. fr. ester « rester, demeurer, se tenir debout »'; Anglo-Norman Dictionary ester1 'to stand'; English Wiktionary Old French ester pronunciation /esˈteːɾ/ "AND: v.n. 1 to stand ♦ to stand up ♦ to stand still, stop ... Wiktionary (Old French ester): IPA /esˈteːɾ/ (early), /eˈteɾ/ (late)" https://anglo-norman.net/entry/ester_1; IPA: Wiktionary Old French pronunciation section (early form) [verifier: Wiktionary's Old French senses are only 'be; stay', and the AND entry is Anglo-Norman. CNRTL confirms the Old French sense 'se tenir debout', so it is added as ]
    skr: ["کھڑݨ", "kʰəɽəɳ"],  // en.wiktionary Module:Swadesh/data/skr item 125 "m[125] {{term = "کھڑݨ", tr = "khaṛaṇ"}, {term = "اُٹِھیچݨ", tr = "uṭhīcaṇ"}}" https://en.wiktionary.org/wiki/Module:Swadesh/data/skr; IPA: Transliteration khaṛaṇ; infinitive -əɳ as in the row's eat cell
    jam: ["tan", "tan"],  // Wiktionary Appendix: Jamaican Creole Swadesh list "wrd125 (to stand) = tan" https://en.wiktionary.org/wiki/Appendix:Jamaican_Creole_Swadesh_list; IPA: Row spelling rule: a = a (man /man)
    kmb: ["kuimana", "kwimana"],  // Maia, Dicionário Complementar Português-Kimbundu-Kikongo (1961); Nascimento (1903) s.v. Parar "Estar de pé, estático, imóvel ... Kimb.: -Imana, -talama / Em pé, Kimb.: Uimana / Nascimento: Parar, v. n., -imana" https://archive.org/details/portugues-kimbundu-kikongo; IPA: Stem -imana with the row's ku- infinitive. A u before a vowel becomes a glide, as in the row's ditókua /ditokwa/ and tubia /tubja/
    tyz: ["dặng", "zaŋ˧˨ʔ"],  // Vietnamese Wiktionary (vi.wiktionary), Tày entry dặng, via the kaikki viwiktionary extract "dặng (verb) — đứng. IPA [zaŋ˧˨ʔ] / [jaŋ˩˧]" https://kaikki.org/viwiktionary/Ti%E1%BA%BFng%20T%C3%A0y/; IPA: The source gives IPA. The first variant is used, which is the one the row already uses (nặm /nam˧˨ʔ/, mẻ /mɛ˨˩˧/)
    kha: ["ieng", "ieŋ"],  // U Nissor Singh, Khasi-English Dictionary (Shillong 1906), archive.org khasienglishdict00singrich "Ieng, v. to stand, to rise up. [Imit. ieng-iaid.]" https://archive.org/details/khasienglishdict00singrich; IPA: The row's Khasi spelling rule: ie = /ie/, ng = /ŋ/ (dieng /dieŋ/, bneng /bneŋ/)
    unr: ["tingun", "tiŋɡun"],  // A Mundari-English Dictionary (1931) "Tingun—to stand (Sant. Tengon)." https://archive.org/details/dli.calcutta.10338; IPA: The row's rule: ng = /ŋ/. Verbs are given as the bare stem, as in the row (jom /dʒom/, nu /nu/) [verifier: The word is confirmed: the OCR has 'Tingu / Tingun {to stand (Sant. Tengon)' with Tingu and Tingun grouped as one entry. The IPA is wrong, though. Between vowel]
    de_lu: ["stehen", "ˈʃteːən"],  // Duden online stehen + en.Wiktionary stehen (via kaikki) "Duden: "stehen ... sich in aufrechter Körperhaltung befinden; aufgerichtet sein, mit seinem Körpergewicht auf den Füßen ruhen"; Wiktionary: to stand (to be upright), IPA /ˈʃteː.ən/" https://www.duden.de/rechtschreibung/stehen; IPA: Wiktionary IPA; Standard German row, same as de/de_at/de_ch (row's sit=sitzen from standard German)
    rue: ["стояти", "stoˈjatɪ"],  // И. Керча, Русско-русинский словарь (2012), archive.org RussianRusyn2012 (vol. 2), entry стоять ""стоять =стояти; быти; *-ять на своём =держати / тримати"" https://archive.org/details/RussianRusyn2012; IPA: Row orthography: и = ɪ, -ти infinitive as row's копати /koˈpatɪ; stress on я (penultimate), as row's infinitives in -ати
    ho: ["gini", "ɡini"],  // A Dictionary of Police Motu (SIL 1962) "(1) to stand: gini ... gini: to stand" https://archive.org/details/police-motu; IPA: orthography, g→ɡ as in row guba /ɡuba/
    xsr: ["ལང", "laŋ"],  // Tournadre et al. 2009 Sherpa dictionary "ལང། lang [v.vol.] to get up, to stand up" https://archive.org/details/sherpa-dictionary-first-edition-2009; IPA: romanization; bare verb stem like row ཟ za
    lzz: ["დოდგითუ", "dodɡitʰu"],  // İsmail Bucaklişi, Türkçe-Lazca-İngilizce Sözlük (Lazika 2015), page image checked "ayakta durmak dodgitu, dogutu; dodginu. → dodgitun." https://archive.org/details/turkuri-lazuri-inglisuri-nenapuna; IPA: Laz Latin alphabet maps 1:1 to Georgian script (t = თ aspirated; no caron on page)
    kfa: ["ನಿಂದ", "ninda"],  // Kaipudi Pustaka (Kodava-Kannada-English), Verbs p.137 "ನಿಂದ | ನಿಂತುಕೋ | Stand" https://archive.org/details/dli.language.0404; IPA: Kannada-script reading
    kwk: ["dłax̱wʼi", "dɮaχʷʔi"],  // FirstVoices Kwak̓wala dictionary "dłax̱w'i :: stand up, to; dłax̱w'ida's :: Stand up; dłax̱wała lax̱a ogiwe :: stand at the bow of the vessel" https://api.firstvoices.com/api/1.0/sites/kwakwala/search?q=stand; IPA: row orthography: dł=dɮ (cf. dłig̱a̱m /dɮiɢəm), x̱w=χʷ, '=ʔ
    niu: ["tū", "tuː"],  // POLLEX-Online, PAN *tuqu.1 'stand', Niue reflex from Sperlich (Sph) "Niue | Tuu | To stand | (Sph)" https://pollex.eva.mpg.de/entry/tuqu.1/; IPA: Pollex doubled vowel = long vowel; row writes long vowels with macron (fetū /fetuː)
    rap: ["tuʻu", "tuʔu"],  // POLLEX-Online, *tuqu.1, Easter Island reflex from Fuentes (Fts) "Easter Island | Tuʔu | Stand, arrive; mast, shaft. | (Fts)" https://pollex.eva.mpg.de/entry/tuqu.1/; IPA: source gives the glottal stop; row writes ʻ=ʔ (hetuʻu /hetuʔu)
    win: ["nąąžį́", "nãːˈʒĩ"],  // Helmbrecht & Lehmann 2006, Hocąk Learner's Dictionary "stand v.intr. nąąžį́. (1) ... physical somatic posture — They are standing in a row. 'Hakijere nąąžį́ hire.'" https://www.christianlehmann.eu/publ/ASSidUE21.pdf; IPA: row orthography (ž=ʒ, nasal vowels, accent as stress)
    rtm: ["fū", "fuː"],  // Howard, English–Rotuman Wordlist (Churchward-based) "stand, to — fu 1 / fū 1" https://rotuma.net/os/English-Rotuman_wordlist.pdf; IPA: row orthography (macron = long, cf. lā /laː)
    xqa: ["tur-", "tur"],  // Starostin, Tower of Babel / StarLing, Turkic etymology database (turcet), citing Kashgari (MK) "Proto-Turkic: *dur- Meaning: to stand ... Karakhanid: tur- (MK)"; IPA: Karakhanid form as printed; verb stem with hyphen as in the row (kör- see)
    cop: ["ⲱϩⲉ", "oːhe"],  // Coptic Dictionary Online (KELLIA/TLA), lemma C5640 "C5640 ⲱϩⲉ (V; S ⲱϩⲉ, ⲟϩⲉ, ⲁϩⲉ†; B ⲟϩⲓ†): 'stand, stay, wait' / 'stehen, verweilen, bleiben, warten'; etym. Egyptian ꜥḥꜥ"; IPA: regular Sahidic reading the row uses (ⲟⲩⲱⲙ /uoːm, ⲱⲛⲉ /oːne)
    egy_dem: ["ꜥḥꜥ", "oːhe"],  // Coptic Dictionary Online etymology block for C5640 ⲱϩⲉ, linking TLA Demotic lemma d1072 "demo_num d1072, demo_lemma ꜥḥꜥ, english 'to stand; to get ready to do (something)', german 'aufstehen' (Coptic reflex ⲱϩⲉ 'stand')"; IPA: the row gives Demotic words the pronunciation of their Coptic reflex (wnm /uoːm = ⲟⲩⲱⲙ); here ⲱϩⲉ /oːhe
    sukh: ["ยืน", "jɯːn"],  // ประชุมจารึกสยาม ภาคที่ 1, หลักที่ 1 (Ram Khamhaeng inscription), Thai Wikisource "มีพระอัฏฐารศอันหนึ่งลุกยืน ; ยังมีพระอัฏฐารศลุกขึ้นยืน"; IPA: the row's regular reading rule (ย /j, long ɯː as in มือ /mɯː), no tones
    pkar: ["*deg-", "deɡ"],  // Starostin, Tower of Babel, Kartvelian database (kartet); ЭСКЯ 70-71, EWK 104-105 "Proto-Kartvelian: *deg-/dg- ; English meaning: to stand, put ; Georgian: deg-, dg-" https://starlingdb.org/cgi-bin/response.cgi?root=config&morpho=0&basename=/data/kart/kartet&first=1&text_meaning=to%20stand; IPA: reconstruction; g → ɡ per row (*gul- → ɡul)
    it_dan: ["stare", "ˈstare"],  // Dante, Divina Commedia, Purgatorio V 14 (it.wikisource) "sta come torre ferma, che non crolla" https://it.wikisource.org/wiki/Divina_Commedia/Purgatorio/Canto_V; IPA: regular Tuscan orthography as used in the row (stella → ˈstella)
    pcm: ["stand", "stand"],  // The Holy Bible Nigerian Pidgin English (eBible pcm), Matthew 6:5; Revelation 3:20 (562 uses) "pipol wey dey pritend, wey like to dey stand pray inside sinagog" https://ebible.org/find/details.php?id=pcm; IPA: Row rule: English-spelled word read in Naijá, a = a (hand hand)
    hne: ["ठाढ़ होना", "ʈʰaːɽʱ ɦoːnaː"],  // Chhattisgarhi Bible (eBible hne), Matthew 6:5 (ठाढ़ 397 uses) "गली के चऊकमन म ठाढ़ होके पराथना करई, ओमन ला बने लगथे" https://ebible.org/find/details.php?id=hne; IPA: Regular Devanagari reading. Built like mai ठाढ़ होएब ʈʰaːɽʱ ɦoeb and hi खड़ा होना, with the row's -ना citation.
    syl: ["উবাইন", "ubain"],  // Sylheti Bible, Bengali script (eBible syl), Matthew 6:5; Genesis 13:14 (উবা- 243 uses) "মছিদো-মন্দিরো আর পথর মুখো উবাইয়া দোয়া করে; তুমি যে জাগাত উবাইছো" https://ebible.org/find/details.php?id=syl; IPA: The stem উবা- is attested. The citation form follows the row's -ইন verbs (ঘুমাইন ɡumain, খাইন xain).
    pmy: ["berdiri", "bɛrˈdiri"],  // Kluge, A grammar of Papuan Malay (2017), Table 3.17 "/ba–diri/ berdiri ‘stand’ 1 54 (ba- realization 1 token, ber- 54 tokens); 'The monovalent verb berdiri ‘stand’'" https://langsci-press.org/catalog/book/78; IPA: Kluge spells by what speakers say, and the ber- form is the usual one (54 of 55 tokens). Papuan Malay has no schwa, so e=/ɛ/ as in Kluge's [bɛ.ˈsɐr] besar. Penultimate stress follows the row's style (ˈmakan).
    kru: ["इज्ना", "idʒnaː"],  // Burrow & Emeneau, DEDR (DSAL), stand entry "Kur. ilnā (ilcas/ illas) to get up, rise to one's feet; ijnā (ijjas) to be stationary in an upright position, rise to one's feet, stand on end, stop, halt" https://dsal.uchicago.edu/cgi-bin/app/burrow_query.py?page=325; IPA: Transliteration j=/dʒ/. ijnā (to be standing) is chosen over ilnā (to get up).
    bbc: ["jongjong", "dʒoŋdʒoŋ"],  // Rosetta Project, Batak Toba Swadesh List (archive.org) "stand: ǰɔŋǰɔŋ" https://archive.org/download/rosettaproject_bbc_swadesh-1/bbc.txt; IPA: Source transcription ǰ=/dʒ/. Toba orthography j, ng as in the row (denggan /deŋɡan/). The source's ɔ is written o, following the row's o (bontar /bontar/).
    wa: ["stamper", "stɑ̃ːˈpe"],  // Wikisionaire walon (wa.wiktionary.org), entry 'stamper' "prononçaedje: stɑ̃ː.ˈpe ... (vsc) dimorer dressî sins bodjî" https://wa.wiktionary.org/wiki/stamper; IPA: Source IPA
    gcf: ["doubout", "dubut"],  // French Wiktionary 'doubout' (créole guadeloupéen) "'''doubout''' {{pron|du.but|gcf}} — Debout." https://fr.wiktionary.org/wiki/doubout; IPA: Source pronunciation. In the creole it works as a stative predicate ('i doubout' = he is standing).
    ctu: ["waʼtyäl", "waʔtʲɨl"],  // Aulie & Aulie, Diccionario ch'ol de Tumbalá (ILV, rev. Stairs), MDF file chol_to_sp.txt; also the printed 3rd ed. on archive.org (wa'tAl) "\lx wa'tyäl \cg vi \tl pararse \oi Jiñi aläl maxtyo añik mi imejlel tyi wa'tyäl. \to La criatura todavía no puede pararse." https://raw.githubusercontent.com/ianvcaldas/chol-dictionary/master/source_updated/chol_to_sp.txt; IPA: Row orthography: ' = ʔ (written ʼ, as in the row's jaʼ), ty = tʲ, ä = ɨ. It is an intransitive -äl form, like the row's buchtyäl 'sit' /ɓutʃtʲɨl/.
    kj: ["okufikama", "okufikama"],  // Peace Corps Namibia, 'Hai ti! – A Beginner's Guide to Oshikwanyama', classroom vocabulary and Grammar Corner 'Infinitives' "Sit down — Kala omutumba … Stand up — Fikama; (infinitives) To sleep — Okukofa; To eat — Okulya" https://fsi-languages.yojik.eu/languages/PeaceCorps/Kwanyama/haiti.pdf; IPA: Verb stem fikama with the infinitive prefix oku-, as the guide shows (Okulya) and as the row writes verbs (okulya /okuʎa/). Phonemic spelling read letter for letter. Kwanyama has one verb for 'stand' and 'stand up', which the word's definition allows.
    tcs: ["stan", "stan"],  // Shnukal (1988) Broken, PL C-107, dictionary (PDF p.220) "stan 2 v.i. [Eng. stand] to stand, bear, tolerate" https://openresearch-repository.anu.edu.au/items/da5314c4-58bd-4214-b6f9-ea027e3c0b68; IPA: regular Broken orthography (Shnukal p.12); row IPA = orthography
    ohu: ["állni", "aːlni"],  // Új magyar etimológiai szótár (ÚESz), entry áll¹ "áll¹ A: 13. sz. eleje/ allata [sz.] (KTSz.) ... 1372 u./ aluala (JókK. 14) J: 1. 13. sz. eleje/ 'egy helyben álldogál ... | stehen'" https://uesz.nytud.hu/files/uesz-A.pdf; IPA: Infinitive in -ni, the form the row uses for eat/drink (ènni, ìnni); ll before a consonant is pronounced short
    en_em: ["stand", "stand"],  // King James Bible 1611 (original spelling), Exodus 14:13, Open Bible Data KJB-1611 "And Moses saide vnto the people, Feare ye not, stand still, and see the saluation of the LORD" https://freely-given.org/OBD/KJB-1611/byC/EXO_C14.htm; IPA: Row-regular short a (hand /hand/, back /bak/)
    ave: ["𐬵𐬌𐬱𐬙𐬀", "hiʃta"],  // IE-CoR (Heggarty et al. 2023), lexibank/iecor CLDF forms.csv, Avestan: Younger, meaning 'stand' (form 128-158-1) "ave stand | hištaiti | phonemic hiʃtati | native 𐬵𐬌𐬀𐬌𐬙𐬌" https://raw.githubusercontent.com/lexibank/iecor/master/cldf/forms.csv; IPA: IE-CoR phonemic /hiʃtati/ with the 3sg ending -ti removed to give the present stem, as the row gives stems (give 𐬛𐬀𐬜𐬁 daðaː); script transliterated letter by letter (h-i-š-t-a)
    kho: ["𑀱𑁆𑀝𑀢𑁂", "ʂʈəðe"],  // IE-CoR (Heggarty et al. 2023), Khotanese, meaning 'stand', form 174-158-1 "ṣṭäte | phonemic ʂʈəðe | Stem ṣṭ-, past stāta-" https://iecor.clld.org/values/174-158-1; IPA: IE-CoR phonemic form; Brahmi conjunct ṣṭ with inherent vowel for ä, as the row writes pyūṣḍe 𑀧𑁆𑀬𑀽𑀱𑁆𑀟𑁂 pjuːʐɖe
  }
};
