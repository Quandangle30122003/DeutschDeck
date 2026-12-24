/* =========================================================================
   DeutschDeck – exam.js · Bài kiểm tra cuối chặng (A1, A2, B1)
   #/exam                 danh sách đề
   #/exam/<id>            giới thiệu đề
   #/exam/<id>/run        làm bài (có đồng hồ)
   #/exam/<id>/result     kết quả lần làm gần nhất + xem lại đáp án

   - Bài đang làm dở lưu trong localStorage['deutschdeck.exam'] sau mỗi
     thao tác → tải lại trang / mở lại app vẫn làm tiếp được.
   - Đồng hồ chỉ chạy khi trang làm bài đang mở và đang hiển thị.
   - Phần nghe đọc bằng giọng tiếng Đức của máy (SpeechSynthesis), mỗi đoạn
     tối đa 2 lần (số lần đã nghe lưu trong bài làm dở).
   - Kết quả lưu trong S.exams[id]: điểm cao nhất, các lần làm, bài làm
     gần nhất (để xem lại).
   ========================================================================= */
(function () {
'use strict';
var DD = window.DD, U = DD.util, S = DD.S, UI = DD.ui, esc = U.esc, enc = U.enc, ic = UI.ic;
var V = DD.views;
function $(sel) { return UI.view.querySelector(sel); }
function $$(sel) { return UI.view.querySelectorAll(sel); }

var SKEY = 'deutschdeck.exam';
var PASS = 60;                       // % để đạt (giống các kỳ thi Goethe/ÖSD)
function levels() { return DD.levels; }
var TF = [['R', 'Richtig', 'Đúng'], ['F', 'Falsch', 'Sai']];

/* ------------------------------------------------------------ dữ liệu đề */
function prep(x) {
  if (!x || x._prepped) return x;
  var n = 0;
  x.sections.forEach(function (sec, si) {
    sec.items.forEach(function (it) { it.n = ++n; it.si = si; });
  });
  x.total = n; x._prepped = true;
  return x;
}
function getExam(id) { return prep(DD.examById[id]); }
function hasListening(x) { return x.sections.some(function (s) { return !!s.clips; }); }
function items(x) { var a = []; x.sections.forEach(function (s) { a = a.concat(s.items); }); return a; }
function lvColor(lv) { var i = DD.levelInfo && DD.levelInfo[lv]; return i ? i.color : 'var(--accent)'; }
DD.examList = function () { return DD.exams.map(prep); };

/* chuẩn hóa câu trả lời điền từ: không phân biệt hoa/thường, ä = ae, ö = oe, ü = ue, ß = ss
   (nhưng "a" KHÔNG thay được "ä": fahrt ≠ fährt) */
function norm(s) {
  return String(s == null ? '' : s).toLowerCase()
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .replace(/[.!?,;:„“”"'’‘«»]/g, ' ').replace(/\s+/g, ' ').trim();
}
function correctValue(it) { return it.t === 'tf' ? (it.a ? 'R' : 'F') : it.a; }
function isRight(it, v) {
  if (v == null || v === '') return false;
  if (it.t === 'tf') return v === (it.a ? 'R' : 'F');
  if (it.t === 'fill') return [it.a].concat(it.alt || []).map(norm).indexOf(norm(v)) > -1;
  return v === it.a;
}
DD.examIsRight = isRight; DD.examNorm = norm;

/* ----------------------------------------------------- phần NGHE (TTS) */
var RATE = { A1: 0.85, A2: 0.92, B1: 0.98, B2: 1.0 };
var audio = { token: 0, key: null };
function deVoices() { return DD.tts.ok ? DD.tts.voices() : []; }
DD.examVoices = deVoices;
function pickVoices() {
  var vs = deVoices(); if (!vs.length) return { f: null, m: null };
  var de = vs.filter(function (v) { return /de-DE/i.test(v.lang); }); if (!de.length) de = vs;
  var FEM = /anna|petra|katja|hedda|marlene|vicki|helena|leonie|amala|seraphina|elke|katharina|female|weiblich/i;
  var MAL = /markus|stefan|conrad|hans|yannick|killian|florian|jonas|daniel|viktor|ralf|bernd|male|männlich/i;
  var f = de.filter(function (v) { return FEM.test(v.name); })[0] || de[0];
  var m = de.filter(function (v) { return MAL.test(v.name) && v !== f; })[0] || de.filter(function (v) { return v !== f; })[0] || null;
  return { f: f, m: m };
}
function sentences(t) { return (String(t).match(/[^.!?]+[.!?]*/g) || [t]).map(function (x) { return x.trim(); }).filter(Boolean); }
function stopAudio() { audio.token++; audio.key = null; if (DD.tts.ok) { try { speechSynthesis.cancel(); } catch (e) {} } }
/* đọc một đoạn: onStep(i, n) trước mỗi câu, onEnd(ok, lỗi) khi xong */
function playClip(key, clip, rate, onStep, onEnd) {
  stopAudio();
  if (!DD.tts.ok) { if (onEnd) onEnd(false, 'unsupported'); return; }
  var tok = audio.token, vs = pickVoices(), q = [];
  clip.lines.forEach(function (ln) { sentences(ln.t).forEach(function (t) { q.push({ t: t, v: ln.v || 'f' }); }); });
  var i = 0, prev = null, oneVoice = !vs.m || vs.m === vs.f;
  audio.key = key;
  function next() {
    if (tok !== audio.token) return;
    if (i >= q.length) { audio.key = null; if (onStep) onStep(q.length, q.length); if (onEnd) onEnd(true); return; }
    var it = q[i++];
    if (onStep) onStep(i - 1, q.length);
    var u = new SpeechSynthesisUtterance(it.t);
    u.lang = 'de-DE'; u.rate = rate;
    var v = it.v === 'm' ? (vs.m || vs.f) : (vs.f || vs.m);
    if (v) u.voice = v;
    if (oneVoice) u.pitch = it.v === 'm' ? 0.78 : 1.12;      // chỉ có một giọng: đổi cao độ để phân biệt người nói
    u.onend = function () { if (tok === audio.token) setTimeout(next, q[i] && q[i].v !== it.v ? 550 : 220); };
    u.onerror = function (e) {
      if (tok !== audio.token || e.error === 'interrupted' || e.error === 'canceled') return;
      audio.key = null; if (onEnd) onEnd(false, e.error);
    };
    prev = it;
    try { speechSynthesis.speak(u); } catch (e) { audio.key = null; if (onEnd) onEnd(false, 'error'); }
  }
  next();
}
function transcriptHTML(clip) {
  return '<div class="extrans">' + clip.lines.map(function (ln) {
    return '<p>' + (ln.s ? '<b>' + esc(ln.s) + ':</b> ' : '') + esc(ln.t) + '</p>';
  }).join('') + '</div>';
}
function noVoiceHTML() {
  return '<div class="notice exvoice hide" id="exNoVoice">' + ic('volume') + '<div class="grow"><b>Máy chưa có giọng đọc tiếng Đức</b>' +
    '<small>Phần nghe dùng giọng đọc có sẵn của thiết bị. Hãy cài giọng tiếng Đức (Android: Cài đặt → Chuyển văn bản thành giọng nói → Google → cài tiếng Đức; ' +
    'iPhone: Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói → Tiếng Đức; Windows: Cài đặt → Thời gian và ngôn ngữ → Giọng nói), rồi mở lại trang. ' +
    'Nếu vẫn không nghe được, bạn có thể bấm „Hiện lời thoại“ ở từng đoạn để đọc thay.</small></div></div>';
}

/* ------------------------------------------------- bài làm dở (session) */
function sessions() {
  try { var x = JSON.parse(localStorage.getItem(SKEY)); return x && typeof x === 'object' ? x : {}; } catch (e) { return {}; }
}
function getSession(id) { var s = sessions()[id]; return s && s.ans ? s : null; }
function putSession(sess) {
  var all = sessions(); all[sess.id] = sess;
  try { localStorage.setItem(SKEY, JSON.stringify(all)); } catch (e) {}
}
function dropSession(id) {
  var all = sessions(); delete all[id];
  try { localStorage.setItem(SKEY, JSON.stringify(all)); } catch (e) {}
}
function newSession(x) {
  var opt = {};
  items(x).forEach(function (it) { if (it.t === 'mc') opt[it.n] = U.shuffle([it.a].concat(it.o)); });
  var s = { id: x.id, v: 1, t0: Date.now(), used: 0, ans: {}, flag: {}, opt: opt, sec: 0, plays: {}, tx: {} };
  putSession(s);
  return s;
}
function leftMs(x, sess) { return Math.max(0, x.minutes * 60000 - (sess.used || 0)); }
function clock(ms) {
  var t = Math.ceil(ms / 1000), m = Math.floor(t / 60), s = t % 60;
  return m + ':' + (s < 10 ? '0' : '') + s;
}
function mins(ms) { var m = Math.round(ms / 60000); return m < 1 ? 'dưới 1 phút' : m + ' phút'; }

/* -------------------------------------------------------------- kết quả */
function record() { if (!S.exams || typeof S.exams !== 'object') S.exams = {}; return S.exams; }
function grade(x, sess) {
  var secs = x.sections.map(function (sec) {
    var right = 0;
    sec.items.forEach(function (it) { if (isRight(it, sess.ans[it.n])) right++; });
    return { id: sec.id, title: sec.title, score: right, total: sec.items.length };
  });
  var score = secs.reduce(function (a, s) { return a + s.score; }, 0);
  return { t: Date.now(), used: Math.min(sess.used || 0, x.minutes * 60000), score: score, total: x.total,
    pct: Math.round(score / x.total * 100), secs: secs, ans: sess.ans, opt: sess.opt, flag: sess.flag || {}, tx: sess.tx || {} };
}
function submit(x, sess, auto) {
  var res = grade(x, sess), rec = record(), r = rec[x.id] || { best: 0, attempts: [] };
  r.attempts = (r.attempts || []).concat([{ t: res.t, score: res.score, total: res.total, pct: res.pct, used: res.used, secs: res.secs.map(function (s) { return [s.id, s.score, s.total]; }) }]).slice(-20);
  r.best = Math.max(r.best || 0, res.pct);
  r.last = res;
  rec[x.id] = r;
  DD.save(true);
  dropSession(x.id);
  if (auto) UI.toast('Hết giờ – bài đã được nộp tự động.');
  location.hash = '#/exam/' + enc(x.id) + '/result';
}
DD.examRecord = function (id) { return (S.exams || {})[id] || null; };

/* =========================================================== DANH SÁCH */
function listPage() {
  var h = '<div class="page">' +
    '<h1>Bài kiểm tra cuối chặng</h1><p class="sub">Mỗi đề gồm phần <b>từ vựng</b>, <b>ngữ pháp</b>, <b>một bài đọc</b> và <b>phần nghe</b>, làm trong 35–50 phút. ' +
    'Đạt từ ' + PASS + '% trở lên. Sau khi nộp bài bạn xem lại từng câu với đáp án và lời giải thích.</p>';
  levels().forEach(function (lv) {
    var list = DD.examList().filter(function (x) { return x.level === lv; });
    if (!list.length) return;
    h += '<div class="exlevel"><div class="row" style="gap:10px;margin:26px 0 12px">' + UI.lvTag(lv, lv) + '<h2 style="margin:0;font-size:19px">Cuối chặng ' + lv + '</h2></div><div class="excards">';
    list.forEach(function (x) { h += examCard(x); });
    h += '</div></div>';
  });
  h += '</div>';
  UI.view.innerHTML = h;
}
function examCard(x) {
  var r = DD.examRecord(x.id), sess = getSession(x.id);
  var status = sess ? '<span class="tag warn">' + ic('clock', 'sm') + 'Đang làm dở · còn ' + clock(leftMs(x, sess)) + '</span>'
    : r && r.attempts && r.attempts.length ? '<span class="tag ' + (r.best >= PASS ? 'good' : '') + '">' + ic('trophy', 'sm') + 'Cao nhất ' + r.best + '%</span>'
    : '<span class="tag">Chưa làm</span>';
  return '<div class="card excard" style="--c:' + lvColor(x.level) + '">' +
    '<div class="row" style="justify-content:space-between;align-items:flex-start;gap:10px"><div><span class="exno">Đề ' + x.no + '</span><h3>' + esc(x.title) + '</h3></div>' + status + '</div>' +
    '<p class="muted small" style="margin:6px 0 12px">' + esc(x.desc || '') + '</p>' +
    '<div class="exmetaRow">' + ic('list', 'sm') + x.total + ' câu<span>·</span>' + ic('clock', 'sm') + x.minutes + ' phút<span>·</span>' +
    x.sections.map(function (s) { return esc(s.title) + ' ' + s.items.length; }).join(' · ') + '</div>' +
    '<div class="row" style="margin-top:14px;gap:8px">' +
    (sess ? '<a class="btn primary sm" href="#/exam/' + enc(x.id) + '/run">' + ic('right', 'sm') + 'Làm tiếp</a>'
      : '<a class="btn primary sm" href="#/exam/' + enc(x.id) + '">' + ic('test', 'sm') + (r ? 'Làm lại' : 'Bắt đầu') + '</a>') +
    (r && r.last ? '<a class="btn sm ghost" href="#/exam/' + enc(x.id) + '/result">' + ic('chart', 'sm') + 'Xem kết quả</a>' : '') +
    '</div></div>';
}

/* ============================================================ GIỚI THIỆU */
function introPage(x) {
  var sess = getSession(x.id), r = DD.examRecord(x.id);
  var h = '<div class="page narrow">' + UI.crumb('#/exam', 'Bài kiểm tra') +
    UI.lvTag(x.level, x.level) + '<h1 style="margin-top:8px">' + esc(x.title) + '</h1><p class="sub">' + esc(x.desc || '') + '</p>' +
    '<div class="card pad"><div class="extable">' +
    x.sections.map(function (s, i) {
      return '<div class="exrow"><span class="exnum">' + (i + 1) + '</span><div class="grow"><b>' + esc(s.title) + '</b><small class="muted">' + esc(s.note || '') +
        (s.text ? ' · ' + esc(s.text.kind) : '') + (s.clips ? ' · ' + s.clips.length + ' đoạn nghe, cần loa hoặc tai nghe' : '') + '</small></div><span class="tag">' + s.items.length + ' câu</span></div>';
    }).join('') +
    '<div class="exrow total"><span class="exnum">' + ic('clock', 'sm') + '</span><div class="grow"><b>Thời gian: ' + x.minutes + ' phút</b><small class="muted">Tổng ' + x.total + ' câu · đạt từ ' + PASS + '% (' + Math.ceil(x.total * PASS / 100) + ' câu đúng)</small></div></div>' +
    '</div></div>' +
    '<div class="card pad" style="margin-top:14px"><h3 style="margin:0 0 8px;font-size:16px">' + ic('info', 'sm') + ' Cách làm bài</h3><ul class="exrules">' +
    '<li>Làm theo thứ tự hoặc nhảy tới câu bất kỳ trong <b>Bảng câu hỏi</b>; đổi đáp án thoải mái trước khi nộp.</li>' +
    '<li>Bấm ' + ic('star', 'sm') + ' để <b>đánh dấu</b> câu muốn xem lại.</li>' +
    '<li>Phần điền từ: nếu không gõ được ä, ö, ü, ß thì viết <b>ae, oe, ue, ss</b> (ví dụ: geoeffnet).</li>' +
    '<li>Bài làm được lưu liên tục. Đồng hồ chỉ chạy khi bạn ở trang làm bài; rời trang thì tạm dừng, quay lại làm tiếp được.</li>' +
    '<li>Hết giờ, bài sẽ được nộp tự động.</li>' +
    (hasListening(x) ? '<li><b>Phần nghe:</b> mỗi đoạn được nghe <b>tối đa 2 lần</b>, đọc bằng giọng tiếng Đức có sẵn trên máy. Lời thoại chỉ hiện khi xem lại sau khi nộp bài.</li>' : '') +
    '</ul>' + (hasListening(x) ? '<div class="row exsound"><button class="btn sm" id="exTestSound">' + ic('volume', 'sm') + 'Thử loa</button><span class="muted small" id="exVoiceInfo"></span></div>' : '') + '</div>' + (hasListening(x) ? noVoiceHTML() : '') +
    '<div class="row" style="margin-top:20px;gap:10px">' +
    (sess ? '<a class="btn primary" href="#/exam/' + enc(x.id) + '/run">' + ic('right', 'sm') + 'Làm tiếp (còn ' + clock(leftMs(x, sess)) + ')</a><button class="btn ghost" id="exRestart">' + ic('repeat', 'sm') + 'Làm lại từ đầu</button>'
      : '<button class="btn primary" id="exStart">' + ic('test', 'sm') + 'Bắt đầu làm bài</button>') +
    (r && r.last ? '<a class="btn ghost" href="#/exam/' + enc(x.id) + '/result">' + ic('chart', 'sm') + 'Kết quả lần trước (' + r.last.pct + '%)</a>' : '') +
    '</div></div>';
  UI.view.innerHTML = h;
  var st = $('#exStart'); if (st) st.onclick = function () { newSession(x); location.hash = '#/exam/' + enc(x.id) + '/run'; };
  var ts = $('#exTestSound');
  if (ts) {
    var info = function () {
      var vs = deVoices(), el = $('#exVoiceInfo'), nv = $('#exNoVoice'); if (!el) return;
      el.textContent = !DD.tts.ok ? 'Trình duyệt này không hỗ trợ đọc văn bản.' : vs.length ? 'Giọng đọc: ' + pickVoices().f.name + (pickVoices().m ? ' + ' + pickVoices().m.name : '') : 'Đang tìm giọng đọc tiếng Đức…';
      if (nv) nv.classList.toggle('hide', DD.tts.ok && vs.length > 0);
    };
    info(); setTimeout(info, 1200);
    if (DD.tts.ok) { try { speechSynthesis.addEventListener('voiceschanged', info); } catch (e) {} }
    ts.onclick = function () { playClip('test', { lines: [{ v: 'f', t: 'Hallo! Können Sie mich gut hören?' }, { v: 'm', t: 'Ja, ich höre Sie sehr gut.' }] }, RATE[x.level] || 0.9); };
    DD.session = { cleanup: function () { stopAudio(); if (DD.tts.ok) { try { speechSynthesis.removeEventListener('voiceschanged', info); } catch (e) {} } } };
  }
  var rs = $('#exRestart');
  if (rs) rs.onclick = function () {
    UI.confirm('Làm lại từ đầu?', 'Bài đang làm dở sẽ bị xóa và đồng hồ bắt đầu lại.', 'Làm lại', function () {
      newSession(x); location.hash = '#/exam/' + enc(x.id) + '/run';
    }, true);
  };
}

/* ============================================================== LÀM BÀI */
function qText(it) {
  return UI.inl(it.q).replace(/___/g, '<span class="blank">&nbsp;</span>');
}
function itemHTML(x, sess, it) {
  var v = sess.ans[it.n], flagged = !!(sess.flag && sess.flag[it.n]);
  var h = '<div class="card exq' + (v != null && v !== '' ? ' answered' : '') + '" id="q' + it.n + '" data-n="' + it.n + '">' +
    '<div class="exqhead"><span class="qn">' + it.n + '</span><div class="grow exqtext">' + qText(it) + '</div>' +
    '<button class="exflag' + (flagged ? ' on' : '') + '" data-flag="' + it.n + '" title="Đánh dấu để xem lại" aria-label="Đánh dấu câu ' + it.n + '">' + ic('star', 'sm') + '</button></div>';
  if (it.t === 'mc') {
    h += '<div class="opts">' + (sess.opt[it.n] || [it.a].concat(it.o)).map(function (o, k) {
      return '<button class="opt' + (v === o ? ' sel' : '') + '" data-n="' + it.n + '" data-k="' + k + '"><span class="k">' + String.fromCharCode(65 + k) + '</span><span>' + esc(o) + '</span></button>';
    }).join('') + '</div>';
  } else if (it.t === 'tf') {
    h += '<div class="opts tf">' + TF.map(function (o) {
      return '<button class="opt' + (v === o[0] ? ' sel' : '') + '" data-n="' + it.n + '" data-tf="' + o[0] + '"><span class="k">' + o[0] + '</span><span>' + o[1] + ' <small class="muted">(' + o[2] + ')</small></span></button>';
    }).join('') + '</div>';
  } else {
    h += '<input class="answerin" id="fx' + it.n + '" data-fill="' + it.n + '" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ từ cần điền" value="' + esc(v || '') + '">' + UI.umlautBar('fx' + it.n, true);
  }
  return h + '</div>';
}
function textHTML(t) {
  return '<div class="card extext"><div class="row" style="gap:8px;margin-bottom:10px"><span class="tag accent">' + ic('book', 'sm') + esc(t.kind || 'Text') + '</span></div>' +
    (t.title ? '<h3>' + UI.inl(t.title) + '</h3>' : '') + t.p.map(function (p) { return '<p>' + UI.inl(p) + '</p>'; }).join('') + '</div>';
}

function runPage(x) {
  var sess = getSession(x.id) || newSession(x);
  if (leftMs(x, sess) <= 0) { submit(x, sess, true); return; }
  if (!sess.flag) sess.flag = {};
  var all = items(x);
  var h = '<div class="page exrun">' +
    '<div class="card exbar">' +
    '<div class="exbar-t">' + UI.lvTag(x.level, x.level) + '<b>Đề ' + x.no + '</b></div>' +
    '<div class="extimer" id="exTimer" role="timer" aria-live="off">' + ic('clock', 'sm') + '<span>' + clock(leftMs(x, sess)) + '</span></div>' +
    '<div class="exprog"><b id="exDone">0</b>/' + x.total + '<span class="muted"> đã làm</span></div>' +
    '<button class="btn primary sm" id="exSubmit">' + ic('check', 'sm') + 'Nộp bài</button></div>' +
    '<div class="seg extabs" id="exTabs">' + x.sections.map(function (s, i) {
      return '<button data-sec="' + i + '"><span>' + esc(s.title) + '</span> <small data-cnt="' + i + '"></small></button>';
    }).join('') + '</div>' +
    '<details class="card exgridwrap" id="exGridWrap"><summary>' + ic('grid', 'sm') + 'Bảng câu hỏi <span class="muted small" id="exGridSum"></span></summary><div class="exgrid" id="exGrid">' +
    all.map(function (it) { return '<button data-go="' + it.n + '">' + it.n + '</button>'; }).join('') +
    '</div><div class="exlegend"><span><i class="ans"></i>Đã làm</span><span><i></i>Chưa làm</span><span><i class="flag"></i>Đánh dấu</span></div></details>' +
    '<div id="exSec"></div></div>';
  UI.view.innerHTML = h;

  var timerEl = $('#exTimer');
  var saveT = null;
  function saveSoon() { clearTimeout(saveT); saveT = setTimeout(function () { putSession(sess); }, 250); }
  function answered(n) { var v = sess.ans[n]; return v != null && String(v).trim() !== ''; }
  function refreshCounts() {
    var done = all.filter(function (it) { return answered(it.n); }).length;
    $('#exDone').textContent = done;
    x.sections.forEach(function (s, i) {
      var d = s.items.filter(function (it) { return answered(it.n); }).length;
      var el = UI.view.querySelector('[data-cnt="' + i + '"]'); if (el) el.textContent = d + '/' + s.items.length;
    });
    $$('#exGrid [data-go]').forEach(function (b) {
      var n = +b.getAttribute('data-go');
      b.classList.toggle('ans', answered(n)); b.classList.toggle('flag', !!sess.flag[n]);
    });
    var fl = Object.keys(sess.flag).filter(function (k) { return sess.flag[k]; }).length;
    $('#exGridSum').textContent = '· ' + done + '/' + x.total + ' đã làm' + (fl ? ' · ' + fl + ' đánh dấu' : '');
  }

  if (!sess.plays) sess.plays = {};
  if (!sess.tx) sess.tx = {};
  function clipHTML(si, ci, clip) {
    var k = si + '-' + ci, max = clip.plays || 2, left = Math.max(0, max - (sess.plays[k] || 0));
    return '<div class="card exclip" id="clip' + k + '"><div class="exclip-h"><span class="exclip-ic">' + ic('ear') + '</span><div class="grow"><b>Đoạn ' + (ci + 1) + ' · ' + esc(clip.kind) + '</b><small class="muted">' + esc(clip.title || '') + '</small></div>' +
      '<button class="btn primary sm explay" data-play="' + k + '"' + (left ? '' : ' disabled') + '>' + ic('volume', 'sm') + '<span>' + (left ? (left < max ? 'Nghe lại' : 'Nghe') : 'Hết lượt nghe') + '</span></button></div>' +
      '<div class="exclip-bar"><i></i></div><div class="exclip-foot"><span class="muted small" data-left="' + k + '">' + (left ? 'Còn ' + left + '/' + max + ' lượt nghe' : 'Đã nghe ' + max + '/' + max + ' lượt') + '</span>' +
      (sess.tx[k] ? '' : '<button class="exlink" data-tx="' + k + '">Không nghe được? Hiện lời thoại</button>') + '</div>' +
      (sess.tx[k] ? '<div class="extxnote">' + ic('info', 'sm') + 'Bạn đã mở lời thoại của đoạn này.</div>' + transcriptHTML(clip) : '') + '</div>';
  }
  function wireClips(box) {
    var sec = x.sections[sess.sec];
    box.querySelectorAll('[data-play]').forEach(function (b) {
      b.onclick = function () {
        var k = b.getAttribute('data-play'), ci = +k.split('-')[1], clip = sec.clips[ci], max = clip.plays || 2;
        if (audio.key === k) { stopAudio(); resetPlayBtn(k); return; }
        if ((sess.plays[k] || 0) >= max) return;
        sess.plays[k] = (sess.plays[k] || 0) + 1; putSession(sess);
        box.querySelectorAll('.explay.playing').forEach(function (o) { resetPlayBtn(o.getAttribute('data-play')); });
        b.classList.add('playing'); b.querySelector('span').textContent = 'Dừng';
        var left = max - sess.plays[k], lab = box.querySelector('[data-left="' + k + '"]');
        if (lab) lab.textContent = 'Đang phát · còn ' + left + '/' + max + ' lượt nghe';
        var bar = document.querySelector('#clip' + k + ' .exclip-bar i');
        playClip(k, clip, RATE[x.level] || 0.9, function (j, n) { if (bar) bar.style.width = Math.round(j / n * 100) + '%'; }, function (ok, err) {
          resetPlayBtn(k);
          if (!ok) { var nv = document.getElementById('exNoVoice'); if (nv) nv.classList.remove('hide'); UI.toast('Không phát được âm thanh (' + (err || 'lỗi') + ').'); }
        });
      };
    });
    box.querySelectorAll('[data-tx]').forEach(function (b) {
      b.onclick = function () {
        var k = b.getAttribute('data-tx');
        UI.confirm('Hiện lời thoại?', 'Chỉ nên dùng khi máy không phát được âm thanh. Kết quả sẽ ghi chú là bạn đã xem lời thoại của đoạn này.', 'Hiện lời thoại', function () {
          sess.tx[k] = 1; putSession(sess);
          var old = document.getElementById('clip' + k), tmp = document.createElement('div');
          tmp.innerHTML = clipHTML(+k.split('-')[0], +k.split('-')[1], sec.clips[+k.split('-')[1]]);
          old.parentNode.replaceChild(tmp.firstChild, old); wireClips(box);
        });
      };
    });
    var check = function () { var nv = document.getElementById('exNoVoice'); if (nv && (!DD.tts.ok || !deVoices().length)) nv.classList.remove('hide'); };
    if (!DD.tts.ok) check(); else setTimeout(check, 1500);
  }
  function resetPlayBtn(k) {
    var b = document.querySelector('[data-play="' + k + '"]'); if (!b) return;
    var ci = +k.split('-')[1], clip = x.sections[+k.split('-')[0]].clips[ci], max = clip.plays || 2, left = Math.max(0, max - (sess.plays[k] || 0));
    b.classList.remove('playing'); b.disabled = !left; b.querySelector('span').textContent = left ? 'Nghe lại' : 'Hết lượt nghe';
    var lab = document.querySelector('[data-left="' + k + '"]'); if (lab) lab.textContent = left ? 'Còn ' + left + '/' + max + ' lượt nghe' : 'Đã nghe ' + max + '/' + max + ' lượt';
    if (audio.key === k) stopAudio();
  }

  function showSection(i, scrollTo) {
    stopAudio();
    sess.sec = i; saveSoon();
    var sec = x.sections[i];
    $$('#exTabs [data-sec]').forEach(function (b) { b.classList.toggle('on', +b.getAttribute('data-sec') === i); });
    var qs = sec.items.map(function (it) { return itemHTML(x, sess, it); }).join('');
    var body = '<div class="exsechead"><h2>' + (i + 1) + '. ' + esc(sec.title) + '</h2><p class="muted">' + esc(sec.note || '') + '</p></div>';
    if (sec.text) {
      body += '<div class="exread"><div class="exreadtext"><button class="btn sm ghost extoggle" id="exTxtBtn">' + ic('book', 'sm') + '<span>Thu gọn bài đọc</span></button>' + textHTML(sec.text) + '</div><div class="exreadqs">' + qs + '</div></div>';
    } else if (sec.clips) {
      body += noVoiceHTML() + sec.clips.map(function (clip, ci) {
        return '<div class="exclipgrp">' + clipHTML(i, ci, clip) + sec.items.filter(function (it) { return it.c === ci; }).map(function (it) { return itemHTML(x, sess, it); }).join('') + '</div>';
      }).join('');
    } else body += qs;
    body += '<div class="row exfoot">' +
      (i > 0 ? '<button class="btn ghost" data-sec-go="' + (i - 1) + '">' + ic('left', 'sm') + esc(x.sections[i - 1].title) + '</button>' : '<span></span>') +
      (i < x.sections.length - 1 ? '<button class="btn primary" data-sec-go="' + (i + 1) + '">' + esc(x.sections[i + 1].title) + ic('right', 'sm') + '</button>'
        : '<button class="btn primary" id="exSubmit2">' + ic('check', 'sm') + 'Nộp bài</button>') + '</div>';
    var box = $('#exSec'); box.innerHTML = body;
    UI.wireUmlauts(box);
    wireSection(box);
    if (sec.clips) wireClips(box);
    refreshCounts();
    if (scrollTo) {
      var q = document.getElementById('q' + scrollTo);
      if (q) { q.scrollIntoView({ block: 'center' }); q.classList.add('pulse'); setTimeout(function () { q.classList.remove('pulse'); }, 900); }
    } else window.scrollTo(0, 0);
  }
  function markAnswered(n) {
    var card = document.getElementById('q' + n);
    if (card) card.classList.toggle('answered', answered(n));
  }
  function wireSection(box) {
    box.querySelectorAll('.opt[data-k]').forEach(function (b) {
      b.onclick = function () {
        var n = +b.getAttribute('data-n'), v = sess.opt[n][+b.getAttribute('data-k')];
        sess.ans[n] = v;
        b.parentNode.querySelectorAll('.opt').forEach(function (o) { o.classList.toggle('sel', o === b); });
        markAnswered(n); refreshCounts(); saveSoon();
      };
    });
    box.querySelectorAll('.opt[data-tf]').forEach(function (b) {
      b.onclick = function () {
        var n = +b.getAttribute('data-n');
        sess.ans[n] = b.getAttribute('data-tf');
        b.parentNode.querySelectorAll('.opt').forEach(function (o) { o.classList.toggle('sel', o === b); });
        markAnswered(n); refreshCounts(); saveSoon();
      };
    });
    box.querySelectorAll('[data-fill]').forEach(function (inp) {
      inp.oninput = function () {
        var n = +inp.getAttribute('data-fill'), v = inp.value.trim();
        if (v) sess.ans[n] = inp.value; else delete sess.ans[n];
        markAnswered(n); refreshCounts(); saveSoon();
      };
      inp.onkeydown = function (e) {
        if (e.key !== 'Enter') return;
        e.preventDefault();
        var next = inp.closest('.exq').nextElementSibling;
        var f = next && next.querySelector('input,.opt'); if (f) { f.focus(); next.scrollIntoView({ block: 'center' }); }
      };
    });
    box.querySelectorAll('[data-flag]').forEach(function (b) {
      b.onclick = function () {
        var n = +b.getAttribute('data-flag');
        sess.flag[n] = !sess.flag[n]; if (!sess.flag[n]) delete sess.flag[n];
        b.classList.toggle('on', !!sess.flag[n]); refreshCounts(); saveSoon();
      };
    });
    box.querySelectorAll('[data-sec-go]').forEach(function (b) { b.onclick = function () { showSection(+b.getAttribute('data-sec-go')); }; });
    var s2 = box.querySelector('#exSubmit2'); if (s2) s2.onclick = askSubmit;
    var tb = box.querySelector('#exTxtBtn');
    if (tb) tb.onclick = function () {
      var wrap = box.querySelector('.exreadtext'), c = wrap.classList.toggle('collapsed');
      tb.querySelector('span').textContent = c ? 'Mở bài đọc' : 'Thu gọn bài đọc';
    };
  }
  $$('#exTabs [data-sec]').forEach(function (b) { b.onclick = function () { showSection(+b.getAttribute('data-sec')); }; });
  $$('#exGrid [data-go]').forEach(function (b) {
    b.onclick = function () {
      var n = +b.getAttribute('data-go'), it = all[n - 1];
      if (window.matchMedia && matchMedia('(max-width:960px)').matches) $('#exGridWrap').open = false;
      if (it.si !== sess.sec) showSection(it.si, n);
      else { var q = document.getElementById('q' + n); if (q) { q.scrollIntoView({ block: 'center' }); q.classList.add('pulse'); setTimeout(function () { q.classList.remove('pulse'); }, 900); } }
    };
  });

  /* đồng hồ */
  var last = Date.now(), ticks = 0, done = false;
  function tick() {
    var now = Date.now();
    if (document.visibilityState !== 'hidden') sess.used = (sess.used || 0) + Math.min(now - last, 5000);
    last = now;
    var left = leftMs(x, sess);
    var span = timerEl.querySelector('span'); if (span) span.textContent = clock(left);
    timerEl.classList.toggle('warn', left <= 5 * 60000 && left > 60000);
    timerEl.classList.toggle('bad', left <= 60000);
    if (++ticks % 5 === 0) putSession(sess);
    if (left <= 0 && !done) { finish(true); }
  }
  function onVis() { if (document.visibilityState === 'hidden') { tick(); putSession(sess); } else last = Date.now(); }
  function onHide() { tick(); putSession(sess); }
  var iv = setInterval(tick, 1000);
  document.addEventListener('visibilitychange', onVis);
  window.addEventListener('pagehide', onHide);
  function stop() {
    clearInterval(iv); clearTimeout(saveT);
    document.removeEventListener('visibilitychange', onVis);
    window.removeEventListener('pagehide', onHide);
  }
  function finish(auto) {
    if (done) return; done = true;
    stopAudio(); tick(); stop(); submit(x, sess, auto);
  }
  DD.session = { cleanup: function () { stopAudio(); if (!done) { tick(); stop(); putSession(sess); } }, exam: x.id };

  function askSubmit() {
    var miss = all.filter(function (it) { return !answered(it.n); }).length;
    var fl = Object.keys(sess.flag).length;
    var txt = miss ? 'Bạn còn <b>' + miss + ' câu chưa làm</b>' + (fl ? ' và ' + fl + ' câu đánh dấu' : '') + '. Câu bỏ trống được tính là sai.'
      : fl ? 'Bạn còn ' + fl + ' câu đánh dấu cần xem lại.' : 'Bạn đã làm hết ' + x.total + ' câu.';
    UI.confirm('Nộp bài?', txt + ' Thời gian còn lại: ' + clock(leftMs(x, sess)) + '.', 'Nộp bài', function () { finish(false); });
  }
  $('#exSubmit').onclick = askSubmit;

  showSection(Math.min(sess.sec || 0, x.sections.length - 1));
  putSession(sess);
}

/* ============================================================== KẾT QUẢ */
function verdict(pct, lv) {
  if (pct >= 90) return 'Rất tốt! Bạn đã nắm vững kiến thức trình độ ' + lv + '.';
  if (pct >= 75) return 'Tốt! Bạn đã sẵn sàng cho chặng tiếp theo – hãy xem lại vài câu sai bên dưới.';
  if (pct >= PASS) return 'Đạt. Bạn nên ôn thêm các phần còn yếu trước khi sang chặng mới.';
  return 'Chưa đạt. Hãy ôn lại các bài ngữ pháp được gợi ý và làm lại đề sau vài ngày.';
}
function ansText(it, v) {
  if (v == null || String(v).trim() === '') return '<i class="muted">(bỏ trống)</i>';
  if (it.t === 'tf') return v === 'R' ? 'Richtig (Đúng)' : 'Falsch (Sai)';
  return esc(v);
}
function reviewItem(it, res) {
  var v = res.ans[it.n], ok = isRight(it, v);
  var h = '<div class="card exq rv ' + (ok ? 'good' : 'bad') + '" data-ok="' + (ok ? 1 : 0) + '">' +
    '<div class="exqhead"><span class="qn">' + it.n + '</span><div class="grow exqtext">' + qText(it) + '</div>' +
    '<span class="tag ' + (ok ? 'good' : 'bad') + '">' + ic(ok ? 'check' : 'x', 'sm') + (ok ? 'Đúng' : 'Sai') + '</span></div>';
  if (it.t === 'mc') {
    var opts = (res.opt && res.opt[it.n]) || [it.a].concat(it.o);
    h += '<div class="opts">' + opts.map(function (o, k) {
      var cls = o === it.a ? ' good' : o === v ? ' bad' : '';
      return '<div class="opt' + cls + '"><span class="k">' + String.fromCharCode(65 + k) + '</span><span>' + esc(o) + '</span>' +
        (o === v ? '<small class="yours">bạn chọn</small>' : '') + '</div>';
    }).join('') + '</div>';
  } else if (it.t === 'tf') {
    h += '<div class="opts tf">' + TF.map(function (o) {
      var cls = o[0] === correctValue(it) ? ' good' : o[0] === v ? ' bad' : '';
      return '<div class="opt' + cls + '"><span class="k">' + o[0] + '</span><span>' + o[1] + ' <small class="muted">(' + o[2] + ')</small></span>' +
        (o[0] === v ? '<small class="yours">bạn chọn</small>' : '') + '</div>';
    }).join('') + '</div>';
  } else {
    h += '<div class="exfillrv"><div><small class="muted">Bạn viết</small><b class="' + (ok ? 'okc' : 'badc') + '">' + ansText(it, v) + '</b></div>' +
      (ok ? '' : '<div><small class="muted">Đáp án</small><b class="okc">' + esc(it.a) + '</b></div>') + '</div>';
  }
  if (it.t !== 'fill' && (v == null || v === '')) h += '<p class="exskip">' + ic('info', 'sm') + 'Bạn bỏ trống câu này.</p>';
  h += '<div class="exexp">' + ic('bulb', 'sm') + '<div>' + UI.inl(it.x || '') +
    (it.ref && DD.grammarById[it.ref] ? ' <a href="#/grammar/' + enc(it.ref) + '">Ôn bài: ' + esc(DD.grammarById[it.ref].title) + ' →</a>' : '') + '</div></div>';
  return h + '</div>';
}
function resultPage(x) {
  var r = DD.examRecord(x.id), res = r && r.last;
  if (!res) {
    UI.view.innerHTML = '<div class="page narrow">' + UI.crumb('#/exam', 'Bài kiểm tra') +
      UI.empty('test', 'Chưa có kết quả', 'Bạn chưa làm đề này.', '<a class="btn primary" href="#/exam/' + enc(x.id) + '">Bắt đầu</a>') + '</div>';
    return;
  }
  var pass = res.pct >= PASS;
  var wrongs = items(x).filter(function (it) { return !isRight(it, res.ans[it.n]); });
  var refs = {};
  wrongs.forEach(function (it) { if (it.ref && DD.grammarById[it.ref]) refs[it.ref] = (refs[it.ref] || 0) + 1; });
  var refList = Object.keys(refs).sort(function (a, b) { return refs[b] - refs[a]; });
  var h = '<div class="page narrow">' + UI.crumb('#/exam', 'Bài kiểm tra') +
    '<div class="card exresult">' + UI.ring(res.pct, 132, pass ? 'var(--good)' : 'var(--bad)') +
    '<div class="grow"><div class="row" style="gap:8px">' + UI.lvTag(x.level, x.level) + '<span class="tag ' + (pass ? 'good' : 'bad') + '">' + (pass ? 'Đạt' : 'Chưa đạt') + '</span></div>' +
    '<h1>' + res.score + ' / ' + res.total + ' câu đúng</h1><p class="muted">' + esc(x.title) + '</p><p>' + verdict(res.pct, x.level) + '</p>' +
    '<p class="muted small">' + ic('clock', 'sm') + ' Thời gian làm: ' + mins(res.used) + ' / ' + x.minutes + ' phút · ' + new Date(res.t).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' }) + '</p></div></div>' +
    '<div class="card pad" style="margin-top:14px"><h3 class="exh3">Kết quả từng phần</h3>' +
    res.secs.map(function (s) {
      var p = Math.round(s.score / s.total * 100);
      return '<div class="exsecres"><span class="grow"><b>' + esc(s.title) + '</b></span><span class="bar"><i style="width:' + p + '%;background:' + (p >= PASS ? 'var(--good)' : 'var(--bad)') + '"></i></span><b class="exsecnum">' + s.score + '/' + s.total + '</b></div>';
    }).join('') + '</div>';
  if (refList.length) {
    h += '<div class="card pad" style="margin-top:14px"><h3 class="exh3">' + ic('book', 'sm') + ' Ngữ pháp nên ôn lại</h3><div class="exrefs">' +
      refList.map(function (id) { var g = DD.grammarById[id]; return '<a class="exref" href="#/grammar/' + enc(id) + '"><span class="grow">' + esc(g.title) + '</span><span class="tag bad">' + refs[id] + ' câu sai</span>' + ic('right', 'sm') + '</a>'; }).join('') +
      '</div><a class="btn sm ghost" style="margin-top:10px" href="#/gpractice/' + refList.map(enc).join(',') + '">' + ic('sparkle', 'sm') + 'Luyện ngay các chủ điểm này</a></div>';
  }
  h += '<div class="row" style="margin:18px 0 6px;gap:10px"><a class="btn primary" href="#/exam/' + enc(x.id) + '">' + ic('repeat', 'sm') + 'Làm lại đề này</a><a class="btn ghost" href="#/exam">Chọn đề khác</a></div>';
  var hist = (r.attempts || []).slice().reverse();
  if (hist.length > 1) {
    h += '<details class="card pad exhist"><summary>' + ic('chart', 'sm') + 'Các lần làm (' + hist.length + ') · cao nhất ' + r.best + '%</summary><div>' +
      hist.map(function (a) {
        return '<div class="exhrow"><span class="grow">' + new Date(a.t).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' }) + '</span><span class="muted small">' + mins(a.used) + '</span><b class="' + (a.pct >= PASS ? 'okc' : 'badc') + '">' + a.score + '/' + a.total + ' · ' + a.pct + '%</b></div>';
      }).join('') + '</div></details>';
  }
  h += '<div class="row exrvhead"><h2>Xem lại bài làm</h2><div class="seg" id="rvFilter"><button data-f="all" class="on">Tất cả (' + x.total + ')</button><button data-f="bad">Câu sai (' + wrongs.length + ')</button></div></div>';
  x.sections.forEach(function (sec, i) {
    var sres = res.secs[i];
    h += '<div class="exrvsec"><h3 class="exh3">' + (i + 1) + '. ' + esc(sec.title) + ' <span class="muted small">' + sres.score + '/' + sres.total + '</span></h3>' +
      (sec.text ? '<details class="exrvtext"><summary>' + ic('book', 'sm') + 'Xem lại bài đọc</summary>' + textHTML(sec.text) + '</details>' : '');
    if (sec.clips) {
      sec.clips.forEach(function (clip, ci) {
        var k = i + '-' + ci;
        h += '<div class="exrvclip"><div class="card exclip"><div class="exclip-h"><span class="exclip-ic">' + ic('ear') + '</span><div class="grow"><b>Đoạn ' + (ci + 1) + ' · ' + esc(clip.kind) + '</b><small class="muted">' + esc(clip.title || '') +
          (res.tx && res.tx[k] ? ' · <span class="badc">đã xem lời thoại khi làm bài</span>' : '') + '</small></div>' +
          '<button class="btn sm explay" data-rvplay="' + k + '">' + ic('volume', 'sm') + '<span>Nghe lại</span></button></div>' +
          '<details class="exrvtext" open><summary>' + ic('book', 'sm') + 'Lời thoại</summary>' + transcriptHTML(clip) + '</details></div>' +
          sec.items.filter(function (it) { return it.c === ci; }).map(function (it) { return reviewItem(it, res); }).join('') + '</div>';
      });
    } else h += sec.items.map(function (it) { return reviewItem(it, res); }).join('');
    h += '</div>';
  });
  h += '</div>';
  UI.view.innerHTML = h;
  if (pass && Date.now() - res.t < 8000) UI.confetti();
  DD.session = { cleanup: stopAudio };
  $$('[data-rvplay]').forEach(function (b) {
    b.onclick = function () {
      var k = b.getAttribute('data-rvplay'), si = +k.split('-')[0], ci = +k.split('-')[1];
      if (audio.key === k) { stopAudio(); b.querySelector('span').textContent = 'Nghe lại'; return; }
      $$('[data-rvplay] span').forEach(function (sp) { sp.textContent = 'Nghe lại'; });
      b.querySelector('span').textContent = 'Dừng';
      playClip(k, x.sections[si].clips[ci], RATE[x.level] || 0.9, null, function () { b.querySelector('span').textContent = 'Nghe lại'; });
    };
  });
  $$('#rvFilter [data-f]').forEach(function (b) {
    b.onclick = function () {
      var bad = b.getAttribute('data-f') === 'bad';
      $$('#rvFilter button').forEach(function (o) { o.classList.toggle('on', o === b); });
      $$('.exq.rv').forEach(function (c) { c.classList.toggle('hide', bad && c.getAttribute('data-ok') === '1'); });
      $$('.exrvclip').forEach(function (s) { s.classList.toggle('hide', bad && !s.querySelector('.exq.rv[data-ok="0"]')); });
      $$('.exrvsec').forEach(function (s) { s.classList.toggle('hide', bad && !s.querySelector('.exq.rv[data-ok="0"]')); });
    };
  });
}

/* ================================================================ ROUTE */
V.exam = function (id, params, sub) {
  if (!id) return listPage();
  var x = getExam(id);
  if (!x) {
    UI.view.innerHTML = '<div class="page narrow">' + UI.crumb('#/exam', 'Bài kiểm tra') + UI.empty('test', 'Không tìm thấy đề', '', '<a class="btn primary" href="#/exam">Xem các đề</a>') + '</div>';
    return;
  }
  if (sub === 'run') return runPage(x);
  if (sub === 'result') return resultPage(x);
  return introPage(x);
};
DD.examSession = getSession;
})();
