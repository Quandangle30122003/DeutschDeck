/* =========================================================================
   DeutschDeck – Câu luyện thêm cho các bài ngữ pháp A2
   ========================================================================= */

DD.addExercises('wechselpraep', [
  { type: 'choice', q: 'Ich hänge das Bild an ___ Wand.', options: ['die', 'der', 'den'], answer: 0, explain: 'hängen (hành động) → Wohin? → Akk.; die Wand → die.' },
  { type: 'choice', q: 'Das Bild hängt an ___ Wand.', options: ['die', 'der', 'dem'], answer: 1, explain: 'hängen (trạng thái) → Wo? → Dativ: der Wand.' },
  { type: 'choice', q: 'Ich ___ das Glas auf den Tisch.', options: ['stelle', 'stehe', 'liege'], answer: 0, explain: 'Akkusativ (den Tisch) → động từ hành động: stellen.' },
  { type: 'fill', q: 'Die Schuhe stehen unter ___ Bett.', answer: 'dem', explain: 'Wo? → Dativ; das Bett → dem.' },
  { type: 'fill', q: 'Setz dich bitte auf ___ Sofa!', answer: 'das', explain: 'setzen → Wohin? → Akk.; das Sofa → das.' },
  { type: 'choice', q: 'Die Katze ___ auf dem Sofa.', options: ['setzt', 'sitzt', 'setzen'], answer: 1, explain: 'Dativ → trạng thái: sitzen.' },
  { type: 'tf', q: 'Ich lege das Handy auf dem Tisch.', answer: false, explain: 'legen (hành động) → Akk.: auf den Tisch.' },
  { type: 'tf', q: 'Der Teppich liegt im Wohnzimmer.', answer: true, explain: 'liegen + Dativ (im = in dem) – đúng.' },
  { type: 'choice', q: 'Wohin hast du den Schlüssel gelegt? – ___ Schublade.', options: ['In der', 'In die', 'Im'], answer: 1, explain: 'Wohin? → Akk.; die Schublade → in die.' }
]);

DD.addExercises('wortbildung', [
  { type: 'fill', q: 'lesen → der ___ (độc giả)', answer: 'Leser', explain: 'Gốc + -er → der Leser.' },
  { type: 'fill', q: 'einladen → die ___ (lời mời)', answer: 'Einladung', explain: 'Gốc + -ung → die Einladung.' },
  { type: 'choice', q: 'Giống của "Wanderer"?', options: ['der', 'die', 'das'], answer: 0, explain: 'Người thực hiện, đuôi -er → der.' },
  { type: 'choice', q: 'Giống của "Lernen" (việc học)?', options: ['der', 'die', 'das'], answer: 2, explain: 'Động từ nguyên mẫu làm danh từ → das.' },
  { type: 'fill', q: 'die Zeitung → số nhiều: die ___', answer: 'Zeitungen', explain: '-ung → -ungen.' },
  { type: 'choice', q: 'spielen → người chơi (nữ):', options: ['die Spielerin', 'die Spielung', 'die Spielerinnen'], answer: 0, explain: '-er + -in → die Spielerin.' },
  { type: 'tf', q: 'Die Wohnung hat drei Zimmer.', answer: true, explain: 'wohnen → die Wohnung – đúng.' },
  { type: 'tf', q: 'Der Erholung am Meer war schön.', answer: false, explain: '-ung luôn giống cái: Die Erholung.' }
]);

