/* =========================================================================
   DeutschDeck – views-main.js
   Các trang: Hôm nay, Lộ trình, Bài học, Ôn tập, Luyện tập, Ngữ pháp,
   Từ điển, Tiến độ, Cài đặt, Tạo/Sửa/Nhập bộ từ.
   ========================================================================= */
(function () {
'use strict';
var DD = window.DD, U = DD.util, S = DD.S, UI = DD.ui, esc = U.esc, enc = U.enc, ic = UI.ic;
var V = DD.views;
function $(sel) { return UI.view.querySelector(sel); }
function $$(sel) { return UI.view.querySelectorAll(sel); }
function lvColor(level) { return (DD.levelInfo[level] || DD.levelInfo.X).color; }

/* bài học đang dở / bài kế tiếp nên học */
function lastLesson() {
  var best = null, t = 0;
  DD.decks.forEach(function (d) {
    d.cards.forEach(function (c) { var p = S.cards[c.id]; if (p && p.last > t) { t = p.last; best = d; } });
  });
  return best;
}
function nextLesson() {
  for (var i = 0; i < DD.decks.length; i++) {
    var d = DD.decks[i];
    if (d.kind !== 'lesson') continue;
    var st = DD.stats(d.cards);
    if (st.seenPct < 80) return d;
  }
  return null;
}

/* ================================================================ HÔM NAY */
V.home = function () {
  var all = DD.allCards(), st = DD.stats(all);
  var hour = new Date().getHours();
  var greet = hour < 11 ? 'Guten Morgen!' : hour < 18 ? 'Guten Tag!' : 'Guten Abend!';
  var greetVi = hour < 11 ? 'Chào buổi sáng' : hour < 18 ? 'Chào buổi chiều' : 'Chào buổi tối';
  var today = DD.todayCount(), goal = S.settings.goal || 30, streak = DD.streak();
  var due = st.due, cont = lastLesson(), next = nextLesson();
  var h = '<div class="page">';
  h += '<div class="hello"><div><h1 class="greet"><span class="dw">' + greet + '</span></h1><p class="sub">' + greetVi + '. Mỗi ngày một chút, ôn đúng hẹn thì nhớ lâu.</p></div>' +
    (streak ? '<span class="streakpill">' + ic('flame', 'sm') + streak + ' ngày liên tiếp</span>' : '') + '</div>';

  // nhắc sao lưu
  var bkDays = DD.pwa ? DD.pwa.backupDue() : 0;
  if (bkDays) {
    h += '<div class="notice" id="bkNote">' + ic('shield') + '<div class="grow"><b>' +
      (S.lastBackup ? 'Đã ' + bkDays + ' ngày bạn chưa sao lưu' : 'Bạn chưa sao lưu tiến độ lần nào') + '</b>' +
      '<small>Tiến độ chỉ nằm trong trình duyệt này. Tải một bản sao lưu để không mất khi xoá dữ liệu duyệt web hay đổi máy.</small></div>' +
      '<div class="row"><button class="btn sm primary" id="bkNow">' + ic('download', 'sm') + 'Sao lưu ngay</button>' +
      '<button class="btn sm ghost" id="bkLater">Để sau</button></div></div>';
  }

  // hộp thẻ Leitner: thẻ đã học nằm trong 5 ngăn theo khoảng cách ôn
  h += kasten(due, next, st);

  // mục tiêu hôm nay + học tiếp
  var week = '', d0 = new Date(); d0.setDate(d0.getDate() - 6);
  var wd = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  for (var i = 0; i < 7; i++) {
    var dd = new Date(d0); dd.setDate(d0.getDate() + i);
    var rec = S.days[U.dayKey(dd)];
    week += '<div><i class="' + (rec && rec.n ? 'on' : '') + (i === 6 ? ' today' : '') + '">' + (rec && rec.n ? ic('check', 'sm') : '') + '</i>' + wd[dd.getDay()] + '</div>';
  }
  var pct = Math.min(100, Math.round(today / goal * 100));
  h += '<div class="homerow"><div class="card goalbox"><div class="top">' + UI.ring(pct, 76, today >= goal ? 'var(--good)' : 'var(--accent)', today + '<small>/' + goal + '</small>', 9) +
    '<div><b>Mục tiêu hôm nay</b><div class="muted small">' + (today >= goal ? 'Đã đạt mục tiêu hôm nay.' : 'Còn ' + (goal - today) + ' lượt trả lời nữa') + '</div>' +
    '<a class="small" href="#/settings">Đổi mục tiêu</a></div></div><div class="miniweek">' + week + '</div></div>';
  var go = cont && DD.stats(cont.cards).pct < 100 ? cont : next;
  if (go) {
    var gst = DD.stats(go.cards);
    h += '<a class="card continue" href="#/deck/' + enc(go.id) + '" style="--c:' + lvColor(go.level) + '">' +
      UI.ring(gst.pct, 58, lvColor(go.level), null, 8) + '<div class="grow"><span class="muted small">' + (go === cont ? 'Học tiếp' : 'Bài tiếp theo') + ' · ' + esc(DD.poolLabel(go)) + '</span><b class="dw" lang="de">' + esc(go.title) + '</b>' +
      '<span class="muted small">' + gst.done + '/' + gst.total + ' từ đã thuộc' + (gst.due ? ', ' + gst.due + ' cần ôn' : '') + '</span></div>' +
      '<span class="btn soft sm">Mở bài' + ic('right', 'sm') + '</span></a>';
  }
  h += '</div>';

  // lộ trình theo cấp độ
  h += '<div class="sechead"><div><h2>Lộ trình học</h2><p>Menschen A1–B1 và Sicher! B2, theo từng Lektion.</p></div><a class="btn ghost sm" href="#/course/' + (S.lastLevel || 'A1') + '">Mở lộ trình' + ic('right', 'sm') + '</a></div>';
  h += '<div class="lvcards">';
  DD.levels.forEach(function (lv) {
    var ls = DD.lessonsOf(lv), cs = DD.stats(DD.cardsOfLevel(lv));
    var doneL = ls.filter(function (d) { return DD.stats(d.cards).pct >= 80; }).length;
    h += '<a class="card lvcard" href="#/course/' + lv + '" style="--c:' + lvColor(lv) + '"><div class="row between"><span class="big">' + lv + '</span><span class="tag">' + ls.length + ' Lektion</span></div>' +
      '<div><b>' + DD.levelTitle(lv) + '</b><div class="muted small">' + DD.levelInfo[lv].label + ', ' + cs.total + ' từ, ' + DD.grammar.filter(function (g) { return g.level === lv; }).length + ' bài ngữ pháp</div></div>' +
      '<div class="bar thick"><i style="width:' + (cs.total ? cs.done / cs.total * 100 : 0) + '%"></i><i class="l" style="width:' + (cs.total ? cs.learn / cs.total * 100 : 0) + '%"></i></div>' +
      '<div class="meta"><span>' + cs.pct + '% đã thuộc</span><span>' + doneL + '/' + ls.length + ' bài xong</span></div></a>';
  });
  h += '</div>';

  // luyện nhanh
  h += '<div class="sechead"><h2>Luyện nhanh</h2><a class="btn ghost sm" href="#/practice">Tất cả' + ic('right', 'sm') + '</a></div><div class="qgrid">' +
    qtile('#/artikel', 'tag', 'der, die, das', 'Đoán giống danh từ, có chuỗi đúng liên tiếp', 'var(--lv-a2)') +
    qtile('#/verbs', 'verb', 'Động từ bất quy tắc', 'Luyện Perfekt và Präteritum', 'var(--lv-b1)') +
    qtile('#/quiz', 'quiz', 'Quiz tự luận', 'Chọn bài, gõ đáp án, kiểm tra từng câu', 'var(--lv-a1)') +
    qtile('#/listen/__all', 'ear', 'Nghe – viết', 'Nghe phát âm rồi gõ lại từ', 'var(--lv-x)') +
    qtile('#/gpractice', 'book', 'Luyện ngữ pháp', 'Từng câu một, ôn lại câu sai', 'var(--lv-b2)') +
    qtile('#/exam', 'test', 'Bài kiểm tra cuối chặng', 'Đề A1 đến B2 có nghe, có giờ, chấm điểm', 'var(--accent)') + '</div>';
  h += '</div>';
  UI.view.innerHTML = h;
  if (bkDays) {
    $('#bkNow').onclick = function () { DD.backup(); $('#bkNote').remove(); UI.toast('Đã tải bản sao lưu. Hãy cất file .json ở nơi an toàn (Google Drive, email…).'); };
    $('#bkLater').onclick = function () { DD.pwa.snoozeBackup(); $('#bkNote').remove(); };
  }
};

/* Hộp thẻ (Lernkartei): 5 ngăn theo khoảng cách ôn của hệ Leitner.
   Hộp 0–1: ôn mỗi ngày · 2: 2 ngày · 3: 4 ngày · 4–5: 1–2 tuần · 6–7: 1–2 tháng */
var KASTEN = [[0, 1, 'mỗi ngày'], [2, 2, 'sau 2 ngày'], [3, 3, 'sau 4 ngày'], [4, 5, 'sau 1–2 tuần'], [6, 7, 'sau 1–2 tháng']];
function kasten(due, next, st) {
  var box = KASTEN.map(function (k) { return { n: 0, due: 0, label: k[2] }; }), seen = 0;
  Object.keys(DD.cardIndex).forEach(function (id) {
    var p = S.cards[id]; if (!p || !p.last) return;
    var b = Math.max(0, Math.min(7, p.box || 0)), k = 0;
    for (var j = 0; j < KASTEN.length; j++) if (b >= KASTEN[j][0] && b <= KASTEN[j][1]) k = j;
    box[k].n++; seen++;
    if (DD.isDue(id)) box[k].due++;
  });
  var max = Math.max.apply(null, box.map(function (b) { return b.n; }).concat([1]));
  var h = '<section class="card kasten' + (seen ? '' : ' is-empty') + '" aria-label="Hộp thẻ ôn tập"><div class="kk-head"><div><h2>Hộp thẻ của bạn</h2><p>';
  if (!seen) h += 'Hộp còn trống. Học bài đầu tiên để bỏ những thẻ đầu tiên vào ngăn 1.';
  else if (due) h += '<b>' + due + ' thẻ</b> đến hạn ôn hôm nay (nhãn đỏ). Trả lời đúng, thẻ chuyển sang ngăn bên phải; sai thì quay về ngăn 1.';
  else h += 'Hôm nay không còn thẻ nào đến hạn. Trả lời đúng, thẻ chuyển sang ngăn bên phải; sai thì quay về ngăn 1.';
  h += '</p></div>';
  if (due) h += '<a class="btn primary lg" href="#/learn/__due">' + ic('repeat') + 'Ôn ' + due + ' thẻ</a>';
  else if (next) h += '<a class="btn primary lg" href="#/learn/' + enc(next.id) + '">' + ic('target') + 'Học bài tiếp: ' + next.level + ', L' + next.n + '</a>';
  else h += '<a class="btn primary lg" href="#/quiz/__all">' + ic('quiz') + 'Làm Quiz</a>';
  h += '</div><div class="kk-row">';
  box.forEach(function (b, i) {
    /* số tấm thẻ vẽ ra tăng theo log của số thẻ: 1 thẻ → 1 tấm, nhiều nhất 9 tấm */
    var sheets = b.n ? Math.max(1, Math.round(1 + 8 * Math.log(1 + b.n) / Math.log(1 + max))) : 0, cards = '';
    for (var k = sheets - 1; k >= 0; k--) cards += '<i style="--k:' + k + ';--x:' + [0, 2, -1, 1, -2, 0, 1, -1, 2][k] + 'px"></i>';
    h += '<a class="kk' + (b.due ? ' has-due' : '') + (b.n ? '' : ' empty') + '" href="#/review" style="--n:' + sheets + '" title="Ngăn ' + (i + 1) + ': ' + b.n + ' thẻ, ôn ' + b.label + (b.due ? ', ' + b.due + ' thẻ đến hạn' : '') + '">' +
      '<span class="kk-cards">' + cards + '</span>' +
      (b.due ? '<em class="kk-due"><span>' + b.due + '</span><span class="kk-due-l"> đến hạn</span></em>' : '') +
      '<span class="kk-wall"><b>' + b.n + '</b><small>' + b.label + '</small></span></a>';
  });
  var star = DD.getPool('__star').cards.length;
  h += '</div><div class="kk-foot"><span><b>' + st.fresh + '</b> thẻ mới chưa vào hộp</span><span><b>' + st.done + '</b> thẻ đã thuộc (ngăn 4–5)</span>' +
    (star ? '<a href="#/deck/__star">' + ic('star', 'sm') + '<b>' + star + '</b> thẻ gắn sao</a>' : '') + '</div></section>';
  return h;
}
function qtile(href, icon, title, text, color) {
  return '<a class="card qtile" href="' + href + '" style="--c:' + color + '"><span class="si">' + ic(icon) + '</span><span><b>' + title + '</b><small>' + text + '</small></span></a>';
}

/* ================================================================ LỘ TRÌNH */
V.course = function (tab) {
  tab = tab || S.lastLevel || 'A1';
  if (DD.levels.indexOf(tab) > -1) { S.lastLevel = tab; DD.save(); }
  var tabs = DD.levels.map(function (lv) {
    var cs = DD.stats(DD.cardsOfLevel(lv));
    return '<a class="lvtab' + (tab === lv ? ' on' : '') + '" href="#/course/' + lv + '" style="--c:' + lvColor(lv) + '"><span class="lvbadge">' + lv + '</span><span><b>' + DD.levelTitle(lv) + '</b><small>' + cs.pct + '% đã thuộc</small></span></a>';
  }).join('');
  var extraN = DD.decksOfKind('extra').length, mineN = DD.decksOfKind('custom').length;
  tabs += '<a class="lvtab' + (tab === 'extra' ? ' on' : '') + '" href="#/course/extra" style="--c:var(--lv-x)"><span class="lvbadge">' + ic('layers') + '</span><span><b>Bộ chủ đề</b><small>' + extraN + ' bộ</small></span></a>';
  tabs += '<a class="lvtab' + (tab === 'mine' ? ' on' : '') + '" href="#/course/mine" style="--c:var(--lv-me)"><span class="lvbadge">' + ic('pen') + '</span><span><b>Bộ của tôi</b><small>' + mineN + ' bộ</small></span></a>';

  var h = '<div class="page"><h1>Lộ trình học</h1><p class="sub">Từ vựng và ngữ pháp sắp xếp theo đúng thứ tự Lektion của giáo trình <b>Menschen</b> A1–B1 và <b>Sicher! aktuell</b> B2 (Hueber). Mỗi bài có thẻ từ, 9 chế độ luyện và bài ngữ pháp liên quan.</p>' +
    '<div class="lvtabs">' + tabs + '</div>';

  if (DD.levels.indexOf(tab) > -1) {
    var lessons = DD.lessonsOf(tab), byM = {};
    lessons.forEach(function (d) { (byM[d.modul] = byM[d.modul] || []).push(d); });
    var cs = DD.stats(DD.cardsOfLevel(tab));
    h += '<div class="card progcard" style="margin:0 0 24px">' + UI.ring(cs.pct, 64, lvColor(tab), null, 11) +
      '<div class="grow"><b>' + DD.levelTitle(tab) + ' · ' + DD.levelInfo[tab].label + '</b><div class="bar thick" style="margin-top:8px"><i style="width:' + (cs.total ? cs.done / cs.total * 100 : 0) + '%"></i><i class="l" style="width:' + (cs.total ? cs.learn / cs.total * 100 : 0) + '%"></i></div>' +
      '<div class="legend"><span><i class="d done"></i>Đã thuộc<b>' + cs.done + '</b></span><span><i class="d learn"></i>Đang học<b>' + cs.learn + '</b></span><span><i class="d"></i>Chưa học<b>' + cs.fresh + '</b></span></div></div>' +
      '<div class="row"><a class="btn sm" href="#/quiz/level-' + tab + '">' + ic('quiz', 'sm') + 'Quiz ' + tab + '</a><a class="btn sm" href="#/grammar?lv=' + tab + '">' + ic('book', 'sm') + 'Ngữ pháp ' + tab + '</a><a class="btn sm" href="#/exam">' + ic('test', 'sm') + 'Kiểm tra ' + tab + '</a></div></div>';
    if (tab === 'B2') h += '<div class="note" style="margin:-8px 0 26px">' + ic('info', 'sm') + '<span><b>Menschen</b> kết thúc ở B1. Cấp <b>B2</b> bám theo 12 Lektion của <b>Sicher! aktuell B2</b> – bộ tiếp nối của cùng nhà xuất bản Hueber (tập B2.1: L1–6, tập B2.2: L7–12). Từ vựng, câu ví dụ, bài ngữ pháp và đề kiểm tra do app tự biên soạn theo chủ đề từng bài, không chép từ sách.</span></div>';
    Object.keys(byM).sort(function (a, b) { return a - b; }).forEach(function (m) {
      var from = byM[m][0].n, to = byM[m][byM[m].length - 1].n;
      h += '<div class="modul"><div class="modhead">' + DD.groupLabel(tab, m) + ' · Lektion ' + from + '–' + to + '</div><div class="lessons">';
      byM[m].forEach(function (d) {
        var st = DD.stats(d.cards);
        h += '<a class="card lesson" href="#/deck/' + enc(d.id) + '" style="--c:' + lvColor(tab) + '">' +
          '<span class="num">' + UI.ring(st.pct, 46, lvColor(tab), '', 10) + '<b>' + d.n + '</b></span>' +
          '<span class="grow"><b class="t dw" lang="de">' + esc(d.title) + '</b><small>' + esc(d.topic) + ' · ' + d.cards.length + ' từ' + (st.due ? ' · <span style="color:var(--accent)">' + st.due + ' cần ôn</span>' : '') + '</small></span>' +
          (st.pct >= 80 ? '<span class="flag" title="Đã thuộc ≥ 80%">' + ic('check', 'sm') + '</span>' : '') + '</a>';
      });
      h += '</div></div>';
    });
    var exs = (DD.examList ? DD.examList() : []).filter(function (x) { return x.level === tab; });
    if (exs.length) {
      h += '<div class="modul"><div class="modhead">Kết thúc chặng ' + tab + '</div><div class="lessons">' + exs.map(function (x) {
        var r = DD.examRecord(x.id);
        return '<a class="card lesson exend" href="#/exam/' + enc(x.id) + '" style="--c:' + lvColor(tab) + '"><span class="num"><span class="si">' + ic('test') + '</span></span>' +
          '<span class="grow"><b class="t">Bài kiểm tra cuối chặng · Đề ' + x.no + '</b><small>' + x.total + ' câu · ' + x.minutes + ' phút · từ vựng, ngữ pháp, đọc, nghe' + (r && r.attempts && r.attempts.length ? ' · cao nhất ' + r.best + '%' : '') + '</small></span>' +
          (r && r.best >= 60 ? '<span class="flag" title="Đã đạt">' + ic('check', 'sm') + '</span>' : '') + '</a>';
      }).join('') + '</div></div>';
    }
  } else {
    var kind = tab === 'mine' ? 'custom' : 'extra';
    var decks = DD.decksOfKind(kind);
    h += '<div class="deckgrid">';
    decks.forEach(function (d) {
      var st = DD.stats(d.cards);
      h += '<a class="card deckcard" href="#/deck/' + enc(d.id) + '"><div class="row" style="gap:6px">' + (d.cefr ? '<span class="tag">' + esc(d.cefr) + '</span>' : '') + (d.topic ? '<span class="tag">' + esc(d.topic) + '</span>' : '') + '</div>' +
        '<h3>' + esc(d.title) + '</h3><p>' + esc(d.description || d.cards.length + ' thẻ') + '</p>' +
        '<div class="foot"><span>' + d.cards.length + ' thẻ</span><div class="bar"><i style="width:' + st.pct + '%"></i></div><span>' + st.pct + '%</span></div></a>';
    });
    if (kind === 'custom') h += '<a class="card deckcard add" href="#/new"><span class="si">' + ic('plus') + '</span><h3>Tạo bộ từ mới</h3><p>Tự nhập hoặc <span style="color:var(--accent)">dán danh sách</span></p></a>';
    h += '</div>';
    if (kind === 'extra') h += '<p class="muted small" style="margin-top:14px">Các bộ chủ đề này là dữ liệu của phiên bản trước (thư mục <code>data/extra</code>). Từ trùng với Lektion dùng chung tiến độ.</p>';
  }
  UI.view.innerHTML = h + '</div>';
};

/* =============================================================== BÀI HỌC */
var MODES = [
  ['learn', 'target', 'Học', 'Trắc nghiệm → tự viết', 'var(--accent)', true],
  ['flash', 'cards', 'Lật thẻ', 'Xem hai mặt, tự đánh giá', 'var(--lv-a1)'],
  ['write', 'pen', 'Viết', 'Gõ từ tiếng Đức', 'var(--lv-x)'],
  ['listen', 'ear', 'Nghe – viết', 'Nghe phát âm, gõ lại', 'var(--lv-b2)'],
  ['match', 'grid', 'Ghép thẻ', 'Thi tính thời gian', 'var(--good)'],
  ['artikel', 'tag', 'der/die/das', 'Luyện giống danh từ', 'var(--lv-a2)'],
  ['verbs', 'verb', 'Động từ', 'Perfekt & Präteritum', 'var(--lv-b1)'],
  ['test', 'test', 'Kiểm tra', 'Bài thi có điểm', 'var(--bad)'],
  ['quiz', 'quiz', 'Quiz', 'Tự luận, có gợi ý', 'var(--lv-me)']
];
V.deck = function (id) {
  var d = DD.getPool(id);
  if (!d) { UI.view.innerHTML = '<div class="page">' + UI.empty('layers', 'Không tìm thấy bộ từ này', 'Có thể bộ từ đã bị xóa hoặc đường dẫn không đúng.', '<a class="btn primary" href="#/">Về trang chủ</a>') + '</div>'; return; }
  var st = DD.stats(d.cards);
  var lvc = d.kind === 'lesson' ? lvColor(d.level) : d.kind === 'custom' ? 'var(--lv-me)' : d.kind === 'extra' ? 'var(--lv-x)' : 'var(--accent)';
  var back = d.kind === 'lesson' ? UI.crumb('#/course/' + d.level, DD.levelTitle(d.level)) : d.kind === 'extra' ? UI.crumb('#/course/extra', 'Bộ chủ đề') : d.kind === 'custom' ? UI.crumb('#/course/mine', 'Bộ của tôi') : UI.crumb('#/practice', 'Luyện tập');
  var h = '<div class="page">' + back + '<div class="deckhead"><div class="grow">' +
    '<div class="deckmeta">' + (d.kind === 'lesson' ? UI.lvTag(d.level, DD.levelTitle(d.level)) + '<span class="tag">' + DD.groupLabel(d.level, d.modul) + ' · Lektion ' + d.n + '</span>' : '<span class="tag">' + esc(DD.poolLabel(d)) + '</span>') +
    (d.topic ? '<span class="tag">' + esc(d.topic) + '</span>' : '') + '<span class="tag">' + st.total + ' thẻ</span></div>' +
    '<h1' + (d.kind === 'lesson' ? ' class="dw dtitle" lang="de"' : '') + '>' + esc(d.title) + '</h1>' + (d.description ? '<p class="sub" style="margin:0">' + esc(d.description) + '</p>' : '') + '</div>' +
    (d.kind === 'custom' ? '<div class="row"><a class="btn sm" href="#/edit/' + enc(d.id) + '">' + ic('edit', 'sm') + 'Sửa</a><button class="btn sm" id="expBtn">' + ic('download', 'sm') + 'Xuất file</button></div>' : '') +
    (d.kind === 'lesson' ? navLessons(d) : '') + '</div>';

  if (!d.cards.length) {
    h += '<div style="margin-top:22px">' + (id === '__due' ? UI.empty('check', 'Không có thẻ nào cần ôn', 'Bạn đã ôn hết các thẻ đến hạn. Quay lại sau nhé!', '<a class="btn primary" href="#/">Về trang chủ</a>')
      : id === '__star' ? UI.empty('star', 'Chưa có từ nào được gắn sao', 'Bấm biểu tượng ngôi sao cạnh một từ để lưu lại ôn riêng.', '<a class="btn primary" href="#/course/A1">Mở lộ trình</a>')
      : id === '__hard' ? UI.empty('target', 'Chưa có từ hay sai', 'Học thêm vài bài – những từ bạn trả lời sai nhiều sẽ xuất hiện ở đây.', '')
      : UI.empty('layers', 'Bộ này chưa có thẻ nào', '', d.kind === 'custom' ? '<a class="btn primary" href="#/edit/' + enc(d.id) + '">Thêm thẻ</a>' : '')) + '</div></div>';
    UI.view.innerHTML = h; return;
  }

  h += '<div class="card progcard">' + UI.ring(st.pct, 70, lvc, null, 11) + '<div class="grow"><div class="row between"><b>Tiến độ của bạn</b><span class="muted small">' + st.seenPct + '% đã gặp</span></div>' +
    '<div class="bar thick" style="margin-top:10px"><i style="width:' + (st.done / st.total * 100) + '%"></i><i class="l" style="width:' + (st.learn / st.total * 100) + '%"></i></div>' +
    '<div class="legend"><span><i class="d done"></i>Đã thuộc<b>' + st.done + '</b></span><span><i class="d learn"></i>Đang học<b>' + st.learn + '</b></span><span><i class="d"></i>Chưa học<b>' + st.fresh + '</b></span>' +
    (st.due ? '<span style="color:var(--accent)">' + ic('repeat', 'sm') + ' Cần ôn<b style="color:inherit">' + st.due + '</b></span>' : '') + '</div></div>' +
    '<a class="btn primary lg" href="#/learn/' + enc(d.id) + '">' + ic('target') + (st.fresh === st.total ? 'Bắt đầu học' : st.due ? 'Ôn ' + st.due + ' từ' : 'Học tiếp') + '</a></div>';

  var nouns = d.cards.filter(function (c) { return c.type === 'noun' && c.plural; }).length;
  var verbs = d.cards.filter(function (c) { return c.forms && c.forms.perf; }).length;
  h += '<div class="modes">';
  MODES.forEach(function (m) {
    if (m[0] === 'artikel' && nouns < 4) return;
    if (m[0] === 'verbs' && verbs < 3) return;
    if ((m[0] === 'match' || m[0] === 'test') && d.cards.length < 4) return;
    if (m[0] === 'listen' && !DD.tts.ok) return;
    h += '<a class="card mode' + (m[5] ? ' main' : '') + '" style="--c:' + m[4] + '" href="#/' + m[0] + '/' + enc(d.id) + '"><span class="mi">' + ic(m[1]) + '</span><span><b>' + m[2] + '</b><small>' + m[3] +
      (m[0] === 'artikel' ? ' · ' + nouns + ' danh từ' : m[0] === 'verbs' ? ' · ' + verbs + ' động từ' : '') + '</small></span></a>';
  });
  h += '</div>';

  if (d.kind !== 'custom' && d.grammar && d.grammar.length) {
    h += '<div class="sechead"><div><h2>' + (d.kind === 'lesson' ? 'Ngữ pháp của bài' : 'Ngữ pháp liên quan') + '</h2><p>' + (d.kind === 'lesson' ? 'Các chủ điểm ngữ pháp được dạy hoặc ôn lại trong Lektion này.' : 'Lý thuyết và bài tập đi kèm bộ từ này.') + '</p></div></div><div class="glinks">';
    d.grammar.forEach(function (gid) { var g = DD.grammarById[gid]; if (g) h += '<a class="glink" href="#/grammar/' + enc(g.id) + '">' + ic('book', 'sm') + esc(g.title) + '</a>'; });
    h += '</div>';
  }

  h += '<div class="sechead"><h2>Từ vựng <span class="muted" style="font-weight:500">(' + d.cards.length + ')</span></h2><div class="toolbar">' +
    '<span class="fwrap">' + ic('search') + '<input class="filterin" id="tq" placeholder="Lọc trong bài…" autocomplete="off"></span>' +
    '<div class="seg" id="tfilter">' + [['all', 'Tất cả'], ['new', 'Chưa học'], ['learn', 'Đang học'], ['done', 'Đã thuộc'], ['star', '★']].map(function (x, i) {
      return '<button data-f="' + x[0] + '"' + (i ? '' : ' class="on"') + '>' + x[1] + '</button>'; }).join('') + '</div>' +
    '<button class="btn sm ghost" id="playAll" title="Đọc lần lượt các từ">' + ic('play', 'sm') + '<span>Nghe cả bài</span></button></div></div>' +
    '<div class="card listcard"><div class="terms" id="terms"></div></div>';
  if (d.kind === 'lesson') h += '<p class="muted tiny" style="margin-top:12px">Từ vựng và câu ví dụ được biên soạn theo chủ đề của Lektion, không sao chép danh sách từ của sách.</p>';
  UI.view.innerHTML = h + '</div>';

  if (d.kind === 'custom') $('#expBtn').onclick = function () { DD.exportDeck(d.id); };
  var filter = 'all', q = '';
  function renderTerms() {
    var fq = U.plain(q);
    var list = d.cards.filter(function (c) {
      var s = DD.status(c.id);
      if (filter === 'star' && !DD.prog(c.id).star) return false;
      if (filter !== 'all' && filter !== 'star' && s !== filter) return false;
      return !fq || U.plain(c.de + ' ' + c.vi).indexOf(fq) > -1;
    });
    var box = $('#terms');
    if (!list.length) { box.innerHTML = '<div class="empty small" style="padding:28px">Không có thẻ nào phù hợp.</div>'; return; }
    box.innerHTML = list.map(function (c) {
      var p = DD.prog(c.id), s = DD.status(c.id), g = UI.grammarLine(c);
      return '<div class="term" data-id="' + esc(c.id) + '"><div><div class="de">' + UI.word(c) + '</div>' + (g ? '<div class="ex">' + esc(g) + '</div>' : '') + '</div>' +
        '<div class="vi">' + esc(c.vi) + (c.ex ? '<div class="ex dex" lang="de">' + esc(c.ex) + '</div>' : '') + '</div>' +
        '<div class="acts">' + (DD.isDue(c.id) ? '<span class="badge due">Cần ôn</span>' : s === 'done' ? '<span class="badge done">Đã thuộc</span>' : s === 'learn' ? '<span class="badge learn">Đang học</span>' : '') +
        '<button class="iconbtn sm" data-say title="Nghe">' + ic('volume') + '</button>' +
        '<button class="iconbtn sm' + (p.star ? ' on' : '') + '" data-star title="Gắn sao">' + ic('star') + '</button></div></div>';
    }).join('');
  }
  $('#terms').onclick = function (e) {
    var row = e.target.closest('.term'); if (!row) return;
    var id2 = row.getAttribute('data-id'), card = DD.cardIndex[id2].card;
    if (e.target.closest('[data-say]')) { DD.tts.speak(card.de, { force: true }); return; }
    if (e.target.closest('[data-star]')) { var on = DD.toggleStar(id2); e.target.closest('[data-star]').classList.toggle('on', !!on); if (filter === 'star') renderTerms(); return; }
    UI.wordModal(id2);
  };
  $$('#tfilter button').forEach(function (b) {
    b.onclick = function () { filter = b.getAttribute('data-f'); $$('#tfilter button').forEach(function (x) { x.classList.toggle('on', x === b); }); renderTerms(); };
  });
  $('#tq').oninput = function () { q = this.value; renderTerms(); };
  var playing = null;
  $('#playAll').onclick = function () {
    var btn = this;
    if (playing) { clearTimeout(playing); playing = null; speechSynthesis.cancel(); btn.querySelector('span').textContent = 'Nghe cả bài'; return; }
    if (!DD.tts.ok) { UI.toast('Trình duyệt không hỗ trợ đọc tiếng Đức.'); return; }
    var i = 0, rows = $$('#terms .term');
    btn.querySelector('span').textContent = 'Dừng';
    (function step() {
      if (i >= rows.length || !document.body.contains(btn)) { playing = null; if (document.body.contains(btn)) btn.querySelector('span').textContent = 'Nghe cả bài'; return; }
      rows.forEach(function (r) { r.style.background = ''; });
      var r = rows[i]; r.style.background = 'var(--accent-soft)'; if (r.scrollIntoView) r.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      var c = DD.cardIndex[r.getAttribute('data-id')].card;
      DD.tts.speak(c.de, { force: true });
      i++; playing = setTimeout(step, 1300 + c.de.length * 60);
    })();
  };
  DD.session = { cleanup: function () { if (playing) clearTimeout(playing); } };
  renderTerms();
};
function navLessons(d) {
  var ls = DD.lessonsOf(d.level), i = ls.indexOf(d);
  var prev = ls[i - 1], next = ls[i + 1];
  return '<div class="row">' + (prev ? '<a class="btn sm ghost" href="#/deck/' + enc(prev.id) + '" title="' + esc(prev.title) + '">' + ic('left', 'sm') + 'L' + prev.n + '</a>' : '') +
    (next ? '<a class="btn sm ghost" href="#/deck/' + enc(next.id) + '" title="' + esc(next.title) + '">L' + next.n + ic('right', 'sm') + '</a>' : '') + '</div>';
}

/* ================================================================ ÔN TẬP */
V.review = function () {
  var due = DD.getPool('__due').cards, star = DD.getPool('__star').cards, hard = DD.getPool('__hard').cards;
  var all = DD.allCards(), seen = all.filter(function (c) { return DD.isSeen(c.id); });
  // dự báo 7 ngày tới
  var fc = [0, 0, 0, 0, 0, 0, 0], now = new Date(); now.setHours(23, 59, 59, 999);
  seen.forEach(function (c) {
    var p = S.cards[c.id]; if (!p) return;
    var diff = Math.floor((p.due - now.getTime()) / 86400000) + 1;
    if (p.due <= now.getTime()) diff = 0;
    if (diff >= 0 && diff < 7) fc[diff]++;
  });
  var max = Math.max.apply(null, fc.concat([1]));
  var wd = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  var h = '<div class="page"><h1>Ôn tập</h1><p class="sub">Thẻ đến hạn được chọn theo lịch ôn giãn cách: trả lời đúng thì thẻ quay lại sau 1, 2, 4, 8, 16, 32, 64 ngày; sai thì quay lại sớm hơn.</p>';
  h += '<div class="herogrid"><div class="hero"><div class="eyebrow">Hôm nay</div><h2>' + (due.length ? due.length + ' từ cần ôn' : 'Không còn từ nào đến hạn') + '</h2>' +
    '<p>' + (due.length ? 'Từ mới sẽ hỏi trắc nghiệm, từ đã quen sẽ yêu cầu tự gõ. Từ sai sẽ được hỏi lại trong lượt.' : seen.length ? 'Tuyệt! Quay lại vào ngày mai hoặc học thêm bài mới.' : 'Bạn chưa học từ nào. Hãy bắt đầu với Lektion 1.') + '</p>' +
    '<div class="row">' + (due.length ? '<a class="btn lg" href="#/learn/__due">' + ic('repeat') + 'Ôn ngay</a><a class="btn lg glass" href="#/flash/__due">' + ic('cards') + 'Lật thẻ</a>' : '<a class="btn lg" href="#/course/' + (S.lastLevel || 'A1') + '">' + ic('map') + 'Mở lộ trình</a>') + '</div></div>';
  h += '<div class="card pad"><b>Dự báo 7 ngày tới</b><div class="bars7">' + fc.map(function (n, i) {
    var dd = new Date(); dd.setDate(dd.getDate() + i);
    return '<div><b>' + (n || '') + '</b><i style="height:' + Math.max(3, n / max * 100) + '%;' + (i ? 'opacity:.55' : '') + '"></i>' + (i ? wd[dd.getDay()] : 'Nay') + '</div>';
  }).join('') + '</div></div></div>';
  h += '<div class="sechead"><h2>Bộ ôn riêng</h2></div><div class="qgrid">' +
    qtile('#/deck/__star', 'star', 'Từ gắn sao (' + star.length + ')', 'Những từ bạn đã đánh dấu', 'var(--star)') +
    qtile('#/deck/__hard', 'target', 'Từ hay sai (' + hard.length + ')', 'Tối đa 60 từ bạn sai nhiều nhất', 'var(--bad)') +
    qtile('#/quiz/__due', 'quiz', 'Quiz thẻ đến hạn', 'Ôn bằng cách gõ đáp án', 'var(--lv-a1)') +
    qtile('#/match/__hard', 'grid', 'Ghép thẻ từ hay sai', 'Ôn nhanh dạng trò chơi', 'var(--good)') +
    qtile('#/gpractice/wrong', 'book', 'Câu ngữ pháp hay sai (' + DD.gWrongItems().length + ')', 'Làm lại các câu ngữ pháp từng sai', 'var(--lv-b1)') + '</div></div>';
  UI.view.innerHTML = h;
};

/* =============================================================== LUYỆN TẬP */
V.practice = function () {
  var h = '<div class="page"><h1>Luyện tập</h1><p class="sub">Chọn kiểu luyện. Mỗi kiểu đều cho phép chọn nguồn từ: một Lektion, cả cấp độ, hoặc từ đang ôn.</p>';
  h += '<div class="qgrid">' +
    qtile('#/quiz', 'quiz', 'Quiz tự luận', 'Chọn nhiều bài, gõ đáp án, gợi ý từng chữ', 'var(--lv-a1)') +
    qtile('#/gpractice', 'book', 'Luyện ngữ pháp', 'Câu viết sẵn + câu tự sinh, ôn câu sai', 'var(--lv-b2)') +
    qtile('#/artikel', 'tag', 'der · die · das', 'Luyện giống danh từ với chuỗi điểm', 'var(--lv-a2)') +
    qtile('#/verbs', 'verb', 'Động từ bất quy tắc', 'Gõ dạng Perfekt / Präteritum', 'var(--lv-b1)') +
    (DD.tts.ok ? qtile('#/listen/__all', 'ear', 'Nghe – viết', 'Chép chính tả từ nghe được', 'var(--lv-b2)') : '') +
    qtile('#/match/__all', 'grid', 'Ghép thẻ ngẫu nhiên', '6 cặp Đức – Việt, tính giờ', 'var(--good)') +
    qtile('#/flash/__all', 'shuffle', 'Lật thẻ ngẫu nhiên', 'Toàn bộ từ vựng, trộn ngẫu nhiên', 'var(--lv-x)') + '</div>';
  h += '<div class="sechead"><div><h2>Luyện theo cấp độ</h2><p>Gộp toàn bộ từ của một cấp độ.</p></div></div><div class="lvcards">';
  DD.levels.forEach(function (lv) {
    var n = DD.cardsOfLevel(lv).length;
    h += '<div class="card lvcard" style="--c:' + lvColor(lv) + '"><div class="row between"><span class="big">' + lv + '</span><span class="tag">' + n + ' từ</span></div>' +
      '<div class="row" style="gap:6px">' + [['learn', 'Học'], ['test', 'Kiểm tra'], ['artikel', 'der/die/das'], ['verbs', 'Động từ'], ['quiz', 'Quiz']].map(function (m) {
        return '<a class="btn sm" href="#/' + m[0] + '/level-' + lv + '">' + m[1] + '</a>'; }).join('') + '</div></div>';
  });
  h += '</div></div>';
  UI.view.innerHTML = h;
};

/* =============================================================== NGỮ PHÁP */
V.grammar = function (id, params) {
  if (id) return lesson(id);
  var lv = (params && params.lv) || 'all';
  var h = '<div class="page"><h1>Ngữ pháp</h1><p class="sub">' + DD.grammar.length + ' bài theo tiến trình A1 → B2 với ' + DD.grammar.reduce(function (a, g) { return a + g.exercises.length; }, 0) + ' câu luyện viết sẵn (trắc nghiệm, điền từ, sắp xếp câu, đúng/sai) và câu tự sinh không giới hạn.</p>' +
    gpHero() +
    '<div class="chips" id="gchips">' + [['all', 'Tất cả']].concat(DD.levels.map(function (l) { return [l, l]; })).map(function (c) {
      return '<button class="chip' + (lv === c[0] ? ' on' : '') + '" data-lv="' + c[0] + '">' + (c[0] !== 'all' ? '<span class="dot" style="background:' + lvColor(c[0]) + '"></span>' : '') + c[1] + '</button>'; }).join('') + '</div>';
  DD.levels.forEach(function (L) {
    if (lv !== 'all' && lv !== L) return;
    var list = DD.grammar.filter(function (g) { return g.level === L; });
    h += '<div class="sechead"><h2>' + L + ' · ' + DD.levelInfo[L].label + '</h2><span class="muted small">' + list.length + ' bài</span></div><div class="deckgrid">';
    list.forEach(function (g) {
      var m = DD.gMastery(g);
      h += '<a class="card gcard" href="#/grammar/' + enc(g.id) + '"><div class="row between">' + UI.lvTag(g.level) + (m.pct >= 80 ? '<span class="tag good">' + ic('check', 'sm') + 'Thành thạo</span>' : m.wrong ? '<span class="tag warn">' + m.wrong + ' câu sai</span>' : '') + '</div>' +
        '<h3>' + esc(g.title) + '</h3><p>' + esc(g.summary) + '</p>' +
        '<div class="foot" style="gap:10px"><span class="small muted" style="white-space:nowrap">' + m.done + '/' + m.total + ' câu</span><div class="bar" style="flex:1"><i style="width:' + m.pct + '%"></i></div><span class="small muted">' + m.pct + '%</span></div></a>';
    });
    h += '</div>';
  });
  UI.view.innerHTML = h + '</div>';
  $$('#gchips .chip').forEach(function (b) { b.onclick = function () { location.hash = '#/grammar' + (b.getAttribute('data-lv') === 'all' ? '' : '?lv=' + b.getAttribute('data-lv')); }; });
};
function gpHero() {
  var wrong = DD.gWrongItems().length, total = 0, done = 0;
  DD.grammar.forEach(function (g) { var m = DD.gMastery(g); total += m.total; done += m.done; });
  return '<div class="herogrid" style="margin-bottom:22px"><div class="hero"><div class="eyebrow">Luyện ngữ pháp</div><h2>Luyện từng câu, nhớ lâu hơn</h2>' +
    '<p>Chọn bài hoặc cả cấp độ; câu sai được hỏi lại và lưu để ôn. Mỗi lượt có thêm câu tự sinh từ bảng ngữ pháp và từ vựng.</p>' +
    '<div class="row"><a class="btn lg" href="#/gpractice">' + ic('sparkle') + 'Bắt đầu luyện</a>' + (wrong ? '<a class="btn lg glass" href="#/gpractice/wrong">' + ic('repeat') + 'Ôn ' + wrong + ' câu sai</a>' : '') + '</div></div>' +
    '<div class="card goalbox"><div class="top">' + UI.ring(total ? Math.round(done / total * 100) : 0, 86, 'var(--accent)', null, 11) +
    '<div><b style="font-size:16px">Tiến độ ngữ pháp</b><div class="muted small">' + done + ' / ' + total + ' câu viết sẵn đã làm đúng</div></div></div>' +
    '<div class="row" style="gap:6px">' + DD.levels.map(function (L) { return '<a class="btn sm" href="#/gpractice/level-' + L + '">Luyện cả ' + L + '</a>'; }).join('') + '</div></div></div>';
}
function lesson(id) {
  var g = DD.grammarById[id];
  if (!g) { UI.view.innerHTML = '<div class="page">' + UI.empty('book', 'Không tìm thấy bài ngữ pháp này', '', '<a class="btn primary" href="#/grammar">Tất cả bài ngữ pháp</a>') + '</div>'; return; }
  var list = DD.grammar, idx = g.index;
  var rel = (g.lektion || []).map(function (l) { var p = l.split('-'); return DD.deckById[p[0].toLowerCase() + '-l' + U.pad(p[1])]; }).filter(Boolean);
  var h = '<div class="page narrow">' + UI.crumb('#/grammar', 'Ngữ pháp') +
    '<div class="deckmeta">' + UI.lvTag(g.level) + '<span class="tag">Bài ' + (idx + 1) + ' / ' + list.length + '</span></div>' +
    '<h1>' + esc(g.title) + '</h1><p class="sub">' + esc(g.summary) + '</p>';
  var gm = DD.gMastery(g);
  h += '<div class="card progcard" style="margin:-6px 0 18px">' + UI.ring(gm.pct, 58, lvColor(g.level), null, 11) +
    '<div class="grow"><b>Mức thành thạo</b><div class="muted small">' + gm.done + ' / ' + gm.total + ' câu viết sẵn đã làm đúng' + (gm.wrong ? ' · <span style="color:var(--bad)">' + gm.wrong + ' câu đang sai</span>' : '') + (gm.tries ? ' · ' + gm.tries + ' lượt trả lời' : '') + '</div></div>' +
    '<div class="row"><a class="btn primary" href="#/gpractice/' + enc(g.id) + '">' + ic('sparkle', 'sm') + 'Luyện ' + (S.settings.gN || 15) + ' câu</a>' +
    (gm.wrong ? '<a class="btn" href="#/gpractice/' + enc(g.id) + '?n=' + Math.max(gm.wrong, 5) + '">' + ic('repeat', 'sm') + 'Ôn câu sai</a>' : '') + '</div></div>';
  if (rel.length) h += '<div class="glinks" style="margin:-8px 0 20px">' + rel.map(function (d) { return '<a class="glink" href="#/deck/' + enc(d.id) + '">' + ic('layers', 'sm') + d.level + ' · L' + d.n + ': ' + esc(d.title) + '</a>'; }).join('') + '</div>';
  if ((g.sections || []).length > 2) h += '<div class="toc">' + g.sections.map(function (s, i) { return s.heading ? '<a href="#/grammar/' + enc(id) + '" data-jump="s' + i + '">' + esc(s.heading) + '</a>' : ''; }).join('') + (g.exercises && g.exercises.length ? '<a href="#/grammar/' + enc(id) + '" data-jump="exs">Bài tập</a>' : '') + '</div>';
  h += '<div class="lessonbody">';
  (g.sections || []).forEach(function (s, i) {
    h += '<div class="card sect" id="s' + i + '">' + (s.heading ? '<h3>' + esc(s.heading) + '</h3>' : '') + UI.md(s.body) + UI.table(s.table) +
      (s.tip ? '<div class="tip">' + ic('bulb') + '<div>' + UI.inl(s.tip) + '</div></div>' : '') + '</div>';
  });
  h += '</div>';
  var ex = g.exercises || [];
  if (ex.length) {
    h += '<div class="sechead" id="exs"><div><h2>Bài tập</h2><p>Làm lần lượt từng câu bên dưới, hoặc <a href="#/gpractice/' + enc(g.id) + '">luyện từng câu một</a> với câu tự sinh không giới hạn.</p></div><div class="row"><span class="muted small" id="exScore">' + ex.length + ' câu</span><button class="btn sm ghost hide" id="exRedoWrong">' + ic('repeat', 'sm') + 'Làm lại câu sai</button><button class="btn sm ghost hide" id="exReset">' + ic('repeat', 'sm') + 'Làm lại tất cả</button></div></div><div class="lessonbody" id="exbox"></div>' +
      '<div class="card pad row between" style="max-width:840px;margin-top:6px"><span><b>Muốn luyện thêm?</b><span class="muted small" style="display:block">Mỗi lượt chọn câu khác nhau, ưu tiên câu bạn từng sai' + (DD.gHasAuto(g.id) ? ', kèm câu tự sinh từ bảng và từ vựng' : '') + '.</span></span><a class="btn primary" href="#/gpractice/' + enc(g.id) + '">' + ic('sparkle', 'sm') + 'Luyện tiếp</a></div>';
  }
  h += '<div class="lessonnav">' +
    (idx > 0 ? '<a class="card navcard" href="#/grammar/' + enc(list[idx - 1].id) + '"><small>' + ic('left', 'sm') + 'Bài trước</small><b>' + esc(list[idx - 1].title) + '</b></a>' : '') +
    (idx < list.length - 1 ? '<a class="card navcard next" href="#/grammar/' + enc(list[idx + 1].id) + '"><small>Bài tiếp theo' + ic('right', 'sm') + '</small><b>' + esc(list[idx + 1].title) + '</b></a>' : '') + '</div></div>';
  UI.view.innerHTML = h;
  $$('[data-jump]').forEach(function (a) { a.onclick = function (e) { e.preventDefault(); var t = document.getElementById(a.getAttribute('data-jump')); if (t) t.scrollIntoView({ behavior: 'smooth' }); }; });
  if (ex.length) {
    var renderEx = function (opts) {
      DD.exercises($('#exbox'), ex, function (right, total) {
        S.grammarDone = S.grammarDone || {};
        S.grammarDone[g.id] = right + '/' + total; DD.save();
        if (right === total) UI.confetti();
      }, function (n, right, total) {
        $('#exScore').textContent = n ? (n === total ? 'Đúng ' + right + ' / ' + total : 'Đã làm ' + n + '/' + total + ' · đúng ' + right) : total + ' câu';
        $('#exReset').classList.toggle('hide', !n);
        $('#exRedoWrong').classList.toggle('hide', n - right < 1);
      }, g.id, opts);
    };
    renderEx();
    var toEx = function () { var t = document.getElementById('exs'); if (t) t.scrollIntoView(); };
    $('#exReset').onclick = function () { renderEx({ fresh: true }); toEx(); };
    $('#exRedoWrong').onclick = function () { renderEx({ freshWrong: true }); toEx(); };
  }
}

/* Bộ bài tập: choice / fill / order / tf
   Mỗi câu viết sẵn có khóa e.key ("idBài#số"). Kết quả lần làm gần nhất lưu trong S.gq
   (DD.gGet) → khi mở lại trang, câu đã làm được hiện lại đúng như lúc làm.
   opts.fresh = true: làm lại tất cả · opts.freshWrong = true: làm lại các câu sai */
DD.exercises = function (box, ex, onDone, onStep, gid, opts) {
  opts = opts || {};
  var answered = {}, okSet = {};
  function isOpt(e) { return e.type === 'choice' || e.type === 'tf'; }
  function saved(e) {
    if (opts.fresh || !e.key || !DD.gGet) return null;
    var r = DD.gGet(e.key);
    if (!r || (opts.freshWrong && !r.r)) return null;
    return r;
  }
  function when(t) {
    var d = new Date(t), now = new Date();
    var hm = ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);
    return d.toDateString() === now.toDateString() ? 'hôm nay ' + hm : d.toLocaleDateString('vi-VN');
  }
  function fbHTML(e, ok, r, i) {
    var skipped = r && r.a === '';
    return (ok ? '<b style="color:var(--good)">Đúng.</b> '
      : '<b style="color:var(--bad)">' + (skipped ? 'Bỏ qua. ' : '') + (isOpt(e) ? 'Chưa đúng.' : 'Đáp án: ' + esc(e.answer) + '.') + '</b> ') +
      UI.inl(e.explain || '') +
      '<div class="exmeta">' + (r && r.t ? '<span>' + ic('clock', 'sm') + 'Đã làm ' + when(r.t) + '</span>' : '') +
      '<button class="btn sm ghost" data-retry="' + i + '">' + ic('repeat', 'sm') + 'Làm lại câu này</button></div>';
  }
  function itemHTML(e, i, r) {
    var done = !!r, ok = done && !!r.r, given = done && r.a != null ? r.a : null;
    var qhtml = e.type === 'tf' ? '<span class="muted small">Câu sau đúng hay sai ngữ pháp?</span><br>„' + esc(e.q) + '“' : UI.inl(e.q).replace(/___/g, '<span style="color:var(--accent)">___</span>');
    var h = '<div class="card ex-item' + (done ? (ok ? ' good' : ' bad') : '') + '" id="exI' + i + '"><div class="q"><span class="qn">' + (i + 1) + '</span><div>' + qhtml + '</div></div>';
    if (isOpt(e)) {
      var pick = given != null ? (e.options || []).indexOf(given) : -1;
      h += '<div class="opts">' + (e.options || []).map(function (o, j) {
        var cls = done ? (j === e.answer ? ' good' : j === pick && !ok ? ' bad' : '') : '';
        return '<button class="opt' + cls + '" data-ex="' + i + '" data-j="' + j + '"' + (done ? ' disabled' : '') + '><span class="k">' + String.fromCharCode(65 + j) + '</span><span>' + esc(o) + '</span></button>'; }).join('') + '</div>';
    } else if (e.type === 'order') {
      if (done) {
        h += '<div class="wo-line ' + (ok ? 'good' : 'bad') + '" id="woL' + i + '">' + (given ? given.split(' ').map(function (w) { return '<span class="wo-chip">' + esc(w) + '</span>'; }).join('') : '<span class="muted small" style="padding:0 6px">(đã làm trước đây)</span>') + '</div>';
      } else {
        var words = e.words.map(function (w, k) { return { w: w, k: k }; });
        var sh = U.shuffle(words); if (sh.map(function (x) { return x.w; }).join(' ') === e.words.join(' ') && words.length > 1) sh = sh.slice(1).concat(sh[0]);
        h += '<div class="wo-line" id="woL' + i + '"></div><div class="wo-bank" id="woB' + i + '">' + sh.map(function (x) { return '<button class="wo-chip" data-wo="' + i + '" data-k="' + x.k + '">' + esc(x.w) + '</button>'; }).join('') + '</div>' +
          '<div class="row" style="margin-top:12px"><button class="btn primary sm" data-woc="' + i + '">Kiểm tra</button><button class="btn sm ghost" data-wor="' + i + '">Xóa</button></div>';
      }
    } else {
      h += '<div class="qz-ans"><input class="answerin' + (done ? (ok ? ' good' : ' bad') : '') + '" id="gx' + i + '" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + (done && given == null ? '(đã làm trước đây)' : 'Điền vào chỗ trống') + '"' +
        (done ? ' readonly value="' + esc(given || '') + '"' : '') + '><button class="btn primary" data-exf="' + i + '"' + (done ? ' disabled' : '') + '>Kiểm tra</button></div>' + (done ? '' : UI.umlautBar('gx' + i, true));
    }
    h += '<div class="exp" id="gfb' + i + '">' + (done ? fbHTML(e, ok, r, i) : '') + '</div></div>';
    return h;
  }
  function step() {
    var n = 0, right = 0;
    Object.keys(answered).forEach(function (k) { n++; if (okSet[k]) right++; });
    if (onStep) onStep(n, right, ex.length);
    return { n: n, right: right };
  }
  function mark(i, ok, given) {
    if (answered[i]) return;
    answered[i] = 1; okSet[i] = ok;
    var e = ex[i];
    if (DD.gRecord) DD.gRecord(e.key, gid, ok, given);
    var r = DD.gGet && e.key ? DD.gGet(e.key) : { t: Date.now(), a: given };
    var item = box.querySelector('#exI' + i); item.classList.remove('good', 'bad'); item.classList.add(ok ? 'good' : 'bad');
    box.querySelector('#gfb' + i).innerHTML = fbHTML(e, ok, r, i);
    wireRetry(i);
    var c = step();
    if (c.n === ex.length && onDone) onDone(c.right, ex.length);
  }
  function wireRetry(i) {
    var b = box.querySelector('[data-retry="' + i + '"]');
    if (b) b.onclick = function () {
      delete answered[i]; delete okSet[i];
      var old = box.querySelector('#exI' + i), tmp = document.createElement('div');
      tmp.innerHTML = itemHTML(ex[i], i, null);
      var fresh = tmp.firstChild; old.parentNode.replaceChild(fresh, old);
      wireItem(i); UI.wireUmlauts(fresh); step();
      var f = fresh.querySelector('input,.opt,.wo-chip'); if (f && f.focus) f.focus({ preventScroll: true });
    };
  }
  function wireItem(i) {
    var e = ex[i], item = box.querySelector('#exI' + i);
    wireRetry(i);
    if (answered[i]) return;
    item.querySelectorAll('[data-ex]').forEach(function (b) {
      b.onclick = function () {
        if (answered[i]) return;
        var j = +b.getAttribute('data-j'), ok = j === e.answer;
        item.querySelectorAll('.opt').forEach(function (x, k) {
          if (k === e.answer) x.classList.add('good');
          if (k === j && !ok) x.classList.add('bad');
          x.disabled = true;
        });
        mark(i, ok, e.options[j]);
      };
    });
    var fb = item.querySelector('[data-exf]');
    if (fb) {
      var inp = item.querySelector('#gx' + i);
      fb.onclick = function () {
        if (answered[i]) return;
        if (!inp.value.trim()) { inp.focus(); return; }
        var acc = (e.accept && e.accept.length ? e.accept.concat([e.answer]) : [e.answer]).map(U.fold);
        var ok = acc.indexOf(U.fold(inp.value)) > -1;
        inp.classList.add(ok ? 'good' : 'bad'); inp.readOnly = true; fb.disabled = true;
        mark(i, ok, inp.value.trim());
      };
      inp.onkeydown = function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); fb.click(); } };
    }
    var bank = item.querySelector('.wo-bank');
    if (bank) {
      var line = item.querySelector('#woL' + i);
      bank.onclick = function (ev) {
        var chip = ev.target.closest('.wo-chip'); if (!chip || answered[i] || chip.classList.contains('used')) return;
        chip.classList.add('used');
        var c = document.createElement('button'); c.className = 'wo-chip'; c.textContent = chip.textContent; c._src = chip;
        line.appendChild(c);
      };
      line.onclick = function (ev) {
        var c = ev.target.closest('.wo-chip'); if (!c || answered[i] || !c._src) return;
        c._src.classList.remove('used'); c.remove();
      };
      item.querySelector('[data-wor]').onclick = function () { if (answered[i]) return; line.innerHTML = ''; bank.querySelectorAll('.wo-chip').forEach(function (c) { c.classList.remove('used'); }); };
      item.querySelector('[data-woc]').onclick = function () {
        if (answered[i]) return;
        var got = Array.prototype.map.call(line.children, function (c) { return c.textContent; }).join(' ');
        if (!got) return;
        var ok = U.fold(got) === U.fold(e.answer);
        line.classList.add(ok ? 'good' : 'bad');
        this.disabled = true;
        mark(i, ok, got);
      };
    }
  }

  var h = '';
  ex.forEach(function (e, i) {
    var r = saved(e);
    if (r) { answered[i] = 1; okSet[i] = !!r.r; }
    h += itemHTML(e, i, r);
  });
  box.innerHTML = h;
  UI.wireUmlauts(box);
  ex.forEach(function (e, i) { wireItem(i); });
  step();
};

