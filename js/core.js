/* =========================================================================
   DeutschDeck – core.js
   Nền tảng: đăng ký dữ liệu, chuẩn hóa thẻ, lưu tiến độ, lịch ôn tập,
   so khớp đáp án, phát âm. Không vẽ giao diện ở file này.
   ========================================================================= */
(function () {
'use strict';

var DD = window.DD = window.DD || {};
DD.rawLessons = [];
DD.grammar = [];
DD.views = {};
/* tương thích với file dữ liệu kiểu cũ (data/extra/*.js, file "Xuất file") */
window.GermanData = window.GermanData || { decks: [], grammar: [] };

DD.addLessons = function (level, book, list) {
  (list || []).forEach(function (L) { DD.rawLessons.push(Object.assign({ level: level, book: book }, L)); });
};
DD.addGrammar = function (list) { (list || []).forEach(function (g) { DD.grammar.push(g); }); };
/* câu luyện bổ sung cho một bài ngữ pháp (data/grammar-more-*.js) */
/* bài kiểm tra cuối chặng (data/exams-*.js) */
DD.exams = []; DD.examById = {};
DD.addExam = function (x) { if (x && x.id && !DD.examById[x.id]) { DD.exams.push(x); DD.examById[x.id] = x; } };
DD.moreExercises = {};
DD.addExercises = function (id, list) { DD.moreExercises[id] = (DD.moreExercises[id] || []).concat(list || []); };

/* ------------------------------------------------------------------ utils */
var U = DD.util = {};
U.esc = function (s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
  });
};
U.shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.random() * (i + 1) | 0, t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
U.pick = function (a, n) { return U.shuffle(a).slice(0, n); };
U.pad = function (n) { return String(n).padStart(2, '0'); };
U.dayKey = function (d) { d = d || new Date(); return d.getFullYear() + '-' + U.pad(d.getMonth() + 1) + '-' + U.pad(d.getDate()); };
U.enc = encodeURIComponent;
U.fmtTime = function (ms) { var s = Math.floor(ms / 1000); return Math.floor(s / 60) + ':' + U.pad(s % 60); };
U.plural = function (n, one, many) { return n + ' ' + (n === 1 ? one : (many || one)); };
/* chuẩn hóa để so sánh: bỏ hoa/thường, ä→ae…, bỏ ngoặc và dấu câu */
U.fold = function (s) {
  return String(s || '').toLowerCase()
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .replace(/\([^)]*\)/g, ' ')
    .replace(/[.,!?;:"'’‘„“”«»\-–—/…]/g, ' ')
    .replace(/\s+/g, ' ').trim();
};
/* bỏ dấu tiếng Việt – dùng cho tìm kiếm */
U.plain = function (s) {
  var t = String(s || '').toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
  return U.fold(t.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd'));
};
U.slugKey = function (s) { return U.fold(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'x'; };
/* slug của phiên bản cũ (dùng để chuyển tiến độ cũ) */
U.oldSlug = function (s) { return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'x'; };

/* ----------------------------------------------------------- thẻ từ vựng */
var ART_RE = /^(der|die|das)\s+(?:[a-zäöüß-]+\s+)?[A-ZÄÖÜ]/;
/* các nghĩa của một thẻ: bỏ phần trong ngoặc trước khi tách theo dấu phẩy / chấm phẩy
   ("nhớ (ai, cái gì)" là MỘT nghĩa: "nho") */
function stripParens(s) { return String(s || '').replace(/\([^)]*\)/g, ' '); }
function meanings(vi) {
  return stripParens(vi).split(/[,;]/).map(function (m) { return U.plain(m); }).filter(Boolean);
}
function inferType(de, extra) {
  var parts = extra ? extra.split(',') : [];
  /* 3 dạng mà dạng cuối là "hat …/ist …" → cụm động từ, kể cả khi mở đầu bằng
     der/die/das ("die Daumen drücken") hay chữ hoa ("Haare auf den Zähnen haben") */
  var verbForms = parts.length === 3 && /^(hat|ist)\s/.test(parts[2].trim());
  if (ART_RE.test(de) && !verbForms) return 'noun';
  if (parts.length === 3 && (verbForms || /^[a-zäöüß]/.test(de) || /^sich /.test(de))) return 'verb';
  if (/\s/.test(de) || /[!?.]$/.test(de)) return 'phrase';
  return 'word';
}
function parseForms(type, extra, de) {
  if (type !== 'verb' || !extra) return null;
  var p = extra.split(',').map(function (x) { return x.trim(); });
  return { er: p[0], prat: p[1], perf: p[2] };
}
/* tạo đối tượng thẻ thống nhất */
function makeCard(o) {
  var de = String(o.de || '').trim(), vi = String(o.vi || '').trim();
  var extra = String(o.extra || '').trim();
  var type = o.type || inferType(de, extra);
  var c = { de: de, vi: vi, ex: o.ex || '', exVi: o.exVi || '', type: type, extra: extra };
  if (type === 'noun') {
    var m = de.match(/^(der|die|das)\s/);
    c.article = m ? m[1] : '';
    c.bare = m ? de.slice(m[0].length) : de;
    c.plural = extra;
  }
  c.forms = o.forms || parseForms(type, extra, de);
  c.formsText = o.formsText || (c.forms ? ('er ' + c.forms.er + ' · ' + c.forms.prat + ' · ' + c.forms.perf) : '');
  return c;
}
/* dòng dữ liệu "de | vi | extra | ví dụ | dịch" */
function parseLine(line) {
  var p = line.split(/\s*\|\s*/);
  if (p.length < 2 || !p[0] || !p[1]) return null;
  return makeCard({ de: p[0], vi: p[1], extra: p[2] || '', ex: p[3] || '', exVi: p[4] || '' });
}
/* thẻ kiểu cũ: { de, vi, plural, type, forms, example, exampleVi } */
function legacyCard(c) {
  var de = String(c.de || '').trim();
  var noun = ART_RE.test(de) || c.type === 'noun';
  var extra = '';
  if (noun && c.plural) {
    var pl = String(c.plural).trim();
    if (/^(—|-|–)$/.test(pl)) extra = '-';
    else if (/chỉ có số nhiều|chỉ dùng số nhiều/i.test(pl)) extra = 'Pl.';
    else extra = pl.replace(/^die\s+/, '');
  }
  var forms = null, formsText = '';
  if (c.forms) {
    var f = String(c.forms).split(/\s*[–-]\s*/);
    if (f.length >= 3) forms = { er: '', prat: f[1], perf: f.slice(2).join(' ') };
    formsText = String(c.forms).replace(/\s*–\s*/g, ' · ');
  }
  var type = noun ? 'noun' : (c.type === 'verb' || forms) ? 'verb' : (c.type === 'phrase' ? 'phrase' : 'word');
  return makeCard({ de: de, vi: c.vi, extra: extra, ex: c.example || '', exVi: c.exampleVi || '', type: type, forms: forms, formsText: formsText });
}
DD.legacyCard = legacyCard;

/* --------------------------------------------- sổ đăng ký: id ổn định cho thẻ
   Cùng một từ (cùng tiếng Đức và có ít nhất một nghĩa trùng) xuất hiện ở
   nhiều bài → dùng chung một id, nên tiến độ học được chia sẻ. */
var registry = {};      // baseKey -> [{ id, means:[...] }]
var canon = {};         // id -> thẻ đầu tiên (đại diện)
function assignId(card) {
  var base = 'w:' + U.slugKey(card.de);
  var list = registry[base] || (registry[base] = []);
  var ms = meanings(card.vi);
  for (var i = 0; i < list.length; i++) {
    var e = list[i];
    if (ms.some(function (m) { return e.means.indexOf(m) > -1; })) {
      ms.forEach(function (m) { if (e.means.indexOf(m) < 0) e.means.push(m); });
      return e.id;
    }
  }
  var id = list.length ? base + '~' + (list.length + 1) : base;
  list.push({ id: id, means: ms });
  return id;
}

/* ----------------------------------------------------------- xây bộ dữ liệu */
/* thẻ "chia dạng" (bộ có answer: 'form'): câu hỏi luôn là nguyên thể, người học gõ dạng chia.
   "ich ging, er ging (đi; Perfekt: ist gegangen)" →
   { text: 'ich ging, er ging', forms: ['ich ging','er ging'], bare: 'ging', mean: 'đi', more: 'Perfekt: …' } */
function parseAsk(vi) {
  var m = String(vi).match(/^([^(]+)(?:\(([^)]*)\))?/), text = m[1].trim(), info = (m[2] || '').split(/\s*;\s*/);
  var forms = text.split(/\s*,\s*/);
  return { text: text, forms: forms, bare: forms[0].replace(/^(ich|er|es)\s+/, '').replace(/\s+mich$/, ''), mean: info[0] || '', more: info.slice(1).join('; ') };
}
DD.lateDecks = [];
/* bộ từ dạng dòng (giống Lektion), dựng sau mọi bộ khác để không đổi mã thẻ cũ.
   front/back: nhãn hai mặt thẻ (mặc định "Tiếng Đức" / "Tiếng Việt") */
DD.addLateDeck = function (d) { DD.lateDecks.push(d); };
DD.levels = ['A1', 'A2', 'B1', 'B2'];
/* book: giáo trình mà Lektion bám theo. Menschen (Hueber) dừng ở B1; cấp B2
   theo bộ tiếp nối của cùng nhà xuất bản: Sicher! aktuell B2 (12 Lektion,
   tập B2.1 = L1–6, B2.2 = L7–12). */
DD.levelInfo = {
  A1: { name: 'A1', label: 'Sơ cấp 1', color: 'var(--lv-a1)', book: 'Menschen' },
  A2: { name: 'A2', label: 'Sơ cấp 2', color: 'var(--lv-a2)', book: 'Menschen' },
  B1: { name: 'B1', label: 'Trung cấp', color: 'var(--lv-b1)', book: 'Menschen' },
  B2: { name: 'B2', label: 'Trung cấp cao', color: 'var(--lv-b2)', book: 'Sicher!' },
  X:  { name: 'Chủ đề', label: 'Bộ chủ đề', color: 'var(--lv-x)' },
  ME: { name: 'Của tôi', label: 'Bộ tự tạo', color: 'var(--lv-me)' }
};
/* "Menschen A1", "Sicher! B2" */
DD.levelTitle = function (lv) { var i = DD.levelInfo[lv]; return i && i.book ? i.book + ' ' + lv : (i ? i.name : lv); };
/* nhóm Lektion: "Modul 3" (Menschen) · "Tập B2.1" (Sicher!) */
DD.groupLabel = function (lv, m) { return lv === 'B2' ? 'Tập B2.' + m : 'Modul ' + m; };
/* các cấp có từ đầu: Lektion của các cấp thêm về sau được xếp SAU bộ chủ đề
   và bộ tự tạo, để mã thẻ (id) cũ không bị xê dịch → tiến độ cũ giữ nguyên */
var FIRST_LEVELS = { A1: 1, A2: 1, B1: 1 };
DD.decks = [];        // mọi bộ: lesson | extra | custom
DD.deckById = {};
DD.cardIndex = {};    // id -> { card, decks:[deckId] }

function addDeck(d) {
  var seen = {};
  d.cards = d.cards.filter(function (c) {
    c.id = assignId(c);
    if (seen[c.id]) return false;             // trùng trong cùng bộ
    seen[c.id] = 1;
    if (!canon[c.id]) canon[c.id] = c;
    var ix = DD.cardIndex[c.id] || (DD.cardIndex[c.id] = { card: canon[c.id], decks: [] });
    ix.decks.push(d.id);
    c.deck = d.id;
    return true;
  });
  DD.decks.push(d);
  DD.deckById[d.id] = d;
  return d;
}

DD.build = function () {
  registry = {}; canon = {}; DD.decks = []; DD.deckById = {}; DD.cardIndex = {};
  // 1. Lektion theo giáo trình (A1 → B1)
  var lessons = DD.rawLessons.slice().sort(function (a, b) {
    return (DD.levels.indexOf(a.level) - DD.levels.indexOf(b.level)) || (a.n - b.n);
  });
  function addLesson(L) {
    var cards = String(L.words || '').split('\n').map(function (s) { return s.trim(); }).filter(Boolean).map(parseLine).filter(Boolean);
    addDeck({
      id: L.level.toLowerCase() + '-l' + U.pad(L.n), kind: 'lesson', level: L.level, book: L.book, n: L.n, modul: L.m,
      title: L.title, topic: L.topic || '', grammar: L.grammar || [], cards: cards
    });
  }
  lessons.filter(function (L) { return FIRST_LEVELS[L.level]; }).forEach(addLesson);
  // 2. Bộ chủ đề kiểu cũ (data/extra) + file "Xuất file" người dùng tự thêm
  (window.GermanData.decks || []).forEach(function (d) {
    var id = d.id || ('x-' + U.slugKey(d.title));
    if (DD.deckById[id]) return;
    addDeck({ id: id, kind: 'extra', level: 'X', cefr: d.level || '', title: d.title || 'Bộ từ', topic: d.topic || '',
      description: d.description || '', cards: (d.cards || []).map(legacyCard) });
  });
  // 3. Bộ tự tạo (lưu trong trình duyệt)
  (S.custom || []).forEach(function (d) {
    var id = d.id || ('my-' + U.slugKey(d.title));
    if (DD.deckById[id]) return;
    addDeck({ id: id, kind: 'custom', level: 'ME', cefr: d.level || '', title: d.title || 'Bộ từ', topic: d.topic || '',
      description: d.description || '', cards: (d.cards || []).map(function (c) {
        return c.extra != null || c.ex != null ? makeCard({ de: c.de, vi: c.vi, extra: c.extra || '', ex: c.ex || c.example || '', exVi: c.exVi || c.exampleVi || '' }) : legacyCard(c);
      }) });
  });
  // 4. Lektion của các cấp thêm sau (B2): sau cùng để không đổi mã thẻ cũ
  lessons.filter(function (L) { return !FIRST_LEVELS[L.level]; }).forEach(addLesson);
  // 5. Bộ chủ đề thêm sau (data/extra, khai báo bằng DD.addLateDeck): cũng dựng sau cùng
  DD.lateDecks.forEach(function (d) {
    if (DD.deckById[d.id]) return;
    var cards = String(d.words || '').split('\n').map(function (s) { return s.trim(); }).filter(Boolean).map(parseLine).filter(Boolean);
    cards.forEach(function (c) { if (d.front) c.sideDe = d.front; if (d.back) c.sideVi = d.back; if (d.answer === 'form') c.ask = parseAsk(c.vi); });
    addDeck({ id: d.id, kind: 'extra', level: 'X', cefr: d.level || '', title: d.title, topic: d.topic || '',
      description: d.description || '', grammar: d.grammar || [], front: d.front, back: d.back, cards: cards });
  });
  // giữ thứ tự hiển thị: Lektion theo cấp độ trước, rồi bộ chủ đề, bộ tự tạo
  var rank = { lesson: 0, extra: 1, custom: 2 };
  DD.decks.sort(function (a, b) {
    return (rank[a.kind] - rank[b.kind]) || (a.kind === 'lesson' ? (DD.levels.indexOf(a.level) - DD.levels.indexOf(b.level)) || (a.n - b.n) : 0);
  });
  DD.grammarById = {};
  DD.grammar.forEach(function (g, i) {
    g.index = i; DD.grammarById[g.id] = g;
    if (!g._merged) {
      g.exercises = (g.exercises || []).concat(DD.moreExercises[g.id] || []);
      g._merged = true;
    }
    g.exercises.forEach(function (e, k) {
      e.key = g.id + '#' + k;
      if (e.type === 'tf' && !e.options) { e.truth = !!e.answer; e.options = ['Đúng', 'Sai']; e.answer = e.truth ? 0 : 1; }
    });
  });
};

DD.lessonsOf = function (level) { return DD.decks.filter(function (d) { return d.kind === 'lesson' && d.level === level; }); };
DD.decksOfKind = function (kind) { return DD.decks.filter(function (d) { return d.kind === kind; }); };
DD.allCards = function () { return Object.keys(DD.cardIndex).map(function (id) { return DD.cardIndex[id].card; }); };
DD.cardsOfLevel = function (level) {
  var out = [], seen = {};
  DD.lessonsOf(level).forEach(function (d) { d.cards.forEach(function (c) { if (!seen[c.id]) { seen[c.id] = 1; out.push(DD.cardIndex[c.id].card); } }); });
  return out;
};
DD.levelOfCard = function (id) {
  var ix = DD.cardIndex[id]; if (!ix) return '';
  for (var i = 0; i < ix.decks.length; i++) { var d = DD.deckById[ix.decks[i]]; if (d && d.kind === 'lesson') return d.level; }
  return '';
};

/* --------------------------------------------------------------- lưu trữ */
var KEY = 'deutschdeck.v2', OLD_KEY = 'deutschdeck.v1';
var DEFAULT_SETTINGS = { theme: 'auto', dir: 'de-vi', tts: true, autoplay: false, rate: 0.9, voice: '', testLen: 20, goal: 30, roundSize: 15, genderColors: true };
function freshState() {
  return { v: 2, cards: {}, days: {}, best: {}, custom: [], recent: [], settings: Object.assign({}, DEFAULT_SETTINGS) };
}
function readJSON(key) { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } }
function normalizeState(raw) {
  var st = freshState();
  if (!raw || typeof raw !== 'object') return st;
  /* giữ mọi khóa đã lưu (gq, gstat, grammarDone, lastBackup…), kể cả khóa thêm về sau */
  Object.keys(raw).forEach(function (k) { if (raw[k] != null) st[k] = raw[k]; });
  st.settings = Object.assign({}, DEFAULT_SETTINGS, raw.settings || {});
  ['cards', 'days', 'best'].forEach(function (k) { if (!st[k] || typeof st[k] !== 'object' || Array.isArray(st[k])) st[k] = {}; });
  if (!Array.isArray(st.custom)) st.custom = [];
  if (!Array.isArray(st.recent)) st.recent = [];
  st.v = 2;
  return st;
}
var S = DD.S = normalizeState(readJSON(KEY));
DD.needsMigration = !readJSON(KEY) && !!readJSON(OLD_KEY);

var saveTimer = null;
function writeState() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); }
  catch (e) { if (DD.toast) DD.toast('Không lưu được tiến độ (bộ nhớ trình duyệt đầy hoặc bị chặn).'); }
}
DD.save = function (now) {
  clearTimeout(saveTimer); saveTimer = null;
  if (now) writeState(); else saveTimer = setTimeout(function () { saveTimer = null; writeState(); }, 120);
};
/* đóng tab, tải lại trang, chuyển app (điện thoại): ghi ngay phần còn chờ lưu */
DD.flushSave = function () {
  if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; writeState(); }
};
window.addEventListener('pagehide', DD.flushSave);
window.addEventListener('beforeunload', DD.flushSave);
document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') DD.flushSave(); });
DD.replaceState = function (raw) {
  var st = normalizeState(raw);
  Object.keys(S).forEach(function (k) { delete S[k]; });
  Object.assign(S, st);
  DD.save(true);
};

