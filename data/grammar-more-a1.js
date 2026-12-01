/* =========================================================================
   DeutschDeck – Câu luyện thêm cho các bài ngữ pháp A1
   DD.addExercises(idBài, [ ...câu hỏi ]) – cùng định dạng với grammar-a1.js,
   thêm dạng { type:'tf', q:'Câu tiếng Đức', answer:true|false, explain }:
   người học đánh giá câu đúng hay sai ngữ pháp.
   ========================================================================= */

DD.addExercises('praesens', [
  { type: 'fill', q: 'Ich ___ aus Vietnam. (kommen)', answer: 'komme', explain: 'ich → đuôi -e.' },
  { type: 'fill', q: 'Sie (cô ấy) ___ in Köln. (arbeiten)', answer: 'arbeitet', explain: 'Gốc kết thúc -t → thêm e: sie arbeitet.' },
  { type: 'choice', q: 'Wir ___ Deutsch.', options: ['lernt', 'lernen', 'lerne'], answer: 1, explain: 'wir → đuôi -en.' },
  { type: 'fill', q: 'Du ___ sehr gut. (tanzen)', answer: 'tanzt', explain: 'Gốc tanz- kết thúc -z → du chỉ thêm -t.' },
  { type: 'fill', q: 'Er ___ jeden Tag Fahrrad. (fahren)', answer: 'fährt', accept: ['faehrt'], explain: 'fahren đổi a → ä ở er/sie/es.' },
  { type: 'fill', q: 'Was ___ du zum Frühstück? (essen)', answer: 'isst', explain: 'essen đổi e → i: du isst.' },
  { type: 'tf', q: 'Ihr seid meine Freunde.', answer: true, explain: 'sein: ihr seid – đúng.' },
  { type: 'tf', q: 'Er habt zwei Kinder.', answer: false, explain: 'haben: er hat (habt là ngôi ihr).' },
  { type: 'choice', q: 'Wo ___ ihr? – Wir wohnen in Berlin.', options: ['wohnt', 'wohnen', 'wohnst'], answer: 0, explain: 'ihr → đuôi -t.' }
]);

DD.addExercises('fragen', [
  { type: 'choice', q: '___ kommst du? – Aus Spanien.', options: ['Wo', 'Woher', 'Wohin'], answer: 1, explain: 'Hỏi xuất xứ → Woher.' },
  { type: 'choice', q: '___ fährst du am Wochenende? – Nach Hamburg.', options: ['Wohin', 'Woher', 'Wo'], answer: 0, explain: 'Hỏi nơi đi tới → Wohin.' },
  { type: 'choice', q: '___ ist das? – Das ist meine Lehrerin.', options: ['Was', 'Wer', 'Wie'], answer: 1, explain: 'Hỏi người → Wer.' },
  { type: 'fill', q: '___ beginnt der Kurs? – Um 9 Uhr.', answer: 'Wann', explain: 'Hỏi thời điểm → Wann.' },
  { type: 'order', q: 'Sắp xếp câu hỏi: "Bạn làm nghề gì?"', words: ['Was', 'sind', 'Sie', 'von', 'Beruf'], answer: 'Was sind Sie von Beruf', explain: 'Từ để hỏi (vị trí 1) – động từ (vị trí 2) – chủ ngữ.' },
  { type: 'order', q: 'Sắp xếp: "Ngày mai chúng tôi đi Wien."', words: ['Morgen', 'fahren', 'wir', 'nach', 'Wien'], answer: 'Morgen fahren wir nach Wien', explain: 'Morgen ở vị trí 1 → động từ fahren vị trí 2 → chủ ngữ wir sau động từ.' },
  { type: 'tf', q: 'Heute ich arbeite nicht.', answer: false, explain: 'Động từ phải ở vị trí 2: Heute arbeite ich nicht.' },
  { type: 'tf', q: 'Wohnst du in München?', answer: true, explain: 'Câu hỏi Ja/Nein: động từ đứng đầu – đúng.' },
  { type: 'choice', q: '___ kostet das Buch? – 12 Euro.', options: ['Wie viel', 'Wie alt', 'Wann'], answer: 0, explain: 'Hỏi giá → Wie viel (kostet …)?' }
]);