/* =============================================================== TỪ ĐIỂN */
V.words = function (arg, params) {
  var q = (params && params.q) || '', lv = 'all', type = 'all', status = 'all', sort = 'course', limit = 150;
  var h = '<div class="page"><h1>Từ điển</h1><p class="sub">Toàn bộ ' + DD.allCards().length + ' từ trong ứng dụng. Gõ tiếng Đức hoặc tiếng Việt (không dấu cũng được), bấm vào từ để xem chi tiết.</p>' +
    '<div class="card pad" style="margin-bottom:14px"><div class="toolbar"><span class="fwrap grow">' + ic('search') + '<input class="filterin" style="width:100%" id="wq" placeholder="Tìm từ…" value="' + esc(q) + '" autocomplete="off"></span>' +
    '<select class="input" id="wlv" style="width:auto;height:36px"><option value="all">Mọi cấp độ</option>' + DD.levels.map(function (l) { return '<option value="' + l + '">' + l + '</option>'; }).join('') + '<option value="X">Bộ chủ đề / của tôi</option></select>' +
    '<select class="input" id="wty" style="width:auto;height:36px"><option value="all">Mọi loại từ</option><option value="noun">Danh từ</option><option value="verb">Động từ</option><option value="word">Tính từ / trạng từ…</option><option value="phrase">Cụm từ / câu</option></select>' +
    '<select class="input" id="wst" style="width:auto;height:36px"><option value="all">Mọi trạng thái</option><option value="new">Chưa học</option><option value="learn">Đang học</option><option value="done">Đã thuộc</option><option value="due">Cần ôn</option><option value="star">Gắn sao</option></select>' +
    '<select class="input" id="wso" style="width:auto;height:36px"><option value="course">Thứ tự giáo trình</option><option value="az">A → Z (không mạo từ)</option><option value="hard">Sai nhiều nhất</option></select></div></div>' +
    '<div class="row between" style="margin-bottom:10px"><span class="muted small" id="wcount"></span><button class="btn sm" id="wquiz">' + ic('quiz', 'sm') + 'Quiz với kết quả lọc</button></div>' +
    '<div class="card listcard"><div class="terms" id="wlist"></div></div><div class="row center" style="margin-top:14px"><button class="btn" id="wmore">Xem thêm</button></div></div>';
  UI.view.innerHTML = h;
  var current = [];
  function compute() {
    var fq = U.plain(q);
    var list = DD.allCards().filter(function (c) {
      if (lv !== 'all') { var L = DD.levelOfCard(c.id); if (lv === 'X' ? L : L !== lv) return false; }
      if (type !== 'all' && c.type !== type) return false;
      if (status === 'star') { if (!DD.prog(c.id).star) return false; }
      else if (status === 'due') { if (!DD.isDue(c.id)) return false; }
      else if (status !== 'all' && DD.status(c.id) !== status) return false;
      if (fq) { var hay = U.plain(c.de + ' ' + c.vi); if (hay.indexOf(fq) < 0) return false; }
      return true;
    });
    if (sort === 'az') list.sort(function (a, b) { return U.fold(a.bare || a.de).localeCompare(U.fold(b.bare || b.de)); });
    if (sort === 'hard') list.sort(function (a, b) { return (DD.prog(b.id).no || 0) - (DD.prog(a.id).no || 0); });
    if (fq) list.sort(function (a, b) {
      var sa = U.plain(a.bare || a.de) === fq || U.plain(a.vi) === fq ? 0 : 1, sb = U.plain(b.bare || b.de) === fq || U.plain(b.vi) === fq ? 0 : 1;
      return sa - sb;
    });
    current = list;
  }
  function render() {
    var list = current.slice(0, limit);
    $('#wcount').textContent = current.length + ' từ';
    $('#wmore').classList.toggle('hide', current.length <= limit);
    $('#wquiz').disabled = !current.length;
    $('#wlist').innerHTML = list.length ? list.map(function (c) {
      var s = DD.status(c.id), L = DD.levelOfCard(c.id), g = UI.grammarLine(c), p = DD.prog(c.id);
      return '<div class="term" data-id="' + esc(c.id) + '"><div><div class="de">' + UI.word(c) + '</div>' + (g ? '<div class="ex">' + esc(g) + '</div>' : '') + '</div>' +
        '<div class="vi">' + esc(c.vi) + '</div><div class="acts">' + (L ? UI.lvTag(L) : '') + (s === 'done' ? '<span class="badge done" style="margin-left:6px">Đã thuộc</span>' : s === 'learn' ? '<span class="badge learn" style="margin-left:6px">Đang học</span>' : '') +
        '<button class="iconbtn sm" data-say title="Nghe">' + ic('volume') + '</button><button class="iconbtn sm' + (p.star ? ' on' : '') + '" data-star title="Gắn sao">' + ic('star') + '</button></div></div>';
    }).join('') : '<div class="empty small" style="padding:30px">Không có từ nào phù hợp.</div>';
  }
  function update() { limit = 150; compute(); render(); }
  $('#wlist').onclick = function (e) {
    var row = e.target.closest('.term'); if (!row) return;
    var id = row.getAttribute('data-id'), c = DD.cardIndex[id].card;
    if (e.target.closest('[data-say]')) { DD.tts.speak(c.de, { force: true }); return; }
    if (e.target.closest('[data-star]')) { var on = DD.toggleStar(id); e.target.closest('[data-star]').classList.toggle('on', !!on); return; }
    UI.wordModal(id);
  };
  var t = null;
  $('#wq').oninput = function () { q = this.value; clearTimeout(t); t = setTimeout(update, 120); };
  $('#wlv').onchange = function () { lv = this.value; update(); };
  $('#wty').onchange = function () { type = this.value; update(); };
  $('#wst').onchange = function () { status = this.value; update(); };
  $('#wso').onchange = function () { sort = this.value; update(); };
  $('#wmore').onclick = function () { limit += 150; render(); };
  $('#wquiz').onclick = function () { DD.tempPool = { id: '__tmp', title: 'Từ đã lọc', cards: current.slice(0, 200), virtual: true }; location.hash = '#/quiz/__tmp'; };
  update();
  if (!q) setTimeout(function () { var i = $('#wq'); if (i && window.innerWidth > 960) i.focus(); }, 50);
};