/* Chuyển tiến độ từ bản cũ (deutschdeck.v1): khóa "deckId#slug" → id mới */
DD.migrate = function () {
  var old = readJSON(OLD_KEY);
  if (!old || typeof old !== 'object') return 0;
  if (old.settings) {
    ['theme', 'dir', 'tts', 'autoplay', 'testLen'].forEach(function (k) { if (old.settings[k] != null) S.settings[k] = old.settings[k]; });
    if (old.settings.goal) S.settings.goal = old.settings.goal;
  }
  if (Array.isArray(old.custom)) S.custom = old.custom;
  if (old.days && typeof old.days === 'object') S.days = old.days;
  DD.build();
  var bySlug = {}, byDeckSlug = {};
  DD.decks.forEach(function (d) {
    d.cards.forEach(function (c) {
      var s = U.oldSlug(c.de);
      if (!bySlug[s]) bySlug[s] = c.id;
      byDeckSlug[d.id + '#' + s] = c.id;
    });
  });
  var moved = 0;
  Object.keys(old.cards || {}).forEach(function (k) {
    var p = old.cards[k]; if (!p || typeof p !== 'object') return;
    var parts = k.split('#'), deck = parts[0], s = (parts[1] || '').replace(/-\d+$/, '');
    var id = byDeckSlug[deck + '#' + (parts[1] || '')] || byDeckSlug[deck + '#' + s] || bySlug[parts[1]] || bySlug[s];
    if (!id) return;
    var cur = S.cards[id];
    if (!cur || (p.last || 0) > (cur.last || 0)) { S.cards[id] = Object.assign({}, p); moved++; }
  });
  DD.save(true);
  return moved;
};

