/* =========================================================================
   DeutschDeck – views-study.js
   Các chế độ học: Lật thẻ, Học, Viết, Nghe – viết, Ghép thẻ, Kiểm tra,
   Quiz, der/die/das, Động từ bất quy tắc.
   ========================================================================= */
(function () {
'use strict';
var DD = window.DD, U = DD.util, S = DD.S, UI = DD.ui, esc = U.esc, enc = U.enc, ic = UI.ic;
var V = DD.views;
function $(sel) { return UI.view.querySelector(sel); }
function $$(sel) { return UI.view.querySelectorAll(sel); }
function noCards(id, text) {
  UI.view.innerHTML = '<div class="page narrow">' + UI.empty('layers', 'Không có thẻ để học', text || 'Bộ này hiện chưa có thẻ nào phù hợp với chế độ này.',
    (id ? '<a class="btn" href="#/deck/' + enc(id) + '">Về bộ từ</a>' : '') + '<a class="btn primary" href="#/">Về trang chủ</a>') + '</div>';
}
function backHref(pool) { return pool.id === '__due' ? '#/review' : /^(__|level-|mix:)/.test(pool.id) ? '#/practice' : '#/deck/' + enc(pool.id); }
function session(pool, extra) { DD.session = Object.assign({ exitHref: backHref(pool) }, extra || {}); return DD.session; }
function missedList(cards, title) {
  if (!cards.length) return '';
  return '<div class="sechead"><h2>' + (title || 'Cần xem lại') + ' (' + cards.length + ')</h2></div><div class="card listcard">' + cards.map(function (c) {
    return '<a class="listrow" href="#" data-word="' + esc(c.id) + '"><div class="de">' + UI.word(c) + '</div><div class="vi">' + esc(c.vi) + '</div></a>'; }).join('') + '</div>';
}
function wireWordLinks() { $$('[data-word]').forEach(function (a) { a.onclick = function (e) { e.preventDefault(); UI.wordModal(a.getAttribute('data-word')); }; }); }
/* thẻ chia dạng (bộ Präteritum): nhãn, nghĩa kèm câu hỏi, nghĩa + Perfekt sau khi trả lời */
var FORM_ASK = 'Gõ dạng Präteritum (ich / er)', FORM_PH = 'VD: ich machte, hoặc chỉ machte';
function meanLine(card) { return card.ask && card.ask.mean ? '<div class="muted small" style="margin-top:4px">' + esc(card.ask.mean) + '</div>' : ''; }
function askInfo(card) { return [card.ask.mean, card.ask.more].filter(Boolean).join(' · '); }
function feedbackExtra(card) {
  var g = card.ask ? askInfo(card) : UI.grammarLine(card);
  return (g ? '<span class="exp">' + esc(g) + '</span>' : '') + UI.exampleHtml(card);
}

/* ============================================================ LẬT THẺ */
V.flash = function (id) {
  var pool = DD.getPool(id);
  if (!pool || !pool.cards.length) return noCards(id);
  var s = session(pool, { cards: id === '__all' ? U.pick(pool.cards, 60) : U.shuffle(pool.cards), i: 0, flipped: false, known: 0, unknown: [], graded: {}, captureSpace: true });

  function draw() {
    var c = s.cards[s.i], p = DD.prog(c.id), frontDe = !!c.ask || S.settings.dir !== 'vi-de';
    var g = UI.grammarLine(c);
    UI.view.innerHTML = '<div class="page">' + UI.studyBar(pool, ic('cards') + 'Lật thẻ', '<kbd>Space</kbd> lật <kbd>1</kbd> chưa nhớ <kbd>2</kbd> nhớ <kbd>S</kbd> sao') +
      '<div class="stage"><div class="pbar"><i style="width:' + ((s.i + 1) / s.cards.length * 100) + '%"></i></div>' +
      '<div class="flip' + (s.flipped ? ' flipped' : '') + '" id="flip"><div class="inner">' +
      '<div class="face"><div class="side">' + (frontDe ? (c.sideDe || 'Tiếng Đức') : (c.sideVi || 'Tiếng Việt')) + '</div>' +
      '<div class="corner"><button class="iconbtn sm" id="spk" title="Nghe">' + ic('volume') + '</button><button class="iconbtn sm' + (p.star ? ' on' : '') + '" id="st" title="Gắn sao (S)">' + ic('star') + '</button></div>' +
      '<div class="big">' + (frontDe ? UI.word(c) : esc(c.vi)) + '</div>' + (frontDe && g ? '<div class="meta">' + esc(g) + '</div>' : '') +
      '<div class="hintlbl">Nhấn vào thẻ hoặc phím Space để lật</div></div>' +
      '<div class="face back"><div class="side">' + (frontDe ? (c.sideVi || 'Tiếng Việt') : (c.sideDe || 'Tiếng Đức')) + '</div>' +
      '<div class="big">' + (c.ask ? esc(c.ask.text) : frontDe ? esc(c.vi) : UI.word(c)) + '</div>' + (c.ask ? '<div class="meta">' + esc(askInfo(c)) + '</div>' : '') + (!frontDe && g ? '<div class="meta">' + esc(g) + '</div>' : '') +
      (c.ex ? '<div class="ex"><span class="dex" lang="de">„' + esc(c.ex) + '“</span>' + (c.exVi ? '<span class="exvi">' + esc(c.exVi) + '</span>' : '') + '</div>' : '') +
      '<div class="hintlbl">' + (p.last ? 'Hộp ôn tập ' + p.box + ' / 7' : 'Thẻ mới') + '</div></div></div></div>' +
      '<div class="ctrlbar"><button class="roundbtn" id="prev" title="Thẻ trước (←)">' + ic('left') + '</button><span class="counter">' + (s.i + 1) + ' / ' + s.cards.length + '</span>' +
      '<button class="roundbtn" id="next" title="Thẻ sau (→)">' + ic('right') + '</button></div>' +
      '<div class="ctrlbar"><button class="btn bad lg" id="bad">' + ic('x') + 'Chưa nhớ <kbd>1</kbd></button><button class="btn good lg" id="good">' + ic('check') + 'Nhớ rồi <kbd>2</kbd></button></div>' +
      '<div class="ctrlbar" style="margin-top:10px"><button class="btn ghost sm" id="shuf">' + ic('shuffle', 'sm') + 'Trộn lại</button><a class="btn ghost sm" href="#/learn/' + enc(pool.id) + '">' + ic('target', 'sm') + 'Chuyển sang Học</a></div></div></div>';
    $('#flip').onclick = function () { flip(); };
    $('#spk').onclick = function (e) { e.stopPropagation(); DD.tts.speak(c.de, { force: true }); };
    $('#st').onclick = function (e) { e.stopPropagation(); DD.toggleStar(c.id); this.classList.toggle('on'); };
    $('#prev').onclick = function () { move(-1); };
    $('#next').onclick = function () { move(1); };
    $('#good').onclick = function () { rate(true); };
    $('#bad').onclick = function () { rate(false); };
    $('#shuf').onclick = function () { s.cards = U.shuffle(s.cards); s.i = 0; s.flipped = false; draw(); UI.toast('Đã trộn lại thứ tự thẻ'); };
    if (S.settings.autoplay && frontDe) DD.tts.speak(c.de);
  }
  function flip() { s.flipped = !s.flipped; var f = $('#flip'); if (f) f.classList.toggle('flipped', s.flipped); var c = s.cards[s.i]; if (s.flipped && (c.ask || S.settings.dir === 'vi-de')) DD.tts.speak(c.ask ? c.ask.text : c.de); }
  function move(d) { s.i = (s.i + d + s.cards.length) % s.cards.length; s.flipped = false; draw(); }
  function rate(ok) {
    var c = s.cards[s.i];
    if (!s.graded[c.id]) { DD.grade(c.id, ok); s.graded[c.id] = ok ? 1 : -1; if (ok) s.known++; else s.unknown.push(c); }
    if (s.i === s.cards.length - 1) finish(); else move(1);
  }
  function finish() {
    var n = Object.keys(s.graded).length, pct = n ? Math.round(s.known / n * 100) : 0;
    UI.view.innerHTML = '<div class="page">' + UI.studyBar(pool, ic('cards') + 'Lật thẻ', '') + '<div class="stage">' +
      UI.result(UI.ring(pct, 130), 'Xong một vòng!', 'Bạn nhớ ' + s.known + ' / ' + n + ' thẻ đã đánh giá.', null,
        (s.unknown.length ? '<button class="btn primary" id="again">' + ic('repeat', 'sm') + 'Lật lại ' + s.unknown.length + ' thẻ chưa nhớ</button>' : '') +
        '<button class="btn" id="all">' + ic('shuffle', 'sm') + 'Trộn và lật lại</button><a class="btn ghost" href="' + backHref(pool) + '">Xong</a>') +
      missedList(s.unknown, 'Thẻ chưa nhớ') + '</div></div>';
    wireWordLinks();
    var a = $('#again'); if (a) a.onclick = function () { s.cards = U.shuffle(s.unknown); reset(); };
    $('#all').onclick = function () { s.cards = U.shuffle(pool.cards); reset(); };
    s.onKey = null;
  }
  function reset() { s.i = 0; s.flipped = false; s.known = 0; s.unknown = []; s.graded = {}; s.onKey = keys; draw(); }
  function keys(e) {
    if (e.key === ' ') { e.preventDefault(); flip(); }
    else if (e.key === 'ArrowRight') move(1);
    else if (e.key === 'ArrowLeft') move(-1);
    else if (e.key === '1') rate(false);
    else if (e.key === '2') rate(true);
    else if (e.key === 's' || e.key === 'S') { var b = $('#st'); if (b) b.click(); }
  }
  s.onKey = keys;
  draw();
};

/* ================================================================ HỌC */
V.learn = function (id) {
  var pool = DD.getPool(id);
  if (!pool || !pool.cards.length) {
    if (id === '__due') { UI.view.innerHTML = '<div class="page narrow">' + UI.empty('check', 'Không có thẻ nào cần ôn', 'Bạn đã ôn hết các thẻ đến hạn. Quay lại sau nhé!', '<a class="btn primary" href="#/">Về trang chủ</a>') + '</div>'; return; }
    return noCards(id);
  }
  var size = id === '__due' ? 50 : (S.settings.roundSize || 0);
  var round = DD.roundCards(pool.cards, size);
  var s = session(pool, { queue: round.slice(), total: round.length, seen: {}, done: 0, right: 0, wrong: 0, firstTry: 0, missed: [], answered: false, recs: {} });

  function next() {
    if (!s.queue.length) return finish();
    var card = s.queue[0], d = DD.qa(card);
    var useMC = !card.ask && !s.seen[card.id] && (DD.prog(card.id).box || 0) < 2;
    s.answered = false;
    var h = '<div class="page">' + UI.studyBar(pool, ic('target') + 'Học', 'Còn <b style="color:var(--text)">' + s.queue.length + '</b> thẻ') +
      '<div class="stage"><div class="pbar"><i style="width:' + (s.done / s.total * 100) + '%"></i></div><div class="card qbox">' +
      '<div class="qhead"><span class="qprompt">' + (card.ask ? 'Nguyên thể' : d.qlang === 'de' ? 'Tiếng Đức' : 'Tiếng Việt') + (DD.status(card.id) === 'new' ? ' · <span style="color:var(--accent)">Từ mới</span>' : '') + '</span>' +
      (d.qlang === 'de' ? '<button class="iconbtn sm" id="spk" title="Nghe">' + ic('volume') + '</button>' : '') + '</div>' +
      '<div class="qterm">' + (d.qlang === 'de' ? UI.word(card) : esc(d.q)) + meanLine(card) + '</div>' +
      '<div class="qprompt" style="margin-bottom:12px">' + (useMC ? 'Chọn đáp án đúng' : card.ask ? FORM_ASK : d.side === 'de' ? 'Gõ từ tiếng Đức' + (card.type === 'noun' ? ' (kèm der/die/das)' : '') : 'Gõ nghĩa tiếng Việt (không dấu cũng được)') + '</div>';
    if (useMC) {
      var opts = U.shuffle([d.a].concat(DD.distractors(pool.cards, card, d.side, 3)));
      h += '<div class="opts' + (d.side === 'de' ? ' de' : '') + '" id="opts">' + opts.map(function (o, i) { return '<button class="opt" data-v="' + esc(o) + '"><span class="k">' + (i + 1) + '</span><span>' + esc(o) + '</span></button>'; }).join('') + '</div>' +
        '<div class="row" style="margin-top:14px"><button class="btn ghost sm" id="idk">Không biết</button></div>';
    } else {
      h += '<input class="answerin" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + (card.ask ? FORM_PH : 'Nhập câu trả lời rồi nhấn Enter') + '">' +
        (d.side !== 'vi' ? UI.umlautBar('ans') : '') +
        '<div class="row" style="margin-top:14px"><button class="btn primary" id="ok">Kiểm tra</button><button class="btn ghost" id="skip">Không biết</button></div>';
    }
    h += '<div id="fb"></div></div></div></div>';
    UI.view.innerHTML = h;
    var spk = $('#spk'); if (spk) spk.onclick = function () { DD.tts.speak(card.de, { force: true }); };
    if (S.settings.autoplay && d.qlang === 'de') DD.tts.speak(card.de);
    if (useMC) {
      $$('#opts .opt').forEach(function (b) { b.onclick = function () { if (!s.answered) judge(DD.check(b.getAttribute('data-v'), card, d.side), card, d, b); }; });
      $('#idk').onclick = function () { if (!s.answered) judge(false, card, d, null, true); };
      s.onKey = function (e) {
        if (s.answered) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); next(); } return; }
        var n = parseInt(e.key, 10);
        if (n >= 1 && n <= 4) { var bs = $$('#opts .opt'); if (bs[n - 1]) bs[n - 1].click(); }
      };
    } else {
      var inp = $('#ans'); inp.focus(); UI.wireUmlauts(UI.view);
      var submit = function () { if (s.answered) { next(); return; } if (!inp.value.trim()) { inp.focus(); return; } judge(DD.check(inp.value, card, d.side), card, d, null); };
      $('#ok').onclick = submit;
      $('#skip').onclick = function () { if (!s.answered) judge(false, card, d, null, true); };
      inp.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); submit(); } };
      s.onKey = function (e) { if (s.answered && e.key === 'Enter') { e.preventDefault(); next(); } };
    }
  }
  function judge(ok, card, d, btn, skipped) {
    var first = !s.seen[card.id];
    s.answered = true; s.seen[card.id] = (s.seen[card.id] || 0) + 1;
    var rec = DD.grade(card.id, ok);
    if (ok) { s.right++; if (first) s.firstTry++; s.queue.shift(); s.done++; }
    else { s.wrong++; if (s.missed.indexOf(card) < 0) s.missed.push(card); s.queue.shift(); s.queue.splice(Math.min(3, s.queue.length), 0, card); }
    var inp = $('#ans'), given = inp ? inp.value : '';
    if (btn || !inp) {
      $$('#opts .opt').forEach(function (b) { if (DD.check(b.getAttribute('data-v'), card, d.side)) b.classList.add('good'); b.disabled = true; });
      if (btn && !ok) btn.classList.add('bad');
    } else { inp.classList.add(ok ? 'good' : 'bad'); inp.readOnly = true; inp.blur(); }
    var note = '';
    if (!ok && given && d.side === 'de' && DD.wrongGender(given, card)) note = '<span class="exp">Đúng từ nhưng <b>sai giống</b>: phải là <b>' + esc(card.article) + '</b>.</span>';
    else if (!ok && given && (d.side === 'de' && DD.distance(given, card.de) <= 2 || card.ask && DD.distance(given.replace(/^(ich|er|sie|es)\s+/i, ''), card.ask.bare) <= 1)) note = '<span class="exp">Gần đúng rồi – kiểm tra lại chính tả nhé.</span>';
    else if (ok && d.side === 'de' && card.type === 'noun' && !/^(der|die|das)\s/i.test(given.trim())) note = '<span class="exp">Nhớ học kèm mạo từ: <b>' + esc(card.de) + '</b></span>';
    $('#fb').innerHTML = '<div class="feedback ' + (ok ? 'good' : 'bad') + '"><div class="fbh">' + ic(ok ? 'check' : 'x') + (ok ? 'Chính xác!' : skipped ? 'Đáp án là:' : 'Chưa đúng – đáp án:') + '</div>' +
      (ok ? '' : '<span class="sol">' + esc(d.a) + '</span>') + note + feedbackExtra(card) +
      '<div class="row"><button class="btn primary sm" id="cont">Tiếp tục <kbd>Enter</kbd></button>' +
      (!ok && given ? '<button class="btn sm ghost" id="iwas">Tôi đúng, tính lại</button>' : '') +
      '<button class="btn sm ghost" id="say">' + ic('volume', 'sm') + 'Nghe</button></div></div>';
    $('#cont').onclick = next;
    $('#say').onclick = function () { DD.tts.speak(DD.sayText(card), { force: true }); };
    var iw = $('#iwas');
    if (iw) iw.onclick = function () {
      DD.undoGrade(card.id, rec); DD.grade(card.id, true);
      s.wrong--; s.right++; if (first) s.firstTry++; s.done++;
      var at = s.queue.indexOf(card); if (at > -1) s.queue.splice(at, 1);
      var mi = s.missed.indexOf(card); if (mi > -1) s.missed.splice(mi, 1);
      next();
    };
    DD.tts.speak(DD.sayText(card));
  }
  function finish() {
    var acc = s.right + s.wrong ? Math.round(s.right / (s.right + s.wrong) * 100) : 0;
    var rest = pool.cards.filter(function (c) { return !DD.isMastered(c.id); }).length;
    if (acc >= 90) UI.confetti();
    UI.view.innerHTML = '<div class="page">' + UI.studyBar(pool, ic('target') + 'Học', '') + '<div class="stage">' +
      UI.result(UI.ring(acc, 130), 'Hoàn thành lượt học!', 'Bạn đã đi qua ' + s.total + ' thẻ với độ chính xác ' + acc + '%.' + (rest ? ' Bộ này còn ' + rest + ' thẻ chưa thuộc.' : ' Bạn đã thuộc cả bộ!'),
        [[s.firstTry + ' / ' + s.total, 'Đúng ngay lần đầu'], [s.wrong, 'Lần trả lời sai'], [DD.stats(pool.cards).pct + '%', 'Đã thuộc cả bộ']],
        '<button class="btn primary" id="again">' + ic('repeat', 'sm') + 'Học lượt tiếp</button>' +
        '<a class="btn" href="#/write/' + enc(pool.id) + '">' + ic('pen', 'sm') + 'Luyện viết</a><a class="btn ghost" href="' + backHref(pool) + '">Xong</a>') +
      missedList(s.missed, 'Từ bạn đã trả lời sai') + '</div></div>';
    wireWordLinks();
    $('#again').onclick = function () { V.learn(id); };
    s.onKey = function (e) { if (e.key === 'Enter') V.learn(id); };
  }
  next();
};

