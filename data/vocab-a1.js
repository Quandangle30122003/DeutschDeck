/* =======================================================================
   DeutschDeck – Dữ liệu từ vựng trình độ A1
   -----------------------------------------------------------------------
   Mỗi thẻ (card) có các trường:
     de        : từ tiếng Đức (danh từ thì viết kèm mạo từ: der/die/das)
     vi        : nghĩa tiếng Việt (nhiều nghĩa thì cách nhau bằng dấu phẩy)
     plural    : dạng số nhiều (chỉ dùng cho danh từ)
     type      : noun | verb | adj | adv | phrase
     forms     : các dạng chia (dùng cho động từ bất quy tắc)
     example   : câu ví dụ tiếng Đức
     exampleVi : dịch câu ví dụ
   Chỉ cần thêm object mới vào mảng cards là web tự nhận.
   ======================================================================= */
(function () {
  var D = (window.GermanData = window.GermanData || { decks: [], grammar: [] });

  D.decks.push({
    id: 'a1-vorstellung',
    title: 'Chào hỏi & Giới thiệu bản thân',
    level: 'A1',
    topic: 'Giao tiếp',
    description: 'Những từ đầu tiên để nói tên, tuổi, quê quán và chào hỏi lịch sự.',
    cards: [
      { de: 'der Name', vi: 'tên', plural: 'die Namen', type: 'noun', example: 'Mein Name ist Anna.', exampleVi: 'Tên tôi là Anna.' },
      { de: 'der Vorname', vi: 'tên (gọi)', plural: 'die Vornamen', type: 'noun', example: 'Mein Vorname ist Quan.', exampleVi: 'Tên của tôi là Quân.' },
      { de: 'der Nachname', vi: 'họ', plural: 'die Nachnamen', type: 'noun', example: 'Wie ist Ihr Nachname?', exampleVi: 'Họ của ông/bà là gì?' },
      { de: 'die Adresse', vi: 'địa chỉ', plural: 'die Adressen', type: 'noun', example: 'Meine Adresse ist Hauptstraße 5.', exampleVi: 'Địa chỉ của tôi là Hauptstraße 5.' },
      { de: 'die Telefonnummer', vi: 'số điện thoại', plural: 'die Telefonnummern', type: 'noun', example: 'Wie ist deine Telefonnummer?', exampleVi: 'Số điện thoại của bạn là gì?' },
      { de: 'das Land', vi: 'quốc gia, đất nước', plural: 'die Länder', type: 'noun', example: 'Vietnam ist ein schönes Land.', exampleVi: 'Việt Nam là một đất nước đẹp.' },
      { de: 'die Stadt', vi: 'thành phố', plural: 'die Städte', type: 'noun', example: 'Ich wohne in einer großen Stadt.', exampleVi: 'Tôi sống ở một thành phố lớn.' },
      { de: 'die Sprache', vi: 'ngôn ngữ', plural: 'die Sprachen', type: 'noun', example: 'Deutsch ist eine schwere Sprache.', exampleVi: 'Tiếng Đức là một ngôn ngữ khó.' },
      { de: 'der Beruf', vi: 'nghề nghiệp', plural: 'die Berufe', type: 'noun', example: 'Was sind Sie von Beruf?', exampleVi: 'Ông/bà làm nghề gì?' },
      { de: 'das Alter', vi: 'tuổi', plural: '—', type: 'noun', example: 'Bitte geben Sie Ihr Alter an.', exampleVi: 'Xin ông/bà ghi rõ tuổi.' },
      { de: 'die Herkunft', vi: 'xuất xứ, quê quán', plural: '—', type: 'noun', example: 'Sie ist vietnamesischer Herkunft.', exampleVi: 'Cô ấy là người gốc Việt.' },
      { de: 'das Formular', vi: 'mẫu đơn, tờ khai', plural: 'die Formulare', type: 'noun', example: 'Bitte füllen Sie das Formular aus.', exampleVi: 'Xin hãy điền vào tờ khai.' },
      { de: 'heißen', vi: 'tên là, được gọi là', type: 'verb', forms: 'heißen – hieß – hat geheißen', example: 'Ich heiße Peter.', exampleVi: 'Tôi tên là Peter.' },
      { de: 'wohnen', vi: 'ở, sinh sống', type: 'verb', forms: 'wohnen – wohnte – hat gewohnt', example: 'Ich wohne in Berlin.', exampleVi: 'Tôi sống ở Berlin.' },
      { de: 'kommen aus', vi: 'đến từ', type: 'verb', forms: 'kommen – kam – ist gekommen', example: 'Ich komme aus Vietnam.', exampleVi: 'Tôi đến từ Việt Nam.' },
      { de: 'sprechen', vi: 'nói (một ngôn ngữ)', type: 'verb', forms: 'sprechen – sprach – hat gesprochen', example: 'Sprechen Sie Englisch?', exampleVi: 'Ông/bà có nói tiếng Anh không?' },
      { de: 'buchstabieren', vi: 'đánh vần', type: 'verb', forms: 'buchstabieren – buchstabierte – hat buchstabiert', example: 'Können Sie das bitte buchstabieren?', exampleVi: 'Ông/bà đánh vần giúp được không?' },
      { de: 'lernen', vi: 'học', type: 'verb', forms: 'lernen – lernte – hat gelernt', example: 'Ich lerne seit zwei Jahren Deutsch.', exampleVi: 'Tôi học tiếng Đức được hai năm rồi.' },
      { de: 'verstehen', vi: 'hiểu', type: 'verb', forms: 'verstehen – verstand – hat verstanden', example: 'Ich verstehe das nicht.', exampleVi: 'Tôi không hiểu điều đó.' },
      { de: 'Guten Morgen!', vi: 'Chào buổi sáng!', type: 'phrase', example: 'Guten Morgen, Frau Müller!', exampleVi: 'Chào buổi sáng, bà Müller!' },
      { de: 'Guten Tag!', vi: 'Chào (ban ngày)!', type: 'phrase', example: 'Guten Tag, mein Name ist Lan.', exampleVi: 'Xin chào, tôi tên là Lan.' },
      { de: 'Guten Abend!', vi: 'Chào buổi tối!', type: 'phrase', example: 'Guten Abend, kommen Sie herein!', exampleVi: 'Chào buổi tối, mời vào!' },
      { de: 'Gute Nacht!', vi: 'Chúc ngủ ngon!', type: 'phrase', example: 'Gute Nacht, schlaf gut!', exampleVi: 'Ngủ ngon, ngủ thật tốt nhé!' },
      { de: 'Auf Wiedersehen!', vi: 'Tạm biệt! (lịch sự)', type: 'phrase', example: 'Auf Wiedersehen, bis morgen!', exampleVi: 'Tạm biệt, hẹn mai!' },
      { de: 'Tschüss!', vi: 'Tạm biệt! (thân mật)', type: 'phrase', example: 'Tschüss, bis später!', exampleVi: 'Chào nhé, gặp sau!' },
      { de: 'Wie geht es Ihnen?', vi: 'Ông/bà có khỏe không?', type: 'phrase', example: 'Guten Tag! Wie geht es Ihnen?', exampleVi: 'Xin chào! Ông/bà có khỏe không?' },
      { de: 'Freut mich!', vi: 'Rất vui được gặp!', type: 'phrase', example: 'Ich bin Tom. – Freut mich!', exampleVi: 'Tôi là Tom. – Rất vui được gặp!' },
      { de: 'Entschuldigung', vi: 'xin lỗi, xin phép', type: 'phrase', example: 'Entschuldigung, wo ist der Bahnhof?', exampleVi: 'Xin lỗi, nhà ga ở đâu?' },
      { de: 'Danke schön!', vi: 'Cảm ơn nhiều!', type: 'phrase', example: 'Danke schön für Ihre Hilfe!', exampleVi: 'Cảm ơn ông/bà đã giúp!' },
      { de: 'Bitte schön!', vi: 'Không có gì!, Xin mời!', type: 'phrase', example: 'Danke! – Bitte schön!', exampleVi: 'Cảm ơn! – Không có gì!' }
    ]
  });

  D.decks.push({
    id: 'a1-familie',
    title: 'Gia đình & Con người',
    level: 'A1',
    topic: 'Đời sống',
    description: 'Các thành viên trong gia đình, quan hệ và tình trạng hôn nhân.',
    cards: [
      { de: 'die Familie', vi: 'gia đình', plural: 'die Familien', type: 'noun', example: 'Meine Familie ist groß.', exampleVi: 'Gia đình tôi đông người.' },
      { de: 'die Eltern', vi: 'cha mẹ', plural: 'chỉ có số nhiều', type: 'noun', example: 'Meine Eltern wohnen in Hanoi.', exampleVi: 'Cha mẹ tôi sống ở Hà Nội.' },
      { de: 'der Vater', vi: 'cha, bố', plural: 'die Väter', type: 'noun', example: 'Mein Vater ist Lehrer.', exampleVi: 'Bố tôi là giáo viên.' },
      { de: 'die Mutter', vi: 'mẹ', plural: 'die Mütter', type: 'noun', example: 'Meine Mutter kocht sehr gut.', exampleVi: 'Mẹ tôi nấu ăn rất ngon.' },
      { de: 'der Sohn', vi: 'con trai', plural: 'die Söhne', type: 'noun', example: 'Sie hat einen Sohn.', exampleVi: 'Cô ấy có một con trai.' },
      { de: 'die Tochter', vi: 'con gái', plural: 'die Töchter', type: 'noun', example: 'Meine Tochter ist fünf Jahre alt.', exampleVi: 'Con gái tôi năm tuổi.' },
      { de: 'das Kind', vi: 'đứa trẻ, con', plural: 'die Kinder', type: 'noun', example: 'Wir haben zwei Kinder.', exampleVi: 'Chúng tôi có hai con.' },
      { de: 'der Bruder', vi: 'anh/em trai', plural: 'die Brüder', type: 'noun', example: 'Mein Bruder studiert Medizin.', exampleVi: 'Anh tôi học ngành y.' },
      { de: 'die Schwester', vi: 'chị/em gái', plural: 'die Schwestern', type: 'noun', example: 'Ich habe eine kleine Schwester.', exampleVi: 'Tôi có một em gái.' },
      { de: 'die Geschwister', vi: 'anh chị em (ruột)', plural: 'chỉ có số nhiều', type: 'noun', example: 'Hast du Geschwister?', exampleVi: 'Bạn có anh chị em không?' },
      { de: 'die Großeltern', vi: 'ông bà', plural: 'chỉ có số nhiều', type: 'noun', example: 'Meine Großeltern leben auf dem Land.', exampleVi: 'Ông bà tôi sống ở nông thôn.' },
      { de: 'der Großvater', vi: 'ông', plural: 'die Großväter', type: 'noun', example: 'Mein Großvater ist 80 Jahre alt.', exampleVi: 'Ông tôi 80 tuổi.' },
      { de: 'die Großmutter', vi: 'bà', plural: 'die Großmütter', type: 'noun', example: 'Die Großmutter erzählt Geschichten.', exampleVi: 'Bà kể chuyện.' },
      { de: 'der Mann', vi: 'người đàn ông, chồng', plural: 'die Männer', type: 'noun', example: 'Der Mann dort ist mein Chef.', exampleVi: 'Người đàn ông kia là giám đốc của tôi.' },
      { de: 'die Frau', vi: 'người phụ nữ, vợ', plural: 'die Frauen', type: 'noun', example: 'Meine Frau arbeitet im Büro.', exampleVi: 'Vợ tôi làm việc ở văn phòng.' },
      { de: 'das Baby', vi: 'em bé', plural: 'die Babys', type: 'noun', example: 'Das Baby schläft.', exampleVi: 'Em bé đang ngủ.' },
      { de: 'der Freund', vi: 'bạn (nam), bạn trai', plural: 'die Freunde', type: 'noun', example: 'Er ist mein bester Freund.', exampleVi: 'Anh ấy là bạn thân nhất của tôi.' },
      { de: 'die Freundin', vi: 'bạn (nữ), bạn gái', plural: 'die Freundinnen', type: 'noun', example: 'Meine Freundin heißt Mai.', exampleVi: 'Bạn gái tôi tên là Mai.' },
      { de: 'der Onkel', vi: 'chú, bác, cậu', plural: 'die Onkel', type: 'noun', example: 'Mein Onkel wohnt in München.', exampleVi: 'Chú tôi sống ở München.' },
      { de: 'die Tante', vi: 'cô, dì, bác gái', plural: 'die Tanten', type: 'noun', example: 'Die Tante besucht uns oft.', exampleVi: 'Dì thường đến thăm chúng tôi.' },
      { de: 'der Cousin', vi: 'anh/em họ (nam)', plural: 'die Cousins', type: 'noun', example: 'Mein Cousin spielt Fußball.', exampleVi: 'Anh họ tôi chơi bóng đá.' },
      { de: 'die Cousine', vi: 'chị/em họ (nữ)', plural: 'die Cousinen', type: 'noun', example: 'Meine Cousine studiert in Köln.', exampleVi: 'Chị họ tôi học ở Köln.' },
      { de: 'der Enkel', vi: 'cháu (trai)', plural: 'die Enkel', type: 'noun', example: 'Sie hat drei Enkel.', exampleVi: 'Bà ấy có ba người cháu.' },
      { de: 'verheiratet', vi: 'đã kết hôn', type: 'adj', example: 'Ich bin verheiratet.', exampleVi: 'Tôi đã kết hôn.' },
      { de: 'ledig', vi: 'còn độc thân', type: 'adj', example: 'Er ist noch ledig.', exampleVi: 'Anh ấy vẫn còn độc thân.' },
      { de: 'geschieden', vi: 'đã ly hôn', type: 'adj', example: 'Sie ist seit 2020 geschieden.', exampleVi: 'Cô ấy ly hôn từ năm 2020.' },
      { de: 'heiraten', vi: 'cưới, kết hôn', type: 'verb', forms: 'heiraten – heiratete – hat geheiratet', example: 'Wir heiraten im Sommer.', exampleVi: 'Chúng tôi cưới vào mùa hè.' },
      { de: 'besuchen', vi: 'đến thăm', type: 'verb', forms: 'besuchen – besuchte – hat besucht', example: 'Ich besuche meine Oma.', exampleVi: 'Tôi đi thăm bà tôi.' }
    ]
  });

  D.decks.push({
    id: 'a1-zeit',
    title: 'Thời gian, Ngày & Mùa',
    level: 'A1',
    topic: 'Thời gian',
    description: 'Giờ, thứ, tháng, mùa và các trạng từ chỉ tần suất.',
    cards: [
      { de: 'die Zeit', vi: 'thời gian', plural: 'die Zeiten', type: 'noun', example: 'Ich habe keine Zeit.', exampleVi: 'Tôi không có thời gian.' },
      { de: 'die Uhr', vi: 'đồng hồ; giờ', plural: 'die Uhren', type: 'noun', example: 'Es ist acht Uhr.', exampleVi: 'Bây giờ là 8 giờ.' },
      { de: 'die Stunde', vi: 'tiếng, giờ (khoảng)', plural: 'die Stunden', type: 'noun', example: 'Der Film dauert zwei Stunden.', exampleVi: 'Bộ phim dài hai tiếng.' },
      { de: 'die Minute', vi: 'phút', plural: 'die Minuten', type: 'noun', example: 'Warte fünf Minuten!', exampleVi: 'Chờ năm phút nhé!' },
      { de: 'der Tag', vi: 'ngày', plural: 'die Tage', type: 'noun', example: 'Der Tag war sehr lang.', exampleVi: 'Ngày hôm đó rất dài.' },
      { de: 'die Woche', vi: 'tuần', plural: 'die Wochen', type: 'noun', example: 'Nächste Woche habe ich Urlaub.', exampleVi: 'Tuần sau tôi được nghỉ phép.' },
      { de: 'der Monat', vi: 'tháng', plural: 'die Monate', type: 'noun', example: 'Der Monat hat 30 Tage.', exampleVi: 'Tháng này có 30 ngày.' },
      { de: 'das Jahr', vi: 'năm', plural: 'die Jahre', type: 'noun', example: 'Ich bin 25 Jahre alt.', exampleVi: 'Tôi 25 tuổi.' },
      { de: 'der Morgen', vi: 'buổi sáng', plural: 'die Morgen', type: 'noun', example: 'Am Morgen trinke ich Kaffee.', exampleVi: 'Buổi sáng tôi uống cà phê.' },
      { de: 'der Mittag', vi: 'buổi trưa', plural: 'die Mittage', type: 'noun', example: 'Am Mittag esse ich Reis.', exampleVi: 'Buổi trưa tôi ăn cơm.' },
      { de: 'der Nachmittag', vi: 'buổi chiều', plural: 'die Nachmittage', type: 'noun', example: 'Am Nachmittag lerne ich Deutsch.', exampleVi: 'Buổi chiều tôi học tiếng Đức.' },
      { de: 'der Abend', vi: 'buổi tối', plural: 'die Abende', type: 'noun', example: 'Am Abend sehe ich fern.', exampleVi: 'Buổi tối tôi xem TV.' },
      { de: 'die Nacht', vi: 'đêm', plural: 'die Nächte', type: 'noun', example: 'In der Nacht ist es ruhig.', exampleVi: 'Ban đêm trời yên tĩnh.' },
      { de: 'der Montag', vi: 'thứ Hai', plural: 'die Montage', type: 'noun', example: 'Am Montag beginnt die Arbeit.', exampleVi: 'Thứ Hai bắt đầu làm việc.' },
      { de: 'der Dienstag', vi: 'thứ Ba', plural: 'die Dienstage', type: 'noun', example: 'Am Dienstag habe ich Kurs.', exampleVi: 'Thứ Ba tôi có lớp học.' },
      { de: 'der Mittwoch', vi: 'thứ Tư', plural: 'die Mittwoche', type: 'noun', example: 'Am Mittwoch gehe ich schwimmen.', exampleVi: 'Thứ Tư tôi đi bơi.' },
      { de: 'der Donnerstag', vi: 'thứ Năm', plural: 'die Donnerstage', type: 'noun', example: 'Am Donnerstag gehe ich einkaufen.', exampleVi: 'Thứ Năm tôi đi mua sắm.' },
      { de: 'der Freitag', vi: 'thứ Sáu', plural: 'die Freitage', type: 'noun', example: 'Freitag ist mein Lieblingstag.', exampleVi: 'Thứ Sáu là ngày tôi thích nhất.' },
      { de: 'der Samstag', vi: 'thứ Bảy', plural: 'die Samstage', type: 'noun', example: 'Am Samstag schlafe ich lange.', exampleVi: 'Thứ Bảy tôi ngủ nướng.' },
      { de: 'der Sonntag', vi: 'Chủ nhật', plural: 'die Sonntage', type: 'noun', example: 'Am Sonntag sind die Läden zu.', exampleVi: 'Chủ nhật các cửa hàng đóng cửa.' },
      { de: 'das Wochenende', vi: 'cuối tuần', plural: 'die Wochenenden', type: 'noun', example: 'Schönes Wochenende!', exampleVi: 'Chúc cuối tuần vui vẻ!' },
      { de: 'der Geburtstag', vi: 'sinh nhật', plural: 'die Geburtstage', type: 'noun', example: 'Wann hast du Geburtstag?', exampleVi: 'Sinh nhật bạn khi nào?' },
      { de: 'die Jahreszeit', vi: 'mùa (trong năm)', plural: 'die Jahreszeiten', type: 'noun', example: 'Es gibt vier Jahreszeiten.', exampleVi: 'Có bốn mùa.' },
      { de: 'der Frühling', vi: 'mùa xuân', plural: '—', type: 'noun', example: 'Im Frühling blühen die Blumen.', exampleVi: 'Mùa xuân hoa nở.' },
      { de: 'der Sommer', vi: 'mùa hè', plural: '—', type: 'noun', example: 'Im Sommer ist es heiß.', exampleVi: 'Mùa hè trời nóng.' },
      { de: 'der Herbst', vi: 'mùa thu', plural: '—', type: 'noun', example: 'Im Herbst regnet es oft.', exampleVi: 'Mùa thu thường mưa.' },
      { de: 'der Winter', vi: 'mùa đông', plural: '—', type: 'noun', example: 'Im Winter schneit es.', exampleVi: 'Mùa đông có tuyết.' },
      { de: 'heute', vi: 'hôm nay', type: 'adv', example: 'Heute ist Montag.', exampleVi: 'Hôm nay là thứ Hai.' },
      { de: 'morgen', vi: 'ngày mai', type: 'adv', example: 'Morgen habe ich frei.', exampleVi: 'Ngày mai tôi rảnh.' },
      { de: 'gestern', vi: 'hôm qua', type: 'adv', example: 'Gestern war ich krank.', exampleVi: 'Hôm qua tôi bị ốm.' },
      { de: 'immer', vi: 'luôn luôn', type: 'adv', example: 'Ich trinke immer Tee.', exampleVi: 'Tôi luôn uống trà.' },
      { de: 'oft', vi: 'thường xuyên', type: 'adv', example: 'Wir gehen oft spazieren.', exampleVi: 'Chúng tôi thường đi dạo.' },
      { de: 'manchmal', vi: 'thỉnh thoảng', type: 'adv', example: 'Manchmal koche ich selbst.', exampleVi: 'Thỉnh thoảng tôi tự nấu ăn.' },
      { de: 'selten', vi: 'ít khi', type: 'adv', example: 'Er kommt selten zu spät.', exampleVi: 'Anh ấy ít khi đến muộn.' },
      { de: 'nie', vi: 'không bao giờ', type: 'adv', example: 'Ich rauche nie.', exampleVi: 'Tôi không bao giờ hút thuốc.' },
      { de: 'pünktlich', vi: 'đúng giờ', type: 'adj', example: 'Der Zug ist pünktlich.', exampleVi: 'Tàu đến đúng giờ.' }
    ]
  });

  D.decks.push({
    id: 'a1-essen',
    title: 'Đồ ăn & Thức uống',
    level: 'A1',
    topic: 'Đời sống',
    description: 'Từ vựng đi siêu thị, gọi món và nói về bữa ăn.',
    cards: [
      { de: 'das Essen', vi: 'đồ ăn, bữa ăn', plural: 'die Essen', type: 'noun', example: 'Das Essen ist fertig.', exampleVi: 'Đồ ăn đã xong.' },
      { de: 'das Frühstück', vi: 'bữa sáng', plural: 'die Frühstücke', type: 'noun', example: 'Zum Frühstück esse ich Brot.', exampleVi: 'Bữa sáng tôi ăn bánh mì.' },
      { de: 'das Mittagessen', vi: 'bữa trưa', plural: 'die Mittagessen', type: 'noun', example: 'Das Mittagessen ist um zwölf.', exampleVi: 'Bữa trưa vào 12 giờ.' },
      { de: 'das Abendessen', vi: 'bữa tối', plural: 'die Abendessen', type: 'noun', example: 'Wir kochen das Abendessen zusammen.', exampleVi: 'Chúng tôi cùng nấu bữa tối.' },
      { de: 'das Brot', vi: 'bánh mì (ổ)', plural: 'die Brote', type: 'noun', example: 'Deutsches Brot ist sehr gut.', exampleVi: 'Bánh mì Đức rất ngon.' },
      { de: 'das Brötchen', vi: 'bánh mì tròn nhỏ', plural: 'die Brötchen', type: 'noun', example: 'Ich kaufe zwei Brötchen.', exampleVi: 'Tôi mua hai cái bánh mì nhỏ.' },
      { de: 'die Butter', vi: 'bơ', plural: '—', type: 'noun', example: 'Bitte die Butter!', exampleVi: 'Cho tôi bơ với!' },
      { de: 'der Käse', vi: 'phô mai', plural: 'die Käse', type: 'noun', example: 'Ich mag Käse sehr.', exampleVi: 'Tôi rất thích phô mai.' },
      { de: 'die Wurst', vi: 'xúc xích', plural: 'die Würste', type: 'noun', example: 'Die Wurst schmeckt salzig.', exampleVi: 'Xúc xích có vị mặn.' },
      { de: 'das Fleisch', vi: 'thịt', plural: '—', type: 'noun', example: 'Ich esse kein Fleisch.', exampleVi: 'Tôi không ăn thịt.' },
      { de: 'das Hähnchen', vi: 'thịt gà', plural: 'die Hähnchen', type: 'noun', example: 'Das Hähnchen ist im Ofen.', exampleVi: 'Con gà đang ở trong lò.' },
      { de: 'der Fisch', vi: 'cá', plural: 'die Fische', type: 'noun', example: 'Freitags essen wir Fisch.', exampleVi: 'Thứ Sáu chúng tôi ăn cá.' },
      { de: 'das Ei', vi: 'trứng', plural: 'die Eier', type: 'noun', example: 'Ich brauche drei Eier.', exampleVi: 'Tôi cần ba quả trứng.' },
      { de: 'das Gemüse', vi: 'rau củ', plural: '—', type: 'noun', example: 'Gemüse ist gesund.', exampleVi: 'Rau củ tốt cho sức khỏe.' },
      { de: 'das Obst', vi: 'trái cây', plural: '—', type: 'noun', example: 'Obst ist süß.', exampleVi: 'Trái cây có vị ngọt.' },
      { de: 'der Apfel', vi: 'quả táo', plural: 'die Äpfel', type: 'noun', example: 'Ein Apfel am Tag ist gut.', exampleVi: 'Mỗi ngày một quả táo thì tốt.' },
      { de: 'die Banane', vi: 'quả chuối', plural: 'die Bananen', type: 'noun', example: 'Die Banane ist schon reif.', exampleVi: 'Quả chuối đã chín.' },
      { de: 'die Kartoffel', vi: 'khoai tây', plural: 'die Kartoffeln', type: 'noun', example: 'In Deutschland isst man oft Kartoffeln.', exampleVi: 'Ở Đức người ta ăn khoai tây nhiều.' },
      { de: 'die Tomate', vi: 'quả cà chua', plural: 'die Tomaten', type: 'noun', example: 'Der Salat hat Tomaten.', exampleVi: 'Món salad có cà chua.' },
      { de: 'der Reis', vi: 'gạo, cơm', plural: '—', type: 'noun', example: 'Wir essen Reis mit Fisch.', exampleVi: 'Chúng tôi ăn cơm với cá.' },
      { de: 'die Nudel', vi: 'mì, bún', plural: 'die Nudeln', type: 'noun', example: 'Die Nudeln sind fertig.', exampleVi: 'Mì đã chín.' },
      { de: 'der Zucker', vi: 'đường', plural: '—', type: 'noun', example: 'Mit Zucker, bitte.', exampleVi: 'Cho đường nhé.' },
      { de: 'das Salz', vi: 'muối', plural: '—', type: 'noun', example: 'Die Suppe braucht Salz.', exampleVi: 'Món súp cần thêm muối.' },
      { de: 'das Wasser', vi: 'nước', plural: '—', type: 'noun', example: 'Ein Glas Wasser, bitte.', exampleVi: 'Cho tôi một cốc nước.' },
      { de: 'die Milch', vi: 'sữa', plural: '—', type: 'noun', example: 'Die Milch ist kalt.', exampleVi: 'Sữa lạnh.' },
      { de: 'der Kaffee', vi: 'cà phê', plural: '—', type: 'noun', example: 'Ich trinke Kaffee ohne Zucker.', exampleVi: 'Tôi uống cà phê không đường.' },
      { de: 'der Tee', vi: 'trà', plural: 'die Tees', type: 'noun', example: 'Möchtest du Tee?', exampleVi: 'Bạn muốn uống trà không?' },
      { de: 'der Saft', vi: 'nước ép', plural: 'die Säfte', type: 'noun', example: 'Der Saft ist frisch.', exampleVi: 'Nước ép tươi.' },
      { de: 'essen', vi: 'ăn', type: 'verb', forms: 'essen – aß – hat gegessen', example: 'Was isst du gern?', exampleVi: 'Bạn thích ăn gì?' },
      { de: 'trinken', vi: 'uống', type: 'verb', forms: 'trinken – trank – hat getrunken', example: 'Ich trinke viel Wasser.', exampleVi: 'Tôi uống nhiều nước.' },
      { de: 'kochen', vi: 'nấu ăn', type: 'verb', forms: 'kochen – kochte – hat gekocht', example: 'Meine Mutter kocht gern.', exampleVi: 'Mẹ tôi thích nấu ăn.' },
      { de: 'bestellen', vi: 'gọi món, đặt hàng', type: 'verb', forms: 'bestellen – bestellte – hat bestellt', example: 'Ich bestelle eine Pizza.', exampleVi: 'Tôi gọi một cái pizza.' },
      { de: 'bezahlen', vi: 'trả tiền', type: 'verb', forms: 'bezahlen – bezahlte – hat bezahlt', example: 'Ich möchte bitte bezahlen.', exampleVi: 'Tôi muốn trả tiền.' },
      { de: 'schmecken', vi: 'có vị, ngon', type: 'verb', forms: 'schmecken – schmeckte – hat geschmeckt', example: 'Es schmeckt sehr gut!', exampleVi: 'Món này rất ngon!' },
      { de: 'lecker', vi: 'ngon', type: 'adj', example: 'Die Suppe ist lecker.', exampleVi: 'Món súp ngon.' },
      { de: 'hungrig', vi: 'đói', type: 'adj', example: 'Ich bin sehr hungrig.', exampleVi: 'Tôi rất đói.' },
      { de: 'durstig', vi: 'khát', type: 'adj', example: 'Bist du durstig?', exampleVi: 'Bạn khát không?' },
      { de: 'scharf', vi: 'cay', type: 'adj', example: 'Vietnamesisches Essen ist oft scharf.', exampleVi: 'Đồ ăn Việt Nam thường cay.' }
    ]
  });

  D.decks.push({
    id: 'a1-wohnen',
    title: 'Nhà ở & Đồ đạc',
    level: 'A1',
    topic: 'Đời sống',
    description: 'Phòng ốc, nội thất và từ vựng thuê nhà ở Đức.',
    cards: [
      { de: 'die Wohnung', vi: 'căn hộ', plural: 'die Wohnungen', type: 'noun', example: 'Die Wohnung hat drei Zimmer.', exampleVi: 'Căn hộ có ba phòng.' },
      { de: 'das Haus', vi: 'ngôi nhà', plural: 'die Häuser', type: 'noun', example: 'Das Haus ist alt.', exampleVi: 'Ngôi nhà cũ rồi.' },
      { de: 'das Zimmer', vi: 'căn phòng', plural: 'die Zimmer', type: 'noun', example: 'Mein Zimmer ist klein.', exampleVi: 'Phòng tôi nhỏ.' },
      { de: 'das Schlafzimmer', vi: 'phòng ngủ', plural: 'die Schlafzimmer', type: 'noun', example: 'Im Schlafzimmer steht ein Bett.', exampleVi: 'Trong phòng ngủ có một cái giường.' },
      { de: 'das Wohnzimmer', vi: 'phòng khách', plural: 'die Wohnzimmer', type: 'noun', example: 'Wir sitzen im Wohnzimmer.', exampleVi: 'Chúng tôi ngồi ở phòng khách.' },
      { de: 'die Küche', vi: 'nhà bếp', plural: 'die Küchen', type: 'noun', example: 'Die Küche ist modern.', exampleVi: 'Nhà bếp hiện đại.' },
      { de: 'das Bad', vi: 'phòng tắm', plural: 'die Bäder', type: 'noun', example: 'Das Bad hat ein Fenster.', exampleVi: 'Phòng tắm có cửa sổ.' },
      { de: 'die Toilette', vi: 'nhà vệ sinh', plural: 'die Toiletten', type: 'noun', example: 'Wo ist die Toilette?', exampleVi: 'Nhà vệ sinh ở đâu?' },
      { de: 'der Flur', vi: 'hành lang, lối vào', plural: 'die Flure', type: 'noun', example: 'Die Schuhe stehen im Flur.', exampleVi: 'Giày để ở hành lang.' },
      { de: 'der Balkon', vi: 'ban công', plural: 'die Balkone', type: 'noun', example: 'Wir frühstücken auf dem Balkon.', exampleVi: 'Chúng tôi ăn sáng ở ban công.' },
      { de: 'der Garten', vi: 'vườn', plural: 'die Gärten', type: 'noun', example: 'Im Garten wachsen Blumen.', exampleVi: 'Trong vườn có hoa.' },
      { de: 'der Keller', vi: 'tầng hầm', plural: 'die Keller', type: 'noun', example: 'Das Fahrrad ist im Keller.', exampleVi: 'Cái xe đạp ở tầng hầm.' },
      { de: 'die Miete', vi: 'tiền thuê nhà', plural: 'die Mieten', type: 'noun', example: 'Die Miete ist zu hoch.', exampleVi: 'Tiền thuê quá cao.' },
      { de: 'der Vermieter', vi: 'chủ cho thuê', plural: 'die Vermieter', type: 'noun', example: 'Der Vermieter wohnt oben.', exampleVi: 'Chủ nhà sống ở trên.' },
      { de: 'der Nachbar', vi: 'người láng giềng', plural: 'die Nachbarn', type: 'noun', example: 'Mein Nachbar ist sehr laut.', exampleVi: 'Láng giềng của tôi rất ồn.' },
      { de: 'der Tisch', vi: 'cái bàn', plural: 'die Tische', type: 'noun', example: 'Das Buch liegt auf dem Tisch.', exampleVi: 'Quyển sách nằm trên bàn.' },
      { de: 'der Stuhl', vi: 'cái ghế', plural: 'die Stühle', type: 'noun', example: 'Nimm bitte einen Stuhl!', exampleVi: 'Lấy một cái ghế đi!' },
      { de: 'das Bett', vi: 'cái giường', plural: 'die Betten', type: 'noun', example: 'Das Bett ist bequem.', exampleVi: 'Cái giường êm.' },
      { de: 'der Schrank', vi: 'tủ', plural: 'die Schränke', type: 'noun', example: 'Die Kleidung ist im Schrank.', exampleVi: 'Quần áo ở trong tủ.' },
      { de: 'das Sofa', vi: 'ghế sofa', plural: 'die Sofas', type: 'noun', example: 'Die Katze schläft auf dem Sofa.', exampleVi: 'Con mèo ngủ trên sofa.' },
      { de: 'die Lampe', vi: 'cái đèn', plural: 'die Lampen', type: 'noun', example: 'Mach die Lampe an!', exampleVi: 'Bật đèn lên!' },
      { de: 'das Regal', vi: 'cái giá, kệ', plural: 'die Regale', type: 'noun', example: 'Im Regal stehen Bücher.', exampleVi: 'Trên kệ có sách.' },
      { de: 'das Fenster', vi: 'cửa sổ', plural: 'die Fenster', type: 'noun', example: 'Öffne bitte das Fenster!', exampleVi: 'Mở cửa sổ giúp nhé!' },
      { de: 'die Tür', vi: 'cái cửa', plural: 'die Türen', type: 'noun', example: 'Die Tür ist zu.', exampleVi: 'Cửa đóng rồi.' },
      { de: 'der Kühlschrank', vi: 'tủ lạnh', plural: 'die Kühlschränke', type: 'noun', example: 'Die Milch ist im Kühlschrank.', exampleVi: 'Sữa ở trong tủ lạnh.' },
      { de: 'die Waschmaschine', vi: 'máy giặt', plural: 'die Waschmaschinen', type: 'noun', example: 'Die Waschmaschine läuft.', exampleVi: 'Máy giặt đang chạy.' },
      { de: 'mieten', vi: 'thuê', type: 'verb', forms: 'mieten – mietete – hat gemietet', example: 'Wir mieten eine Wohnung.', exampleVi: 'Chúng tôi thuê một căn hộ.' },
      { de: 'umziehen', vi: 'chuyển nhà', type: 'verb', forms: 'umziehen – zog um – ist umgezogen', example: 'Im Mai ziehen wir um.', exampleVi: 'Tháng Năm chúng tôi chuyển nhà.' },
      { de: 'aufräumen', vi: 'dọn dẹp', type: 'verb', forms: 'aufräumen – räumte auf – hat aufgeräumt', example: 'Räum dein Zimmer auf!', exampleVi: 'Dọn phòng của con đi!' },
      { de: 'putzen', vi: 'lau dọn, làm sạch', type: 'verb', forms: 'putzen – putzte – hat geputzt', example: 'Ich putze das Bad.', exampleVi: 'Tôi lau phòng tắm.' }
    ]
  });
})();