/* Gộp tiến độ khi dữ liệu thay đổi id thẻ (12/2026: gộp các từ trùng nghĩa giữa các bài,
   sửa "der Kollegin" → "die Kollegin"). Chạy một lần; nếu cả hai id đều có tiến độ thì giữ
   bản được ôn gần nhất. Ánh xạ áp dụng đồng thời (id cũ → id mới). */
var ID_MOVES_1 = {"w:die-nacht~2": "w:die-nacht", "w:die-brille~2": "w:die-brille", "w:telefonieren~2": "w:telefonieren", "w:der-kellner~2": "w:der-kellner", "w:gesund~2": "w:gesund", "w:die-sendung~2": "w:die-sendung", "w:der-termin~2": "w:der-termin", "w:der-fuehrerschein~2": "w:der-fuehrerschein", "w:verpassen~2": "w:verpassen", "w:das-pech~2": "w:das-pech", "w:endlich~2": "w:endlich", "w:der-kollegin": "w:die-kollegin", "w:die-bewerbung~2": "w:die-bewerbung", "w:die-zusage~2": "w:die-zusage", "w:vermissen~2": "w:vermissen", "w:historisch~2": "w:historisch", "w:die-epoche~2": "w:die-epoche", "w:die-gefahr~2": "w:die-gefahr", "w:die-bewerbung~3": "w:die-bewerbung", "w:der-kellner~3": "w:der-kellner~2", "w:die-fahrkarte~2": "w:die-fahrkarte"};
DD.applyIdMoves = function () {
  if (S.idMoves >= 1) return 0;
  var moved = 0, src = {};
  Object.keys(ID_MOVES_1).forEach(function (k) { if (S.cards[k]) { src[k] = S.cards[k]; delete S.cards[k]; } });
  Object.keys(src).forEach(function (k) {
    var to = ID_MOVES_1[k], p = src[k], cur = S.cards[to];
    if (!cur || (p.last || 0) > (cur.last || 0)) { S.cards[to] = Object.assign({}, p, { star: (p.star || (cur && cur.star)) ? 1 : 0 }); }
    else if (p.star && !cur.star) cur.star = 1;
    moved++;
  });
  S.idMoves = 1;
  DD.save(true);
  return moved;
};

