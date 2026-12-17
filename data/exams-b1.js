/* =========================================================================
   DeutschDeck – Bài kiểm tra cuối chặng B1 (2 đề)
   Cấu trúc câu hỏi và phần nghe: xem data/exams-a1.js
   ========================================================================= */

DD.addExam({
  id: 'b1-1', level: 'B1', no: 1, minutes: 50,
  title: 'Kiểm tra cuối chặng B1 · Đề 1',
  desc: 'Nghề nghiệp, sức khỏe, môi trường, quan hệ · bài đọc: bài tạp chí về tuần làm việc 4 ngày',
  sections: [
    {
      id: 'wort', title: 'Từ vựng', note: 'Chọn từ phù hợp.',
      items: [
        { t: 'mc', q: 'Nach der Schule möchte ich eine ___ als Mechatroniker machen.', a: 'Ausbildung', o: ['Kündigung', 'Rente', 'Gehalt'],
          x: 'eine Ausbildung als … machen = học nghề … Kündigung = nghỉ việc/sa thải, Rente = lương hưu, Gehalt = lương.' },
        { t: 'mc', q: 'Ich habe meine Stelle ___, weil ich eine bessere Arbeit gefunden habe.', a: 'gekündigt', o: ['beworben', 'eingestellt', 'verdient'],
          x: 'die Stelle kündigen = xin nghỉ việc. sich bewerben = nộp đơn xin việc; einstellen = tuyển dụng (do công ty làm).' },
        { t: 'mc', q: 'Der Arzt hat mich gründlich ___ und gesagt, dass alles in Ordnung ist.', a: 'untersucht', o: ['verschrieben', 'eingenommen', 'verletzt'],
          x: 'untersuchen = khám. verschreiben = kê đơn (thuốc), einnehmen = uống (thuốc), verletzen = làm bị thương.' },
        { t: 'mc', q: 'Wer ein Konto eröffnen möchte, muss zuerst ein ___ ausfüllen.', a: 'Formular', o: ['Gehalt', 'Gericht', 'Gewitter'],
          x: 'ein Formular ausfüllen = điền vào mẫu đơn.' },
        { t: 'mc', q: 'Um Energie zu sparen, sollte man das Licht ___, wenn man den Raum verlässt.', a: 'ausschalten', o: ['einschalten', 'anmachen', 'aufmachen'],
          x: 'ausschalten = tắt. einschalten/anmachen = bật – ngược nghĩa với tiết kiệm điện.' },
        { t: 'mc', q: 'Wegen der vielen Autos und Fabriken ist die ___ in der Stadt sehr hoch.', a: 'Luftverschmutzung', o: ['Arbeitszeit', 'Höflichkeit', 'Gesundheit'],
          x: 'die Luftverschmutzung = ô nhiễm không khí (do xe cộ và nhà máy).' },
        { t: 'mc', q: 'Mein Großvater ist 70 und arbeitet nicht mehr. Er ist schon seit fünf Jahren in ___.', a: 'Rente', o: ['Urlaub', 'Pause', 'Ausbildung'],
          x: 'in Rente sein = đã nghỉ hưu.' },
        { t: 'mc', q: 'Sie hat sich um eine Stelle als Krankenpflegerin ___.', a: 'beworben', o: ['entschieden', 'erinnert', 'gefreut'],
          x: 'sich um eine Stelle bewerben = ứng tuyển vào một vị trí. sich entscheiden für, sich erinnern an, sich freuen auf/über không đi với um.' },
        { t: 'mc', q: 'Ich habe keine ___, wo der Schlüssel ist.', a: 'Ahnung', o: ['Meinung', 'Erfahrung', 'Lust'],
          x: 'keine Ahnung haben = không biết gì cả, chịu.' },
        { t: 'mc', q: 'Kannst du mir einen ___ geben? Ich weiß nicht, welches Handy ich kaufen soll.', a: 'Rat', o: ['Grund', 'Streit', 'Unfall'],
          x: 'jemandem einen Rat geben = cho ai lời khuyên.' },
        { t: 'mc', q: 'Nach einer langen Diskussion haben wir uns endlich ___: Wir fahren nach Italien.', a: 'geeinigt', o: ['gestritten', 'beschwert', 'verabschiedet'],
          x: 'sich einigen = thống nhất, đạt được thỏa thuận.' },
        { t: 'mc', q: 'Bei dem ___ auf der Autobahn wurden zwei Personen verletzt.', a: 'Unfall', o: ['Umzug', 'Urlaub', 'Termin'],
          x: 'der Unfall = tai nạn; „verletzt“ = bị thương.' },
        { t: 'mc', q: 'Das Konzert ist ausverkauft. Es gibt keine ___ mehr.', a: 'Eintrittskarten', o: ['Bühnen', 'Sänger', 'Instrumente'],
          x: 'ausverkauft = bán hết vé → keine Eintrittskarten mehr.' },
        { t: 'mc', q: 'Mein Kollege kommt nie zu spät und macht immer, was er verspricht. Er ist sehr ___.', a: 'zuverlässig', o: ['neugierig', 'ungeduldig', 'faul'],
          x: 'zuverlässig = đáng tin cậy. neugierig = tò mò, ungeduldig = thiếu kiên nhẫn, faul = lười.' }
      ]
    },
    {
      id: 'gram', title: 'Ngữ pháp', note: 'Chọn đáp án đúng hoặc điền một từ vào chỗ trống (gợi ý trong ngoặc).',
      items: [
        { t: 'mc', q: '___ es stark geregnet hat, sind wir spazieren gegangen.', a: 'Obwohl', o: ['Weil', 'Trotzdem', 'Deshalb'],
          x: 'Hai ý trái ngược (mưa to – vẫn đi dạo), câu phụ có động từ ở cuối → obwohl (mặc dù). trotzdem, deshalb không mở câu phụ.', ref: 'obwohl' },
        { t: 'mc', q: 'Er war krank. ___ ist er zur Arbeit gegangen.', a: 'Trotzdem', o: ['Obwohl', 'Weil', 'Deshalb'],
          x: 'trotzdem (dù vậy) đứng đầu câu chính, động từ (ist) ngay sau. obwohl/weil mở câu phụ; deshalb (vì vậy) không hợp nghĩa.', ref: 'obwohl' },
        { t: 'fill', q: 'Als ich nach Hause kam, ___ mein Mann schon gekocht. (haben)', a: 'hatte',
          x: 'Việc xảy ra trước một việc khác trong quá khứ → Plusquamperfekt: hatte + Partizip II.', ref: 'plusquam' },
        { t: 'mc', q: '___ wir gegessen hatten, gingen wir ins Kino.', a: 'Nachdem', o: ['Bevor', 'Während', 'Seit'],
          x: 'nachdem (sau khi) + Plusquamperfekt, câu chính ở Präteritum.', ref: 'plusquam' },
        { t: 'mc', q: 'Wenn ich mehr Zeit gehabt hätte, ___ ich dich besucht.', a: 'hätte', o: ['wäre', 'würde', 'habe'],
          x: 'Điều kiện không có thật trong quá khứ: hätte/wäre + Partizip II; besuchen dùng haben → hätte … besucht.', ref: 'konj2-verg' },
        { t: 'mc', q: 'Wenn du früher losgefahren ___, hättest du den Zug nicht verpasst.', a: 'wärst', o: ['hättest', 'würdest', 'bist'],
          x: 'losfahren (di chuyển) dùng sein → Konjunktiv II quá khứ: wärst … losgefahren.', ref: 'konj2-verg' },
        { t: 'mc', q: 'Das ist die Frau, ___ Sohn in meiner Klasse ist.', a: 'deren', o: ['dessen', 'die', 'der'],
          x: 'Sở hữu trong mệnh đề quan hệ: người được nói đến là die Frau (giống cái) → deren Sohn (con trai của bà ấy). dessen dùng cho danh từ giống đực/trung.', ref: 'relativsatz' },
        { t: 'mc', q: 'Die Stadt, in ___ ich geboren bin, liegt am Meer.', a: 'der', o: ['die', 'dem', 'den'],
          x: 'in (Wo?) + Dativ; die Stadt giống cái → in der.', ref: 'relativsatz' },
        { t: 'mc', q: 'Das Haus ___ im Jahr 1900 gebaut.', a: 'wurde', o: ['wird', 'hat', 'worden'],
          x: 'Bị động Präteritum (sự việc năm 1900): wurde + Partizip II.', ref: 'passiv-b1' },
        { t: 'mc', q: '___ du Hilfe brauchst, ruf mich an!', a: 'Falls', o: ['Obwohl', 'Trotzdem', 'Deshalb'],
          x: 'falls = nếu như, trong trường hợp (nêu điều kiện).', ref: 'konnektoren' },
        { t: 'fill', q: 'Das Fenster ist ___ worden. (öffnen)', a: 'geöffnet',
          x: 'Bị động Perfekt: ist + Partizip II + worden. öffnen → geöffnet.', ref: 'passiv-b1' },
        { t: 'mc', q: 'Wegen ___ Wetters fällt das Fußballspiel aus.', a: 'des schlechten', o: ['dem schlechten', 'das schlechte', 'der schlechten'],
          x: 'wegen + Genitiv: das Wetter → des schlechten Wetters (danh từ thêm -s là dấu hiệu Genitiv).', ref: 'genitiv' },
        { t: 'mc', q: 'Man lernt eine Sprache am besten, ___ man viel mit Muttersprachlern spricht.', a: 'indem', o: ['sodass', 'damit', 'um'],
          x: 'indem = bằng cách (chỉ phương thức).', ref: 'indem-sodass' },
        { t: 'mc', q: 'Ich habe vergessen, dich ___.', a: 'anzurufen', o: ['anrufen', 'zu anrufen', 'angerufen'],
          x: 'vergessen + zu-Infinitiv; với động từ tách, zu chen vào giữa: an-zu-rufen.', ref: 'zu-infinitiv' },
        { t: 'mc', q: 'Ich gehe ins Fitnessstudio, ___ fit zu bleiben.', a: 'um', o: ['damit', 'dass', 'für'],
          x: 'Chỉ mục đích, hai vế cùng chủ ngữ, có zu + nguyên mẫu → um … zu.', ref: 'finalsatz' },
        { t: 'mc', q: 'Ich spreche langsam, ___ mich alle verstehen.', a: 'damit', o: ['um', 'zu', 'statt'],
          x: 'Chỉ mục đích, hai vế khác chủ ngữ (ich – alle) → damit + câu phụ.', ref: 'finalsatz' },
        { t: 'mc', q: 'Wir fahren ___ mit dem Zug ___ mit dem Auto, sondern wir fliegen.', a: 'weder … noch',
          o: ['entweder … oder', 'sowohl … als auch', 'nicht nur … sondern auch'],
          x: 'weder … noch = không … cũng không; „sondern wir fliegen“ cho thấy cả hai cách đều không dùng.', ref: 'zweiteilig' },
        { t: 'mc', q: '___ mehr ich übe, ___ besser spreche ich.', a: 'Je … desto', o: ['Entweder … oder', 'Weder … noch', 'Sowohl … als auch'],
          x: 'je + so sánh hơn …, desto + so sánh hơn … = càng … càng …', ref: 'zweiteilig' },
        { t: 'mc', q: 'Keine Sorge, ich werde dich morgen ___.', a: 'anrufen', o: ['anrufe', 'angerufen', 'anzurufen'],
          x: 'Futur I: werden + động từ nguyên mẫu ở cuối câu.', ref: 'futur' },
        { t: 'mc', q: 'Die ___ Kinder spielen im Park. (lachen)', a: 'lachenden', o: ['gelachten', 'lachende', 'lachend'],
          x: 'Partizip I (lachend = đang cười) dùng như tính từ; sau die ở số nhiều → đuôi -en: die lachenden Kinder.', ref: 'partizip' },
        { t: 'mc', q: 'Der Arzt hat lange mit dem ___ gesprochen. (Patient)', a: 'Patienten', o: ['Patient', 'Patiente', 'Patients'],
          x: 'der Patient thuộc n-Deklination: trừ Nominativ số ít, mọi cách đều thêm -en → mit dem Patienten.', ref: 'n-dekl' },
        { t: 'mc', q: 'Ich freue mich ___, dich bald zu sehen.', a: 'darauf', o: ['dafür', 'davon', 'worauf'],
          x: 'sich freuen auf (mong chờ điều sắp tới – „bald“) → darauf, … zu …', ref: 'praep-verben' }
      ]
    },
    {
      id: 'lesen', title: 'Đọc hiểu', note: 'Đọc bài tạp chí rồi trả lời câu hỏi.',
      text: {
        kind: 'Zeitschriftenartikel', title: 'Freitags frei: Eine Tischlerei testet die Vier-Tage-Woche',
        p: [
          'Seit Januar arbeiten die zwölf Angestellten der Tischlerei Brandt in Kassel nur noch von Montag bis Donnerstag. Ihr Gehalt ist gleich geblieben, ihre Wochenarbeitszeit ist allerdings von 40 auf 36 Stunden gesunken. „Ich wollte etwas ändern, weil wir seit Jahren kaum noch junge Leute gefunden haben, die bei uns eine Ausbildung machen wollen“, erzählt Chef Markus Brandt (51).',
          'Nicht alle fanden die Idee sofort gut. Einige Kunden hatten Angst, dass ihre Aufträge länger dauern würden. Auch zwei ältere Mitarbeiter waren am Anfang skeptisch: Sie befürchteten, dass sie an den vier Tagen mehr Stress haben würden. Deshalb hat Brandt das Modell zunächst nur für sechs Monate eingeführt und die Mitarbeiter regelmäßig nach ihrer Meinung gefragt.',
          'Nach einem halben Jahr sind die Ergebnisse größtenteils positiv. Die Zahl der Krankheitstage ist um ein Drittel zurückgegangen, und die Aufträge werden genauso schnell erledigt wie vorher. „Wir planen besser und machen weniger Pausen, in denen man eigentlich nur wartet“, sagt Tischlerin Aylin Kaya (29). Den freien Freitag nutzt sie für ihr Hobby: Sie restauriert alte Möbel und verkauft sie im Internet.',
          'Nicht alle sind begeistert. Tischler Thomas Weber (58) gibt zu, dass ihm die langen Arbeitstage schwerfallen: „Mit neun Stunden am Tag bin ich abends ziemlich erschöpft.“ Für ihn hat Brandt eine Lösung gefunden: Weber arbeitet nun an fünf Tagen, aber jeden Tag etwas kürzer.',
          'Der wichtigste Erfolg zeigt sich bei der Suche nach neuen Auszubildenden. Für den kommenden Herbst hat die Tischlerei drei Bewerbungen für zwei Ausbildungsplätze bekommen – im letzten Jahr war es keine einzige. Deshalb soll die Vier-Tage-Woche ab sofort dauerhaft gelten.',
          'Experten weisen jedoch darauf hin, dass das Modell nicht für jede Branche geeignet ist. In Krankenhäusern oder in Geschäften, wo Kunden auch freitags bedient werden müssen, ist es deutlich schwieriger, die Vier-Tage-Woche einzuführen.'
        ]
      },
      items: [
        { t: 'mc', q: 'Warum hat Markus Brandt die Vier-Tage-Woche eingeführt?', a: 'Er fand kaum junge Leute für eine Ausbildung.',
          o: ['Seine Mitarbeiter wollten weniger verdienen.', 'Die Kunden haben es verlangt.', 'Die Tischlerei hatte zu wenige Aufträge.'],
          x: '„… weil wir seit Jahren kaum noch junge Leute gefunden haben, die bei uns eine Ausbildung machen wollen.“' },
        { t: 'tf', q: 'Die Mitarbeiter verdienen jetzt weniger als vorher.', a: false,
          x: 'Falsch: „Ihr Gehalt ist gleich geblieben.“' },
        { t: 'mc', q: 'Wie viele Stunden pro Woche arbeiten die meisten Mitarbeiter jetzt?', a: '36 Stunden.', o: ['40 Stunden.', '32 Stunden.', '45 Stunden.'],
          x: '„… ihre Wochenarbeitszeit ist allerdings von 40 auf 36 Stunden gesunken.“ (4 ngày × 9 giờ = 36 giờ)' },
        { t: 'tf', q: 'Am Anfang wurde das Modell nur für eine begrenzte Zeit eingeführt.', a: true,
          x: 'Richtig: „… hat Brandt das Modell zunächst nur für sechs Monate eingeführt.“' },
        { t: 'mc', q: 'Was hat sich nach sechs Monaten gezeigt?', a: 'Die Mitarbeiter sind seltener krank.',
          o: ['Die Aufträge dauern länger als vorher.', 'Die Mitarbeiter machen mehr Pausen.', 'Viele Kunden haben sich beschwert.'],
          x: '„Die Zahl der Krankheitstage ist um ein Drittel zurückgegangen.“ Đơn hàng vẫn xong nhanh như trước và mọi người nghỉ ít hơn.' },
        { t: 'tf', q: 'Aylin Kaya arbeitet freitags in einer anderen Firma.', a: false,
          x: 'Falsch: Thứ Sáu chị dành cho sở thích: „Sie restauriert alte Möbel und verkauft sie im Internet.“' },
        { t: 'mc', q: 'Welche Lösung gibt es für Thomas Weber?', a: 'Er arbeitet an fünf Tagen, aber jeden Tag kürzer.',
          o: ['Er arbeitet nur noch drei Tage pro Woche.', 'Er geht früher in Rente.', 'Er arbeitet wieder 40 Stunden.'],
          x: '„Weber arbeitet nun an fünf Tagen, aber jeden Tag etwas kürzer.“' },
        { t: 'tf', q: 'Für das nächste Ausbildungsjahr hat die Tischlerei mehr Bewerbungen als Ausbildungsplätze.', a: true,
          x: 'Richtig: „… drei Bewerbungen für zwei Ausbildungsplätze …“' },
        { t: 'mc', q: 'Was sagen Experten?', a: 'Das Modell passt nicht für jede Branche.',
          o: ['Alle Firmen sollten das Modell sofort einführen.', 'In Geschäften ist das Modell besonders leicht einzuführen.', 'Das Modell funktioniert nur in Krankenhäusern.'],
          x: '„… dass das Modell nicht für jede Branche geeignet ist.“ Ở bệnh viện và cửa hàng thì khó áp dụng hơn.' }
      ]
    },
    {
      id: 'hoeren', title: 'Nghe hiểu', note: 'Bấm Nghe để nghe từng đoạn (tối đa 2 lần), rồi trả lời câu hỏi.',
      clips: [
        { kind: 'Radio', title: 'Tin giao thông',
          lines: [
            { v: 'm', t: 'Und nun die Verkehrsmeldungen. Auf der A7 zwischen Kassel-Nord und Göttingen gibt es nach einem Unfall einen Stau von acht Kilometern. Die Polizei empfiehlt, die Autobahn bei Kassel-Nord zu verlassen und über die Bundesstraße zu fahren. In der Innenstadt von Kassel ist die Königsstraße wegen eines Stadtfestes noch bis Sonntagabend gesperrt.' }
          ] },
        { kind: 'Telefonnachricht', title: 'Tin nhắn từ phòng nhân sự',
          lines: [
            { v: 'f', t: 'Hallo Herr Wagner, hier ist Sabine Roth aus der Personalabteilung. Es geht um Ihr Vorstellungsgespräch für die Stelle in der Buchhaltung. Leider muss ich den Termin am Montag absagen, weil unsere Abteilungsleiterin krank ist. Wir würden Sie stattdessen gern am Mittwoch um vierzehn Uhr einladen. Bringen Sie bitte Ihre Zeugnisse im Original mit. Wenn Ihnen der Termin nicht passt, schreiben Sie mir einfach eine E-Mail. Vielen Dank und bis bald!' }
          ] },
        { kind: 'Interview', title: 'Phỏng vấn trên radio về một khu vườn chung',
          lines: [
            { s: 'Moderator', v: 'm', t: 'Heute ist Lena Fischer bei uns im Studio. Frau Fischer, Sie haben vor zwei Jahren einen Gemeinschaftsgarten in Leipzig gegründet. Wie kam es dazu?' },
            { s: 'Lena Fischer', v: 'f', t: 'Ich wohne in einer Wohnung ohne Balkon und wollte unbedingt eigenes Gemüse anbauen. Hinter unserem Haus gab es eine freie Fläche, auf der nur Unkraut wuchs. Also habe ich die Stadt gefragt, ob wir die Fläche nutzen dürfen.' },
            { s: 'Moderator', v: 'm', t: 'Und die Stadt hat sofort ja gesagt?' },
            { s: 'Lena Fischer', v: 'f', t: 'Nein, das hat fast ein Jahr gedauert. Wir mussten viele Formulare ausfüllen. Aber jetzt haben wir einen Vertrag für zehn Jahre.' },
            { s: 'Moderator', v: 'm', t: 'Wer macht bei Ihnen mit?' },
            { s: 'Lena Fischer', v: 'f', t: 'Etwa vierzig Leute: Familien, Studierende, Rentner und viele Menschen, die noch nicht lange in Deutschland leben. Beim Gärtnern lernt man sich ganz leicht kennen, auch wenn man die Sprache noch nicht so gut spricht.' },
            { s: 'Moderator', v: 'm', t: 'Und was passiert mit dem Gemüse?' },
            { s: 'Lena Fischer', v: 'f', t: 'Jeder darf ernten, was er braucht. Was übrig bleibt, bringen wir zur Tafel, also zu einer Organisation, die Lebensmittel an Menschen mit wenig Geld verteilt.' }
          ] }
      ],
      items: [
        { t: 'mc', c: 0, q: 'Warum gibt es auf der A7 einen Stau?', a: 'Wegen eines Unfalls.', o: ['Wegen einer Baustelle.', 'Wegen eines Stadtfestes.', 'Wegen schlechten Wetters.'],
          x: '„… gibt es nach einem Unfall einen Stau von acht Kilometern.“ Lễ hội (Stadtfest) là lý do đóng đường Königsstraße trong thành phố.' },
        { t: 'tf', c: 0, q: 'Die Königsstraße ist bis Sonntagabend gesperrt.', a: true,
          x: 'Richtig: „… ist die Königsstraße wegen eines Stadtfestes noch bis Sonntagabend gesperrt.“' },
        { t: 'mc', c: 1, q: 'Warum wird der Termin am Montag abgesagt?', a: 'Die Abteilungsleiterin ist krank.',
          o: ['Herr Wagner hat keine Zeit.', 'Die Stelle ist schon vergeben.', 'Frau Roth ist im Urlaub.'],
          x: '„… weil unsere Abteilungsleiterin krank ist.“' },
        { t: 'mc', c: 1, q: 'Was soll Herr Wagner mitbringen?', a: 'Seine Zeugnisse im Original.', o: ['Einen Lebenslauf mit Foto.', 'Seinen Personalausweis.', 'Einen Laptop.'],
          x: '„Bringen Sie bitte Ihre Zeugnisse im Original mit.“' },
        { t: 'tf', c: 1, q: 'Wenn Herr Wagner am Mittwoch keine Zeit hat, soll er anrufen.', a: false,
          x: 'Falsch: „Wenn Ihnen der Termin nicht passt, schreiben Sie mir einfach eine E-Mail.“' },
        { t: 'mc', c: 2, q: 'Warum hat Lena Fischer den Garten gegründet?', a: 'Sie wollte eigenes Gemüse anbauen, hatte aber keinen Balkon.',
          o: ['Sie wollte Gemüse verkaufen.', 'Die Stadt hat sie darum gebeten.', 'Sie wollte neue Leute für ihren Verein finden.'],
          x: '„Ich wohne in einer Wohnung ohne Balkon und wollte unbedingt eigenes Gemüse anbauen.“' },
        { t: 'tf', c: 2, q: 'Die Stadt hat sofort erlaubt, die Fläche zu nutzen.', a: false,
          x: 'Falsch: „Nein, das hat fast ein Jahr gedauert.“' },
        { t: 'mc', c: 2, q: 'Was passiert mit dem Gemüse, das übrig bleibt?', a: 'Es wird zur Tafel gebracht.',
          o: ['Es wird auf dem Markt verkauft.', 'Es wird weggeworfen.', 'Die Stadt bekommt es.'],
          x: '„Was übrig bleibt, bringen wir zur Tafel …“ – tổ chức phát thực phẩm cho người có ít tiền.' }
      ]
    }
  ]
});

