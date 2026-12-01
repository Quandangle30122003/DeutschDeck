/* =========================================================================
   DeutschDeck – Câu luyện thêm cho các bài ngữ pháp B1
   ========================================================================= */

DD.addExercises('n-dekl', [
  { type: 'choice', q: 'Ich habe mit dem ___ gesprochen. (der Student)', options: ['Student', 'Studenten', 'Students'], answer: 1, explain: 'n-Deklination: dem Studenten.' },
  { type: 'choice', q: 'Kennst du den ___? (der Herr)', options: ['Herr', 'Herrn', 'Herren'], answer: 1, explain: 'der Herr → den Herrn (số ít).' },
  { type: 'fill', q: 'Der Verwandt___ aus Polen kommt morgen.', answer: 'e', explain: 'der + Nom. → -e: der Verwandte.' },
  { type: 'fill', q: 'Sie ist eine Bekannt___ von mir.', answer: 'e', explain: 'eine + Nom. cái → -e.' },
  { type: 'choice', q: 'Ich habe ___ Neues gelernt.', options: ['etwas', 'etwas neues', 'das'], answer: 0, explain: 'etwas + tính từ viết hoa đuôi -es: etwas Neues.' },
  { type: 'choice', q: 'Wir helfen dem ___. (der Kunde)', options: ['Kunde', 'Kunden', 'Kundes'], answer: 1, explain: 'der Kunde → dem Kunden.' },
  { type: 'tf', q: 'Ich frage den Polizist.', answer: false, explain: '-ist thuộc n-Deklination: den Polizisten.' },
  { type: 'tf', q: 'Viele Deutsche fahren im Sommer nach Italien.', answer: true, explain: 'Số nhiều không mạo từ → -e – đúng.' }
]);

DD.addExercises('obwohl', [
  { type: 'fill', q: 'Er spielt Fußball, ___ er Schmerzen hat.', answer: 'obwohl', explain: 'Động từ cuối → obwohl.' },
  { type: 'fill', q: 'Er hat Schmerzen. ___ spielt er Fußball.', answer: 'Trotzdem', explain: 'Động từ ngay sau → Trotzdem.' },
  { type: 'choice', q: 'Sie geht zur Arbeit, ___ sie krank ist.', options: ['obwohl', 'trotzdem', 'weil'], answer: 0, explain: 'Kết quả ngược mong đợi + động từ cuối → obwohl.' },
  { type: 'choice', q: 'Es war kalt. Wir sind ___ schwimmen gegangen.', options: ['obwohl', 'trotzdem', 'deshalb'], answer: 1, explain: 'Trạng từ sau động từ → trotzdem.' },
  { type: 'order', q: 'Sắp xếp: "Mặc dù tôi mệt, tôi vẫn học."', words: ['Obwohl', 'ich', 'müde', 'bin,', 'lerne', 'ich'], answer: 'Obwohl ich müde bin, lerne ich', explain: 'Câu phụ trước → động từ câu chính ngay sau.' },
  { type: 'tf', q: 'Obwohl es regnet, wir gehen spazieren.', answer: false, explain: 'Phải là: …, gehen wir spazieren.' },
  { type: 'tf', q: 'Trotz des Regens sind wir gewandert.', answer: true, explain: 'trotz + Genitiv – đúng.' },
  { type: 'choice', q: 'Ich bin müde, ___ ich gut geschlafen habe.', options: ['trotzdem', 'obwohl', 'denn'], answer: 1, explain: 'Động từ cuối (habe) → obwohl.' }
]);

DD.addExercises('futur', [
  { type: 'fill', q: 'Wir ___ nächstes Jahr heiraten. (werden)', answer: 'werden', explain: 'wir werden.' },
  { type: 'fill', q: 'Ich werde dich morgen ___. (anrufen)', answer: 'anrufen', explain: 'Nguyên mẫu (không tách) ở cuối câu.' },
  { type: 'choice', q: 'Er ist nicht da. Er ___ wohl krank sein. (phỏng đoán)', options: ['wird', 'wurde', 'würde'], answer: 0, explain: 'Phỏng đoán hiện tại → Futur I: wird … sein.' },
  { type: 'choice', q: '"Er wird Arzt." nghĩa là:', options: ['Anh ấy sẽ là bác sĩ / trở thành bác sĩ', 'Anh ấy đã là bác sĩ', 'Anh ấy được bác sĩ khám'], answer: 0, explain: 'werden một mình = trở thành.' },
  { type: 'order', q: 'Sắp xếp: "Trong tương lai người máy sẽ giúp chúng ta."', words: ['In', 'Zukunft', 'werden', 'Roboter', 'uns', 'helfen'], answer: 'In Zukunft werden Roboter uns helfen', explain: 'werden vị trí 2, nguyên mẫu cuối.' },
  { type: 'tf', q: 'Ihr werdet das schaffen!', answer: true, explain: 'ihr werdet + nguyên mẫu – đúng.' },
  { type: 'tf', q: 'Morgen ich werde arbeiten.', answer: false, explain: 'Động từ vị trí 2: Morgen werde ich arbeiten.' },
  { type: 'fill', q: '___ du mir helfen? (werden – Futur)', answer: 'Wirst', explain: 'du wirst.' }
]);