/* ---------------------------------------------------------- lịch ôn tập
   Hệ thống "hộp" 0–7. Đúng → lên 1 hộp; sai → xuống (từ hộp ≥4 rơi về 2).
   Khoảng cách ôn theo hộp (ngày): */
var DAY = 86400000;
DD.INT = [0, 1, 2, 4, 8, 16, 32, 64];
DD.MASTER = 4;
DD.prog = function (id) { return S.cards[id] || { box: 0, due: 0, ok: 0, no: 0, star: 0 }; };
DD.isSeen = function (id) { var p = S.cards[id]; return !!(p && p.last); };
DD.isMastered = function (id) { var p = S.cards[id]; return !!(p && p.last && p.box >= DD.MASTER); };
DD.isDue = function (id) { var p = S.cards[id]; return !!(p && p.last) && (p.due || 0) <= Date.now(); };
DD.status = function (id) {
  var p = S.cards[id];
  if (!p || !p.last) return 'new';
  return p.box >= DD.MASTER ? 'done' : 'learn';
};
/* chấm điểm: opts.soft = đúng nhưng có gợi ý (không lên hộp). Trả về trạng thái cũ để hoàn tác. */
DD.grade = function (id, ok, opts) {
  opts = opts || {};
  var before = S.cards[id] ? Object.assign({}, S.cards[id]) : null;
  var p = Object.assign({ box: 0, ok: 0, no: 0, star: 0 }, S.cards[id] || {});
  var wasNew = !p.last;
  if (ok && !opts.soft) { p.box = Math.min(DD.INT.length - 1, (p.box || 0) + 1); p.ok = (p.ok || 0) + 1; }
  else if (ok && opts.soft) { p.ok = (p.ok || 0) + 1; }
  else { p.box = (p.box || 0) >= DD.MASTER ? 2 : Math.max(0, (p.box || 0) - 1); p.no = (p.no || 0) + 1; }
  p.due = Date.now() + DD.INT[p.box] * DAY - (p.box ? 3600000 : 0);   // trừ 1 giờ để thẻ đến hạn trong ngày
  p.last = Date.now();
  S.cards[id] = p;
  var k = U.dayKey(), d = S.days[k] || { n: 0, ok: 0, nw: 0 };
  d.n++; if (ok) d.ok++; if (wasNew) d.nw = (d.nw || 0) + 1;
  S.days[k] = d;
  DD.save();
  if (DD.onProgress) DD.onProgress();
  return { before: before, ok: ok, wasNew: wasNew };
};
DD.undoGrade = function (id, rec) {
  if (!rec) return;
  if (rec.before) S.cards[id] = rec.before; else delete S.cards[id];
  var d = S.days[U.dayKey()];
  if (d) { d.n = Math.max(0, d.n - 1); if (rec.ok) d.ok = Math.max(0, d.ok - 1); if (rec.wasNew) d.nw = Math.max(0, (d.nw || 0) - 1); }
  DD.save();
  if (DD.onProgress) DD.onProgress();
};
DD.toggleStar = function (id) {
  var p = Object.assign({ box: 0, ok: 0, no: 0 }, S.cards[id] || {});
  p.star = p.star ? 0 : 1; S.cards[id] = p; DD.save();
  if (DD.onProgress) DD.onProgress();
  return p.star;
};
DD.todayCount = function () { return (S.days[U.dayKey()] || { n: 0 }).n; };
DD.streak = function () {
  var n = 0, d = new Date();
  if (!(S.days[U.dayKey(d)] && S.days[U.dayKey(d)].n)) d.setDate(d.getDate() - 1);
  while (S.days[U.dayKey(d)] && S.days[U.dayKey(d)].n > 0) { n++; d.setDate(d.getDate() - 1); }
  return n;
};
DD.bestStreak = function () {
  var keys = Object.keys(S.days).filter(function (k) { return S.days[k].n > 0; }).sort();
  var best = 0, cur = 0, prev = null;
  keys.forEach(function (k) {
    var t = new Date(k + 'T12:00:00').getTime();
    cur = prev && Math.round((t - prev) / DAY) === 1 ? cur + 1 : 1;
    best = Math.max(best, cur); prev = t;
  });
  return best;
};
DD.stats = function (cards) {
  var r = { total: cards.length, done: 0, learn: 0, fresh: 0, due: 0 };
  cards.forEach(function (c) {
    var s = DD.status(c.id);
    if (s === 'new') r.fresh++; else if (s === 'done') r.done++; else r.learn++;
    if (DD.isDue(c.id)) r.due++;
  });
  r.pct = r.total ? Math.round(r.done / r.total * 100) : 0;
  r.seenPct = r.total ? Math.round((r.done + r.learn) / r.total * 100) : 0;
  return r;
};
/* chọn thẻ cho một lượt học: đến hạn → đang học → mới → đã thuộc */
DD.roundCards = function (cards, n) {
  var due = [], learn = [], fresh = [], done = [];
  cards.forEach(function (c) {
    if (DD.isDue(c.id)) due.push(c);
    else { var s = DD.status(c.id); (s === 'new' ? fresh : s === 'learn' ? learn : done).push(c); }
  });
  var out = U.shuffle(due).concat(U.shuffle(learn), fresh, U.shuffle(done));
  return n ? out.slice(0, n) : out;
};

