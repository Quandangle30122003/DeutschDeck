/* =========================================================================
   DeutschDeck – Ngữ pháp B2 (phần 1: Lektion 1–6, theo Sicher! aktuell B2)
   Cấu trúc giống data/grammar-a1.js. Nội dung tự biên soạn.
   ========================================================================= */
DD.addGrammar([

{
  id: 'b2-mittelfeld', level: 'B2', lektion: ['B2-1'],
  title: 'Trật tự từ ở giữa câu (Mittelfeld)',
  summary: 'Đại từ trước danh từ · Dativ trước Akkusativ · Te-Ka-Mo-Lo · vị trí của nicht.',
  sections: [
    { heading: 'Khung câu và phần giữa',
      body: 'Trong câu chính, động từ chia đứng ở **vị trí 2**, phần còn lại của động từ (Partizip II, nguyên mẫu, tiền tố tách) đứng **cuối câu**. Hai cực đó tạo thành "khung câu"; phần nằm giữa gọi là **Mittelfeld** – nơi tân ngữ và trạng ngữ xếp hàng theo quy tắc.',
      table: { head: ['Vị trí 1', 'Động từ chia', 'Mittelfeld', 'Cuối câu'], rows: [
        ['Ich', 'habe', 'meinem Freund gestern das Buch', 'geschenkt.'],
        ['Gestern', 'hat', 'mir mein Bruder endlich das Geld', 'zurückgegeben.'],
        ['Wir', 'müssen', 'den Termin leider', 'verschieben.'] ] } },
    { heading: 'Tân ngữ: Dativ và Akkusativ',
      body: '- Hai **danh từ**: **Dativ trước Akkusativ**: Ich gebe **dem Kind den Ball**.\n- Hai **đại từ**: **Akkusativ trước Dativ**: Ich gebe **ihn ihm**.\n- Đại từ + danh từ: **đại từ luôn đứng trước**: Ich gebe **ihm den Ball**. / Ich gebe **ihn dem Kind**.',
      tip: 'Mẹo: từ ngắn đứng sớm. Đại từ (kể cả **sich**) thường đứng ngay sau động từ chia: Gestern hat **sich** mein Bruder ein Auto gekauft.' },
    { heading: 'Trạng ngữ: Te – Ka – Mo – Lo',
      body: 'Khi có nhiều trạng ngữ, thứ tự thường gặp là **te**mporal (khi nào) – **ka**usal (vì sao) – **mo**dal (thế nào) – **lo**kal (ở đâu, đi đâu):\nIch fahre **morgen** **wegen des Streiks** **mit dem Fahrrad** **zur Arbeit**.\nTân ngữ Akkusativ là danh từ thường đứng **sau** trạng ngữ thời gian: Ich habe **gestern einen Brief** geschrieben.' },
    { heading: 'Vị trí của nicht',
      body: '- **Phủ định cả câu**: nicht đứng càng về cuối càng tốt, nhưng **trước** phần cuối câu (Partizip, nguyên mẫu, tiền tố), trước bổ ngữ có giới từ và trước trạng ngữ cách thức: Ich habe ihn **nicht** gesehen. Er interessiert sich **nicht** für Fußball.\n- **Phủ định một thành phần**: nicht đứng **ngay trước** thành phần đó, thường đi với sondern: Ich habe **nicht ihn**, sondern seinen Bruder gesehen.',
      tip: 'nicht đứng **sau** tân ngữ xác định và sau trạng ngữ thời gian: Ich kenne den Mann **nicht**. Er kommt heute **nicht**.' }
  ],
  exercises: [
    { type: 'choice', q: 'Ich gebe ___.', options: ['ihm den Schlüssel', 'den Schlüssel ihm', 'dem ihm Schlüssel'], answer: 0, explain: 'Đại từ (ihm) đứng trước danh từ (den Schlüssel).' },
    { type: 'choice', q: 'Hast du deiner Mutter das Foto gezeigt? – Ja, ich habe ___ gezeigt.', options: ['ihr es', 'es ihr', 'ihr das es'], answer: 1, explain: 'Hai đại từ: Akkusativ (es) trước Dativ (ihr).' },
    { type: 'choice', q: 'Ich schenke ___.', options: ['ein Buch meiner Schwester', 'meiner Schwester ein Buch', 'meine Schwester einem Buch'], answer: 1, explain: 'Hai danh từ: Dativ (meiner Schwester) trước Akkusativ (ein Buch).' },
    { type: 'choice', q: 'Kannst du ___ morgen zurückgeben?', options: ['mir das Geld', 'das Geld mir', 'mir es'], answer: 0, explain: 'Đại từ mir trước danh từ das Geld. ("mir es" sai: hai đại từ thì es đứng trước: es mir.)' },
    { type: 'choice', q: 'Wir fahren ___ zur Arbeit.', options: ['mit dem Rad morgen', 'morgen mit dem Rad', 'mit morgen dem Rad'], answer: 1, explain: 'Te-Ka-Mo-Lo: thời gian (morgen) trước cách thức (mit dem Rad), rồi nơi chốn.' },
    { type: 'choice', q: 'Ich habe ___.', options: ['nicht den Film gesehen', 'den Film nicht gesehen', 'den Film gesehen nicht'], answer: 1, explain: 'Phủ định cả câu: nicht sau tân ngữ xác định, trước Partizip II.' },
    { type: 'choice', q: 'Er interessiert sich ___.', options: ['nicht für Politik', 'für Politik nicht', 'für nicht Politik'], answer: 0, explain: 'nicht đứng trước bổ ngữ có giới từ.' },
    { type: 'choice', q: 'Không phải hôm nay mà là ngày mai: Ich komme ___, sondern morgen.', options: ['heute nicht', 'nicht heute', 'heute kein'], answer: 1, explain: 'Phủ định một thành phần: nicht đứng ngay trước nó và đi với sondern.' },
    { type: 'fill', q: 'Hast du Anna die Nachricht geschickt? – Ja, ich habe sie ___ geschickt.', answer: 'ihr', explain: 'Hai đại từ: sie (Akk.) trước ihr (Dat.).' },
    { type: 'tf', q: 'Câu "Ich habe es ihm gestern gegeben." đúng trật tự từ.', answer: true, explain: 'Hai đại từ: es (Akk.) trước ihm (Dat.), sau đó mới đến trạng ngữ thời gian.' },
    { type: 'tf', q: 'Câu "Ich gebe den Ball ihm." đúng trật tự từ.', answer: false, explain: 'Đại từ phải đứng trước danh từ: Ich gebe ihm den Ball.' },
    { type: 'order', q: 'Sắp xếp (bắt đầu bằng "Ich"): "Hôm qua tôi đã trả lại cuốn sách cho anh ấy."', words: ['Ich', 'habe', 'ihm', 'gestern', 'das', 'Buch', 'zurückgegeben'], answer: 'Ich habe ihm gestern das Buch zurückgegeben', explain: 'Đại từ ihm ngay sau động từ chia, rồi trạng ngữ thời gian, rồi tân ngữ danh từ.' },
    { type: 'order', q: 'Sắp xếp (bắt đầu bằng "Sie"): "Hôm nay vì xe buýt đình công nên cô ấy đi làm bằng tàu hỏa."', words: ['Sie', 'fährt', 'heute', 'wegen', 'des', 'Busstreiks', 'mit', 'dem', 'Zug', 'zur', 'Arbeit'], answer: 'Sie fährt heute wegen des Busstreiks mit dem Zug zur Arbeit', explain: 'Te (heute) – Ka (wegen des Busstreiks) – Mo (mit dem Zug) – Lo (zur Arbeit).' },
    { type: 'order', q: 'Sắp xếp (bắt đầu bằng "Er"): "Anh ấy đã không giải thích vấn đề đó cho chúng tôi."', words: ['Er', 'hat', 'uns', 'das', 'Problem', 'nicht', 'erklärt'], answer: 'Er hat uns das Problem nicht erklärt', explain: 'Đại từ uns → tân ngữ xác định das Problem → nicht → Partizip II.' }
  ]
},

{
  id: 'b2-wb-nomen', level: 'B2', lektion: ['B2-1', 'B2-2', 'B2-12'],
  title: 'Cấu tạo danh từ: hậu tố, tiền tố & âm nối -s-',
  summary: '-ung, -heit, -keit, -schaft → die · -ling, -ismus → der · -chen, -tum → das · Miss-, Un-, Fehl- · Arbeit-s-platz.',
  sections: [
    { heading: 'Hậu tố cho biết giống',
      body: 'Ở B2 bạn gặp rất nhiều danh từ mới. Hậu tố giúp đoán **giống** gần như chắc chắn:',
      table: { head: ['Giống', 'Hậu tố', 'Ví dụ'], rows: [
        ['**die**', '-ung, -heit, -keit, -schaft, -ion, -tät, -ik, -ur, -enz, -anz, -ei, -ie', 'die Erfahr**ung**, die Frei**heit**, die Ehrlich**keit**, die Bekannt**schaft**, die Informat**ion**, die Loyali**tät**, die Polit**ik**, die Kult**ur**, die Kompet**enz**, die Toler**anz**, die Bäcker**ei**, die Biolog**ie**'],
        ['**der**', '-er (người làm), -ling, -ismus, -ist, -or, -ant, -ent', 'der Fahr**er**, der Lehr**ling**, der Touris**mus**, der Journal**ist**, der Direkt**or**, der Prakti**kant**, der Stud**ent**'],
        ['**das**', '-chen, -lein, -tum, -ment, -um, Ge- … -e, nguyên mẫu viết hoa', 'das Mäd**chen**, das Büch**lein**, das Eigen**tum**, das Experi**ment**, das Muse**um**, das **Ge**birg**e**, das **Essen**'] ] },
      tip: 'Ngoại lệ hay gặp: **der** Reichtum, **der** Irrtum (dù đuôi -tum). Đuôi **-nis** có cả **die** (die Erlaubnis, die Kenntnis) và **das** (das Ergebnis, das Zeugnis, das Erlebnis).' },
    { heading: 'Danh từ tạo từ động từ và tính từ',
      body: '- Động từ + **-ung** → die: erfahren → die Erfahr**ung**, entscheiden → die Entscheid**ung**.\n- Gốc động từ, thường đổi nguyên âm → **der**: anfangen → der **Anfang**, fliegen → der **Flug**, schließen → der **Schluss**.\n- Nguyên mẫu viết hoa → **das**: das **Lesen**, das **Zusammenleben**.\n- Tính từ + **-heit / -keit** → die: frei → die Frei**heit**, gemeinsam → die Gemeinsam**keit**.',
      tip: '-keit thường đứng sau -ig, -lich, -bar, -sam: die Flüssig**keit**, die Freundlich**keit**, die Dankbar**keit**, die Einsam**keit**.' },
    { heading: 'Tiền tố của danh từ',
      table: { head: ['Tiền tố', 'Ý nghĩa', 'Ví dụ'], rows: [
        ['**Miss-**', 'sai, không tốt', 'der **Miss**erfolg, das **Miss**verständnis, das **Miss**trauen'],
        ['**Un-**', 'phủ định; (đôi khi) quá nhiều', 'die **Un**ordnung, das **Un**glück, die **Un**menge'],
        ['**Ur-**', 'nguyên thủy; cách một đời', 'der **Ur**sprung, die **Ur**sache, der **Ur**großvater'],
        ['**Fehl-**', 'sai, hỏng', 'die **Fehl**entscheidung, der **Fehl**start'],
        ['**Haupt- / Neben-**', 'chính / phụ', 'die **Haupt**rolle – die **Neben**rolle'],
        ['**Mit-**', 'cùng', 'der **Mit**bewohner, die **Mit**arbeiterin'],
        ['**Gegen-**', 'đối, ngược', 'der **Gegen**satz, das **Gegen**teil'] ] },
      tip: 'Tiền tố **không đổi giống**: das Glück → das **Un**glück, der Erfolg → der **Miss**erfolg.' },
    { heading: 'Danh từ ghép & âm nối -s-',
      body: 'Danh từ ghép lấy giống của **từ cuối cùng**: das Haus + die Tür → **die** Haustür. Giữa hai phần thường có **âm nối** (Fugenelement):\n- **-s-** luôn có sau **-ung, -heit, -keit, -schaft, -ion, -tät, -ling, -tum**: die Wohnung**s**suche, die Gesundheit**s**politik, die Freundschaft**s**anfrage, die Universität**s**bibliothek.\n- Cũng hay gặp ở: der Arbeit**s**platz, der Geburt**s**tag, der Liebe**s**brief, das Verkehr**s**mittel.\n- Các âm nối khác: **-(e)n-** (die Sonne**n**brille, der Student**en**ausweis), **-er-** (das Kind**er**zimmer), **-e-** (der Hund**e**korb).',
      tip: 'Không có quy tắc tuyệt đối cho mọi từ (der Hausarzt nhưng der Arbeitsplatz), nhưng sau -ung, -heit, -keit, -schaft, -ion, -tät thì **luôn có -s-**.' }
  ],
  exercises: [
    { type: 'choice', q: 'Giống của "Bekanntschaft"?', options: ['der', 'die', 'das'], answer: 1, explain: '-schaft → die.' },
    { type: 'choice', q: 'Giống của "Eigentum"?', options: ['der', 'die', 'das'], answer: 2, explain: '-tum → das (ngoại lệ: der Reichtum, der Irrtum).' },
    { type: 'choice', q: 'Giống của "Optimismus"?', options: ['der', 'die', 'das'], answer: 0, explain: '-ismus → der.' },
    { type: 'choice', q: 'Giống của "Ergebnis"?', options: ['der', 'die', 'das'], answer: 2, explain: 'das Ergebnis (nhưng die Erlaubnis, die Kenntnis).' },
    { type: 'choice', q: 'Giống của "Praktikant"?', options: ['der', 'die', 'das'], answer: 0, explain: '-ant → der (der Praktikant, der Lieferant).' },
    { type: 'fill', q: 'ehrlich → die Ehrlich___', answer: 'keit', explain: '-lich + -keit → die Ehrlichkeit.' },
    { type: 'fill', q: 'frei → die Frei___', answer: 'heit', explain: 'frei + -heit → die Freiheit.' },
    { type: 'fill', q: 'Danh từ của "entscheiden": die ___', answer: 'Entscheidung', accept: ['die Entscheidung'], explain: 'Động từ + -ung → die Entscheidung.' },
    { type: 'choice', q: 'Danh từ của "anfangen":', options: ['die Anfangung', 'der Anfang', 'die Anfängin'], answer: 1, explain: 'Gốc động từ làm danh từ → giống đực: der Anfang.' },
    { type: 'choice', q: 'die Wohnung + die Suche =', options: ['die Wohnungsuche', 'die Wohnungssuche', 'die Wohnungensuche'], answer: 1, explain: 'Sau -ung luôn có âm nối -s-.' },
    { type: 'choice', q: 'die Gesundheit + das Amt =', options: ['das Gesundheitsamt', 'die Gesundheitsamt', 'das Gesundheitamt'], answer: 0, explain: 'Giống theo từ cuối (das Amt) + -s- sau -heit.' },
    { type: 'choice', q: 'Từ nào nghĩa là "sự thất bại"?', options: ['der Misserfolg', 'der Unerfolg', 'der Fehlerfolg'], answer: 0, explain: 'Miss- + der Erfolg → der Misserfolg.' },
    { type: 'tf', q: '"Unglück" là giống cái vì có tiền tố Un-.', answer: false, explain: 'Tiền tố không đổi giống: das Glück → das Unglück.' },
    { type: 'fill', q: 'die Freundschaft + die Anfrage → die Freundschaft___anfrage (âm nối)', answer: 's', explain: 'Sau -schaft luôn có âm nối -s-: die Freundschaftsanfrage.' }
  ]
},

{
  id: 'b2-zustandspassiv', level: 'B2', lektion: ['B2-2'],
  title: 'Bị động trạng thái (Zustandspassiv) & von / durch',
  summary: 'Die Tür wird geöffnet (quá trình) – Die Tür ist geöffnet (trạng thái) · von + người, durch + phương tiện.',
  sections: [
    { heading: 'Quá trình hay trạng thái?',
      body: '- **Vorgangspassiv** (werden + Partizip II): **quá trình, hành động** đang diễn ra: Die Unterlagen **werden geordnet**. (Người ta đang sắp xếp hồ sơ.)\n- **Zustandspassiv** (sein + Partizip II): **trạng thái, kết quả** sau hành động: Die Unterlagen **sind geordnet**. (Hồ sơ đã được sắp xếp xong.)',
      table: { head: ['Thì', 'Vorgangspassiv', 'Zustandspassiv'], rows: [
        ['Präsens', 'Das Büro **wird** aufgeräumt.', 'Das Büro **ist** aufgeräumt.'],
        ['Präteritum', 'Das Büro **wurde** aufgeräumt.', 'Das Büro **war** aufgeräumt.'],
        ['Perfekt', 'Das Büro **ist** aufgeräumt **worden**.', '(ít dùng: ist aufgeräumt gewesen)'],
        ['với Modalverb', 'Das Büro **muss** aufgeräumt **werden**.', 'Das Büro **muss** aufgeräumt **sein**.'] ] },
      tip: 'Zustandspassiv là kết quả của Vorgangspassiv: Das Fenster **ist** geöffnet **worden** → jetzt **ist** es geöffnet.' },
    { heading: 'Tác nhân: von hay durch?',
      body: '- **von** + Dativ: **người** hoặc tác nhân trực tiếp thực hiện: Der Antrag wurde **von der Chefin** genehmigt.\n- **durch** + Akkusativ: **phương tiện, trung gian, nguyên nhân**: Die Kunden wurden **durch eine E-Mail** informiert. Die Nachricht wurde **durch einen Boten** überbracht.',
      tip: 'Nếu tác nhân không quan trọng thì bỏ đi – đó chính là lý do dùng bị động: Hier wird ein neues Bürogebäude gebaut.' }
  ],
  exercises: [
    { type: 'choice', q: 'Bây giờ cửa hàng đang đóng (trạng thái): Das Geschäft ___ geschlossen.', options: ['wird', 'ist', 'hat'], answer: 1, explain: 'Trạng thái → sein + Partizip II.' },
    { type: 'choice', q: 'Người ta đang sửa con đường: Die Straße ___ gerade repariert.', options: ['wird', 'ist', 'hat'], answer: 0, explain: 'Quá trình đang diễn ra → werden + Partizip II.' },
    { type: 'choice', q: 'Keine Sorge, die Rechnung ___ schon bezahlt.', options: ['wird', 'ist', 'wurde gerade'], answer: 1, explain: 'Kết quả: hóa đơn đã được trả xong → Zustandspassiv.' },
    { type: 'choice', q: 'Das Büro ___ letzte Woche renoviert worden.', options: ['hat', 'ist', 'wird'], answer: 1, explain: 'Perfekt bị động: sein + Partizip II + worden.' },
    { type: 'choice', q: 'Der Antrag wurde ___ genehmigt.', options: ['durch die Abteilungsleiterin', 'von der Abteilungsleiterin', 'von die Abteilungsleiterin'], answer: 1, explain: 'Người trực tiếp phê duyệt → von + Dativ.' },
    { type: 'choice', q: 'Die Kunden wurden ___ über die Änderung informiert. (qua một email)', options: ['von einer E-Mail', 'durch eine E-Mail', 'mit einer E-Mail von'], answer: 1, explain: 'Phương tiện, trung gian → durch + Akkusativ.' },
    { type: 'fill', q: 'Das Fenster ___ schon geöffnet. Du musst es nicht mehr öffnen. (Zustandspassiv, Präsens)', answer: 'ist', explain: 'Trạng thái hiện tại → ist geöffnet.' },
    { type: 'fill', q: 'Gestern ___ das Fenster den ganzen Tag geöffnet. (Zustandspassiv, Präteritum)', answer: 'war', explain: 'Trạng thái trong quá khứ → war geöffnet.' },
    { type: 'fill', q: 'Bis Freitag muss die Präsentation erstellt ___. (trạng thái: phải xong)', answer: 'sein', explain: 'Zustandspassiv với Modalverb: muss + Partizip II + sein.' },
    { type: 'tf', q: '"Das Restaurant ist heute geschlossen." là Zustandspassiv.', answer: true, explain: 'sein + Partizip II → trạng thái.' },
    { type: 'tf', q: '"Das Paket wird morgen geliefert." diễn tả một trạng thái.', answer: false, explain: 'werden + Partizip II → quá trình (Vorgangspassiv).' },
    { type: 'order', q: 'Sắp xếp (bắt đầu bằng "Alle"): "Tất cả hồ sơ đã được sắp xếp xong."', words: ['Alle', 'Unterlagen', 'sind', 'schon', 'geordnet'], answer: 'Alle Unterlagen sind schon geordnet', explain: 'Zustandspassiv: sind + geordnet.' }
  ]
},

{
  id: 'b2-kausal-konsekutiv', level: 'B2', lektion: ['B2-2', 'B2-9'],
  title: 'Nguyên nhân & hệ quả: da, zumal, aufgrund · sodass, folglich, zu … als dass',
  summary: 'weil, da, zumal · wegen, aufgrund, dank, infolge · aus / vor · sodass, so … dass, folglich · zu …, als dass + Konj. II.',
  sections: [
    { heading: 'Nguyên nhân (kausal)',
      table: { head: ['Loại', 'Từ', 'Ví dụ'], rows: [
        ['Liên từ phụ (động từ cuối)', '**weil, da, zumal**', 'Ich bleibe zu Hause, **da** ich krank **bin**.'],
        ['Liên từ đẳng lập (vị trí 0)', '**denn**', 'Ich bleibe zu Hause, **denn** ich **bin** krank.'],
        ['Trạng từ (vị trí 1)', '**deshalb, deswegen, daher, darum**', 'Ich bin krank, **deshalb bleibe** ich zu Hause.'],
        ['Giới từ + Genitiv', '**wegen, aufgrund, infolge**', '**Aufgrund** des Wetters fällt das Spiel aus.'],
        ['Giới từ + Dativ/Genitiv', '**dank** (lý do tích cực)', '**Dank** seiner Hilfe habe ich es geschafft.'],
        ['Giới từ, danh từ không mạo từ', '**aus, vor**', 'Er schwieg **aus** Angst. Sie zitterte **vor** Kälte.'] ] },
      tip: '**da** hay đứng đầu câu khi lý do người nghe đã biết: **Da** du schon hier bist, können wir anfangen. **zumal** thêm một lý do nữa, nặng ký hơn: …, **zumal** es auch noch regnet.' },
    { heading: 'aus hay vor?',
      body: '- **aus** + danh từ không mạo từ: **động cơ, cảm xúc có ý thức** dẫn đến hành động: **aus** Neugier, **aus** Liebe, **aus** Angst, **aus** Versehen (vô ý).\n- **vor** + danh từ không mạo từ: **phản ứng tự phát** của cơ thể: **vor** Freude weinen, **vor** Angst zittern, **vor** Kälte frieren.' },
    { heading: 'Hệ quả (konsekutiv)',
      table: { head: ['Loại', 'Từ', 'Ví dụ'], rows: [
        ['Liên từ phụ', '**sodass / so dass**', 'Es regnete stark, **sodass** das Spiel **ausfiel**.'],
        ['so + tính từ … dass', '**so … dass**', 'Es war **so** laut, **dass** ich nichts **verstand**.'],
        ['Trạng từ (vị trí 1)', '**also, folglich, infolgedessen**', 'Er hat nicht gelernt, **folglich ist** er durchgefallen.'],
        ['Giới từ + Genitiv', '**infolge**', '**Infolge** des Unfalls kam es zu Staus.'],
        ['zu …, als dass', 'quá … nên không thể', 'Die Aufgabe ist **zu** schwer, **als dass** ich sie allein lösen **könnte**.'] ] },
      tip: '**zu …, als dass** luôn mang nghĩa **phủ định** (quá … đến mức không …) và động từ thường ở **Konjunktiv II**.' }
  ],
  exercises: [
    { type: 'choice', q: 'Ich gehe heute nicht joggen, ___ es draußen sehr kalt ist.', options: ['denn', 'da', 'deshalb'], answer: 1, explain: 'Động từ ở cuối câu → liên từ phụ da.' },
    { type: 'choice', q: '___ des Streiks fallen viele Flüge aus.', options: ['Aufgrund', 'Weil', 'Dank'], answer: 0, explain: 'aufgrund + Genitiv. (dank dùng cho lý do tích cực.)' },
    { type: 'choice', q: '___ deiner Hilfe habe ich die Prüfung bestanden.', options: ['Wegen', 'Dank', 'Infolge'], answer: 1, explain: 'Lý do tích cực → dank.' },
    { type: 'choice', q: 'Er hat ___ Neugier den Brief geöffnet.', options: ['vor', 'aus', 'von'], answer: 1, explain: 'Động cơ có ý thức → aus.' },
    { type: 'choice', q: 'Die Kinder schrien ___ Freude.', options: ['aus', 'vor', 'wegen'], answer: 1, explain: 'Phản ứng tự phát → vor.' },
    { type: 'choice', q: 'Wir verschieben den Ausflug, ___ der Bus ohnehin kaputt ist.', options: ['zumal', 'folglich', 'deshalb'], answer: 0, explain: 'zumal (nhất là vì) thêm một lý do, động từ cuối câu.' },
    { type: 'choice', q: 'Der Film war ___ langweilig, ___ ich eingeschlafen bin.', options: ['so … dass', 'zu … als dass', 'sodass … so'], answer: 0, explain: 'so + tính từ …, dass + hệ quả.' },
    { type: 'choice', q: 'Der Koffer ist zu schwer, als dass ich ihn tragen ___.', options: ['kann', 'könnte', 'konnte'], answer: 1, explain: 'zu …, als dass + Konjunktiv II.' },
    { type: 'choice', q: 'Er war krank. ___ konnte er nicht kommen.', options: ['Folglich', 'Sodass', 'Zumal'], answer: 0, explain: 'Trạng từ ở vị trí 1, động từ ngay sau → Folglich.' },
    { type: 'fill', q: 'Es schneite die ganze Nacht, ___ die Straßen am Morgen gesperrt waren. (một từ)', answer: 'sodass', accept: ['so dass'], explain: 'sodass + hệ quả, động từ cuối câu.' },
    { type: 'fill', q: '___ des Unfalls kam es auf der Autobahn zu langen Staus. (do hậu quả của)', answer: 'Infolge', explain: 'infolge + Genitiv.' },
    { type: 'tf', q: 'Trong "Ich esse nichts, denn ich habe keinen Hunger." động từ sau denn đứng ở vị trí 2.', answer: true, explain: 'denn đứng ở vị trí 0, sau đó là trật tự câu chính.' },
    { type: 'order', q: 'Sắp xếp (bắt đầu bằng "Das"): "Buổi hòa nhạc ồn đến mức chúng tôi không thể nói chuyện với nhau."', words: ['Das', 'Konzert', 'war', 'so', 'laut,', 'dass', 'wir', 'uns', 'nicht', 'unterhalten', 'konnten'], answer: 'Das Konzert war so laut, dass wir uns nicht unterhalten konnten', explain: 'so + tính từ, dass + câu phụ (động từ chia cuối).' }
  ]
},

{
  id: 'b2-verweis', level: 'B2', lektion: ['B2-3'],
  title: 'Từ chỉ dẫn (darauf, damit, es …) & câu dass tương đương',
  summary: 'Ich freue mich darauf, dass … · Es ist wichtig, dass … · dass-Satz ↔ nguyên mẫu với zu ↔ danh từ.',
  sections: [
    { heading: 'da(r) + giới từ chỉ về câu phía sau',
      body: 'Động từ có giới từ cố định (sich freuen **auf**, denken **an**, sich kümmern **um** …) dùng **da(r) + giới từ** làm từ chỉ dẫn trước một câu dass hoặc nguyên mẫu với zu:\nIch freue mich **darauf**, dass du kommst. / Ich freue mich **darauf**, dich zu sehen.\nDer Wirt sorgt **dafür**, dass die Gäste etwas zu trinken haben.\nThêm **r** khi giới từ bắt đầu bằng nguyên âm: dar**auf**, dar**an**, dar**über**, dar**um** – nhưng **da**mit, **da**für, **da**von, **da**zu.',
      tip: 'Từ chỉ dẫn cũng chỉ ngược về câu trước: Er hat die Prüfung bestanden. **Darüber** freut er sich sehr.' },
    { heading: 'es làm từ chỉ dẫn',
      body: '**es** báo trước câu dass / nguyên mẫu đứng phía sau:\n**Es** ist wichtig, **dass** man regelmäßig übt. / **Es** freut mich, **dass** du gekommen bist.\nNếu câu dass đứng **đầu** thì bỏ **es**: **Dass** du gekommen bist, freut mich.',
      tip: 'Một số động từ luôn cần es: Ich finde **es** schön, dass … / Ich habe **es** satt, dass … / Ich kann **es** kaum erwarten, dich zu sehen.' },
    { heading: 'Ba cách nói cùng một ý',
      table: { head: ['Câu dass', 'Nguyên mẫu với zu', 'Danh từ'], rows: [
        ['Ich hoffe, **dass** ich die Prüfung **bestehe**.', 'Ich hoffe, die Prüfung **zu bestehen**.', 'Ich hoffe auf das **Bestehen** der Prüfung.'],
        ['Sie freut sich darauf, **dass** sie Urlaub **hat**.', 'Sie freut sich darauf, Urlaub **zu haben**.', 'Sie freut sich **auf den Urlaub**.'],
        ['Er bittet darum, **dass** man ihm **hilft**.', '(không được: khác chủ ngữ)', 'Er bittet **um Hilfe**.'] ] },
      tip: 'Nguyên mẫu với zu chỉ dùng khi chủ ngữ hai vế **giống nhau**, hoặc chủ ngữ vế sau là tân ngữ vế trước: Ich bitte **dich**, mir **zu** helfen.' }
  ],
  exercises: [
    { type: 'choice', q: 'Ich warte ___, dass du mich anrufst.', options: ['darauf', 'dafür', 'worauf'], answer: 0, explain: 'warten auf → darauf.' },
    { type: 'choice', q: 'Wir haben uns ___ geärgert, dass der Zug Verspätung hatte.', options: ['darüber', 'daran', 'davon'], answer: 0, explain: 'sich ärgern über → darüber.' },
    { type: 'choice', q: 'Denk bitte ___, die Fenster zu schließen!', options: ['daran', 'darauf', 'dafür'], answer: 0, explain: 'denken an → daran.' },
    { type: 'fill', q: 'Sie kümmert sich ___, dass alles pünktlich fertig ist. (sich kümmern um)', answer: 'darum', explain: 'um bắt đầu bằng nguyên âm → dar + um.' },
    { type: 'fill', q: 'Ich bin ___ überzeugt, dass wir es schaffen. (überzeugt von)', answer: 'davon', explain: 'von → da + von.' },
    { type: 'fill', q: 'Er interessiert sich sehr ___, wie Computer funktionieren. (sich interessieren für)', answer: 'dafür', explain: 'für → da + für.' },
    { type: 'choice', q: '___ ist schade, dass du nicht kommen kannst.', options: ['Es', 'Da', 'Dafür'], answer: 0, explain: 'es báo trước câu dass phía sau.' },
    { type: 'choice', q: 'Dass du gekommen bist, freut ___.', options: ['es mich', 'mich', 'mich es'], answer: 1, explain: 'Câu dass đứng đầu → không dùng es.' },
    { type: 'fill', q: 'Ich finde ___ toll, dass du so viel Sport machst.', answer: 'es', explain: 'etwas toll finden: es là tân ngữ chỉ về câu dass.' },
    { type: 'choice', q: 'Đổi câu: "Ich hoffe, dass ich bald eine Stelle finde." →', options: ['Ich hoffe, bald eine Stelle zu finden.', 'Ich hoffe, dass bald eine Stelle zu finden.', 'Ich hoffe, ich bald eine Stelle finden.'], answer: 0, explain: 'Cùng chủ ngữ (ich) → nguyên mẫu với zu.' },
    { type: 'choice', q: '"Ich freue mich, dass du zu Besuch kommst." → Ich freue mich auf ___.', options: ['deinen Besuch', 'dein Besuchen', 'deine Besuchung'], answer: 0, explain: 'Danh từ tương ứng: der Besuch.' },
    { type: 'tf', q: 'Có thể đổi "Er sagt, dass sie kommt." thành "Er sagt, zu kommen."', answer: false, explain: 'Hai vế khác chủ ngữ (er – sie) → không dùng nguyên mẫu với zu.' },
    { type: 'order', q: 'Sắp xếp (bắt đầu bằng "Ich"): "Tôi đã quen với việc dậy sớm."', words: ['Ich', 'habe', 'mich', 'daran', 'gewöhnt,', 'früh', 'aufzustehen'], answer: 'Ich habe mich daran gewöhnt, früh aufzustehen', explain: 'sich gewöhnen an → daran + nguyên mẫu với zu.' }
  ]
},

{
  id: 'b2-wb-adjektiv', level: 'B2', lektion: ['B2-3', 'B2-9'],
  title: 'Cấu tạo tính từ: -bar, -lich, -los, -voll … & tiền tố phủ định',
  summary: 'trinkbar, verständlich, arbeitslos, humorvoll, kalorienarm, zuckerfrei, sehenswert · un-, il-/ir-/in-, a-, des-, miss-.',
  sections: [
    { heading: 'Hậu tố thường gặp',
      table: { head: ['Hậu tố', 'Ý nghĩa', 'Ví dụ'], rows: [
        ['**-bar**', 'có thể (được) làm gì', 'trink**bar**, vorherseh**bar**, erreich**bar**, bezahl**bar**'],
        ['**-lich**', 'có thể; có tính chất', 'verständ**lich**, unvermeid**lich**, freund**lich**, täg**lich**'],
        ['**-ig**', 'có, mang tính', 'sonn**ig**, geduld**ig**, zielstreb**ig**, kitsch**ig**'],
        ['**-isch**', 'thuộc về, kiểu', 'typ**isch**, polit**isch**, egoist**isch**, europä**isch**'],
        ['**-los**', 'không có (= ohne)', 'arbeits**los**, erfolg**los**, zweck**los**, hilf**los**'],
        ['**-voll**', 'đầy, có nhiều', 'humor**voll**, sinn**voll**, takt**voll**, wert**voll**'],
        ['**-reich**', 'nhiều', 'erfolg**reich**, abwechslungs**reich**'],
        ['**-arm / -frei / -leer**', 'ít / không có / trống', 'kalorien**arm**, zucker**frei**, fehler**frei**, menschen**leer**'],
        ['**-wert / -würdig**', 'đáng', 'sehens**wert**, empfehlens**wert**, glaub**würdig**'],
        ['**-sam**', 'có khuynh hướng, có tính', 'spar**sam**, wirk**sam**, ein**sam**'] ] },
      tip: '-bar / -lich ghép với **gốc động từ** thường mang nghĩa "có thể được …": Das Ende ist **vorhersehbar** = Man kann das Ende vorhersehen.' },
    { heading: 'Tiền tố phủ định',
      table: { head: ['Tiền tố', 'Dùng với', 'Ví dụ'], rows: [
        ['**un-**', 'đa số tính từ gốc Đức', '**un**verständlich, **un**zufrieden, **un**verbindlich'],
        ['**in- / il- / ir-**', 'tính từ gốc Latinh', '**in**kompetent, **in**tolerant, **il**legal, **ir**relevant, **ir**rational'],
        ['**a-**', 'tính từ gốc Hy Lạp', '**a**sozial, **a**typisch, **a**politisch'],
        ['**des- / dis-**', 'gốc Latinh / Pháp', '**des**interessiert, **dis**harmonisch'],
        ['**miss-**', 'sai, không tốt', '**miss**verständlich, **miss**trauisch, **miss**glückt'] ] },
      tip: 'Hậu tố cũng phủ định được: **-los** (thiếu – thường tiêu cực: arbeitslos, hilflos), **-frei** (không có – thường tích cực: fehlerfrei, alkoholfrei, sorgenfrei), **-arm** (ít: fettarm). Không phải tính từ nào cũng có un-: người ta nói "nicht schlecht", không có "unschlecht".' }
  ],
  exercises: [
    { type: 'choice', q: 'Man kann das Wasser trinken. → Das Wasser ist ___.', options: ['trinklich', 'trinkbar', 'trinkvoll'], answer: 1, explain: 'Gốc động từ + -bar = có thể được làm.' },
    { type: 'choice', q: 'Không có việc làm (thất nghiệp) → ___', options: ['arbeitslos', 'arbeitsfrei', 'unarbeitlich'], answer: 0, explain: '-los = không có. (arbeitsfrei = được nghỉ làm.)' },
    { type: 'choice', q: 'Ein Film, den man unbedingt sehen sollte, ist ___.', options: ['sehenswert', 'sehbar', 'sichtlich'], answer: 0, explain: '-wert = đáng: sehenswert.' },
    { type: 'choice', q: 'Phủ định của "legal":', options: ['unlegal', 'illegal', 'inlegal'], answer: 1, explain: 'Gốc Latinh bắt đầu bằng l → il-.' },
    { type: 'choice', q: 'Phủ định của "relevant":', options: ['unrelevant', 'irrelevant', 'disrelevant'], answer: 1, explain: 'Gốc Latinh bắt đầu bằng r → ir-.' },
    { type: 'fill', q: 'Das Getränk enthält keinen Alkohol. Es ist alkohol___.', answer: 'frei', explain: '-frei = không có.' },
    { type: 'fill', q: 'Er hat viel Humor. Er ist humor___.', answer: 'voll', explain: '-voll = đầy, có nhiều.' },
    { type: 'fill', q: 'Die Milch hat wenig Fett. Sie ist fett___.', answer: 'arm', explain: '-arm = ít.' },
    { type: 'fill', q: 'Diese Erklärung kann man nicht verstehen. Sie ist ___. (một từ)', answer: 'unverständlich', explain: 'un- + verständlich.' },
    { type: 'choice', q: 'Er glaubt niemandem, er ist sehr ___.', options: ['misstrauisch', 'untrauisch', 'vertrauenslos'], answer: 0, explain: 'miss- + trauisch → misstrauisch (đa nghi).' },
    { type: 'choice', q: 'Das Projekt war sehr ___: Wir haben alle Ziele erreicht.', options: ['erfolgreich', 'erfolglos', 'erfolgsarm'], answer: 0, explain: '-reich = nhiều: erfolgreich.' },
    { type: 'choice', q: 'Sie gibt wenig Geld aus, sie ist sehr ___.', options: ['sparsam', 'sparbar', 'sparlich'], answer: 0, explain: '-sam: sparsam (tiết kiệm).' },
    { type: 'tf', q: '"vorhersehbar" có nghĩa là "có thể đoán trước được".', answer: true, explain: 'vorhersehen + -bar.' }
  ]
},

{
  id: 'b2-temporal', level: 'B2', lektion: ['B2-4'],
  title: 'Quan hệ thời gian: liên từ, giới từ & trạng từ',
  summary: 'als, wenn, während, bevor, nachdem, sobald, solange, seitdem, bis · bei, vor, nach, seit, innerhalb · -weise.',
  sections: [
    { heading: 'Liên từ thời gian (động từ cuối câu)',
      table: { head: ['Liên từ', 'Quan hệ', 'Ví dụ'], rows: [
        ['**als**', 'một lần trong quá khứ', '**Als** ich das Abitur machte, war ich 18.'],
        ['**wenn**', 'lặp lại; hiện tại, tương lai', '**Wenn** ich Zeit habe, lese ich.'],
        ['**während**', 'cùng lúc', '**Während** ich koche, deckst du den Tisch.'],
        ['**bevor / ehe**', 'trước khi', '**Bevor** ich studierte, machte ich eine Lehre.'],
        ['**nachdem**', 'sau khi (lùi một thì)', '**Nachdem** ich die Lehre **beendet hatte**, studierte ich.'],
        ['**sobald**', 'ngay khi', '**Sobald** ich die Zusage habe, ziehe ich um.'],
        ['**solange**', 'chừng nào, trong suốt thời gian', '**Solange** du Fieber hast, bleibst du im Bett.'],
        ['**seit / seitdem**', 'kể từ khi', '**Seitdem** ich in Berlin wohne, fahre ich Rad.'],
        ['**bis**', 'cho đến khi', 'Warte, **bis** ich zurückkomme!'] ] },
      tip: 'Với **nachdem**, việc trong câu phụ xảy ra **trước**: câu phụ Perfekt → câu chính Präsens; câu phụ Plusquamperfekt → câu chính Präteritum hoặc Perfekt.' },
    { heading: 'Giới từ thời gian',
      table: { head: ['Liên từ', 'Giới từ', 'Ví dụ'], rows: [
        ['als / wenn', '**bei** + Dat.', '**Beim** Abitur war ich 18.'],
        ['während', '**während** + Gen.', '**Während** des Studiums jobbte ich.'],
        ['bevor', '**vor** + Dat.', '**Vor** dem Studium machte ich eine Lehre.'],
        ['nachdem', '**nach** + Dat.', '**Nach** der Lehre studierte ich.'],
        ['seit(dem)', '**seit** + Dat.', '**Seit** meinem Umzug fahre ich Rad.'],
        ['bis', '**bis zu** + Dat.', '**Bis zur** Abreise sind es noch zwei Tage.'],
        ['–', '**innerhalb / außerhalb** + Gen.', '**Innerhalb** einer Woche bekommen Sie eine Antwort.'] ] },
      tip: 'Giới từ + danh từ là kiểu văn viết (Nominalstil); liên từ + câu phụ là kiểu văn nói (Verbalstil). Ở B2 cần chuyển qua lại được giữa hai kiểu.' },
    { heading: 'Trạng từ thời gian & hậu tố -weise',
      body: '- Trạng từ: **vorher / zuvor** (trước đó), **danach / anschließend** (sau đó), **gleichzeitig / währenddessen** (cùng lúc đó), **inzwischen** (trong lúc đó; giờ đây), **zwischendurch** (xen giữa), **bis dahin** (đến lúc đó).\n- **-weise** tạo trạng từ từ danh từ hoặc tính từ: schritt**weise** (từng bước), teil**weise** (một phần), ausnahms**weise** (ngoại lệ), glücklicher**weise** (may thay), möglicher**weise** (có lẽ).',
      tip: 'Với tính từ, -weise cần âm nối **-er-**: glücklich → glücklich**er**weise, normal → normal**er**weise. Các trạng từ này thường thể hiện **nhận xét của người nói** về cả câu.' }
  ],
  exercises: [
    { type: 'choice', q: '___ ich klein war, wohnten wir auf dem Land.', options: ['Wenn', 'Als', 'Während'], answer: 1, explain: 'Một giai đoạn/lần trong quá khứ → als.' },
    { type: 'choice', q: '___ ich nach Hause komme, rufe ich dich an.', options: ['Sobald', 'Als', 'Bis'], answer: 0, explain: 'sobald = ngay khi.' },
    { type: 'choice', q: '___ er gegessen hatte, ging er spazieren.', options: ['Nachdem', 'Bevor', 'Während'], answer: 0, explain: 'Plusquamperfekt trong câu phụ → nachdem.' },
    { type: 'choice', q: 'Nachdem ich die Prüfung ___, mache ich Urlaub.', options: ['bestanden habe', 'bestanden hatte', 'bestehe'], answer: 0, explain: 'Câu chính Präsens → câu nachdem ở Perfekt.' },
    { type: 'choice', q: '___ des Studiums hat sie in einem Café gejobbt.', options: ['Während', 'Bei', 'Seit'], answer: 0, explain: 'während + Genitiv.' },
    { type: 'choice', q: '"Bevor ich abreise, …" →', options: ['Vor meiner Abreise …', 'Nach meiner Abreise …', 'Bei meiner Abreise …'], answer: 0, explain: 'bevor ↔ vor + Dativ.' },
    { type: 'fill', q: 'Nach___ ich das Abitur gemacht hatte, habe ich ein Jahr in Australien verbracht.', answer: 'dem', explain: 'nachdem + Plusquamperfekt.' },
    { type: 'fill', q: '___ ich Fieber habe, gehe ich nicht zur Arbeit. (chừng nào mà)', answer: 'Solange', explain: 'solange = trong suốt thời gian.' },
    { type: 'fill', q: 'Bitte warten Sie, ___ Ihr Name aufgerufen wird. (cho đến khi)', answer: 'bis', explain: 'bis = cho đến khi.' },
    { type: 'fill', q: '___ einer Woche bekommen Sie die Unterlagen. (trong vòng)', answer: 'Innerhalb', explain: 'innerhalb + Genitiv.' },
    { type: 'choice', q: 'Normal → ___ stehe ich um sieben Uhr auf.', options: ['Normalweise', 'Normalerweise', 'Normalsweise'], answer: 1, explain: 'Tính từ + -er- + -weise.' },
    { type: 'choice', q: 'Ich habe heute ___ mein Zimmer aufgeräumt – das mache ich sonst nie!', options: ['ausnahmsweise', 'teilweise', 'schrittweise'], answer: 0, explain: 'ausnahmsweise = ngoại lệ, riêng lần này.' },
    { type: 'tf', q: '"Wenn ich als Kind krank war, las meine Mutter mir vor." đúng vì việc ốm lặp lại nhiều lần.', answer: true, explain: 'Sự việc lặp lại trong quá khứ → wenn (thường thêm immer).' },
    { type: 'order', q: 'Sắp xếp (bắt đầu bằng "Seit"): "Từ khi chuyển đến Hamburg, tôi đi làm bằng xe đạp."', words: ['Seit', 'meinem', 'Umzug', 'nach', 'Hamburg', 'fahre', 'ich', 'mit', 'dem', 'Rad', 'zur', 'Arbeit'], answer: 'Seit meinem Umzug nach Hamburg fahre ich mit dem Rad zur Arbeit', explain: 'seit + Dativ; cụm giới từ ở vị trí 1, động từ chia ngay sau.' }
  ]
},

{
  id: 'b2-lassen', level: 'B2', lektion: ['B2-5'],
  title: 'Động từ lassen & động từ đi với nguyên mẫu',
  summary: 'lassen = cho phép / nhờ làm / để lại · sich lassen = có thể được · Perfekt: hat … reparieren lassen.',
  sections: [
    { heading: 'Các nghĩa của lassen',
      table: { head: ['Nghĩa', 'Ví dụ'], rows: [
        ['**cho phép**, để ai làm gì', 'Meine Eltern **lassen** mich allein in Urlaub fahren.'],
        ['**nhờ, thuê** người khác làm', 'Ich **lasse** mein Auto **reparieren**. Sie **lässt sich** die Haare **schneiden**.'],
        ['**để lại**, bỏ quên', 'Ich habe den Schirm im Bus **liegen lassen**. **Lass** das Licht an!'],
        ['**thôi, ngừng** (lassen + Akk.)', '**Lass** das! Er kann das Rauchen nicht **lassen**.'],
        ['rủ rê (**Lass uns** …)', '**Lass uns** ins Kino gehen! = Gehen wir ins Kino!'] ] } },
    { heading: 'sich lassen + nguyên mẫu = có thể được',
      body: '**sich lassen** + nguyên mẫu mang nghĩa **bị động + khả năng** (thay cho "kann … werden"):\nDas Fenster **lässt sich** nicht **öffnen**. = Das Fenster **kann** nicht **geöffnet werden**.\nDas Problem **lässt sich** leicht **lösen**.' },
    { heading: 'Perfekt: hai nguyên mẫu ở cuối câu',
      body: 'Khi lassen đi cùng một nguyên mẫu, ở Perfekt **không dùng gelassen** mà dùng nguyên mẫu **lassen** (Ersatzinfinitiv):\nIch **habe** mein Auto **reparieren lassen**. (không nói: repariert gelassen)\nGiống như Modalverben: Ich **habe** nicht **kommen können**.\nTrong câu phụ, **haben** đứng **trước** hai nguyên mẫu: …, weil ich mein Auto **habe reparieren lassen**.',
      tip: 'Không có nguyên mẫu đi kèm thì dùng Partizip bình thường: Ich **habe** den Schlüssel zu Hause **gelassen**.' },
    { heading: 'Động từ + nguyên mẫu KHÔNG có zu',
      body: 'Ngoài Modalverben và lassen, các động từ sau đi với **nguyên mẫu không có zu**: **sehen, hören, fühlen**, **helfen, lernen, lehren**, **gehen, kommen, fahren** (đi để làm gì), **bleiben**:\nIch **höre** die Kinder **lachen**. Wir **gehen** heute Abend **essen**. Er **bleibt** einfach **sitzen**. Sie **lernt** Auto **fahren**.' }
  ],
  exercises: [
    { type: 'choice', q: 'Ich habe keine Zeit, die Wohnung selbst zu streichen. Ich ___ sie streichen.', options: ['lasse', 'lässt', 'lassen'], answer: 0, explain: 'ich lasse + nguyên mẫu = nhờ/thuê người làm.' },
    { type: 'choice', q: 'Er ___ sich jeden Monat die Haare schneiden.', options: ['lasst', 'lässt', 'lässe'], answer: 1, explain: 'er lässt (biến âm a → ä).' },
    { type: 'choice', q: 'Ich habe mein Fahrrad ___.', options: ['reparieren gelassen', 'reparieren lassen', 'repariert lassen'], answer: 1, explain: 'Có nguyên mẫu đi kèm → Perfekt dùng lassen (Ersatzinfinitiv).' },
    { type: 'choice', q: 'Ich habe den Schlüssel zu Hause ___.', options: ['gelassen', 'lassen', 'lässt'], answer: 0, explain: 'Không có nguyên mẫu đi kèm → Partizip gelassen.' },
    { type: 'choice', q: 'Das Fenster ___ nicht öffnen. Es klemmt.', options: ['lässt sich', 'wird sich', 'kann sich'], answer: 0, explain: 'sich lassen + nguyên mẫu = có thể được.' },
    { type: 'choice', q: '"Die Aufgabe lässt sich leicht lösen." nghĩa là:', options: ['Die Aufgabe kann leicht gelöst werden.', 'Die Aufgabe muss leicht gelöst werden.', 'Jemand lässt die Aufgabe lösen.'], answer: 0, explain: 'sich lassen = kann … werden.' },
    { type: 'fill', q: 'Meine Eltern ___ mich nicht allein auf die Party gehen. (cho phép, Präsens)', answer: 'lassen', explain: 'sie (họ) lassen.' },
    { type: 'fill', q: '___ uns doch heute Abend essen gehen! (rủ một người)', answer: 'Lass', explain: 'Lass uns … = chúng ta hãy …' },
    { type: 'choice', q: '…, weil ich mir die Haare ___.', options: ['habe schneiden lassen', 'schneiden lassen habe', 'geschnitten habe lassen'], answer: 0, explain: 'Câu phụ: habe đứng trước hai nguyên mẫu.' },
    { type: 'choice', q: 'Ich habe dich gestern im Park ___.', options: ['joggen sehen', 'joggen gesehen zu', 'zu joggen gesehen'], answer: 0, explain: 'sehen + nguyên mẫu không có zu (Perfekt: hat … joggen sehen).' },
    { type: 'choice', q: 'Wir gehen heute Abend ___.', options: ['tanzen', 'zu tanzen', 'getanzt'], answer: 0, explain: 'gehen + nguyên mẫu không có zu.' },
    { type: 'tf', q: '"Er lernt schwimmen." đúng ngữ pháp (không có zu).', answer: true, explain: 'lernen + nguyên mẫu không có zu.' },
    { type: 'order', q: 'Sắp xếp (bắt đầu bằng "Wir"): "Chúng tôi đã cho người sửa lại máy sưởi."', words: ['Wir', 'haben', 'die', 'Heizung', 'reparieren', 'lassen'], answer: 'Wir haben die Heizung reparieren lassen', explain: 'Perfekt với Ersatzinfinitiv: haben … reparieren lassen.' }
  ]
},

{
  id: 'b2-vermutung', level: 'B2', lektion: ['B2-5', 'B2-8'],
  title: 'Phỏng đoán & lời đồn: Futur I/II, Modalverb nghĩa chủ quan',
  summary: 'Er wird krank sein. · Er wird den Zug verpasst haben. · muss / dürfte / könnte · Er soll reich sein. · Sie will nichts gewusst haben.',
  sections: [
    { heading: 'Futur I và Futur II để phỏng đoán',
      body: '- **Futur I** + **wohl / sicher / vermutlich**: phỏng đoán về **hiện tại**: Sie ist nicht da. Sie **wird wohl krank sein**.\n- **Futur II** (werden + Partizip II + **haben/sein**): phỏng đoán về **quá khứ**: Er **wird** den Zug **verpasst haben**. Sie **wird** schon nach Hause **gegangen sein**.\n- Futur II còn chỉ việc **sẽ đã xong** trước một thời điểm tương lai: Bis Freitag **werde** ich die Arbeit **beendet haben**.',
      table: { head: ['', 'Hiện tại', 'Quá khứ'], rows: [
        ['Chắc chắn', 'Er ist krank.', 'Er war krank.'],
        ['Phỏng đoán (werden)', 'Er **wird** (wohl) krank **sein**.', 'Er **wird** (wohl) krank **gewesen sein**.'] ] } },
    { heading: 'Modalverb để phỏng đoán',
      body: 'Mức độ chắc chắn giảm dần:',
      table: { head: ['Modalverb', 'Mức độ', 'Ví dụ'], rows: [
        ['**muss**', 'gần như chắc chắn', 'Das Licht brennt, er **muss** zu Hause **sein**.'],
        ['**dürfte**', 'khá chắc, có lẽ', 'Das **dürfte** ungefähr 50 Euro **kosten**.'],
        ['**kann / könnte**', 'có thể', 'Er **könnte** im Stau **stehen**.'],
        ['**kann nicht**', 'chắc chắn không', 'Das **kann nicht** stimmen!'] ] },
      tip: 'Phỏng đoán về quá khứ: Modalverb + **Partizip II + haben/sein**: Er **muss** den Zug **verpasst haben**. Sie **könnte** schon **abgereist sein**.' },
    { heading: 'sollen và wollen: thuật lại lời người khác',
      body: '- **sollen** = **người ta nói rằng** (tin đồn, nguồn khác): Kaffee **soll** gesund **sein**. (Nghe nói cà phê tốt cho sức khỏe.)\n- **wollen** = **chính chủ ngữ khẳng định**, người nói nghi ngờ: Er **will** den Unfall nicht **gesehen haben**. (Anh ta khẳng định là không thấy vụ tai nạn.)',
      tip: 'Cách nói thay thế: **angeblich** (nghe nói), **laut** + Dativ (theo …): **Laut** der Zeitung ist der Minister zurückgetreten.' }
  ],
  exercises: [
    { type: 'choice', q: 'Tom ist nicht im Büro. Er ___ wohl krank sein.', options: ['wird', 'würde', 'hat'], answer: 0, explain: 'Futur I + wohl → phỏng đoán về hiện tại.' },
    { type: 'choice', q: 'Anna antwortet nicht. Sie wird ihr Handy zu Hause ___.', options: ['vergessen haben', 'vergessen sein', 'vergessen'], answer: 0, explain: 'Futur II: werden + Partizip II + haben.' },
    { type: 'choice', q: 'Die Gäste sind weg. Sie werden schon nach Hause ___.', options: ['gegangen haben', 'gegangen sein', 'gehen haben'], answer: 1, explain: 'gehen chia với sein → gegangen sein.' },
    { type: 'choice', q: 'Das Auto ist neu und riesig. Es ___ ziemlich teuer gewesen sein.', options: ['muss', 'soll', 'will'], answer: 0, explain: 'Gần như chắc chắn → muss.' },
    { type: 'choice', q: 'Ich bin nicht sicher, aber er ___ im Stau stehen.', options: ['muss', 'könnte', 'will'], answer: 1, explain: 'Chỉ có thể → könnte.' },
    { type: 'choice', q: 'Es ___ etwa zwei Stunden dauern. (khá chắc)', options: ['dürfte', 'darf', 'durfte'], answer: 0, explain: 'dürfte (Konj. II) = có lẽ, khá chắc.' },
    { type: 'choice', q: 'In der Zeitung steht: Der Minister ___ zurücktreten.', options: ['soll', 'will', 'muss'], answer: 0, explain: 'Thông tin từ nguồn khác → sollen.' },
    { type: 'choice', q: 'Der Zeuge ___ nichts gesehen haben, aber niemand glaubt ihm.', options: ['soll', 'will', 'dürfte'], answer: 1, explain: 'Chính chủ ngữ tự khẳng định → wollen.' },
    { type: 'choice', q: '"Das neue Restaurant soll sehr gut sein." nghĩa là:', options: ['Nghe nói nhà hàng mới rất ngon.', 'Nhà hàng mới phải ngon.', 'Nhà hàng mới muốn ngon.'], answer: 0, explain: 'sollen = người ta nói rằng.' },
    { type: 'fill', q: 'Das ___ nicht stimmen! Ich war doch dabei! (chắc chắn không)', answer: 'kann', explain: 'kann nicht = chắc chắn không.' },
    { type: 'fill', q: 'Bis Montag ___ ich den Bericht geschrieben haben. (Futur II)', answer: 'werde', explain: 'ich werde + Partizip II + haben.' },
    { type: 'tf', q: '"Er muss krank gewesen sein." là phỏng đoán về quá khứ.', answer: true, explain: 'Modalverb + Partizip II + sein/haben → quá khứ.' },
    { type: 'order', q: 'Sắp xếp (bắt đầu bằng "Er"): "Chắc anh ấy đã quên cuộc hẹn rồi."', words: ['Er', 'wird', 'den', 'Termin', 'vergessen', 'haben'], answer: 'Er wird den Termin vergessen haben', explain: 'Futur II: wird … vergessen haben.' }
  ]
},

{
  id: 'b2-konj2', level: 'B2', lektion: ['B2-6'],
  title: 'Konjunktiv II: điều kiện, ước muốn & so sánh không có thật',
  summary: 'Wenn ich Zeit hätte … / Hätte ich Zeit … · Wäre ich doch … ! · als ob / als wäre … · hätte … machen sollen.',
  sections: [
    { heading: 'Ôn hình thức',
      table: { head: ['', 'Hiện tại', 'Quá khứ'], rows: [
        ['sein / haben', 'ich **wäre** / ich **hätte**', 'ich **wäre** … **gewesen** / ich **hätte** … **gehabt**'],
        ['Modalverb', 'ich **könnte, müsste, dürfte, sollte, wollte**', 'ich **hätte** … **machen können / müssen / sollen**'],
        ['động từ mạnh (văn viết)', 'ich **käme, ginge, wüsste, bliebe**', 'ich **wäre** gekommen'],
        ['các động từ khác', 'ich **würde** … machen', 'ich **hätte** … gemacht'] ] } },
    { heading: 'Điều kiện không có thật',
      body: '- Hiện tại: **Wenn** ich mehr Zeit **hätte**, **würde** ich öfter reisen.\n- Quá khứ: **Wenn** ich das **gewusst hätte**, **wäre** ich nicht **gekommen**.\n- **Bỏ wenn**: động từ chia lên **đầu câu**: **Hätte** ich mehr Zeit, (**dann**) würde ich öfter reisen.',
      tip: 'Khi bỏ wenn, câu chính hay bắt đầu bằng **dann** hoặc **so**: **Wäre** das Wetter besser, **dann** könnten wir draußen essen.' },
    { heading: 'Ước muốn không có thật',
      body: '- **Wenn** … **doch / nur** + Konj. II (động từ cuối): **Wenn** ich **doch** mehr Zeit **hätte**!\n- Bỏ wenn, động từ lên đầu: **Hätte** ich **nur** mehr Zeit! **Wäre** ich **doch** zu Hause geblieben!\n- Hoặc: Ich **wünschte**, ich **hätte** mehr Zeit.' },
    { heading: 'So sánh không có thật: als ob / als wenn / als',
      body: '**als ob / als wenn** + động từ chia ở **cuối**; **als** + động từ chia **ngay sau** als:\nEr tut so, **als ob** er alles **wüsste**. = Er tut so, **als wüsste** er alles.\nSie sieht aus, **als ob** sie nicht **geschlafen hätte**. = …, **als hätte** sie nicht geschlafen.',
      tip: 'Hay đi với: **so tun, aussehen, klingen, sich anfühlen, wirken**: Das klingt, **als ob** es einfach **wäre**.' },
    { heading: 'Modalverb ở quá khứ: hätte … machen sollen',
      body: '**hätte + nguyên mẫu + nguyên mẫu Modalverb** (hai nguyên mẫu ở cuối):\nDu **hättest** früher **kommen sollen**. (Lẽ ra bạn nên đến sớm hơn.)\nWir **hätten** den Zug **nehmen können**. (Lẽ ra chúng ta đã có thể đi tàu.)\nTrong câu phụ: …, dass du früher **hättest kommen sollen**.' }
  ],
  exercises: [
    { type: 'choice', q: 'Wenn ich reich ___, würde ich eine Weltreise machen.', options: ['bin', 'wäre', 'würde'], answer: 1, explain: 'Điều kiện không thật ở hiện tại → wäre.' },
    { type: 'choice', q: 'Wenn du mich gefragt ___, hätte ich dir geholfen.', options: ['hast', 'hättest', 'würdest'], answer: 1, explain: 'Điều kiện không thật ở quá khứ → hättest gefragt.' },
    { type: 'choice', q: 'Wenn der Bus pünktlich gekommen wäre, ___ ich den Termin nicht verpasst.', options: ['hätte', 'wäre', 'würde'], answer: 0, explain: 'verpassen chia với haben → hätte verpasst.' },
    { type: 'choice', q: '___ ich das früher gewusst, hätte ich anders entschieden.', options: ['Hätte', 'Wenn', 'Würde'], answer: 0, explain: 'Bỏ wenn → động từ chia lên đầu câu.' },
    { type: 'choice', q: 'Er spricht so gut Deutsch, als ___ er in Deutschland aufgewachsen.', options: ['ob', 'wäre', 'hätte'], answer: 1, explain: 'als + động từ chia ngay sau: als wäre er aufgewachsen.' },
    { type: 'choice', q: 'Sie sieht aus, als ob sie krank ___.', options: ['ist', 'wäre', 'war'], answer: 1, explain: 'Văn chuẩn: als ob + Konjunktiv II.' },
    { type: 'fill', q: 'Wenn ich doch nur mehr Zeit ___! (haben)', answer: 'hätte', explain: 'Ước muốn không thật: wenn … doch/nur + Konj. II.' },
    { type: 'fill', q: '___ ich doch zu Hause geblieben! (sein)', answer: 'Wäre', explain: 'Ước muốn về quá khứ, động từ lên đầu: Wäre ich doch …' },
    { type: 'choice', q: 'Du hast die Prüfung nicht bestanden. Du ___ mehr lernen sollen.', options: ['hättest', 'wärst', 'würdest'], answer: 0, explain: 'hätte + nguyên mẫu + sollen.' },
    { type: 'choice', q: 'Wir hätten das Problem früher ___.', options: ['erkennen müssen', 'erkannt müssen', 'erkennen gemusst'], answer: 0, explain: 'Hai nguyên mẫu ở cuối: erkennen müssen.' },
    { type: 'choice', q: 'An deiner Stelle ___ ich das Angebot annehmen.', options: ['würde', 'wäre', 'hätte'], answer: 0, explain: 'Lời khuyên: würde + nguyên mẫu.' },
    { type: 'tf', q: '"Hätte ich Zeit, käme ich mit." là câu điều kiện không có thật ở hiện tại.', answer: true, explain: 'Bỏ wenn, Konj. II hiện tại (hätte, käme).' },
    { type: 'order', q: 'Sắp xếp (bắt đầu bằng "Wenn"): "Nếu trời không mưa thì chúng tôi đã đi dạo rồi."', words: ['Wenn', 'es', 'nicht', 'geregnet', 'hätte,', 'wären', 'wir', 'spazieren', 'gegangen'], answer: 'Wenn es nicht geregnet hätte, wären wir spazieren gegangen', explain: 'Konj. II quá khứ: hätte geregnet – wären gegangen.' }
  ]
},

{
  id: 'b2-adj-praep', level: 'B2', lektion: ['B2-6'],
  title: 'Tính từ đi với giới từ',
  summary: 'stolz auf, abhängig von, interessiert an, zufrieden mit, verantwortlich für … · stolz darauf, dass …',
  sections: [
    { heading: 'Học tính từ cùng giới từ của nó',
      table: { head: ['Giới từ', 'Tính từ', 'Ví dụ'], rows: [
        ['**auf** + Akk.', 'stolz, neidisch, gespannt, angewiesen, wütend, eifersüchtig', 'Ich bin **gespannt auf** den Film.'],
        ['**an** + Dat.', 'interessiert, beteiligt, schuld, reich', 'Sie ist **schuld am** Streit.'],
        ['**an** + Akk.', 'gewöhnt', 'Ich bin **an** den Lärm **gewöhnt**.'],
        ['**von** + Dat.', 'abhängig, begeistert, enttäuscht, überzeugt', 'Wir sind **von** der Idee **begeistert**.'],
        ['**mit** + Dat.', 'zufrieden, einverstanden, befreundet, verheiratet, fertig', 'Bist du **mit** dem Vorschlag **einverstanden**?'],
        ['**für** + Akk.', 'bekannt, verantwortlich, zuständig, typisch, dankbar, geeignet', 'Wer ist **für** die Planung **zuständig**?'],
        ['**über** + Akk.', 'froh, glücklich, traurig, erstaunt, verärgert', 'Ich bin **froh über** deine Hilfe.'],
        ['**zu** + Dat.', 'bereit, fähig, freundlich', 'Bist du **zu** einem Kompromiss **bereit**?'],
        ['**um** + Akk.', 'besorgt', 'Die Eltern sind **um** ihre Tochter **besorgt**.'],
        ['**gegen** + Akk.', 'allergisch', 'Sie ist **allergisch gegen** Nüsse.'] ] },
      tip: 'Một tính từ có thể vừa có tân ngữ vừa có giới từ: Ich bin **dir** (Dat.) **dankbar für** deine Hilfe.' },
    { heading: 'Hỏi và đại từ hóa',
      body: 'Sự vật/sự việc: hỏi bằng **wo(r) + giới từ**, trả lời bằng **da(r) + giới từ**; người: **giới từ + đại từ**:\n**Worauf** bist du stolz? – Auf meinen Abschluss. Ich bin sehr stolz **darauf**.\n**Auf wen** bist du neidisch? – Auf meinen Bruder. Ich bin neidisch **auf ihn**.\nTrước câu dass / nguyên mẫu: Ich bin stolz **darauf**, **dass** ich es geschafft habe.' }
  ],
  exercises: [
    { type: 'choice', q: 'Die Region ist stark ___ Tourismus abhängig.', options: ['vom', 'am', 'zum'], answer: 0, explain: 'abhängig von + Dativ.' },
    { type: 'choice', q: 'Bist du ___ meinem Vorschlag einverstanden?', options: ['mit', 'von', 'für'], answer: 0, explain: 'einverstanden mit + Dativ.' },
    { type: 'choice', q: 'Wir sind sehr gespannt ___ das Ergebnis.', options: ['auf', 'an', 'über'], answer: 0, explain: 'gespannt auf + Akkusativ.' },
    { type: 'choice', q: 'Er ist ___ Unfall schuld.', options: ['am', 'auf den', 'für den'], answer: 0, explain: 'schuld an + Dativ → am Unfall.' },
    { type: 'fill', q: 'Köln ist bekannt ___ seinen Karneval.', answer: 'für', explain: 'bekannt für + Akkusativ.' },
    { type: 'fill', q: 'Ich bin dir sehr dankbar ___ deine Unterstützung.', answer: 'für', explain: 'dankbar für + Akkusativ.' },
    { type: 'fill', q: 'Die Eltern sind besorgt ___ ihren Sohn.', answer: 'um', explain: 'besorgt um + Akkusativ.' },
    { type: 'fill', q: 'Inzwischen bin ich ___ das Klima gewöhnt.', answer: 'an', explain: 'gewöhnt an + Akkusativ.' },
    { type: 'choice', q: 'Sie ist allergisch ___ Katzen.', options: ['gegen', 'von', 'auf'], answer: 0, explain: 'allergisch gegen + Akkusativ.' },
    { type: 'choice', q: 'Ich bin froh ___, dass alles geklappt hat.', options: ['darüber', 'worüber', 'über'], answer: 0, explain: 'froh über → darüber trước câu dass.' },
    { type: 'choice', q: '___ bist du so enttäuscht? – Von dem Film.', options: ['Wovon', 'Woran', 'Davon'], answer: 0, explain: 'Hỏi về sự vật: wo(r) + giới từ → Wovon.' },
    { type: 'choice', q: 'Bist du ___ einem Kompromiss bereit?', options: ['zu', 'für', 'an'], answer: 0, explain: 'bereit zu + Dativ.' },
    { type: 'tf', q: '"Er ist interessiert an moderner Kunst." đúng ngữ pháp.', answer: true, explain: 'interessiert an + Dativ: an moderner Kunst.' }
  ]
}

]);
