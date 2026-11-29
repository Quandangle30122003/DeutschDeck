/* =======================================================================
   DeutschDeck – Dữ liệu ngữ pháp
   -----------------------------------------------------------------------
   Mỗi bài học:
     id, title, level, summary
     sections : [{ heading, body, table:{head:[], rows:[[]]}, tip }]
     exercises: [
        { type:'choice', q:'...', options:['a','b','c'], answer:0, explain:'...' }
        { type:'fill',   q:'Ich ___ Student.', answer:'bin', accept:['bin'], explain:'...' }
     ]
   Cú pháp trong body: **in đậm**, __in nghiêng__, `mã`, dòng bắt đầu "- " = gạch đầu dòng.
   ======================================================================= */
(function () {
  var D = (window.GermanData = window.GermanData || { decks: [], grammar: [] });

  /* ------------------------------------------------------------------ 1 */
  D.grammar.push({
    id: 'artikel',
    title: 'Mạo từ & giống của danh từ',
    level: 'A1',
    summary: 'der / die / das, ein / eine và kein — nền tảng của mọi câu tiếng Đức.',
    sections: [
      {
        heading: 'Ba giống của danh từ',
        body: 'Mọi danh từ tiếng Đức đều có một giống: **der** (nam), **die** (nữ), **das** (trung). Giống không theo logic, nên hãy luôn học danh từ **cùng với mạo từ**: không học "Tisch" mà học "**der** Tisch".\n\nDanh từ luôn viết hoa chữ cái đầu, kể cả giữa câu.'
      },
      {
        heading: 'Mạo từ xác định và không xác định',
        body: 'Mạo từ xác định (der/die/das) dùng khi người nghe đã biết đối tượng. Mạo từ không xác định (ein/eine) dùng khi lần đầu nhắc đến. **kein** là dạng phủ định của ein.',
        table: {
          head: ['', 'Nam (m)', 'Nữ (f)', 'Trung (n)', 'Số nhiều (pl)'],
          rows: [
            ['Xác định', 'der Mann', 'die Frau', 'das Kind', 'die Kinder'],
            ['Không xác định', 'ein Mann', 'eine Frau', 'ein Kind', '— (Kinder)'],
            ['Phủ định', 'kein Mann', 'keine Frau', 'kein Kind', 'keine Kinder']
          ]
        }
      },
      {
        heading: 'Mẹo đoán giống qua đuôi từ',
        body: '- **der**: -er (der Lehrer), -ling, -ismus, các mùa/tháng/ngày trong tuần (der Montag, der Sommer)\n- **die**: -ung (die Wohnung), -heit, -keit, -schaft, -ion, -tät, -ei, và phần lớn từ kết thúc -e (die Lampe)\n- **das**: -chen (das Mädchen), -lein, -ment, -um, động từ dùng như danh từ (das Essen)',
        tip: 'Danh từ ghép lấy giống của từ **cuối cùng**: die Hand + das Tuch = **das** Handtuch.'
      },
      {
        heading: 'Phủ định: kein hay nicht?',
        body: 'Dùng **kein** để phủ định danh từ có ein/không mạo từ. Dùng **nicht** cho động từ, tính từ, trạng từ và danh từ có mạo từ xác định.\n\n- Ich habe **kein** Auto. (Tôi không có xe)\n- Das ist **nicht** mein Auto. (Đó không phải xe của tôi)\n- Er kommt **nicht**. (Anh ấy không đến)'
      }
    ],
    exercises: [
      { type: 'choice', q: '___ Wohnung ist sehr groß.', options: ['Der', 'Die', 'Das'], answer: 1, explain: 'Danh từ đuôi -ung luôn là giống nữ → die Wohnung.' },
      { type: 'choice', q: '___ Mädchen spielt im Garten.', options: ['Der', 'Die', 'Das'], answer: 2, explain: 'Đuôi -chen luôn là giống trung, dù nghĩa là "cô bé" → das Mädchen.' },
      { type: 'fill', q: 'Ich kaufe ___ Apfel. (một quả táo, chưa xác định)', answer: 'einen', accept: ['einen'], explain: 'der Apfel là tân ngữ trực tiếp (Akkusativ) nên ein → einen.' },
      { type: 'fill', q: 'Ich habe ___ Zeit. (không có thời gian)', answer: 'keine', accept: ['keine'], explain: 'die Zeit (nữ) → keine Zeit.' },
      { type: 'choice', q: 'Phủ định đúng: "Das ist ___ mein Buch."', options: ['kein', 'nicht', 'keine'], answer: 1, explain: 'Danh từ đã có đại từ sở hữu "mein" nên phải dùng nicht.' },
      { type: 'choice', q: 'Danh từ ghép "das Handtuch" mang giống của từ nào?', options: ['die Hand (từ đầu)', 'das Tuch (từ cuối)', 'không theo quy tắc'], answer: 1, explain: 'Danh từ ghép luôn lấy giống của thành phần cuối cùng.' }
    ]
  });

  /* ------------------------------------------------------------------ 2 */
  D.grammar.push({
    id: 'praesens',
    title: 'Chia động từ ở thì hiện tại (Präsens)',
    level: 'A1',
    summary: 'Đuôi chia theo chủ ngữ, động từ biến âm, sein và haben.',
    sections: [
      {
        heading: 'Động từ có quy tắc',
        body: 'Bỏ đuôi `-en` của động từ nguyên thể để lấy gốc, rồi thêm đuôi tương ứng. Ví dụ với **lernen** (gốc: lern-).',
        table: {
          head: ['Chủ ngữ', 'Đuôi', 'lernen', 'arbeiten'],
          rows: [
            ['ich', '-e', 'lerne', 'arbeite'],
            ['du', '-st', 'lernst', 'arbeitest'],
            ['er / sie / es', '-t', 'lernt', 'arbeitet'],
            ['wir', '-en', 'lernen', 'arbeiten'],
            ['ihr', '-t', 'lernt', 'arbeitet'],
            ['sie / Sie', '-en', 'lernen', 'arbeiten']
          ]
        },
        tip: 'Gốc kết thúc bằng -t, -d, -m, -n (arbeiten, finden) thì thêm **-e-** trước đuôi: du arbeit**e**st.'
      },
      {
        heading: 'sein và haben (quan trọng nhất)',
        body: 'Hai động từ này bất quy tắc hoàn toàn nhưng xuất hiện ở khắp mọi nơi — cần học thuộc lòng.',
        table: {
          head: ['Chủ ngữ', 'sein (là)', 'haben (có)', 'werden (trở thành)'],
          rows: [
            ['ich', 'bin', 'habe', 'werde'],
            ['du', 'bist', 'hast', 'wirst'],
            ['er / sie / es', 'ist', 'hat', 'wird'],
            ['wir', 'sind', 'haben', 'werden'],
            ['ihr', 'seid', 'habt', 'werdet'],
            ['sie / Sie', 'sind', 'haben', 'werden']
          ]
        }
      },
      {
        heading: 'Động từ biến đổi nguyên âm gốc',
        body: 'Một số động từ mạnh đổi nguyên âm ở **du** và **er/sie/es** (các ngôi khác giữ nguyên).',
        table: {
          head: ['Kiểu đổi', 'Nguyên thể', 'du', 'er/sie/es'],
          rows: [
            ['e → i', 'sprechen', 'sprichst', 'spricht'],
            ['e → ie', 'sehen', 'siehst', 'sieht'],
            ['a → ä', 'fahren', 'fährst', 'fährt'],
            ['a → ä', 'schlafen', 'schläfst', 'schläft'],
            ['e → i', 'nehmen', 'nimmst', 'nimmt'],
            ['au → äu', 'laufen', 'läufst', 'läuft']
          ]
        }
      }
    ],
    exercises: [
      { type: 'fill', q: 'Du ___ sehr gut Deutsch. (sprechen)', answer: 'sprichst', accept: ['sprichst'], explain: 'sprechen đổi e → i ở ngôi du: du sprichst.' },
      { type: 'fill', q: 'Er ___ jeden Tag nach Berlin. (fahren)', answer: 'fährt', accept: ['fährt', 'faehrt'], explain: 'fahren đổi a → ä ở ngôi er/sie/es: er fährt.' },
      { type: 'fill', q: 'Wir ___ zwei Kinder. (haben)', answer: 'haben', accept: ['haben'], explain: 'Ngôi wir của haben giữ nguyên thể: wir haben.' },
      { type: 'fill', q: 'Ihr ___ heute sehr müde. (sein)', answer: 'seid', accept: ['seid'], explain: 'sein ở ngôi ihr là "seid" (không phải "seit" — đó là giới từ).' },
      { type: 'choice', q: 'Chọn dạng đúng: "Du ___ in einem Büro."', options: ['arbeitst', 'arbeitest', 'arbeitet'], answer: 1, explain: 'Gốc "arbeit-" kết thúc bằng -t nên chèn -e-: du arbeitest.' },
      { type: 'choice', q: 'Dạng nào KHÔNG đúng?', options: ['sie nimmt', 'du nimmst', 'wir nimmen'], answer: 2, explain: 'Ngôi wir không biến âm: wir nehmen.' }
    ]
  });

  /* ------------------------------------------------------------------ 3 */
  D.grammar.push({
    id: 'kasus',
    title: 'Bốn cách: Nominativ, Akkusativ, Dativ, Genitiv',
    level: 'A1–A2',
    summary: 'Phần khó nhất của tiếng Đức: mạo từ đổi hình theo vai trò của danh từ trong câu.',
    sections: [
      {
        heading: 'Mỗi cách trả lời một câu hỏi',
        body: '- **Nominativ** – *wer/was?* → chủ ngữ: **Der Mann** schläft.\n- **Akkusativ** – *wen/was?* → tân ngữ trực tiếp: Ich sehe **den Mann**.\n- **Dativ** – *wem?* → tân ngữ gián tiếp (người nhận): Ich gebe **dem Mann** das Buch.\n- **Genitiv** – *wessen?* → sở hữu: das Auto **des Mannes**.'
      },
      {
        heading: 'Bảng mạo từ xác định',
        body: 'Chỉ cần nhớ bảng này là bạn đã nắm 70% ngữ pháp A1–A2. Để ý: **chỉ giống nam đổi ở Akkusativ**.',
        table: {
          head: ['Cách', 'Nam', 'Nữ', 'Trung', 'Số nhiều'],
          rows: [
            ['Nominativ', 'der', 'die', 'das', 'die'],
            ['Akkusativ', 'den', 'die', 'das', 'die'],
            ['Dativ', 'dem', 'der', 'dem', 'den (+n)'],
            ['Genitiv', 'des (+s)', 'der', 'des (+s)', 'der']
          ]
        }
      },
      {
        heading: 'Bảng mạo từ không xác định & sở hữu',
        body: 'Các từ **ein, kein, mein, dein, sein, ihr, unser, euer** đều chia theo cùng một kiểu.',
        table: {
          head: ['Cách', 'Nam', 'Nữ', 'Trung', 'Số nhiều'],
          rows: [
            ['Nominativ', 'ein / mein', 'eine / meine', 'ein / mein', 'meine'],
            ['Akkusativ', 'einen / meinen', 'eine / meine', 'ein / mein', 'meine'],
            ['Dativ', 'einem / meinem', 'einer / meiner', 'einem / meinem', 'meinen (+n)'],
            ['Genitiv', 'eines / meines', 'einer / meiner', 'eines / meines', 'meiner']
          ]
        }
      },
      {
        heading: 'Động từ luôn đi với Dativ',
        body: 'Một nhóm động từ không dùng Akkusativ mà dùng Dativ — phải học thuộc:\n\n**helfen, danken, gefallen, gehören, passen, schmecken, antworten, gratulieren, folgen, glauben (người)**\n\n- Ich helfe **meiner Mutter**. (không phải "meine Mutter")\n- Das Buch gehört **dem Lehrer**.\n- Wie gefällt **dir** Deutschland?'
      },
      {
        heading: 'Đại từ nhân xưng theo cách',
        table: {
          head: ['Nominativ', 'Akkusativ', 'Dativ'],
          rows: [
            ['ich', 'mich', 'mir'],
            ['du', 'dich', 'dir'],
            ['er', 'ihn', 'ihm'],
            ['sie', 'sie', 'ihr'],
            ['es', 'es', 'ihm'],
            ['wir', 'uns', 'uns'],
            ['ihr', 'euch', 'euch'],
            ['sie / Sie', 'sie / Sie', 'ihnen / Ihnen']
          ]
        }
      }
    ],
    exercises: [
      { type: 'fill', q: 'Ich sehe ___ Mann. (der Mann, Akkusativ)', answer: 'den', accept: ['den'], explain: 'Giống nam ở Akkusativ: der → den.' },
      { type: 'fill', q: 'Ich gebe ___ Kind einen Apfel. (das Kind, Dativ)', answer: 'dem', accept: ['dem'], explain: 'Giống trung ở Dativ: das → dem.' },
      { type: 'fill', q: 'Ich helfe ___ Freundin. (meine Freundin)', answer: 'meiner', accept: ['meiner'], explain: 'helfen luôn đi với Dativ; giống nữ: meine → meiner.' },
      { type: 'choice', q: 'Das Buch gehört ___.', options: ['mich', 'mir', 'ich'], answer: 1, explain: 'gehören đi với Dativ → mir.' },
      { type: 'choice', q: 'Kennst du ___? (er)', options: ['ihn', 'ihm', 'er'], answer: 0, explain: 'kennen đi với Akkusativ → ihn.' },
      { type: 'fill', q: 'Das ist das Auto ___ Lehrers. (der Lehrer, Genitiv)', answer: 'des', accept: ['des'], explain: 'Giống nam ở Genitiv: der → des, và danh từ thêm -s.' },
      { type: 'choice', q: 'Câu nào đúng?', options: ['Wie gefällt dich der Film?', 'Wie gefällt dir der Film?', 'Wie gefällt du der Film?'], answer: 1, explain: 'gefallen dùng Dativ cho người: dir.' }
    ]
  });

  /* ------------------------------------------------------------------ 4 */
  D.grammar.push({
    id: 'modalverben',
    title: 'Động từ khuyết thiếu (Modalverben)',
    level: 'A1',
    summary: 'können, müssen, wollen, sollen, dürfen, mögen — và quy tắc đẩy động từ chính về cuối câu.',
    sections: [
      {
        heading: 'Sáu động từ và nghĩa',
        body: '- **können** – có thể, biết làm\n- **müssen** – phải (bắt buộc)\n- **wollen** – muốn (ý chí mạnh)\n- **möchten** – muốn (lịch sự, dạng của mögen)\n- **sollen** – nên, được yêu cầu\n- **dürfen** – được phép\n- **mögen** – thích'
      },
      {
        heading: 'Bảng chia',
        body: 'Lưu ý: **ich** và **er/sie/es** giống nhau và KHÔNG có đuôi.',
        table: {
          head: ['', 'können', 'müssen', 'wollen', 'dürfen', 'sollen', 'möchten'],
          rows: [
            ['ich', 'kann', 'muss', 'will', 'darf', 'soll', 'möchte'],
            ['du', 'kannst', 'musst', 'willst', 'darfst', 'sollst', 'möchtest'],
            ['er/sie/es', 'kann', 'muss', 'will', 'darf', 'soll', 'möchte'],
            ['wir', 'können', 'müssen', 'wollen', 'dürfen', 'sollen', 'möchten'],
            ['ihr', 'könnt', 'müsst', 'wollt', 'dürft', 'sollt', 'möchtet'],
            ['sie/Sie', 'können', 'müssen', 'wollen', 'dürfen', 'sollen', 'möchten']
          ]
        }
      },
      {
        heading: 'Cấu trúc câu: khung động từ (Satzklammer)',
        body: 'Modalverb được chia và đứng ở **vị trí 2**, động từ chính giữ **nguyên thể** và nhảy về **cuối câu**.\n\n- Ich **muss** heute viel **arbeiten**.\n- Wir **können** am Wochenende ins Kino **gehen**.\n- **Darf** ich hier **rauchen**?\n\nNếu nghĩa đã rõ, có thể lược bỏ động từ chính: Ich **kann** Deutsch. / Ich **muss** nach Hause.',
        tip: 'Phủ định: "müssen + nicht" = không cần phải. "dürfen + nicht" = bị cấm. Đừng nhầm hai cái này!'
      }
    ],
    exercises: [
      { type: 'fill', q: 'Ich ___ heute länger arbeiten. (müssen)', answer: 'muss', accept: ['muss', 'muß'], explain: 'Ngôi ich của müssen là "muss", không có đuôi.' },
      { type: 'fill', q: 'Du ___ sehr gut kochen. (können)', answer: 'kannst', accept: ['kannst'], explain: 'Ngôi du: kannst.' },
      { type: 'choice', q: 'Sắp xếp đúng: "Wir / wollen / einen Film / sehen"', options: ['Wir wollen sehen einen Film.', 'Wir wollen einen Film sehen.', 'Wir einen Film sehen wollen.'], answer: 1, explain: 'Modalverb ở vị trí 2, động từ nguyên thể ở cuối câu.' },
      { type: 'choice', q: '"Hier ___ man nicht parken." (bị cấm)', options: ['muss', 'darf', 'möchte'], answer: 1, explain: '"darf nicht" = không được phép, bị cấm.' },
      { type: 'choice', q: '"Du ___ nicht kommen, wenn du keine Zeit hast." (không nhất thiết phải)', options: ['darfst', 'musst', 'willst'], answer: 1, explain: '"musst nicht" = không cần phải.' },
      { type: 'fill', q: 'Ich ___ gern einen Kaffee, bitte. (möchten)', answer: 'möchte', accept: ['möchte', 'moechte'], explain: 'möchten ở ngôi ich: möchte — cách nói lịch sự khi gọi món.' }
    ]
  });

  /* ------------------------------------------------------------------ 5 */
  D.grammar.push({
    id: 'perfekt',
    title: 'Thì quá khứ Perfekt',
    level: 'A1–A2',
    summary: 'haben/sein + Partizip II — thì quá khứ dùng khi nói hằng ngày.',
    sections: [
      {
        heading: 'Công thức',
        body: 'Perfekt = **haben/sein** (chia theo chủ ngữ, vị trí 2) + **Partizip II** (cuối câu).\n\n- Ich **habe** einen Film **gesehen**.\n- Wir **sind** nach Berlin **gefahren**.\n\nTrong văn nói, Perfekt là thì quá khứ mặc định. Präteritum chủ yếu dùng cho **sein, haben, Modalverben** (ich war, ich hatte, ich konnte) và trong văn viết/báo chí.'
      },
      {
        heading: 'Cách tạo Partizip II',
        table: {
          head: ['Loại động từ', 'Công thức', 'Ví dụ'],
          rows: [
            ['Yếu (có quy tắc)', 'ge- + gốc + -t', 'lernen → gelernt'],
            ['Mạnh (bất quy tắc)', 'ge- + gốc đổi + -en', 'sprechen → gesprochen'],
            ['Đuôi -ieren', 'không có ge-, + -t', 'studieren → studiert'],
            ['Tiền tố không tách (be-, ver-, er-, ent-, ge-)', 'không có ge-', 'besuchen → besucht'],
            ['Tiền tố tách được (an-, auf-, ein-, mit-)', 'tiền tố + ge + …', 'aufräumen → aufgeräumt']
          ]
        }
      },
      {
        heading: 'haben hay sein?',
        body: 'Dùng **sein** khi động từ:\n- chỉ **sự di chuyển từ A đến B**: gehen, fahren, fliegen, kommen, laufen, reisen\n- chỉ **sự thay đổi trạng thái**: aufwachen, einschlafen, sterben, werden\n- là **sein** và **bleiben**\n\nTất cả các trường hợp còn lại dùng **haben** — bao gồm mọi động từ có tân ngữ Akkusativ.',
        tip: 'So sánh: "Ich **bin** nach Hause gefahren." (tôi đi về) nhưng "Ich **habe** das Auto gefahren." (tôi lái cái xe — có tân ngữ → haben).'
      }
    ],
    exercises: [
      { type: 'fill', q: 'Ich ___ gestern einen Film gesehen. (haben/sein)', answer: 'habe', accept: ['habe'], explain: 'sehen có tân ngữ Akkusativ → dùng haben.' },
      { type: 'fill', q: 'Wir ___ nach München gefahren. (haben/sein)', answer: 'sind', accept: ['sind'], explain: 'fahren chỉ di chuyển từ A đến B → dùng sein.' },
      { type: 'fill', q: 'Partizip II của "arbeiten" là ___.', answer: 'gearbeitet', accept: ['gearbeitet'], explain: 'Động từ yếu, gốc kết thúc -t nên thêm -et: ge-arbeit-et.' },
      { type: 'fill', q: 'Partizip II của "studieren" là ___.', answer: 'studiert', accept: ['studiert'], explain: 'Động từ đuôi -ieren không có tiền tố ge-.' },
      { type: 'choice', q: 'Partizip II của "besuchen"?', options: ['gebesucht', 'besucht', 'besuchgt'], answer: 1, explain: 'Tiền tố không tách được (be-) nên không thêm ge-.' },
      { type: 'choice', q: 'Câu nào đúng?', options: ['Ich habe gestern nach Hause gegangen.', 'Ich bin gestern nach Hause gegangen.', 'Ich bin gestern nach Hause gehen.'], answer: 1, explain: 'gehen chỉ di chuyển → sein + gegangen.' },
      { type: 'fill', q: 'Er ___ um sieben Uhr aufgewacht. (haben/sein)', answer: 'ist', accept: ['ist'], explain: 'aufwachen là thay đổi trạng thái → sein.' }
    ]
  });

  /* ------------------------------------------------------------------ 6 */
  D.grammar.push({
    id: 'satzbau',
    title: 'Trật tự từ & Liên từ',
    level: 'A1–B1',
    summary: 'Động từ ở vị trí 2, và cách weil / dass / deshalb làm thay đổi cả câu.',
    sections: [
      {
        heading: 'Quy tắc vàng: động từ chia ở vị trí 2',
        body: 'Trong câu kể, động từ được chia **luôn đứng thứ hai** — tính theo thành phần, không phải theo từ.\n\n- **Ich** *gehe* heute ins Kino.\n- **Heute** *gehe* ich ins Kino.\n- **Mit meinem Bruder** *gehe* ich heute ins Kino.\n\nNếu đưa thành phần khác lên đầu, chủ ngữ nhảy ra sau động từ. Đây là lỗi phổ biến nhất của người học.',
        tip: 'Thứ tự bổ ngữ thường là **TeKaMoLo**: Temporal (khi nào) – Kausal (vì sao) – Modal (thế nào) – Lokal (ở đâu).'
      },
      {
        heading: 'Liên từ KHÔNG đổi trật tự (vị trí 0)',
        body: 'Sau các từ này, câu tiếp tục bình thường: chủ ngữ rồi động từ.\n\n**und** (và), **aber** (nhưng), **oder** (hoặc), **denn** (vì), **sondern** (mà là)\n\n- Ich bleibe zu Hause, **denn** *ich bin* müde.'
      },
      {
        heading: 'Liên từ đẩy động từ về CUỐI câu phụ',
        body: 'Sau các từ này, động từ chia nhảy xuống cuối mệnh đề:\n\n**weil** (vì), **dass** (rằng), **wenn** (khi/nếu), **ob** (liệu), **obwohl** (mặc dù), **damit** (để), **als** (khi — quá khứ), **bevor**, **nachdem**, **während**\n\n- Ich bleibe zu Hause, **weil** ich müde **bin**.\n- Ich weiß, **dass** du Deutsch **lernst**.\n- **Wenn** es morgen **regnet**, bleiben wir zu Hause.\n\nCó Modalverb thì Modalverb xuống cuối cùng: …, weil ich arbeiten **muss**.'
      },
      {
        heading: 'Trạng từ nối — động từ đứng NGAY SAU',
        body: 'Các từ này là một thành phần, nên chúng chiếm vị trí 1 và động từ theo sau ở vị trí 2:\n\n**deshalb / deswegen / darum** (vì vậy), **trotzdem** (tuy vậy), **dann** (rồi), **außerdem** (ngoài ra)\n\n- Ich bin müde, **deshalb** *bleibe* ich zu Hause.'
      },
      {
        heading: 'Câu hỏi',
        body: '- Câu hỏi **có từ hỏi**: từ hỏi + động từ + chủ ngữ → **Wann** *kommst* du?\n- Câu hỏi **Có/Không**: động từ lên đầu → *Kommst* du heute?\n\nTừ hỏi hay dùng: wer, was, wann, wo, wohin, woher, wie, warum, welche, wie viel.'
      }
    ],
    exercises: [
      { type: 'choice', q: 'Chọn câu đúng:', options: ['Heute ich gehe ins Kino.', 'Heute gehe ich ins Kino.', 'Heute ins Kino ich gehe.'], answer: 1, explain: '"Heute" ở vị trí 1 nên động từ "gehe" phải ở vị trí 2, chủ ngữ theo sau.' },
      { type: 'choice', q: 'Chọn câu đúng:', options: ['Ich lerne Deutsch, weil ich in Deutschland arbeiten will.', 'Ich lerne Deutsch, weil ich will in Deutschland arbeiten.', 'Ich lerne Deutsch, weil will ich in Deutschland arbeiten.'], answer: 0, explain: 'Sau weil, động từ chia (will) xuống cuối cùng, sau cả nguyên thể.' },
      { type: 'fill', q: 'Điền liên từ: "Ich bin müde, ___ bleibe ich zu Hause." (vì vậy)', answer: 'deshalb', accept: ['deshalb', 'deswegen', 'darum'], explain: 'deshalb chiếm vị trí 1, động từ "bleibe" theo sau ngay.' },
      { type: 'fill', q: 'Điền liên từ: "Ich weiß nicht, ___ er heute kommt." (liệu)', answer: 'ob', accept: ['ob'], explain: '"ob" dùng cho câu hỏi Có/Không gián tiếp và đẩy động từ về cuối.' },
      { type: 'choice', q: 'Sau liên từ nào động từ KHÔNG xuống cuối?', options: ['weil', 'aber', 'obwohl'], answer: 1, explain: 'und, aber, oder, denn, sondern không làm đổi trật tự câu.' },
      { type: 'choice', q: 'Chọn câu đúng:', options: ['Warum du lernst Deutsch?', 'Warum lernst du Deutsch?', 'Warum lernen du Deutsch?'], answer: 1, explain: 'Câu hỏi có từ hỏi: từ hỏi + động từ + chủ ngữ.' }
    ]
  });

  /* ------------------------------------------------------------------ 7 */
  D.grammar.push({
    id: 'praepositionen',
    title: 'Giới từ với Akkusativ & Dativ',
    level: 'A2',
    summary: 'Nhóm luôn Akkusativ, nhóm luôn Dativ, và 9 giới từ "hai mặt".',
    sections: [
      {
        heading: 'Luôn đi với Akkusativ',
        body: '**durch** (qua), **für** (cho), **gegen** (chống/vào khoảng), **ohne** (không có), **um** (quanh/vào lúc), **bis** (đến), **entlang** (dọc theo)\n\n- Das Geschenk ist **für meinen** Bruder.\n- Wir gehen **durch den** Park.\n\nMẹo nhớ: **DOGFUBE**.'
      },
      {
        heading: 'Luôn đi với Dativ',
        body: '**aus** (từ trong), **bei** (ở chỗ), **mit** (với), **nach** (sau/đi đến), **seit** (từ khi), **von** (của/từ), **zu** (đến), **gegenüber** (đối diện)\n\n- Ich fahre **mit dem** Bus.\n- Ich wohne **bei meiner** Tante.\n- **Seit einem** Jahr lerne ich Deutsch.\n\nDạng rút gọn thường dùng: zu dem → **zum**, zu der → **zur**, von dem → **vom**, bei dem → **beim**.'
      },
      {
        heading: 'Wechselpräpositionen — 9 giới từ hai mặt',
        body: 'Các giới từ này dùng **Akkusativ khi có chuyển động về đích** (*wohin?*) và **Dativ khi chỉ vị trí** (*wo?*).\n\n**in, an, auf, über, unter, vor, hinter, neben, zwischen**',
        table: {
          head: ['Giới từ', 'Wohin? + Akkusativ', 'Wo? + Dativ'],
          rows: [
            ['in', 'Ich gehe in die Küche.', 'Ich bin in der Küche.'],
            ['auf', 'Ich lege das Buch auf den Tisch.', 'Das Buch liegt auf dem Tisch.'],
            ['an', 'Ich hänge das Bild an die Wand.', 'Das Bild hängt an der Wand.'],
            ['unter', 'Die Katze läuft unter das Bett.', 'Die Katze schläft unter dem Bett.'],
            ['zwischen', 'Er setzt sich zwischen die Stühle.', 'Er sitzt zwischen den Stühlen.']
          ]
        },
        tip: 'Cặp động từ: legen/liegen, stellen/stehen, setzen/sitzen, hängen. Động từ có tác động (legen, stellen, setzen) → Akkusativ; động từ trạng thái (liegen, stehen, sitzen) → Dativ.'
      },
      {
        heading: 'nach, zu hay in khi nói "đi đến"?',
        body: '- **nach** + tên thành phố/quốc gia không mạo từ: Ich fliege **nach** Vietnam.\n- **zu** + người, cửa hàng, nơi làm việc: Ich gehe **zum** Arzt / **zu** Anna.\n- **in** + Akkusativ khi đi vào bên trong: Ich gehe **ins** Kino / **in die** Stadt.\n- Về nhà: **nach Hause** (đi về) / **zu Hause** (ở nhà).'
      }
    ],
    exercises: [
      { type: 'fill', q: 'Das Geschenk ist für ___ Bruder. (mein)', answer: 'meinen', accept: ['meinen'], explain: 'für luôn đi Akkusativ; giống nam: mein → meinen.' },
      { type: 'fill', q: 'Ich fahre mit ___ Bus. (der Bus)', answer: 'dem', accept: ['dem'], explain: 'mit luôn đi Dativ: der → dem.' },
      { type: 'choice', q: 'Ich lege das Handy auf ___ Tisch.', options: ['dem', 'den', 'der'], answer: 1, explain: 'Có chuyển động về đích (wohin?) → Akkusativ: den Tisch.' },
      { type: 'choice', q: 'Das Handy liegt auf ___ Tisch.', options: ['dem', 'den', 'das'], answer: 0, explain: 'Chỉ vị trí (wo?) → Dativ: dem Tisch.' },
      { type: 'fill', q: 'Ich gehe heute ___ Arzt. (zu + dem, rút gọn)', answer: 'zum', accept: ['zum'], explain: 'zu + dem = zum.' },
      { type: 'choice', q: 'Ich fliege morgen ___ Vietnam.', options: ['zu', 'nach', 'in'], answer: 1, explain: 'Tên quốc gia không mạo từ dùng "nach".' },
      { type: 'fill', q: 'Ich bin müde und gehe jetzt ___ Hause. (đi về nhà)', answer: 'nach', accept: ['nach'], explain: 'Đi về nhà = nach Hause; ở nhà = zu Hause.' }
    ]
  });

  /* ------------------------------------------------------------------ 8 */
  D.grammar.push({
    id: 'adjektive',
    title: 'Đuôi tính từ & So sánh',
    level: 'A2–B1',
    summary: 'Khi nào tính từ cần đuôi, và cách tạo so sánh hơn / so sánh nhất.',
    sections: [
      {
        heading: 'Không đuôi khi đứng sau sein/werden/bleiben',
        body: 'Tính từ làm vị ngữ thì **giữ nguyên dạng**:\n\n- Das Auto ist **neu**.\n- Die Suppe wird **kalt**.\n\nChỉ khi tính từ đứng **trước danh từ** thì mới cần đuôi: das **neue** Auto.'
      },
      {
        heading: 'Sau mạo từ xác định (der/die/das, dieser, jeder)',
        body: 'Chỉ có hai đuôi: **-e** hoặc **-en**. Rất dễ nhớ.',
        table: {
          head: ['Cách', 'Nam', 'Nữ', 'Trung', 'Số nhiều'],
          rows: [
            ['Nominativ', 'der gute Mann', 'die gute Frau', 'das gute Kind', 'die guten Kinder'],
            ['Akkusativ', 'den guten Mann', 'die gute Frau', 'das gute Kind', 'die guten Kinder'],
            ['Dativ', 'dem guten Mann', 'der guten Frau', 'dem guten Kind', 'den guten Kindern']
          ]
        }
      },
      {
        heading: 'Sau ein/kein/mein',
        body: 'Ở ba ô mà mạo từ không cho biết giống (nam Nominativ, trung Nominativ & Akkusativ), tính từ phải "gánh" thông tin đó.',
        table: {
          head: ['Cách', 'Nam', 'Nữ', 'Trung', 'Số nhiều'],
          rows: [
            ['Nominativ', 'ein guter Mann', 'eine gute Frau', 'ein gutes Kind', 'meine guten Kinder'],
            ['Akkusativ', 'einen guten Mann', 'eine gute Frau', 'ein gutes Kind', 'meine guten Kinder'],
            ['Dativ', 'einem guten Mann', 'einer guten Frau', 'einem guten Kind', 'meinen guten Kindern']
          ]
        },
        tip: 'Không có mạo từ (ví dụ: "guter Wein", "kaltes Wasser") thì tính từ lấy đúng đuôi của mạo từ xác định: guter, gute, gutes, gute.'
      },
      {
        heading: 'So sánh hơn và so sánh nhất',
        body: 'Thêm **-er** (so sánh hơn) và **-(e)sten / am …-sten** (so sánh nhất). Tính từ một âm tiết thường biến âm a→ä, o→ö, u→ü.',
        table: {
          head: ['Cơ bản', 'So sánh hơn', 'So sánh nhất'],
          rows: [
            ['schnell', 'schneller', 'am schnellsten'],
            ['alt', 'älter', 'am ältesten'],
            ['groß', 'größer', 'am größten'],
            ['gut', 'besser', 'am besten'],
            ['viel', 'mehr', 'am meisten'],
            ['gern', 'lieber', 'am liebsten'],
            ['hoch', 'höher', 'am höchsten']
          ]
        },
        tip: 'So sánh bằng dùng **so … wie**: Er ist **so groß wie** ich. So sánh hơn dùng **als**: Er ist **größer als** ich.'
      }
    ],
    exercises: [
      { type: 'fill', q: 'Das ist ein ___ Film. (gut)', answer: 'guter', accept: ['guter'], explain: 'Nam, Nominativ, sau "ein" → đuôi -er: ein guter Film.' },
      { type: 'fill', q: 'Ich habe ein ___ Auto gekauft. (neu)', answer: 'neues', accept: ['neues'], explain: 'Trung, Akkusativ, sau "ein" → đuôi -es: ein neues Auto.' },
      { type: 'fill', q: 'Ich wohne in der ___ Stadt. (groß)', answer: 'großen', accept: ['großen', 'grossen'], explain: 'Nữ, Dativ, sau mạo từ xác định → đuôi -en.' },
      { type: 'choice', q: 'Die Suppe ist ___.', options: ['kalte', 'kalt', 'kalter'], answer: 1, explain: 'Sau "sein" tính từ không có đuôi.' },
      { type: 'fill', q: 'Berlin ist ___ als München. (groß — so sánh hơn)', answer: 'größer', accept: ['größer', 'groesser'], explain: 'groß → größer (biến âm o → ö), đi với "als".' },
      { type: 'choice', q: 'Mein Deutsch wird immer ___. (gut)', options: ['guter', 'besser', 'am besten'], answer: 1, explain: 'gut có so sánh hơn bất quy tắc: besser.' },
      { type: 'choice', q: 'Chọn câu đúng:', options: ['Er ist so groß als ich.', 'Er ist so groß wie ich.', 'Er ist größer wie ich.'], answer: 1, explain: 'So sánh bằng: so … wie. So sánh hơn: …-er als.' }
    ]
  });
})();