DD.addExercises('konnektoren', [
  { type: 'choice', q: '___ du Fragen hast, ruf mich an!', options: ['Falls', 'Bevor', 'Nachdem'], answer: 0, explain: 'Điều kiện → Falls.' },
  { type: 'choice', q: '___ ich ins Bett gehe, putze ich mir die Zähne.', options: ['Während', 'Bevor', 'Falls'], answer: 1, explain: 'Trước khi → Bevor.' },
  { type: 'choice', q: 'Ich koche, ___ mein Mann den Tisch deckt.', options: ['während', 'bevor', 'da'], answer: 0, explain: 'Đồng thời → während.' },
  { type: 'fill', q: '___ der Zug Verspätung hatte, kamen wir zu spät. (vì – lý do đã biết)', answer: 'Da', accept: ['Weil'], explain: 'Da (hoặc Weil) + động từ cuối.' },
  { type: 'order', q: 'Sắp xếp: "Trước khi đi, tôi gọi cho bạn."', words: ['Bevor', 'ich', 'gehe,', 'rufe', 'ich', 'dich', 'an'], answer: 'Bevor ich gehe, rufe ich dich an', explain: 'Câu phụ trước → động từ câu chính ngay sau.' },
  { type: 'tf', q: 'Während des Films hat er geschlafen.', answer: true, explain: 'während + Genitiv – đúng.' },
  { type: 'tf', q: 'Falls es regnet, wir bleiben zu Hause.', answer: false, explain: 'Phải là: …, bleiben wir zu Hause.' },
  { type: 'choice', q: '___ andere noch überlegen, hat sie schon entschieden.', options: ['Während', 'Bevor', 'Falls'], answer: 0, explain: 'Đối lập → Während.' }
]);

DD.addExercises('zu-infinitiv', [
  { type: 'fill', q: 'Ich habe keine Zeit, dich ___. (besuchen – có zu)', answer: 'zu besuchen', explain: 'zu + nguyên mẫu.' },
  { type: 'fill', q: 'Es ist schön, früh ___. (aufstehen – có zu)', answer: 'aufzustehen', explain: 'Động từ tách: auf-zu-stehen.' },
  { type: 'choice', q: 'Er hat vergessen, ___.', options: ['die Tür abzuschließen', 'die Tür zu abschließen', 'die Tür abschließen'], answer: 0, explain: 'ab-zu-schließen.' },
  { type: 'choice', q: 'Wir möchten heute ins Kino ___.', options: ['zu gehen', 'gehen', 'gegangen'], answer: 1, explain: 'Sau Modalverb không dùng zu.' },
  { type: 'choice', q: 'Du ___ nicht zu warten. (không cần)', options: ['brauchst', 'musst', 'darfst'], answer: 0, explain: 'nicht brauchen + zu = không cần.' },
  { type: 'tf', q: 'Ich versuche, mehr Sport zu machen.', answer: true, explain: 'versuchen + zu – đúng.' },
  { type: 'tf', q: 'Ich kann gut zu kochen.', answer: false, explain: 'Sau können không dùng zu: Ich kann gut kochen.' },
  { type: 'order', q: 'Sắp xếp: "Tôi có hứng đi bơi."', words: ['Ich', 'habe', 'Lust,', 'schwimmen', 'zu', 'gehen'], answer: 'Ich habe Lust, schwimmen zu gehen', explain: 'zu đứng trước động từ nguyên mẫu cuối.' }
]);