/* ================================================================ VIẾT */
V.write = function (id) {
  var pool = DD.getPool(id);
  if (!pool || !pool.cards.length) return noCards(id);
  var cards = U.shuffle(pool.cards).slice(0, S.settings.roundSize || 999);
  var s = session(pool, { cards: cards, i: 0, right: 0, missed: [], answered: false });
  function next() {
    if (s.i >= s.cards.length) return finish();
    var card = s.cards[s.i], d = DD.qa(card, S.settings.dir === 'de-vi' ? 'vi-de' : S.settings.dir);
    s.answered = false;
    UI.view.innerHTML = '<div class="page">' + UI.studyBar(pool, ic('pen') + 'Viết', 'Đúng <b style="color:var(--text)">' + s.right + '</b> / ' + s.cards.length) +
      '<div class="stage"><div class="pbar"><i style="width:' + (s.i / s.cards.length * 100) + '%"></i></div><div class="card qbox">' +
      '<div class="qhead"><span class="qprompt">Câu ' + (s.i + 1) + ' / ' + s.cards.length + '</span><button class="btn sm ghost" id="hint">' + ic('bulb', 'sm') + 'Gợi ý</button></div>' +
      '<div class="qterm">' + (d.side === 'de' ? esc(d.q) : '<span class="dw" lang="de">' + esc(d.q) + '</span>') + meanLine(card) + '</div><div class="qz-hint" id="hintTxt"></div>' +
      '<div class="qprompt" style="margin:12px 0">' + (card.ask ? FORM_ASK : d.side === 'de' ? 'Viết bằng tiếng Đức' + (card.type === 'noun' ? ' (kèm mạo từ)' : '') : 'Viết nghĩa tiếng Việt') + '</div>' +
      '<input class="answerin" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + (card.ask ? FORM_PH : 'Gõ đáp án rồi nhấn Enter') + '">' + (d.side !== 'vi' ? UI.umlautBar('ans') : '') +
      '<div class="row" style="margin-top:14px"><button class="btn primary" id="ok">Kiểm tra</button><button class="btn ghost" id="skip">Không biết</button></div><div id="fb"></div></div></div></div>';
    var inp = $('#ans'), hints = 0; inp.focus(); UI.wireUmlauts(UI.view);
    $('#hint').onclick = function () {
      if (s.answered) return;
      hints++; var ans = card.ask ? DD.hintText(card, d.side) : DD.sideText(card, d.side);
      var art = '', body = ans, m = ans.match(/^(der|die|das)\s+/);
      if (d.side === 'de' && m) { art = m[0]; body = ans.slice(art.length); }
      $('#hintTxt').textContent = art + hintMask(body, hints); inp.focus();
    };
    var submit = function () { if (s.answered) { s.i++; next(); return; } if (!inp.value.trim()) { inp.focus(); return; } judge(DD.check(inp.value, card, d.side)); };
    $('#ok').onclick = submit;
    $('#skip').onclick = function () { if (!s.answered) judge(false, true); };
    inp.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); submit(); } };
    s.onKey = function (e) { if (s.answered && e.key === 'Enter') { e.preventDefault(); s.i++; next(); } };
    function judge(ok, skipped) {
      s.answered = true;
      var rec = DD.grade(card.id, ok, { soft: ok && hints > 0 });
      if (ok) s.right++; else s.missed.push(card);
      inp.classList.add(ok ? 'good' : 'bad'); inp.readOnly = true; inp.blur();
      var note = !ok && inp.value && d.side === 'de' && DD.wrongGender(inp.value, card) ? '<span class="exp">Đúng từ nhưng sai giống: <b>' + esc(card.article) + '</b>.</span>' : '';
      if (ok && hints) note += '<span class="exp">Có dùng gợi ý – thẻ chưa được lên hộp.</span>';
      $('#fb').innerHTML = '<div class="feedback ' + (ok ? 'good' : 'bad') + '"><div class="fbh">' + ic(ok ? 'check' : 'x') + (ok ? 'Đúng rồi!' : 'Đáp án đúng:') + '</div>' +
        '<span class="sol">' + esc(DD.sideText(card, d.side)) + '</span>' + note + feedbackExtra(card) +
        '<div class="row"><button class="btn primary sm" id="cont">Tiếp tục <kbd>Enter</kbd></button>' + (!ok && !skipped ? '<button class="btn sm ghost" id="iwas">Tôi đúng, tính lại</button>' : '') +
        '<button class="btn sm ghost" id="say">' + ic('volume', 'sm') + 'Nghe</button></div></div>';
      $('#cont').onclick = function () { s.i++; next(); };
      $('#say').onclick = function () { DD.tts.speak(DD.sayText(card), { force: true }); };
      var iw = $('#iwas'); if (iw) iw.onclick = function () { DD.undoGrade(card.id, rec); DD.grade(card.id, true); s.right++; s.missed.pop(); s.i++; next(); };
      DD.tts.speak(DD.sayText(card));
    }
  }
  function finish() {
    var acc = Math.round(s.right / s.cards.length * 100);
    if (acc === 100) UI.confetti();
    UI.view.innerHTML = '<div class="page">' + UI.studyBar(pool, ic('pen') + 'Viết', '') + '<div class="stage">' +
      UI.result(UI.ring(acc, 130), s.right + ' / ' + s.cards.length + ' câu đúng', s.missed.length ? 'Xem lại các từ bên dưới rồi thử thêm một lần nữa.' : 'Hoàn hảo – bạn viết đúng tất cả!', null,
        (s.missed.length ? '<button class="btn primary" id="redo">' + ic('repeat', 'sm') + 'Viết lại ' + s.missed.length + ' từ sai</button>' : '') +
        '<button class="btn' + (s.missed.length ? '' : ' primary') + '" id="again">' + ic('shuffle', 'sm') + 'Lượt mới</button><a class="btn ghost" href="' + backHref(pool) + '">Xong</a>') +
      missedList(s.missed) + '</div></div>';
    wireWordLinks();
    var r = $('#redo'); if (r) r.onclick = function () { s.cards = U.shuffle(s.missed); s.i = 0; s.right = 0; s.missed = []; next(); };
    $('#again').onclick = function () { V.write(id); };
    s.onKey = null;
  }
  next();
};
function hintMask(text, k) {
  var out = '', letters = 0;
  for (var i = 0; i < text.length; i++) {
    var ch = text.charAt(i);
    if (/[\s.,!?;:()'’\-–—/]/.test(ch)) { out += ch; continue; }
    out += letters < k ? ch : '_'; letters++;
  }
  return out;
}
DD.hintMask = hintMask;

/* ========================================================= NGHE – VIẾT */
V.listen = function (id) {
  var pool = DD.getPool(id || '__all');
  if (!DD.tts.ok) { UI.view.innerHTML = '<div class="page narrow">' + UI.empty('ear', 'Trình duyệt không hỗ trợ đọc tiếng Đức', 'Hãy thử Chrome hoặc Edge, và cài giọng đọc tiếng Đức cho hệ điều hành (xem Cài đặt).', '<a class="btn primary" href="#/settings">Mở cài đặt</a>') + '</div>'; return; }
  if (!pool || !pool.cards.length) return noCards(id);
  var cards = U.shuffle(pool.cards.filter(function (c) { return c.de.length <= 40; })).slice(0, Math.min(15, pool.cards.length));
  var s = session(pool, { cards: cards, i: 0, right: 0, missed: [], answered: false });
  function next() {
    if (s.i >= s.cards.length) return finish();
    var card = s.cards[s.i];
    s.answered = false;
    UI.view.innerHTML = '<div class="page">' + UI.studyBar(pool, ic('ear') + 'Nghe – viết', 'Đúng <b style="color:var(--text)">' + s.right + '</b> / ' + s.cards.length) +
      '<div class="stage"><div class="pbar"><i style="width:' + (s.i / s.cards.length * 100) + '%"></i></div><div class="card qbox" style="text-align:center">' +
      '<div class="qprompt">Câu ' + (s.i + 1) + ' / ' + s.cards.length + ' · ' + (card.ask ? 'Nghe và gõ lại dạng Präteritum' : 'Nghe và gõ lại từ tiếng Đức') + '</div>' +
      '<div class="row center" style="margin:22px 0"><button class="btn primary lg" id="play" style="height:64px;padding:0 28px;font-size:17px">' + ic('volume', 'lg') + 'Nghe</button>' +
      '<button class="btn lg" id="slow" title="Đọc chậm">' + ic('turtle') + 'Chậm</button></div>' +
      '<div class="muted small" id="mean" style="min-height:22px;margin-bottom:12px"></div>' +
      '<input class="answerin" id="ans" style="text-align:center" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ từ bạn nghe được">' + UI.umlautBar('ans', true) +
      '<div class="row center" style="margin-top:14px"><button class="btn primary" id="ok">Kiểm tra</button><button class="btn ghost" id="showm">' + ic('eye', 'sm') + 'Xem nghĩa</button><button class="btn ghost" id="skip">Bỏ qua</button></div><div id="fb" style="text-align:left"></div></div></div></div>';
    var inp = $('#ans'), peek = false; UI.wireUmlauts(UI.view);
    var play = function (rate) { DD.tts.speak(card.ask ? card.ask.text : card.de, { force: true, rate: rate }); inp.focus(); };
    $('#play').onclick = function () { play(); };
    $('#slow').onclick = function () { play(0.6); };
    $('#showm').onclick = function () { peek = true; $('#mean').textContent = card.ask ? card.de + ' – ' + card.ask.mean : card.vi; inp.focus(); };
    setTimeout(function () { play(); }, 250);
    var submit = function () { if (s.answered) { s.i++; next(); return; } if (!inp.value.trim()) { inp.focus(); return; } judge(DD.check(inp.value, card, card.ask ? 'form' : 'de')); };
    $('#ok').onclick = submit;
    $('#skip').onclick = function () { if (!s.answered) judge(false); };
    inp.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); submit(); } };
    s.onKey = function (e) { if (e.key === 'Enter' && s.answered) { e.preventDefault(); s.i++; next(); } else if (e.key === ' ' && !s.answered) { e.preventDefault(); play(); } };
    function judge(ok) {
      s.answered = true; DD.grade(card.id, ok, { soft: ok && peek });
      if (ok) s.right++; else s.missed.push(card);
      inp.classList.add(ok ? 'good' : 'bad'); inp.readOnly = true; inp.blur();
      var close = !ok && inp.value && (card.ask ? DD.distance(inp.value.replace(/^(ich|er|sie|es)\s+/i, ''), card.ask.bare) <= 1 : DD.distance(inp.value, card.de) <= 2);
      $('#fb').innerHTML = '<div class="feedback ' + (ok ? 'good' : close ? 'warn' : 'bad') + '"><div class="fbh">' + ic(ok ? 'check' : 'x') + (ok ? 'Chính xác!' : close ? 'Gần đúng! Đáp án:' : 'Đáp án:') + '</div>' +
        '<span class="sol">' + (card.ask ? esc(card.ask.text) : UI.word(card)) + '</span><span class="exp">' + (card.ask ? 'Nguyên thể: ' + esc(card.de) : esc(card.vi)) + '</span>' + feedbackExtra(card) +
        '<div class="row"><button class="btn primary sm" id="cont">Tiếp tục <kbd>Enter</kbd></button><button class="btn sm ghost" id="say">' + ic('volume', 'sm') + 'Nghe lại</button></div></div>';
      $('#cont').onclick = function () { s.i++; next(); };
      $('#say').onclick = function () { DD.tts.speak(DD.sayText(card), { force: true }); };
    }
  }
  function finish() {
    var acc = Math.round(s.right / s.cards.length * 100);
    UI.view.innerHTML = '<div class="page">' + UI.studyBar(pool, ic('ear') + 'Nghe – viết', '') + '<div class="stage">' +
      UI.result(UI.ring(acc, 130), s.right + ' / ' + s.cards.length + ' từ nghe đúng', 'Nghe – viết giúp nhớ chính tả và phát âm cùng lúc.', null,
        '<button class="btn primary" id="again">' + ic('repeat', 'sm') + 'Lượt mới</button><a class="btn ghost" href="' + backHref(pool) + '">Xong</a>') + missedList(s.missed) + '</div></div>';
    wireWordLinks();
    $('#again').onclick = function () { V.listen(id); };
    s.onKey = null;
  }
  next();
};