DD.addExercises('artikel', [
  { type: 'choice', q: '___ Zeitung liegt auf dem Tisch.', options: ['Der', 'Die', 'Das'], answer: 1, explain: 'die Zeitung (đuôi -ung).' },
  { type: 'choice', q: '___ Lehrer ist sehr nett.', options: ['Der', 'Die', 'Das'], answer: 0, explain: 'Người, đuôi -er → der Lehrer.' },
  { type: 'choice', q: '___ Brötchen ist frisch.', options: ['Der', 'Die', 'Das'], answer: 2, explain: '-chen → das Brötchen.' },
  { type: 'choice', q: 'Giống của "Kühlschrank" (kühl + der Schrank)?', options: ['der', 'die', 'das'], answer: 0, explain: 'Từ ghép lấy giống từ cuối: der Schrank → der Kühlschrank.' },
  { type: 'fill', q: 'Das ist ___ Uhr. (một – không xác định)', answer: 'eine', explain: 'die Uhr → eine.' },
  { type: 'fill', q: 'Ich habe ___ Zeit. (không có)', answer: 'keine', explain: 'die Zeit → keine.' },
  { type: 'choice', q: 'Das ist ein Sofa. ___ ist sehr bequem.', options: ['Er', 'Sie', 'Es'], answer: 2, explain: 'das Sofa → es.' },
  { type: 'tf', q: 'Das ist nicht ein Handy.', answer: false, explain: 'Phủ định "ein + danh từ" phải dùng kein: Das ist kein Handy.' },
  { type: 'tf', q: 'Die Freiheit ist wichtig.', answer: true, explain: '-heit → die – đúng.' },
  { type: 'choice', q: '___ Montag habe ich frei.', options: ['Am', 'Die', 'Das'], answer: 0, explain: 'Ngày trong tuần giống đực; "vào thứ Hai" = am Montag.' }
]);

DD.addExercises('plural', [
  { type: 'fill', q: 'ein Auto, drei ___', answer: 'Autos', explain: 'Đuôi nguyên âm / từ mượn → -s.' },
  { type: 'choice', q: 'der Stuhl → die ___', options: ['Stuhle', 'Stühle', 'Stühlen'], answer: 1, explain: '¨-e: die Stühle.' },
  { type: 'fill', q: 'eine Frau, zwei ___', answer: 'Frauen', explain: 'Giống cái → -en.' },
  { type: 'choice', q: 'das Kind → die ___', options: ['Kinde', 'Kinder', 'Kinds'], answer: 1, explain: '-er: die Kinder.' },
  { type: 'choice', q: 'die Mutter → die ___', options: ['Muttern', 'Mütter', 'Mutters'], answer: 1, explain: 'Đuôi -er, chỉ thêm Umlaut: die Mütter.' },
  { type: 'fill', q: 'ein Mädchen, viele ___', answer: 'Mädchen', accept: ['Maedchen'], explain: '-chen: số nhiều giữ nguyên.' },
  { type: 'tf', q: 'Ich habe zwei Brüdern.', answer: false, explain: 'Số nhiều của Bruder là die Brüder (không có -n ở Akkusativ).' },
  { type: 'tf', q: 'Die Studentinnen lernen zusammen.', answer: true, explain: '-in → -innen – đúng.' },
  { type: 'choice', q: 'das Haus → die ___', options: ['Hause', 'Häuser', 'Hausen'], answer: 1, explain: '¨-er: die Häuser.' }
]);

DD.addExercises('akkusativ', [
  { type: 'choice', q: 'Ich suche ___ Schlüssel.', options: ['der', 'den', 'dem'], answer: 1, explain: 'der Schlüssel, tân ngữ → den.' },
  { type: 'fill', q: 'Hast du ___ Bruder? (một)', answer: 'einen', explain: 'der Bruder → einen.' },
  { type: 'choice', q: 'Wir kaufen ___ Auto.', options: ['einen', 'ein', 'eine'], answer: 1, explain: 'das Auto: Akkusativ giữ nguyên ein.' },
  { type: 'choice', q: 'Kennst du die Lehrerin? – Ja, ich kenne ___.', options: ['sie', 'ihr', 'ihn'], answer: 0, explain: 'die Lehrerin → Akk. sie.' },
  { type: 'fill', q: 'Ich liebe ___. (bạn – du)', answer: 'dich', explain: 'du → Akk. dich.' },
  { type: 'fill', q: 'Er trinkt ___ Kaffee. (không … nào)', answer: 'keinen', explain: 'der Kaffee → keinen.' },
  { type: 'tf', q: 'Ich brauche einen Laptop.', answer: true, explain: 'der Laptop → einen – đúng.' },
  { type: 'tf', q: 'Wir besuchen der Onkel.', answer: false, explain: 'Tân ngữ Akk. đực: Wir besuchen den Onkel.' },
  { type: 'choice', q: 'Wen siehst du? – Ich sehe ___ Mann dort.', options: ['der', 'den', 'dem'], answer: 1, explain: 'Wen? → Akkusativ: den Mann.' }
]);