DD.addExercises('adjektiv', [
  { type: 'fill', q: 'Das ist ein gut___ Restaurant.', answer: 'es', explain: 'ein + trung Nom. → -es.' },
  { type: 'fill', q: 'Ich habe einen neu___ Job.', answer: 'en', explain: 'einen (Akk. đực) → -en.' },
  { type: 'fill', q: 'Die klein___ Kinder spielen im Garten.', answer: 'en', explain: 'Số nhiều sau die → -en.' },
  { type: 'fill', q: 'Der rot___ Pullover gefällt mir.', answer: 'e', explain: 'der + Nom. → -e.' },
  { type: 'choice', q: 'Ich trinke gern ___ Tee. (schwarz, không mạo từ, Akk.)', options: ['schwarze', 'schwarzen', 'schwarzer'], answer: 1, explain: 'Không mạo từ, Akk. đực → -en (như den).' },
  { type: 'choice', q: 'Mit meiner ___ Schwester gehe ich ins Kino.', options: ['jüngere', 'jüngeren', 'jüngerer'], answer: 1, explain: 'Dativ sau meiner → -en.' },
  { type: 'choice', q: 'Das ist ___ Wein. (gut, không mạo từ, Nom.)', options: ['guter', 'gute', 'guten'], answer: 0, explain: 'Không mạo từ, Nom. đực → -er (như der).' },
  { type: 'tf', q: 'Ich wohne in einem alten Haus.', answer: true, explain: 'Dativ sau einem → -en – đúng.' },
  { type: 'tf', q: 'Sie hat eine schönen Stimme.', answer: false, explain: 'eine + Akk. cái → -e: eine schöne Stimme.' },
  { type: 'fill', q: 'Wir besichtigen die historisch___ Altstadt.', answer: 'e', explain: 'die (Akk. cái) → -e.' }
]);

DD.addExercises('konjunktiv2', [
  { type: 'fill', q: 'Wenn ich reich ___, würde ich reisen. (sein)', answer: 'wäre', accept: ['waere'], explain: 'Konjunktiv II của sein: wäre.' },
  { type: 'fill', q: '___ du mir bitte das Salz geben? (können – lịch sự)', answer: 'Könntest', accept: ['Koenntest'], explain: 'du könntest.' },
  { type: 'choice', q: 'Ihr ___ mehr schlafen. (lời khuyên)', options: ['solltet', 'sollt', 'solltest'], answer: 0, explain: 'ihr solltet.' },
  { type: 'choice', q: 'Ich ___ gern mehr Zeit für meine Familie.', options: ['hätte', 'habe', 'hatte'], answer: 0, explain: 'Mong ước → hätte.' },
  { type: 'choice', q: 'An deiner Stelle ___ ich einen Arzt anrufen.', options: ['würde', 'wurde', 'werde'], answer: 0, explain: 'Lời khuyên giả định → würde.' },
  { type: 'tf', q: 'Könnten Sie das bitte wiederholen?', answer: true, explain: 'Câu hỏi lịch sự với könnten – đúng.' },
  { type: 'tf', q: 'Ich würde gern eine Tasse Kaffee hätte.', answer: false, explain: 'Hoặc "Ich hätte gern …" hoặc "Ich würde gern … trinken", không dùng cả hai.' },
  { type: 'fill', q: 'Wir ___ am Sonntag ins Museum gehen. (können – đề xuất)', answer: 'könnten', accept: ['koennten'], explain: 'Đề xuất → wir könnten.' }
]);

DD.addExercises('nebensatz', [
  { type: 'order', q: 'Sắp xếp: "Tôi nghĩ rằng anh ấy đúng."', words: ['Ich', 'glaube,', 'dass', 'er', 'recht', 'hat'], answer: 'Ich glaube, dass er recht hat', explain: 'dass → động từ cuối.' },
  { type: 'order', q: 'Sắp xếp: "Khi trời đẹp, chúng tôi đi dạo."', words: ['Wenn', 'das', 'Wetter', 'schön', 'ist,', 'gehen', 'wir', 'spazieren'], answer: 'Wenn das Wetter schön ist, gehen wir spazieren', explain: 'Câu phụ trước → động từ câu chính ngay sau dấu phẩy.' },
  { type: 'choice', q: 'Er lernt Deutsch, ___ er in Berlin arbeiten möchte.', options: ['weil', 'deshalb', 'als'], answer: 0, explain: 'Động từ cuối (möchte) → weil.' },
  { type: 'choice', q: '___ ich gestern nach Hause kam, war niemand da.', options: ['Wenn', 'Als', 'Dass'], answer: 1, explain: 'Một lần trong quá khứ → als.' },
  { type: 'choice', q: '(Immer) ___ ich Kopfschmerzen habe, nehme ich eine Tablette.', options: ['wenn', 'als', 'weil'], answer: 0, explain: 'Lặp lại → wenn.' },
  { type: 'fill', q: 'Ich komme nicht, weil ich arbeiten ___. (müssen)', answer: 'muss', explain: 'Modalverb đứng cuối câu phụ.' },
  { type: 'tf', q: 'Ich bleibe zu Hause, weil ich bin krank.', answer: false, explain: 'Sau weil động từ cuối: weil ich krank bin.' },
  { type: 'tf', q: 'Es regnet, deshalb nehme ich einen Schirm.', answer: true, explain: 'deshalb → động từ ngay sau – đúng.' },
  { type: 'fill', q: 'Weißt du, dass Anna morgen ___? (ankommen)', answer: 'ankommt', explain: 'Động từ tách đứng liền ở cuối câu phụ: ankommt.' }
]);