/* ------------------------------------------------------- bộ thẻ ảo (pool) */
DD.getPool = function (id) {
  if (!id) return null;
  if (id === '__tmp') return DD.tempPool || null;
  var all = DD.allCards();
  if (id === '__due') return { id: id, title: 'Ôn tập hôm nay', cards: all.filter(function (c) { return DD.isDue(c.id); }), virtual: true };
  if (id === '__star') return { id: id, title: 'Từ đã gắn sao', cards: all.filter(function (c) { return DD.prog(c.id).star; }), virtual: true };
  if (id === '__hard') {
    var hard = all.filter(function (c) { var p = S.cards[c.id]; return p && p.no > 0 && p.box < DD.MASTER; })
      .sort(function (a, b) { return (S.cards[b.id].no - S.cards[b.id].ok * 0.5) - (S.cards[a.id].no - S.cards[a.id].ok * 0.5); }).slice(0, 60);
    return { id: id, title: 'Từ hay sai', cards: hard, virtual: true };
  }
  if (id === '__all') return { id: id, title: 'Tất cả từ vựng', cards: all, virtual: true };
  var m = /^level-(\w+)$/.exec(id);
  if (m && DD.levels.indexOf(m[1]) > -1) return { id: id, title: 'Toàn bộ ' + m[1], cards: DD.cardsOfLevel(m[1]), virtual: true, level: m[1] };
  if (/^mix:/.test(id)) {
    var ids = id.slice(4).split(','), seen = {}, out = [], titles = [];
    ids.forEach(function (x) { var p = DD.getPool(x); if (!p) return; titles.push(p.title); p.cards.forEach(function (c) { if (!seen[c.id]) { seen[c.id] = 1; out.push(c); } }); });
    return { id: id, title: titles.length > 2 ? titles.length + ' bộ đã chọn' : titles.join(' + '), cards: out, virtual: true };
  }
  return DD.deckById[id] || null;
};
DD.poolLabel = function (d) {
  if (!d) return '';
  if (d.kind === 'lesson') return d.level + ' · Lektion ' + d.n;
  if (d.kind === 'extra') return 'Bộ chủ đề';
  if (d.kind === 'custom') return 'Bộ của tôi';
  return 'Bộ tự động';
};