DD.addExercises('possessiv', [
  { type: 'choice', q: 'Ich heiße Tom. Das ist ___ Schwester.', options: ['mein', 'meine', 'meinen'], answer: 1, explain: 'die Schwester → meine.' },
  { type: 'choice', q: 'Wie heißt ___ Hund, Anna? (của bạn)', options: ['dein', 'deine', 'deinen'], answer: 0, explain: 'der Hund, Nom. → dein.' },
  { type: 'fill', q: 'Wir besuchen ___ Großeltern. (của chúng tôi)', answer: 'unsere', explain: 'Số nhiều → unsere.' },
  { type: 'choice', q: 'Lisa sucht ___ Handy.', options: ['sein', 'ihr', 'ihre'], answer: 1, explain: 'Người sở hữu Lisa → ihr; das Handy → ihr.' },
  { type: 'choice', q: 'Max liebt ___ Katze.', options: ['seine', 'ihre', 'sein'], answer: 0, explain: 'Người sở hữu Max → sein; die Katze → seine.' },
  { type: 'fill', q: 'Ich rufe ___ Vater an. (của tôi)', answer: 'meinen', explain: 'der Vater, Akk. → meinen.' },
  { type: 'tf', q: 'Kinder, wo ist euer Lehrer?', answer: true, explain: 'der Lehrer, Nom. → euer – đúng.' },
  { type: 'tf', q: 'Herr Schmidt, ist das ihre Tasche?', answer: false, explain: 'Xưng lịch sự viết hoa: Ihre Tasche (ihre = của cô ấy/của họ).' },
  { type: 'fill', q: 'Ich wohne bei ___ Tante. (của tôi, Dativ)', answer: 'meiner', explain: 'bei + Dativ, giống cái → meiner.' }
]);

DD.addExercises('modalverben', [
  { type: 'fill', q: 'Ich ___ heute nicht kommen. (können)', answer: 'kann', explain: 'können: ich kann.' },
  { type: 'fill', q: 'Du ___ mehr Wasser trinken. (müssen)', answer: 'musst', explain: 'müssen: du musst.' },
  { type: 'choice', q: '___ ich das Fenster öffnen? (xin phép)', options: ['Darf', 'Muss', 'Will'], answer: 0, explain: 'Xin phép → dürfen: Darf ich …?' },
  { type: 'fill', q: 'Wir ___ Pizza bestellen. (möchten)', answer: 'möchten', accept: ['moechten'], explain: 'wir möchten.' },
  { type: 'choice', q: 'Mein Bruder ___ Arzt werden. (ý định của anh ấy)', options: ['will', 'darf', 'soll'], answer: 0, explain: 'Ý định của bản thân → wollen.' },
  { type: 'order', q: 'Sắp xếp: "Bạn có thể giúp tôi không?"', words: ['Kannst', 'du', 'mir', 'helfen'], answer: 'Kannst du mir helfen', explain: 'Câu hỏi: Modalverb đứng đầu, động từ nguyên mẫu cuối.' },
  { type: 'tf', q: 'Er kannt sehr gut kochen.', answer: false, explain: 'er kann – Modalverb không có đuôi -t ở er/sie/es.' },
  { type: 'tf', q: 'Wir müssen morgen früh aufstehen.', answer: true, explain: 'Modalverb vị trí 2, aufstehen nguyên mẫu cuối – đúng.' },
  { type: 'choice', q: 'Im Museum ___ man nicht fotografieren.', options: ['darf', 'muss', 'möchte'], answer: 0, explain: 'Cấm → nicht dürfen.' }
]);

