/* =========================================================================
   DeutschDeck – Bài kiểm tra cuối chặng A1 (2 đề)
   Cấu trúc một câu hỏi:
     t   loại: 'mc' trắc nghiệm · 'fill' điền một từ · 'tf' Richtig/Falsch
     q   đề bài (___ là chỗ trống; gợi ý trong ngoặc)
     a   đáp án đúng (mc/fill: chữ; tf: true = Richtig, false = Falsch)
     o   các phương án SAI (chỉ mc) – app tự xáo thứ tự mỗi lần làm
     alt cách viết khác vẫn được chấp nhận (chỉ fill)
     x   giải thích (tiếng Việt)
     ref id bài ngữ pháp để ôn lại (nếu có)
   ========================================================================= */

DD.addExam({
  id: 'a1-1', level: 'A1', no: 1, minutes: 30,
  title: 'Kiểm tra cuối chặng A1 · Đề 1',
  desc: 'Gia đình, mua sắm, ăn uống, nhà ở, giờ giấc · bài đọc: một e-mail',
  sections: [
    {
      id: 'wort', title: 'Từ vựng', note: 'Chọn từ hoặc câu trả lời phù hợp.',
      items: [
        { t: 'mc', q: 'Ich habe Durst. Ich möchte ein Glas ___ trinken.', a: 'Wasser', o: ['Brot', 'Käse', 'Salat'],
          x: 'Durst = khát → uống một cốc nước (ein Glas Wasser). Brot, Käse, Salat là đồ ăn, không dùng với trinken.' },
        { t: 'mc', q: 'Mein Vater hat einen Bruder. Das ist mein ___.', a: 'Onkel', o: ['Opa', 'Sohn', 'Enkel'],
          x: 'Anh/em trai của bố là der Onkel (chú/bác). Opa = ông, Sohn = con trai, Enkel = cháu (của ông bà).' },
        { t: 'mc', q: 'Der Kaffee ist nicht kalt, er ist ___.', a: 'heiß', o: ['billig', 'langsam', 'müde'],
          x: 'Trái nghĩa với kalt (lạnh) là heiß (nóng). billig = rẻ, langsam = chậm, müde = mệt.' },
        { t: 'mc', q: 'Brot und Brötchen kauft man in der ___.', a: 'Bäckerei', o: ['Apotheke', 'Post', 'Bank'],
          x: 'die Bäckerei = tiệm bánh mì. Apotheke = hiệu thuốc, Post = bưu điện, Bank = ngân hàng.' },
        { t: 'mc', q: 'Ich bin krank. Ich gehe zum ___.', a: 'Arzt', o: ['Friseur', 'Bahnhof', 'Kiosk'],
          x: 'Bị ốm thì đi khám bác sĩ: zum Arzt gehen. Friseur = thợ cắt tóc, Bahnhof = nhà ga, Kiosk = quầy báo.' },
        { t: 'mc', q: 'Nach Montag kommt ___.', a: 'Dienstag', o: ['Mittwoch', 'Sonntag', 'Freitag'],
          x: 'Montag (thứ Hai) → Dienstag (thứ Ba) → Mittwoch (thứ Tư) …' },
        { t: 'mc', q: 'Der Monat nach April ist der ___.', a: 'Mai', o: ['März', 'Juni', 'Juli'],
          x: 'März (tháng 3) → April (tháng 4) → Mai (tháng 5) → Juni (tháng 6).' },
        { t: 'mc', q: '„Wie viel kostet das?“ – „___“', a: 'Zwei Euro fünfzig.', o: ['Um zwei Uhr.', 'Zwei Kilometer.', 'Seit zwei Jahren.'],
          x: 'Wie viel kostet …? là hỏi giá → trả lời bằng số tiền: 2,50 €.' },
        { t: 'mc', q: 'Das Gegenteil von „groß“ ist ___.', a: 'klein', o: ['alt', 'teuer', 'hell'],
          x: 'groß (to, lớn) ↔ klein (nhỏ). alt = cũ/già, teuer = đắt, hell = sáng.' },
        { t: 'mc', q: 'Ich höre mit den ___.', a: 'Ohren', o: ['Augen', 'Händen', 'Füßen'],
          x: 'Nghe (hören) bằng tai: das Ohr → die Ohren. Augen = mắt, Hände = tay, Füße = chân.' },
        { t: 'mc', q: '„Entschuldigung, wo ist hier ein Supermarkt?“ – „___“', a: 'Gehen Sie geradeaus und dann links.',
          o: ['Ich bin dreißig Jahre alt.', 'Danke, sehr gut.', 'Er kostet drei Euro.'],
          x: 'Câu hỏi đường (Wo ist …?) → trả lời bằng chỉ dẫn: đi thẳng rồi rẽ trái.' },
        { t: 'mc', q: 'Ich koche das Essen auf dem ___.', a: 'Herd', o: ['Bett', 'Sofa', 'Schrank'],
          x: 'der Herd = bếp nấu. Bett = giường, Sofa = ghế sofa, Schrank = tủ.' }
      ]
    },
    {
      id: 'gram', title: 'Ngữ pháp', note: 'Chọn đáp án đúng hoặc điền một từ vào chỗ trống (gợi ý trong ngoặc).',
      items: [
        { t: 'mc', q: '___ du aus Spanien?', a: 'Kommst', o: ['Kommt', 'Komme', 'Kommen'],
          x: 'Chủ ngữ du → động từ thêm đuôi -st: du kommst.', ref: 'praesens' },
        { t: 'fill', q: 'Wir ___ in Hamburg. (wohnen)', a: 'wohnen',
          x: 'Chủ ngữ wir → đuôi -en, giống nguyên mẫu: wir wohnen.', ref: 'praesens' },
        { t: 'fill', q: 'Er ___ sehr gut Englisch. (sprechen)', a: 'spricht',
          x: 'sprechen đổi e → i với du và er/sie/es: du sprichst, er spricht.', ref: 'praesens' },
        { t: 'mc', q: '___ wohnst du? – In Köln.', a: 'Wo', o: ['Wer', 'Was', 'Wann'],
          x: 'Câu trả lời là nơi chốn (In Köln) → hỏi bằng Wo? (ở đâu).', ref: 'fragen' },
        { t: 'mc', q: 'Ich habe ___ Bruder und eine Schwester.', a: 'einen', o: ['ein', 'eine', 'einem'],
          x: 'haben đi với Akkusativ; der Bruder là giống đực → einen Bruder.', ref: 'akkusativ' },
        { t: 'mc', q: 'Hast du ein Auto? – Nein, ich habe ___ Auto.', a: 'kein', o: ['keine', 'keinen', 'nicht'],
          x: 'Phủ định danh từ đi với ein dùng kein; das Auto (giống trung), Akkusativ → kein Auto.', ref: 'artikel' },
        { t: 'mc', q: 'Das ist Anna. ___ Mann heißt Peter.', a: 'Ihr', o: ['Sein', 'Ihre', 'Seine'],
          x: 'Chồng của Anna (người nữ) → ihr-; der Mann giống đực, Nominativ → Ihr Mann.', ref: 'possessiv' },
        { t: 'mc', q: 'Ich ___ heute nicht kommen. Ich bin krank.', a: 'kann', o: ['kannst', 'können', 'könnt'],
          x: 'können chia với ich: ich kann (Modalverb không có đuôi ở ngôi ich).', ref: 'modalverben' },
        { t: 'fill', q: 'Der Film fängt um 20 Uhr ___. (anfangen)', a: 'an',
          x: 'anfangen là động từ tách: phần chia (fängt) ở vị trí 2, tiền tố an đứng cuối câu.', ref: 'trennbar' },
        { t: 'mc', q: 'Ich stehe jeden Tag um 7 Uhr ___.', a: 'auf', o: ['ab', 'ein', 'mit'],
          x: 'aufstehen (thức dậy) → ich stehe … auf.', ref: 'trennbar' },
        { t: 'mc', q: 'Wir treffen uns ___ Montag ___ 10 Uhr.', a: 'am … um', o: ['im … um', 'um … am', 'am … im'],
          x: 'am + ngày trong tuần (am Montag), um + giờ (um 10 Uhr).', ref: 'zeit' },
        { t: 'mc', q: 'Gestern ___ ich Pizza gegessen.', a: 'habe', o: ['bin', 'hat', 'war'],
          x: 'Perfekt của essen dùng haben: ich habe … gegessen.', ref: 'perfekt' },
        { t: 'mc', q: 'Am Wochenende ___ wir nach München gefahren.', a: 'sind', o: ['haben', 'waren', 'hatten'],
          x: 'fahren (di chuyển từ nơi này đến nơi khác) → Perfekt với sein: wir sind … gefahren.', ref: 'perfekt' },
        { t: 'fill', q: 'Ich habe gestern einen Brief ___. (schreiben)', a: 'geschrieben',
          x: 'schreiben là động từ bất quy tắc: Partizip II là geschrieben.', ref: 'perfekt' },
        { t: 'mc', q: 'Ich fahre jeden Tag mit ___ Bus zur Arbeit.', a: 'dem', o: ['den', 'der', 'das'],
          x: 'mit luôn đi với Dativ; der Bus → mit dem Bus.', ref: 'dativ' },
        { t: 'mc', q: 'Gestern ___ ich keine Zeit.', a: 'hatte', o: ['habe', 'war', 'hat'],
          x: 'Gestern → quá khứ; haben ở Präteritum: ich hatte.', ref: 'praet-sein-haben' },
        { t: 'mc', q: '___ bitte langsam, Peter!', a: 'Sprich', o: ['Sprichst', 'Sprechen', 'Spricht'],
          x: 'Mệnh lệnh với du (nói với Peter): lấy dạng du sprichst, bỏ du và đuôi -st → Sprich!', ref: 'imperativ' },
        { t: 'mc', q: 'Ein Auto ist ___ als ein Fahrrad.', a: 'schneller', o: ['schnell', 'am schnellsten', 'schnellste'],
          x: 'So sánh hơn: tính từ + -er … als → schneller als (nhanh hơn).', ref: 'komparativ' }
      ]
    },
    {
      id: 'lesen', title: 'Đọc hiểu', note: 'Đọc e-mail rồi trả lời câu hỏi.',
      text: {
        kind: 'E-Mail', title: 'Betreff: Endlich in Leipzig!',
        p: [
          'Liebe Sofia,',
          'wie geht es dir? Ich wohne jetzt seit zwei Wochen in Leipzig. Meine Wohnung ist klein, aber sehr schön: Sie hat zwei Zimmer, eine Küche und einen Balkon. Die Miete ist nicht so teuer, nur 480 Euro im Monat.',
          'Ich arbeite in einem Hotel im Zentrum. Ich fahre jeden Morgen mit der Straßenbahn zur Arbeit, das dauert nur zehn Minuten. Meine Kollegen sind sehr nett. Leider muss ich am Samstag oft arbeiten, aber am Sonntag und am Montag habe ich frei.',
          'Hast du am Sonntag, dem 14. Mai, Zeit? Dann kannst du mich besuchen! Wir können zusammen frühstücken und dann in den Park gehen. Am Abend koche ich etwas – vielleicht Spaghetti mit Gemüse? Ich weiß ja, du isst kein Fleisch.',
          'Schreib mir bald!',
          'Liebe Grüße',
          'Lena'
        ]
      },
      items: [
        { t: 'tf', q: 'Lena wohnt schon lange in Leipzig.', a: false,
          x: 'Falsch: „Ich wohne jetzt seit zwei Wochen in Leipzig.“ – mới hai tuần.' },
        { t: 'mc', q: 'Wie ist Lenas Wohnung?', a: 'Klein und schön.', o: ['Groß und teuer.', 'Klein und dunkel.', 'Groß und billig.'],
          x: '„Meine Wohnung ist klein, aber sehr schön.“' },
        { t: 'tf', q: 'Die Wohnung hat einen Balkon.', a: true,
          x: 'Richtig: „Sie hat zwei Zimmer, eine Küche und einen Balkon.“' },
        { t: 'mc', q: 'Wie fährt Lena zur Arbeit?', a: 'Mit der Straßenbahn.', o: ['Mit dem Bus.', 'Mit dem Fahrrad.', 'Mit dem Auto.'],
          x: '„Ich fahre jeden Morgen mit der Straßenbahn zur Arbeit.“' },
        { t: 'tf', q: 'Lena arbeitet nie am Wochenende.', a: false,
          x: 'Falsch: „Leider muss ich am Samstag oft arbeiten.“' },
        { t: 'mc', q: 'Wann hat Lena frei?', a: 'Am Sonntag und am Montag.', o: ['Am Samstag und am Sonntag.', 'Nur am Montag.', 'Am Freitag und am Samstag.'],
          x: '„… aber am Sonntag und am Montag habe ich frei.“' },
        { t: 'mc', q: 'Was möchte Lena am Sonntag mit Sofia machen?', a: 'Frühstücken und in den Park gehen.',
          o: ['Ins Kino gehen.', 'Zusammen im Hotel arbeiten.', 'Kleidung einkaufen.'],
          x: '„Wir können zusammen frühstücken und dann in den Park gehen.“' },
        { t: 'tf', q: 'Sofia isst gern Fleisch.', a: false,
          x: 'Falsch: „Ich weiß ja, du isst kein Fleisch.“ – Sofia không ăn thịt.' }
      ]
    }
  ]
});

