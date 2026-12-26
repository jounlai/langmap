/**
 * Husband — is he simply a man?
 * 
 * PARTIAL WORD (🧪). The twin of wife, and the same test. A cell is man when the
 * row's own source writes husband and man the same, as German Mann, Dutch man and
 * Finnish mies do, and spouse when the row's wife cell is the same form, as
 * Tagalog asawa is. A word of its own is lord when its entry says it also means
 * lord, master or owner (Hindi पति, Thai สามี, Amharic ባል, Hebrew בעל), and house
 * when its etymology is the house (English husband, Old English hūsbonda, a calque
 * of Old Norse húsbóndi). Any other separate word is own, as Spanish marido and
 * Russian муж are. One form with no man word beside it says nothing, so that is
 * unknown, never own. The man forms are the row's NorthEuraLex MAN form and
 * Wiktionary entries whose first sense is 'man'. Routes:
 *   man     the same word as man
 *   spouse  the same word as wife
 *   lord    a word that also means lord, master or owner
 *   house   the master of the house
 *   own     a word of its own
 *   other   another image (Arabic زوج 'one of a yoked pair')
 */
WORDS.husband = {
  partial: true,
  emoji: "🤵",
  label: {
    en: "Husband",
    ja: "夫",
    ko: "남편",
    zh: "丈夫",
    yue: "老公",
    vi: "Chồng",
    th: "สามี",
    id: "Suami",
    hi: "पति",
    de: "Ehemann",
    fr: "Mari",
    it: "Marito",
    es: "Marido",
    es_eu: "Marido",
    es_mx: "Marido",
    pt: "Marido",
    pt_eu: "Marido",
    pt_br: "Marido",
    ru: "Муж",
    uk: "Чоловік",
    ar: "زوج",
    he: "בעל",
    sw: "Mume",
  },
  definition: {
    en: "Husband — a married man, seen from his marriage. In German, Dutch and Finnish he is simply 'man'; in Hindi, Thai and Hebrew the word also means 'lord' or 'owner'; English husband was the master of the house; and Spanish marido and Russian муж are words of their own.",
    ja: "夫 — 結婚した男性を、結婚の側から見た語。ドイツ語・オランダ語・フィンランド語ではただ「男」と言い、ヒンディー語・タイ語・ヘブライ語ではその語が「主人、持ち主」も意味する。英語 husband はもとは「家のあるじ」で、スペイン語 marido やロシア語 муж は独自の語だ。",
    ko: "남편 — 혼인한 남성을 혼인의 쪽에서 부르는 말. 독일어·네덜란드어·핀란드어에서는 그저 '남자'라고 하고, 힌디어·타이어·히브리어에서는 그 낱말이 '주인, 소유자'라는 뜻도 있다. 영어 husband는 본래 '집의 주인'이었고, 스페인어 marido와 러시아어 муж는 따로 있는 낱말이다.",
    zh: "丈夫——从婚姻角度看的已婚男子。德语、荷兰语、芬兰语只说“男人”；印地语、泰语、希伯来语里这个词也指“主人、所有者”；英语 husband 原是“一家之主”；西班牙语 marido 和俄语 муж 则是专门的词。",
    yue: "老公——由婚姻角度睇嘅已婚男子。德文、荷蘭文、芬蘭文只係講「男人」；印地文、泰文、希伯來文入面呢個詞都解「主人、物主」；英文 husband 本來係「一家之主」；西班牙文 marido 同俄文 муж 就係專門嘅詞。",
    vi: "Chồng — người đàn ông đã kết hôn, nhìn từ cuộc hôn nhân. Tiếng Đức, Hà Lan và Phần Lan chỉ nói “đàn ông”; trong tiếng Hindi, Thái và Hebrew từ này còn có nghĩa “chủ, người sở hữu”; tiếng Anh husband vốn là “chủ nhà”; còn tiếng Tây Ban Nha marido và tiếng Nga муж là từ riêng. Tiếng Việt chồng xưa kia chỉ có nghĩa là “đàn ông”.",
    th: "สามี — ชายที่แต่งงานแล้ว มองจากการสมรส ภาษาเยอรมัน ดัตช์ และฟินแลนด์เรียกแค่ว่า “ผู้ชาย” ในภาษาฮินดี ไทย และฮีบรู คำนี้ยังหมายถึง “นาย เจ้าของ” ด้วย ภาษาไทย สามี มาจากบาลี sāmī ภาษาอังกฤษ husband เดิมคือ “เจ้าบ้าน” ส่วนภาษาสเปน marido และรัสเซีย муж เป็นคำเฉพาะ",
    id: "Suami — laki-laki yang menikah, dilihat dari pernikahannya. Bahasa Jerman, Belanda, dan Finlandia hanya berkata “laki-laki”; dalam bahasa Hindi, Thai, dan Ibrani kata ini juga berarti “tuan, pemilik”, dan suami sendiri berasal dari Sanskerta svāmī; Inggris husband dulunya “tuan rumah”; sedangkan Spanyol marido dan Rusia муж adalah kata tersendiri.",
    hi: "पति — विवाहित पुरुष, विवाह की ओर से देखा गया। जर्मन, डच और फ़िनिश में बस 'आदमी' कहते हैं; हिंदी, थाई और हिब्रू में यही शब्द 'स्वामी, मालिक' भी है; अंग्रेज़ी husband मूल में 'घर का मालिक' था; और स्पेनिश marido और रूसी муж अपने अलग शब्द हैं।",
    de: "Ehemann — ein verheirateter Mann, von der Ehe her gesehen. Im Deutschen, Niederländischen und Finnischen ist er einfach „Mann“; im Hindi, Thailändischen und Hebräischen heißt das Wort auch „Herr, Besitzer“; englisch husband war der Herr des Hauses; spanisch marido und russisch муж sind eigene Wörter.",
    fr: "Mari — un homme marié, vu depuis son mariage. En allemand, en néerlandais et en finnois, c'est simplement « homme » ; en hindi, en thaï et en hébreu, le mot veut aussi dire « seigneur, propriétaire » ; l'anglais husband était le maître de la maison ; l'espagnol marido et le russe муж sont des mots à part.",
    it: "Marito — un uomo sposato, visto dal suo matrimonio. In tedesco, olandese e finlandese è semplicemente «uomo»; in hindi, thai ed ebraico la parola significa anche «signore, padrone»; l'inglese husband era il padrone di casa; lo spagnolo marido e il russo муж sono parole a sé.",
    es: "Marido — un hombre casado, visto desde su matrimonio. En alemán, neerlandés y finés es sencillamente «hombre»; en hindi, tailandés y hebreo la palabra también significa «señor, dueño»; el inglés husband era el amo de la casa; el español marido y el ruso муж son palabras propias.",
    es_eu: "Marido — un hombre casado, visto desde su matrimonio. En alemán, neerlandés y finés es sencillamente «hombre»; en hindi, tailandés y hebreo la palabra también significa «señor, dueño»; el inglés husband era el amo de la casa; el español marido y el ruso муж son palabras propias.",
    es_mx: "Marido — un hombre casado, visto desde su matrimonio. En alemán, neerlandés y finés es sencillamente «hombre»; en hindi, tailandés y hebreo la palabra también significa «señor, dueño»; el inglés husband era el amo de la casa; el español marido y el ruso муж son palabras propias.",
    pt: "Marido — um homem casado, visto a partir do casamento. Em alemão, neerlandês e finlandês é simplesmente «homem»; em hindi, tailandês e hebraico a palavra também quer dizer «senhor, dono»; o inglês husband era o dono da casa; o português marido e o russo муж são palavras próprias.",
    pt_eu: "Marido — um homem casado, visto a partir do casamento. Em alemão, neerlandês e finlandês é simplesmente «homem»; em hindi, tailandês e hebraico a palavra também quer dizer «senhor, dono»; o inglês husband era o dono da casa; o português marido e o russo муж são palavras próprias.",
    pt_br: "Marido — um homem casado, visto a partir do casamento. Em alemão, neerlandês e finlandês é simplesmente «homem»; em hindi, tailandês e hebraico a palavra também quer dizer «senhor, dono»; o inglês husband era o dono da casa; o português marido e o russo муж são palavras próprias.",
    ru: "Муж — женатый мужчина, увиденный со стороны брака. В немецком, нидерландском и финском это просто «мужчина»; в хинди, тайском и иврите это слово значит ещё и «господин, владелец»; английское husband было хозяином дома; испанское marido и русское муж — отдельные слова.",
    uk: "Чоловік — одружений чоловік, побачений з боку шлюбу. У німецькій, нідерландській і фінській це просто «чоловік (мужчина)», як і українське чоловік; у гінді, тайській та івриті це слово означає ще й «пан, власник»; англійське husband було господарем дому; іспанське marido і російське муж — окремі слова.",
    ar: "الزوج — الرجل المتزوج منظورًا إليه من جهة زواجه. في الألمانية والهولندية والفنلندية هو «رجل» فحسب؛ وفي الهندية والتايلندية والعبرية تعني الكلمة أيضًا «السيد، المالك»، كالعربية بعل؛ والإنجليزية husband كانت «ربّ البيت»؛ أما العربية زوج فمن الآرامية «النِّير، الزوج من الاثنين».",
    he: "בעל — גבר נשוי, במבט מצד הנישואים. בגרמנית, בהולנדית ובפינית הוא פשוט „גבר”; בהינדי, בתאית ובעברית המילה פירושה גם „אדון, בעלים”; האנגלית husband הייתה „בעל הבית”; והספרדית marido והרוסית муж הן מילים משלהן.",
    sw: "Mume — mwanamume aliyeoa, akitazamwa kutoka upande wa ndoa. Kwa Kijerumani, Kiholanzi na Kifinlandi yeye ni 'mwanamume' tu, kama Kiswahili mume, kifupi cha mwanamume; kwa Kihindi, Kithai na Kiebrania neno hili pia lina maana ya 'bwana, mmiliki'; Kiingereza husband kilikuwa 'bwana wa nyumba'; na Kihispania marido na Kirusi муж ni maneno yao wenyewe.",
  },
  family: {
    bo: "unknown",
    enf: "unknown",
    rut: "unknown",
    lb: "man",
    cic: "man",
    bin: "own",
    trn: "own",
    ayl: "zawj",
    abv: "zawj",
    afb: "man",
    acw: "zawj",
    slr: "own",
    dlg: "man",
    ko: "own",
    vi: "own",
    th: "lord",
    id: "lord",
    ms: "lord",
    hi: "lord",
    sa: "lord",
    bn: "lord",
    ur: "fsautar",
    ta: "own",
    de: "man",
    fr: "maritus",
    it: "maritus",
    es: "maritus",
    pt: "maritus",
    ru: "mozi",
    tr: "xwaja",
    fa: "fsautar",
    tl: "spouse",
    mn: "nokor",
    sah: "man",
    tyv: "own",
    bxr: "own",
    evn: "edi",
    gld: "edi",
    ude: "other",
    yrk: "man",
    nio: "own",
    sel: "own",
    kca: "man",
    ckt: "own",
    itl: "own",
    ykg: "own",
    ket: "own",
    my: "own",
    lo: "phua",
    am: "lord",
    fi: "man",
    el: "spouse",
    nl: "man",
    pl: "mozi",
    szl: "own",
    uk: "man",
    sv: "man",
    no: "own",
    da: "man",
    ro: "spouse",
    ga: "man",
    eu: "own",
    cy: "wiros",
    ka: "own",
    sva: "own",
    hy: "own",
    hyw: "man",
    haw: "man",
    mi: "own",
    orh: "own",
    ceb: "bana",
    ilo: "spouse",
    sd: "own",
    pa: "lord",
    mr: "own",
    gu: "lord",
    te: "lord",
    kn: "lord",
    ml: "bhartr",
    tg: "fsautar",
    ku: "man",
    ckb: "mrtas",
    ps: "man",
    az: "man",
    gag: "xwaja",
    kk: "man",
    mnc: "own",
    ar_eg: "zawj",
    ar_lev: "zawj",
    ar_gulf: "man",
    mey: "zawj",
    mt: "man",
    ha: "own",
    xh: "own",
    ln: "own",
    af: "spouse",
    is: "own",
    br: "man",
    nap: "maritus",
    scn: "maritus",
    vec: "maritus",
    lij: "maritus",
    egl: "maritus",
    ca: "maritus",
    gl: "spouse",
    be: "mozi",
    cs: "spouse",
    sk: "spouse",
    sl: "spouse",
    bg: "man",
    lt: "man",
    lv: "wiros",
    sq: "man",
    aae: "man",
    et: "man",
    bah: "house",
    pap: "spouse",
    rmy: "man",
    tcs: "man",
    hwc: "house",
    se: "own",
    sma: "man",
    smj: "own",
    smn: "own",
    sms: "own",
    sjd: "own",
    vro: "man",
    gn: "men",
    yrl: "men",
    as: "lord",
    or: "lord",
    nn: "own",
    fo: "man",
    sc: "maritus",
    la: "man",
    enm: "house",
    ang: "man",
    cop: "own",
    eo: "spouse",
    ia: "maritus",
    skr: "unknown",
    kru: "other",
    ak: "own",
    mk: "man",
    ff: "man",
    dds: "own",
    tzo: "own",
    jiv: "own",
    acu: "own",
    arn: "own",
    kl: "uyi",
    ce: "own",
    inh: "own",
    av: "own",
    lez: "own",
    dar: "man",
    ddo: "own",
    lbe: "own",
    ady: "own",
    kbd: "man",
    os: "own",
    mni: "own",
    new: "bhartr",
    mdr: "own",
    war: "bana",
    ks: "house",
    kok: "own",
    hsb: "man",
    fur: "man",
    ast: "man",
    fax: "man",
    an: "maritus",
    rup: "man",
    wa: "man",
    kpv: "own",
    koi: "own",
    udm: "man",
    mhr: "own",
    mrj: "own",
    myv: "mrtas",
    mdf: "mrtas",
    krl: "man",
    olo: "own",
    vep: "own",
    liv: "man",
    tt: "man",
    ba: "man",
    ksw: "own",
    ee: "own",
    kr: "man",
    ess: "uyi",
    dsb: "own",
    kw: "wiros",
    mch: "own",
    tob: "spouse",
    plg: "spouse",
    moc: "spouse",
    crt: "own",
    jup: "other",
    mns: "man",
    tsg: "bana",
    hr: "mozi",
    bs: "mozi",
    osp: "maritus",
    mfe: "maritus",
    crs: "maritus",
    gcf: "maritus",
    mnk: "man",
    bqi: "mrtas",
    bsk: "own",
    srn: "man",
    srm: "own",
    blc: "own",
    quz: "qusa",
    quy: "qusa",
    khb: "phua",
    bej: "spouse",
    bdq: "own",
    bbl: "own",
    qxq: "own",
    bew: "lord",
    ltg: "wiros",
    io: "spouse",
    vls: "spouse",
    fkv: "man",
    fit: "man",
    aln: "man",
    en: "house",
    ar: "zawj",
    he: "lord",
    zh: "zhangfu",
    yue: "laogong",
    ja: "wopito",
    sw: "man",
    es_cr: "maritus",
    es_hn: "maritus",
    es_ni: "maritus",
    es_sv: "maritus",
    fr_lu: "maritus",
    fr_cm: "maritus",
    de_lu: "man",
    en_ng2: "house",
    es_bo: "maritus",
    es_py: "maritus",
    es_pa: "maritus",
    en_my: "house",
    en_wls: "house",
    en_jam: "house",
    en_ke: "house",
    fr_sn: "maritus",
    fr_ci: "maritus",
    fr_ht: "maritus",
    pt_mz: "maritus",
    nl_be: "man",
    en_za: "house",
    de_ch: "man",
    pt_ao: "maritus",
    ca_va: "maritus",
    ja_osa: "wopito",
    ja_aom: "wopito",
    ja_hak: "wopito",
    ja_kyo: "wopito",
    ja_hir: "wopito",
    ko_kp: "own",
    ko_bus: "own",
    ko_yb: "own",
    es_mx: "maritus",
    prs: "fsautar",
    en_aave: "house",
    en_nz: "house",
    en_au: "house",
    de_at: "man",
    gsw: "man",
    vmf: "man",
    wae: "man",
    ksh: "man",
    en_south: "house",
    en_in: "house",
    en_ie: "house",
    en_sco: "house",
    en_brum: "house",
    en_wc: "house",
    en_est: "house",
    en_sg: "house",
    fr_qc: "maritus",
    fr_af: "maritus",
    fr_be: "maritus",
    fr_ch: "maritus",
    es_co: "maritus",
    es_cl: "maritus",
    es_ar: "maritus",
    es_cu: "maritus",
    es_pe: "maritus",
    es_an: "maritus",
    ext: "maritus",
    ko_hg: "own",
    ko_jl: "own",
    gsw_w: "man",
    lij_t: "maritus",
    es_pr: "maritus",
    es_do: "maritus",
    es_gt: "maritus",
    es_ec: "maritus",
    es_uy: "maritus",
    es_ve: "maritus",
    ar_qur: "zawj",
    el_grc: "man",
    xpg: "man",
    egy: "own",
    non: "house",
    got: "man",
    cu: "man",
    orv: "man",
    pi: "lord",
    sa_edu: "lord",
    h_vedic: "lord",
    arc: "lord",
    syc: "lord",
    phn: "lord",
    psem: "lord",
    gez: "lord",
    he_mis: "lord",
    hbo: "man",
    akk: "own",
    nci: "man",
    p_ine: "lord",
    p_jpn: "wopito",
    pban: "man",
    paus: "spouse",
    txb: "own",
    fa_clas: "fsautar",
    fro: "maritus",
    fr_class: "maritus",
    es_sgl: "maritus",
    it_dan: "maritus",
    de_lut: "man",
    en_em: "house",
    xct: "own",
    kaw: "man",
    sga: "man",
    hy_grab: "man",
    qwc: "qusa",
    ota: "xwaja",
    xag: "other",
    p_tun: "edi",
    puaz: "kuna",
    el_kath: "man",
    pi_edu: "lord",
    goh: "man",
    gmh: "man",
    ofs: "man",
    osx: "man",
    ptrk: "man",
    pmng: "man",
    zh_yuan: "man",
    zh_wenyan_edu: "man",
    zh_tang: "man",
    och: "man",
    vi_han: "man",
    ojp: "spouse",
    ja_heian: "wopito",
    ja_chu: "wopito",
    ja_edo: "house",
    ja_kanbun: "wopito",
    p_ryu: "wopito",
    ko_mid: "man",
    vi_nom: "own",
    hu: "own",
    uz: "man",
    ky: "own",
    yi: "man",
    oc: "maritus",
    km: "lord",
    ht: "maritus",
    gd: "wiros",
    ug: "man",
    yo: "own",
    aii: "man",
    cv: "own",
    si: "lord",
    fy: "man",
    jv: "laki",
    su: "laki",
    tk: "man",
    zu: "own",
    dv: "own",
    crh: "xwaja",
    vo: "own",
    csb: "man",
    iba: "man",
    mak: "man",
    cbk: "maritus",
    tet: "own",
    hil: "bana",
    qu: "qusa",
    ti: "house",
    xal: "man",
    zza: "mrtas",
    bar: "man",
    sco: "other",
    fj: "own",
    rm: "man",
    kum: "man",
    rw: "man",
    nds: "man",
    pdt: "man",
    ab: "own",
    mnw: "man",
    ami: "own",
    wo: "own",
    sat: "man",
    stq: "man",
    rue: "man",
    lus: "other",
    pdc: "man",
    lad: "maritus",
    aa: "lord",
    lzz: "own",
    tkl: "man",
    bho: "bhartr",
    cho: "man",
    jam: "house",
    ssw: "own",
    alt: "man",
    bm: "man",
    kea: "maritus",
    yua: "iitaam",
    xmf: "own",
    kaa: "own",
    mwl: "man",
    grt: "own",
    ig: "own",
    kjh: "man",
    ain: "own",
    frr: "man",
    rap: "own",
    tao: "man",
    quc: "own",
    rom: "man",
    bug: "laki",
    rgn: "maritus",
    mwr: "lord",
    tzm: "man",
    nhe: "other",
    nd: "own",
    luo: "man",
    nyn: "man",
    eve: "edi",
    iso: "man",
    gun: "men",
    wym: "man",
    cjs: "man",
    ppl: "man",
    bgc: "bhartr",
    toi: "lume",
    pjt: "man",
    win: "own",
    kgp: "own",
    hop: "kuna",
    bor: "own",
    wrh: "own",
    blk: "own",
    kfr: "own",
    sr: "mozi",
    hmn: "own",
    jvn: "laki",
    cdo: "zhangfu",
    cjy: "house",
    cjy_lv: "house",
    cjy_xz: "man",
    cnp: "laogong",
    cpx: "laogong",
    czh: "laogong",
    dng: "zhangfu",
    gan: "laogong",
    hak_cn: "laogong",
    hak_hl: "laogong",
    hak_tw: "laogong",
    hsn: "man",
    hsn_hy: "laogong",
    mnp: "laogong",
    nan: "ong",
    nan_hai: "laogong",
    nan_ph: "ong",
    nan_pn: "ong",
    nan_qz: "ong",
    nan_te: "ong",
    nan_xm: "ong",
    nan_zz: "ong",
    wuu: "man",
    wuu_hz: "laogong",
    wuu_jh: "laogong",
    wuu_nb: "laogong",
    wuu_sz: "man",
    wuu_wz: "laogong",
    yue_dg: "laogong",
    yue_nn: "laogong",
    yue_ts: "laogong",
    yue_zs: "laogong",
    zh_cd: "man",
    zh_cq: "man",
    zh_db: "zhangfu",
    zh_hf: "zhangfu",
    zh_jiao: "other",
    zh_jn: "man",
    zh_kf: "man",
    zh_km: "house",
    zh_lz: "zhangfu",
    zh_nj: "zhangfu",
    zh_sc: "man",
    zh_tj: "zhangfu",
    zh_tw: "laogong",
    zh_wh: "zhangfu",
    zh_xa: "zhangfu",
    zh_zz: "man",
    en_us: "house",
    en_ca: "house",
    en_app: "house",
    en_ph: "house",
    en_ng: "house",
    en_scouse: "house",
    en_geordie: "house",
    en_manc: "house",
    pt_br: "maritus",
    pt_cv: "maritus",
    pt_mo: "maritus",
    vi_c: "own",
    vi_s: "own",
    ja_kg: "wopito",
    ja_sd: "wopito",
    el_koi: "man",
    la_late: "man",
    egy_dem: "own",
    vi_mid: "own",
    mn_cn: "nokor",
    jya: "own",
    mjg: "other",
    mvf: "other",
    peh: "nokor",
    qxs: "own",
    sce: "nokor",
    ahk: "man",
    atb: "own",
    bca: "own",
    blt: "phua",
    bru: "own",
    cja: "own",
    duu: "man",
    ers: "own",
    gqu: "man",
    ii: "own",
    ium: "own",
    jio: "own",
    jiu: "man",
    kdt: "own",
    kjg: "own",
    kmc: "own",
    kxm: "lord",
    lhu: "own",
    lic: "man",
    lis: "own",
    mlm: "own",
    mmd: "own",
    mra: "own",
    nuf: "own",
    nxq: "own",
    pmi: "own",
    shx: "own",
    swi: "own",
    th_isan: "phua",
    agt: "spouse",
    aoz: "man",
    ban: "spouse",
    bik: "spouse",
    bjn: "laki",
    bto: "spouse",
    bts: "own",
    bzg: "spouse",
    cia: "man",
    ckv: "spouse",
    dtp: "spouse",
    gor: "own",
    ivv: "spouse",
    ljp: "laki",
    mad: "laki",
    mdh: "spouse",
    min: "laki",
    mrw: "spouse",
    mui: "laki",
    nij: "bana",
    pag: "spouse",
    pam: "spouse",
    pyu: "spouse",
    pzh: "man",
    sas: "man",
    sda: "man",
    ssf: "man",
    szy: "spouse",
    tay: "man",
    trv: "man",
    tsu: "spouse",
    acn: "own",
    bgq: "house",
    bhb: "man",
    clk: "man",
    dz: "own",
    kac: "lord",
    kgg: "own",
    kha: "spouse",
    lif: "own",
    nag: "man",
    njo: "house",
    nzm: "own",
    rkt: "bhartr",
    sip: "own",
    thr: "own",
    tsj: "spouse",
    twm: "own",
    xkz: "own",
    ace: "laki",
    hne: "house",
    kxv: "own",
    nia: "spouse",
    pwo: "own",
    rhg: "lord",
    myz: "lord",
    sux: "spouse",
    uga: "man",
    xpu: "man",
    ave: "lord",
    kho: "fsautar",
    sog: "wiros",
    ja_mvi: "wopito",
    ja_oki: "wopito",
    kim: "man",
    ko_jeju: "own",
    yux: "other",
    h_tagalog: "spouse",
    obr: "own",
    abq: "man",
    ani: "man",
    aqc: "man",
    bal: "man",
    huz: "own",
    khv: "own",
    khw: "man",
    nog: "man",
    pnb: "lord",
    yai: "wiros",
    cmg: "man",
    xng: "man",
    xqa: "lord",
    ko_em: "own",
    agx: "own",
    ar_jo: "zawj",
    ar_ps: "zawj",
    azb: "man",
    bdk: "man",
    jpr: "fsautar",
    kjj: "own",
    kry: "man",
    sdh: "fsautar",
    ssy: "own",
    tab: "own",
    tig: "own",
    tkr: "man",
    tru: "man",
    udi: "man",
    pmh: "lord",
    dje: "own",
    gha: "man",
    kab: "man",
    mlq: "man",
    rif: "man",
    ses: "own",
    shi: "man",
    siz: "man",
    snk: "own",
    ttq: "man",
    zgh: "man",
    mga: "man",
    ohu: "own",
    dag: "own",
    deg: "own",
    dnj: "own",
    dyu: "man",
    efi: "own",
    fon: "own",
    izz: "own",
    kbp: "own",
    kpe: "man",
    kri: "man",
    maw: "own",
    spp: "own",
    sus: "own",
    urh: "man",
    tpn: "men",
    p_jpk: "wopito",
    pkar: "man",
    ach: "own",
    bem: "lume",
    bum: "own",
    cgg: "own",
    kam: "man",
    kde: "man",
    kg: "man",
    ki: "own",
    ksb: "man",
    lua: "man",
    nyo: "own",
    om: "own",
    rim: "man",
    rn: "man",
    sbp: "man",
    sg: "man",
    so: "man",
    tll: "own",
    wal: "own",
    xed: "own",
    her: "man",
    kj: "own",
    loz: "man",
    mg: "spouse",
    nbl: "man",
    ng: "own",
    nmn: "man",
    nso: "man",
    ny: "man",
    seh: "man",
    sn: "man",
    swb: "lume",
    ts: "own",
    umb: "man",
    ve: "man",
    lmo: "maritus",
    pms: "maritus",
    acf: "maritus",
    djk: "man",
    gcr: "maritus",
    gv: "man",
    ie: "maritus",
    uby: "own",
    vot: "man",
    agu: "iitaam",
    bzj: "house",
    cab: "spouse",
    chf: "spouse",
    ctu: "own",
    hch: "kuna",
    huv: "own",
    itz: "iitaam",
    kek: "own",
    mam: "iitaam",
    maz: "own",
    mix: "own",
    nhw: "other",
    ote: "own",
    otq: "own",
    poh: "own",
    tar: "kuna",
    toc: "own",
    tsz: "own",
    tzh: "other",
    zap: "spouse",
    abe: "spouse",
    arp: "own",
    cr: "man",
    esu: "uyi",
    hai: "own",
    hup: "own",
    iu: "uyi",
    jbo: "spouse",
    mic: "man",
    nv: "man",
    oj: "own",
    tlh: "own",
    tok: "man",
    tsi: "spouse",
    yur: "own",
    agr: "own",
    ay: "man",
    cag: "spouse",
    cak: "own",
    cni: "own",
    cuk: "own",
    emp: "spouse",
    guc: "spouse",
    gum: "own",
    guu: "own",
    kpj: "man",
    niu: "man",
    pbb: "own",
    pkp: "man",
    pmt: "man",
    rar: "man",
    shp: "own",
    sm: "man",
    tca: "own",
    to: "spouse",
    tpy: "own",
    tue: "own",
    ty: "man",
    xav: "spouse",
    aau: "man",
    abs: "other",
    aer: "spouse",
    bzh: "own",
    ch: "spouse",
    dbl: "own",
    djr: "own",
    emi: "man",
    enq: "man",
    fai: "own",
    ho: "spouse",
    hot: "own",
    hui: "man",
    mai: "lord",
    meu: "spouse",
    nys: "spouse",
    pcm: "house",
    pis: "house",
    pmy: "lord",
    pon: "spouse",
    roo: "spouse",
    rtm: "own",
    syl: "own",
    tiw: "spouse",
    tpi: "man",
    wbp: "spouse",
    woe: "spouse",
    yap: "own",
    yle: "own",
    nch: "other",
    mcf: "own",
    ar_lb: "zawj",
    ar_ma: "man",
    ar_sy: "zawj",
    ar_tn: "man",
    arq: "man",
    mxv: "own",
    rki: "own",
    yao: "spouse",
    th_n: "phua",
    ttj: "own",
    bci: "own",
    chy: "spouse",
    co: "maritus",
    mer: "own",
    mus: "own",
    nzi: "own",
    tvl: "spouse",
    crx: "own",
    gym: "spouse",
    tcy: "own",
    wls: "spouse",
    ada: "own",
    aja: "own",
    gaa: "own",
    mos: "own",
    tiv: "man",
    bla: "own",
    pot: "own",
    cro: "own",
    nrf_gg: "man",
    pt_gw: "maritus",
    rmf: "man",
    lg: "lord",
    nez: "man",
    omc: "man",
    din: "man",
    ndc: "man",
    sid: "house",
    akb: "man",
    bi: "house",
    gil: "spouse",
    pau: "spouse",
    shn: "phua",
    doi: "house",
    toj: "own",
    bxd: "own",
    za: "man",
    ja_rys: "wopito",
    ar_sd: "man",
    usp: "own",
    kos: "other",
    koy: "own",
    bzd: "man",
    dak: "own",
    fud: "spouse",
    hns: "lord",
    kln: "own",
    mrq: "man",
    nus: "own",
    suk: "own",
    teo: "man",
    awa: "lord",
    gbm: "man",
    lkt: "own",
    mas: "man",
    prk: "own",
    rcf: "maritus",
    ter: "own",
    xnr: "lord",
    krc: "man",
    mzh: "spouse",
    kmh: "man",
    kmb: "lume",
    kqn: "lume",
    tum: "lord",
    bnn: "man",
    cnh: "own",
    hoc: "man",
    unr: "man",
    apw: "own",
    chb: "own",
    piu: "spouse",
    li: "man",
    tdd: "phua",
    guz: "man",
    hay: "man",
    akl: "spouse",
    krj: "bana",
    ibg: "spouse",
    jra: "man",
    rad: "own",
    rsk: "mozi",
    izh: "man",
    gwc: "own",
    hac: "mrtas",
    shu: "zawj",
    btx: "own",
    mqy: "man",
    sxn: "spouse",
    ets: "own",
    kjp: "own",
    luz: "mrtas",
    psi: "unknown",
    mwk: "man",
    adi: "man",
    aiw: "unknown",
    alq: "spouse",
    kqz: "unknown",
    en_yk: "house",
    oar: "lord",
    zh_jh: "zhangfu",
    ale: "other",
    crk: "man",
    pal: "fsautar",
    p_hmx: "own",
    ngu: "other",
    naq: "other",
    cng: "own",
    frr_amr: "man",
    auj: "man",
    ruq: "man",
    zh_han: "wopito",
    dru: "own",
    nhx: "own",
    ik: "uyi",
    dsh: "own",
    cay: "spouse",
    ar_ye: "zawj",
    ne: "own",
    p_sit: "man",
    ar_iq: "zawj",
    pcc: "own",
    anp: "own",
    dtp_kzj: "spouse",
    p_dra: "own",
    p_kor: "own",
    st: "man",
    ibb: "own",
    ngl: "unknown",
    bbc: "own",
    srr: "unknown",
    tem: "unknown",
    zne: "man",
    pnt: "unknown",
    tly: "fsautar",
    gsw_als: "man",
    xsr: "unknown",
    ygr: "own",
  },
  family2: {
    zh_tw: "other",
    zh_lz: "man",
    zh_hf: "man",
    om: "house",
    my: "man",
    kn: "own",
    no: "man",
    nn: "man",
    es: "spouse",
  },
  routes: {
    man: {"color":"#2563eb","emoji":"👨","en":"the same word as man","ja":"「男」と同じ語","ko":"'남자'와 같은 낱말","zh":"与“男人”同一个词","yue":"同「男人」同一個詞","vi":"cùng một từ với 'đàn ông'","th":"คำเดียวกับ 'ผู้ชาย'","id":"kata yang sama dengan 'laki-laki'","hi":"'आदमी' वाला ही शब्द","de":"dasselbe Wort wie Mann","fr":"le même mot qu'homme","it":"la stessa parola di uomo","es":"la misma palabra que hombre","pt":"a mesma palavra que homem","ru":"то же слово, что «мужчина»","uk":"те саме слово, що «чоловік (мужчина)»","ar":"الكلمة نفسها لـ«رجل»","he":"אותה מילה כמו „גבר”","sw":"neno lile lile la 'mwanamume'"},
    spouse: {"color":"#0891b2","emoji":"💞","en":"the same word as wife","ja":"「妻」と同じ語","ko":"'아내'와 같은 낱말","zh":"与“妻子”同一个词","yue":"同「老婆」同一個詞","vi":"cùng một từ với 'vợ'","th":"คำเดียวกับ 'ภรรยา'","id":"kata yang sama dengan 'istri'","hi":"'पत्नी' वाला ही शब्द","de":"dasselbe Wort wie Ehefrau","fr":"le même mot qu'épouse","it":"la stessa parola di moglie","es":"la misma palabra que esposa","pt":"a mesma palavra que esposa","ru":"то же слово, что «жена»","uk":"те саме слово, що «дружина»","ar":"الكلمة نفسها لـ«زوجة»","he":"אותה מילה כמו „אישה (רעיה)”","sw":"neno lile lile la 'mke'"},
    lord: {"color":"#d97706","emoji":"👑","en":"a word that also means lord, master or owner","ja":"「主人、あるじ、持ち主」も意味する語","ko":"'주인, 소유자'라는 뜻도 있는 낱말","zh":"也指“主人、所有者”的词","yue":"都解「主人、物主」嘅詞","vi":"từ còn có nghĩa 'chủ, người sở hữu'","th":"คำที่หมายถึง 'นาย เจ้าของ' ด้วย","id":"kata yang juga berarti 'tuan, pemilik'","hi":"शब्द जो 'स्वामी, मालिक' भी है","de":"ein Wort, das auch Herr oder Besitzer heißt","fr":"un mot qui veut aussi dire seigneur ou propriétaire","it":"una parola che significa anche signore o padrone","es":"una palabra que también significa señor o dueño","pt":"uma palavra que também quer dizer senhor ou dono","ru":"слово, означающее также «господин, владелец»","uk":"слово, що означає також «пан, власник»","ar":"كلمة تعني أيضًا السيد أو المالك","he":"מילה שפירושה גם אדון או בעלים","sw":"neno linalomaanisha pia bwana au mmiliki"},
    house: {"color":"#b45309","emoji":"🏠","en":"the master of the house (husband)","ja":"家のあるじ（husband）","ko":"집의 주인 (husband)","zh":"一家之主（husband）","yue":"一家之主（husband）","vi":"chủ nhà (husband)","th":"เจ้าบ้าน (husband)","id":"tuan rumah (husband)","hi":"घर का मालिक (husband)","de":"der Herr des Hauses (husband)","fr":"le maître de la maison (husband)","it":"il padrone di casa (husband)","es":"el amo de la casa (husband)","pt":"o dono da casa (husband)","ru":"хозяин дома (husband)","uk":"господар дому (husband)","ar":"ربّ البيت (husband)","he":"בעל הבית (husband)","sw":"bwana wa nyumba (husband)"},
    maritus: {"color":"#be185d","emoji":"💍","en":"Latin marītus (mari, marido, marito)","ja":"ラテン語 marītus (mari, marido, marito)","ko":"라틴어 marītus (mari, marido, marito)","zh":"拉丁语 marītus (mari, marido, marito)","yue":"拉丁語 marītus (mari, marido, marito)","vi":"tiếng Latinh marītus (mari, marido, marito)","th":"ภาษาละติน marītus (mari, marido, marito)","id":"bahasa Latin marītus (mari, marido, marito)","hi":"लैटिन marītus (mari, marido, marito)","de":"lateinisch marītus (mari, marido, marito)","fr":"le latin marītus (mari, marido, marito)","it":"il latino marītus (mari, marido, marito)","es":"el latín marītus (mari, marido, marito)","pt":"o latim marītus (mari, marido, marito)","ru":"латинское marītus (mari, marido, marito)","uk":"латинське marītus (mari, marido, marito)","ar":"اللاتينية marītus (mari، marido، marito)","he":"הלטינית marītus (mari, marido, marito)","sw":"Kilatini marītus (mari, marido, marito)"},
    zawj: {"color":"#4f46e5","emoji":"🌙","en":"Arabic زوج (زوج, جوز)","ja":"アラビア語 زوج (زوج, جوز)","ko":"아랍어 زوج (زوج, جوز)","zh":"阿拉伯语 زوج (زوج, جوز)","yue":"阿拉伯語 زوج (زوج, جوز)","vi":"tiếng Ả Rập زوج (زوج, جوز)","th":"ภาษาอาหรับ زوج (زوج, جوز)","id":"bahasa Arab زوج (زوج, جوز)","hi":"अरबी زوج (زوج, جوز)","de":"arabisch زوج (زوج, جوز)","fr":"l'arabe زوج (زوج, جوز)","it":"l'arabo زوج (زوج, جوز)","es":"el árabe زوج (زوج, جوز)","pt":"o árabe زوج (زوج, جوز)","ru":"арабское زوج (زوج, جوز)","uk":"арабське زوج (زوج, جوز)","ar":"العربية زوج (زوج، جوز)","he":"הערבית زوج (زوج, جوز)","sw":"Kiarabu زوج (زوج, جوز)"},
    fsautar: {"color":"#ea580c","emoji":"🐄","en":"Proto-Iranian *fšautar (شوهر, شۊ, 𑀓𑁆𑀱𑀼𑀁𑀤𑀅)","ja":"イラン祖語 *fšautar (شوهر, شۊ, 𑀓𑁆𑀱𑀼𑀁𑀤𑀅)","ko":"이란 조어 *fšautar (شوهر, شۊ, 𑀓𑁆𑀱𑀼𑀁𑀤𑀅)","zh":"原始伊朗语 *fšautar (شوهر, شۊ, 𑀓𑁆𑀱𑀼𑀁𑀤𑀅)","yue":"原始伊朗語 *fšautar (شوهر, شۊ, 𑀓𑁆𑀱𑀼𑀁𑀤𑀅)","vi":"tiếng Iran nguyên thủy *fšautar (شوهر, شۊ, 𑀓𑁆𑀱𑀼𑀁𑀤𑀅)","th":"ภาษาอิหร่านดั้งเดิม *fšautar (شوهر, شۊ, 𑀓𑁆𑀱𑀼𑀁𑀤𑀅)","id":"Proto-Iran *fšautar (شوهر, شۊ, 𑀓𑁆𑀱𑀼𑀁𑀤𑀅)","hi":"आदि-ईरानी *fšautar (شوهر, شۊ, 𑀓𑁆𑀱𑀼𑀁𑀤𑀅)","de":"uriranisch *fšautar (شوهر, شۊ, 𑀓𑁆𑀱𑀼𑀁𑀤𑀅)","fr":"le proto-iranien *fšautar (شوهر, شۊ, 𑀓𑁆𑀱𑀼𑀁𑀤𑀅)","it":"il protoiranico *fšautar (شوهر, شۊ, 𑀓𑁆𑀱𑀼𑀁𑀤𑀅)","es":"el protoiranio *fšautar (شوهر, شۊ, 𑀓𑁆𑀱𑀼𑀁𑀤𑀅)","pt":"o proto-iraniano *fšautar (شوهر, شۊ, 𑀓𑁆𑀱𑀼𑀁𑀤𑀅)","ru":"праиранское *fšautar (شوهر, شۊ, 𑀓𑁆𑀱𑀼𑀁𑀤𑀅)","uk":"праіранське *fšautar (شوهر, شۊ, 𑀓𑁆𑀱𑀼𑀁𑀤𑀅)","ar":"الإيرانية الأم *fšautar (شوهر، شۊ، 𑀓𑁆𑀱𑀼𑀁𑀤𑀅)","he":"הפרוטו-איראנית *fšautar (شوهر, شۊ, 𑀓𑁆𑀱𑀼𑀁𑀤𑀅)","sw":"Kiirani asilia *fšautar (شوهر, شۊ, 𑀓𑁆𑀱𑀼𑀁𑀤𑀅)"},
    wiros: {"color":"#dc2626","emoji":"🛡️","en":"Proto-Indo-European *wiHrós (vīrs, gŵr, vir)","ja":"印欧祖語 *wiHrós (vīrs, gŵr, vir)","ko":"인도유럽 조어 *wiHrós (vīrs, gŵr, vir)","zh":"原始印欧语 *wiHrós (vīrs, gŵr, vir)","yue":"原始印歐語 *wiHrós (vīrs, gŵr, vir)","vi":"tiếng Ấn-Âu nguyên thủy *wiHrós (vīrs, gŵr, vir)","th":"ภาษาอินโด-ยูโรเปียนดั้งเดิม *wiHrós (vīrs, gŵr, vir)","id":"Proto-Indo-Eropa *wiHrós (vīrs, gŵr, vir)","hi":"आदि-हिंद-यूरोपीय *wiHrós (vīrs, gŵr, vir)","de":"urindogermanisch *wiHrós (vīrs, gŵr, vir)","fr":"le proto-indo-européen *wiHrós (vīrs, gŵr, vir)","it":"il protoindoeuropeo *wiHrós (vīrs, gŵr, vir)","es":"el protoindoeuropeo *wiHrós (vīrs, gŵr, vir)","pt":"o proto-indo-europeu *wiHrós (vīrs, gŵr, vir)","ru":"праиндоевропейское *wiHrós (vīrs, gŵr, vir)","uk":"праіндоєвропейське *wiHrós (vīrs, gŵr, vir)","ar":"الهندية الأوروبية الأم *wiHrós (vīrs، gŵr، vir)","he":"הפרוטו-הודו-אירופית *wiHrós (vīrs, gŵr, vir)","sw":"Kihindi-Kiulaya asilia *wiHrós (vīrs, gŵr, vir)"},
    mozi: {"color":"#0d9488","emoji":"🌾","en":"Proto-Slavic *mǫžь (муж, mąż, muž)","ja":"スラヴ祖語 *mǫžь (муж, mąż, muž)","ko":"슬라브 조어 *mǫžь (муж, mąż, muž)","zh":"原始斯拉夫语 *mǫžь (муж, mąż, muž)","yue":"原始斯拉夫語 *mǫžь (муж, mąż, muž)","vi":"tiếng Slav nguyên thủy *mǫžь (муж, mąż, muž)","th":"ภาษาสลาวิกดั้งเดิม *mǫžь (муж, mąż, muž)","id":"Proto-Slavia *mǫžь (муж, mąż, muž)","hi":"आदि-स्लाव *mǫžь (муж, mąż, muž)","de":"urslawisch *mǫžь (муж, mąż, muž)","fr":"le proto-slave *mǫžь (муж, mąż, muž)","it":"il protoslavo *mǫžь (муж, mąż, muž)","es":"el protoeslavo *mǫžь (муж, mąż, muž)","pt":"o proto-eslavo *mǫžь (муж, mąż, muž)","ru":"праславянское *mǫžь (муж, mąż, muž)","uk":"праслов'янське *mǫžь (муж, mąż, muž)","ar":"السلافية الأم *mǫžь (муж، mąż، muž)","he":"הפרוטו-סלאבית *mǫžь (муж, mąż, muž)","sw":"Kislavoni asilia *mǫžь (муж, mąż, muž)"},
    mrtas: {"color":"#b91c1c","emoji":"⚱️","en":"Proto-Indo-Iranian *mr̥tás (мирде, mêrde, مێرد)","ja":"インド・イラン祖語 *mr̥tás (мирде, mêrde, مێرد)","ko":"인도이란 조어 *mr̥tás (мирде, mêrde, مێرد)","zh":"原始印度-伊朗语 *mr̥tás (мирде, mêrde, مێرد)","yue":"原始印度-伊朗語 *mr̥tás (мирде, mêrde, مێرد)","vi":"tiếng Ấn-Iran nguyên thủy *mr̥tás (мирде, mêrde, مێرد)","th":"ภาษาอินโด-อิหร่านดั้งเดิม *mr̥tás (мирде, mêrde, مێرد)","id":"Proto-Indo-Iran *mr̥tás (мирде, mêrde, مێرد)","hi":"आदि-हिंद-ईरानी *mr̥tás (мирде, mêrde, مێرد)","de":"urindoiranisch *mr̥tás (мирде, mêrde, مێرد)","fr":"le proto-indo-iranien *mr̥tás (мирде, mêrde, مێرد)","it":"il protoindoiranico *mr̥tás (мирде, mêrde, مێرد)","es":"el protoindoiranio *mr̥tás (мирде, mêrde, مێرد)","pt":"o proto-indo-iraniano *mr̥tás (мирде, mêrde, مێرد)","ru":"праиндоиранское *mr̥tás (мирде, mêrde, مێرد)","uk":"праіндоіранське *mr̥tás (мирде, mêrde, مێرد)","ar":"الهندية الإيرانية الأم *mr̥tás (мирде، mêrde، مێرد)","he":"הפרוטו-הודו-איראנית *mr̥tás (мирде, mêrde, مێرد)","sw":"Kihindi-Kiirani asilia *mr̥tás (мирде, mêrde, مێرد)"},
    xwaja: {"color":"#16a34a","emoji":"🎩","en":"Persian خواجه (koca, qoca, قوجه)","ja":"ペルシア語 خواجه (koca, qoca, قوجه)","ko":"페르시아어 خواجه (koca, qoca, قوجه)","zh":"波斯语 خواجه (koca, qoca, قوجه)","yue":"波斯語 خواجه (koca, qoca, قوجه)","vi":"tiếng Ba Tư خواجه (koca, qoca, قوجه)","th":"ภาษาเปอร์เซีย خواجه (koca, qoca, قوجه)","id":"bahasa Persia خواجه (koca, qoca, قوجه)","hi":"फ़ारसी خواجه (koca, qoca, قوجه)","de":"persisch خواجه (koca, qoca, قوجه)","fr":"le persan خواجه (koca, qoca, قوجه)","it":"il persiano خواجه (koca, qoca, قوجه)","es":"el persa خواجه (koca, qoca, قوجه)","pt":"o persa خواجه (koca, qoca, قوجه)","ru":"персидское خواجه (koca, qoca, قوجه)","uk":"перське خواجه (koca, qoca, قوجه)","ar":"الفارسية خواجه (koca، qoca، قوجه)","he":"הפרסית خواجه (koca, qoca, قوجه)","sw":"Kiajemi خواجه (koca, qoca, قوجه)"},
    nokor: {"color":"#1d4ed8","emoji":"🤝","en":"Proto-Mongolic *nökür (нөхөр, nokor, nokie)","ja":"モンゴル祖語 *nökür (нөхөр, nokor, nokie)","ko":"몽골 조어 *nökür (нөхөр, nokor, nokie)","zh":"原始蒙古语 *nökür (нөхөр, nokor, nokie)","yue":"原始蒙古語 *nökür (нөхөр, nokor, nokie)","vi":"tiếng Mông Cổ nguyên thủy *nökür (нөхөр, nokor, nokie)","th":"ภาษามองโกลดั้งเดิม *nökür (нөхөр, nokor, nokie)","id":"Proto-Mongol *nökür (нөхөр, nokor, nokie)","hi":"आदि-मंगोल *nökür (нөхөр, nokor, nokie)","de":"urmongolisch *nökür (нөхөр, nokor, nokie)","fr":"le proto-mongol *nökür (нөхөр, nokor, nokie)","it":"il protomongolico *nökür (нөхөр, nokor, nokie)","es":"el protomongólico *nökür (нөхөр, nokor, nokie)","pt":"o proto-mongólico *nökür (нөхөр, nokor, nokie)","ru":"прамонгольское *nökür (нөхөр, nokor, nokie)","uk":"прамонгольське *nökür (нөхөр, nokor, nokie)","ar":"المغولية الأم *nökür (нөхөр، nokor، nokie)","he":"הפרוטו-מונגולית *nökür (нөхөр, nokor, nokie)","sw":"Kimongolia asilia *nökür (нөхөр, nokor, nokie)"},
    edi: {"color":"#9333ea","emoji":"🦌","en":"Proto-Tungusic *edī (эды, эди)","ja":"ツングース祖語 *edī (эды, эди)","ko":"퉁구스 조어 *edī (эды, эди)","zh":"原始通古斯语 *edī (эды, эди)","yue":"原始通古斯語 *edī (эды, эди)","vi":"tiếng Tungus nguyên thủy *edī (эды, эди)","th":"ภาษาตุงกุสดั้งเดิม *edī (эды, эди)","id":"Proto-Tungus *edī (эды, эди)","hi":"आदि-तुंगुसी *edī (эды, эди)","de":"urtungusisch *edī (эды, эди)","fr":"le proto-toungouse *edī (эды, эди)","it":"il prototunguso *edī (эды, эди)","es":"el prototungús *edī (эды, эди)","pt":"o proto-tungúsico *edī (эды, эди)","ru":"пратунгусское *edī (эды, эди)","uk":"пратунгуське *edī (эды, эди)","ar":"التنغوسية الأم *edī (эды، эди)","he":"הפרוטו-טונגוסית *edī (эды, эди)","sw":"Kitungusi asilia *edī (эды, эди)"},
    phua: {"color":"#64748b","emoji":"🛶","en":"Proto-Southwestern Tai *pʰuəᴬ (ຜົວ, ผัว, ၽူဝ်)","ja":"南西タイ祖語 *pʰuəᴬ (ຜົວ, ผัว, ၽူဝ်)","ko":"서남 타이 조어 *pʰuəᴬ (ຜົວ, ผัว, ၽူဝ်)","zh":"原始西南台语 *pʰuəᴬ (ຜົວ, ผัว, ၽူဝ်)","yue":"原始西南台語 *pʰuəᴬ (ຜົວ, ผัว, ၽူဝ်)","vi":"tiếng Tày Tây Nam nguyên thủy *pʰuəᴬ (ຜົວ, ผัว, ၽူဝ်)","th":"ภาษาไทตะวันตกเฉียงใต้ดั้งเดิม *pʰuəᴬ (ຜົວ, ผัว, ၽူဝ်)","id":"Proto-Tai Barat Daya *pʰuəᴬ (ຜົວ, ผัว, ၽူဝ်)","hi":"आदि-दक्षिण-पश्चिमी ताई *pʰuəᴬ (ຜົວ, ผัว, ၽူဝ်)","de":"ursüdwesttai *pʰuəᴬ (ຜົວ, ผัว, ၽူဝ်)","fr":"le proto-taï du Sud-Ouest *pʰuəᴬ (ຜົວ, ผัว, ၽူဝ်)","it":"il proto-tai sudoccidentale *pʰuəᴬ (ຜົວ, ผัว, ၽူဝ်)","es":"el proto-tai suroccidental *pʰuəᴬ (ຜົວ, ผัว, ၽူဝ်)","pt":"o proto-tai do sudoeste *pʰuəᴬ (ຜົວ, ผัว, ၽူဝ်)","ru":"праюгозападнотайское *pʰuəᴬ (ຜົວ, ผัว, ၽူဝ်)","uk":"праюгозахіднотайське *pʰuəᴬ (ຜົວ, ผัว, ၽူဝ်)","ar":"التاي الجنوبية الغربية الأم *pʰuəᴬ (ຜົວ، ผัว، ၽူဝ်)","he":"הפרוטו-טאי הדרום-מערבית *pʰuəᴬ (ຜົວ, ผัว, ၽူဝ်)","sw":"Kitai cha kusini-magharibi asilia *pʰuəᴬ (ຜົວ, ผัว, ၽူဝ်)"},
    laki: {"color":"#a16207","emoji":"🌴","en":"Proto-Malayo-Polynesian *laki (laki, salaki, lake)","ja":"マレー・ポリネシア祖語 *laki (laki, salaki, lake)","ko":"말레이폴리네시아 조어 *laki (laki, salaki, lake)","zh":"原始马来-波利尼西亚语 *laki (laki, salaki, lake)","yue":"原始馬來-玻里尼西亞語 *laki (laki, salaki, lake)","vi":"tiếng Mã Lai-Đa Đảo nguyên thủy *laki (laki, salaki, lake)","th":"ภาษามลายู-พอลินีเชียนดั้งเดิม *laki (laki, salaki, lake)","id":"Proto-Melayu-Polinesia *laki (laki, salaki, lake)","hi":"आदि-मलय-पॉलिनेशियाई *laki (laki, salaki, lake)","de":"urmalaiopolynesisch *laki (laki, salaki, lake)","fr":"le proto-malayo-polynésien *laki (laki, salaki, lake)","it":"il protomaleo-polinesiaco *laki (laki, salaki, lake)","es":"el protomalayo-polinesio *laki (laki, salaki, lake)","pt":"o proto-malaio-polinésio *laki (laki, salaki, lake)","ru":"прамалайско-полинезийское *laki (laki, salaki, lake)","uk":"прамалайсько-полінезійське *laki (laki, salaki, lake)","ar":"الملايوية البولينيزية الأم *laki (laki، salaki، lake)","he":"הפרוטו-מלאו-פולינזית *laki (laki, salaki, lake)","sw":"Kimalayo-Polinesia asilia *laki (laki, salaki, lake)"},
    bana: {"color":"#15803d","emoji":"🥥","en":"Proto-Austronesian *baNaS (bana)","ja":"オーストロネシア祖語 *baNaS (bana)","ko":"오스트로네시아 조어 *baNaS (bana)","zh":"原始南岛语 *baNaS (bana)","yue":"原始南島語 *baNaS (bana)","vi":"tiếng Nam Đảo nguyên thủy *baNaS (bana)","th":"ภาษาออสโตรนีเซียนดั้งเดิม *baNaS (bana)","id":"Proto-Austronesia *baNaS (bana)","hi":"आदि-ऑस्ट्रोनेशियाई *baNaS (bana)","de":"uraustronesisch *baNaS (bana)","fr":"le proto-austronésien *baNaS (bana)","it":"il protoaustronesiano *baNaS (bana)","es":"el protoaustronesio *baNaS (bana)","pt":"o proto-austronésio *baNaS (bana)","ru":"праавстронезийское *baNaS (bana)","uk":"праавстронезійське *baNaS (bana)","ar":"الأسترونيزية الأم *baNaS (bana)","he":"הפרוטו-אוסטרונזית *baNaS (bana)","sw":"Kiaustronesia asilia *baNaS (bana)"},
    wopito: {"color":"#c026d3","emoji":"🗾","en":"Proto-Japonic *wo-pitə (夫 otto, wutu, butu)","ja":"日琉祖語 *wo-pitə (夫 otto, wutu, butu)","ko":"일본류큐 조어 *wo-pitə (夫 otto, wutu, butu)","zh":"原始日本语 *wo-pitə (夫 otto, wutu, butu)","yue":"原始日本語 *wo-pitə (夫 otto, wutu, butu)","vi":"tiếng Nhật-Lưu Cầu nguyên thủy *wo-pitə (夫 otto, wutu, butu)","th":"ภาษาญี่ปุ่น-ริวกิวดั้งเดิม *wo-pitə (夫 otto, wutu, butu)","id":"Proto-Japonik *wo-pitə (夫 otto, wutu, butu)","hi":"आदि-जापानी *wo-pitə (夫 otto, wutu, butu)","de":"urjaponisch *wo-pitə (夫 otto, wutu, butu)","fr":"le proto-japonique *wo-pitə (夫 otto, wutu, butu)","it":"il protogiapponico *wo-pitə (夫 otto, wutu, butu)","es":"el protojapónico *wo-pitə (夫 otto, wutu, butu)","pt":"o proto-japônico *wo-pitə (夫 otto, wutu, butu)","ru":"прапяпонское *wo-pitə (夫 otto, wutu, butu)","uk":"праяпонське *wo-pitə (夫 otto, wutu, butu)","ar":"اليابانية الأم *wo-pitə (夫 otto، wutu، butu)","he":"הפרוטו-יפאנית *wo-pitə (夫 otto, wutu, butu)","sw":"Kijaponiki asilia *wo-pitə (夫 otto, wutu, butu)"},
    zhangfu: {"color":"#0369a1","emoji":"🏮","en":"Chinese 丈夫 (丈夫, җонфу)","ja":"中国語 丈夫 (丈夫, җонфу)","ko":"중국어 丈夫 (丈夫, җонфу)","zh":"汉语 丈夫 (丈夫, җонфу)","yue":"漢語 丈夫 (丈夫, җонфу)","vi":"tiếng Hán 丈夫 (丈夫, җонфу)","th":"ภาษาจีน 丈夫 (丈夫, җонфу)","id":"bahasa Tionghoa 丈夫 (丈夫, җонфу)","hi":"चीनी 丈夫 (丈夫, җонфу)","de":"chinesisch 丈夫 (丈夫, җонфу)","fr":"le chinois 丈夫 (丈夫, җонфу)","it":"il cinese 丈夫 (丈夫, җонфу)","es":"el chino 丈夫 (丈夫, җонфу)","pt":"o chinês 丈夫 (丈夫, җонфу)","ru":"китайское 丈夫 (丈夫, җонфу)","uk":"китайське 丈夫 (丈夫, җонфу)","ar":"الصينية 丈夫 (丈夫، җонфу)","he":"הסינית 丈夫 (丈夫, җонфу)","sw":"Kichina 丈夫 (丈夫, җонфу)"},
    laogong: {"color":"#65a30d","emoji":"🧓","en":"Chinese 老公 (老公)","ja":"中国語 老公 (老公)","ko":"중국어 老公 (老公)","zh":"汉语 老公 (老公)","yue":"漢語 老公 (老公)","vi":"tiếng Hán 老公 (老公)","th":"ภาษาจีน 老公 (老公)","id":"bahasa Tionghoa 老公 (老公)","hi":"चीनी 老公 (老公)","de":"chinesisch 老公 (老公)","fr":"le chinois 老公 (老公)","it":"il cinese 老公 (老公)","es":"el chino 老公 (老公)","pt":"o chinês 老公 (老公)","ru":"китайское 老公 (老公)","uk":"китайське 老公 (老公)","ar":"الصينية 老公 (老公)","he":"הסינית 老公 (老公)","sw":"Kichina 老公 (老公)"},
    ong: {"color":"#e11d48","emoji":"🍵","en":"Chinese 翁 (翁 ang)","ja":"中国語 翁 (翁 ang)","ko":"중국어 翁 (翁 ang)","zh":"汉语 翁 (翁 ang)","yue":"漢語 翁 (翁 ang)","vi":"tiếng Hán 翁 (翁 ang)","th":"ภาษาจีน 翁 (翁 ang)","id":"bahasa Tionghoa 翁 (翁 ang)","hi":"चीनी 翁 (翁 ang)","de":"chinesisch 翁 (翁 ang)","fr":"le chinois 翁 (翁 ang)","it":"il cinese 翁 (翁 ang)","es":"el chino 翁 (翁 ang)","pt":"o chinês 翁 (翁 ang)","ru":"китайское 翁 (翁 ang)","uk":"китайське 翁 (翁 ang)","ar":"الصينية 翁 (翁 ang)","he":"הסינית 翁 (翁 ang)","sw":"Kichina 翁 (翁 ang)"},
    qusa: {"color":"#0f766e","emoji":"🏔️","en":"Proto-Quechuan *qusa (qusa, wosa)","ja":"ケチュア祖語 *qusa (qusa, wosa)","ko":"케추아 조어 *qusa (qusa, wosa)","zh":"原始克丘亚语 *qusa (qusa, wosa)","yue":"原始克丘亞語 *qusa (qusa, wosa)","vi":"tiếng Quechua nguyên thủy *qusa (qusa, wosa)","th":"ภาษาเกชวัวดั้งเดิม *qusa (qusa, wosa)","id":"Proto-Quechua *qusa (qusa, wosa)","hi":"आदि-केचुआ *qusa (qusa, wosa)","de":"urquechua *qusa (qusa, wosa)","fr":"le proto-quechua *qusa (qusa, wosa)","it":"il protoquechua *qusa (qusa, wosa)","es":"el protoquechua *qusa (qusa, wosa)","pt":"o proto-quíchua *qusa (qusa, wosa)","ru":"пракечуанское *qusa (qusa, wosa)","uk":"пракечуанське *qusa (qusa, wosa)","ar":"الكيتشوا الأم *qusa (qusa، wosa)","he":"הפרוטו-קצ'ואה *qusa (qusa, wosa)","sw":"Kikechua asilia *qusa (qusa, wosa)"},
    men: {"color":"#854d0e","emoji":"🦜","en":"Proto-Tupi-Guarani *men (ména, mena, me)","ja":"トゥピ・グアラニー祖語 *men (ména, mena, me)","ko":"투피과라니 조어 *men (ména, mena, me)","zh":"原始图皮-瓜拉尼语 *men (ména, mena, me)","yue":"原始圖皮-瓜拉尼語 *men (ména, mena, me)","vi":"tiếng Tupi-Guarani nguyên thủy *men (ména, mena, me)","th":"ภาษาตูปี-กวารานีดั้งเดิม *men (ména, mena, me)","id":"Proto-Tupi-Guarani *men (ména, mena, me)","hi":"आदि-तुपी-गुआरानी *men (ména, mena, me)","de":"urtupi-guaraní *men (ména, mena, me)","fr":"le proto-tupi-guarani *men (ména, mena, me)","it":"il prototupi-guaraní *men (ména, mena, me)","es":"el prototupí-guaraní *men (ména, mena, me)","pt":"o proto-tupi-guarani *men (ména, mena, me)","ru":"пратупи-гуаранийское *men (ména, mena, me)","uk":"пратупі-гуаранійське *men (ména, mena, me)","ar":"التوبية الغوارانية الأم *men (ména، mena، me)","he":"הפרוטו-טופי-גוארני *men (ména, mena, me)","sw":"Kitupi-Guarani asilia *men (ména, mena, me)"},
    uyi: {"color":"#6d28d9","emoji":"🧊","en":"Proto-Eskimo *uɣi (ui, уги, ᐅᐃᒃ)","ja":"エスキモー祖語 *uɣi (ui, уги, ᐅᐃᒃ)","ko":"에스키모 조어 *uɣi (ui, уги, ᐅᐃᒃ)","zh":"原始爱斯基摩语 *uɣi (ui, уги, ᐅᐃᒃ)","yue":"原始愛斯基摩語 *uɣi (ui, уги, ᐅᐃᒃ)","vi":"tiếng Eskimo nguyên thủy *uɣi (ui, уги, ᐅᐃᒃ)","th":"ภาษาเอสกิโมดั้งเดิม *uɣi (ui, уги, ᐅᐃᒃ)","id":"Proto-Eskimo *uɣi (ui, уги, ᐅᐃᒃ)","hi":"आदि-एस्किमो *uɣi (ui, уги, ᐅᐃᒃ)","de":"ureskimoisch *uɣi (ui, уги, ᐅᐃᒃ)","fr":"le proto-eskimo *uɣi (ui, уги, ᐅᐃᒃ)","it":"il protoeschimese *uɣi (ui, уги, ᐅᐃᒃ)","es":"el protoesquimal *uɣi (ui, уги, ᐅᐃᒃ)","pt":"o proto-esquimó *uɣi (ui, уги, ᐅᐃᒃ)","ru":"праэскимосское *uɣi (ui, уги, ᐅᐃᒃ)","uk":"праескімоське *uɣi (ui, уги, ᐅᐃᒃ)","ar":"الإسكيمية الأم *uɣi (ui، уги، ᐅᐃᒃ)","he":"הפרוטו-אסקימואית *uɣi (ui, уги, ᐅᐃᒃ)","sw":"Kieskimo asilia *uɣi (ui, уги, ᐅᐃᒃ)"},
    kuna: {"color":"#059669","emoji":"🌵","en":"Proto-Uto-Aztecan *kuNa (kuná, kɨna, koongya)","ja":"ユト・アステカ祖語 *kuNa (kuná, kɨna, koongya)","ko":"유토아즈텍 조어 *kuNa (kuná, kɨna, koongya)","zh":"原始犹他-阿兹特克语 *kuNa (kuná, kɨna, koongya)","yue":"原始猶他-阿茲特克語 *kuNa (kuná, kɨna, koongya)","vi":"tiếng Uto-Aztec nguyên thủy *kuNa (kuná, kɨna, koongya)","th":"ภาษายูโต-แอซเท็กดั้งเดิม *kuNa (kuná, kɨna, koongya)","id":"Proto-Uto-Aztek *kuNa (kuná, kɨna, koongya)","hi":"आदि-यूटो-एज़्टेक *kuNa (kuná, kɨna, koongya)","de":"uruto-aztekisch *kuNa (kuná, kɨna, koongya)","fr":"le proto-uto-aztèque *kuNa (kuná, kɨna, koongya)","it":"il protouto-azteco *kuNa (kuná, kɨna, koongya)","es":"el protoyutoazteca *kuNa (kuná, kɨna, koongya)","pt":"o proto-uto-asteca *kuNa (kuná, kɨna, koongya)","ru":"праюто-ацтекское *kuNa (kuná, kɨna, koongya)","uk":"праюто-ацтецьке *kuNa (kuná, kɨna, koongya)","ar":"اليوتو-أزتيكية الأم *kuNa (kuná، kɨna، koongya)","he":"הפרוטו-יוטו-אצטקית *kuNa (kuná, kɨna, koongya)","sw":"Kiuto-Azteki asilia *kuNa (kuná, kɨna, koongya)"},
    iitaam: {"color":"#f59e0b","emoji":"🌽","en":"Proto-Mayan *ʔiitaam (íicham, icham, chmilbʼaj)","ja":"マヤ祖語 *ʔiitaam (íicham, icham, chmilbʼaj)","ko":"마야 조어 *ʔiitaam (íicham, icham, chmilbʼaj)","zh":"原始玛雅语 *ʔiitaam (íicham, icham, chmilbʼaj)","yue":"原始瑪雅語 *ʔiitaam (íicham, icham, chmilbʼaj)","vi":"tiếng Maya nguyên thủy *ʔiitaam (íicham, icham, chmilbʼaj)","th":"ภาษามายันดั้งเดิม *ʔiitaam (íicham, icham, chmilbʼaj)","id":"Proto-Maya *ʔiitaam (íicham, icham, chmilbʼaj)","hi":"आदि-माया *ʔiitaam (íicham, icham, chmilbʼaj)","de":"urmaya *ʔiitaam (íicham, icham, chmilbʼaj)","fr":"le proto-maya *ʔiitaam (íicham, icham, chmilbʼaj)","it":"il protomaya *ʔiitaam (íicham, icham, chmilbʼaj)","es":"el protomaya *ʔiitaam (íicham, icham, chmilbʼaj)","pt":"o proto-maia *ʔiitaam (íicham, icham, chmilbʼaj)","ru":"прамайяское *ʔiitaam (íicham, icham, chmilbʼaj)","uk":"прамайянське *ʔiitaam (íicham, icham, chmilbʼaj)","ar":"المايا الأم *ʔiitaam (íicham، icham، chmilbʼaj)","he":"הפרוטו-מאיה *ʔiitaam (íicham, icham, chmilbʼaj)","sw":"Kimaya asilia *ʔiitaam (íicham, icham, chmilbʼaj)"},
    lume: {"color":"#db2777","emoji":"🥁","en":"Proto-Bantu *-dùmè (umulume, mulume, mume)","ja":"バントゥー祖語 *-dùmè (umulume, mulume, mume)","ko":"반투 조어 *-dùmè (umulume, mulume, mume)","zh":"原始班图语 *-dùmè (umulume, mulume, mume)","yue":"原始班圖語 *-dùmè (umulume, mulume, mume)","vi":"tiếng Bantu nguyên thủy *-dùmè (umulume, mulume, mume)","th":"ภาษาบันตูดั้งเดิม *-dùmè (umulume, mulume, mume)","id":"Proto-Bantu *-dùmè (umulume, mulume, mume)","hi":"आदि-बांटू *-dùmè (umulume, mulume, mume)","de":"urbantu *-dùmè (umulume, mulume, mume)","fr":"le proto-bantou *-dùmè (umulume, mulume, mume)","it":"il protobantu *-dùmè (umulume, mulume, mume)","es":"el protobantú *-dùmè (umulume, mulume, mume)","pt":"o proto-banto *-dùmè (umulume, mulume, mume)","ru":"прабантуское *-dùmè (umulume, mulume, mume)","uk":"прабантуське *-dùmè (umulume, mulume, mume)","ar":"البانتو الأم *-dùmè (umulume، mulume، mume)","he":"הפרוטו-בנטו *-dùmè (umulume, mulume, mume)","sw":"Kibantu asilia *-dùmè (umulume, mulume, mume)"},
    bhartr: {"color":"#4338ca","emoji":"🪷","en":"Sanskrit भर्तृ bhartṛ (भतार, भरतार, ഭർത്താവ്)","ja":"サンスクリット भर्तृ bhartṛ (भतार, भरतार, ഭർത്താവ്)","ko":"산스크리트어 भर्तृ bhartṛ (भतार, भरतार, ഭർത്താവ്)","zh":"梵语 भर्तृ bhartṛ (भतार, भरतार, ഭർത്താവ്)","yue":"梵語 भर्तृ bhartṛ (भतार, भरतार, ഭർത്താവ്)","vi":"tiếng Phạn भर्तृ bhartṛ (भतार, भरतार, ഭർത്താവ്)","th":"ภาษาสันสกฤต भर्तृ bhartṛ (भतार, भरतार, ഭർത്താവ്)","id":"bahasa Sanskerta भर्तृ bhartṛ (भतार, भरतार, ഭർത്താവ്)","hi":"संस्कृत भर्तृ bhartṛ (भतार, भरतार, ഭർത്താവ്)","de":"Sanskrit भर्तृ bhartṛ (भतार, भरतार, ഭർത്താവ്)","fr":"le sanskrit भर्तृ bhartṛ (भतार, भरतार, ഭർത്താവ്)","it":"il sanscrito भर्तृ bhartṛ (भतार, भरतार, ഭർത്താവ്)","es":"el sánscrito भर्तृ bhartṛ (भतार, भरतार, ഭർത്താവ്)","pt":"o sânscrito भर्तृ bhartṛ (भतार, भरतार, ഭർത്താവ്)","ru":"санскритское भर्तृ bhartṛ (भतार, भरतार, ഭർത്താവ്)","uk":"санскритське भर्तृ bhartṛ (भतार, भरतार, ഭർത്താവ്)","ar":"السنسكريتية भर्तृ bhartṛ (भतार، भरतार، ഭർത്താവ്)","he":"הסנסקריט भर्तृ bhartṛ (भतार, भरतार, ഭർത്താവ്)","sw":"Kisanskriti भर्तृ bhartṛ (भतार, भरतार, ഭർത്താവ്)"},
    own: {"color":"#7c3aed","emoji":"🔖","en":"a word of its own","ja":"独自の語","ko":"따로 있는 낱말","zh":"专门的词","yue":"專門嘅詞","vi":"từ riêng","th":"คำเฉพาะ","id":"kata tersendiri","hi":"अपना अलग शब्द","de":"ein eigenes Wort","fr":"un mot à part","it":"una parola a sé","es":"una palabra propia","pt":"uma palavra própria","ru":"отдельное слово","uk":"окреме слово","ar":"كلمة خاصة","he":"מילה משלה","sw":"neno lake lenyewe"},
    other: {"color":"#6b7280","emoji":"✨","en":"another image (زوج 'one of a yoked pair')","ja":"ほかの発想（زوج「くびきでつながれた対の一方」）","ko":"다른 발상 (زوج '멍에로 묶인 짝의 한쪽')","zh":"其他意象（زوج“同轭一对中的一个”）","yue":"其他意象（زوج「同軛一對入面嘅一個」）","vi":"hình ảnh khác (زوج 'một bên của cặp cùng ách')","th":"ภาพอื่น (زوج 'หนึ่งในคู่ที่ใต้แอกเดียวกัน')","id":"citra lain (زوج 'salah satu dari pasangan sekuk')","hi":"कोई और छवि (زوج 'एक जुए में जुती जोड़ी का एक')","de":"ein anderes Bild (زوج „einer aus einem Gespann“)","fr":"une autre image (زوج « l'un d'une paire sous le joug »)","it":"un'altra immagine (زوج «uno di una coppia aggiogata»)","es":"otra imagen (زوج «uno de una pareja uncida»)","pt":"outra imagem (زوج «um de um par sob o jugo»)","ru":"другой образ (زوج «один из пары в упряжке»)","uk":"інший образ (زوج «один із пари в ярмі»)","ar":"صورة أخرى (زوج «أحد اثنين تحت النِّير»)","he":"דימוי אחר (زوج „אחד מצמד תחת עול”)","sw":"taswira nyingine (زوج 'mmoja wa jozi chini ya nira')"},
    unknown: {"color":"#b45309","emoji":"❓","en":"not yet determined · needs a source","ja":"未判定 · 出典待ち","ko":"미판정 · 출처 필요","zh":"尚未判定 · 待查证","yue":"重未判定 · 等考證","vi":"chưa xác định · cần nguồn","th":"ยังไม่ระบุ · รอแหล่งอ้างอิง","id":"belum ditentukan · perlu sumber","hi":"अनिर्धारित · स्रोत चाहिए","de":"noch offen · Beleg fehlt","fr":"non déterminé · source manquante","it":"non determinato · manca la fonte","es":"sin determinar · falta la fuente","pt":"por determinar · falta a fonte","ru":"не определено · нужен источник","uk":"не визначено · потрібне джерело","ar":"لم يُحدَّد بعد · بحاجة إلى مصدر","he":"טרם נקבע · דרוש מקור","sw":"haijabainishwa · chanzo kinahitajika"},
  },
  data: {
    bo: ["ཁྱོ་ག", "cʰo˥ ka˥"],  // English Wiktionary, ཁྱོ་ག.
    enf: ["busi", "busi"],  // From northeuralex enf буси (row romanisation).
    rut: ["выгӏыл", "wɨʕɨl"],  // From ids Rutul выгІыл (two dialects).
    lb: ["Mann", "mɑn"],
    cic: ["i̱hattak", "ĩːhattak"],  // i- 'his/her' + hattak 'man, person' (Wiktionary).
    bin: ["ọdafẹn", "ɔdafɛ̃"],  // The word for man is okpia (Melzian's Bini dictionary, which gives odafe for husband).
    trn: ["-ima", "ima"],  // The IDS Trinitario list gives oʔʸono for man and -yeno for wife.
    ayl: ["زوج", "zaudʒ"],
    abv: ["زوج", "zaudʒ"],
    afb: ["ريل", "ˈrəjɪl"],
    acw: ["زوج", "zoːdʒ"],
    slr: ["güy", "kuj"],  // The word for man is er (Wiktionary; ABVD er kiʃ); xarsı is a synonym.
    dlg: ["эр", "er"],
    ko: ["남편", "nampʰjʌn"],  // Sino-Korean 男便, 男 'male'.
    vi: ["chồng", "tɕəwŋ˨˩"],  // Originally meant 'man, male'.
    th: ["สามี", "saː˩˩˦miː˧"],  // From Pali sāmī 'husband; lord; owner'.
    id: ["suami", "ˈsuami"],  // From Sanskrit svāmī; its Pali form sāmī means 'husband; lord; owner'.
    ms: ["suami", "ˈsuami"],  // From Sanskrit svāmī; its Pali form sāmī means 'husband; lord; owner'.
    hi: ["पति", "pətiː"],  // Also 'master, lord'.
    sa: ["पति", "pɐti"],
    bn: ["স্বামী", "ʃami"],
    ur: ["شوہر", "ʃɔːɦəɾ"],
    ta: ["கணவன்", "kɐɳɐʋɐn"],
    de: ["Mann", "man"],
    fr: ["mari", "maʁi"],
    it: ["marito", "maˈrito"],
    es: ["marido / esposo", "maˈɾido / esˈposo"],  // second word esposo: Wiktionary (Spanish) https://en.wiktionary.org/wiki/esposo#Spanish (2026-12-17)
    pt: ["marido", "maˈɾidu"],  // From Latin marītus, from mās 'male'.
    ru: ["муж", "muʂ"],
    tr: ["koca", "koˈdʒa"],
    fa: ["شوهر", "ʃowˈhæɾ"],  // From Proto-Iranian *fšau- 'to raise cattle'.
    tl: ["asawa", "ʔaˈsawa"],
    mn: ["нөхөр", "nɵxur"],
    sah: ["эр", "er"],
    tyv: ["ашак", "aˈʃaq"],
    bxr: ["эрэнь", "erenʲ"],
    evn: ["эды", "ədiː"],
    gld: ["эди", "ədʒi"],
    ude: ["мафа", "maɸa"],  // Also 'old man' and 'grandfather' (Wiktionary); the word for man is нӣ.
    yrk: ["хасава", "xɑsɑwɑ"],
    nio: ["бәйкаˮа", "bəjˈkaʔa"],
    sel: ["ираты", "jiratɨ"],
    kca: ["ики", "ˈiki"],
    ckt: ["ыʼвэӄуч", "əʔβequtɕ"],
    itl: ["ӄамзан", "qamzan"],
    ykg: ["көнги", "kønɡi"],
    ket: ["тет", "tɛd"],
    my: ["လင် / ယောက်ျား", "lɪ̀ɴ / jaʊʔtɕá"],  // Second word ယောက်ျား: English Wiktionary 'ယောက်ျား' (Burmese); English Wiktionary 'husband' translation table and 'လင်' entry
    lo: ["ຜົວ", "pʰuːə̯˩˧"],
    am: ["ባል", "bal"],  // Also 'master'; from Proto-Semitic *baʕl-.
    fi: ["mies", "ˈmie̯s"],
    el: ["σύζυγος / άνδρας", "ˈsiziɣos / ˈanðɾas"],  // σύζυγος is the common-gender word for spouse, the same word as this row's wife; everyday speech also says ο άντρας μου 'my man'.; second word άνδρας: Wiktionary (Greek) https://en.wiktionary.org/wiki/%CE%AC%CE%BD%CF%84%CF%81%CE%B1%CF%82#Greek (2026-12-17)
    nl: ["man", "mɑn"],
    pl: ["mąż", "mɔw̃ʂ"],
    szl: ["ślubny", "ˈɕlubnɪ"],
    uk: ["чоловік", "tʃɔɫɔˈʋʲik"],
    sv: ["man", "man"],
    no: ["ektemann / mann", "ˈɛktəmɑn / mɑnː"],  // second word mann: Wiktionary citing Bokmålsordboka / NAOB https://en.wiktionary.org/wiki/mann#Norwegian_Bokm%C3%A5l (2026-12-17)
    da: ["mand", "manˀ"],
    ro: ["soț", "sots"],
    ga: ["fear", "fʲaɾˠ"],
    eu: ["senar", "s̺enar"],
    cy: ["gŵr", "ɡuːr"],
    ka: ["ქმარი", "kʰmäɾi"],
    sva: ["ჭაშ", "tʃʼaʃ"],  // The word for man is მა̄რე (Wiktionary).
    hy: ["ամուսին", "ɑmuˈsin"],
    hyw: ["մարդ", "mɑɾtʰ"],
    haw: ["kāne", "kaːne"],  // First sense 'male, man' (Wiktionary).
    mi: ["tahu", "tahu"],
    orh: ["ətirkən", "ətirkən"],  // The word for man is ɲɪray (Wiktionary, WOLD).
    ceb: ["bana", "ˈbana"],
    ilo: ["asawa", "ʔaˈsawa"],
    sd: ["گھوٽ / مڙس", "ɡʱoːʈʊ / mʊɽsʊ"],  // Second word مڙس: SLA online dictionaries, entry 'husband'; Wiktionary 'مڙس' (Sindhi)
    pa: ["ਪਤੀ", "pət̪iː"],
    mr: ["नवरा", "nəʋɾa"],
    gu: ["પતિ", "ˈpəti"],
    te: ["భర్త", "bʱaɾt̪a"],
    kn: ["ಪತಿ / ಗಂಡ", "pɐt̪i / ɡaɳɖa"],  // Second word ಗಂಡ: en.wiktionary.org/wiki/ಗಂಡ (ref. Alar Kannada dictionary)
    ml: ["ഭർത്താവ്", "bʱɐrt̪t̪aːʋɨ"],
    tg: ["шавҳар", "ʃavhar"],
    ku: ["mêr", "meːɾ"],
    ckb: ["مێرد", "me̞ːɾd"],
    ps: ["سړی", "saɽaˈɪ"],
    az: ["ər", "æɾ"],
    gag: ["koca", "koˈdʒa"],
    kk: ["ер", "er"],
    mnc: ["ᡝᡳᡤᡝᠨ", "əikən"],
    ar_eg: ["جوز", "ɡoːz"],  // جوز is Arabic زوج with metathesis, and still also means 'pair' (Wiktionary).
    ar_lev: ["جوز", "ʒoːz"],  // جوز is Arabic زوج with metathesis, and still also means 'pair' (Wiktionary).
    ar_gulf: ["ريل", "ˈrəjɪl"],
    mey: ["زوج", "zaudʒ"],
    mt: ["raġel", "ˈraːdʒɛl"],
    ha: ["miji", "mídʒìː"],  // The IDS and WOLD Hausa lists give namiji for man beside miji for husband.
    xh: ["umyeni", "um̩jeːni"],
    ln: ["mobali", "mobali"],
    af: ["eggenoot", "ˈɛχəˌnuə̯t"],
    is: ["eiginmaður", "ˈeijɪnˌmaːðʏr"],
    br: ["gwaz", "ɡwaːs"],
    nap: ["marito", "maˈriːtə"],
    scn: ["maritu", "maˈɾitu"],
    vec: ["marìo", "maˈrio"],
    lij: ["màio", "ˈmajju"],  // From Latin marītus.
    egl: ["maré", "maˈre"],
    ca: ["marit", "məˈɾit"],
    gl: ["esposo", "esˈposo"],
    be: ["муж", "muʂ"],
    cs: ["manžel", "ˈmanʒɛl"],
    sk: ["manžel", "ˈmanʒel"],
    sl: ["soprog", "sɔˈproːk"],
    bg: ["мъж", "mɤʃ"],
    lt: ["vyras", "ˈvʲiːrɐs"],
    lv: ["vīrs", "viːrs"],
    sq: ["burrë", "ˈburə"],
    aae: ["burrë", "burə"],
    et: ["mees", "meːs"],
    bah: ["husband", "hʌzbənd"],
    pap: ["esposo", "esposo"],
    rmy: ["rom", "rom"],  // rom is both 'Romani man' and 'husband': the IDS Romani list gives it under man and under husband.
    tcs: ["man", "man"],  // Also 'a married man; any man' (Wiktionary), from English man.
    hwc: ["husband", "hʌzbənd"],
    se: ["boadnji", "ˈpoɑ̯dːɲiː"],
    sma: ["ålma", "ˈɔlma"],
    smj: ["boaddnje", "ˈbuɔɑdːnjɛ"],
    smn: ["kääḷis", "ˈkæːlis"],
    sms: ["kuõjj", "ˈkuəʝːɐ"],
    sjd: ["кӯйй", "kuːjː"],
    vro: ["mees", "meːs"],  // The same word means man (Wiktionary: miiś 'man; husband').
    gn: ["ména", "mena"],  // The word for man is kuimba'e or ava (Ñe'ẽryru dictionary).
    yrl: ["mena", "ˈmẽna"],  // The word for man is apigawa (Wiktionary).
    as: ["স্বামী", "sɑmi"],
    or: ["ସ୍ୱାମୀ", "swami"],
    nn: ["ektemann / mann", "ˈɛktəmɑn / mɑnː"],  // second word mann: Wiktionary citing Nynorskordboka https://en.wiktionary.org/wiki/mann#Norwegian_Nynorsk (2026-12-17)
    fo: ["maður", "ˈmɛaːvʊɹ"],
    sc: ["maridu", "maˈridu"],  // From Latin marītus.
    la: ["vir", "wɪr"],
    enm: ["husbonde", "ˈhuːzˌbɔːndə"],
    ang: ["wer", "wer"],
    cop: ["ϩⲁⲓ", "hai"],  // The word for man is ϩⲟⲟⲩⲧ or ⲣⲱⲙⲓ (Wiktionary).
    eo: ["edzo", "ˈedzo"],
    ia: ["marito", "maˈrito"],
    skr: ["پے", "pɛː"],
    kru: ["पच्गी", "patʃɡiː"],  // Also 'an old man' (Wiktionary), as the wife पच्चो is also 'an old woman'.
    ak: ["okunu", "okunu"],  // The word for man is ɔbarima (Wiktionary).
    mk: ["маж", "maʃ"],
    ff: ["gorko", "ɡorko"],
    dds: ["ígɛ̀", "iɡɛ"],  // Heath's Donno So list gives ánná for man and yà:ná for wife.
    tzo: ["malalil", "malalil"],
    jiv: ["áishri", "aishɾi"],  // The word for man is aishmank (Wiktionary); NorthPeruLex gives áish for husband.
    acu: ["áishri", "aishɾi"],  // The word for man is aishmang (Wiktionary); NorthPeruLex gives áishri for husband.
    arn: ["füta", "futa"],
    kl: ["ui", "ui"],
    ce: ["мар", "ˈmaːr"],
    inh: ["мар", "ˈmaːr"],
    av: ["рос", "ros"],
    lez: ["гъуьл", "ʁyl"],
    dar: ["мурул", "murul"],
    ddo: ["хедийу", "χediju"],
    lbe: ["лас", "las"],
    ady: ["лӏы", "ɬʼə"],
    kbd: ["лӏы", "ɬʼə"],  // Also 'man' (Wiktionary).
    os: ["мой", "moj"],
    mni: ["ꯁꯥꯕꯤ", "sabi"],
    new: ["भातः", "bʱatəː"],  // The word for man is mijaṃ (Hale's Newar list); भातः is likely from Sanskrit भर्ता.
    mdr: ["muwane", "muwane"],
    war: ["bana", "ˈbana"],  // The word for man is lalaki (Wiktionary); asawa means spouse of either sex.
    ks: ["خانہٕ دار", "kʰaːnɨdaːr"],
    kok: ["घोव", "ɡʰoʋ"],  // The word for man is दादलो (Wiktionary).
    hsb: ["muž", "mujʃ"],
    fur: ["om", "ɔm"],
    ast: ["home", "ˈome"],
    fax: ["homi", "ˈomi"],
    an: ["mariu", "maˈɾiu"],
    rup: ["bãrbat", "bərˈbat"],
    wa: ["ome", "ɔm"],
    kpv: ["верӧс", "ˈverɘs"],
    koi: ["айка", "ajˈka"],
    udm: ["пиосмурт", "piosˈmurt"],
    mhr: ["мари́й", "marij"],
    mrj: ["мары", "mɑrə"],
    myv: ["мирде", "mʲirdʲe"],
    mdf: ["мирде", "mʲirdʲe"],
    krl: ["mieš", "mie̯ʃ"],
    olo: ["ukko", "ˈukːo"],
    vep: ["mužik", "muʒik"],
    liv: ["mīez", "miːɛz"],
    tt: ["ир", "ir"],
    ba: ["ир", "ir"],
    ksw: ["ဝၤ", "wà"],  // The word for man is ပိာ်ခွါ (Wiktionary); Luangthongkum's Sgaw list gives khwa for man beside wa for husband.
    ee: ["srɔ̃ŋutsu", "srɔ̃ŋutsu"],
    kr: ["kwâ", "kwa"],  // The same word means man: the WOLD Kanuri list gives kwâ for both man and husband.
    ess: ["уги", "uɡi"],
    dsb: ["cłowjek", "ˈtswɔvʲɛk"],
    kw: ["gour", "ɡuːr"],  // The word for man is den (Wiktionary); gour has 'man' only as a second sense.
    mch: ["inño", "inɲo"],  // The word for man is yanwaa (Wiktionary).
    tob: ["lwa", "lwa"],  // The same word means wife: the IDS Toba list gives l-wa for both, as does the Chaco languages list (lhua).
    plg: ["l-owa", "lowa"],  // The same word means wife: the IDS Pilagá list gives l-owa for both, as does KinBank.
    moc: ["l-owa", "lowa"],  // The same word means wife: the IDS Mocoví list gives l-owa for both, as does the Chaco languages list (loua).
    crt: ["-kilwaʔ ~ -c̷ilwaʔ ~ -ilwaʔ", "kilwaʔ"],  // The IDS Chorote list gives ayinye for man and -kilfʷaʔ for wife.
    jup: ["tæ̃hʔíp", "tæ̃hʔíp"],  // Literally 'child's father': the WOLD Hup list gives tæ̃h 'son, offspring' and ʔíp 'father', and the wife is tæ̃hʔín, 'child's mother'.
    mns: ["о̄йка", "ˈoːjka"],
    tsg: ["bana", "bana"],
    hr: ["muž", "mûːʒ"],
    bs: ["muž", "muːʒ"],
    osp: ["marido", "maˈɾido"],  // Inherited from Latin marītus.
    mfe: ["mari", "maʁi"],
    crs: ["mari", "mari"],  // Route by resemblance to the neighbouring forms; no etymology of its own.
    gcf: ["mahwi", "mahwi"],  // Route by resemblance to the neighbouring forms; no etymology of its own.
    mnk: ["kee", "keː"],  // The same word means man: Macbrair's Mandingo grammar lists keo for both man and husband, as muso is woman and wife.
    bqi: ["میره", "mejre"],
    bsk: ["-úyar", "ˈujer"],
    srn: ["man", "man"],
    srm: ["mánu", "mánu"],  // The WOLD Saramaccan list gives wómi for man and koósuma for wife.
    blc: ["kwtmts", "kʷtmts"],  // The word for man is imlk (Wiktionary).
    quz: ["wosa", "ˈwosa"],  // The word for man is qhari (Cross-Andean list).
    quy: ["qusa", "qusa"],  // Qusa is the husband; qari, which the cell held before, is 'man' (Wiktionary qusa 'husband'; the Cross-Andean list gives qosa for husband).
    khb: ["ᦷᦕ", "pʰoː˥"],
    bej: ["hiyu", "hiju"],
    bdq: ["klo", "klɔː"],  // A different word from drŏ-nglo 'man' (Wiktionary), as the wife akăn differs from drŏ-kăn 'woman'.
    bbl: ["მარ", "mar"],  // The IDS Tsova-Tush list gives стIакI for man and пстIуйн for wife.
    qxq: ["ər", "ær"],
    bew: ["suami", "suami"],  // Route by resemblance to the neighbouring forms; no etymology of its own.
    ltg: ["veirs", "ˈvʲæi̯rsʲ"],  // From Proto-Balto-Slavic *wī́ˀras 'man', as Latvian vīrs (routed own there).
    io: ["spozulo", "spoˈzulo"],
    vls: ["echtgenoot", "ˈɛxtxeːnoːt"],
    fkv: ["mies", "mies"],
    fit: ["mies", "mies"],
    aln: ["burrë", "burə"],
    en: ["husband", "ˈhʌzbənd"],  // Old English hūsbonda, from hūs 'house' + bonda; a calque of Old Norse húsbóndi.
    ar: ["زوج", "zawdʒ"],  // From Aramaic zawgā 'yoke, pair', from Greek ζεῦγος 'yoke'; also 'one of a pair, spouse'. بعل baʕl is a synonym.
    he: ["בעל", "ˈbaʔal"],  // Also 'master, owner'.
    zh: ["丈夫", "tʂaŋ˥˩ fu"],
    yue: ["老公", "lou˩˧ kʊŋ˥"],
    ja: ["夫", "otːo"],
    sw: ["mume", "ˈmume"],  // A contraction of mwanamume 'man', from -ume 'male'.
    es_cr: ["marido", "maˈɾido"],
    es_hn: ["marido", "maˈɾido"],
    es_ni: ["marido", "maˈɾido"],
    es_sv: ["marido", "maˈɾido"],
    fr_lu: ["mari", "maʁi"],
    fr_cm: ["mari", "maʁi"],
    de_lu: ["Mann", "man"],
    en_ng2: ["husband", "ˈhʌzbənd"],
    es_bo: ["marido", "maˈɾido"],
    es_py: ["marido", "maˈɾido"],
    es_pa: ["marido", "maˈɾido"],
    en_my: ["husband", "ˈhazbənd"],
    en_wls: ["husband", "ˈhʌzbənd"],
    en_jam: ["husband", "ˈhɵzbənd"],
    en_ke: ["husband", "ˈhʌzbənd"],
    fr_sn: ["mari", "maʁi"],
    fr_ci: ["mari", "maʁi"],
    fr_ht: ["mari", "maʁi"],
    pt_mz: ["marido", "maˈɾidu"],
    nl_be: ["man", "mɑn"],
    en_za: ["husband", "ˈhʌzbənd"],
    de_ch: ["Mann", "man"],
    pt_ao: ["marido", "maˈɾidu"],
    ca_va: ["marit", "maˈɾit"],
    ja_osa: ["夫", "otːo"],
    ja_aom: ["夫", "otːo"],
    ja_hak: ["夫", "otːo"],
    ja_kyo: ["夫", "otːo"],
    ja_hir: ["夫", "otːo"],
    ko_kp: ["남편", "nampʰjʌn"],
    ko_bus: ["남편", "nampʰjʌn"],
    ko_yb: ["남편", "nampʰjʌn"],
    es_mx: ["marido", "maˈɾido"],
    prs: ["شوهر", "ʃawˈhar"],
    en_aave: ["husband", "ˈhʌzbənd"],
    en_nz: ["husband", "ˈhɐzbənd"],
    en_au: ["husband", "ˈhɐzbənd"],
    de_at: ["Mann", "man"],
    gsw: ["Mann", "man"],
    vmf: ["Mann", "man"],
    wae: ["Mann", "man"],
    ksh: ["Mann", "man"],
    en_south: ["husband", "ˈhʌzbənd"],
    en_in: ["husband", "ˈhʌzbənɖ"],
    en_ie: ["husband", "ˈhʌzbənd"],
    en_sco: ["husband", "ˈhʌzbənd"],
    en_brum: ["husband", "ˈhʊzbənd"],
    en_wc: ["husband", "ˈhʌzbənd"],
    en_est: ["husband", "ˈhʌzbənd"],
    en_sg: ["husband", "ˈhazbənd"],
    fr_qc: ["mari", "maʁi"],
    fr_af: ["mari", "maʁi"],
    fr_be: ["mari", "maʁi"],
    fr_ch: ["mari", "maʁi"],
    es_co: ["marido", "maˈɾido"],
    es_cl: ["marido", "maˈɾido"],
    es_ar: ["marido", "maˈɾido"],
    es_cu: ["marido", "maˈɾido"],
    es_pe: ["marido", "maˈɾido"],
    es_an: ["marido", "maˈɾido"],
    ext: ["maríu", "maˈɾiu"],
    ko_hg: ["남편", "nampʰjʌn"],
    ko_jl: ["남편", "nampʰjən"],
    gsw_w: ["Mann", "man"],
    lij_t: ["màio", "ˈmajju"],  // From Latin marītus.
    es_pr: ["marido", "maˈɾido"],
    es_do: ["marido", "maˈɾido"],
    es_gt: ["marido", "maˈɾido"],
    es_ec: ["marido", "maˈɾido"],
    es_uy: ["marido", "maˈɾido"],
    es_ve: ["marido", "maˈɾido"],
    ar_qur: ["زوج", "zawdʒ"],  // One of a pair, from Aramaic zawgā "yoke"; Quran 2:230. baʕl (Quran 11:72) is a synonym.
    el_grc: ["ἀνήρ", "anɛ̌ːr"],  // Also "man".
    xpg: ["anar", "ˈanar"],  // Also "man"; written αναρ, the same word as Greek ἀνήρ.
    egy: ["𓉔𓇋𓂸𓀀", "hai"],  // A separate word from z "man".
    non: ["bóndi", "ˈboːndi"],  // Householder, from búa "to reside"; also "farmer".
    got: ["𐌰𐌱𐌰", "ˈaβa"],  // Also "man".
    cu: ["мѫжь", "mɔ̃ʒĭ"],  // Also "man".
    orv: ["мужь", "ˈmuʒĭ"],  // Also "man".
    pi: ["पति", "pati"],  // Also "lord, master".
    sa_edu: ["पतिः", "pɐtih"],  // Also "lord, master".
    h_vedic: ["पतिः", "pɐ́tiɦ"],  // Also "lord, master"; from Proto-Indo-European *pótis.
    arc: ["בַּעְלָא", "baʕlaː"],
    syc: ["ܒܥܠܐ", "baʕlaː"],  // Also "lord, owner".
    phn: ["𐤁𐤏𐤋", "baʕl"],  // Also "lord, owner".
    psem: ["*baʕl-", "baʕl"],  // Husband, master, lord.
    gez: ["በዓል", "baʕal"],  // Also "owner, paterfamilias".
    he_mis: ["בעל", "ˈbaʕal"],  // Also "owner, master".
    hbo: ["איש", "ʔiːʃ"],  // Also "man"; Genesis 3:6 "she gave also to her husband".
    akk: ["𒁮", "mutu"],  // Written DAM; from Proto-Semitic *mut- "person, man"; the everyday man is awīlu.
    nci: ["oquichtli", "oˈkitʃtɬi"],  // Also "man".
    p_ine: ["*pótis", "pótis"],  // Also "master, lord".
    p_jpn: ["*wopitə", "wopitə"],  // *wo "man" + *pitə "person".
    pban: ["*mʊ̀dʊ́mè", "mʊ̀dʊ́mè"],  // Also "male"; class 1 prefix + *-dʊ́mè "male".
    paus: ["*qasawa", "qasawa"],  // Spouse, husband or wife.
    txb: ["𑀧𑁂𑀘𑁆", "pets"],  // A separate word from eṅkwe "man".
    fa_clas: ["شوی", "ʃuːj"],  // From the same root as šawhar.
    fro: ["mari", "maˈri"],  // From Latin marītus.
    fr_class: ["mary", "mari"],  // From Old French mari.
    es_sgl: ["marido", "maˈɾiðo"],  // From Latin marītus.
    it_dan: ["marito", "maˈrito"],  // From Latin marītus.
    de_lut: ["Man", "man"],  // Also "man"; Luther Genesis 3:6 "gab jrem Man auch davon".
    en_em: ["husband", "ˈhʊzbənd"],  // Old English hūsbonda "master of the house".
    xct: ["ཁྱོ་ག", "kʰjoɡa"],
    kaw: ["ꦗꦭꦸ", "dʒalu"],  // Also "man, male".
    sga: ["fer", "fʲeɾ"],  // Also "man"; from Proto-Celtic *wiros.
    hy_grab: ["այր", "ajɾ"],  // Also "man".
    qwc: ["qusa", "qusa"],
    ota: ["قوجه", "koˈdʒa"],  // Possibly a doublet of hoca "master".
    xag: ["usbo", "usbo"],  // Probably a fossilized dative plural of *us "man".
    p_tun: ["*edī", "ediː"],  // Married man, husband; the word for man is *ńārī (Wiktionary), and Benzing derives *edī from an affectionate form of *edē 'man'.
    puaz: ["*kuNa", "kuNa"],  // The word for man is *takaC (Wiktionary).
    el_kath: ["ἀνήρ", "aˈnir"],  // Also "man".
    pi_edu: ["pati", "pati"],  // Also "lord, master".
    goh: ["man", "man"],  // Also "man".
    gmh: ["man", "man"],  // Also "man".
    ofs: ["man", "man"],  // Also "man".
    osx: ["mann", "man"],  // Also "man".
    ptrk: ["*ǟr", "æːr"],  // Wiktionary Reconstruction:Proto-Turkic/ǟr "man" (Old Turkic er "man, husband"). Was *ēr, which Wiktionary glosses "early" (review 860).
    pmng: ["*ere", "ere"],  // Also "man".
    zh_yuan: ["夫", "fu"],
    zh_wenyan_edu: ["夫", "fuː˥"],
    zh_tang: ["夫", "puə̆"],
    och: ["夫", "*p(r)a"],
    vi_han: ["夫", "fu˧˧"],
    ojp: ["夫", "tuma"],  // The same word as wife: "the one at one's side".
    ja_heian: ["夫", "wouto"],
    ja_chu: ["夫", "wotto"],
    ja_edo: ["亭主", "teːɕɯ"],  // 亭 "house, inn" + 主 "master".
    ja_kanbun: ["夫", "otto"],
    p_ryu: ["*woto", "woto"],
    ko_mid: ["남진", "namtsin"],
    vi_nom: ["𫯳", "tɕəwŋ˨˩"],  // First meant "man, male".
    hu: ["férj", "feːrj"],
    uz: ["er", "eɾ"],
    ky: ["күйөө", "kyˈjøː"],
    yi: ["מאן", "man"],
    oc: ["marit", "maˈrit"],
    km: ["ប្ដី", "pɗəj"],  // From Sanskrit pati 'master'.
    ht: ["mari", "maɣi"],
    gd: ["fear-pòsda", "fɛɾ ˈpɔːs̪t̪ə"],  // fear 'man' + pòsda 'married'.
    ug: ["ئەر", "ɛr"],  // ئەر is also 'man'.
    yo: ["ọkọ", "ɔkɔ"],
    aii: ["ܓܒܪܐ", "ɡawra"],  // ܓܒܪܐ is also 'man'.
    cv: ["упӑшка", "upəʃˈka"],
    si: ["සැමියා", "sæmijaː"],  // From Sanskrit svāmin 'lord, master'.
    fy: ["man", "mɔn"],
    jv: ["laki", "laki"],
    su: ["salaki", "salaki"],
    tk: ["är", "æɾ"],  // är is also 'man'.
    zu: ["umyeni", "umˈjeːni"],
    dv: ["ފިރި", "fiɾi"],
    crh: ["qoca", "qoˈdʒa"],
    vo: ["himatan", "himaˈtan"],  // hi- 'male' + matan 'spouse'.
    csb: ["chłop", "xwɔp"],  // chłop is also 'man'.
    iba: ["laki", "laki"],  // laki is also 'man, male'.
    mak: ["buraʼne", "buˈraʔne"],  // buraʼne is also 'man'.
    cbk: ["marido", "maˈɾido"],
    tet: ["laʼen", "laʔen"],
    hil: ["bana", "ˈbana"],
    qu: ["qusa", "ˈqusa"],
    ti: ["በዓል ቤት", "bɐʕal bet"],  // 'Master of the house'.
    xal: ["залу", "zaˈlu"],  // залу is also 'man'.
    zza: ["mêrde", "meːɾdɛ"],
    bar: ["Mo", "moː"],  // Mo is also 'man'.
    sco: ["guidman", "ˈɡɪdmən"],  // guid 'good' + man.
    fj: ["wati", "wati"],
    rm: ["um", "um"],  // um is also 'man'.
    kum: ["эр", "er"],  // эр is also 'man'.
    rw: ["umugabo", "umuɡabo"],  // umugabo is also 'man'.
    nds: ["Mann", "man"],  // Mann is also 'man'.
    pdt: ["Maun", "maun"],  // Maun is also 'man'.
    ab: ["аԥшәма", "apʰʃʷma"],
    mnw: ["တြုံ", "kraoh"],  // တြုံ is also 'man'.
    ami: ["faʼinay", "faʔinaj"],
    wo: ["jëkkër", "dʒəkːər"],
    sat: ["ᱦᱮᱨᱮᱞ", "herel"],  // ᱦᱮᱨᱮᱞ is also 'man'.
    stq: ["Mon", "mɔn"],  // Mon is also 'man'.
    rue: ["муж", "muʒ"],  // муж is also 'man'.
    lus: ["pasal", "pasal"],  // pa 'father' + sal 'man of the household'.
    pdc: ["Mann", "man"],  // Mann is also 'man'.
    lad: ["marido", "maˈɾido"],
    aa: ["baqla", "ˈbaʕla"],  // baqla is also 'owner'.
    lzz: ["ქომოჯი", "kʰomodʒi"],
    tkl: ["tāne", "taːne"],  // tāne is also 'man'.
    bho: ["भतार", "bʱətaːr"],
    cho: ["hatak", "hatak"],  // hatak is also 'man'.
    jam: ["ozban", "ozban"],  // From English husband.
    ssw: ["umyeni", "umjeni"],
    alt: ["эр", "er"],  // эр is also 'man'.
    bm: ["cɛ", "tʃɛ"],  // cɛ is also 'man'.
    kea: ["maridu", "maˈɾidu"],
    yua: ["íicham", "iːtʃam"],
    xmf: ["ქომონჯი", "kʰomondʒi"],
    kaa: ["kúyew", "kyˈjew"],
    mwl: ["home", "ˈomɨ"],  // home is also 'man'.
    grt: ["se", "se"],
    ig: ["di", "dí"],
    kjh: ["ир", "ir"],  // ир is also 'man'.
    ain: ["ホク", "hoku"],
    frr: ["man", "man"],  // man is also 'man'.
    rap: ["kenu", "kenu"],
    tao: ["mehakay", "məhakaj"],  // mehakay is also 'man'.
    quc: ["achajil", "atʃaxil"],
    rom: ["rrom", "rom"],  // rrom is also 'Romani man'.
    bug: ["lakkai", "lakkai"],
    rgn: ["marè", "maˈrɛ"],
    mwr: ["धणी", "dʱəɳiː"],  // From Sanskrit dhanika 'wealthy, owner'.
    tzm: ["ⴰⵔⴳⴰⵣ", "arɡaz"],  // ⴰⵔⴳⴰⵣ is also 'man'.
    nhe: ["huehue", "ˈwewe"],  // huehue is also 'old man'.
    nd: ["umyeni", "umjeni"],
    luo: ["chuora", "tʃuora"],  // The same word means man: Odaga's English–Dholuo dictionary gives dichwo for husband and dichuo (plural chuo) for man; chuora is a possessed form of the same stem.
    nyn: ["omushaija", "omuʃiːdʒa"],  // omushaija is also 'man'.
    eve: ["эди", "ədi"],
    iso: ["ọzaị", "ɔzai"],  // ọzaị is also 'man'.
    gun: ["me", "me"],
    wym: ["mon", "mon"],  // mon is also 'man'.
    cjs: ["эр", "er"],
    ppl: ["tacat", "ˈtakat"],  // tacat is also 'man'.
    bgc: ["भरतार", "bʱərtaːr"],
    toi: ["mwaalumi", "mwaːlumi"],
    pjt: ["wati", "ˈwati"],  // wati is also 'man'.
    win: ["hikąną", "hikãnã"],  // The word for man is wąąk (Comparative Siouan Dictionary, which gives hikąną́ for husband).
    kgp: ["mén", "mɛn"],
    hop: ["koongya", "koːŋja"],
    bor: ["oredu", "oɾedu"],
    wrh: ["nguban", "ˈŋuban"],
    blk: ["ဝါ", "wa˧˧"],
    kfr: ["વર", "ʋər"],
    sr: ["муж", "mûːʒ"],
    hmn: ["txiv", "tsi˨˦"],
    jvn: ["laki", "laki"],
    cdo: ["丈夫", "tɑuŋ˨˦˨ puɔ˥˥"],  // 丈夫, 'husband'. Word from Wiktionary's dialect table for Fuzhou; reading from MCPDict 福州 (colloquial readings).
    cjy: ["当家的", "tɒ̃˩ tɕia˩ təʔ˨"],  // Literally 'the one who runs the household'. Word from Wiktionary's dialect table for Taiyuan; reading from MCPDict 太原 and Wiktionary (Taiyuan).
    cjy_lv: ["当家的", "tɔ˨˦ tɕia˨˦ təʔ˦"],  // Literally 'the one who runs the household'. Word from Wiktionary's dialect table for Lishi; reading from MCPDict 離石.
    cjy_xz: ["男人", "nɑ̃˧˩ ʐəŋ˧˩"],  // Literally 'man'. Word from Wiktionary's dialect table for Xinzhou; reading from MCPDict 忻州秀容.
    cnp: ["老公", "lau˨˦ kœŋ˥˧"],  // 老公, the everyday word for husband. Word from Wiktionary's dialect table for Nanning-P; reading from MCPDict 南寧亭子.
    cpx: ["老公", "lau˩˩ kɒŋ˥˧˧"],  // 老公, the everyday word for husband. Word from Wiktionary's dialect table for Putian; reading from MCPDict 莆田.
    czh: ["老公", "lə˨˦ kan˩˩"],  // 老公, the everyday word for husband. Word from Wiktionary's dialect table for Tunxi; reading from MCPDict 屯溪.
    dng: ["җонфу", "tʂɑŋ˦ fu˨˦"],  // Cognate with Mandarin 丈夫 'husband'. Dungan reading from Wiktionary's Chinese entry 丈夫.
    gan: ["老公", "lau˨˩˧ kuŋ˦˨"],  // 老公, the everyday word for husband. Word from Wiktionary's dialect table for Nanchang; reading from MCPDict 南昌.
    hak_cn: ["老公", "lau˧˩ kuŋ˦"],  // 老公, the everyday word for husband. Word from Wiktionary's dialect table for Meixian; reading from MCPDict 梅縣.
    hak_hl: ["老公", "lo˨˦ kuŋ˥˧"],  // 老公, the everyday word for husband. Word from Wiktionary's dialect table for Hsinchu; reading from Wiktionary (Hailu).
    hak_tw: ["老公", "lo˧˩ kuŋ˨˦"],  // 老公, the everyday word for husband. Word from Wiktionary's dialect table for Miaoli; reading from Wiktionary (Sixian).
    hsn: ["男人", "lan˩˧ ɻən˩˧"],  // Literally 'man'. Word from Wiktionary's dialect table for Changsha; reading from MCPDict 長沙 (人 written ɹ̠ there; ɻ to match the row, which writes that table's postalveolars as retroflex).
    hsn_hy: ["老公", "lau˧˧ kəŋ˦˦˥"],  // 老公, the everyday word for husband. Word from Wiktionary's dialect table for Hengyang; reading from MCPDict 衡陽.
    mnp: ["老公", "se˥˥ œyŋ˥˦"],  // 老公, the everyday word for husband. Word from Wiktionary's dialect table for Jian'ou; reading from Wiktionary (Jian'ou) and MCPDict 建甌.
    nan: ["翁", "aŋ˦˦"],  // The Hokkien word for husband, ang. Word from Wiktionary's dialect table for Tainan; reading from Wiktionary (General Taiwanese).
    nan_hai: ["老公", "lau˧˧ kaŋ˨˧"],  // 老公, the everyday word for husband. Word from Wiktionary's dialect table for Haikou; reading from MCPDict 海口.
    nan_ph: ["翁", "aŋ˧˧"],  // The Hokkien word for husband, ang. Word from Wiktionary's dialect table for Philippine-MN (Manila); reading from Wiktionary (Philippines).
    nan_pn: ["翁", "aŋ˧˧"],  // The Hokkien word for husband, ang. Word from Wiktionary's dialect table for Malaysia-MN (Penang); reading from Wiktionary (Zhangzhou).
    nan_qz: ["翁", "aŋ˧˧"],  // The Hokkien word for husband, ang. Word from Wiktionary's dialect table for Quanzhou; reading from Wiktionary (Quanzhou).
    nan_te: ["翁", "aŋ˧˧"],  // The Hokkien word for husband, ang. Word from Wiktionary's dialect table for Shantou; reading from Wiktionary (Teochew).
    nan_xm: ["翁", "aŋ˦˦"],  // The Hokkien word for husband, ang. Word from Wiktionary's dialect table for Xiamen; reading from Wiktionary (Xiamen).
    nan_zz: ["翁", "aŋ˦˦"],  // The Hokkien word for husband, ang. Word from Wiktionary's dialect table for Zhangzhou; reading from Wiktionary (Zhangzhou).
    wuu: ["男人", "nø˨˨ ɲin˦˦"],  // Literally 'man'. Word from Wiktionary's dialect table for Shanghai; reading from Wiktionary (Shanghai).
    wuu_hz: ["老公", "lɔ˥˧ koŋ˧˧"],  // 老公, the everyday word for husband. Word from Wiktionary's dialect table for Hangzhou; reading from MCPDict 杭州.
    wuu_jh: ["老公", "lɑu˥˧˥ koŋ˧˧˦"],  // 老公, the everyday word for husband. Word from Wiktionary's dialect table for Jinhua; reading from MCPDict 金華.
    wuu_nb: ["老公", "lɔ˩˩˧ koŋ˥˨"],  // 老公, the everyday word for husband. Word from Wiktionary's dialect table for Ningbo; reading from MCPDict 寧波.
    wuu_sz: ["男人", "nø˨˨˧ ȵin˨˨˧"],  // Literally 'man'. Word from Wiktionary's dialect table for Suzhou; reading from MCPDict 蘇州.
    wuu_wz: ["老公", "lɜ˧˦ koŋ˧˧"],  // 老公, the everyday word for husband. Word from Wiktionary's dialect table for Wenzhou; reading from MCPDict 溫州.
    yue_dg: ["老公", "lɐu˧˦ koŋ˨˧"],  // 老公, the everyday word for husband. Word from Wiktionary's dialect table for Dongguan; reading from MCPDict 東莞.
    yue_nn: ["老公", "lu˨˦ kʊŋ˥˥"],  // 老公, the everyday word for husband. Word from Wiktionary's dialect table for Nanning; reading from MCPDict 南寧 (the reading of 老 in 老竇, 老乸).
    yue_ts: ["老公", "lɑu˥˥ kəɯŋ˨˩"],  // 老公, the everyday word for husband. Word from Wiktionary's dialect table for Taishan; reading from MCPDict 台山.
    yue_zs: ["老公", "lou˨˩˧ kʊŋ˥˥"],  // 老公, the everyday word for husband. Word from Wiktionary's dialect table for Zhongshan; reading from MCPDict 中山.
    zh_cd: ["男的", "nan˨˩ ni˥˥"],  // Literally 'the male one'. Word from Wiktionary's dialect table for Chengdu; reading from MCPDict 成都.
    zh_cq: ["男人", "lan˨˩ zən˨˩"],  // Literally 'man'. Word from Wiktionary's dialect table for Chongqing; reading from MCPDict 重慶.
    zh_db: ["丈夫", "tʂaŋ˥˧ fu"],  // 丈夫, 'husband'. Word from Wiktionary's dialect table for Shenyang; reading as the zh row's own cell (Northeastern Mandarin reads these words as the standard does).
    zh_hf: ["丈夫 / 男人", "tʂɑ̃˥˩ fʉ / næ̃˦˥ ʐən"],  // 丈夫, 'husband'. Word from Wiktionary's dialect table for Hefei; reading from MCPDict 合肥.; Second word 男人: en.wiktionary Module:dialect_synonyms/zh/丈夫 (Hefei) + zh.wikipedia 合肥话 轻声 section
    zh_jiao: ["外头人", "vɛ˦˨ tʰou˦˨ iə̃˦˨"],  // Literally 'the person outside', the one who works outside the home; 当家的 is also said. Word from Wiktionary's dialect table for Qingdao; reading from MCPDict 青島.
    zh_jn: ["男的", "nã˦˨ ti"],  // Literally 'the male one'. Word from Wiktionary's dialect table for Jinan; reading from MCPDict 濟南.
    zh_kf: ["男人", "nan˥˧ ʐən˥˧"],  // Literally 'man'. Word from Wiktionary's dialect table for Kaifeng; reading from MCPDict 開封.
    zh_km: ["当家的", "tᴀ̃˦˦ tɕiᴀ˦˦ ti"],  // Literally 'the one who runs the household'. Word from Wiktionary's dialect table for Kunming; reading from MCPDict 昆明.
    zh_lz: ["丈夫 / 男人", "tʂaŋ˩˧ fu / nɛ̃˥˧ ʐən˥˧"],  // 丈夫, 'husband'. Word from Wiktionary's dialect table for Lanzhou; reading from MCPDict 蘭州.; Second word 男人: Wiktionary Module:dialect_synonyms/zh/丈夫 (Lanzhou); IPA = row's own man cell 男人
    zh_nj: ["丈夫", "tʂã˦ fu"],  // 丈夫, 'husband'. Word from Wiktionary's dialect table for Nanjing; reading from MCPDict 南京.
    zh_sc: ["男的 / 男人", "nan˨˩ ni˥ / nan˨˩ ɹən˨˩"],  // Literally 'the male one'. Word from Wiktionary's dialect table for Chengdu; reading from MCPDict 成都.; Second word 男人: en.wiktionary 男人 (Chengdu IPA) + Dialectal synonyms of 丈夫 (Chengdu, Chongqing) https://en.wiktionary.org/wiki/男人
    zh_tj: ["丈夫", "tʂɑŋ˥˧ fu"],  // 丈夫, 'husband'. Word from Wiktionary's dialect table for Tianjin; reading from MCPDict 天津.
    zh_tw: ["老公 / 先生", "lɑʊ̯˨˩˦ kʊŋ˥ / ɕjɛn˥ ʂɤŋ˥"],  // 老公, the everyday word for husband; 先生 is also said. Word from Wiktionary's dialect table for Taiwan; reading in the row's notation, syllables as in the row's and the zh row's own cells.; Second word 先生: en.wiktionary Module:dialect synonyms/zh/丈夫 (Taiwan row); en.wiktionary 先生 entry (sense 'husband'; Sinological IPA /ɕi̯ɛn⁵⁵ ʂɤŋ⁵⁵/, the full-tone reading)
    zh_wh: ["丈夫", "tsaŋ˧˥ fu"],  // 丈夫, 'husband'. Word from Wiktionary's dialect table for Wuhan; reading from MCPDict 武漢.
    zh_xa: ["丈夫", "tʂaŋ˥˥ fu"],  // 丈夫, 'husband'. Word from Wiktionary's dialect table for Xi'an; reading from MCPDict 西安.
    zh_zz: ["男人", "nan˦˨ ʐən˦˨"],  // Literally 'man'. Word from Wiktionary's dialect table for Zhengzhou; reading from MCPDict 開封 (no Zhengzhou table; the row matches Kaifeng).
    en_us: ["husband", "ˈhʌzbənd"],  // Same word as standard English; IPA from the row's own cells (butter ˈbʌɾɚ, Monday ˈmʌndeɪ).
    en_ca: ["husband", "ˈhʌzbənd"],  // Same word as standard English; IPA from the row's own cells (butter ˈbʌɾɚ, Monday ˈmʌndeɪ).
    en_app: ["husband", "ˈhʌzbənd"],  // Same word as standard English; IPA from the row's own cells (butter ˈbʌɾɚ, Monday ˈmʌndeɪ).
    en_ph: ["husband", "ˈhʌzbənd"],  // Same word as standard English; IPA from the row's own cells (butter ˈbʌtɚ, Monday ˈmʌndeɪ).
    en_ng: ["husband", "ˈhɔzbənd"],  // Same word as standard English; IPA from the row's own cells (butter ˈbɔtə, Monday ˈmɔndeː, honey ˈhɔni).
    en_scouse: ["husband", "ˈhʊzbənd"],  // Same word as standard English; IPA from the row's own cells (butter ˈbʊt̪sə, honey ˈhʊni, hand hand).
    en_geordie: ["husband", "ˈhʊzbənd"],  // Same word as standard English; IPA from the row's own cells (butter ˈbʊtɐ, honey ˈhʊni, hand hand).
    en_manc: ["husband", "ˈhʊzbənd"],  // Same word as standard English; IPA from the row's own cells (butter ˈbʊtɐ, hundred ˈhʊndɹəd, hand hand).
    pt_br: ["marido", "maˈɾidu"],  // Same word as Portuguese; d before final -o is not palatalised.
    pt_cv: ["marido", "maˈɾidu"],  // Same word as Portuguese.
    pt_mo: ["marido", "maˈɾiðu"],  // Same word as Portuguese, with the row's lenition between vowels.
    vi_c: ["chồng", "cəwŋ͡m˦˨"],  // Same word as standard Vietnamese, in the row's Central tone and spelling of ch and -ông.
    vi_s: ["chồng", "cəwŋ͡m˨˩"],  // Same word as standard Vietnamese, in the row's Southern tone and spelling of ch and -ông.
    ja_kg: ["夫", "otːo"],  // The standard word, used here as everywhere in Japan.
    ja_sd: ["夫", "otːo"],  // The standard word, used here as everywhere in Japan.
    el_koi: ["ἀνήρ", "aˈne̝r"],
    la_late: ["vir", "βer"],
    egy_dem: ["hy", "hai"],
    vi_mid: ["chào᷃", "cawŋ͡m˨˩"],
    mn_cn: ["ᠡᠷ᠎ᠡ ᠨᠥᠬᠦᠷ", "ər nɵxɵr"],
    jya: ["pʰa wja", "pʰawja"],
    mjg: ["lohan", "loxan"],  // Also liuhan.
    mvf: ["lohan", "loxan"],  // Also liuhan.
    peh: ["nokor", "nokor"],
    qxs: ["tshieme", "tsʰie˥˥me˧˩"],  // The word for man is tʃɿ.
    sce: ["nokie", "noˈkʰjə"],
    ahk: ["ka dze za", "kʰa˨˩dze˥za˨˩"],  // The same word as man.
    atb: ["làng", "laŋ˥˩"],
    bca: ["pojɪ̃", "po˥˥jɪ̃˨˩"],  // Sun 1991 (Jianchuan Bai) po⁵⁵jɪ̃²¹. Surface follows the row: IPA without tones. Man is tsi³³jĩ²¹; the list also gives pɯ³³.
    blt: ["ꪠꪺ", "pʰuə˨"],
    bru: ["cayac", "kəjak"],
    cja: ["ڤسآڠ", "pasaŋ"],  // Kvoeu-Hor & Friberg (1978) pasang; man is lakay, a different word.
    duu: ["lɑŋlɑ", "lɑŋlɑ"],  // The same word as man.
    ers: ["pʰozɑ", "pʰo˥˥zɑ˥˥"],  // Man is lioliozɿ in the same list, a different word.
    gqu: ["qɒ33 tau55", "qɒ˧˧ tau˥˥"],
    ii: ["ꌐꃶ", "sa˥vu˧˧"],
    ium: ["nqox", "ɡɔ˨˧"],
    jio: ["tʰa", "tʰa˩"],  // The word for a man is pʰɯ tsə.
    jiu: ["khɔ44phɔ33", "kʰɔ˦˦pʰɔ˧˧"],  // The same word as man.
    kdt: ["jaːʔ", "jaːʔ"],
    kjg: ["gleʔ", "ɡleʔ"],
    kmc: ["sau31", "sau˧˩"],  // Man is pan55 in the same list, a different word.
    kxm: ["ប្ដី", "pɗɛj"],
    lhu: ["ɔ̀-phɔ̂", "ɔ̀pʰɔ̂"],  // Sun 1991 (Black Lahu) ɔ³¹phɔ⁵³; man is hɔ³⁵qhᴀ⁵⁴. Spelling is derived: tone marks converted using the row's own pairs (53 ^, 54 ^ʼ, 31 grave, 35 acute, 21 grave with glottal, 11 macron).
    lic: ["pha3 ma:n1", "pʰa˩˩ maːn˥˧"],  // The same word as man; also tho:ŋ3 ploŋ3.
    lis: ["za-gu", "zɑ˧˩ɡu˧˧"],
    mlm: ["kɣa:u4", "kɣaːu˨˦"],
    mmd: ["ka6 la:u4", "ka˨˩˧ laːu˨˦"],  // ABVD gives la:k8 za:u4 for a husband who has children.
    mra: ["ʔak laŋ", "ʔak laŋ"],
    nuf: ["n̥ɔ̃55phɑ31", "n̥ɔ̃˥˥pʰɑ˧˩"],
    nxq: ["aigaiqssee", "a˧ka˨˩zɯ˧"],  // Wiktionary Naxi aigaiqssee 'husband' [ʔa³³ka²¹zz̩³³]; Sun 1991 has ʑa³³ka³¹zɯ³³. Man is zo³³tɕʰy³³, a different word.
    pmi: ["pu̵35tshɛ35", "pʉ˧˥tsʰɛ˧˥"],
    shx: ["pɤ44", "pɤ˦˦"],  // Also a22 pɤ44; man is le31 pɤ44.
    swi: ["ʔɣe1", "ʔɣe˩˩"],
    th_isan: ["ผัว", "pʰua˨˦"],  // Woman is ญิง.
    agt: ["atawa", "ʔatawa"],  // The same word means wife.
    aoz: ["mone", "mone"],  // Also the word for man, male.
    ban: ["kurenan", "kurenan"],
    bik: ["agom", "ʔaˈɡom"],
    bjn: ["laki", "laki"],
    bto: ["agom", "aˈɡom"],
    bts: ["paramangon", "paramaŋon"],
    bzg: ["roos", "roːs"],
    cia: ["mohane", "mohane"],
    ckv: ["napawan", "napawan"],  // The same word means wife.
    dtp: ["sao", "sao"],
    gor: ["hiyalo", "hijalo"],
    ivv: ["kakovot", "kakovot"],  // Kakovot is either spouse; kakovot a mahakay 'male spouse' when it must be said.
    ljp: ["lakəy", "lakəj"],
    mad: ["lake", "lake"],
    mdh: ["kaluma", "kaˈluma"],
    min: ["laki", "laki"],
    mrw: ["kawing", "kawiŋ"],  // The same word means wife.
    mui: ["laki", "laki"],
    nij: ["bana", "bana"],
    pag: ["asawa", "ʔaˈsawa"],  // Also 'wife': one word for the spouse.
    pam: ["asáwa", "aˈsawa"],
    pyu: ["kataguwin", "kataɡuwin"],
    pzh: ["mamaleng", "mamaləŋ"],
    sas: ["səmamə", "səmamə"],
    sda: ["muane", "muane"],  // Also 'man'.
    ssf: ["ayuzi", "ajuði"],
    szy: ["acawa", "atsawa"],
    tay: ["mlikuy", "mlikuj"],  // The same word means man.
    trv: ["snaw", "snaw"],
    tsu: ["vcongʉ", "vtsoŋɨ"],
    acn: ["nʲi31ŋau55", "nʲi˧˩ŋau˥˥"],
    bgq: ["घराळो", "ɡʱəraːɭo"],  // Ghar "house" with -āḷo "the one of it"; also written घर आळो.
    bhb: ["आदमी", "aːdmiː"],  // The same word is man.
    clk: ["me55jɑ55", "me˥˥jɑ˥˥"],  // The same word as man (me55jɑ55 in the same list).
    dz: ["རྨགཔ", "map"],
    kac: ["madu wa", "mətuʔ˧˩ wa˧"],  // Built on madu 'lord, master'.
    kgg: ["dui", "dui"],  // The word for man, duidze, is built on it.
    kha: ["u tnga", "u tŋa"],
    lif: ["ᤕᤧᤶᤒᤠ᤹", "jɛmbaʔ"],
    nag: ["mota", "mota"],  // The same word as man: mota aru maiki, man and woman.
    njo: ["kinungpu", "kinuŋpu"],  // Ki "house", nung "in", pu "father": the father in the house.
    nzm: ["napeu", "napeu"],
    rkt: ["ভাতার", "bʱataɾ"],
    sip: ["ཕོ་རྒྱག", "pʰoɡʲaʔ"],
    thr: ["लोगा", "loːɡaː"],
    tsj: ["tsʰeroʔ", "tsʰeɾoʔ"],
    twm: ["mᴀk13pᴀ53", "mᴀk˩˧pᴀ˥˧"],
    xkz: ["makpa", "makpa"],  // Related to Tibetan མག་པ mag pa 'son-in-law'.
    ace: ["lakoe", "lakoe"],
    hne: ["घरवाला", "ɡʱərʋaːlaː"],
    kxv: ["ḍokra", "ɖokra"],  // menha 'man, husband' is also used.
    nia: ["foʼomo", "foʔomo"],
    pwo: ["ဝၩ", "wa"],  // The word for man is ၦၡၩအခွၫ.
    rhg: ["hócom", "hoʃom"],
    myz: ["ࡁࡉࡋ", "bil"],
    sux: ["𒁮", "dam"],
    uga: ["𐎎𐎚", "mutu"],
    xpu: ["𐤀𐤔", "ʔiːʃ"],
    ave: ["𐬞𐬀𐬌𐬙𐬌", "paiti"],
    kho: ["𑀓𑁆𑀱𑀼𑀁𑀤𑀅", "kʂundaa"],
    sog: ["wyr", "wiːr"],
    ja_mvi: ["夫", "butu"],
    ja_oki: ["夫", "wutu"],
    kim: ["эр", "er"],  // The same word as man.
    ko_jeju: ["냄편", "nɛmpʰjʌn"],
    yux: ["пулут", "pulut"],  // The same word means old man.
    h_tagalog: ["ᜀᜐᜏ", "aˈsawa"],
    obr: ["လင်", "laŋ"],
    abq: ["хъацӏа", "qatsʼa"],  // Also the word for man.
    ani: ["кунтӏа", "kuntʼa"],
    aqc: ["бошор", "boʃor"],  // The same word as man.
    bal: ["مرد", "mard"],
    huz: ["бетӏергьан", "betʼerhan"],  // Man is а̇бу and wife ахъе, both different words.
    khv: ["хол", "χol"],
    khw: ["موش", "moːʃ"],  // Moš means man, adult male, and husband.
    nog: ["эр", "er"],
    pnb: ["خاوند", "xaːʋənd"],  // From Persian xāwand 'master'.
    yai: ["vir", "vir"],
    cmg: ["ᠡᠷ᠎ᠡ", "ere"],
    xng: ["ᠡᠷ᠎ᠡ", "ere"],
    xqa: ["beg", "beɡ"],
    ko_em: ["남편", "nampʰjən"],
    agx: ["шуй", "ʃuj"],
    ar_jo: ["جوز", "ʒoːz"],
    ar_ps: ["زوج / جوز", "zoːʒ / ʒoːz"],  // Second word جوز: Wiktionary, جوز, South Levantine Arabic section (audio al-Lidd); en 'husband' table, South Levantine line (جوز jōz, زوج zōj)
    azb: ["ار", "æɾ"],  // The same word as 'man' (ər, 'man; husband').
    bdk: ["фури", "furi"],
    jpr: ["שוהר", "ʃowhær"],
    kjj: ["инхъаьрду", "inqʰærdu"],
    kry: ["firi", "firi"],  // The same word as 'man'.
    sdh: ["شۊ", "ʃyː"],
    ssy: ["bacla", "baʕla"],
    tab: ["жилир", "ʒilir"],
    tig: ["ብእሲ", "bəʔəsi"],  // Man is እናስ, a different word.
    tkr: ["адамий", "adamij"],  // The same word as 'man'.
    tru: ["ܓܘܪܐ", "ɡawro"],
    udi: ["ишкъар", "iʃqʼar"],  // Also the word for man.
    pmh: ["पइ", "pai"],
    dje: ["kurɲe", "kurɲe"],
    gha: ["weg̣g̣id", "wɐɟːid"],
    kab: ["argaz", "arɡaz"],
    mlq: ["xe", "xe"],  // Also the word for 'man'
    rif: ["ⴰⵔⵢⴰⵣ", "ajɛz"],
    ses: ["kurɲe", "kurɲe"],
    shi: ["ⴰⵔⴳⴰⵣ", "arɡaz"],
    siz: ["ággʷid", "ˈaɡːʷid"],
    snk: ["kiine", "kiːne"],
    ttq: ["alǝs", "aləs"],
    zgh: ["ⴰⵔⴳⴰⵣ", "arɡaz"],
    mga: ["fer", "fʲer"],
    ohu: ["férj", "feːrj"],
    dag: ["shira", "ʃira"],
    deg: ["ọmosi", "ɔmɔsi"],
    dnj: ["gɔ̀n", "ɡɔ̃̀"],  // Gɔ̄n, on a mid tone, means 'male, man'.
    dyu: ["cɛ", "tʃɛ"],
    efi: ["ebe", "ebe"],
    fon: ["asú", "asú"],
    izz: ["ji", "dʒi"],
    kbp: ["walʋ", "walʊ"],
    kpe: ["surɔ̂ŋ", "surɔ̂ŋ"],
    kri: ["man", "man"],
    maw: ["sira", "sira"],
    spp: ["pooŋi", "poːŋi"],
    sus: ["mɔri", "mɔri"],
    urh: ["ọshare", "ɔʃaɾe"],
    tpn: ["mena", "ˈmẽna"],
    p_jpk: ["*wopitə", "wopitə"],
    pkar: ["*ḳac₁-", "kʼats"],
    ach: ["cwar", "tʃwar"],
    bem: ["umulume", "umulume"],
    bum: ["nnôm", "nnɔm"],
    cgg: ["iba", "iba"],
    kam: ["mũũme", "moːmɛ"],  // Also "man, male" (TLS male: ngũme).
    kde: ["nnume", "nːume"],
    kg: ["bakala", "bakala"],  // Also 'man'.
    ki: ["mũthuuri", "moðuːɾi"],
    ksb: ["mghoshi", "mɣoʃi"],  // The same word as "man" (TLS male: mghoshi).
    lua: ["mulume", "mulume"],  // The same word means man.
    nyo: ["iba", "iba"],
    om: ["dhirsa / abbaa manaa", "ɗirsa / abːaː manaː"],  // The word for man is dhiira (Wiktionary).; Second word abbaa manaa: Tilahun Gamta COED 2004 s.v. abbaa manaa, abbaa warraa; Mawadza & Ayanso Phrasebook 2017; IPA from the Qubee table and the row's own abbaa = abːaː (father cell), mana (house cell)
    rim: ["mughosia", "muɣosia"],  // Mughosia is the person noun of -ghosia 'male'.
    rn: ["umugabo", "umuɡabo"],  // Umugabo is also the word for 'man'.
    sbp: ["mgosi", "mɡosi"],  // The same word as "man" (male: uwugosi).
    sg: ["kôlï", "koli"],  // The same word means man.
    so: ["nin", "nin"],  // The same word means man.
    tll: ["omi", "omi"],
    wal: ["azinaa", "azinaː"],
    xed: ["zəʼal", "zəʔal"],
    her: ["omurumendu", "omurumendu"],
    kj: ["omushamane", "omuʃamane"],
    loz: ["muuna", "muːna"],
    mg: ["vady", "ˈvadi"],
    nbl: ["indoda", "indoda"],
    ng: ["omusamane", "omusamane"],
    nmn: ["tâa à̰a", "taa a̰a"],  // The same phrase means man: tâa 'person' plus à̰a 'male'.
    nso: ["monna", "monːa"],
    ny: ["mwamuna", "mwaˈmuna"],
    seh: ["mamuna", "mamuna"],
    sn: ["murume", "murume"],
    swb: ["mume", "mume"],
    ts: ["nuna", "nuna"],
    umb: ["ulume", "ulume"],
    ve: ["munna", "munːa"],
    lmo: ["marì", "maˈri"],  // Route by resemblance to the neighbouring forms (Italian marito, Venetian marìo); no etymology of its own.
    pms: ["marì", "maˈri"],
    acf: ["mawi", "mawi"],
    djk: ["man", "man"],  // The same word means man.
    gcr: ["mari", "maʁi"],
    gv: ["dooinney", "ˈdunʲə"],
    ie: ["marito", "maˈrito"],
    uby: ["kʷabẑa", "kʰʷabʐa"],
    vot: ["meez", "meːz"],
    agu: ["xhmil", "ʃmil"],
    bzj: ["hozban", "hozban"],
    cab: ["mari", "ˈmaɾi"],
    chf: ["itʼok", "itʼok"],
    ctu: ["noxiʼal", "noʃiʔal"],
    hch: ["kɨna", "kɨna"],
    huv: ["minojaran", "minoharan"],
    itz: ["icham", "itʃam"],
    kek: ["bʼeelom", "ɓeːlom"],
    mam: ["chmilbʼaj", "tʃmilɓaχ"],
    maz: ["xĩra", "ʃĩɾa"],
    mix: ["ii", "íǐ"],
    nhw: ["huehue", "ˈwewe"],  // Also 'old man'.
    ote: ["däme", "dãme"],
    otq: ["däme", "dãme"],
    poh: ["bʼahilbʼees", "ɓahilɓeːs"],
    tar: ["kuná", "kuna"],
    toc: ["takolú", "takolú"],
    tsz: ["uamba", "wamba"],  // The wife is temba.
    tzh: ["mamalal", "mamalal"],  // Related to mamal 'old man'.
    zap: ["xheelaʼ", "ʃeːlaʔ"],  // The same word means wife.
    abe: ["niswiak", "niswiak"],
    arp: ["nées", "néːs"],
    cr: ["ᓂᓈᐯᒼ", "ninaːpeːm"],
    esu: ["ui", "ui"],
    hai: ["tláal", "tɬɑ́ːl"],
    hup: ["-xungʼ", "-xuŋʔ"],
    iu: ["ᐅᐃᒃ", "uik"],
    jbo: ["nakspe", "ˈnakspe"],
    mic: ["njiʼnmum", "ndʒiːnəmum"],
    nv: ["hahastiin", "hɑ̀hɑ̀stʰìːn"],
    oj: ["ninaabem", "ninaːbem"],
    tlh: ["loDnal", "loɖnɑl"],
    tok: ["mije", "ˈmije"],
    tsi: ["naks", "naks"],
    yur: ["ʼne-nos", "ʔnenɔʂ"],
    agr: ["aishi", "aiʃi"],
    ay: ["chacha", "ˈtʃatʃa"],
    cag: ["tʃʼakfa", "tʃʼakfa"],
    cak: ["achijilom", "atʃixilom"],
    cni: ["nojime", "nohime"],  // Not the word for man (shirampari).
    cuk: ["sui", "sui"],
    emp: ["kima", "kiˈma"],
    guc: ["aʼwayuuse", "aʔwajuːse"],  // The same word as wife.
    gum: ["keg", "kek"],
    guu: ["heãɾõjə", "heãɾõjə"],
    kpj: ["hãbu", "hãbu"],  // The same word as man.
    niu: ["taane", "taːne"],  // The same word as man, male.
    pbb: ["nyu", "nju"],  // Not the word for man.
    pkp: ["tāne", "taːne"],  // The same word as man, male.
    pmt: ["tāne", "taːne"],  // The same word as man, male.
    rar: ["tāne", "taːne"],
    shp: ["bene", "bɨnɨ"],
    sm: ["tāne", "taːne"],
    tca: ["ngĩte", "ŋĩte"],  // Not the word for man (yatü).
    to: ["mali", "mali"],  // The same word as wife.
    tpy: ["eʃe", "eʃe"],
    tue: ["bãdʉ̃", "bãˈdɨ̃"],  // Not the word for man.
    ty: ["tāne", "taːne"],
    xav: ["damro", "damˈɾɔ"],
    aau: ["uwr", "uwɾ"],  // The same word as man.
    abs: ["paitua", "paitua"],  // Pai plus tua 'old', the counterpart of maitua 'wife'.
    aer: ["anewe", "anəwə"],  // The same word means wife.
    bzh: ["regga", "ɾəɣa"],
    ch: ["asagua", "aˈsaɡwa"],
    dbl: ["wiru", "ˈwiɻu"],
    djr: ["dhuway", "d̪uwaj"],  // Not the word for man (ḏirramu).
    emi: ["taita", "taita"],
    enq: ["akalingi", "akaliŋɡi"],
    fai: ["kimak", "kimak"],  // Also means male; not the word for man or person (kinim).
    ho: ["adavana", "adavana"],  // The same word means wife.
    hot: ["yamalô", "jamalo"],  // Not the word for man (anyô).
    hui: ["agali", "aɡali"],  // The same word as man.
    mai: ["पति", "pəti"],
    meu: ["adavana", "adavana"],
    nys: ["koort-maat", "koːʈmaːt"],  // The same word means wife.
    pcm: ["husband", "hɔzband"],
    pis: ["hasban", "hasban"],  // From English husband.
    pmy: ["suami", "ˈsuami"],
    pon: ["werek", "wɛrɛk"],
    roo: ["vatuato", "βatuato"],
    rtm: ["väväne", "vævæne"],
    syl: ["জামাই", "zamai"],
    tiw: ["purnayi", "puɾnaji"],
    tpi: ["man", "man"],
    wbp: ["kali", "kali"],
    woe: ["fitiya", "fitija"],  // The same word means wife.
    yap: ["figir", "fiɡir"],
    yle: ["moo", "mɔː"],
    nch: ["huehue", "ˈwewe"],  // Also means 'old man'.
    mcf: ["bënë", "bɨnɨ"],
    ar_lb: ["جوز", "ʒoːz"],
    ar_ma: ["راجل", "ˈraːʒil"],
    ar_sy: ["جوز", "ʒoːz"],
    ar_tn: ["راجل", "ˈɾaːʒəl"],
    arq: ["راجل", "ˈraːʒəl"],
    mxv: ["ii", "iː"],
    rki: ["လင်", "lɔ̀ɴ"],
    yao: ["msonogo", "msonoɡo"],  // The same word means wife.
    th_n: ["ผัว", "pʰua˩˧"],
    ttj: ["iba", "iβa"],
    bci: ["wun", "wũ"],
    chy: ["tsévéstoemo", "tsévéstoemo"],  // 'The one I sit with'; used for wife too.
    co: ["maritu", "maˈritu"],
    mer: ["mũkũrũ", "mokoɾo"],
    mus: ["ehe", "ihi"],
    nzi: ["kunli", "kunli"],
    tvl: ["avaga", "avaŋa"],  // The same word as wife.
    crx: ["ooki", "oːki"],
    gym: ["muko", "muko"],  // The same word as wife.
    tcy: ["ಕಂಡಣ್ಯೆ", "kaɳɖaɳje"],
    wls: ["ʻohoana", "ʔohoana"],  // The same word as wife.
    ada: ["huno", "huno"],
    aja: ["asu", "asu"],
    gaa: ["wu", "wu"],
    mos: ["sɩda", "sɪda"],
    tiv: ["nom", "nom"],
    bla: ["óomi", "óomi"],
    pot: ["nabém", "nabem"],
    cro: ["chilée", "tʃiléː"],
    nrf_gg: ["haomme", "ɔm"],
    pt_gw: ["maridu", "maˈridu"],
    rmf: ["džeeno", "ˈdʒeːno"],
    lg: ["omwami", "omwami"],
    nez: ["háama", "háːma"],
    omc: ["ñang", "ɲaŋ"],
    din: ["moc", "motʃ"],
    ndc: ["mwamuna", "mwamuna"],
    sid: ["minaanna", "minaːnːa"],  // mine 'house' + anna 'father'
    akb: ["halaklahi", "halaklahi"],
    bi: ["hasban", "hasban"],
    gil: ["buu", "buː"],
    pau: ["buch", "buʔ"],
    shn: ["ၽူဝ်", "pʰoː˨˦"],
    doi: ["घरैआला", "ɡʱərɛːaːlaː"],
    toj: ["tatamal", "tatamal"],
    bxd: ["jɔ̃31 lɔ̃55", "jɔ̃˧˩ lɔ̃˥˥"],  // jɔ̃³¹ is the prefix of kinship and other inalienable terms (Wiktionary).
    za: ["goeng", "koŋ˨˦"],
    ja_rys: ["夫", "budu"],
    ar_sd: ["راجل", "ˈraːɟil"],
    usp: ["ichjil", "itʃχil"],
    kos: ["tuhmwac", "tʌmʷɛ"],  // The same possessed word serves for father: tuhmuhk "my husband, my father".
    koy: ["-kkunʼ", "kːunʔ"],  // A possessed noun: bakkunʼ "her husband".
    bzd: ["wëm", "wɪm"],
    dak: ["hihnáku", "hihnáku"],
    fud: ["āvaga", "aːvaŋa"],
    hns: ["pati", "pətiː"],
    kln: ["manong'otiot", "manoŋotiot"],
    mrq: ["vahana", "vahana"],
    nus: ["cɔw", "cɔw"],
    suk: ["ngoshi", "nɡoʃi"],
    teo: ["ekiliokit", "ekiliokit"],
    awa: ["पती", "pətiː"],
    gbm: ["आदिम", "aːdim"],
    lkt: ["hiŋgnáku", "hĩɡnáku"],  // Literally 'her husband', like the row's wife tȟawíču 'his wife'.
    mas: ["olpayian", "ɔlpajian"],  // Also 'elder, married man'.
    prk: ["mēix", "me̤ʔ"],
    rcf: ["mari", "maʁi"],
    ter: ["îma", "ˈiːma"],
    xnr: ["पति", "pəti"],
    krc: ["эр", "er"],
    mzh: ["tochʼefwa hinʼu", "totʃʼefʷa hinʔu"],
    kmh: ["b", "mbə"],
    kmb: ["munumi", "munumi"],
    kqn: ["mulume", "mulume"],
    tum: ["mfumu", "mfumu"],  // Also means chief.
    bnn: ["mabananaz", "mabananað"],
    cnh: ["va", "va"],
    hoc: ["herel", "herel"],
    unr: ["kora", "koɽa"],  // The same word as 'a male'.
    apw: ["bikąʼ", "bikãʔ"],
    chb: ["sahaoa", "sahaoa"],  // The word for a man is cha.
    piu: ["miiṯa", "miːʈa"],  // The same word means wife: the Luritja Bible uses miiṯa for either spouse.
    li: ["maan", "maːn"],
    tdd: ["ᥚᥨᥝᥴ", "pʰo˧˥"],
    guz: ["omosacha", "omosaːtʃa"],  // also "man, male"
    hay: ["omushaija", "omuʃaidʒa"],  // also "man"
    akl: ["asawa", "ʔaˈsawa"],  // glossed "spouse; husband/wife"
    krj: ["bana", "bana"],
    ibg: ["atawa", "ʔatawa"],
    jra: ["rơkơi", "ɾəkəːj"],
    rad: ["ung", "uːŋ"],
    rsk: ["муж", "muʃ"],
    izh: ["mees", "meːs"],
    gwc: ["کٞھمن", "kʰamɑn"],  // مِیش 'man' is also used
    hac: ["mêrd", "meːɾd"],  // şû is also 'husband'
    shu: ["جوز", "dʒoːz"],  // زوج zooj is also listed
    btx: ["perbulangen", "pərbulaŋən"],
    mqy: ["rona", "rona"],  // also 'male'
    sxn: ["kawing", "kawiŋ"],  // same word as wife
    ets: ["ọdọ", "ɔdɔ"],  // Elimelech, B. (1976) A Tonal Grammar of Etsako, UCLA Working Papers in Phonetics 35, Appendix A 'A Comparative Wordlist'.
    kjp: ["ဝါ", "wà"],  // Kato 2009 (AALL 4:169-218) Hp column; Incubator Wp/kjp AIDS article.
    luz: ["mira", "miˈɾa"],  // Dadras, Izadi & Rezaei, Middle Persian words in the Boir-Ahmadi dialect, J. Contemporary Philology (https://journals.uki.
    psi: ["پانج", "paːndʒ"],  // Yun, Ju-Hong (2005) Pashai simple word list and texts with English and Pashto (SIL Language and Culture Archives; cited .
    mwk: ["ke", "ke"],  // Creissels 2009, Le malinké de Kita (via EvoLex Mande comparative dictionary, V. Vydrin).
    adi: ["milo", "milo"],  // Pertin, Osik (2009) Adi Dictionary (Gomusune), partial A–M (rogerblench.info; archived https://web.archive.org/web/20150.
    aiw: ["kiʼi", "kiʔi"],  // Aaraph-Amraph-Ingliz Kaps'et Keez, Qasstemissi Shirik (Aari-Amharic-English Vocabulary List, 2nd ed., Kyoto Univ., 2023;.
    alq: ["wìdigèmàgan", "wiːdiɡeːmaːɡan"],  // McGregor, Ernest. Algonquin Pocket Dictionary (Kitigan Zibi Anishinabeg, 2021 ed. of the Algonquin Lexicon), https://kit.
    kqz: ["xaib", "xaib"],  // du Plessis, Menán (2018) Kora: A Lost Khoisan Language of the Early Cape and the Gariep (UNISA Press), ch. 6 Kora-Englis.
    en_yk: ["husband", "ˈʊzbənd"],  // Same word as standard English; IPA from the row's own cells (STRUT ʊ as in blood blʊd, Monday ˈmʊndeː; h-dropping as in horse ɔːs, hand and).
    oar: ["בעל", "beʕel"],  // Comprehensive Aramaic Lexicon (CAL), lemma bˁl N "bˁl, bˁlˀ (bˁel, baˁlā) n.m. husband; lord; master. 1 husband, Common Aramaic. TAD B3.8 R.24 והן יהוישמע תשנא לבעלה ענניה: should PN1 hate her husband PN2" https://cal.huc.edu/oneentry.php?lemma=b(l%20N&cits=all; IPA: CAL vocalisation bˁel, written the way the row writes segolates (רגל /reɡel/, אבן /ʔaben/)
    zh_jh: ["丈夫", "tʂã˦˦ fu"],  // English Wiktionary 丈夫: Nanjing pronunciation + Dialectal synonyms of 丈夫 'husband' (Nanjing: 丈夫, 當家的, 男的...) "(Nanjing) Nanjing Pinyin: zhānfu ... (numbered) zhan4 fu0 Sinological IPA /ʈ͡ʂã⁴⁴ fu/" https://en.wiktionary.org/wiki/%E4%B8%88%E5%A4%AB; IPA: Wiktionary Nanjing IPA /ʈ͡ʂã⁴⁴ fu/. zh_jh is pinned at Nanjing and uses ˦˦ for qusheng (镜子 tɕiŋ˦˦)
    ale: ["ugix̂", "uɣiχ"],  // fr.wiktionary 'ugix̂' (Aleut), example from Bergsland & Dirks, Aleut tales and narratives (Jochelson 1910) "ugix̂ — Mari, époux. 'Aman ugii ayagaan alugax̂ ...' — Le mari dit à sa femme ... (Exemple en dialecte oriental.)" https://fr.wiktionary.org/wiki/ugix̂; IPA: Row rules g = /ɣ/ (qignax̂ /qiɣnaχ), x̂ = /χ/
    crk: ["ᓂᓈᐯᒼ", "ninaːpeːm"],  // itwêwina Plains Cree dictionary (ALTLab), entry ninâpêm, citing Wolvengrey 2001 Cree: Words and the Alberta Elders' Cree Dictionary "ninâpêm NDA-1 — my husband, my male lover (CW); my husband (AECD)" https://itwewina.altlab.app/search?q=husband; IPA: Standard Roman Orthography is phonemic (â/ê = long vowels); possessed form like the row's mother (ᓂᑳᐏᕀ /nikaːwij); syllabics follow the standard SRO-to-syllabics mapping
    pal: ["𐭱𐭥𐭣", "ʃoːj"],  // MacKenzie, A Concise Pahlavi Dictionary (archive.org OCR) "šōy [šwd | N ~] husband. English index: husband gādār, mērag, šōy." https://archive.org/details/a-concise-pahlavi-dictionary; IPA: MacKenzie transcription šōy; row style hōy hoːj
    p_hmx: ["*N-poˣ", "npo"],  // Ratliff 2010 via ABVD Proto-Hmong-Mien (lexibank abvd 739) "Proto-Hmong-Mien | husband | *N-poX" https://raw.githubusercontent.com/lexibank/abvd/master/cldf/forms.csv; IPA: tone X → ˣ, dropped; N- prefix written n as the row's *N-təu ntəu
    ngu: ["nohuehuentzin", "nowewentsin"],  // In yencuic iyectlajtoltzin Dios (Guerrero Nahuatl NT), John 4:17 'Xnicpia nohuehuentzin'; also mohuehuentzin (Jn 4:16) and ihuehuentzin (Rom 7:2) "Xhuiya xcanati mohuehuentzin (go call your husband); Xnicpia nohuehuentzin (I have no husband); Rom 7:2 ihuan ihuehuentzin hasta queman miqui" https://ebible.org/nguNT/JHN04.htm; IPA: row orthography rule hu=w, tz=ts; stem without possessive prefix [verifier: The source only ever has possessed forms (no-/mo-/i-huehuentzin). The bare form huehuentzin was made by cutting off the prefix and is not attested. The row alre]
    naq: ["aob", "aob"],  // Appendix:Khoekhoe Swadesh list (en.wiktionary), item 41 'husband' "|wrd041={{l|naq|aob|(ǃgamme-)ao.b}}, {{l|naq|kaikhoeb|kaikhoe.b}} (no. 41 = husband)" https://en.wiktionary.org/wiki/Appendix:Khoekhoe_Swadesh_list; IPA: row style with PGN -b kept (khoeb /kʰoeb)
    cng: ["nə guaʴ", "nə ɡua˞"],  // Sun 1991 via lexibank suntb (Qiang, Mawo) "MawoQiang | husband | nə guaʴ" https://github.com/lexibank/suntb; IPA: Source phonetic transcription; ʴ → ˞, g → ɡ
    frr_amr: ["maan", "maːn"],  // English Wiktionary, North Frisian maan, labelled Föhr-Amrum (kaikki.org North Frisian dump) "maan (Föhr-Amrum) masculine: man (adult male human); husband"; IPA: Same word and IPA as the row's man maan /maːn
    auj: ["amə̀dən", "aˈmədən"],  // English Wiktionary, Appendix:Awjila Swadesh list "41 | husband | amə̀dən"; IPA: Row grave-accent stress convention; homonym lock man/husband
    ruq: ["bărbat", "bərˈbat"],  // English Wiktionary, Appendix:Megleno-Romanian Swadesh list "husband = bărbat (man = bărbat, mascur)"; IPA: Same word and IPA as the row's man bărbat /bərˈbat (homonym lock man/husband)
    zh_han: ["夫", "pwa"],  // StarLing database bigchina, character 夫 "Character: 夫 ... Western Han Chinese: pa; Eastern Han Chinese: pwa ... English meaning: man, husband; suffix for men in various occupations" https://starlingdb.org/cgi-bin/response.cgi?root=config&morpho=0&basename=/data/china/bigchina&first=1&text_character=夫; IPA: StarLing Eastern Han reading (row field)
    dru: ["tawane", "tawanə"],  // 原住民族語言線上詞典 (e-dictionary.ilrdf.org.tw, ILRDF), Rukai (霧台魯凱語 Budai) "tawane — 丈夫" https://e-dictionary.ilrdf.org.tw/; IPA: the row writes Budai e as ə (lridame /ɭidamə/)
    nhx: ["ihue̱huej", "iweːweh"],  // Wolgemuth et al. 2002, Diccionario náhuatl de los municipios de Mecayapan y Tatahuicapan de Juárez, Veracruz (ILV), archive.org nahuatlmecaypantatahuicapandiccionario "ihue̱huej, ihué̱j s. pos. esposo, marido (su) Véase: hue̱huej (p. 55); Spanish index: esposo m. ihuehuej, itahuícal" https://archive.org/details/nahuatlmecaypantatahuicapandiccionario; IPA: Wolgemuth orthography as the row uses it (underlined vowel = long, hu=w, j=h); possessed citation form, as the dictionary lists it
    ik: ["ui", "ui"],  // Seiler, Iñupiatun Eskimo Dictionary (SIL, 2012) "ui n. husband. See: tuvaaqqan. ... husband n. aŋutnuniq; n. ui." https://static1.squarespace.com/static/58929ed817bffc5e4d930b78/t/61958cc63307101642669087/1637190868466/In%CC%83upiatun+Eskimo+Dictionary%E2%80%94NANA.pdf; IPA: regular orthography read as written
    dsh: ["bel", "bel"],  // Daasanach Dictionary (SIL Ethiopia, Webonary, slug 'daasanach') "bél N husband; my husband; friend bwana ... Usually encountered as /bélchú/" https://cloud-api.webonary.org/v1/search/entry/daasanach?text=husband; IPA: regular orthography, tone dropped as in the row
    cay: ["hegę́hjih", "heɡɛ̃́hdʒih"],  // Dyck, Froman, Keye & Keye 2024, A grammar and dictionary of Cayuga, §23 kinship terms and English index s.v. husband/spouse "⌊int-gęhjih⌋ 'spouse' (literally 'old person'): hegę́hjih 'my husband', 'my old man' (informal)" https://archive.org/details/oapen-20.500.12657-90226; IPA: Row conventions: j = dʒ, ę = ɛ̃; possessed kin form like row mother knó:haʼ 'my mother'
    ar_ye: ["زوج", "zawdʒ"],  // Qafisheh, Yemeni Arabic I (1984), Sanaani Arabic, drills and texts "zawj -- zawjata; ... Hagg zawji ('my husband's')" https://archive.org/details/qafisheh-h.-a.-yemeni-arabic-1-1984; IPA: Source transcription; one syllable
    ne: ["लोग्ने", "loɡne"],  // ru.wiktionary муж, Nepali translation + en.wiktionary लोग्ने (refs: Nepal Academy dictionary, Schmidt) "ru: |ne=[[लोग्ने]]; en: लोग्ने Noun # (informal) husband; syn श्रीमान, बुढा" https://en.wiktionary.org/wiki/लोग्ने; IPA: Regular Devanagari reading as in the row (पानी paːniː, आगो aːɡo); the entry uses the ne-IPA module
    p_sit: ["*pa", "pa"],  // English Wiktionary Reconstruction:Proto-Sino-Tibetan/pa (kaikki extract) "*pa noun: male; man; husband. Descendants: Chinese 夫, Proto-Kuki-Chin *paa, Proto-Central Naga *pa, Proto-Karen *phaᴬ …" https://en.wiktionary.org/wiki/Reconstruction:Proto-Sino-Tibetan/pa; IPA: Reconstruction notation as printed
    ar_iq: ["زوج", "zoːdʒ"],  // Alkalesi, Modern Iraqi Arabic: A Textbook (pronunciation chapter and glossary) "oo ... zooj (husband); Iraqi diphthongs 'ay' and 'aw' as in zooj for zawj (husband); glossary: zooj / azwaaj (M)" https://archive.org/details/modern-iraqi-arabic-a-textbook-by-yasin-m-alkalesi; IPA: Textbook transcription zooj, with oo = /oː/ as the book's vowel chart states and j = /dʒ/.
    pcc: ["guaanl", "kuaːn˨˦"],  // Luodian Bouyei Dictionary (SIL, Webonary) "guaanl n :: Husband. ... guaanlbax np :: Husband and wife. 'gahdamx lix guaanlbax diz haux' — there was only a husband and wife pounding rice" https://cloud-api.webonary.org/v1/search/entry/bouyei?text=husband; IPA: Spelling rules the row already uses: g = k, aa = aː, tone l = ˨˦. The same source also lists gooiz and jaauc for 'husband'
    anp: ["घोरवाला", "ɡʱoːrʋaːlaː"],  // SIL Angika dictionary (Webonary) "घोरवाला, घोरवाली/ कन्या — जे मरदाना से एक जलानी के बियाह भयले, जे जलानी से एक मरदाना के बियाह भयले (4.1.9.2.1 पति, पत्नी)" https://cloud-api.webonary.org/v1/search/entry/angika?text=पति; IPA: Devanagari spelling rules the row already uses (घ = ɡʱ, ओ = oː, medial व = ʋ)
    dtp_kzj: ["savo", "savo"],  // SIL Webonary Kadazan (Coastal) dictionary (slug 'kadazan') "savo spouse, husband or wife pasangan, suami atau isteri … Guminavo zou di savo ku. 'I love my husband.'" https://cloud-api.webonary.org/v1/search/entry/kadazan?text=husband; IPA: Row rule: read as written
    p_dra: ["*kaṇṭanṯu", "kaɳʈanʈu"],  // English Wiktionary, Reconstruction:Proto-Dravidian/kaṇṭanṯu, citing Krishnamurti, The Dravidian Languages p. 525 and DED 1173 "*kaṇṭ- + *-anṯu. Noun: husband, warrior. Descendants: Malayalam കണ്ടൻ, Tamil கண்டன். References: R:dra:DL page=525; R:dra:DED 1173" https://en.wiktionary.org/wiki/Reconstruction:Proto-Dravidian/ka%E1%B9%87%E1%B9%ADan%E1%B9%AFu; IPA: Reconstruction as printed. ṇṭ is written ɳʈ, and the row writes ṯ as ʈ (*mūnṯu /muːnʈu; *niṯ- /niʈ). Note that only South Dravidian (Tamil, Malayalam) reflexes are listed.
    p_kor: ["*syaoŋ", "sjaoŋ"],  // Starostin, Tower of Babel, Korean database (koret), citing Nam 297 "Proto-Korean: *sjā'òŋ ; Meaning: husband ; Middle Korean: sjā'òŋ" https://starlingdb.org/cgi-bin/response.cgi?root=config&morpho=0&basename=/data/alt/koret&first=1&text_meaning=husband; IPA: Starostin notation; length/tone marks and syllable-boundary apostrophe dropped [verifier: Confirmed: koret has *sjā'òŋ 'husband' (MK sjā'òŋ). Following the row's koret normalization, length and tone marks and the apostrophe are removed and j becomes ]
    st: ["monna", "monːa"],  // E. Casalis (ed.), English-Sotho Vocabulary, Morija 1905, p. 104 (checked on the page scan) "Husband, n monna, mohatsa oa mosali; v ho baballa hantle." https://archive.org/details/englishsothovoca00casauoft; IPA: Regular orthography. Double consonants are written with ː, as the row does for mollo /molːo/ and mme /mːɛ/.
    ibb: ["ebe", "ebe"],  // Kaufman, E. M. (1972) Ibibio Dictionary (ERIC ED067960) "ébé n husband ; ... ébé ... groom lit husband of (English index: 'husband n ébé')" https://archive.org/details/ERIC_ED067960; IPA: Kaufman's phonemic transcription; tones dropped as in the row (eka /eka/, ete /ete/)
    ngl: ["iya", "ija"],  // SIL Webonary Lomwe–English dictionary (lomwe) "iya | n | husband" https://cloud-api.webonary.org/v1/search/entry/lomwe?text=husband; IPA: Row rule: y = j
    bbc: ["tunggane doli", "tuŋɡanɛ doli"],  // Rosetta Project, Toba Batak Swadesh List (archive.org rosettaproject_bbc_swadesh-1) "husband: tuŋganε doli" https://archive.org/details/rosettaproject_bbc_swadesh-1; IPA: Rosetta phonemic transcription
    srr: ["kor", "kor"],  // Rosetta Project, Serer-Sine Swadesh List (archive.org rosettaproject_srr_swadesh-1) "husband: kor" https://archive.org/details/rosettaproject_srr_swadesh-1; IPA: Rosetta phonemic transcription
    tem: ["u-wos", "uwos"],  // Rosetta Project, Temne Swadesh List "husband: u˗wos" https://archive.org/details/rosettaproject_tem_swadesh-1; IPA: Rosetta transcription; prefix hyphen as in row
    zne: ["kumba", "kumba"],  // Rosetta Project, Zande Swadesh List "husband: kumba" https://archive.org/details/rosettaproject_zne_swadesh-1; IPA: Rosetta transcription
    pnt: ["άγρος", "ˈaɣros"],  // Athanasiadis, Λεξικό της Ποντιακής Διαλέκτου, via linguapontica.gr id 3464 (listed under Modern Greek άντρας, meaning id 3505) "άγρος (ο) Προφορά: άγρος — άντρας; Προέλευση: από το αρχαίο άωρος; Παράδειγμα: Ο άγρο μ' παλληκάρτς ας έν' και τ' οσπίτι μ' τσατσί' τρυπίν ας έν'." https://linguapontica.gr/word/?id=3464; IPA: Greek orthography (γ=ɣ), accented syllable stressed. The example 'ο άγρο μ'' means 'my husband'
    tly: ["şü", "ʃy"],  // Russian Wiktionary, Talysh entry шү (kaikki.org ruwiktionary Talysh extract) "шү (Талышский, существительное) — муж" https://kaikki.org/ruwiktionary/Талышский/index.html; IPA: Cyrillic ш=ş /ʃ/, ү=ü /y/, transliterated into the row's Latin like the earlier cells (шәвкү → şəvkü /ʃəvky/)
    gsw_als: ["Mànn", "mɔn"],  // Martin & Lienhart, Wörterbuch der elsässischen Mundarten (ElsWB), entry Mann (Wörterbuchnetz lemid M00677) "Mann [Màn allg.; ... Pl. Manər fast allg.; Mænər Str. ...] m. Mann, Ehemann, der Mann des Hauses, Hausvater." https://woerterbuchnetz.de/?sigle=ElsWB&lemid=M00677; IPA: Same word and same spelling/IPA as the row's existing 'man' cell (Mànn /mɔn/); ElsWB gives the sense Ehemann
    xsr: ["ཁྱོ་བ", "kʰjowa"],  // Tournadre et al., Sherpa-English and English-Sherpa Dictionary (2009), English-Sherpa p.176 "husband ཁྱོ་བ། khyōwa (guide: "khy ... khyowa 'husband'")" https://archive.org/details/sherpa-dictionary-first-edition-2009; IPA: Guide: khy = aspirated 'cu' as in acute, so kʰj. Macron (tone) dropped. Tibetan read from the page image.
    ygr: ["nouʼa", "nouʔa"],  // Renck (1977) Yagaria Dictionary, PL C-37 (PDF p.200) "nouʼa n 3 husband. noudimaʼ 'my husband'. cf. eteʼa (eteʼa marked K dialect), naluʼa" https://openresearch-repository.anu.edu.au/items/6eb45c69-0075-46d8-9c8b-420290e7aadf; IPA: ʼ→ʔ per row (avoʼa /avoʔa/)
  },
};
