/**
 * Uncle — a parent's brother, and whether a language asks 'on which side?'
 * 
 * PARTIAL WORD (🧪). Twin of grandmother, with the same rule. Turkish amca and
 * dayı, Arabic عم and خال, Hindi चाचा and मामा, Finnish setä and eno keep the
 * father's and the mother's brother apart; English, French and Russian have one
 * word. RULE: the cell is the FATHER'S BROTHER where the language splits them,
 * and the note gives the mother's brother; otherwise the single word. Where a
 * language also splits older and younger, the first word in the source stands.
 * Routes:
 *   split  different words for the father's and the mother's brother
 *   one    one word for both
 */
WORDS.uncle = {
  partial: true,
  emoji: "👨‍🦳",
  label: {
    en: "Uncle",
    ja: "おじ",
    ko: "삼촌",
    zh: "叔叔 / 舅舅",
    yue: "阿叔 / 舅父",
    vi: "Chú / cậu",
    th: "ลุง / อา / น้า",
    id: "Paman",
    hi: "चाचा / मामा",
    de: "Onkel",
    fr: "Oncle",
    it: "Zio",
    es: "Tío",
    es_eu: "Tío",
    es_mx: "Tío",
    pt: "Tio",
    pt_eu: "Tio",
    pt_br: "Tio",
    ru: "Дядя",
    uk: "Дядько",
    ar: "عم / خال",
    he: "דוד",
    sw: "Ami / mjomba",
  },
  definition: {
    en: "Uncle — a parent's brother. Many languages ask which side: Turkish amca and dayı, Arabic عم and خال, Hindi चाचा and मामा, Finnish setä and eno. English, French and Russian have one word for both. Where a language splits them, the map shows the father's brother and the note gives the mother's.",
    ja: "おじ — 親の兄弟。どちら側のおじかを言い分ける言語は多い。トルコ語 amca と dayı、アラビア語 عم と خال、ヒンディー語 चाचा と मामा、フィンランド語 setä と eno。英語・フランス語・ロシア語は一語で済ませる。言い分ける言語では、地図には父の兄弟を載せ、母の兄弟は注に記す。",
    ko: "삼촌 — 부모의 남자 형제. 어느 쪽인지 가리는 언어가 많다. 튀르키예어 amca와 dayı, 아랍어 عم과 خال, 힌디어 चाचा와 मामा, 핀란드어 setä와 eno가 그렇다. 영어, 프랑스어, 러시아어는 한 낱말로 쓴다. 둘을 가르는 언어는 지도에 아버지의 형제를 싣고, 어머니의 형제는 주석에 적는다.",
    zh: "叔叔、舅舅——父母的兄弟。许多语言要分清是哪一边：土耳其语 amca 和 dayı、阿拉伯语 عم 和 خال、印地语 चाचा 和 मामा、芬兰语 setä 和 eno。英语、法语和俄语两边用同一个词。分开说的语言，地图上显示父亲的兄弟，母亲的兄弟写在注释里。",
    yue: "阿叔、舅父——父母嘅兄弟。好多語言要分清係邊一邊：土耳其語 amca 同 dayı、阿拉伯語 عم 同 خال、印地語 चाचा 同 मामा、芬蘭語 setä 同 eno。英語、法語同俄語兩邊用同一個詞。分開講嘅語言，地圖上顯示老豆嘅兄弟，阿媽嘅兄弟寫喺註釋。",
    vi: "Chú / cậu — anh em trai của cha mẹ. Nhiều tiếng phân biệt bên nào: tiếng Thổ Nhĩ Kỳ amca và dayı, tiếng Ả Rập عم và خال, tiếng Hindi चाचा và मामा, tiếng Phần Lan setä và eno. Tiếng Anh, tiếng Pháp và tiếng Nga dùng một từ cho cả hai. Với những tiếng phân biệt, bản đồ ghi anh em trai của cha, còn phần chú thích ghi anh em trai của mẹ.",
    th: "ลุง อา น้า — พี่น้องชายของพ่อแม่ หลายภาษาแยกว่าเป็นฝ่ายไหน ภาษาตุรกี amca กับ dayı ภาษาอาหรับ عم กับ خال ภาษาฮินดี चाचा กับ मामा ภาษาฟินแลนด์ setä กับ eno ภาษาอังกฤษ ฝรั่งเศส และรัสเซียใช้คำเดียว ในภาษาที่แยก แผนที่แสดงพี่น้องชายของพ่อ และหมายเหตุบอกพี่น้องชายของแม่",
    id: "Paman — saudara laki-laki orang tua. Banyak bahasa membedakan sisinya: amca dan dayı Turki, عم dan خال Arab, चाचा dan मामा Hindi, setä dan eno Finlandia. Bahasa Inggris, Prancis, dan Rusia memakai satu kata untuk keduanya. Pada bahasa yang membedakannya, peta menampilkan saudara laki-laki ayah, dan catatan memberi saudara laki-laki ibu.",
    hi: "चाचा / मामा — माता या पिता का भाई। बहुत सी भाषाएँ पूछती हैं कि किस ओर का: तुर्की amca और dayı, अरबी عم और خال, हिंदी चाचा और मामा, फ़िनिश setä और eno। अंग्रेज़ी, फ़्रांसीसी और रूसी में दोनों के लिए एक ही शब्द है। जहाँ भाषा दोनों को अलग करती है, नक्शे पर पिता का भाई दिखता है और टिप्पणी में माँ का भाई।",
    de: "Onkel — der Bruder eines Elternteils. Viele Sprachen fragen, auf welcher Seite: Türkisch amca und dayı, Arabisch عم und خال, Hindi चाचा und मामा, Finnisch setä und eno. Englisch, Französisch und Russisch haben ein Wort für beide. Wo eine Sprache sie trennt, zeigt die Karte den Bruder des Vaters, und die Anmerkung nennt den Bruder der Mutter.",
    fr: "Oncle — le frère d'un parent. Bien des langues demandent de quel côté : le turc amca et dayı, l'arabe عم et خال, le hindi चाचा et मामा, le finnois setä et eno. L'anglais, le français et le russe ont un seul mot pour les deux. Quand une langue les distingue, la carte montre le frère du père et la note donne le frère de la mère.",
    it: "Zio — il fratello di un genitore. Molte lingue chiedono da quale parte: il turco amca e dayı, l'arabo عم e خال, l'hindi चाचा e मामा, il finlandese setä e eno. L'inglese, il francese e il russo hanno una sola parola per entrambi. Dove una lingua li distingue, la mappa mostra il fratello del padre e la nota dà il fratello della madre.",
    es: "Tío — el hermano de uno de los padres. Muchas lenguas preguntan de qué lado: el turco amca y dayı, el árabe عم y خال, el hindi चाचा y मामा, el finés setä y eno. El inglés, el francés y el ruso tienen una palabra para ambos. Donde una lengua los separa, el mapa muestra al hermano del padre y la nota da al hermano de la madre.",
    es_eu: "Tío — el hermano de uno de los padres. Muchas lenguas preguntan de qué lado: el turco amca y dayı, el árabe عم y خال, el hindi चाचा y मामा, el finés setä y eno. El inglés, el francés y el ruso tienen una palabra para ambos. Donde una lengua los separa, el mapa muestra al hermano del padre y la nota da al hermano de la madre.",
    es_mx: "Tío — el hermano de uno de los padres. Muchas lenguas preguntan de qué lado: el turco amca y dayı, el árabe عم y خال, el hindi चाचा y मामा, el finés setä y eno. El inglés, el francés y el ruso tienen una palabra para ambos. Donde una lengua los separa, el mapa muestra al hermano del padre y la nota da al hermano de la madre.",
    pt: "Tio — o irmão do pai ou da mãe. Muitas línguas perguntam de que lado: o turco amca e dayı, o árabe عم e خال, o hindi चाचा e मामा, o finlandês setä e eno. O inglês, o francês e o russo têm uma palavra para os dois. Onde uma língua os separa, o mapa mostra o irmão do pai e a nota dá o irmão da mãe.",
    pt_eu: "Tio — o irmão do pai ou da mãe. Muitas línguas perguntam de que lado: o turco amca e dayı, o árabe عم e خال, o hindi चाचा e मामा, o finlandês setä e eno. O inglês, o francês e o russo têm uma palavra para os dois. Onde uma língua os separa, o mapa mostra o irmão do pai e a nota dá o irmão da mãe.",
    pt_br: "Tio — o irmão do pai ou da mãe. Muitas línguas perguntam de que lado: o turco amca e dayı, o árabe عم e خال, o hindi चाचा e मामा, o finlandês setä e eno. O inglês, o francês e o russo têm uma palavra para os dois. Onde uma língua os separa, o mapa mostra o irmão do pai e a nota dá o irmão da mãe.",
    ru: "Дядя — брат отца или матери. Многие языки спрашивают, с какой стороны: турецкое amca и dayı, арабское عم и خال, хинди चाचा и मामा, финское setä и eno. В английском, французском и русском для обоих одно слово. Где язык их различает, карта показывает брата отца, а в примечании дан брат матери.",
    uk: "Дядько — брат батька чи матері. Багато мов питає, з якого боку: турецьке amca і dayı, арабське عم і خال, гінді चाचा і मामा, фінське setä і eno. В англійській, французькій і російській для обох одне слово. Де мова їх розрізняє, мапа показує брата батька, а в примітці подано брата матері.",
    ar: "العم والخال — أخو أحد الوالدين. تسأل لغات كثيرة من أي جهة: التركية amca وdayı، والعربية عم وخال، والهندية चाचा وमामा، والفنلندية setä وeno. وللإنجليزية والفرنسية والروسية كلمة واحدة لكليهما. وحيث تفرق اللغة بينهما تعرض الخريطة أخا الأب، وتذكر الحاشية أخا الأم.",
    he: "דוד — אח של אחד ההורים. שפות רבות שואלות מאיזה צד: הטורקית amca ו־dayı, הערבית عم ו־خال, ההינדית चाचा ו־मामा, הפינית setä ו־eno. באנגלית, בצרפתית וברוסית יש מילה אחת לשניהם. בשפה שמבחינה ביניהם, המפה מציגה את אחי האב, וההערה נותנת את אחי האם.",
    sw: "Ami / mjomba — kaka wa mzazi. Lugha nyingi huuliza ni upande gani: Kituruki amca na dayı, Kiarabu عم na خال, Kihindi चाचा na मामा, Kifinlandi setä na eno. Kiingereza, Kifaransa na Kirusi vina neno moja kwa wote wawili. Pale lugha inapowatenganisha, ramani inaonyesha kaka wa baba, na maelezo yanampa kaka wa mama.",
  },
  family: {
    mhy: "unknown",
    aa: "split",
    aau: "split",
    ady: "split",
    af: "one",
    agx: "one",
    ami: "one",
    aqc: "one",
    ar: "split",
    ar_eg: "split",
    arn: "split",
    ast: "unknown",
    az: "split",
    ban: "one",
    be: "one",
    bew: "unknown",
    bg: "split",
    bi: "unknown",
    bn: "split",
    br: "one",
    ca: "one",
    cab: "unknown",
    cbk: "one",
    ceb: "one",
    chb: "split",
    ckb: "split",
    cng: "split",
    cs: "one",
    csb: "unknown",
    cv: "split",
    cy: "one",
    da: "one",
    dar: "split",
    de: "one",
    dv: "unknown",
    egl: "unknown",
    el: "one",
    en: "one",
    enm: "one",
    eo: "one",
    es: "one",
    et: "one",
    eu: "one",
    eve: "one",
    fa: "split",
    fi: "split",
    fr: "one",
    frr: "one",
    ga: "one",
    gl: "one",
    gmh: "split",
    goh: "split",
    grt: "split",
    gv: "one",
    haw: "one",
    he: "one",
    hi: "split",
    ht: "one",
    hy: "split",
    ia: "one",
    iba: "one",
    id: "one",
    ik: "split",
    ilo: "one",
    io: "one",
    is: "split",
    it: "one",
    ja: "one",
    ka: "one",
    kab: "one",
    kea: "unknown",
    kgp: "split",
    kha: "split",
    khb: "unknown",
    ko: "split",
    kpv: "split",
    ks: "split",
    kw: "one",
    lb: "one",
    lez: "split",
    lij: "one",
    liv: "split",
    lt: "one",
    ltg: "unknown",
    lv: "one",
    mak: "unknown",
    mbc: "split",
    mch: "split",
    mfe: "one",
    mk: "split",
    ml: "split",
    mnc: "split",
    mr: "split",
    mra: "one",
    mt: "one",
    mui: "unknown",
    nap: "unknown",
    nci: "one",
    ne: "split",
    nl: "one",
    nn: "split",
    no: "split",
    olo: "unknown",
    om: "split",
    or: "split",
    pam: "one",
    pbb: "split",
    pdc: "unknown",
    pjt: "split",
    pl: "one",
    pms: "one",
    prg: "split",
    pt: "one",
    rgn: "unknown",
    rmy: "one",
    ro: "one",
    rom: "one",
    ru: "one",
    rue: "unknown",
    rut: "split",
    rw: "split",
    sa: "split",
    sc: "one",
    scn: "one",
    sd: "split",
    se: "split",
    sid: "split",
    sjd: "split",
    sk: "split",
    slr: "split",
    srn: "unknown",
    stq: "one",
    su: "one",
    sv: "split",
    sw: "split",
    syc: "split",
    szy: "unknown",
    ta: "split",
    tab: "split",
    tao: "one",
    te: "split",
    tg: "split",
    tk: "split",
    tl: "one",
    tly: "split",
    tpi: "unknown",
    tr: "split",
    tsj: "split",
    udm: "split",
    uk: "one",
    ur: "split",
    vi: "split",
    vo: "one",
    vot: "one",
    wa: "one",
    yrl: "one",
    yue: "split",
    yur: "one",
    zh: "split",
    zza: "split",
    ha: "split",
    ee: "split",
    so: "split",
    la: "split",
    ota: "split",
    aii: "split",
    sco: "one",
    ps: "split",
    lo: "split",
    am: "one",
    djk: "unknown",
    sq: "split",
    nrf: "one",
    rm: "one",
    fy: "one",
    gd: "split",
    ang: "split",
    as: "split",
    oc: "one",
    yi: "one",
    crh: "split",
    sl: "split",
    bo: "split",
    pdt: "unknown",
    nv: "split",
    mn: "split",
    mi: "one",
    fur: "unknown",
    fro: "one",
    pap: "unknown",
    my: "split",
    th: "split",
    shn: "split",
    gld: "split",
    hu: "one",
    nrf_gg: "one",
    osp: "one",
    roo: "split",
    koi: "unknown",
    jv: "one",
    wo: "split",
    nio: "one",
    mnw: "one",
    kok: "split",
    ain: "one",
    war: "unknown",
    niv: "unknown",
    ln: "split",
    ksw: "one",
    ket: "one",
    szl: "one",
    yux: "one",
    km: "one",
    gu: "split",
    sah: "split",
    lzz: "one",
    ykg: "split",
    brh: "one",
    mdr: "unknown",
    sce: "split",
    swi: "split",
    ku: "split",
    tyz: "split",
    es_cr: "one",
    es_hn: "one",
    es_ni: "one",
    es_sv: "one",
    fr_lu: "one",
    fr_cm: "one",
    de_lu: "one",
    en_ng2: "one",
    es_bo: "one",
    es_py: "one",
    es_pa: "one",
    en_my: "one",
    en_wls: "one",
    en_jam: "one",
    en_ke: "one",
    fr_sn: "one",
    fr_ci: "one",
    fr_ht: "one",
    pt_mz: "one",
    nl_be: "one",
    en_za: "one",
    de_ch: "one",
    pt_ao: "one",
    ca_va: "one",
    ja_osa: "one",
    ja_aom: "one",
    ja_hak: "one",
    ja_kyo: "one",
    ja_hir: "one",
    ko_kp: "split",
    ko_bus: "split",
    ko_yb: "split",
    es_mx: "one",
    pt_br: "one",
    hyw: "split",
    en_aave: "one",
    en_nz: "one",
    en_au: "one",
    de_at: "one",
    smj: "split",
    en_south: "one",
    en_in: "one",
    en_ie: "one",
    en_sco: "one",
    en_yk: "one",
    en_brum: "one",
    en_wc: "one",
    en_est: "one",
    en_sg: "one",
    fr_qc: "one",
    fr_af: "one",
    fr_be: "one",
    fr_ch: "one",
    es_co: "one",
    es_cl: "one",
    es_ar: "one",
    es_cu: "one",
    es_pe: "one",
    es_an: "one",
    ko_hg: "split",
    ko_jl: "split",
    lij_t: "one",
    es_pr: "one",
    es_do: "one",
    es_gt: "one",
    es_ec: "one",
    es_uy: "one",
    es_ve: "one",
    ms: "one",
    sr: "split",
    hr: "split",
    bs: "split",
    en_us: "one",
    en_ca: "one",
    en_app: "one",
    en_ck: "one",
    en_scouse: "one",
    en_geordie: "one",
    en_manc: "one",
    en_ng: "one",
    en_ph: "one",
    pt_cv: "one",
    pt_mo: "one",
    ja_kg: "one",
    ja_sd: "one",
    vi_c: "split",
    vi_s: "split",
    ar_lev: "split",
    ar_lb: "split",
    ar_jo: "split",
    ar_ps: "split",
    ar_sy: "split",
    zh_tw: "split",
    el_koi: "one",
    la_late: "split",
    vi_mid: "split",
    mn_cn: "split",
    adx: "split",
    jya: "split",
    khg: "split",
    qxs: "split",
    ybe: "split",
    ahk: "split",
    bca: "split",
    bdq: "one",
    blr: "one",
    bru: "split",
    duu: "split",
    ers: "split",
    hmn: "split",
    hni: "split",
    jiu: "split",
    kdt: "one",
    kmc: "split",
    lhu: "split",
    lic: "one",
    nuf: "split",
    nxq: "split",
    pmi: "split",
    za: "split",
    bbc: "split",
    bik: "one",
    bto: "one",
    ckv: "one",
    hil: "one",
    mdh: "one",
    min: "split",
    pyu: "one",
    tay: "one",
    tsu: "one",
    clk: "split",
    kac: "split",
    kgg: "split",
    new: "split",
    sip: "split",
    twm: "split",
    el_grc: "one",
    el_kath: "one",
    hne: "split",
    kn: "split",
    si: "split",
    ar_qur: "split",
    cop: "split",
    hbo: "split",
    hy_grab: "split",
    bxr: "split",
    cjs: "split",
    evn: "one",
    ja_oki: "one",
    kca: "split",
    orh: "split",
    sel: "split",
    h_tagalog: "one",
    osn: "one",
    sa_edu: "split",
    xct: "split",
    xct_litpr: "split",
    ab: "split",
    abq: "split",
    ani: "split",
    bal: "split",
    bsk: "split",
    ce: "split",
    ddo: "split",
    doi: "split",
    huz: "split",
    inh: "one",
    myv: "one",
    os: "split",
    pa: "split",
    skr: "split",
    sva: "one",
    tt: "one",
    xal: "split",
    yai: "split",
    cmg: "split",
    och: "split",
    vi_han: "split",
    xng: "split",
    xqa: "split",
    zh_tang: "split",
    zh_wenyan_edu: "split",
    zh_yuan: "split",
    ja_chu: "one",
    ja_heian: "one",
    ko_em: "split",
    bdk: "split",
    bqi: "split",
    kry: "split",
    tig: "split",
    tkr: "split",
    tru: "split",
    udi: "split",
    en_em: "one",
    non: "split",
    ofs: "split",
    pmh: "split",
    auj: "split",
    ff: "split",
    gha: "split",
    mey: "split",
    es_sgl: "one",
    fr_class: "one",
    it_dan: "one",
    orv: "split",
    izz: "split",
    kpe: "split",
    tpn: "split",
    mg: "one",
    nd: "split",
    ve: "split",
    an: "one",
    fra_jer: "one",
    lmo: "one",
    vec: "one",
    srm: "split",
    crs: "one",
    fit: "split",
    fkv: "split",
    ie: "one",
    krl: "split",
    vro: "split",
    wym: "split",
    chf: "one",
    mam: "one",
    tar: "split",
    tzh: "split",
    abe: "split",
    chy: "split",
    hai: "split",
    jbo: "one",
    kl: "split",
    oj: "split",
    acu: "split",
    car: "split",
    quz: "split",
    tkl: "split",
    to: "split",
    cag: "one",
    emp: "one",
    guc: "split",
    moc: "one",
    plg: "one",
    tcs: "one",
    tob: "one",
    ig: "split",
    kri: "one",
    pqm: "split",
    nez: "split",
    smn: "split",
    bho: "split",
    yua: "one",
    prs: "split",
    nso: "split",
    tn: "split",
    xh: "split",
    cjy: "split",
    czh: "split",
    gan: "split",
    hak_cn: "split",
    hsn: "split",
    hsn_hy: "split",
    mnp: "split",
    nan: "split",
    nan_ph: "split",
    nan_xm: "split",
    nan_zz: "split",
    wuu: "split",
    yue_zs: "split",
    ja_edo: "one",
    ar_sd: "split",
    ote: "one",
    cdo: "split",
    cnp: "split",
    cpx: "split",
    czh_wy: "split",
    hsn_yz: "split",
    ja_mvi: "one",
    jam: "one",
    koy: "split",
    bzj: "one",
    gun: "split",
    hwc: "one",
    mns: "split",
    rcf: "one",
    sus: "one",
    dtp: "one",
    esu: "split",
    lbe: "split",
    mai: "split",
    mzh: "one",
    tet: "one",
    nds: "one",
    yo: "split",
    gaa: "split",
    kam: "split",
    kmb: "one",
    st: "split",
    ti: "split",
    ace: "one",
    syl: "split",
    tcy: "split",
    jup: "split",
    li: "one",
    sma: "split",
    xmf: "one",
    tdd: "split",
    guz: "split",
    akl: "one",
    jra: "one",
    rad: "split",
    rsk: "one",
    izh: "split",
    gwc: "split",
    hac: "split",
    shu: "split",
    btx: "split",
    hay: "split",
    sxn: "one",
    luz: "split",
    vmf: "one",
    psi: "split",
    adi: "split",
    mkz: "unknown",
    alq: "split",
    kqz: "split",
    sad: "split",
    kk: "split",
    uz: "split",
    he_mis: "one",
    p_ine: "split",
    hak_tw: "split",
    pi_edu: "split",
    quy: "split",
    tum: "split",
    alt: "split",
    hak_hl: "split",
    nan_te: "split",
    nan_qz: "split",
    zh_cd: "split",
    zh_sc: "split",
    zh_wh: "split",
    zh_jn: "split",
    zh_nj: "split",
    zh_db: "split",
    zh_zz: "split",
    yue_ts: "split",
    yue_nn: "split",
    yue_dg: "split",
    nan_pn: "split",
    wuu_hz: "split",
    wuu_jh: "split",
    wuu_sz: "split",
    wuu_nb: "split",
    wuu_wz: "split",
    yug: "unknown",
    saq: "split",
    com: "split",
    ssw: "split",
    gez: "unknown",
    pis: "unknown",
    ho: "unknown",
    luo: "split",
    ar_tn: "split",
    ar_ma: "split",
    ar_gulf: "split",
    shy: "split",
    kek: "unknown",
    co: "one",
    enq: "split",
    mdf: "unknown",
    tyv: "unknown",
    gag: "split",
    nch: "unknown",
    acf: "one",
    crk: "split",
    cr: "split",
    lld: "unknown",
    lad: "one",
    pi: "split",
    p_dra: "split",
    azb: "split",
    pnb: "split",
    rn: "split",
    mrw: "one",
    tsg: "one",
    ses: "unknown",
    ctu: "split",
    acn: "unknown",
    mic: "unknown",
    khv: "unknown",
    kpj: "split",
    zh_han: "one",
    ko_mid: "one",
    de_lut: "unknown",
    osx: "split",
    kaw: "one",
    vi_nom: "split",
    p_tun: "split",
    p_aav: "unknown",
    p_sit: "split",
    uby: "split",
    dag: "split",
    pwn: "one",
    bnn: "one",
    pon: "split",
    ssf: "unknown",
    arp: "split",
    vep: "unknown",
    yap: "unknown",
    kwk: "unknown",
    fa_clas: "split",
    otk: "unknown",
    okz: "unknown",
    zu: "split",
    mad: "one",
    ba: "unknown",
    mas: "unknown",
    mtq: "unknown",
    zdj: "unknown",
    rup: "unknown",
    hsb: "unknown",
    tlh: "split",
    dsb: "unknown",
    chr: "unknown",
    p_hmx: "unknown",
    pban: "unknown",
    pura: "split",
    psem: "split",
    paus: "unknown",
    awa: "split",
    arq: "split",
    sn: "unknown",
    ug: "unknown",
    qu: "unknown",
    rif: "unknown",
    lus: "split",
    huv: "unknown",
    shp: "split",
    agr: "split",
    hch: "split",
    fax: "unknown",
    mwl: "one",
    ckt: "unknown",
    djr: "unknown",
    win: "split",
    lkt: "unknown",
    dak: "unknown",
    ptrk: "unknown",
    emy: "one",
    afb: "split",
    ar_iq: "split",
    lg: "unknown",
    umb: "split",
    ki: "split",
    quc: "unknown",
    loz: "split",
    ruq: "split",
    bxd: "split",
    atj: "unknown",
    mus: "split",
    dsh: "split",
    ptai: "split",
  },
  routes: {
    split: {"color":"#db2777","emoji":"↔️","en":"father's brother ≠ mother's brother","ja":"父の兄弟と母の兄弟で別の語","ko":"아버지의 형제와 어머니의 형제가 다른 낱말","zh":"父亲的兄弟和母亲的兄弟用不同的词","yue":"老豆嘅兄弟同阿媽嘅兄弟用唔同嘅詞","vi":"anh em của cha ≠ anh em của mẹ","th":"พี่น้องชายของพ่อกับของแม่เป็นคนละคำ","id":"saudara ayah ≠ saudara ibu","hi":"पिता का भाई ≠ माँ का भाई","de":"Bruder des Vaters ≠ Bruder der Mutter","fr":"frère du père ≠ frère de la mère","it":"fratello del padre ≠ fratello della madre","es":"hermano del padre ≠ hermano de la madre","pt":"irmão do pai ≠ irmão da mãe","ru":"брат отца ≠ брат матери","uk":"брат батька ≠ брат матері","ar":"أخو الأب ≠ أخو الأم","he":"אחי האב ≠ אחי האם","sw":"kaka wa baba ≠ kaka wa mama"},
    one: {"color":"#2563eb","emoji":"👨","en":"one word for both","ja":"両方に一語","ko":"양쪽에 한 낱말","zh":"两边同一个词","yue":"兩邊同一個詞","vi":"một từ cho cả hai","th":"คำเดียวทั้งสองฝ่าย","id":"satu kata untuk keduanya","hi":"दोनों के लिए एक शब्द","de":"ein Wort für beide","fr":"un seul mot pour les deux","it":"una parola per entrambi","es":"una palabra para ambos","pt":"uma palavra para os dois","ru":"одно слово для обоих","uk":"одне слово для обох","ar":"كلمة واحدة لكليهما","he":"מילה אחת לשניהם","sw":"neno moja kwa wote wawili"},
    unknown: {"color":"#b45309","emoji":"❓","en":"not yet determined · needs a source","ja":"未判定 · 出典待ち","ko":"미판정 · 출처 필요","zh":"尚未判定 · 待查证","yue":"重未判定 · 等考證","vi":"chưa xác định · cần nguồn","th":"ยังไม่ระบุ · รอแหล่งอ้างอิง","id":"belum ditentukan · perlu sumber","hi":"अनिर्धारित · स्रोत चाहिए","de":"noch offen · Beleg fehlt","fr":"non déterminé · source manquante","it":"non determinato · manca la fonte","es":"sin determinar · falta la fuente","pt":"por determinar · falta a fonte","ru":"не определено · нужен источник","uk":"не визначено · потрібне джерело","ar":"لم يُحدَّد بعد · بحاجة إلى مصدر","he":"טרם נקבע · דרוש מקור","sw":"haijabainishwa · chanzo kinahitajika"},
  },
  data: {
    mhy: ["mamaʔ", "mamaʔ"],  // From smithborneo Maanyan: mamaʔ.
    aa: ["qammi", "ˈʕamːi"],  // Father's brother; mother's brother is abu.
    aau: ["aio", "ˈaio"],  // Father's brother; mother's brother is kam.
    ady: ["ятэш", "jaːtaʃ"],  // Father's brother; mother's brother is янэш.
    af: ["oom", "ʊəm"],
    agx: ["адад", "adad"],
    ami: ["faki", "faki"],
    aqc: ["дада", "dada"],  // One word for both: the IDS Archi list (in KinBank) gives дада for the father's and the mother's brother alike, beside a descriptive phrase for each side.
    ar: ["عم", "ʕamm"],  // Father's brother; mother's brother is خال.
    ar_eg: ["عم", "ʕamm"],  // Father's brother; mother's brother is خال.
    arn: ["malʸe", "malʸe"],  // Father's brother; mother's brother is weku.
    ast: ["tíu", "ˈtiu"],
    az: ["əmi", "æˈmi"],  // Father's brother; mother's brother is dayı.
    ban: ["rama", "ramə"],
    be: ["дзядзька", "ˈdzʲatsʲka"],
    bew: ["enciʼ", "ənˈtɕiʔ"],
    bg: ["чичо", "ˈtʃitʃo̟"],  // Father's brother; mother's brother is вуйчо.
    bi: ["angkel", "anɡkel"],
    bn: ["চাচা / কাকা", "tʃatʃa / kaka"],  // Father's brother; mother's brother is মামা.; second word কাকা: English Wiktionary, কাকা (Bengali) https://en.wiktionary.org/wiki/কাকা#Bengali (2026-12-17)
    br: ["eontr", "ˈẽwntʁ"],
    ca: ["tio", "ˈtiu"],
    cab: ["iyawürite", "iˈjawɨɾite"],
    cbk: ["tio", "ˈtio"],
    ceb: ["tito", "ˈtito"],
    chb: ["zepaba", "zepaba"],  // Father's brother; mother's brother is zuecha.
    ckb: ["مام", "maːm"],  // Father's brother; mother's brother is خاڵ.
    cng: ["e tɕi", "etɕi"],  // Father's brother; mother's brother is ə ku.
    cs: ["strýc", "striːts"],
    csb: ["wùja", "ˈwuja"],
    cv: ["мучи", "muˈdʑɪ"],  // Father's brother; mother's brother is кукка.
    cy: ["ewythr", "ˈɛu̯ɨ̞θr"],
    da: ["onkel", "ˈɔŋˀkəl"],
    dar: ["адавдзи", "adawdzi"],  // Father's brother; mother's brother is абдзи.
    de: ["Onkel", "ˈɔŋkl̩"],
    dv: ["ބޮޑުބޭބެ", "boɖubeːbe"],
    egl: ["zién", "θjeŋ"],
    el: ["θείος", "ˈθios"],
    en: ["uncle", "ˈʌŋkəl"],
    enm: ["uncle", "ˈunklə"],
    eo: ["onklo", "ˈonklo"],  // Defined as the brother (or brother-in-law) of the father or the mother: frato aŭ bofrato de patro aŭ patrino (Reta Vortaro).
    es: ["tío", "ˈtio"],
    et: ["onu", "ˈonu"],  // The brother of either parent (EKSS: ema v. isa vend); lell is a separate word for the father's brother only.
    eu: ["osaba", "os̺aba"],
    eve: ["этэ", "ətə"],  // Wiktionary glosses it 'father's or mother's elder brother': one word for both sides.
    fa: ["عمو", "ʔæˈmuː"],  // Father's brother; mother's brother is دایی.
    fi: ["setä", "ˈsetæ"],  // Father's brother; mother's brother is eno.
    fr: ["oncle", "ɔ̃kl"],
    frr: ["Oom", "oːm"],
    ga: ["uncail", "ˈuːŋkəlʲ"],  // Glossed 'brother of one's parent' (Wiktionary); deartháir athar 'father's brother' and deartháir máthar 'mother's brother' are descriptive phrases.
    gl: ["tío", "ˈtio"],  // Defined as the brother or sister of a person's father or mother: irmán ou irmá do pai ou da nai (Real Academia Galega).
    gmh: ["vetere", "ˈvetere"],  // Father's brother; mother's brother is ōheim.
    goh: ["fetiro", "ˈfetiro"],  // Father's brother; mother's brother is ōheim.
    grt: ["awang", "awanɡ"],  // Father's brother; mother's brother is mama.
    gv: ["naim", "neːm"],
    haw: ["ʻanakala", "ʔanakala"],  // Borrowed from English uncle, for the brother of either parent; the native term makua kāne, which also means father, likewise covers both sides (KinBank).
    he: ["דוד", "dod"],  // The brother of either parent (Wiktionary); Wiktionary's tables give דוד for both the paternal and the maternal uncle.
    hi: ["चाचा", "tʃaːtʃaː"],  // Father's brother; mother's brother is मामा.
    ht: ["tonton", "tɔ̃tɔ̃"],
    hy: ["հորեղբայր", "hoɾeχˈpɑjɾ"],  // Father's brother; mother's brother is քեռի.
    ia: ["oncle", "ˈonkle"],  // Wiktionary's tables give oncle for both the paternal and the maternal uncle.
    iba: ["aya", "ajaʔ"],
    id: ["paman", "ˈpaman"],
    ik: ["akkak", "akːak"],  // Father's brother; mother's brother is aŋatchiaq.
    ilo: ["tio", "ˈtijo"],
    io: ["onklulo", "onˈklulo"],  // Defined as 'fratulo di onua genitoro', a brother of one's parent (Ido Wiktionary); onklo is an uncle or aunt.
    is: ["föðurbróðir", "ˈfœːðʏrˌprouːðɪr"],  // Father's brother; mother's brother is móðurbróðir.
    it: ["zio", "ˈtsio"],
    ja: ["叔父", "odʑi"],
    ka: ["ბიძა", "b̥idzä"],  // One word for both sides: Wiktionary adds დედის მხრიდან 'on the mother's side' or მამის მხრიდან 'on the father's side' when it matters, and ბიძაშვილი 'cousin' is the child of either uncle.
    kab: ["zizi", "zizi"],
    kea: ["tiu", "tiu"],
    kgp: ["jóg", "jɔŋ"],  // Father's brother; mother's brother is kakrã.
    kha: ["kpa-nah", "kpa-nah"],  // Father's brother; mother's brother is ma-rit.
    khb: ["ᦟᦳᧂ", "luŋ˥˩"],
    ko: ["삼촌", "samtɕʰon"],  // Father's brother; mother's brother is 외삼촌.
    kpv: ["унай", "ˈunaj"],  // Father's brother; mother's brother is чож.
    ks: ["پیٔتٕر", "pjətɨr"],  // Father's brother; mother's brother is مام.
    kw: ["ewnter", "ˈɛʊntɛr"],
    lb: ["Monni", "ˈmoni"],
    lez: ["ими", "imi"],  // Father's brother; mother's brother is халу.
    lij: ["bàrba", "ˈbarba"],  // The brother of either parent: Casaccia's Genoese dictionary defines it as 'fratello del padre o della madre'.
    liv: ["izāveļ", "ˈizɑːˌveˀʎ"],  // Father's brother; mother's brother is jemāveļ.
    lt: ["dėdė", "ˈdʲeːdʲeː"],
    ltg: ["dzjadze", "ˈdzjadzʲæ"],
    lv: ["tēvocis", "ˈtæːvuotsis"],
    mak: ["aeng", "aˈeŋ"],
    mbc: ["papai", "papai"],  // Father's brother; mother's brother is inton.
    mch: ["ümü", "ɨmɨ"],  // Father's brother; mother's brother is wo.
    mfe: ["tonton", "tɔ̃tɔ̃"],  // From French tonton; mama is 'mother' (Wiktionary).
    mk: ["чичко", "ˈtʃitʃkɔ"],  // Father's brother; mother's brother is вујко.
    ml: ["വല്യച്ഛൻ", "ʋɐljɐtʃtʃʰɐn"],  // Father's brother; mother's brother is അമ്മാവൻ.
    mnc: ["ᠠᠮᠵᡳ", "ämtɕi"],  // Father's brother; mother's brother is ᡩᡝᡥᡝᠮᠠ.
    mr: ["काका", "kaːkaː"],  // Father's brother; mother's brother is मामा.
    mra: ["taʔ", "taʔ"],
    mt: ["ziju", "ˈtsiːju"],  // Wiktionary ziju 'uncle', on both sides; it displaced the native għamm (paternal) and ħal (maternal), both obsolete (review 877).
    mui: ["waq", "waːʔ"],
    nap: ["vuònculo", "ˈvwoŋkələ"],
    nci: ["tlahtli", "ˈtɬaʔtɬi"],
    ne: ["काका", "kaːkaː"],  // Father's brother; mother's brother is मामा.
    nl: ["oom", "oːm"],
    nn: ["farbror", "ˈfɑrbrʊr"],  // Father's brother; mother's brother is morbror (Wiktionary, Nynorsk), as in Bokmål.
    no: ["farbror", "ˈfɑrbrʊr"],  // Father's brother; mother's brother is morbror.
    olo: ["diädö", "ˈdʲiæ̯dʲø"],
    om: ["wasiila", "wasiːla"],  // Father's brother; mother's brother is eessuma. The Comprehensive Oromo–English Dictionary (2004) enters the father's brother as wasiila, with adeera and abbeera as synonyms, and the Oromo Newspaper Reader lexicon (1996) glosses all three 'uncle (paternal), father's brother'.
    or: ["କକେଇ", "kɔkei"],  // Father's brother; mother's brother is ମାମୁଁ.
    pam: ["bapa", "bapa"],
    pbb: ["yũũkwe", "jũːkwe"],  // Father's brother; mother's brother is kahka.
    pdc: ["Onkel", "ˈɔŋkəl"],
    pjt: ["mama", "ˈmama"],  // Father's brother; mother's brother is kamuṟu.
    pl: ["wujek", "ˈvujɛk"],  // Wiktionary wujek 'maternal or paternal uncle'; pl.wiktionary stryj: the old stryj/wuj split has faded (review 877).
    pms: ["barba", "ˈbarba"],  // The brother of either parent: Sant'Albino defines it as 'fratello del padre o della madre', and Zalli gives it for both sides.
    prg: ["tēwis", "teːwis"],  // Father's brother (tēvis in KinBank, after Schmalstieg); the mother's brother is awis, glossed 'Oheim' in the Elbing Vocabulary.
    pt: ["tio", "ˈtiu"],
    rgn: ["dàdo", "ˈdado"],
    rmy: ["kak", "kak"],  // One word for both sides: KinBank gives kak for the father's and the mother's brother, with dako pral 'mother's brother' as a descriptive alternative.
    ro: ["unchi", "uŋkʲ"],
    rom: ["kak", "kak"],
    ru: ["дядя", "ˈdʲædʲə"],
    rue: ["уйко", "ˈujko"],
    rut: ["дидды шу", "diddɨʃu"],  // Father's brother; mother's brother is гыгый.
    rw: ["so", "so"],  // Father's brother; mother's brother is marume.
    sa: ["पितृव्य", "pitr̩ʋjɐ"],  // Father's brother; mother's brother is मातुल.
    sc: ["tziu", "ˈθiu"],
    scn: ["ziu", "ˈtsiʊ"],  // The brother of either parent: Mortillaro's Sicilian dictionary defines it as 'fratello del padre, o della madre'.
    sd: ["چاچو", "tʃaːtʃoː"],  // Father's brother; mother's brother is مامو.
    se: ["eahki", "ˈea̯hkiː"],  // Father's brother; mother's brother is eanu.
    sid: ["wosiila", "woˈsiːla"],  // Father's brother; mother's brother is abbo.
    sjd: ["че̄дза", "ˈtʃʲi̯edza"],  // Father's brother; mother's brother is ӣнн.
    sk: ["strýc", "striːts"],  // Father's brother; mother's brother is ujo.
    slr: ["dada", "tada"],  // Father's brother; mother's brother is bov.
    srn: ["omu", "omu"],
    stq: ["Oom", "ˈoːm"],
    su: ["ua", "ua"],
    sv: ["farbror", "ˈfarːbrur"],  // Father's brother; mother's brother is morbror.
    sw: ["ami", "ˈami"],  // Father's brother; mother's brother is mjomba.
    syc: ["ܕܕܐ", "dɑðɑ"],  // Father's brother; mother's brother is ܚܠܐ.
    szy: ["baki", "baki"],
    ta: ["பெரியப்பா", "pɛɾɪjɐpːɑː"],  // Father's brother; mother's brother is மாமா.
    tab: ["ими", "imi"],  // Father's brother; mother's brother is халу.
    tao: ["maran", "maran"],
    te: ["పెత్తండ్రి", "pet̪ːaɳɖɾi"],  // Father's brother; mother's brother is మామ.
    tg: ["амак", "aˈmak"],  // Father's brother; mother's brother is тағо.
    tk: ["aga", "ɑːˈʁɑ"],  // Father's brother; mother's brother is daýza.
    tl: ["tito", "ˈtito"],  // Wiktionary tito 'uncle' (syn. tiyo, tiyuhin, amain); mamà 'uncle' is archaic and now means 'mister' (review 880).
    tly: ["amü", "amy"],  // Father's brother; mother's brother is day.
    tpi: ["ankol", "ankol"],
    tr: ["amca", "amˈdʒa"],  // Father's brother; mother's brother is dayı.
    tsj: ["ʔaptɕi", "ʔaptɕi"],  // Father's brother; mother's brother is ʔa◦dʑaŋ; ʔa◦ʑaŋ.
    udm: ["агай", "aˈɡaj"],  // Kinbank (Udmurt): father's brother agaj; mother's brother čužmurt.
    uk: ["дядько", "ˈdʲadʲkɔ"],
    ur: ["چچا", "tʃətʃaː"],  // Father's brother; mother's brother is ماموں.
    vi: ["chú", "tɕu˧˥"],  // Father's brother; mother's brother is cậu.
    vo: ["ziom", "tsiˈom"],
    vot: ["ono", "ˈono"],  // The brother of either parent: in the Votic dictionary a speaker says the mother's and the father's brother were both called ono alike.
    wa: ["mononke", "mɔnɔ̃k"],
    yrl: ["tutira", "tuˈtiɾa"],  // Glossed 'brother of one's parent' (Wiktionary); the Tupi-Guarani comparative lists record it for the mother's brother.
    yue: ["叔叔", "sʊk˥ sʊk˥"],  // Father's brother; mother's brother is 舅父.
    yur: ["cheemos", "tʃimɔʂ"],
    zh: ["叔叔", "ʂu˥ ʂu"],  // Father's brother; mother's brother is 舅舅.
    zza: ["ded", "dɛd"],  // Father's brother; mother's brother is daye.
    ha: ["baffa", "báfːà"],  // Father's brother; mother's brother is kawu.
    ee: ["tɔɖe", "tɔɖe"],  // Father's brother; mother's brother is wɔfa.
    so: ["adeer", "adeːr"],  // Father's brother; mother's brother is abti.
    la: ["patruus", "ˈpatruus"],  // Father's brother; mother's brother is avunculus.
    ota: ["عموجه", "amuˈdʒa"],  // Father's brother; mother's brother is دایی.
    aii: ["ܥܲܡܵܐ", "ʕamma"],  // Father's brother; mother's brother is ܚܵܠܵܐ.
    sco: ["uncle", "ˈʌŋkəl"],  // From Old French oncle; eme and mither-brither name the mother's brother only.
    ps: ["تره", "ˈtuɾa"],  // Father's brother; mother's brother is ماما.
    lo: ["ລຸງ", "luŋ˧˥"],  // A parent's older brother, from Proto-Tai *luŋ; the father's younger brother has his own word, ອາວ (Wiktionary), so the two sides are told apart, as in Thai.
    am: ["ኣጎት", "ʔaɡot"],  // One word for both sides: KinBank gives aggot for the father's and the mother's brother (Gelaye 1998).
    djk: ["tiyu", "tiju"],  // Borrowed from Portuguese tio; omu is a synonym. The source does not say whether either names one side only.
    sq: ["xhaxha", "ˈdʒadʒa"],  // Father's brother; mother's brother is dajë, from Ottoman Turkish dayı. The general word ungj comes from Latin avunculus.
    nrf: ["oncl'ye", "ɔ̃kʎ"],  // From Latin avunculus 'mother's brother', one word for both sides; tonton is a synonym.
    rm: ["aug", "awk"],  // One word for both sides; barba, the word for 'beard', is a synonym.
    fy: ["omke", "ˈomkə"],  // One word for both sides; the aunt is muoike.
    gd: ["bràthair-athar", "ˈpɾaːhəɾʲ ˈahəɾ"],  // Literally 'brother of the father'; the mother's brother is bràthair-màthar, and uncail is used only before names.
    ang: ["fædera", "ˈfæderɑ"],  // The father's brother; the mother's brother is ēam.
    as: ["খুৰা", "kʰuɹɑ"],  // The father's younger brother; the father's elder brother is বৰদেউতা bordeuta and the mother's brother মোমাই mümai.
    oc: ["oncle", "ˈuŋkle"],  // From Latin avunculus, one word for both sides.
    yi: ["פֿעטער", "ˈfɛtər"],  // From Old High German fetiro, once 'father's brother'; in Yiddish it is simply 'uncle'.
    crh: ["emce", "emdʒe"],  // The father's brother, like Turkish amca; the mother's brother is dayı.
    sl: ["stric", "striːts"],  // The father's brother; the mother's brother is ujec.
    bo: ["ཨ་ཁུ", "ə˥ kʰu˥"],  // The father's brother; the mother's brother is ཨ་ཞང a zhang.
    pdt: ["Onkel", "ˈɔŋkəl"],  // The entry gives one word for uncle without saying which side.
    nv: ["shizhéʼé yázhí", "ʃìʒéʔé jɑ́ʒí"],  // Literally 'my little father', the father's brother; the mother's brother is shidáʼí.
    mn: ["авга ах", "awk ax"],  // The father's brother; авга on its own means a paternal relative.
    mi: ["matua kēkē", "matua keːkeː"],  // Any sibling of a parent; kēkē, from kē 'different', marks the other line.
    fur: ["barbe", "ˈbarbe"],  // From barbe 'beard', since a beard marks a grown man, like Ligurian bàrba.
    fro: ["oncle", "ˈõnklə"],  // From Latin avunculus, which meant only the mother's brother; in Old French oncle is the brother of either parent (Anglo-Norman Dictionary).
    pap: ["tio", "ˈtio"],  // From Portuguese tio and Spanish tío; the source gives one word without saying which side.
    my: ["ဘကြီး", "ba̰dʑí"],  // The father's elder brother; the father's youngest brother is ဘထွေး and the mother's younger brother ဦးလေး.
    th: ["ลุง", "luŋ˧"],  // The older brother of either parent; the father's younger brother is อา and the mother's younger brother น้า.
    shn: ["လုင်း", "luŋ˥"],  // A parent's older brother, from Proto-Tai *luŋ; the father's younger brother is ʔaa and the mother's younger brother naa (IDS), so the two sides are told apart, as in Thai.
    gld: ["эчэкэ", "ətʃəkə"],  // The father's younger brother; the mother's younger brother is гусин.
    hu: ["nagybácsi", "ˈnɒɟbaːtʃi"],  // Literally 'big uncle'; it covers the brother of either parent.
    nrf_gg: ["aonclle", "ɔ̃kʎ"],  // From Latin avunculus 'mother's brother', now used for any uncle.
    osp: ["tio", "ˈtio"],  // From Late Latin thīus, from Greek theîos; the entry gives the one word, as in Spanish tío.
    roo: ["aite", "aite"],  // The same word as aite, 'father', which also covers the mother's sister's husband; the mother's brother is papa (Firchow and Firchow, in KinBank), whose nephews and nieces are paparito and papariva.
    koi: ["чож", "tɕoʒ"],  // From Proto-Uralic *śečä; the source gives only 'uncle' and does not say which side.
    jv: ["paklik", "paʔliʔ"],  // Short for pak cilik, 'little father': a parent's younger brother on either side (an older one is pakdhe).
    wo: ["baay", "baːj"],  // The same word as baay, 'father'; an older one is baay bu mag and a younger baay bu ndaw. The mother's brother is nijjaay.
    nio: ["иси", "ˈisʲi"],  // A parent's older brother on either side (also a parent's older sister's husband).
    mnw: ["မူ", "mao"],  // A parent's younger brother on either side; borrowed from Burmese မူး.
    kok: ["काका", "kaːkaː"],  // Mother's brother is मामा.
    ain: ["アチャ", "atɕa"],  // The same word also means father and a middle-aged man; the source does not say which side.
    war: ["tatang", "taˈtaŋ"],  // From Philippine Spanish tata 'daddy' with the diminutive -ng.
    niv: ["ытык", "ɯtɯk"],  // The same word means father, and several in-laws; the source does not say which side.
    ln: ["noko", "noko"],  // The mother's brother; the father's is tata-kulutu or tata-leki (KinBank).
    ksw: ["ဖါတံၢ်", "pʰati"],  // The source gives one word, which also means a full-grown male animal; KinBank gives it for both the father's and the mother's brother.
    ket: ["беʼп", "bɛʔp"],  // One word for an elder sibling of either parent, uncle or aunt.
    szl: ["ujek", "ˈujɛk"],  // One word for the brother or brother-in-law of either parent, inherited from Old Polish ujek.
    yux: ["чаачаа", "tʃaːtʃaː"],  // One word for an elder brother of either parent; it also means elder brother.
    km: ["ពូ", "puː"],  // The younger brother of either parent (Headley; Chuon Nath), also a pronoun for a man younger than one's parents; an older uncle on either side is ធំ or អ៊ំ.
    gu: ["કાકો", "ˈkaːko"],  // The father's brother; the mother's brother is મામો māmo.
    sah: ["абаҕа", "abaɣa"],  // Borrowed from Middle Mongol abaqa; the mother's brother is таай (Wiktionary: 'maternal uncle').
    lzz: ["ჯუმადი", "dʒumadi"],  // Inherited from Proto-Georgian-Zan 'big brother' and glossed 'mother or father's brother' (Wiktionary); Laz has also borrowed Turkish emuca and dayi.
    ykg: ["чумуочиэ", "tʃumuotʃeː"],  // The father's older brother; the father's younger brother is өчидиэ, and the source gives no word for the mother's brother.
    brh: ["الہ", "ilːa"],  // One word for the mother's and the father's brother.
    mdr: ["amanaure", "amanaure"],  // The source does not say which side it covers.
    sce: ["aba", "ɑˈpɑ"],  // The father's (younger) brother.
    swi: ["bux dic", "pu˥˧ ti˧˧"],  // The paternal uncle.
    ku: ["ap", "ɑːp"],  // The father's brother.
    tyz: ["áo", "ʔaːw˧˥"],  // The father's younger brother.
    es_cr: ["tío", "ˈtio"],
    es_hn: ["tío", "ˈtio"],
    es_ni: ["tío", "ˈtio"],
    es_sv: ["tío", "ˈtio"],
    fr_lu: ["oncle", "ɔ̃kl"],
    fr_cm: ["oncle", "ɔ̃kl"],
    de_lu: ["Onkel", "ˈɔŋkl̩"],
    en_ng2: ["uncle", "ˈʌŋkəl"],
    es_bo: ["tío", "ˈtio"],
    es_py: ["tío", "ˈtio"],
    es_pa: ["tío", "ˈtio"],
    en_my: ["uncle", "ˈaŋkəl"],
    en_wls: ["uncle", "ˈʌŋkəl"],
    en_jam: ["uncle", "ˈɵŋkəl"],
    en_ke: ["uncle", "ˈʌŋkəl"],
    fr_sn: ["oncle", "ɔ̃kl"],
    fr_ci: ["oncle", "ɔ̃kl"],
    fr_ht: ["oncle", "ɔ̃kl"],
    pt_mz: ["tio", "ˈtiu"],
    nl_be: ["oom / nonkel", "oːm / ˈnɔŋkəl"],  // Second word nonkel: taaladvies.net 'Nonkel / oom' (2021), which cites Grote Van Dale, Van Dale Hedendaags Nederlands and Prisma; en.wiktionary 'nonkel' (label Belgium); nl.wiktionary 'nonkel' (IPA ˈnɔŋkəl)
    en_za: ["uncle", "ˈʌŋkəl"],
    de_ch: ["Onkel", "ˈɔŋkl̩"],
    pt_ao: ["tio", "ˈtiu"],
    ca_va: ["tio", "ˈtiu"],
    ja_osa: ["叔父", "odʑi"],
    ja_aom: ["叔父", "odʑi"],
    ja_hak: ["叔父", "odʑi"],
    ja_kyo: ["叔父", "odʑi"],
    ja_hir: ["叔父", "odʑi"],
    ko_kp: ["삼촌", "samtɕʰon"],
    ko_bus: ["삼촌", "samtɕʰon"],
    ko_yb: ["삼촌", "samtɕʰon"],
    es_mx: ["tío", "ˈtio"],
    pt_br: ["tio", "ˈtʃiu"],
    hyw: ["հորեղբայր", "hoɾɛχˈpɑjɾ"],
    en_aave: ["uncle", "ˈʌŋkəl"],
    en_nz: ["uncle", "ˈɐŋkəl"],
    en_au: ["uncle", "ˈɐŋkəl"],
    de_at: ["Onkel", "ˈɔŋkl̩"],
    smj: ["iehke", "ˈiɛhkɛ"],  // Father's elder brother (Wiktionary); ænoj is the other word (NorthEuraLex).
    en_south: ["uncle", "ˈʌŋkəl"],
    en_in: ["uncle", "ˈʌŋkəl"],
    en_ie: ["uncle", "ˈʌŋkəl"],
    en_sco: ["uncle", "ˈʌŋkəl"],
    en_yk: ["uncle", "ˈʊŋkəl"],
    en_brum: ["uncle", "ˈʊŋkəl"],
    en_wc: ["uncle", "ˈʌŋkəl"],
    en_est: ["uncle", "ˈʌŋkəl"],
    en_sg: ["uncle", "ˈaŋkəl"],
    fr_qc: ["oncle", "ɔ̃kl"],
    fr_af: ["oncle", "ɔ̃kl"],
    fr_be: ["oncle", "ɔ̃kl"],
    fr_ch: ["oncle", "ɔ̃kl"],
    es_co: ["tío", "ˈtio"],
    es_cl: ["tío", "ˈtio"],
    es_ar: ["tío", "ˈtio"],
    es_cu: ["tío", "ˈtio"],
    es_pe: ["tío", "ˈtio"],
    es_an: ["tío", "ˈtio"],
    ko_hg: ["삼촌", "samtɕʰon"],
    ko_jl: ["삼촌", "samtɕʰon"],
    lij_t: ["bàrba", "ˈbarba"],  // The brother of either parent, as in Genoese, where Casaccia's dictionary defines it as 'fratello del padre o della madre'.
    es_pr: ["tío", "ˈtio"],
    es_do: ["tío", "ˈtio"],
    es_gt: ["tío", "ˈtio"],
    es_ec: ["tío", "ˈtio"],
    es_uy: ["tío", "ˈtio"],
    es_ve: ["tío", "ˈtio"],
    ms: ["pak cik", "pak tʃik"],  // Glossed 'uncle (parent's brother)' (Wiktionary); bapa likewise covers a male sibling of either parent.
    sr: ["стриц", "strîːts"],  // Father's brother; mother's brother is ујак.
    hr: ["stric", "strîːts"],  // Father's brother; mother's brother is ujak.
    bs: ["stric", "striːts"],  // Father's brother; mother's brother is ujak (regionally amidža and daidža).
    en_us: ["uncle", "ˈʌŋkəl"],  // The same word as standard English.
    en_ca: ["uncle", "ˈʌŋkəl"],  // The same word as standard English.
    en_app: ["uncle", "ˈʌŋkəl"],  // The same word as standard English.
    en_ck: ["uncle", "ˈɐŋkəl"],  // The same word as standard English.
    en_scouse: ["uncle", "ˈʊŋkəl"],  // The same word as standard English.
    en_geordie: ["uncle", "ˈʊŋkəl"],  // The same word as standard English.
    en_manc: ["uncle", "ˈʊŋkəl"],  // The same word as standard English.
    en_ng: ["uncle", "ˈɔŋkəl"],  // The same word as standard English.
    en_ph: ["uncle", "ˈʌŋkəl"],  // The same word as standard English.
    pt_cv: ["tio", "ˈtiu"],  // The same word as European Portuguese.
    pt_mo: ["tio", "ˈtiu"],  // The same word as European Portuguese.
    ja_kg: ["叔父", "odʑi"],  // The national word, used here as everywhere in Japan.
    ja_sd: ["叔父", "odʑi"],  // The national word, used here as everywhere in Japan.
    vi_c: ["chú", "cu˨˦"],  // Father's brother; mother's brother is cậu.
    vi_s: ["chú", "cu˧˥"],  // Father's brother; mother's brother is cậu.
    ar_lev: ["عم", "ʕamm"],  // Father's brother; mother's brother is خال.
    ar_lb: ["عم", "ʕamm"],  // Father's brother; mother's brother is خال.
    ar_jo: ["عم", "ʕamm"],  // Father's brother; mother's brother is خال.
    ar_ps: ["عم", "ʕamm"],  // Father's brother; mother's brother is خال.
    ar_sy: ["عم", "ʕamm"],  // Father's brother; mother's brother is خال.
    zh_tw: ["叔叔", "ʂu˧˥ ʂu"],  // Father's brother; mother's brother is 舅舅. Taiwan reads 叔 shú, rising.
    el_koi: ["θεῖος", "ˈtʰios"],
    la_late: ["patruus", "ˈpatruos"],
    vi_mid: ["chú", "cu˧˥"],
    mn_cn: ["ᠠᠪᠠᠭ᠎ᠠ", "ɑwɢ"],
    adx: ["ཨ་ཁུ", "akʰə"],  // The father's brother; the mother's brother is ཨ་ཞང a zhang.
    jya: ["ta tɛ", "tatɛ"],  // Mother's brother: ta-ku.
    khg: ["ཨ་ཁུ", "ʔa˥˧kʰu˥˧"],  // Mother's brother: ʔa˥˧ɣuŋ˥˥.
    qxs: ["pepe", "pe˧˧pe˧˧"],  // The father's elder brother; the mother's brother is tɕytɕy.
    ybe: ["aka", "aka"],  // The father's elder brother; the mother's brother is taqa.
    ahk: ["a zaw", "a˨˩zɔ˥"],  // The father's younger brother; the mother's brother is a gʼoe.
    bca: ["tata", "ta˥˥ta˥˥"],  // Sun 1991 (Jianchuan Bai) tɑ⁵⁵tɑ⁵⁵. Surface follows the row: IPA without tones. Father's elder brother; the mother's brother is ɑ³¹tɕo⁵⁵.
    bdq: ["mih", "mih"],
    blr: ["kɨiŋ51 pu51", "kɨiŋ˥˩ pu˥˩"],  // IDS 801 Bulang (Peiros) kɨiŋ.51 pu.51 for all three, the doculect this row's other IDS cells come from. The same word for the father's and the mother's brother.
    bru: ["bac", "ɓak"],  // Father's brother; mother's brother is cũq.
    duu: ["ɑwɑŋ", "ɑwɑŋ"],  // Father's brother; mother's brother is ɑkɯ.
    ers: ["ɑkʰuɑ", "ɑ˥˥kʰuɑ˥˥"],  // Father's elder brother; the mother's brother is xəmo.
    hmn: ["txiv hlob", "tsi˨˦ ɬɔ˥"],  // The father's elder brother; his younger brother is txiv ntxawm and the mother's brother dab laug.
    hni: ["damoq", "da˧˧mo˧˩"],  // mother's brother: a˧˩ɣø˧˧
    jiu: ["a33tɕy44", "a˧˧tɕy˦˦"],  // The father's elder brother, and also the mother's brother; the father's younger brother is a33tʃhi42.
    kdt: ["lṳːŋ", "luːŋ"],  // One word for either parent's older brother; a parent's younger brother is ɲi̤ː.
    kmc: ["pu31 mak323", "pu˧˩ mak˧˨˧"],  // Father's brother; the mother's brother is ljoŋ33.
    lhu: ["a-pa-ló", "apaló"],  // Sun 1991 (Black Lahu) ᴀ³³pᴀ³³lo³⁵, father's elder brother; mother's brother is a-phâ (ᴀ³³phᴀ⁵³). Spelling is derived: tone marks converted using the row's own pairs (53 ^, 54 ^ʼ, 31 grave, 35 acute, 21 grave with glottal, 11 macron).
    lic: ["tshai3", "tsʰai˩˩"],  // One word for the father's and the mother's brother.
    nuf: ["iɑ31guɑ35mɔ53", "iɑ˧˩ɡuɑ˧˥mɔ˥˧"],  // Father's elder brother; mother's brother is iɑ31phɯ35.
    nxq: ["eqdal", "ə˨˩tɑ˥"],  // Sun 1991 (Lijiang Naxi) ə³¹tɑ⁵⁵. Naxi spelling is derived; the source is IPA. Father's elder brother; the mother's brother is ə³¹tɕy⁵⁵ (eqjiul).
    pmi: ["a55põ55", "a˥˥põ˥˥"],  // Father's elder brother; the mother's brother is a⁵⁵kio⁵³.
    za: ["lungz", "luŋ˧˩"],  // parent's elder brother; au is the father's younger brother
    bbc: ["amangtua", "amaŋtua"],  // Father's elder brother; the father's younger brother is amanguda and the mother's brother tulang.
    bik: ["tiyo", "ˈtijo"],
    bto: ["tāta", "taːta"],
    ckv: ["tama", "ˈtama"],  // The same word as father.
    hil: ["tiyo", "ˈtijoʔ"],
    mdh: ["bapa", "bapa"],
    min: ["mamak", "mamaʔ"],  // The mother's brother, central in Minangkabau matrilineal kinship.
    pyu: ["ama", "ama"],
    tay: ["mamaʼ", "mamaʔ"],
    tsu: ["amoconi", "amotsoni"],
    clk: ["nɑ55bɑ55pɯi55ɑ55", "nɑ˥˥bɑ˥˥pɯi˥˥ɑ˥˥"],  // Father's elder brother; the mother's brother is nɑ55ku55.
    kac: ["wa di", "wa˥˥ti˧"],  // Father's elder brother; mother's brother is katsa.
    kgg: ["gimdʰər", "ɡimdʱər"],  // Father's brother; mother's brother is nyam.
    new: ["कका", "kəka"],  // The father's younger brother; the mother's brother is पाजु.
    sip: ["ཨ་པོ་སྦོམ་པུ", "apo bompu"],  // Father's elder brother; father's younger brother is áku, mother's brother áʑãː.
    twm: ["phᴀ55ren55", "pʰᴀ˥˥ren˥˥"],  // The mother's brother is khuː55.
    el_grc: ["θεῖος", "tʰêːos"],
    el_kath: ["θεῖος", "ˈθios"],
    hne: ["कका", "kəkaː"],
    kn: ["ದೊಡ್ಡಪ್ಪ", "doɖːappa"],  // Father's elder brother; the younger is ಚಿಕ್ಕಪ್ಪ, mother's brother ಮಾವ.
    si: ["බාප්පා", "baːppaː"],  // The father's younger brother; the older one is මහප්පා, the mother's brother මාමා.
    ar_qur: ["عم", "ʕamm"],
    cop: ["ⲥⲟⲛ ⲛⲉⲓⲱⲧ", "son ənejoːt"],
    hbo: ["דוד", "doːð"],
    hy_grab: ["հօրեղբայր", "hoɾeɫbajɾ"],  // The mother's brother is քեռի (kʻeṙi).
    bxr: ["абга", "abɡa"],  // mother's brother: нагаса
    cjs: ["ача", "atʃa"],  // mother's brother: тайы
    evn: ["ама̄ка̄", "amaːkaː"],  // Ama̅ka̅ is the elder brother of either parent; a younger one is akīn, the word for elder brother.
    ja_oki: ["をぅじゃさー", "wudʑasaː"],
    kca: ["аки", "ˈaki"],  // mother's younger brother: урты
    orh: ["amaaka", "amaaka"],  // Father's brother; the mother's brother is naatʃʊ.
    sel: ["илча", "jiltɕa"],
    h_tagalog: ["ᜀᜋᜁᜈ᜔", "amaˈʔin"],
    osn: ["toa", "toa"],
    sa_edu: ["पितृव्यः", "pitr̩ʋjɐh"],
    xct: ["ཁུ་བོ", "kʰubo"],  // The mother's brother is ཞང་པོ (zhang po).
    xct_litpr: ["ཨ་ཁུ", "akʰu"],
    ab: ["абиашьа", "abiaʃa"],  // Father's brother; the mother's brother is аншьа.
    abq: ["абаща", "abaɕa"],  // Father's brother; mother's brother is анща.
    ani: ["имув воцци", "imuv wotsːi"],
    bal: ["ناکو", "naːkoː"],  // Mother's brother: ماما
    bsk: ["-uỵ", "oɻ"],  // Father's brother; the mother's brother is a different word.
    ce: ["деваша", "devəʃə"],  // Father's brother; the mother's brother is ненан ваша.
    ddo: ["бабйус эсйу", "babjus esju"],  // Literally "father's brother"; the mother's brother is named the same way from the mother.
    doi: ["चाचा", "tʃaːtʃaː"],  // Father's brother; the mother's brother is मामा.
    huz: ["а̇бус ыс", "ɑbus ɨs"],  // Literally 'father's brother'; mother's brother: ийус ыс.
    inh: ["воти", "voti"],
    myv: ["леля", "lʲelʲa"],  // The same word also means elder brother.
    os: ["фыдыфсымӕр", "fɨdɨfsɨmær"],  // Father's brother; mother's brother is мадыфсымӕр.
    pa: ["ਚਾਚਾ", "tʃaːtʃaː"],  // Father's brother; the mother's brother is ਮਾਮਾ.
    skr: ["چاچا", "tʃaːtʃaː"],  // Father's brother; mother's brother is ماما.
    sva: ["ბუბა", "buba"],  // The father's and the mother's brother alike.
    tt: ["абзый", "ɑbˈzɯj"],
    xal: ["авһ", "awɣ"],  // Mother's brother: наһцх
    yai: ["amak", "aˈmak"],  // The mother's brother is xolak.
    cmg: ["ᠠᠪᠠᠭ᠎ᠠ", "abaɣa"],  // Mother's brother: naɣatʃu.
    och: ["叔父", "*s-tiwk [N-p](r)aʔ"],  // Mother's brother: 舅 *[ɡ](r)uʔ.
    vi_han: ["伯父", "ɓaː˧˥ fu˨˩˨"],  // Mother's brother: 舅 (cữu).
    xng: ["ᠠᠪᠠᠭ᠎ᠠ", "abaqa"],  // Mother's brother: naqatʃu.
    xqa: ["tağay", "taɣaj"],  // The mother's brother; the father's side had other terms.
    zh_tang: ["叔父", "ɕuwk buə̆"],
    zh_wenyan_edu: ["叔父", "sʊk˥ fuː˨"],  // Mother's brother: 舅 kʰɐu˩˧.
    zh_yuan: ["叔父", "ʂu fu"],
    ja_chu: ["叔父", "wodʑi"],
    ja_heian: ["叔父", "wodi"],
    ko_em: ["삼촌", "samtɕʰon"],  // Mother's brother: 외삼촌.
    bdk: ["эми", "emi"],  // Father's brother; the mother's brother is дайи (daji).
    bqi: ["کاکا", "kɒːkɒː"],  // Father's brother; mother's brother is حالو.
    kry: ["tılay", "tɨlaj"],  // mother's brother: xalu
    tig: ["ሑ አብ", "ħu ʔab"],  // Literally 'brother of the father'; the mother’s brother is ሓል.
    tkr: ["эмий", "emij"],  // mother's brother: дайий
    tru: ["ܥܡܡܐ", "ʕammo"],  // Father's brother; the mother's brother is ܚܠܐ (ħolo).
    udi: ["аьмикӏ", "æmikʼ"],  // Mother's brother is тӏайи.
    en_em: ["uncle", "ˈʊŋkəl"],
    non: ["fǫðurbróðir", "ˈfɔðurˌbroːðir"],
    ofs: ["federia", "ˈfederia"],  // Father's brother; mother's brother is ēm.
    pmh: ["पित्तिय", "pitːija"],
    auj: ["àmmi", "ˈamːi"],  // Mother's brother: xàli.
    ff: ["bappa", "bapːa"],  // Mother's brother: kaawu
    gha: ["ɛammi", "ʕamːi"],  // Mother's brother: ḫāli.
    mey: ["عم", "ʕamm"],  // Mother's brother: خال xaːl. IPA from the dictionary's romanization.
    es_sgl: ["tío", "ˈtio"],
    fr_class: ["oncle", "ɔ̃kl"],
    it_dan: ["zio", "ˈtsio"],
    orv: ["стрыи", "strɨj"],
    izz: ["nwune nna", "ŋwune nːa"],  // Mother's brother: nwune ne.
    kpe: ["nâŋ", "nâŋ"],  // Also 'father'. The mother's brother is kêra.
    tpn: ["tuba", "ˈtuβa"],  // The mother's brother is tutyra; the father's brother is called by the word for father.
    mg: ["dadatoa", "dadaˈtua"],
    nd: ["umalume", "umalume"],  // The mother's brother (Wiktionary); the father's brother has no sourced form yet.
    ve: ["malume", "malume"],  // The mother's brother (Wiktionary); the father's brother has no sourced form yet.
    an: ["tío", "ˈtio"],
    fra_jer: ["oncl'ye", "ɔ̃kʎ"],
    lmo: ["zio", "ˈzio"],
    vec: ["barba", "ˈbarba"],
    srm: ["taatá", "taːtá"],  // Father's brother; the mother's brother is tío.
    crs: ["tonton", "tɔ̃tɔ̃"],
    fit: ["setä", "ˈsetæ"],
    fkv: ["setä", "ˈsetæ"],  // The father's brother; the mother's brother is eno.
    ie: ["oncle", "ˈoŋkle"],
    krl: ["šetä", "ˈʃetæ"],
    vro: ["lell", "lelː"],  // Father's brother; a mother's brother is uno.
    wym: ["fetter", "ˈfɛtɐ"],
    chf: ["ichan", "itʃan"],
    mam: ["kyan", "kʲan"],
    tar: ["kumúchari", "kumutʃaɾi"],  // Father's elder brother; the mother's elder brother is kurichi.
    tzh: ["tajun", "tahun"],  // Mother's brother: ichan.
    abe: ["nnôjikw", "nnɔ̃dʒikʷ"],
    chy: ["néhoʼéehe", "néhoʔéːhe"],  // My father's brother, the same word as 'my father'; the mother's brother is nȧxāne.
    hai: ["g̱ung", "ɢuŋ"],  // The mother's brother is ḵáa.
    jbo: ["nakfamti", "nakˈfamti"],
    kl: ["akkak", "akːak"],
    oj: ["nimishoome", "nimiʃoːme"],  // The mother's brother is inzhishenh.
    acu: ["apar", "apaɾ"],  // Mother's brother: jiich.
    car: ["jumy", "jumɨ"],  // Father's brother, the same word as father; a mother's brother is -kaʼtopo.
    quz: ["yaya", "ˈjaja"],
    tkl: ["tamana", "tamana"],  // The same word as father; the mother’s brother is tuātina.
    to: ["faʻētangata", "faʔeːtaŋata"],  // Mother's brother, 'male mother'; a father's brother is tamai, like a father.
    cag: ["txoʔk", "txoʔk"],  // One word for the father's and the mother's brother.
    emp: ["zrõã", "ˈzɾõã"],  // One word for the father's and the mother's brother.
    guc: ["ashi", "aʃi"],  // The father's brother is called 'father'; the mother's brother is alaüla.
    moc: ["neteesqoʔ", "neteesqoʔ"],  // One word for the father's and the mother's brother.
    plg: ["netesoqoʔ", "netesoqoʔ"],  // One word for the father's and the mother's brother.
    tcs: ["awa", "awa"],  // Used for both the father's and the mother's brother.
    tob: ["ntesqoʔ", "ntesqoʔ"],  // One word for the father's and the mother's brother.
    ig: ["nwanne nna", "ŋʷanːe nːa"],
    kri: ["ɔnkul", "ˈɔnkul"],
    pqm: ["nicaloq", "nitʃalokʷ"],  // Father's brother; the mother's brother is 'kolamuksisol (his or her maternal uncle).
    nez: ["píimx̣", "píːmχ"],
    smn: ["čeeci", "ˈtʃeːtsi"],  // Father's younger brother; his older brother is eehi, and the mother's brother is iänui.
    bho: ["काका", "kaːkaː"],
    yua: ["tío", "tio"],
    prs: ["کاکا", "kɑːˈkɑː"],  // Mother's brother: ماما (māmā).
    nso: ["rangwane", "raŋwane"],  // The father's younger brother; the mother's brother is malome.
    tn: ["rangwane", "raŋwane"],  // The father's younger brother; the mother's brother is malome.
    xh: ["utatomncinci", "utatomŋǀiːŋǀi"],  // The father's younger brother ("little father"); the mother's brother is umalume.
    cjy: ["叔叔", "suəʔ˨ suəʔ"],  // Father's brother; mother's brother: 舅舅.
    czh: ["叔爷", "ɕiu˥ ia˦˦"],  // The father's younger brother, 叔 with 爷; the mother's brother is 舅爷. Word from Wiktionary's dialect tables for Tunxi; reading from MCPDict 屯溪.
    gan: ["叔", "suʔ˥"],  // Father's younger brother; mother's brother: 母舅 or 舅舅.
    hak_cn: ["阿叔", "a˦ suk˩"],  // Father's younger brother; the mother's brother is 阿舅.
    hsn: ["叔叔", "ʂəu˨˦ ʂəu"],  // Father's younger brother; mother's brother is 舅舅. Reading from MCPDict 長沙.
    hsn_hy: ["叔叔", "su˨˨ su˨˨"],  // Father's younger brother; mother's brother: 舅爷.
    mnp: ["叔仔", "sy˨˦ tsiɛ˨˩"],  // Father's younger brother; mother's brother is 舅舅.
    nan: ["阿叔", "a˦˦ tsiɪk˧˨"],  // Father's younger brother; the mother's brother is 阿舅 a-kū.
    nan_ph: ["阿叔", "a˥˥˦ tsiak˥"],  // Father's younger brother; mother's brother is 阿舅 a-kū.
    nan_xm: ["阿叔", "a˦˦ tsiɪk̚˧˨"],  // Father's younger brother; mother's brother is 阿舅 a-kū.
    nan_zz: ["阿叔", "a˦˦ tsik̚˧˨"],  // The father's younger brother; the mother's brother is 阿舅 or 母舅.
    wuu: ["爷叔", "ɦia˨˨ soʔ˦˦"],  // Father's younger brother; the mother's brother is 娘舅.
    yue_zs: ["阿叔", "a˧˧ sʊk˥"],  // Father's younger brother; mother's brother: 舅父.
    ja_edo: ["叔父", "odʑi"],
    ar_sd: ["عم", "ʕamm"],
    ote: ["ʼwe", "ʔwe"],
    cdo: ["家叔", "ka˥˥ tsøyʔ˨˦"],
    cnp: ["阿叔", "a˥˥ ʃœk˧"],
    cpx: ["阿叔", "a˥˧˧ tsœʔ˨˩"],
    czh_wy: ["叔爷", "su˥˩ iɛ˩˩"],  // The father's younger brother, 叔 with 爷. Word from Wiktionary's dialect table for Wuyuan; reading from MCPDict 婺源.
    hsn_yz: ["晚晚", "mã˥˥ mã˥˥"],  // The father's younger brother. Word and reading from MCPDict 冷水灘 (《湖南永州话研究》), which glosses 晚晚 as 叔叔.
    ja_mvi: ["叔父", "budza"],
    jam: ["ongkl", "ɔŋkl"],
    koy: ["-toya", "toja"],  // Father's brother (also the mother's sister's husband); the mother's brother is -lʼaa.
    bzj: ["onkl", "oŋkl"],
    gun: ["tuty", "tuˈtɨ"],  // Mother's brother; father's brother is -uvyʼi.
    hwc: ["uncle", "ʌŋkəl"],
    mns: ["аки", "ˈaki"],
    rcf: ["tonton", "tõtõ"],
    sus: ["sɔxɔ", "sɔxɔ"],
    dtp: ["mamai", "mamai"],
    esu: ["ataata", "ataːta"],  // mother's brother: angak
    lbe: ["буттауссу", "butːausːu"],
    mai: ["काका", "kaːkaː"],
    mzh: ["towithuk", "towitʰuk"],
    tet: ["tiu", "tiu"],
    nds: ["Onkel", "ˈɔŋkl̩"],
    yo: ["arákùnrin bàbá", "aɾákũ̀ɾĩ bàbá"],  // Literally 'father's brother'; the mother's brother is arákùnrin ìyá.
    gaa: ["tsɛkwɛ̃", "tsɛkwɛ̃"],  // Father's brother; a mother's brother is called emami nyɛmi nuu, "his mother's brother".
    kam: ["mwendwʼa-ĩthe", "mwɛndwa eðɛ"],  // Father's brother; the Bible calls a mother's brother ũla wasyaanĩwʼe na inyia, "the one born with his mother".
    kmb: ["sekulu", "sekulu"],
    st: ["rangwane", "raŋwane"],  // The mother's brother is malome.
    ti: ["ሓወቦ", "ħawɐbo"],  // Father's brother; a mother's brother is ኣኮ.
    ace: ["apa", "apa"],  // Used for a brother of either parent; apa cut is a younger uncle and wa an older one.
    syl: ["চাচা", "sasa"],
    tcy: ["ನೇಲ್ಯಮ್ಮೆ", "neːljamme"],  // Father's elder brother; the younger is ಎಲ್ಯಮ್ಮೆ, mother's brother ತಮ್ಮಲೆ.
    jup: ["pã́ç", "pã́ç"],  // Father's brother; the mother's brother is gʼɔ́t.
    li: ["ome", "ˈoːmə"],
    sma: ["tjietsie", "ˈtʃiɛtsiɛ"],  // Father's younger brother; his older brother is jiekie, and the mother's brother is jyöne.
    xmf: ["ბიძი", "bidzi"],
    tdd: ["ᥘᥧᥒᥰ", "luŋ˥"],  // father's (elder) brother; the mother's brother is ʔu.3 ma:u.5 loŋ.1 in IDS
    guz: ["tatamoke", "taːtamoke"],  // my father's brother; mother's brother: mame
    akl: ["tiyo", "ˈtijo"],
    jra: ["ama prŏng", "amaː pɾɔŋ"],  // parent's older brother on either side; the younger is ama anĕt
    rad: ["aprŏng", "aprɔŋ"],  // father's older brother; mother's brothers are awa (older) and amiêt (younger)
    rsk: ["бачи", "ˈbatʃi"],  // a parent's brother; уйко (mother's) and стрико (father's) also exist
    izh: ["setä", "ˈsetæ"],  // father's brother; mother's brother is eno
    gwc: ["پِݪی", "piɬi"],  // Father's brother; mother's brother is موٹ
    hac: ["mamo", "maːmoː"],  // Father's brother; mother's brother is lalo
    shu: ["عم", "imm"],  // Father's brother; mother's brother is خال khaal
    btx: ["bapa tua", "bapa tua"],  // father's older brother; bapa nguda = father's younger brother, mama = mother's brother
    hay: ["taat'ento", "taːtento"],  // Kaji, S. (1998) Haya Vocabulary (ハヤ語語彙集), ILCAA, Tokyo Univ. of Foreign Studies, https://tufs.repo.nii.ac.jp/record/2001.
    sxn: ["tatạ", "tataʔ"],  // Holle list 203 (Sangir: Tahuna, 1934) in Stokhof (ed.) 1982, Holle Lists vol. 4, Pacific Linguistics D-51, pp. 92-103 (r.
    luz: ["tâta", "tɑːˈta"],  // Persian Wikipedia 'گویش لری جنوبی' vocabulary table (https://fa.wikipedia.org/wiki/لری_جنوبی); English Wiktionary تاته (.
    vmf: ["Onkl", "ˈɔŋkl̩"],  // Fränkisches Wörterbuch (WBF, BAdW) via Bayerns Dialekte Online.
    psi: ["کاکا", "kaːkaː"],  // Yun, Ju-Hong (2005) Pashai simple word list and texts with English and Pashto (SIL Language and Culture Archives; cited .
    adi: ["apang", "apaŋ"],  // Pertin, Osik (2009) Adi Dictionary (Gomusune), partial A–M (rogerblench.info; archived https://web.archive.org/web/20150.
    mkz: ["bobu", "bobu"],  // Correia, Adérito J. (2011) Describing Makasae: a Trans-New Guinea language of East Timor. PhD thesis, University of West.
    alq: ["mishòmènj", "miʃoːmeːnʒ"],  // McGregor, Ernest. Algonquin Pocket Dictionary (Kitigan Zibi Anishinabeg, 2021 ed. of the Algonquin Lexicon), https://kit.
    kqz: ["ǃũǃāb", "ǃũǃaːb"],  // du Plessis, Menán (2018) Kora: A Lost Khoisan Language of the Early Cape and the Gariep (UNISA Press), ch. 6 Kora-Englis.
    sad: ["tata", "tata"],  // Kagaya 1993 A Classified Vocabulary of the Sandawe Language, via lexibank johanssonsoundsymbolic (forms.csv, Language Sa.
    kk: ["аға", "ɑˈʁɑ"],  // en.Wiktionary Kazakh аға 'elder brother; uncle' /ɑˈʁɑ/; en.Wiktionary uncle translations: ağa (paternal), nağaşı (maternal)
    uz: ["amaki", "amaˈki"],  // NorthEuraLex Uzbek 'uncle' amaki [amaki] — father's brother; IPA row style
    he_mis: ["דוד", "dod"],  // Jastrow (via Sefaria) "דּוֹד (b. h.) ... 2) uncle, father's brother. Sifra K'dosh. Par. 10, ch. XI; Yeb. 54ᵇ." https://www.sefaria.org/api/words/דוד; IPA: Vocalized headword דּוֹד
    p_ine: ["*h₂éwh₂os", "h₂éwh₂os"],  // en.wiktionary Reconstruction:Proto-Indo-European/h₂éwh₂os, citing IEW 89 (au̯o-s) and Kroonen/PIEPG "*h₂éwh₂os Noun m: 1. maternal grandfather 2. maternal uncle" https://en.wiktionary.org/wiki/Reconstruction:Proto-Indo-European/h₂éwh₂os; IPA: Reconstruction notation in the row's style (water *wódr̥ / wódr̩). Mother's brother only (Latin avunculus derives from it); no PIE word for the father's brother is reconstructed
    hak_tw: ["阿叔", "a˨˦ suk˨"],  // 臺灣客家語常用詞辭典 (MOE), via moedict.tw/h "阿叔：稱謂。用以稱呼自己父親的弟弟。四縣 a²⁴sug²; (舅：稱母親的兄弟，四縣 kiu²⁴)" https://www.moedict.tw/h/阿叔; IPA: MOE Sixian a²⁴ sug² with the row's tone letters (阿姆 a˨˦; entering tone ˨ as in 索 sok˨). Father's brother per the word's rule; the mother's brother is 阿舅 a˨˦ kʰiu˨˦
    pi_edu: ["mātula", "maːtula"],  // en.wiktionary mātula (Pali) "pi-noun m # maternal uncle; mother's brother; syn mātulaka"; IPA: Pali orthography (ā = aː)
    quy: ["kaka", "kaka"],  // en.wiktionary kaka (Quechua) + en uncle translations (quy) "# maternal uncle # father-in-law of a man"; IPA: Regular orthography
    tum: ["sibweni", "sibweni"],  // en.wiktionary sibweni (Tumbuka) "tum-noun 1a # maternal uncle"; IPA: Regular orthography as row's maji madʒi
    alt: ["таай", "taːj"],  // en.wiktionary таай (Southern Altai) + en uncle translations (ага, таай) "alt-noun # maternal uncle"; IPA: Regular orthography (doubled vowel long, as суу suː)
    hak_hl: ["阿叔", "a˧˧ ʃuk˥"],  // 臺灣客家語常用詞辭典 (MOE) via moedict.tw/h "阿叔 稱謂。用以稱呼自己父親的弟弟。 四⃞a²⁴sug² 海⃞a³³shug⁵" https://www.moedict.tw/h/阿叔; IPA: MOE Hailu (海) reading a33 shug5; also Wiktionary 阿叔 Hailu /a³³ ʃuk⁵/; row tone letters (阿 a˧˧) and sh→ʃ. Father's younger brother, as the nan/hak_tw rows give
    nan_te: ["阿叔", "a˧˧ tsek˨"],  // en.wiktionary 阿叔 (Teochew pronunciation) + uncle translation table "Teochew Peng'im: a1 zêg4 … Sinological IPA: /a³³⁻²³ t͡sek̚²/; uncle table: Teochew 阿叔 (father's younger brother)" https://en.wiktionary.org/wiki/阿叔; IPA: Wiktionary Teochew IPA in citation tones, unreleased mark dropped as the row does (骨 kuk˨, 阿妈 a˧˧). Father's brother; mother's brother is 阿舅
    nan_qz: ["阿叔", "a˥˥˦ tsiak˥"],  // en.wiktionary 阿叔 (Hokkien, Quanzhou) "(Quanzhou, Jinjiang, Philippines) POJ: á-chiak … Sinological IPA: /a⁵⁵⁴⁻²⁴ t͡siak̚⁵/" https://en.wiktionary.org/wiki/阿叔; IPA: Wiktionary Quanzhou IPA, citation tones as the row writes them (水 tsui˥˥˦, 骨头 kut˥)
    zh_cd: ["叔叔", "su˨˩ su"],  // en.wiktionary 叔父 dial-syn (Chengdu 叔叔, 伯兒) + 叔 zh-pron (Chengdu) "Southwestern Mandarin | Chengdu | 叔叔, 伯兒; 叔 (Chengdu) Sinological IPA: /su²¹/" https://en.wiktionary.org/wiki/叔叔; IPA: Wiktionary Chengdu /su²¹/; second syllable neutral as row (妈妈 ma˥˥ ma). Father's younger brother; mother's brother 舅舅
    zh_sc: ["叔叔", "su˨˩ su˨˩"],  // en.wiktionary 叔父 dial-syn (Chengdu 叔叔) + 叔 zh-pron (Sichuanese) "Chengdu | 叔叔, 伯兒; 叔 (Chengdu) Sichuanese ... /su²¹/" https://en.wiktionary.org/wiki/叔叔; IPA: Wiktionary Sichuanese /su²¹/; row repeats tone (妈妈 ma˥ ma˥). Father's younger brother; mother's brother 舅舅
    zh_wh: ["叔叔", "sou˨˩˧ sou"],  // en.wiktionary 叔父 dial-syn (Wuhan 叔叔, 小爹) + MCPDict 武汉 "Wuhan | 叔叔, 小爹; MCPDict 武汉: 叔 s ou 213 陽平" https://en.wiktionary.org/wiki/叔叔; IPA: MCPDict Wuhan 213; neutral second syllable as row (妈妈 ma˥˥ ma). Mother's brother: 舅爺/舅伯/舅舅
    zh_jn: ["叔叔", "ʂu˨˩˧ ʂu"],  // en.wiktionary 叔父 dial-syn (Jinan 叔叔, 叔) + MCPDict 济南 "Jinan | 叔叔, 叔; MCPDict 济南: ʂu 陰平213 ...叔" https://en.wiktionary.org/wiki/叔叔; IPA: MCPDict Jinan 213; neutral second syllable as row (肚子 tu˥˥ tsɿ). Mother's brother 舅舅
    zh_nj: ["叔叔", "ʂuʔ˥ ʂuʔ"],  // en.wiktionary 叔父 dial-syn (Nanjing 叔叔, 阿屋) + 叔 zh-pron (Nanjing) "Jianghuai Mandarin | Nanjing | 叔叔, 阿屋; 叔 Nanjing Pinyin shuq5 Sinological IPA /ʂuʔ⁵/" https://en.wiktionary.org/wiki/叔叔; IPA: Wiktionary Nanjing /ʂuʔ⁵/; neutral second syllable as row (肚子 tu˦ tsɿ). Mother's brother 舅舅
    zh_db: ["叔叔", "ʂu˨˦ ʂu"],  // en.wiktionary 叔父 dial-syn (Harbin 叔叔, 叔) + MCPDict 哈尔滨 "Harbin | 叔叔, 叔; MCPDict 哈尔滨: u ʂ ... [2]赎孰熟=叔" https://en.wiktionary.org/wiki/叔叔; IPA: MCPDict tone 2 (24, row 树皮 pʰi˨˦); neutral second syllable as row. Mother's brother 舅/舅舅
    zh_zz: ["叔", "ʂu˥˧"],  // en.wiktionary 叔父 dial-syn (Zhengzhou 叔) + MCPDict 鄭州方言志 "Zhengzhou | 叔; MCPDict 鄭州: ʂ u 3 暑鼠黍署叔" https://en.wiktionary.org/wiki/叔叔; IPA: MCPDict tone 3 = 53 (row 嘴 tsuei˥˧). Mother's brother 舅
    yue_ts: ["阿叔", "ʔa˧˧ sɵk˥˥"],  // en.wiktionary 阿叔 zh-pron (Taishanese) + 叔父 dial-syn (Taishan 阿叔) "(Taishanese, Taicheng) ... /a³³ sɵk̚⁵⁵/; Taishan | 阿叔" https://en.wiktionary.org/wiki/阿叔; IPA: Wiktionary Taishan IPA; glottal onset as row (阿爸 ʔa˧˧). Mother's brother 舅/阿舅
    yue_nn: ["阿叔", "a˧˧ ʃʊk˥"],  // en.wiktionary 叔父 dial-syn (Nanning 阿叔, 叔) + MCPDict 南寧白話 "Nanning | 阿叔, 叔; MCPDict 南寧: 阿 ∅a33 aa3; 叔 ʃʊk5 suk1" https://en.wiktionary.org/wiki/叔叔; IPA: MCPDict Nanning tone values (33, 5). Mother's brother 舅父
    yue_dg: ["阿叔", "ʔa˨˧ ʃok˥"],  // en.wiktionary 叔父 dial-syn (Dongguan 阿叔, 叔) + MCPDict 东莞 (莞城) + Wiktionary 阿叔 (Dongguan, Guancheng /a³² sɔk̚⁴⁴/) "Dongguan | 阿叔, 叔; MCPDict 东莞 莞城 叔 ʃok⁵" https://en.wiktionary.org/wiki/阿叔; IPA: MCPDict 莞城 叔 ʃok⁵; 阿 as row (阿妈 ʔa˨˧). Mother's brother 阿舅/母舅
    nan_pn: ["叔", "tsek˧"],  // en.wiktionary 叔父 dial-syn (Penang (Hokkien) 叔) + MCPDict 檳城閩南話字表 "Penang (Hokkien) | 叔; MCPDict 檳城: *ek ts [7]積叔燭績寂" https://en.wiktionary.org/wiki/叔叔; IPA: MCPDict tsek [7]; row [7]=˧ (國 kɔk˧). Mother's brother 阿舅
    wuu_hz: ["叔叔", "soʔ˥ soʔ˥"],  // en.wiktionary 叔父 dial-syn (Hangzhou 小伯伯, 叔叔) + 阿叔 zh-pron (Hangzhou 叔 soʔ⁵⁵) "Hangzhou | 小伯伯, 叔叔; 阿叔 (Northern: Hangzhou) /ɑ³³ soʔ⁵⁵/" https://en.wiktionary.org/wiki/叔叔; IPA: Wiktionary Hangzhou 叔 soʔ⁵⁵, 陰入 written ˥ as row (國 koʔ˥). Mother's brother 娘舅
    wuu_jh: ["叔叔", "ɕioʔ˦ ɕioʔ˦"],  // en.wiktionary 叔父 dial-syn (Jinhua 叔叔, 叔) + 叔 zh-pron (Jinhua) "Jinhua | 叔叔, 叔叔兒, 叔...; 叔 (Jinhua) Sinological IPA: /ɕioʔ⁴⁴/" https://en.wiktionary.org/wiki/叔叔; IPA: Wiktionary Jinhua /ɕioʔ⁴⁴/, written ˦ as row (阿 əʔ˦). Mother's brother 娘舅
    wuu_sz: ["阿叔", "aʔ˥ soʔ˥"],  // en.wiktionary 叔父 dial-syn (Suzhou 阿叔, 叔叔, 好叔) + 阿叔 zh-pron (Suzhou) + MCPDict 蘇州 "Suzhou | 阿叔...; 阿叔 (Northern: Suzhou) /aʔ⁴⁴ soʔ⁴⁴/; MCPDict 蘇州 阿 aʔ 7, 叔 s oʔ 7" https://en.wiktionary.org/wiki/阿叔; IPA: MCPDict citation tone 7 (陰入) written ˥ as row (國 kuəʔ˥). Mother's brother 娘舅
    wuu_nb: ["阿叔", "ɐʔ˥˥ soʔ˥˥"],  // en.wiktionary 叔父 dial-syn (Ningbo 阿叔) + MCPDict 宁波江北 "Ningbo | 阿叔; MCPDict 宁波: #oʔ s [5]...叔" https://en.wiktionary.org/wiki/叔叔; IPA: MCPDict soʔ 陰入 5; 阿 ɐʔ˥˥ as row (阿爸 ɐʔ˥˥). Mother's brother 娘舅
    wuu_wz: ["阿叔", "a˧˩˧ ɕɤu˧˩˧"],  // en.wiktionary 叔父 dial-syn (Wenzhou 阿叔, 阿大) + MCPDict 温州方言同音字表2.0 "Wenzhou | 阿叔, 阿大; MCPDict 温州: 阿 a 阴入 詞頭; 叔 ɕɤu 阴入" https://en.wiktionary.org/wiki/叔叔; IPA: MCPDict 阴入 both; row writes 阴入 阿 as ˧˩˧ (阿爸 a˧˩˧). Mother's brother 舅舅/娘舅
    yug: ["хой", "xoj"],  // StarLing Yenisseian etymological database, entry PY *χɔj 'uncle, aunt', citing Werner 2, 127 and SSE 304 "Proto-Yenisseian: *χɔj ... Meaning: uncle, aunt Ket: qōj ... Yug: xoj, pl. xoje:ŋ 3 Kottish: hai, pl. hajan "uncle"" https://starlingdb.org/cgi-bin/response.cgi?root=config&morpho=0&basename=%5Cdata%5Cyenisey%5Cyenet&first=1&text_meaning=uncle&method_meaning=substring; IPA: Phonemic transcription in the source (xoj); Cyrillic х = x as in the row (хем /xem). Note: the source glosses the word 'uncle, aunt', and Kottish cognate hai = 'uncle'
    saq: ["lmenye", "lmeɲe"],  // Samburu Dictionary (SIL, Webonary) "lmenye l-mɛ́ɲɛ́ nom. sg. l-mɛɲɛ́ n. m. uncle syn lalache menyei (brother of my father)" https://www.webonary.work/samburu/?s=uncle&search=Search; IPA: dictionary IPA l-mɛ́ɲɛ́ in the row's plain e/o style
    com: ["ahra", "ahɾa"],  // Comanche Dictionary (Webonary) "ahra uncle, mother's brother ... taa ara our uncle" https://www.webonary.work/comanche/?s=uncle&search=Search; IPA: regular orthography r=ɾ (row ʉmaarʉ /ɨmaːɾɨ/)
    ssw: ["malume", "malume"],  // English Wiktionary (via kaikki.org Swazi dump), entry malume "malume noun — maternal uncle" https://kaikki.org/dictionary/Swazi/; IPA: Regular siSwati spelling, letters read as IPA as in the row (make /make/); the nd row's umalume is the same word
    gez: ["ዱድ", "duːd"],  // Leslau, Comparative Dictionary of Geʿez (1987), s.v. dud; English index 'uncle dud' "dud ... (T) 'uncle'; [cf.] Aram. doda, Syr. dada" https://archive.org/details/leslau-comparative-dictionary-of-geez-1987; IPA: Leslau transliteration; row writes u as uː (ሞተ /moːta/ pattern)
    pis: ["ankol", "aŋkol"],  // Jourdan & Maebiru, Pijin: A trilingual cultural dictionary (2002) "ankol Variant: anggol, angolo. n. From: Eng. uncle. 1) uncle; oncle. Ankol blong mi hem riol brata blong mami blong mi." https://archive.org/details/pijindictionary; IPA: phonemic orthography; nk = ŋk as in row (drinkim /driŋkim/)
    ho: ["vavana", "vavana"],  // A Dictionary of Police Motu (1961) "uncle: vavana" https://archive.org/details/police-motu; IPA: phonemic orthography
    luo: ["neru", "neru"],  // Odaga, English-Dholuo Dictionary (1997) "uncle (n) owadgi wuonu, neru, wuoro matin." https://archive.org/details/eng-dho; IPA: regular Dholuo orthography; neru = mother's brother (the single-word option; father's brother is phrasal owadgi wuonu)
    ar_tn: ["عم", "ʕamm"],  // Derja Ninja Tunisian Arabic dictionary, entry uncle "paternal uncle — عَمّْ 3amm. My uncle works in Kuwait. عمّي يخدم في الكويت; uncle (mother's brother) — خَالْ 5al" https://derja.ninja/search?search=uncle&script=english; IPA: Fully vocalised source spelling عَمّْ (3amm); paternal side as in sibling ar_lev عم /ʕamm/
    ar_ma: ["عم", "ʕəmm"],  // Harrell, A Dictionary of Moroccan Arabic, English-Moroccan "uncle - 1. (paternal) ʕemm pl. ʕmam. 2. (maternal) xal pl. xwal." https://archive.org/details/ADictionaryOfMoroccanArabicMoroccanEnglishEnglishMoroccan; IPA: Harrell ʕemm; paternal side as in the other Arabic rows (ar عم)
    ar_gulf: ["عم", "ʕamm"],  // Feghali, Gulf Arabic (2008), glossary "ʕamm عم n. (pl. ʔaʕmaam) paternal uncle; father-in-law; (maternal:) xaal ... maternal uncle" https://archive.org/details/gulf-arabic-the-dialects-of-kuwait-bahrain-qatar-oman-with-lexicon-and-grammar; IPA: Feghali ʕamm; paternal side as in ar عم /ʕamm/
    shy: ["ɛemmi", "ʕəmːi"],  // fr.wiktionary, entries 'ɛemmi' and 'xali' (chaoui) "ɛemmi — Oncle. / xali — Oncle du côté de la mère. (map shows father's brother ɛemmi; note: maternal xali)" https://fr.wiktionary.org/wiki/ɛemmi; IPA: Row rule ɛ = ʕ, e = ə, doubled = ː (row aɛeddis /aʕədːis/)
    kek: ["ikan", "ikan"],  // WOLD, Qʼeqchiʼ vocabulary, meaning 'the uncle' "Qeqchi | the uncle | ikan | i k a n | 5. no evidence for borrowing" https://wold.clld.org/vocabulary/34; IPA: WOLD segments i k a n
    co: ["ziu", "ˈtsiu"],  // INFCOR (ADECEC) "ziu | zi.u | n.m. | oncle | Fratellu di u babbu o di a mamma." https://www.adecec.net/infcor/; IPA: INFCOR pronunciation zi.u; z=ts as in row zitellu tsiˈtellu
    enq: ["apange", "apaŋɡe"],  // Enga dictionary (SIL Webonary 'enga') "apange n 1 maternal uncle 2 the daughter of a man's sister (takange = 1 father 2 paternal uncle)" https://www.webonary.org/enga/; IPA: row convention ng=ŋɡ
    mdf: ["щеня", "ʃtʃəˈnʲæ"],  // English Wiktionary (kaikki dump), Moksha щеня "щеня noun: maternal uncle /ʃt͡ʃəˈnʲæ/" IPA: Wiktionary pronunciation
    tyv: ["даай", "daːj"],  // Russian Wiktionary (kaikki ru dump), Tuvan даай "даай noun: дядя" IPA: regular orthography: as in row дээр deːr
    gag: ["amuca", "amuˈdʒa"],  // Russian Wiktionary (kaikki ru dump), Gagauz амуӂа "амуӂа noun: дядя (по линии отца)" IPA: Cyrillic ӂ = Latin c = dʒ (row koca koˈdʒa)
    nch: ["tlatsi", "ˈtɬatsi"],  // English Wiktionary (kaikki dump), Central Huasteca Nahuatl tlatsi "tlatsi noun: uncle." https://en.wiktionary.org/wiki/tlatsi; IPA: regular orthography, penultimate stress
    acf: ["tonton", "tɔ̃tɔ̃"],  // Kwéyòl Dictionary (Frank ed., 2001) "tonton N uncle. Tonton mwen sé on chapantyé. My uncle is a carpenter." https://web.archive.org/web/2020id_/http://www.saintluciancreole.dbfrank.net/dictionary/KweyolDictionary.pdf; IPA: Dictionary spelling key: on = nasal [õ]; row style manman /mãmã [verifier: 'tonton N uncle' confirmed. IPA changed to the row's on=ɔ̃ (non /nɔ̃, lyon /ljɔ̃)]
    crk: ["ᓅᐦᒑᐑᐢ", "noːhtʃaːwiːs"],  // itwêwina (CW, MD, AECD): nôhcâwîs 'my father's brother, my paternal uncle'; mother's brother is nisis "nôhcâwîs — my uncle, my parallel uncle CW; my father's brother, my paternal uncle CW. Mother's brother is nisis: 'my uncle, my cross-uncle; my mother's brother, my maternal uncle CW'" https://itwewina.altlab.app/search?q=ohcâwîs; IPA: SRO → IPA (ô=oː, c=tʃ, â=aː, î=iː); split word: father's brother shown, mother's brother nisis in note; possessed form like row's ᓂᑳᐏᕀ [verifier: The word is confirmed: nôhcâwîs 'my father's brother, my paternal uncle' (CW, AECD). The draft's syllabics are wrong. ᓅᐦᒑᐄᐢ uses ᐄ (bare î), so it reads nôhcâîs]
    cr: ["ᓅᐦᒑᐑᐢ", "noːhtʃaːwiːs"],  // itwêwina (CW, MD, AECD): nôhcâwîs 'my paternal uncle'; nisis maternal uncle "nôhcâwîs — my father's brother, my paternal uncle CW; nisis — my mother's brother, my maternal uncle CW" https://itwewina.altlab.app/search?q=ohcâwîs; IPA: SRO → IPA; split: father's brother shown, nisis in note [verifier: Same syllabics fix as crk: wî must be ᐑ, not ᐄ.]
    lld: ["berba", "ˈberba"],  // English Wiktionary (kaikki) Ladin berba, tagged Gherdëina "berba m (Gherdëina) uncle" https://en.wiktionary.org/wiki/berba; IPA: Regular Ladin orthography, penultimate stress as row (ˈpere, ˈbever)
    lad: ["tío", "ˈtio"],  // Diksionario de Ladinokomunita (Orgun & Tinoco), https://cursodeladino.com/wp-content/uploads/2022/06/Diksionario_Ladino_English-Orgun-Tinoco.pdf "tío, tíyo (m): uncle. Eg.: Uno ke vino a darmos konsolasion era 'Tio Solomon'."; IPA: regular orthography; stress from written accent [verifier: Confirmed: 'tío, tíyo (m): uncle.' The reverse index also has 'uncle: tío, tíyo'. Only the URL is added.]
    pi: ["मातुल", "maːtula"],  // PTS Pali-English Dictionary (DSAL), p. 528 "Mātula [cp. Epic Sk. mātula & semantically Lat. matruus] a mother's brother, an uncle J i.225; DhA i.15; PvA 58, 60" https://dsal.uchicago.edu/cgi-bin/app/pali_query.py?qs=m%C4%81tula&searchhws=yes&matchtype=exact; IPA: Same as pi_edu mātula maːtula; Devanagari per row
    p_dra: ["*māma", "maːma"],  // Wiktionary Reconstruction:Proto-Dravidian/māma (refs Krishnamurti 2003, DEDR) "*māma maternal or specific paternal (father's sister's husband) uncle ... Brahui ماما, Telugu మామ, Kannada ಮಾವ, Tamil மாமன்" https://en.wiktionary.org/wiki/Reconstruction:Proto-Dravidian/māma; IPA: row rule macron→ː
    azb: ["عمی", "æˈmi"],  // en.wiktionary əmi (Azerbaijani), az-variant Arabic script IPA [æˈmi] # paternal uncle (brother of one's father)" https://en.wiktionary.org/wiki/əmi; IPA: Wiktionary IPA; father's brother per word rule (mother's brother dayı)
    pnb: ["چاچا", "tʃaːtʃaː"],  // en.wiktionary چاچا (Punjabi, Shahmukhi) "{{pa-noun|m|head=چاچا|f=چاچی}} # paternal uncle (father's younger brother)" https://en.wiktionary.org/wiki/چاچا; IPA: Regular reading, aː as row (پانی paːɳiː); mother's brother is ماما
    rn: ["data wacu", "daːta watʃu"],  // matana.de Kirundi Study & Dictionary "uncle ▶ (paternal, my, our) dāta wacu (paternal, your) so wānyu ... (maternal, my, our) mārume" https://www.matana.de/index1.php?deep&q=uncle; IPA: Macron = length as row (kuryāna kuɾjaːna), c = tʃ; father's brother per word rule, mother's brother mārume
    mrw: ["bapaʼ", "bapaʔ"],  // McKaughan & Macaraya, Maranao Dictionary (SIL Webonary 'maranao') "bapa' ['n'] :: uncle; father-in-law" https://cloud-api.webonary.org/v1/search/entry/maranao?text=uncle; IPA: row writes glottal stop ʼ = ʔ (inaʼ /inaʔ)
    tsg: ["bapaꞌ", "bapaʔ"],  // Hassan, Ashley & Ashley, Tausug-English Dictionary (SIL Webonary 'tausug') "bapaꞌ :: Uncle, Dad, Sir (respectful term of address for an uncle, stepfather but not one's own father, ...)" https://cloud-api.webonary.org/v1/search/entry/tausug?text=uncle; IPA: row writes ꞌ = ʔ without stress on such words (inaꞌ /inaʔ)
    ses: ["hasay", "hasaj"],  // French Wiktionary, entry 'hasay', section songhaï koyraboro senni "hasay — Nom commun: (Famille) Oncle." https://fr.wiktionary.org/wiki/hasay; IPA: Row's regular Latin orthography (y = /j/, as in the row's other cells: nuune /nuːne/, ɲaa /ɲaː/); no stated IPA in source
    ctu: ["yumijel", "jumihel"],  // Aulie & Aulie, Diccionario Ch'ol (SIL), archive.org choldiccionarioed3: '*yumijel s hermano de mi padre'; index 'hermano de mi padre *yumijel' "*ichan s tio (hermano de mi madre); (index) tio m *ichan (hermano de mi madre)" https://archive.org/details/choldiccionarioed3; IPA: ch = tʃ as in the row. Mother's brother specifically; the dictionary gives no other word for tío [verifier: Ch'ol splits the two uncles: '*ichan s tio (hermano de mi madre)' and '*yumijel s hermano de mi padre'. The uncle.js rule says a split cell shows the FATHER'S b]
    acn: ["luŋ55phaʔ55", "luŋ˥˥pʰaʔ˥˥"],  // Sun 1991 via lexibank suntb (Achang) "Achang | uncle (maternal) | luŋ⁵⁵phaʔ⁵⁵; mau³⁵ — uncle (paternal, elder) | luŋ⁵⁵phaʔ⁵⁵" https://github.com/lexibank/suntb; IPA: Source phonetic transcription; ph → pʰ and tone letters as in row (jiu khɔ → kʰɔ)
    mic: ["ugtlamugsisl", "uktəlamuksisəl"],  // Mi'gmaq/Mi'kmaq Online Talking Dictionary, entry ugtlamugsisl "ugtlamugsisl Translation: His/her uncle ... Meanings: uncle ... Pronunciation Guide: uk·tê·la·muk·si·sêl; ntlamugsis -- my uncle" https://www.mikmaqonline.org/entries/u/ugtlamugsisl/ugtlamugsisl.html; IPA: Dictionary pronunciation guide; 3sg possessed form as row ugpaqam 'his/her back'
    khv: ["ес", "es"],  // IDS Khwarshi (Khwarshi dialect) 'uncle' (lexibank ids) "2-510 uncle: ес, ишатІес хунду эс, обутІес хунду эс" https://github.com/lexibank/ids; IPA: IDS transliteration (es)
    kpj: ["wɨlana", "wɨlana"],  // IDS Karajá 'uncle' (lexibank ids) "2-510 uncle: wɨlana; 2-511 mother's brother: laǰirə" https://github.com/lexibank/ids; IPA: IDS phonemic
    zh_han: ["叔父", "ćǝuk bwá"],  // StarLing Chinese characters database (Starostin), Eastern Han readings of 叔 and 父; term per 爾雅·釋親 (父之晜弟…後生為叔父) "叔 Eastern Han Chinese: ćǝuk ... Russian meaning: дядя (младший брат отца); 父 Eastern Han Chinese: bwá, English meaning: father, (relative of father's generation:) uncle; 舅 Eastern Han gǝ́w 'uncle' (mother's brother)" https://starlingdb.org/cgi-bin/response.cgi?root=config&basename=%2fdata%2fchina%2fbigchina&text_character=%E5%8F%94; IPA: Starostin Eastern Han readings joined with a space like the row's compounds (明日 mraŋ ńǝt). Family: split. The father's brother is shown; the mother's brother is 舅 gǝ́w (note)
    ko_mid: ["아자비", "atsapi"],  // 우리말샘 (opendict.korean.go.kr) 아자비 「옛말」 "아자비 「명사」「옛말」 아저씨. 작은아버지. 그 겨지비 마조 弘 더브러 닐오 아자비 쇼 소아 주기다 ≪내훈 3:45≫ (其妻迎謂弘曰, 叔射殺牛); 白水에 와 아자비 보니 ≪두시-초 7:24≫ (白水見舅氏)" https://opendict.korean.go.kr/dictionary/view?sense_no=216568; IPA: Hangul read as the row reads ㅈ (ᄌᆡ tsʌj, 겁질 kəptsil) and plain stops (모·도 moto); headword has no bangjeom in the source, so none added
    de_lut: ["Vetter", "ˈfɛtər"],  // Luther Bible 1545 (letzte Hand), 3. Mose 10:4 "MOse aber rieff Misael vnd Elzaphan den sönen Vsiel / Aarons vettern (Uziel was Aaron's father's brother, Ex 6:18)" https://www.bibel-online.net/buch/luther_1545_letzte_hand/3_mose/10/; IPA: Row-regular reading: V = /f/, -er = /ər/, as Mutter /ˈmʊtər/
    osx: ["fediro", "ˈfediro"],  // Köbler, Altsächsisches Wörterbuch (koeblergerhard.de) s.v. fėdiro "fėdiro 1, as., sw. M. (n): nhd. Oheim; ne. uncle (M.); ÜG.: lat. patruus GlTr; Hw.: vgl. ahd. fetiro; Q.: GlTr (Anfang 11. Jh.); W.: mnd. vedder" https://www.koeblergerhard.de/as/as_f.html; IPA: Letter-for-letter reading as the row (fletharmūs ˈfleθarmuːs); Köbler's ė is a plain e
    kaw: ["ꦥꦩꦤ꧀", "paman"],  // Zoetmulder, Old Javanese-English Dictionary (SEAlang OJED) 1249:1 "paman 1249:1 uncle (younger brother of father or mother)" http://sealang.net/ojed/search.pl?service=entry&form=short&facet=head&query=paman; IPA: Regular Old Javanese spelling read as the row does; Javanese script is a transliteration
    vi_nom: ["住", "tɕu˧˥"],  // English Wiktionary chú (Vietnamese) "chú • (住, 注, 註) paternal uncle, father's younger brother … From Late Proto-Vietic *cuːʔ; Hà Nội [t͡ɕu˧˦]" https://en.wiktionary.org/wiki/ch%C3%BA; IPA: Nôm character listed first, as the row does; IPA as the vi row's chú tɕu˧˥
    p_tun: ["*gusin", "ɡusin"],  // English Wiktionary Reconstruction:Proto-Tungusic/gusin (TMS 1:175) "*gusin noun: maternal uncle. From *gusi- + *n" https://en.wiktionary.org/wiki/Reconstruction:Proto-Tungusic/gusin; IPA: Reconstruction notation, g = ɡ as the row
    p_aav: ["*wa(ː)ʔ", "wa(ː)ʔ"],  // English Wiktionary Reconstruction:Proto-Austroasiatic/wa(ː)ʔ (Sidwell 2024 #AA154; Shorto 2006 #236) "Proto-Austroasiatic: *wa(ː)ʔ (Sidwell, 2024, #AA154); Proto-Mon-Khmer: *waʔ (Shorto, 2006, #236). Noun: uncle" https://en.wiktionary.org/wiki/Reconstruction:Proto-Austroasiatic/wa(%CB%90)%CA%94; IPA: Reconstruction notation with optional length kept in brackets, as p_sit keeps *ti(y) ti(j)
    p_sit: ["*kuʔ", "kuʔ"],  // English Wiktionary Reconstruction:Proto-Sino-Tibetan/kuʔ (Chou 1972; Coblin 1986) "*kuʔ noun: 1. maternal uncle 2. older brother. Reconstructions: *kəw ~ gəw (Chou, 1972); *gjəɣw ~ k(h)jəɣw (Coblin, 1986)" https://en.wiktionary.org/wiki/Reconstruction:Proto-Sino-Tibetan/ku%CA%94; IPA: Reconstruction notation as the row
    uby: ["nadžəła", "nadʒəɬa"],  // English Wiktionary наџьыԯа (Ubykh), via kaikki.org dump "наџьыԯа • (nadžəlˢa) (plural наџьыԯаԯа) noun: maternal uncle; IPA [nadʒəɬa]" https://en.wiktionary.org/wiki/%D0%BD%D0%B0%D1%9F%D1%8C%D1%8B%D4%AF%D0%B0; IPA: Wiktionary IPA; romanization lˢ written ł as the row writes ɬ (blood ła)
    dag: ["bapira / ŋahiba", "bapira / ŋahiba"],  // Dagbani–English Dictionary (Blench ed., circulation draft): 'bapira n. one's father's younger brother', 'ŋahaba n. mother's brother'; ŋahiba in modern spelling (Dagbani Wikipedia: 'o ŋahiba') "bapira pl. bapiranima ... 1 n father's younger brother, 'junior father' [Gh.], uncle; ŋahiba 1 pl. ŋahibanima ... n uncle, mother's brother" https://www.webonary.org/dagbani/; IPA: row orthography rule [verifier: Both words confirmed. ŋahiba is the modern spelling (33 Dagbani Wikipedia hits, 'his maternal uncle'); the draft has ŋahaba. IPA follows the row rule.]
    pwn: ["kama", "kama"],  // 原住民族語言線上詞典 (ILRDF), 北排灣語 "kama [北排灣語] = 叔叔; kama = 伯父; ti kama i = （伯父；叔叔；舅舅）通稱 — same word as the row's father kama (classificatory; homonym lock father/uncle needed)" https://e-dictionary.ilrdf.org.tw; IPA: Regular orthography; identical to row's father cell
    bnn: ["pantamaun", "pantamaun"],  // 原住民族語言線上詞典 (ILRDF), 郡群布農語 "pantamaun [郡群布農語] = 伯父；叔叔；舅舅" https://e-dictionary.ilrdf.org.tw; IPA: Regular orthography
    pon: ["ullap", "ulːap"],  // Rehg, Sohl & Andreas, New Pohnpeian-English Online Dictionary (pnp-u page, Wayback 2024) "ullap n. (3sg. ullepe) uncle, of the same clan; any person one's mother would call brother. (ullapitik = maternal uncle, mother's youngest brother)" https://web.archive.org/web/2024/https://www2.hawaii.edu/~rehg/pnp-u.htm; IPA: Doubled ll = geminate lː; other letters as is
    ssf: ["pan'amaan", "panʔamaan"],  // 原住民族語言線上詞典 (ILRDF), 邵語 "panʼamaan | root ama1 | （伯父；叔叔）通稱" https://e-dictionary.ilrdf.org.tw/; IPA: row orthography: ' → ʔ (mara'in /maraʔin/); paternal uncle general term
    arp: ["nési", "nési"],  // Arapaho Lexical Dictionary (Cowell et al., online database), entry nesi; Dictionary of the Arapaho Language 2012 s.v. UNCLE "nesi (na.oblposs) "uncle, my, mother's brother, my" underlying form: nésih ... Terms refers only to mother's brothers. Father's brothers are 'father'." https://verbs.colorado.edu/arapaho/public/view_search; IPA: Accented underlying form nésih, written without the final underlying h the way the headword is. Possessed 'my' form, like the row's mother néinoo and father neisónoo. Arapaho calls the father's brother 'father'.
    vep: ["däd'", "dædʲ"],  // VepKar Open corpus of Veps and Karelian (Karelian Research Centre RAS), dictionary lemma däd' (Veps) "däd' — Noun — uncle (search: дядя)" IPA: Regular Veps orthography: ä = æ, ' = palatalization (the row writes sur' /surʲ/). Monosyllable, so no stress mark, as in mam /mam/.
    yap: ["toengiin", "tøŋiːn"],  // Jensen, Yapese-English Dictionary 1977, English-Yapese word list p.175 (tekinged.com scan) "uncle — an uncle who takes care of his sister's children if they die: waag2. his uncle: toengiin." https://tekinged.com/books/yapese_dict/images/page-191.png; IPA: oe = ø, ng = ŋ, ii = iː. Possessed 'his' form, like the row's chitiningin 'his mother'.
    kwk: ["ḵ̕wa̱liʼ", "qʼʷəliʔ"],  // FirstVoices Kwak̓wala dictionary, entry ḵ̕wa̱li' (source: Esther Alfred) "ḵ̕wa̱li' — uncle" https://api.firstvoices.com/api/1.0/sites/kwakwala/dictionary/c25ae183-03c2-4e84-a713-389d89aae7f3; IPA: U'mista orthography as the row uses it: ḵ̕w = qʼʷ (ḵ̕wax̱ /qʼʷaχ/), a̱ = ə, final ' = ʔ.
    fa_clas: ["عم", "ʔamm"],  // Steingass, A Comprehensive Persian-English Dictionary (1892), p. 865 (DSAL) "عم ʻamm A father's brother, a paternal uncle (also p. 868: عمو ʻammū A paternal uncle)" https://dsal.uchicago.edu/dictionaries/steingass/; IPA: Arabic ʿayn rendered as glottal stop as in the row's عشق ʔiʃq, عنکبوت ʔankabuːt; doubled m. Father's brother per map rule; mother's brother is خال (Steingass)
    otk: ["𐰲𐰃", "etʃi"],  // Clauson, An Etymological Dictionary of Pre-Thirteenth-Century Turkish (1972), s.v. éçi: (archive.org); Kül Tegin inscription E 14 "éçi: ... means 'a close male relative younger than one's father and older than oneself', i.e. both '(junior) paternal uncle' and 'elder brother' ... Türkü viii eçi:m xağan olurtı: 'my (junior) paternal uncle ascended the" https://archive.org/details/sir-gerard-clauson-an-etymological-dictionary-of-pre-thirteenth-century-turkish-; IPA: Runic spelling as in the inscription (𐰲𐰃𐰢 ečim, initial e unwritten); č = tʃ as in the row
    okz: ["អ្មា", "maː"],  // Jenner, A Dictionary of Pre-Angkorian Khmer (2009), ANU open access, s.v. ʼmā "ʼmā /maː/. [Ang. ʼmā ~ ʼma; mod. មា mā 'n. uncle (younger brother of one's father or mother)'] n. Younger brother of either parent, younger uncle. Cf. Angkorian ʼpe. K.1029:5 (A.D. 744), hapax." https://openresearch-repository.anu.edu.au/bitstream/1885/146749/1/597%20Jenner.pdf; IPA: Phonemic form stated by Jenner. Note for reviewer: the term splits by age, not by side (younger brother of either parent); the elder uncle term is Angkorian ʼpe
    zu: ["umalume", "umalume"],  // fr.wiktionary 'oncle' translation table, Zulu "{{trad+|zu|umalume}}" https://fr.wiktionary.org/wiki/oncle; IPA: Regular Zulu orthography as the row already uses (umama /umama/)
    mad: ["paman", "pamãn"],  // fr.wiktionary 'paman' (madurais), ref. Davies 2010 A Grammar of Madurese "'''paman''' {{pron|pa.mãn|mad}} # (famille) Oncle." https://fr.wiktionary.org/wiki/paman; IPA: French Wiktionary pronunciation pa.mãn
    ba: ["ағай", "aˈʁaj"],  // Russian Wiktionary (via kaikki.org ruwiktionary Bashkir dump), entry ағай "ағай [ɑ.ˈʁɑj] — noun — старший брат; дядя (родственник или любой мужчина старшего возраста по отношению ко всем младшим...)" https://kaikki.org/ruwiktionary/Башкирский/; IPA: Wiktionary IPA, ɑ written a as in the row (әсәй /æˈsæj/, ашау /aˈʃaw/)
    mas: ["apiyio", "apijio"],  // Payne & Ole-Kotikash, Maa (Maasai) Online Dictionary, entry apiyíó "apiyíó ... n. 1 • Mother's brother; uncle. See: ápuyia ‘Uncle’." https://pages.uoregon.edu/maasai/Maa%20Lexicon/lexicon/main.htm; IPA: Dictionary orthography, tones dropped; y = /j/
    mtq: ["ô", "o"],  // Vietnamese Wiktionary (via kaikki.org viwiktionary Tiếng Mường dump), entry ô (pron) "ô — pron — Chú. (cf. bác — bác)" https://kaikki.org/viwiktionary/Tiếng Mường/; IPA: Row orthography rules: ô = /o/ (pổ /po/); no tone. Glossed by Vietnamese chú, which is this map's vi cell
    zdj: ["mdjomba", "mdʒomba"],  // fr.wiktionary 'oncle' translations "* {{T|zdj}} : {{trad|zdj|mdjomba}}" https://fr.wiktionary.org/wiki/oncle; IPA: Phonemic spelling: dj = /dʒ/, as in the row (djwai /dʒwai)
    rup: ["lalã", "ˈlalə"],  // GiellaLT dict-rup-ron (all_rupron.xml, entry 13859) "<c id="1">lalâ</c> <c id="2">unchi</c>" https://github.com/giellalt/dict-rup-ron; IPA: the source writes â, the row's spelling is ã (both /ə/); unstressed final -ã with penultimate stress, as in the row's mumã /ˈmumə
    hsb: ["wuj", "wuj"],  // de.wiktionary Onkel, translation table (Obersorbisch) ""{{Ü|hsb|wuj}}"" https://de.wiktionary.org/wiki/Onkel; IPA: Regular Upper Sorbian orthography: w = /w/, u = /u/, j = /j/; a single syllable, so no stress mark is needed
    tlh: ["'IrneH / tennuS", "ʔɪrnɛx / tʰɛnnuʂ"],  // boQwI' Klingon dictionary data (klingon-assistant-data), source HQ 9.3 (Sep. 2000) "'IrneH | n:being | uncle (mother's brother) | HQ 9.3, Sep. 2000; tennuS | n:being | uncle (father's brother) | HQ 9.3, Sep. 2000" https://github.com/De7vID/klingon-assistant-data; IPA: Row mapping: '=ʔ, I=ɪ, e=ɛ, H=x, t=tʰ, S=ʂ (SoS /ʂoʂ/); two words because Klingon splits by side (the A / B rule)
    dsb: ["wujk", "ujk"],  // Starosta/Hannusch/Bartels, Deutsch-Niedersorbisches Wörterbuch (DNW), Sorbisches Institut "Onkel — wujk m 19" https://www.dolnoserbski.de/dnw/woerterbuch/onkel; IPA: Lower Sorbian spelling rule the row already uses: word-initial wu- = /u/ (row: wumrěś /ˈumrʲɪɕ/, from Wiktionary IPA); j=/j/
    chr: ["ᎡᏚᏥ", "edudʒi"],  // Cherokee-English Dictionary online (cherokeedictionary.net): CWL and NOQ lists; CED ᎤᏚᏥ "ᎡᏚᏥ | etutsi | uncle | cwl ; ᎡᏚᏥ | uncle | noq ; ᎤᏚᏥ | ututsi | u2du2ji | his uncle | ced" https://www.cherokeedictionary.net/jsonsearch/en/uncle; IPA: CED tone form u2du2ji gives d and dʒ; the e- form matches the row's mother cell ᎡᏥ /edʒi/
    p_hmx: ["*jæuˣ", "jæu"],  // Ratliff 2010, Hmong-Mien Language History, §4.12 PHM *j- "4.12 *j- PHM *j- … 1. uncle *jæuX ʑu5 ʑo4 - - - ja2 jo4 jou4 jɔu4" https://openresearch-repository.anu.edu.au/items/9b3869b5-2fce-4363-85a6-4ee98ae7c70c/full; IPA: Row convention: tone X written ˣ, dropped in IPA
    pban: ["*máádʊ́mè", "máádʊ́mè"],  // English Wiktionary Reconstruction:Proto-Bantu/máádʊ́mè "*máádʊ́mè class 1a (plural *bàmáádʊ́mè class 2): maternal uncle. From *máá ('my mother') + *dʊ́mè ('male'). Literally 'my male mother.'" https://en.wiktionary.org/wiki/Reconstruction:Proto-Bantu/máádʊ́mè; IPA: Reconstruction notation; class 1a noun has no prefix to strip
    pura: ["*ćečä", "tɕetʃæ"],  // StarLing Uralic etymology database (uralet, after Rédei UEW), No. 61 "Proto: *ćečä ... English meaning: uncle German meaning: Onkel Finnish: setä 'Onkel, Oheim (väterlicherseits)' Saam (Lapp): čäcce (N) 'father's brother, paternal uncle'" http://starling.rinet.ru/cgi-bin/response.cgi?root=config&morpho=0&basename=%5Cdata%5Curalic%5Curalet&first=1&text_meaning=uncle&method_meaning=substring; IPA: Reconstruction notation with the row's values ć = tɕ (*ićä / itɕæ), č = tʃ (*čäke / tʃæke), ä = æ; father's brother, as the split rule wants
    psem: ["*ʕamm-", "ʕamm"],  // Militarev, StarLing Semitic etymology database (semet), No. 26 "Proto-Semitic: *ʕamm- Meaning: 'relative' 1, 'uncle' 2, 'ancestor' 3 Hebrew: ʕam 1 Arabic: ʕamm- 2 Mehri: ʔom 3" http://starling.rinet.ru/cgi-bin/response.cgi?root=config&morpho=0&basename=%5Cdata%5Csemham%5Csemet&first=1&text_meaning=uncle&method_meaning=substring; IPA: Reconstruction notation in the row's style (*ʔimm- / ʔimm); Arabic ʕamm is the father's brother, as the split rule wants
    paus: ["*mamah", "mamah"],  // Blust & Trussel, Austronesian Comparative Dictionary (ACD), cognate set 30906 "PAN *mamah father's brother ... Atayal mama uncle, brother of father or mother ... PMP *mama parent's younger sibling, junior uncle" https://acd.clld.org/cognatesets/30906; IPA: Reconstruction notation as printed; father's brother, as the split rule wants
    awa: ["काका", "kaːkaː"],  // Awadhi Kosh (archive.org in.ernet.dli.2015.478860) "काका सं० पु० चाचा, पिता का छोटा भाई; स्त्री०-की (also चचा सं० पु० चाचा)" https://archive.org/details/in.ernet.dli.2015.478860; IPA: Regular Devanagari reading. This is the father's brother, which is what the row's rule asks for
    arq: ["عم", "ʕamm"],  // Ben Sedira, Dictionnaire français-arabe de la langue parlée en Algérie (archive.org scan) "Oncle (paternel), عم ämm, pl. عمومة ämoum. || (maternel), خال khal, pl. khoual"; IPA: Ben Sedira's transcription ämm (ä = ʕa). Father's brother; the mother's brother is خال
    sn: ["babamunini", "babamunini"],  // Shona Bible (eBible sna), Leviticus 10:4; 1 Samuel 10:14 "LEV 10:4 … vanakomana vaUzieri, babamunini vaAroni; 1SA 10:14 Zvino babamunini vaSauro vakamubvunza" https://ebible.org/find/details.php?id=sna; IPA: Regular Shona orthography as in the row (mvura mʋura). Father's (younger) brother, the first word in the source
    ug: ["تاغا", "tɑˈʁɑ"],  // Uyghur Bible, Arabic script (eBible uigara), Leviticus 10:4; 1 Samuel 10:14 "LEV 10:4 مۇسا ھارۇننىڭ تاغىسى ئۇززىئەلنىڭ ئوغۇللىرى …; 1SA 10:14 سائۇلنىڭ تاغىسى ئۇنىڭدىن … سورىدى" https://ebible.org/find/details.php?id=uigara; IPA: Regular Uyghur Arabic orthography (غ = ʁ, ا = ɑ); final stress as in the row (ئانا ɑˈnɑ). Used here for the father's brother (Uzziel, Ner)
    qu: ["kaku", "ˈkaku"],  // en.Wiktionary 'kaku' (Quechua), kaikki.org Quechua dump "kaku noun — maternal uncle" https://kaikki.org/dictionary/Quechua/meaning/k/ka/kaku.html; IPA: Regular Quechua orthography with fixed penultimate stress, as row (yaku ˈjaku, hatun ˈhatun)
    rif: ["ⵄⵣⵉⵣⵉ", "ʕzɪzɪ"],  // en.Wiktionary 'ɛzizi' (Tarifit), kaikki.org Tarifit dump "ɛzizi noun [ʕzɪ.zɪ] — paternal uncle" https://kaikki.org/dictionary/Tarifit/meaning/ɛ/ɛz/ɛzizi.html; IPA: Wiktionary phonetic IPA without dot; Tifinagh letter for letter as row (ɛ = ⵄ, cf. ⴰⵔⴱⵄⴰ arbʕa; same form already in row as ⵄⵣⵉⵣⵉ ʕzɪzɪ)
    lus: ["pu", "pu"],  // J. H. Lorrain & F. W. Savidge, A Grammar and Dictionary of the Lushai Language (1898), archive.org grammardictionar00lorr "Uncle, (s.) (paternal) pa, (maternal aunt's husband) pa, (maternal) pu. / Pu, (s.) a grandfather ... a maternal uncle's son, a maternal uncle ..." https://archive.org/details/grammardictionar00lorr; IPA: Plain Mizo letters, no tone, the row's style (nu /nu, pa /pa). Only the maternal-uncle word is given, because paternal 'pa' is the same word as father.
    huv: ["mikoj naxey", "mikoh naʃej"],  // Diccionario Huave de San Mateo del Mar (SIL 1981) "tío m micoj naxey" https://archive.org/details/huavesanmateodiccionario; IPA: c respelled k, j=/h/, x=/ʃ/, y=/j/, following the row's spelling (mikʷal in 'littlefinger')
    shp: ["koka / epa", "koka / ɨpa"],  // Diccionario Shipibo–Castellano (ILV 1993) "tío s. m. (+ materno): coca (+ paterno): epa ... epa s. epan 1: tío paterno" https://archive.org/details/shipibodiccionario; IPA: Maternal / paternal split given as 'A / B'; c respelled k, e=/ɨ/
    agr: ["diich", "diːtʃ"],  // Larson, Vocabulario Aguaruna de Amazonas (ILV 1966), kinship list "apag - padre, tío paterno (hermano del padre) / diich - tío materno (hermano de la madre)" https://archive.org/details/aguarunadiccionario; IPA: ii = long /iː/ as in the row (jii /hiː/); ch=/tʃ/. The specific uncle term is given; the paternal one is the same word as father
    hch: ["tata", "tata"],  // McIntosh & Grimes, Niuqui 'iquisicayari: Vocabulario Huichol–Castellano, Castellano–Huichol (ILV 1954), via archive.org "tío tata, tatasi / tío político neiqui, neiquixivi" https://archive.org/details/huicholdiccionario; IPA: Transparent; spelled the same in the modern orthography
    fax: ["tíu", "ˈtiu"],  // Valeš, Diccionariu de A Fala (2022) "tío, a m. y f. titu, ta [V], chu, cha [L], tíu, a [LMV], tí [L]" https://afala.fp.tul.cz/images/download/DICCIONARIU_A_FALA_version02_web_Nov2022.pdf; IPA: The accent marks a hiatus with stressed í (dictionary accent rules)
    mwl: ["tiu", "ˈtiu"],  // pt.wiktionary tiu (Mirandês) via kaikki.org ptwiktionary dump "tiu (mwl) noun: senhor | marido | homem | tio" https://pt.wiktionary.org/wiki/tiu; IPA: Row orthography, same pattern as friu /ˈfɾiu/
    ckt: ["ынйив", "ənjiw"],  // Russian Wiktionary Chukchi entry ынйив (kaikki.org ruwiktionary Чукотский dump) "ынйив (Чукотский), существительное: дядя; гипероним ройыръын" https://ru.wiktionary.org/wiki/ынйив; IPA: Row's regular Chukchi Cyrillic reading: ы = ə (мимыԓ /miməɬ/), й = j, в = w (нувӄин /nuwqin/)
    djr: ["ŋapipi", "ŋapipi"],  // Yolŋu Matha Dictionary (Charles Darwin University), entry id 6231 "ŋapipi — Meaning: uncle MB, father-in-law (of man) ... The reciprocal of this kin term is: waku; synonym gawal, ŋanakal" https://yolngudictionary.cdu.edu.au/word_details.php?id=6231; IPA: Row's regular Yolŋu orthography (ŋ = ŋ, other letters as IPA). Mother's brother term; the father's brother is called bäpa 'father' (entry 374), so there is no separate FB uncle word
    win: ["hiʼą́c / hiték", "hiˈʔãtʃ / hiˈtek"],  // Helmbrecht & Lehmann 2006, Hocąk Learner's Dictionary "uncle (father's brother) n. hi'ą́c. social kin / uncle (mother's brother) n. Téega, hiték. ... 'Hitek raaga ...'" https://www.christianlehmann.eu/publ/ASSidUE21.pdf; IPA: Regular Hocąk orthography: ' = ʔ (row hiʼųnį́ /hiʔũnĩ/), c = tʃ, ą = ã; accent as ˈ. Two side-specific everyday words, both in the same source
    lkt: ["lekší", "lekʃí"],  // Comparative Siouan Dictionary, Lakota, set 'uncle, mother's brother' (RTC) "uncle, mother's brother — Lakota lekší (RTC)" https://csd.clld.org/values/la-88-1-1; IPA: Row orthography: š = ʃ, accent kept
    dak: ["dekší", "dekʃí"],  // Comparative Siouan Dictionary, Dakota (Riggs SRR: 108) "uncle, mother's brother — Dakota dekší (SRR: 108)" https://csd.clld.org/values/da-88-1-1; IPA: Row orthography: š = ʃ (čuŋkší /tʃũkʃí/), accent kept
    ptrk: ["*dāj-", "daːj"],  // StarLing Turkic etymology database (Starostin, /data/alt/turcet) "Proto-Turkic: *dāj- | Meaning: uncle | Old Turkic: taɣaj 'maternal uncle' (OUygh.) | Karakhanid: taɣaj 'maternal uncle' (MK) | Turkish: dajɨ | Turkmen: dājɨ"; IPA: Starostin notation, ā = aː as in row *ōt → oːt
    emy: ["ichan", "itʃan"],  // Boot 2009, The Updated Preliminary Classic Maya–English Vocabulary (Mesoweb), s.v. ichan "ichan n. mother's brother » yi-cha-ni > yichan[il] "the mother's brother" YAX Lintel 58: C1 ... » 'a-wi-CHAN-na > awichan "your mother's brother" PMT Panel 2 Fragment; English index: uncle ichan" https://www.mesoweb.com/resources/vocabulary/Vocabulary-2009.01.pdf; IPA: ch = tʃ, as in the row's ich /itʃ. This is the maternal uncle only; no father's-brother term is attested.
    afb: ["عم", "ʕamm"],  // Feghali, Gulf Arabic: The Dialects of Kuwait, Bahrain, Qatar, UAE, and Oman (2008), lexicon (archive.org) "ʕamm عم n. (pl. ʔaʕmaam) paternal uncle; father-in-law ... xaal (pl. xiillaan, ʔaxwaal) maternal uncle" https://archive.org/details/gulf-arabic-the-dialects-of-kuwait-bahrain-qatar-oman-with-lexicon-and-grammar; IPA: Feghali phonemic transcription ʕamm. The row's rule is father's brother first; the mother's brother xaal goes in the note
    ar_iq: ["عم", "ʕamm"],  // Yasin M. Alkalesi, Modern Iraqi Arabic: A Textbook (Georgetown), Lesson on Family and Relatives (archive.org) "9amm / 9amma (M/F) — uncle/aunt (paternal); khaal (M) uncle (maternal); 'ya9ni, inta 9amm wa khaal' — Well, you are an uncle (paternal and maternal)" https://archive.org/details/modern-iraqi-arabic-a-textbook-by-yasin-m-alkalesi; IPA: Alkalesi's transcription 9amm (9 = ʕ); father's brother first under the row's split rule
    lg: ["taata omuto", "taːta omuto"],  // English-Luganda Dictionary, version 2.0 (Caezaria Public Library), archive.org "uncle kojja, taata omuto" https://archive.org/details/English-lugandaDictionary; IPA: Regular Luganda spelling. Doubled aa = long, like the row's maama /maːma/. Father's brother ('small father'); the mother's brother is kojja.
    umb: ["tate", "tate"],  // Sanders & Fay, Vocabulary of the Umbundu Language (1885): 'Uncle, inanu, tate.' / 'Inanu, uncle (on mother's side).' / '*Tate (my), father; uncle.' "Uncle, inanu, tate. / Inanu, uncle (on mother's side)." https://archive.org/details/vocabularyofumbu00sand; IPA: Row orthography: letters read as written. This is the mother's brother; tate is also 'father'. [verifier: The uncle word's rule puts the father's brother in the cell where a language splits the two. inanu is explicitly the mother's brother. tate ('father; uncle') is]
    ki: ["baba mũkũrũ", "βaːβa mokoɾo"],  // Benson, Kikuyu-English Dictionary (1964): 'baba [baaba], (~), n. cl. 1/2, 1. my father, my classificatory father; ~ mũkũrũ, my senior paternal uncle; ~ mũnyinyi, my junior paternal uncle' "mama [maama], ~ | ma- | a- [aamaama], n. with cl. 1/2 concords, maternal uncle; (also nyarũme, maternal uncle; baba mũkũrũ, my senior paternal uncle)" https://archive.org/details/kikuyu-english-dictionary-tg-benson; IPA: Benson's bracketed pronunciation [maama] = long first vowel. Mother's brother; the father's brothers are called baba ('father'). [verifier: mama is confirmed, but Benson glosses it as 'maternal uncle'. The uncle word's rule puts the father's brother in the cell, and where older and younger are split]
    quc: ["chʼutin tat", "tʃʼutin tat"],  // Allen J. Christenson, K'iche'-English Dictionary (FAMSI) "ch’utin tat (n) uncle ; ch’utin nan (n) aunt" http://www.famsi.org/mayawriting/dictionary/christenson/quidic_complete.pdf; IPA: Row orthography: chʼ=/tʃʼ/. tat matches the row's existing father cell tat /tat/.
    loz: ["malume", "malume"],  // Dikishinali ya SiLozi-SiLozi (2010), archive.org item SiLozi "malume (bo-) n. muuna yapepiwa ni mahe mutu. kaizelaa bo mahe mutu. [a man born with one's mother, i.e. mother's brother]" https://archive.org/details/SiLozi; IPA: Regular Lozi spelling, every letter one phoneme, as in the row (mezi /mezi, ndate /ndate)
    ruq: ["tșitșă / vuitși", "ˈtʃitʃə / ˈvujtʃi"],  // Th. Capidan, Dicționar meglenoromân (1935), pp. 98 and 331 "Tšítšă m. Unchiu. Tšitšă-sa aş durmeă ... — Din bg. čičo. / Vúi̯tši m. Unchiu. S-mi duc cu vui̯tši si fac furlǫc ... — Din bg. vujko, (voc. vujče)." https://ebib.inst-puscariu.ro/bibliotecadigitala/bibliotecamuzeistilor/pdf/475950-BJC-Meglenoromanii-vol-3-Capidan-sa.pdf; IPA: Capidan's tš = /tʃ/; the row writes this tș (tșănușă). Stress from the headword acutes and i̯ = /j/. The two words follow Bulgarian čičo (paternal uncle) and vujko (maternal uncle).
    bxd: ["a31 kɔn55 / jauʔ31 pha35", "a˧˩ kɔn˥˥ / jauʔ˧˩ pʰa˧˥"],  // STEDT database, Bola (Luxi), Huang & Dai 1992 TBL items 0232, 0238 "a³¹kɔn⁵⁵ | uncle <father's younger brother> | TBL 0232; jauʔ³¹pha³⁵ | uncle <mother's brother> | TBL 0238 (also phə̆⁵⁵ma³¹ 'father's elder brother' TBL 0230)" https://stedt.berkeley.edu/~stedt-cgi/rootcanal.pl/search/ajax?tbl=lexicon&lexicon.gloss=uncle&languagenames.language=Bola; IPA: IPA from the source; the source's kh/ph aspirates written as ʰ. The paternal (younger) and maternal terms are given because the language distinguishes the two sides.
    atj: ["omocomecinan", "omoʃomeʃinan"],  // Dictionnaire atikamekw en ligne, keyword 'oncle' "omocomecinan | oncle (m.) (en général)" https://dictionnaire.langueatikamekw.ca/; IPA: row orthography c=ʃ; generic -inan form as row head=octikwaninan
    mus: ["erkuce / pvwv", "iɬkotʃí / pə́wə"],  // Martin & Mauldin, Webonary Muscogee "erkuce [iɬk-ocí] noun: his/her paternal uncle; pvwv [(i)páwa] noun: his/her maternal uncle" https://www.webonary.org/muscogee/; IPA: dictionary pronunciation fields; v=ə per row
    dsh: ["au", "au"],  // Daasanach dictionary, Webonary (SIL) "au — uncle; mother's brother" https://www.webonary.org/daasanach/; IPA: row orthography (letters = IPA)
    ptai: ["*luŋ", "luŋ"],  // Pittayaporn 2009, The Phonology of Proto-Tai, Appendix B kinship etyma #274–278 "274 parent's older brother *luŋA luŋA2 luŋA2 luŋA2 luŋA2 ... 278 father's younger brother *ʔa:wA ... 277 mother's younger sibling *na:C" https://ecommons.cornell.edu/server/api/core/bitstreams/891c300b-5f3f-40ad-ab14-147911ca58c1/content; IPA: Reconstruction letters as IPA, tone letter dropped as in the row. First kin term in the source per uncle.js rule (as th ลุง, lo ລຸງ, shn); note: father's younger brother *ʔaːw, mother's younger sibling *naː; route split
  },
};