DD.addExercises('konj2-verg', [
  { type: 'fill', q: 'Wenn ich Zeit gehabt ___, wäre ich gekommen.', answer: 'hätte', accept: ['haette'], explain: 'haben → hätte gehabt.' },
  { type: 'fill', q: 'Wenn du früher losgefahren ___, hättest du den Zug erreicht.', answer: 'wärst', accept: ['waerst', 'wärest'], explain: 'losfahren → sein → wärst.' },
  { type: 'choice', q: 'Ich ___ dir gern geholfen, aber ich war krank.', options: ['hätte', 'wäre', 'würde'], answer: 0, explain: 'helfen → haben → hätte geholfen.' },
  { type: 'choice', q: 'Du ___ mich anrufen sollen!', options: ['hättest', 'wärst', 'hattest'], answer: 0, explain: 'hätte + nguyên mẫu + sollen.' },
  { type: 'choice', q: 'Ohne deine Hilfe ___ ich die Prüfung nicht bestanden.', options: ['hätte', 'wäre', 'würde'], answer: 0, explain: 'bestehen → haben → hätte.' },
  { type: 'tf', q: 'Wäre ich doch zu Hause geblieben!', answer: true, explain: 'bleiben → sein → wäre … geblieben – đúng.' },
  { type: 'tf', q: 'Ich hätte gestern ins Kino gegangen.', answer: false, explain: 'gehen → sein: Ich wäre … gegangen.' },
  { type: 'fill', q: 'Das ___ ich nie gedacht! (haben – Konj. II)', answer: 'hätte', accept: ['haette'], explain: 'denken → haben → hätte gedacht.' }
]);

DD.addExercises('plusquam', [
  { type: 'fill', q: 'Als wir ankamen, ___ der Zug schon abgefahren. (sein)', answer: 'war', explain: 'abfahren → sein → war abgefahren.' },
  { type: 'fill', q: 'Nachdem er gefrühstückt ___, ging er zur Arbeit.', answer: 'hatte', explain: 'frühstücken → haben → hatte.' },
  { type: 'choice', q: 'Ich war müde, weil ich die ganze Nacht ___.', options: ['gearbeitet hatte', 'gearbeitet war', 'arbeitete hatte'], answer: 0, explain: 'arbeiten → haben → hatte gearbeitet.' },
  { type: 'choice', q: 'Nachdem wir ___, gingen wir spazieren.', options: ['gegessen hatten', 'gegessen waren', 'aßen hatten'], answer: 0, explain: 'Câu chính ở Präteritum → câu nachdem dùng Plusquamperfekt; essen dùng haben → hatten gegessen.' },
  { type: 'order', q: 'Sắp xếp: "Cô ấy đã đi rồi."', words: ['Sie', 'war', 'schon', 'gegangen'], answer: 'Sie war schon gegangen', explain: 'war + Partizip II cuối.' },
  { type: 'tf', q: 'Nachdem ich die Hausaufgaben gemacht hatte, sah ich fern.', answer: true, explain: 'Plusquamperfekt + Präteritum – đúng.' },
  { type: 'tf', q: 'Nachdem sie angekommen hatte, rief sie mich an.', answer: false, explain: 'ankommen → sein: Nachdem sie angekommen war, …' },
  { type: 'fill', q: 'Er hatte das Buch schon ___, als der Film kam. (lesen)', answer: 'gelesen', explain: 'Partizip II của lesen.' }
]);

DD.addExercises('genitiv', [
  { type: 'fill', q: 'Das ist das Haus ___ Familie Müller.', answer: 'der', explain: 'die Familie → Gen. der.' },
  { type: 'fill', q: 'Am Ende ___ Monats habe ich wenig Geld. (der Monat)', answer: 'des', explain: 'der Monat → des Monats.' },
  { type: 'choice', q: 'Die Farbe ___ ist schön.', options: ['des Autos', 'der Auto', 'dem Auto'], answer: 0, explain: 'das Auto → des Autos.' },
  { type: 'choice', q: 'Wegen ___ Erkältung bleibe ich zu Hause.', options: ['meiner', 'meines', 'meine'], answer: 0, explain: 'die Erkältung → meiner.' },
  { type: 'choice', q: 'Innerhalb ___ Woche müssen Sie antworten.', options: ['einer', 'eines', 'eine'], answer: 0, explain: 'die Woche → einer.' },
  { type: 'tf', q: 'Das ist Annas Fahrrad.', answer: true, explain: 'Tên riêng + s – đúng.' },
  { type: 'tf', q: 'Trotz das schlechte Wetter sind wir gefahren.', answer: false, explain: 'trotz + Genitiv: trotz des schlechten Wetters.' },
  { type: 'fill', q: 'Während ___ Pause trinken wir Kaffee. (die Pause)', answer: 'der', explain: 'während + Gen. → der Pause.' }
]);