DD.addExercises('reflexiv', [
  { type: 'fill', q: 'Du musst ___ beeilen!', answer: 'dich', explain: 'du → dich.' },
  { type: 'fill', q: 'Wir ___ uns auf das Wochenende. (sich freuen)', answer: 'freuen', explain: 'wir freuen uns.' },
  { type: 'choice', q: 'Ich putze ___ die Zähne.', options: ['mich', 'mir', 'sich'], answer: 1, explain: 'Đã có tân ngữ die Zähne → Dativ mir.' },
  { type: 'choice', q: 'Habt ihr ___ schon angemeldet?', options: ['euch', 'sich', 'uns'], answer: 0, explain: 'ihr → euch.' },
  { type: 'choice', q: 'Sie (cô ấy) ärgert ___ über den Lärm.', options: ['ihr', 'sich', 'sie'], answer: 1, explain: 'sie → sich.' },
  { type: 'order', q: 'Sắp xếp: "Ngày mai chúng ta gặp nhau ở quán cà phê."', words: ['Morgen', 'treffen', 'wir', 'uns', 'im', 'Café'], answer: 'Morgen treffen wir uns im Café', explain: 'Đại từ phản thân đứng ngay sau chủ ngữ.' },
  { type: 'tf', q: 'Ich habe mich gestern erkältet.', answer: true, explain: 'sich erkälten, Perfekt với haben – đúng.' },
  { type: 'tf', q: 'Zieh sich eine Jacke an!', answer: false, explain: 'Mệnh lệnh du → Zieh dir eine Jacke an!' }
]);

DD.addExercises('passiv', [
  { type: 'fill', q: 'Das Auto ___ repariert. (werden)', answer: 'wird', explain: 'das Auto → wird.' },
  { type: 'fill', q: 'Die Fenster werden ___. (putzen)', answer: 'geputzt', explain: 'Partizip II: geputzt.' },
  { type: 'choice', q: 'Im Restaurant ___ viel gekocht.', options: ['wird', 'werden', 'ist'], answer: 0, explain: 'Không có chủ ngữ số nhiều → wird.' },
  { type: 'choice', q: 'Chủ động: "Man baut hier ein Hotel." → Bị động:', options: ['Hier wird ein Hotel gebaut.', 'Hier baut ein Hotel.', 'Hier ist ein Hotel bauen.'], answer: 0, explain: 'man + động từ → werden + Partizip II.' },
  { type: 'fill', q: 'Die Briefe werden ___ dem Postboten gebracht.', answer: 'von', explain: 'Người thực hiện → von + Dativ.' },
  { type: 'tf', q: 'Die Pakete wird heute verschickt.', answer: false, explain: 'die Pakete (số nhiều) → werden.' },
  { type: 'tf', q: 'Hier werden Fahrräder vermietet.', answer: true, explain: 'werden + Partizip II – đúng.' },
  { type: 'order', q: 'Sắp xếp: "Ở đây người ta nói tiếng Đức."', words: ['Hier', 'wird', 'Deutsch', 'gesprochen'], answer: 'Hier wird Deutsch gesprochen', explain: 'werden vị trí 2, Partizip II cuối.' }
]);