DD.addExam({
  id: 'a1-2', level: 'A1', no: 2, minutes: 30,
  title: 'Kiểm tra cuối chặng A1 · Đề 2',
  desc: 'Sở thích, nghề nghiệp, thời tiết, sức khỏe, đi lại · bài đọc: một ngày làm việc',
  sections: [
    {
      id: 'wort', title: 'Từ vựng', note: 'Chọn từ hoặc câu trả lời phù hợp.',
      items: [
        { t: 'mc', q: 'Ich spiele gern Fußball. Fußball ist mein ___.', a: 'Hobby', o: ['Beruf', 'Name', 'Land'],
          x: 'Việc mình thích làm lúc rảnh là das Hobby (sở thích). Beruf = nghề nghiệp.' },
        { t: 'mc', q: 'Frau Weber unterrichtet Deutsch an einer Schule. Sie ist ___.', a: 'Lehrerin', o: ['Ärztin', 'Kellnerin', 'Verkäuferin'],
          x: 'unterrichten an einer Schule = dạy ở trường → die Lehrerin (cô giáo).' },
        { t: 'mc', q: 'Es regnet. Nimm bitte einen ___ mit!', a: 'Regenschirm', o: ['Badeanzug', 'Ball', 'Teller'],
          x: 'Trời mưa (es regnet) → mang ô: der Regenschirm.' },
        { t: 'mc', q: 'Im Winter ist es kalt und es liegt oft ___.', a: 'Schnee', o: ['Sonne', 'Wind', 'Gewitter'],
          x: 'Es liegt Schnee = có tuyết phủ. Chỉ Schnee (tuyết) đi được với liegen trong câu này.' },
        { t: 'mc', q: 'Ich brauche eine neue Hose. Ich gehe ins ___.', a: 'Kaufhaus', o: ['Kino', 'Krankenhaus', 'Museum'],
          x: 'Mua quần áo ở das Kaufhaus (trung tâm thương mại). Krankenhaus = bệnh viện.' },
        { t: 'mc', q: '„Wie spät ist es?“ – „___“', a: 'Es ist halb drei.', o: ['Es ist warm.', 'Ich bin 25.', 'Es ist Dienstag.'],
          x: 'Wie spät ist es? = Mấy giờ rồi? → halb drei = 2 giờ 30.' },
        { t: 'mc', q: 'Eine Stunde hat 60 ___.', a: 'Minuten', o: ['Sekunden', 'Tage', 'Wochen'],
          x: '1 giờ (Stunde) = 60 phút (Minuten).' },
        { t: 'mc', q: 'Am Bahnhof: „Eine ___ nach Hamburg, bitte.“', a: 'Fahrkarte', o: ['Briefmarke', 'Speisekarte', 'Postkarte'],
          x: 'Ở nhà ga mua vé tàu: die Fahrkarte. Briefmarke = tem, Speisekarte = thực đơn.' },
        { t: 'mc', q: 'Mein Kopf tut weh. Ich habe ___.', a: 'Kopfschmerzen', o: ['Bauchschmerzen', 'Hunger', 'Durst'],
          x: 'Kopf (đầu) đau → Kopfschmerzen. Bauchschmerzen = đau bụng.' },
        { t: 'mc', q: '„Vielen Dank!“ – „___“', a: 'Bitte schön!', o: ['Entschuldigung!', 'Guten Appetit!', 'Gute Besserung!'],
          x: 'Đáp lại lời cảm ơn: Bitte (schön)! / Gern geschehen! Gute Besserung = chúc mau khỏe.' },
        { t: 'mc', q: 'Der Zug kommt nicht pünktlich. Er hat 20 Minuten ___.', a: 'Verspätung', o: ['Zeit', 'Glück', 'Hunger'],
          x: 'Verspätung haben = bị trễ. Tàu không đúng giờ → trễ 20 phút.' },
        { t: 'mc', q: 'Morgens trinke ich eine Tasse ___.', a: 'Kaffee', o: ['Butter', 'Reis', 'Käse'],
          x: 'eine Tasse Kaffee = một tách cà phê; các từ còn lại không uống được.' }
      ]
    },
    {
      id: 'gram', title: 'Ngữ pháp', note: 'Chọn đáp án đúng hoặc điền một từ vào chỗ trống (gợi ý trong ngoặc).',
      items: [
        { t: 'fill', q: 'Was ___ du gern? (lesen)', a: 'liest',
          x: 'lesen đổi e → ie với du và er/sie/es. Gốc lies- đã kết thúc bằng s nên du chỉ thêm -t: du liest.', ref: 'praesens' },
        { t: 'fill', q: 'Ihr ___ sehr nett. (sein)', a: 'seid',
          x: 'sein là động từ bất quy tắc: ihr seid (đừng nhầm với seit = từ khi).', ref: 'praesens' },
        { t: 'mc', q: '___ kommt Herr Rossi? – Aus Italien.', a: 'Woher', o: ['Wohin', 'Wo', 'Wie'],
          x: 'Câu trả lời „Aus …“ (từ đâu đến) → hỏi bằng Woher?', ref: 'fragen' },
        { t: 'mc', q: 'Ich trinke gern Tee, aber noch ___ trinke ich Kaffee.', a: 'lieber', o: ['gern', 'am liebsten', 'mehr gern'],
          x: 'gern → lieber (thích hơn) → am liebsten (thích nhất). noch lieber = còn thích hơn nữa.', ref: 'komparativ' },
        { t: 'mc', q: 'Ich trinke ___ Kaffee, ich trinke Tee.', a: 'keinen', o: ['kein', 'keine', 'keiner'],
          x: 'der Kaffee (giống đực) làm tân ngữ Akkusativ → keinen Kaffee.', ref: 'artikel' },
        { t: 'mc', q: 'Ich suche ___ Schlüssel. Hast du ihn gesehen?', a: 'meinen', o: ['mein', 'meine', 'meiner'],
          x: 'der Schlüssel (giống đực) là tân ngữ của suchen → Akkusativ: meinen Schlüssel.', ref: 'possessiv' },
        { t: 'mc', q: 'Kinder, ihr ___ jetzt ins Bett gehen!', a: 'müsst', o: ['müssen', 'muss', 'musst'],
          x: 'müssen chia với ihr: ihr müsst.', ref: 'modalverben' },
        { t: 'mc', q: 'Ich ___ einen Kaffee, bitte.', a: 'möchte', o: ['möchtest', 'möchten', 'möchtet'],
          x: 'möchten chia với ich: ich möchte.', ref: 'modalverben' },
        { t: 'mc', q: 'Welcher Satz ist richtig?', a: 'Ich will heute ins Kino gehen.',
          o: ['Ich will gehen heute ins Kino.', 'Ich heute will ins Kino gehen.', 'Ich gehen will heute ins Kino.'],
          x: 'Câu có Modalverb: Modalverb (will) ở vị trí 2, động từ nguyên mẫu (gehen) ở cuối câu.', ref: 'modalverben' },
        { t: 'mc', q: 'Der Zug kommt um 9 Uhr in Berlin ___.', a: 'an', o: ['auf', 'aus', 'mit'],
          x: 'ankommen (đến nơi) là động từ tách → Der Zug kommt … an.', ref: 'trennbar' },
        { t: 'fill', q: 'Wir haben am Samstag Fußball ___. (spielen)', a: 'gespielt',
          x: 'spielen là động từ có quy tắc: ge- + spiel + -t → gespielt.', ref: 'perfekt' },
        { t: 'mc', q: 'Wann ___ du gestern nach Hause gekommen?', a: 'bist', o: ['hast', 'warst', 'hattest'],
          x: 'kommen (di chuyển) → Perfekt với sein: du bist … gekommen.', ref: 'perfekt' },
        { t: 'fill', q: 'Ich bin heute um 6 Uhr ___. (aufstehen)', a: 'aufgestanden',
          x: 'Động từ tách: -ge- chen giữa tiền tố và gốc → auf-ge-standen. aufstehen dùng sein.', ref: 'perfekt' },
        { t: 'mc', q: 'Es ist 8:45 Uhr. Es ist ___ neun.', a: 'Viertel vor', o: ['Viertel nach', 'halb', 'zehn nach'],
          x: '8:45 = còn 15 phút nữa là 9 giờ → Viertel vor neun. (halb neun = 8:30)', ref: 'zeit' },
        { t: 'mc', q: 'Ich schenke ___ Mutter Blumen.', a: 'meiner', o: ['meine', 'meinen', 'mein'],
          x: 'Người nhận (tặng cho ai) ở Dativ; die Mutter giống cái → meiner Mutter.', ref: 'dativ' },
        { t: 'mc', q: 'Wie gefällt ___ die Stadt? – Sehr gut!', a: 'dir', o: ['dich', 'du', 'dein'],
          x: 'gefallen đi với Dativ: Wie gefällt dir …?', ref: 'dativ' },
        { t: 'mc', q: 'Letztes Jahr ___ wir in Spanien.', a: 'waren', o: ['sind', 'hatten', 'haben'],
          x: 'Letztes Jahr → quá khứ; sein ở Präteritum với wir: wir waren.', ref: 'praet-sein-haben' },
        { t: 'mc', q: '___ Sie bitte langsamer, Frau Müller!', a: 'Sprechen', o: ['Sprecht', 'Sprich', 'Spricht'],
          x: 'Mệnh lệnh lịch sự với Sie: động từ nguyên mẫu + Sie → Sprechen Sie …!', ref: 'imperativ' }
      ]
    },
    {
      id: 'lesen', title: 'Đọc hiểu', note: 'Đọc bài viết rồi trả lời câu hỏi.',
      text: {
        kind: 'Blog', title: 'Mein Arbeitstag – Mehmet, 34, Koch',
        p: [
          'Ich heiße Mehmet Demir und komme aus der Türkei. Seit sechs Jahren lebe ich in Frankfurt. Ich bin Koch in einem italienischen Restaurant.',
          'Mein Arbeitstag beginnt spät: Ich stehe um neun Uhr auf, frühstücke in Ruhe und lese die Zeitung. Um elf Uhr fahre ich mit dem Fahrrad zum Restaurant. Zuerst kaufe ich auf dem Markt Gemüse und Obst. Mittags kochen wir für viele Gäste, das ist sehr stressig. Am Nachmittag habe ich zwei Stunden Pause. Dann gehe ich oft im Park spazieren oder ich telefoniere mit meiner Familie in Izmir.',
          'Am Abend ist das Restaurant immer voll. Ich koche Pizza, Pasta und Fisch. Um elf Uhr nachts bin ich fertig und sehr müde. Mein Beruf ist anstrengend, aber ich liebe ihn!',
          'Am Dienstag ist das Restaurant geschlossen. Dann spiele ich mit Freunden Fußball.'
        ]
      },
      items: [
        { t: 'tf', q: 'Mehmet wohnt seit sechs Jahren in Frankfurt.', a: true,
          x: 'Richtig: „Seit sechs Jahren lebe ich in Frankfurt.“' },
        { t: 'mc', q: 'Wo arbeitet Mehmet?', a: 'In einem italienischen Restaurant.', o: ['In einem türkischen Restaurant.', 'In einem Hotel.', 'Auf dem Markt.'],
          x: '„Ich bin Koch in einem italienischen Restaurant.“' },
        { t: 'tf', q: 'Mehmet steht sehr früh auf.', a: false,
          x: 'Falsch: „Mein Arbeitstag beginnt spät: Ich stehe um neun Uhr auf.“' },
        { t: 'mc', q: 'Was macht Mehmet am Morgen?', a: 'Er frühstückt und liest die Zeitung.',
          o: ['Er spielt Fußball.', 'Er kocht für viele Gäste.', 'Er telefoniert mit seiner Familie.'],
          x: '„… frühstücke in Ruhe und lese die Zeitung.“ Mehmet gọi điện cho gia đình vào giờ nghỉ buổi chiều, không phải buổi sáng.' },
        { t: 'mc', q: 'Wie kommt Mehmet zum Restaurant?', a: 'Mit dem Fahrrad.', o: ['Mit dem Auto.', 'Mit der U-Bahn.', 'Zu Fuß.'],
          x: '„Um elf Uhr fahre ich mit dem Fahrrad zum Restaurant.“' },
        { t: 'tf', q: 'Mittags gibt es im Restaurant viel Arbeit.', a: true,
          x: 'Richtig: „Mittags kochen wir für viele Gäste, das ist sehr stressig.“' },
        { t: 'mc', q: 'Was macht Mehmet oft in der Pause?', a: 'Er geht spazieren oder telefoniert mit seiner Familie.',
          o: ['Er schläft zu Hause.', 'Er kauft Gemüse und Obst.', 'Er fährt nach Izmir.'],
          x: '„Dann gehe ich oft im Park spazieren oder ich telefoniere mit meiner Familie in Izmir.“ Mehmet mua rau quả trước giờ làm, không phải trong giờ nghỉ.' },
        { t: 'tf', q: 'Am Dienstag arbeitet Mehmet im Restaurant.', a: false,
          x: 'Falsch: „Am Dienstag ist das Restaurant geschlossen. Dann spiele ich mit Freunden Fußball.“' }
      ]
    }
  ]
});
