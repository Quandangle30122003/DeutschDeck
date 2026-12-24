/* =========================================================================
   DeutschDeck – Ngữ pháp B2 (phần 2: Lektion 7–12, theo Sicher! aktuell B2)
   Cấu trúc giống data/grammar-a1.js. Nội dung tự biên soạn.
   ========================================================================= */
DD.addGrammar([

{
  id: 'b2-nomen-praep', level: 'B2', lektion: ['B2-7'],
  title: 'Danh từ đi với giới từ',
  summary: 'die Angst vor, das Interesse an, die Lust auf, das Verhältnis zu, die Sehnsucht nach …',
  sections: [
    { heading: 'Danh từ + giới từ cố định',
      table: { head: ['Giới từ', 'Danh từ', 'Ví dụ'], rows: [
        ['**auf** + Akk.', 'die Lust, die Hoffnung, die Antwort, die Rücksicht, der Anspruch', 'Ich habe keine **Lust auf** Kino.'],
        ['**an** + Dat.', 'das Interesse, die Kritik, die Teilnahme, der Zweifel', 'Es gibt viel **Kritik an** dem Plan.'],
        ['**an** + Akk.', 'die Erinnerung, der Gedanke, der Glaube', 'Ich habe keine **Erinnerung an** den Abend.'],
        ['**für** + Akk.', 'das Verständnis, die Verantwortung, der Grund', 'Ich habe **Verständnis für** deine Lage.'],
        ['**nach** + Dat.', 'die Sehnsucht, der Wunsch, die Suche, die Nachfrage', 'Die **Nachfrage nach** Wohnungen steigt.'],
        ['**über** + Akk.', 'die Freude, der Ärger, das Gespräch, die Diskussion', 'Wir hatten ein langes **Gespräch über** die Zukunft.'],
        ['**um** + Akk.', 'die Bitte (về điều gì), die Sorge, der Streit', 'Er hat eine **Bitte um** Hilfe.'],
        ['**vor** + Dat.', 'die Angst, der Respekt, die Warnung, der Schutz', 'Viele haben **Angst vor** Prüfungen.'],
        ['**zu** + Dat.', 'die Beziehung, das Verhältnis, die Einladung, der Beitrag', 'Ich habe ein gutes **Verhältnis zu** meinen Eltern.'],
        ['**mit** + Dat.', 'der Kontakt, die Erfahrung, das Problem', 'Hast du **Erfahrung mit** Kindern?'],
        ['**von** + Dat.', 'die Abhängigkeit, der Abschied', 'Die **Abhängigkeit vom** Öl ist ein Problem.'],
        ['**gegen** + Akk.', 'der Protest, das Mittel, die Allergie', 'Gibt es ein **Mittel gegen** Husten?'] ] },
      tip: 'Phần lớn danh từ giữ giới từ của động từ/tính từ gốc: sich erinnern **an** → die Erinnerung **an**; Angst haben **vor** → die Angst **vor**; abhängig **von** → die Abhängigkeit **von**. Ngoại lệ hay gặp: sich interessieren **für** → das Interesse **an**.' },
    { heading: 'Hỏi và đại từ hóa',
      body: 'Giống động từ có giới từ: **Wovor** hast du Angst? – **Vor** der Prüfung. Ich habe Angst **davor**, dass ich durchfalle.\nVới người: **Vor wem** hast du Respekt? – **Vor** meiner Lehrerin.\nLưu ý: **die Bitte an** + Akk. (nhờ **ai**) – **die Bitte um** + Akk. (nhờ **điều gì**): Ich habe eine Bitte **an** dich: …' }
  ],
  exercises: [
    { type: 'choice', q: 'Hast du Lust ___ einen Kaffee?', options: ['auf', 'an', 'für'], answer: 0, explain: 'die Lust auf + Akkusativ.' },
    { type: 'choice', q: 'Viele Menschen haben Angst ___ Spinnen.', options: ['vor', 'von', 'über'], answer: 0, explain: 'die Angst vor + Dativ.' },
    { type: 'choice', q: 'Er hat großes Interesse ___ moderner Architektur.', options: ['an', 'für', 'auf'], answer: 0, explain: 'das Interesse an + Dativ (moderner Architektur là đuôi Dativ).' },
    { type: 'choice', q: 'Die Nachfrage ___ Elektroautos ist gestiegen.', options: ['nach', 'an', 'über'], answer: 0, explain: 'die Nachfrage nach + Dativ.' },
    { type: 'choice', q: 'Ich habe keine Erinnerung ___ diesen Abend.', options: ['an', 'von', 'über'], answer: 0, explain: 'die Erinnerung an + Akkusativ.' },
    { type: 'choice', q: 'Es gibt viel Kritik ___ der neuen Regel.', options: ['an', 'gegen', 'über'], answer: 0, explain: 'die Kritik an + Dativ.' },
    { type: 'choice', q: 'Die Teilnahme ___ dem Kurs ist kostenlos.', options: ['an', 'bei', 'zu'], answer: 0, explain: 'die Teilnahme an + Dativ.' },
    { type: 'choice', q: '___ hast du Angst? – Vor der Prüfung.', options: ['Wovor', 'Wovon', 'Davor'], answer: 0, explain: 'Hỏi về sự vật: wo(r) + giới từ → Wovor.' },
    { type: 'fill', q: 'Ich habe eine Bitte ___ dich: Kannst du mir helfen? (nhờ ai)', answer: 'an', explain: 'die Bitte an + người; die Bitte um + điều được nhờ.' },
    { type: 'fill', q: 'Wir hatten eine lange Diskussion ___ das Thema Klimaschutz.', answer: 'über', explain: 'die Diskussion über + Akkusativ.' },
    { type: 'fill', q: 'Sie hat ein enges Verhältnis ___ ihrem Vater.', answer: 'zu', explain: 'das Verhältnis zu + Dativ.' },
    { type: 'fill', q: 'Hast du schon Erfahrung ___ Kindern?', answer: 'mit', explain: 'die Erfahrung mit + Dativ.' },
    { type: 'tf', q: '"die Sorge um die Kinder" dùng đúng giới từ.', answer: true, explain: 'die Sorge um + Akkusativ.' }
  ]
},

{
  id: 'b2-konj1', level: 'B2', lektion: ['B2-7'],
  title: 'Lời nói gián tiếp với Konjunktiv I',
  summary: 'Er sagt, er habe keine Zeit. · Sie sagte, sie sei krank gewesen. · Konj. I trùng thức thường → dùng Konj. II.',
  sections: [
    { heading: 'Konjunktiv I dùng khi nào?',
      body: 'Trong **văn viết** (báo chí, báo cáo, bản tin), Konjunktiv I dùng để **thuật lại lời người khác** một cách trung lập – người viết không khẳng định điều đó đúng:\nDer Minister sagte: „Ich **bin** nicht informiert worden." → Der Minister sagte, er **sei** nicht informiert worden.\nTrong văn nói hằng ngày người ta thường dùng câu dass với thức thường, hoặc **würde**.' },
    { heading: 'Hình thức',
      body: 'Gốc nguyên mẫu + **-e, -est, -e, -en, -et, -en**. Thực tế chủ yếu dùng **ngôi 3 số ít** (er/sie/es):',
      table: { head: ['Nguyên mẫu', 'er/sie/es', 'Ví dụ'], rows: [
        ['sein', '**sei** (wir/sie **seien**)', 'Er sagt, er **sei** müde.'],
        ['haben', '**habe**', 'Sie sagt, sie **habe** keine Zeit.'],
        ['werden', '**werde**', 'Er sagt, er **werde** kommen.'],
        ['können / müssen', '**könne / müsse**', 'Sie sagt, sie **müsse** arbeiten.'],
        ['wissen', '**wisse**', 'Er behauptet, er **wisse** nichts.'],
        ['geben / kommen', '**gebe / komme**', 'Sie sagt, es **gebe** ein Problem.'] ] } },
    { heading: 'Thì trong lời gián tiếp',
      table: { head: ['Lời trực tiếp', 'Lời gián tiếp'], rows: [
        ['„Ich **arbeite** viel."', 'Er sagt, er **arbeite** viel.'],
        ['„Ich **habe** viel **gearbeitet**." / „Ich **war** krank."', 'Er sagt, er **habe** viel **gearbeitet**. / …, er **sei** krank **gewesen**.'],
        ['„Ich **werde** kommen."', 'Er sagt, er **werde** kommen.'] ] },
      tip: 'Mọi thì quá khứ (Präteritum, Perfekt, Plusquamperfekt) đều thành **habe / sei + Partizip II**.' },
    { heading: 'Konj. I trùng thức thường → dùng Konj. II',
      body: 'Ở ngôi **ich, wir, sie (họ)** Konj. I thường giống hệt thức thường (sie **haben**). Khi đó dùng **Konjunktiv II** hoặc **würde**:\nSie sagen, sie **haben** keine Zeit. → Sie sagen, sie **hätten** keine Zeit.\nDie Kinder sagen, sie **kommen** morgen. → …, sie **kämen** morgen / sie **würden** morgen **kommen**.' },
    { heading: 'Câu hỏi và mệnh lệnh gián tiếp',
      body: '- Câu hỏi W: Er fragt, **wann** der Zug **komme**. Câu hỏi có/không: Sie fragt, **ob** ich Zeit **habe**.\n- Mệnh lệnh: **sollen** (ra lệnh) hoặc **mögen** (lịch sự): „Komm sofort!" → Er sagt, ich **solle** sofort kommen. „Nehmen Sie bitte Platz!" → Sie sagt, ich **möge** Platz nehmen.',
      tip: 'Nhớ đổi **đại từ** và **trạng từ** theo người thuật: „Ich komme **morgen** zu **dir**." → Er sagte, er komme **am nächsten Tag** zu **mir**.' }
  ],
  exercises: [
    { type: 'choice', q: 'Er sagt: „Ich bin krank." → Er sagt, er ___ krank.', options: ['ist', 'sei', 'wäre gewesen'], answer: 1, explain: 'sein → Konj. I: er sei.' },
    { type: 'choice', q: 'Sie sagt: „Ich habe keine Zeit." → Sie sagt, sie ___ keine Zeit.', options: ['habe', 'hat', 'hätte gehabt'], answer: 0, explain: 'haben → Konj. I: sie habe.' },
    { type: 'choice', q: 'Der Sprecher sagte: „Der Zug hatte Verspätung." → Der Sprecher sagte, der Zug ___ Verspätung gehabt.', options: ['habe', 'hatte', 'sei'], answer: 0, explain: 'Quá khứ → habe + Partizip II.' },
    { type: 'choice', q: 'Sie erzählte: „Ich bin nach Rom gefahren." → Sie erzählte, sie ___ nach Rom gefahren.', options: ['habe', 'sei', 'wäre gewesen'], answer: 1, explain: 'fahren chia với sein → sei gefahren.' },
    { type: 'choice', q: 'Die Studenten sagen: „Wir haben keine Lust." → Die Studenten sagen, sie ___ keine Lust.', options: ['haben', 'hätten', 'habe'], answer: 1, explain: 'Konj. I "haben" trùng thức thường → dùng Konj. II hätten.' },
    { type: 'fill', q: 'Er behauptet, er ___ von nichts gewusst. (Konj. I của haben)', answer: 'habe', explain: 'er habe + Partizip II.' },
    { type: 'fill', q: 'Die Ministerin erklärte, sie ___ morgen nach Berlin reisen. (Konj. I của werden)', answer: 'werde', explain: 'Tương lai: sie werde + nguyên mẫu.' },
    { type: 'fill', q: 'Laut Polizei ___ niemand verletzt worden. (Konj. I của sein)', answer: 'sei', explain: 'Bị động quá khứ: sei … worden.' },
    { type: 'choice', q: 'Er fragt: „Wann beginnt der Kurs?" → Er fragt, wann der Kurs ___.', options: ['beginne', 'beginnt er', 'begonnen hat er'], answer: 0, explain: 'Câu hỏi gián tiếp: từ hỏi + động từ (Konj. I) ở cuối.' },
    { type: 'choice', q: 'Die Ärztin sagt: „Nehmen Sie die Tabletten dreimal täglich!" → Die Ärztin sagt, ich ___ die Tabletten dreimal täglich nehmen.', options: ['solle', 'soll es', 'sollen'], answer: 0, explain: 'Mệnh lệnh gián tiếp: sollen (Konj. I: ich solle).' },
    { type: 'choice', q: '„Ich komme morgen zu dir." (thuật lại vài ngày sau) → Er sagte, er komme ___ zu mir.', options: ['am nächsten Tag', 'morgen', 'gestern'], answer: 0, explain: 'Khi thuật lại về sau, "morgen" thành "am nächsten Tag".' },
    { type: 'tf', q: '"Sie sagt, sie sei gestern im Kino gewesen." là lời gián tiếp về quá khứ.', answer: true, explain: 'sei + gewesen → quá khứ.' },
    { type: 'order', q: 'Sắp xếp (bắt đầu bằng "Der"): "Người phát ngôn nói rằng công ty không có vấn đề gì."', words: ['Der', 'Sprecher', 'sagte,', 'die', 'Firma', 'habe', 'keine', 'Probleme'], answer: 'Der Sprecher sagte, die Firma habe keine Probleme', explain: 'Lời gián tiếp không có dass: trật tự câu chính, động từ Konj. I ở vị trí 2.' }
  ]
},

{
  id: 'b2-wer-was', level: 'B2', lektion: ['B2-7'],
  title: 'Mệnh đề quan hệ với wer, was, wo(r)-',
  summary: 'Wer …, (der) … · alles, was … · das Beste, was … · etwas, worüber … · die Stadt, wo …',
  sections: [
    { heading: 'wer = "ai mà, bất kỳ ai"',
      body: '**wer** mở đầu câu quan hệ không có danh từ đứng trước, chỉ **bất kỳ ai**:\n**Wer** viel liest, (**der**) weiß viel.\nNếu cách ở hai vế khác nhau thì **phải** có đại từ chỉ định ở câu chính:\n**Wer** mir hilft, **dem** helfe ich auch. (wer – Nom., dem – Dat.)\n**Wen** ich nicht kenne, **dem** öffne ich nicht.',
      table: { head: ['Cách', 'wer', 'đại từ ở câu chính'], rows: [
        ['Nom.', 'wer', 'der'], ['Akk.', 'wen', 'den'], ['Dat.', 'wem', 'dem'], ['Gen.', 'wessen', 'dessen'] ] },
      tip: 'Chỉ khi cả hai vế đều là **Nominativ** (wer … der) mới được bỏ der. Câu nổi tiếng: Wer zu spät kommt, **den** bestraft das Leben. (wer – Nom., den – Akk. → bắt buộc có den)' },
    { heading: 'was sau alles, etwas, nichts, das, so sánh nhất và cả câu',
      body: 'Dùng **was** (không dùng das) sau:\n- **alles, etwas, nichts, vieles, manches, einiges**: Das ist **alles, was** ich weiß.\n- đại từ **das**: **Das, was** du sagst, stimmt nicht.\n- **so sánh nhất dùng như danh từ giống trung**: Das ist **das Beste, was** mir passieren konnte.\n- **cả câu phía trước**: Er hat die Prüfung bestanden, **was** mich sehr freut.' },
    { heading: 'wo(r) + giới từ và wo',
      body: '- Động từ có giới từ, từ quy chiếu là **alles, etwas, nichts, das** hoặc **cả câu**: **wo(r) + giới từ**: Das ist etwas, **worüber** ich nie spreche. Er hat mir geholfen, **wofür** ich ihm dankbar bin.\n- **wo** thay cho in dem / in der khi chỉ **nơi chốn**: Das ist die Stadt, **wo** (= in der) ich geboren bin.',
      tip: 'Với danh từ chỉ **người** vẫn dùng giới từ + der/die/das: Das ist der Freund, **auf den** ich mich verlassen kann (không dùng worauf).' }
  ],
  exercises: [
    { type: 'choice', q: '___ viel Sport treibt, lebt gesünder.', options: ['Wer', 'Der', 'Was'], answer: 0, explain: 'Bất kỳ ai → wer.' },
    { type: 'choice', q: 'Wer mir hilft, ___ helfe ich auch.', options: ['der', 'den', 'dem'], answer: 2, explain: 'helfen + Dativ → dem.' },
    { type: 'choice', q: 'Wer zu spät kommt, ___ bestraft das Leben.', options: ['der', 'den', 'dem'], answer: 1, explain: 'bestrafen + Akkusativ → den.' },
    { type: 'choice', q: 'Das ist alles, ___ ich weiß.', options: ['das', 'was', 'wo'], answer: 1, explain: 'Sau alles → was.' },
    { type: 'choice', q: 'Das ist das Schönste, ___ ich je gesehen habe.', options: ['das', 'was', 'welches'], answer: 1, explain: 'Sau so sánh nhất dùng như danh từ → was.' },
    { type: 'choice', q: 'Er hat mir Blumen geschenkt, ___ mich sehr gefreut hat.', options: ['das', 'was', 'die'], answer: 1, explain: 'Quy chiếu cả câu → was.' },
    { type: 'choice', q: 'Vieles, ___ in der Zeitung steht, stimmt nicht.', options: ['was', 'das', 'wer'], answer: 0, explain: 'Sau vieles → was.' },
    { type: 'choice', q: 'Es gibt nichts, ___ ich mich mehr freue als auf den Urlaub.', options: ['worauf', 'auf das', 'darauf'], answer: 0, explain: 'sich freuen auf + từ quy chiếu nichts → worauf.' },
    { type: 'fill', q: 'Das ist die Stadt, ___ ich studiert habe. (một từ, chỉ nơi chốn)', answer: 'wo', accept: ['in der'], explain: 'wo = in der (nơi chốn).' },
    { type: 'fill', q: 'Gibt es etwas, ___ ich dir helfen kann? (helfen bei)', answer: 'wobei', explain: 'etwas + giới từ bei → wobei.' },
    { type: 'fill', q: '___ ich einlade, entscheide ich selbst. (Akk. của wer)', answer: 'Wen', explain: 'einladen + Akkusativ → wen.' },
    { type: 'tf', q: '"Das ist der Mann, worüber ich gesprochen habe." đúng ngữ pháp.', answer: false, explain: 'Với người: über den ich gesprochen habe.' },
    { type: 'order', q: 'Sắp xếp: "Đó là điều tốt nhất mà bạn có thể làm."', words: ['Das', 'ist', 'das', 'Beste,', 'was', 'du', 'tun', 'kannst'], answer: 'Das ist das Beste, was du tun kannst', explain: 'das Beste + was.' }
  ]
},

{
  id: 'b2-vergleich', level: 'B2', lektion: ['B2-7'],
  title: 'Câu so sánh: je … desto/umso, als, wie',
  summary: 'Je mehr man übt, desto besser spricht man. · teurer, als wir dachten · nicht so einfach, wie es aussieht.',
  sections: [
    { heading: 'je … desto / je … umso',
      body: '**je** + so sánh hơn mở đầu **câu phụ** (động từ cuối); **desto / umso** + so sánh hơn mở đầu **câu chính** (động từ chia đứng ngay sau):\n**Je** mehr man **übt**, **desto besser spricht** man.\n**Je** länger ich in Berlin **wohne**, **umso mehr gefällt** mir die Stadt.',
      tip: 'Dạng rút gọn hay gặp: **Je eher, desto besser!** (Càng sớm càng tốt!)' },
    { heading: 'Câu so sánh với als và wie',
      body: '- **Không bằng nhau**: so sánh hơn + **als** (+ câu phụ, động từ cuối): Die Prüfung war leichter, **als** ich **gedacht hatte**.\n- **Bằng nhau**: (genau)**so** + tính từ + **wie**: Der Film war **so** spannend, **wie** alle **gesagt hatten**.\n- **Không bằng**: **nicht so** + tính từ + **wie**: Es ist **nicht so** einfach, **wie** es **aussieht**.\n- Với **anders**: Es kam **anders**, **als** wir geplant hatten.',
      tip: 'Dạng rút gọn với Partizip II: Der Ausflug war schöner **als erwartet**. Es ist teurer **als gedacht**.' },
    { heading: 'So sánh không có thật',
      body: 'Xem bài Konjunktiv II: Er tut so, **als ob** er krank **wäre** / **als wäre** er krank. Động từ ở **Konjunktiv II** vì đó là điều không có thật.' }
  ],
  exercises: [
    { type: 'choice', q: 'Je länger ich warte, ___ nervöser werde ich.', options: ['desto', 'als', 'so'], answer: 0, explain: 'je … desto + so sánh hơn.' },
    { type: 'choice', q: 'Je ___ du lernst, desto besser wird deine Note.', options: ['mehr', 'viel', 'meisten'], answer: 0, explain: 'Sau je là so sánh hơn: mehr.' },
    { type: 'choice', q: 'Je früher wir losfahren, umso weniger Verkehr ___.', options: ['gibt es', 'es gibt', 'geben es'], answer: 0, explain: 'Sau umso + so sánh hơn, động từ chia đứng ngay sau.' },
    { type: 'choice', q: 'Die Reise war teurer, ___ wir geplant hatten.', options: ['als', 'wie', 'dass'], answer: 0, explain: 'So sánh hơn + als.' },
    { type: 'choice', q: 'Der Test war genauso schwer, ___ ich erwartet hatte.', options: ['als', 'wie', 'als ob'], answer: 1, explain: 'Bằng nhau: genauso … wie.' },
    { type: 'choice', q: 'Das Problem ist nicht so groß, ___ du denkst.', options: ['wie', 'als', 'dass'], answer: 0, explain: 'nicht so … wie.' },
    { type: 'choice', q: 'Er tut so, als ___ er der Chef.', options: ['wäre', 'ist', 'war'], answer: 0, explain: 'So sánh không thật: als + Konj. II đứng ngay sau.' },
    { type: 'fill', q: 'Je eher, ___ besser!', answer: 'desto', accept: ['umso'], explain: 'Je eher, desto besser = càng sớm càng tốt.' },
    { type: 'fill', q: 'Es kam ganz anders, ___ wir gedacht hatten.', answer: 'als', explain: 'anders + als.' },
    { type: 'fill', q: 'Der Urlaub war schöner ___ erwartet.', answer: 'als', explain: 'So sánh hơn + als erwartet.' },
    { type: 'tf', q: '"Je mehr ich esse, desto dicker ich werde." đúng ngữ pháp.', answer: false, explain: 'Sau desto + so sánh hơn, động từ chia đứng ngay sau: desto dicker werde ich.' },
    { type: 'order', q: 'Sắp xếp (bắt đầu bằng "Je"): "Càng lớn tuổi người ta càng điềm tĩnh."', words: ['Je', 'älter', 'man', 'wird,', 'desto', 'ruhiger', 'wird', 'man'], answer: 'Je älter man wird, desto ruhiger wird man', explain: 'Câu je: động từ cuối; câu desto: động từ ngay sau cụm so sánh.' }
  ]
},

{
  id: 'b2-nominal', level: 'B2', lektion: ['B2-8'],
  title: 'Danh từ hóa: chuyển giữa văn động từ và văn danh từ',
  summary: 'Wenn man Sport treibt … → Beim Sporttreiben … · weil es regnet → wegen des Regens · die Preise steigen → der Anstieg der Preise.',
  sections: [
    { heading: 'Vì sao cần danh từ hóa?',
      body: 'Văn viết trang trọng (báo chí, khoa học, thông báo) ưa **Nominalstil**: thông tin dồn vào danh từ, câu gọn hơn.\n**Verbalstil**: **Wenn** man regelmäßig Sport **treibt**, bleibt man gesund.\n**Nominalstil**: **Bei regelmäßigem Sporttreiben** bleibt man gesund.' },
    { heading: 'Tạo danh từ từ động từ',
      table: { head: ['Cách', 'Ví dụ'], rows: [
        ['Nguyên mẫu viết hoa (das)', 'essen → das **Essen**, einkaufen → das **Einkaufen**'],
        ['-ung (die)', 'entwickeln → die **Entwicklung**, ernähren → die **Ernährung**'],
        ['Gốc động từ, có khi đổi nguyên âm', 'verkaufen → der **Verkauf**, beginnen → der **Beginn**, ankommen → die **Ankunft**, abfahren → die **Abfahrt**'],
        ['Dạng khác', 'helfen → die **Hilfe**, suchen → die **Suche**, zunehmen → die **Zunahme**, steigen → der **Anstieg**'] ] },
      tip: 'Học danh từ **kèm giống**: der Kauf, der Verzicht, der Anstieg, die Zunahme, die Abnahme, das Wachstum.' },
    { heading: 'Các thành phần khác đổi theo',
      table: { head: ['Verbalstil', 'Nominalstil'], rows: [
        ['chủ ngữ: **die Preise** steigen', 'Genitiv: der Anstieg **der Preise**'],
        ['tân ngữ: man **verkauft das Haus**', 'Genitiv: der Verkauf **des Hauses**'],
        ['đại từ: **er** kommt an', 'đại từ sở hữu: **seine** Ankunft'],
        ['trạng từ: man isst **gesund**', 'tính từ: **gesunde** Ernährung'],
        ['**weil** …', '**wegen** + Gen.'],
        ['**wenn / als** …', '**bei** + Dat.'],
        ['**nachdem / bevor** …', '**nach / vor** + Dat.'],
        ['**obwohl** …', '**trotz** + Gen.'],
        ['**damit / um … zu**', '**zu / für** + danh từ'] ] },
      tip: 'Danh từ không có mạo từ thì dùng **von** + Dativ thay cho Genitiv: der Verkauf **von** Obst. Tránh xếp quá hai Genitiv liền nhau.' }
  ],
  exercises: [
    { type: 'choice', q: 'Weil es stark regnete, … → ___ des starken Regens …', options: ['Wegen', 'Trotz', 'Bei'], answer: 0, explain: 'weil ↔ wegen + Genitiv.' },
    { type: 'choice', q: 'Als er ankam, … → Bei ___ …', options: ['seiner Ankunft', 'seiner Ankommung', 'seinem Ankam'], answer: 0, explain: 'ankommen → die Ankunft; er → sein.' },
    { type: 'choice', q: 'Danh từ của "verkaufen":', options: ['die Verkaufung', 'der Verkauf', 'die Verkauft'], answer: 1, explain: 'Gốc động từ → der Verkauf.' },
    { type: 'choice', q: 'Obwohl er krank war, ging er arbeiten. → ___ seiner Krankheit ging er arbeiten.', options: ['Trotz', 'Wegen', 'Während'], answer: 0, explain: 'obwohl ↔ trotz + Genitiv.' },
    { type: 'choice', q: 'Die Preise steigen. →', options: ['der Anstieg der Preise', 'das Steigen von die Preise', 'die Preise Anstieg'], answer: 0, explain: 'Chủ ngữ thành Genitiv: der Anstieg der Preise.' },
    { type: 'choice', q: 'Die Zahl der Arbeitslosen nimmt zu. → ___ der Zahl der Arbeitslosen', options: ['die Zunahme', 'die Zunehmung', 'der Zunahm'], answer: 0, explain: 'zunehmen → die Zunahme.' },
    { type: 'choice', q: 'Damit die Umwelt geschützt wird, … → ___ Schutz der Umwelt …', options: ['Zum', 'Beim', 'Vom'], answer: 0, explain: 'damit ↔ zu + danh từ: zum Schutz.' },
    { type: 'choice', q: 'Wenn man Sport treibt, … → ___ Sporttreiben …', options: ['Beim', 'Zum', 'Nach dem'], answer: 0, explain: 'wenn ↔ bei + Dativ.' },
    { type: 'fill', q: 'Nachdem wir gegessen hatten, … → Nach dem ___ … (danh từ)', answer: 'Essen', explain: 'Nguyên mẫu viết hoa: das Essen.' },
    { type: 'fill', q: 'Bevor ich abreise, … → Vor meiner ___ …', answer: 'Abreise', explain: 'abreisen → die Abreise.' },
    { type: 'fill', q: 'Man ernährt sich gesund. → eine gesund___ Ernährung (đuôi tính từ)', answer: 'e', explain: 'Trạng từ thành tính từ: eine gesunde Ernährung.' },
    { type: 'fill', q: 'Danh từ của "entwickeln": die ___', answer: 'Entwicklung', accept: ['die Entwicklung'], explain: 'Động từ + -ung.' },
    { type: 'tf', q: '"der Verkauf von Obst" đúng hơn "der Verkauf Obstes".', answer: true, explain: 'Danh từ không có mạo từ → von + Dativ.' }
  ]
},

{
  id: 'b2-konditional', level: 'B2', lektion: ['B2-8', 'B2-3'],
  title: 'Điều kiện: falls, sofern, es sei denn … & câu wenn rút gọn',
  summary: 'Falls / Sofern … · …, es sei denn, … · Hast du Zeit, (dann) komm vorbei! · bei Regen, im Falle eines Unfalls, ohne Hilfe.',
  sections: [
    { heading: 'Liên từ điều kiện',
      table: { head: ['Liên từ', 'Nghĩa', 'Ví dụ'], rows: [
        ['**wenn**', 'nếu, khi', '**Wenn** du Zeit hast, komm vorbei.'],
        ['**falls / im Fall(e), dass**', 'trong trường hợp, lỡ như', '**Falls** es regnet, nehmen wir den Bus.'],
        ['**sofern / vorausgesetzt, (dass)**', 'miễn là, với điều kiện', 'Wir kommen, **sofern** wir einen Babysitter finden.'],
        ['**unter der Bedingung, dass**', 'với điều kiện là', 'Ich helfe dir, **unter der Bedingung, dass** du mir auch hilfst.'],
        ['**es sei denn, …**', 'trừ khi', 'Wir grillen, **es sei denn**, es **regnet**.'],
        ['**außer wenn**', 'trừ khi', 'Ich jogge jeden Tag, **außer wenn** es schneit.'] ] },
      tip: 'Sau **es sei denn,** là **câu chính** (động từ ở vị trí 2): …, es sei denn, **du hilfst** mir. Cũng có thể: …, es sei denn, **dass** du mir **hilfst**.' },
    { heading: 'Câu wenn rút gọn: động từ lên đầu',
      body: 'Bỏ **wenn**, đưa động từ chia lên **đầu câu**; câu chính thường bắt đầu bằng **dann** hoặc **so**:\n**Wenn** du Fragen **hast**, ruf mich an. → **Hast** du Fragen, (**dann**) ruf mich an.\n**Wenn** das Wetter schön **ist**, gehen wir baden. → **Ist** das Wetter schön, **dann** gehen wir baden.\nRất hay gặp trong thư từ, hướng dẫn: **Sollten** Sie Fragen haben, wenden Sie sich an uns. (= Falls Sie Fragen haben, …)' },
    { heading: 'Giới từ chỉ điều kiện',
      table: { head: ['Câu phụ', 'Giới từ'], rows: [
        ['**Wenn** es regnet, …', '**Bei** Regen …'],
        ['**Falls** ein Unfall passiert, …', '**Im Fall(e)** eines Unfalls … (+ Gen.)'],
        ['**Wenn** du mir nicht hilfst, …', '**Ohne** deine Hilfe …'],
        ['**Wenn** das Wetter gut ist, …', '**Bei** gutem Wetter …'] ] } }
  ],
  exercises: [
    { type: 'choice', q: 'Wir gehen wandern, ___ es regnet.', options: ['es sei denn', 'sofern', 'falls'], answer: 0, explain: 'Nghĩa: trừ khi trời mưa → es sei denn.' },
    { type: 'choice', q: 'Ich komme mit, ___ ich rechtzeitig fertig werde.', options: ['sofern', 'es sei denn', 'ohne'], answer: 0, explain: 'sofern = miễn là.' },
    { type: 'choice', q: '___ Regen fällt das Konzert aus.', options: ['Bei', 'Wenn', 'Im Falle'], answer: 0, explain: 'bei + danh từ = wenn …' },
    { type: 'choice', q: '___ eines Feuers benutzen Sie bitte die Treppe.', options: ['Im Falle', 'Bei', 'Falls'], answer: 0, explain: 'im Falle + Genitiv (eines Feuers).' },
    { type: 'choice', q: '___ Sie Fragen haben, rufen Sie uns an.', options: ['Sollten', 'Sofern dass', 'Es sei denn'], answer: 0, explain: 'Câu điều kiện rút gọn: Sollten Sie … = Falls Sie …' },
    { type: 'choice', q: 'Hast du morgen Zeit, ___ können wir zusammen kochen.', options: ['dann', 'wenn', 'falls'], answer: 0, explain: 'Sau câu wenn rút gọn, câu chính hay bắt đầu bằng dann.' },
    { type: 'choice', q: 'Đổi câu: "Wenn du Hunger hast, iss etwas!" →', options: ['Hast du Hunger, dann iss etwas!', 'Du hast Hunger, wenn iss etwas!', 'Hunger hast du, iss etwas dann!'], answer: 0, explain: 'Bỏ wenn, động từ chia lên đầu.' },
    { type: 'choice', q: 'Ich helfe dir, ___ du mir auch hilfst.', options: ['vorausgesetzt', 'es sei denn', 'ohne dass'], answer: 0, explain: 'vorausgesetzt (dass) = với điều kiện là.' },
    { type: 'choice', q: 'Ich jogge jeden Morgen, ___ es stark regnet.', options: ['außer wenn', 'sofern', 'falls'], answer: 0, explain: 'außer wenn = trừ khi.' },
    { type: 'fill', q: '___ deine Hilfe hätte ich das nicht geschafft. (không có)', answer: 'Ohne', explain: 'ohne + Akkusativ.' },
    { type: 'fill', q: 'Wir fahren morgen ans Meer, es sei ___, das Wetter ist schlecht.', answer: 'denn', explain: 'es sei denn = trừ khi.' },
    { type: 'tf', q: '"Wir kommen, es sei denn, dass es schneit." đúng ngữ pháp.', answer: true, explain: 'es sei denn có thể đi với dass (động từ cuối).' },
    { type: 'order', q: 'Sắp xếp (bắt đầu bằng "Ist"): "Nếu trời đẹp thì chúng ta đi bơi."', words: ['Ist', 'das', 'Wetter', 'schön,', 'dann', 'gehen', 'wir', 'schwimmen'], answer: 'Ist das Wetter schön, dann gehen wir schwimmen', explain: 'Câu wenn rút gọn: động từ đầu câu, câu chính bắt đầu bằng dann.' }
  ]
},

{
  id: 'b2-konzessiv', level: 'B2', lektion: ['B2-8'],
  title: 'Nhượng bộ: obgleich, auch wenn, dennoch, zwar … aber, trotz',
  summary: 'Obwohl / Obgleich er satt war, … · Auch wenn es regnet, … · Trotzdem / Dennoch … · zwar …, aber … · trotz + Gen.',
  sections: [
    { heading: 'Các cách nói "mặc dù"',
      table: { head: ['Loại', 'Từ', 'Ví dụ'], rows: [
        ['Liên từ phụ (động từ cuối)', '**obwohl, obgleich, obschon, wenngleich**', '**Obgleich** er satt **war**, aß er noch ein Stück Kuchen.'],
        ['Nhượng bộ có điều kiện', '**auch wenn, selbst wenn**', '**Auch wenn** es **regnet**, gehen wir spazieren.'],
        ['Trạng từ (vị trí 1)', '**trotzdem, dennoch**', 'Er war satt. **Dennoch aß** er noch ein Stück.'],
        ['Liên từ hai thành phần', '**zwar … aber**', 'Das Hotel war **zwar** teuer, **aber** sehr schön.'],
        ['Giới từ + Genitiv', '**trotz, ungeachtet**', '**Trotz** des Regens gingen wir spazieren.'] ] },
      tip: '**obgleich, obschon, wenngleich, dennoch, ungeachtet** mang sắc thái văn viết, trang trọng hơn obwohl / trotzdem / trotz.' },
    { heading: 'auch wenn / selbst wenn',
      body: '**auch wenn / selbst wenn** = **ngay cả khi**: nhượng bộ cho một điều kiện (có thật hoặc giả định):\n**Auch wenn** du dich beeilst, schaffst du den Zug nicht mehr.\n**Selbst wenn** ich Zeit **hätte**, **würde** ich nicht mitkommen. (giả định → Konj. II)' },
    { heading: 'Ba cách nói cùng một ý',
      table: { head: ['obwohl', 'trotzdem', 'trotz'], rows: [
        ['**Obwohl** es kalt war, gingen wir baden.', 'Es war kalt. **Trotzdem** gingen wir baden.', '**Trotz** der Kälte gingen wir baden.'] ] } }
  ],
  exercises: [
    { type: 'choice', q: '___ sie müde war, arbeitete sie weiter.', options: ['Obgleich', 'Trotzdem', 'Trotz'], answer: 0, explain: 'Động từ ở cuối → liên từ phụ obgleich.' },
    { type: 'choice', q: 'Das Restaurant war teuer. ___ hat das Essen nicht geschmeckt.', options: ['Dennoch', 'Obwohl', 'Weil'], answer: 0, explain: 'Trạng từ ở vị trí 1, động từ ngay sau → Dennoch.' },
    { type: 'choice', q: '___ des schlechten Wetters fand das Fest statt.', options: ['Trotz', 'Obwohl', 'Dennoch'], answer: 0, explain: 'trotz + Genitiv.' },
    { type: 'choice', q: 'Das Auto ist ___ alt, aber es fährt noch gut.', options: ['zwar', 'obwohl', 'trotzdem'], answer: 0, explain: 'zwar … aber.' },
    { type: 'choice', q: '___ ich im Lotto gewinnen würde, würde ich weiterarbeiten.', options: ['Selbst wenn', 'Obwohl', 'Trotzdem'], answer: 0, explain: 'Giả định (würde) → selbst wenn.' },
    { type: 'choice', q: 'Đổi câu: "Obwohl er krank war, kam er zur Arbeit." →', options: ['Trotz seiner Krankheit kam er zur Arbeit.', 'Wegen seiner Krankheit kam er zur Arbeit.', 'Trotz er krank war, kam er zur Arbeit.'], answer: 0, explain: 'obwohl ↔ trotz + Genitiv.' },
    { type: 'choice', q: 'Die Wohnung ist zwar klein, ___ sehr gemütlich.', options: ['aber', 'obwohl', 'trotz'], answer: 0, explain: 'zwar … aber.' },
    { type: 'choice', q: 'Er gibt nicht auf, ___ er schon dreimal gescheitert ist.', options: ['obschon', 'dennoch', 'trotz'], answer: 0, explain: 'Động từ cuối → liên từ phụ obschon (= obwohl).' },
    { type: 'fill', q: 'Er hat viel trainiert. ___ hat er das Rennen verloren. (trạng từ, vị trí 1)', answer: 'Trotzdem', accept: ['Dennoch'], explain: 'Trạng từ nhượng bộ ở vị trí 1, động từ ngay sau.' },
    { type: 'fill', q: 'Wir gehen spazieren, auch ___ es regnet.', answer: 'wenn', explain: 'auch wenn = ngay cả khi.' },
    { type: 'tf', q: '"Trotzdem es regnete, gingen wir raus." là văn chuẩn.', answer: false, explain: 'trotzdem là trạng từ; câu phụ trong văn chuẩn dùng obwohl.' },
    { type: 'order', q: 'Sắp xếp (bắt đầu bằng "Obwohl"): "Mặc dù đã no, anh ấy vẫn ăn thêm một miếng bánh."', words: ['Obwohl', 'er', 'satt', 'war,', 'aß', 'er', 'noch', 'ein', 'Stück', 'Kuchen'], answer: 'Obwohl er satt war, aß er noch ein Stück Kuchen', explain: 'Câu phụ đứng trước → câu chính bắt đầu bằng động từ.' }
  ]
},

{
  id: 'b2-fvg', level: 'B2', lektion: ['B2-9'],
  title: 'Cụm danh từ – động từ cố định (Funktionsverbgefüge)',
  summary: 'eine Entscheidung treffen · zur Verfügung stehen · in Frage kommen · Kritik üben · in Anspruch nehmen · in Kraft treten …',
  sections: [
    { heading: 'Funktionsverbgefüge là gì?',
      body: 'Là cụm gồm **danh từ** mang nghĩa chính + **động từ** gần như mất nghĩa riêng (bringen, kommen, nehmen, stellen, stehen, treffen, üben, finden …). Rất hay gặp trong văn viết, tin tức, thư công việc. Thường có **một động từ đơn** tương đương:\neine Entscheidung **treffen** = **entscheiden** · eine Frage **stellen** = **fragen** · Kritik **üben** an = **kritisieren**' },
    { heading: 'Những cụm quan trọng',
      table: { head: ['Cụm', 'Nghĩa', 'Tương đương'], rows: [
        ['eine Entscheidung **treffen**', 'đưa ra quyết định', 'entscheiden'],
        ['zur Verfügung **stehen / stellen**', 'sẵn có / cung cấp', 'verfügbar sein / bereitstellen'],
        ['in Frage **kommen**', 'có thể được xem xét', 'möglich sein'],
        ['in Anspruch **nehmen**', 'sử dụng; chiếm (thời gian)', 'nutzen; brauchen'],
        ['zum Ausdruck **bringen**', 'bày tỏ', 'ausdrücken'],
        ['Kritik **üben** an', 'phê bình', 'kritisieren'],
        ['einen Antrag **stellen**', 'nộp đơn', 'beantragen'],
        ['in Kontakt **treten** mit', 'liên hệ', 'kontaktieren'],
        ['Abschied **nehmen** von', 'từ biệt', 'sich verabschieden'],
        ['zur Diskussion **stellen**', 'đưa ra thảo luận', '–'],
        ['in Kraft **treten**', 'có hiệu lực', 'gültig werden'],
        ['Rücksicht **nehmen** auf', 'quan tâm, nể', 'berücksichtigen'],
        ['eine Rolle **spielen**', 'đóng vai trò', 'wichtig sein'],
        ['Einfluss **nehmen** auf', 'gây ảnh hưởng', 'beeinflussen'],
        ['zu Ende **bringen**', 'hoàn thành', 'beenden'],
        ['unter Druck **setzen / stehen**', 'gây áp lực / chịu áp lực', '–'],
        ['Anwendung **finden**', 'được áp dụng', 'angewendet werden'] ] },
      tip: 'Nhiều cụm mang nghĩa **bị động**: Die Regel **findet** Anwendung (= wird angewendet). Der Vorschlag **steht** zur Diskussion (= wird diskutiert).' },
    { heading: 'Lưu ý',
      body: '- Phủ định cụm có giới từ bằng **nicht**: Das kommt **nicht** in Frage.\n- Danh từ trong cụm thường **không có mạo từ** hoặc dùng dạng gộp: zur, zum, ins: **zur** Sprache bringen, **ins** Gespräch kommen.' }
  ],
  exercises: [
    { type: 'choice', q: 'Wir müssen bis Freitag eine Entscheidung ___.', options: ['treffen', 'machen', 'stellen'], answer: 0, explain: 'eine Entscheidung treffen.' },
    { type: 'choice', q: 'Die Bibliothek ___ allen Studierenden zur Verfügung.', options: ['steht', 'stellt', 'kommt'], answer: 0, explain: 'zur Verfügung stehen = sẵn có.' },
    { type: 'choice', q: 'Ein Umzug nach Australien kommt für mich nicht in ___.', options: ['Frage', 'Anspruch', 'Ordnung'], answer: 0, explain: 'nicht in Frage kommen = không được xem xét.' },
    { type: 'choice', q: 'Die Vorbereitung hat viel Zeit in ___ genommen.', options: ['Anspruch', 'Kraft', 'Frage'], answer: 0, explain: 'in Anspruch nehmen = chiếm (thời gian).' },
    { type: 'choice', q: 'Das neue Gesetz tritt am 1. Januar in ___.', options: ['Kraft', 'Frage', 'Kontakt'], answer: 0, explain: 'in Kraft treten = có hiệu lực.' },
    { type: 'choice', q: 'Động từ đơn tương đương "in Kontakt treten mit":', options: ['kontaktieren', 'kontrollieren', 'kommunizieren lassen'], answer: 0, explain: 'in Kontakt treten = kontaktieren.' },
    { type: 'choice', q: '"Die Methode findet in vielen Schulen Anwendung." nghĩa là:', options: ['Phương pháp được áp dụng ở nhiều trường.', 'Phương pháp tìm thấy nhiều trường.', 'Nhiều trường tìm ra phương pháp.'], answer: 0, explain: 'Anwendung finden = được áp dụng (nghĩa bị động).' },
    { type: 'choice', q: 'Bitte nehmen Sie Rücksicht ___ die Nachbarn.', options: ['auf', 'an', 'für'], answer: 0, explain: 'Rücksicht nehmen auf + Akkusativ.' },
    { type: 'choice', q: 'Geld spielt für mich keine große ___.', options: ['Rolle', 'Frage', 'Sache'], answer: 0, explain: 'eine Rolle spielen.' },
    { type: 'fill', q: 'Viele Bürger ___ Kritik an der neuen Regel. (Präsens)', answer: 'üben', explain: 'Kritik üben an = phê bình.' },
    { type: 'fill', q: 'Für das Stipendium müssen Sie einen Antrag ___.', answer: 'stellen', explain: 'einen Antrag stellen = beantragen.' },
    { type: 'fill', q: 'In ihrer Rede brachte sie ihre Dankbarkeit zum ___.', answer: 'Ausdruck', explain: 'zum Ausdruck bringen = bày tỏ.' },
    { type: 'tf', q: '"Das kommt keine Frage." là cách nói đúng.', answer: false, explain: 'Đúng: Das kommt nicht in Frage.' }
  ]
},

{
  id: 'b2-passiv-alt', level: 'B2', lektion: ['B2-10'],
  title: 'Bị động không chủ ngữ & các cách thay cho bị động',
  summary: 'Hier wird nicht geraucht. · Es wird getanzt. · man · sich lassen + Inf. · sein + zu + Inf. · -bar / -lich.',
  sections: [
    { heading: 'Bị động không có chủ ngữ',
      body: 'Động từ **không có tân ngữ Akkusativ** (arbeiten, tanzen, rauchen, helfen …) vẫn dùng được bị động – câu khi đó **không có chủ ngữ**, động từ luôn ở **ngôi 3 số ít**:\nHier **wird** nicht **geraucht**. Am Sonntag **wird** nicht **gearbeitet**.\nNếu không có gì đứng ở vị trí 1 thì dùng **es** làm từ đệm: **Es wird** gelacht und getanzt.\nĐộng từ đi với Dativ giữ nguyên Dativ: **Mir wurde** sofort **geholfen**. (không nói: Ich wurde geholfen.)',
      tip: '**es** chỉ đứng ở vị trí 1 và biến mất khi thành phần khác lên đầu: **Es** wird heute gefeiert. → Heute wird gefeiert.' },
    { heading: 'Các cách thay cho bị động',
      table: { head: ['Cách', 'Ví dụ', '= Bị động'], rows: [
        ['**man** + chủ động', '**Man** repariert das Auto.', 'Das Auto wird repariert.'],
        ['**sich lassen** + Inf.', 'Das Problem **lässt sich** lösen.', '… kann gelöst werden.'],
        ['**sein** + **zu** + Inf.', 'Die Aufgabe **ist** leicht **zu lösen**.', '… kann gelöst werden.'],
        ['**sein** + **zu** + Inf. (quy định)', 'Der Antrag **ist** bis Montag **abzugeben**.', '… muss abgegeben werden.'],
        ['tính từ **-bar / -lich**', 'Das Wasser ist **trinkbar**.', '… kann getrunken werden.'],
        ['Funktionsverbgefüge', 'Das Gesetz **kommt zur Anwendung**.', '… wird angewendet.'],
        ['**bekommen** + Partizip II', 'Ich **bekomme** das Paket **geschickt**.', 'Mir wird das Paket geschickt.'] ] },
      tip: '**sein + zu** có hai nghĩa: **có thể** (Das ist nicht zu ändern = không thể thay đổi) hoặc **phải** (Die Gebühr ist sofort zu bezahlen = phải trả ngay). Trong thông báo, quy định thường mang nghĩa **phải**.' }
  ],
  exercises: [
    { type: 'choice', q: 'Hier ___ nicht geraucht.', options: ['wird', 'werden', 'ist'], answer: 0, explain: 'Bị động không chủ ngữ: luôn ngôi 3 số ít → wird.' },
    { type: 'choice', q: 'In der Bibliothek ___ leise gesprochen.', options: ['wird', 'werden', 'man'], answer: 0, explain: 'Bị động không chủ ngữ → wird + Partizip II.' },
    { type: 'choice', q: '___ wird heute Abend gefeiert.', options: ['Es', 'Man', 'Das'], answer: 0, explain: 'es làm từ đệm ở vị trí 1.' },
    { type: 'choice', q: 'Dem Kunden ___ sofort geholfen.', options: ['wurde', 'wurden', 'wird geholfen worden'], answer: 0, explain: 'helfen + Dativ; động từ ở ngôi 3 số ít.' },
    { type: 'choice', q: 'Das Problem lässt sich leicht ___.', options: ['lösen', 'gelöst', 'zu lösen'], answer: 0, explain: 'sich lassen + nguyên mẫu.' },
    { type: 'choice', q: 'Die Rechnung ist innerhalb von 14 Tagen ___.', options: ['zu bezahlen', 'bezahlen', 'bezahlt zu'], answer: 0, explain: 'sein + zu + nguyên mẫu = muss bezahlt werden.' },
    { type: 'choice', q: '"Der Text ist kaum lesbar." nghĩa là:', options: ['Der Text kann kaum gelesen werden.', 'Der Text muss gelesen werden.', 'Niemand will den Text lesen.'], answer: 0, explain: '-bar = có thể được.' },
    { type: 'choice', q: 'Đổi câu: "Das Fenster kann nicht geöffnet werden." →', options: ['Das Fenster lässt sich nicht öffnen.', 'Das Fenster lässt nicht öffnen.', 'Das Fenster ist nicht öffnen.'], answer: 0, explain: 'kann … werden = lässt sich …' },
    { type: 'choice', q: 'Ich ___ die Ware morgen geliefert.', options: ['bekomme', 'werde', 'lasse'], answer: 0, explain: 'bekommen + Partizip II = được (ai đó) giao cho.' },
    { type: 'fill', q: 'Diese Pilze kann man essen. Sie sind ess___.', answer: 'bar', explain: 'essbar = có thể ăn được.' },
    { type: 'fill', q: 'Das Formular ___ bis Montag abzugeben. (phải; sein + zu)', answer: 'ist', explain: 'ist … abzugeben = muss abgegeben werden.' },
    { type: 'fill', q: 'Am Wochenende wird bei uns nicht ___. (arbeiten, Partizip II)', answer: 'gearbeitet', explain: 'Bị động không chủ ngữ: wird gearbeitet.' },
    { type: 'tf', q: '"Ich wurde geholfen." đúng ngữ pháp.', answer: false, explain: 'helfen + Dativ → Mir wurde geholfen.' }
  ]
},

{
  id: 'b2-indefinit', level: 'B2', lektion: ['B2-11'],
  title: 'Đại từ bất định: man, jemand, irgend-, einer, welche …',
  summary: 'man – einen – einem · jemanden, niemandem · irgendwo, irgendwann · einer / keiner / eins / welche · manche, einige.',
  sections: [
    { heading: 'man, jemand, niemand',
      table: { head: ['Nom.', 'Akk.', 'Dat.', 'Ví dụ'], rows: [
        ['**man**', '**einen**', '**einem**', 'Das Wetter macht **einen** müde. So etwas kann **einem** passieren.'],
        ['**jemand**', '**jemanden**', '**jemandem**', 'Hast du **jemanden** gesehen? Ich habe es **jemandem** erzählt.'],
        ['**niemand**', '**niemanden**', '**niemandem**', 'Ich habe **niemanden** getroffen.'],
        ['**etwas / nichts**', 'etwas / nichts', '–', '**etwas Neues**, **nichts Besonderes** (tính từ viết hoa, đuôi -es)'] ] },
      tip: '**man** không được thay bằng er/sie ở câu sau: **Man** muss **seine** Zeit gut planen, sonst bekommt **man** Stress.' },
    { heading: 'irgend- : "nào đó"',
      body: '**irgend-** nhấn mạnh người nói **không biết hoặc không quan tâm** cụ thể là gì:\n**irgendwer / irgendjemand** (ai đó), **irgendwas** (cái gì đó), **irgendwo** (ở đâu đó), **irgendwann** (lúc nào đó), **irgendwie** (bằng cách nào đó), **irgendein / irgendeine** (một … nào đó):\nIch habe meinen Schlüssel **irgendwo** verloren. **Irgendwie** schaffen wir das. Gib mir **irgendein** Buch!' },
    { heading: 'einer, keiner, welche – thay cho danh từ',
      body: 'Khi **không nhắc lại danh từ**, ein / kein làm đại từ và có đuôi giống **der / das / die**:\nHast du einen Stift? – Ja, ich habe **einen**. / Nein, ich habe **keinen**.\nBraucht ihr ein Auto? – Wir haben schon **eins**.\nSố nhiều và danh từ không đếm được dùng **welche**: Hast du Briefmarken? – Ja, ich habe **welche**.',
      table: { head: ['', 'đực', 'trung', 'cái', 'số nhiều'], rows: [
        ['Nom.', 'einer / keiner', 'eins / keins', 'eine / keine', 'welche / keine'],
        ['Akk.', 'einen / keinen', 'eins / keins', 'eine / keine', 'welche / keine'],
        ['Dat.', 'einem / keinem', 'einem / keinem', 'einer / keiner', 'welchen / keinen'] ] } },
    { heading: 'Đại từ chỉ số lượng',
      body: '**alle** – **die meisten** – **viele** – **mehrere / einige** – **manche** – **wenige** – **keiner**:\n**Einige** Gäste kamen zu spät. **Manche** mögen es heiß. **Jeder** muss mitmachen.\nĐuôi tính từ: sau **alle, keine, manche** → **-en** (alle neu**en** Kollegen); sau **viele, einige, mehrere, wenige** → **-e** (viele neu**e** Kollegen).' }
  ],
  exercises: [
    { type: 'choice', q: 'Bei dem Lärm kann ___ nicht schlafen.', options: ['man', 'einen', 'einem'], answer: 0, explain: 'Chủ ngữ → man.' },
    { type: 'choice', q: 'So ein Fehler kann ___ schon mal passieren.', options: ['man', 'einen', 'einem'], answer: 2, explain: 'passieren + Dativ → einem.' },
    { type: 'choice', q: 'Das lange Sitzen macht ___ müde.', options: ['man', 'einen', 'einem'], answer: 1, explain: 'machen + Akkusativ → einen.' },
    { type: 'choice', q: 'Hast du ___ auf der Party getroffen?', options: ['jemanden', 'jemandem', 'jemandes'], answer: 0, explain: 'treffen + Akkusativ → jemanden.' },
    { type: 'choice', q: 'Ich habe das Geheimnis ___ verraten.', options: ['niemandem', 'niemanden', 'keiner'], answer: 0, explain: 'jemandem etwas verraten: người nhận ở Dativ → niemandem.' },
    { type: 'choice', q: 'Hast du einen Regenschirm? – Nein, ich habe ___.', options: ['keinen', 'keiner', 'kein'], answer: 0, explain: 'der Regenschirm, Akkusativ → keinen.' },
    { type: 'choice', q: 'Brauchst du ein Taschentuch? – Danke, ich habe schon ___.', options: ['eins', 'einen', 'eine'], answer: 0, explain: 'das Taschentuch → eins.' },
    { type: 'choice', q: 'Sind noch Äpfel da? – Ja, im Kühlschrank sind noch ___.', options: ['welche', 'eins', 'einer'], answer: 0, explain: 'Số nhiều → welche.' },
    { type: 'choice', q: '___ Kollegen arbeiten im Homeoffice, andere im Büro.', options: ['Manche', 'Jeder', 'Alles'], answer: 0, explain: 'manche + số nhiều = một số.' },
    { type: 'fill', q: 'Ich habe meine Brille ___ liegen lassen, aber ich weiß nicht wo. (ở đâu đó)', answer: 'irgendwo', explain: 'irgendwo = ở đâu đó.' },
    { type: 'fill', q: '___ möchte ich mal nach Japan reisen. (một lúc nào đó)', answer: 'Irgendwann', explain: 'irgendwann = một lúc nào đó.' },
    { type: 'fill', q: 'Gibt es etwas Neu___? (tính từ sau etwas)', answer: 'es', explain: 'etwas + tính từ viết hoa, đuôi -es: etwas Neues.' },
    { type: 'tf', q: '"Bei diesem Wetter weiß man nie, was einen erwartet." đúng ngữ pháp.', answer: true, explain: 'erwarten + Akkusativ → einen.' }
  ]
},

{
  id: 'b2-modal', level: 'B2', lektion: ['B2-11'],
  title: 'Phương thức: indem, dadurch dass, ohne dass, (an)statt dass',
  summary: 'Man bleibt fit, indem man … · Dadurch, dass … · ohne dass / ohne … zu · statt dass / statt … zu · durch, mithilfe.',
  sections: [
    { heading: 'Cách thức, phương tiện: indem / dadurch, dass',
      body: '**indem** (bằng cách) và **dadurch, dass** trả lời câu hỏi **Wie? / Wodurch?**:\nMan bleibt gesund, **indem** man sich viel **bewegt**.\nMan bleibt gesund **dadurch, dass** man sich viel **bewegt**. = **Dadurch, dass** man sich viel bewegt, bleibt man gesund.\nỞ câu chính có thể dùng trạng từ **dadurch** chỉ về phương tiện: Ich gehe jeden Tag zu Fuß und bleibe **dadurch** fit.',
      tip: 'Giới từ tương đương: **durch** + Akk. (Durch viel Bewegung …), **mithilfe / mittels** + Gen. (Mithilfe einer App …), **mit** + Dat. (Mit etwas Glück …).' },
    { heading: 'Việc không xảy ra: ohne dass / ohne … zu',
      body: '- **ohne … zu**: hai vế **cùng chủ ngữ**: Er ging, **ohne** sich **zu** verabschieden.\n- **ohne dass**: hai vế **khác chủ ngữ**: Er ging, **ohne dass** ihn jemand **bemerkte**.\nGiới từ: **ohne** + Akk.: Er ging **ohne** Abschied.' },
    { heading: 'Thay thế: (an)statt dass / (an)statt … zu',
      body: '- **(an)statt … zu**: cùng chủ ngữ: **Statt** zu lernen, spielt er Computerspiele.\n- **(an)statt dass**: khác chủ ngữ: **Anstatt dass** er mir hilft, schaut er nur zu.\nGiới từ: **(an)statt** + Gen.: **Statt** eines Autos kaufte sie ein E-Bike.' }
  ],
  exercises: [
    { type: 'choice', q: 'Man lernt eine Sprache am besten, ___ man viel mit Muttersprachlern spricht.', options: ['indem', 'ohne dass', 'statt'], answer: 0, explain: 'indem = bằng cách.' },
    { type: 'choice', q: 'Er verließ den Raum, ___ ein Wort zu sagen.', options: ['ohne', 'indem', 'statt dass'], answer: 0, explain: 'ohne … zu (cùng chủ ngữ).' },
    { type: 'choice', q: 'Sie hat das Auto genommen, ___ ihr Mann es wusste.', options: ['ohne dass', 'ohne zu', 'indem'], answer: 0, explain: 'Khác chủ ngữ (sie – ihr Mann) → ohne dass.' },
    { type: 'choice', q: '___ zu arbeiten, surft er im Internet.', options: ['Statt', 'Ohne dass', 'Indem'], answer: 0, explain: 'statt … zu = thay vì.' },
    { type: 'choice', q: '___ er mir hilft, gibt er mir nur gute Ratschläge.', options: ['Anstatt dass', 'Anstatt zu', 'Ohne zu'], answer: 0, explain: 'Câu phụ có chủ ngữ riêng → anstatt dass.' },
    { type: 'choice', q: '___ einer Übersetzungs-App konnte ich mich verständigen.', options: ['Mithilfe', 'Indem', 'Ohne dass'], answer: 0, explain: 'mithilfe + Genitiv.' },
    { type: 'choice', q: 'Đổi câu: "Durch tägliches Training wurde sie schneller." →', options: ['Indem sie täglich trainierte, wurde sie schneller.', 'Ohne dass sie täglich trainierte, wurde sie schneller.', 'Statt täglich zu trainieren, wurde sie schneller.'], answer: 0, explain: 'durch + danh từ ↔ indem + câu phụ.' },
    { type: 'choice', q: '___ eines Geschenks schrieb er ihr ein Gedicht.', options: ['Statt', 'Ohne', 'Indem'], answer: 0, explain: 'statt + Genitiv.' },
    { type: 'fill', q: 'Wir sparen Energie, ___ wir das Licht ausschalten. (bằng cách)', answer: 'indem', explain: 'indem + động từ cuối câu.' },
    { type: 'fill', q: '___, dass sie jeden Tag übt, macht sie schnell Fortschritte. (một từ, đứng đầu)', answer: 'Dadurch', explain: 'Dadurch, dass … = nhờ việc …' },
    { type: 'fill', q: 'Er bestand die Prüfung, ohne viel ___ lernen.', answer: 'zu', explain: 'ohne … zu + nguyên mẫu.' },
    { type: 'tf', q: '"Er ging nach Hause, ohne dass er sich verabschiedete." có thể đổi thành "…, ohne sich zu verabschieden."', answer: true, explain: 'Cùng chủ ngữ → dùng ohne … zu (tự nhiên hơn).' },
    { type: 'order', q: 'Sắp xếp (bắt đầu bằng "Sie"): "Cô ấy giữ dáng bằng cách đạp xe mỗi ngày."', words: ['Sie', 'hält', 'sich', 'fit,', 'indem', 'sie', 'jeden', 'Tag', 'Rad', 'fährt'], answer: 'Sie hält sich fit, indem sie jeden Tag Rad fährt', explain: 'indem + câu phụ, động từ chia cuối câu.' }
  ]
},

{
  id: 'b2-partizip-attr', level: 'B2', lektion: ['B2-12'],
  title: 'Cụm phân từ mở rộng & phân từ làm danh từ',
  summary: 'die seit Jahren steigenden Mieten · der von vielen Touristen besuchte Ort · der Reisende, die Angestellte, das Gesagte.',
  sections: [
    { heading: 'Ôn: Partizip I và II làm tính từ',
      body: '- **Partizip I** (nguyên mẫu + **d**): nghĩa **chủ động, đang diễn ra**: das schlafend**e** Kind, steigend**e** Preise.\n- **Partizip II**: nghĩa **bị động** hoặc **đã xong**: das repariert**e** Auto, die angekommen**en** Gäste.\nCả hai nhận **đuôi tính từ** như thường.' },
    { heading: 'Cụm phân từ mở rộng',
      body: 'Trong văn viết, phân từ có thể mang theo **cả nhóm từ** (trạng ngữ, tân ngữ) đứng **giữa mạo từ và danh từ**. Cách đọc: mạo từ → nhảy tới danh từ → đọc ngược phần ở giữa:\n**die** [seit Jahren stark] **steigenden Mieten** – giá thuê **đã tăng mạnh nhiều năm nay**\n**der** [jedes Jahr von Millionen Touristen] **besuchte Ort** – nơi **mỗi năm được hàng triệu du khách ghé thăm**',
      table: { head: ['Cụm phân từ', 'Câu quan hệ tương đương'], rows: [
        ['die **seit Jahren steigenden** Mieten', 'die Mieten, **die seit Jahren steigen**'],
        ['der **von vielen besuchte** Ort', 'der Ort, **der von vielen besucht wird**'],
        ['die **gestern angekommenen** Gäste', 'die Gäste, **die gestern angekommen sind**'],
        ['das **im Jahr 1900 gebaute** Haus', 'das Haus, **das im Jahr 1900 gebaut wurde**'] ] },
      tip: 'Partizip I → câu quan hệ **chủ động**; Partizip II của động từ có Akkusativ → câu quan hệ **bị động**; Partizip II của động từ chia với sein (ankommen, abreisen) → câu quan hệ **Perfekt chủ động**.' },
    { heading: 'Phân từ làm danh từ',
      body: 'Phân từ viết hoa, mang **đuôi tính từ**, làm danh từ chỉ người hoặc sự việc:\n**der / die Reisende** (du khách), **der / die Angestellte** (nhân viên), **der / die Vorsitzende** (chủ tịch), **die Studierenden** (sinh viên – cách gọi trung tính về giới), **das Gesagte** (điều đã nói), **das Erreichte** (thành quả).',
      tip: 'Đuôi đổi theo mạo từ như tính từ: **der** Angestellte – **ein** Angestellt**er** – **die** Angestellt**en** – Angestellt**e** (số nhiều không mạo từ).' }
  ],
  exercises: [
    { type: 'choice', q: 'die Preise, die steigen → die ___ Preise', options: ['steigenden', 'gestiegene', 'steigende'], answer: 0, explain: 'Partizip I + đuôi -en (sau die, số nhiều).' },
    { type: 'choice', q: 'das Kind, das schläft → das ___ Kind', options: ['schlafende', 'geschlafene', 'schlafenden'], answer: 0, explain: 'das + Partizip I + -e (Nom. trung).' },
    { type: 'choice', q: 'das Auto, das repariert wurde → das ___ Auto', options: ['reparierende', 'reparierte', 'reparieren'], answer: 1, explain: 'Bị động → Partizip II.' },
    { type: 'choice', q: '"der von vielen Touristen besuchte Ort" =', options: ['der Ort, der von vielen Touristen besucht wird', 'der Ort, der viele Touristen besucht', 'der Ort, den viele Touristen besuchend'], answer: 0, explain: 'Partizip II (besuchen + Akk.) → câu quan hệ bị động.' },
    { type: 'choice', q: '"die gestern angekommenen Gäste" =', options: ['die Gäste, die gestern angekommen sind', 'die Gäste, die gestern angekommen wurden', 'die Gäste, die gestern ankommen'], answer: 0, explain: 'ankommen chia với sein → Perfekt chủ động.' },
    { type: 'choice', q: 'die Mieten, die seit Jahren steigen → die ___ Mieten', options: ['seit Jahren steigenden', 'steigenden seit Jahren', 'seit Jahren gestiegen werden'], answer: 0, explain: 'Phần mở rộng đứng trước phân từ.' },
    { type: 'choice', q: 'Partizip I mang nghĩa:', options: ['chủ động, đang diễn ra', 'bị động, đã xong', 'tương lai'], answer: 0, explain: 'Partizip I = chủ động, đồng thời.' },
    { type: 'fill', q: 'Alle Angestellt___ bekommen ein Weihnachtsgeld.', answer: 'en', explain: 'alle + số nhiều → -en.' },
    { type: 'fill', q: 'Ein Reisend___ fragte nach dem Weg. (Nom. đực)', answer: 'er', explain: 'ein + Nom. đực → -er.' },
    { type: 'fill', q: 'Das Gesagt___ bleibt unter uns.', answer: 'e', explain: 'das + Nom. trung → -e.' },
    { type: 'tf', q: '"die lachenden Kinder" = "die Kinder, die lachen".', answer: true, explain: 'Partizip I → câu quan hệ chủ động, cùng thì.' },
    { type: 'order', q: 'Sắp xếp: "ngôi nhà được xây năm 1900" (bắt đầu bằng "das")', words: ['das', 'im', 'Jahr', '1900', 'gebaute', 'Haus'], answer: 'das im Jahr 1900 gebaute Haus', explain: 'Mạo từ – phần mở rộng – Partizip II – danh từ.' }
  ]
},

{
  id: 'b2-adversativ', level: 'B2', lektion: ['B2-12'],
  title: 'Đối lập: während, wohingegen, dagegen, hingegen, im Gegensatz zu',
  summary: 'Ich trinke Tee, während / wohingegen er Kaffee trinkt. · Im Süden dagegen … · seine Frau hingegen … · im Gegensatz zu + Dat.',
  sections: [
    { heading: 'Liên từ phụ: während, wohingegen',
      body: '**während** và **wohingegen** (văn viết) nối hai sự việc **trái ngược**; động từ ở **cuối**:\nMein Bruder liebt Fußball, **während** ich mich nicht für Sport **interessiere**.\nIm Norden sagt man „Moin", **wohingegen** man im Süden „Grüß Gott" **sagt**.',
      tip: '**während** có hai nghĩa: **thời gian** (cùng lúc: Während ich koche, …) và **đối lập**. Ngữ cảnh quyết định nghĩa.' },
    { heading: 'Trạng từ: dagegen, hingegen, jedoch',
      body: 'Đứng ở **vị trí 1** (động từ ngay sau) hoặc **giữa câu**:\nIm Norden regnet es viel. **Im Süden dagegen** scheint oft die Sonne. / **Dagegen scheint** im Süden oft die Sonne.\nEr ist sehr sparsam, seine Frau **hingegen** gibt gern Geld aus.\nDas Hotel war teuer, das Essen **jedoch** war ausgezeichnet.',
      tip: '**aber** đứng ở vị trí 0 (không ảnh hưởng trật tự từ); **jedoch** đứng được ở vị trí 0, vị trí 1 hoặc giữa câu.' },
    { heading: 'Giới từ: im Gegensatz zu, entgegen, anders als',
      body: '- **im Gegensatz zu** + Dativ: **Im Gegensatz zu** ihrer Schwester spricht sie Dialekt.\n- **entgegen** + Dativ (trái với kỳ vọng, lời khuyên): **Entgegen** allen Erwartungen gewann die kleine Mannschaft.\n- **anders als**: **Anders als** sein Vater ist er sehr ruhig.' }
  ],
  exercises: [
    { type: 'choice', q: 'Ich trinke morgens Tee, ___ meine Frau Kaffee trinkt.', options: ['während', 'trotzdem', 'dagegen'], answer: 0, explain: 'Liên từ phụ đối lập, động từ cuối câu → während.' },
    { type: 'choice', q: 'Im Sommer ist es hier sehr heiß. Im Winter ___ ist es mild.', options: ['dagegen', 'wohingegen', 'während'], answer: 0, explain: 'Trạng từ dagegen đứng sau "Im Winter", động từ ngay sau.' },
    { type: 'choice', q: 'Er spricht drei Sprachen, ___ sein Bruder nur Deutsch spricht.', options: ['wohingegen', 'hingegen', 'im Gegensatz'], answer: 0, explain: 'Động từ cuối câu → liên từ phụ wohingegen.' },
    { type: 'choice', q: '___ seinem Bruder ist er sehr ordentlich.', options: ['Im Gegensatz zu', 'Während', 'Hingegen'], answer: 0, explain: 'im Gegensatz zu + Dativ.' },
    { type: 'choice', q: '___ allen Erwartungen hat unser Team gewonnen.', options: ['Entgegen', 'Gegen', 'Dagegen'], answer: 0, explain: 'entgegen + Dativ = trái với.' },
    { type: 'choice', q: 'Herr Meyer ist sehr streng, seine Kollegin ___ ist sehr locker.', options: ['hingegen', 'wohingegen', 'während'], answer: 0, explain: 'Trạng từ hingegen đứng giữa câu; wohingegen / während cần động từ cuối câu.' },
    { type: 'choice', q: 'Anders ___ sein Vater ist er sehr ruhig.', options: ['als', 'wie', 'zu'], answer: 0, explain: 'anders als.' },
    { type: 'fill', q: 'Meine Schwester ist sehr sportlich, ich ___ bleibe lieber auf dem Sofa. (ngược lại)', answer: 'hingegen', accept: ['dagegen'], explain: 'Trạng từ đối lập đứng giữa câu.' },
    { type: 'fill', q: 'Im Gegensatz ___ dir mag ich Horrorfilme.', answer: 'zu', explain: 'im Gegensatz zu + Dativ.' },
    { type: 'fill', q: 'Das Zimmer war klein, das Frühstück war ___ ausgezeichnet. (tuy nhiên)', answer: 'jedoch', accept: ['aber', 'dagegen', 'hingegen'], explain: 'jedoch đứng giữa câu.' },
    { type: 'tf', q: 'Trong "Während ich koche, deckst du den Tisch." từ während mang nghĩa đối lập.', answer: false, explain: 'Ở đây während chỉ thời gian (cùng lúc).' },
    { type: 'order', q: 'Sắp xếp (bắt đầu bằng "Im"): "Ở miền Bắc trời hay mưa, còn ở miền Nam thì ngược lại, trời nắng."', words: ['Im', 'Norden', 'regnet', 'es', 'oft,', 'im', 'Süden', 'dagegen', 'scheint', 'die', 'Sonne'], answer: 'Im Norden regnet es oft, im Süden dagegen scheint die Sonne', explain: '"im Süden dagegen" ở vị trí 1 → động từ ngay sau.' }
  ]
}

]);