DD.addExercises('objekte', [
  { type: 'order', q: 'Sắp xếp: "Tôi tặng mẹ một bó hoa."', words: ['Ich', 'schenke', 'meiner', 'Mutter', 'einen', 'Blumenstrauß'], answer: 'Ich schenke meiner Mutter einen Blumenstrauß', explain: 'Hai danh từ: Dativ trước Akkusativ.' },
  { type: 'choice', q: 'Zeigst du mir das Foto? – Ja, ich zeige ___.', options: ['es dir', 'dir es', 'es du'], answer: 0, explain: 'Hai đại từ: Akk. trước Dat.' },
  { type: 'choice', q: 'Ich erkläre ___ die Aufgabe. (các bạn – ihr)', options: ['euch', 'ihr', 'sie'], answer: 0, explain: 'Người nhận Dativ của ihr → euch.' },
  { type: 'fill', q: 'Bringst du ___ (ich) bitte einen Kaffee?', answer: 'mir', explain: 'Người nhận → Dativ mir.' },
  { type: 'choice', q: 'Ich leihe ___ mein Fahrrad. (anh ấy)', options: ['ihn', 'ihm', 'er'], answer: 1, explain: 'Người nhận → Dativ ihm.' },
  { type: 'tf', q: 'Ich gebe es ihm.', answer: true, explain: 'Hai đại từ: Akk. (es) trước Dat. (ihm) – đúng.' },
  { type: 'tf', q: 'Ich schicke den Brief meinem Bruder ihn.', answer: false, explain: 'Thừa đại từ: Ich schicke meinem Bruder den Brief / Ich schicke ihn meinem Bruder.' },
  { type: 'order', q: 'Sắp xếp: "Bạn có thể giới thiệu cho tôi một quyển sách không?"', words: ['Kannst', 'du', 'mir', 'ein', 'Buch', 'empfehlen'], answer: 'Kannst du mir ein Buch empfehlen', explain: 'Đại từ Dativ trước danh từ Akk.' }
]);

DD.addExercises('indirekt', [
  { type: 'order', q: 'Sắp xếp: "Bạn có biết khi nào bảo tàng mở cửa không?"', words: ['Weißt', 'du,', 'wann', 'das', 'Museum', 'öffnet'], answer: 'Weißt du, wann das Museum öffnet', explain: 'Động từ cuối câu phụ.' },
  { type: 'choice', q: 'Ich frage mich, ___ er morgen kommt.', options: ['ob', 'dass', 'wenn'], answer: 0, explain: 'Câu hỏi Ja/Nein gián tiếp → ob.' },
  { type: 'choice', q: 'Können Sie mir sagen, wo ___?', options: ['ist der Bahnhof', 'der Bahnhof ist', 'der Bahnhof'], answer: 1, explain: 'Động từ cuối câu.' },
  { type: 'fill', q: 'Sie möchte wissen, ___ viel das Zimmer kostet.', answer: 'wie', explain: 'Wie viel kostet …? → giữ "wie viel".' },
  { type: 'fill', q: 'Darf ich fragen, ___ Sie verheiratet sind?', answer: 'ob', explain: 'Câu hỏi Ja/Nein → ob.' },
  { type: 'tf', q: 'Ich weiß nicht, wo wohnt er.', answer: false, explain: 'Động từ cuối: … wo er wohnt.' },
  { type: 'tf', q: 'Wissen Sie, ob der Zug Verspätung hat?', answer: true, explain: 'ob + động từ cuối – đúng.' },
  { type: 'choice', q: 'Er fragt, ___ ich heiße.', options: ['was', 'wie', 'ob'], answer: 1, explain: 'Wie heißt du? → … wie ich heiße.' }
]);

DD.addExercises('lokal', [
  { type: 'choice', q: 'Ich gehe heute ___ Arzt.', options: ['beim', 'zum', 'im'], answer: 1, explain: 'Đến chỗ người → zu: zum Arzt.' },
  { type: 'choice', q: 'Ich war gestern ___ Arzt.', options: ['beim', 'zum', 'vom'], answer: 0, explain: 'Ở chỗ người → bei: beim Arzt.' },
  { type: 'fill', q: 'Wir fliegen ___ USA. (in + die)', answer: 'in die', explain: 'die USA (số nhiều) → in die USA.' },
  { type: 'choice', q: 'Sie kommt gerade ___ Supermarkt.', options: ['aus dem', 'vom', 'nach'], answer: 0, explain: 'Từ trong toà nhà ra → aus dem.' },
  { type: 'choice', q: 'Am Wochenende fahren wir ___ Berge.', options: ['in die', 'nach', 'an die'], answer: 0, explain: 'Lên núi → in die Berge.' },
  { type: 'fill', q: 'Ich bleibe heute ___ Hause.', answer: 'zu', explain: 'Ở nhà → zu Hause.' },
  { type: 'tf', q: 'Ich fahre zu Berlin.', answer: false, explain: 'Thành phố → nach Berlin.' },
  { type: 'tf', q: 'Wir gehen durch den Park.', answer: true, explain: 'durch + Akk. – đúng.' },
  { type: 'choice', q: 'Wir sind ___ Insel Rügen.', options: ['auf der', 'in der', 'an der'], answer: 0, explain: 'Đảo → auf der Insel.' }
]);