/* ============================================================ GHÉP THẺ */
V.match = function (id) {
  var pool = DD.getPool(id);
  var cards = pool ? pool.cards.filter(function (c) { return c.de.length <= 34 && (c.ask ? c.ask.text : c.vi).length <= 46; }) : [];
  if (!pool || cards.length < 4) return noCards(id, 'Cần ít nhất 4 thẻ để chơi Ghép thẻ.');
  var n = Math.min(6, cards.length);
  var chosen = [], seenTxt = {};
  U.shuffle(cards).forEach(function (c) { if (chosen.length >= n) return; var k = U.fold(c.vi) + '|' + U.fold(c.de); if (seenTxt[k]) return; seenTxt[k] = 1; chosen.push(c); });
  var tiles = U.shuffle(chosen.map(function (c) { return { cid: c.id, t: c.de, de: true }; }).concat(chosen.map(function (c) { return { cid: c.id, t: c.ask ? c.ask.text : c.vi, de: false }; })));
  var s = session(pool, { sel: null, left: chosen.length, t0: Date.now(), timer: null, misses: 0, missed: {}, cleanup: function () { clearInterval(s.timer); } });
  var best = !pool.virtual && S.best[pool.id];
  UI.view.innerHTML = '<div class="page">' + UI.studyBar(pool, ic('grid') + 'Ghép thẻ', best ? ic('trophy', 'sm') + ' Kỷ lục <b style="color:var(--text)">' + U.fmtTime(best) + '</b>' : '') +
    '<div class="row between" style="margin-bottom:14px"><span class="muted">' + (chosen.every(function (c) { return c.ask; }) ? 'Ghép nguyên thể với dạng Präteritum' : 'Ghép từ tiếng Đức với nghĩa tiếng Việt') + ' – ' + chosen.length + ' cặp</span><span class="timer">' + ic('clock', 'sm') + '<span id="tm">0:00</span></span></div>' +
    '<div class="matchgrid" id="mg">' + tiles.map(function (t, i) { return '<div class="tile" data-i="' + i + '" role="button" tabindex="0">' + esc(t.t) + '</div>'; }).join('') + '</div>' +
    '<div class="row center" style="margin-top:18px"><button class="btn ghost sm" id="newg">' + ic('shuffle', 'sm') + 'Ván mới</button></div></div>';
  $('#newg').onclick = function () { V.match(id); };
  s.timer = setInterval(function () { var el = document.getElementById('tm'); if (!el) { clearInterval(s.timer); return; } el.textContent = U.fmtTime(Date.now() - s.t0); }, 250);
  var grid = $('#mg');
  grid.onclick = function (e) {
    var el = e.target.closest('.tile'); if (!el) return;
    var i = +el.getAttribute('data-i');
    if (el.classList.contains('gone') || el.classList.contains('hit')) return;
    if (s.sel === null) { s.sel = i; el.classList.add('sel'); if (tiles[i].de) DD.tts.speak(tiles[i].t); return; }
    if (s.sel === i) { s.sel = null; el.classList.remove('sel'); return; }
    var a = grid.querySelector('[data-i="' + s.sel + '"]'), b = el;
    var ok = tiles[s.sel].cid === tiles[i].cid && tiles[s.sel].de !== tiles[i].de;
    a.classList.remove('sel');
    if (ok) {
      a.classList.add('hit'); b.classList.add('hit');
      if (!s.missed[tiles[i].cid]) DD.grade(tiles[i].cid, true);
      setTimeout(function () { a.classList.add('gone'); b.classList.add('gone'); }, 260);
      s.left--; if (!s.left) win();
    } else {
      s.misses++;
      var mc = tiles[s.sel].cid;
      if (!s.missed[mc]) { s.missed[mc] = 1; DD.grade(mc, false); }
      a.classList.add('miss'); b.classList.add('miss');
      setTimeout(function () { a.classList.remove('miss'); b.classList.remove('miss'); }, 420);
    }
    s.sel = null;
  };
  grid.onkeydown = function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('tile')) { e.preventDefault(); e.target.click(); } };
  function win() {
    clearInterval(s.timer);
    var ms = Date.now() - s.t0;
    var rec = !pool.virtual && (!S.best[pool.id] || ms < S.best[pool.id]);
    if (rec) { S.best[pool.id] = ms; DD.save(); UI.confetti(); }
    setTimeout(function () {
      UI.view.innerHTML = '<div class="page">' + UI.studyBar(pool, ic('grid') + 'Ghép thẻ', '') + '<div class="stage">' +
        UI.result('<div class="bigicon ' + (rec ? 'warn' : '') + '">' + ic(rec ? 'trophy' : 'clock') + '</div>', U.fmtTime(ms),
          rec ? 'Kỷ lục mới của bộ này!' : !pool.virtual && S.best[pool.id] ? 'Kỷ lục hiện tại: ' + U.fmtTime(S.best[pool.id]) : 'Ván ngẫu nhiên – không lưu kỷ lục.',
          [[chosen.length, 'Cặp đã ghép'], [s.misses, 'Lần ghép sai']],
          '<button class="btn primary" id="again">' + ic('repeat', 'sm') + 'Chơi lại</button><a class="btn ghost" href="' + backHref(pool) + '">Xong</a>') + '</div></div>';
      $('#again').onclick = function () { V.match(id); };
      s.onKey = function (e) { if (e.key === 'Enter') V.match(id); };
    }, 420);
  }
};