DD.addExam({
  id: 'b1-2', level: 'B1', no: 2, minutes: 50,
  title: 'Kiểm tra cuối chặng B1 · Đề 2',
  desc: 'Tiền bạc, công việc, xã hội, truyền thông, dịch vụ · bài đọc: phỏng vấn một năm không smartphone',
  sections: [
    {
      id: 'wort', title: 'Từ vựng', note: 'Chọn từ phù hợp.',
      items: [
        { t: 'mc', q: 'Ich muss schnell zur Bank, um Geld ___.', a: 'abzuheben', o: ['zu verdienen', 'zu verschwenden', 'zu gewinnen'],
          x: 'Geld abheben = rút tiền.' },
        { t: 'mc', q: 'Die Firma sucht einen neuen Mitarbeiter. Sie hat eine ___ im Internet veröffentlicht.', a: 'Stellenanzeige', o: ['Kündigung', 'Gehaltserhöhung', 'Überstunde'],
          x: 'die Stellenanzeige = tin tuyển dụng.' },
        { t: 'mc', q: 'Sie arbeitet an einer Universität und forscht über den Klimawandel. Sie ist ___.', a: 'Wissenschaftlerin', o: ['Friseurin', 'Verkäuferin', 'Bäuerin'],
          x: 'forschen = nghiên cứu → die Wissenschaftlerin = nhà khoa học (nữ).' },
        { t: 'mc', q: 'In unserer Familie gibt es oft ___, weil wir verschiedene Meinungen haben.', a: 'Streit', o: ['Frieden', 'Ruhe', 'Glück'],
          x: 'der Streit = cãi nhau, tranh cãi (vì ý kiến khác nhau).' },
        { t: 'mc', q: 'Der Politiker hat in seiner Rede ___, die Steuern zu senken.', a: 'versprochen', o: ['verboten', 'verloren', 'verkauft'],
          x: 'versprechen, etwas zu tun = hứa làm gì; die Steuern senken = giảm thuế.' },
        { t: 'mc', q: 'Das Medikament hat leider starke ___: Ich bin den ganzen Tag müde.', a: 'Nebenwirkungen', o: ['Vorteile', 'Rezepte', 'Termine'],
          x: 'die Nebenwirkung = tác dụng phụ.' },
        { t: 'mc', q: 'Ich habe die Prüfung leider nicht ___. Ich muss sie wiederholen.', a: 'bestanden', o: ['bekommen', 'gewonnen', 'erreicht'],
          x: 'eine Prüfung bestehen – bestanden = thi đỗ; nicht bestanden = thi trượt, phải thi lại.' },
        { t: 'mc', q: 'In der Stadt gibt es zu wenig günstige Wohnungen. Viele Familien können sich die hohen ___ nicht leisten.', a: 'Mieten', o: ['Löhne', 'Rabatte', 'Einnahmen'],
          x: 'die Miete → die Mieten = tiền thuê nhà; sich etwas leisten können = có đủ tiền chi trả.' },
        { t: 'mc', q: 'Ich bin krank. Wir müssen unseren Termin leider auf nächste Woche ___.', a: 'verschieben', o: ['vereinbaren', 'einhalten', 'ausmachen'],
          x: 'einen Termin verschieben = dời lịch hẹn. vereinbaren/ausmachen = hẹn (đặt lịch mới), einhalten = giữ đúng hẹn.' },
        { t: 'mc', q: 'Er hat sich bei seiner Freundin für das Missverständnis ___.', a: 'entschuldigt', o: ['bedankt', 'beschwert', 'verliebt'],
          x: 'sich bei jemandem für etwas entschuldigen = xin lỗi ai về điều gì.' },
        { t: 'mc', q: 'Viele Jugendliche verbringen zu viel Zeit in den sozialen ___.', a: 'Medien', o: ['Zeitungen', 'Sendungen', 'Programmen'],
          x: 'die sozialen Medien = mạng xã hội.' },
        { t: 'mc', q: 'Nach dem Studium hat sie ein ___ bei einer Zeitung gemacht, um Berufserfahrung zu sammeln.', a: 'Praktikum', o: ['Abitur', 'Diplom', 'Zeugnis'],
          x: 'ein Praktikum machen = đi thực tập. Abitur = bằng tú tài, Zeugnis = học bạ/giấy chứng nhận.' },
        { t: 'mc', q: 'Die ___ des Hotels ist ideal: direkt am Strand und nur fünf Minuten vom Zentrum entfernt.', a: 'Lage', o: ['Rechnung', 'Buchung', 'Anmeldung'],
          x: 'die Lage = vị trí (của khách sạn, căn hộ …).' },
        { t: 'mc', q: 'Ich bin mit dem Service gar nicht ___. Ich möchte mich beschweren.', a: 'zufrieden', o: ['beliebt', 'berühmt', 'gewohnt'],
          x: 'mit etwas zufrieden sein = hài lòng với điều gì.' }
      ]
    },
    {
      id: 'gram', title: 'Ngữ pháp', note: 'Chọn đáp án đúng hoặc điền một từ vào chỗ trống (gợi ý trong ngoặc).',
      items: [
        { t: 'mc', q: 'Er tut so, ___ er nichts gehört hätte.', a: 'als ob', o: ['ob', 'wenn', 'dass'],
          x: 'als ob + Konjunktiv II = cứ như thể (điều không đúng sự thật).', ref: 'finalsatz' },
        { t: 'mc', q: 'Sie ist sehr müde. ___ geht sie heute Abend ins Fitnessstudio.', a: 'Trotzdem', o: ['Obwohl', 'Weil', 'Denn'],
          x: 'Hai ý trái ngược, câu sau là câu chính (động từ geht đứng ngay sau) → trotzdem.', ref: 'obwohl' },
        { t: 'fill', q: 'Nachdem wir in Berlin angekommen ___, suchten wir ein Hotel. (sein)', a: 'waren',
          x: 'nachdem đi với Plusquamperfekt; ankommen dùng sein → waren … angekommen.', ref: 'plusquam' },
        { t: 'fill', q: 'Letzten Sommer ___ wir zwei Wochen in Portugal. (verbringen, Präteritum)', a: 'verbrachten',
          x: 'verbringen là động từ bất quy tắc: Präteritum verbrachte → wir verbrachten.', ref: 'praeteritum' },
        { t: 'mc', q: 'Hätte ich das gewusst, ___ ich dir geholfen.', a: 'hätte', o: ['wäre', 'würde', 'hatte'],
          x: 'Konjunktiv II quá khứ (điều đã không xảy ra): helfen dùng haben → hätte … geholfen.', ref: 'konj2-verg' },
        { t: 'mc', q: 'Ich bleibe heute zu Hause. Ich bin ___ krank.', a: 'nämlich', o: ['deshalb', 'trotzdem', 'daher'],
          x: 'nämlich = vì, bởi (giải thích lý do cho câu trước), đứng giữa câu. deshalb/daher = vì vậy (chỉ kết quả).', ref: 'kausal' },
        { t: 'mc', q: 'Das ist der Kollege, mit ___ ich das Projekt gemacht habe.', a: 'dem', o: ['den', 'der', 'dessen'],
          x: 'mit + Dativ; der Kollege giống đực → mit dem.', ref: 'relativsatz' },
        { t: 'mc', q: 'Berlin ist die Stadt, ___ mir am besten gefällt.', a: 'die', o: ['der', 'das', 'was'],
          x: 'Đại từ quan hệ làm chủ ngữ của gefällt; die Stadt giống cái → die.', ref: 'relativsatz' },
        { t: 'mc', q: 'Alles, ___ du sagst, ist richtig.', a: 'was', o: ['das', 'die', 'dass'],
          x: 'Sau alles, nichts, etwas, vieles … dùng đại từ quan hệ was.', ref: 'relativsatz' },
        { t: 'mc', q: 'Die Rechnung muss bis Freitag bezahlt ___.', a: 'werden', o: ['worden', 'wird', 'wurde'],
          x: 'Bị động với Modalverb: Modalverb … Partizip II + werden (nguyên mẫu) ở cuối câu.', ref: 'passiv-b1' },
        { t: 'fill', q: 'Der Dieb ist gestern von der Polizei ___ worden. (verhaften)', a: 'verhaftet',
          x: 'Bị động Perfekt: ist + Partizip II + worden. verhaften có tiền tố ver- (không tách) nên không thêm ge- → verhaftet.', ref: 'passiv-b1' },
        { t: 'mc', q: '___ des Regens haben wir ein Picknick gemacht.', a: 'Trotz', o: ['Wegen', 'Ohne', 'Mit'],
          x: 'trotz + Genitiv = bất chấp (mưa vẫn đi picnic). wegen (vì) không hợp nghĩa; ohne, mit không đi với Genitiv.', ref: 'genitiv' },
        { t: 'mc', q: 'Ich habe keine Lust, heute Abend ___.', a: 'auszugehen', o: ['ausgehen', 'zu ausgehen', 'ausgegangen'],
          x: 'Lust haben + zu-Infinitiv; động từ tách: aus-zu-gehen.', ref: 'zu-infinitiv' },
        { t: 'mc', q: 'Das ___ Auto steht vor der Werkstatt. (reparieren)', a: 'reparierte', o: ['reparierende', 'reparierten', 'repariertes'],
          x: 'Partizip II (repariert = đã được sửa) dùng như tính từ; sau das ở Nominativ → đuôi -e: das reparierte Auto.', ref: 'partizip' },
        { t: 'mc', q: '___ mit dem Auto zu fahren, nehme ich das Fahrrad.', a: 'Statt', o: ['Als', 'Um', 'Damit'],
          x: 'statt … zu = thay vì (làm gì).', ref: 'finalsatz' },
        { t: 'mc', q: 'Er verließ das Haus, ___ sich zu verabschieden.', a: 'ohne', o: ['damit', 'dass', 'weil'],
          x: 'ohne … zu = mà không (làm gì): bỏ đi mà không chào tạm biệt. damit, dass, weil phải đi với câu phụ có động từ chia, không đi với zu-Infinitiv.', ref: 'finalsatz' },
        { t: 'mc', q: 'Er spricht ___ Englisch ___ Französisch – beide Sprachen sehr gut.', a: 'sowohl … als auch',
          o: ['weder … noch', 'entweder … oder', 'je … desto'],
          x: 'sowohl … als auch = cả … lẫn … („beide Sprachen“ = cả hai thứ tiếng).', ref: 'zweiteilig' },
        { t: 'mc', q: 'Wir können ___ heute ___ morgen ins Kino gehen – du entscheidest!', a: 'entweder … oder',
          o: ['weder … noch', 'sowohl … als auch', 'nicht nur … sondern auch'],
          x: 'entweder … oder = hoặc … hoặc (chọn một), hợp với „du entscheidest“.', ref: 'zweiteilig' },
        { t: 'mc', q: 'Ich habe mich beim Kellner ___ beschwert, dass das Essen kalt war.', a: 'darüber', o: ['darauf', 'dafür', 'daran'],
          x: 'sich beschweren über → darüber, dass … (phàn nàn về việc …).', ref: 'praep-verben' },
        { t: 'mc', q: '„___ interessierst du dich?“ – „Für Politik.“', a: 'Wofür', o: ['Worüber', 'Woran', 'Wovon'],
          x: 'sich interessieren für → câu hỏi: Wofür?', ref: 'praep-verben' },
        { t: 'mc', q: 'Sie hat den ganzen Tag gearbeitet, ___ sie jetzt sehr müde ist.', a: 'sodass', o: ['indem', 'damit', 'obwohl'],
          x: 'sodass = đến nỗi, nên (chỉ kết quả).', ref: 'indem-sodass' },
        { t: 'mc', q: 'Kennst du schon den neuen ___? (Kollege)', a: 'Kollegen', o: ['Kollege', 'Kolleges', 'Kollegens'],
          x: 'der Kollege thuộc n-Deklination: Akkusativ → den neuen Kollegen.', ref: 'n-dekl' }
      ]
    },
    {
      id: 'lesen', title: 'Đọc hiểu', note: 'Đọc bài phỏng vấn rồi trả lời câu hỏi.',
      text: {
        kind: 'Interview', title: '„Ich habe wieder gelernt, mich zu langweilen“',
        p: [
          '**Die Studentin Jana Hoffmann (24) aus Münster hat ein Jahr lang auf ihr Smartphone verzichtet. Im Interview erzählt sie von ihren Erfahrungen.**',
          '*Frau Hoffmann, wie kamen Sie auf die Idee, ein Jahr ohne Smartphone zu leben?*',
          'Ich habe gemerkt, dass ich jeden Tag fast fünf Stunden am Handy verbracht habe – meistens in sozialen Netzwerken. Ich konnte mich beim Lernen kaum noch konzentrieren und habe schlecht geschlafen. Als meine Mitbewohnerin mir eines Abends sagte, dass ich ihr beim Essen gar nicht mehr zuhöre, war das für mich der Wendepunkt.',
          '*Was war am Anfang am schwierigsten?*',
          'Ganz praktische Dinge. Ich hatte keine Ahnung, wie man ohne Navigation in einer fremden Stadt den Weg findet. Für die Bahn musste ich meine Fahrkarten am Automaten kaufen, weil ich keine App mehr hatte. Außerdem haben mich viele Freunde anfangs nicht zu Partys eingeladen, weil die Einladungen nur über eine Chatgruppe verschickt wurden.',
          '*Ganz ohne Telefon waren Sie aber nicht, oder?*',
          'Nein. Ich hatte ein altes Handy, mit dem man nur telefonieren und SMS schreiben kann. Das war mir wichtig, damit meine Eltern mich im Notfall erreichen können. E-Mails habe ich zweimal am Tag am Laptop gelesen.',
          '*Was hat sich in diesem Jahr verändert?*',
          'Sehr viel. Ich lese wieder Bücher – ungefähr zwei pro Monat. Ich schlafe besser und bin morgens weniger müde. Und ich habe wieder gelernt, mich zu langweilen. Das klingt vielleicht seltsam, aber wenn ich an der Bushaltestelle warte und nichts tue, habe ich oft die besten Ideen.',
          '*Das Experiment ist vorbei. Haben Sie jetzt wieder ein Smartphone?*',
          'Ja, für mein Praktikum brauche ich es leider. Aber ich habe alle sozialen Netzwerke gelöscht, und abends um neun schalte ich das Gerät aus. Am Wochenende lasse ich es oft zu Hause.',
          '*Würden Sie das Experiment weiterempfehlen?*',
          'Auf jeden Fall – aber vielleicht nicht gleich für ein ganzes Jahr. Schon ein Monat kann zeigen, wie abhängig man vom Handy ist.'
        ]
      },
      items: [
        { t: 'mc', q: 'Warum hat Jana mit dem Experiment angefangen?', a: 'Sie war zu viel am Handy und konnte sich schlecht konzentrieren.',
          o: ['Ihr Smartphone war kaputt.', 'Ihre Eltern haben es ihr verboten.', 'Sie wollte Geld sparen.'],
          x: '„… fast fünf Stunden am Handy … Ich konnte mich beim Lernen kaum noch konzentrieren und habe schlecht geschlafen.“' },
        { t: 'tf', q: 'Ein Gespräch mit ihrer Mitbewohnerin war für Jana ein wichtiger Grund.', a: true,
          x: 'Richtig: „Als meine Mitbewohnerin mir eines Abends sagte, dass ich ihr beim Essen gar nicht mehr zuhöre, war das für mich der Wendepunkt.“' },
        { t: 'mc', q: 'Was war am Anfang ein Problem für Jana?', a: 'Ohne Navigation fand sie in fremden Städten schwer den Weg.',
          o: ['Sie konnte keine Bücher kaufen.', 'Sie konnte ihre Eltern nicht anrufen.', 'Sie durfte nicht mehr Bahn fahren.'],
          x: '„Ich hatte keine Ahnung, wie man ohne Navigation in einer fremden Stadt den Weg findet.“' },
        { t: 'tf', q: 'Jana hatte in diesem Jahr gar kein Telefon.', a: false,
          x: 'Falsch: „Ich hatte ein altes Handy, mit dem man nur telefonieren und SMS schreiben kann.“' },
        { t: 'mc', q: 'Warum hatte Jana ein altes Handy?', a: 'Damit ihre Eltern sie im Notfall erreichen konnten.',
          o: ['Damit sie ihre E-Mails lesen konnte.', 'Weil sie Fotos machen wollte.', 'Weil ihre Freunde es verlangt haben.'],
          x: '„Das war mir wichtig, damit meine Eltern mich im Notfall erreichen können.“ E-Mail thì chị đọc trên laptop.' },
        { t: 'tf', q: 'Jana hat ihre E-Mails jeden Tag auf dem Laptop gelesen.', a: true,
          x: 'Richtig: „E-Mails habe ich zweimal am Tag am Laptop gelesen.“' },
        { t: 'mc', q: 'Was sagt Jana über Langeweile?', a: 'Wenn sie nichts tut, hat sie oft gute Ideen.',
          o: ['Langeweile macht sie nervös.', 'Sie langweilt sich nie.', 'Sie liest Bücher, damit sie sich nicht langweilt.'],
          x: '„… wenn ich an der Bushaltestelle warte und nichts tue, habe ich oft die besten Ideen.“' },
        { t: 'tf', q: 'Heute benutzt Jana ihr Smartphone genauso wie vor dem Experiment.', a: false,
          x: 'Falsch: chị đã xóa mạng xã hội, tắt máy lúc 9 giờ tối và cuối tuần thường để điện thoại ở nhà.' },
        { t: 'mc', q: 'Was empfiehlt Jana anderen Menschen?', a: 'Es zuerst für eine kürzere Zeit zu versuchen.',
          o: ['Ihr Smartphone sofort zu verkaufen.', 'Unbedingt ein ganzes Jahr ohne Handy zu leben.', 'Mehr soziale Netzwerke zu benutzen.'],
          x: '„… aber vielleicht nicht gleich für ein ganzes Jahr. Schon ein Monat kann zeigen, wie abhängig man vom Handy ist.“' }
      ]
    },
    {
      id: 'hoeren', title: 'Nghe hiểu', note: 'Bấm Nghe để nghe từng đoạn (tối đa 2 lần), rồi trả lời câu hỏi.',
      clips: [
        { kind: 'Durchsage', title: 'Thông báo trên tàu',
          lines: [
            { v: 'f', t: 'Sehr geehrte Fahrgäste, wegen einer technischen Störung am Zug endet diese Fahrt heute bereits in Fulda. Reisende nach Frankfurt nutzen bitte den Intercity, der um sechzehn Uhr zweiundvierzig von Gleis 3 abfährt. Ihre Fahrkarten gelten auch in diesem Zug. Wir bitten um Ihr Verständnis.' }
          ] },
        { kind: 'Radio', title: 'Tin ngắn về thư viện thành phố',
          lines: [
            { v: 'm', t: 'Die Stadtbibliothek in Bremen hat ab nächster Woche länger geöffnet: Montag bis Samstag von neun bis zweiundzwanzig Uhr. Außerdem können sich alle Bürgerinnen und Bürger ab sofort kostenlos einen Bibliotheksausweis ausstellen lassen. Bisher kostete er zwölf Euro im Jahr. Die Stadt möchte damit erreichen, dass vor allem mehr junge Menschen die Bibliothek nutzen.' }
          ] },
        { kind: 'Gespräch', title: 'Daniel kể chuyện chuyển về nông thôn',
          lines: [
            { s: 'Katrin', v: 'f', t: 'Stimmt es, dass ihr aus München wegziehen wollt, Daniel?' },
            { s: 'Daniel', v: 'm', t: 'Ja, im Sommer ziehen wir in ein kleines Dorf in der Nähe von Rosenheim. Die Mieten in München sind einfach zu hoch. Für unsere Dreizimmerwohnung zahlen wir fast zweitausend Euro.' },
            { s: 'Katrin', v: 'f', t: 'Und was ist mit deiner Arbeit?' },
            { s: 'Daniel', v: 'm', t: 'Meine Firma erlaubt mir, drei Tage pro Woche im Homeoffice zu arbeiten. An den anderen zwei Tagen fahre ich mit dem Zug nach München. Das dauert etwa eine Stunde.' },
            { s: 'Katrin', v: 'f', t: 'Hast du keine Angst, dass es dir auf dem Land zu langweilig wird?' },
            { s: 'Daniel', v: 'm', t: 'Ein bisschen schon. Aber für die Kinder ist es toll: Sie können draußen spielen, und die Schule ist nur fünf Minuten zu Fuß entfernt. Und ehrlich gesagt freue ich mich auch auf die Ruhe.' },
            { s: 'Katrin', v: 'f', t: 'Dann besuche ich euch bestimmt bald!' }
          ] }
      ],
      items: [
        { t: 'mc', c: 0, q: 'Warum endet der Zug in Fulda?', a: 'Wegen einer technischen Störung.', o: ['Wegen eines Streiks.', 'Wegen eines Unwetters.', 'Wegen Bauarbeiten.'],
          x: '„… wegen einer technischen Störung am Zug endet diese Fahrt heute bereits in Fulda.“' },
        { t: 'tf', c: 0, q: 'Reisende nach Frankfurt brauchen für den Intercity eine neue Fahrkarte.', a: false,
          x: 'Falsch: „Ihre Fahrkarten gelten auch in diesem Zug.“' },
        { t: 'mc', c: 1, q: 'Was ändert sich bei den Öffnungszeiten?', a: 'Die Bibliothek ist abends länger geöffnet.',
          o: ['Die Bibliothek ist auch sonntags geöffnet.', 'Die Bibliothek öffnet erst um zwölf Uhr.', 'Die Bibliothek ist samstags geschlossen.'],
          x: 'Thư viện „hat ab nächster Woche länger geöffnet: Montag bis Samstag von neun bis zweiundzwanzig Uhr“ – mở đến 22 giờ, Chủ nhật không mở.' },
        { t: 'tf', c: 1, q: 'Der Bibliotheksausweis kostet jetzt zwölf Euro im Jahr.', a: false,
          x: 'Falsch: thẻ bây giờ miễn phí; „Bisher kostete er zwölf Euro im Jahr.“' },
        { t: 'mc', c: 1, q: 'Was möchte die Stadt erreichen?', a: 'Mehr junge Menschen sollen die Bibliothek nutzen.',
          o: ['Die Bibliothek soll mehr Geld verdienen.', 'Die Bibliothek soll mehr Bücher kaufen.', 'Weniger Menschen sollen abends kommen.'],
          x: '„… dass vor allem mehr junge Menschen die Bibliothek nutzen.“' },
        { t: 'mc', c: 2, q: 'Warum zieht Daniels Familie aufs Land?', a: 'Die Mieten in München sind zu hoch.',
          o: ['Daniel hat eine neue Stelle in Rosenheim.', 'Die Kinder gehen dort schon zur Schule.', 'Daniel findet München zu laut.'],
          x: '„Die Mieten in München sind einfach zu hoch.“' },
        { t: 'mc', c: 2, q: 'Wie oft fährt Daniel in Zukunft nach München?', a: 'Zweimal pro Woche.', o: ['Dreimal pro Woche.', 'Jeden Tag.', 'Einmal im Monat.'],
          x: '„… drei Tage pro Woche im Homeoffice … An den anderen zwei Tagen fahre ich mit dem Zug nach München.“' },
        { t: 'tf', c: 2, q: 'Daniel hat überhaupt keine Angst vor dem Leben auf dem Land.', a: false,
          x: 'Falsch: Katrin hỏi anh có sợ ở nông thôn sẽ buồn chán không, Daniel trả lời „Ein bisschen schon.“' }
      ]
    }
  ]
});