DD.addExercises('zeit', [
  { type: 'choice', q: '6:30 = ?', options: ['halb sechs', 'halb sieben', 'sechs halb'], answer: 1, explain: '6:30 = nửa tiếng trước 7 → halb sieben.' },
  { type: 'choice', q: '10:15 = ?', options: ['Viertel vor zehn', 'Viertel nach zehn', 'halb elf'], answer: 1, explain: '15 phút sau 10 → Viertel nach zehn.' },
  { type: 'fill', q: 'Wir fahren ___ Dezember nach Hause.', answer: 'im', explain: 'Tháng → im.' },
  { type: 'fill', q: '___ Abend gehe ich ins Kino.', answer: 'Am', explain: 'Buổi trong ngày → am.' },
  { type: 'fill', q: 'Der Laden ist ___ 18 Uhr geöffnet. (từ … trở đi)', answer: 'ab', explain: 'Bắt đầu từ → ab.' },
  { type: 'choice', q: '___ der Nacht schlafe ich.', options: ['Am', 'In', 'Um'], answer: 1, explain: 'Ngoại lệ: in der Nacht.' },
  { type: 'tf', q: 'Ich komme um Montag.', answer: false, explain: 'Ngày → am Montag; um dùng cho giờ.' },
  { type: 'tf', q: 'Sonntags schlafe ich lange.', answer: true, explain: 'sonntags = vào các Chủ nhật – đúng.' },
  { type: 'choice', q: '8:40 = ?', options: ['zwanzig vor neun', 'zwanzig nach acht', 'halb neun'], answer: 0, explain: '20 phút trước 9 → zwanzig vor neun.' }
]);

DD.addExercises('trennbar', [
  { type: 'order', q: 'Sắp xếp: "Tôi gọi điện cho mẹ."', words: ['Ich', 'rufe', 'meine', 'Mutter', 'an'], answer: 'Ich rufe meine Mutter an', explain: 'anrufen: phần chia vị trí 2, an cuối câu.' },
  { type: 'order', q: 'Sắp xếp: "Thứ Bảy chúng tôi đi mua sắm."', words: ['Am', 'Samstag', 'kaufen', 'wir', 'ein'], answer: 'Am Samstag kaufen wir ein', explain: 'Am Samstag vị trí 1, kaufen vị trí 2, ein cuối.' },
  { type: 'fill', q: 'Der Zug ___ um 8 Uhr ___. (abfahren) – viết "fährt ab"', answer: 'fährt ab', accept: ['faehrt ab'], explain: 'Der Zug fährt um 8 Uhr ab.' },
  { type: 'choice', q: 'Động từ nào tách được?', options: ['verstehen', 'aufräumen', 'erklären'], answer: 1, explain: 'auf- là tiền tố tách; ver-, er- không tách.' },
  { type: 'choice', q: 'Wann ___ du ___? (aufstehen)', options: ['stehst … auf', 'aufstehst … –', 'stehst … an'], answer: 0, explain: 'Wann stehst du auf?' },
  { type: 'choice', q: 'Ich muss jetzt ___.', options: ['aussteige', 'steige aus', 'aussteigen'], answer: 2, explain: 'Sau Modalverb → nguyên mẫu không tách ở cuối.' },
  { type: 'tf', q: 'Ich fernsehe am Abend.', answer: false, explain: 'Phải tách: Ich sehe am Abend fern.' },
  { type: 'tf', q: 'Kommst du heute mit?', answer: true, explain: 'mitkommen tách, mit ở cuối – đúng.' }
]);

