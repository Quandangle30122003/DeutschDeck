/* =========================================================================
   DeutschDeck – Bài kiểm tra cuối chặng A2 (2 đề)
   Cấu trúc câu hỏi và phần nghe: xem data/exams-a1.js
   ========================================================================= */

DD.addExam({
  id: 'a2-1', level: 'A2', no: 1, minutes: 45,
  title: 'Kiểm tra cuối chặng A2 · Đề 1',
  desc: 'Công việc, sức khỏe, nhà ở, lễ hội, du lịch · bài đọc: trải nghiệm năm đầu ở Đức',
  sections: [
    {
      id: 'wort', title: 'Từ vựng', note: 'Chọn từ hoặc câu trả lời phù hợp.',
      items: [
        { t: 'mc', q: 'Ich habe morgen ein ___ bei einer Firma. Hoffentlich bekomme ich die Stelle!', a: 'Vorstellungsgespräch', o: ['Wochenende', 'Gehalt', 'Rezept'],
          x: 'das Vorstellungsgespräch = buổi phỏng vấn xin việc; die Stelle bekommen = được nhận vào làm.' },
        { t: 'mc', q: 'Mein Kollege ist heute nicht im Büro. Er ist auf einer ___ in Wien.', a: 'Dienstreise', o: ['Kantine', 'Werkstatt', 'Rechnung'],
          x: 'auf (einer) Dienstreise sein = đang đi công tác.' },
        { t: 'mc', q: 'Der Arzt hat mir ein ___ gegeben. Damit hole ich die Tabletten in der Apotheke.', a: 'Rezept', o: ['Pflaster', 'Fieber', 'Bett'],
          x: 'das Rezept = đơn thuốc; mang đơn đến hiệu thuốc (Apotheke) để lấy thuốc.' },
        { t: 'mc', q: 'Ich möchte mich bei Herrn Schmidt für das schöne Geschenk ___.', a: 'bedanken', o: ['verabreden', 'beschweren', 'ärgern'],
          x: 'sich bei jemandem für etwas bedanken = cảm ơn ai về điều gì. sich beschweren / sich ärgern đi với über, không đi với für.' },
        { t: 'mc', q: 'Am Samstag feiern wir den 60. ___ von meiner Oma.', a: 'Geburtstag', o: ['Feiertag', 'Urlaub', 'Ausflug'],
          x: 'den 60. Geburtstag feiern = mừng sinh nhật lần thứ 60.' },
        { t: 'mc', q: 'Ich wohne im vierten Stock. Ich nehme nie die Treppe, sondern immer den ___.', a: 'Aufzug', o: ['Flur', 'Keller', 'Garten'],
          x: 'der Aufzug = thang máy (thay cho die Treppe = cầu thang bộ).' },
        { t: 'mc', q: 'Im Herbst fallen die ___ von den Bäumen.', a: 'Blätter', o: ['Wolken', 'Berge', 'Sterne'],
          x: 'das Blatt → die Blätter = lá cây; mùa thu lá rụng.' },
        { t: 'mc', q: 'Ich lese die Nachrichten jeden Morgen in der ___ oder im Internet.', a: 'Zeitung', o: ['Fernbedienung', 'Kamera', 'Tastatur'],
          x: 'die Zeitung = báo. Fernbedienung = điều khiển TV, Tastatur = bàn phím.' },
        { t: 'mc', q: '„Können Sie mir bitte helfen?“ – „___“', a: 'Ja, gern. Was kann ich für Sie tun?',
          o: ['Nein, danke, ich bin satt.', 'Gute Besserung!', 'Herzlichen Glückwunsch!'],
          x: 'Đáp lại lời nhờ giúp đỡ: Ja, gern … (Vâng, sẵn lòng).' },
        { t: 'mc', q: 'Morgen fahre ich in Urlaub. Heute Abend muss ich noch meinen Koffer ___.', a: 'packen', o: ['besuchen', 'kochen', 'anrufen'],
          x: 'den Koffer packen = xếp đồ vào vali.' },
        { t: 'mc', q: 'Wenn man hohes Fieber hat, sollte man im ___ bleiben.', a: 'Bett', o: ['Büro', 'Kino', 'Schwimmbad'],
          x: 'im Bett bleiben = nằm nghỉ trên giường.' },
        { t: 'mc', q: 'Das Gegenteil von „leer“ ist ___.', a: 'voll', o: ['schwer', 'leicht', 'laut'],
          x: 'leer (trống, rỗng) ↔ voll (đầy).' },
        { t: 'mc', q: 'Ich habe meinen Schlüssel ___. Ich kann ihn nirgends finden.', a: 'verloren', o: ['gefunden', 'bekommen', 'geschenkt'],
          x: 'verlieren – verloren = làm mất; nirgends = không ở đâu cả.' },
        { t: 'mc', q: 'Bei der Bank: „Ich möchte ein ___ eröffnen.“', a: 'Konto', o: ['Paket', 'Ticket', 'Formular'],
          x: 'ein Konto eröffnen = mở tài khoản. (Formular thì ausfüllen = điền.)' }
      ]
    },
    {
      id: 'gram', title: 'Ngữ pháp', note: 'Chọn đáp án đúng hoặc điền một từ vào chỗ trống (gợi ý trong ngoặc).',
      items: [
        { t: 'mc', q: 'Ich gehe heute nicht zur Arbeit, ___ ich krank bin.', a: 'weil', o: ['deshalb', 'dass', 'denn'],
          x: 'weil mở câu phụ chỉ lý do, động từ (bin) đứng cuối. denn cũng là „vì“ nhưng giữ trật tự câu chính: … denn ich bin krank.', ref: 'nebensatz' },
        { t: 'mc', q: 'Ich bin krank. ___ bleibe ich heute zu Hause.', a: 'Deshalb', o: ['Weil', 'Dass', 'Denn'],
          x: 'deshalb (vì vậy) đứng đầu câu chiếm vị trí 1 → động từ (bleibe) đứng ngay sau.', ref: 'nebensatz' },
        { t: 'mc', q: 'Ich glaube, ___', a: 'dass er morgen kommt.', o: ['dass er kommt morgen.', 'dass kommt er morgen.', 'dass morgen kommt er.'],
          x: 'Trong câu phụ với dass, động từ chia đứng ở cuối câu.', ref: 'nebensatz' },
        { t: 'mc', q: '„Weißt du, ___ das Museum heute geöffnet ist?“ – „Ja, bis 18 Uhr.“', a: 'ob', o: ['wann', 'wo', 'wie'],
          x: 'Câu hỏi có/không (trả lời bằng Ja) khi hỏi gián tiếp dùng ob (liệu … có).', ref: 'indirekt' },
        { t: 'mc', q: 'Das Buch liegt auf ___ Tisch.', a: 'dem', o: ['den', 'der', 'das'],
          x: 'liegen trả lời câu hỏi Wo? (ở đâu) → giới từ hai cách + Dativ: auf dem Tisch.', ref: 'wechselpraep' },
        { t: 'mc', q: 'Ich lege das Buch auf ___ Tisch.', a: 'den', o: ['dem', 'der', 'die'],
          x: 'legen trả lời câu hỏi Wohin? (đặt đi đâu) → Akkusativ: auf den Tisch.', ref: 'wechselpraep' },
        { t: 'mc', q: 'Häng das Bild bitte an ___ Wand!', a: 'die', o: ['der', 'den', 'dem'],
          x: 'Treo bức tranh lên tường (Wohin?) → Akkusativ; die Wand giống cái → an die Wand.', ref: 'wechselpraep' },
        { t: 'fill', q: 'Gestern ___ ich leider nicht kommen. (können, Präteritum)', a: 'konnte',
          x: 'können ở Präteritum: ich konnte (bỏ Umlaut, thêm -te).', ref: 'praeteritum' },
        { t: 'fill', q: 'Als Kind ___ ich jeden Tag Milch trinken. (müssen, Präteritum)', a: 'musste',
          x: 'müssen ở Präteritum: ich musste (bỏ Umlaut, thêm -te).', ref: 'praeteritum' },
        { t: 'mc', q: 'Ich interessiere ___ für Musik.', a: 'mich', o: ['mir', 'sich', 'dich'],
          x: 'sich interessieren für: đại từ phản thân theo chủ ngữ ich → mich.', ref: 'reflexiv' },
        { t: 'mc', q: 'Ich putze ___ jeden Morgen die Zähne.', a: 'mir', o: ['mich', 'sich', 'mein'],
          x: 'Khi câu đã có tân ngữ Akkusativ (die Zähne), đại từ phản thân ở Dativ: ich putze mir die Zähne.', ref: 'reflexiv' },
        { t: 'mc', q: 'Berlin ist ___ als Hamburg.', a: 'größer', o: ['großer', 'am größten', 'mehr groß'],
          x: 'groß → größer (thêm Umlaut) … als = lớn hơn.', ref: 'komparativ' },
        { t: 'mc', q: 'Ich habe einen ___ Pullover gekauft.', a: 'warmen', o: ['warme', 'warmer', 'warmes'],
          x: 'einen + danh từ giống đực ở Akkusativ → tính từ đuôi -en: einen warmen Pullover.', ref: 'adjektiv' },
        { t: 'mc', q: 'Das ist ein ___ Auto.', a: 'neues', o: ['neue', 'neuer', 'neuen'],
          x: 'ein + danh từ giống trung (das Auto) ở Nominativ → tính từ đuôi -es: ein neues Auto.', ref: 'adjektiv' },
        { t: 'mc', q: 'An deiner Stelle ___ ich zum Arzt gehen.', a: 'würde', o: ['werde', 'wurde', 'wäre'],
          x: 'Lời khuyên „Ở vị trí bạn, tôi sẽ …“ → Konjunktiv II: würde + nguyên mẫu.', ref: 'konjunktiv2' },
        { t: 'mc', q: 'Ich bin immer so gestresst. Ich ___ gern mehr Zeit für meine Hobbys.', a: 'hätte', o: ['hatte', 'würde', 'wäre'],
          x: 'Mong ước ở hiện tại → Konjunktiv II của haben: ich hätte gern … (tôi ước có).', ref: 'konjunktiv2' },
        { t: 'mc', q: 'Die Pakete ___ morgen geliefert.', a: 'werden', o: ['wird', 'haben', 'worden'],
          x: 'Bị động: werden + Partizip II; chủ ngữ số nhiều (die Pakete) → werden geliefert.', ref: 'passiv' },
        { t: 'mc', q: 'Das ist der Mann, ___ ich gestern im Supermarkt gesehen habe.', a: 'den', o: ['der', 'dem', 'dessen'],
          x: 'der Mann là tân ngữ của sehen (ich habe ihn gesehen) → đại từ quan hệ ở Akkusativ: den.', ref: 'relativsatz' },
        { t: 'mc', q: 'Kannst du ___ bitte das Salz geben?', a: 'mir', o: ['mich', 'ich', 'mein'],
          x: 'geben: người nhận ở Dativ (mir), vật ở Akkusativ (das Salz).', ref: 'objekte' },
        { t: 'mc', q: 'Ich warte schon seit zwanzig Minuten ___ den Bus.', a: 'auf', o: ['für', 'an', 'mit'],
          x: 'warten auf + Akkusativ = chờ ai/cái gì.', ref: 'praep-verben' }
      ]
    },
    {
      id: 'lesen', title: 'Đọc hiểu', note: 'Đọc bài viết rồi trả lời câu hỏi.',
      text: {
        kind: 'Erfahrungsbericht', title: 'Mein erstes Jahr in Freiburg',
        p: [
          'Vor einem Jahr bin ich aus Vietnam nach Freiburg gekommen, weil ich hier eine Ausbildung als Krankenpflegerin mache. Am Anfang war alles neu und ziemlich schwierig für mich.',
          'Das größte Problem war die Sprache. In Hanoi habe ich ein Jahr lang Deutsch gelernt, aber im Krankenhaus haben die Kollegen sehr schnell gesprochen, und viele sprechen hier auch Dialekt. Deshalb habe ich am Anfang oft nur die Hälfte verstanden. Heute klappt es viel besser, denn ich besuche jeden Mittwochabend einen Deutschkurs an der Volkshochschule.',
          'Auch das Wetter war am Anfang schwierig. Im ersten Winter war mir immer kalt, und schon um halb fünf wurde es dunkel. Meine Mitbewohnerin Clara hat mir dann gezeigt, wo man günstige Winterjacken kaufen kann.',
          'Mit Clara wohne ich in einer Wohngemeinschaft (WG) in der Nähe vom Bahnhof. Wir kochen oft zusammen: Ich koche vietnamesische Gerichte, und Clara hat mir gezeigt, wie man Käsespätzle macht. Am Wochenende fahren wir manchmal mit dem Fahrrad in den Schwarzwald.',
          'Was mir in Deutschland gefällt? Die Busse und Züge sind meistens pünktlich, und vieles ist gut organisiert. Was ich vermisse? Natürlich meine Familie – und das Essen von meiner Mutter! Zum Glück kann ich jeden Sonntag per Video mit meinen Eltern sprechen.',
          'Nächstes Jahr möchte ich meine Prüfung machen und dann in Freiburg bleiben.',
          'Linh, 22'
        ]
      },
      items: [
        { t: 'mc', q: 'Warum ist Linh nach Freiburg gekommen?', a: 'Sie macht dort eine Ausbildung.',
          o: ['Sie studiert dort an der Universität.', 'Ihre Familie wohnt dort.', 'Sie hat dort Urlaub gemacht.'],
          x: '„… weil ich hier eine Ausbildung als Krankenpflegerin mache.“' },
        { t: 'tf', q: 'Linh hat in Vietnam noch nie Deutsch gelernt.', a: false,
          x: 'Falsch: „In Hanoi habe ich ein Jahr lang Deutsch gelernt.“' },
        { t: 'mc', q: 'Warum hat Linh im Krankenhaus am Anfang wenig verstanden?', a: 'Die Kollegen haben schnell und oft Dialekt gesprochen.',
          o: ['Die Kollegen haben nur Englisch gesprochen.', 'Sie hatte keine Zeit für einen Deutschkurs.', 'Sie war im ersten Winter oft krank.'],
          x: '„… die Kollegen [haben] sehr schnell gesprochen, und viele sprechen hier auch Dialekt.“' },
        { t: 'tf', q: 'Linh besucht jetzt einmal pro Woche einen Deutschkurs.', a: true,
          x: 'Richtig: „… ich besuche jeden Mittwochabend einen Deutschkurs.“' },
        { t: 'mc', q: 'Was war im ersten Winter für Linh schwierig?', a: 'Es war kalt und schon am Nachmittag dunkel.',
          o: ['Es hat nie geschneit.', 'Clara wollte ihr nicht helfen.', 'Die Züge waren oft unpünktlich.'],
          x: '„Im ersten Winter war mir immer kalt, und schon um halb fünf wurde es dunkel.“' },
        { t: 'tf', q: 'Linh und Clara kochen nie zusammen.', a: false,
          x: 'Falsch: „Wir kochen oft zusammen.“' },
        { t: 'mc', q: 'Was gefällt Linh in Deutschland?', a: 'Die Busse und Züge sind meistens pünktlich.',
          o: ['Das Essen ist besser als in Vietnam.', 'Im Winter ist es lange hell.', 'Die Menschen sprechen langsam.'],
          x: '„Die Busse und Züge sind meistens pünktlich, und vieles ist gut organisiert.“' },
        { t: 'tf', q: 'Linh möchte nach ihrer Prüfung in Freiburg bleiben.', a: true,
          x: 'Richtig: „Nächstes Jahr möchte ich meine Prüfung machen und dann in Freiburg bleiben.“' }
      ]
    },
    {
      id: 'hoeren', title: 'Nghe hiểu', note: 'Bấm Nghe để nghe từng đoạn (tối đa 2 lần), rồi trả lời câu hỏi.',
      clips: [
        { kind: 'Radio', title: 'Dự báo thời tiết',
          lines: [
            { v: 'f', t: 'Und nun das Wetter für morgen, Samstag. Am Vormittag ist es im Norden noch bewölkt, aber trocken. Ab Mittag scheint dann überall die Sonne. Die Temperaturen steigen auf 24 bis 27 Grad. Am Sonntag wird es kühler, und am Nachmittag gibt es Gewitter.' }
          ] },
        { kind: 'Telefonnachricht', title: 'Tin nhắn của chủ nhà',
          lines: [
            { v: 'f', t: 'Hallo Herr Nguyen, hier spricht Frau Krüger, Ihre Vermieterin. Am Mittwoch kommt der Handwerker und repariert die Heizung in Ihrer Wohnung. Er kommt zwischen acht und zehn Uhr. Wenn Sie nicht zu Hause sind, kann ich ihm die Tür aufmachen. Ich habe ja einen Schlüssel. Rufen Sie mich bitte bis Dienstagabend an. Danke und einen schönen Tag noch!' }
          ] },
        { kind: 'Gespräch', title: 'Hai đồng nghiệp nói về kỳ nghỉ',
          lines: [
            { s: 'Paul', v: 'm', t: 'Na, Mia, wie war dein Urlaub in Portugal?' },
            { s: 'Mia', v: 'f', t: 'Wunderschön! Wir waren zehn Tage in Lissabon und dann noch drei Tage am Meer.' },
            { s: 'Paul', v: 'm', t: 'Und das Wetter?' },
            { s: 'Mia', v: 'f', t: 'Super, nur am letzten Tag hat es geregnet. Aber das Hotel am Meer war leider ziemlich laut, weil direkt daneben eine Disko war.' },
            { s: 'Paul', v: 'm', t: 'Oh nein! Konntest du schlafen?' },
            { s: 'Mia', v: 'f', t: 'Nicht so gut. Ich habe mich an der Rezeption beschwert, und dann haben wir ein anderes Zimmer bekommen.' },
            { s: 'Paul', v: 'm', t: 'Und wohin fährst du nächstes Jahr?' },
            { s: 'Mia', v: 'f', t: 'Vielleicht nach Norwegen. Ich möchte mal in den Bergen wandern, nicht nur am Strand liegen.' }
          ] }
      ],
      items: [
        { t: 'mc', c: 0, q: 'Wie ist das Wetter morgen Nachmittag?', a: 'Sonnig.', o: ['Es regnet.', 'Es gibt Gewitter.', 'Es schneit.'],
          x: '„Ab Mittag scheint dann überall die Sonne.“ Gewitter là vào chiều Chủ nhật.' },
        { t: 'tf', c: 0, q: 'Am Sonntag wird es wärmer.', a: false,
          x: 'Falsch: „Am Sonntag wird es kühler …“' },
        { t: 'mc', c: 1, q: 'Was wird am Mittwoch repariert?', a: 'Die Heizung.', o: ['Die Tür.', 'Das Fenster.', 'Die Waschmaschine.'],
          x: '„… repariert die Heizung in Ihrer Wohnung.“' },
        { t: 'mc', c: 1, q: 'Was bietet Frau Krüger an?', a: 'Sie kann dem Handwerker die Tür aufmachen.',
          o: ['Sie bezahlt die Reparatur.', 'Sie repariert die Heizung selbst.', 'Sie bringt Herrn Nguyen einen neuen Schlüssel.'],
          x: '„Wenn Sie nicht zu Hause sind, kann ich ihm die Tür aufmachen.“' },
        { t: 'mc', c: 2, q: 'Wie lange war Mia insgesamt in Portugal?', a: '13 Tage.', o: ['10 Tage.', '3 Tage.', '2 Wochen.'],
          x: '„Wir waren zehn Tage in Lissabon und dann noch drei Tage am Meer.“ → 10 + 3 = 13 ngày.' },
        { t: 'tf', c: 2, q: 'Im Hotel am Meer war es sehr ruhig.', a: false,
          x: 'Falsch: „… das Hotel am Meer war leider ziemlich laut …“' },
        { t: 'mc', c: 2, q: 'Was hat Mia gemacht?', a: 'Sie hat sich an der Rezeption beschwert.',
          o: ['Sie ist in ein anderes Hotel gezogen.', 'Sie ist früher nach Hause geflogen.', 'Sie hat in der Disko gefeiert.'],
          x: '„Ich habe mich an der Rezeption beschwert, und dann haben wir ein anderes Zimmer bekommen.“ (đổi phòng, không đổi khách sạn)' }
      ]
    }
  ]
});

