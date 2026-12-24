/* =========================================================================
   DeutschDeck – Bài kiểm tra cuối chặng B2 (2 đề, theo chủ đề Sicher! B2)
   Cấu trúc câu hỏi và phần nghe: xem data/exams-a1.js
   Bài đọc, lời thoại và câu hỏi đều tự biên soạn.
   ========================================================================= */

DD.addExam({
  id: 'b2-1', level: 'B2', no: 1, minutes: 60,
  title: 'Kiểm tra cuối chặng B2 · Đề 1',
  desc: 'Bạn bè, công việc, truyền thông, đô thị, ăn uống · bài đọc: bài báo về một ngôi nhà nhiều thế hệ',
  sections: [
    {
      id: 'wort', title: 'Từ vựng', note: 'Chọn từ phù hợp.',
      items: [
        { t: 'mc', q: 'Nach dem Abitur haben wir uns leider aus den ___ verloren.', a: 'Augen', o: ['Ohren', 'Händen', 'Füßen'],
          x: 'sich aus den Augen verlieren = mất liên lạc với nhau.' },
        { t: 'mc', q: 'Bei Fragen zum Vertrag ist Frau Lang Ihre ___.', a: 'Ansprechpartnerin', o: ['Belegschaft', 'Zuständigkeit', 'Kundschaft'],
          x: 'die Ansprechpartnerin = người phụ trách liên hệ. Belegschaft = toàn thể nhân viên, Zuständigkeit = phạm vi trách nhiệm, Kundschaft = khách hàng (nói chung).' },
        { t: 'mc', q: 'Gute Nachricht: Mein Urlaubsantrag wurde endlich ___.', a: 'genehmigt', o: ['befördert', 'delegiert', 'beauftragt'],
          x: 'einen Antrag genehmigen = phê duyệt đơn. befördern = thăng chức (người), delegieren = giao việc, beauftragen = thuê/ủy thác.' },
        { t: 'mc', q: 'Der Film war so ___, dass ich schon nach zehn Minuten wusste, wie er endet.', a: 'vorhersehbar', o: ['sehenswert', 'fesselnd', 'spannend'],
          x: 'vorhersehbar = dễ đoán. Ba từ còn lại đều là lời khen (đáng xem, lôi cuốn, hồi hộp).' },
        { t: 'mc', q: 'Die Nachricht war eine ___ – nichts davon war wahr.', a: 'Falschmeldung', o: ['Schlagzeile', 'Einschaltquote', 'Glaubwürdigkeit'],
          x: 'die Falschmeldung = tin giả. Schlagzeile = tít báo, Einschaltquote = tỉ lệ người xem, Glaubwürdigkeit = độ tin cậy.' },
        { t: 'mc', q: 'Nach dem Abitur weiß Mia noch nicht, was sie machen will. Sie ist noch völlig ___.', a: 'unentschlossen', o: ['zielstrebig', 'selbstständig', 'vorübergehend'],
          x: 'unentschlossen = do dự, chưa quyết. zielstrebig (có mục tiêu rõ ràng) mang nghĩa ngược lại.' },
        { t: 'mc', q: 'Ich drücke dir für dein Vorstellungsgespräch die ___!', a: 'Daumen', o: ['Hände', 'Finger', 'Zähne'],
          x: 'jemandem die Daumen drücken = chúc ai may mắn.' },
        { t: 'mc', q: 'Wegen der hohen Mieten wohnen viele Familien am Stadtrand und ___ jeden Tag in die Stadt.', a: 'pendeln', o: ['sanieren', 'abreißen', 'ausbauen'],
          x: 'pendeln = đi về hằng ngày (đi làm xa). sanieren = cải tạo, abreißen = phá dỡ, ausbauen = mở rộng.' },
        { t: 'mc', q: 'Nach der ___ leben die Kinder abwechselnd bei der Mutter und beim Vater.', a: 'Scheidung', o: ['Verlobung', 'Hochzeit', 'Partnerschaft'],
          x: 'die Scheidung = sự ly hôn → con cái sống luân phiên với bố và mẹ.' },
        { t: 'mc', q: 'Auf der Verpackung müssen alle ___ stehen, auch die Zusatzstoffe.', a: 'Inhaltsstoffe', o: ['Verbraucher', 'Genüsse', 'Mahlzeiten'],
          x: 'die Inhaltsstoffe = thành phần (của sản phẩm).' },
        { t: 'mc', q: 'Ich habe den Drucker zurückgebracht, weil er einen technischen ___ hatte.', a: 'Mangel', o: ['Umtausch', 'Auftrag', 'Aufpreis'],
          x: 'der Mangel = lỗi, khiếm khuyết. Umtausch = đổi hàng, Auftrag = đơn hàng, Aufpreis = phụ phí.' },
        { t: 'mc', q: 'Antibiotika sind ___: Man bekommt sie nur mit Rezept.', a: 'verschreibungspflichtig', o: ['rezeptfrei', 'ansteckend', 'chronisch'],
          x: 'verschreibungspflichtig = phải có đơn thuốc. rezeptfrei nghĩa ngược lại.' },
        { t: 'mc', q: 'In der Schweiz gibt es vier ___: Deutsch, Französisch, Italienisch und Rätoromanisch.', a: 'Amtssprachen', o: ['Mundarten', 'Fremdwörter', 'Redewendungen'],
          x: 'die Amtssprache = ngôn ngữ chính thức.' },
        { t: 'mc', q: 'Die Studierenden ___ Kritik an den hohen Mieten in der Stadt.', a: 'übten', o: ['stellten', 'trafen', 'nahmen'],
          x: 'Kritik üben an = phê bình (Funktionsverbgefüge).' }
      ]
    },
    {
      id: 'gram', title: 'Ngữ pháp', note: 'Chọn đáp án đúng hoặc điền một từ vào chỗ trống (gợi ý trong ngoặc).',
      items: [
        { t: 'mc', q: 'Das Buch? Ich gebe ___ morgen zurück.', a: 'es dir', o: ['dir es', 'es zu dir', 'dich es'],
          x: 'Hai đại từ: Akkusativ (es) đứng trước Dativ (dir).', ref: 'b2-mittelfeld' },
        { t: 'mc', q: 'Keine Sorge, das Fenster ___ schon geschlossen.', a: 'ist', o: ['wird', 'hat', 'wurde gerade'],
          x: 'Trạng thái (đã đóng rồi) → Zustandspassiv: sein + Partizip II.', ref: 'b2-zustandspassiv' },
        { t: 'mc', q: '___ des schlechten Wetters wurde das Konzert abgesagt.', a: 'Aufgrund', o: ['Weil', 'Dank', 'Obwohl'],
          x: 'aufgrund + Genitiv = do. weil/obwohl mở câu phụ; dank dùng cho lý do tích cực.', ref: 'b2-kausal-konsekutiv' },
        { t: 'fill', q: 'Der Text ist zu schwer, als dass ich ihn ohne Wörterbuch verstehen ___. (können)', a: 'könnte',
          x: 'zu …, als dass + Konjunktiv II: könnte.', ref: 'b2-kausal-konsekutiv' },
        { t: 'mc', q: 'Ich freue mich schon ___, dass du mich nächste Woche besuchst.', a: 'darauf', o: ['worauf', 'dafür', 'daran'],
          x: 'sich freuen auf (điều sắp đến) → từ chỉ dẫn darauf trước câu dass.', ref: 'b2-verweis' },
        { t: 'fill', q: '___ ich das Abitur gemacht hatte, bin ich für ein Jahr nach Kanada gegangen. (sau khi)', a: 'Nachdem',
          x: 'nachdem + Plusquamperfekt (hatte gemacht).', ref: 'b2-temporal' },
        { t: 'mc', q: '___ des Studiums hat er in einer Bar gearbeitet.', a: 'Während', o: ['Als', 'Wenn', 'Seit'],
          x: 'während + Genitiv (des Studiums). als, wenn là liên từ, cần câu phụ.', ref: 'b2-temporal' },
        { t: 'mc', q: 'Ich habe meinen Laptop ___.', a: 'reparieren lassen', o: ['repariert lassen', 'reparieren gelassen', 'zu reparieren lassen'],
          x: 'lassen + nguyên mẫu ở Perfekt: hat … reparieren lassen (Ersatzinfinitiv).', ref: 'b2-lassen' },
        { t: 'mc', q: 'Das Problem ___ leicht lösen.', a: 'lässt sich', o: ['wird sich', 'ist sich', 'kann sich'],
          x: 'sich lassen + nguyên mẫu = có thể được (= kann gelöst werden).', ref: 'b2-lassen' },
        { t: 'mc', q: 'Jonas ist noch nicht da. Er ___ den Bus verpasst haben.', a: 'wird', o: ['hat', 'ist', 'wurde'],
          x: 'Phỏng đoán về quá khứ → Futur II: wird … verpasst haben.', ref: 'b2-vermutung' },
        { t: 'mc', q: 'Der Schauspieler ___ sehr reich sein – das liest man jedenfalls in der Zeitung.', a: 'soll', o: ['will', 'muss', 'darf'],
          x: 'Thông tin nghe từ nguồn khác → sollen (nghe nói).', ref: 'b2-vermutung' },
        { t: 'fill', q: 'Wenn ich das gewusst ___, wäre ich früher gekommen. (haben)', a: 'hätte',
          x: 'Điều kiện không thật ở quá khứ: hätte + Partizip II.', ref: 'b2-konj2' },
        { t: 'mc', q: 'Er tut so, als ___ er alles.', a: 'wüsste', o: ['weiß', 'wusste', 'gewusst'],
          x: 'So sánh không thật: als + động từ Konjunktiv II đứng ngay sau (wüsste).', ref: 'b2-konj2' },
        { t: 'fill', q: 'Die Region ist stark ___ Tourismus abhängig. (giới từ + mạo từ)', a: 'vom',
          x: 'abhängig von + Dativ: von dem → vom.', ref: 'b2-adj-praep' },
        { t: 'mc', q: 'Ich habe keine Lust ___ Streit.', a: 'auf', o: ['an', 'für', 'nach'],
          x: 'die Lust auf + Akkusativ.', ref: 'b2-nomen-praep' },
        { t: 'mc', q: 'Die Sprecherin sagte, das Unternehmen ___ keine finanziellen Probleme.', a: 'habe', o: ['hat gehabt', 'haben', 'hätte gehabt'],
          x: 'Lời gián tiếp ở hiện tại → Konjunktiv I: es habe.', ref: 'b2-konj1' },
        { t: 'mc', q: 'Das ist das Beste, ___ du jetzt tun kannst.', a: 'was', o: ['das', 'wo', 'welches'],
          x: 'Sau so sánh nhất dùng như danh từ (das Beste) → was.', ref: 'b2-wer-was' },
        { t: 'mc', q: 'Je mehr man liest, ___ wird der Wortschatz.', a: 'desto größer', o: ['als größer', 'so groß', 'umso größer ist'],
          x: 'je + so sánh hơn …, desto + so sánh hơn + động từ.', ref: 'b2-vergleich' },
        { t: 'mc', q: 'Wir grillen am Samstag im Garten, ___ es regnet.', a: 'es sei denn', o: ['sofern', 'falls', 'damit'],
          x: 'es sei denn = trừ khi (trời mưa).', ref: 'b2-konditional' },
        { t: 'mc', q: 'Das Hotel war ___ teuer, aber das Essen war ausgezeichnet.', a: 'zwar', o: ['trotzdem', 'obwohl', 'dennoch'],
          x: 'zwar …, aber … = tuy … nhưng …', ref: 'b2-konzessiv' },
        { t: 'fill', q: 'Die neue Regel tritt am ersten März in ___.', a: 'Kraft',
          x: 'in Kraft treten = có hiệu lực.', ref: 'b2-fvg' },
        { t: 'mc', q: 'Hier ___ nicht geraucht.', a: 'wird', o: ['werden', 'ist', 'man'],
          x: 'Bị động không chủ ngữ: động từ luôn ở ngôi 3 số ít → wird geraucht.', ref: 'b2-passiv-alt' }
      ]
    },
    {
      id: 'lesen', title: 'Đọc hiểu', note: 'Đọc bài báo rồi trả lời câu hỏi.',
      text: {
        kind: 'Zeitungsartikel', title: 'Unter einem Dach: Jung und Alt in einem Freiburger Mehrgenerationenhaus',
        p: [
          'Als Ingrid Hoffmann vor drei Jahren ihren Mann verlor, wurde es still in ihrer großen Wohnung am Stadtrand. „Die Kinder wohnen weit weg, und plötzlich hatte ich tagelang mit niemandem gesprochen“, erzählt die 78-Jährige. Heute lebt sie in einem Mehrgenerationenhaus mitten in Freiburg – zusammen mit Familien, Studierenden und einer alleinerziehenden Mutter.',
          'Das Haus wurde vor fünf Jahren von einer Genossenschaft gebaut. Jede Partei hat ihre eigene Wohnung, doch es gibt auch einen großen Gemeinschaftsraum, eine Werkstatt und einen Garten, die alle nutzen dürfen. Einmal im Monat treffen sich die Bewohnerinnen und Bewohner, um gemeinsam Entscheidungen zu treffen – etwa darüber, wer sich um den Garten kümmert oder wann das nächste Fest stattfindet.',
          'Die Idee dahinter ist einfach: Alle sollen voneinander profitieren. Ingrid Hoffmann holt zweimal pro Woche die Kinder ihrer Nachbarin Sarah Klein vom Kindergarten ab. Dafür hilft ihr der Informatikstudent Jonas bei Problemen mit dem Computer und trägt ihr die schweren Einkäufe nach oben. „Ohne diese Unterstützung könnte ich als Alleinerziehende kaum Vollzeit arbeiten“, sagt Sarah Klein.',
          'Ganz ohne Konflikte geht es allerdings nicht. Manche ältere Bewohner beschweren sich über den Lärm, wenn die Kinder im Hof spielen, und nicht jeder hält sich an den Putzplan. „Am Anfang haben wir unterschätzt, wie viel Zeit die gemeinsame Organisation kostet“, gibt Jonas zu. Inzwischen gibt es für Streitfälle eine Ansprechpartnerin, die zwischen den Parteien vermittelt.',
          'Für Fachleute sind solche Projekte eine Antwort auf zwei Probleme gleichzeitig: Einerseits steigt die Zahl älterer Menschen, die allein leben, andererseits finden junge Familien in den Städten kaum noch bezahlbaren Wohnraum. In Mehrgenerationenhäusern sind die Mieten meist niedriger als auf dem freien Markt, weil die Genossenschaft keinen Gewinn machen will.',
          'Die Nachfrage ist entsprechend groß: Für jede freie Wohnung gibt es inzwischen über hundert Bewerbungen. Wer einziehen möchte, muss nicht nur die Miete bezahlen können, sondern sich auch aktiv an der Gemeinschaft beteiligen. Ingrid Hoffmann bereut ihren Umzug keinen Tag: „Ich fühle mich wieder gebraucht. Das ist das Schönste, was mir im Alter passieren konnte.“'
        ]
      },
      items: [
        { t: 'mc', q: 'Warum ist Ingrid Hoffmann umgezogen?', a: 'Nach dem Tod ihres Mannes fühlte sie sich sehr allein.',
          o: ['Ihre Wohnung war zu teuer geworden.', 'Ihre Kinder wollten in ihrer Nähe wohnen.', 'Sie brauchte eine Wohnung im Erdgeschoss.'],
          x: 'Sau khi chồng mất bà rất cô đơn: „… plötzlich hatte ich tagelang mit niemandem gesprochen“.' },
        { t: 'tf', q: 'Im Mehrgenerationenhaus teilen sich alle Bewohner eine große Wohnung.', a: false,
          x: 'Falsch: „Jede Partei hat ihre eigene Wohnung …“ – chỉ phòng sinh hoạt chung, xưởng và vườn là dùng chung.' },
        { t: 'mc', q: 'Worüber wird bei den monatlichen Treffen entschieden?', a: 'Über gemeinsame Aufgaben und Feste.',
          o: ['Über die Höhe der Mieten.', 'Darüber, wer neu einziehen darf.', 'Über die Öffnungszeiten des Kindergartens.'],
          x: '„… etwa darüber, wer sich um den Garten kümmert oder wann das nächste Fest stattfindet.“' },
        { t: 'tf', q: 'Ingrid Hoffmann hilft ihrer Nachbarin bei der Kinderbetreuung.', a: true,
          x: 'Richtig: „Ingrid Hoffmann holt zweimal pro Woche die Kinder ihrer Nachbarin Sarah Klein vom Kindergarten ab.“' },
        { t: 'mc', q: 'Was macht Jonas für Ingrid Hoffmann?', a: 'Er hilft ihr bei Computerproblemen und trägt ihre Einkäufe.',
          o: ['Er kocht jeden Tag für sie.', 'Er bringt sie regelmäßig zum Arzt.', 'Er bezahlt einen Teil ihrer Miete.'],
          x: '„… hilft ihr der Informatikstudent Jonas bei Problemen mit dem Computer und trägt ihr die schweren Einkäufe nach oben.“' },
        { t: 'mc', q: 'Welches Problem gibt es im Haus?', a: 'Nicht alle halten sich an den Putzplan.',
          o: ['Die Kinder dürfen nicht im Hof spielen.', 'Es gibt keinen Gemeinschaftsraum.', 'Die Genossenschaft will mehr Gewinn machen.'],
          x: '„… nicht jeder hält sich an den Putzplan.“ Ngoài ra một số người lớn tuổi phàn nàn về tiếng ồn.' },
        { t: 'tf', q: 'Für Konflikte gibt es inzwischen eine Person, die vermittelt.', a: true,
          x: 'Richtig: „Inzwischen gibt es für Streitfälle eine Ansprechpartnerin, die zwischen den Parteien vermittelt.“' },
        { t: 'mc', q: 'Warum sind die Mieten im Mehrgenerationenhaus meist niedriger?', a: 'Die Genossenschaft will keinen Gewinn machen.',
          o: ['Die Stadt bezahlt einen Teil der Miete.', 'Die Wohnungen sind kleiner als normal.', 'Die Bewohner arbeiten für die Genossenschaft.'],
          x: '„… weil die Genossenschaft keinen Gewinn machen will.“' },
        { t: 'tf', q: 'Wer im Haus wohnen möchte, muss sich auch für die Gemeinschaft engagieren.', a: true,
          x: 'Richtig: „… sondern sich auch aktiv an der Gemeinschaft beteiligen.“' }
      ]
    },
    {
      id: 'hoeren', title: 'Nghe hiểu', note: 'Bấm Nghe để nghe từng đoạn (tối đa 2 lần), rồi trả lời câu hỏi.',
      clips: [
        { kind: 'Nachrichten', title: 'Tin tức trên radio',
          lines: [
            { v: 'm', t: 'Berlin. Ab dem ersten Januar tritt ein neues Gesetz gegen Lebensmittelverschwendung in Kraft. Große Supermärkte dürfen genießbare Lebensmittel dann nicht mehr wegwerfen. Stattdessen müssen sie diese an gemeinnützige Organisationen wie die Tafeln abgeben. Verbraucherschützer begrüßen das Gesetz, kritisieren aber, dass kleinere Geschäfte davon ausgenommen sind. Der Handelsverband befürchtet dagegen zusätzliche Kosten für die Supermärkte.' }
          ] },
        { kind: 'Anrufbeantworter', title: 'Tin nhắn thoại từ công ty sửa chữa',
          lines: [
            { v: 'm', t: 'Guten Tag, Frau Berger, hier spricht Tobias Brandl von der Firma Heiztechnik Brandl. Sie hatten uns wegen Ihrer Heizung um einen Kostenvoranschlag gebeten. Unser Techniker hat sich die Anlage gestern angesehen: Die Pumpe muss ausgetauscht werden. Das kostet inklusive Arbeitszeit etwa dreihundertachtzig Euro. Wenn Sie einverstanden sind, könnten wir die Reparatur schon am Donnerstagvormittag durchführen. Da die Heizung noch keine zwei Jahre alt ist, sollten Sie aber vorher beim Hersteller nachfragen, ob die Gewährleistung die Kosten übernimmt. Rufen Sie uns bitte bis Mittwochmittag zurück, damit wir den Termin einplanen können. Vielen Dank und auf Wiederhören.' }
          ] },
        { kind: 'Interview', title: 'Phỏng vấn về phương ngữ trong giới trẻ',
          lines: [
            { s: 'Moderatorin', v: 'f', t: 'Herr Doktor Albers, Sie erforschen, wie junge Leute heute sprechen. Stimmt es, dass die Dialekte aussterben?' },
            { s: 'Dr. Albers', v: 'm', t: 'Ganz so dramatisch ist es nicht. Richtig ist, dass immer weniger Jugendliche einen starken Dialekt sprechen, vor allem in den Städten. Auf dem Land sieht es aber anders aus: Dort ist der Dialekt für viele junge Menschen ein wichtiger Teil ihrer Identität.' },
            { s: 'Moderatorin', v: 'f', t: 'Woran liegt es, dass in den Städten weniger Dialekt gesprochen wird?' },
            { s: 'Dr. Albers', v: 'm', t: 'Zum einen ziehen viele Menschen aus anderen Regionen in die Städte, und man braucht eine gemeinsame Sprache, um sich zu verständigen. Zum anderen haben viele Eltern früher geglaubt, dass ihre Kinder mit Dialekt in der Schule schlechtere Chancen hätten. Deshalb haben sie zu Hause Hochdeutsch gesprochen.' },
            { s: 'Moderatorin', v: 'f', t: 'Und stimmt das? Ist der Dialekt ein Nachteil?' },
            { s: 'Dr. Albers', v: 'm', t: 'Unsere Studien zeigen eher das Gegenteil. Kinder, die mit Dialekt und Hochdeutsch aufwachsen, lernen oft leichter Fremdsprachen, weil sie früh merken, dass man dieselbe Sache auf verschiedene Weise ausdrücken kann. Man kann sie also fast als zweisprachig bezeichnen.' }
          ] }
      ],
      items: [
        { t: 'mc', c: 0, q: 'Was dürfen große Supermärkte ab Januar nicht mehr?', a: 'Genießbare Lebensmittel wegwerfen.',
          o: ['Lebensmittel billiger verkaufen.', 'Lebensmittel an die Tafeln abgeben.', 'Sonntags öffnen.'],
          x: '„Große Supermärkte dürfen genießbare Lebensmittel dann nicht mehr wegwerfen.“' },
        { t: 'tf', c: 0, q: 'Verbraucherschützer finden es gut, dass das Gesetz für alle Geschäfte gilt.', a: false,
          x: 'Falsch: Họ hoan nghênh luật nhưng phê bình „… dass kleinere Geschäfte davon ausgenommen sind.“' },
        { t: 'mc', c: 1, q: 'Was muss an der Heizung gemacht werden?', a: 'Die Pumpe muss ersetzt werden.',
          o: ['Die ganze Heizung muss neu installiert werden.', 'Die Heizung muss nur gereinigt werden.', 'Ein Rohr muss repariert werden.'],
          x: '„Die Pumpe muss ausgetauscht werden.“ (austauschen = ersetzen = thay mới)' },
        { t: 'tf', c: 1, q: 'Die Reparatur kostet ungefähr 380 Euro.', a: true,
          x: 'Richtig: „Das kostet inklusive Arbeitszeit etwa dreihundertachtzig Euro.“' },
        { t: 'mc', c: 1, q: 'Was soll Frau Berger vor der Reparatur tun?', a: 'Beim Hersteller wegen der Gewährleistung nachfragen.',
          o: ['Einen zweiten Kostenvoranschlag einholen.', 'Die Heizung ausschalten.', 'Eine Anzahlung überweisen.'],
          x: '„… sollten Sie aber vorher beim Hersteller nachfragen, ob die Gewährleistung die Kosten übernimmt.“' },
        { t: 'mc', c: 2, q: 'Was sagt Dr. Albers über die Dialekte?', a: 'In den Städten sprechen weniger Jugendliche Dialekt, auf dem Land ist er noch wichtig.',
          o: ['Die Dialekte sind schon fast ausgestorben.', 'Jugendliche sprechen heute mehr Dialekt als früher.', 'Nur alte Menschen auf dem Land sprechen noch Dialekt.'],
          x: '„… immer weniger Jugendliche einen starken Dialekt sprechen, vor allem in den Städten.“ Ở nông thôn phương ngữ vẫn là „… ein wichtiger Teil ihrer Identität.“' },
        { t: 'tf', c: 2, q: 'Viele Eltern haben früher Hochdeutsch mit ihren Kindern gesprochen, weil sie Nachteile in der Schule befürchteten.', a: true,
          x: 'Richtig: „… dass ihre Kinder mit Dialekt in der Schule schlechtere Chancen hätten. Deshalb haben sie zu Hause Hochdeutsch gesprochen.“' },
        { t: 'mc', c: 2, q: 'Was zeigen die Studien von Dr. Albers?', a: 'Kinder mit Dialekt lernen oft leichter Fremdsprachen.',
          o: ['Kinder mit Dialekt haben schlechtere Noten.', 'Dialekt ist ein Nachteil im Beruf.', 'Kinder sollten nur Hochdeutsch lernen.'],
          x: '„Kinder, die mit Dialekt und Hochdeutsch aufwachsen, lernen oft leichter Fremdsprachen …“' }
      ]
    }
  ]
});