DD.addExercises('kausal', [
  { type: 'choice', q: 'Ich habe Hunger, ___ esse ich ein Brot.', options: ['darum', 'denn', 'weil'], answer: 0, explain: 'Động từ ngay sau → darum.' },
  { type: 'choice', q: 'Ich esse ein Brot, ___ ich habe Hunger.', options: ['denn', 'deshalb', 'weil'], answer: 0, explain: 'Sau liên từ là chủ ngữ + động từ vị trí 2 → denn.' },
  { type: 'choice', q: 'Ich esse ein Brot, ___ ich Hunger habe.', options: ['denn', 'weil', 'darum'], answer: 1, explain: 'Động từ cuối → weil.' },
  { type: 'fill', q: 'Er kommt heute nicht. Er ist ___ im Urlaub. (giải thích lý do)', answer: 'nämlich', accept: ['naemlich'], explain: 'nämlich đứng sau động từ.' },
  { type: 'order', q: 'Sắp xếp: "Trời mưa, vì vậy chúng tôi ở nhà."', words: ['Es', 'regnet,', 'deswegen', 'bleiben', 'wir', 'zu', 'Hause'], answer: 'Es regnet, deswegen bleiben wir zu Hause', explain: 'deswegen vị trí 1 của vế sau → động từ ngay sau.' },
  { type: 'tf', q: 'Nämlich ich bin krank.', answer: false, explain: 'nämlich không đứng đầu câu: Ich bin nämlich krank.' },
  { type: 'tf', q: 'Er ist neu, daher kennt er niemanden.', answer: true, explain: 'daher → động từ ngay sau – đúng.' },
  { type: 'choice', q: '___ des Streiks fahren keine Busse.', options: ['Wegen', 'Weil', 'Denn'], answer: 0, explain: 'Trước cụm danh từ Genitiv → Wegen.' }
]);

DD.addExercises('partizip', [
  { type: 'fill', q: 'das weinend___ Kind (Nom., sau das)', answer: 'e', explain: 'das + Nom. → -e.' },
  { type: 'choice', q: 'Ich kaufe ein ___ Auto. (đã qua sử dụng: gebrauchen)', options: ['gebrauchtes', 'gebrauchendes', 'gebraucht'], answer: 0, explain: 'Bị động/đã hoàn thành → Partizip II + -es.' },
  { type: 'choice', q: 'Vorsicht, ___ Hund! (đang cắn: beißen)', options: ['beißender', 'gebissener', 'beißend'], answer: 0, explain: 'Đang diễn ra → Partizip I + -er (không mạo từ, Nom. đực).' },
  { type: 'fill', q: 'Die ___ Fenster lassen kalte Luft herein. (öffnen – đã được mở)', answer: 'geöffneten', accept: ['geoeffneten'], explain: 'Partizip II + -en (số nhiều sau die).' },
  { type: 'choice', q: '"die lachenden Kinder" nghĩa là:', options: ['những đứa trẻ đang cười', 'những đứa trẻ đã được cười', 'những đứa trẻ sẽ cười'], answer: 0, explain: 'Partizip I = đang diễn ra.' },
  { type: 'tf', q: 'Ich esse gern frisch gebackenes Brot.', answer: true, explain: 'Partizip II + -es (không mạo từ, Akk. trung) – đúng.' },
  { type: 'tf', q: 'Das gestohlen Fahrrad wurde gefunden.', answer: false, explain: 'Thiếu đuôi: das gestohlene Fahrrad.' },
  { type: 'fill', q: 'Wir suchen einen ___ Mitarbeiter. (erfahren, đuôi Akk.)', answer: 'erfahrenen', explain: 'einen + Akk. đực → -en.' }
]);