DD.addExercises('praep-verben', [
  { type: 'choice', q: 'Ich interessiere mich ___ Geschichte.', options: ['für', 'an', 'über'], answer: 0, explain: 'sich interessieren für.' },
  { type: 'choice', q: 'Sie hat Angst ___ Spinnen.', options: ['vor', 'von', 'für'], answer: 0, explain: 'Angst haben vor + Dativ.' },
  { type: 'fill', q: 'Wir sprechen ___ das Wetter.', answer: 'über', accept: ['ueber'], explain: 'sprechen über + Akk.' },
  { type: 'fill', q: '___ denkst du? – An meinen Urlaub. (hỏi vật)', answer: 'Woran', explain: 'wo + r + an → Woran.' },
  { type: 'choice', q: 'Ärgerst du dich über den Stau? – Ja, ich ärgere mich ___.', options: ['darüber', 'worüber', 'über ihn'], answer: 0, explain: 'Thay thế vật → da(r) + giới từ: darüber.' },
  { type: 'choice', q: 'Mit ___ telefonierst du? – Mit meiner Schwester.', options: ['was', 'wem', 'wen'], answer: 1, explain: 'Hỏi người, mit + Dativ → mit wem.' },
  { type: 'tf', q: 'Ich warte auf dich.', answer: true, explain: 'warten auf + Akk. – đúng.' },
  { type: 'tf', q: 'Ich träume über eine Weltreise.', answer: false, explain: 'träumen von + Dativ: von einer Weltreise.' }
]);

DD.addExercises('praeteritum', [
  { type: 'fill', q: 'Wir ___ den ganzen Abend. (tanzen)', answer: 'tanzten', explain: 'Có quy tắc: tanz-te-n.' },
  { type: 'fill', q: 'Er ___ ein Buch. (schreiben)', answer: 'schrieb', explain: 'schreiben → schrieb.' },
  { type: 'fill', q: 'Ich ___ ihn sofort. (erkennen)', answer: 'erkannte', explain: 'erkennen → erkannte (hỗn hợp).' },
  { type: 'choice', q: 'Als Kind ___ ich nicht schwimmen.', options: ['konnte', 'könnte', 'kann'], answer: 0, explain: 'Quá khứ của können → konnte.' },
  { type: 'choice', q: 'Sie ___ 2018 nach Kanada.', options: ['ging', 'gang', 'gehte'], answer: 0, explain: 'gehen → ging.' },
  { type: 'fill', q: 'Wir ___ lange am See. (bleiben)', answer: 'blieben', explain: 'bleiben → blieben.' },
  { type: 'tf', q: 'Gestern sah ich einen Unfall.', answer: true, explain: 'sehen → sah – đúng.' },
  { type: 'tf', q: 'Er kommte zu spät.', answer: false, explain: 'kommen bất quy tắc → kam.' },
  { type: 'fill', q: 'Du ___ damals viel Zeit. (haben)', answer: 'hattest', explain: 'haben → du hattest.' }
]);