/* =========================================================== KIỂM TRA */
V.test = function (id) {
  var pool = DD.getPool(id);
  if (!pool || pool.cards.length < 4) return noCards(id, 'Cần ít nhất 4 thẻ để làm bài kiểm tra.');
  var N = Math.min(S.settings.testLen || 20, pool.cards.length);
  var qs = U.pick(pool.cards, N).map(function (card, idx) {
    var kind = card.ask ? 'type' : ['mc', 'type', 'tf', 'mc', 'type'][idx % 5];
    var d = DD.qa(card, kind === 'type' ? 'vi-de' : S.settings.dir);
    var o = { card: card, kind: kind, d: d };
    if (kind === 'mc') o.options = U.shuffle([d.a].concat(DD.distractors(pool.cards, card, d.side, 3)));
    if (kind === 'tf') {
      var right = Math.random() < 0.5;
      o.shown = right ? card.vi : (DD.distractors(pool.cards, card, 'vi', 1)[0] || card.vi);
      o.truth = U.plain(o.shown) === U.plain(card.vi) || DD.check(o.shown, card, 'vi');
    }
    return o;
  });
  var s = session(pool, { graded: false });
  var h = '<div class="page">' + UI.studyBar(pool, ic('test') + 'Kiểm tra', N + ' câu · không giới hạn thời gian') + '<div class="stage"><div id="testres"></div>';
  qs.forEach(function (o, i) {
    h += '<div class="card ex-item" id="q' + i + '"><div class="q"><span class="qn">' + (i + 1) + '</span><div>';
    if (o.kind === 'mc') h += (o.d.qlang === 'de' ? 'Chọn nghĩa đúng của <b class="dw" lang="de">' : 'Chọn từ tiếng Đức của <b>') + esc(o.d.q) + '</b>';
    if (o.card.ask) h += FORM_ASK + ': <b class="dw" lang="de">' + esc(o.card.de) + '</b> <span class="muted">(' + esc(o.card.ask.mean) + ')</span>';
    else if (o.kind === 'type') h += 'Viết bằng tiếng Đức' + (o.card.type === 'noun' ? ' (kèm mạo từ)' : '') + ': <b>' + esc(o.card.vi) + '</b>';
    if (o.kind === 'tf') h += '<b class="dw" lang="de">' + esc(o.card.de) + '</b> có nghĩa là „' + esc(o.shown) + '“ – đúng hay sai?';
    h += '</div></div>';
    if (o.kind === 'mc') h += '<div class="opts' + (o.d.side === 'de' ? ' de' : '') + '">' + o.options.map(function (v) { return '<label class="opt"><input type="radio" name="q' + i + '" value="' + esc(v) + '"><span>' + esc(v) + '</span></label>'; }).join('') + '</div>';
    else if (o.kind === 'type') h += '<input class="answerin" id="ti' + i + '" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + (o.card.ask ? FORM_PH : 'VD: der Tisch') + '">' + UI.umlautBar('ti' + i, true);
    else h += '<div class="opts"><label class="opt"><input type="radio" name="q' + i + '" value="true"><span>Đúng</span></label><label class="opt"><input type="radio" name="q' + i + '" value="false"><span>Sai</span></label></div>';
    h += '<div class="exp" id="e' + i + '"></div></div>';
  });
  h += '<div class="row center" style="margin:20px 0 10px"><button class="btn primary lg" id="submit">Nộp bài & xem điểm</button></div></div></div>';
  UI.view.innerHTML = h;
  UI.wireUmlauts(UI.view);
  $('#submit').onclick = function () {
    if (s.graded) { V.test(id); return; }
    var blank = qs.filter(function (o, i) { return o.kind === 'type' ? !$('#ti' + i).value.trim() : !$('#q' + i + ' input:checked'); }).length;
    if (blank && !s.warned) { s.warned = true; UI.toast('Còn ' + blank + ' câu chưa làm. Bấm “Nộp bài” lần nữa để nộp luôn.'); return; }
    s.graded = true;
    var right = 0, wrong = [];
    qs.forEach(function (o, i) {
      var box = $('#q' + i), expl = $('#e' + i), ok = false, given = '', answered = true;
      if (o.kind === 'type') {
        var inp = $('#ti' + i); given = inp.value; answered = !!given.trim();
        ok = answered && DD.check(given, o.card, o.d.side);
        inp.classList.add(ok ? 'good' : 'bad'); inp.readOnly = true;
      } else {
        var sel = box.querySelector('input:checked'); given = sel ? sel.value : ''; answered = !!sel;
        ok = answered && (o.kind === 'mc' ? DD.check(given, o.card, o.d.side) : (given === 'true') === !!o.truth);
        box.querySelectorAll('label.opt').forEach(function (l) {
          var v = l.querySelector('input').value;
          var isRight = o.kind === 'mc' ? DD.check(v, o.card, o.d.side) : ((v === 'true') === !!o.truth);
          if (isRight) l.classList.add('good');
          if (v === given && !isRight) l.classList.add('bad');
          l.querySelector('input').disabled = true;
        });
      }
      if (answered) DD.grade(o.card.id, ok);       // câu bỏ trống không làm tụt hộp ôn
      if (ok) right++; else wrong.push(o.card);
      box.classList.add(ok ? 'good' : 'bad');
      expl.innerHTML = (ok ? '<b style="color:var(--good)">Đúng.</b> ' : !answered ? '<b style="color:var(--warn)">Bỏ trống.</b> ' : '<b style="color:var(--bad)">Đáp án: ' + esc(o.kind === 'type' ? o.d.a : o.kind === 'tf' ? (o.truth ? 'Đúng' : 'Sai') : o.d.a) + '.</b> ') +
        UI.word(o.card) + ' = ' + esc(o.card.vi) + (o.card.ex ? ' · „' + esc(o.card.ex) + '“' : '');
    });
    var pct = Math.round(right / qs.length * 100);
    if (pct >= 90) UI.confetti();
    $('#testres').innerHTML = UI.result(UI.ring(pct, 130), right + ' / ' + qs.length + ' câu đúng', pct >= 90 ? 'Xuất sắc!' : pct >= 70 ? 'Khá tốt – xem lại các câu sai bên dưới.' : 'Hãy ôn lại rồi làm thêm lần nữa nhé.', null,
      '<button class="btn primary" id="newt">' + ic('repeat', 'sm') + 'Làm bài mới</button>' + (wrong.length ? '<button class="btn" id="learnw">' + ic('target', 'sm') + 'Học lại ' + wrong.length + ' từ sai</button>' : '') +
      '<a class="btn ghost" href="' + backHref(pool) + '">Xong</a>') + '<div style="height:18px"></div>';
    $('#newt').onclick = function () { V.test(id); };
    var lw = $('#learnw'); if (lw) lw.onclick = function () { DD.tempPool = { id: '__tmp', title: 'Từ sai trong bài kiểm tra', cards: wrong, virtual: true }; UI.go('#/learn/__tmp'); };
    $('#submit').textContent = 'Làm bài mới';
    window.scrollTo(0, 0);
  };
};