DD.addExercises('zweiteilig', [
  { type: 'choice', q: 'Er ist ___ intelligent, sondern auch fleißig.', options: ['nicht nur', 'sowohl', 'weder'], answer: 0, explain: 'nicht nur … sondern auch.' },
  { type: 'choice', q: 'Ich trinke weder Kaffee ___ Tee.', options: ['noch', 'oder', 'als auch'], answer: 0, explain: 'weder … noch.' },
  { type: 'fill', q: 'Je länger ich warte, ___ nervöser werde ich.', answer: 'desto', accept: ['umso'], explain: 'je … desto/umso.' },
  { type: 'choice', q: 'Wir fahren entweder mit dem Zug ___ mit dem Auto.', options: ['oder', 'noch', 'aber'], answer: 0, explain: 'entweder … oder.' },
  { type: 'choice', q: 'Das Hotel ist zwar alt, ___ sehr sauber.', options: ['aber', 'sondern', 'noch'], answer: 0, explain: 'zwar … aber.' },
  { type: 'tf', q: 'Ich habe weder Hunger noch keinen Durst.', answer: false, explain: 'weder … noch đã phủ định, bỏ "keinen": … noch Durst.' },
  { type: 'tf', q: 'Sowohl meine Mutter als auch mein Vater arbeiten im Krankenhaus.', answer: true, explain: 'sowohl … als auch – đúng.' },
  { type: 'order', q: 'Sắp xếp: "Càng luyện tập nhiều, bạn càng nói tốt hơn."', words: ['Je', 'mehr', 'du', 'übst,', 'desto', 'besser', 'sprichst', 'du'], answer: 'Je mehr du übst, desto besser sprichst du', explain: 'je … (động từ cuối), desto … (động từ ngay sau).' }
]);

DD.addExercises('partikeln', [
  { type: 'choice', q: 'Was ist ___ los? (hỏi thân mật, quan tâm)', options: ['denn', 'mal', 'ja'], answer: 0, explain: 'Câu hỏi quan tâm → denn.' },
  { type: 'choice', q: 'Du bist ___ ganz nass! (ngạc nhiên)', options: ['ja', 'mal', 'denn'], answer: 0, explain: 'Ngạc nhiên → ja.' },
  { type: 'choice', q: 'Ruf ___ an, wenn du Zeit hast! (thúc giục nhẹ)', options: ['doch', 'denn', 'eigentlich'], answer: 0, explain: 'Thúc giục nhẹ → doch.' },
  { type: 'choice', q: 'Kannst du ___ kurz helfen? (làm mềm yêu cầu)', options: ['mal', 'ja', 'denn'], answer: 0, explain: 'mal làm mềm yêu cầu.' },
  { type: 'choice', q: 'Wo wohnst du ___? (chuyển sang chủ đề mới)', options: ['eigentlich', 'ja', 'doch'], answer: 0, explain: 'Chuyển chủ đề → eigentlich.' },
  { type: 'tf', q: 'Das weißt du doch!', answer: true, explain: 'doch nhắc điều người nghe đã biết – đúng.' },
  { type: 'tf', q: 'Denn wo bist du?', answer: false, explain: 'Từ đệm không đứng đầu câu: Wo bist du denn?' }
]);

DD.addExercises('indem-sodass', [
  { type: 'choice', q: 'Man kann Geld sparen, ___ man selbst kocht.', options: ['indem', 'sodass', 'damit'], answer: 0, explain: 'Bằng cách → indem.' },
  { type: 'choice', q: 'Ich hatte Fieber, ___ ich nicht arbeiten konnte.', options: ['sodass', 'indem', 'obwohl'], answer: 0, explain: 'Kết quả → sodass.' },
  { type: 'fill', q: 'Der Film war so langweilig, ___ ich eingeschlafen bin.', answer: 'dass', explain: 'so …, dass.' },
  { type: 'order', q: 'Sắp xếp: "Tôi học từ mới bằng cách viết chúng ra."', words: ['Ich', 'lerne', 'Wörter,', 'indem', 'ich', 'sie', 'aufschreibe'], answer: 'Ich lerne Wörter, indem ich sie aufschreibe', explain: 'indem → động từ cuối.' },
  { type: 'tf', q: 'Er verbessert sein Deutsch, indem er viel liest.', answer: true, explain: 'indem + động từ cuối – đúng.' },
  { type: 'tf', q: 'Es war spät, sodass wir nahmen ein Taxi.', answer: false, explain: 'sodass → động từ cuối: …, sodass wir ein Taxi nahmen.' },
  { type: 'choice', q: 'Wie hast du so gut Deutsch gelernt? – ___ ich jeden Tag geübt habe.', options: ['Indem', 'Sodass', 'Damit'], answer: 0, explain: 'Trả lời "Wie?" → Indem.' }
]);