DD.addExam({
  id: 'b2-2', level: 'B2', no: 2, minutes: 60,
  title: 'Kiểm tra cuối chặng B2 · Đề 2',
  desc: 'Đại học, dịch vụ, sức khỏe, ngôn ngữ · bài đọc: bài báo về trào lưu tự đo lường cơ thể',
  sections: [
    {
      id: 'wort', title: 'Từ vựng', note: 'Chọn từ phù hợp.',
      items: [
        { t: 'mc', q: 'Für ein Medizinstudium braucht man einen sehr guten ___.', a: 'Notendurchschnitt', o: ['Studienplatz', 'Werdegang', 'Bildungsweg'],
          x: 'der Notendurchschnitt = điểm trung bình.' },
        { t: 'mc', q: 'Bis Ende des Semesters muss ich eine ___ über Klimapolitik schreiben.', a: 'Hausarbeit', o: ['Sprechstunde', 'Vorlesung', 'Immatrikulation'],
          x: 'eine Hausarbeit schreiben = viết tiểu luận.' },
        { t: 'mc', q: 'Ein Studium im Ausland kommt für mich nicht in ___ – es ist einfach zu teuer.', a: 'Frage', o: ['Anspruch', 'Kraft', 'Ordnung'],
          x: 'nicht in Frage kommen = không thể xem xét, không nằm trong lựa chọn.' },
        { t: 'mc', q: 'Die Prüfungsvorbereitung nimmt viel Zeit in ___.', a: 'Anspruch', o: ['Frage', 'Kraft', 'Verfügung'],
          x: 'in Anspruch nehmen = chiếm (thời gian).' },
        { t: 'mc', q: 'Ich hänge schon seit zwanzig Minuten in der ___, aber niemand nimmt ab.', a: 'Warteschleife', o: ['Wartezeit', 'Hotline', 'Zustellung'],
          x: 'in der Warteschleife hängen = phải chờ máy (khi gọi tổng đài).' },
        { t: 'mc', q: 'Die Garantie war schon abgelaufen, aber der Händler hat das Gerät aus ___ kostenlos repariert.', a: 'Kulanz', o: ['Gewährleistung', 'Reklamation', 'Erstattung'],
          x: 'aus Kulanz = vì châm chước (dù không bắt buộc).' },
        { t: 'mc', q: 'Unser Kundenservice ist rund um die Uhr ___.', a: 'erreichbar', o: ['abholbereit', 'unverbindlich', 'kostenpflichtig'],
          x: 'erreichbar = có thể liên lạc được.' },
        { t: 'mc', q: 'Lesen Sie vor der Einnahme bitte die ___.', a: 'Packungsbeilage', o: ['Reiseapotheke', 'Diagnose', 'Impfung'],
          x: 'die Packungsbeilage = tờ hướng dẫn sử dụng thuốc.' },
        { t: 'mc', q: 'Die Grippe ist sehr ___ – bleib lieber zu Hause!', a: 'ansteckend', o: ['chronisch', 'wirksam', 'rezeptfrei'],
          x: 'ansteckend = dễ lây.' },
        { t: 'mc', q: 'Regelmäßige Bewegung ___ vielen Krankheiten vor.', a: 'beugt', o: ['hält', 'sorgt', 'nimmt'],
          x: 'vorbeugen + Dativ = phòng ngừa: Bewegung beugt Krankheiten vor.' },
        { t: 'mc', q: 'Viele junge Leute benutzen ___ wie „Meeting“ oder „Feedback“.', a: 'Anglizismen', o: ['Mundarten', 'Dialekte', 'Sprichwörter'],
          x: 'der Anglizismus = từ mượn tiếng Anh.' },
        { t: 'mc', q: 'Wir haben alles versucht, aber alle Versuche blieben ___.', a: 'erfolglos', o: ['fehlerfrei', 'unverständlich', 'empfehlenswert'],
          x: 'erfolglos bleiben = không thành công.' },
        { t: 'mc', q: 'Er ist ziemlich ___: Er steht jeden Morgen eine Stunde vor dem Spiegel.', a: 'eitel', o: ['taktvoll', 'gleichgesinnt', 'zielstrebig'],
          x: 'eitel = điệu đà, thích chưng diện.' },
        { t: 'mc', q: 'Wie heißt er noch mal? Sein Name liegt mir auf der ___.', a: 'Zunge', o: ['Nase', 'Hand', 'Schulter'],
          x: 'jemandem auf der Zunge liegen = (từ, tên) ở ngay đầu lưỡi.' }
      ]
    },
    {
      id: 'gram', title: 'Ngữ pháp', note: 'Chọn đáp án đúng hoặc điền một từ vào chỗ trống (gợi ý trong ngoặc).',
      items: [
        { t: 'mc', q: 'In vielen Ländern ist ___ Meinungsfreiheit in Gefahr.', a: 'die', o: ['der', 'das', 'den'],
          x: 'Danh từ ghép lấy giống của từ cuối: die Freiheit (-heit → die) → die Meinungsfreiheit.', ref: 'b2-wb-nomen' },
        { t: 'mc', q: 'Das Wasser aus diesem Brunnen ist nicht ___.', a: 'trinkbar', o: ['trinklich', 'trinkvoll', 'trinksam'],
          x: 'Gốc động từ + -bar = có thể được làm: trinkbar = uống được.', ref: 'b2-wb-adjektiv' },
        { t: 'fill', q: 'Nachdem die Preise gestiegen waren, … → Nach dem ___ der Preise … (danh từ của "ansteigen")', a: 'Anstieg',
          x: 'ansteigen → der Anstieg; chủ ngữ thành Genitiv: der Anstieg der Preise.', ref: 'b2-nominal' },
        { t: 'mc', q: 'Weil viele Mitarbeiter krank waren, … → ___ vieler Krankheitsfälle …', a: 'Wegen', o: ['Trotz', 'Bei', 'Nach'],
          x: 'weil ↔ wegen + Genitiv.', ref: 'b2-nominal' },
        { t: 'mc', q: 'Der Politiker sagte, er ___ von dem Skandal nichts gewusst.', a: 'habe', o: ['hat', 'hätte gehabt', 'sei'],
          x: 'Lời gián tiếp về quá khứ: habe + Partizip II (gewusst chia với haben).', ref: 'b2-konj1' },
        { t: 'mc', q: 'die Gäste, die gestern angekommen sind → die gestern ___ Gäste', a: 'angekommenen', o: ['ankommenden', 'angekommene', 'angekommener'],
          x: 'Việc đã xong → Partizip II; sau die (số nhiều) → đuôi -en.', ref: 'b2-partizip-attr' },
        { t: 'fill', q: 'Alle Reisend___ müssen an der Grenze ihren Pass zeigen. (đuôi)', a: 'en',
          x: 'Phân từ làm danh từ, đuôi như tính từ: alle Reisenden.', ref: 'b2-partizip-attr' },
        { t: 'mc', q: 'Mein Bruder liebt Fußball, ___ ich mich nicht für Sport interessiere.', a: 'während', o: ['dagegen', 'hingegen', 'trotzdem'],
          x: 'Động từ ở cuối câu → liên từ phụ während (đối lập). dagegen/hingegen/trotzdem là trạng từ.', ref: 'b2-adversativ' },
        { t: 'mc', q: '___ ihrer Schwester spricht Lena perfekt Dialekt.', a: 'Im Gegensatz zu', o: ['Während', 'Wohingegen', 'Anstatt'],
          x: 'im Gegensatz zu + Dativ (ihrer Schwester).', ref: 'b2-adversativ' },
        { t: 'mc', q: 'Man bleibt fit, ___ man jeden Tag die Treppe statt des Aufzugs nimmt.', a: 'indem', o: ['ohne dass', 'statt', 'damit'],
          x: 'indem = bằng cách.', ref: 'b2-modal' },
        { t: 'mc', q: 'Er ist gegangen, ___ sich zu verabschieden.', a: 'ohne', o: ['statt dass', 'indem', 'ohne dass'],
          x: 'ohne … zu + nguyên mẫu (cùng chủ ngữ).', ref: 'b2-modal' },
        { t: 'mc', q: 'So ein Fehler kann ___ schon mal passieren.', a: 'einem', o: ['man', 'einen', 'jemanden'],
          x: 'passieren + Dativ → Dativ của man là einem.', ref: 'b2-indefinit' },
        { t: 'fill', q: 'Hast du einen Kuli für mich? – Nein, ich habe leider ___. (đại từ)', a: 'keinen',
          x: 'der Kuli, Akkusativ → keinen.', ref: 'b2-indefinit' },
        { t: 'fill', q: '___ Sie Fragen haben, wenden Sie sich bitte an unseren Kundenservice. (câu điều kiện rút gọn, Modalverb)', a: 'Sollten',
          x: 'Sollten Sie Fragen haben, … = Falls Sie Fragen haben, …', ref: 'b2-konditional' },
        { t: 'mc', q: 'Die Rechnung ist bis zum 15. März ___.', a: 'zu bezahlen', o: ['bezahlen', 'bezahlt', 'zu bezahlt'],
          x: 'sein + zu + nguyên mẫu = muss bezahlt werden.', ref: 'b2-passiv-alt' },
        { t: 'mc', q: 'Das ___ etwa zwei Stunden dauern. (có lẽ, khá chắc)', a: 'dürfte', o: ['darf', 'durfte', 'will'],
          x: 'dürfte = có lẽ (phỏng đoán khá chắc).', ref: 'b2-vermutung' },
        { t: 'mc', q: 'Du ___ früher zum Arzt gehen sollen.', a: 'hättest', o: ['wärst', 'würdest', 'hast'],
          x: 'Konjunktiv II quá khứ với Modalverb: hättest … gehen sollen (lẽ ra nên).', ref: 'b2-konj2' },
        { t: 'mc', q: 'Wer mir hilft, ___ helfe ich auch.', a: 'dem', o: ['der', 'den', 'wem'],
          x: 'helfen + Dativ → dem.', ref: 'b2-wer-was' },
        { t: 'mc', q: 'Die Prüfung war viel leichter, ___ ich gedacht hatte.', a: 'als', o: ['wie', 'dass', 'ob'],
          x: 'So sánh hơn + als.', ref: 'b2-vergleich' },
        { t: 'mc', q: 'Ich nehme mir heute frei, ___ ich ohnehin noch viele Urlaubstage habe.', a: 'zumal', o: ['folglich', 'sodass', 'trotzdem'],
          x: 'zumal = nhất là vì (thêm một lý do), động từ cuối câu.', ref: 'b2-kausal-konsekutiv' },
        { t: 'mc', q: 'Für das Stipendium müssen Sie bis Ende Mai einen Antrag ___.', a: 'stellen', o: ['treffen', 'machen', 'nehmen'],
          x: 'einen Antrag stellen = nộp đơn.', ref: 'b2-fvg' },
        { t: 'mc', q: 'Ich lasse mir morgen die Haare ___.', a: 'schneiden', o: ['geschnitten', 'zu schneiden', 'schneide'],
          x: 'lassen + nguyên mẫu (không có zu).', ref: 'b2-lassen' }
      ]
    },
    {
      id: 'lesen', title: 'Đọc hiểu', note: 'Đọc bài báo rồi trả lời câu hỏi.',
      text: {
        kind: 'Zeitungsartikel', title: 'Zählen, messen, vergleichen: Wenn die Uhr zum Fitnesstrainer wird',
        p: [
          'Zehntausend Schritte am Tag, acht Stunden Schlaf, zwei Liter Wasser: Millionen Menschen lassen sich von ihrer Smartwatch oder einer App sagen, ob sie gesund genug leben. Laut einer Umfrage einer großen Krankenkasse nutzt fast jeder dritte Erwachsene regelmäßig ein Gerät, das Schritte, Puls oder Schlaf misst. Besonders beliebt ist diese sogenannte Selbstvermessung bei jungen Menschen zwischen 18 und 35 Jahren.',
          'Für den Sportwissenschaftler Martin Ebert ist das zunächst eine gute Nachricht. „Wer seine Schritte zählt, bewegt sich nachweislich mehr“, sagt er. Viele Menschen würden erst durch die Zahlen merken, wie wenig sie sich im Alltag bewegen. Der Effekt halte allerdings oft nicht lange an. Nach einigen Monaten landen viele Fitnessarmbänder in der Schublade.',
          'Kritischer sieht die Psychologin Nora Simon den Trend. Sie beobachtet in ihrer Praxis immer mehr Patientinnen und Patienten, die sich von ihren eigenen Daten unter Druck gesetzt fühlen. „Manche schlafen schlechter, weil sie sich Sorgen machen, ob die App mit ihrem Schlaf zufrieden ist“, erzählt sie. Statt auf ihren Körper zu hören, verließen sich viele nur noch auf die Zahlen auf dem Bildschirm.',
          'Ein weiteres Problem ist der Datenschutz. Die gesammelten Informationen über Gesundheit und Gewohnheiten sind für Versicherungen und Werbefirmen äußerst wertvoll. Verbraucherschützer raten deshalb, vor der Nutzung genau zu prüfen, wo die Daten gespeichert werden und wer Zugriff darauf hat.',
          'Lisa Hartmann, 29, hat ihre Smartwatch vor einem halben Jahr verkauft. „Am Ende habe ich sogar beim Spazierengehen nur noch auf die Schrittzahl geschaut“, sagt die Lehrerin. Heute geht sie wieder ohne Uhr joggen – und zwar dann, wenn sie Lust dazu hat. Ganz verzichten möchte sie auf die Technik aber nicht: Beim Intervalltraining misst sie ihren Puls weiterhin, mit einem einfachen Brustgurt, der keine Daten ins Internet schickt.',
          'Experten sind sich einig: Die Geräte können ein nützliches Werkzeug sein, sofern man sie bewusst einsetzt. Martin Ebert empfiehlt, sich realistische Ziele zu setzen und regelmäßig Pausen von der Messung einzulegen. „Die Zahlen sollen uns motivieren, nicht kontrollieren.“'
        ]
      },
      items: [
        { t: 'mc', q: 'Was erfährt man im ersten Abschnitt?', a: 'Fast jeder dritte Erwachsene nutzt regelmäßig ein Messgerät.',
          o: ['Die meisten Menschen schlafen acht Stunden.', 'Selbstvermessung ist vor allem bei älteren Menschen beliebt.', 'Jeder dritte Erwachsene läuft zehntausend Schritte am Tag.'],
          x: '„… nutzt fast jeder dritte Erwachsene regelmäßig ein Gerät, das Schritte, Puls oder Schlaf misst.“ Trào lưu này phổ biến nhất ở người 18–35 tuổi.' },
        { t: 'tf', q: 'Laut Martin Ebert bewegen sich Menschen mehr, wenn sie ihre Schritte zählen.', a: true,
          x: 'Richtig: „Wer seine Schritte zählt, bewegt sich nachweislich mehr“.' },
        { t: 'mc', q: 'Welches Problem nennt Martin Ebert?', a: 'Viele benutzen die Geräte nach einiger Zeit nicht mehr.',
          o: ['Die Geräte messen die Schritte falsch.', 'Die Geräte sind zu teuer.', 'Durch die Geräte bewegen sich die Menschen weniger.'],
          x: '„Nach einigen Monaten landen viele Fitnessarmbänder in der Schublade.“' },
        { t: 'mc', q: 'Was beobachtet Nora Simon bei manchen Patientinnen und Patienten?', a: 'Sie fühlen sich durch ihre eigenen Daten unter Druck gesetzt.',
          o: ['Sie schlafen besser, seit sie eine App benutzen.', 'Sie hören mehr auf ihren Körper.', 'Sie wollen eine teurere Smartwatch kaufen.'],
          x: '„… die sich von ihren eigenen Daten unter Druck gesetzt fühlen.“' },
        { t: 'tf', q: 'Laut Nora Simon verlassen sich manche Menschen mehr auf Zahlen als auf ihren Körper.', a: true,
          x: 'Richtig: „Statt auf ihren Körper zu hören, verließen sich viele nur noch auf die Zahlen auf dem Bildschirm.“' },
        { t: 'mc', q: 'Was raten Verbraucherschützer?', a: 'Vorher zu prüfen, wo die Daten gespeichert werden.',
          o: ['Gar keine Geräte zu benutzen.', 'Die Daten an die Krankenkasse zu schicken.', 'Nur teure Geräte zu kaufen.'],
          x: '„… vor der Nutzung genau zu prüfen, wo die Daten gespeichert werden und wer Zugriff darauf hat.“' },
        { t: 'mc', q: 'Warum hat Lisa Hartmann ihre Smartwatch verkauft?', a: 'Sie hat zu sehr auf die Schrittzahl geachtet.',
          o: ['Die Uhr war kaputt.', 'Sie joggt nicht mehr.', 'Ihre Krankenkasse hat es ihr empfohlen.'],
          x: '„Am Ende habe ich sogar beim Spazierengehen nur noch auf die Schrittzahl geschaut“.' },
        { t: 'tf', q: 'Lisa Hartmann benutzt heute beim Sport überhaupt keine Technik mehr.', a: false,
          x: 'Falsch: „Ganz verzichten möchte sie auf die Technik aber nicht …“ – chị vẫn đo nhịp tim khi tập ngắt quãng.' },
        { t: 'mc', q: 'Was empfiehlt Martin Ebert am Ende?', a: 'Realistische Ziele und regelmäßige Pausen von der Messung.',
          o: ['Jeden Tag mehr Schritte als am Vortag.', 'Die Geräte nur nachts zu tragen.', 'Ganz auf die Geräte zu verzichten.'],
          x: '„… sich realistische Ziele zu setzen und regelmäßig Pausen von der Messung einzulegen.“' }
      ]
    },
    {
      id: 'hoeren', title: 'Nghe hiểu', note: 'Bấm Nghe để nghe từng đoạn (tối đa 2 lần), rồi trả lời câu hỏi.',
      clips: [
        { kind: 'Durchsage', title: 'Thông báo trong thư viện trường',
          lines: [
            { v: 'f', t: 'Liebe Besucherinnen und Besucher, die Universitätsbibliothek schließt heute ausnahmsweise bereits um achtzehn Uhr, da im Lesesaal eine Brandschutzübung stattfindet. Ausgeliehene Bücher können Sie bis zweiundzwanzig Uhr am Rückgabeautomaten im Eingangsbereich abgeben. Ab morgen gelten wieder die üblichen Öffnungszeiten. Wir bitten um Ihr Verständnis.' }
          ] },
        { kind: 'Gespräch', title: 'Cuộc gọi tới bộ phận chăm sóc khách hàng',
          lines: [
            { s: 'Kundenservice', v: 'f', t: 'Guten Tag, Kundenservice von Möbel Lindner, mein Name ist Petra Kühn. Was kann ich für Sie tun?' },
            { s: 'Herr Yilmaz', v: 'm', t: 'Guten Tag, hier ist Yilmaz. Ich habe vor drei Wochen einen Kleiderschrank bestellt. Die Lieferung war für letzten Freitag angekündigt, aber niemand ist gekommen. Ich hatte mir extra einen Tag freigenommen.' },
            { s: 'Kundenservice', v: 'f', t: 'Das tut mir leid. Einen Moment, ich sehe nach. Ja, hier steht es: Der Schrank wurde leider in einer falschen Farbe geliefert, deshalb musste er an den Hersteller zurückgeschickt werden.' },
            { s: 'Herr Yilmaz', v: 'm', t: 'Und warum hat mich niemand informiert?' },
            { s: 'Kundenservice', v: 'f', t: 'Da haben Sie völlig recht, das hätte nicht passieren dürfen. Als Entschädigung erstatten wir Ihnen die Lieferkosten, und der Aufbau ist für Sie kostenlos. Der neue Schrank kann am kommenden Dienstag geliefert werden.' },
            { s: 'Herr Yilmaz', v: 'm', t: 'Dienstag passt mir leider nicht. Geht es auch am Samstag?' },
            { s: 'Kundenservice', v: 'f', t: 'Samstags liefern wir normalerweise nicht, aber ich mache eine Ausnahme. Unsere Monteure kommen am Samstag zwischen acht und zwölf Uhr.' }
          ] },
        { kind: 'Radio', title: 'Lời khuyên của dược sĩ trên radio',
          lines: [
            { s: 'Moderator', v: 'm', t: 'In unserer Serie über gesundes Reisen ist heute die Apothekerin Julia Brenner bei uns. Frau Brenner, was gehört in eine gute Reiseapotheke?' },
            { s: 'Julia Brenner', v: 'f', t: 'Auf jeden Fall Pflaster, ein Desinfektionsmittel, ein Schmerzmittel und etwas gegen Durchfall. Wer in den Süden fährt, sollte außerdem eine Sonnencreme mit hohem Lichtschutzfaktor und ein Mittel gegen Insektenstiche mitnehmen.' },
            { s: 'Moderator', v: 'm', t: 'Und was ist mit Medikamenten, die man ohnehin regelmäßig nimmt?' },
            { s: 'Julia Brenner', v: 'f', t: 'Die sind besonders wichtig. Nehmen Sie lieber etwas mehr mit, als Sie brauchen, falls sich die Rückreise verzögert. Und packen Sie die Medikamente ins Handgepäck, nicht in den Koffer. Koffer gehen nämlich manchmal verloren.' },
            { s: 'Moderator', v: 'm', t: 'Gibt es noch etwas, woran man denken sollte?' },
            { s: 'Julia Brenner', v: 'f', t: 'Ja, an die Impfungen. Viele vergessen, dass man sich für manche Länder schon sechs bis acht Wochen vor der Reise impfen lassen muss. Am besten lässt man sich frühzeitig beim Hausarzt beraten.' }
          ] }
      ],
      items: [
        { t: 'mc', c: 0, q: 'Warum schließt die Bibliothek heute früher?', a: 'Wegen einer Brandschutzübung.',
          o: ['Wegen eines technischen Problems.', 'Weil Personal fehlt.', 'Weil der Lesesaal renoviert wird.'],
          x: '„… da im Lesesaal eine Brandschutzübung stattfindet.“' },
        { t: 'tf', c: 0, q: 'Bücher kann man heute nur bis achtzehn Uhr zurückgeben.', a: false,
          x: 'Falsch: „Ausgeliehene Bücher können Sie bis zweiundzwanzig Uhr am Rückgabeautomaten im Eingangsbereich abgeben.“' },
        { t: 'mc', c: 1, q: 'Warum wurde der Schrank nicht geliefert?', a: 'Er hatte die falsche Farbe.',
          o: ['Der Monteur war krank.', 'Herr Yilmaz war nicht zu Hause.', 'Der Schrank war beim Transport beschädigt worden.'],
          x: '„Der Schrank wurde leider in einer falschen Farbe geliefert …“' },
        { t: 'tf', c: 1, q: 'Herr Yilmaz wurde rechtzeitig über das Problem informiert.', a: false,
          x: 'Falsch: Ông hỏi lại „Und warum hat mich niemand informiert?“ – không ai báo cho ông.' },
        { t: 'mc', c: 1, q: 'Was bekommt Herr Yilmaz als Entschädigung?', a: 'Die Lieferkosten zurück und einen kostenlosen Aufbau.',
          o: ['Einen Gutschein über hundert Euro.', 'Einen anderen Schrank zum halben Preis.', 'Den ganzen Kaufpreis zurück.'],
          x: '„Als Entschädigung erstatten wir Ihnen die Lieferkosten, und der Aufbau ist für Sie kostenlos.“' },
        { t: 'mc', c: 2, q: 'Was soll man mit Medikamenten machen, die man regelmäßig nimmt?', a: 'Etwas mehr mitnehmen und ins Handgepäck packen.',
          o: ['Sie im Urlaubsland neu kaufen.', 'Sie im Koffer transportieren.', 'Sie vor der Reise beim Arzt abgeben.'],
          x: '„Nehmen Sie lieber etwas mehr mit, als Sie brauchen …“ và „… packen Sie die Medikamente ins Handgepäck, nicht in den Koffer.“' },
        { t: 'tf', c: 2, q: 'Für manche Länder muss man sich schon Wochen vor der Reise impfen lassen.', a: true,
          x: 'Richtig: „… dass man sich für manche Länder schon sechs bis acht Wochen vor der Reise impfen lassen muss.“' },
        { t: 'mc', c: 2, q: 'Was sollte man bei Reisen in den Süden zusätzlich einpacken?', a: 'Sonnencreme und ein Mittel gegen Insektenstiche.',
          o: ['Ein Fieberthermometer.', 'Eine Salbe gegen Muskelschmerzen.', 'Tabletten gegen Reisekrankheit.'],
          x: '„… eine Sonnencreme mit hohem Lichtschutzfaktor und ein Mittel gegen Insektenstiche mitnehmen.“' }
      ]
    }
  ]
});
