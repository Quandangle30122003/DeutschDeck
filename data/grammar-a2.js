/* =========================================================================
   DeutschDeck – Ngữ pháp A2 (theo tiến trình Menschen A2)
   Cấu trúc giống data/grammar-a1.js.
   ========================================================================= */
DD.addGrammar([

{
  id: 'wechselpraep', level: 'A2', lektion: ['A2-2'],
  title: 'Giới từ hai cách (Wechselpräpositionen)',
  summary: 'in, an, auf, über, unter, vor, hinter, neben, zwischen: Wo? → Dativ, Wohin? → Akkusativ.',
  sections: [
    { heading: 'Wo? hay Wohin?',
      body: 'Chín giới từ **in, an, auf, über, unter, vor, hinter, neben, zwischen** đi với hai cách:\n- **Wo?** (ở đâu – vị trí, đứng yên) → **Dativ**: Das Bild hängt **an der** Wand.\n- **Wohin?** (đi đâu – chuyển động tới đích) → **Akkusativ**: Ich hänge das Bild **an die** Wand.',
      table: { head: ['', 'Đực', 'Cái', 'Trung', 'Số nhiều'], rows: [
        ['Wo? (Dativ)', 'in **dem** (im) Schrank', 'in **der** Küche', 'in **dem** (im) Bad', 'in **den** Zimmer**n**'],
        ['Wohin? (Akkusativ)', 'in **den** Schrank', 'in **die** Küche', 'in **das** (ins) Bad', 'in **die** Zimmer'] ] } },
    { heading: 'Các cặp động từ vị trí',
      table: { head: ['Wohin? (hành động, + Akk.)', 'Wo? (trạng thái, + Dat.)'], rows: [
        ['stellen – stellte – hat gestellt (đặt đứng)', 'stehen – stand – hat gestanden'],
        ['legen – legte – hat gelegt (đặt nằm)', 'liegen – lag – hat gelegen'],
        ['hängen – hängte – hat gehängt (treo lên)', 'hängen – hing – hat gehangen'],
        ['setzen – setzte – hat gesetzt (đặt ngồi)', 'sitzen – saß – hat gesessen'] ] },
      tip: 'Động từ hành động đều có quy tắc (-te, ge-…-t); động từ trạng thái đều bất quy tắc. Rút gọn: in das → **ins**, an das → **ans**, in dem → **im**, an dem → **am**.' }
  ],
  exercises: [
    { type: 'choice', q: 'Ich stelle die Vase auf ___ Tisch.', options: ['den', 'dem', 'der'], answer: 0, explain: 'stellen = Wohin? → Akkusativ; der Tisch → den.' },
    { type: 'choice', q: 'Die Vase steht auf ___ Tisch.', options: ['den', 'dem', 'das'], answer: 1, explain: 'stehen = Wo? → Dativ → dem.' },
    { type: 'fill', q: 'Leg das Buch ___ Regal! (in + das)', answer: 'ins', explain: 'Wohin? → in das → ins.' },
    { type: 'choice', q: 'Die Katze ___ unter dem Bett.', options: ['legt', 'liegt', 'stellt'], answer: 1, explain: 'Dativ, trạng thái → liegt.' },
    { type: 'choice', q: 'Wir gehen heute ___ Kino.', options: ['im', 'ins', 'in der'], answer: 1, explain: 'Chuyển động → in das → ins.' },
    { type: 'fill', q: 'Das Bild hängt über ___ Sofa.', answer: 'dem', explain: 'Wo? → Dativ; das Sofa → dem.' }
  ]
},

{
  id: 'wortbildung', level: 'A2', lektion: ['A2-3'],
  title: 'Cấu tạo danh từ: Verb + -er, Verb + -ung',
  summary: 'wandern → der Wanderer, die Wanderung. Đoán nghĩa và giống của từ mới.',
  sections: [
    { heading: 'Gốc động từ + -er → người/vật thực hiện (der)',
      body: 'lehren → der Lehr**er** · spielen → der Spiel**er** · wandern → der Wander**er** · drucken → der Druck**er** (máy in)\n\nGiống cái chỉ người: thêm **-in**: die Spieler**in**, die Lehrer**in**.' },
    { heading: 'Gốc động từ + -ung → hành động/kết quả (die)',
      body: 'wandern → die Wander**ung** · erholen → die Erhol**ung** · wohnen → die Wohn**ung** · übernachten → die Übernacht**ung** · einladen → die Einlad**ung**',
      tip: 'Danh từ đuôi **-ung** luôn là **die**, số nhiều **-ungen**. Danh từ đuôi -er chỉ người luôn là **der**.' },
    { heading: 'Động từ nguyên mẫu làm danh từ (das)',
      body: 'Viết hoa động từ nguyên mẫu → danh từ giống trung: das **Essen**, das **Schwimmen**, das **Lernen**. Beim Wandern … = trong khi đi bộ.' }
  ],
  exercises: [
    { type: 'fill', q: 'malen → der ___ (họa sĩ)', answer: 'Maler', explain: 'Gốc mal- + -er → der Maler.' },
    { type: 'choice', q: 'Giống của "Erholung"?', options: ['der', 'die', 'das'], answer: 1, explain: '-ung → die.' },
    { type: 'fill', q: 'besichtigen → die ___', answer: 'Besichtigung', explain: 'Gốc + -ung.' },
    { type: 'choice', q: 'fahren → der ___ (người lái xe)', options: ['Fahrer', 'Fahrung', 'Fahren'], answer: 0, explain: 'Gốc + -er → der Fahrer.' },
    { type: 'choice', q: '___ macht Spaß. (Việc bơi)', options: ['Der Schwimmer', 'Die Schwimmung', 'Das Schwimmen'], answer: 2, explain: 'Hoạt động → das + động từ nguyên mẫu viết hoa.' }
  ]
},

{
  id: 'adjektiv', level: 'A2', lektion: ['A2-4', 'A2-5', 'A2-9', 'B1-9', 'B1-12'],
  title: 'Đuôi tính từ (Adjektivdeklination)',
  summary: 'Tính từ đứng trước danh từ đổi đuôi theo mạo từ, giống và cách.',
  sections: [
    { heading: 'Nguyên tắc chung',
      body: 'Tính từ đứng **sau** động từ thì không đổi: Der Tisch ist **schön**. Tính từ đứng **trước danh từ** thì có đuôi: der **schöne** Tisch.\n\nNguyên tắc vàng: nếu mạo từ đã thể hiện rõ giống/cách (der, das, dem…) thì tính từ chỉ cần đuôi "yếu" **-e/-en**; nếu không có mạo từ hoặc mạo từ "thiếu" (ein), tính từ phải mang đuôi "mạnh" thay mạo từ.' },
    { heading: '1. Sau mạo từ xác định (der, die, das, dieser …)',
      table: { head: ['', 'Đực', 'Cái', 'Trung', 'Số nhiều'], rows: [
        ['Nom.', 'der alt**e** Dom', 'die schön**e** Stadt', 'das neu**e** Haus', 'die alt**en** Häuser'],
        ['Akk.', 'den alt**en** Dom', 'die schön**e** Stadt', 'das neu**e** Haus', 'die alt**en** Häuser'],
        ['Dat.', 'dem alt**en** Dom', 'der schön**en** Stadt', 'dem neu**en** Haus', 'den alt**en** Häuser**n**'] ] },
      tip: 'Chỉ có 5 ô đuôi **-e** (Nom. số ít + Akk. cái/trung); còn lại đều **-en**.' },
    { heading: '2. Sau mạo từ không xác định (ein, kein, mein …)',
      table: { head: ['', 'Đực', 'Cái', 'Trung', 'Số nhiều (kein/mein)'], rows: [
        ['Nom.', 'ein frisch**er** Salat', 'eine süß**e** Melone', 'ein frisch**es** Brot', 'meine frisch**en** Eier'],
        ['Akk.', 'einen frisch**en** Salat', 'eine süß**e** Melone', 'ein frisch**es** Brot', 'meine frisch**en** Eier'],
        ['Dat.', 'einem frisch**en** Salat', 'einer süß**en** Melone', 'einem frisch**en** Brot', 'meinen frisch**en** Eier**n**'] ] },
      tip: '"ein" không cho biết giống đực hay trung → tính từ "bù": ein alt**er** Mann, ein klein**es** Kind.' },
    { heading: '3. Không có mạo từ (Nullartikel)',
      table: { head: ['', 'Đực', 'Cái', 'Trung', 'Số nhiều'], rows: [
        ['Nom.', 'gut**er** Wein', 'frisch**e** Milch', 'frisch**es** Obst', 'gut**e** Autos'],
        ['Akk.', 'gut**en** Wein', 'frisch**e** Milch', 'frisch**es** Obst', 'gut**e** Autos'],
        ['Dat.', 'mit gut**em** Wein', 'mit frisch**er** Milch', 'mit frisch**em** Obst', 'bei gut**en** Autos'] ] },
      body: 'Tính từ mang đuôi giống mạo từ der/die/das (der → -er, dem → -em…). Thường gặp sau số đếm và trong quảng cáo: Bei **guten** Autos sind wir ganz vorn.',
      tip: 'Ở Genitiv (B1): **-en** sau mạo từ: des neu**en** Mitarbeiters, der alt**en** Stadt.' }
  ],
  exercises: [
    { type: 'fill', q: 'Schau mal, der schön___ Dom!', answer: 'e', explain: 'der + Nom. số ít → -e.' },
    { type: 'fill', q: 'Ich kaufe einen frisch___ Salat.', answer: 'en', explain: 'einen (Akk. đực) → -en.' },
    { type: 'choice', q: 'Das ist ein ___ Haus.', options: ['neue', 'neues', 'neuen'], answer: 1, explain: 'ein + trung Nom. → -es.' },
    { type: 'choice', q: 'Wir wohnen in einer ___ Wohnung.', options: ['kleine', 'kleinen', 'kleiner'], answer: 1, explain: 'Dativ sau einer → -en.' },
    { type: 'fill', q: 'Ich trinke gern kalt___ Milch. (không mạo từ)', answer: 'e', explain: 'die Milch, Akk., không mạo từ → -e.' },
    { type: 'choice', q: 'Mit ___ Kaffee beginnt der Tag gut. (heiß, không mạo từ)', options: ['heißen', 'heißem', 'heißer'], answer: 1, explain: 'Dativ đực không mạo từ → -em (như dem).' },
    { type: 'fill', q: 'Wir besichtigen die alt___ Häuser.', answer: 'en', explain: 'Số nhiều sau die → -en.' }
  ]
},

{
  id: 'konjunktiv2', level: 'A2', lektion: ['A2-7', 'A1-24'],
  title: 'Konjunktiv II: lời khuyên, đề xuất & lịch sự',
  summary: 'könnte, sollte, hätte, wäre, würde – nói lịch sự, đưa lời khuyên, ước muốn.',
  sections: [
    { heading: 'Các dạng hay dùng',
      table: { head: ['Ngôi', 'können', 'sollen', 'haben', 'sein', 'werden'], rows: [
        ['ich', 'könnte', 'sollte', 'hätte', 'wäre', 'würde'], ['du', 'könntest', 'solltest', 'hättest', 'wärst', 'würdest'],
        ['er/sie/es', 'könnte', 'sollte', 'hätte', 'wäre', 'würde'], ['wir', 'könnten', 'sollten', 'hätten', 'wären', 'würden'],
        ['ihr', 'könntet', 'solltet', 'hättet', 'wärt', 'würdet'], ['sie/Sie', 'könnten', 'sollten', 'hätten', 'wären', 'würden'] ] } },
    { heading: 'Cách dùng',
      body: '- **Đề xuất**: Wir **könnten** montags joggen gehen.\n- **Lời khuyên**: Du **solltest** mehr Sport machen.\n- **Lịch sự**: **Könnten** Sie mir helfen? – Ich **hätte** gern einen Tee.\n- **Mong ước**: Ich **wäre** gern am Meer. – Ich **würde** gern mehr reisen.',
      tip: 'Với phần lớn động từ khác, dùng **würde + nguyên mẫu**: Ich würde gern schlafen. Với haben/sein/Modalverben dùng dạng riêng (hätte, wäre, könnte…).' }
  ],
  exercises: [
    { type: 'choice', q: 'Du hast Rückenschmerzen? Du ___ mal Yoga probieren.', options: ['solltest', 'sollst', 'wärst'], answer: 0, explain: 'Lời khuyên → solltest.' },
    { type: 'fill', q: '___ Sie mir bitte helfen? (können – lịch sự)', answer: 'Könnten', explain: 'Konjunktiv II của können: Könnten Sie …?' },
    { type: 'choice', q: 'Ich ___ gern ein Glas Wasser.', options: ['hätte', 'wäre', 'würde'], answer: 0, explain: 'Gọi món lịch sự: Ich hätte gern …' },
    { type: 'fill', q: 'Wenn ich Zeit hätte, ___ ich gern mitkommen. (werden)', answer: 'würde', explain: 'würde + nguyên mẫu.' },
    { type: 'choice', q: 'Wir ___ am Samstag ins Kino gehen. (đề xuất)', options: ['können', 'könnten', 'konnten'], answer: 1, explain: 'Đề xuất nhẹ nhàng → könnten.' }
  ]
},

{
  id: 'nebensatz', level: 'A2', lektion: ['A2-8', 'A2-10', 'A2-12', 'A2-13'],
  title: 'Câu phụ: weil, dass, wenn, als & deshalb',
  summary: 'Trong câu phụ, động từ chia đứng cuối câu.',
  sections: [
    { heading: 'Động từ đứng cuối câu phụ',
      body: 'Sau các liên từ phụ thuộc **weil, dass, wenn, als, ob, obwohl …**, động từ chia đứng **cuối** câu. Câu phụ ngăn cách với câu chính bằng **dấu phẩy**.',
      table: { head: ['Câu chính', 'Liên từ', '…', 'Động từ (cuối)'], rows: [
        ['Ich bleibe zu Hause,', '**weil**', 'ich krank', '**bin**.'],
        ['Ich finde,', '**dass**', 'das Essen sehr gut', '**ist**.'],
        ['Wir essen Salat,', '**wenn**', 'es warm', '**ist**.'] ] },
      tip: 'Động từ tách đứng liền ở cuối: …, weil ich früh **aufstehe**. Có Modalverb: …, weil ich arbeiten **muss**. Có Perfekt: …, weil ich das Buch gelesen **habe**.' },
    { heading: 'Câu phụ đứng trước',
      body: 'Nếu câu phụ đứng trước, nó chiếm **vị trí 1** → động từ câu chính đứng ngay sau dấu phẩy:\n**Wenn** es warm ist, **essen** wir meist Salat.' },
    { heading: 'weil hay deshalb?',
      body: '- **weil** (vì) + câu phụ → động từ cuối: Ich bleibe zu Hause, **weil** ich krank **bin**.\n- **deshalb** (vì vậy) là trạng từ, chiếm vị trí 1 → động từ ngay sau: Ich bin krank, **deshalb bleibe** ich zu Hause.' },
    { heading: 'wenn hay als?',
      body: '- **als**: một lần duy nhất trong **quá khứ**: **Als** ich zehn war, habe ich Englisch gelernt.\n- **wenn**: hiện tại/tương lai, hoặc **lặp lại nhiều lần** trong quá khứ: **Wenn** ich Zeit habe, koche ich. – (Immer) **wenn** ich Oma besuchte, backte sie Kuchen.' }
  ],
  exercises: [
    { type: 'order', q: 'Sắp xếp: "Tôi ở nhà vì tôi bị ốm."', words: ['Ich', 'bleibe', 'zu', 'Hause,', 'weil', 'ich', 'krank', 'bin'], answer: 'Ich bleibe zu Hause, weil ich krank bin', explain: 'weil → động từ (bin) cuối câu.' },
    { type: 'choice', q: 'Ich bin müde, ___ gehe ich ins Bett.', options: ['weil', 'deshalb', 'dass'], answer: 1, explain: 'Động từ ngay sau liên từ → deshalb.' },
    { type: 'choice', q: '___ ich ein Kind war, wohnte ich auf dem Land.', options: ['Wenn', 'Als', 'Dass'], answer: 1, explain: 'Một giai đoạn trong quá khứ → als.' },
    { type: 'order', q: 'Sắp xếp: "Thật tốt là bạn đã đặt bàn."', words: ['Gut,', 'dass', 'du', 'reserviert', 'hast'], answer: 'Gut, dass du reserviert hast', explain: 'dass → trợ động từ hast ở cuối.' },
    { type: 'choice', q: 'Wenn es regnet, ___ wir zu Hause.', options: ['wir bleiben', 'bleiben', 'bleiben wir'], answer: 2, explain: 'Câu phụ đứng trước → động từ câu chính ngay sau dấu phẩy: bleiben wir.' },
    { type: 'fill', q: 'Ich weiß, dass er morgen ___. (kommen)', answer: 'kommt', explain: 'dass → động từ chia ở cuối: kommt.' }
  ]
},

{
  id: 'reflexiv', level: 'A2', lektion: ['A2-11', 'A2-18'],
  title: 'Động từ phản thân (reflexive Verben)',
  summary: 'sich freuen, sich treffen, sich waschen … với đại từ mich, dich, sich …',
  sections: [
    { heading: 'Đại từ phản thân',
      table: { head: ['Ngôi', 'Akkusativ', 'Dativ', 'Ví dụ'], rows: [
        ['ich', 'mich', 'mir', 'Ich freue **mich**.'], ['du', 'dich', 'dir', 'Beeil **dich**!'], ['er/sie/es', 'sich', 'sich', 'Er ärgert **sich**.'],
        ['wir', 'uns', 'uns', 'Wir treffen **uns** um 8.'], ['ihr', 'euch', 'euch', 'Setzt **euch**!'], ['sie/Sie', 'sich', 'sich', 'Setzen Sie **sich**!'] ] },
      body: 'Một số động từ luôn phản thân: sich freuen, sich beeilen, sich erholen, sich verlieben. Một số có thể dùng cả hai: Ich wasche **mich**. – Ich wasche **das Auto**.' },
    { heading: 'Phản thân ở Dativ',
      body: 'Khi câu đã có tân ngữ Akkusativ khác, đại từ phản thân chuyển sang **Dativ**:\nIch wasche **mich**. → Ich wasche **mir** die Hände.\nIch putze **mir** die Zähne. – Zieh **dir** eine Jacke an!',
      tip: 'Trong câu phụ và câu đảo, đại từ phản thân đứng càng gần đầu càng tốt: Morgen treffen **wir uns** im Café. – …, weil **ich mich** so freue.' }
  ],
  exercises: [
    { type: 'fill', q: 'Ich freue ___ auf den Urlaub.', answer: 'mich', explain: 'ich → mich.' },
    { type: 'choice', q: 'Wir treffen ___ um acht vor dem Kino.', options: ['sich', 'uns', 'euch'], answer: 1, explain: 'wir → uns.' },
    { type: 'choice', q: 'Wasch ___ bitte die Hände!', options: ['dich', 'dir', 'sich'], answer: 1, explain: 'Đã có tân ngữ die Hände → Dativ dir.' },
    { type: 'fill', q: 'Setzen Sie ___ bitte!', answer: 'sich', explain: 'Sie → sich.' },
    { type: 'choice', q: 'Er interessiert ___ für Fußball.', options: ['sich', 'ihn', 'ihm'], answer: 0, explain: 'er → sich.' }
  ]
},

{
  id: 'passiv', level: 'A2', lektion: ['A2-14'],
  title: 'Câu bị động thì hiện tại (Passiv Präsens)',
  summary: 'werden + Partizip II: Die Pakete werden gepackt.',
  sections: [
    { heading: 'Cấu trúc',
      body: 'Câu bị động nhấn mạnh **hành động**, không quan trọng ai làm.\n**werden** (chia, vị trí 2) + **Partizip II** (cuối câu).',
      table: { head: ['Chủ động', 'Bị động'], rows: [
        ['Der Postbote **bringt** die Briefe.', 'Die Briefe **werden** (vom Postboten) **gebracht**.'],
        ['Man **packt** die Päckchen.', 'Die Päckchen **werden gepackt**.'] ] } },
    { heading: 'Chia werden',
      table: { head: ['ich', 'du', 'er/sie/es', 'wir', 'ihr', 'sie/Sie'], rows: [['werde', 'wirst', 'wird', 'werden', 'werdet', 'werden']] },
      tip: 'Người thực hiện (nếu cần nói) đi với **von + Dativ**: Das Paket wird **von der** Post zugestellt. Câu với **man** thường chuyển được sang bị động.' }
  ],
  exercises: [
    { type: 'choice', q: 'Die Briefe ___ sortiert.', options: ['wird', 'werden', 'werdet'], answer: 1, explain: 'Chủ ngữ số nhiều (die Briefe) → werden.' },
    { type: 'fill', q: 'Das Paket wird morgen ___. (zustellen)', answer: 'zugestellt', explain: 'Partizip II của zustellen: zugestellt.' },
    { type: 'order', q: 'Sắp xếp: "Bưu kiện được cân."', words: ['Das', 'Paket', 'wird', 'gewogen'], answer: 'Das Paket wird gewogen', explain: 'werden vị trí 2 + Partizip II cuối.' },
    { type: 'choice', q: 'Hier ___ Deutsch gesprochen.', options: ['wird', 'werden', 'ist'], answer: 0, explain: 'Không có chủ ngữ số nhiều → wird.' },
    { type: 'fill', q: 'In Deutschland ___ viel Brot gegessen. (werden)', answer: 'wird', explain: 'viel Brot (số ít) → wird.' }
  ]
},

{
  id: 'objekte', level: 'A2', lektion: ['A2-15'],
  title: 'Động từ với Dativ và Akkusativ – thứ tự tân ngữ',
  summary: 'geben, zeigen, schenken … jemandem (D) etwas (A).',
  sections: [
    { heading: 'Động từ có hai tân ngữ',
      body: 'Nhiều động từ cần **người nhận (Dativ)** và **vật (Akkusativ)**: geben, bringen, schenken, zeigen, erklären, empfehlen, leihen, schicken, kaufen.\n\nIch gebe **dem Kind** (D) **den Ball** (A).' },
    { heading: 'Thứ tự trong câu',
      table: { head: ['Trường hợp', 'Thứ tự', 'Ví dụ'], rows: [
        ['Hai danh từ', '**Dativ trước Akkusativ**', 'Ich zeige **meinem Freund das Video**.'],
        ['Akkusativ là đại từ', '**đại từ Akk. trước**', 'Ich zeige **es meinem Freund**.'],
        ['Hai đại từ', '**Akkusativ trước Dativ**', 'Ich zeige **es ihm**.'],
        ['Dativ là đại từ', 'đại từ trước danh từ', 'Ich zeige **ihm das Video**.'] ] },
      tip: 'Nhớ đơn giản: **đại từ đứng trước danh từ**; hai danh từ thì Dativ trước; hai đại từ thì Akkusativ trước.' }
  ],
  exercises: [
    { type: 'order', q: 'Sắp xếp: "Tôi đưa cho anh ấy cái điều khiển."', words: ['Ich', 'gebe', 'ihm', 'die', 'Fernbedienung'], answer: 'Ich gebe ihm die Fernbedienung', explain: 'Đại từ Dativ (ihm) đứng trước danh từ.' },
    { type: 'choice', q: 'Kannst du mir das Buch leihen? – Ja, ich leihe ___.', options: ['dir es', 'es dir', 'es du'], answer: 1, explain: 'Hai đại từ: Akkusativ (es) trước Dativ (dir).' },
    { type: 'choice', q: 'Ich schenke ___ einen Schal.', options: ['meine Mutter', 'meiner Mutter', 'meinen Mutter'], answer: 1, explain: 'Người nhận → Dativ: meiner Mutter.' },
    { type: 'order', q: 'Sắp xếp: "Tôi cho bạn tôi xem video đó."', words: ['Ich', 'zeige', 'es', 'meinem', 'Freund'], answer: 'Ich zeige es meinem Freund', explain: 'Đại từ Akk. (es) trước danh từ Dativ.' },
    { type: 'fill', q: 'Der Lehrer erklärt ___ (uns/wir) die Grammatik.', answer: 'uns', explain: 'Người nhận Dativ: uns.' }
  ]
},

{
  id: 'indirekt', level: 'A2', lektion: ['A2-16'],
  title: 'Câu hỏi gián tiếp (ob, wie, wann …)',
  summary: 'Darf ich fragen, ob …? – Wissen Sie, wann …? Động từ đứng cuối.',
  sections: [
    { heading: 'Từ câu hỏi trực tiếp sang gián tiếp',
      table: { head: ['Trực tiếp', 'Gián tiếp'], rows: [
        ['**Ist** das Frühstück inklusive?', 'Darf ich fragen, **ob** das Frühstück inklusive **ist**?'],
        ['**Wann öffnet** das Restaurant?', 'Wissen Sie, **wann** das Restaurant **öffnet**?'],
        ['**Wie lange dauert** die Fahrt?', 'Können Sie mir sagen, **wie lange** die Fahrt **dauert**?'] ] },
      body: '- Câu hỏi Ja/Nein → dùng **ob** (liệu … có … không).\n- Câu hỏi W → giữ nguyên **từ để hỏi**.\n- Động từ chia luôn về **cuối câu**.',
      tip: 'Câu hỏi gián tiếp lịch sự hơn câu hỏi trực tiếp – rất hữu ích khi nói chuyện ở khách sạn, cơ quan.' }
  ],
  exercises: [
    { type: 'choice', q: 'Ich möchte wissen, ___ das Zimmer einen Balkon hat.', options: ['dass', 'ob', 'wenn'], answer: 1, explain: 'Câu hỏi Ja/Nein gián tiếp → ob.' },
    { type: 'order', q: 'Sắp xếp: "Ông có biết khi nào tàu đến không?"', words: ['Wissen', 'Sie,', 'wann', 'der', 'Zug', 'ankommt'], answer: 'Wissen Sie, wann der Zug ankommt', explain: 'Động từ (ankommt) cuối câu phụ.' },
    { type: 'fill', q: 'Können Sie mir sagen, wo die Rezeption ___? (sein)', answer: 'ist', explain: 'Động từ cuối câu: ist.' },
    { type: 'choice', q: 'Darf ich fragen, ___ lange das Schwimmbad geöffnet ist?', options: ['wie', 'ob', 'was'], answer: 0, explain: 'Câu hỏi W gốc: Wie lange …? → giữ wie.' },
    { type: 'choice', q: 'Wissen Sie, ob ___?', options: ['ist das Hotel teuer', 'das Hotel teuer ist', 'das Hotel ist teuer'], answer: 1, explain: 'Động từ cuối câu phụ.' }
  ]
},

{
  id: 'lokal', level: 'A2', lektion: ['A2-17', 'A2-19', 'B1-21'],
  title: 'Giới từ chỉ nơi chốn: Wo? Wohin? Woher?',
  summary: 'in/an/auf/zu/bei/nach/aus/von – chọn đúng giới từ cho địa điểm.',
  sections: [
    { heading: 'Bảng tổng hợp',
      table: { head: ['Loại địa điểm', 'Wo? (ở đâu)', 'Wohin? (đi đâu)', 'Woher? (từ đâu)'], rows: [
        ['Nước/thành phố không mạo từ', 'in Berlin', '**nach** Berlin', '**aus** Berlin'],
        ['Nước có mạo từ', 'in der Schweiz', '**in die** Schweiz', '**aus der** Schweiz'],
        ['Tòa nhà, không gian kín', 'im Kino', '**ins** Kino', '**aus dem** Kino'],
        ['Mặt nước, bờ, biên', 'am Meer', '**ans** Meer', '**vom** Meer'],
        ['Mặt phẳng, đảo, sự kiện', 'auf der Insel', '**auf die** Insel', '**von der** Insel'],
        ['Người', '**bei** meinen Eltern', '**zu** meinen Eltern', '**von** meinen Eltern'],
        ['Nhà mình', '**zu Hause**', '**nach Hause**', '**von zu Hause**'] ] },
      tip: '**aus** = từ trong ra (aus dem Haus), **von** = từ một điểm/người (vom Arzt, von der Arbeit).' },
    { heading: 'Giới từ bổ sung (B1)',
      body: '- **gegenüber** (+D): gegenüber vom Hotel\n- **an … vorbei** (+D): am Bahnhof vorbei\n- **durch** (+A): durch den Park\n- **um … herum** (+A): um den See herum\n- **an … entlang** (+A, thường đứng sau): am Fluss entlang / den Fluss entlang\n- **innerhalb / außerhalb** (+G): innerhalb der Stadt, außerhalb der Stadt' }
  ],
  exercises: [
    { type: 'choice', q: 'Im Sommer fahren wir ___ Meer.', options: ['am', 'ans', 'zum'], answer: 1, explain: 'Wohin? + Meer → ans Meer.' },
    { type: 'choice', q: 'Wir fliegen ___ Rumänien.', options: ['in', 'nach', 'zu'], answer: 1, explain: 'Nước không mạo từ → nach.' },
    { type: 'fill', q: 'Ich komme gerade ___ Arzt. (von + dem)', answer: 'vom', explain: 'Từ chỗ người/điểm → von dem → vom.' },
    { type: 'choice', q: 'Sie fliegt ___ Türkei.', options: ['nach der', 'in die', 'zur'], answer: 1, explain: 'Nước có mạo từ (die Türkei) → in die.' },
    { type: 'choice', q: 'Am Wochenende bin ich ___ meiner Oma.', options: ['zu', 'bei', 'nach'], answer: 1, explain: 'Wo? + người → bei.' },
    { type: 'fill', q: 'Nach der Arbeit gehe ich ___ Hause.', answer: 'nach', explain: 'Về nhà → nach Hause.' }
  ]
},

{
  id: 'praep-verben', level: 'A2', lektion: ['A2-18'],
  title: 'Động từ đi với giới từ & worauf/darauf',
  summary: 'sich freuen auf, warten auf, denken an … và cách hỏi/thay thế bằng wo(r)- / da(r)-.',
  sections: [
    { heading: 'Những động từ thường gặp',
      table: { head: ['Động từ + giới từ', 'Cách', 'Ví dụ'], rows: [
        ['sich freuen **auf**', 'Akk.', 'Ich freue mich auf den Urlaub. (mong chờ)'],
        ['sich freuen **über**', 'Akk.', 'Ich freue mich über das Geschenk. (vui vì)'],
        ['warten **auf**', 'Akk.', 'Wir warten auf den Bus.'],
        ['denken **an**', 'Akk.', 'Ich denke oft an dich.'],
        ['sich interessieren **für**', 'Akk.', 'Er interessiert sich für Kunst.'],
        ['sprechen **über / mit**', 'Akk. / Dat.', 'Wir sprechen über das Wetter. – mit dem Chef'],
        ['träumen **von**', 'Dat.', 'Ich träume von einer Reise.'],
        ['Angst haben **vor**', 'Dat.', 'Sie hat Angst vor Hunden.'] ] } },
    { heading: 'Hỏi và thay thế',
      body: '- Với **vật/sự việc**: hỏi bằng **wo(r) + giới từ**, thay bằng **da(r) + giới từ**:\n  **Worauf** freust du dich? – Auf den Urlaub. Ich freue mich schon **darauf**.\n- Với **người**: giới từ + từ để hỏi/đại từ:\n  **Auf wen** wartest du? – Auf meine Freundin. Ich warte **auf sie**.',
      tip: 'Thêm **r** khi giới từ bắt đầu bằng nguyên âm: wo**r**an, da**r**auf, wo**r**über. Còn lại: wofür, dafür, wovon, davon, womit, damit.' }
  ],
  exercises: [
    { type: 'choice', q: 'Ich warte ___ den Bus.', options: ['für', 'auf', 'an'], answer: 1, explain: 'warten auf + Akk.' },
    { type: 'choice', q: '___ interessierst du dich? – Für Musik.', options: ['Wofür', 'Für was', 'Dafür'], answer: 0, explain: 'Hỏi về sự vật: wo + für → Wofür.' },
    { type: 'fill', q: 'Freust du dich auf die Ferien? – Ja, ich freue mich sehr ___.', answer: 'darauf', explain: 'Thay thế auf + vật → darauf.' },
    { type: 'choice', q: 'Ich denke oft ___ meine Kindheit.', options: ['über', 'an', 'von'], answer: 1, explain: 'denken an + Akk.' },
    { type: 'choice', q: 'Auf ___ wartest du? – Auf meinen Bruder.', options: ['was', 'wen', 'wem'], answer: 1, explain: 'Hỏi người với auf + Akk. → auf wen.' },
    { type: 'fill', q: '___ träumst du? – Von einem Haus am Meer. (hỏi vật)', answer: 'Wovon', explain: 'wo + von → Wovon.' }
  ]
},

{
  id: 'praeteritum', level: 'A2', lektion: ['A2-1', 'A2-20', 'A2-24', 'B1-2'],
  title: 'Thì quá khứ Präteritum',
  summary: 'Dạng quá khứ dùng trong văn viết, kể chuyện, và với sein/haben/Modalverben.',
  sections: [
    { heading: 'Khi nào dùng?',
      body: '- **Văn viết**, báo chí, tiểu thuyết, kể chuyện: Er **kam** 2015 nach Deutschland.\n- **Khi nói**: chủ yếu với **sein, haben** và **Modalverben**: Ich **war** müde. Ich **musste** arbeiten.\n- Các động từ khác khi nói thường dùng **Perfekt**.' },
    { heading: 'Động từ có quy tắc: gốc + -te',
      table: { head: ['Ngôi', 'machen', 'arbeiten', 'Modalverb: können'], rows: [
        ['ich', 'mach**te**', 'arbeit**ete**', 'konn**te**'], ['du', 'mach**test**', 'arbeit**etest**', 'konn**test**'],
        ['er/sie/es', 'mach**te**', 'arbeit**ete**', 'konn**te**'], ['wir', 'mach**ten**', 'arbeit**eten**', 'konn**ten**'],
        ['ihr', 'mach**tet**', 'arbeit**etet**', 'konn**tet**'], ['sie/Sie', 'mach**ten**', 'arbeit**eten**', 'konn**ten**'] ] },
      tip: 'Modalverben **mất Umlaut** ở Präteritum: können → konnte, müssen → musste, dürfen → durfte. mögen → mochte.' },
    { heading: 'Động từ bất quy tắc: đổi gốc, không có -te',
      table: { head: ['Nguyên mẫu', 'Präteritum (ich/er)', 'wir/sie'], rows: [
        ['kommen', 'kam', 'kamen'], ['gehen', 'ging', 'gingen'], ['sehen', 'sah', 'sahen'], ['geben', 'gab', 'gaben'],
        ['finden', 'fand', 'fanden'], ['bleiben', 'blieb', 'blieben'], ['fahren', 'fuhr', 'fuhren'], ['schreiben', 'schrieb', 'schrieben'] ] },
      body: 'Ngôi **ich** và **er/sie/es** giống nhau và **không có đuôi**: ich kam, er kam. Các ngôi khác thêm đuôi: du kam**st**, wir kam**en**, ihr kam**t**.' }
  ],
  exercises: [
    { type: 'fill', q: 'Als Kind ___ ich keine Comics lesen. (dürfen)', answer: 'durfte', explain: 'dürfen → durfte (mất Umlaut).' },
    { type: 'choice', q: 'Er ___ 2010 nach Berlin.', options: ['kommte', 'kam', 'kamm'], answer: 1, explain: 'kommen bất quy tắc → kam.' },
    { type: 'fill', q: 'Wir ___ den ganzen Tag. (arbeiten)', answer: 'arbeiteten', explain: 'Gốc -t → arbeit-ete-n.' },
    { type: 'choice', q: 'Es ___ viele Probleme.', options: ['gab', 'gibte', 'gegeben'], answer: 0, explain: 'geben → gab.' },
    { type: 'fill', q: 'Ich ___ jeden Tag Klavier üben. (müssen)', answer: 'musste', explain: 'müssen → musste.' },
    { type: 'choice', q: 'Wie ___ dein Alltag aus?', options: ['sah', 'sehte', 'sieht'], answer: 0, explain: 'aussehen → sah … aus.' }
  ]
},

{
  id: 'demonstrativ', level: 'A2', lektion: ['A2-21'],
  title: 'welch- và dies- · Đại từ chỉ định der/die/das',
  summary: 'Welches Formular? – Dieses hier. – Ja genau, den meine ich.',
  sections: [
    { heading: 'welcher? – dieser',
      body: '**welch-** (cái nào?) và **dies-** (cái này) có đuôi giống hệt mạo từ **der/die/das**.',
      table: { head: ['', 'Đực', 'Cái', 'Trung', 'Số nhiều'], rows: [
        ['Nom.', 'welch**er** / dies**er**', 'welch**e** / dies**e**', 'welch**es** / dies**es**', 'welch**e** / dies**e**'],
        ['Akk.', 'welch**en** / dies**en**', 'welch**e** / dies**e**', 'welch**es** / dies**es**', 'welch**e** / dies**e**'],
        ['Dat.', 'welch**em** / dies**em**', 'welch**er** / dies**er**', 'welch**em** / dies**em**', 'welch**en** / dies**en**'] ] } },
    { heading: 'Đại từ chỉ định der, die, das',
      body: 'Khi nói, người Đức hay dùng **der/die/das** thay cho er/sie/es để nhấn mạnh "chính cái đó":\nWelchen Antrag meinen Sie? – **Den** hier. Ja genau, **den** meine ich.\nKennst du Herrn Weber? – Ja, **der** ist sehr nett.',
      tip: 'Đại từ chỉ định có hình thức giống mạo từ xác định (trừ Dativ số nhiều: **denen**).' }
  ],
  exercises: [
    { type: 'choice', q: '___ Formular brauche ich?', options: ['Welcher', 'Welches', 'Welchen'], answer: 1, explain: 'das Formular → welches.' },
    { type: 'fill', q: 'Ich nehme dies___ Mantel. (der Mantel, Akk.)', answer: 'en', explain: 'Akk. đực → diesen.' },
    { type: 'choice', q: 'Welche Jacke gefällt dir? – ___ hier!', options: ['Der', 'Die', 'Das'], answer: 1, explain: 'die Jacke → die.' },
    { type: 'fill', q: 'Mit welch___ Bus fährst du? (der Bus, Dativ)', answer: 'em', explain: 'mit + Dativ đực → welchem.' },
    { type: 'choice', q: 'Kennst du den Film? – Ja, ___ habe ich schon gesehen.', options: ['der', 'den', 'dem'], answer: 1, explain: 'Tân ngữ Akk. đực → den.' }
  ]
},

{
  id: 'lassen-seit', level: 'A2', lektion: ['A2-22'],
  title: 'Động từ lassen · liên từ bis, seit(dem)',
  summary: 'Ich lasse mein Auto reparieren. – Seit ich in Berlin wohne, …',
  sections: [
    { heading: 'lassen + nguyên mẫu',
      body: '**lassen** = nhờ/để người khác làm gì: Ich **lasse** mein Auto **reparieren**. (tôi mang xe đi sửa – người khác sửa).\nCũng có nghĩa **cho phép**: Meine Eltern **lassen** mich nicht allein reisen.\nHoặc **để lại**: Ich **lasse** das Auto zu Hause.',
      table: { head: ['ich', 'du', 'er/sie/es', 'wir', 'ihr', 'sie/Sie'], rows: [['lasse', 'lässt', 'lässt', 'lassen', 'lasst', 'lassen']] },
      tip: 'Perfekt của lassen + nguyên mẫu dùng **hai nguyên mẫu**: Ich habe das Auto reparieren **lassen**.' },
    { heading: 'seit / seitdem và bis (câu phụ)',
      body: '- **seit(dem)** = từ khi (bắt đầu trong quá khứ, kéo dài đến nay): **Seit** ich meinen Wagen verkauft habe, fahre ich Rad.\n- **bis** = cho đến khi: Warte, **bis** ich komme!\n\nCả hai là liên từ phụ thuộc → động từ cuối câu.' }
  ],
  exercises: [
    { type: 'choice', q: 'Ich ___ meine Haare beim Friseur schneiden.', options: ['lasse', 'lässt', 'lassen'], answer: 0, explain: 'ich lasse.' },
    { type: 'fill', q: 'Er ___ sein Fahrrad reparieren. (lassen)', answer: 'lässt', explain: 'er lässt.' },
    { type: 'choice', q: '___ ich in Hamburg wohne, brauche ich kein Auto.', options: ['Bis', 'Seit', 'Als'], answer: 1, explain: 'Từ khi (vẫn kéo dài) → Seit.' },
    { type: 'choice', q: 'Bitte warte, ___ der Bus kommt.', options: ['bis', 'seit', 'wenn'], answer: 0, explain: 'Cho đến khi → bis.' },
    { type: 'order', q: 'Sắp xếp: "Tôi mang xe đi sửa."', words: ['Ich', 'lasse', 'mein', 'Auto', 'reparieren'], answer: 'Ich lasse mein Auto reparieren', explain: 'lassen vị trí 2, động từ nguyên mẫu cuối.' }
  ]
},

{
  id: 'relativsatz', level: 'A2', lektion: ['A2-23', 'B1-3'],
  title: 'Mệnh đề quan hệ (Relativsätze)',
  summary: 'Der Beruf, der zu mir passt. – Die Stadt, in der ich wohne.',
  sections: [
    { heading: 'Đại từ quan hệ',
      body: 'Mệnh đề quan hệ bổ nghĩa cho một danh từ. Đại từ quan hệ lấy **giống và số** theo danh từ được bổ nghĩa, nhưng **cách** theo chức năng của nó **trong mệnh đề quan hệ**. Động từ đứng **cuối**.',
      table: { head: ['', 'Đực', 'Cái', 'Trung', 'Số nhiều'], rows: [
        ['Nominativ', 'der', 'die', 'das', 'die'], ['Akkusativ', '**den**', 'die', 'das', 'die'],
        ['Dativ', '**dem**', '**der**', '**dem**', '**denen**'] ] } },
    { heading: 'Ví dụ',
      body: '- Nom.: Das ist der Beruf, **der** zu mir passt. (der Beruf passt → chủ ngữ)\n- Akk.: Das ist der Job, **den** ich suche. (ich suche den Job → tân ngữ)\n- Dat.: Das ist der Kollege, **dem** ich geholfen habe. (helfen + Dativ)\n- Số nhiều Dat.: Die Freunde, **denen** ich vertraue, …\n- Với giới từ: Das ist die Stadt, **in der** ich geboren bin. – Der Architekt, **mit dem** ich arbeite, …',
      tip: 'Giới từ luôn đứng **trước** đại từ quan hệ. Với địa điểm có thể dùng **wo**: die Stadt, **wo** ich wohne.' }
  ],
  exercises: [
    { type: 'choice', q: 'Das ist der Mann, ___ neben mir wohnt.', options: ['der', 'den', 'dem'], answer: 0, explain: 'der Mann là chủ ngữ của "wohnt" → der.' },
    { type: 'choice', q: 'Das ist die Wohnung, ___ wir gekauft haben.', options: ['der', 'die', 'den'], answer: 1, explain: 'die Wohnung, tân ngữ Akk. giống cái → die.' },
    { type: 'choice', q: 'Wie heißt der Film, ___ du gestern gesehen hast?', options: ['der', 'den', 'dem'], answer: 1, explain: 'Akk. đực → den.' },
    { type: 'fill', q: 'Das ist die Freundin, mit ___ ich in Urlaub fahre.', answer: 'der', explain: 'mit + Dativ, giống cái → der.' },
    { type: 'fill', q: 'Die Kinder, ___ ich helfe, sind sehr nett. (Dativ số nhiều)', answer: 'denen', explain: 'helfen + Dativ, số nhiều → denen.' },
    { type: 'order', q: 'Sắp xếp: "Đó là nghề phù hợp với tôi."', words: ['Das', 'ist', 'der', 'Beruf,', 'der', 'zu', 'mir', 'passt'], answer: 'Das ist der Beruf, der zu mir passt', explain: 'Động từ (passt) cuối mệnh đề quan hệ.' }
  ]
}

]);