/* ------------------------------------------------------- so khớp đáp án */
var ART_ANY = /^(der|die|das|den|dem|des|ein|eine|einen|einem|einer|sich)\s+/;
function noArt(s) { return s.replace(ART_ANY, ''); }
DD.noArt = noArt;
DD.variants = function (card, side) {
  if (side === 'de') {
    return [card.de].concat(String(card.de).split(/\s*\/\s*/)).map(U.fold).filter(Boolean);
  }
  var out = [card.vi].concat(stripParens(card.vi).split(/[,;/]/));
  return out.map(U.plain).filter(Boolean);
};
/* chấm dạng chia: "ging", "ich ging", "er/sie/es ging", "ich ging, er ging" đều đúng */
var PRON = /^(ich|er|sie|es|man)$/;
function checkForm(input, ask) {
  var words = U.fold(input).split(' ').filter(Boolean);
  var pron = words.filter(function (w) { return PRON.test(w); });
  var rest = words.filter(function (w) { return !PRON.test(w); }).join(' ');
  if (!rest) return false;
  var bodies = ask.forms.map(function (f) { return U.fold(f).split(' ').filter(function (w) { return !PRON.test(w); }).join(' '); });
  if (rest === bodies.join(' ')) return true;
  if (!pron.length && rest === U.fold(ask.bare)) return true;
  return bodies.some(function (b, i) {
    if (rest !== b) return false;
    // "ich entschloss mich" / "er entschloss sich": đại từ phải khớp
    return bodies[0] === b && bodies[bodies.length - 1] === b || !pron.length || (pron[0] === 'ich') === (i === 0);
  });
}
DD.check = function (input, card, side) {
  if (side === 'form') return checkForm(input, card.ask);
  var f = side === 'de' ? U.fold(input) : U.plain(input);
  if (!f) return false;
  var vs = DD.variants(card, side);
  for (var i = 0; i < vs.length; i++) {
    var g = vs[i];
    if (f === g) return true;
    /* tiếng Đức: mạo từ không bắt buộc, nhưng nếu gõ thì phải đúng giống.
       Tiếng Việt: phải khớp một nghĩa (không cần dấu). KHÔNG chấp nhận chỉ gõ phần đầu,
       vì bỏ dấu rồi thì "cha" sẽ trùng đầu "chào", "ban" trùng đầu "bang"… */
    if (side === 'de' && noArt(f) === noArt(g)) {
      var fa = f.match(/^(der|die|das)\s/), ga = g.match(/^(der|die|das)\s/);
      if (fa && ga && fa[1] !== ga[1]) continue;       // sai giống → sai
      return true;
    }
  }
  return false;
};
/* sai giống nhưng đúng từ? */
DD.wrongGender = function (input, card) {
  if (card.type !== 'noun') return false;
  var f = U.fold(input), g = U.fold(card.de);
  var fa = f.match(/^(der|die|das)\s/);
  return !!fa && noArt(f) === noArt(g) && fa[1] !== card.article;
};
/* độ "gần đúng" để gợi ý lỗi chính tả (khoảng cách Levenshtein) */
DD.distance = function (a, b) {
  a = U.fold(a); b = U.fold(b);
  var m = a.length, n = b.length, d = [], i, j;
  if (!m) return n; if (!n) return m;
  for (i = 0; i <= m; i++) d[i] = [i];
  for (j = 0; j <= n; j++) d[0][j] = j;
  for (i = 1; i <= m; i++) for (j = 1; j <= n; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
};

/* ---------------------------------------------------------- phát âm (TTS) */
DD.tts = {
  ok: !!(window.speechSynthesis && window.SpeechSynthesisUtterance),
  voices: function () {
    if (!this.ok) return [];
    try { return speechSynthesis.getVoices().filter(function (v) { return /^de/i.test(v.lang); }); } catch (e) { return []; }
  },
  speak: function (text, opts) {
    opts = opts || {};
    if (!this.ok || !text || (!S.settings.tts && !opts.force)) return;
    try {
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(String(text).replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s*\/\s*/g, ', '));
      u.lang = opts.lang || 'de-DE';
      u.rate = opts.rate || S.settings.rate || 0.9;
      var vs = this.voices(), want = S.settings.voice, v = null;
      for (var i = 0; i < vs.length; i++) { if (vs[i].name === want) { v = vs[i]; break; } }
      if (!v && vs.length) v = vs.filter(function (x) { return /de-DE/i.test(x.lang); })[0] || vs[0];
      if (v && u.lang.indexOf('de') === 0) u.voice = v;
      speechSynthesis.speak(u);
    } catch (e) {}
  }
};
if (DD.tts.ok) { try { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = function () {}; } catch (e) {} }