DD.addExam({
  id: 'a2-2', level: 'A2', no: 2, minutes: 45,
  title: 'Kiểm tra cuối chặng A2 · Đề 2',
  desc: 'Mua sắm, nhà hàng, môi trường, giải trí, lễ hội · bài đọc: một bài báo',
  sections: [
    {
      id: 'wort', title: 'Từ vựng', note: 'Chọn từ hoặc câu trả lời phù hợp.',
      items: [
        { t: 'mc', q: 'Die Hose ist leider zu klein. Kann ich sie ___?', a: 'umtauschen', o: ['verdienen', 'ausgeben', 'einladen'],
          x: 'umtauschen = đổi hàng (lấy cỡ khác).' },
        { t: 'mc', q: 'Im Restaurant: „Die ___, bitte!“ – „Zusammen oder getrennt?“', a: 'Rechnung', o: ['Speisekarte', 'Gabel', 'Vorspeise'],
          x: 'die Rechnung = hóa đơn; „Zusammen oder getrennt?“ = trả chung hay trả riêng?' },
        { t: 'mc', q: 'Ich habe mir beim Fußball das Bein ___.', a: 'gebrochen', o: ['gekämmt', 'geputzt', 'getrocknet'],
          x: 'sich das Bein brechen → gebrochen = bị gãy chân.' },
        { t: 'mc', q: 'Papier, Glas und Plastik kommen in verschiedene Tonnen. Wir ___ den Müll.', a: 'trennen', o: ['sparen', 'reparieren', 'verbrauchen'],
          x: 'den Müll trennen = phân loại rác.' },
        { t: 'mc', q: 'Meine Schwester hat geheiratet. Die ___ war wunderschön.', a: 'Hochzeit', o: ['Beerdigung', 'Prüfung', 'Taufe'],
          x: 'heiraten = kết hôn → die Hochzeit = đám cưới.' },
        { t: 'mc', q: 'Ich sehe nicht gern fern. Ich höre lieber ___.', a: 'Radio', o: ['Fernseher', 'Bildschirm', 'Foto'],
          x: 'Radio hören = nghe radio.' },
        { t: 'mc', q: 'In meiner Freizeit gehe ich gern ___. Ich liebe die Berge.', a: 'wandern', o: ['tauchen', 'surfen', 'segeln'],
          x: 'wandern = đi bộ đường dài, leo núi. tauchen, surfen, segeln là các môn dưới nước.' },
        { t: 'mc', q: 'Der Film war sehr ___. Wir haben die ganze Zeit gelacht.', a: 'lustig', o: ['traurig', 'langweilig', 'gefährlich'],
          x: 'lustig = vui, buồn cười → cười suốt.' },
        { t: 'mc', q: '„Ich habe die Prüfung bestanden!“ – „___“', a: 'Herzlichen Glückwunsch!', o: ['Gute Besserung!', 'Mein Beileid!', 'Guten Appetit!'],
          x: 'Chúc mừng ai: Herzlichen Glückwunsch! Mein Beileid = xin chia buồn.' },
        { t: 'mc', q: 'Ich möchte ein Zimmer für zwei Nächte ___.', a: 'reservieren', o: ['renovieren', 'putzen', 'einrichten'],
          x: 'ein Zimmer reservieren = đặt phòng.' },
        { t: 'mc', q: 'Die Sonne scheint und es ist 32 Grad. Es ist sehr ___.', a: 'heiß', o: ['neblig', 'kühl', 'kalt'],
          x: '32 độ, có nắng → heiß (nóng).' },
        { t: 'mc', q: 'Das Gegenteil von „billig“ ist ___.', a: 'teuer', o: ['schwer', 'langsam', 'ruhig'],
          x: 'billig (rẻ) ↔ teuer (đắt).' },
        { t: 'mc', q: 'Am Kiosk kaufe ich eine ___.', a: 'Zeitschrift', o: ['Waschmaschine', 'Wohnung', 'Reise'],
          x: 'die Zeitschrift = tạp chí, thường mua ở quầy báo (Kiosk).' },
        { t: 'mc', q: 'Ich muss am Montag um 8 Uhr beim Zahnarzt sein. Ich habe dort einen ___.', a: 'Termin', o: ['Unfall', 'Urlaub', 'Platz'],
          x: 'einen Termin haben = có lịch hẹn.' }
      ]
    },
    {
      id: 'gram', title: 'Ngữ pháp', note: 'Chọn đáp án đúng hoặc điền một từ vào chỗ trống (gợi ý trong ngoặc).',
      items: [
        { t: 'mc', q: '___ ich Zeit habe, gehe ich schwimmen.', a: 'Wenn', o: ['Als', 'Dass', 'Ob'],
          x: 'wenn = khi/nếu (việc lặp lại hoặc điều kiện ở hiện tại). als chỉ dùng cho một lần/một giai đoạn trong quá khứ.', ref: 'nebensatz' },
        { t: 'mc', q: '___ ich ein Kind war, habe ich in Hanoi gewohnt.', a: 'Als', o: ['Wenn', 'Wann', 'Ob'],
          x: 'Một giai đoạn duy nhất trong quá khứ (hồi còn nhỏ) → als.', ref: 'nebensatz' },
        { t: 'mc', q: 'Er sagt, dass er heute keine Zeit ___.', a: 'hat', o: ['hast', 'haben', 'habt'],
          x: 'Câu phụ với dass: động từ chia theo chủ ngữ er (hat) và đứng cuối.', ref: 'nebensatz' },
        { t: 'mc', q: 'Ich weiß nicht, ___ er heute kommt.', a: 'ob', o: ['als', 'weil', 'denn'],
          x: 'Không biết một điều có hay không → ob (liệu).', ref: 'indirekt' },
        { t: 'fill', q: 'Wo ist mein Handy? – Es liegt unter ___ Zeitung.', a: 'der',
          x: 'liegen (Wo?) → Dativ; die Zeitung giống cái → unter der Zeitung.', ref: 'wechselpraep' },
        { t: 'mc', q: 'Ich stelle die Flasche in ___ Kühlschrank.', a: 'den', o: ['dem', 'der', 'das'],
          x: 'stellen (Wohin?) → Akkusativ; der Kühlschrank → in den Kühlschrank.', ref: 'wechselpraep' },
        { t: 'mc', q: 'Ich lerne ___ einem Jahr Deutsch.', a: 'seit', o: ['vor', 'ab', 'für'],
          x: 'Việc bắt đầu trong quá khứ và vẫn đang tiếp diễn → seit + Dativ (seit einem Jahr), động từ ở hiện tại.', ref: 'lassen-seit' },
        { t: 'fill', q: 'Früher ___ ich in München. (wohnen, Präteritum)', a: 'wohnte',
          x: 'Động từ có quy tắc ở Präteritum: gốc + -te → ich wohnte.', ref: 'praeteritum' },
        { t: 'mc', q: 'Gestern ___ wir ins Kino gehen, aber das Kino war geschlossen.', a: 'wollten', o: ['wollen', 'wollte', 'gewollt'],
          x: 'Quá khứ (gestern) của wollen với wir: wir wollten.', ref: 'praeteritum' },
        { t: 'mc', q: 'Freust du ___ auf die Ferien?', a: 'dich', o: ['dir', 'sich', 'du'],
          x: 'sich freuen auf: đại từ phản thân ngôi du ở Akkusativ → dich.', ref: 'reflexiv' },
        { t: 'mc', q: '___ Jacke gefällt dir besser, die rote oder die blaue?', a: 'Welche', o: ['Welcher', 'Welches', 'Welchen'],
          x: 'die Jacke (giống cái, Nominativ) → welche.', ref: 'demonstrativ' },
        { t: 'mc', q: 'Ich ärgere mich ___ den Lärm.', a: 'über', o: ['auf', 'für', 'an'],
          x: 'sich ärgern über + Akkusativ = bực mình vì.', ref: 'praep-verben' },
        { t: 'mc', q: '„___ denkst du?“ – „An meine Prüfung.“', a: 'Woran', o: ['Worauf', 'Wofür', 'Worüber'],
          x: 'denken an → hỏi về sự vật/sự việc: wo(r) + an = Woran?', ref: 'praep-verben' },
        { t: 'mc', q: 'Ich schenke ___ eine Uhr.', a: 'meinem Vater', o: ['meinen Vater', 'mein Vater', 'meines Vaters'],
          x: 'Người nhận quà ở Dativ: der Vater → meinem Vater.', ref: 'objekte' },
        { t: 'mc', q: 'Ich suche einen Laptop mit einer ___ Tastatur.', a: 'großen', o: ['große', 'großer', 'großes'],
          x: 'mit + Dativ; sau einer (giống cái, Dativ) tính từ có đuôi -en: mit einer großen Tastatur.', ref: 'adjektiv' },
        { t: 'mc', q: 'Die ___ Kinder spielen im Garten.', a: 'kleinen', o: ['kleine', 'kleiner', 'kleines'],
          x: 'Sau mạo từ die ở số nhiều, tính từ luôn có đuôi -en: die kleinen Kinder.', ref: 'adjektiv' },
        { t: 'mc', q: 'Wenn ich mehr Geld ___, würde ich eine Weltreise machen.', a: 'hätte', o: ['habe', 'hatte', 'wäre'],
          x: 'Điều kiện không có thật ở hiện tại → Konjunktiv II: Wenn ich … hätte, würde ich …', ref: 'konjunktiv2' },
        { t: 'mc', q: 'In Österreich ___ Deutsch gesprochen.', a: 'wird', o: ['werden', 'ist', 'hat'],
          x: 'Bị động: werden + Partizip II; chủ ngữ Deutsch (số ít) → wird gesprochen.', ref: 'passiv' },
        { t: 'mc', q: 'Wie heißt die Frau, ___ neben dir wohnt?', a: 'die', o: ['der', 'den', 'das'],
          x: 'Đại từ quan hệ làm chủ ngữ (sie wohnt neben dir); die Frau giống cái → die.', ref: 'relativsatz' },
        { t: 'mc', q: 'Mein Auto ist kaputt. Ich lasse es in der Werkstatt ___.', a: 'reparieren', o: ['repariert', 'zu reparieren', 'reparierte'],
          x: 'lassen + động từ nguyên mẫu, không có zu: etwas reparieren lassen = mang đi sửa, nhờ người khác sửa.', ref: 'lassen-seit' }
      ]
    },
    {
      id: 'lesen', title: 'Đọc hiểu', note: 'Đọc bài báo rồi trả lời câu hỏi.',
      text: {
        kind: 'Zeitungsartikel', title: 'Reparieren statt wegwerfen: Das Repair-Café in der Neustadt',
        p: [
          'Ein Toaster, der nicht mehr funktioniert, eine Jacke mit einem Loch oder ein Fahrrad mit kaputtem Licht – viele Menschen werfen solche Sachen einfach weg und kaufen etwas Neues. Im Repair-Café in der Bremer Neustadt ist das anders: Hier werden kaputte Dinge repariert.',
          'Das Café gibt es seit drei Jahren. Es ist an jedem ersten Samstag im Monat von 14 bis 18 Uhr im Gemeindehaus geöffnet. Rund zwanzig Helferinnen und Helfer arbeiten dort ehrenamtlich, das heißt, sie bekommen kein Geld. Unter ihnen sind Elektriker, Schneiderinnen und Fahrradmechaniker, aber auch Rentner, die einfach gern basteln.',
          '„Wir reparieren nicht für die Leute, sondern mit ihnen“, erklärt die Organisatorin Petra Lange (58). „Die Besucher sollen lernen, wie sie ihre Sachen selbst reparieren können.“',
          'Die Reparatur ist kostenlos. Wer möchte, kann aber eine kleine Spende in eine Kasse werfen. Mit dem Geld kauft das Team Werkzeug und Ersatzteile. Außerdem gibt es Kaffee und Kuchen – den Kuchen backen Nachbarn aus der Straße.',
          'Nicht alles kann gerettet werden: Ungefähr sechzig Prozent der Geräte funktionieren nach dem Besuch wieder. „Das ist gut für die Umwelt und für den Geldbeutel“, sagt Petra Lange.',
          'Man muss sich nicht anmelden. Wer aber ein großes Gerät wie eine Waschmaschine reparieren lassen möchte, sollte vorher anrufen.'
        ]
      },
      items: [
        { t: 'mc', q: 'Was macht man im Repair-Café?', a: 'Man repariert kaputte Sachen.',
          o: ['Man kauft gebrauchte Sachen.', 'Man verkauft neue Geräte.', 'Man lernt Kuchen backen.'],
          x: '„Hier werden kaputte Dinge repariert.“' },
        { t: 'tf', q: 'Das Repair-Café ist jeden Samstag geöffnet.', a: false,
          x: 'Falsch: chỉ mở „an jedem ersten Samstag im Monat“ – thứ Bảy đầu tiên của mỗi tháng.' },
        { t: 'tf', q: 'Die Helferinnen und Helfer bekommen für ihre Arbeit kein Geld.', a: true,
          x: 'Richtig: „… arbeiten dort ehrenamtlich, das heißt, sie bekommen kein Geld.“' },
        { t: 'mc', q: 'Was ist Petra Lange wichtig?', a: 'Die Besucher sollen lernen, ihre Sachen selbst zu reparieren.',
          o: ['Die Helfer sollen möglichst schnell arbeiten.', 'Die Besucher sollen viel Geld spenden.', 'Die Besucher sollen neue Geräte kaufen.'],
          x: '„Wir reparieren nicht für die Leute, sondern mit ihnen … Die Besucher sollen lernen, wie sie ihre Sachen selbst reparieren können.“' },
        { t: 'mc', q: 'Wie viel kostet eine Reparatur?', a: 'Nichts, aber man kann etwas spenden.',
          o: ['Fünf Euro.', 'Man bezahlt nur die Ersatzteile.', 'Das hängt vom Gerät ab.'],
          x: '„Die Reparatur ist kostenlos. Wer möchte, kann aber eine kleine Spende in eine Kasse werfen.“' },
        { t: 'tf', q: 'Den Kuchen kaufen die Helfer in einer Bäckerei.', a: false,
          x: 'Falsch: „… den Kuchen backen Nachbarn aus der Straße.“' },
        { t: 'mc', q: 'Wie viele Geräte funktionieren nach dem Besuch wieder?', a: 'Ungefähr 60 Prozent.',
          o: ['Fast alle.', 'Ungefähr 20 Prozent.', 'Keine.'],
          x: '„Ungefähr sechzig Prozent der Geräte funktionieren nach dem Besuch wieder.“' },
        { t: 'tf', q: 'Wer eine Waschmaschine reparieren lassen möchte, sollte vorher anrufen.', a: true,
          x: 'Richtig: „Wer aber ein großes Gerät wie eine Waschmaschine reparieren lassen möchte, sollte vorher anrufen.“' }
      ]
    },
    {
      id: 'hoeren', title: 'Nghe hiểu', note: 'Bấm Nghe để nghe từng đoạn (tối đa 2 lần), rồi trả lời câu hỏi.',
      clips: [
        { kind: 'Durchsage', title: 'Thông báo ở sân bay',
          lines: [
            { v: 'f', t: 'Achtung, eine Information für alle Passagiere des Fluges nach Wien. Ihr Flug startet heute nicht von Gate B zwölf, sondern von Gate C sieben. Das Boarding beginnt in zwanzig Minuten. Bitte gehen Sie jetzt zum Gate.' }
          ] },
        { kind: 'Radio', title: 'Quảng cáo khóa học',
          lines: [
            { v: 'm', t: 'Sie möchten im neuen Jahr endlich gesünder leben? Dann kommen Sie zur Volkshochschule Mainz! Ab dem fünfzehnten Januar bieten wir neue Kurse an: Yoga für Anfänger, gesund kochen und Rückengymnastik. Die Kurse finden abends statt und kosten nur 60 Euro für zehn Termine. Anmelden können Sie sich online oder direkt bei uns im Büro.' }
          ] },
        { kind: 'Gespräch', title: 'Ở phòng khám',
          lines: [
            { s: 'Ärztin', v: 'f', t: 'Guten Tag, Herr Becker. Was fehlt Ihnen denn?' },
            { s: 'Herr Becker', v: 'm', t: 'Ich habe seit drei Tagen Halsschmerzen und Husten. Gestern hatte ich auch Fieber.' },
            { s: 'Ärztin', v: 'f', t: 'Ich schaue mal. Ihr Hals ist ziemlich rot. Das ist eine Erkältung, nichts Schlimmes. Ich schreibe Ihnen ein Rezept für einen Hustensaft.' },
            { s: 'Herr Becker', v: 'm', t: 'Muss ich auch Tabletten nehmen?' },
            { s: 'Ärztin', v: 'f', t: 'Nein, das ist nicht nötig. Trinken Sie viel Tee und bleiben Sie zwei, drei Tage zu Hause. Ich schreibe Sie bis Freitag krank.' },
            { s: 'Herr Becker', v: 'm', t: 'Vielen Dank, Frau Doktor.' }
          ] }
      ],
      items: [
        { t: 'mc', c: 0, q: 'Was hat sich geändert?', a: 'Das Gate.', o: ['Die Abflugzeit.', 'Das Ziel des Fluges.', 'Die Fluggesellschaft.'],
          x: '„Ihr Flug startet heute nicht von Gate B zwölf, sondern von Gate C sieben.“' },
        { t: 'mc', c: 0, q: 'Wann beginnt das Boarding?', a: 'In 20 Minuten.', o: ['Sofort.', 'In 12 Minuten.', 'In 7 Minuten.'],
          x: '„Das Boarding beginnt in zwanzig Minuten.“' },
        { t: 'mc', c: 1, q: 'Welcher Kurs wird NICHT genannt?', a: 'Schwimmen.', o: ['Yoga.', 'Gesund kochen.', 'Rückengymnastik.'],
          x: 'Các khóa được nhắc tới: „Yoga für Anfänger, gesund kochen und Rückengymnastik“ – không có bơi.' },
        { t: 'tf', c: 1, q: 'Ein Kurs kostet 60 Euro für zehn Termine.', a: true,
          x: 'Richtig: „… kosten nur 60 Euro für zehn Termine.“' },
        { t: 'mc', c: 2, q: 'Seit wann hat Herr Becker Halsschmerzen?', a: 'Seit drei Tagen.', o: ['Seit gestern.', 'Seit einer Woche.', 'Seit Freitag.'],
          x: '„Ich habe seit drei Tagen Halsschmerzen und Husten.“ (hôm qua là bị sốt)' },
        { t: 'tf', c: 2, q: 'Herr Becker soll Tabletten nehmen.', a: false,
          x: 'Falsch: hỏi có phải uống thuốc viên không, bác sĩ trả lời „Nein, das ist nicht nötig.“' },
        { t: 'mc', c: 2, q: 'Was rät die Ärztin?', a: 'Viel Tee trinken und zu Hause bleiben.', o: ['Sofort ins Krankenhaus gehen.', 'Morgen wieder arbeiten.', 'Viel Sport machen.'],
          x: '„Trinken Sie viel Tee und bleiben Sie zwei, drei Tage zu Hause.“' }
      ]
    }
  ]
});