/* =============================================================== TIẾN ĐỘ */
V.stats = function () {
  var all = DD.allCards(), st = DD.stats(all);
  var ans = 0, ok = 0;
  Object.keys(S.days).forEach(function (k) { ans += S.days[k].n || 0; ok += S.days[k].ok || 0; });
  var acc = ans ? Math.round(ok / ans * 100) : 0;
  var h = '<div class="page"><h1>Tiến độ học</h1><p class="sub">Mọi tiến độ được lưu ngay trong trình duyệt này. Hãy tải bản sao lưu định kỳ để không bị mất.</p>' +
    '<div class="stats">' + UI.statTile('flame', 'orange', DD.streak() + ' ngày', 'Chuỗi hiện tại · kỷ lục ' + DD.bestStreak()) +
    UI.statTile('check', 'green', st.done, 'Từ đã thuộc') + UI.statTile('target', '', st.learn, 'Đang học') +
    UI.statTile('repeat', 'red', st.due, 'Cần ôn hôm nay') + UI.statTile('chart', 'grey', acc + '%', 'Độ chính xác · ' + ans + ' lượt') + '</div>';
  // heatmap 1 năm
  var heat = '', total = 0, start = new Date(); start.setDate(start.getDate() - 364);
  var pad = start.getDay(); // căn theo thứ trong tuần
  for (var p = 0; p < pad; p++) heat += '<i class="x"></i>';
  for (var i = 0; i < 365; i++) {
    var dd = new Date(start); dd.setDate(start.getDate() + i);
    var rec = S.days[U.dayKey(dd)], n = rec ? rec.n : 0; total += n;
    var lvl = n === 0 ? '' : n < 10 ? 'l1' : n < 30 ? 'l2' : n < 60 ? 'l3' : 'l4';
    heat += '<i class="' + lvl + '" title="' + dd.toLocaleDateString('vi-VN') + ': ' + n + ' lượt"></i>';
  }
  h += '<div class="sechead"><h2>Hoạt động 12 tháng qua</h2><span class="muted small">' + total + ' lượt trả lời</span></div>' +
    '<div class="card pad"><div class="heat">' + heat + '</div><div class="heatlegend">Ít<i></i><i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i>Nhiều</div></div>';
  // theo cấp độ & bài
  h += '<div class="sechead"><h2>Theo Lektion</h2></div>';
  DD.levels.forEach(function (lv) {
    h += '<div class="card listcard" style="margin-bottom:12px"><div class="listrow" style="background:var(--surface-2)"><b style="color:' + lvColor(lv) + '">' + DD.levelTitle(lv) + '</b><span class="muted small" style="margin-left:auto">' + DD.stats(DD.cardsOfLevel(lv)).pct + '% đã thuộc</span></div>';
    DD.lessonsOf(lv).forEach(function (d) {
      var s2 = DD.stats(d.cards);
      if (!s2.done && !s2.learn) return;
      h += '<a class="listrow" href="#/deck/' + enc(d.id) + '" style="display:block"><div class="row between" style="margin-bottom:6px"><span><b>L' + d.n + '</b> · ' + esc(d.title) + '</span><span class="muted small">' + s2.done + '/' + s2.total + (s2.due ? ' · ' + s2.due + ' cần ôn' : '') + '</span></div>' +
        '<div class="bar"><i style="width:' + (s2.done / s2.total * 100) + '%"></i><i class="l" style="width:' + (s2.learn / s2.total * 100) + '%"></i></div></a>';
    });
    h += '</div>';
  });
  h += '<div class="sechead"><h2>Dữ liệu</h2></div><div class="card pad"><div class="row">' +
    '<button class="btn sm" id="bk">' + ic('download', 'sm') + 'Tải bản sao lưu (.json)</button>' +
    '<label class="btn sm">' + ic('upload', 'sm') + 'Khôi phục từ file<input type="file" id="rs" accept=".json,application/json" class="sr"></label>' +
    '<button class="btn sm danger" id="rp">' + ic('trash', 'sm') + 'Xóa toàn bộ tiến độ</button></div>' +
    '<p class="muted small" style="margin-top:10px">Bản sao lưu gồm tiến độ, bộ từ tự tạo và cài đặt. Dùng nó để chuyển dữ liệu sang máy hoặc trình duyệt khác.</p></div></div>';
  UI.view.innerHTML = h;
  $('#bk').onclick = DD.backup;
  $('#rs').onchange = function () { DD.restore(this.files[0]); this.value = ''; };
  $('#rp').onclick = function () {
    UI.confirm('Xóa toàn bộ tiến độ?', 'Lịch sử học, sao, kỷ lục, kết quả ngữ pháp và bài kiểm tra sẽ bị xóa. Bộ từ tự tạo và cài đặt vẫn được giữ. Không thể hoàn tác.', 'Xóa tiến độ', function () {
      S.cards = {}; S.days = {}; S.best = {}; S.grammarDone = {}; S.gq = {}; S.gstat = {}; S.exams = {};
      ['deutschdeck.exam', 'deutschdeck.gpsession'].forEach(function (k) { try { localStorage.removeItem(k); } catch (e) {} });
      DD.save(true); UI.toast('Đã xóa tiến độ'); UI.route();
    }, true);
  };
};
DD.backup = function () {
  DD.download('deutschdeck-sao-luu-' + U.dayKey() + '.json', JSON.stringify(S, null, 1), 'application/json');
  S.lastBackup = Date.now(); DD.save();
};
DD.restore = function (file) {
  if (!file) return;
  var r = new FileReader();
  r.onload = function () {
    try {
      var data = JSON.parse(r.result);
      if (!data || typeof data !== 'object' || !data.cards) throw new Error('File không đúng định dạng');
      UI.confirm('Khôi phục dữ liệu?', 'Tiến độ hiện tại sẽ được thay bằng dữ liệu trong file “' + esc(file.name) + '”.', 'Khôi phục', function () {
        if (!data.v) { localStorage.setItem('deutschdeck.v1', JSON.stringify(data)); DD.replaceState({}); DD.migrate(); }
        else DD.replaceState(data);
        DD.build(); DD.applyIdMoves(); UI.applyTheme(); UI.toast('Đã khôi phục dữ liệu'); UI.route();
      });
    } catch (e) { UI.toast('Không đọc được file: ' + e.message); }
  };
  r.readAsText(file);
};
DD.download = function (name, text, type) {
  var blob = new Blob([text], { type: type || 'text/plain;charset=utf-8' });
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 800);
};