DD.addExercises('demonstrativ', [
  { type: 'fill', q: 'Welch___ Bus fährt zum Bahnhof? (der Bus, Nom.)', answer: 'er', explain: 'welcher.' },
  { type: 'fill', q: 'Ich nehme dies___ Schuhe. (số nhiều, Akk.)', answer: 'e', explain: 'diese.' },
  { type: 'choice', q: 'In ___ Stadt wohnst du?', options: ['welcher', 'welche', 'welchem'], answer: 0, explain: 'in + Dativ (Wo?), die Stadt → welcher.' },
  { type: 'choice', q: 'Kennst du die Frau dort? – Ja, ___ ist meine Nachbarin.', options: ['der', 'die', 'das'], answer: 1, explain: 'die Frau → die.' },
  { type: 'choice', q: 'Wie findest du den Rock? – ___ finde ich toll!', options: ['Der', 'Den', 'Dem'], answer: 1, explain: 'Tân ngữ Akk. đực → Den.' },
  { type: 'tf', q: 'Dieses Buch ist sehr spannend.', answer: true, explain: 'das Buch → dieses – đúng.' },
  { type: 'tf', q: 'Mit dieser Bus fahre ich zur Arbeit.', answer: false, explain: 'mit + Dativ, der Bus → mit diesem Bus.' },
  { type: 'fill', q: 'Welch___ Farbe magst du? (die Farbe, Akk.)', answer: 'e', explain: 'welche.' }
]);

DD.addExercises('lassen-seit', [
  { type: 'fill', q: 'Wir ___ das Dach reparieren. (lassen)', answer: 'lassen', explain: 'wir lassen.' },
  { type: 'fill', q: 'Du ___ dir die Haare schneiden. (lassen)', answer: 'lässt', accept: ['laesst'], explain: 'du lässt.' },
  { type: 'choice', q: '___ er in Deutschland lebt, spricht er besser Deutsch.', options: ['Seitdem', 'Bis', 'Als'], answer: 0, explain: 'Từ khi (kéo dài đến nay) → Seitdem.' },
  { type: 'choice', q: 'Ich bleibe hier, ___ du zurückkommst.', options: ['bis', 'seit', 'wenn'], answer: 0, explain: 'Cho đến khi → bis.' },
  { type: 'choice', q: 'Meine Eltern ___ mich nicht allein reisen.', options: ['lassen', 'lässt', 'lasse'], answer: 0, explain: 'Cho phép → lassen (chủ ngữ số nhiều).' },
  { type: 'tf', q: 'Ich habe mein Auto waschen lassen.', answer: true, explain: 'Perfekt: hai nguyên mẫu – đúng.' },
  { type: 'tf', q: 'Seit ich in Hanoi wohne, ich fahre Motorrad.', answer: false, explain: 'Câu phụ đứng trước → động từ ngay sau dấu phẩy: …, fahre ich Motorrad.' },
  { type: 'order', q: 'Sắp xếp: "Đợi đến khi đèn xanh!"', words: ['Warte,', 'bis', 'die', 'Ampel', 'grün', 'ist'], answer: 'Warte, bis die Ampel grün ist', explain: 'bis → động từ cuối.' }
]);

DD.addExercises('relativsatz', [
  { type: 'fill', q: 'Das ist das Buch, ___ ich gerade lese.', answer: 'das', explain: 'das Buch, Akk. → das.' },
  { type: 'fill', q: 'Der Kollege, ___ ich das Buch gegeben habe, ist krank.', answer: 'dem', explain: 'geben jemandem (Dativ), đực → dem.' },
  { type: 'choice', q: 'Die Leute, ___ hier wohnen, sind nett.', options: ['die', 'denen', 'der'], answer: 0, explain: 'Chủ ngữ, số nhiều → die.' },
  { type: 'choice', q: 'Das ist die Firma, für ___ ich arbeite.', options: ['die', 'der', 'den'], answer: 0, explain: 'für + Akk., giống cái → die.' },
  { type: 'choice', q: 'Wie heißt der Mann, ___ du gestern getroffen hast?', options: ['der', 'den', 'dem'], answer: 1, explain: 'treffen + Akk. đực → den.' },
  { type: 'fill', q: 'Das ist die Stadt, in ___ ich studiert habe.', answer: 'der', explain: 'in + Dativ (Wo?), giống cái → der.' },
  { type: 'tf', q: 'Das ist der Arzt, der mir geholfen hat.', answer: true, explain: 'Chủ ngữ → der; động từ cuối – đúng.' },
  { type: 'tf', q: 'Ich kenne die Frau, die wohnt neben uns.', answer: false, explain: 'Động từ cuối mệnh đề quan hệ: …, die neben uns wohnt.' }
]);