DD.addExercises('passiv-b1', [
  { type: 'fill', q: 'Das Rathaus ___ 1890 gebaut. (werden – Präteritum)', answer: 'wurde', explain: 'Bị động quá khứ → wurde.' },
  { type: 'fill', q: 'Die Rechnung muss bis Freitag bezahlt ___.', answer: 'werden', explain: 'Modalverb + Partizip II + werden.' },
  { type: 'choice', q: 'Die Briefe sind schon verschickt ___.', options: ['worden', 'geworden', 'werden'], answer: 0, explain: 'Perfekt bị động → worden.' },
  { type: 'choice', q: 'Die Stadt ___ im Krieg zerstört.', options: ['wurde', 'wird', 'worden'], answer: 0, explain: 'Sự kiện quá khứ → wurde.' },
  { type: 'order', q: 'Sắp xếp: "Bức tường đã được xây năm 1961."', words: ['Die', 'Mauer', 'wurde', '1961', 'gebaut'], answer: 'Die Mauer wurde 1961 gebaut', explain: 'wurde vị trí 2, Partizip II cuối.' },
  { type: 'tf', q: 'Das Problem kann schnell gelöst werden.', answer: true, explain: 'kann + Partizip II + werden – đúng.' },
  { type: 'tf', q: 'Das Haus ist renoviert geworden.', answer: false, explain: 'Perfekt bị động: ist renoviert worden.' },
  { type: 'fill', q: 'Die Fenster ___ gestern geputzt. (werden – Präteritum, số nhiều)', answer: 'wurden', explain: 'die Fenster → wurden.' }
]);

DD.addExercises('finalsatz', [
  { type: 'choice', q: 'Ich gehe früh ins Bett, ___ morgen fit zu sein.', options: ['um', 'damit', 'ohne'], answer: 0, explain: 'Cùng chủ ngữ + zu → um … zu.' },
  { type: 'choice', q: 'Ich gebe dir meine Nummer, ___ du mich anrufen kannst.', options: ['um', 'damit', 'statt'], answer: 1, explain: 'Chủ ngữ khác → damit.' },
  { type: 'fill', q: 'Er ging, ___ ein Wort zu sagen. (mà không)', answer: 'ohne', explain: 'ohne … zu.' },
  { type: 'fill', q: '___ zu lernen, spielt er Computerspiele. (thay vì)', answer: 'Statt', accept: ['Anstatt'], explain: '(An)statt … zu.' },
  { type: 'choice', q: 'Sie redet, als ob sie alles ___.', options: ['weiß', 'wüsste', 'wusste'], answer: 1, explain: 'als ob + Konjunktiv II → wüsste.' },
  { type: 'tf', q: 'Ich lerne Deutsch, damit ich in Deutschland arbeiten kann.', answer: true, explain: 'damit + động từ cuối – đúng.' },
  { type: 'tf', q: 'Ich spare Geld, um ich ein Auto kaufen kann.', answer: false, explain: 'um … zu không có chủ ngữ: um ein Auto zu kaufen (hoặc damit ich … kann).' },
  { type: 'order', q: 'Sắp xếp: "Anh ấy đi mà chúng tôi không để ý."', words: ['Er', 'ging,', 'ohne', 'dass', 'wir', 'es', 'merkten'], answer: 'Er ging, ohne dass wir es merkten', explain: 'ohne dass + động từ cuối (khác chủ ngữ).' }
]);

DD.addExercises('es-ausdruecke', [
  { type: 'fill', q: '___ regnet seit Stunden.', answer: 'Es', explain: 'Thời tiết → es.' },
  { type: 'choice', q: 'Wie ___ es dir? – Gut, danke.', options: ['geht', 'gibt', 'ist'], answer: 0, explain: 'Wie geht es dir?' },
  { type: 'choice', q: 'Hier gibt es ___ Supermarkt.', options: ['ein', 'einen', 'einem'], answer: 1, explain: 'es gibt + Akkusativ → einen.' },
  { type: 'fill', q: 'In dem Artikel geht es ___ die Umwelt.', answer: 'um', explain: 'es geht um + Akk.' },
  { type: 'choice', q: 'Es ist wichtig, pünktlich ___.', options: ['zu sein', 'sein', 'ist'], answer: 0, explain: 'Es ist + tính từ + zu + nguyên mẫu.' },
  { type: 'tf', q: 'Gibt hier viele Touristen.', answer: false, explain: 'Thiếu es: Es gibt hier … / Hier gibt es …' },
  { type: 'tf', q: 'Es tut mir leid.', answer: true, explain: 'Cụm cố định – đúng.' }
]);
