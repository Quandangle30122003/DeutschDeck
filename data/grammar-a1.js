/* =========================================================================
   DeutschDeck – Ngữ pháp A1 (theo tiến trình Menschen A1)
   -------------------------------------------------------------------------
   Mỗi bài: id, level, title, summary, lektion (các Lektion liên quan),
            sections [{ heading, body, table:{head,rows}, tip }],
            exercises:
              { type:'choice', q, options:[...], answer:<chỉ số>, explain }
              { type:'fill',   q, answer, accept:[...], explain }
              { type:'order',  q, words:[...], answer:'câu đúng', explain }
   Trong body/tip: **đậm**, *nghiêng*, `mã`, dòng bắt đầu "- " = gạch đầu dòng.
   ========================================================================= */
DD.addGrammar([

{
  id: 'praesens', level: 'A1', lektion: ['A1-1', 'A1-2', 'A1-3'],
  title: 'Đại từ nhân xưng & chia động từ thì hiện tại',
  summary: 'ich, du, er/sie/es … và đuôi động từ -e, -st, -t, -en. Kèm sein, haben và động từ đổi nguyên âm.',
  sections: [
    { heading: 'Đuôi động từ ở Präsens',
      body: 'Bỏ đuôi **-en** của động từ nguyên mẫu để lấy gốc (wohn-en → **wohn-**), rồi thêm đuôi theo ngôi. Ba đuôi cần nhớ nhất: **-e** (ich), **-st** (du), **-t** (er/sie/es, ihr).',
      table: { head: ['Ngôi', 'wohnen', 'arbeiten', 'heißen'], rows: [
        ['ich', 'wohn**e**', 'arbeit**e**', 'heiß**e**'],
        ['du', 'wohn**st**', 'arbeit**est**', 'heiß**t**'],
        ['er / sie / es', 'wohn**t**', 'arbeit**et**', 'heiß**t**'],
        ['wir', 'wohn**en**', 'arbeit**en**', 'heiß**en**'],
        ['ihr', 'wohn**t**', 'arbeit**et**', 'heiß**t**'],
        ['sie / Sie', 'wohn**en**', 'arbeit**en**', 'heiß**en**'] ] },
      tip: 'Gốc kết thúc bằng **-t/-d** (arbeiten, finden) thì thêm **e** cho dễ đọc: du arbeit**e**st. Gốc kết thúc bằng **-s/-ß/-z** (heißen, tanzen) thì ngôi du chỉ thêm **-t**: du heißt.' },
    { heading: 'sein và haben – hai động từ bất quy tắc quan trọng nhất',
      table: { head: ['Ngôi', 'sein (thì, là)', 'haben (có)'], rows: [
        ['ich', 'bin', 'habe'], ['du', 'bist', 'hast'], ['er / sie / es', 'ist', 'hat'],
        ['wir', 'sind', 'haben'], ['ihr', 'seid', 'habt'], ['sie / Sie', 'sind', 'haben'] ] } },
    { heading: 'Động từ đổi nguyên âm (chỉ ở du và er/sie/es)',
      body: 'Một số động từ mạnh đổi nguyên âm ở ngôi **du** và **er/sie/es**:\n- **e → i**: sprechen → du spr**i**chst, er spr**i**cht; essen → du **i**sst\n- **e → ie**: lesen → du l**ie**st, er l**ie**st; sehen → er s**ie**ht\n- **a → ä**: fahren → du f**ä**hrst, er f**ä**hrt; schlafen → er schl**ä**ft',
      tip: '**du** dùng với bạn bè, gia đình, trẻ em; **Sie** (viết hoa) là cách xưng lịch sự với người lạ, đồng nghiệp, khách hàng. Sie chia giống sie (họ).' }
  ],
  exercises: [
    { type: 'choice', q: 'Woher ___ du?', options: ['komme', 'kommst', 'kommt'], answer: 1, explain: 'Ngôi du → đuôi -st: du kommst.' },
    { type: 'fill', q: 'Wir ___ in Hanoi. (wohnen)', answer: 'wohnen', explain: 'Ngôi wir → giữ nguyên đuôi -en.' },
    { type: 'choice', q: 'Er ___ Englisch und Deutsch.', options: ['sprecht', 'sprichst', 'spricht'], answer: 2, explain: 'sprechen đổi e → i ở er/sie/es: er spricht.' },
    { type: 'fill', q: 'Ihr ___ sehr nett. (sein)', answer: 'seid', explain: 'sein: ihr seid.' },
    { type: 'fill', q: 'Du ___ eine Schwester, oder? (haben)', answer: 'hast', explain: 'haben: du hast (bất quy tắc).' },
    { type: 'choice', q: 'Wie ___ Sie? – Ich heiße Lan.', options: ['heißt', 'heißen', 'heiße'], answer: 1, explain: 'Sie (lịch sự) chia như sie số nhiều: heißen.' },
    { type: 'fill', q: 'Was ___ du gern? (lesen)', answer: 'liest', explain: 'lesen đổi e → ie: du liest.' }
  ]
},

{
  id: 'fragen', level: 'A1', lektion: ['A1-1', 'A1-2', 'A1-7'],
  title: 'Câu hỏi W, câu hỏi Ja/Nein & vị trí động từ',
  summary: 'Động từ luôn đứng ở vị trí 2 trong câu kể và câu hỏi W; đứng đầu câu trong câu hỏi Ja/Nein.',
  sections: [
    { heading: 'Câu kể: động từ ở vị trí 2',
      body: 'Trong câu kể, động từ chia luôn ở **vị trí thứ 2**. Vị trí 1 có thể là chủ ngữ hoặc thành phần khác (thời gian, địa điểm…). Khi thành phần khác đứng đầu, chủ ngữ chuyển ra **sau động từ**.',
      table: { head: ['Vị trí 1', 'Vị trí 2 (động từ)', 'Phần còn lại'], rows: [
        ['Ich', '**wohne**', 'in Berlin.'], ['Heute', '**arbeite**', 'ich nicht.'], ['In Berlin', '**wohne**', 'ich seit 2020.'] ] } },
    { heading: 'Câu hỏi W',
      body: 'Từ để hỏi ở vị trí 1, động từ ở vị trí 2:\n- **Wer?** ai · **Was?** cái gì · **Wo?** ở đâu · **Woher?** từ đâu · **Wohin?** đi đâu\n- **Wie?** như thế nào · **Wann?** khi nào · **Warum?** tại sao · **Wie viel?** bao nhiêu\n\nVí dụ: **Woher kommst** du? – **Wie alt bist** du?' },
    { heading: 'Câu hỏi Ja/Nein',
      body: 'Động từ đứng **đầu câu**: **Kommst** du aus Vietnam? – Ja. / Nein.\n\nTrả lời câu hỏi phủ định bằng **doch** nếu muốn khẳng định: Kommst du nicht? – **Doch**, ich komme!',
      tip: 'Mẹo: khi trả lời bằng câu đầy đủ, chỉ cần nhớ "động từ đứng thứ hai" là gần như không bao giờ sai trật tự câu ở A1.' }
  ],
  exercises: [
    { type: 'choice', q: '___ wohnst du? – In Hamburg.', options: ['Wer', 'Wo', 'Wann'], answer: 1, explain: 'Hỏi nơi chốn → Wo.' },
    { type: 'choice', q: '___ heißt du? – Ich heiße Anna.', options: ['Wie', 'Was', 'Woher'], answer: 0, explain: 'Hỏi tên dùng Wie heißt du?' },
    { type: 'order', q: 'Sắp xếp thành câu: "Hôm nay tôi không làm việc."', words: ['Heute', 'arbeite', 'ich', 'nicht'], answer: 'Heute arbeite ich nicht', explain: 'Heute ở vị trí 1 → động từ vị trí 2 → chủ ngữ sau động từ.' },
    { type: 'order', q: 'Sắp xếp thành câu hỏi Ja/Nein: "Bạn có nói tiếng Đức không?"', words: ['Sprichst', 'du', 'Deutsch'], answer: 'Sprichst du Deutsch', explain: 'Câu hỏi Ja/Nein: động từ đứng đầu.' },
    { type: 'choice', q: 'Kommst du nicht mit? – ___, ich komme mit!', options: ['Ja', 'Doch', 'Nein'], answer: 1, explain: 'Khẳng định để đáp câu hỏi phủ định → Doch.' },
    { type: 'fill', q: '___ alt bist du? – Ich bin 25.', answer: 'Wie', explain: 'Hỏi tuổi: Wie alt …?' }
  ]
},

{
  id: 'artikel', level: 'A1', lektion: ['A1-4', 'A1-5'],
  title: 'Mạo từ der/die/das, ein/eine & kein',
  summary: 'Ba giống của danh từ, mạo từ xác định – không xác định – phủ định, và đại từ er/sie/es.',
  sections: [
    { heading: 'Ba giống',
      body: 'Mọi danh từ tiếng Đức có một giống: **der** (giống đực), **die** (giống cái), **das** (giống trung). Số nhiều luôn là **die**. Hãy học danh từ **kèm mạo từ**: không học "Tisch" mà học "**der** Tisch".\n\nDanh từ luôn **viết hoa** chữ cái đầu.' },
    { heading: 'Bảng mạo từ (Nominativ)',
      table: { head: ['', 'Đực (m)', 'Cái (f)', 'Trung (n)', 'Số nhiều'], rows: [
        ['Xác định', 'der Tisch', 'die Lampe', 'das Sofa', 'die Stühle'],
        ['Không xác định', 'ein Tisch', 'eine Lampe', 'ein Sofa', '– Stühle'],
        ['Phủ định', 'kein Tisch', 'keine Lampe', 'kein Sofa', 'keine Stühle'],
        ['Đại từ', 'er', 'sie', 'es', 'sie'] ] },
      tip: 'Dùng **ein/eine** khi nhắc lần đầu, **der/die/das** khi người nghe đã biết: Das ist **ein** Tisch. **Der** Tisch ist schön. → **Er** ist schön.' },
    { heading: 'Mẹo đoán giống qua đuôi từ',
      body: '- **der**: -er (der Lehrer), -ling, -ismus; ngày, tháng, mùa (der Montag, der Mai, der Sommer)\n- **die**: -ung, -heit, -keit, -schaft, -ion, -tät, -ei; phần lớn danh từ đuôi **-e** (die Lampe)\n- **das**: -chen, -lein (das Mädchen), -ment, -um; động từ dùng làm danh từ (das Essen)\n\nDanh từ ghép lấy giống của **từ cuối**: die Hand + das Tuch = **das** Handtuch.' },
    { heading: 'kein hay nicht?',
      body: '- **kein** phủ định danh từ đi với ein hoặc không có mạo từ: Das ist **kein** Stuhl. Ich habe **keine** Zeit.\n- **nicht** phủ định động từ, tính từ, trạng từ, danh từ có mạo từ xác định: Der Tisch ist **nicht** teuer. Das ist **nicht** mein Buch.' }
  ],
  exercises: [
    { type: 'choice', q: '___ Wohnung ist sehr hell.', options: ['Der', 'Die', 'Das'], answer: 1, explain: 'Đuôi -ung luôn giống cái → die Wohnung.' },
    { type: 'choice', q: '___ Mädchen spielt im Garten.', options: ['Der', 'Die', 'Das'], answer: 2, explain: 'Đuôi -chen luôn giống trung → das Mädchen.' },
    { type: 'choice', q: 'Ist das ein Kugelschreiber? – Nein, das ist ___ Kugelschreiber.', options: ['nicht', 'kein', 'keine'], answer: 1, explain: 'der Kugelschreiber, phủ định ein → kein.' },
    { type: 'fill', q: 'Das ist eine Lampe. ___ ist modern. (đại từ)', answer: 'Sie', explain: 'die Lampe → sie.' },
    { type: 'choice', q: 'Der Schrank ist ___ teuer.', options: ['kein', 'nicht', 'keine'], answer: 1, explain: 'Phủ định tính từ → nicht.' },
    { type: 'choice', q: 'Giống của "Handtuch" (Hand + Tuch)?', options: ['der', 'die', 'das'], answer: 2, explain: 'Danh từ ghép lấy giống từ cuối: das Tuch → das Handtuch.' }
  ]
},

{
  id: 'plural', level: 'A1', lektion: ['A1-6'],
  title: 'Số nhiều của danh từ',
  summary: 'Năm kiểu đuôi số nhiều thường gặp và mẹo nhận biết.',
  sections: [
    { heading: 'Các kiểu số nhiều',
      body: 'Số nhiều luôn dùng mạo từ **die** (và **keine**), nhưng đuôi danh từ thay đổi. Mỗi danh từ nên học cùng dạng số nhiều.',
      table: { head: ['Kiểu', 'Số ít → Số nhiều', 'Hay gặp ở'], rows: [
        ['-(e)n', 'die Lampe → die Lampe**n**, die Frau → die Frau**en**', 'phần lớn danh từ giống cái'],
        ['-e / ¨-e', 'der Tisch → die Tisch**e**, der Stuhl → die St**ü**hl**e**', 'nhiều danh từ giống đực'],
        ['-er / ¨-er', 'das Kind → die Kind**er**, das Buch → die B**ü**ch**er**', 'danh từ giống trung một âm tiết'],
        ['– / ¨', 'der Computer → die Computer, die Mutter → die M**ü**tter', 'đuôi -er, -el, -en, -chen'],
        ['-s', 'das Handy → die Handy**s**, das Foto → die Foto**s**', 'từ mượn, đuôi nguyên âm'] ] },
      tip: 'Danh từ đuôi **-in** (giống cái chỉ người) thêm **-nen**: die Lehrerin → die Lehrerin**nen**.' }
  ],
  exercises: [
    { type: 'fill', q: 'ein Handy, zwei ___', answer: 'Handys', explain: 'Từ mượn → -s.' },
    { type: 'choice', q: 'das Buch → die ___', options: ['Buchen', 'Bücher', 'Buchs'], answer: 1, explain: 'Giống trung một âm tiết → ¨-er: die Bücher.' },
    { type: 'fill', q: 'eine Lampe, drei ___', answer: 'Lampen', explain: 'Giống cái đuôi -e → -n.' },
    { type: 'choice', q: 'die Lehrerin → die ___', options: ['Lehrerinen', 'Lehrerinnen', 'Lehrerins'], answer: 1, explain: '-in → -innen.' },
    { type: 'choice', q: 'der Computer → die ___', options: ['Computer', 'Computern', 'Computers'], answer: 0, explain: 'Đuôi -er: số nhiều giữ nguyên.' }
  ]
},

{
  id: 'akkusativ', level: 'A1', lektion: ['A1-6', 'A1-9'],
  title: 'Cách 4 – Akkusativ',
  summary: 'Tân ngữ trực tiếp: chỉ giống đực thay đổi (der → den, ein → einen).',
  sections: [
    { heading: 'Khi nào dùng Akkusativ?',
      body: 'Akkusativ là **tân ngữ trực tiếp** – người/vật chịu tác động của động từ. Hỏi bằng **Wen?** (ai) / **Was?** (cái gì).\n\nNhững động từ hay đi với Akkusativ: haben, brauchen, kaufen, möchten, suchen, finden, essen, trinken, sehen, besuchen, es gibt…' },
    { heading: 'Bảng đuôi',
      table: { head: ['', 'Đực', 'Cái', 'Trung', 'Số nhiều'], rows: [
        ['Nominativ', 'der / ein / kein', 'die / eine / keine', 'das / ein / kein', 'die / – / keine'],
        ['Akkusativ', '**den / einen / keinen**', 'die / eine / keine', 'das / ein / kein', 'die / – / keine'] ] },
      tip: 'Chỉ **giống đực** thay đổi ở Akkusativ! Ich brauche **einen** Drucker, **eine** Maus und **ein** Handy.' },
    { heading: 'Đại từ ở Akkusativ',
      table: { head: ['Nominativ', 'ich', 'du', 'er', 'sie', 'es', 'wir', 'ihr', 'sie/Sie'], rows: [
        ['Akkusativ', 'mich', 'dich', '**ihn**', 'sie', 'es', 'uns', 'euch', 'sie/Sie'] ] } }
  ],
  exercises: [
    { type: 'choice', q: 'Ich brauche ___ Computer.', options: ['ein', 'einen', 'eine'], answer: 1, explain: 'der Computer, tân ngữ của brauchen → einen.' },
    { type: 'choice', q: 'Wir haben ___ Garten.', options: ['kein', 'keinen', 'keine'], answer: 1, explain: 'der Garten → Akkusativ keinen.' },
    { type: 'fill', q: 'Ich möchte ___ Kaffee, bitte. (một)', answer: 'einen', explain: 'der Kaffee → einen Kaffee.' },
    { type: 'choice', q: 'Siehst du den Hund? – Ja, ich sehe ___.', options: ['er', 'ihn', 'es'], answer: 1, explain: 'den Hund → đại từ Akkusativ ihn.' },
    { type: 'fill', q: 'Es gibt ___ Supermarkt hier. (không có)', answer: 'keinen', explain: 'es gibt + Akkusativ; der Supermarkt → keinen.' },
    { type: 'choice', q: 'Ich kaufe ___ Brille.', options: ['einen', 'eine', 'ein'], answer: 1, explain: 'die Brille (giống cái) không đổi → eine.' }
  ]
},

{
  id: 'possessiv', level: 'A1', lektion: ['A1-3', 'A1-14', 'A2-1'],
  title: 'Đại từ sở hữu mein, dein, sein, ihr …',
  summary: 'Possessivartikel đi với danh từ và có đuôi giống ein/kein.',
  sections: [
    { heading: 'Các đại từ sở hữu',
      table: { head: ['Người', 'Sở hữu', 'Ví dụ'], rows: [
        ['ich', 'mein', 'mein Vater, meine Mutter'], ['du', 'dein', 'dein Bruder, deine Schwester'],
        ['er / es', 'sein', 'sein Garten, seine Frau'], ['sie (cô ấy)', 'ihr', 'ihr Haus, ihre Tochter'],
        ['wir', 'unser', 'unser Opa, unsere Oma'], ['ihr', 'euer', 'euer Haus, eure Kinder'],
        ['sie (họ) / Sie', 'ihr / Ihr', 'ihr Auto / Ihr Name'] ] },
      tip: '**euer** bỏ chữ e khi có đuôi: **eure** Familie (không viết euere).' },
    { heading: 'Đuôi giống ein / kein',
      table: { head: ['', 'Đực', 'Cái', 'Trung', 'Số nhiều'], rows: [
        ['Nominativ', 'mein', 'mein**e**', 'mein', 'mein**e**'],
        ['Akkusativ', 'mein**en**', 'mein**e**', 'mein', 'mein**e**'],
        ['Dativ', 'mein**em**', 'mein**er**', 'mein**em**', 'mein**en**'] ] },
      body: 'Chọn từ sở hữu theo **người sở hữu**, chọn đuôi theo **danh từ được sở hữu**: Anna und **ihr** Bruder (anh trai của Anna) – Tom und **seine** Schwester (chị gái của Tom).' }
  ],
  exercises: [
    { type: 'choice', q: 'Das ist Paul und ___ Frau.', options: ['ihre', 'seine', 'sein'], answer: 1, explain: 'Người sở hữu là Paul (er) → sein; die Frau → seine.' },
    { type: 'choice', q: 'Das ist Maria und ___ Mann.', options: ['ihr', 'sein', 'ihre'], answer: 0, explain: 'Người sở hữu là Maria → ihr; der Mann → ihr.' },
    { type: 'fill', q: 'Wo wohnen ___ Eltern, Herr Bauer? (của ông – lịch sự)', answer: 'Ihre', explain: 'Sie → Ihr; số nhiều → Ihre.' },
    { type: 'choice', q: 'Kinder, wo sind ___ Schuhe?', options: ['euer', 'eure', 'euere'], answer: 1, explain: 'ihr → euer; số nhiều → eure (bỏ e).' },
    { type: 'fill', q: 'Ich suche ___ Schlüssel. (của tôi)', answer: 'meinen', explain: 'der Schlüssel, Akkusativ → meinen.' }
  ]
},

{
  id: 'modalverben', level: 'A1', lektion: ['A1-7', 'A1-9', 'A1-16', 'A1-17', 'A1-18', 'A1-21'],
  title: 'Động từ khuyết thiếu (Modalverben)',
  summary: 'können, müssen, dürfen, wollen, sollen, möchten – và cấu trúc câu "khung".',
  sections: [
    { heading: 'Ý nghĩa',
      body: '- **können**: có thể, biết làm (Ich kann schwimmen.)\n- **müssen**: phải (Ich muss arbeiten.)\n- **dürfen**: được phép (Hier darf man parken.)\n- **wollen**: muốn, có ý định (Ich will Ärztin werden.)\n- **sollen**: nên, được yêu cầu (Der Arzt sagt, ich soll viel trinken.)\n- **möchten**: muốn (lịch sự) (Ich möchte einen Tee.)' },
    { heading: 'Chia động từ',
      table: { head: ['', 'können', 'müssen', 'dürfen', 'wollen', 'sollen', 'möchten'], rows: [
        ['ich', 'kann', 'muss', 'darf', 'will', 'soll', 'möchte'],
        ['du', 'kannst', 'musst', 'darfst', 'willst', 'sollst', 'möchtest'],
        ['er/sie/es', 'kann', 'muss', 'darf', 'will', 'soll', 'möchte'],
        ['wir', 'können', 'müssen', 'dürfen', 'wollen', 'sollen', 'möchten'],
        ['ihr', 'könnt', 'müsst', 'dürft', 'wollt', 'sollt', 'möchtet'],
        ['sie/Sie', 'können', 'müssen', 'dürfen', 'wollen', 'sollen', 'möchten'] ] },
      tip: 'ich và er/sie/es **giống nhau** và **không có đuôi -t**: ich kann, er kann (không phải "er kannt").' },
    { heading: 'Khung câu (Satzklammer)',
      body: 'Động từ khuyết thiếu chia ở **vị trí 2**, động từ chính ở dạng nguyên mẫu đứng **cuối câu**.',
      table: { head: ['Vị trí 1', 'Vị trí 2', '…', 'Cuối câu'], rows: [
        ['Ich', '**kann**', 'sehr gut', '**schwimmen**.'], ['Morgen', '**muss**', 'ich früh', '**aufstehen**.'], ['**Darf**', 'ich hier', '', '**rauchen**?'] ] },
      tip: '**nicht müssen** = không cần (không phải là "không được"!): Du **musst** heute **nicht** kommen. = Hôm nay bạn không cần đến. "Không được" là **nicht dürfen**.' }
  ],
  exercises: [
    { type: 'choice', q: '___ du Gitarre spielen?', options: ['Kannst', 'Kann', 'Könnt'], answer: 0, explain: 'du → kannst.' },
    { type: 'order', q: 'Sắp xếp: "Ngày mai tôi phải dậy sớm."', words: ['Morgen', 'muss', 'ich', 'früh', 'aufstehen'], answer: 'Morgen muss ich früh aufstehen', explain: 'Modalverb vị trí 2, động từ nguyên mẫu cuối câu.' },
    { type: 'choice', q: 'Hier ___ man nicht rauchen. Das ist verboten.', options: ['muss', 'darf', 'will'], answer: 1, explain: 'Cấm → nicht dürfen.' },
    { type: 'choice', q: 'Morgen ist Sonntag. Ich ___ nicht arbeiten.', options: ['darf', 'muss', 'soll'], answer: 1, explain: 'nicht müssen = không cần phải.' },
    { type: 'fill', q: 'Er ___ später Pilot werden. (wollen)', answer: 'will', explain: 'wollen: er will.' },
    { type: 'fill', q: 'Ihr ___ hier nicht parken. (dürfen)', answer: 'dürft', explain: 'dürfen: ihr dürft.' },
    { type: 'choice', q: 'Der Arzt sagt, ich ___ viel Wasser trinken.', options: ['soll', 'darf', 'kann'], answer: 0, explain: 'Lời khuyên/yêu cầu của người khác → sollen.' }
  ]
},

{
  id: 'zeit', level: 'A1', lektion: ['A1-8', 'A1-23', 'A2-6', 'A2-7'],
  title: 'Giờ giấc & giới từ chỉ thời gian',
  summary: 'Nói giờ chính thức và thân mật; am, um, im, von … bis, vor, nach.',
  sections: [
    { heading: 'Nói giờ',
      table: { head: ['Giờ', 'Chính thức', 'Thân mật'], rows: [
        ['8:00', 'acht Uhr', 'acht'], ['8:15', 'acht Uhr fünfzehn', 'Viertel **nach** acht'],
        ['8:30', 'acht Uhr dreißig', '**halb neun**'], ['8:45', 'acht Uhr fünfundvierzig', 'Viertel **vor** neun'],
        ['8:50', 'acht Uhr fünfzig', 'zehn **vor** neun'] ] },
      tip: '**halb neun** là 8:30 (nửa tiếng *trước* 9 giờ), không phải 9:30!' },
    { heading: 'Giới từ thời gian',
      table: { head: ['Giới từ', 'Dùng với', 'Ví dụ'], rows: [
        ['**um**', 'giờ đồng hồ', 'um 8 Uhr'], ['**am**', 'ngày, buổi trong ngày', 'am Montag, am Abend, am Wochenende'],
        ['**im**', 'tháng, mùa', 'im Mai, im Sommer'], ['**in der**', 'ban đêm', 'in der Nacht'],
        ['**von … bis**', 'khoảng thời gian', 'von 9 bis 17 Uhr'], ['**ab**', 'bắt đầu từ', 'ab Montag, ab 18 Uhr'],
        ['**vor / nach**', 'trước / sau', 'vor dem Essen, nach der Arbeit'] ] } },
    { heading: 'Trạng từ chỉ sự lặp lại',
      body: 'Thêm **-s** vào ngày/buổi để nói "vào các …": **montags** (vào các thứ Hai), **abends** (các buổi tối), **sonntags**, **morgens**. Viết **thường**.' }
  ],
  exercises: [
    { type: 'choice', q: 'Der Kurs beginnt ___ 9 Uhr.', options: ['am', 'um', 'im'], answer: 1, explain: 'Giờ đồng hồ → um.' },
    { type: 'choice', q: '___ Sommer fahren wir ans Meer.', options: ['Am', 'Um', 'Im'], answer: 2, explain: 'Mùa → im.' },
    { type: 'choice', q: '7:30 = ?', options: ['halb sieben', 'halb acht', 'sieben halb'], answer: 1, explain: '7:30 là nửa tiếng trước 8 giờ → halb acht.' },
    { type: 'fill', q: 'Ich arbeite ___ Montag bis Freitag.', answer: 'von', explain: 'von … bis.' },
    { type: 'fill', q: 'Wir treffen uns ___ Wochenende.', answer: 'am', explain: 'am Wochenende.' },
    { type: 'choice', q: '9:45 = Viertel ___ zehn', options: ['nach', 'vor', 'halb'], answer: 1, explain: '15 phút trước 10 giờ → Viertel vor zehn.' }
  ]
},

{
  id: 'trennbar', level: 'A1', lektion: ['A1-10'],
  title: 'Động từ tách (trennbare Verben)',
  summary: 'Tiền tố tách ra và đứng cuối câu: an|rufen → Ich rufe dich an.',
  sections: [
    { heading: 'Cấu trúc',
      body: 'Nhiều động từ có **tiền tố tách được**. Ở câu thường, phần động từ chia đứng vị trí 2, **tiền tố đứng cuối câu**.',
      table: { head: ['Nguyên mẫu', 'Câu', 'Nghĩa'], rows: [
        ['**auf**stehen', 'Ich **stehe** um 6 Uhr **auf**.', 'Tôi dậy lúc 6 giờ.'],
        ['**ein**kaufen', '**Kaufst** du heute **ein**?', 'Hôm nay bạn đi mua sắm không?'],
        ['**an**rufen', 'Er **ruft** seine Mutter **an**.', 'Anh ấy gọi cho mẹ.'],
        ['**um**steigen', 'Wir **steigen** in Köln **um**.', 'Chúng tôi đổi tàu ở Köln.'] ] } },
    { heading: 'Tiền tố tách và không tách',
      body: '- Tiền tố **tách** (có trọng âm): ab-, an-, auf-, aus-, ein-, mit-, nach-, vor-, weg-, zu-, zurück-, fern-\n- Tiền tố **không tách** (không trọng âm): **be-, emp-, ent-, er-, ge-, miss-, ver-, zer-** (besuchen, verstehen, erklären)',
      tip: 'Với động từ khuyết thiếu, động từ tách **không tách** mà đứng nguyên ở cuối câu: Ich muss morgen früh **aufstehen**.' }
  ],
  exercises: [
    { type: 'order', q: 'Sắp xếp: "Tôi dậy lúc bảy giờ."', words: ['Ich', 'stehe', 'um', 'sieben', 'Uhr', 'auf'], answer: 'Ich stehe um sieben Uhr auf', explain: 'Tiền tố auf đứng cuối câu.' },
    { type: 'fill', q: 'Wann ___ der Zug ___? (ankommen) – viết "kommt an"', answer: 'kommt an', accept: ['kommt an', 'kommt … an', 'kommt ... an'], explain: 'Wann kommt der Zug an?' },
    { type: 'choice', q: 'Động từ nào KHÔNG tách?', options: ['einkaufen', 'besuchen', 'fernsehen'], answer: 1, explain: 'be- là tiền tố không tách: Ich besuche …' },
    { type: 'choice', q: 'Ich möchte heute Abend ___.', options: ['fernsehe', 'sehe fern', 'fernsehen'], answer: 2, explain: 'Sau möchte, động từ nguyên mẫu (không tách) ở cuối câu.' },
    { type: 'order', q: 'Sắp xếp: "Bạn đi cùng không?"', words: ['Kommst', 'du', 'mit'], answer: 'Kommst du mit', explain: 'Câu hỏi Ja/Nein: động từ đầu, tiền tố cuối.' }
  ]
},

{
  id: 'perfekt', level: 'A1', lektion: ['A1-11', 'A1-12'],
  title: 'Thì quá khứ Perfekt',
  summary: 'haben/sein + Partizip II – thì quá khứ dùng nhiều nhất khi nói.',
  sections: [
    { heading: 'Cấu trúc',
      body: '**haben** hoặc **sein** (chia, vị trí 2) + **Partizip II** (cuối câu).\n\nIch **habe** Pizza **gegessen**. – Wir **sind** nach Berlin **gefahren**.' },
    { heading: 'Cách tạo Partizip II',
      table: { head: ['Loại động từ', 'Quy tắc', 'Ví dụ'], rows: [
        ['Có quy tắc', '**ge-** + gốc + **-t**', 'machen → **ge**mach**t**, kaufen → **ge**kauf**t**'],
        ['Bất quy tắc', '**ge-** + gốc (thường đổi âm) + **-en**', 'schreiben → **ge**schrieb**en**, trinken → **ge**trunk**en**'],
        ['Động từ tách', 'tiền tố + **ge** + …', 'einkaufen → ein**ge**kauft, aufstehen → auf**ge**standen'],
        ['be-, ver-, er- …', '**không có ge-**', 'besuchen → besucht, verstehen → verstanden'],
        ['đuôi -ieren', '**không có ge-**', 'telefonieren → telefoniert, studieren → studiert'] ] } },
    { heading: 'haben hay sein?',
      body: 'Phần lớn động từ dùng **haben**. Dùng **sein** với:\n- động từ chỉ **di chuyển** từ A đến B: gehen, fahren, fliegen, kommen, laufen\n- động từ chỉ **thay đổi trạng thái**: aufstehen, einschlafen, aufwachen, sterben, werden\n- và **sein, bleiben, passieren**',
      tip: 'Trong câu, haben/sein đứng vị trí 2, Partizip II ở **cuối câu**: Gestern **bin** ich ins Kino **gegangen**.' }
  ],
  exercises: [
    { type: 'choice', q: 'Ich ___ gestern einen Film gesehen.', options: ['bin', 'habe', 'hat'], answer: 1, explain: 'sehen → haben.' },
    { type: 'choice', q: 'Wir ___ nach Wien gefahren.', options: ['haben', 'sind', 'seid'], answer: 1, explain: 'fahren (di chuyển) → sein.' },
    { type: 'fill', q: 'Was hast du heute ___? (machen)', answer: 'gemacht', explain: 'Động từ có quy tắc: ge-mach-t.' },
    { type: 'fill', q: 'Ich habe meine Oma ___. (besuchen)', answer: 'besucht', explain: 'be- → không thêm ge-.' },
    { type: 'fill', q: 'Er ist um 6 Uhr ___. (aufstehen)', answer: 'aufgestanden', explain: 'Động từ tách bất quy tắc: auf-ge-standen.' },
    { type: 'choice', q: 'Was ___ denn hier passiert?', options: ['hat', 'ist', 'habt'], answer: 1, explain: 'passieren → sein.' },
    { type: 'order', q: 'Sắp xếp: "Hôm qua tôi đã đi xem phim."', words: ['Gestern', 'bin', 'ich', 'ins', 'Kino', 'gegangen'], answer: 'Gestern bin ich ins Kino gegangen', explain: 'Trợ động từ vị trí 2, Partizip II cuối câu.' }
  ]
},

{
  id: 'dativ', level: 'A1', lektion: ['A1-13', 'A1-15', 'A1-17', 'A1-18'],
  title: 'Cách 3 – Dativ: giới từ, đại từ & động từ',
  summary: 'dem/der/dem/den; giới từ mit, bei, zu, aus, von, nach, seit; mir, dir, ihm …',
  sections: [
    { heading: 'Mạo từ ở Dativ',
      table: { head: ['', 'Đực', 'Cái', 'Trung', 'Số nhiều'], rows: [
        ['Xác định', '**dem** Bahnhof', '**der** Post', '**dem** Kino', '**den** Kinder**n**'],
        ['Không xác định', 'einem', 'einer', 'einem', '–'],
        ['Phủ định / sở hữu', 'keinem / meinem', 'keiner / meiner', 'keinem / meinem', 'keinen / meinen'] ] },
      tip: 'Số nhiều ở Dativ thêm **-n** vào danh từ (nếu chưa có -n hoặc -s): mit den Kinder**n**.' },
    { heading: 'Giới từ luôn đi với Dativ',
      body: '**aus, bei, mit, nach, seit, von, zu** (+ gegenüber).\n\nMẹo nhớ: "**aus-bei-mit-nach-seit-von-zu**".\n\nRút gọn: zu dem → **zum**, zu der → **zur**, bei dem → **beim**, von dem → **vom**.\n\nIch fahre **mit dem** Bus **zur** Arbeit. – Er kommt **aus der** Schweiz.' },
    { heading: 'Giới từ chỉ vị trí (Wo?) + Dativ',
      body: 'in, an, auf, vor, hinter, neben, zwischen, über, unter + Dativ khi hỏi **Wo?** (ở đâu):\nDas Hotel ist **neben der** Bank. – Ich warte **vor dem** Kino.\n\nRút gọn: in dem → **im**, an dem → **am**.' },
    { heading: 'Đại từ và động từ đi với Dativ',
      table: { head: ['Nominativ', 'ich', 'du', 'er', 'sie', 'es', 'wir', 'ihr', 'sie/Sie'], rows: [
        ['Dativ', 'mir', 'dir', 'ihm', 'ihr', 'ihm', 'uns', 'euch', 'ihnen/Ihnen'] ] },
      body: 'Một số động từ đi với Dativ: **helfen, gefallen, gehören, danken, schmecken, passen, antworten, gratulieren**.\n\nDas Kleid **gefällt mir**. – Kannst du **mir** helfen?' }
  ],
  exercises: [
    { type: 'choice', q: 'Ich fahre mit ___ Fahrrad.', options: ['das', 'dem', 'den'], answer: 1, explain: 'mit + Dativ; das Fahrrad → dem.' },
    { type: 'fill', q: 'Ich gehe ___ Arzt. (zu + dem)', answer: 'zum', explain: 'zu dem → zum.' },
    { type: 'choice', q: 'Die Apotheke ist neben ___ Post.', options: ['die', 'der', 'dem'], answer: 1, explain: 'Wo? → Dativ; die Post → der.' },
    { type: 'choice', q: 'Das Fahrrad gehört ___. (anh ấy)', options: ['ihn', 'ihm', 'er'], answer: 1, explain: 'gehören + Dativ → ihm.' },
    { type: 'fill', q: 'Wie gefällt ___ die Wohnung? (bạn – du)', answer: 'dir', explain: 'gefallen + Dativ: dir.' },
    { type: 'choice', q: 'Ich wohne seit drei Jahren bei ___ Eltern.', options: ['meine', 'meinen', 'meiner'], answer: 1, explain: 'bei + Dativ số nhiều → meinen.' }
  ]
},

{
  id: 'imperativ', level: 'A1', lektion: ['A1-18', 'A1-20'],
  title: 'Câu mệnh lệnh (Imperativ)',
  summary: 'Ra lệnh, yêu cầu, khuyên nhủ với du, ihr và Sie.',
  sections: [
    { heading: 'Ba dạng mệnh lệnh',
      table: { head: ['Dạng', 'Cách tạo', 'kommen', 'nehmen', 'aufräumen'], rows: [
        ['du', 'bỏ "du" và đuôi -st', '**Komm**!', '**Nimm**!', '**Räum** … **auf**!'],
        ['ihr', 'giống ngôi ihr, bỏ "ihr"', '**Kommt**!', '**Nehmt**!', '**Räumt** … **auf**!'],
        ['Sie', 'động từ + Sie', '**Kommen Sie**!', '**Nehmen Sie**!', '**Räumen Sie** … **auf**!'] ] },
      tip: 'Động từ đổi a → ä **không đổi** ở mệnh lệnh du: fahren → **Fahr**! (không phải "Fähr"). Nhưng e → i vẫn giữ: nehmen → **Nimm**!, essen → **Iss**!' },
    { heading: 'Ngoại lệ & cách nói lịch sự',
      body: '- sein: **Sei** leise! – **Seid** pünktlich! – **Seien Sie** so nett!\n- haben: **Hab** keine Angst! – **Habt** Geduld!\n\nThêm **bitte, doch, mal** để lời yêu cầu nhẹ nhàng hơn: **Komm doch mal** vorbei! – **Geben Sie** ihm **doch** diesen Tee!' }
  ],
  exercises: [
    { type: 'choice', q: '(du) ___ bitte das Fenster auf!', options: ['Machst', 'Mach', 'Macht'], answer: 1, explain: 'Mệnh lệnh du: bỏ -st → Mach … auf!' },
    { type: 'fill', q: '(Sie) ___ Sie viel Wasser! (trinken)', answer: 'Trinken', explain: 'Mệnh lệnh Sie: Trinken Sie …!' },
    { type: 'choice', q: '(du – nehmen) ___ die Tabletten!', options: ['Nehm', 'Nimm', 'Nimmst'], answer: 1, explain: 'nehmen: du nimmst → Nimm!' },
    { type: 'choice', q: '(ihr – sein) ___ bitte leise!', options: ['Seid', 'Sei', 'Sind'], answer: 0, explain: 'sein ở ngôi ihr → Seid!' },
    { type: 'choice', q: '(du – fahren) ___ vorsichtig!', options: ['Fährst', 'Fähr', 'Fahr'], answer: 2, explain: 'a → ä không áp dụng ở mệnh lệnh du → Fahr!' }
  ]
},

{
  id: 'praet-sein-haben', level: 'A1', lektion: ['A1-19'],
  title: 'Präteritum của sein và haben: war, hatte',
  summary: 'Khi nói về quá khứ, sein và haben gần như luôn dùng Präteritum thay cho Perfekt.',
  sections: [
    { heading: 'Bảng chia',
      table: { head: ['Ngôi', 'sein', 'haben'], rows: [
        ['ich', 'war', 'hatte'], ['du', 'warst', 'hattest'], ['er / sie / es', 'war', 'hatte'],
        ['wir', 'waren', 'hatten'], ['ihr', 'wart', 'hattet'], ['sie / Sie', 'waren', 'hatten'] ] },
      body: 'Gestern **war** ich krank. – Früher **hatte** er lange Haare. – Wo **warst** du?',
      tip: 'Người Đức nói "Ich **war** im Kino" nhiều hơn "Ich bin im Kino gewesen". Tương tự "Ich **hatte** keine Zeit".' }
  ],
  exercises: [
    { type: 'fill', q: 'Gestern ___ ich zu Hause. (sein)', answer: 'war', explain: 'ich war.' },
    { type: 'fill', q: 'Wir ___ viel Spaß. (haben)', answer: 'hatten', explain: 'wir hatten.' },
    { type: 'choice', q: 'Wo ___ du letzte Woche?', options: ['war', 'warst', 'wart'], answer: 1, explain: 'du warst.' },
    { type: 'choice', q: 'Als Kind ___ er keinen Bauch.', options: ['hatte', 'hattet', 'hat'], answer: 0, explain: 'er hatte (quá khứ).' },
    { type: 'fill', q: 'Ihr ___ nicht im Kurs. (sein)', answer: 'wart', explain: 'ihr wart.' }
  ]
},

{
  id: 'komparativ', level: 'A1', lektion: ['A1-22', 'B1-9'],
  title: 'So sánh hơn & so sánh nhất',
  summary: 'groß – größer – am größten; so … wie, … als.',
  sections: [
    { heading: 'Quy tắc',
      table: { head: ['Nguyên dạng', 'So sánh hơn (+er)', 'So sánh nhất (am …sten)'], rows: [
        ['schnell', 'schnell**er**', 'am schnell**sten**'], ['billig', 'billig**er**', 'am billig**sten**'],
        ['alt', '**ä**lt**er**', 'am **ä**lt**esten**'], ['groß', 'gr**ö**ß**er**', 'am gr**ö**ß**ten**'], ['jung', 'j**ü**ng**er**', 'am j**ü**ng**sten**'] ] },
      tip: 'Tính từ đuôi -d, -t, -s, -ß, -sch, -z thường thêm **-esten**: am ält**esten**, am kürz**esten**, am heiß**esten** (ngoại lệ: am grö**ßten**).' },
    { heading: 'Bất quy tắc cần thuộc',
      table: { head: ['', 'So sánh hơn', 'So sánh nhất'], rows: [
        ['gut', 'besser', 'am besten'], ['viel', 'mehr', 'am meisten'], ['gern', 'lieber', 'am liebsten'], ['hoch', 'höher', 'am höchsten'], ['nah', 'näher', 'am nächsten'] ] } },
    { heading: 'So sánh trong câu',
      body: '- Bằng nhau: **so** + tính từ + **wie** → Sie ist **so** groß **wie** ich.\n- Hơn: tính từ + er + **als** → Er ist größ**er als** ich.\n- Nhất: **am** …**sten** → Seine Schuhe sind **am besten**.' }
  ],
  exercises: [
    { type: 'choice', q: 'Mein Bruder ist ___ als ich.', options: ['alt', 'älter', 'am ältesten'], answer: 1, explain: 'So sánh hơn với als → älter.' },
    { type: 'fill', q: 'Ich trinke ___ Tee als Kaffee. (gern – so sánh hơn)', answer: 'lieber', explain: 'gern → lieber.' },
    { type: 'choice', q: 'Anna ist so groß ___ Maria.', options: ['als', 'wie', 'dann'], answer: 1, explain: 'so … wie (bằng nhau).' },
    { type: 'fill', q: 'Dieser Pullover ist am ___. (gut)', answer: 'besten', explain: 'gut → am besten.' },
    { type: 'choice', q: 'Wer liest am ___?', options: ['meisten', 'mehr', 'viel'], answer: 0, explain: 'viel → am meisten.' }
  ]
},

{
  id: 'wuerde-datum', level: 'A1', lektion: ['A1-24'],
  title: 'würde + nguyên mẫu, số thứ tự & ngày tháng',
  summary: 'Nói mong muốn: Ich würde gern …; nói ngày: am ersten Mai.',
  sections: [
    { heading: 'würde + động từ nguyên mẫu',
      body: 'Dùng để nói **mong muốn, ước mơ** một cách lịch sự: Ich **würde** gern nach Paris **fahren**. – Am liebsten **würde** ich jeden Tag **feiern**.',
      table: { head: ['Ngôi', 'würde'], rows: [['ich', 'würde'], ['du', 'würdest'], ['er/sie/es', 'würde'], ['wir', 'würden'], ['ihr', 'würdet'], ['sie/Sie', 'würden']] } },
    { heading: 'Số thứ tự',
      body: '- 1.–19.: số + **-te**: der zwei**te**, der vier**te** … (bất quy tắc: der **erste**, der **dritte**, der **siebte**, der **achte**)\n- từ 20.: số + **-ste**: der zwanzig**ste**, der einunddreißig**ste**\n\nHỏi ngày: **Der Wievielte** ist heute? – Heute ist **der dritte** Mai.\nNói "vào ngày": **am** + số thứ tự + **-en**: Ich habe **am dritten** März Geburtstag.',
      tip: 'Viết số: **am 3.** **März** (dấu chấm sau số = số thứ tự). Đọc là "am dritten März".' }
  ],
  exercises: [
    { type: 'choice', q: 'Ich ___ gern Urlaub am Meer machen.', options: ['würde', 'würdest', 'würden'], answer: 0, explain: 'ich würde.' },
    { type: 'fill', q: 'Heute ist der ___ Mai. (1.)', answer: 'erste', explain: '1. → der erste.' },
    { type: 'fill', q: 'Ich habe am ___ Juni Geburtstag. (7.)', answer: 'siebten', explain: 'am + số thứ tự đuôi -en: am siebten.' },
    { type: 'choice', q: 'Was ___ du am liebsten machen?', options: ['würde', 'würdest', 'würdet'], answer: 1, explain: 'du würdest.' },
    { type: 'fill', q: 'Weihnachten ist am ___ Dezember. (25.)', answer: 'fünfundzwanzigsten', explain: 'Từ 20 trở lên: -sten.' }
  ]
}

]);