/* ================================================================ CÀI ĐẶT */
V.settings = function () {
  var g = S.settings;
  function seg(id, cur, opts) {
    return '<div class="seg" id="' + id + '">' + opts.map(function (o) { return '<button data-v="' + o[0] + '"' + (String(cur) === String(o[0]) ? ' class="on"' : '') + '>' + o[1] + '</button>'; }).join('') + '</div>';
  }
  var voices = DD.tts.voices();
  var h = '<div class="page narrow"><h1>Cài đặt</h1><p class="sub">Thay đổi được áp dụng và lưu ngay.</p>' +
    '<div class="grouptitle">Học tập</div><div class="card setgroup">' +
    '<div class="switchrow"><div><b>Hướng hỏi mặc định</b><small>Dùng cho Lật thẻ, Học và Kiểm tra</small></div>' + seg('sDir', g.dir, [['de-vi', 'Đức → Việt'], ['vi-de', 'Việt → Đức'], ['mixed', 'Trộn']]) + '</div>' +
    '<div class="switchrow"><div><b>Số thẻ mỗi lượt Học</b><small>Ưu tiên thẻ đến hạn → đang học → mới</small></div>' + seg('sRound', g.roundSize, [[10, '10'], [15, '15'], [20, '20'], [0, 'Tất cả']]) + '</div>' +
    '<div class="switchrow"><div><b>Mục tiêu mỗi ngày</b><small>Số lượt trả lời để hoàn thành ngày học</small></div><input type="number" class="input num" id="sGoal" min="5" max="500" value="' + (g.goal || 30) + '"></div>' +
    '<div class="switchrow"><div><b>Số câu mỗi bài Kiểm tra</b><small>Tối đa bằng số thẻ trong bộ</small></div><input type="number" class="input num" id="sLen" min="4" max="60" value="' + (g.testLen || 20) + '"></div>' +
    '</div><div class="grouptitle">Phát âm</div><div class="card setgroup">' +
    '<div class="switchrow"><div><b>Phát âm tiếng Đức</b><small>' + (DD.tts.ok ? 'Dùng giọng đọc có sẵn của hệ điều hành' : 'Trình duyệt này không hỗ trợ đọc văn bản') + '</small></div><input type="checkbox" class="switch" id="sTts"' + (g.tts ? ' checked' : '') + '></div>' +
    '<div class="switchrow"><div><b>Tự đọc khi hiện thẻ</b><small>Đọc từ tiếng Đức ngay khi câu hỏi xuất hiện</small></div><input type="checkbox" class="switch" id="sAuto"' + (g.autoplay ? ' checked' : '') + '></div>' +
    '<div class="switchrow"><div><b>Giọng đọc</b><small>' + (voices.length ? voices.length + ' giọng tiếng Đức trên máy' : 'Chưa thấy giọng tiếng Đức – xem hướng dẫn bên dưới') + '</small></div><select class="input" id="sVoice" style="width:auto;max-width:260px"><option value="">Tự chọn</option>' +
    voices.map(function (v) { return '<option' + (v.name === g.voice ? ' selected' : '') + ' value="' + esc(v.name) + '">' + esc(v.name) + '</option>'; }).join('') + '</select></div>' +
    '<div class="switchrow"><div><b>Tốc độ đọc</b><small>Chậm hơn giúp nghe rõ âm cuối</small></div>' + seg('sRate', g.rate, [[0.7, 'Chậm'], [0.9, 'Vừa'], [1.05, 'Nhanh']]) + '</div>' +
    '<div class="switchrow"><div><b>Thử giọng</b><small>„Guten Tag! Ich lerne Deutsch.“</small></div><button class="btn sm" id="sTest">' + ic('volume', 'sm') + 'Nghe thử</button></div>' +
    '</div><div class="grouptitle">Giao diện</div><div class="card setgroup">' +
    '<div class="switchrow"><div><b>Chủ đề màu</b><small>“Tự động” theo cài đặt của hệ điều hành</small></div>' + seg('sTheme', g.theme, [['auto', 'Tự động'], ['light', 'Sáng'], ['dark', 'Tối']]) + '</div>' +
    '<div class="switchrow"><div><b>Tô màu mạo từ</b><small><span class="g-der">der</span> · <span class="g-die">die</span> · <span class="g-das">das</span> – giúp nhớ giống của danh từ</small></div><input type="checkbox" class="switch" id="sGc"' + (g.genderColors ? ' checked' : '') + '></div>' +
    '</div><div class="grouptitle">Phím tắt</div><div class="card setgroup">' +
    [[['Ctrl', 'K'], 'Tìm kiếm nhanh (hoặc phím /)'], [['Space'], 'Lật thẻ'], [['←', '→'], 'Chuyển thẻ'], [['1', '2', '3', '4'], 'Chọn đáp án / der-die-das'], [['S'], 'Gắn sao'], [['Enter'], 'Kiểm tra / câu tiếp'], [['Esc'], 'Thoát chế độ học']].map(function (r) {
      return '<div class="switchrow"><span>' + r[1] + '</span><span class="row" style="gap:4px">' + r[0].map(function (k) { return '<kbd>' + k + '</kbd>'; }).join('') + '</span></div>'; }).join('') +
    '</div>' + appGroup() +
    '<div class="grouptitle">Dữ liệu</div><div class="card setgroup"><div class="switchrow"><div><b>Sao lưu & khôi phục</b><small>' + (S.lastBackup ? 'Lần sao lưu gần nhất: ' + new Date(S.lastBackup).toLocaleDateString('vi-VN') : 'Bạn chưa sao lưu lần nào') +
    '. Mỗi trình duyệt và mỗi bản cài giữ dữ liệu riêng – dùng file sao lưu để chuyển sang máy khác.</small></div><span class="row" style="gap:6px;flex-wrap:nowrap"><button class="btn sm" id="sBk">' + ic('download', 'sm') + 'Sao lưu</button><a class="btn sm ghost" href="#/stats">Khôi phục…</a></span></div></div>' +
    '<p class="muted small" style="margin-top:18px">Nếu Windows chưa có giọng Đức: <b>Settings → Time & language → Language & region → Add a language → Deutsch</b>, chọn cài “Text-to-speech”, rồi mở lại trình duyệt.</p></div>';
  UI.view.innerHTML = h;
  function wireSeg(id, cb) { $$('#' + id + ' button').forEach(function (b) { b.onclick = function () { $$('#' + id + ' button').forEach(function (x) { x.classList.toggle('on', x === b); }); cb(b.getAttribute('data-v')); }; }); }
  wireSeg('sDir', function (v) { g.dir = v; DD.save(); });
  wireSeg('sRound', function (v) { g.roundSize = +v; DD.save(); });
  wireSeg('sRate', function (v) { g.rate = +v; DD.save(); DD.tts.speak('Guten Tag!', { force: true }); });
  wireSeg('sTheme', function (v) { g.theme = v; DD.save(); UI.applyTheme(); });
  $('#sTts').onchange = function () { g.tts = this.checked; DD.save(); };
  $('#sAuto').onchange = function () { g.autoplay = this.checked; DD.save(); };
  $('#sGc').onchange = function () { g.genderColors = this.checked; DD.save(); UI.applyTheme(); };
  $('#sVoice').onchange = function () { g.voice = this.value; DD.save(); DD.tts.speak('Guten Tag!', { force: true }); };
  $('#sTest').onclick = function () { DD.tts.speak('Guten Tag! Ich lerne Deutsch.', { force: true }); };
  $('#sGoal').onchange = function () { g.goal = Math.max(5, Math.min(500, +this.value || 30)); this.value = g.goal; DD.save(); UI.paintGoal(); };
  $('#sLen').onchange = function () { g.testLen = Math.max(4, Math.min(60, +this.value || 20)); this.value = g.testLen; DD.save(); };
  $('#sBk').onclick = function () { DD.backup(); UI.route(); UI.toast('Đã tải bản sao lưu'); };
  wireAppGroup();
};

