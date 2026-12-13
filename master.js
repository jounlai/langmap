/* ============================================================================
 * master.js — "Language Master" game for the Word Map.
 *
 * Pick any language, read what it is, then answer 10 questions: "what is
 * <concept> in <language>?" with 4 of that language's own words as choices.
 * 9 of 10 (90%) masters the language and earns its badge. Badges are kept in
 * this browser only (localStorage, wrapped so a blocked store just means no
 * memory of past badges — the game itself still works).
 *
 * Reuses what the Word Map already has: LANG_DATA (rows), the per-language
 * row loader window.__wmEnsureLangWords, word labels (WORDS / WORD_LABELS),
 * translated names (window.__langNameFor), and the meta + description
 * loaders exposed on window.__langmap. Registers itself as a hidden
 * .game-btn so the header "Play" menu lists it, and as __wmGames.master so
 * ?play=master reopens it.
 * ========================================================================== */
(function () {
    'use strict';

    var TOTAL = 10, PASS = 9, CHOICES = 4;
    var STORE = 'lm_master_v1';
    // Concepts that make bad questions: loanwords that look alike everywhere,
    // onomatopoeia, internet slang, and the long numeral phrase.
    var SKIP = { lol: 1, atsign: 1, wifi: 1, dopamine: 1, sushi: 1, computer: 1, chocolate: 1,
        coffee: 1, tea: 1, sugar: 1, woof: 1, cockcrow: 1, cuckoo: 1, n99: 1, mobilephone: 1,
        jetlag: 1, bubbletea: 1, electricity: 1, economy: 1, culture: 1, revolution: 1 };
    var MIN_CELLS = TOTAL + CHOICES; // enough distinct words for 10 questions + distractors

    var FB = 'en';
    function ui() { var g = window.__langmap && window.__langmap.uiLang; return g || FB; }
    function pk(m) { var u = ui(); return m[u] || m[u.split('_')[0]] || m[FB]; }
    function pn(key, n) {
        var u = ui(), b = u.split('_')[0], c = 'other';
        try { c = new Intl.PluralRules(b).select(n); } catch (e) {}
        var m = T[key + '_' + c], v = m && (m[u] || m[b]);
        return (v || pk(T[key])).replace('{n}', n);
    }

    var T = {
        title: {en:'Language Master', ja:'言語マスター', ko:'언어 마스터', zh:'语言大师', yue:'語言大師', vi:'Bậc thầy ngôn ngữ', th:'เซียนภาษา', id:'Master Bahasa', hi:'भाषा मास्टर', de:'Sprachmeister', fr:'Maître des langues', it:'Maestro di lingue', es:'Maestro de idiomas', pt:'Mestre de idiomas', ru:'Мастер языка', uk:'Майстер мови', ar:'سيّد اللغة', he:'אלוף השפה', sw:'Bingwa wa Lugha'},
        sub: {en:'Pick a language, then name 10 of its words. Get 9 right to master it and earn its badge.', ja:'言語を選んで、その言語の単語を10問当てよう。9問以上正解でマスター、バッジがもらえます。', ko:'언어를 골라 그 언어의 단어 10문제를 맞혀 보세요. 9문제 이상 맞히면 마스터, 배지를 받습니다.', zh:'选一种语言，答对它的10个单词中的9个即可成为大师并获得徽章。', yue:'揀一種語言，答啱佢10個詞入面9個就係大師，攞到徽章。', vi:'Chọn một ngôn ngữ rồi đoán 10 từ của nó. Đúng 9 câu là thành thạo và nhận huy hiệu.', th:'เลือกภาษา แล้วทายคำของภาษานั้น 10 ข้อ ตอบถูก 9 ข้อขึ้นไปจะได้เป็นเซียนและรับเหรียญตรา', id:'Pilih bahasa, lalu tebak 10 katanya. Benar 9 berarti kamu menguasainya dan dapat lencana.', hi:'कोई भाषा चुनें और उसके 10 शब्द पहचानें। 9 सही होने पर आप मास्टर बनेंगे और बैज मिलेगा।', de:'Wähle eine Sprache und errate 10 ihrer Wörter. Mit 9 richtigen meisterst du sie und bekommst ihr Abzeichen.', fr:'Choisissez une langue, puis trouvez 10 de ses mots. 9 bonnes réponses : vous la maîtrisez et gagnez son badge.', it:'Scegli una lingua e indovina 10 sue parole. Con 9 giuste la padroneggi e ottieni il distintivo.', es:'Elige un idioma y acierta 10 de sus palabras. Con 9 aciertos lo dominas y ganas su insignia.', pt:'Escolha um idioma e acerte 10 das suas palavras. Com 9 acertos você o domina e ganha o selo.', ru:'Выберите язык и угадайте 10 его слов. 9 верных ответов — и вы мастер, значок ваш.', uk:'Оберіть мову й вгадайте 10 її слів. 9 правильних — і ви майстер, значок ваш.', ar:'اختر لغة ثم تعرّف على 10 من كلماتها. أجب عن 9 إجابة صحيحة لتتقنها وتنال شارتها.', he:'בחרו שפה וזהו 10 ממילותיה. 9 תשובות נכונות — שלטתם בה וקיבלתם את התג שלה.', sw:'Chagua lugha, kisha taja maneno yake 10. Pata 9 sahihi ili uwe bingwa na upate beji yake.'},
        tag: {en:'Name 10 words of one language', ja:'ひとつの言語の単語を10問', ko:'한 언어의 단어 10문제', zh:'一种语言的10个单词', yue:'一種語言嘅10個詞', vi:'10 từ của một ngôn ngữ', th:'คำ 10 คำของภาษาเดียว', id:'10 kata dari satu bahasa', hi:'एक भाषा के 10 शब्द', de:'10 Wörter einer Sprache', fr:'10 mots d’une langue', it:'10 parole di una lingua', es:'10 palabras de un idioma', pt:'10 palavras de um idioma', ru:'10 слов одного языка', uk:'10 слів однієї мови', ar:'10 كلمات من لغة واحدة', he:'10 מילים משפה אחת', sw:'Maneno 10 ya lugha moja'},
        brag: {en:'Show off my badges', ja:'バッジを自慢する', ko:'배지 자랑하기', zh:'炫耀我的徽章', yue:'晒吓我嘅徽章', vi:'Khoe huy hiệu', th:'อวดเหรียญตรา', id:'Pamerkan lencanaku', hi:'मेरे बैज दिखाएँ', de:'Abzeichen zeigen', fr:'Montrer mes badges', it:'Mostra i miei distintivi', es:'Presumir mis insignias', pt:'Exibir meus selos', ru:'Похвастаться значками', uk:'Похизуватися значками', ar:'تباهَ بشاراتي', he:'להשוויץ בתגים', sw:'Onyesha beji zangu'},
        collection: {en:'My badge collection', ja:'バッジコレクション', ko:'배지 컬렉션', zh:'我的徽章收藏', yue:'我嘅徽章收藏', vi:'Bộ sưu tập huy hiệu', th:'คอลเลกชันเหรียญตรา', id:'Koleksi lencanaku', hi:'मेरा बैज संग्रह', de:'Meine Abzeichen', fr:'Ma collection de badges', it:'I miei distintivi', es:'Mi colección de insignias', pt:'Minha coleção de selos', ru:'Моя коллекция значков', uk:'Моя колекція значків', ar:'مجموعة شاراتي', he:'אוסף התגים שלי', sw:'Mkusanyiko wa beji zangu'},
        count: {en:'{n} languages mastered', ja:'{n}言語をマスター', ko:'{n}개 언어 마스터', zh:'已掌握 {n} 种语言', yue:'搞掂咗 {n} 種語言', vi:'Đã thành thạo {n} ngôn ngữ', th:'เป็นเซียน {n} ภาษา', id:'{n} bahasa dikuasai', hi:'{n} भाषाएँ मास्टर', de:'{n} Sprachen gemeistert', fr:'{n} langues maîtrisées', it:'{n} lingue padroneggiate', es:'{n} idiomas dominados', pt:'{n} idiomas dominados', ru:'Освоено языков: {n}', uk:'Опановано мов: {n}', ar:'أتقنت {n} لغة', he:'שליטה ב־{n} שפות', sw:'Umemudu lugha {n}'},
        // Plural variants: pn() picks key_<Intl plural category> when the UI has one.
        count_one: {hi:'{n} भाषा मास्टर', en:'{n} language mastered', de:'{n} Sprache gemeistert', fr:'{n} langue maîtrisée', es:'{n} idioma dominado', pt:'{n} idioma dominado', it:'{n} lingua padroneggiata', ar:'أتقنت لغة واحدة', he:'שליטה בשפה אחת'},
        count_two: {ar:'أتقنت لغتين', he:'שליטה בשתי שפות'},
        count_few: {ar:'أتقنت {n} لغات'},
        shareText_one: {hi:'मैंने LangMap के भाषा मास्टर में 1 भाषा मास्टर की! 🏅', en:'I mastered 1 language in LangMap’s Language Master! 🏅', de:'Ich habe im LangMap-Sprachmeister 1 Sprache gemeistert! 🏅', fr:'J’ai maîtrisé 1 langue dans Maître des langues de LangMap ! 🏅', es:'¡Dominé 1 idioma en Maestro de idiomas de LangMap! 🏅', pt:'Dominei 1 idioma no Mestre de idiomas do LangMap! 🏅', it:'Ho padroneggiato 1 lingua in Maestro di lingue di LangMap! 🏅', ru:'Я освоил(а) {n} язык в «Мастере языка» LangMap! 🏅', uk:'Я опанував(ла) {n} мову у «Майстрі мови» LangMap! 🏅', ar:'أتقنت لغة واحدة في لعبة سيّد اللغة على LangMap! 🏅', he:'שלטתי בשפה אחת באלוף השפה של LangMap! 🏅'},
        shareText_two: {ar:'أتقنت لغتين في لعبة سيّد اللغة على LangMap! 🏅', he:'שלטתי בשתי שפות באלוף השפה של LangMap! 🏅'},
        shareText_few: {ru:'Я освоил(а) {n} языка в «Мастере языка» LangMap! 🏅', uk:'Я опанував(ла) {n} мови у «Майстрі мови» LangMap! 🏅', ar:'أتقنت {n} لغات في لعبة سيّد اللغة على LangMap! 🏅'},
        shareText_other: {ru:'Я освоил(а) {n} языка в «Мастере языка» LangMap! 🏅', uk:'Я опанував(ла) {n} мови у «Майстрі мови» LangMap! 🏅'},
        mapOn_one: {hi:'आपकी मास्टर की गई भाषा दिख रही है', sw:'Inaonyesha lugha uliyoimudu', en:'Showing your mastered language', de:'Deine gemeisterte Sprache', fr:'Votre langue maîtrisée', es:'Mostrando tu idioma dominado', pt:'Mostrando seu idioma dominado', it:'La tua lingua padroneggiata', he:'מוצגת השפה שבה שלטת'},
        shareImg: {en:'Share as image', ja:'画像でシェア', ko:'이미지로 공유', zh:'以图片分享', yue:'用圖片分享', vi:'Chia sẻ dạng ảnh', th:'แชร์เป็นรูปภาพ', id:'Bagikan sebagai gambar', hi:'छवि के रूप में साझा करें', de:'Als Bild teilen', fr:'Partager en image', it:'Condividi come immagine', es:'Compartir como imagen', pt:'Compartilhar como imagem', ru:'Поделиться картинкой', uk:'Поділитися зображенням', ar:'شارك كصورة', he:'שיתוף כתמונה', sw:'Shiriki kama picha'},
        save: {en:'Download image', ja:'画像を保存', ko:'이미지 저장', zh:'保存图片', yue:'儲存圖片', vi:'Tải ảnh', th:'บันทึกรูปภาพ', id:'Unduh gambar', hi:'छवि डाउनलोड करें', de:'Bild speichern', fr:'Télécharger l’image', it:'Scarica immagine', es:'Descargar imagen', pt:'Baixar imagem', ru:'Скачать картинку', uk:'Завантажити зображення', ar:'تنزيل الصورة', he:'הורדת תמונה', sw:'Pakua picha'},
        shareText: {en:'I mastered {n} languages in LangMap’s Language Master! 🏅', ja:'LangMapの言語マスターで{n}言語をマスターしました！🏅', ko:'LangMap 언어 마스터에서 {n}개 언어를 마스터했어요! 🏅', zh:'我在 LangMap 的语言大师里掌握了 {n} 种语言！🏅', yue:'我喺 LangMap 語言大師搞掂咗 {n} 種語言！🏅', vi:'Mình đã thành thạo {n} ngôn ngữ trong Language Master của LangMap! 🏅', th:'ฉันเป็นเซียน {n} ภาษาในเกมเซียนภาษาของ LangMap! 🏅', id:'Aku menguasai {n} bahasa di Master Bahasa LangMap! 🏅', hi:'मैंने LangMap के भाषा मास्टर में {n} भाषाएँ मास्टर कीं! 🏅', de:'Ich habe im LangMap-Sprachmeister {n} Sprachen gemeistert! 🏅', fr:'J’ai maîtrisé {n} langues dans Maître des langues de LangMap ! 🏅', it:'Ho padroneggiato {n} lingue in Maestro di lingue di LangMap! 🏅', es:'¡Dominé {n} idiomas en Maestro de idiomas de LangMap! 🏅', pt:'Dominei {n} idiomas no Mestre de idiomas do LangMap! 🏅', ru:'Я освоил(а) {n} языков в «Мастере языка» LangMap! 🏅', uk:'Я опанував(ла) {n} мов у «Майстрі мови» LangMap! 🏅', ar:'أتقنت {n} لغة في لعبة سيّد اللغة على LangMap! 🏅', he:'שלטתי ב-{n} שפות באלוף השפה של LangMap! 🏅', sw:'Nimekuwa bingwa wa lugha {n} kwenye Bingwa wa Lugha wa LangMap! 🏅'},
        other: {en:'Other', ja:'その他', ko:'기타', zh:'其他', yue:'其他', vi:'Khác', th:'อื่น ๆ', id:'Lainnya', hi:'अन्य', de:'Sonstige', fr:'Autres', it:'Altro', es:'Otros', pt:'Outros', ru:'Другие', uk:'Інші', ar:'أخرى', he:'אחר', sw:'Nyingine'},
        search: {en:'Search a language…', ja:'言語を検索…', ko:'언어 검색…', zh:'搜索语言…', yue:'搜尋語言…', vi:'Tìm ngôn ngữ…', th:'ค้นหาภาษา…', id:'Cari bahasa…', hi:'भाषा खोजें…', de:'Sprache suchen…', fr:'Rechercher une langue…', it:'Cerca una lingua…', es:'Buscar un idioma…', pt:'Buscar um idioma…', ru:'Найти язык…', uk:'Знайти мову…', ar:'ابحث عن لغة…', he:'חיפוש שפה…', sw:'Tafuta lugha…'},
        badges: {en:'Your badges', ja:'獲得したバッジ', ko:'획득한 배지', zh:'已获得的徽章', yue:'攞到嘅徽章', vi:'Huy hiệu của bạn', th:'เหรียญตราของคุณ', id:'Lencanamu', hi:'आपके बैज', de:'Deine Abzeichen', fr:'Vos badges', it:'I tuoi distintivi', es:'Tus insignias', pt:'Seus selos', ru:'Ваши значки', uk:'Ваші значки', ar:'شاراتك', he:'התגים שלך', sw:'Beji zako'},
        none: {en:'No badges yet — master a language to earn one.', ja:'まだバッジはありません。言語をマスターして手に入れよう。', ko:'아직 배지가 없습니다. 언어를 마스터해 보세요.', zh:'还没有徽章——掌握一种语言来获得吧。', yue:'仲未有徽章，搞掂一種語言就有。', vi:'Chưa có huy hiệu — hãy thành thạo một ngôn ngữ.', th:'ยังไม่มีเหรียญตรา ลองเป็นเซียนสักภาษาดูสิ', id:'Belum ada lencana — kuasai satu bahasa untuk mendapatkannya.', hi:'अभी कोई बैज नहीं — कोई भाषा मास्टर करें।', de:'Noch keine Abzeichen – meistere eine Sprache.', fr:'Pas encore de badge — maîtrisez une langue pour en gagner un.', it:'Nessun distintivo — padroneggia una lingua per ottenerne uno.', es:'Aún no tienes insignias: domina un idioma para ganar una.', pt:'Ainda sem selos — domine um idioma para ganhar um.', ru:'Значков пока нет — освойте язык, чтобы получить.', uk:'Значків поки немає — опануйте мову, щоб отримати.', ar:'لا شارات بعد — أتقن لغة لتنال واحدة.', he:'עדיין אין תגים — שלטו בשפה כדי לקבל.', sw:'Bado huna beji — kuwa bingwa wa lugha upate moja.'},
        family: {en:'Family', ja:'語族', ko:'어족', zh:'语系', yue:'語系', vi:'Ngữ hệ', th:'ตระกูลภาษา', id:'Rumpun', hi:'भाषा-परिवार', de:'Sprachfamilie', fr:'Famille', it:'Famiglia', es:'Familia', pt:'Família', ru:'Семья', uk:'Родина', ar:'العائلة', he:'משפחה', sw:'Familia'},
        speakers: {en:'Speakers', ja:'話者数', ko:'화자 수', zh:'使用人数', yue:'使用人數', vi:'Số người nói', th:'จำนวนผู้พูด', id:'Penutur', hi:'वक्ता', de:'Sprecher', fr:'Locuteurs', it:'Parlanti', es:'Hablantes', pt:'Falantes', ru:'Носители', uk:'Мовці', ar:'المتحدثون', he:'דוברים', sw:'Wazungumzaji'},
        rule: {en:'To master it: 9 of 10 correct', ja:'マスター条件：10問中9問以上の正解', ko:'마스터 조건: 10문제 중 9문제 이상 정답', zh:'成为大师的条件：10题答对9题以上', yue:'大師條件：10題答啱9題或以上', vi:'Điều kiện: đúng ít nhất 9/10 câu', th:'เงื่อนไข: ตอบถูกอย่างน้อย 9 จาก 10 ข้อ', id:'Syarat: benar minimal 9 dari 10', hi:'शर्त: 10 में से कम से कम 9 सही', de:'Bedingung: mindestens 9 von 10 richtig', fr:'Condition : au moins 9 bonnes réponses sur 10', it:'Condizione: almeno 9 risposte giuste su 10', es:'Condición: al menos 9 aciertos de 10', pt:'Condição: pelo menos 9 de 10 certas', ru:'Условие: не меньше 9 верных из 10', uk:'Умова: щонайменше 9 правильних з 10', ar:'الشرط: 9 إجابات صحيحة على الأقل من 10', he:'התנאי: לפחות 9 תשובות נכונות מתוך 10', sw:'Sharti: angalau 9 sahihi kati ya 10'},
        keys: {en:'Keys: 1–4 to answer · Space or Enter for next', ja:'キー操作：1〜4で回答・スペース／エンターで次へ', ko:'키보드: 1~4로 답하기 · 스페이스/엔터로 다음', zh:'键盘：1–4 作答 · 空格或回车下一题', yue:'鍵盤：1–4 答題 · 空白鍵或Enter下一題', vi:'Phím: 1–4 để trả lời · Space để tiếp', th:'คีย์: 1–4 ตอบ · Space ไปต่อ', id:'Tombol: 1–4 untuk menjawab · Spasi untuk lanjut', hi:'कुंजियाँ: 1–4 उत्तर · Space अगला', de:'Tasten: 1–4 antworten · Leertaste weiter', fr:'Touches : 1–4 pour répondre · Espace pour continuer', it:'Tasti: 1–4 per rispondere · Spazio per avanti', es:'Teclas: 1–4 para responder · Espacio para seguir', pt:'Teclas: 1–4 para responder · Espaço para avançar', ru:'Клавиши: 1–4 — ответ · Пробел — далее', uk:'Клавіші: 1–4 — відповідь · Пробіл — далі', ar:'المفاتيح: 1–4 للإجابة · المسافة للتالي', he:'מקשים: 1–4 לתשובה · רווח להמשך', sw:'Vitufe: 1–4 kujibu · Space kuendelea'},
        dialectNote: {en:'Dialect mode: the choices are the same word in neighbouring dialects — tell them apart by how they are written. If another dialect writes it the same way, that choice is correct too.', ja:'方言モード：選択肢は同じ単語の周辺の方言形です。書き方の違いで見分けてください。ほかの方言と同じ書き方なら、それも正解です。', ko:'방언 모드: 선택지는 같은 단어의 주변 방언형입니다. 철자와 발음 차이로 구별하세요. 다른 방언과 형태가 똑같으면 그것도 정답입니다.', zh:'方言模式：选项是同一个词在周边方言中的说法，请靠字形和读音分辨。若与其他方言完全相同，也算正确。', yue:'方言模式：選項係同一個詞喺附近方言嘅講法，要靠字同讀音分。如果同其他方言一模一樣，都算啱。', vi:'Chế độ phương ngữ: các lựa chọn là cùng một từ ở các phương ngữ lân cận — phân biệt bằng chữ viết và cách đọc. Nếu phương ngữ khác nói y hệt thì cũng đúng.', th:'โหมดภาษาถิ่น: ตัวเลือกคือคำเดียวกันในภาษาถิ่นใกล้เคียง แยกด้วยตัวสะกดและเสียงอ่าน ถ้าภาษาถิ่นอื่นพูดเหมือนกันทุกอย่างก็ถือว่าถูก', id:'Mode dialek: pilihan adalah kata yang sama dalam dialek-dialek tetangga — bedakan dari ejaan dan pengucapan. Jika dialek lain persis sama, itu juga benar.', hi:'बोली मोड: विकल्प पड़ोसी बोलियों में वही शब्द हैं — वर्तनी और उच्चारण से पहचानें। किसी दूसरी बोली में बिल्कुल वही रूप हो तो वह भी सही है।', de:'Dialektmodus: Die Antworten sind dasselbe Wort in benachbarten Dialekten – unterscheide sie an Schreibung und Aussprache. Sagt ein anderer Dialekt es genauso, zählt das auch.', fr:'Mode dialecte : les choix sont le même mot dans des dialectes voisins — distinguez-les par l’orthographe et la prononciation. Si un autre dialecte le dit exactement pareil, c’est juste aussi.', it:'Modalità dialetto: le scelte sono la stessa parola in dialetti vicini — distinguile da grafia e pronuncia. Se un altro dialetto la dice uguale, vale anche quella.', es:'Modo dialecto: las opciones son la misma palabra en dialectos vecinos; distíngelas por la escritura y la pronunciación. Si otro dialecto la dice igual, también vale.', pt:'Modo dialeto: as opções são a mesma palavra em dialetos vizinhos — distinga pela grafia e pronúncia. Se outro dialeto diz igualzinho, também vale.', ru:'Режим диалектов: варианты — то же слово в соседних диалектах; различайте по написанию и произношению. Если другой диалект говорит точно так же, это тоже верно.', uk:'Режим діалектів: варіанти — те саме слово в сусідніх діалектах; розрізняйте за написанням і вимовою. Якщо інший діалект каже так само, це теж правильно.', ar:'وضع اللهجات: الخيارات هي الكلمة نفسها في لهجات مجاورة — ميّز بينها بالكتابة والنطق. إذا قالتها لهجة أخرى بالشكل نفسه تمامًا فهي صحيحة أيضًا.', he:'מצב ניבים: האפשרויות הן אותה מילה בניבים שכנים — הבחינו לפי כתיב והגייה. אם ניב אחר אומר בדיוק אותו דבר, גם זה נכון.', sw:'Hali ya lahaja: chaguo ni neno lilelile katika lahaja jirani — zitofautishe kwa tahajia na matamshi. Lahaja nyingine ikilisema vivyo hivyo, hilo pia ni sahihi.'},
        mapMode: {en:'Show my mastered languages on the map', ja:'マスターした言語を地図に表示', ko:'마스터한 언어를 지도에 표시', zh:'在地图上显示已掌握的语言', yue:'喺地圖顯示搞掂咗嘅語言', vi:'Hiện các ngôn ngữ đã thành thạo trên bản đồ', th:'แสดงภาษาที่เป็นเซียนบนแผนที่', id:'Tampilkan bahasa yang dikuasai di peta', hi:'मास्टर की गई भाषाएँ मानचित्र पर दिखाएँ', de:'Gemeisterte Sprachen auf der Karte zeigen', fr:'Afficher mes langues maîtrisées sur la carte', it:'Mostra le lingue padroneggiate sulla mappa', es:'Ver mis idiomas dominados en el mapa', pt:'Ver meus idiomas dominados no mapa', ru:'Показать освоенные языки на карте', uk:'Показати опановані мови на мапі', ar:'اعرض لغاتي المتقنة على الخريطة', he:'הצגת השפות שבהן שלטת על המפה', sw:'Onyesha lugha nilizozimudu kwenye ramani'},
        mapOn: {en:'Showing your {n} mastered languages', ja:'マスターした{n}言語を表示中', ko:'마스터한 {n}개 언어 표시 중', zh:'正在显示你掌握的 {n} 种语言', yue:'顯示緊你搞掂嘅 {n} 種語言', vi:'Đang hiện {n} ngôn ngữ đã thành thạo', th:'กำลังแสดง {n} ภาษาที่เป็นเซียน', id:'Menampilkan {n} bahasa yang dikuasai', hi:'आपकी {n} मास्टर भाषाएँ दिख रही हैं', de:'Deine {n} gemeisterten Sprachen', fr:'Vos {n} langues maîtrisées', it:'Le tue {n} lingue padroneggiate', es:'Mostrando tus {n} idiomas dominados', pt:'Mostrando seus {n} idiomas dominados', ru:'Показаны ваши освоенные языки: {n}', uk:'Показано ваші опановані мови: {n}', ar:'عرض لغاتك المتقنة ({n})', he:'מוצגות {n} השפות שבהן שלטת', sw:'Inaonyesha lugha {n} ulizozimudu'},
        exit: {en:'Show all', ja:'すべて表示', ko:'모두 표시', zh:'全部显示', yue:'全部顯示', vi:'Hiện tất cả', th:'แสดงทั้งหมด', id:'Tampilkan semua', hi:'सभी दिखाएँ', de:'Alle zeigen', fr:'Tout afficher', it:'Mostra tutto', es:'Ver todos', pt:'Ver todos', ru:'Показать все', uk:'Показати всі', ar:'عرض الكل', he:'הצג הכול', sw:'Onyesha zote'},
        ruleShort: {en:'9/10 to master', ja:'9/10でマスター', ko:'9/10이면 마스터', zh:'9/10即为大师', yue:'9/10就係大師', vi:'9/10 là thành thạo', th:'9/10 เป็นเซียน', id:'9/10 untuk menguasai', hi:'9/10 पर मास्टर', de:'9/10 zum Meistern', fr:'9/10 pour maîtriser', it:'9/10 per padroneggiare', es:'9/10 para dominar', pt:'9/10 para dominar', ru:'9/10 — мастер', uk:'9/10 — майстер', ar:'9/10 للإتقان', he:'9/10 לשליטה', sw:'9/10 kuwa bingwa'},
        left: {en:'Mistakes left: {n}', ja:'あと{n}問ミスできます', ko:'남은 실수 가능 횟수: {n}', zh:'还可以错{n}题', yue:'仲可以錯{n}題', vi:'Còn được sai {n} câu', th:'ผิดได้อีก {n} ข้อ', id:'Sisa kesalahan: {n}', hi:'बची गलतियाँ: {n}', de:'Noch {n} Fehler erlaubt', fr:'Erreurs restantes : {n}', it:'Errori rimasti: {n}', es:'Errores restantes: {n}', pt:'Erros restantes: {n}', ru:'Можно ошибиться ещё: {n}', uk:'Можна помилитися ще: {n}', ar:'الأخطاء المتبقية: {n}', he:'טעויות שנותרו: {n}', sw:'Makosa yaliyobaki: {n}'},
        out: {en:'Too many mistakes for the badge this time — you can still finish.', ja:'今回はバッジ獲得ならず。最後まで挑戦できます。', ko:'이번에는 배지를 받을 수 없어요. 끝까지 풀 수는 있어요.', zh:'这次拿不到徽章了，但可以答完。', yue:'今次攞唔到徽章，但可以答埋。', vi:'Lần này không đạt huy hiệu — bạn vẫn có thể làm tiếp.', th:'รอบนี้ไม่ได้เหรียญแล้ว แต่ยังเล่นต่อได้', id:'Kali ini lencana lepas — kamu masih bisa menyelesaikan.', hi:'इस बार बैज नहीं मिलेगा — फिर भी पूरा कर सकते हैं।', de:'Diesmal kein Abzeichen – du kannst trotzdem weiterspielen.', fr:'Pas de badge cette fois — vous pouvez finir quand même.', it:'Niente distintivo stavolta — puoi comunque finire.', es:'Esta vez no hay insignia, pero puedes terminar.', pt:'Desta vez sem selo — mas pode terminar.', ru:'В этот раз без значка — но можно доиграть.', uk:'Цього разу без значка — але можна дограти.', ar:'لا شارة هذه المرة — يمكنك الإكمال مع ذلك.', he:'הפעם בלי תג — אפשר להמשיך עד הסוף.', sw:'Mara hii hakuna beji — bado unaweza kumaliza.'},
        quit: {en:'Quit', ja:'やめる', ko:'그만하기', zh:'退出', yue:'唔玩', vi:'Dừng', th:'เลิก', id:'Berhenti', hi:'छोड़ें', de:'Abbrechen', fr:'Abandonner', it:'Esci', es:'Salir', pt:'Sair', ru:'Выйти', uk:'Вийти', ar:'إنهاء', he:'יציאה', sw:'Acha'},
        quitask: {en:'Quit this test? Your answers so far will not count.', ja:'この挑戦をやめますか？ここまでの回答は記録されません。', ko:'이 도전을 그만할까요? 지금까지의 답은 기록되지 않습니다.', zh:'要退出吗？目前的作答不会记录。', yue:'唔玩住？到而家嘅答案唔會記錄。', vi:'Dừng bài này? Câu trả lời sẽ không được tính.', th:'เลิกทำแบบทดสอบนี้? คำตอบที่ผ่านมาจะไม่ถูกนับ', id:'Berhenti? Jawabanmu tidak akan dihitung.', hi:'यह टेस्ट छोड़ें? अब तक के उत्तर नहीं गिने जाएँगे।', de:'Test abbrechen? Deine Antworten zählen dann nicht.', fr:'Abandonner ? Vos réponses ne compteront pas.', it:'Uscire? Le risposte date non conteranno.', es:'¿Salir? Tus respuestas no contarán.', pt:'Sair? Suas respostas não vão contar.', ru:'Выйти? Ответы не засчитаются.', uk:'Вийти? Відповіді не зарахуються.', ar:'إنهاء الاختبار؟ لن تُحتسب إجاباتك.', he:'לצאת? התשובות עד כה לא ייספרו.', sw:'Acha jaribio? Majibu yako hayatahesabiwa.'},
        uiSame: {en:'This is your interface language, so it would be too easy. Switch the interface to another language to take this test.', ja:'表示言語と同じ言語なので簡単すぎます。挑戦するには表示言語をほかの言語に切り替えてください。', ko:'표시 언어와 같은 언어라 너무 쉽습니다. 도전하려면 표시 언어를 다른 언어로 바꿔 주세요.', zh:'这是你的界面语言，太简单了。请把界面切换成其他语言再挑战。', yue:'呢個係你嘅介面語言，太易喇。轉第二種介面語言再挑戰啦。', vi:'Đây là ngôn ngữ giao diện của bạn nên quá dễ. Hãy đổi giao diện sang ngôn ngữ khác để làm bài.', th:'นี่คือภาษาที่ใช้แสดงผลอยู่ จึงง่ายเกินไป เปลี่ยนภาษาที่แสดงผลก่อนจึงจะทำได้', id:'Ini bahasa antarmukamu, jadi terlalu mudah. Ganti bahasa antarmuka untuk mengikuti tes ini.', hi:'यह आपकी इंटरफ़ेस भाषा है, इसलिए बहुत आसान होगा। यह टेस्ट देने के लिए इंटरफ़ेस भाषा बदलें।', de:'Das ist deine Oberflächensprache – zu leicht. Stelle die Oberfläche auf eine andere Sprache um.', fr:'C’est votre langue d’interface : trop facile. Changez la langue de l’interface pour passer ce test.', it:'È la lingua dell’interfaccia: troppo facile. Cambia lingua dell’interfaccia per fare il test.', es:'Es el idioma de la interfaz, así que sería demasiado fácil. Cambia el idioma de la interfaz para hacer esta prueba.', pt:'É o idioma da interface, então seria fácil demais. Troque o idioma da interface para fazer este teste.', ru:'Это язык интерфейса — слишком легко. Переключите интерфейс на другой язык.', uk:'Це мова інтерфейсу — надто легко. Перемкніть інтерфейс на іншу мову.', ar:'هذه لغة الواجهة، فسيكون الأمر سهلًا جدًا. غيّر لغة الواجهة لخوض هذا الاختبار.', he:'זו שפת הממשק שלך, ולכן זה קל מדי. החליפו את שפת הממשק כדי להיבחן.', sw:'Hii ni lugha ya kiolesura chako, kwa hiyo ni rahisi mno. Badilisha lugha ya kiolesura ili ufanye jaribio hili.'},
        uiTag: {en:'interface language', ja:'表示言語', ko:'표시 언어', zh:'界面语言', yue:'介面語言', vi:'ngôn ngữ giao diện', th:'ภาษาที่แสดง', id:'bahasa antarmuka', hi:'इंटरफ़ेस भाषा', de:'Oberflächensprache', fr:'langue d’interface', it:'lingua dell’interfaccia', es:'idioma de la interfaz', pt:'idioma da interface', ru:'язык интерфейса', uk:'мова інтерфейсу', ar:'لغة الواجهة', he:'שפת הממשק', sw:'lugha ya kiolesura'},
        already: {en:'Already mastered on {date} ({score}/10). Play again any time.', ja:'{date}にマスター済み（{score}/10）。何度でも挑戦できます。', ko:'{date}에 마스터함 ({score}/10). 언제든 다시 도전할 수 있어요.', zh:'已于{date}掌握（{score}/10），可以随时再挑战。', yue:'{date}已經搞掂（{score}/10），幾時都可以再玩。', vi:'Đã thành thạo ngày {date} ({score}/10). Có thể chơi lại bất cứ lúc nào.', th:'เป็นเซียนแล้วเมื่อ {date} ({score}/10) เล่นซ้ำได้ตลอด', id:'Sudah dikuasai pada {date} ({score}/10). Main lagi kapan saja.', hi:'{date} को मास्टर किया ({score}/10)। कभी भी फिर खेलें।', de:'Bereits gemeistert am {date} ({score}/10). Jederzeit nochmal spielbar.', fr:'Déjà maîtrisée le {date} ({score}/10). Rejouez quand vous voulez.', it:'Già padroneggiata il {date} ({score}/10). Rigioca quando vuoi.', es:'Ya dominado el {date} ({score}/10). Juega otra vez cuando quieras.', pt:'Já dominado em {date} ({score}/10). Jogue de novo quando quiser.', ru:'Уже освоен {date} ({score}/10). Можно сыграть снова.', uk:'Уже опановано {date} ({score}/10). Можна зіграти знову.', ar:'أُتقنت بتاريخ {date} ({score}/10). العب مجددًا متى شئت.', he:'השגת שליטה ב-{date} ({score}/10). אפשר לשחק שוב מתי שרוצים.', sw:'Uliimudu tarehe {date} ({score}/10). Cheza tena wakati wowote.'},
        start: {en:'Start — 10 questions', ja:'スタート（10問）', ko:'시작 (10문제)', zh:'开始（10题）', yue:'開始（10題）', vi:'Bắt đầu — 10 câu', th:'เริ่ม — 10 ข้อ', id:'Mulai — 10 soal', hi:'शुरू करें — 10 प्रश्न', de:'Start – 10 Fragen', fr:'Commencer — 10 questions', it:'Inizia — 10 domande', es:'Empezar — 10 preguntas', pt:'Começar — 10 perguntas', ru:'Начать — 10 вопросов', uk:'Почати — 10 питань', ar:'ابدأ — 10 أسئلة', he:'התחלה — 10 שאלות', sw:'Anza — maswali 10'},
        back: {en:'Choose another language', ja:'ほかの言語を選ぶ', ko:'다른 언어 선택', zh:'选择其他语言', yue:'揀第二種語言', vi:'Chọn ngôn ngữ khác', th:'เลือกภาษาอื่น', id:'Pilih bahasa lain', hi:'दूसरी भाषा चुनें', de:'Andere Sprache wählen', fr:'Choisir une autre langue', it:'Scegli un’altra lingua', es:'Elegir otro idioma', pt:'Escolher outro idioma', ru:'Выбрать другой язык', uk:'Обрати іншу мову', ar:'اختر لغة أخرى', he:'בחירת שפה אחרת', sw:'Chagua lugha nyingine'},
        q: {en:'What is “{word}” in {lang}?', ja:'{lang}で「{word}」は？', ko:'{lang}로 「{word}」은(는)?', zh:'{lang}的「{word}」是哪个？', yue:'{lang}嘅「{word}」係邊個？', vi:'“{word}” trong {lang} là gì?', th:'“{word}” ใน{lang}คือคำไหน?', id:'Apa “{word}” dalam {lang}?', hi:'{lang} में “{word}” क्या है?', de:'Was heißt „{word}“ auf {lang}?', fr:'Comment dit-on « {word} » en {lang} ?', it:'Come si dice “{word}” in {lang}?', es:'¿Cómo se dice «{word}» en {lang}?', pt:'Como se diz “{word}” em {lang}?', ru:'Как будет «{word}» на языке {lang}?', uk:'Як буде «{word}» мовою {lang}?', ar:'ما «{word}» في {lang}؟', he:'מה זה „{word}” ב{lang}?', sw:'“{word}” kwa {lang} ni nini?'},
        correct: {en:'Correct!', ja:'正解！', ko:'정답!', zh:'答对了！', yue:'啱！', vi:'Chính xác!', th:'ถูกต้อง!', id:'Benar!', hi:'सही!', de:'Richtig!', fr:'Correct !', it:'Esatto!', es:'¡Correcto!', pt:'Certo!', ru:'Верно!', uk:'Правильно!', ar:'صحيح!', he:'נכון!', sw:'Sahihi!'},
        wrong: {en:'Not quite', ja:'惜しい！', ko:'아쉽네요', zh:'不对', yue:'唔啱', vi:'Chưa đúng', th:'ยังไม่ใช่', id:'Belum tepat', hi:'सही नहीं', de:'Leider nein', fr:'Raté', it:'Sbagliato', es:'Casi', pt:'Quase', ru:'Не совсем', uk:'Не зовсім', ar:'ليس تمامًا', he:'לא בדיוק', sw:'Si sahihi'},
        next: {en:'Next', ja:'次へ', ko:'다음', zh:'下一题', yue:'下一題', vi:'Tiếp', th:'ถัดไป', id:'Berikutnya', hi:'अगला', de:'Weiter', fr:'Suivant', it:'Avanti', es:'Siguiente', pt:'Próxima', ru:'Далее', uk:'Далі', ar:'التالي', he:'הבא', sw:'Inayofuata'},
        see: {en:'See result', ja:'結果を見る', ko:'결과 보기', zh:'查看结果', yue:'睇結果', vi:'Xem kết quả', th:'ดูผล', id:'Lihat hasil', hi:'परिणाम देखें', de:'Ergebnis', fr:'Voir le résultat', it:'Vedi risultato', es:'Ver resultado', pt:'Ver resultado', ru:'Результат', uk:'Результат', ar:'عرض النتيجة', he:'לתוצאה', sw:'Tazama matokeo'},
        passed: {en:'You mastered {lang}!', ja:'{lang}マスター！', ko:'{lang} 마스터!', zh:'你掌握了{lang}！', yue:'你搞掂咗{lang}！', vi:'Bạn đã thành thạo {lang}!', th:'คุณเป็นเซียน{lang}แล้ว!', id:'Kamu menguasai {lang}!', hi:'आपने {lang} मास्टर कर ली!', de:'Du meisterst {lang}!', fr:'Vous maîtrisez : {lang} !', it:'Hai padroneggiato: {lang}!', es:'¡Dominas {lang}!', pt:'Você domina {lang}!', ru:'Вы освоили: {lang}!', uk:'Ви опанували: {lang}!', ar:'لقد أتقنت {lang}!', he:'שלטת ב{lang}!', sw:'Wewe ni bingwa wa {lang}!'},
        failed: {en:'{score}/10 — 9 needed to master. Try again!', ja:'{score}/10 正解。マスターまであと少し（9問以上）！', ko:'{score}/10 정답. 마스터까지 조금만 더 (9문제 이상)!', zh:'答对 {score}/10。需要9题才能成为大师，再试一次！', yue:'答啱 {score}/10。要9題先係大師，再試吓！', vi:'Đúng {score}/10 — cần 9 câu. Thử lại nhé!', th:'ตอบถูก {score}/10 ต้องได้ 9 ข้อ ลองอีกครั้ง!', id:'Benar {score}/10 — butuh 9. Coba lagi!', hi:'{score}/10 सही — मास्टर के लिए 9 चाहिए। फिर कोशिश करें!', de:'{score}/10 – 9 brauchst du. Nochmal!', fr:'{score}/10 — il en faut 9. Réessayez !', it:'{score}/10 — ne servono 9. Riprova!', es:'{score}/10: hacen falta 9. ¡Inténtalo otra vez!', pt:'{score}/10 — são precisos 9. Tente de novo!', ru:'{score}/10 — нужно 9. Попробуйте ещё раз!', uk:'{score}/10 — потрібно 9. Спробуйте ще!', ar:'{score}/10 — تحتاج إلى 9. حاول مجددًا!', he:'{score}/10 — צריך 9. נסו שוב!', sw:'{score}/10 — unahitaji 9. Jaribu tena!'},
        again: {en:'Try again', ja:'もう一度', ko:'다시 하기', zh:'再试一次', yue:'再試一次', vi:'Chơi lại', th:'เล่นอีกครั้ง', id:'Coba lagi', hi:'फिर से', de:'Nochmal', fr:'Rejouer', it:'Riprova', es:'Otra vez', pt:'De novo', ru:'Ещё раз', uk:'Ще раз', ar:'مرة أخرى', he:'שוב', sw:'Jaribu tena'},
        close: {en:'Close', ja:'閉じる', ko:'닫기', zh:'关闭', yue:'閂', vi:'Đóng', th:'ปิด', id:'Tutup', hi:'बंद करें', de:'Schließen', fr:'Fermer', it:'Chiudi', es:'Cerrar', pt:'Fechar', ru:'Закрыть', uk:'Закрити', ar:'إغلاق', he:'סגירה', sw:'Funga'},
        short: {en:'Not enough words for this language yet — try another.', ja:'この言語はまだ単語が足りません。ほかの言語を選んでください。', ko:'이 언어는 아직 단어가 부족합니다. 다른 언어를 골라 주세요.', zh:'这种语言的单词还不够，请换一种。', yue:'呢種語言啲詞仲未夠，揀過第二種啦。', vi:'Ngôn ngữ này chưa đủ từ — hãy chọn ngôn ngữ khác.', th:'ภาษานี้ยังมีคำไม่พอ ลองเลือกภาษาอื่น', id:'Kata untuk bahasa ini belum cukup — coba yang lain.', hi:'इस भाषा के शब्द अभी पर्याप्त नहीं — दूसरी चुनें।', de:'Für diese Sprache gibt es noch zu wenige Wörter.', fr:'Pas encore assez de mots pour cette langue.', it:'Parole insufficienti per questa lingua.', es:'Aún no hay suficientes palabras de este idioma.', pt:'Ainda não há palavras suficientes deste idioma.', ru:'Для этого языка пока мало слов.', uk:'Для цієї мови поки замало слів.', ar:'لا توجد كلمات كافية لهذه اللغة بعد.', he:'אין עדיין מספיק מילים לשפה זו.', sw:'Maneno ya lugha hii bado hayatoshi.'},
        mastered: {en:'Mastered', ja:'マスター済み', ko:'마스터함', zh:'已掌握', yue:'搞掂咗', vi:'Đã thành thạo', th:'เป็นเซียนแล้ว', id:'Dikuasai', hi:'मास्टर', de:'Gemeistert', fr:'Maîtrisée', it:'Padroneggiata', es:'Dominado', pt:'Dominado', ru:'Освоен', uk:'Опановано', ar:'مُتقنة', he:'בשליטה', sw:'Umeimudu'},
        master: {en:'MASTER', ja:'マスター', ko:'마스터', zh:'大师', yue:'大師', vi:'BẬC THẦY', th:'เซียน', id:'MASTER', hi:'मास्टर', de:'MEISTER', fr:'MAÎTRE', it:'MAESTRO', es:'MAESTRO', pt:'MESTRE', ru:'МАСТЕР', uk:'МАЙСТЕР', ar:'متقن', he:'אלוף', sw:'BINGWA'},
        loading: {en:'Loading…', ja:'読み込み中…', ko:'불러오는 중…', zh:'加载中…', yue:'載入緊…', vi:'Đang tải…', th:'กำลังโหลด…', id:'Memuat…', hi:'लोड हो रहा है…', de:'Lädt…', fr:'Chargement…', it:'Caricamento…', es:'Cargando…', pt:'Carregando…', ru:'Загрузка…', uk:'Завантаження…', ar:'جارٍ التحميل…', he:'טוען…', sw:'Inapakia…'}
    };

    // ---- data access -------------------------------------------------------
    function LD() { return (typeof LANG_DATA !== 'undefined' && LANG_DATA) ? LANG_DATA : (window.LANG_DATA || {}); }
    function EXC() { return (typeof EXCLUDED_CODES !== 'undefined' && EXCLUDED_CODES) ? EXCLUDED_CODES : new Set(); }
    function nameOf(code) {
        var r = LD()[code] || {};
        return window.__langNameFor ? window.__langNameFor(ui(), code, 'full', r.name) : (r.name || code);
    }
    function labelOf(con) {
        var u = ui(), base = u.split('_')[0];
        var src = (window.WORD_LABELS && window.WORD_LABELS[con]) || (window.WORDS && window.WORDS[con]) || null;
        var l = src && src.label;
        return (l && (l[u] || l[base] || l.en)) || con;
    }
    function cellsOf(code) {
        var w = (LD()[code] || {}).words || {}, out = [], seen = {};
        Object.keys(w).forEach(function (con) {
            if (SKIP[con]) return;
            var e = w[con], s, ipa;
            if (Array.isArray(e)) { s = e[0]; ipa = e[1]; } else if (e && typeof e === 'object') { s = e.form; ipa = e.ipa; }
            if (!s || s === '—' || seen[s]) return;
            seen[s] = 1;
            out.push({ con: con, s: s, ipa: ipa || '' });
        });
        return out;
    }
    // A row in the reader's own interface language (or one of its varieties)
    // would be a giveaway, so it cannot be taken while that UI is on.
    // Its dialects stay playable: dialect mode quizzes them against each other.
    function isUiLang(code) { return code === ui().split('_')[0]; }
    function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
    // ---- dialect mode ------------------------------------------------------
    // A dialect row quizzed against its own other words is too easy (they are
    // mostly the standard language's). So for a dialect the four choices are
    // the SAME concept in neighbouring dialects of the same language — the
    // reader has to tell them apart by spelling or pronunciation. A choice is
    // identified by spelling + IPA, so a neighbour that shares the target's
    // exact word is the same choice, and it is the correct one.
    function baseOf(code) {
        var r = LD()[code] || {}, m = r.meta || {};
        if (m.parentCode) return m.parentCode;
        var i = code.indexOf('_');
        return (i > 0 && LD()[code.slice(0, i)]) ? code.slice(0, i) : null;
    }
    // The language a variety belongs to: follow parentCode / code prefix up to
    // the top (es_pr -> es_mx -> es), so all its varieties count as neighbours.
    function rootOf(code) {
        var seen = {}, c = code, b;
        while ((b = baseOf(c)) && !seen[b]) { seen[b] = 1; c = b; }
        return c;
    }
    function siblingsOf(code) {
        if (!baseOf(code)) return [];
        var root = rootOf(code), d = LD(), me = d[code] || {}, out = [];
        Object.keys(d).forEach(function (k) {
            if (k === code || EXC().has(k)) return;
            if (k === root || rootOf(k) === root) out.push(k);
        });
        var dist = function (k) { var r = d[k]; return (typeof r.lat === 'number' && typeof me.lat === 'number') ? Math.hypot(r.lat - me.lat, r.lng - me.lng) : 999; };
        return out.sort(function (a, b) { return dist(a) - dist(b); }).slice(0, 16);
    }
    function cellOf(code, con) {
        var e = ((LD()[code] || {}).words || {})[con], s2, ipa;
        if (Array.isArray(e)) { s2 = e[0]; ipa = e[1]; } else if (e && typeof e === 'object') { s2 = e.form; ipa = e.ipa; }
        return (s2 && s2 !== '—') ? { s: s2, ipa: ipa || '' } : null;
    }
    function dialectQ(code, con, sibs) {
        var me = cellOf(code, con); if (!me) return null;
        // Choices must differ in SPELLING. Pronunciation-only differences (most
        // Spanish or English varieties, Sinitic tones on one character) proved
        // too fine to tell apart, so forms spelled alike count as one choice.
        var key = function (c) { return c.s; };
        var ans = { s: me.s, ipa: me.ipa, con: con, key: key(me), who: [code] }, opts = [ans], byKey = {};
        byKey[ans.key] = ans;
        sibs.forEach(function (k) {                  // nearest first
            var c = cellOf(k, con); if (!c) return;
            var o = byKey[key(c)];
            if (o) { o.who.push(k); return; }          // same word as an existing choice
            if (opts.length >= CHOICES) return;
            o = { s: c.s, ipa: c.ipa, con: con, key: key(c), who: [k] };
            byKey[o.key] = o; opts.push(o);
        });
        return opts.length >= CHOICES ? { con: con, options: shuffle(opts), answer: ans.key, dialect: true } : null;
    }
    function makeSet(code) {
        var cells = cellsOf(code), sibs = siblingsOf(code), qs = [], used = {};
        // Dialect mode is all-or-nothing: only when 10 concepts split into four
        // differently-spelled neighbour forms. Otherwise the whole set is
        // ordinary questions, never a confusing mix.
        if (sibs.length >= CHOICES - 1) {
            var dq = [];
            shuffle(cells).forEach(function (c) { if (dq.length < TOTAL) { var q = dialectQ(code, c.con, sibs); if (q) dq.push(q); } });
            if (dq.length >= TOTAL) return dq;
        }
        // Ordinary questions (the row's own words) for a non-dialect, or to top
        // up a dialect that has fewer than 10 concepts its neighbours split on.
        if (qs.length < TOTAL) {
            if (cells.length < MIN_CELLS) return qs.length >= TOTAL ? qs : null;
            shuffle(cells.filter(function (c) { return !used[c.con]; })).slice(0, TOTAL - qs.length).forEach(function (ans) {
                var others = shuffle(cells.filter(function (c) { return c.s !== ans.s; })).slice(0, CHOICES - 1)
                    .map(function (c) { return { s: c.s, ipa: c.ipa, con: c.con, key: c.s }; });
                var a = { s: ans.s, ipa: ans.ipa, con: ans.con, key: ans.s };
                qs.push({ con: ans.con, options: shuffle([a].concat(others)), answer: a.key });
            });
        }
        return shuffle(qs);
    }

    // ---- badges (this browser only) ---------------------------------------
    function loadBadges() { try { return JSON.parse(localStorage.getItem(STORE) || '{}') || {}; } catch (e) { return {}; } }
    function saveBadge(code, score) {
        var b = loadBadges(), prev = b[code];
        if (!prev || score > prev.score) b[code] = { score: score, date: new Date().toISOString().slice(0, 10) };
        try { localStorage.setItem(STORE, JSON.stringify(b)); } catch (e) {}
        var bt = document.getElementById('master-open'); if (bt) bt.title = pk(T.tag) + ' · 🏅 ' + Object.keys(b).length;
        try { window.dispatchEvent(new Event('lm-master-change')); } catch (e) {}   // map medals
        // Repaint the language panel's invitation card, if it is open for this language.
        try {
            var card = document.querySelector('.lm-master-try[data-master="' + (window.CSS ? CSS.escape(code) : code) + '"]');
            if (card && window.__lmMasterCard) card.outerHTML = window.__lmMasterCard(code);
            var pill = document.querySelector('.lm-master-pill[data-master="' + (window.CSS ? CSS.escape(code) : code) + '"]');
            if (pill && window.__lmMasterPill) pill.outerHTML = window.__lmMasterPill(code);
        } catch (e) {}
    }
    // A badge colour per language family, so a collection reads as a map of families.
    function hue(code) {
        var fam = branchOf(code) || code;
        var h = 0; for (var i = 0; i < fam.length; i++) h = (h * 31 + fam.charCodeAt(i)) % 360;
        return h;
    }
    function badgeSVG(code, size) {
        var h = hue(code), n = (LD()[code] || {}).native || nameOf(code);
        var label = n.length > 9 ? n.slice(0, 8) + '…' : n;
        return '<svg viewBox="0 0 100 100" width="' + size + '" height="' + size + '" role="img" aria-label="' + esc(nameOf(code)) + '">'
            + '<circle cx="50" cy="50" r="47" fill="hsl(' + h + ',55%,42%)"/>'
            + '<circle cx="50" cy="50" r="40" fill="none" stroke="hsl(' + h + ',70%,82%)" stroke-width="2" stroke-dasharray="3 3"/>'
            + '<g transform="translate(34 8) scale(1.6)">' + MEDAL_INNER + '</g>'
            + '<text x="50" y="56" text-anchor="middle" font-size="' + (label.length > 6 ? 13 : 17) + '" font-weight="700" fill="#fff" dir="auto">' + esc(label) + '</text>'
            + '<text x="50" y="73" text-anchor="middle" font-size="10" font-weight="800" letter-spacing="1.5" fill="hsl(' + h + ',80%,88%)">' + esc(pk(T.master)) + '</text>'
            + '</svg>';
    }
    // One medal everywhere (owner 2026-10-22): the same red-ribbon gold disc the
    // panel and map labels use, instead of the 🏅 emoji whose look varies by OS.
    var MEDAL_INNER = '<path fill="#d64545" d="M6 1h3l2 6H8zM11 1h3l-2 6H9z"/><circle cx="10" cy="12.5" r="5.6" fill="#f4c430" stroke="#c99a06" stroke-width="1.2"/><path fill="#fff6cf" d="M10 9.4l.9 1.9 2 .2-1.5 1.3.5 2-1.9-1.1-1.9 1.1.5-2-1.5-1.3 2-.2z"/>';
    function medal(px) { return '<svg viewBox="0 0 20 20" width="' + (px || 18) + '" height="' + (px || 18) + '" aria-hidden="true" style="vertical-align:-0.18em;flex:none">' + MEDAL_INNER + '</svg>'; }
    // The same medal on the share image's canvas (20-unit box at x,y, scaled k).
    function drawMedal(x, ox, oy, k) {
        x.save(); x.translate(ox, oy); x.scale(k, k);
        x.fillStyle = '#d64545'; x.fill(new Path2D('M6 1h3l2 6H8zM11 1h3l-2 6H9z'));
        x.beginPath(); x.arc(10, 12.5, 5.6, 0, Math.PI * 2); x.fillStyle = '#f4c430'; x.fill(); x.lineWidth = 1.2; x.strokeStyle = '#c99a06'; x.stroke();
        x.fillStyle = '#fff6cf'; x.fill(new Path2D('M10 9.4l.9 1.9 2 .2-1.5 1.3.5 2-1.9-1.1-1.9 1.1.5-2-1.5-1.3 2-.2z'));
        x.restore();
    }
    function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }


    // ---- grouping: related badges sit together ----------------------------
    // By language family, then by the family's inner branch, then by name —
    // so Spanish, Portuguese and Italian land next to each other.
    function famOf(code) { return String(((LD()[code] || {}).meta || {}).family || ''); }
    function famTop(code) { return famOf(code).split(/[(,/—]/)[0].trim(); }
    // Two family names the shared translation table lacks.
    var FAM_T = {
        'Indo-European': {en:'Indo-European', ja:'インド・ヨーロッパ語族', ko:'인도유럽어족', zh:'印欧语系', yue:'印歐語系', vi:'Ngữ hệ Ấn-Âu', th:'ตระกูลภาษาอินโด-ยูโรเปียน', id:'Rumpun Indo-Eropa', hi:'हिंद-यूरोपीय', de:'Indogermanisch', fr:'Indo-européen', it:'Indoeuropee', es:'Indoeuropeo', pt:'Indo-europeu', ru:'Индоевропейские', uk:'Індоєвропейські', ar:'الهندو-أوروبية', he:'הודו-אירופיות', sw:'Kihindi-Kiulaya'},
        'Uralic': {en:'Uralic', ja:'ウラル語族', ko:'우랄어족', zh:'乌拉尔语系', yue:'烏拉爾語系', vi:'Ngữ hệ Ural', th:'ตระกูลภาษายูราลิก', id:'Rumpun Ural', hi:'यूरालिक', de:'Uralisch', fr:'Ouralien', it:'Uraliche', es:'Urálico', pt:'Urálico', ru:'Уральские', uk:'Уральські', ar:'الأورالية', he:'אורליות', sw:'Kiurali'}
    };
    function famLabel(f) {
        if (!f) return pk(T.other);
        if (FAM_T[f]) return pk(FAM_T[f]);
        var mi = (typeof META_I18N !== 'undefined' && META_I18N) ? (META_I18N[ui()] || META_I18N[ui().split('_')[0]] || {}) : {};
        return mi[f] || f;
    }
    // meta.family names a branch for some rows (Romance, Slavic, Bantu) and
    // the whole family for others ("Indo-European (Slavic)"), so map branches
    // up to their family: one shelf section per family, branches adjacent in it.
    var FAMILY_OF = {
        'Indo-European': /^(Indo-European|Romance|Italic|Germanic|Slavic|Baltic|Celtic|Indo-Aryan|Iranian|Indo-Iranian|Hellenic|Greek|Albanian|Armenian|Anatolian|Tocharian|Nuristani)/i,
        'Sino-Tibetan': /^(Sino-Tibetan|Sinitic|Chinese|Mandarin|Tibeto-Burman|Tibetic|Lolo|Burmish|Karen|Qiangic|Kuki|Naga|Bodish)/i,
        'Niger-Congo': /^(Niger-Congo|Bantu|Benue|Volta|Kwa|Gur|Atlantic|Adamawa|Ubangi|Kru|Gbe|Yoruboid|Igboid|Edoid|Mande)/i,
        'Afro-Asiatic': /^(Afro-Asiatic|Afroasiatic|Semitic|Arabic|Cushitic|Berber|Chadic|Omotic|Egyptian)/i,
        'Austronesian': /^(Austronesian|Malayo|Polynesian|Oceanic|Philippine|Formosan|Micronesian)/i,
        'Uralic': /^(Uralic|Finnic|Ugric|Samoyed|Sami)/i,
        'Turkic': /^Turkic/i, 'Japonic': /^(Japonic|Japanese|Ryukyuan)/i, 'Koreanic': /^Korean/i,
        'Kra-Dai': /^(Kra-Dai|Tai|Tai-Kadai)/i, 'Austroasiatic': /^(Austroasiatic|Mon-Khmer|Vietic|Munda)/i,
        'Dravidian': /^Dravidian/i, 'Mongolic': /^Mongolic/i, 'Tungusic': /^Tungusic/i
    };
    function famMajor(code) {
        var f = famTop(code);
        for (var k in FAMILY_OF) if (FAMILY_OF[k].test(f)) return k;
        return f;
    }
    // The branch inside the family, read either way the row writes it.
    function branchOf(code) {
        var f = famOf(code), top = famTop(code);
        if (top === famMajor(code)) { var m = f.match(/\(([^,)]+)/); return m ? m[1].trim() : top; }
        return top;
    }
    function grouped(codes) {
        var g = {};
        codes.forEach(function (c) { var f = famMajor(c); (g[f] = g[f] || []).push(c); });
        var keys = Object.keys(g).sort(function (a, b) { return (g[b].length - g[a].length) || a.localeCompare(b); });
        if (keys.indexOf('') > 0) { keys.splice(keys.indexOf(''), 1); keys.push(''); }
        return keys.map(function (f) {
            return { fam: f, codes: g[f].sort(function (a, b) { return branchOf(a).localeCompare(branchOf(b)) || famOf(a).localeCompare(famOf(b)) || nameOf(a).localeCompare(nameOf(b)); }) };
        });
    }
    function orderedBadges() { var out = []; grouped(Object.keys(loadBadges())).forEach(function (gr) { out = out.concat(gr.codes); }); return out; }

    // ---- UI ----------------------------------------------------------------
    var modal = null, box = null, state = { screen: 'pick', code: null, qs: [], idx: 0, score: 0, chosen: -1, filter: '' };
    // Auto-advance: 5 s after an answer the quiz moves on by itself; the Next
    // button counts down. Any manual move (click, Space, Enter) cancels it.
    var AUTO = 5, autoT = null, autoLeft = 0;
    function stopAuto() { if (autoT) { clearInterval(autoT); autoT = null; } }
    function answer(i, fromKey) {
        var q = state.qs[state.idx]; if (!q || state.chosen >= 0 || !q.options[i]) return;
        state.chosen = i; if (q.options[i].key === q.answer) state.score++;
        stopAuto(); autoLeft = AUTO;
        // Keyboard / screen-reader users answer with keys: no timed auto-advance
        // for them (the focused Next renamed itself every second), and the
        // verdict is announced from a live node.
        var viaKey = !!fromKey || !!(window.event && window.event.type === 'keydown');
        setTimeout(function () {
            var lv = modal && modal.querySelector('.lm-live');
            if (modal && !lv) { lv = document.createElement('div'); lv.className = 'lm-live'; lv.setAttribute('role', 'status'); lv.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)'; modal.appendChild(lv); }
            if (lv) lv.textContent = q.options[i].key === q.answer ? pk(T.correct) : pk(T.wrong);
        }, 50);
        if (viaKey) { render(); return; }
        autoT = setInterval(function () {
            autoLeft--;
            var nb = document.getElementById('lm-master-next');
            if (autoLeft <= 0) { advance(); return; }
            if (nb && nb.firstChild) nb.firstChild.nodeValue = nextLabel() + ' (' + autoLeft + ')';
        }, 1000);
        render();
    }
    function nextLabel() { return state.idx + 1 >= TOTAL ? pk(T.see) : pk(T.next); }
    function advance() {
        stopAuto();
        if (state.screen !== 'quiz' || state.chosen < 0) return;
        state.idx++; state.chosen = -1;
        if (state.idx >= TOTAL) { state.screen = 'result'; if (state.score >= PASS) saveBadge(state.code, state.score); }
        render();
    }
    function el(tag, css, html) { var e = document.createElement(tag); if (css) e.style.cssText = css; if (html != null) e.innerHTML = html; return e; }
    // Desktop-only key chips: shown on fine-pointer/hover devices, hidden on touch.
    var KCSS = '#lm-master-box, #lm-master-box button, #lm-master-box input { font-family: ' + serifStack() + '; }'
        + ' .lm-kbd { display:none; font-family: ui-monospace, SFMono-Regular, Menlo, monospace !important; font-size:11px; font-weight:700;'
        + ' border:1px solid currentColor; border-radius:5px; padding:0 5px; line-height:16px; margin-inline-start:8px; vertical-align:1px; }'
        + ' @media (hover:hover) and (pointer:fine) { .lm-kbd { display:inline-block; } }';
    function serifStack() {
        // The map labels' own font stack, so the game reads like the map.
        try { var w = document.querySelector('.lang-label .word'); if (w) return getComputedStyle(w).fontFamily; } catch (e) {}
        return "'Gentium Plus','Noto Serif','Noto Serif JP','Noto Serif SC','Noto Serif KR',Georgia,serif";
    }
    // The key chip is a visual hint; aria-keyshortcuts says it to screen readers (r21).
    function kbd(k) { return '<kbd class="lm-kbd" aria-hidden="true">' + esc(k) + '</kbd>'; }
    var ARIA_KEY = { Enter: 'Enter', Escape: 'Escape', Backspace: 'Backspace', ' ': 'Space' };
    var KEYNAME = { Enter: 'Enter', Escape: 'Esc', Backspace: '⌫', ' ': 'Space' };
    function build() {
        modal = el('div', 'position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:100002;display:flex;align-items:center;justify-content:center;padding:16px');
        box = el('div', 'background:#fff;color:#222;border-radius:14px;max-width:460px;width:100%;height:min(92vh,660px);overflow:hidden;padding:20px 22px;box-shadow:0 10px 32px rgba(0,0,0,.2);display:flex;flex-direction:column;box-sizing:border-box');
        box.id = 'lm-master-box'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
        modal.appendChild(box);
        var st = document.createElement('style'); st.textContent = KCSS; document.head.appendChild(st);
        modal.addEventListener('click', function (e) { if (e.target === modal) hide(); });
        // Every button on every screen registers its key in state.keys during
        // render(); this one handler dispatches them.
        document.addEventListener('keydown', function (e) {
            if (!modal || modal.style.display === 'none') return;
            if (e.isComposing || e.keyCode === 229) return;   // IME conversion owns Escape/Enter
            if (e.ctrlKey || e.metaKey || e.altKey) return;
            var t = e.target, typing = t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName);
            // Enter/Space on a focused button is that button's (native click),
            // not the screen's main action.
            if ((e.key === 'Enter' || e.key === ' ') && t && t.tagName === 'BUTTON' && box.contains(t)) return;
            // Tab stays inside the dialog.
            if (e.key === 'Tab') {
                var f = [].filter.call(box.querySelectorAll('button, input, select, a[href]'), function (x) { return !x.disabled && x.getClientRects().length; });
                if (f.length) {
                    var first = f[0], last = f[f.length - 1];
                    if (e.shiftKey && (document.activeElement === first || !box.contains(document.activeElement))) { e.preventDefault(); last.focus(); }
                    else if (!e.shiftKey && (document.activeElement === last || !box.contains(document.activeElement))) { e.preventDefault(); first.focus(); }
                }
                return;
            }
            if (state.screen === 'quiz') {
                if (state.chosen < 0) { var n = '1234'.indexOf(e.key); if (n >= 0) { e.preventDefault(); answer(n); return; } }
                else if (e.key === ' ' || e.key === 'Spacebar') { e.preventDefault(); advance(); return; }
            }
            if (state.screen === 'pick' && state.listNav && (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter') && (!t || t === state.search || !box.contains(t) || t === box)) {
                e.preventDefault(); state.listNav(e.key); return;
            }
            var k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
            if (typing && k.length === 1) return;        // letters type into the search box
            if (typing && k === 'Backspace') return;
            if (typing && k === 'Escape') {   // Esc leaves the search box first (to the dialog, not <body>), or closes when it is empty
                e.preventDefault();
                if (!t.value) { hide(); return; }
                t.value = ''; t.dispatchEvent(new Event('input', { bubbles: true })); box.focus(); return;
            }
            var fn = state.keys && state.keys[k];
            if (fn) { e.preventDefault(); fn(); }
            else if (k === 'Escape') hide();
            else if (state.screen === 'pick' && state.search && k.length === 1 && !typing) state.search.focus();   // start typing a name
        });
        document.body.appendChild(modal);
    }
    function setOpen(on) {
        window.__wmOpenGame = on ? 'master' : (window.__wmOpenGame === 'master' ? null : window.__wmOpenGame);
        if (window.__langmap && window.__langmap.updateHash) window.__langmap.updateHash();
    }
    var returnTo = null;
    function show() { if (!modal) build(); returnTo = document.activeElement; box.setAttribute('aria-label', pk(T.title)); box.tabIndex = -1; modal.style.display = 'flex'; render(); setOpen(true); }
    function hide() {
        var was = modal && modal.style.display !== 'none';
        stopAuto(); if (modal) modal.style.display = 'none'; setOpen(false);
        if (!was) return;
        // Back to what opened it, or the visible Play button.
        var ok = function (x) { return x && x.isConnected && x !== document.body && x.getClientRects().length && getComputedStyle(x).visibility !== 'hidden'; };
        var r = ok(returnTo) ? returnTo : [document.getElementById('play-menu-btn'), document.querySelector('.hamburger-btn')].filter(ok)[0];
        if (r) try { r.focus(); } catch (_) {}
    }

    function header(right) {
        box.dir = /^(ar|he)/.test(ui()) ? 'rtl' : 'ltr';
        box.appendChild(el('div', 'display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;flex:none',
            '<div role="heading" aria-level="2" style="font-weight:800;font-size:20px">' + medal(22) + ' ' + esc(pk(T.title)) + '</div><div style="color:#5f6673;font-weight:600;font-size:14px">' + (right || '') + '</div>'));
    }
    function btn(label, primary, onClick, key) {
        var b = el('button', primary
            ? 'width:100%;margin-top:10px;padding:12px;border:0;border-radius:10px;background:var(--accent,#2e6fb8);color:#fff;font-weight:700;font-size:16px;cursor:pointer;flex:none'
            : 'width:100%;margin-top:8px;padding:8px;border:0;background:none;color:#5f6673;font-size:14px;cursor:pointer;flex:none', esc(label) + (key ? kbd(KEYNAME[key] || key.toUpperCase()) : ''));
        b.type = 'button'; b.addEventListener('click', onClick);
        if (key) { state.keys[key.length === 1 ? key.toLowerCase() : key] = onClick; b.setAttribute('aria-keyshortcuts', ARIA_KEY[key] || key.toUpperCase()); }
        return b;
    }
    function render() {
        if (!box) return;
        box.innerHTML = ''; state.keys = {}; state.listNav = null; state.search = null;
        if (state.screen === 'pick') renderPick();
        else if (state.screen === 'intro') renderIntro();
        else if (state.screen === 'quiz') renderQuiz();
        else if (state.screen === 'shelf') renderShelf();
        else renderResult();
        // innerHTML dropped the focused control: keep focus in the dialog.
        if (modal && modal.style.display !== 'none' && !box.contains(document.activeElement)) {
            // After an answer, Next (Enter/Space advance from there); on phones do
            // not focus the search box on open (the keyboard would cover the list).
            var coarse = window.matchMedia && matchMedia('(pointer: coarse)').matches;
            var f = (state.screen === 'quiz' && state.chosen >= 0 && document.getElementById('lm-master-next'))
                || (!coarse && state.search) || box.querySelector('button') || box;
            try { f.focus({ preventScroll: true }); } catch (_) {}
        }
    }

    function langList() {
        var d = LD(), ex = EXC(), badges = loadBadges();
        return Object.keys(d).filter(function (k) { return d[k] && d[k].name && !ex.has(k); })
            .map(function (k) {
                var m = d[k].meta || {}, sc = m.speakerCount || {};
                return { code: k, name: nameOf(k), en: d[k].name, native: d[k].native || '', spk: sc.l1 || sc.total || 0, done: !!badges[k] };
            });
    }
    function renderPick() {
        var badges = loadBadges(), codes = Object.keys(badges);
        header(codes.length ? medal(16) + ' ' + codes.length : '');
        box.appendChild(el('div', 'color:#556;font-size:14px;line-height:1.5;margin-bottom:10px;flex:none', esc(pk(T.sub))));
        // badge shelf
        var shelf = el('div', 'flex:none;margin-bottom:10px');
        shelf.appendChild(el('div', 'font-size:12px;font-weight:700;color:#5f6673;margin-bottom:4px', esc(pk(T.badges))));
        if (!codes.length) shelf.appendChild(el('div', 'font-size:13px;color:#5f6673', esc(pk(T.none))));
        else {
            var row = el('div', 'display:flex;gap:6px;overflow-x:auto;padding-bottom:4px');
            orderedBadges().forEach(function (c) {
                var b = el('button', 'border:0;background:none;padding:0;cursor:pointer;flex:none', badgeSVG(c, 52));
                b.type = 'button'; b.title = nameOf(c); b.addEventListener('click', function () { pick(c); });
                row.appendChild(b);
            });
            shelf.appendChild(row);
            var bragB = el('button', 'margin-top:4px;padding:6px 12px;border:1px solid #f0c36d;border-radius:999px;background:#fff8e6;color:#8a5a00;font-weight:700;font-size:13px;cursor:pointer', medal(15) + ' ' + esc(pk(T.brag)) + kbd('B'));
            var toShelf = function () { state.screen = 'shelf'; render(); };
            bragB.type = 'button'; bragB.addEventListener('click', toShelf); state.keys.b = toShelf;
            shelf.appendChild(bragB);
        }
        box.appendChild(shelf);
        var inp = el('input', 'width:100%;box-sizing:border-box;padding:10px 12px;border:1px solid #d8dbe2;border-radius:10px;font-size:15px;flex:none');
        inp.type = 'search'; inp.placeholder = pk(T.search); inp.value = state.filter; inp.setAttribute('aria-label', pk(T.search));
        // Combobox + listbox: the highlight moved by ↑↓ was silent (r21).
        inp.setAttribute('role', 'combobox'); inp.setAttribute('aria-autocomplete', 'list'); inp.setAttribute('aria-expanded', 'true'); inp.setAttribute('aria-controls', 'lm-master-list');
        box.appendChild(inp);
        box.appendChild(el('div', 'font-size:11px;color:#5f6673;margin-top:4px;flex:none', '<span class="lm-kbd" style="margin:0">/</span><span class="lm-kbd">↑↓</span><span class="lm-kbd">Enter</span>'));
        var list = el('div', 'flex:1;min-height:0;overflow-y:auto;margin-top:6px;border-top:1px solid #eef0f3');
        list.id = 'lm-master-list'; list.setAttribute('role', 'listbox'); list.setAttribute('aria-label', pk(T.search));
        box.appendChild(list);
        var all = langList().sort(function (a, b) { return (b.spk - a.spk) || a.name.localeCompare(b.name); });
        function fill() {
            var q = state.filter.trim().toLowerCase();
            var rows = q ? all.filter(function (r) { return (r.name + ' ' + r.en + ' ' + r.native + ' ' + r.code).toLowerCase().indexOf(q) >= 0; }) : all;
            list.innerHTML = '';
            state.hi = 0; var items = [];
            rows.slice(0, 200).forEach(function (r) {
                var it = el('button', 'display:flex;width:100%;align-items:center;justify-content:space-between;gap:8px;padding:9px 6px;border:0;border-bottom:1px solid #f1f2f5;background:none;cursor:pointer;text-align:start;font-size:15px;color:#222',
                    '<span><span>' + esc(r.name) + '</span>' + (r.native && r.native !== r.name ? ' <span style="color:#5f6673;font-size:13px" dir="auto">' + esc(r.native) + '</span>' : '') + '</span>'
                    + (r.done ? '<span style="font-size:12px;color:#0d7a55;white-space:nowrap">' + medal(14) + ' ' + esc(pk(T.mastered)) + '</span>'
                        : isUiLang(r.code) ? '<span style="font-size:12px;color:#5f6673;white-space:nowrap">' + esc(pk(T.uiTag)) + '</span>' : ''));
                it.type = 'button'; it.addEventListener('click', function () { pick(r.code); });
                it.setAttribute('role', 'option'); it.id = 'lm-mo-' + items.length; it.tabIndex = -1;
                it._code = r.code; items.push(it);
                list.appendChild(it);
            });
            // Up/Down move a highlight through the list and Enter opens it; the
            // search box keeps focus, so typing still filters.
            function paint() {
                items.forEach(function (x, i) { x.style.background = i === state.hi ? '#eef4fb' : 'none'; x.setAttribute('aria-selected', i === state.hi ? 'true' : 'false'); });
                // Row 0 is already in view: its scrollIntoView forced a 0.7 s layout of
                // 200 rows on first paint at 4x CPU (r25).
                if (items[state.hi]) { if (state.hi > 0) items[state.hi].scrollIntoView({ block: 'nearest' }); inp.setAttribute('aria-activedescendant', items[state.hi].id); } else inp.removeAttribute('aria-activedescendant');
            }
            state.listNav = function (key) {
                if (!items.length) return;
                if (key === 'ArrowDown') state.hi = Math.min(items.length - 1, state.hi + 1);
                else if (key === 'ArrowUp') state.hi = Math.max(0, state.hi - 1);
                else if (key === 'Enter') { pick(items[state.hi]._code); return; }
                paint();
            };
            paint();
        }
        inp.addEventListener('input', function () { state.filter = inp.value; fill(); });
        fill();
        box.appendChild(btn(pk(T.close), false, hide, 'Escape'));
        state.keys['/'] = function () { inp.focus(); };
        state.search = inp;
    }
    function pick(code) {
        state.code = code; state.screen = 'intro'; render();
        var jobs = [];
        if (window.__wmEnsureLangWords) [code].concat(siblingsOf(code)).forEach(function (k) { jobs.push(window.__wmEnsureLangWords(k)); });
        if (window.__langmap && window.__langmap.loadLangDesc) jobs.push(window.__langmap.loadLangDesc(code));
        Promise.all(jobs).then(function () { if (state.screen === 'intro' && state.code === code) render(); }, function () {});
    }
    function descOf(code) {
        var m = (LD()[code] || {}).meta || {}, d = m.description;
        if (!d) return '';
        var u = ui(), t = (typeof d === 'string') ? d : (d[u] || d[u.split('_')[0]] || d.en || '');
        // the first two sentences are enough for a briefing
        var parts = t.split(/(?<=[.!?])\s+|(?<=[。！？])/);
        return parts.slice(0, 2).join(' ');
    }
    function renderIntro() {
        var code = state.code, r = LD()[code] || {}, m = r.meta || {};
        header('');
        var mid = el('div', 'flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;align-items:center;text-align:center;gap:8px');
        mid.appendChild(el('div', 'margin-top:6px', badgeSVG(code, 84)));
        mid.appendChild(el('div', 'font-weight:800;font-size:22px', esc(nameOf(code))));
        if (r.native && r.native !== nameOf(code)) mid.appendChild(el('div', 'color:#667;font-size:16px', '<span dir="auto">' + esc(r.native) + '</span>'));
        var had = loadBadges()[code];
        if (had) mid.appendChild(el('div', 'color:#0d7a55;background:#eef9f3;border:1px solid #bfe6d2;border-radius:10px;padding:8px 12px;font-size:14px;font-weight:600', medal(16) + ' ' + esc(pk(T.already).replace('{date}', had.date).replace('{score}', had.score))));
        var facts = [];
        var mi = (typeof META_I18N !== 'undefined' && META_I18N) ? (META_I18N[ui()] || META_I18N[ui().split('_')[0]] || {}) : {};
        if (m.family) facts.push('<b>' + esc(pk(T.family)) + '</b> ' + esc(mi[m.family] || m.family));
        if (m.speakers) facts.push('<b>' + esc(pk(T.speakers)) + '</b> ' + esc(m.speakers));
        if (facts.length) mid.appendChild(el('div', 'color:#556;font-size:13px;line-height:1.6', facts.join('<br>')));
        var ready = !window.__wmLangWordsLoaded || [code].concat(siblingsOf(code)).every(function (k) { return window.__wmLangWordsLoaded(k); });
        var d = descOf(code);
        if (d) mid.appendChild(el('div', 'color:#333;font-size:14px;line-height:1.6;text-align:start;background:#f6f7f9;border-radius:10px;padding:10px 12px', esc(d)));
        else if (!ready) mid.appendChild(el('div', 'color:#5f6673;font-size:14px', esc(pk(T.loading))));
        box.appendChild(mid);
        if (isUiLang(code)) {
            box.appendChild(el('div', 'color:#8a5a00;background:#fff7e6;border:1px solid #f0d9a8;border-radius:10px;padding:10px 12px;font-size:14px;line-height:1.5;margin-top:8px;flex:none', esc(pk(T.uiSame))));
        } else if (ready) {
            box.appendChild(el('div', 'text-align:center;font-weight:800;font-size:15px;color:#b45309;background:#fff4e5;border-radius:10px;padding:8px;margin-top:8px;flex:none', '🎯 ' + esc(pk(T.rule))));
            var set = makeSet(code);
            if (set && set[0] && set[0].dialect) box.appendChild(el('div', 'font-size:12.5px;line-height:1.5;color:#3b5b8a;background:#eef4fb;border-radius:10px;padding:8px 10px;margin-top:6px;flex:none', '🗺️ ' + esc(pk(T.dialectNote))));
            if (set) box.appendChild(btn(pk(T.start), true, function () {
                state.qs = set; state.idx = 0; state.score = 0; state.chosen = -1; state.screen = 'quiz'; render();
            }, 'Enter'));
            else box.appendChild(el('div', 'color:#c0405a;font-size:14px;text-align:center;margin-top:8px', esc(pk(T.short))));
        }
        box.appendChild(btn(pk(T.back), false, function () { state.screen = 'pick'; render(); }, 'Backspace'));
    }
    function renderQuiz() {
        var q = state.qs[state.idx], answered = state.chosen >= 0;
        header((state.idx + 1) + '/' + TOTAL + ' · ★' + state.score);
        var miss = (state.idx + (answered ? 1 : 0)) - state.score, leftN = (TOTAL - PASS) - miss;
        box.appendChild(el('div', 'text-align:center;font-size:13px;font-weight:700;flex:none;border-radius:8px;padding:5px;' + (leftN >= 0 ? 'color:#b45309;background:#fff4e5' : 'color:#5f6673;background:#f3f4f6'),
            leftN >= 0 ? '🎯 ' + esc(pk(T.ruleShort)) + ' · ' + esc(pk(T.left).replace('{n}', leftN)) : esc(pk(T.out))));
        var mid = el('div', 'flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;justify-content:safe center');
        var qtext = pk(T.q).replace('{word}', '<b style="color:#222">' + esc(labelOf(q.con)) + '</b>').replace('{lang}', '<b style="color:#222">' + esc(nameOf(state.code)) + '</b>');
        mid.appendChild(el('div', 'color:#556;font-size:17px;margin-bottom:14px;line-height:1.5;text-align:center', qtext));
        q.options.forEach(function (o, i) {
            var css = 'width:100%;box-sizing:border-box;min-height:58px;padding:8px 12px;margin-bottom:7px;border:1px solid #d8dbe2;border-radius:10px;background:#fff;color:#222;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center';
            var isAns = o.key === q.answer;
            if (answered) {
                css = css.replace('cursor:pointer', 'cursor:default');
                if (isAns) css += ';border-color:#0d9f6e;background:#f1faf5;color:#0d7a55';
                else if (i === state.chosen) css += ';border-color:#e2a3af;background:#fdf1f3;color:#c0405a';
                else css += ';background:#f6f7f9;border-color:#e6e8ec';   // dimmed by background, not opacity (text stays AA)
            }
            var b = el('button', css + ';position:relative',
                '<span aria-hidden="true" class="lm-kbd" style="position:absolute;top:6px;inset-inline-start:8px;margin:0;color:#6b7280">' + (i + 1) + '</span>'
                + '<span style="font-size:20px;line-height:1.2" dir="auto">' + esc(o.s) + '</span>'
                + (o.ipa ? '<span style="font-size:12px;color:#5f6673;margin-top:2px">/' + esc(o.ipa) + '/</span>' : '')
                // One line is always reserved under the word, filled only once
                // answered, so the buttons keep their height (owner 2026-10-22).
                + '<span style="font-size:12px;line-height:1.3;color:#5f6673;margin-top:2px;' + (answered && (q.dialect || !isAns) ? '' : 'visibility:hidden') + '">'
                + (answered && q.dialect ? esc(o.who.map(nameOf).slice(0, 2).join(' · ') + (o.who.length > 2 ? ' +' + (o.who.length - 2) : ''))
                    : answered && !isAns ? '= ' + esc(labelOf(o.con)) : '&nbsp;') + '</span>');
            b.type = 'button';
            b.setAttribute('aria-keyshortcuts', String(i + 1));
            if (answered) { b.setAttribute('aria-disabled', 'true'); if (window.__ansMark) b.insertAdjacentHTML('beforeend', window.__ansMark(isAns, i === state.chosen)); }
            if (!answered) b.addEventListener('click', function (e) { answer(i, e.detail === 0); });
            mid.appendChild(b);
        });
        box.appendChild(mid);
        var ok = answered && q.options[state.chosen].key === q.answer;
        box.appendChild(el('div', 'text-align:center;font-weight:800;font-size:16px;margin:4px 0 0;flex:none;color:' + (ok ? '#097550' : '#b8324f') + ';visibility:' + (answered ? 'visible' : 'hidden'), esc(answered ? (ok ? pk(T.correct) : pk(T.wrong)) : pk(T.correct))));
        var nb = btn(nextLabel() + (answered && autoT ? ' (' + autoLeft + ')' : ''), true, advance, 'Enter');
        if (!answered) delete state.keys.Enter;
        nb.id = 'lm-master-next'; nb.setAttribute('aria-keyshortcuts', 'Enter Space');
        nb.style.visibility = answered ? 'visible' : 'hidden';
        box.appendChild(nb);
        box.appendChild(btn(pk(T.quit), false, function () {
            stopAuto();
            if (!window.confirm(pk(T.quitask))) return;
            state.qs = []; state.idx = 0; state.score = 0; state.chosen = -1; state.screen = 'intro'; render();
        }, 'q'));
    }

    function renderShelf() {
        var codes = Object.keys(loadBadges());
        header(medal(16) + ' ' + codes.length);
        box.appendChild(el('div', 'font-weight:800;font-size:17px;flex:none', esc(pk(T.collection))));
        box.appendChild(el('div', 'color:#667;font-size:13px;margin-bottom:6px;flex:none', esc(pn('count', codes.length))));
        var mid = el('div', 'flex:1;min-height:0;overflow-y:auto');
        grouped(codes).forEach(function (gr) {
            mid.appendChild(el('div', 'font-size:12px;font-weight:700;color:#5f6673;margin:10px 0 4px;border-bottom:1px solid #eef0f3;padding-bottom:2px', esc(famLabel(gr.fam)) + ' · ' + gr.codes.length));
            var wrap = el('div', 'display:flex;flex-wrap:wrap;gap:8px');
            gr.codes.forEach(function (c) {
                var cell = el('button', 'border:0;background:none;padding:0;cursor:pointer;width:68px;display:flex;flex-direction:column;align-items:center;gap:2px',
                    badgeSVG(c, 60) + '<span style="font-size:11px;color:#556;line-height:1.2;text-align:center;word-break:break-word">' + esc(nameOf(c)) + '</span>');
                cell.type = 'button'; cell.addEventListener('click', function () { pick(c); });
                wrap.appendChild(cell);
            });
            mid.appendChild(wrap);
        });
        box.appendChild(mid);
        var canShare = false;
        try { canShare = !!(navigator.canShare && navigator.canShare({ files: [new File([new Blob([''], { type: 'image/png' })], 'a.png', { type: 'image/png' })] })); } catch (e) {}
        if (canShare) box.appendChild(btn(pk(T.shareImg), true, function () { cardBlob(function (blob) {
            var f = new File([blob], 'langmap-badges.png', { type: 'image/png' });
            navigator.share({ files: [f], text: shareText(), url: shareUrl() }).catch(function () {});
        }); }, 's'));
        box.appendChild(btn(pk(T.save), !canShare, function () { cardBlob(function (blob) {
            var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'langmap-badges.png';
            document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
        }); }, 'd'));
        box.appendChild(btn('🗺️ ' + pk(T.mapMode), false, function () { mapMode(true); hide(); }, 'm'));
        box.appendChild(btn(pk(T.back), false, function () { state.screen = 'pick'; render(); }, 'Backspace'));
    }
    function shareUrl() { return 'https://langmaps.com/wordmap.html#play=master'; }
    function shareText() { return pn('shareText', Object.keys(loadBadges()).length); }
    // The share card: drawn with canvas primitives (no SVG images), grouped by
    // family like the collection screen.
    function cardBlob(done) {
        var groups = grouped(Object.keys(loadBadges()));
        var W = 1080, PAD = 60, R = 58, CELL = 150, perRow = Math.floor((W - 2 * PAD) / CELL);
        var h = 250;
        groups.forEach(function (g) { h += 56 + Math.ceil(g.codes.length / perRow) * (CELL + 18); });
        h += 110;
        var cv = document.createElement('canvas'); cv.width = W; cv.height = Math.max(h, 600);
        var x = cv.getContext('2d');
        var FONT = serifStack();
        x.fillStyle = '#fbf8f1'; x.fillRect(0, 0, W, cv.height);
        x.fillStyle = '#1b2a44'; x.textAlign = 'center';
        x.font = '800 64px ' + FONT; x.fillText(pk(T.title), W / 2 + 32, 110);
        drawMedal(x, W / 2 + 32 - x.measureText(pk(T.title)).width / 2 - 70, 52, 3.2);
        x.font = '600 36px ' + FONT; x.fillStyle = '#8a5a00'; x.fillText(pn('count', Object.keys(loadBadges()).length), W / 2, 170);
        var y = 240;
        groups.forEach(function (g) {
            x.textAlign = 'left'; x.fillStyle = '#5f6673'; x.font = '700 28px ' + FONT;
            x.fillText(famLabel(g.fam) + ' · ' + g.codes.length, PAD, y + 30);
            x.fillStyle = '#e4e0d6'; x.fillRect(PAD, y + 42, W - 2 * PAD, 2);
            y += 56;
            g.codes.forEach(function (c, i) {
                var col = i % perRow, rw = Math.floor(i / perRow);
                var cx = PAD + col * CELL + CELL / 2, cy = y + rw * (CELL + 18) + R + 6, hu = hue(c);
                x.beginPath(); x.arc(cx, cy, R, 0, Math.PI * 2); x.fillStyle = 'hsl(' + hu + ',55%,42%)'; x.fill();
                x.setLineDash([5, 5]); x.lineWidth = 3; x.strokeStyle = 'hsl(' + hu + ',70%,82%)';
                x.beginPath(); x.arc(cx, cy, R - 9, 0, Math.PI * 2); x.stroke(); x.setLineDash([]);
                drawMedal(x, cx - 19.7, cy - 51.8, 1.97);
                var n = (LD()[c] || {}).native || nameOf(c); if (n.length > 9) n = n.slice(0, 8) + '…';
                x.textAlign = 'center'; x.fillStyle = '#fff'; x.font = '700 ' + (n.length > 6 ? 17 : 22) + 'px ' + FONT; x.fillText(n, cx, cy + 13);
                x.fillStyle = 'hsl(' + hu + ',80%,88%)'; x.font = '800 12px ' + FONT; x.fillText(pk(T.master), cx, cy + 32);
                x.fillStyle = '#556'; x.font = '500 18px ' + FONT;
                var nm = nameOf(c); if (nm.length > 14) nm = nm.slice(0, 13) + '…';
                x.fillText(nm, cx, cy + R + 22);
            });
            y += Math.ceil(g.codes.length / perRow) * (CELL + 18);
        });
        x.textAlign = 'center'; x.fillStyle = '#1b2a44'; x.font = '700 30px ' + FONT;
        x.fillText('langmaps.com', W / 2, cv.height - 50);
        cv.toBlob(function (b) { if (b) done(b); }, 'image/png');
    }
    function renderResult() {
        var won = state.score >= PASS, code = state.code;
        header('★' + state.score + '/' + TOTAL);
        var mid = el('div', 'flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:10px');
        if (won) {
            mid.appendChild(el('div', '', badgeSVG(code, 140)));
            mid.appendChild(el('div', 'font-weight:800;font-size:22px', esc(pk(T.passed).replace('{lang}', nameOf(code)))));
        } else {
            mid.appendChild(el('div', 'font-size:52px', '🌍'));
            mid.appendChild(el('div', 'font-weight:700;font-size:18px;line-height:1.5', esc(pk(T.failed).replace('{score}', state.score))));
        }
        box.appendChild(mid);
        var toPick = function () { state.screen = 'pick'; state.filter = ''; render(); };
        if (won) {
            // A badge earned: the next step is the next language, so the
            // language list (with the new badge on its shelf) is the main button.
            box.appendChild(btn(pk(T.back), true, toPick, 'Enter'));
            var bragR = btn(pk(T.brag), false, function () { state.screen = 'shelf'; render(); }, 'b');
            bragR.insertAdjacentHTML('afterbegin', medal(15) + ' '); box.appendChild(bragR);
        } else {
            box.appendChild(btn(pk(T.again), true, function () {
                var set = makeSet(code); if (!set) return;
                state.qs = set; state.idx = 0; state.score = 0; state.chosen = -1; state.screen = 'quiz'; render();
            }, 'Enter'));
            box.appendChild(btn(pk(T.back), false, toPick, 'Backspace'));
        }
        box.appendChild(btn(pk(T.close), false, hide, 'Escape'));
    }

    // ---- map mode: only the mastered languages, each with its medal --------
    // The map's own spotlight (window.__langmap.setSpotlight) narrows the
    // labels to these codes; window.__lmMedals tells the label renderer to put
    // a medal on them. A pill on the map turns it off again (Esc too).
    var pill = null;
    function mapMode(on) {
        var codes = Object.keys(loadBadges());
        if (on && !codes.length) on = false;
        window.__lmMedals = on ? new Set(codes) : null;
        if (window.__langmap && window.__langmap.setSpotlight) window.__langmap.setSpotlight(on ? codes : []);
        if (on && window.__langmap && window.__langmap.fitCodes) window.__langmap.fitCodes(codes);
        if (pill) { pill.remove(); pill = null; }
        if (!on) return;
        pill = el('div', 'position:fixed;left:50%;transform:translateX(-50%);bottom:28px;z-index:100001;background:#fff8e6;color:#8a5a00;border:1px solid #f0c36d;border-radius:999px;padding:8px 10px 8px 16px;box-shadow:0 4px 16px rgba(0,0,0,.15);display:flex;align-items:center;gap:10px;font-weight:700;font-size:14px;font-family:' + serifStack().replace(/"/g, "'"),
            '<span>' + medal(18) + ' ' + esc(pn('mapOn', codes.length)) + '</span>');
        var x = el('button', 'border:0;border-radius:999px;background:#8a5a00;color:#fff;font-weight:700;font-size:13px;padding:5px 12px;cursor:pointer', esc(pk(T.exit)) + kbd('Esc'));
        x.type = 'button'; x.addEventListener('click', function () { mapMode(false); });
        pill.appendChild(x); document.body.appendChild(pill);
        if (!pill._esc) document.addEventListener('keydown', function onEsc(e) {
            if (e.key === 'Escape' && pill && (!modal || modal.style.display === 'none')) { mapMode(false); }
        });
    }

    // ---- launcher ----------------------------------------------------------
    function openGame(code) {
        if (typeof code === 'string' && LD()[code]) {
            var lm2 = window.__langmap && window.__langmap.loadMeta;
            show(); pick(code);
            ((window._wmMetaLoaded || !lm2) ? Promise.resolve() : lm2()).then(function () { if (state.screen === 'intro') render(); }, function () {});
            return;
        }
        var lm = window.__langmap && window.__langmap.loadMeta;
        var meta = (window._wmMetaLoaded || !lm) ? Promise.resolve() : lm();
        state.screen = state.screen === 'quiz' ? 'quiz' : 'pick';
        show();
        meta.then(function () { if (state.screen === 'pick') render(); }, function () {});
    }
    function localize() {
        var l = document.getElementById('master-btn-label'); if (l) l.textContent = pk(T.title);
        var n = Object.keys(loadBadges()).length; var b = document.getElementById('master-open'); if (b) b.title = pk(T.tag) + (n ? ' · 🏅 ' + n : '');
        if (modal && modal.style.display !== 'none') render();
    }
    function init() {
        window.__lmMasterLoaded = true;
        window.__lmMasterOpen = openGame;
        window.__lmMasterMap = mapMode;
        var b = document.getElementById('master-open');
        if (b && !b._wired) { b._wired = true; b.addEventListener('click', openGame); }
        window.__wmGames = window.__wmGames || {}; window.__wmGames.master = openGame;
        localize();
        window.addEventListener('langmap:uichange', localize);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