/* ===================================== chọn nguồn từ (Quiz, der/die/das, Động từ) */
function sourcePicker(picked, filter) {
  function count(id) { var p = DD.getPool(id); return p ? p.cards.filter(filter || function () { return true; }).length : 0; }
  function pick(id, title, sub) {
    var n = count(id); if (!n) return '';
    return '<label class="pick' + (picked[id] ? ' on' : '') + '"><input type="checkbox" value="' + esc(id) + '"' + (picked[id] ? ' checked' : '') + '><span class="t" title="' + esc(title) + '">' + (sub ? '<b>' + esc(sub) + '</b> · ' : '') + esc(title) + '</span><span class="n">' + n + '</span></label>';
  }
  function group(key, title, color, items, open) {
    var body = items.join('');
    if (!body) return '';
    var on = items.length && body.indexOf('class="pick on"') > -1;
    return '<details class="picker" data-g="' + key + '"' + (open || on ? ' open' : '') + '><summary>' + ic('chev', 'sm chev') + '<span class="dot" style="width:9px;height:9px;border-radius:50%;background:' + color + '"></span>' + title +
      '<button type="button" class="btn sm ghost" data-all="' + key + '" style="margin-left:auto">Chọn cả nhóm</button></summary><div class="items">' + body + '</div></details>';
  }
  var h = group('sp', 'Đặc biệt', 'var(--accent)', [pick('__due', 'Ôn tập hôm nay'), pick('__star', 'Từ gắn sao'), pick('__hard', 'Từ hay sai')], true);
  DD.levels.forEach(function (lv) {
    h += group(lv, DD.levelTitle(lv), (DD.levelInfo[lv]).color, DD.lessonsOf(lv).map(function (d) { return pick(d.id, d.title, 'L' + d.n); }));
  });
  h += group('x', 'Bộ chủ đề', 'var(--lv-x)', DD.decksOfKind('extra').map(function (d) { return pick(d.id, d.title); }));
  h += group('me', 'Bộ của tôi', 'var(--lv-me)', DD.decksOfKind('custom').map(function (d) { return pick(d.id, d.title); }));
  return h;
}
function wirePicker(root, picked, onChange) {
  root.querySelectorAll('.pick input').forEach(function (cb) {
    cb.onchange = function () { picked[cb.value] = cb.checked ? 1 : 0; if (!cb.checked) delete picked[cb.value]; cb.parentNode.classList.toggle('on', cb.checked); onChange(); };
  });
  root.querySelectorAll('[data-all]').forEach(function (b) {
    b.onclick = function (e) {
      e.preventDefault(); e.stopPropagation();
      var g = root.querySelector('.picker[data-g="' + b.getAttribute('data-all') + '"]'), boxes = g.querySelectorAll('.pick input');
      var allOn = Array.prototype.every.call(boxes, function (x) { return x.checked; });
      boxes.forEach(function (x) { x.checked = !allOn; if (!allOn) picked[x.value] = 1; else delete picked[x.value]; x.parentNode.classList.toggle('on', !allOn); });
      g.open = true; onChange();
    };
  });
}
function cardsFrom(picked, filter) {
  var seen = {}, out = [];
  Object.keys(picked).forEach(function (id) {
    var p = DD.getPool(id); if (!p) return;
    p.cards.forEach(function (c) { if (!seen[c.id] && (!filter || filter(c))) { seen[c.id] = 1; out.push(c); } });
  });
  return out;
}
function pickedFrom(id, saved) {
  var picked = {};
  if (id) { if (/^mix:/.test(id)) id.slice(4).split(',').forEach(function (x) { picked[x] = 1; }); else picked[id] = 1; }
  else (saved || []).forEach(function (x) { if (DD.getPool(x)) picked[x] = 1; });
  return picked;
}
function setupPage(o) {
  /* o: { title, icon, sub, picked, filter, extraHtml, onStart(cards), back } */
  var h = '<div class="page narrow">' + UI.crumb(o.back || '#/practice', 'Luyện tập') + '<h1>' + o.title + '</h1><p class="sub">' + o.sub + '</p>' +
    '<div class="card formcard"><div class="step"><span class="stepn">1</span>Chọn nguồn từ</div><div id="picker">' + sourcePicker(o.picked, o.filter) + '</div>' +
    (o.extraHtml || '') +
    '<div class="row" style="margin-top:20px"><button class="btn primary lg" id="go">' + ic('sparkle') + 'Bắt đầu</button><span class="muted small" id="info"></span>' +
    '<button class="btn ghost sm" id="clear" style="margin-left:auto">Bỏ chọn hết</button></div></div></div>';
  UI.view.innerHTML = h;
  function info() {
    var n = cardsFrom(o.picked, o.filter).length;
    $('#info').textContent = n ? n + ' ' + (o.unit || 'từ') + ' trong các bộ đã chọn' : 'Chưa chọn bộ nào';
    $('#go').disabled = !n;
  }
  wirePicker($('#picker'), o.picked, info);
  $('#clear').onclick = function () { Object.keys(o.picked).forEach(function (k) { delete o.picked[k]; }); $$('#picker .pick input').forEach(function (x) { x.checked = false; x.parentNode.classList.remove('on'); }); info(); };
  $('#go').onclick = function () { var cards = cardsFrom(o.picked, o.filter); if (cards.length) o.onStart(cards); };
  info();
  if (!Object.keys(o.picked).length) { var lv = S.lastLevel || 'A1', g = $('.picker[data-g="' + lv + '"]'); if (g) g.open = true; }
}