/* nhóm "Ứng dụng" trong Cài đặt: cài lên máy, chạy offline, giữ dữ liệu */
var ONLINE_URL = 'https://quandangle30122003.github.io/DeutschDeck/';
function appGroup() {
  var P = DD.pwa; if (!P) return '';
  var st = P.installState(), right = '', note = '';
  if (st === 'installed') { note = 'Bạn đang dùng bản đã cài – mở từ biểu tượng DeutschDeck trên màn hình chính.'; right = '<span class="tag">' + ic('check', 'sm') + 'Đã cài</span>'; }
  else if (st === 'can') { note = 'Cài để có biểu tượng riêng, mở toàn màn hình và học được khi không có mạng.'; right = '<button class="btn sm primary" id="sInstall">' + ic('phone', 'sm') + 'Cài ứng dụng</button>'; }
  else if (st === 'ios') note = 'Trên iPhone/iPad: mở trang này bằng <b>Safari</b> → bấm nút <b>Chia sẻ</b> (ô vuông có mũi tên) → <b>Thêm vào MH chính</b>.';
  else if (st === 'manual') note = 'Trên Chrome/Edge: mở menu <b>⋮</b> → <b>Cài đặt ứng dụng</b> hoặc <b>Thêm vào màn hình chính</b>. Trên iPhone dùng Safari → Chia sẻ → Thêm vào MH chính.';
  else note = 'Bạn đang mở từ file trên máy. Để cài lên điện thoại, mở bản online <a href="' + ONLINE_URL + '" target="_blank" rel="noopener">' + ONLINE_URL.replace('https://', '') + '</a> rồi chọn “Thêm vào màn hình chính”.';
  var off = P.web ? ('serviceWorker' in navigator ? 'Đã lưu sẵn toàn bộ bài học trên máy sau lần mở đầu tiên.' : 'Trình duyệt này không hỗ trợ chạy offline.') : 'Bản mở từ file luôn chạy được khi không có mạng.';
  return '<div class="grouptitle">Ứng dụng</div><div class="card setgroup">' +
    '<div class="switchrow"><div><b>Cài lên điện thoại / máy tính</b><small>' + note + '</small></div>' + right + '</div>' +
    '<div class="switchrow"><div><b>Học khi không có mạng</b><small>' + off + '</small></div></div>' +
    (P.web ? '<div class="switchrow hide" id="sPersistRow"><div><b>Bảo vệ dữ liệu</b><small id="sPersistTxt"></small></div><button class="btn sm hide" id="sPersist">' + ic('shield', 'sm') + 'Xin giữ lâu dài</button></div>' : '') +
    '</div>';
}
function wireAppGroup() {
  var P = DD.pwa; if (!P) return;
  var ins = $('#sInstall'); if (ins) ins.onclick = P.install;
  if (!$('#sPersistRow')) return;
  function paint(v) {
    var row = $('#sPersistRow'); if (!row || v === null) return;
    row.classList.remove('hide');
    $('#sPersistTxt').textContent = v ? 'Trình duyệt đã đồng ý giữ dữ liệu học lâu dài, không tự dọn khi máy đầy bộ nhớ.'
      : 'Trình duyệt có thể tự dọn dữ liệu khi máy thiếu bộ nhớ hoặc lâu không mở. Hãy xin giữ lâu dài và nhớ sao lưu.';
    $('#sPersist').classList.toggle('hide', !!v);
  }
  P.checkPersist().then(paint);
  $('#sPersist').onclick = function () {
    P.askPersist().then(function (v) { paint(v); if (v === false) UI.toast('Trình duyệt chưa đồng ý. Cài app lên màn hình chính sẽ giúp được chấp nhận.'); });
  };
}