DD.addExercises('perfekt', [
  { type: 'fill', q: 'Ich habe ein Buch ___. (lesen)', answer: 'gelesen', explain: 'lesen → gelesen (bất quy tắc).' },
  { type: 'fill', q: 'Wir haben Pizza ___. (essen)', answer: 'gegessen', explain: 'essen → gegessen.' },
  { type: 'choice', q: 'Sie ___ nach Japan geflogen.', options: ['hat', 'ist', 'habt'], answer: 1, explain: 'fliegen (di chuyển) → sein.' },
  { type: 'fill', q: 'Hast du mit Anna ___? (telefonieren)', answer: 'telefoniert', explain: 'Đuôi -ieren → không có ge-.' },
  { type: 'fill', q: 'Ich habe heute ___. (einkaufen)', answer: 'eingekauft', explain: 'Động từ tách có quy tắc: ein-ge-kauft.' },
  { type: 'choice', q: 'Er ___ zu Hause geblieben.', options: ['hat', 'ist', 'war'], answer: 1, explain: 'bleiben → sein.' },
  { type: 'fill', q: 'Ich habe das nicht ___. (verstehen)', answer: 'verstanden', explain: 'ver- → không ge-: verstanden.' },
  { type: 'tf', q: 'Ich habe nach Berlin gefahren.', answer: false, explain: 'fahren (di chuyển) → Ich bin nach Berlin gefahren.' },
  { type: 'tf', q: 'Gestern habe ich lange geschlafen.', answer: true, explain: 'schlafen dùng haben – đúng.' },
  { type: 'order', q: 'Sắp xếp: "Bạn đã làm gì vào cuối tuần?"', words: ['Was', 'hast', 'du', 'am', 'Wochenende', 'gemacht'], answer: 'Was hast du am Wochenende gemacht', explain: 'Từ hỏi – trợ động từ – chủ ngữ – … – Partizip II.' }
]);

DD.addExercises('dativ', [
  { type: 'choice', q: 'Ich komme aus ___ Schweiz.', options: ['die', 'der', 'dem'], answer: 1, explain: 'aus + Dativ; die Schweiz → der.' },
  { type: 'fill', q: 'Wir fahren ___ Bahnhof. (zu + dem)', answer: 'zum', explain: 'zu dem → zum.' },
  { type: 'fill', q: 'Sie geht ___ Post. (zu + der)', answer: 'zur', explain: 'zu der → zur.' },
  { type: 'choice', q: 'Ich spiele mit ___ Kindern.', options: ['die', 'den', 'dem'], answer: 1, explain: 'Dativ số nhiều → den (+n).' },
  { type: 'choice', q: 'Kannst du ___ helfen? (tôi)', options: ['mich', 'mir', 'ich'], answer: 1, explain: 'helfen + Dativ → mir.' },
  { type: 'fill', q: 'Das Essen schmeckt ___ sehr gut. (chúng tôi)', answer: 'uns', explain: 'schmecken + Dativ → uns.' },
  { type: 'tf', q: 'Ich wohne seit zwei Jahren in Wien.', answer: true, explain: 'seit + Dativ: zwei Jahren – đúng.' },
  { type: 'tf', q: 'Er fährt mit der Auto.', answer: false, explain: 'das Auto → mit dem Auto.' },
  { type: 'choice', q: 'Der Hund liegt unter ___ Tisch. (Wo?)', options: ['den', 'dem', 'der'], answer: 1, explain: 'Wo? → Dativ; der Tisch → dem.' }
]);

DD.addExercises('imperativ', [
  { type: 'fill', q: '(du) ___ mir bitte das Salz! (geben)', answer: 'Gib', explain: 'geben: du gibst → Gib!' },
  { type: 'fill', q: '(ihr) ___ eure Hausaufgaben! (machen)', answer: 'Macht', explain: 'ihr macht → Macht!' },
  { type: 'choice', q: '(Sie) ___ bitte hier!', options: ['Warten Sie', 'Wartet', 'Warte'], answer: 0, explain: 'Lịch sự: Warten Sie!' },
  { type: 'choice', q: '(du – lesen) ___ den Text laut!', options: ['Les', 'Lies', 'Liest'], answer: 1, explain: 'lesen: du liest → Lies!' },
  { type: 'choice', q: '(du – sein) ___ nicht traurig!', options: ['Sei', 'Bist', 'Seid'], answer: 0, explain: 'sein ở ngôi du → Sei!' },
  { type: 'order', q: 'Sắp xếp: "Con dọn phòng đi!"', words: ['Räum', 'bitte', 'dein', 'Zimmer', 'auf'], answer: 'Räum bitte dein Zimmer auf', explain: 'Động từ tách: Räum … auf!' },
  { type: 'tf', q: 'Schläfst gut!', answer: false, explain: 'Mệnh lệnh du bỏ -st và a→ä: Schlaf gut!' },
  { type: 'tf', q: 'Kommen Sie bitte herein!', answer: true, explain: 'Mệnh lệnh lịch sự – đúng.' }
]);