/* ================================================================ QUIZ */
V.quiz = function (id) {
  var opt = Object.assign({ dir: 'vi-de', n: '10', decks: [] }, S.settings.quiz || {});
  var picked = pickedFrom(id, opt.decks);
  var poolTitle = id && DD.getPool(id) ? DD.getPool(id).title : '';
  function setup() {
    DD.session = null;
    setupPage({ title: 'Quiz', back: id && !/^(__|level-|mix:)/.test(id) ? '#/deck/' + enc(id) : '#/practice', picked: picked,
      sub: 'Tự gõ đáp án rồi kiểm tra ngay. Không phân biệt hoa/thường; gõ ae/oe/ue/ss thay cho ä/ö/ü/ß; tiếng Việt gõ không dấu cũng được. Mạo từ có thể bỏ qua, nhưng nếu gõ thì phải đúng.',
      extraHtml: '<div class="formgrid" style="margin-top:22px"><div><div class="step"><span class="stepn">2</span>Hướng hỏi</div><div class="field"><select id="qzDir">' +
        [['vi-de', 'Việt → Đức (gõ tiếng Đức)'], ['de-vi', 'Đức → Việt (gõ tiếng Việt)'], ['mixed', 'Trộn cả hai chiều']].map(function (o) { return '<option value="' + o[0] + '"' + (opt.dir === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') +
        '</select></div></div><div><div class="step"><span class="stepn">3</span>Số câu</div><div class="field"><select id="qzN">' +
        [['10', '10 câu'], ['20', '20 câu'], ['30', '30 câu'], ['all', 'Tất cả thẻ đã chọn']].map(function (o) { return '<option value="' + o[0] + '"' + (String(opt.n) === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></div></div></div>',
      onStart: function (cards) {
        var dir = $('#qzDir').value, n = $('#qzN').value;
        S.settings.quiz = { dir: dir, n: n, decks: Object.keys(picked).filter(function (k) { return k !== '__tmp'; }) }; DD.save();
        var count = n === 'all' ? cards.length : Math.min(+n || 10, cards.length);
        run(cards, count, dir);
      } });
  }
  function makeItems(cards, dir) { return cards.map(function (c) { return { card: c, d: DD.qa(c, dir), done: false, ok: false, hint: 0, given: '', rec: null }; }); }
  function run(all, count, dir) { play(makeItems(DD.roundCards(all).length > count ? U.pick(DD.roundCards(all).slice(0, Math.max(count * 2, count)), count) : U.shuffle(all).slice(0, count), dir), all, count, dir); }
  function play(items, all, count, dir) {
    var pool = { id: id || '__quiz', title: poolTitle || 'Quiz' };
    var s = session(pool, { exitHref: '#/quiz' + (id ? '/' + enc(id) : ''), finished: false });
    window.scrollTo(0, 0);
    var h = '<div class="page"><div class="studybar"><div><button class="btn ghost sm" id="qzBack">' + ic('back', 'sm') + '<span>Thiết lập</span></button></div>' +
      '<div class="title"><span>' + ic('quiz') + 'Quiz</span><small>' + items.length + ' câu</small></div><div class="right"><kbd>Enter</kbd> kiểm tra / câu tiếp</div></div>' +
      '<div class="stage"><div class="card qz-sticky"><b id="qzScore" style="white-space:nowrap"></b><div class="pbar"><i id="qzBar" style="width:0"></i></div><button class="btn sm soft" id="qzAllChk">Kiểm tra tất cả</button></div><div id="qzRes"></div>';
    items.forEach(function (it, i) {
      var d = it.d;
      h += '<div class="card ex-item" id="qzI' + i + '"><div class="q" style="margin-bottom:12px"><span class="qn">' + (i + 1) + '</span><div class="grow">' +
        '<div class="qprompt" style="margin-bottom:2px">' + (it.card.ask ? FORM_ASK : d.side === 'de' ? 'Viết bằng tiếng Đức' : 'Viết nghĩa tiếng Việt') + '</div>' +
        '<div class="qz-term">' + (d.qlang === 'de' ? UI.word(it.card) : esc(d.q)) + (d.qlang === 'de' ? '<button class="iconbtn sm" data-say="' + i + '" title="Nghe">' + ic('volume') + '</button>' : '') + '</div>' + meanLine(it.card) + '</div></div>' +
        '<div class="qz-ans"><input class="answerin" id="qzA' + i + '" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + (it.card.ask ? FORM_PH : d.side === 'de' ? 'Gõ từ tiếng Đức…' : 'Gõ nghĩa tiếng Việt…') + '">' +
        '<button class="btn primary" data-chk="' + i + '">Kiểm tra</button><button class="btn" data-hint="' + i + '" title="Gợi ý từng chữ cái">' + ic('bulb') + '</button></div>' +
        (d.side !== 'vi' ? UI.umlautBar('qzA' + i, true) : '') + '<div class="qz-hint" id="qzH' + i + '"></div><div id="qzF' + i + '"></div></div>';
    });
    UI.view.innerHTML = h + '</div></div>';
    UI.wireUmlauts(UI.view);
    $('#qzBack').onclick = setup;
    $('#qzAllChk').onclick = function () { items.forEach(function (it, i) { if (!it.done) check(i, true); }); };
    $$('[data-say]').forEach(function (b) { b.onclick = function () { DD.tts.speak(items[+b.getAttribute('data-say')].card.de, { force: true }); }; });
    $$('[data-chk]').forEach(function (b) { b.onclick = function () { var i = +b.getAttribute('data-chk'); if (items[i].done) focusNext(i); else check(i, false); }; });
    $$('[data-hint]').forEach(function (b) { b.onclick = function () { hint(+b.getAttribute('data-hint')); }; });
    items.forEach(function (it, i) {
      $('#qzA' + i).onkeydown = function (e) {
        if (e.key !== 'Enter') return;
        e.preventDefault();
        if (it.done) focusNext(i); else { check(i, false); if (it.done && it.ok) focusNext(i); }
      };
    });
    s.onKey = function (e) { if (e.key === 'Enter') { e.preventDefault(); focusNext(-1); } };
    function focusNext(i) {
      var j = -1, k;
      for (k = i + 1; k < items.length; k++) if (!items[k].done) { j = k; break; }
      if (j < 0) for (k = 0; k < items.length; k++) if (!items[k].done) { j = k; break; }
      if (j < 0) return;
      var inp = $('#qzA' + j); inp.focus();
      if (inp.scrollIntoView) inp.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }
    function hint(i) {
      var it = items[i]; if (it.done) return;
      var ans = DD.hintText(it.card, it.d.side);
      var art = '', body = ans, m = ans.match(/^(der|die|das)\s+/i);
      if (it.d.side === 'de' && m) { art = m[0]; body = ans.slice(art.length); }
      it.hint++;
      $('#qzH' + i).textContent = art + hintMask(body, it.hint);
      $('#qzA' + i).focus();
    }
    function check(i, force) {
      var it = items[i]; if (it.done) return;
      var inp = $('#qzA' + i);
      if (!inp.value.trim() && !force) { UI.toast('Hãy gõ đáp án trước (hoặc dùng Gợi ý)'); inp.focus(); return; }
      it.done = true; it.given = inp.value;
      it.ok = !!it.given.trim() && DD.check(it.given, it.card, it.d.side);
      if (it.given.trim()) it.rec = DD.grade(it.card.id, it.ok, { soft: it.ok && it.hint > 0 });
      inp.readOnly = true;
      showFb(i); update();
    }
    function showFb(i) {
      var it = items[i], c = it.card, d = it.d, g = it.given, full = DD.sideText(c, d.side);
      var box = $('#qzI' + i); box.classList.remove('good', 'bad'); box.classList.add(it.ok ? 'good' : 'bad');
      var inp = $('#qzA' + i); inp.classList.remove('good', 'bad'); inp.classList.add(it.ok ? 'good' : 'bad');
      var note = '';
      if (d.side === 'de' && c.type === 'noun') {
        if (it.ok && !/^(der|die|das)\s/i.test(g.trim())) note = '<span class="exp">Nhớ học kèm mạo từ: <b>' + esc(c.de) + '</b></span>';
        if (!it.ok && g && DD.wrongGender(g, c)) note = '<span class="exp">Đúng từ nhưng sai mạo từ.</span>';
      }
      if (it.ok && it.hint) note += '<span class="exp">Có dùng gợi ý – thẻ chưa được tính là lên hộp.</span>';
      $('#qzF' + i).innerHTML = '<div class="feedback ' + (it.ok ? 'good' : 'bad') + '"><div class="fbh">' + ic(it.ok ? 'check' : 'x') +
        (it.ok ? 'Chính xác!' : g.trim() ? 'Chưa đúng – đáp án:' : 'Bỏ trống – đáp án:') + '</div>' +
        (!it.ok || U.fold(g) !== U.fold(full) ? '<span class="sol">' + esc(full) + '</span>' : '') + note + feedbackExtra(c) +
        (!it.ok && g.trim() ? '<div class="row"><button class="btn sm ghost" id="qzRedo' + i + '">Tôi đúng, tính lại</button></div>' : '') + '</div>';
      var rb = $('#qzRedo' + i);
      if (rb) rb.onclick = function () { DD.undoGrade(c.id, it.rec); it.ok = true; it.rec = DD.grade(c.id, true, { soft: it.hint > 0 }); showFb(i); update(); };
      if (!it.ok) DD.tts.speak(DD.sayText(c));
    }
    function update() {
      var done = 0, ok = 0;
      items.forEach(function (it) { if (it.done) done++; if (it.ok) ok++; });
      $('#qzScore').textContent = 'Đã làm ' + done + '/' + items.length + ' · đúng ' + ok;
      $('#qzBar').style.width = (done / items.length * 100) + '%';
      if (done === items.length) finish(ok);
    }
    function finish(ok) {
      var pct = Math.round(ok / items.length * 100);
      var wrong = items.filter(function (it) { return !it.ok; }).map(function (it) { return it.card; });
      $('#qzAllChk').style.display = 'none';
      if (pct === 100 && !s.finished) UI.confetti();
      $('#qzRes').innerHTML = UI.result(UI.ring(pct, 120), ok + ' / ' + items.length + ' câu đúng', wrong.length ? 'Có ' + wrong.length + ' câu chưa đúng – kéo xuống để xem đáp án.' : 'Tuyệt vời, bạn đúng hết!', null,
        (wrong.length ? '<button class="btn primary" id="qzRetry">' + ic('repeat', 'sm') + 'Làm lại ' + wrong.length + ' câu sai</button>' : '') +
        '<button class="btn' + (wrong.length ? '' : ' primary') + '" id="qzNew">' + ic('sparkle', 'sm') + 'Quiz mới</button><button class="btn ghost" id="qzSetup">Đổi thiết lập</button>') + '<div style="height:16px"></div>';
      var rt = $('#qzRetry'); if (rt) rt.onclick = function () { play(makeItems(U.shuffle(wrong), dir), all, count, dir); };
      $('#qzNew').onclick = function () { run(all, count, dir); };
      $('#qzSetup').onclick = setup;
      if (!s.finished) { s.finished = true; window.scrollTo(0, 0); }
    }
    update();
    var first = $('#qzA0'); if (first) first.focus();
  }
  if (id && DD.getPool(id) && DD.getPool(id).cards.length) {
    // mở từ một bộ cụ thể: vào thẳng bài với thiết lập đã lưu
    var cards = cardsFrom(picked);
    var count = opt.n === 'all' ? cards.length : Math.min(+opt.n || 10, cards.length);
    run(cards, count, opt.dir);
  } else setup();
};

/* ======================================================== der · die · das */
function isGenderCard(c) { return c.type === 'noun' && c.article && c.plural && c.plural !== 'Pl.'; }
V.artikel = function (id) {
  var picked = pickedFrom(id, S.settings.artikelDecks);
  if (id && DD.getPool(id)) { var cs = cardsFrom(picked, isGenderCard); if (cs.length >= 4) return runArtikel(cs, DD.getPool(id)); }
  setupPage({ title: 'Luyện der · die · das', picked: picked, filter: isGenderCard, unit: 'danh từ',
    sub: 'Nhìn danh từ, chọn đúng mạo từ. Phím tắt: <kbd>1</kbd> der · <kbd>2</kbd> die · <kbd>3</kbd> das. Trả lời đúng liên tiếp để lập chuỗi kỷ lục!',
    onStart: function (cards) { S.settings.artikelDecks = Object.keys(picked); DD.save(); runArtikel(cards, { id: '__artikel', title: Object.keys(picked).length + ' bộ đã chọn', virtual: true }); } });
};
function runArtikel(all, src) {
  var pool = { id: src.id, title: src.title, virtual: src.virtual };
  var round = DD.roundCards(all, 20);
  var s = session(pool, { exitHref: src.virtual ? '#/artikel' : '#/deck/' + enc(src.id), q: U.shuffle(round), i: 0, right: 0, streak: 0, best: S.best.artikel || 0, wrong: [], answered: false });
  var G = [['der', 'giống đực', 'var(--g-der)'], ['die', 'giống cái', 'var(--g-die)'], ['das', 'giống trung', 'var(--g-das)']];
  function next() {
    if (s.i >= s.q.length) return finish();
    var c = s.q[s.i]; s.answered = false;
    UI.view.innerHTML = '<div class="page">' + UI.studyBar(pool, ic('tag') + 'der · die · das', '<kbd>1</kbd> der <kbd>2</kbd> die <kbd>3</kbd> das') +
      '<div class="stage"><div class="pbar"><i style="width:' + (s.i / s.q.length * 100) + '%"></i></div>' +
      '<div class="row between" style="margin-bottom:12px"><span class="streakpill">' + ic('flame', 'sm') + 'Chuỗi ' + s.streak + '</span><span class="muted small">' + ic('trophy', 'sm') + ' Kỷ lục ' + s.best + ' · Câu ' + (s.i + 1) + '/' + s.q.length + '</span></div>' +
      '<div class="card qbox" style="text-align:center"><div class="qprompt">Chọn mạo từ đúng</div>' +
      '<div class="qterm" style="margin:16px 0 6px"><span class="dw big" lang="de">' + esc(c.bare) + '</span></div><div class="muted" style="margin-bottom:24px">' + esc(c.vi) + '</div>' +
      '<div class="gbtns">' + G.map(function (g, i) { return '<button class="gbtn" style="--gc:' + g[2] + '" data-a="' + g[0] + '">' + g[0] + '<small>' + (i + 1) + ' · ' + g[1] + '</small></button>'; }).join('') + '</div>' +
      '<div id="fb" style="text-align:left"></div></div></div></div>';
    $$('.gbtn').forEach(function (b) { b.onclick = function () { answer(b.getAttribute('data-a')); }; });
    s.onKey = function (e) {
      if (s.answered) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); clearTimeout(s.auto); s.i++; next(); } return; }
      var k = { '1': 'der', '2': 'die', '3': 'das', 'r': 'der', 'e': 'die', 's': 'das' }[e.key];
      if (k) answer(k);
    };
  }
  function answer(a) {
    if (s.answered) return;
    var c = s.q[s.i], ok = a === c.article;
    s.answered = true;
    DD.grade(c.id, ok);
    if (ok) { s.right++; s.streak++; if (s.streak > s.best) { s.best = s.streak; S.best.artikel = s.best; DD.save(); } }
    else { s.streak = 0; s.wrong.push(c); }
    $$('.gbtn').forEach(function (b) { var v = b.getAttribute('data-a'); if (v === c.article) b.classList.add('good'); else if (v === a) b.classList.add('bad'); b.disabled = true; });
    $('#fb').innerHTML = '<div class="feedback ' + (ok ? 'good' : 'bad') + '"><div class="fbh">' + ic(ok ? 'check' : 'x') + (ok ? 'Đúng!' : 'Sai rồi:') + '</div>' +
      '<span class="sol">' + UI.word(c) + '</span>' + feedbackExtra(c) + (ok ? '' : '<div class="row"><button class="btn primary sm" id="cont">Tiếp tục <kbd>Enter</kbd></button></div>') + '</div>';
    DD.tts.speak(c.de);
    if (ok) s.auto = setTimeout(function () { if (DD.session === s && s.answered) { s.i++; next(); } }, 1100);
    else $('#cont').onclick = function () { s.i++; next(); };
  }
  function finish() {
    var pct = Math.round(s.right / s.q.length * 100);
    if (pct >= 90) UI.confetti();
    UI.view.innerHTML = '<div class="page">' + UI.studyBar(pool, ic('tag') + 'der · die · das', '') + '<div class="stage">' +
      UI.result(UI.ring(pct, 130), s.right + ' / ' + s.q.length + ' đúng', 'Kỷ lục chuỗi đúng liên tiếp: ' + s.best, null,
        '<button class="btn primary" id="again">' + ic('repeat', 'sm') + 'Lượt mới</button>' + (s.wrong.length ? '<button class="btn" id="redo">Luyện lại ' + s.wrong.length + ' từ sai</button>' : '') +
        '<a class="btn ghost" href="' + s.exitHref + '">Xong</a>') + missedList(s.wrong, 'Từ chọn sai mạo từ') +
      '<div class="card pad" style="margin-top:16px"><b>' + ic('bulb', 'sm') + ' Mẹo đoán giống</b><p class="muted small" style="margin-top:6px">-ung, -heit, -keit, -schaft, -ion, -tät → <span class="g-die">die</span> · -chen, -lein, -ment, -um → <span class="g-das">das</span> · -er (người), -ling, ngày/tháng/mùa → <span class="g-der">der</span>. <a href="#/grammar/artikel">Xem bài ngữ pháp</a></p></div></div></div>';
    wireWordLinks();
    $('#again').onclick = function () { runArtikel(all, src); };
    var r = $('#redo'); if (r) r.onclick = function () { runArtikel(s.wrong, src); };
    s.onKey = function (e) { if (e.key === 'Enter') runArtikel(all, src); };
  }
  next();
}

/* ======================================================= ĐỘNG TỪ */
function isVerbCard(c) { return !!(c.forms && c.forms.perf && c.forms.prat); }
V.verbs = function (id) {
  var picked = pickedFrom(id, S.settings.verbDecks);
  var mode = S.settings.verbMode || 'perf';
  var extra = '<div class="step" style="margin-top:22px"><span class="stepn">2</span>Dạng cần luyện</div><div class="seg" id="vmode">' +
    [['perf', 'Perfekt (hat gemacht)'], ['prat', 'Präteritum (machte)'], ['both', 'Cả hai']].map(function (m) { return '<button data-v="' + m[0] + '"' + (mode === m[0] ? ' class="on"' : '') + '>' + m[1] + '</button>'; }).join('') + '</div>';
  if (id && DD.getPool(id)) { var cs = cardsFrom(picked, isVerbCard); if (cs.length >= 3) return runVerbs(cs, DD.getPool(id), mode); }
  setupPage({ title: 'Luyện động từ', picked: picked, filter: isVerbCard, unit: 'động từ', extraHtml: extra,
    sub: 'Gõ dạng quá khứ của động từ. Perfekt cần cả trợ động từ (hat/ist): ví dụ <b>ist gegangen</b>. Präteritum gõ dạng ngôi er/sie/es: ví dụ <b>ging</b>.',
    onStart: function (cards) { S.settings.verbDecks = Object.keys(picked); S.settings.verbMode = mode; DD.save(); runVerbs(cards, { id: '__verbs', title: Object.keys(picked).length + ' bộ đã chọn', virtual: true }, mode); } });
  $$('#vmode button').forEach(function (b) { b.onclick = function () { mode = b.getAttribute('data-v'); $$('#vmode button').forEach(function (x) { x.classList.toggle('on', x === b); }); }; });
};
function runVerbs(all, src, mode) {
  var pool = { id: src.id, title: src.title, virtual: src.virtual };
  var q = DD.roundCards(all, 15).map(function (c) { return { c: c, f: mode === 'both' ? (Math.random() < 0.5 ? 'perf' : 'prat') : mode }; });
  q = U.shuffle(q);
  var s = session(pool, { exitHref: src.virtual ? '#/verbs' : '#/deck/' + enc(src.id), i: 0, right: 0, wrong: [], answered: false });
  function strip(x) { return U.fold(x).replace(/^(er|sie|es|ich)\s+/, ''); }
  function next() {
    if (s.i >= q.length) return finish();
    var it = q[s.i], c = it.c, want = it.f === 'perf' ? c.forms.perf : c.forms.prat;
    s.answered = false;
    UI.view.innerHTML = '<div class="page">' + UI.studyBar(pool, ic('verb') + 'Động từ', 'Đúng <b style="color:var(--text)">' + s.right + '</b> / ' + q.length) +
      '<div class="stage"><div class="pbar"><i style="width:' + (s.i / q.length * 100) + '%"></i></div><div class="card qbox">' +
      '<div class="qhead"><span class="qprompt">Câu ' + (s.i + 1) + ' / ' + q.length + '</span><button class="iconbtn sm" id="spk" title="Nghe">' + ic('volume') + '</button></div>' +
      '<div class="qterm" style="margin-bottom:4px"><span class="dw" lang="de">' + esc(c.de) + '</span></div><div class="muted" style="margin-bottom:22px">' + esc(c.vi) + (c.forms.er ? ' · hiện tại: er ' + esc(c.forms.er) : '') + '</div>' +
      '<div class="qprompt" style="margin-bottom:10px">' + (it.f === 'perf' ? 'Perfekt (ngôi er): trợ động từ + Partizip II' : 'Präteritum (ngôi er)') + '</div>' +
      '<div class="qz-ans"><span class="btn" style="pointer-events:none;height:50px">er</span><input class="answerin" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + (it.f === 'perf' ? 'hat … / ist …' : '…') + '"></div>' + UI.umlautBar('ans', true) +
      '<div class="row" style="margin-top:14px"><button class="btn primary" id="ok">Kiểm tra</button><button class="btn ghost" id="skip">Không biết</button></div><div id="fb"></div></div></div></div>';
    var inp = $('#ans'); inp.focus(); UI.wireUmlauts(UI.view);
    $('#spk').onclick = function () { DD.tts.speak(c.de, { force: true }); };
    var submit = function () { if (s.answered) { s.i++; next(); return; } if (!inp.value.trim()) { inp.focus(); return; } judge(strip(inp.value) === strip(want)); };
    $('#ok').onclick = submit;
    $('#skip').onclick = function () { if (!s.answered) judge(false); };
    inp.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); submit(); } };
    s.onKey = function (e) { if (s.answered && e.key === 'Enter') { e.preventDefault(); s.i++; next(); } };
    function judge(ok) {
      s.answered = true; DD.grade(c.id, ok);
      if (ok) s.right++; else s.wrong.push(c);
      inp.classList.add(ok ? 'good' : 'bad'); inp.readOnly = true; inp.blur();
      var note = '';
      if (!ok && it.f === 'perf' && inp.value) {
        var g = strip(inp.value), w = strip(want);
        if (g.split(' ').slice(1).join(' ') === w.split(' ').slice(1).join(' ')) note = '<span class="exp">Đúng Partizip II nhưng <b>sai trợ động từ</b> (' + esc(want.split(' ')[0]) + ').</span>';
      }
      $('#fb').innerHTML = '<div class="feedback ' + (ok ? 'good' : 'bad') + '"><div class="fbh">' + ic(ok ? 'check' : 'x') + (ok ? 'Chính xác!' : 'Đáp án:') + '</div>' +
        '<span class="sol">er ' + esc(want) + '</span>' + note + '<span class="exp">' + esc(c.de) + ' → ' + esc(c.formsText) + '</span>' + UI.exampleHtml(c) +
        '<div class="row"><button class="btn primary sm" id="cont">Tiếp tục <kbd>Enter</kbd></button></div></div>';
      $('#cont').onclick = function () { s.i++; next(); };
      DD.tts.speak(want);
    }
  }
  function finish() {
    var pct = Math.round(s.right / q.length * 100);
    if (pct >= 90) UI.confetti();
    UI.view.innerHTML = '<div class="page">' + UI.studyBar(pool, ic('verb') + 'Động từ', '') + '<div class="stage">' +
      UI.result(UI.ring(pct, 130), s.right + ' / ' + q.length + ' đúng', 'Ôn lại các động từ sai, chú ý trợ động từ <b>sein</b> với động từ chỉ di chuyển và thay đổi trạng thái.', null,
        '<button class="btn primary" id="again">' + ic('repeat', 'sm') + 'Lượt mới</button>' + (s.wrong.length ? '<button class="btn" id="redo">Luyện lại ' + s.wrong.length + ' từ sai</button>' : '') +
        '<a class="btn ghost" href="#/grammar/perfekt">Bài Perfekt</a>') +
      (s.wrong.length ? '<div class="sechead"><h2>Cần xem lại</h2></div><div class="card listcard">' + s.wrong.map(function (c) { return '<div class="listrow"><div class="de">' + esc(c.de) + '</div><div class="vi">' + esc(c.formsText) + '</div></div>'; }).join('') + '</div>' : '') + '</div></div>';
    $('#again').onclick = function () { runVerbs(all, src, mode); };
    var r = $('#redo'); if (r) r.onclick = function () { runVerbs(s.wrong, src, mode); };
    s.onKey = function (e) { if (e.key === 'Enter') runVerbs(all, src, mode); };
  }
  next();
}

})();
