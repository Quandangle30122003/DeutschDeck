/* =========================================================================
   DeutschDeck – Ngữ pháp B1 (theo tiến trình Menschen B1)
   Cấu trúc giống data/grammar-a1.js.
   ========================================================================= */
DD.addGrammar([

{
  id: 'n-dekl', level: 'B1', lektion: ['B1-1'],
  title: 'Tính từ dùng như danh từ & n-Deklination',
  summary: 'der Bekannte, ein Bekannter · den Kollegen, dem Nachbarn.',
  sections: [
    { heading: 'Tính từ / phân từ làm danh từ',
      body: 'Tính từ viết hoa có thể dùng làm danh từ chỉ người: bekannt → der **Bekannte**, erwachsen → der **Erwachsene**, deutsch → der **Deutsche**. Đuôi **giống hệt đuôi tính từ**:',
      table: { head: ['', 'sau der/die/das', 'sau ein/kein', 'không mạo từ'], rows: [
        ['Nom. đực', 'der Bekannt**e**', 'ein Bekannt**er**', '–'],
        ['Nom. cái', 'die Bekannt**e**', 'eine Bekannt**e**', '–'],
        ['Akk. đực', 'den Bekannt**en**', 'einen Bekannt**en**', '–'],
        ['Số nhiều', 'die Bekannt**en**', 'keine Bekannt**en**', 'Bekannt**e**'] ] },
      tip: 'Cũng có thể là sự vật trừu tượng (giống trung): **das Gute**, **etwas Neues**, **nichts Besonderes**.' },
    { heading: 'n-Deklination',
      body: 'Một nhóm danh từ **giống đực** thêm **-(e)n** ở mọi cách **trừ Nominativ số ít**. Chủ yếu là:\n- danh từ đực đuôi **-e** chỉ người/động vật: der Kollege, der Junge, der Neffe, der Löwe\n- danh từ đực đuôi **-ent, -ant, -ist, -oge**: der Student, der Praktikant, der Journalist, der Biologe\n- một số từ khác: der Mensch, der Nachbar, der Herr, der Bauer',
      table: { head: ['Cách', 'der Kollege', 'der Mensch'], rows: [
        ['Nom.', 'der Kollege', 'der Mensch'], ['Akk.', 'den Kollege**n**', 'den Mensch**en**'], ['Dat.', 'dem Kollege**n**', 'dem Mensch**en**'], ['Gen.', 'des Kollege**n**', 'des Mensch**en**'] ] } }
  ],
  exercises: [
    { type: 'fill', q: 'Ein Bekannt___ hat mir geholfen.', answer: 'er', explain: 'ein + Nom. đực → -er (như tính từ).' },
    { type: 'choice', q: 'Ich frage meinen ___.', options: ['Kollege', 'Kollegen', 'Kolleges'], answer: 1, explain: 'n-Deklination: Akk. → Kollegen.' },
    { type: 'choice', q: 'Kennst du den ___ dort?', options: ['Junge', 'Jungen', 'Jungs'], answer: 1, explain: 'der Junge → Akk. den Jungen.' },
    { type: 'fill', q: 'Der Eintritt ist für Erwachsen___ teurer. (số nhiều, không mạo từ)', answer: 'e', explain: 'Số nhiều không mạo từ → -e.' },
    { type: 'choice', q: 'Ich helfe dem ___.', options: ['Nachbar', 'Nachbarn', 'Nachbars'], answer: 1, explain: 'der Nachbar thuộc n-Deklination → dem Nachbarn.' }
  ]
},

{
  id: 'obwohl', level: 'B1', lektion: ['B1-4'],
  title: 'Nhượng bộ: obwohl & trotzdem',
  summary: 'Obwohl ich Ihnen das erklärt habe, … – Das Gerät ist teuer. Trotzdem funktioniert es nicht.',
  sections: [
    { heading: 'obwohl – liên từ phụ thuộc',
      body: '**obwohl** (mặc dù) mở đầu câu phụ → động từ ở **cuối**:\nIch gehe spazieren, **obwohl** es **regnet**.\n**Obwohl** ich Ihnen das erklärt **habe**, **ist** nichts passiert.' },
    { heading: 'trotzdem – trạng từ',
      body: '**trotzdem** (tuy vậy, dù sao) chiếm **vị trí 1** (hoặc đứng sau động từ) → động từ ngay sau:\nEs regnet. **Trotzdem gehe** ich spazieren. / Ich gehe **trotzdem** spazieren.',
      tip: 'So sánh: **weil/deshalb** chỉ kết quả mong đợi; **obwohl/trotzdem** chỉ kết quả **ngược** với mong đợi. Giới từ tương ứng: **trotz** + Genitiv (trotz des Regens).' }
  ],
  exercises: [
    { type: 'choice', q: 'Er kommt zur Arbeit, ___ er krank ist.', options: ['trotzdem', 'obwohl', 'deshalb'], answer: 1, explain: 'Động từ cuối câu → obwohl.' },
    { type: 'choice', q: 'Das Handy ist neu. ___ funktioniert es nicht.', options: ['Obwohl', 'Trotzdem', 'Weil'], answer: 1, explain: 'Động từ ngay sau liên từ → Trotzdem.' },
    { type: 'order', q: 'Sắp xếp: "Mặc dù trời mưa, chúng tôi vẫn đi dạo."', words: ['Obwohl', 'es', 'regnet,', 'gehen', 'wir', 'spazieren'], answer: 'Obwohl es regnet, gehen wir spazieren', explain: 'Câu phụ đứng trước → động từ câu chính ngay sau dấu phẩy.' },
    { type: 'choice', q: 'Ich habe viel gelernt. Ich habe die Prüfung ___ nicht bestanden.', options: ['obwohl', 'trotzdem', 'weil'], answer: 1, explain: 'Trạng từ trotzdem đứng sau động từ.' },
    { type: 'fill', q: '___ ich müde war, habe ich weitergearbeitet.', answer: 'Obwohl', explain: 'Câu phụ với động từ cuối → Obwohl.' }
  ]
},

{
  id: 'futur', level: 'B1', lektion: ['B1-5'],
  title: 'Thì tương lai Futur I',
  summary: 'werden + nguyên mẫu: dự đoán, kế hoạch, hứa hẹn.',
  sections: [
    { heading: 'Cấu trúc',
      body: '**werden** (chia, vị trí 2) + **động từ nguyên mẫu** (cuối câu):\nBald **wird** in fast jedem Haushalt ein Roboter **stehen**.',
      table: { head: ['ich', 'du', 'er/sie/es', 'wir', 'ihr', 'sie/Sie'], rows: [['werde', 'wirst', 'wird', 'werden', 'werdet', 'werden']] } },
    { heading: 'Khi nào dùng Futur I?',
      body: '- **Dự đoán / phỏng đoán**: Morgen **wird** es **regnen**. Er **wird** wohl krank **sein**.\n- **Kế hoạch, ý định chắc chắn**: Ich **werde** nächstes Jahr in Berlin **studieren**.\n- **Hứa hẹn**: Ich **werde** dich anrufen!',
      tip: 'Khi có trạng từ thời gian (morgen, nächste Woche…), người Đức thường dùng **Präsens** cho tương lai: Morgen **fahre** ich nach Köln. Phân biệt: werden + **nguyên mẫu** = tương lai; werden + **Partizip II** = bị động; werden một mình = trở thành.' }
  ],
  exercises: [
    { type: 'choice', q: 'In zehn Jahren ___ ich ein eigenes Haus haben.', options: ['werde', 'wird', 'werdet'], answer: 0, explain: 'ich werde.' },
    { type: 'order', q: 'Sắp xếp: "Ngày mai trời sẽ mưa."', words: ['Morgen', 'wird', 'es', 'regnen'], answer: 'Morgen wird es regnen', explain: 'werden vị trí 2, nguyên mẫu cuối câu.' },
    { type: 'fill', q: 'Roboter ___ viele Arbeiten übernehmen. (werden)', answer: 'werden', explain: 'Chủ ngữ số nhiều → werden.' },
    { type: 'choice', q: '"Das Haus wird gebaut" là …', options: ['Futur I', 'Passiv', 'Perfekt'], answer: 1, explain: 'werden + Partizip II → bị động.' },
    { type: 'fill', q: 'Du ___ sehen, alles wird gut! (werden)', answer: 'wirst', explain: 'du wirst.' }
  ]
},

{
  id: 'konnektoren', level: 'B1', lektion: ['B1-6', 'B1-8'],
  title: 'Liên từ falls, da, während, bevor',
  summary: 'Các liên từ phụ thuộc B1 chỉ điều kiện, lý do, thời gian.',
  sections: [
    { heading: 'Ý nghĩa',
      table: { head: ['Liên từ', 'Nghĩa', 'Ví dụ'], rows: [
        ['**falls**', 'trong trường hợp, nếu (khả năng)', '**Falls** du Zeit hast, komm vorbei!'],
        ['**da**', 'vì (lý do đã biết, thường đứng đầu)', '**Da** ich krank war, konnte ich nicht kommen.'],
        ['**während**', 'trong khi (đồng thời / đối lập)', '**Während** ich koche, hört er Musik.'],
        ['**bevor**', 'trước khi', '**Bevor** ich anfange, lese ich die Anleitung.'],
        ['**nachdem**', 'sau khi (xem bài Plusquamperfekt)', '**Nachdem** ich gegessen hatte, ging ich.'] ] },
      body: 'Tất cả đều là **liên từ phụ thuộc** → động từ chia ở **cuối** câu phụ.',
      tip: '**während** còn là giới từ + Genitiv: **während** des Urlaubs. Với nghĩa đối lập: **Während** andere lange nachdenken, handelt sie sofort.' }
  ],
  exercises: [
    { type: 'choice', q: '___ es morgen regnet, bleiben wir zu Hause.', options: ['Falls', 'Bevor', 'Während'], answer: 0, explain: 'Điều kiện có thể xảy ra → Falls.' },
    { type: 'choice', q: '___ du gehst, mach bitte das Licht aus!', options: ['Während', 'Bevor', 'Da'], answer: 1, explain: 'Trước khi → Bevor.' },
    { type: 'fill', q: '___ ich Hunger hatte, habe ich ein Brot gegessen. (vì – lý do)', answer: 'Da', accept: ['Da', 'Weil'], explain: 'Da/Weil chỉ lý do.' },
    { type: 'choice', q: '___ ich dusche, kocht mein Mann Kaffee.', options: ['Bevor', 'Während', 'Falls'], answer: 1, explain: 'Hai việc đồng thời → Während.' },
    { type: 'order', q: 'Sắp xếp: "Nếu bạn có thời gian thì ghé qua nhé!"', words: ['Falls', 'du', 'Zeit', 'hast,', 'komm', 'vorbei'], answer: 'Falls du Zeit hast, komm vorbei', explain: 'falls → động từ cuối câu phụ.' }
  ]
},

{
  id: 'zu-infinitiv', level: 'B1', lektion: ['B1-7', 'B1-16'],
  title: 'Nguyên mẫu với zu · (nicht) brauchen zu',
  summary: 'Ich versuche, pünktlich zu sein. – Du brauchst nicht zu kommen.',
  sections: [
    { heading: 'Khi nào dùng zu + nguyên mẫu?',
      body: 'Sau một số động từ, tính từ và cụm danh từ, dùng **zu + nguyên mẫu** ở **cuối câu**:\n- Động từ: versuchen, vergessen, anfangen, aufhören, vorhaben, empfehlen, bitten, beginnen\n- Cụm: Lust haben, Zeit haben, Angst haben, Es ist wichtig/schön/schwer …\n\nIch habe vergessen, dich **anzurufen**. – Es ist wichtig, regelmäßig **zu trainieren**.',
      tip: 'Động từ tách: **zu** chen vào giữa: an**zu**rufen, auf**zu**stehen, mit**zu**kommen. **Không** dùng zu sau Modalverben (Ich kann schwimmen) và sau lassen, gehen, sehen, hören.' },
    { heading: '(nicht / nur) brauchen + zu',
      body: '**nicht brauchen zu** = không cần phải (= nicht müssen):\nDu **brauchst nicht zu** kommen. – Wir **brauchten** uns um nichts **zu** kümmern.\n**nur brauchen zu** = chỉ cần: Du **brauchst nur** an**zu**rufen.' }
  ],
  exercises: [
    { type: 'fill', q: 'Vergiss nicht, die Katze ___ füttern!', answer: 'zu', explain: 'vergessen + zu + nguyên mẫu.' },
    { type: 'choice', q: 'Ich habe keine Lust, ___.', options: ['aufzuräumen', 'zu aufräumen', 'aufräumen'], answer: 0, explain: 'Động từ tách: auf-zu-räumen.' },
    { type: 'choice', q: 'Ich kann heute nicht ___.', options: ['zu kommen', 'kommen', 'kommen zu'], answer: 1, explain: 'Sau Modalverb không dùng zu.' },
    { type: 'fill', q: 'Du brauchst nicht ___ warten.', answer: 'zu', explain: 'nicht brauchen + zu.' },
    { type: 'order', q: 'Sắp xếp: "Tôi cố gắng đến đúng giờ."', words: ['Ich', 'versuche,', 'pünktlich', 'zu', 'sein'], answer: 'Ich versuche, pünktlich zu sein', explain: 'zu + nguyên mẫu ở cuối.' },
    { type: 'fill', q: 'Es fängt an, ___ regnen.', answer: 'zu', explain: 'anfangen + zu.' }
  ]
},

{
  id: 'konj2-verg', level: 'B1', lektion: ['B1-10'],
  title: 'Konjunktiv II quá khứ',
  summary: 'hätte/wäre + Partizip II: tiếc nuối và giả định về quá khứ.',
  sections: [
    { heading: 'Cấu trúc',
      body: '**hätte** hoặc **wäre** (chia) + **Partizip II**. Chọn hätte/wäre giống như chọn haben/sein ở Perfekt.\n- Hätte ich das **bloß** anders **gemacht**! (Giá mà tôi đã làm khác đi!)\n- **Wäre** ich doch früher **losgefahren**!\n- Wenn ich das **gewusst hätte**, **wäre** ich **gekommen**.' },
    { heading: 'Với Modalverben',
      body: '**hätte** + nguyên mẫu + **Modalverb nguyên mẫu** (hai nguyên mẫu):\nIch **hätte** mehr **lernen sollen**. (Lẽ ra tôi nên học nhiều hơn.)\nDu **hättest** mich **anrufen können**. (Lẽ ra bạn đã có thể gọi cho tôi.)',
      tip: 'Câu ước bắt đầu bằng **động từ** và thường có **doch / bloß / nur**: Hätte ich **doch** … ! – Wäre er **bloß** … !' }
  ],
  exercises: [
    { type: 'choice', q: '___ ich den Zug bloß nicht verpasst!', options: ['Wäre', 'Hätte', 'Würde'], answer: 1, explain: 'verpassen → haben → Hätte.' },
    { type: 'choice', q: '___ ich doch früher aufgestanden!', options: ['Hätte', 'Wäre', 'Würde'], answer: 1, explain: 'aufstehen → sein → Wäre.' },
    { type: 'fill', q: 'Wenn ich das gewusst ___, hätte ich dir geholfen.', answer: 'hätte', explain: 'wissen → haben → hätte.' },
    { type: 'order', q: 'Sắp xếp: "Lẽ ra tôi nên học nhiều hơn."', words: ['Ich', 'hätte', 'mehr', 'lernen', 'sollen'], answer: 'Ich hätte mehr lernen sollen', explain: 'hätte + nguyên mẫu + Modalverb nguyên mẫu.' },
    { type: 'choice', q: 'An deiner Stelle ___ ich das nicht gemacht.', options: ['wäre', 'hätte', 'würde'], answer: 1, explain: 'machen → haben → hätte.' }
  ]
},

{
  id: 'plusquam', level: 'B1', lektion: ['B1-11'],
  title: 'Quá khứ hoàn thành Plusquamperfekt & nachdem',
  summary: 'hatte/war + Partizip II – việc xảy ra trước một việc khác trong quá khứ.',
  sections: [
    { heading: 'Cấu trúc',
      body: '**hatte** hoặc **war** (Präteritum của haben/sein) + **Partizip II**.\nAls er kam, **hatte** ich schon **gegessen**. – Sie **war** schon **abgefahren**.',
      table: { head: ['Thời điểm', 'Thì', 'Ví dụ'], rows: [
        ['Xảy ra trước', 'Plusquamperfekt', 'Ich **hatte** die Prüfung **bestanden** …'],
        ['Xảy ra sau', 'Präteritum / Perfekt', '… und **war** sehr erleichtert.'] ] } },
    { heading: 'nachdem',
      body: '**nachdem** (sau khi) + Plusquamperfekt trong câu phụ, câu chính ở Präteritum/Perfekt:\n**Nachdem** wir jahrelang Pech **gehabt hatten**, **gewannen** wir endlich.\n**Nachdem** ich **gegessen hatte**, **ging** ich spazieren.',
      tip: 'Nếu câu chính ở **Präsens/Futur**, câu nachdem dùng **Perfekt**: Nachdem ich gegessen **habe**, gehe ich spazieren.' }
  ],
  exercises: [
    { type: 'choice', q: 'Als ich ankam, ___ der Film schon begonnen.', options: ['war', 'hatte', 'hat'], answer: 1, explain: 'beginnen → haben → hatte begonnen.' },
    { type: 'choice', q: 'Nachdem sie aufgestanden ___, frühstückte sie.', options: ['hatte', 'war', 'ist'], answer: 1, explain: 'aufstehen → sein → war.' },
    { type: 'fill', q: 'Nachdem ich die Prüfung bestanden ___, feierten wir.', answer: 'hatte', explain: 'bestehen → haben → hatte.' },
    { type: 'order', q: 'Sắp xếp: "Sau khi đã ăn xong, tôi đi dạo."', words: ['Nachdem', 'ich', 'gegessen', 'hatte,', 'ging', 'ich', 'spazieren'], answer: 'Nachdem ich gegessen hatte, ging ich spazieren', explain: 'Plusquamperfekt trong câu nachdem, Präteritum ở câu chính.' },
    { type: 'choice', q: 'Er war müde, weil er schlecht ___.', options: ['geschlafen hatte', 'geschlafen war', 'schlief hatte'], answer: 0, explain: 'schlafen → haben → hatte geschlafen.' }
  ]
},

{
  id: 'genitiv', level: 'B1', lektion: ['B1-12', 'B1-13'],
  title: 'Cách 2 – Genitiv · trotz, wegen, während',
  summary: 'des Jahres, der Kollegin · trotz des Regens · wegen des Wetters.',
  sections: [
    { heading: 'Mạo từ và danh từ ở Genitiv',
      table: { head: ['', 'Đực', 'Cái', 'Trung', 'Số nhiều'], rows: [
        ['Xác định', '**des** Mann**es**', '**der** Frau', '**des** Kind**es**', '**der** Kinder'],
        ['Không xác định', '**eines** Mann**es**', '**einer** Frau', '**eines** Kind**es**', '–'],
        ['Tính từ', 'des neu**en** Kollegen', 'der alt**en** Stadt', 'des klein**en** Kindes', 'der neu**en** Häuser'] ] },
      body: 'Danh từ **đực và trung** thêm **-s** hoặc **-es** (từ một âm tiết, đuôi -s/-ß/-z): des Jahr**es**, des Computer**s**, des Hauses.\nTên riêng: Otto**s** Haus, Anna**s** Auto.',
      tip: 'Genitiv chỉ sở hữu (của): der Ausflug **des Jahres**, das Auto **der Kollegin**. Khi nói, người Đức hay thay bằng **von + Dativ**: das Auto **von der** Kollegin.' },
    { heading: 'Giới từ đi với Genitiv',
      body: '- **trotz** (mặc dù): **Trotz des** Regens war der Ausflug schön.\n- **wegen** (vì): **Wegen des** Wetters fällt das Fest aus.\n- **während** (trong suốt): **Während der** Fahrt haben wir gesungen.\n- **innerhalb / außerhalb** (trong / ngoài): innerhalb **einer** Woche' }
  ],
  exercises: [
    { type: 'choice', q: 'Er ist der Mitarbeiter ___ Jahres.', options: ['der', 'des', 'dem'], answer: 1, explain: 'das Jahr → Gen. des Jahres.' },
    { type: 'choice', q: 'Trotz ___ Regens gingen wir wandern.', options: ['der', 'des', 'den'], answer: 1, explain: 'der Regen → trotz des Regens.' },
    { type: 'fill', q: 'Wegen ___ Streiks fährt kein Zug. (der Streik)', answer: 'des', explain: 'wegen + Gen. đực → des.' },
    { type: 'choice', q: 'Das ist das Büro ___ neuen Chefin.', options: ['des', 'der', 'die'], answer: 1, explain: 'die Chefin → Gen. der (neuen) Chefin.' },
    { type: 'fill', q: 'Während ___ Urlaubs habe ich viel gelesen. (der Urlaub)', answer: 'des', explain: 'während + Gen. → des Urlaubs.' }
  ]
},

{
  id: 'kausal', level: 'B1', lektion: ['B1-13'],
  title: 'Lý do & kết quả: darum, deswegen, daher, nämlich',
  summary: 'Các trạng từ nối câu chỉ hệ quả và lý do.',
  sections: [
    { heading: 'Trạng từ chỉ kết quả (vị trí 1 → động từ ngay sau)',
      body: '**deshalb, darum, deswegen, daher, aus diesem Grund** = vì vậy, do đó:\nIch war müde, **darum bin** ich früh gegangen.\nEr ist neu. **Aus diesem Grund kennt** er die Regeln nicht.' },
    { heading: 'nämlich – giải thích lý do',
      body: '**nämlich** (là vì) đứng **sau động từ** trong câu thứ hai và nêu lý do cho câu thứ nhất:\nIch komme heute nicht. Ich bin **nämlich** krank.\n\nKhông bao giờ đứng đầu câu!',
      table: { head: ['Diễn đạt lý do', 'Loại', 'Vị trí động từ'], rows: [
        ['weil, da', 'liên từ phụ thuộc', 'cuối câu'], ['denn', 'liên từ đẳng lập', 'vị trí 2 (sau chủ ngữ)'],
        ['nämlich', 'trạng từ', 'động từ trước, nämlich sau'], ['wegen + Gen.', 'giới từ', '– (cụm danh từ)'] ] },
      tip: '**denn** (vì) không làm thay đổi trật tự từ: Ich bleibe zu Hause, **denn** ich **bin** krank.' }
  ],
  exercises: [
    { type: 'choice', q: 'Es regnet, ___ bleiben wir zu Hause.', options: ['weil', 'deswegen', 'nämlich'], answer: 1, explain: 'Động từ ngay sau → deswegen.' },
    { type: 'choice', q: 'Ich kann nicht kommen. Ich muss ___ arbeiten.', options: ['nämlich', 'darum', 'denn'], answer: 0, explain: 'Giải thích lý do, đứng sau động từ → nämlich.' },
    { type: 'order', q: 'Sắp xếp: "Tôi mệt, vì thế tôi về sớm."', words: ['Ich', 'war', 'müde,', 'darum', 'bin', 'ich', 'früh', 'gegangen'], answer: 'Ich war müde, darum bin ich früh gegangen', explain: 'darum ở vị trí 1 → động từ bin ngay sau.' },
    { type: 'choice', q: 'Ich bleibe zu Hause, ___ ich bin krank.', options: ['weil', 'denn', 'deshalb'], answer: 1, explain: 'Sau liên từ là chủ ngữ + động từ vị trí 2 → denn.' },
    { type: 'fill', q: '___ des Missverständnisses war er sauer. (vì – giới từ)', answer: 'Wegen', explain: 'Giới từ + Genitiv → Wegen.' }
  ]
},

{
  id: 'partizip', level: 'B1', lektion: ['B1-14', 'B2-2'],
  title: 'Phân từ dùng như tính từ (Partizip I & II)',
  summary: 'die lachenden Kinder (đang cười) · das geöffnete Fenster (đã được mở).',
  sections: [
    { heading: 'Partizip I: nguyên mẫu + d',
      body: 'Diễn tả hành động **đang diễn ra** cùng lúc (chủ động): lachen → lachen**d**, schlafen → schlafen**d**.\ndie lachend**en** Kinder (những đứa trẻ đang cười) – das schlafend**e** Baby.' },
    { heading: 'Partizip II như tính từ',
      body: 'Diễn tả hành động **đã hoàn thành** hoặc mang nghĩa **bị động**: öffnen → geöffnet.\ndas **geöffnete** Fenster (cửa sổ đã được mở) – der **gebuchte** Kurs (khóa học đã được đặt) – ein **gekochtes** Ei (trứng luộc).',
      tip: 'Phân từ đứng trước danh từ nhận **đuôi tính từ** bình thường: ein spannend**er** Film, die reserviert**en** Plätze.' }
  ],
  exercises: [
    { type: 'choice', q: 'Weck das ___ Baby nicht!', options: ['schlafende', 'geschlafene', 'schlafen'], answer: 0, explain: 'Đang ngủ (đồng thời, chủ động) → Partizip I.' },
    { type: 'choice', q: 'Der ___ Kurs fällt leider aus. (đã được đặt)', options: ['buchende', 'gebuchte', 'gebucht'], answer: 1, explain: 'Bị động, đã hoàn thành → Partizip II + đuôi -e.' },
    { type: 'fill', q: 'Das ist ein spannend___ Film. (đuôi tính từ)', answer: 'er', explain: 'ein + Nom. đực → -er.' },
    { type: 'fill', q: 'Ich esse gern gekocht___ Eier. (không mạo từ, số nhiều)', answer: 'e', explain: 'Số nhiều không mạo từ → -e.' },
    { type: 'choice', q: 'Die ___ Leute applaudierten. (đang đứng)', options: ['stehenden', 'gestandenen', 'stehende'], answer: 0, explain: 'Partizip I, sau die số nhiều → -en.' }
  ]
},

{
  id: 'zweiteilig', level: 'B1', lektion: ['B1-15', 'B1-18', 'B1-19', 'B2-1'],
  title: 'Liên từ hai thành phần',
  summary: 'nicht nur … sondern auch, sowohl … als auch, weder … noch, entweder … oder, zwar … aber, je … desto.',
  sections: [
    { heading: 'Tổng hợp',
      table: { head: ['Liên từ', 'Nghĩa', 'Ví dụ'], rows: [
        ['**nicht nur … sondern auch**', 'không những … mà còn', 'Sie spricht **nicht nur** Englisch, **sondern auch** Spanisch.'],
        ['**sowohl … als auch**', 'cả … lẫn', 'Ich habe **sowohl** im Büro **als auch** im Lager gearbeitet.'],
        ['**weder … noch**', 'không … cũng không', 'Ich habe **weder** Zeit **noch** Lust.'],
        ['**entweder … oder**', 'hoặc … hoặc', '**Entweder** du kommst mit **oder** du bleibst hier.'],
        ['**zwar … aber**', 'tuy … nhưng', 'Das ist **zwar** teuer, **aber** gut.'] ] },
      tip: '**weder … noch** đã mang nghĩa phủ định – **không** thêm nicht/kein: Ich trinke weder Kaffee noch Tee.' },
    { heading: 'je … desto / umso',
      body: '**je** + so sánh hơn mở đầu câu phụ (động từ **cuối**), **desto/umso** + so sánh hơn mở đầu câu chính (động từ **ngay sau**):\n**Je** älter ich **wurde**, **desto** mehr **reiste** ich.\n**Je** früher wir **buchen**, **umso** billiger **ist** es.' }
  ],
  exercises: [
    { type: 'choice', q: 'Ich habe ___ Zeit noch Geld.', options: ['weder', 'entweder', 'nicht nur'], answer: 0, explain: 'weder … noch.' },
    { type: 'choice', q: 'Er spielt sowohl Klavier ___ Gitarre.', options: ['oder', 'als auch', 'sondern auch'], answer: 1, explain: 'sowohl … als auch.' },
    { type: 'fill', q: 'Je mehr ich lerne, ___ besser verstehe ich. ', answer: 'desto', accept: ['desto', 'umso'], explain: 'je … desto/umso.' },
    { type: 'choice', q: 'Die Wohnung ist zwar klein, ___ sehr gemütlich.', options: ['sondern', 'aber', 'oder'], answer: 1, explain: 'zwar … aber.' },
    { type: 'order', q: 'Sắp xếp: "Càng lớn tuổi, tôi càng đi du lịch nhiều."', words: ['Je', 'älter', 'ich', 'wurde,', 'desto', 'mehr', 'reiste', 'ich'], answer: 'Je älter ich wurde, desto mehr reiste ich', explain: 'je … (động từ cuối), desto … (động từ ngay sau).' },
    { type: 'choice', q: '___ du rufst ihn an, oder du schreibst ihm.', options: ['Weder', 'Entweder', 'Sowohl'], answer: 1, explain: 'entweder … oder.' }
  ]
},

{
  id: 'partikeln', level: 'B1', lektion: ['B1-19'],
  title: 'Từ đệm (Modalpartikeln): denn, doch, ja, eigentlich, mal',
  summary: 'Những từ nhỏ làm câu nói tự nhiên, thể hiện thái độ người nói.',
  sections: [
    { heading: 'Ý nghĩa và cách dùng',
      table: { head: ['Từ đệm', 'Sắc thái', 'Ví dụ'], rows: [
        ['**denn**', 'câu hỏi thân mật, quan tâm', 'Wo warst du **denn**?'],
        ['**doch**', 'thúc giục nhẹ / nhắc điều người nghe biết', 'Komm **doch** mit! – Das weißt du **doch**!'],
        ['**ja**', 'ngạc nhiên / điều hiển nhiên', 'Das ist **ja** toll! – Er ist **ja** Arzt.'],
        ['**eigentlich**', 'chuyển chủ đề, hỏi "rốt cuộc"', 'Wie heißt du **eigentlich**?'],
        ['**mal**', 'làm mềm yêu cầu', 'Schau **mal**! – Komm **mal** her!'] ] },
      tip: 'Từ đệm thường **không dịch** trực tiếp, đứng ở giữa câu (sau động từ và đại từ). Chúng làm câu nghe thân thiện, tự nhiên hơn nhiều.' }
  ],
  exercises: [
    { type: 'choice', q: 'Wo bist du ___ so lange gewesen? (hỏi thân mật)', options: ['denn', 'ja', 'mal'], answer: 0, explain: 'Câu hỏi quan tâm → denn.' },
    { type: 'choice', q: 'Das ist ___ eine tolle Überraschung! (ngạc nhiên)', options: ['denn', 'ja', 'eigentlich'], answer: 1, explain: 'Ngạc nhiên → ja.' },
    { type: 'choice', q: 'Komm ___ mit! Es wird bestimmt lustig. (thúc giục)', options: ['doch', 'denn', 'eigentlich'], answer: 0, explain: 'Thúc giục nhẹ → doch.' },
    { type: 'choice', q: 'Was machst du ___ beruflich? (chuyển chủ đề)', options: ['ja', 'mal', 'eigentlich'], answer: 2, explain: 'Hỏi "rốt cuộc/thật ra" → eigentlich.' },
    { type: 'choice', q: 'Hör ___ zu! (làm mềm yêu cầu)', options: ['mal', 'ja', 'denn'], answer: 0, explain: 'Làm mềm mệnh lệnh → mal.' }
  ]
},

{
  id: 'indem-sodass', level: 'B1', lektion: ['B1-20'],
  title: 'Phương thức & kết quả: indem, sodass',
  summary: 'Man schützt die Natur, indem man … – Es regnete stark, sodass …',
  sections: [
    { heading: 'indem – bằng cách',
      body: '**indem** trả lời câu hỏi **Wie?** (bằng cách nào), động từ cuối câu:\nMan schützt die Natur, **indem** man auf den Wegen **bleibt**.\nIch spare Strom, **indem** ich das Licht **ausmache**.',
      tip: 'Cùng nghĩa với **dadurch, dass …**: Ich spare Strom **dadurch, dass** ich das Licht ausmache.' },
    { heading: 'sodass / so …, dass – đến nỗi, cho nên',
      body: '**sodass** nêu **kết quả**, đứng sau câu chính:\nEs regnete stark, **sodass** wir umkehren **mussten**.\nNhấn mạnh tính từ: Es war **so** kalt, **dass** wir nach Hause gingen.' }
  ],
  exercises: [
    { type: 'choice', q: 'Man lernt Vokabeln am besten, ___ man sie oft wiederholt.', options: ['sodass', 'indem', 'obwohl'], answer: 1, explain: 'Bằng cách nào → indem.' },
    { type: 'choice', q: 'Der Bus kam zu spät, ___ ich den Zug verpasst habe.', options: ['indem', 'sodass', 'damit'], answer: 1, explain: 'Kết quả → sodass.' },
    { type: 'order', q: 'Sắp xếp: "Tôi tiết kiệm điện bằng cách tắt đèn."', words: ['Ich', 'spare', 'Strom,', 'indem', 'ich', 'das', 'Licht', 'ausmache'], answer: 'Ich spare Strom, indem ich das Licht ausmache', explain: 'indem → động từ cuối câu.' },
    { type: 'fill', q: 'Es war so heiß, ___ wir nicht schlafen konnten.', answer: 'dass', explain: 'so …, dass.' },
    { type: 'choice', q: 'Wie kann man Wasser sparen? – ___ man kürzer duscht.', options: ['Indem', 'Sodass', 'Weil'], answer: 0, explain: 'Trả lời Wie? → Indem.' }
  ]
},

{
  id: 'passiv-b1', level: 'B1', lektion: ['B1-21', 'B1-22'],
  title: 'Bị động với Modalverb, Präteritum & Perfekt',
  summary: 'muss geübt werden · wurde eingeführt · ist eingeführt worden.',
  sections: [
    { heading: 'Ôn lại: Passiv Präsens',
      body: '**werden** + Partizip II: Die Bühne **wird aufgebaut**.' },
    { heading: 'Các thì và dạng khác',
      table: { head: ['Dạng', 'Cấu trúc', 'Ví dụ'], rows: [
        ['Với Modalverb', 'Modalverb + Partizip II + **werden**', 'Vorher **muss** fleißig **geübt werden**.'],
        ['Präteritum', '**wurde** + Partizip II', 'Die Mauer **wurde** 1961 **gebaut**.'],
        ['Perfekt', '**ist** + Partizip II + **worden**', 'Die Demokratie **ist eingeführt worden**.'] ] },
      body: 'Präteritum của werden: ich **wurde**, du **wurdest**, er **wurde**, wir **wurden**, ihr **wurdet**, sie **wurden**.',
      tip: 'Ở Perfekt bị động dùng **worden** (không có ge-!), không phải "geworden". Bị động trong lịch sử, báo chí thường dùng **Präteritum**: Der Euro **wurde** 2002 **eingeführt**.' }
  ],
  exercises: [
    { type: 'choice', q: 'Das Schloss ___ im 18. Jahrhundert gebaut.', options: ['wird', 'wurde', 'worden'], answer: 1, explain: 'Quá khứ → wurde.' },
    { type: 'fill', q: 'Die Bühne muss noch aufgebaut ___.', answer: 'werden', explain: 'Modalverb + Partizip II + werden.' },
    { type: 'choice', q: 'Das Gesetz ist geändert ___.', options: ['geworden', 'worden', 'werden'], answer: 1, explain: 'Perfekt bị động → worden.' },
    { type: 'fill', q: 'Die Briefe ___ gestern verschickt. (werden – Präteritum)', answer: 'wurden', explain: 'Chủ ngữ số nhiều → wurden.' },
    { type: 'order', q: 'Sắp xếp: "Trước đó phải luyện tập chăm chỉ."', words: ['Vorher', 'muss', 'fleißig', 'geübt', 'werden'], answer: 'Vorher muss fleißig geübt werden', explain: 'muss vị trí 2, geübt werden ở cuối.' }
  ]
},

{
  id: 'finalsatz', level: 'B1', lektion: ['B1-23', 'B1-24'],
  title: 'Mục đích & thay thế: damit, um … zu, statt … zu, ohne … zu, als ob',
  summary: 'Nói mục đích, sự thay thế, sự thiếu vắng và so sánh giả định.',
  sections: [
    { heading: 'Mục đích: um … zu / damit',
      body: '- **um … zu** khi chủ ngữ hai vế **giống nhau**: Ich lerne Deutsch, **um** in Deutschland **zu** studieren.\n- **damit** khi chủ ngữ **khác nhau** (hoặc giống cũng được): Ich spreche langsam, **damit** du mich **verstehst**.',
      tip: 'Sau **um … zu** không có chủ ngữ riêng. Nếu hai vế khác chủ ngữ thì bắt buộc dùng **damit**.' },
    { heading: '(an)statt … zu / ohne … zu',
      table: { head: ['Chủ ngữ giống nhau', 'Chủ ngữ khác nhau', 'Nghĩa'], rows: [
        ['**statt** mit dem Auto **zu** fahren', '**statt dass** er hilft', 'thay vì'],
        ['**ohne** das Licht aus**zu**machen', '**ohne dass** wir es merkten', 'mà không'] ] },
      body: '**Statt** mit dem Auto **zu** fahren, nehme ich das Rad.\nEr ging, **ohne dass** wir es **merkten**.' },
    { heading: 'als ob – như thể',
      body: '**als ob** + **Konjunktiv II**, động từ cuối câu:\nEr tut so, **als ob** er alles **wüsste**. – Sie sieht aus, **als ob** sie müde **wäre**.' }
  ],
  exercises: [
    { type: 'choice', q: 'Ich spare Geld, ___ eine Reise zu machen.', options: ['damit', 'um', 'statt'], answer: 1, explain: 'Cùng chủ ngữ + zu → um … zu.' },
    { type: 'choice', q: 'Ich erkläre es noch einmal, ___ alle es verstehen.', options: ['um', 'damit', 'ohne'], answer: 1, explain: 'Chủ ngữ khác nhau → damit.' },
    { type: 'fill', q: '___ mit dem Auto zu fahren, nimmt er den Bus. (thay vì)', answer: 'Statt', accept: ['Statt', 'Anstatt'], explain: '(An)statt … zu.' },
    { type: 'choice', q: 'Sie ging, ___ sich zu verabschieden.', options: ['ohne', 'damit', 'um'], answer: 0, explain: 'Mà không → ohne … zu.' },
    { type: 'choice', q: 'Er tut so, als ob er krank ___.', options: ['ist', 'wäre', 'war'], answer: 1, explain: 'als ob + Konjunktiv II → wäre.' },
    { type: 'order', q: 'Sắp xếp: "Tôi học tiếng Đức để du học ở Đức."', words: ['Ich', 'lerne', 'Deutsch,', 'um', 'in', 'Deutschland', 'zu', 'studieren'], answer: 'Ich lerne Deutsch, um in Deutschland zu studieren', explain: 'um … zu + nguyên mẫu cuối.' }
  ]
},

{
  id: 'es-ausdruecke', level: 'B1', lektion: ['B1-17', 'A1-23'],
  title: 'Các cách dùng của "es"',
  summary: 'es gibt, es geht um, es regnet, es tut mir leid, es ist schön, dass …',
  sections: [
    { heading: 'es không thể bỏ (chủ ngữ hình thức)',
      body: '- **Thời tiết**: **Es** regnet. **Es** ist kalt. **Es** schneit.\n- **Giờ giấc**: **Es** ist acht Uhr. **Es** ist spät.\n- **Cụm cố định**: **Es gibt** viele Museen (+Akk.). In dem Film **geht es um** einen Maler. **Es kommt darauf an**. **Es tut mir leid**. Wie **geht es** dir?' },
    { heading: 'es báo trước câu phụ / cụm zu',
      body: '**Es** ist schön, **dass** du da bist. – **Es** ist wichtig, regelmäßig **zu** trainieren.\nKhi câu phụ đứng đầu thì bỏ es: **Dass** du da bist, ist schön.',
      tip: 'Ở vị trí 1, "es" có thể chỉ để giữ chỗ cho động từ ở vị trí 2: **Es** kamen viele Gäste. (= Viele Gäste kamen.)' }
  ],
  exercises: [
    { type: 'fill', q: 'In Berlin ___ es viele Museen. (có)', answer: 'gibt', explain: 'es gibt + Akk.' },
    { type: 'choice', q: 'In dem Buch geht ___ um eine Familie.', options: ['er', 'es', 'sie'], answer: 1, explain: 'Cụm cố định: es geht um …' },
    { type: 'choice', q: '___ tut mir leid, dass ich zu spät bin.', options: ['Das', 'Es', 'Er'], answer: 1, explain: 'Es tut mir leid.' },
    { type: 'fill', q: 'Gefällt dir das Bild? – ___ kommt darauf an.', answer: 'Es', explain: 'Es kommt darauf an.' },
    { type: 'choice', q: 'Dass du kommst, ___ toll.', options: ['es ist', 'ist', 'ist es'], answer: 1, explain: 'Câu phụ đứng đầu → không cần es.' }
  ]
}

]);