DD.addExercises('praet-sein-haben', [
  { type: 'fill', q: 'Wo ___ ihr gestern? (sein)', answer: 'wart', explain: 'ihr wart.' },
  { type: 'fill', q: 'Ich ___ keine Zeit. (haben)', answer: 'hatte', explain: 'ich hatte.' },
  { type: 'choice', q: 'Die Kinder ___ müde.', options: ['war', 'waren', 'wart'], answer: 1, explain: 'Số nhiều → waren.' },
  { type: 'fill', q: '___ du Angst? (haben)', answer: 'Hattest', explain: 'du hattest.' },
  { type: 'choice', q: 'Früher ___ wir einen Hund.', options: ['hatten', 'hattet', 'hatte'], answer: 0, explain: 'wir hatten.' },
  { type: 'tf', q: 'Er waren gestern im Büro.', answer: false, explain: 'er war.' },
  { type: 'tf', q: 'Hattest du gestern Geburtstag?', answer: true, explain: 'du hattest – đúng.' },
  { type: 'fill', q: 'Das Wetter ___ schön. (sein)', answer: 'war', explain: 'das Wetter (es) → war.' }
]);

DD.addExercises('komparativ', [
  { type: 'fill', q: 'Der Zug ist ___ als der Bus. (schnell)', answer: 'schneller', explain: '+er.' },
  { type: 'fill', q: 'Im Winter ist es ___ als im Herbst. (kalt)', answer: 'kälter', accept: ['kaelter'], explain: 'kalt → kälter (thêm Umlaut).' },
  { type: 'choice', q: 'Wer ist am ___ in deiner Familie? (jung)', options: ['jüngsten', 'jungsten', 'jüngeren'], answer: 0, explain: 'jung → am jüngsten.' },
  { type: 'choice', q: 'Der Mount Everest ist am ___.', options: ['hochsten', 'höchsten', 'höhersten'], answer: 1, explain: 'hoch → höher → am höchsten.' },
  { type: 'fill', q: 'Das Hotel liegt ___ am Bahnhof als das andere. (nah)', answer: 'näher', accept: ['naeher'], explain: 'nah → näher.' },
  { type: 'choice', q: 'Mein Handy ist genauso teuer ___ dein Handy.', options: ['als', 'wie', 'dass'], answer: 1, explain: '(genau)so … wie.' },
  { type: 'tf', q: 'Ich bin größer wie mein Bruder.', answer: false, explain: 'So sánh hơn dùng als: größer als.' },
  { type: 'tf', q: 'Am liebsten esse ich Pho.', answer: true, explain: 'gern → am liebsten – đúng.' }
]);

DD.addExercises('wuerde-datum', [
  { type: 'fill', q: 'Wir ___ gern ein Haus kaufen. (werden – mong muốn)', answer: 'würden', accept: ['wuerden'], explain: 'wir würden.' },
  { type: 'fill', q: 'Heute ist der ___ Oktober. (3.)', answer: 'dritte', explain: '3. → der dritte (bất quy tắc).' },
  { type: 'fill', q: 'Am ___ August fliege ich nach Hause. (20.)', answer: 'zwanzigsten', explain: 'Từ 20 trở lên: -sten.' },
  { type: 'choice', q: 'Der Wievielte ist heute? – Heute ist ___.', options: ['der zweite Mai', 'am zweiten Mai', 'zwei Mai'], answer: 0, explain: 'Hỏi ngày → der + số thứ tự (Nominativ).' },
  { type: 'choice', q: 'Ich habe ___ Geburtstag.', options: ['der elfte Juni', 'am elften Juni', 'im elften Juni'], answer: 1, explain: 'Vào ngày … → am + số thứ tự -en.' },
  { type: 'tf', q: 'Ich würde gern nach Italien fahren.', answer: true, explain: 'würde + nguyên mẫu cuối câu – đúng.' },
  { type: 'tf', q: 'Er würdet gern Pilot werden.', answer: false, explain: 'er würde.' },
  { type: 'fill', q: 'Das ist mein ___ Besuch in Berlin. (1. – đuôi -er)', answer: 'erster', explain: 'mein (Nom. đực) + tính từ đuôi -er: mein erster Besuch.' }
]);