/* ------------------------------------------------- hướng hỏi / đáp án */
DD.qa = function (card, dir) {
  if (card.ask) return { q: card.de, a: card.ask.text, qlang: 'de', side: 'form' };
  var d = dir || S.settings.dir;
  if (d === 'mixed') d = Math.random() < 0.5 ? 'de-vi' : 'vi-de';
  if (d === 'de-vi') return { q: card.de, a: card.vi, qlang: 'de', side: 'vi' };
  return { q: card.vi, a: card.de, qlang: 'vi', side: 'de' };
};
DD.sideText = function (card, side) { return side === 'form' ? card.ask.text : side === 'de' ? card.de : card.vi; };
/* phần được che khi bấm Gợi ý · phần được đọc sau khi trả lời */
DD.hintText = function (card, side) { return side === 'form' ? card.ask.bare : side === 'de' ? card.de : String(card.vi || '').split(/[,;/]/)[0].trim(); };
DD.sayText = function (card) { return card.ask ? card.de + ', ' + card.ask.text : card.de; };
DD.distractors = function (pool, card, side, n) {
  var want = U.fold(DD.sideText(card, side));
  // thẻ chia dạng ("ich ging, er ging") không làm đáp án nhiễu cho thẻ nghĩa
  pool = pool.filter(function (c) { return !c.ask; });
  var cands = pool.length >= n + 3 ? pool : DD.allCards().filter(function (c) { return !c.ask; });
  // ưu tiên cùng loại từ để đáp án nhiễu "khó" hơn
  var same = cands.filter(function (c) { return c.id !== card.id && c.type === card.type; });
  var other = cands.filter(function (c) { return c.id !== card.id && c.type !== card.type; });
  var out = [], seen = {}; seen[want] = 1;
  U.shuffle(same).concat(U.shuffle(other)).forEach(function (c) {
    if (out.length >= n) return;
    var t = DD.sideText(c, side), f = U.fold(t);
    if (!t || seen[f]) return; seen[f] = 1; out.push(t);
  });
  return out;
};

})();
