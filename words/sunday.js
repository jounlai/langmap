/**
 * Sunday — the day after Saturday, and the map of who named the week.
 * 
 * PARTIAL WORD (🧪). A companion to monday. The planetary week gave Sunday,
 * Sonntag, zondag, 日曜日, रविवार and ថ្ងៃអាទិត្យ. The church renamed it the Lord's
 * day, domingo, dimanche, Κυριακή, and through Greek and Latin also Armenian
 * կիրակի, Georgian კვირა and Tagalog Linggo. Russian воскресенье is the
 * Resurrection; the other Slavic languages keep неделя, niedziela, 'no work'.
 * Turkish pazar and Hungarian vasárnap are the market day. Estonian pühapäev and
 * Latvian svētdiena are the holy day. The Jewish and Islamic week counts: Hebrew
 * יום ראשון, Arabic الأحد, Persian یکشنبه. Pacific and African mission languages
 * often took the sabbath word for it. Routes:
 *   sun           the sun's day
 *   lord          the Lord's day
 *   resurrection  the day of the Resurrection
 *   rest          the day without work
 *   market        the market day
 *   holy          the holy day
 *   sabbath       a sabbath word
 *   count         a number in the week
 *   other         anything else
 *   plain         a word with no recorded image
 */
WORDS.sunday = {
  partial: true,
  emoji: "🗓️",
  label: {
    en: "Sunday",
    ja: "日曜日",
    ko: "일요일",
    zh: "星期日",
    yue: "星期日",
    vi: "Chủ nhật",
    th: "วันอาทิตย์",
    id: "Minggu",
    hi: "रविवार",
    de: "Sonntag",
    fr: "Dimanche",
    it: "Domenica",
    es: "Domingo",
    es_eu: "Domingo",
    es_mx: "Domingo",
    pt: "Domingo",
    pt_eu: "Domingo",
    pt_br: "Domingo",
    ru: "Воскресенье",
    uk: "Неділя",
    ar: "الأحد",
    he: "יום ראשון",
    sw: "Jumapili",
  },
  definition: {
    en: "Sunday — the day after Saturday. Its names show who shaped the week: the sun in Sonntag and 日曜日, the Lord in domingo and Κυριακή, the Resurrection in Russian, the market in Turkish, a plain number in Hebrew and Arabic.",
    ja: "日曜日 — 土曜日の次の日。名前を見ると週を形づくった力が分かる。Sonntag や日曜日は太陽、domingo や Κυριακή は主、ロシア語は復活、トルコ語は市場、ヘブライ語とアラビア語は単なる数。",
    ko: "일요일 — 토요일 다음 날. 이름을 보면 한 주를 만든 힘이 보인다. Sonntag와 일요일은 해, domingo와 Κυριακή는 주님, 러시아어는 부활, 튀르키예어는 시장, 히브리어와 아랍어는 그저 숫자다.",
    zh: "星期日——星期六之后的一天。它的名字显示了谁塑造了一周：Sonntag 和日曜日是太阳，domingo 和 Κυριακή 是主，俄语是复活，土耳其语是集市，希伯来语和阿拉伯语只是数字。",
    yue: "星期日——星期六之後嗰日。佢嘅名顯示咗邊個塑造咗一個星期：Sonntag 同日曜日係太陽，domingo 同 Κυριακή 係主，俄文係復活，土耳其文係墟市，希伯來文同阿拉伯文就淨係數字。",
    vi: "Chủ nhật — ngày sau thứ Bảy. Tên gọi cho thấy ai đã định hình tuần lễ: mặt trời trong Sonntag và 日曜日, Đức Chúa trong domingo và Κυριακή, sự Phục sinh trong tiếng Nga, phiên chợ trong tiếng Thổ Nhĩ Kỳ, và chỉ một con số trong tiếng Do Thái và tiếng Ả Rập.",
    th: "วันอาทิตย์ — วันถัดจากวันเสาร์ ชื่อของมันบอกว่าใครกำหนดสัปดาห์ ดวงอาทิตย์ใน Sonntag และ 日曜日 องค์พระผู้เป็นเจ้าใน domingo และ Κυριακή การคืนพระชนม์ในภาษารัสเซีย ตลาดในภาษาตุรกี และเป็นเพียงตัวเลขในภาษาฮีบรูกับอาหรับ",
    id: "Minggu — hari sesudah Sabtu. Namanya menunjukkan siapa yang membentuk pekan: matahari dalam Sonntag dan 日曜日, Tuhan dalam domingo dan Κυριακή, Kebangkitan dalam bahasa Rusia, pasar dalam bahasa Turki, dan sekadar angka dalam bahasa Ibrani dan Arab.",
    hi: "रविवार — शनिवार के बाद का दिन। इसके नाम बताते हैं कि सप्ताह को किसने गढ़ा: Sonntag और 日曜日 में सूर्य, domingo और Κυριακή में प्रभु, रूसी में पुनरुत्थान, तुर्की में बाज़ार, और हिब्रू व अरबी में केवल एक संख्या।",
    de: "Sonntag — der Tag nach dem Samstag. Seine Namen zeigen, wer die Woche geprägt hat: die Sonne in Sonntag und 日曜日, der Herr in domingo und Κυριακή, die Auferstehung im Russischen, der Markt im Türkischen, eine bloße Zahl im Hebräischen und Arabischen.",
    fr: "Dimanche — le jour après le samedi. Ses noms montrent qui a façonné la semaine : le soleil dans Sonntag et 日曜日, le Seigneur dans domingo et Κυριακή, la Résurrection en russe, le marché en turc, un simple numéro en hébreu et en arabe.",
    it: "Domenica — il giorno dopo il sabato. I suoi nomi mostrano chi ha dato forma alla settimana: il sole in Sonntag e 日曜日, il Signore in domingo e Κυριακή, la Risurrezione in russo, il mercato in turco, un semplice numero in ebraico e in arabo.",
    es: "Domingo — el día después del sábado. Sus nombres muestran quién dio forma a la semana: el sol en Sonntag y 日曜日, el Señor en domingo y Κυριακή, la Resurrección en ruso, el mercado en turco y un simple número en hebreo y árabe.",
    es_eu: "Domingo — el día después del sábado. Sus nombres muestran quién dio forma a la semana: el sol en Sonntag y 日曜日, el Señor en domingo y Κυριακή, la Resurrección en ruso, el mercado en turco y un simple número en hebreo y árabe.",
    es_mx: "Domingo — el día después del sábado. Sus nombres muestran quién dio forma a la semana: el sol en Sonntag y 日曜日, el Señor en domingo y Κυριακή, la Resurrección en ruso, el mercado en turco y un simple número en hebreo y árabe.",
    pt: "Domingo — o dia depois do sábado. Os seus nomes mostram quem moldou a semana: o sol em Sonntag e 日曜日, o Senhor em domingo e Κυριακή, a Ressurreição em russo, o mercado em turco e um simples número em hebraico e árabe.",
    pt_eu: "Domingo — o dia depois do sábado. Os seus nomes mostram quem moldou a semana: o sol em Sonntag e 日曜日, o Senhor em domingo e Κυριακή, a Ressurreição em russo, o mercado em turco e um simples número em hebraico e árabe.",
    pt_br: "Domingo — o dia depois do sábado. Os seus nomes mostram quem moldou a semana: o sol em Sonntag e 日曜日, o Senhor em domingo e Κυριακή, a Ressurreição em russo, o mercado em turco e um simples número em hebraico e árabe.",
    ru: "Воскресенье — день после субботы. Его названия показывают, кто создавал неделю: солнце в Sonntag и 日曜日, Господь в domingo и Κυριακή, Воскресение в русском, базар в турецком, просто число в иврите и арабском.",
    uk: "Неділя — день після суботи. Її назви показують, хто створював тиждень: сонце в Sonntag і 日曜日, Господь у domingo і Κυριακή, Воскресіння в російській, базар у турецькій, просто число в івриті й арабській.",
    ar: "الأحد — اليوم الذي يلي السبت. تكشف أسماؤه عمّن صاغ الأسبوع: الشمس في Sonntag و日曜日، والربّ في domingo وΚυριακή، وقيامة المسيح في الروسية، والسوق في التركية، ومجرد عدد في العبرية والعربية.",
    he: "יום ראשון — היום שאחרי שבת. שמותיו מגלים מי עיצב את השבוע: השמש ב-Sonntag וב-日曜日, האדון ב-domingo וב-Κυριακή, התחייה ברוסית, השוק בטורקית, ומספר פשוט בעברית ובערבית.",
    sw: "Jumapili — siku inayofuata Jumamosi. Majina yake yanaonyesha nani aliyeiunda wiki: jua katika Sonntag na 日曜日, Bwana katika domingo na Κυριακή, Ufufuo katika Kirusi, soko katika Kituruki, na namba tu katika Kiebrania na Kiarabu.",
  },
  family: {
    atj: "unknown",
    ab: "plain",
    af: "sun",
    ak: "plain",
    sq: "sun",
    am: "count",
    ar: "count",
    hy: "lord",
    ast: "lord",
    av: "plain",
    az: "market",
    ban: "sun",
    ba: "count",
    eu: "plain",
    be: "rest",
    bn: "sun",
    bho: "sun",
    br: "sun",
    bg: "rest",
    ca: "lord",
    ceb: "lord",
    tzm: "other",
    ce: "lord",
    ny: "sabbath",
    kw: "sun",
    co: "lord",
    crh: "market",
    cs: "rest",
    da: "sun",
    dv: "sun",
    nl: "sun",
    egl: "lord",
    eo: "lord",
    et: "holy",
    ee: "plain",
    fo: "sun",
    fj: "holy",
    fi: "sun",
    fr: "lord",
    fur: "lord",
    gl: "lord",
    ka: "lord",
    de: "sun",
    el: "lord",
    kl: "sabbath",
    gcr: "lord",
    gu: "sun",
    ht: "lord",
    ha: "count",
    haw: "other",
    he: "count",
    hi: "sun",
    hu: "market",
    is: "sun",
    io: "sun",
    id: "lord",
    inh: "lord",
    ia: "lord",
    ga: "lord",
    it: "lord",
    ja: "sun",
    jv: "lord",
    xal: "sun",
    kn: "sun",
    kpj: "lord",
    krl: "holy",
    ks: "sun",
    csb: "rest",
    kk: "count",
    km: "sun",
    kg: "plain",
    ko: "sun",
    ky: "count",
    lad: "count",
    lo: "sun",
    la: "sun",
    lv: "holy",
    lez: "market",
    lij: "lord",
    ln: "other",
    lt: "count",
    liv: "holy",
    lmo: "lord",
    lg: "sun",
    lb: "sun",
    mk: "rest",
    mak: "count",
    ml: "sun",
    mt: "count",
    gv: "lord",
    mi: "holy",
    mr: "sun",
    mfe: "lord",
    nv: "lord",
    nap: "lord",
    ne: "sun",
    niu: "holy",
    oc: "lord",
    or: "sun",
    ang: "sun",
    non: "sun",
    pap: "lord",
    ps: "sun",
    pdc: "sun",
    pcd: "lord",
    pms: "lord",
    pl: "rest",
    pt: "lord",
    pa: "sun",
    qu: "sun",
    rcf: "lord",
    rom: "lord",
    ro: "lord",
    rm: "lord",
    ru: "resurrection",
    sm: "holy",
    sa: "sun",
    sc: "lord",
    sco: "sun",
    gd: "lord",
    crs: "lord",
    scn: "lord",
    szl: "rest",
    sd: "sun",
    si: "sun",
    sk: "rest",
    sl: "rest",
    so: "count",
    st: "sun",
    es: "lord",
    srn: "sun",
    sw: "count",
    sv: "sun",
    tab: "market",
    tl: "lord",
    ty: "sabbath",
    tg: "count",
    ta: "sun",
    tt: "count",
    tsg: "count",
    te: "sun",
    tet: "lord",
    th: "sun",
    ti: "plain",
    tkl: "plain",
    to: "sabbath",
    tn: "other",
    tum: "sabbath",
    tr: "market",
    tk: "count",
    udm: "other",
    uk: "rest",
    ur: "sun",
    ug: "count",
    uz: "count",
    vec: "lord",
    vi: "lord",
    vo: "sun",
    vro: "holy",
    wa: "lord",
    cy: "sun",
    wo: "plain",
    sah: "resurrection",
    yi: "sun",
    zza: "market",
    zu: "sun",
    fkv: "sun",
    olo: "holy",
    vep: "holy",
    sma: "plain",
    smj: "plain",
    se: "sun",
    smn: "plain",
    sms: "plain",
    sjd: "plain",
    mrj: "other",
    mhr: "other",
    mdf: "plain",
    koi: "plain",
    kpv: "resurrection",
    kca: "plain",
    ku: "count",
    hy_grab: "lord",
    hyw: "lord",
    aln: "sun",
    hr: "rest",
    nn: "sun",
    no: "sun",
    de_lu: "sun",
    de_lut: "sun",
    de_at: "sun",
    de_ch: "sun",
    nl_be: "sun",
    en_aave: "sun",
    en_au: "sun",
    en_sco: "sun",
    en_nz: "sun",
    en_south: "sun",
    en_ke: "sun",
    en: "sun",
    en_em: "sun",
    en_us: "sun",
    en_za: "sun",
    en_est: "sun",
    en_ie: "sun",
    en_ph: "sun",
    en_sg: "sun",
    en_ng2: "sun",
    en_app: "sun",
    en_ng: "sun",
    en_my: "sun",
    en_jam: "sun",
    en_in: "sun",
    en_wc: "sun",
    en_yk: "sun",
    en_manc: "sun",
    en_ca: "sun",
    en_wls: "sun",
    fr_ht: "lord",
    fr_lu: "lord",
    fr_class: "lord",
    fr_sn: "lord",
    fr_qc: "lord",
    fr_ch: "lord",
    fr_af: "lord",
    fr_ci: "lord",
    fr_be: "lord",
    fr_cm: "lord",
    es_gt: "lord",
    es_py: "lord",
    es_co: "lord",
    es_ar: "lord",
    es_ve: "lord",
    es_ec: "lord",
    es_cr: "lord",
    es_do: "lord",
    es_pr: "lord",
    es_cu: "lord",
    es_ni: "lord",
    es_sgl: "lord",
    es_pa: "lord",
    es_cl: "lord",
    es_sv: "lord",
    es_hn: "lord",
    es_mx: "lord",
    es_uy: "lord",
    es_pe: "lord",
    es_bo: "lord",
    es_an: "lord",
    pt_ao: "lord",
    pt_cv: "lord",
    pt_mo: "lord",
    pt_br: "lord",
    pt_mz: "lord",
    it_dan: "lord",
    mn: "sun",
    bxr: "resurrection",
    ykg: "plain",
    ckt: "plain",
    bsk: "sun",
    ady: "lord",
    ddo: "plain",
    lbe: "plain",
    dar: "plain",
    zh: "other",
    bdk: "market",
    rut: "market",
    kjj: "market",
    osp: "lord",
    gmh: "plain",
    rmy: "lord",
    crt: "plain",
    cag: "plain",
    kr: "plain",
    dsb: "rest",
    mg: "count",
    tzo: "lord",
    ote: "lord",
    otq: "lord",
    srm: "sun",
    jup: "plain",
    fa: "count",
    prs: "count",
    en_ck: "sun",
    en_scouse: "sun",
    en_geordie: "sun",
    en_brum: "sun",
    aii: "count",
    got: "sabbath",
    oj: "other",
    esu: "other",
    sva: "sun",
    orv: "rest",
    cic: "holy",
    ms: "count",
    lus: "lord",
    acw: "count",
    xmf: "sun",
    syc: "count",
    sn: "sun",
    bar: "sun",
    bo: "sun",
    nrf: "lord",
    chr: "plain",
    cu: "rest",
    fy: "sun",
    hsb: "rest",
    lkt: "holy",
    as: "other",
    lld: "lord",
    bbl: "lord",
    lzz: "sun",
    tpi: "sun",
    bjn: "count",
    yue: "other",
    pdt: "sun",
    xh: "plain",
    mwl: "lord",
    my: "sun",
    wal: "plain",
    om: "plain",
    cv: "other",
    chk: "holy",
    xag: "count",
    os: "lord",
    kum: "plain",
    yue_dg: "other",
    yue_nn: "other",
    yue_ts: "other",
    yue_zs: "other",
    jam: "sun",
    kbd: "lord",
    mdh: "count",
    mh: "sabbath",
    new: "sun",
    osx: "sun",
    sga: "lord",
    wym: "sun",
    ckv: "other",
    cbk: "lord",
    ota: "market",
    mwr: "sun",
    an: "lord",
    afb: "count",
    rmf: "count",
    aa: "count",
    sip: "sun",
    mrw: "count",
    bm: "plain",
    awa: "sun",
    fro: "lord",
    goh: "sun",
    kea: "lord",
    stq: "sun",
    nds: "sun",
    ami: "sun",
    grt: "unknown",
    nso: "sun",
    fax: "lord",
    min: "count",
    su: "count",
    uby: "plain",
    vot: "holy",
    mni: "plain",
    yo: "other",
    moh: "unknown",
    hif: "sun",
    kok: "sun",
    tao: "sun",
    ace: "count",
    rif: "count",
    pot: "other",
    ilo: "lord",
    tly: "rest",
    ch: "lord",
    mus: "holy",
    sat: "sun",
    slr: "count",
    cho: "sun",
    shi: "count",
    yrl: "rest",
    gor: "count",
    pam: "lord",
    enm: "sun",
    lep: "other",
    kmb: "lord",
    li: "sun",
    hil: "lord",
    pwo: "sun",
    shn: "sun",
    ca_va: "lord",
    ja_osa: "sun",
    ja_aom: "sun",
    ja_hak: "sun",
    ja_kyo: "sun",
    ja_hir: "sun",
    ko_kp: "sun",
    ko_bus: "sun",
    ko_yb: "sun",
    ko_hg: "sun",
    ko_jl: "sun",
    lij_t: "lord",
    sr: "rest",
    bs: "rest",
    ja_kg: "sun",
    ja_sd: "sun",
    vi_c: "lord",
    vi_s: "lord",
    ar_lev: "count",
    ar_lb: "count",
    ar_jo: "count",
    ar_ps: "count",
    ar_sy: "count",
    el_koi: "lord",
    la_late: "lord",
    arc: "count",
    mn_cn: "other",
    cdo: "other",
    hmn: "sun",
    khb: "sun",
    kmc: "other",
    kxm: "sun",
    lic: "other",
    mlm: "other",
    mmd: "other",
    prk: "holy",
    wbm: "holy",
    za: "other",
    agt: "lord",
    bew: "lord",
    bik: "lord",
    dtp: "other",
    ivv: "lord",
    mad: "count",
    mui: "lord",
    pag: "other",
    ssf: "rest",
    trv: "rest",
    tsu: "sun",
    war: "lord",
    bgq: "sun",
    dty: "sun",
    nmf: "plain",
    el_kath: "lord",
    kxv: "sun",
    mnw: "sun",
    tcy: "sun",
    unr: "sun",
    ar_qur: "count",
    cop: "lord",
    gez: "count",
    he_mis: "count",
    myz: "count",
    fa_clas: "count",
    sog: "sun",
    evn: "resurrection",
    gld: "resurrection",
    itl: "resurrection",
    ket: "plain",
    mns: "other",
    sel: "resurrection",
    tyv: "other",
    h_tagalog: "lord",
    obr: "sun",
    sa_edu: "sun",
    xct: "sun",
    xct_litpr: "sun",
    abq: "plain",
    ani: "plain",
    aqc: "plain",
    doi: "sun",
    kaa: "count",
    khv: "market",
    khw: "count",
    krc: "holy",
    myv: "rest",
    pnb: "sun",
    yrk: "resurrection",
    cmg: "sun",
    vi_nom: "lord",
    ckb: "count",
    kry: "market",
    tig: "sabbath",
    udi: "market",
    ofs: "sun",
    pmh: "sun",
    gha: "count",
    kab: "count",
    mey: "count",
    siz: "count",
    snk: "count",
    mga: "lord",
    ohu: "market",
    dag: "count",
    izz: "sun",
    kpe: "sun",
    maw: "count",
    tem: "count",
    nci: "lord",
    onw: "lord",
    tpn: "rest",
    kde: "count",
    luo: "count",
    rw: "plain",
    sg: "other",
    xed: "lord",
    her: "sun",
    kqn: "other",
    loz: "sun",
    naq: "sun",
    nbl: "sun",
    nd: "sun",
    ndc: "lord",
    seh: "lord",
    ssw: "sun",
    swb: "count",
    toi: "sun",
    ts: "sun",
    umb: "lord",
    ve: "sun",
    aae: "sun",
    fra_jer: "lord",
    frr: "sun",
    acf: "lord",
    djk: "sun",
    fit: "holy",
    ie: "sun",
    prg: "rest",
    agu: "lord",
    bzj: "sun",
    kek: "lord",
    mix: "lord",
    nhe: "lord",
    nhw: "lord",
    nhx: "lord",
    poh: "lord",
    yua: "lord",
    zap: "lord",
    abe: "sun",
    arp: "holy",
    chy: "holy",
    ess: "resurrection",
    hai: "rest",
    tlh: "count",
    tsi: "other",
    acu: "lord",
    agr: "lord",
    arn: "lord",
    bor: "lord",
    car: "sun",
    cni: "lord",
    mzh: "lord",
    pbb: "other",
    rap: "plain",
    rar: "sabbath",
    ter: "lord",
    tob: "lord",
    trn: "lord",
    tue: "rest",
    xav: "lord",
    bi: "sun",
    bzh: "sun",
    mpj: "sun",
    pcm: "sun",
    pis: "sun",
    piu: "sun",
    pmy: "lord",
    sus: "sun",
    syl: "sun",
    tcs: "sun",
    toj: "lord",
    woe: "sun",
    ar_gulf: "count",
    ar_ma: "count",
    enq: "sun",
    nch: "lord",
    djr: "sun",
    mam: "lord",
    mcf: "lord",
    mxv: "lord",
    rup: "lord",
    shp: "lord",
    toc: "lord",
    ar_eg: "count",
    mbc: "lord",
    huz: "plain",
    gn: "count",
    dje: "count",
    sid: "sabbath",
    kmu: "sun",
    agx: "count",
    win: "other",
    pt_gw: "lord",
    rue: "rest",
    sgs: "rest",
    cro: "rest",
    nez: "other",
    iba: "lord",
    swi: "other",
    ach: "sabbath",
    ar_tn: "count",
    lua: "lord",
    lun: "other",
    zne: "plain",
    bej: "count",
    mnc: "sun",
    ssy: "sabbath",
    cjy: "other",
    cnp: "other",
    cpx: "other",
    dng: "other",
    gan: "other",
    hak_cn: "other",
    hsn: "other",
    mnp: "other",
    nan: "other",
    nan_ph: "other",
    nan_xm: "other",
    nan_zz: "other",
    wuu: "other",
    zh_tw: "other",
    ada: "plain",
    aja: "plain",
    alt: "resurrection",
    bbc: "lord",
    bci: "plain",
    bem: "other",
    bum: "sun",
    cab: "lord",
    cak: "lord",
    dyu: "lord",
    gaa: "plain",
    gcf: "lord",
    gil: "sabbath",
    ig: "sun",
    kam: "other",
    ki: "other",
    kj: "sun",
    kri: "sun",
    lue: "sun",
    mos: "count",
    ng: "sun",
    ngu: "lord",
    nia: "lord",
    nyn: "sun",
    nzi: "plain",
    pon: "holy",
    quy: "lord",
    quz: "lord",
    rn: "lord",
    tiv: "count",
    tll: "lord",
    tsz: "lord",
    ttj: "sun",
    tvl: "holy",
    tzh: "lord",
    wls: "holy",
    ja_heian: "sun",
    cgg: "sun",
    nyo: "sun",
    yao: "other",
    ar_sd: "count",
    cjy_xz: "other",
    hak_hl: "other",
    hak_tw: "other",
    nan_hai: "other",
    nan_qz: "other",
    wuu_hz: "other",
    wuu_jh: "other",
    wuu_nb: "other",
    wuu_sz: "other",
    zh_cd: "other",
    zh_db: "other",
    zh_hf: "other",
    zh_jiao: "other",
    zh_jn: "other",
    zh_km: "other",
    zh_lz: "other",
    zh_nj: "other",
    zh_tj: "other",
    zh_wh: "other",
    zh_xa: "other",
    ko_em: "sun",
    ctu: "lord",
    ja_kanbun: "sun",
    kos: "sun",
    zh_wenyan_edu: "sun",
    cuk: "lord",
    fud: "holy",
    hns: "sun",
    jiv: "lord",
    pau: "sun",
    plg: "lord",
    tar: "lord",
    hwc: "sun",
    ium: "other",
    ltg: "holy",
    kha: "lord",
    bsq: "sun",
    men: "count",
    mhy: "lord",
    sas: "count",
    tay: "rest",
    anp: "sun",
    brx: "sun",
    cnh: "other",
    hoc: "sun",
    njo: "other",
    cr: "other",
    gag: "market",
    tdd: "sun",
    guz: "other",
    akl: "lord",
    krj: "lord",
    jra: "count",
    rad: "other",
    rsk: "rest",
    izh: "holy",
    gwc: "count",
    shu: "count",
    btx: "lord",
    mqy: "lord",
    enf: "count",
    ain: "sun",
    tkr: "plain",
    ale: "resurrection",
    hay: "plain",
    fia: "plain",
    mfa: "count",
    vmf: "sun",
    psi: "count",
    agq: "unknown",
    aiw: "unknown",
    khq: "count",
    mkz: "lord",
    squ: "plain",
    alq: "unknown",
    kqz: "lord",
    zh_sc: "other",
    jbo: "count",
    vi_han: "lord",
    com: "holy",
    kbp: "plain",
    ff: "plain",
    vls: "sun",
    shy: "plain",
    dzg: "count",
    din: "plain",
    ksh: "sun",
    crk: "other",
    el_grc: "lord",
    urh: "plain",
    bnn: "rest",
    pwn: "plain",
    aau: "sun",
    osa: "holy",
    crx: "lord",
    koy: "plain",
    mic: "plain",
    dak: "holy",
    ses: "count",
    pqm: "sun",
    th_isan: "sun",
    ar_iq: "count",
    ext: "lord",
    frp: "plain",
    kjh: "plain",
    iu: "plain",
    mai: "sun",
    ho: "plain",
    wbp: "plain",
  },
  routes: {
    sun: {"color":"#eab308","emoji":"☀️","en":"the sun's day","ja":"太陽の日","ko":"해의 날","zh":"太阳之日","yue":"太陽嘅日","vi":"ngày mặt trời","th":"วันของดวงอาทิตย์","id":"hari matahari","hi":"सूर्य का दिन","de":"Tag der Sonne","fr":"jour du soleil","it":"giorno del sole","es":"día del sol","pt":"dia do sol","ru":"день солнца","uk":"день сонця","ar":"يوم الشمس","he":"יום השמש","sw":"siku ya jua"},
    lord: {"color":"#2563eb","emoji":"⛪","en":"the Lord's day","ja":"主の日","ko":"주님의 날","zh":"主日","yue":"主日","vi":"ngày của Chúa","th":"วันขององค์พระผู้เป็นเจ้า","id":"hari Tuhan","hi":"प्रभु का दिन","de":"Tag des Herrn","fr":"jour du Seigneur","it":"giorno del Signore","es":"día del Señor","pt":"dia do Senhor","ru":"день Господень","uk":"день Господній","ar":"يوم الربّ","he":"יום האדון","sw":"siku ya Bwana"},
    resurrection: {"color":"#db2777","emoji":"✝️","en":"the day of the Resurrection","ja":"復活の日","ko":"부활의 날","zh":"复活之日","yue":"復活之日","vi":"ngày Phục sinh","th":"วันคืนพระชนม์","id":"hari Kebangkitan","hi":"पुनरुत्थान का दिन","de":"Tag der Auferstehung","fr":"jour de la Résurrection","it":"giorno della Risurrezione","es":"día de la Resurrección","pt":"dia da Ressurreição","ru":"день Воскресения","uk":"день Воскресіння","ar":"يوم قيامة المسيح","he":"יום התחייה","sw":"siku ya Ufufuo"},
    rest: {"color":"#16a34a","emoji":"🛌","en":"the day without work","ja":"働かない日","ko":"일하지 않는 날","zh":"不工作的日子","yue":"唔使做嘢嘅日","vi":"ngày không làm việc","th":"วันไม่ทำงาน","id":"hari tanpa kerja","hi":"बिना काम का दिन","de":"Tag ohne Arbeit","fr":"jour sans travail","it":"giorno senza lavoro","es":"día sin trabajo","pt":"dia sem trabalho","ru":"день без работы","uk":"день без роботи","ar":"يوم بلا عمل","he":"יום בלי עבודה","sw":"siku isiyo ya kazi"},
    market: {"color":"#ea580c","emoji":"🏪","en":"the market day","ja":"市の日","ko":"장날","zh":"集市日","yue":"墟日","vi":"ngày họp chợ","th":"วันตลาด","id":"hari pasar","hi":"बाज़ार का दिन","de":"Markttag","fr":"jour de marché","it":"giorno di mercato","es":"día de mercado","pt":"dia de mercado","ru":"базарный день","uk":"базарний день","ar":"يوم السوق","he":"יום השוק","sw":"siku ya soko"},
    holy: {"color":"#0891b2","emoji":"🕯️","en":"the holy day","ja":"聖なる日","ko":"거룩한 날","zh":"圣日","yue":"聖日","vi":"ngày thánh","th":"วันศักดิ์สิทธิ์","id":"hari suci","hi":"पवित्र दिन","de":"heiliger Tag","fr":"jour saint","it":"giorno santo","es":"día santo","pt":"dia santo","ru":"святой день","uk":"святий день","ar":"اليوم المقدّس","he":"יום קדוש","sw":"siku takatifu"},
    sabbath: {"color":"#7c3aed","emoji":"🕎","en":"a sabbath word","ja":"安息日を指す語","ko":"안식일을 뜻하는 말","zh":"安息日一词","yue":"安息日呢個詞","vi":"từ chỉ ngày sa-bát","th":"คำว่าวันสะบาโต","id":"kata sabat","hi":"सब्त का शब्द","de":"ein Wort für Sabbat","fr":"un mot pour le sabbat","it":"una parola per lo shabbat","es":"una palabra para el sabbat","pt":"uma palavra para o shabat","ru":"слово «шаббат»","uk":"слово «шабат»","ar":"كلمة السبت","he":"מילה לשבת","sw":"neno la sabato"},
    count: {"color":"#0d9488","emoji":"🔢","en":"a number in the week","ja":"週の何日目か","ko":"한 주의 몇째 날","zh":"一周中的序号","yue":"一個星期入面嘅序號","vi":"một số thứ tự trong tuần","th":"ลำดับในสัปดาห์","id":"nomor hari dalam pekan","hi":"सप्ताह में दिन की संख्या","de":"die Nummer des Tages in der Woche","fr":"le numéro du jour dans la semaine","it":"il numero del giorno nella settimana","es":"el número del día en la semana","pt":"o número do dia na semana","ru":"номер дня в неделе","uk":"номер дня в тижні","ar":"رقم اليوم في الأسبوع","he":"מספר היום בשבוע","sw":"namba ya siku katika wiki"},
    other: {"color":"#6b7280","emoji":"✨","en":"another name","ja":"ほかの名","ko":"다른 이름","zh":"其他名称","yue":"其他名","vi":"tên khác","th":"ชื่ออื่น","id":"nama lain","hi":"कोई और नाम","de":"ein anderer Name","fr":"un autre nom","it":"un altro nome","es":"otro nombre","pt":"outro nome","ru":"другое название","uk":"інша назва","ar":"اسم آخر","he":"שם אחר","sw":"jina jingine"},
    plain: {"color":"#94a3b8","emoji":"📅","en":"a word of its own","ja":"固有の語","ko":"고유어","zh":"自有的词","yue":"自有嘅詞","vi":"từ riêng","th":"คำเฉพาะของภาษา","id":"kata tersendiri","hi":"अपना अलग शब्द","de":"ein eigenes Wort","fr":"un mot propre","it":"una parola propria","es":"una palabra propia","pt":"uma palavra própria","ru":"собственное слово","uk":"власне слово","ar":"كلمة خاصة","he":"מילה משלה","sw":"neno lake lenyewe"},
    unknown: {"color":"#b45309","emoji":"❓","en":"not yet determined · needs a source","ja":"未判定 · 出典待ち","ko":"미판정 · 출처 필요","zh":"尚未判定 · 待查证","yue":"重未判定 · 等考證","vi":"chưa xác định · cần nguồn","th":"ยังไม่ระบุ · รอแหล่งอ้างอิง","id":"belum ditentukan · perlu sumber","hi":"अनिर्धारित · स्रोत चाहिए","de":"noch offen · Beleg fehlt","fr":"non déterminé · source manquante","it":"non determinato · manca la fonte","es":"sin determinar · falta la fuente","pt":"por determinar · falta a fonte","ru":"не определено · нужен источник","uk":"не визначено · потрібне джерело","ar":"لم يُحدَّد بعد · بحاجة إلى مصدر","he":"טרם נקבע · דרוש מקור","sw":"haijabainishwa · chanzo kinahitajika"},
  },
  data: {
    atj: ["manactakaniwon", "manaʃtakaniwon"],  // Omniglot, days of the week.
    ab: ["амҽыша", "amʈʂʰɨʂa"],
    af: ["Sondag", "ˈsɔndaχ"],
    ak: ["Kwasiada", "kwasiada"],
    sq: ["e diel", "ɛˈdjɛl"],  // From diell 'sun'.
    am: ["እሑድ", "ʔɨhud"],
    ar: ["يوم الأحد", "jawm alʔaħad"],  // Literally 'the one', the first day.
    hy: ["կիրակի", "kiɾɑˈki"],
    ast: ["domingu", "doˈminɣu"],
    av: ["гьатӏан", "hatʼan"],  // Page ties it to a word for 'law, prayer', not a count.
    az: ["bazar", "bɑˈzɑɾ"],
    ban: ["redité", "rədite"],
    ba: ["йәкшәмбе", "jækˈʃæmbe"],
    eu: ["igande", "iɡande"],
    be: ["нядзеля", "nʲaˈdzʲɛlʲa"],
    bn: ["রবিবার", "robibaɾ"],
    bho: ["एतवार", "eːtʋaːr"],
    br: ["Sul", "syl"],
    bg: ["неделя", "nɛˈdɛlʲɐ"],
    ca: ["diumenge", "diwˈmeɲʒə"],
    ceb: ["Dominggo", "doˈmiŋɡo"],
    tzm: ["ⴰⵛⴻⵔ", "aʃr"],
    ce: ["кӏиранде", "kʼirande"],
    ny: ["Lasabata", "lasaˈbata"],
    kw: ["Sul", "syːl"],
    co: ["dumenica", "duˈmɛniɡa"],
    crh: ["bazar", "bazar"],
    cs: ["neděle", "ˈnɛɟɛlɛ"],
    da: ["søndag", "ˈsœnda"],
    dv: ["އާދިއްތަ", "aːdiʔta"],
    nl: ["zondag", "ˈzɔnˌdɑx"],
    egl: ["dmanndga", "ˈdmandɡa"],
    eo: ["dimanĉo", "diˈmantʃo"],
    et: ["pühapäev", "ˈpyhɑˌpæev"],  // Literally 'holy day'.
    ee: ["Kɔsiɖagbe", "kɔsiɖaɡbe"],
    fo: ["sunnudagur", "ˈsʊnːʊˌtɛaːvʊɹ"],
    fj: ["Siga Tabu", "siŋa tambu"],
    fi: ["sunnuntai", "ˈsunːuntɑi"],
    fr: ["dimanche", "dimɑ̃ʃ"],
    fur: ["domenie", "doˈmeːnie"],
    gl: ["domingo", "doˈmiŋɡo"],
    ka: ["კვირადღე", "kʼviɾadɣe"],
    de: ["Sonntag", "ˈzɔntaːk"],
    el: ["Κυριακή", "ciɾʝaˈci"],  // From κύριος 'lord'.
    kl: ["sapaat", "sapaːt"],
    gcr: ["dimanch", "dimãʃ"],
    gu: ["રવિવાર", "ˈɾəʋiʋaːɾ"],
    ht: ["dimanch", "dimãʃ"],
    ha: ["Lahadi", "láhàdì"],
    haw: ["Lāpule", "laːpule"],
    he: ["יום ראשון", "jom ʁiʃon"],  // Literally 'first day'.
    hi: ["रविवार", "ɾəʋɪʋaːɾ"],
    hu: ["vasárnap", "ˈvɒʃaːrnɒp"],  // Literally 'market day'.
    is: ["sunnudagur", "ˈsʏnːʏˌtaːɣʏr"],
    io: ["sundio", "ˈsundio"],
    id: ["Minggu", "ˈmiŋɡu"],  // From Portuguese domingo.
    inh: ["кӏиранди", "kʼirandi"],
    ia: ["dominica", "doˈminika"],
    ga: ["Domhnach", "ˈd̪ˠəun̪ˠəx"],
    it: ["domenica", "doˈmenika"],
    ja: ["日曜日", "nitɕijoːbi"],
    jv: ["Minggu", "ˈmiŋɡu"],  // From Portuguese domingo.
    xal: ["нарн өдр", "narn øtr"],
    kn: ["ಭಾನುವಾರ", "bʰaːnuʋaːɾə"],
    kpj: ["nobiku", "nobiku"],
    krl: ["pyhäpäivä", "ˈpyhæpæivæ"],
    ks: ["آتھوار", "aːtʰʋaːr"],
    csb: ["niedzela", "ɲɛˈdzɛla"],
    kk: ["жексенбі", "ʒeksenbɘ"],
    km: ["ថ្ងៃអាទិត្យ", "tʰŋaj ʔaːtɨt"],
    kg: ["Lumbu kia lumingu", "lumbu kia luminɡu"],  // No opened source supports the route.
    ko: ["일요일", "iljoil"],
    ky: ["жекшемби", "dʒekʃemˈbi"],
    lad: ["alhad", "alˈxad"],
    lo: ["ວັນອາທິດ", "ʋan˧˥ ʔaː˩˧ tʰit˧"],
    la: ["diēs Sōlis", "ˈdiːeːs ˈsoːlis"],
    lv: ["svētdiena", "ˈsveːddiɛna"],
    lez: ["базар", "bazar"],
    lij: ["domenega", "doˈmeneɡa"],  // Route by resemblance to the neighbouring forms (co,it,lmo); no etymology of its own.
    ln: ["eyenga / lomingo", "ejenɡa / lominɡo"],  // second word lomingo: English Wiktionary, 'lomingo' (Lingala); 'Sunday' translation table lists eyenga, lomingo https://en.wiktionary.org/wiki/lomingo (2026-12-17)
    lt: ["sekmadienis", "sʲɛˈkmɑːdʲiɛnʲɪs"],  // Literally 'seventh day'.
    liv: ["pivāpǟva", "ˈpivɑːˌpæːvɑ"],
    lmo: ["domenica", "duˈmeniɡa"],
    lg: ["sande", "sande"],
    lb: ["Sonndeg", "ˈzondeχ"],
    mk: ["недела", "ˈnɛdɛɫa"],
    mak: ["aha", "ˈaha"],
    ml: ["ഞായര്", "ɲaːjaɾ"],
    mt: ["il-Ħadd", "ħat"],
    gv: ["Jedoonee", "dʒeˈduːni"],
    mi: ["Rātapu", "raːtapu"],
    mr: ["रविवार", "ɾəʋiʋaːɾ"],
    mfe: ["dimans", "dimɑ̃s"],
    nv: ["Damį́įgo", "tɑ̀mĩ̂ːkò"],
    nap: ["dumméneca", "dumˈmenəkə"],
    ne: ["आइतबार", "aitʌbaːɾ"],
    niu: ["Aho Tapu", "aho tapu"],
    oc: ["dimenge", "diˈmendʒe"],
    or: ["ରବିବାର", "ɾɔbibaɾɔ"],
    ang: ["sunnandæġ", "ˈsunːɑndæj"],
    non: ["sunnudagr", "ˈsunːudaɣr"],
    pap: ["djadumingu", "dʒadumiŋɡu"],  // Wiktionary djadumingu; JW Curaçao daily text "Djadumingu" (was diadomingu, gap rally R15 2026-11-18).
    ps: ["اتبار", "atbaːr"],
    pdc: ["Sunndaag", "ˈsʊndaːk"],
    pcd: ["diminche", "dimɛ̃ʃ"],
    pms: ["duminica", "duˈminika"],
    pl: ["niedziela", "ɲɛˈdʑɛla"],
    pt: ["domingo", "duˈmĩɡu"],
    pa: ["ਐਤਵਾਰ", "ɛːtʋaːɾ"],
    qu: ["intichaw", "inˈtitʃaw"],
    rcf: ["dimans", "dimãs"],
    rom: ["kurko", "ˈkurko"],
    ro: ["duminică", "duˈminikə"],
    rm: ["dumengia", "duˈmɛɲdʒa"],
    ru: ["воскресенье", "vəskrʲɪˈsʲenʲje"],  // Literally 'Resurrection'; the old word неделя moved to mean 'week'.
    sm: ["Aso Sa", "aso sa"],
    sa: ["रविवार", "ɾɐʋiʋaːɾɐ"],
    sc: ["domìniga", "doˈminiɡa"],
    sco: ["Sunday", "ˈsʌnde"],
    gd: ["Didòmhnaich", "tʲəˈt̪ɔ̃ːnɪç"],
    crs: ["dimans", "dimɑ̃s"],
    scn: ["dumìnica", "duˈminika"],
    szl: ["niydziela", "ɲɪˈdʑɛla"],
    sd: ["آچر", "aːtʃəru"],
    si: ["ඉරිදා", "iridaː"],
    sk: ["nedeľa", "ˈɲeɟeʎa"],
    sl: ["nedélja", "nɛˈdɛːlja"],
    so: ["axad", "aħad"],
    st: ["Sontaha", "sontaha"],
    es: ["domingo", "doˈminɡo"],
    srn: ["sonde", "sonde"],
    sw: ["Jumapili", "dʒumaˈpili"],
    sv: ["söndag", "ˈsœndɑːɡ"],
    tab: ["базар", "bazar"],
    tl: ["Linggo", "liŋˈɡo"],  // From Spanish domingo.
    ty: ["Tapati", "tapati"],
    tg: ["якшанбе", "jakʃanbe"],
    ta: ["ஞாயிறு", "ɲaːjirɯ"],
    tt: ["якшәмбе", "jɑqʃæmbe"],
    tsg: ["Ahad", "ʔaˈhad"],
    te: ["ఆదివారం", "aːd̪iʋaːɾam"],
    tet: ["loron-domingu", "lorondominɡu"],
    th: ["วันอาทิตย์", "wan˧ʔaː˧tʰit˦˥"],
    ti: ["ሰንበት", "sɐnbɐt"],  // No opened source supports the route.
    tkl: ["Ahohā", "ahohaː"],  // No opened source supports the route.
    to: ["Sapate", "sapate"],  // Route by resemblance to the neighbouring forms (kl); no etymology of its own.
    tn: ["latshipi", "latsʰipi"],
    tum: ["Sabata", "sabata"],
    tr: ["pazar", "paˈzaɾ"],  // Literally 'market'.
    tk: ["ýekşenbe", "jekʃenˈbe"],
    udm: ["арнянунал", "arɲanuˈnal"],
    uk: ["неділя", "neˈdʲilʲɐ"],
    ur: ["اتوار", "ɪtʋaːɾ"],
    ug: ["يەكشەنبە", "jɛkʃɛnbɛ"],
    uz: ["yakshanba", "jakʃanba"],
    vec: ["doménega", "doˈmeneɡa"],
    vi: ["Chủ nhật", "tɕu˧˩˧ ɲət˧˨ʔ"],
    vo: ["sudel", "suˈdel"],
    vro: ["pühäpäiv", "ˈpyhæpæiv"],
    wa: ["dimegne", "dimɛɲ"],
    cy: ["dydd Sul", "ˌdɨːð ˈsɨːl"],
    wo: ["Dibéer", "dibeːr"],  // No opened source supports the route.
    sah: ["баскыһыанньа", "baskɯhɯaɲːa"],
    yi: ["זונטיק", "ˈzʊntɪk"],
    zza: ["bazar", "bazar"],
    zu: ["iSonto", "iːsoːnto"],
    fkv: ["sunnuntai", "ˈsunːuntɑi"],
    olo: ["pyhäpäivy", "ˈpyhæpæivy"],  // Route by resemblance to the neighbouring forms (et,krl); no etymology of its own.
    vep: ["pühäpäiv", "ˈpyhæpæiv"],
    sma: ["aejlege", "ˈæːjlɛkɛ"],  // No opened source supports the route.
    smj: ["sådnåbiejvve", "ˈsɔdnɔbiɛjvːɛ"],  // No opened source supports the route.
    se: ["sotnabeaivi", "ˈsotnɑˌpeɑjvi"],
    smn: ["pasepeivi", "ˈpɑsepeivi"],  // No opened source supports the route.
    sms: ["pâʹsspeiʹvv", "ˈpɐsːʲpʲɛivːʲɘ"],  // No opened source supports the route.
    sjd: ["па̄ссьпе̄ййв", "paːɕːpeːjːv"],  // No opened source supports the route.
    mrj: ["рушӓрня", "ruʃærnja"],
    mhr: ["рушарня", "ruʃarɲa"],
    mdf: ["таргоши", "tarɡoʃi"],  // No opened source supports the route.
    koi: ["кресення", "krʲeɕeɲːa"],  // No opened source supports the route.
    kpv: ["вӧскресенньӧ", "vɘskreɕenɲɘ"],  // From Russian воскресенье; вежалун is the native word.
    kca: ["сютсяты хатӆ", "sʲutsʲatɪ xatɬ"],
    ku: ["yekşemb", "jɛkˈʃɛmb"],  // Route by resemblance to the neighbouring forms (ug,fa,tk); no etymology of its own.
    hy_grab: ["կիրակի", "kiɾaki"],
    hyw: ["կիրակի", "kiɾɑˈki"],
    aln: ["diel", "diɛl"],
    hr: ["nedjelja", "nědjeʎa"],
    nn: ["søndag", "ˈsœndaːɡ"],
    no: ["søndag", "ˈsœndaːɡ"],
    de_lu: ["Sonntag", "ˈzɔntaːk"],
    de_lut: ["Sonntag", "ˈzɔntaːk"],
    de_at: ["Sonntag", "ˈsɔntaːk"],
    de_ch: ["Sonntag", "ˈsɔntaːk"],
    nl_be: ["zondag", "ˈzɔndɑx"],
    en_aave: ["Sunday", "ˈsʌndeɪ"],
    en_au: ["Sunday", "ˈsɐndæɪ"],
    en_sco: ["Sunday", "ˈsʌnde"],
    en_nz: ["Sunday", "ˈsɐndæe"],
    en_south: ["Sunday", "ˈsʌndæɪ"],
    en_ke: ["Sunday", "ˈsʌndeː"],
    en: ["Sunday", "ˈsʌndeɪ"],
    en_em: ["Sunday", "ˈsʊndɪ"],
    en_us: ["Sunday", "ˈsʌndeɪ"],
    en_za: ["Sunday", "ˈsʌndeː"],
    en_est: ["Sunday", "ˈsʌndɛɪ"],
    en_ie: ["Sunday", "ˈsʊndeː"],
    en_ph: ["Sunday", "ˈsʌndeɪ"],
    en_sg: ["Sunday", "ˈsandeː"],
    en_ng2: ["Sunday", "ˈsʌndeː"],
    en_app: ["Sunday", "ˈsʌndeɪ"],
    en_ng: ["Sunday", "ˈsɔndeː"],
    en_my: ["Sunday", "ˈsandeː"],
    en_jam: ["Sunday", "ˈsɵndeː"],
    en_in: ["Sunday", "ˈsʌnɖeː"],
    en_wc: ["Sunday", "ˈsʌndeɪ"],
    en_yk: ["Sunday", "ˈsʊndeː"],
    en_manc: ["Sunday", "ˈsʊndeɪ"],
    en_ca: ["Sunday", "ˈsʌndeɪ"],
    en_wls: ["Sunday", "ˈsʌndeɪ"],
    fr_ht: ["dimanche", "dimɑ̃ʃ"],
    fr_lu: ["dimanche", "dimɑ̃ʃ"],
    fr_class: ["dimanche", "dimɑ̃ːʃ"],
    fr_sn: ["dimanche", "dimɑ̃ʃ"],
    fr_qc: ["dimanche", "dimɑ̃ːʃ"],
    fr_ch: ["dimanche", "dimɑ̃ːʃ"],
    fr_af: ["dimanche", "dimɑ̃ʃ"],
    fr_ci: ["dimanche", "dimɑ̃ʃ"],
    fr_be: ["dimanche", "dimɑ̃ːʃ"],
    fr_cm: ["dimanche", "dimɑ̃ʃ"],
    es_gt: ["domingo", "doˈmiŋɡo"],
    es_py: ["domingo", "doˈmiŋɡo"],
    es_co: ["domingo", "doˈmiŋɡo"],
    es_ar: ["domingo", "doˈmiŋɡo"],
    es_ve: ["domingo", "doˈmiŋɡo"],
    es_ec: ["domingo", "doˈmiŋɡo"],
    es_cr: ["domingo", "doˈmiŋɡo"],
    es_do: ["domingo", "doˈmiŋɡo"],
    es_pr: ["domingo", "doˈmiŋɡo"],
    es_cu: ["domingo", "doˈmiŋɡo"],
    es_ni: ["domingo", "doˈmiŋɡo"],
    es_sgl: ["domingo", "doˈmiŋɡo"],
    es_pa: ["domingo", "doˈmiŋɡo"],
    es_cl: ["domingo", "doˈmiŋɡo"],
    es_sv: ["domingo", "doˈmiŋɡo"],
    es_hn: ["domingo", "doˈmiŋɡo"],
    es_mx: ["domingo", "doˈmiŋɡo"],
    es_uy: ["domingo", "doˈmiŋɡo"],
    es_pe: ["domingo", "doˈmiŋɡo"],
    es_bo: ["domingo", "doˈmiŋɡo"],
    es_an: ["domingo", "doˈmiŋɡo"],
    pt_ao: ["domingo", "duˈmĩɡu"],
    pt_cv: ["domingo", "duˈmĩɡu"],
    pt_mo: ["domingo", "duˈmĩɡu"],
    pt_br: ["domingo", "duˈmĩɡu"],
    pt_mz: ["domingo", "duˈmĩɡu"],
    it_dan: ["domenica", "doˈmenika"],
    mn: ["ням", "nʲam"],
    bxr: ["воскресени", "voskrʲesʲeni"],
    ykg: ["боскирисиэннэ", "boskiriseːnne"],  // No opened source supports the route.
    ckt: ["чантэн", "tɕanten"],
    bsk: ["adít", "aˈdit"],
    ady: ["тхьаумаф", "tħaːwəˈmaːf"],
    ddo: ["гьатӏан", "hatʼan"],  // Same word as Avar гьатӏан, tied to 'law, prayer'.
    lbe: ["алхӏат", "alħat"],  // No opened source supports the route.
    dar: ["алхIят", "alħijat"],  // No opened source supports the route.
    zh: ["星期日 / 星期天", "ɕiŋ˥ tɕʰi˥ ʐɨ˥˩ / ɕiŋ˥ tɕʰi˥ tʰjɛn˥"],  // 'Week-day'; 星期 is 'star period'.; second word 星期天: en.wiktionary 星期天; MOE 重編國語辭典 (moedict); CC-CEDICT https://en.wiktionary.org/wiki/%E6%98%9F%E6%9C%9F%E5%A4%A9 (2026-12-17)
    bdk: ["базар", "bazar"],
    rut: ["базар", "bazar"],
    kjj: ["базар", "bazar"],
    osp: ["domingo", "doˈmiŋɡo"],
    gmh: ["suntac", "ˈzuntak"],  // No opened source supports the route.
    rmy: ["kurko", "ˈkurko"],
    crt: ["injo-ʔmannijin", "injoʔmannijin"],
    cag: ["jamejkˀoja", "jamejkˀoja"],
    kr: ["ládə̀", "ládə̀"],  // No opened source supports the route.
    dsb: ["njeźela", "ˈnʲɛʑɛla"],
    mg: ["alahàdy", "alaˈhadi"],  // Route by resemblance to the neighbouring forms (ha); no etymology of its own.
    tzo: ["rominko", "rominko"],
    ote: ["ndomingo", "ndomiŋɡo"],  // Route by resemblance to the neighbouring forms (ceb,gl,es); no etymology of its own.
    otq: ["ndomingo", "ndomiŋɡo"],  // Route by resemblance to the neighbouring forms (ceb,gl,es); no etymology of its own.
    srm: ["sónde", "sónde"],
    jup: ["cówag", "cówaɡ"],
    fa: ["یکشنبه", "jekʃæmˈbe"],  // 'One after the sabbath'.
    prs: ["یکشنبه", "jakʃambe"],
    en_ck: ["Sunday", "ˈsɐndæɪ"],
    en_scouse: ["Sunday", "ˈsʊndeɪ"],
    en_geordie: ["Sunday", "ˈsʊndə"],
    en_brum: ["Sunday", "ˈsʊndʌɪ"],
    aii: ["ܚܲܕ݇ܒ݂ܫܲܒܵܐ", "xawʃabba"],  // Literally 'one in the week', from ܚܲܕ݇ 'one, first', ܒ- 'in' and ܫܲܒܵܐ 'week'.
    got: ["𐌳𐌰𐌲𐍃 𐌰𐍆𐌰𐍂𐍃𐌰𐌱𐌱𐌰𐍄𐌴", "daɡs ˈafarsabbateː"],  // Literally 'the day after the Sabbath'; it occurs only once in the Gothic Bible.
    oj: ["anamaʼe-giizhigad", "anamaʔe ɡiːʒiɡad"],  // Literally 'church day', from anamaʼe- 'church, Christian' and giizhigad 'it is day'.
    esu: ["Agayuneq", "aɣajunəq"],  // Literally 'praying, worship', from agayu- 'to pray, worship'.
    sva: ["მიშლადეღ", "miʃladeɣ"],  // Literally 'sun day', from მიჟ 'sun' and ლადეღ 'day'.
    orv: ["недѣлꙗ", "nedʲelʲa"],  // From Proto-Slavic *neděľa, the day of not working, like Polish niedziela.
    cic: ["Nittak Holloʼ", "nitːak holːoʔ"],  // Literally 'holy day', from nittak 'day' and holloꞌ 'holy, sacred'; Nittak Ishtontokloʼ 'the seventh day' is also used.
    ms: ["Ahad", "ahat"],  // Borrowed from Arabic الأحد 'the one', the first day; Minggu, from Portuguese domingo, is a synonym.
    lus: ["Pathianni", "patʰianni"],  // Literally 'God's day', likely a calque of Latin dies Dominicus 'the Lord's day'; Chawlhni 'rest day' is a synonym.
    acw: ["الأحد", "alʔaħad"],  // Inherited from Arabic الأحد 'the one', the first day.
    xmf: ["ჟაშხა", "ʒaʃxa"],  // A blend of ბჟა 'sun', the genitive -შ and დღა 'day'; compare Svan მიშლადეღ.
    syc: ["ܚܕܒܫܒܐ", "ħaðbəʃabbaː"],  // Literally 'one in the week', from ܚܕ 'one, first', ܒ- 'in' and ܫܒܐ 'week'; compare Arabic الأحد.
    sn: ["Svondo", "svondo"],  // From a Nguni language, ultimately from Afrikaans Sondag 'sun day'; the same word means week.
    bar: ["Sunnda", "ˈsund̥ɐ"],  // From Old High German sunnūntag, 'day of the sun'.
    bo: ["གཟའ་ཉི་མ", "sa˩˨ ɲi˩˨ mə˥"],  // 'Planet sun': གཟའ gza' 'planet, day of the week' plus ཉི་མ nyi ma 'sun'.
    nrf: ["Dînmanche", "dĩmɑ̃ʃ"],  // From Late Latin dies Dominicus 'day of the Lord'.
    chr: ["ᎤᎾᏙᏓᏆᏍᎬᎢ", "unadodakʷasɡə̃i"],  // No image is recorded for it, so it counts as a word of its own.
    cu: ["недѣлꙗ", "nedælʲa"],  // Probably 'no work' (ne 'not' plus dělo 'work').
    fy: ["snein", "snɛin"],  // From Proto-West Germanic *sunnōn dag 'day of the sun', a calque of Latin dies Solis.
    hsb: ["njedźela", "ˈnjɛdʒɛla"],  // From Proto-Slavic *neděľa, probably 'no work' (ne 'not' plus dělo 'work').
    lkt: ["Aŋpétu Wakȟáŋ", "ãpétu wakˣã́"],  // 'Holy day': aŋpétu 'day' plus wakȟáŋ 'holy'.
    as: ["দেওবাৰ", "dɛʊbɑɹ"],  // দেও deü 'God, ghost' plus বাৰ bar 'day'; ৰবিবাৰ robibar, from Sanskrit, is less common.
    lld: ["domenia", "doˈmenia"],  // From Late Latin dies Dominica 'day of the Lord'.
    bbl: ["კვირაჸო̆", "kʼviraʔŏ"],  // Borrowed from Middle Georgian კვირა kvira 'Sunday'.
    lzz: ["ბჟაჩხა", "bʒatʃxa"],  // 'The sun's day': *ბჟა bja 'sun' plus the genitive -შ plus დღა dğa 'day'.
    tpi: ["Sande", "sande"],  // From English Sunday, 'day of the sun'.
    bjn: ["Ahat", "ahat"],  // From Arabic al-ʔaḥad, the first day of the Arabic week.
    yue: ["星期日 / 禮拜日", "sɪŋ˥ kʰei˨˩ jɐt˨ / lɐi˩˧ paːi˧ jɐt˨"],  // 'Week-day', with 星期 'star period' for the week.; second word 禮拜日: 粵典 words.hk https://words.hk/zidin/%E7%A6%AE%E6%8B%9C%E6%97%A5 (2026-12-17)
    pdt: ["Sindach", "ˈzɪndax"],  // From Proto-West Germanic *Sunnōn dag, 'the sun's day'.
    xh: ["iCawe", "iǀaːwe"],  // No image is recorded for it in the source, so it counts as a word of its own.
    mwl: ["demingo", "dɨˈmĩɡu"],  // From Late Latin diēs Dominicus, 'the day of the Lord'.
    my: ["တနင်္ဂနွေ", "tənɪ́ɴɡənwè"],  // From Old Burmese; the second part may be a Pyu word for the sun, and the first is read as 'governor'.
    wal: ["Woggaa", "woɡːaː"],  // No image is recorded for it, so it counts as a word of its own.
    om: ["Dilbata", "dilbata"],  // No image is recorded for it, so it counts as a word of its own.
    cv: ["вырсарникун", "vɯrzarniˈɡun"],  // Literally 'Russian week day': вырӑс 'Russian', эрне 'week' and кун 'day'.
    chk: ["Raninfen", "raninfen"],  // ran 'day', -in 'of' and fen 'holy': the holy day.
    xag: ["sašambaṭ", "saʃambatʼ"],  // sa plus šambaṭ 'Sabbath, week', formed like Syriac ܚܕܒܫܒܐ 'one in the week'.
    os: ["хуыцаубон", "xʷɨtsawbon"],  // хуыцау 'God' plus бон 'day'; Digor says хуцаубон.
    kum: ["къаттыгюн", "qatːɯɡyn"],  // No image is recorded for it in the source, so it counts as a word of its own.
    yue_dg: ["礼拜日", "lɔi˧˦ pai˦˦˧ jak˧"],  // Literally 'worship day', the day of Mass.
    yue_nn: ["礼拜日", "lɐi˨˦ pai˧˧ jɐt˨"],  // Literally 'worship day', the day of Mass.
    yue_ts: ["礼拜日", "lai˨˩ pai˧˧ ŋit˧˨"],  // Literally 'worship day', the day of Mass.
    yue_zs: ["禮拜", "lɐi˨˩˧ pai˧˧"],  // Literally 'worship', the Zhongshan word for Sunday.
    jam: ["Sonde", "ˈsɔnde"],  // From English Sunday.
    kbd: ["тхьэмахуэ", "tħamaːxʷa"],  // Literally 'God day', from тхьэ 'God' and махуэ 'day'; the same word also means week.
    mdh: ["Akad", "ˈʔakad"],  // Borrowed from Arabic al-ʔaḥad, 'the first (day)'.
    mh: ["Jabōt", "tʲæpˠɛtˠ"],  // Borrowed from English Sabbath; it also means the Sabbath.
    new: ["आइतबाः", "aitəbaː"],  // Ultimately from Sanskrit ādityavāra, the day of the sun.
    osx: ["sunnundag", "ˈsunːundaɣ"],  // A calque of Latin dies Solis, 'day of the sun': sunna 'sun' + dag 'day'.
    sga: ["domnach", "ˈdoβ̃nəx"],  // From Late Latin diēs Dominicus, 'the Lord's day'.
    wym: ["zuntaog", "ˈzuntaɔk"],  // From Old High German sunnuntag, 'day of the sun'.
    ckv: ["ripay", "ripaj"],  // Borrowed from Hokkien 禮拜 lé-pài, literally 'worship'.
    cbk: ["Domingo", "doˈmiŋɡo"],  // Inherited from Spanish domingo, the Lord's day.
    ota: ["بازار كونی", "bazaɾ ɡyny"],  // Literally 'market day' (bazar günü).
    mwr: ["अदीतवार", "ədiːtʋaːɾ"],  // From Sanskrit आदित्यवार, 'the sun's day'.
    an: ["domingo", "doˈmiŋɡo"],  // From Late Latin diēs Dominicus, 'the day of the Lord'.
    afb: ["الاحد", "ɪlˈəħəd"],  // Inherited from Arabic al-ʔaḥad, 'the first'.
    rmf: ["eftato diives", "eftato diːves"],  // Literally 'the seventh day': eftato 'seventh' plus diives 'day'.
    aa: ["acád", "aħad"],  // Borrowed from Arabic ʔaḥad, 'one, first'.
    sip: ["ཉི་མ", "ɲima"],  // The same word as ཉི་མ, 'sun'.
    mrw: ["Akad", "akad"],  // Derived from Arabic al-ʔaḥad, 'the first'.
    bm: ["kari", "kari"],  // No image is recorded for it, so it counts as a word of its own.
    awa: ["अत्तवार", "əttʋaːr"],  // From Sanskrit ādityavāra, 'the sun's day'.
    fro: ["diemenche", "diəˈmantʃə"],  // Inherited from Late Latin diēs Dominicus, 'the Lord's day'.
    goh: ["sunnūntag", "ˈsunnuːntaɡ"],  // A calque of Latin diēs Sōlis, 'the sun's day'.
    kea: ["dumingu", "duˈmiŋɡu"],  // From Portuguese domingo, from Latin dominicus 'of the Lord'.
    stq: ["Sundai", "ˈsʊndaːi̯"],  // From Old Frisian sunnandei, 'the sun's day'.
    nds: ["Sünndag", "ˈzʏndax"],  // Related to German Sonntag and English Sunday, 'the sun's day'.
    ami: ["sacidalan", "satsiðalan"],  // Built on cidal 'sun' with sa- -an.
    grt: ["chigicho", "tʃiɡitʃo"],  // The Garo name for Sunday; the source gives no etymology.
    nso: ["Sontaga", "sontaɣa"],  // No etymology is given; it is the same word as Sesotho Sontaha, from Afrikaans Sondag.
    fax: ["dumingu", "duˈmiŋɡu"],  // From Late Latin diēs Dominicus, 'the Lord's day'.
    min: ["Akaik", "akaiʔ"],  // No etymology is given; it is Malay Ahad, from Arabic al-ʔaḥad 'the first'.
    su: ["Ahad", "ahad"],  // Ultimately from Arabic al-ʔaḥad 'the one', the first day.
    uby: ["məɕʷaməχ", "məɕʷaməχ"],  // No image is recorded for it, so it counts as a word of its own.
    vot: ["pühäpäive", "ˈpyhæpæivæ"],  // Pühä 'holy' + päive 'day'; it also means a holiday.
    mni: ["ꯅꯣꯡꯃꯥꯏꯖꯤꯡ", "noŋmaidʒiŋ"],  // Inherited from Old Manipuri nongmāicing; no image is recorded for it, so it counts as a word of its own.
    yo: ["ọjọ́ Àìkú", "ɔdʒɔ́ àìkú"],  // Ọjọ́ 'day' + àì- 'not' + kú 'to die', literally 'day of immortality'.
    moh: ["Awentatokenhtì:ke", "awʌ̃tatoɡʌ̃htìːɡe"],  // The source gives no analysis of the name.
    hif: ["etwaar", "eːtʋaːr"],  // Inherited from Awadhi itvār, from Prakrit āittavāra, Sanskrit ādityavāra, the day of Āditya, the sun.
    kok: ["आयतार", "aːjtaːɾ"],  // Inherited from Sanskrit ādityavāra, the day of Āditya, the sun; compare Hindi इतवार.
    tao: ["niciyo", "nitɕijo"],  // Borrowed from Japanese 日曜日 nichiyōbi, the sun's day.
    ace: ["Aleuhat", "alɯhat"],  // From Arabic al-ʔaḥad, the first day, like Malay Ahad.
    rif: ["ⵔⵃⴻⴷⴷ", "rħɐdː"],  // Borrowed from Moroccan Arabic الحد el-ḥadd, Arabic الأحد 'the first (day)'.
    pot: ["nëm'é gizhêk", "nʌmʔɛ ɡiʃʊk"],  // The praying day: nëm'é 'to pray' plus gizhêk 'day'.
    ilo: ["Dominggo", "doˈminɡo"],  // Borrowed from Spanish domingo, the Lord's day.
    tly: ["vıxətno", "vɨxətno"],  // Borrowed from Russian выходной vyxodnoj 'day off'.
    ch: ["Damenggo", "daˈmeŋɡo"],  // Borrowed from Spanish domingo, the Lord's day.
    mus: ["Nettvcako", "nitːətʃako"],  // The holy day: nettv 'day' plus -cako 'holy'.
    sat: ["ᱥᱤᱸᱜᱮ ᱢᱟᱦᱟᱸ", "sĩɡe mahã"],  // The sun's day: ᱥᱤᱸᱜᱮ, the row's sun word ᱥᱤᱸᱜᱤ, plus ᱢᱟᱦᱟᱸ 'day', as in the row's Monday ᱚᱛᱮ ᱢᱟᱦᱟᱸ.
    slr: ["yekşembe", "jexʃembe"],  // From Persian یکشنبه.
    cho: ["Sʋnti", "sənti"],  // Borrowed from English Sunday, like the row's Mʋnti and Satʋti.
    shi: ["ⵍⵃⴷⴷ", "lħdː"],  // Borrowed from Moroccan Arabic الحد.
    yrl: ["mituú", "mituˈu"],  // Inherited from Old Tupi; it is the older form of pituú 'to rest'.
    gor: ["Ahadi", "ahadi"],  // From Malay Ahad, from Arabic al-ʔaḥad.
    pam: ["Duminggu", "dʊˈmiŋɡu"],  // Borrowed from Spanish domingo 'the Lord's day'.
    enm: ["Sonday", "ˈsundæi̯"],  // From Old English sunnandæg, a calque of Latin dies Solis 'day of the sun'.
    lep: ["ᰕᰧ ᰠᰣᰤᰦᰭ", "mi səʔjak"],  // Literally 'fire day'.
    kmb: ["lumingu", "lumiŋɡu"],  // Adapted from Portuguese domingo 'the Lord's day'.
    li: ["Saundech", "ˈzaundəç"],  // From Proto-West Germanic *sunnōn dag, 'day of the sun'.
    hil: ["Dominggo", "doˈmiŋɡo"],
    pwo: ["အတုၬ", "ʔə təɯʔ"],  // Borrowed from Mon အဒိုတ်, which also means 'sun'.
    shn: ["တၼင်းၼူၺ်ႇ", "ta˨˦naŋ˥noj˩"],  // From Burmese တနင်္ဂနွေ.
    ca_va: ["diumenge", "diwˈmeɲdʒe"],
    ja_osa: ["日曜日", "nitɕijoːbi"],
    ja_aom: ["日曜日", "nitɕijoːbi"],
    ja_hak: ["日曜日", "nitɕijoːbi"],
    ja_kyo: ["日曜日", "nitɕijoːbi"],
    ja_hir: ["日曜日", "nitɕijoːbi"],
    ko_kp: ["일요일", "iljoil"],
    ko_bus: ["일요일", "iljoil"],
    ko_yb: ["일요일", "iljoil"],
    ko_hg: ["일요일", "iljoil"],
    ko_jl: ["일요일", "iljoil"],
    lij_t: ["domenega", "doˈmeneɡa"],
    sr: ["недеља", "nědeʎa"],
    bs: ["nedjelja", "ˈnedjeʎa"],
    ja_kg: ["日曜日", "nitɕijoːbi"],  // The national word, used here as everywhere in Japan.
    ja_sd: ["日曜日", "nitɕijoːbi"],  // The national word, used here as everywhere in Japan.
    vi_c: ["Chủ nhật", "cu˧˩˨ ɲək˧˩"],  // The same word as standard Vietnamese.
    vi_s: ["Chủ nhật", "cu˨˩˦ ɲək˨˩"],  // The same word as standard Vietnamese.
    ar_lev: ["الأحد", "ilˈʔaħad"],  // From Arabic al-ʔaḥad 'the one': the first day, counting from Sunday.
    ar_lb: ["الأحد", "ilˈʔaħad"],  // From Arabic al-ʔaḥad 'the one': the first day, counting from Sunday.
    ar_jo: ["الأحد", "ilˈʔaħad"],  // From Arabic al-ʔaḥad 'the one': the first day, counting from Sunday.
    ar_ps: ["الأحد", "ilˈʔaħad"],  // From Arabic al-ʔaḥad 'the one': the first day, counting from Sunday.
    ar_sy: ["الأحد", "ɪlˈʔaħad"],  // From Arabic al-ʔaḥad 'the one': the first day, counting from Sunday.
    el_koi: ["Κυριακή", "kyriaˈke̝"],
    la_late: ["dies dominica", "ˈdies doˈmenika"],
    arc: ["חַד בְּשַׁבָּא", "ħað bʃabbaː"],
    mn_cn: ["ᠭᠠᠷᠠᠭ ᠤᠨ ᠡᠳᠦᠷ", "ɡɑrɑɡiŋ ədur"],
    cdo: ["礼拜日", "lɛ˧˧ pai˨˩˧ niʔ˥"],  // 禮拜 'week (lit. worship)' + 日 'day', as in the row's 禮拜六.
    hmn: ["hnub vas thiv", "n̥u˥ va˨˩ tʰi˨˦"],  // From Lao ວັນອາທິດ, the sun's day.
    khb: ["ᦞᧃᦁᦱᦑᦲᧆ", "van˥˩ ʔaː˥˩ tit˧"],
    kmc: ["mɐn55 ɕən33 tɕhi212", "mɐn˥˥ ɕən˧˧ tɕʰi˨˩˨"],  // mɐn55 'day' + ɕən33 tɕʰi212 'week', from Chinese 星期.
    kxm: ["ថ្ងៃអាទិត្យ", "ŋaj ʔtɨt"],
    lic: ["tsheŋ2 khi3 thi2", "tsʰeŋ˥˥ kʰi˩˩ tʰi˥˥"],  // From Chinese 星期日.
    mlm: ["li3 pa:i4 thian5", "li˥˧ paːi˨˦ tʰian˦˦"],
    mmd: ["siŋ5 khi2 thian5", "siŋ˦˦ kʰi˨˧˩ tʰian˦˦"],
    prk: ["ngāix dūah", "ŋa̤iʔ tṳah"],
    wbm: ["ngaix twah", "ŋaiʔ tuah"],
    za: ["ngoenzsinghgiz", "ŋon˧˩ θiŋ˧ ki˧˩"],
    agt: ["Liggu", "liɡːu"],  // From Spanish domingo, like Tagalog Linggo.
    bew: ["Minggu", "miŋɡu"],
    bik: ["Domingo", "doˈmiŋɡo"],
    dtp: ["Tadau Tiwang", "tadau tiwaŋ"],  // Tadau koturu or minggu is also listed.
    ivv: ["Dominggo", "domiŋɡo"],
    mad: ["Ahad", "ahad"],
    mui: ["Minggu", "miŋɡu"],  // Ahad is also used.
    pag: ["Simba", "simba"],  // From simba 'worship'; simbaan is 'church'.
    ssf: ["pangqaiza wa qali", "paŋqaiða wa qali"],  // 'the day of rest'
    trv: ["jiyax sngayan", "ɟijax sŋajan"],  // 'Day of rest'.
    tsu: ["nicio", "nitsio"],
    war: ["Dominggo", "doˈmiŋɡo"],  // From Spanish.
    bgq: ["दीतवार", "diːtʋaːr"],
    dty: ["आइतबार", "aːitəbaːɾ"],
    nmf: ["mathang", "matʰaŋ"],
    el_kath: ["Κυριακή", "ciriaˈci"],
    kxv: ["adi bāra", "adi baːra"],
    mnw: ["အဒိုတ်", "ʔətɜ̀t"],
    tcy: ["ಐತಾರೊ", "aitaːɾo"],
    unr: ["etwar", "etwar"],
    ar_qur: ["الأحد", "alʔaħad"],
    cop: ["ⲕⲩⲣⲓⲁⲕⲏ", "kuriakeː"],
    gez: ["እሑድ", "ʔəħuːd"],
    he_mis: ["אחד בשבת", "ʔeˈħad baʃaˈbat"],
    myz: ["ࡄࡀࡁࡔࡀࡁࡀ", "habʃaba"],
    fa_clas: ["یکشنبه", "jakʃamba"],
    sog: ["myhrjmnw", "mihrʒamnu"],
    evn: ["воскресенье", "βoskrjesjenʲje"],
    gld: ["воскресенье", "wɔskrʲəsʲənʲə"],
    itl: ["воскресенье", "βoskrʲesʲenʲje"],
    ket: ["донамась иʼ", "dɔnamaɕ ʲiʔ"],
    mns: ["са̄т пуӈк хо̄талэ", "saːt puŋk χoːtalə"],
    sel: ["воскресенье", "woskrʲesʲeɲʲe"],
    tyv: ["улуг-хүн", "uluɣ xyn"],
    h_tagalog: ["ᜎᜒᜅ᜔ᜄᜓ", "liŋˈɡo"],
    obr: ["တန်နှင်ကုနုယ်", "tann̥aŋkunuj"],
    sa_edu: ["रविवारः", "ɾɐʋiʋaːɾɐh"],
    xct: ["གཟའ་ཉི་མ", "ɡzaʔɲima"],
    xct_litpr: ["གཟའ་ཉི་མ", "saɲimə"],
    abq: ["мтшаша", "mtʃaʃa"],
    ani: ["гьатӏан", "hatʼan"],
    aqc: ["алхӏат", "alħat"],
    doi: ["ऐतबार", "ɛːtbaːr"],
    kaa: ["ekshembi", "ekʃembi"],
    khv: ["базар-зебу", "bazar-zebu"],
    khw: ["یکشنبہ", "jakʃamˈbeh"],  // Route by resemblance to the neighbouring forms (fa); no etymology of its own.
    krc: ["ыйых кюн", "ɯjɯx kyn"],  // 'Holy day': ыйых is Old Turkic ıyıq/ıdıq 'holy'.
    myv: ["недлячи", "ɲedlʲatɕʲi"],  // Недля is Russian неделя, the old Slavic Sunday, 'no work', plus чи 'day'.
    pnb: ["ایتوار", "ɛːtʋaːɾ"],  // From Prakrit āittavāra, the sun's day.
    yrk: ["воскресенье", "woːskrʲeːsʲeːɲʲeː"],
    cmg: ["ᠨᠢᠮ᠎ᠠ", "nima"],
    vi_nom: ["主日", "tɕu˧˩˧ ɲət˧˨ʔ"],
    ckb: ["یەکشەممە", "jakʃamma"],
    kry: ["bazar", "bazar"],
    tig: ["ሰምበት ዐቢይ", "sambat ʕabbij"],  // Literally 'the great sabbath'.
    udi: ["базарунгъи", "bazarunʁi"],  // Also беъингъ.
    ofs: ["sunnandei", "ˈsunːandei"],
    pmh: ["रविवार", "raʋiʋaːra"],
    gha: ["asəf n-elḫedd", "asəf nɐlħɐdː"],
    kab: ["lḥedd", "lħədː"],
    mey: ["الحد", "əlħad"],  // IPA from the dictionary's romanization.
    siz: ["əlħad", "əlʜad"],
    snk: ["alahadi", "alahadi"],
    mga: ["domnach", "ˈdovnəx"],
    ohu: ["vasárnap", "vɒʃaːrnɒp"],
    dag: ["Alahari", "alahari"],  // From Arabic al-aḥad 'the first (day)', like Hausa Lahadi.
    izz: ["Sonde", "sonde"],
    kpe: ["Sɔnè", "sɔnè"],
    maw: ["Alahari", "alahari"],  // From Arabic al-aḥad 'the first (day)', like Hausa Lahadi.
    tem: ["alathi", "alat̪i"],  // From Arabic al-aḥad 'the first (day)'; the same list as Monday athɛnɛ.
    nci: ["domingo", "toˈmiːŋkoʔ"],
    onw: ["ⲕⲩⲣⲓⲁⲕⲉ", "kiriake"],
    tpn: ["putuʼu", "putuˈʔu"],
    kde: ["liduva lya Jumapili", "liduva lja dʒumapili"],
    luo: ["Jumapil", "dʒumapil"],  // From Swahili Jumapili.
    rw: ["ku cyumweru", "ku tʃumweɾu"],
    sg: ["Lâyenga", "lajeŋɡa"],  // lâ "day" + yenga "week".
    xed: ["dəmas", "dəmas"],
    her: ["Osondaha", "osondaha"],
    kqn: ["Pa Mulungu", "pa muluŋɡu"],  // Named after the week, mulungu.
    loz: ["La Sunda", "la sunda"],
    naq: ["Sontaxtsēs", "sontaxtseːs"],
    nbl: ["uSonto", "usonto"],
    nd: ["Sonto", "sonto"],
    ndc: ["Dimingu", "dimiŋɡu"],  // from Portuguese domingo
    seh: ["Dimingu", "dimiŋɡu"],
    ssw: ["liSontfo", "lisontfo"],
    swb: ["mufumov̄ili", "mufumoβili"],
    toi: ["Nsondo", "nsondo"],
    ts: ["Sonto", "sonto"],
    umb: ["Calumingu", "tʃalumiŋɡu"],
    ve: ["Swondaha", "swondaha"],
    aae: ["e diellja", "e ˈdiɛɫja"],
    fra_jer: ["Dînmanche", "dĩˈmɑ̃ʃ"],
    frr: ["saandi", "ˈsaːndi"],
    acf: ["Dimanch", "dimãʃ"],
    djk: ["sonde", "sonde"],
    fit: ["pyhä", "ˈpyhæ"],
    ie: ["soledí", "soleˈdi"],
    prg: ["nadele", "ˈnadeːleː"],
    agu: ["rmink", "rmink"],
    bzj: ["Sondeh", "sonde"],
    kek: ["domiin", "domiːn"],  // From Spanish domingo.
    mix: ["domingo", "domíŋɡo"],  // From Spanish domingo.
    nhe: ["domingo", "doˈmiŋɡo"],  // From Spanish domingo.
    nhw: ["domingo", "doˈmiŋɡo"],  // From Spanish domingo.
    nhx: ["domingo", "domiŋɡo"],  // From Spanish domingo.
    poh: ["tomiinkoʼ", "tomiːnkoʔ"],
    yua: ["domingo", "domiŋɡo"],
    zap: ["domingu", "domiŋɡu"],
    abe: ["sanda", "sanda"],
    arp: ["béteeníísiʼ", "béteːníːsiʔ"],
    chy: ["Maʼxemaʼheóneéšeēva", "maʔxemaʔheóneéʃeeva"],  // 'Big holy day'.
    ess: ["воскресенье", "vɔskrjɛsjɛnʲjɛ"],
    hai: ["án sáanjuudaa sangáay", "án sɑ́ːndʒuːdaː saŋɑ́ːj"],
    tlh: ["jaj wa'", "dʒɑdʒ wɑʔ"],
    tsi: ["Haʼlig̱a̱nuutk", "haʔliɢʌnuːtk"],
    acu: ["tuming", "tumiŋ"],
    agr: ["tumig", "tumiɡ"],
    arn: ["domingu antü", "ðomiŋu antɨ"],
    bor: ["domingo", "doˈmĩɡu"],
    car: ["sonde", "sonde"],  // Borrowed from Dutch zondag or Sranan sonde.
    cni: ["tominko", "tomiŋko"],  // From Spanish domingo.
    mzh: ["luminku", "luminku"],
    pbb: ["kiʼsen", "kiʔsen"],  // Literally ‘keeping day’.
    rap: ["mahana tapati", "mahana tapati"],
    rar: ["Tāpati", "taːpati"],
    ter: ["lûmingu", "ˈluːmiŋɡu"],
    tob: ["domiingo", "domiinɡo"],  // From Spanish domingo.
    trn: ["rominko", "ɾominko"],  // Borrowed from Spanish domingo.
    tue: ["yeerisãribʉreko", "jeːɾisãɾibɨɾeko"],  // Literally ‘rest day’.
    xav: ["dumidu", "dumiˈdu"],
    bi: ["Sande", "sande"],  // From English Sunday.
    bzh: ["Soda", "tʃoⁿda"],
    mpj: ["Jaanti", "caːnti"],
    pcm: ["Sunday", "sɔnde"],
    pis: ["Sande", "sande"],  // From English Sunday.
    piu: ["Tjuuntiyi", "cuːntiji"],
    pmy: ["Minggu", "ˈmiŋɡu"],
    sus: ["sande", "sande"],
    syl: ["রবিবার", "robibar"],
    tcs: ["Sandei", "sandei"],
    toj: ["domingo", "domiŋɡo"],
    woe: ["Santei", "santei"],  // From English Sunday.
    ar_gulf: ["الاحد", "ɪlˈəħəd"],
    ar_ma: ["الحد", "ɪlˈħadd"],
    enq: ["Sande", "sande"],  // Borrowed through Tok Pisin Sande.
    nch: ["domingo", "doˈmiŋɡo"],
    djr: ["djandi", "ɟandi"],  // From English Sunday.
    mam: ["domingo", "domiŋɡo"],  // From Spanish domingo.
    mcf: ["dominco", "dominko"],  // From Spanish domingo.
    mxv: ["domingo", "domiŋɡo"],  // From Spanish domingo.
    rup: ["Dumãnicã", "duˈmənikə"],  // From Latin (diēs) dominica 'the Lord's day'.
    shp: ["domingo", "domiŋɡo"],  // From Spanish domingo.
    toc: ["domingo", "domiŋɡo"],  // From Spanish domingo.
    ar_eg: ["الحد", "elˈħadd"],
    mbc: ["domingo", "dominɡo"],  // From Portuguese domingo, 'the Lord's day'.
    huz: ["гьатӏан-вәдә", "hatʼan-wədə"],
    gn: ["arateĩ", "aɾateˈĩ"],  // Literally 'day one'.
    dje: ["Alhadi", "alhadi"],
    sid: ["sanbata", "sanbata"],  // From Amharic sänbät 'sabbath'.
    kmu: ["Sota yupa", "sota jupa"],
    agx: ["элхӏад", "elħad"],
    win: ["Haramįhe Hąąp", "haɾamĩhe hãːp"],  // Literally 'cross day'.
    pt_gw: ["dimingu", "diˈmiŋɡu"],
    rue: ["недїля", "neˈdʲilʲa"],
    sgs: ["nedielės dėina", "nʲɛdʲieːlʲeːs dʲeːina"],
    cro: ["Baapbaaliinneeté", "baːpbaːliːnːeːté"],
    nez: ["halx̣páawit", "halχpáːwit"],
    iba: ["Hari Minggu", "hari miŋɡu"],
    swi: ["wan1 sin3 ȶhi3", "wan˩˩ sin˧˧ ȶʰi˧˧"],
    ach: ["ceng cabit", "tʃɛŋ tʃabit"],
    ar_tn: ["الأحد", "lʔaħad"],
    lua: ["Dia lumingu", "dia lumiŋɡu"],
    lun: ["Hamulungu", "hamuluŋɡu"],
    zne: ["Rago Poso", "raɡo poso"],
    bej: ["had", "had"],
    mnc: ["ᡧᡠᠨ ᡠᠰᡳᠩᡤᡳ", "ʃun usiŋɡi"],
    ssy: ["naba sambat", "naba sambat"],
    cjy: ["礼拜天", "li˥˧ pai˦˥ tʰiɛ˩"],  // Literally 'worship-day'; 礼拜 is also the week.
    cnp: ["礼拜日", "lɐi˨˦ pai˥˥ ȵɐt˨˦"],  // Literally 'worship day'; 星期日 is also said.
    cpx: ["礼拜日", "le˦˥˧ pai˦˨ tiʔ˦"],  // 禮拜 'week (lit. worship)' + 日 'day'. Word from Wiktionary's dialect table for Putian; reading from Wiktionary (Putian).
    dng: ["щинчижы", "ɕiŋ˨˦ tɕʰi˨˦ ɻ̩˨˦"],  // Also либэтян.
    gan: ["礼拜日", "li˨˩˧ pai˧˥ ȵit˥"],  // Literally 'worship-day'; 礼拜 is also the week.
    hak_cn: ["星期日", "sen˦ kʰi˩˩ ŋit˩"],
    hsn: ["星期天", "sin˧˧ tɕi˩˧ tʰiẽ˧˧"],  // Reading from MCPDict 長沙.
    mnp: ["礼拜日", "li˨˩ pai˧˧ ni˦˨"],  // 礼拜 'week (lit. worship)' + 日 'day', built on the row's word for week; Jian'ou also says 礼拜工.
    nan: ["禮拜日", "le˥˧ pai˩˩ dʑit˦"],
    nan_ph: ["拜日", "pai˦˩ lit˨˦"],  // Short for 禮拜日, 'week (lit. worship) day'.
    nan_xm: ["礼拜日", "le˥˧ pai˨˩ lit̚˦"],  // 礼拜 'week (lit. worship)' + 日 'day', beside the row's 礼拜六 for Saturday.
    nan_zz: ["礼拜日", "le˥˧ pai˨˩ dzit̚˩˨˩"],  // 禮拜 'week (lit. worship)' + 日 'day'; plain 禮拜 also means Sunday.
    wuu: ["礼拜天", "li˨˨ pa˥˥ tʰi˨˩"],
    zh_tw: ["星期天 / 星期日", "ɕiŋ˥ tɕʰi˧˥ tʰjɛn˥ / ɕiŋ˥ tɕʰi˧˥ ʐɨ˥˩"],  // Also 星期日, 禮拜天 and 禮拜日.; second word 星期日: MOE 重編國語辭典修訂本 (moedict) https://www.moedict.tw/%E6%98%9F%E6%9C%9F%E6%97%A5 (2026-12-17)
    ada: ["Hɔgba", "hɔɡba"],
    aja: ["Kwɛshilagbe", "kwɛʃilaɡbe"],
    alt: ["воскресен", "voskreˈsen"],
    bbc: ["Minggu", "miŋɡu"],
    bci: ["Mɔnnɛn", "mɔ̃nɛ̃"],
    bem: ["Pa Mulungu", "pa muluŋɡu"],
    bum: ["Sondô", "sondɔ"],
    cab: ["Dimaasu", "diˈmaːsu"],
    cak: ["domingo", "doˈmiŋɡo"],
    dyu: ["Dimansilon", "dimansilon"],
    gaa: ["Hɔgbaa", "hɔɡbaː"],
    gcf: ["Dimanch", "dimãʃ"],
    gil: ["Taabati", "taːbasi"],
    ig: ["Sọnde", "sɔnde"],
    kam: ["Wakyumwa", "wakjumwa"],
    ki: ["Kiumia", "kiumia"],
    kj: ["Osoondaxa", "osoːndaxa"],
    kri: ["Sɔnde", "ˈsɔnde"],
    lue: ["LyaSondo", "ljasondo"],
    mos: ["Hato", "hato"],
    ng: ["Osoondaha", "osoːndaha"],
    ngu: ["domingo", "doˈmiŋɡo"],
    nia: ["Migu", "miɡu"],
    nyn: ["Sande", "sande"],
    nzi: ["Molɛ", "molɛ"],
    pon: ["Rahn Sarawi", "raːn sarawi"],
    quy: ["domingo", "doˈmiŋɡo"],
    quz: ["domingo", "doˈmiŋɡo"],
    rn: ["ku wa mungu", "ku wa muŋɡu"],
    tiv: ["Lahadi", "lahadi"],
    tll: ["Lushi la lomingu", "luʃi la lomiŋɡu"],
    tsz: ["Domingu", "domiŋɡu"],
    ttj: ["Sande", "sande"],
    tvl: ["Aso Sa", "aso sa"],
    tzh: ["domingo", "domiŋɡo"],
    wls: ["ʻAhotapu", "ʔahotapu"],
    ja_heian: ["日曜", "nitieu"],  // Heian court calendars marked each day with its luminary; Sunday, 日曜 'the sun', was also written 蜜, from Sogdian mīr 'sun'.
    cgg: ["Esande", "esande"],
    nyo: ["Sande", "sande"],
    yao: ["Lyamlungu", "ʎamluŋɡu"],
    ar_sd: ["يوم الاحد", "joːm el aħad"],
    cjy_xz: ["星期下", "ɕiəŋ˧˩˧ tɕʰi˧˩˧ xɑ˥˨"],  // 星期 'week' + 下, the Xinzhou word for Sunday.
    hak_hl: ["禮拜日", "li˥˧ pai˩˩ ŋit˥"],  // Literally 'worship day'; 禮拜 is also the week.
    hak_tw: ["禮拜日", "li˨˦ pai˥˥ ŋit˨"],  // Literally 'worship day'; 禮拜 is also the week.
    nan_hai: ["礼拜日", "li˨˩˧ ɓai˧˥ zit˧"],  // Literally 'worship day'; 礼拜 is also the week. 日 in its colloquial reading.
    nan_qz: ["礼拜日", "le˥˥˦ pai˦˩ lit˨˦"],  // Literally 'worship day'; 礼拜 is also the week.
    wuu_hz: ["礼拜天", "li˥˧ pᴇ˦˦˥ tʰiᴇ̃˧˧"],  // Literally 'worship day'; 礼拜 is also the week.
    wuu_jh: ["星期日", "siŋ˧˧˦ dʑi˧˩˧ ȵiəʔ˨˩˨"],  // 星期 'week' + 日 'day'.
    wuu_nb: ["礼拜日", "li˨˩˧ pa˦˦ ȵiɪʔ˨˨"],  // Literally 'worship day'; 礼拜 is also the week.
    wuu_sz: ["礼拜日", "li˨˧˩ pɑ˥˨˧ ȵiəʔ˧"],  // Literally 'worship day'; 礼拜 is also the week. 日 in its colloquial reading.
    zh_cd: ["星期天", "ɕin˥˥ tɕʰi˨˩ tʰiɛn˥˥"],  // 星期 'week' + 天 'day'.
    zh_db: ["星期天", "ɕiŋ˦ tɕʰi˦ tʰjɛn˦"],  // 星期 'week' + 天 'day'.
    zh_hf: ["礼拜天", "zɿ˨˦ pᴇ˥˩ tʰĩ˨˩˨"],  // Literally 'worship day'; 礼拜 is also the week.
    zh_jiao: ["礼拜天", "li˥˥ pɛ˦˨ tʰiã˨˩˧"],  // Literally 'worship day'; 礼拜 is also the week.
    zh_jn: ["星期天", "ɕiŋ˨˩˧ tɕʰi˨˩˧ tʰiɛ̃˨˩˧"],  // 星期 'week' + 天 'day'.
    zh_km: ["礼拜天", "ni˥˧ pæ˨˩˨ tʰiɛ˦˦"],  // Literally 'worship day'; 礼拜 is also the week.
    zh_lz: ["星期天", "ɕiŋ˧˩ tɕʰi˥˧ tʰiɛn˧˩"],  // 星期 'week' + 天 'day'.
    zh_nj: ["星期天", "ɕiŋ˧˩ tɕʰi˧˩ tʰẽ˧˩"],  // 星期 'week' + 天 'day'.
    zh_tj: ["礼拜天", "li˩˧ pai˥˧ tʰian˨˩"],  // Literally 'worship day'; 礼拜 is also the week.
    zh_wh: ["星期日", "ɕin˥˥ tɕʰi˥˥ ɯ˨˩˧"],  // 星期 'week' + 日 'day'.
    zh_xa: ["星期天", "ɕiŋ˨˩ tɕʰi˨˩ tʰiã˨˩"],  // 星期 'week' + 天 'day'.
    ko_em: ["일요일", "iljoil"],  // The 1897 dictionary lists these planet names beside the missionaries' 쥬일 'Lord's day' and 례ᄇᆡ일 'worship day'.
    ctu: ["domingo", "domiŋɡo"],
    ja_kanbun: ["日曜", "nitɕijoː"],
    kos: ["sacnri", "sɛnri"],  // From English Sunday.
    zh_wenyan_edu: ["日曜", "jɐt˨ jiːu˨"],
    cuk: ["domingo", "domiŋɡo"],
    fud: ["aso tapu", "aso tapu"],
    hns: ["atwaar", "ətʋaːr"],
    jiv: ["tumintin", "tumintin"],
    pau: ["sandei", "sanðei"],
    plg: ["domingo", "domiŋɡo"],
    tar: ["domingo", "domiŋɡo"],
    hwc: ["Sunday", "sʌndeɪ"],
    ium: ["Leiz-Baaix Hnoi", "lei˨˧paːi˨˧ n̥oi˧"],  // Literally 'worship day'.
    ltg: ["svātdīne", "ˈsvaːddʲiːnʲæ"],
    kha: ["sngi U Blei", "sŋi u blei"],
    bsq: ["Sɔ̃́ɖè", "sɔ̃́ɖè"],
    men: ["Lahadi", "lahadi"],
    mhy: ["Miŋgu", "miŋɡu"],
    sas: ["Ahad", "ahad"],
    tay: ["hngawan ryax", "hŋawan rjax"],  // The day of rest.
    anp: ["एतबार", "eːtbaːr"],
    brx: ["रबिबार", "rɔbibar"],
    cnh: ["Zarhpi ni", "zarʔpi ni"],  // Literally 'the great week-day': zarh 'week', pi 'big'.
    hoc: ["ruibar", "ruibar"],  // From Hindi ravivār, the sun's day.
    njo: ["deobar", "deobaɹ"],  // Borrowed from Assamese দেওবাৰ, 'God' plus 'day'.
    cr: ["ᐊᔭᒥᐦᐁᐏ ᑮᓯᑳᐤ", "ajamiheːwi kiːsikaːw"],  // Literally 'prayer day'.
    gag: ["pazar", "paˈzar"],  // The market day, from Persian bāzār.
    tdd: ["ᥖᥣᥘᥣᥒᥰᥘᥨᥭᥱ", "taː˧laːŋ˥loj˩"],  // IDS also van.2 sin.1
    guz: ["Omokubio", "omokuβio"],  // also "holiday"
    akl: ["Dominggo", "doˈmiŋɡo"],  // dictionary also "week"
    krj: ["Dominggo", "domiŋɡo"],
    jra: ["hrơi tơjuh", "hɾəːj tədʒuːh"],  // 'day seven'
    rad: ["hruê kăm", "hrue kam"],  // also hruê kjuh 'day seven'
    rsk: ["нєдзеля", "ɲɛˈdzɛʎa"],
    izh: ["pyhä", "ˈpyhæ"],
    gwc: ["یٞک شمہ", "jak ɕɑmɑ"],
    shu: ["أحد", "ahad"],
    btx: ["Minggu", "miŋɡu"],
    mqy: ["leso Minggu", "ləso miᵑɡu"],
    enf: ["seude deri", "sæudɛ dʲɛri"],  // NorthEuraLex.
    ain: ["トカㇷ゚チュㇷ゚エトホ", "tokaptɕupetoho"],  // NorthEuraLex.
    tkr: ["ваджар", "vadʒar"],  // IDS.
    ale: ["Vaskrisiiniyax̂", "vaskrisiːnijaχ"],  // NorthEuraLex (Dellert et al. 2020, lexibank CLDF), Aleut [ale], concept 480_sunday: Vaskrisiiniya-x́ (review 875: row rebuilt in Alaskan Latin, Eastern)
    hay: ["eilimansi", "eilimansi"],  // Kaji, S. (1998) Haya Vocabulary (ハヤ語語彙集), ILCAA, Tokyo Univ. of Foreign Studies, https://tufs.repo.nii.ac.jp/record/2001.
    fia: ["kilagée", "kilaɡéː"],  // Satzinger 2018, Short Archaeological Wordlist in English, Sudani Arabic and Nobiin (AcrossBorders, web.archive.org copy .
    mfa: ["Ahad", "ahat"],  // SEASITE (Northern Illinois Univ.) Pattani Malay lessons, after Fassler 1966 / OMF 1967.
    vmf: ["Sundich", "ˈsʊndɪç"],  // Wiktionary (en) + Fränkisches Wörterbuch (WBF, BAdW) via Bayerns Dialekte Online.
    psi: ["یک شمبی", "jak ʃambe"],  // Yun, Ju-Hong (2005) Pashai simple word list and texts with English and Pashto (SIL Language and Culture Archives; cited .
    agq: ["tsuʔntsɨ", "tsuʔntsɨ"],  // Unicode CLDR locale data, Aghem (agq), common/main/agq.xml.
    aiw: ["ogenk", "oɡenk"],  // Aaraph-Amraph-Ingliz Kaps'et Keez, Qasstemissi Shirik (Aari-Amharic-English Vocabulary List, 2nd ed., Kyoto Univ., 2023;.
    khq: ["Alhadi", "alhadi"],  // Unicode CLDR locale data, Koyra Chiini (khq), common/main/khq.xml.
    mkz: ["watu-dumingu", "watu dumiŋɡu"],  // Correia, Adérito J. (2011) Describing Makasae: a Trans-New Guinea language of East Timor. PhD thesis, University of West.
    squ: ["Sx̱ex̱elhnát", "sχəχəɬnat"],  // Pincott (2022) Lexical suffixes in Sḵwx̱wú7mesh Sníchim, MA thesis, Simon Fraser University (forms cited from the Squami.
    alq: ["manàdjitàganiwan", "manaːdʒitaːɡaniwan"],  // McGregor, Ernest. Algonquin Pocket Dictionary (Kitigan Zibi Anishinabeg, 2021 ed. of the Algonquin Lexicon), https://kit.
    kqz: ["Kxʼaotseb", "kxʼaotseb"],  // du Plessis, Menán (2018) Kora: A Lost Khoisan Language of the Early Cape and the Gariep (UNISA Press), ch. 6 Kora-Englis.
    zh_sc: ["星期天", "ɕin˥ tɕʰi˨˩ tʰiɛn˥"],  // English Wiktionary 星期天, zh-pron Sichuanese (Chengdu) section "Sichuanese Pinyin: xin1 qi1 tian1 ... Sinological IPA: /ɕin⁵⁵ t͡ɕʰi⁵⁵ tʰiɛn⁵⁵/" https://en.wiktionary.org/wiki/星期天; IPA: Source IPA; the row writes tone 55 as ˥ (星星 ɕin˥ ɕin˥). Note: the row's existing 星期一/星期六 give 期 as tɕʰi˨˩, while the source gives qi1 (˥). Reviewer may want to align them.
    jbo: ["zeldei / nondei", "ˈzeldei / ˈnondei"],  // jbovlaste, entries zeldei and nondei "x1 is a Sunday of week x2 in calendar x3. ... Sunday is either day seven or day zero, depending on your perspective." https://jbovlaste.lojban.org/dict/zeldei; IPA: Regular Lojban spelling, stress on the penultimate syllable; same pattern as the row's pavdei /ˈpavdei/
    vi_han: ["主日", "tɕu˧˩˧ ɲət˨˩"],  // hvdic.thivien.net, Từ điển Hán Nôm, entry 主日 (Từ điển trích dẫn; Từ điển Nguyễn Quốc Hùng) "主日 chủ nhật … 2. Theo Cơ đốc giáo … gọi là “chúa nhật” 主日 ngày của Chúa. — Từ điển Nguyễn Quốc Hùng: Ngày của Chúa, ngày cuối cùng của tuần lễ." https://hvdic.thivien.net/whv/%E4%B8%BB%E6%97%A5; IPA: Sino-Vietnamese reading chủ nhật as given in the dictionary. IPA follows this row's own convention: 主 is hỏi ˧˩˧ (same as 土 tʰo˧˩˧) and 日 is ɲət˨˩, as in the row's 日 / 明日 / 日本 cells. Route: lord, the same word as the vi_nom row's 主日.
    com: ["Puha Tabeeni", "puha tabeːni"],  // Comanche Dictionary (Comanche Nation / SIL, Webonary) "Puha Tabeeni Sunday" https://www.webonary.work/comanche/?s=Sunday&search=Search; IPA: row rule: double vowel = long
    kbp: ["kujuka", "kudʒuka"],  // Dictionnaire kabiye (SIL Togo, Webonary) "kujuka –sɩ [ kujuká, -sɩ ] n.kA, sI • dimanche n.m. ; Kujuka wiye paa anɩ ewoki Ɛsɔ sɛʋ cooci ɖaŋ ta" https://www.webonary.work/kabiye/?s=dimanche&search=Search; IPA: Kabiye orthography j = /dʒ/ (note: the row's spider cell ajaɣ keeps j unchanged in its IPA, so the reviewer may want to make these consistent)
    ff: ["dewo", "dewo"],  // Unicode CLDR common/main/ff.xml (Pular), wide day names; en.wiktionary 'Sunday' translations (Fula, Latin: Dewo, Alet) "<day type="sun">dewo</day> <day type="mon">aaɓnde</day>" https://github.com/unicode-org/cldr/blob/main/common/main/ff.xml; IPA: Regular Fula Latin orthography; same CLDR list as the row's Monday aaɓnde /aːɓnde/
    vls: ["zundag", "ˈzœndɑx"],  // fr.wiktionary, Flamand occidental entry (kaikki.org frwiktionary dump) "zundag (flamand occidental) nom: Dimanche. — \ˈzœndɑx\" https://fr.wiktionary.org/wiki/zundag; IPA: source IPA; same pattern as row moandag /ˈmɔːndɑx
    shy: ["acer", "aʃər"],  // French Wiktionary 'acer' (Chaoui; category Jours de la semaine en chaoui) "== chaoui == Nom: acer — Dimanche." https://fr.wiktionary.org/wiki/acer; IPA: Berber Latin convention used by the row (č = tʃ, so c = ʃ); e→ə
    dzg: ["ladu", "ládʊ̀"],  // Webonary Dazaga–French–English dictionary (SIL Chad) "ladu 1 ládʊ̀ ar. n. dimanche Sunday Yum ladu cûro bêi." https://www.webonary.org/dazaga/; IPA: dictionary transcription
    din: ["aköl nhialic", "akol n̪ialitʃ"],  // Brisco 2006, English to Dinka glossary (entry from Idris 2004, HFI), born-digital PDF at archive.org englishdinkadictionary: 'aköl nhialic : Sunday (HFI)' "Sunday — akol nhialic : Sunday (HFI)" https://archive.org/details/englishdinkadictionary; IPA: Row rules nh = /n̪/ (nhom /n̪om), c = /tʃ/ [verifier: The PDF text spells it aköl. The OCR had dropped the diaeresis. The IPA follows the row rules (nh = /n̪/ like nhial /n̪ial, c = /tʃ/, breathy mark dropped as in]
    ksh: ["Sonndaach", "ˈzonˌdaːx"],  // en.wiktionary 'Sonndaach' (Central Franconian), via kaikki.org "Sonndaach m (plural Sonndaach or Sonndääch) — (most dialects) Sunday; IPA /ˈzonˌdaːx/" https://en.wiktionary.org/wiki/Sonndaach; IPA: Copied from the source's IPA. The variety label is broad ('most dialects' of Central Franconian), so the verifier should confirm this form is used in Kölsch.
    crk: ["ᐊᔭᒥᐦᐁᐏ ᑮᓯᑳᐤ", "ajamiheːwi kiːsikaːw"],  // itwêwina Plains Cree dictionary, entry ayamihêwi-kîsikâw (Wolvengrey, Cree: Words 2001; Maskwacîs Dictionary; Alberta Elders' Cree Dictionary) "ayamihêwi-kîsikâw — 'Sunday [literally: "prayer-day"]' (CW); 'it is Sunday' (AECD); RapidWords: Days of the week"; IPA: SRO phonemic; spelled exactly like the sister cr row's sunday cell and the crk monday cell ᐯᔭᑯ ᑮᓯᑳᐤ (space for the hyphen)
    el_grc: ["κυριακή", "kyːriakɛ̌ː"],  // LSJ (via Logeion) s.v. κυριακός "κῡρι-ακός … II esp. belonging to the Lord (Christ): Κ. δεῖπνον the Lord's Supper, 1 Ep.Cor. 11.20; ἡ Κ. ἡμέρα the Lord's day, Apoc. 1.10" https://logeion.uchicago.edu/%CE%BA%CF%85%CF%81%CE%B9%CE%B1%CE%BA%CF%8C%CF%82; IPA: LSJ marks ῡ long; Attic reconstruction style of the row (υ = y, oxytone final η = ɛ̌ː). Koine/Christian usage; the elliptical ἡ κυριακή (sc. ἡμέρα)
    urh: ["ẹdidjanarode", "ɛdidʒanaɾode"],  // Ukere, Urhobo–English Dictionary (ed. Blench 2005), page image p.11 "edidjanarode n. Sunday" https://archive.org/details/urhobodictionaryweb; IPA: dj = /dʒ/ as in the row (adjan /adʒã/, idjo /idʒo/); r = /ɾ/ [verifier: The page image shows 'ẹdidjanarode n. Sunday' with an under-dotted initial ẹ, listed in the Ẹ section next to ẹdidjana 'week'. The OCR text had dropped the dot.]
    bnn: ["islunghuan", "isluŋhuan"],  // 原住民族語言線上詞典 (ILRDF e-dictionary), 郡群布農語 "islunghuan | 郡群布農語 | 星期日" https://e-dictionary.ilrdf.org.tw/; IPA: row rule ng=ŋ (row madanghas /madaŋhas/)
    pwn: ["pulavai", "pulavai"],  // 原住民族語言線上詞典 (ILRDF e-dictionary), 北排灣語 "pulavai | 北排灣語 | 星期日" https://e-dictionary.ilrdf.org.tw/; IPA: regular orthography, final ai as row cumai /tsumai/
    aau: ["sande", "sande"],  // SIL PNG Abau dictionary (Webonary, abau) "sande [n] Sunday" https://www.webonary.org/abau/; IPA: regular orthography
    osa: ["hą́ąpa wahkǫtáki", "hã́ːpa wahkõtáki"],  // Osage dictionary (Webonary, osage) "𐒹𐒰͘𐓄𐒰 𐓏𐒰𐒼𐓂͘𐓈𐒰𐒼𐒻 [noun] week; Sunday" https://www.webonary.org/osage/; IPA: pronunciation field transliterated; long nasal vowel written as the row writes mį́į. The same phrase also means 'week' (homonym)
    crx: ["dimosdzin", "dimosdzin"],  // Poser, Nak'albun Carrier Dictionary, entry 001105 "Dimosdzin N Sunday. Etymology: Loan from French dimanche plus Carrier dzin. Dimosdzin te 'et ts̲'iyane nalyih. Sunday when then everyone he rests" http://www.nakalbundictionary.org/NakalbunCarrierDictionary/Entries/001105.html; IPA: dictionary IPA [dimosdzin] [verifier: Entry 001105 confirms Dimosdzin N Sunday [dimosdzin]. The surface is lowercased to match the row's monday cell (jimosdzen hukwʼelhʼaz).]
    koy: ["Dzaanhyeet", "tsaːnhjiːt"],  // Eliza Jones, Junior Dictionary for Central Koyukon Athabaskan (1992) "Sunday Dzaanhyeet — It is Sunday. Dzaanhyee hoolaanh."; IPA: Same spelling and IPA as the first word of the row's monday cell, Dzaanhyeet hukkʼodona /tsaːnhjiːt hukʼodona/.
    mic: ["aqantieʼumg", "axəndieːumk"],  // Mi'gmaq/Mi'kmaq Online Talking Dictionary, entry aqantie'umg "aqantie'umg — Translation: Sunday; noun inanimate ... Aqantie'umg na atlasmu'ltimgewei na'gweg. 'Sunday is a day of rest.' Pronunciation Guide: a·hgênn·di·ee·umk"; IPA: From the pronunciation guide a·hgênn·di·ee·umk, read as the row reads these guides: hg = x (paqaʼlatl → baxaːladəl), ê = ə, ee = eː.
    dak: ["Aŋpetuwakaŋ", "ãpetuwakã"],  // J. P. Williamson, An English-Dakota Dictionary (1902), archive.org djvu text "Sunday, n. Aŋpetuwakaŋ. Sunday-school, n. Aŋpetuwakaŋ ..."; IPA: Spelt and transcribed like the row's monday cell Aŋpetutokaheya /ãpetutokaheja/ (same source style, no accents): aŋ = ã.
    ses: ["alhadi", "alhadi"],  // fr.wiktionary alhadi (ses) "=== nom ses === '''alhadi''' # Dimanche."; IPA: regular orthography as row
    pqm: ["sonte", "sonte"],  // Peskotomuhkati-Wolastoqey Language Portal dictionary (pmportal.org) "sonte 1 Sunday, week … (from English, Sunday) … it is Sunday; it is a week" https://pmportal.org/dictionary/search?query=Sunday; IPA: same form style as row Monday kissonte /kissonte/; letters read as written
    th_isan: ["วันอาทิตย์", "wan˧˥˨ʔaː˨˩tʰit̚˦"],  // Typhoon Isan phonetic dictionary + the row's own wednesday cell "Typhoon: วัน w a n ˧˥˨; อาทิตย์ ʔ aː ˨˩ . tʰ i t̚ ˦" https://huggingface.co/datasets/typhoon-ai/isan-phonetic-dictionary; IPA: Typhoon IPA
    ar_iq: ["الأحد", "ilaħħad"],  // Alkalesi, Modern Iraqi Arabic: A Textbook, Days of the Week "yoom l-ahhad Sunday" https://archive.org/details/modern-iraqi-arabic-a-textbook-by-yasin-m-alkalesi; IPA: Textbook transliteration (il-)ahhad. Article written as in the row's السبت issabit [verifier: The word is confirmed: 'yoom l-ahhad Sunday', where the OCR has dropped the dot of ḥ, so ḥḥ = ħħ. The source writes no glottal stop after the article (l-ahhad),]
    ext: ["domingu", "doˈmiŋɡu"],  // Spanish Wiktionary (via kaikki.org eswiktionary, Extremeño) "domingu (sust.) Domingo. /doˈmin.gu/" https://es.wiktionary.org/wiki/domingu; IPA: Stated IPA, with n before g written ŋ
    frp: ["demendze", "dəˈmɛndzə"],  // French Wiktionary (via kaikki.org frwiktionary, Francoprovençal), entry demendze; also listed under demê̱zhe variants "demendze \də.ˈmɛn.d͡zə\ — Dimanche. (valdôtain d'Arnad, Charvensod, Courmayeur, Introd, Valgrisenche)" https://fr.wiktionary.org/wiki/demendze; IPA: Stated IPA (tie bar dropped). Valdôtain form. Savoyard demê̱zhe \də.mɛð\ is another option.
    kjh: ["позырах", "pozɯˈrax"],  // Russian Wiktionary (via Kaikki ruwiktionary extract), Khakas entry 'позырах', category Дни недели/kjh "позырах — Хакасский, существительное: воскресенье (category: Дни недели/kjh)" https://ru.wiktionary.org/wiki/позырах; IPA: Regular Khakas Cyrillic as the row uses it: п=/p/ (пала /paˈla/), ы=/ɯ/, х=/x/, final-syllable stress (тобырах /tobɯˈrax/).
    iu: ["ᓈᑦᓰᖑᔭᖅ", "naːtsiːŋujaq"],  // Tusaalanga (Pirurvik Centre), Inuktitut lesson 12 'Are you working today?' vocabulary "Sunday: naatsiingujaq (ᓈᑦᓰᖑᔭᖅ); Monday: naggajjau (ᓇᒡᒐᔾᔭᐅ) …" https://www.tusaalanga.ca/lesson/12; IPA: The source gives a standard Roman spelling. Mapped as the row does: doubled vowels = long (ᐊᓈᓇ /anaːna/), ng=/ŋ/, q=/q/, ts as in ᐊᓈᓇᑦᓯᐊᖅ /anaːnatsiaq/.
    mai: ["रवि दिन / एतवार", "rəʋi din / eːtʋaːr"],  // Yadav, Maithili-Nepali-English Dictionary (English index) "Sunday रवि दिन [ravi din], एतवार [etavar]" https://archive.org/details/maithili-nepali-english-dictionary; IPA: Romanization in the source plus regular Devanagari reading; एतवार read as in the bho row (eːtʋaːr)
    ho: ["dina helaga", "dina helaɡa"],  // A Dictionary of Police Motu (1961), archive.org police-motu "Sunday: dina helaga, Sandei, guriguri dina; Motu–English: dina helaga: Sabbath, Sunday" https://archive.org/details/police-motu; IPA: Row convention: surface = IPA with g→ɡ (boga /boɡa/)
    wbp: ["palya", "paʎa"],  // Warlpiri Dictionary (Laughren et al.), AuSIL online edition "palya nm. spinifex gum, wax, bee's wax.; adze.; dirty, unwashed, rotten.; Sunday." https://ausil.org.au/Dictionary/Warlpiri/index.htm; IPA: Row orthography rule: ly=ʎ, as in yalyu /jaʎu/
  },
};
