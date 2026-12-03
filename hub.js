/* hub.js — the top page (index.html), 2026-12-01.
 *
 * Renders from hub_data.js (counts, word ids + emoji, article ids, Han list,
 * changelog) and hub_i18n/<ui>.js (word, category and article titles in the
 * page's language). Map names and descriptions come from nav-short.js
 * (window.LM_NAV_I18N), so they read exactly as in the maps' own About box.
 */
(function () {
    'use strict';
    var D = window.HUB_DATA || {};
    var NAV = window.LM_NAV_I18N || {};
    var UI_LIST = window.LM_UI_LANGS || [['en', 'English']];
    var UI_CODES = UI_LIST.map(function (r) { return r[0]; });

    // Hub-only strings. Map names, descriptions and "Reads" come from nav-short.js.
    var S = {
        ja: { q: '単語を検索…', today: '今日のおすすめ', wod: '今日の単語', cod: '今日の漢字', rod: '今日の読み物', langle: '毎日Langle', langleS: '単語から言語を当てるゲーム', words: '単語を探す', news: '更新情報', allNews: 'すべての更新', langs: '言語', nWords: '単語', chars: '字', names: '名前', more: 'もっと見る', less: '閉じる', play: 'あそぶ', all: 'すべて見る', none: '見つかりません', open: '地図で見る', allTab: 'すべて', text: 'テキスト版', changelog: '更新履歴', progress: '進捗' },
        ko: { q: '단어 검색…', today: '오늘의 추천', wod: '오늘의 단어', cod: '오늘의 한자', rod: '오늘의 읽을거리', langle: '데일리 Langle', langleS: '단어로 언어를 맞히는 게임', words: '단어 둘러보기', news: '업데이트', allNews: '모든 업데이트', langs: '언어', nWords: '단어', chars: '자', names: '이름', more: '더 보기', less: '접기', play: '플레이', all: '모두 보기', none: '결과 없음', open: '지도에서 보기', allTab: '전체', text: '텍스트 버전', changelog: '변경 기록', progress: '진행 상황' },
        zh: { q: '搜索词语…', today: '今日推荐', wod: '今日词语', cod: '今日汉字', rod: '今日读物', langle: '每日 Langle', langleS: '看词猜语言', words: '浏览词语', news: '最新动态', allNews: '全部更新', langs: '种语言', nWords: '个词', chars: '个字', names: '个名字', more: '显示更多', less: '收起', play: '开始玩', all: '查看全部', none: '没有结果', open: '在地图上看', allTab: '全部', text: '文字版', changelog: '更新日志', progress: '进度' },
        yue: { q: '搜尋詞語…', today: '今日推介', wod: '今日詞語', cod: '今日漢字', rod: '今日讀物', langle: '每日 Langle', langleS: '睇詞估語言', words: '瀏覽詞語', news: '最新動態', allNews: '全部更新', langs: '種語言', nWords: '個詞', chars: '個字', names: '個名', more: '顯示更多', less: '收埋', play: '開始玩', all: '睇晒全部', none: '冇結果', open: '喺地圖睇', allTab: '全部', text: '文字版', changelog: '更新紀錄', progress: '進度' },
        vi: { q: 'Tìm từ…', today: 'Hôm nay', wod: 'Từ của ngày', cod: 'Chữ Hán của ngày', rod: 'Bài đọc của ngày', langle: 'Langle hằng ngày', langleS: 'Đoán ngôn ngữ từ một từ', words: 'Khám phá từ', news: 'Có gì mới', allNews: 'Tất cả cập nhật', langs: 'ngôn ngữ', nWords: 'từ', chars: 'chữ', names: 'tên', more: 'Xem thêm', less: 'Thu gọn', play: 'Chơi', all: 'Xem tất cả', none: 'Không có kết quả', open: 'Xem trên bản đồ', allTab: 'Tất cả', text: 'Bản văn bản', changelog: 'Nhật ký thay đổi', progress: 'Tiến độ' },
        th: { q: 'ค้นหาคำ…', today: 'วันนี้', wod: 'คำประจำวัน', cod: 'อักษรจีนประจำวัน', rod: 'บทความประจำวัน', langle: 'Langle รายวัน', langleS: 'ทายภาษาจากคำเดียว', words: 'สำรวจคำ', news: 'มีอะไรใหม่', allNews: 'อัปเดตทั้งหมด', langs: 'ภาษา', nWords: 'คำ', chars: 'ตัวอักษร', names: 'ชื่อ', more: 'ดูเพิ่มเติม', less: 'ย่อ', play: 'เล่น', all: 'ดูทั้งหมด', none: 'ไม่พบผลลัพธ์', open: 'ดูบนแผนที่', allTab: 'ทั้งหมด', text: 'ฉบับข้อความ', changelog: 'บันทึกการเปลี่ยนแปลง', progress: 'ความคืบหน้า' },
        id: { q: 'Cari kata…', today: 'Hari ini', wod: 'Kata hari ini', cod: 'Hanzi hari ini', rod: 'Bacaan hari ini', langle: 'Langle harian', langleS: 'Tebak bahasa dari satu kata', words: 'Jelajahi kata', news: 'Yang baru', allNews: 'Semua pembaruan', langs: 'bahasa', nWords: 'kata', chars: 'aksara', names: 'nama', more: 'Lihat lebih banyak', less: 'Ringkas', play: 'Main', all: 'Lihat semua', none: 'Tidak ada hasil', open: 'Lihat di peta', allTab: 'Semua', text: 'Versi teks', changelog: 'Catatan perubahan', progress: 'Kemajuan' },
        hi: { q: 'शब्द खोजें…', today: 'आज', wod: 'आज का शब्द', cod: 'आज का हान्ज़ी', rod: 'आज का लेख', langle: 'दैनिक Langle', langleS: 'एक शब्द से भाषा पहचानें', words: 'शब्द देखें', news: 'नया क्या है', allNews: 'सभी अपडेट', langs: 'भाषाएँ', nWords: 'शब्द', chars: 'अक्षर', names: 'नाम', more: 'और देखें', less: 'कम दिखाएँ', play: 'खेलें', all: 'सभी देखें', none: 'कोई परिणाम नहीं', open: 'मानचित्र पर देखें', allTab: 'सभी', text: 'पाठ संस्करण', changelog: 'बदलाव', progress: 'प्रगति' },
        en: { q: 'Search words…', today: 'Today', wod: 'Word of the day', cod: 'Character of the day', rod: 'Read of the day', langle: 'Daily Langle', langleS: 'Guess the language from one word', words: 'Explore words', news: "What's new", allNews: 'All updates', langs: 'languages', nWords: 'words', chars: 'characters', names: 'names', more: 'Show more', less: 'Show less', play: 'Play', all: 'See all', none: 'No matches', open: 'See it on the map', allTab: 'All', text: 'Text index', changelog: 'Changelog', progress: 'Progress' },
        de: { q: 'Wörter suchen…', today: 'Heute', wod: 'Wort des Tages', cod: 'Schriftzeichen des Tages', rod: 'Lesestoff des Tages', langle: 'Tägliches Langle', langleS: 'Errate die Sprache an einem Wort', words: 'Wörter entdecken', news: 'Neuigkeiten', allNews: 'Alle Änderungen', langs: 'Sprachen', nWords: 'Wörter', chars: 'Zeichen', names: 'Namen', more: 'Mehr anzeigen', less: 'Weniger anzeigen', play: 'Spielen', all: 'Alle ansehen', none: 'Keine Treffer', open: 'Auf der Karte ansehen', allTab: 'Alle', text: 'Textversion', changelog: 'Änderungen', progress: 'Fortschritt' },
        fr: { q: 'Chercher un mot…', today: "Aujourd'hui", wod: 'Mot du jour', cod: 'Caractère du jour', rod: 'Lecture du jour', langle: 'Langle du jour', langleS: "Devinez la langue à partir d'un mot", words: 'Explorer les mots', news: 'Nouveautés', allNews: 'Toutes les nouveautés', langs: 'langues', nWords: 'mots', chars: 'caractères', names: 'prénoms', more: 'Afficher plus', less: 'Afficher moins', play: 'Jouer', all: 'Tout voir', none: 'Aucun résultat', open: 'Voir sur la carte', allTab: 'Tout', text: 'Version texte', changelog: 'Journal des modifications', progress: 'Avancement' },
        it: { q: 'Cerca parole…', today: 'Oggi', wod: 'Parola del giorno', cod: 'Carattere del giorno', rod: 'Lettura del giorno', langle: 'Langle quotidiano', langleS: 'Indovina la lingua da una parola', words: 'Esplora le parole', news: 'Novità', allNews: 'Tutte le novità', langs: 'lingue', nWords: 'parole', chars: 'caratteri', names: 'nomi', more: 'Mostra altro', less: 'Mostra meno', play: 'Gioca', all: 'Vedi tutto', none: 'Nessun risultato', open: 'Vedi sulla mappa', allTab: 'Tutto', text: 'Versione testo', changelog: 'Registro modifiche', progress: 'Avanzamento' },
        es: { q: 'Buscar palabras…', today: 'Hoy', wod: 'Palabra del día', cod: 'Carácter del día', rod: 'Lectura del día', langle: 'Langle diario', langleS: 'Adivina el idioma con una palabra', words: 'Explorar palabras', news: 'Novedades', allNews: 'Todas las novedades', langs: 'idiomas', nWords: 'palabras', chars: 'caracteres', names: 'nombres', more: 'Ver más', less: 'Ver menos', play: 'Jugar', all: 'Ver todo', none: 'Sin resultados', open: 'Verlo en el mapa', allTab: 'Todo', text: 'Versión de texto', changelog: 'Registro de cambios', progress: 'Progreso' },
        pt: { q: 'Pesquisar palavras…', today: 'Hoje', wod: 'Palavra do dia', cod: 'Caractere do dia', rod: 'Leitura do dia', langle: 'Langle diário', langleS: 'Adivinhe a língua a partir de uma palavra', words: 'Explorar palavras', news: 'Novidades', allNews: 'Todas as novidades', langs: 'línguas', nWords: 'palavras', chars: 'caracteres', names: 'nomes', more: 'Ver mais', less: 'Ver menos', play: 'Jogar', all: 'Ver tudo', none: 'Nenhum resultado', open: 'Ver no mapa', allTab: 'Tudo', text: 'Versão em texto', changelog: 'Registo de alterações', progress: 'Progresso' },
        ru: { q: 'Поиск слов…', today: 'Сегодня', wod: 'Слово дня', cod: 'Иероглиф дня', rod: 'Статья дня', langle: 'Ежедневный Langle', langleS: 'Угадайте язык по одному слову', words: 'Слова по темам', news: 'Что нового', allNews: 'Все обновления', langs: 'языков', nWords: 'слов', chars: 'иероглифов', names: 'имён', more: 'Показать ещё', less: 'Свернуть', play: 'Играть', all: 'Смотреть все', none: 'Ничего не найдено', open: 'Смотреть на карте', allTab: 'Все', text: 'Текстовая версия', changelog: 'История изменений', progress: 'Прогресс' },
        uk: { q: 'Пошук слів…', today: 'Сьогодні', wod: 'Слово дня', cod: 'Ієрогліф дня', rod: 'Стаття дня', langle: 'Щоденний Langle', langleS: 'Вгадайте мову за одним словом', words: 'Слова за темами', news: 'Що нового', allNews: 'Усі оновлення', langs: 'мов', nWords: 'слів', chars: 'ієрогліфів', names: 'імен', more: 'Показати ще', less: 'Згорнути', play: 'Грати', all: 'Дивитися всі', none: 'Нічого не знайдено', open: 'Дивитися на карті', allTab: 'Усі', text: 'Текстова версія', changelog: 'Історія змін', progress: 'Прогрес' },
        ar: { q: 'ابحث عن كلمة…', today: 'اليوم', wod: 'كلمة اليوم', cod: 'حرف اليوم', rod: 'مقالة اليوم', langle: 'Langle اليومية', langleS: 'خمّن اللغة من كلمة واحدة', words: 'استكشف الكلمات', news: 'الجديد', allNews: 'كل التحديثات', langs: 'لغة', nWords: 'كلمة', chars: 'حرفًا', names: 'اسمًا', more: 'عرض المزيد', less: 'عرض أقل', play: 'العب', all: 'عرض الكل', none: 'لا نتائج', open: 'شاهدها على الخريطة', allTab: 'الكل', text: 'النسخة النصية', changelog: 'سجل التغييرات', progress: 'التقدم' },
        he: { q: 'חיפוש מילים…', today: 'היום', wod: 'מילת היום', cod: 'תו היום', rod: 'קריאה של היום', langle: 'Langle יומי', langleS: 'נחשו את השפה ממילה אחת', words: 'גלו מילים', news: 'מה חדש', allNews: 'כל העדכונים', langs: 'שפות', nWords: 'מילים', chars: 'תווים', names: 'שמות', more: 'הצג עוד', less: 'הצג פחות', play: 'שחקו', all: 'הצג הכול', none: 'אין תוצאות', open: 'צפו במפה', allTab: 'הכול', text: 'גרסת טקסט', changelog: 'יומן שינויים', progress: 'התקדמות' },
        sw: { q: 'Tafuta maneno…', today: 'Leo', wod: 'Neno la siku', cod: 'Herufi ya siku', rod: 'Makala ya siku', langle: 'Langle ya kila siku', langleS: 'Kisia lugha kutoka neno moja', words: 'Gundua maneno', news: 'Mapya', allNews: 'Masasisho yote', langs: 'lugha', nWords: 'maneno', chars: 'herufi', names: 'majina', more: 'Onyesha zaidi', less: 'Onyesha kidogo', play: 'Cheza', all: 'Ona yote', none: 'Hakuna matokeo', open: 'Ona kwenye ramani', allTab: 'Zote', text: 'Toleo la maandishi', changelog: 'Mabadiliko', progress: 'Maendeleo' }
    };

    function norm(c) {
        c = String(c || '').toLowerCase().replace('-', '_');
        if (c === 'zh_hk' || c === 'zh_mo') return 'yue';
        var b = c.split('_')[0];
        return UI_CODES.indexOf(b) >= 0 ? b : null;
    }
    function cookie() { var m = /(?:^|;\s*)wm_uilang=([^;]+)/.exec(document.cookie || ''); try { return m ? decodeURIComponent(m[1]) : null; } catch (_) { return null; } }
    function initialLang() {
        var m = /[?#&](?:l|ui)=([A-Za-z_-]+)/.exec(location.search + '&' + location.hash);
        var c = (m && norm(m[1])) || norm(cookie());
        if (c) return c;
        var l = navigator.languages || [navigator.language || 'en'];
        for (var i = 0; i < l.length; i++) { var n = norm(l[i]); if (n) return n; }
        return 'en';
    }
    var ui = initialLang();
    var I = {};   // hub_i18n/<ui>.js, loaded on demand
    function s(k) { return (S[ui] && S[ui][k]) || S.en[k]; }
    function about(k) { var A = NAV.ABOUT || {}; return (A[k] && (A[k][ui] || A[k].en)) || ''; }
    function navLabel(k) { var L = NAV.LABELS || {}; return (L[ui] && L[ui][k]) || (L.en && L.en[k]) || k; }
    function esc(x) { return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function num(n) { try { return Number(n).toLocaleString(ui === 'yue' ? 'zh-HK' : ui); } catch (_) { return String(n); } }
    function el(id) { return document.getElementById(id); }
    function wl(id) { return (I.words && I.words[id]) || id; }

    // A day number, so "today's" picks change at local midnight and are the same for everyone that day.
    var DAY = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
    function dayPick(list, salt) { return list.length ? list[(DAY * 7919 + salt) % list.length] : null; }

    function renderStats() {
        var c = D.counts || {};
        var rows = [[c.wmLangs, s('langs')], [c.wmWords, s('nWords')], [c.hmChars, s('chars')], [c.nmNames, s('names')]];
        el('hub-stats').innerHTML = rows.filter(function (r) { return r[0]; }).map(function (r) {
            return '<span class="hub-stat"><b>' + esc(num(r[0])) + '</b>' + esc(r[1]) + '</span>';
        }).join('');
    }

    function renderMaps() {
        var c = D.counts || {};
        var TT = NAV.TITLE_BY || {};
        var title = function (k, nav) { return (TT[k] && (TT[k][ui] || TT[k].en)) || navLabel(nav); };
        var maps = [
            ['wordmap.html', 'g-word', '🌐', title('wordmap', 'word'), about('d_wm'), num(c.wmLangs) + ' ' + s('langs') + ' · ' + num(c.wmWords) + ' ' + s('nWords')],
            ['hanmap.html', 'g-han', '字', title('hanmap', 'han'), about('d_hm'), num(c.hmChars) + ' ' + s('chars') + ' · ' + num(c.hmLangs) + ' ' + s('langs')],
            ['namemap.html', 'g-name', '🪪', title('namemap', 'name'), about('d_nm'), num(c.nmNames) + ' ' + s('names')],
            ['timemap.html', 'g-time', '📅', title('timemap', 'time'), about('d_tm'), ''],
            ['ordermap.html', 'g-order', '🔀', navLabel('order'), about('d_wo'), c.woLangs ? num(c.woLangs) + ' ' + s('langs') : ''],
            ['tree.html', 'g-tree', '🌳', (NAV.TREE && (NAV.TREE[ui] || NAV.TREE.en)) || 'Language tree', about('d_tree'), ''],
            // The language-guessing game (polyglot.html), in the same 19 UI languages
            // (title, tagline from polyglot/i18n_src/<ui>.json, tag).
            (function () { var G = {"ja":["ことばハンター","世界のことばを 見て 当てよう！","ゲーム"],"ko":["단어 헌터","세계의 단어를 보고 맞혀 보자!","게임"],"zh":["词语猎人","看看世界的词语，猜猜是哪种语言！","游戏"],"yue":["字詞獵人","睇吓世界嘅字詞，估吓係咩語言！","遊戲"],"vi":["Thợ Săn Từ Ngữ","Nhìn từ ngữ — đoán xem là tiếng gì!","Trò chơi"],"th":["นักล่าคำศัพท์","ดูคำ แล้วทายว่าเป็นภาษาอะไร!","เกม"],"id":["Pemburu Kata","Lihat katanya — tebak bahasanya!","Permainan"],"hi":["शब्द शिकारी","शब्द देखो — भाषा पहचानो!","खेल"],"en":["Word Hunter","Look at the word — guess the language!","Game"],"de":["Wortjäger","Schau dir das Wort an – rate die Sprache!","Spiel"],"fr":["Chasseur de mots","Regarde le mot, devine la langue !","Jeu"],"it":["Cacciatore di parole","Guarda la parola, indovina la lingua!","Gioco"],"es":["Cazapalabras","¡Mira la palabra y adivina el idioma!","Juego"],"pt":["Caçador de Palavras","Olhe a palavra e adivinhe a língua!","Jogo"],"ru":["Охотник за словами","Посмотри на слово — угадай язык!","Игра"],"uk":["Мисливець за словами","Подивись на слово — вгадай мову!","Гра"],"ar":["صيّاد الكلمات","انظر إلى الكلمة — وخمّن اللغة!","لعبة"],"he":["צייד המילים","תסתכלו על המילה — נחשו את השפה!","משחק"],"sw":["Mwindaji wa Maneno","Tazama neno — kisia ni lugha gani!","Mchezo"]}, g = G[ui] || G.en;
                return ['polyglot.html?ui=' + (G[ui] ? ui : 'en'), 'g-game', '🎮', g[0], g[1], g[2]]; })()
        ];
        el('hub-maps').innerHTML = maps.map(function (m) {
            return '<a class="hub-map ' + m[1] + '" href="' + m[0] + '"><span class="m-ico" aria-hidden="true">' + m[2] + '</span>'
                + '<span class="m-name">' + esc(m[3]) + '</span><span class="m-desc">' + esc(m[4]) + '</span>'
                + (m[5] ? '<span class="m-num">' + esc(m[5]) + '</span>' : '') + '<span class="m-bg" aria-hidden="true">' + m[2] + '</span></a>';
        }).join('');
    }

    function renderToday() {
        var ids = Object.keys(D.words || {});
        var w = dayPick(ids, 1), ch = dayPick(D.han || [], 3), art = dayPick(D.trivia || [], 5);
        var mapOf = { wordmap: 'wordmap.html', hanmap: 'hanmap.html', namemap: 'namemap.html', timemap: 'timemap.html' };
        var h = '';
        if (w) h += '<a class="hub-card" href="wordmap.html#w=' + encodeURIComponent(w) + '"><span class="c-k">' + esc(s('wod')) + '</span>'
            + '<span class="c-big" aria-hidden="true">' + D.words[w] + '</span><span class="c-t">' + esc(wl(w)) + '</span>'
            + '<span class="c-btn">' + esc(s('open')) + '</span></a>';
        if (ch) h += '<a class="hub-card" href="hanmap.html#w=' + encodeURIComponent(ch) + '"><span class="c-k">' + esc(s('cod')) + '</span>'
            + '<span class="c-big c-han" lang="zh-Hant">' + esc(ch) + '</span><span class="c-s" lang="en">' + esc((D.hanGloss || {})[ch] || '') + '</span>'
            + '<span class="c-btn">' + esc(s('open')) + '</span></a>';
        if (art) h += '<a class="hub-card" href="' + mapOf[art.m] + '#trivia=' + encodeURIComponent(art.id) + '"><span class="c-k">' + esc(s('rod')) + '</span>'
            + '<span class="c-big" aria-hidden="true">' + art.i + '</span><span class="c-t">' + esc((I.trivia && I.trivia[art.id]) || art.id) + '</span></a>';
        h += '<a class="hub-card" href="wordmap.html?play=langle"><span class="c-k">' + esc(s('langle')) + '</span>'
            + '<span class="c-big" aria-hidden="true">🎯</span><span class="c-s">' + esc(s('langleS')) + '</span>'
            + '<span class="c-btn">' + esc(s('play')) + '</span></a>';
        el('hub-today').innerHTML = h;
    }

    var showAllCats = false;
    function renderCats() {
        var cats = D.cats || [];
        var shown = showAllCats ? cats : cats.slice(0, 4);
        el('hub-cats').innerHTML = shown.map(function (c) {
            return '<div class="hub-cat"><h4>' + esc((I.cats && I.cats[c.k]) || c.k) + '</h4><div class="hub-tiles">'
                + c.w.map(function (id) {
                    return '<a class="hub-tile" href="wordmap.html#w=' + encodeURIComponent(id) + '"><span class="t-e" aria-hidden="true">' + D.words[id]
                        + '</span><span class="t-l">' + esc(wl(id)) + '</span></a>';
                }).join('') + '</div></div>';
        }).join('');
        el('words-more').textContent = showAllCats ? s('less') : s('more');
        el('words-more').hidden = cats.length <= 4;
    }

    var readTab = 'all', showAllReads = false;
    function renderReads() {
        var tabs = [['all', s('allTab')], ['wordmap', navLabel('word')], ['hanmap', navLabel('han')], ['namemap', navLabel('name')], ['timemap', navLabel('time')]];
        el('reads-tabs').innerHTML = tabs.map(function (t) {
            return '<button type="button" data-tab="' + t[0] + '" aria-pressed="' + (t[0] === readTab) + '">' + esc(t[1]) + '</button>';
        }).join('');
        var mapOf = { wordmap: 'wordmap.html', hanmap: 'hanmap.html', namemap: 'namemap.html', timemap: 'timemap.html' };
        var list = (D.trivia || []).filter(function (a) { return readTab === 'all' || a.m === readTab; });
        // A different slice each day, so the section looks alive without a "popular" counter.
        var off = list.length ? (DAY * 13) % list.length : 0;
        list = list.slice(off).concat(list.slice(0, off));
        var n = showAllReads ? list.length : 12;
        el('hub-reads').innerHTML = list.slice(0, n).map(function (a) {
            return '<a class="hub-read" href="' + mapOf[a.m] + '#trivia=' + encodeURIComponent(a.id) + '"><span class="r-i" aria-hidden="true">' + a.i + '</span>'
                + '<span class="r-t">' + esc((I.trivia && I.trivia[a.id]) || a.id) + '<span class="r-m">' + esc(navLabel(({ wordmap: 'word', hanmap: 'han', namemap: 'name', timemap: 'time' })[a.m])) + '</span></span></a>';
        }).join('');
        el('reads-all').href = '/' + ui + '/trivia/';
    }

    function renderNews() {
        el('hub-news').innerHTML = (D.news || []).map(function (n) {
            return '<li><time datetime="' + n.d + '">' + n.d + '</time><a href="changelog.html" lang="en" dir="ltr" style="color:inherit;text-decoration:none">' + esc(n.t) + '</a></li>';
        }).join('');
    }

    // ---- search ----------------------------------------------------------------
    var hits = [], cur = -1;
    function fold(x) { return String(x || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
    function search(q) {
        q = fold(q.trim());
        var box = el('hub-results'), input = el('hub-q');
        if (!q) { box.hidden = true; input.setAttribute('aria-expanded', 'false'); return; }
        hits = [];
        Object.keys(D.words || {}).forEach(function (id) {
            var a = fold(wl(id)), b = fold(id);
            if (a.indexOf(q) >= 0 || b.indexOf(q) >= 0) hits.push({ s: a.indexOf(q) === 0 || b.indexOf(q) === 0 ? 0 : 1, h: 'wordmap.html#w=' + encodeURIComponent(id), e: D.words[id], t: wl(id), k: navLabel('word') });
        });
        (D.han || []).forEach(function (ch) {
            var g = fold((D.hanGloss || {})[ch]);
            if (ch === q || (q.length > 2 && g.indexOf(q) >= 0)) hits.push({ s: ch === q ? 0 : 2, h: 'hanmap.html#w=' + encodeURIComponent(ch), e: ch, t: (D.hanGloss || {})[ch] || ch, k: navLabel('han') });
        });
        var mapOf = { wordmap: 'wordmap.html', hanmap: 'hanmap.html', namemap: 'namemap.html', timemap: 'timemap.html' };
        (D.trivia || []).forEach(function (a) {
            var t = (I.trivia && I.trivia[a.id]) || '';
            if (q.length > 1 && fold(t).indexOf(q) >= 0) hits.push({ s: 3, h: mapOf[a.m] + '#trivia=' + encodeURIComponent(a.id), e: a.i, t: t, k: (NAV.TRIVIA && (NAV.TRIVIA[ui] || NAV.TRIVIA.en)) || 'Trivia' });
        });
        hits.sort(function (x, y) { return x.s - y.s; });
        hits = hits.slice(0, 30); cur = -1;
        box.innerHTML = hits.length ? hits.map(function (r, i) {
            return '<a role="option" id="hr' + i + '" href="' + r.h + '"><span class="r-e" aria-hidden="true">' + esc(r.e) + '</span><span>' + esc(r.t) + '</span><span class="r-k">' + esc(r.k) + '</span></a>';
        }).join('') : '<div class="r-none">' + esc(s('none')) + '</div>';
        box.hidden = false; input.setAttribute('aria-expanded', 'true');
    }
    function wireSearch() {
        var input = el('hub-q'), box = el('hub-results');
        input.addEventListener('input', function () { search(input.value); });
        input.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                if (!hits.length) return;
                e.preventDefault();
                cur = (cur + (e.key === 'ArrowDown' ? 1 : -1) + hits.length) % hits.length;
                box.querySelectorAll('a').forEach(function (a, i) { a.classList.toggle('on', i === cur); });
                var a = el('hr' + cur); if (a) { a.scrollIntoView({ block: 'nearest' }); input.setAttribute('aria-activedescendant', 'hr' + cur); }
            } else if (e.key === 'Enter') {
                var t = hits[cur >= 0 ? cur : 0]; if (t) location.href = t.h;
            } else if (e.key === 'Escape') { box.hidden = true; input.setAttribute('aria-expanded', 'false'); }
        });
        document.addEventListener('click', function (e) { if (!e.target.closest('.hub-search')) { box.hidden = true; input.setAttribute('aria-expanded', 'false'); } });
    }

    function renderStatic() {
        document.documentElement.lang = ui === 'yue' ? 'zh-HK' : ui;
        document.documentElement.dir = (ui === 'ar' || ui === 'he') ? 'rtl' : 'ltr';
        el('hub-intro').textContent = about('intro');
        el('hub-q').placeholder = s('q');
        el('hub-q').setAttribute('aria-label', s('q').replace(/…$/, ''));
        el('h-maps').textContent = about('h_maps') || 'Maps';
        el('h-today').textContent = s('today');
        el('h-words').textContent = s('words');
        el('h-reads').textContent = (NAV.TRIVIA && (NAV.TRIVIA[ui] || NAV.TRIVIA.en)) || 'Reads';
        el('reads-all').textContent = s('all');
        el('h-news').textContent = s('news');
        el('news-all').textContent = s('allNews');
        el('foot-text').textContent = about('n_index') || s('text');
        el('foot-text').href = '/' + ui + '/';
        el('foot-tree').textContent = (NAV.TREE && (NAV.TREE[ui] || NAV.TREE.en)) || 'Language tree';
        el('foot-changelog').textContent = s('changelog');
        el('foot-progress').textContent = s('progress');
        var nav = { 'nav-order-label': 'order', 'nav-word': 'word', 'nav-han': 'han', 'nav-name': 'name', 'nav-time': 'time' };
        Object.keys(nav).forEach(function (id) {
            var a = el(id); if (!a) return;
            var last = a.lastChild; if (last && last.nodeType === 3) last.nodeValue = navLabel(nav[id]);
        });
    }

    function renderAll() {
        renderStatic(); renderStats(); renderMaps(); renderToday(); renderCats(); renderReads(); renderNews();
        var q = el('hub-q'); if (q.value) search(q.value);
    }

    function loadLang(code, then) {
        var sc = document.createElement('script');
        sc.src = 'hub_i18n/' + code + '.js?v=' + (D.i18nV || '1');
        sc.onload = function () { I = window.HUB_I18N || {}; then(); };
        sc.onerror = function () { if (code !== 'en') loadLang('en', then); else then(); };
        document.head.appendChild(sc);
    }

    function wireLangSelect() {
        var sel = el('header-ui-lang');
        sel.innerHTML = UI_LIST.map(function (r) { return '<option value="' + r[0] + '">' + esc(r[1]) + '</option>'; }).join('');
        sel.value = ui;
        sel.addEventListener('change', function () {
            ui = norm(sel.value) || 'en';
            document.cookie = 'wm_uilang=' + encodeURIComponent(ui) + '; path=/; max-age=31536000; SameSite=Lax';
            loadLang(ui, renderAll);
        });
    }

    function boot() {
        wireLangSelect();
        wireSearch();
        el('words-more').addEventListener('click', function () { showAllCats = !showAllCats; renderCats(); });
        el('reads-tabs').addEventListener('click', function (e) {
            var b = e.target.closest('button[data-tab]'); if (!b) return;
            readTab = b.getAttribute('data-tab'); renderReads();
        });
        renderStatic(); renderStats(); renderMaps(); renderNews();
        loadLang(ui, renderAll);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