/* ===================================================== TẠO / SỬA BỘ TỪ */
V['new'] = function () { editor(null); };
V.edit = function (id) { editor(id); };
function editor(id) {
  var deck = null;
  if (id) S.custom.forEach(function (d) { if ((d.id || '') === id) deck = d; });
  var isNew = !deck;
  var draft = deck ? JSON.parse(JSON.stringify(deck)) : { id: 'my-' + Date.now(), title: '', level: '', topic: '', description: '', cards: [] };
  draft.cards = draft.cards.map(function (c) { return { de: c.de || '', vi: c.vi || '', ex: c.ex || c.example || '' }; });
  while (draft.cards.length < 5) draft.cards.push({ de: '', vi: '', ex: '' });
  function readMeta() {
    var t = $('#dT'); if (!t) return;
    draft.title = t.value; draft.level = $('#dL').value; draft.topic = $('#dP').value; draft.description = $('#dD').value;
  }
  function render() {
    var h = '<div class="page narrow">' + (isNew ? UI.crumb('#/course/mine', 'Bộ của tôi') : UI.crumb('#/deck/' + enc(draft.id), 'Về bộ từ')) +
      '<div class="deckhead"><div><h1>' + (isNew ? 'Tạo bộ từ mới' : 'Sửa bộ từ') + '</h1><p class="sub">Bộ từ được lưu trong trình duyệt. Danh từ nên viết kèm mạo từ (der/die/das) để luyện được giống.</p></div>' +
      (isNew ? '<a class="btn" href="#/import">' + ic('upload', 'sm') + 'Dán danh sách</a>' : '') + '</div>' +
      '<div class="card formcard"><div class="formgrid">' +
      '<div class="field span2"><label>Tên bộ từ *</label><input id="dT" value="' + esc(draft.title) + '" placeholder="VD: Lektion 3 – Einkaufen"></div>' +
      '<div class="field"><label>Trình độ</label><input id="dL" value="' + esc(draft.level) + '" placeholder="A1"></div>' +
      '<div class="field"><label>Chủ đề</label><input id="dP" value="' + esc(draft.topic) + '" placeholder="Mua sắm"></div>' +
      '<div class="field span2" style="margin-bottom:0"><label>Mô tả</label><input id="dD" value="' + esc(draft.description) + '" placeholder="Bộ từ này dùng để làm gì?"></div></div></div>' +
      '<div class="sechead"><h2>Thẻ <span class="muted" style="font-weight:500">(' + draft.cards.length + ')</span></h2><span class="muted small">Dòng thiếu tiếng Đức hoặc tiếng Việt sẽ bị bỏ qua</span></div>';
    draft.cards.forEach(function (c, i) {
      h += '<div class="card edrow"><div class="edhead"><span>' + (i + 1) + '</span><button class="iconbtn sm" data-del="' + i + '" title="Xóa thẻ">' + ic('trash') + '</button></div><div class="edgrid">' +
        '<div><input data-f="de" data-i="' + i + '" value="' + esc(c.de) + '" placeholder="der Tisch"><label>Tiếng Đức</label></div>' +
        '<div><input data-f="vi" data-i="' + i + '" value="' + esc(c.vi) + '" placeholder="cái bàn"><label>Tiếng Việt</label></div>' +
        '<div><input data-f="ex" data-i="' + i + '" value="' + esc(c.ex) + '" placeholder="Das Buch liegt auf dem Tisch."><label>Ví dụ (không bắt buộc)</label></div></div></div>';
    });
    h += '<button class="btn block" id="addRow" style="height:52px;border-style:dashed">' + ic('plus') + 'Thêm thẻ</button>' +
      '<div class="row between" style="margin-top:20px">' + (isNew ? '<span></span>' : '<button class="btn danger" id="delD">' + ic('trash', 'sm') + 'Xóa bộ từ</button>') +
      '<div class="row"><a class="btn ghost" href="' + (isNew ? '#/course/mine' : '#/deck/' + enc(draft.id)) + '">Hủy</a><button class="btn primary lg" id="saveD">' + ic('check') + 'Lưu bộ từ</button></div></div></div>';
    UI.view.innerHTML = h;
    $$('[data-f]').forEach(function (inp) { inp.oninput = function () { draft.cards[+inp.getAttribute('data-i')][inp.getAttribute('data-f')] = inp.value; }; });
    $$('[data-del]').forEach(function (b) { b.onclick = function () { readMeta(); draft.cards.splice(+b.getAttribute('data-del'), 1); if (!draft.cards.length) draft.cards.push({ de: '', vi: '', ex: '' }); render(); }; });
    $('#addRow').onclick = function () {
      readMeta(); draft.cards.push({ de: '', vi: '', ex: '' }); render();
      var ins = $$('[data-f="de"]'), last = ins[ins.length - 1]; if (last) { last.focus(); last.scrollIntoView({ block: 'center' }); }
    };
    $('#saveD').onclick = function () {
      readMeta();
      ['title', 'level', 'topic', 'description'].forEach(function (k) { draft[k] = String(draft[k] || '').trim(); });
      if (!draft.title) { UI.toast('Hãy nhập tên bộ từ'); $('#dT').focus(); return; }
      var cards = draft.cards.filter(function (c) { return c.de.trim() && c.vi.trim(); }).map(function (c) { return { de: c.de.trim(), vi: c.vi.trim(), ex: c.ex.trim() }; });
      if (!cards.length) { UI.toast('Cần ít nhất một thẻ có đủ tiếng Đức và tiếng Việt'); return; }
      var out = { id: draft.id, title: draft.title, level: draft.level, topic: draft.topic, description: draft.description, cards: cards };
      var at = -1; S.custom.forEach(function (d, i) { if ((d.id || '') === draft.id) at = i; });
      if (at > -1) S.custom[at] = out; else S.custom.push(out);
      DD.save(true); DD.build(); UI.toast('Đã lưu “' + draft.title + '”'); UI.go('#/deck/' + enc(draft.id));
    };
    var dl = $('#delD');
    if (dl) dl.onclick = function () {
      UI.confirm('Xóa bộ từ “' + esc(draft.title) + '”?', 'Bộ từ sẽ bị xóa khỏi trình duyệt. Không thể hoàn tác.', 'Xóa', function () {
        S.custom = S.custom.filter(function (d) { return (d.id || '') !== draft.id; });
        DD.save(true); DD.build(); UI.toast('Đã xóa bộ từ'); UI.go('#/course/mine');
      }, true);
    };
  }
  render();
}
V['import'] = function () {
  UI.view.innerHTML = '<div class="page narrow">' + UI.crumb('#/course/mine', 'Bộ của tôi') + '<h1>Nhập danh sách từ</h1>' +
    '<p class="sub">Dán danh sách, mỗi dòng một thẻ. Phân cách bằng <b>Tab</b> (dán từ Excel), <b>|</b>, <b>;</b>, <b>=</b> hoặc <b> - </b>. Cột thứ ba (nếu có) là câu ví dụ.</p>' +
    '<div class="card formcard"><div class="formgrid">' +
    '<div class="field span2"><label>Tên bộ từ *</label><input id="iT" placeholder="VD: Lektion 5 – Einkaufen"></div>' +
    '<div class="field"><label>Trình độ</label><input id="iL" placeholder="A1"></div><div class="field"><label>Chủ đề</label><input id="iP" placeholder="Mua sắm"></div>' +
    '<div class="field span2"><label>Danh sách từ</label><textarea id="iX" placeholder="der Tisch; cái bàn; Das Buch liegt auf dem Tisch.&#10;die Lampe = cái đèn&#10;kaufen - mua"></textarea></div>' +
    '</div><div class="row"><button class="btn primary lg" id="doImp">' + ic('upload') + 'Nhập</button><span class="muted small" id="prev">Chưa nhận ra thẻ nào</span></div></div>' +
    '<div class="card listcard" style="margin-top:14px" id="pvbox"></div></div>';
  function parse(txt) {
    return String(txt || '').split('\n').map(function (line) {
      var s = line.trim(); if (!s) return null;
      var parts;
      if (s.indexOf('\t') > -1) parts = s.split('\t');
      else if (s.indexOf('|') > -1) parts = s.split('|');
      else if (s.indexOf(';') > -1) parts = s.split(';');
      else if (s.indexOf(' = ') > -1 || s.indexOf('=') > -1) parts = s.split('=');
      else if (s.indexOf(' - ') > -1) parts = s.split(' - ');
      else if (s.indexOf(' – ') > -1) parts = s.split(' – ');
      else return null;
      var de = (parts[0] || '').trim(), vi = (parts[1] || '').trim(), ex = (parts[2] || '').trim();
      return de && vi ? { de: de, vi: vi, ex: ex } : null;
    }).filter(Boolean);
  }
  var ta = $('#iX');
  ta.oninput = function () {
    var cards = parse(ta.value);
    $('#prev').textContent = cards.length ? 'Nhận ra ' + cards.length + ' thẻ' : 'Chưa nhận ra thẻ nào';
    $('#pvbox').innerHTML = cards.slice(0, 8).map(function (c) { return '<div class="listrow"><div class="de">' + esc(c.de) + '</div><div class="vi">' + esc(c.vi) + '</div></div>'; }).join('') +
      (cards.length > 8 ? '<div class="listrow muted small">… và ' + (cards.length - 8) + ' thẻ nữa</div>' : '');
  };
  $('#doImp').onclick = function () {
    var title = $('#iT').value.trim(), cards = parse(ta.value);
    if (!title) { UI.toast('Hãy nhập tên bộ từ'); $('#iT').focus(); return; }
    if (!cards.length) { UI.toast('Không nhận ra thẻ nào – kiểm tra dấu phân cách'); return; }
    var deck = { id: 'my-' + Date.now(), title: title, level: $('#iL').value.trim(), topic: $('#iP').value.trim(), description: cards.length + ' thẻ (nhập thủ công)', cards: cards };
    S.custom.push(deck); DD.save(true); DD.build();
    UI.toast('Đã nhập ' + cards.length + ' thẻ'); UI.go('#/deck/' + enc(deck.id));
  };
};
DD.exportDeck = function (id) {
  var d = null; S.custom.forEach(function (x) { if ((x.id || '') === id) d = x; });
  if (!d) { UI.toast('Chỉ xuất được bộ từ do bạn tạo'); return; }
  var legacy = { id: d.id, title: d.title, level: d.level, topic: d.topic, description: d.description,
    cards: d.cards.map(function (c) { return { de: c.de, vi: c.vi, example: c.ex || '' }; }) };
  var body = '/* Bộ từ do người dùng tạo – đặt file này vào thư mục data/extra/\n   rồi thêm dòng <script src="data/extra/' + U.slugKey(d.title) + '.js"></' + 'script> vào index.html */\n' +
    '(function(){\n  var D = (window.GermanData = window.GermanData || { decks: [], grammar: [] });\n  D.decks.push(' + JSON.stringify(legacy, null, 2).replace(/\n/g, '\n  ') + ');\n})();\n';
  DD.download(U.slugKey(d.title) + '.js', body, 'text/javascript;charset=utf-8');
  UI.toast('Đã tải file bộ từ');
};

})();
