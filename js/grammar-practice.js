/* =========================================================================
   DeutschDeck – grammar-practice.js
   Luyện ngữ pháp: lưu kết quả từng câu, câu tự sinh (từ bảng ngữ pháp và
   từ vựng của lộ trình), và chế độ "Luyện ngữ pháp" hỏi từng câu một.
   ========================================================================= */
(function () {
'use strict';
var DD = window.DD, U = DD.util, S = DD.S, UI = DD.ui, esc = U.esc, enc = U.enc, ic = UI.ic;
var V = DD.views;
function $(sel) { return UI.view.querySelector(sel); }
function $$(sel) { return UI.view.querySelectorAll(sel); }
function rnd(a) { return a[Math.random() * a.length | 0]; }
function strip(s) { return String(s || '').replace(/\*\*/g, '').replace(/`/g, '').trim(); }

/* ------------------------------------------------------- lưu kết quả */
function gq() { if (!S.gq || typeof S.gq !== 'object') S.gq = {}; return S.gq; }
function gstat() { if (!S.gstat || typeof S.gstat !== 'object') S.gstat = {}; return S.gstat; }
/* key: "idBài#số" cho câu viết tay; gid: bài ngữ pháp mà câu thuộc về */
/* given: câu trả lời người học đã chọn/gõ (chữ của phương án, hoặc '' nếu bấm "Không biết")
   → lưu lại để trang bài học hiện lại đúng bài đã làm khi mở lại */
DD.gRecord = function (key, gid, ok, given) {
  if (key && key.indexOf('#') > 0) {
    var r = gq()[key] || { ok: 0, no: 0 };
    if (ok) r.ok++; else r.no++;
    r.r = ok ? 1 : 0; r.t = Date.now();
    if (given !== undefined) r.a = String(given).slice(0, 300);
    gq()[key] = r;
  }
  if (gid) {
    var st = gstat()[gid] || { n: 0, ok: 0 };
    st.n++; if (ok) st.ok++; st.t = Date.now();
    gstat()[gid] = st;
  }
  // tính vào lượt học trong ngày (chuỗi ngày, mục tiêu)
  var k = U.dayKey(), d = S.days[k] || { n: 0, ok: 0, nw: 0 };
  d.n++; if (ok) d.ok++; d.g = (d.g || 0) + 1; S.days[k] = d;
  DD.save();
  if (DD.onProgress) DD.onProgress();
};
DD.gGet = function (key) { return gq()[key] || null; };
/* mức thành thạo một bài: số câu viết tay mà lần gần nhất trả lời đúng */
DD.gMastery = function (g) {
  var ex = g.exercises || [], done = 0, wrong = 0;
  ex.forEach(function (e) { var r = gq()[e.key]; if (r) { if (r.r) done++; else wrong++; } });
  return { total: ex.length, done: done, wrong: wrong, pct: ex.length ? Math.round(done / ex.length * 100) : 0, tries: (gstat()[g.id] || {}).n || 0 };
};
DD.gWrongItems = function (gids) {
  var out = [];
  DD.grammar.forEach(function (g) {
    if (gids && gids.indexOf(g.id) < 0) return;
    g.exercises.forEach(function (e) { var r = gq()[e.key]; if (r && !r.r) out.push(handItem(g, e)); });
  });
  return out;
};

/* ------------------------------------------------- chuẩn hóa câu hỏi
   item: { type: choice|tf|fill|order, q, options, answer, accept, words,
           explain, key, gid, src: 'hand'|'drill'|'gen', label } */
function handItem(g, e) {
  return { type: e.type, q: e.q, options: e.options, answer: e.answer, accept: e.accept, words: e.words, explain: e.explain, key: e.key, gid: g.id, src: 'hand' };
}

/* ---------------------------------------------- câu tự sinh từ bảng
   Mỗi bảng phù hợp được biến thành câu hỏi: hàng × cột → ô cần điền.
   sec: thứ tự phần trong bài; cols: các cột dùng (mặc định tất cả trừ cột 0);
   q: mẫu câu hỏi ({row}, {col}); label: dùng khi bảng không có cột tên hàng;
   rev: hỏi ngược (cho nghĩa ở cột rev → chọn tên hàng). */
var DRILLS = {
  'praesens': [{ sec: 0, q: 'Chia **{col}** ở ngôi **{row}**' }, { sec: 1, q: 'Chia **{col}** ở ngôi **{row}**' }],
  'akkusativ': [{ sec: 2, q: 'Đại từ **{col}** ở **Akkusativ**' }],
  'dativ': [{ sec: 3, q: 'Đại từ **{col}** ở **Dativ**' }],
  'possessiv': [{ sec: 1, q: '**mein** – giống **{col}**, cách **{row}**' }],
  'modalverben': [{ sec: 1, q: 'Chia **{col}** ở ngôi **{row}**' }],
  'zeit': [{ sec: 0, cols: [2], q: 'Nói giờ **{row}** theo cách thân mật' }, { sec: 1, rev: 1, q: 'Giới từ nào dùng với: **{val}**?' }],
  'imperativ': [{ sec: 0, cols: [2, 3, 4], q: 'Mệnh lệnh ngôi **{row}** của **{col}**' }],
  'praet-sein-haben': [{ sec: 0, q: 'Präteritum của **{col}** – ngôi **{row}**' }],
  'komparativ': [{ sec: 0, q: '**{row}** → {col}' }, { sec: 1, q: '**{row}** → {col}' }],
  'wuerde-datum': [{ sec: 0, q: '**würde** – ngôi **{row}**' }],
  'konjunktiv2': [{ sec: 0, q: 'Konjunktiv II của **{col}** – ngôi **{row}**' }],
  'passiv': [{ sec: 1, label: 'werden', q: 'Chia **werden** ở ngôi **{col}**' }],
  'praeteritum': [{ sec: 1, q: 'Präteritum của **{col}** – ngôi **{row}**' }, { sec: 2, cols: [1], q: 'Präteritum (ich/er) của **{row}**' }],
  'lassen-seit': [{ sec: 0, label: 'lassen', q: 'Chia **lassen** ở ngôi **{col}**' }],
  'relativsatz': [{ sec: 0, q: 'Đại từ quan hệ: **{row}**, giống **{col}**' }],
  'reflexiv': [{ sec: 0, cols: [1, 2], q: 'Đại từ phản thân của **{row}** ở **{col}**' }],
  'n-dekl': [{ sec: 1, cols: [1, 2], q: '**{col}** ở cách **{row}**' }],
  'futur': [{ sec: 0, label: 'werden', q: 'Chia **werden** ở ngôi **{col}**' }],
  'konnektoren': [{ sec: 0, rev: 1, q: 'Liên từ nào có nghĩa: **{val}**?' }],
  'zweiteilig': [{ sec: 0, rev: 1, q: 'Cặp liên từ nào có nghĩa: **{val}**?' }],
  'partikeln': [{ sec: 0, rev: 1, q: 'Từ đệm nào mang sắc thái: **{val}**?' }],
  'passiv-b1': [{ sec: 1, cols: [1], rev: 2, q: 'Cấu trúc bị động nào dùng trong câu: „{val}“?' }]
};
function drillItems(g) {
  var specs = DRILLS[g.id] || [], out = [];
  specs.forEach(function (sp, si) {
    var sec = (g.sections || [])[sp.sec], t = sec && sec.table;
    if (!t || !t.head || !t.rows) return;
    if (sp.rev != null) {
      var labels = t.rows.map(function (r) { return strip(r[0]); });
      t.rows.forEach(function (r, ri) {
        var val = strip(r[sp.rev]);
        if (!val) return;
        var others = U.shuffle(labels.filter(function (l, k) { return k !== ri; })).slice(0, 3);
        var opts = U.shuffle([labels[ri]].concat(others));
        out.push({ type: 'choice', q: sp.q.replace('{val}', val), options: opts, answer: opts.indexOf(labels[ri]), explain: '**' + labels[ri] + '** – ' + strip(r[1]) + (r[2] ? '. Ví dụ: ' + strip(r[2]) : ''), gid: g.id, src: 'drill', label: 'Bảng' });
      });
      return;
    }
    if (sp.label) {
      t.rows.forEach(function (r) {
        t.head.forEach(function (h, ci) {
          var ans = strip(r[ci]); if (!ans) return;
          out.push(fillItem(g, sp.q.replace('{col}', strip(h)), ans, sp.label + ', ' + strip(h) + ' → **' + ans + '**'));
        });
      });
      return;
    }
    var cols = sp.cols || t.head.map(function (h, i) { return i; }).slice(1);
    t.rows.forEach(function (r) {
      cols.forEach(function (ci) {
        var ans = strip(r[ci]), row = strip(r[0]), col = strip(t.head[ci]);
        if (!ans || /^[–-]$/.test(ans)) return;
        out.push(fillItem(g, sp.q.replace('{row}', row).replace('{col}', col), ans, row + ' · ' + col + ' → **' + ans + '**'));
      });
    });
  });
  return out;
}
function fillItem(g, q, ans, explain) {
  var acc = [ans].concat(ans.split(/\s*\/\s*/)).concat(ans.split(/\s*\(\s*/)[0]);
  if (/^am /.test(ans)) acc.push(ans.slice(3));
  return { type: 'fill', q: q, answer: ans, accept: acc, explain: explain, gid: g.id, src: 'drill', label: 'Bảng' };
}

/* --------------------------------------------- câu tự sinh từ từ vựng */
var ART = {
  def: { Nom: { m: 'der', f: 'die', n: 'das', p: 'die' }, Akk: { m: 'den', f: 'die', n: 'das', p: 'die' }, Dat: { m: 'dem', f: 'der', n: 'dem', p: 'den' } },
  ind: { Nom: { m: 'ein', f: 'eine', n: 'ein', p: 'keine' }, Akk: { m: 'einen', f: 'eine', n: 'ein', p: 'keine' }, Dat: { m: 'einem', f: 'einer', n: 'einem', p: 'keinen' } },
  neg: { Nom: { m: 'kein', f: 'keine', n: 'kein', p: 'keine' }, Akk: { m: 'keinen', f: 'keine', n: 'kein', p: 'keine' }, Dat: { m: 'keinem', f: 'keiner', n: 'keinem', p: 'keinen' } }
};
var GEN = { der: 'm', die: 'f', das: 'n' };
var ADJ_END = {
  def: { Nom: { m: 'e', f: 'e', n: 'e', p: 'en' }, Akk: { m: 'en', f: 'e', n: 'e', p: 'en' }, Dat: { m: 'en', f: 'en', n: 'en', p: 'en' } },
  ind: { Nom: { m: 'er', f: 'e', n: 'es', p: 'en' }, Akk: { m: 'en', f: 'e', n: 'es', p: 'en' }, Dat: { m: 'en', f: 'en', n: 'en', p: 'en' } },
  none: { Nom: { p: 'e' }, Akk: { p: 'e' }, Dat: { p: 'en' } }
};
var ADJS = [['neu', 'mới'], ['alt', 'cũ'], ['groß', 'to'], ['klein', 'nhỏ'], ['schön', 'đẹp'], ['gut', 'tốt'], ['billig', 'rẻ'], ['modern', 'hiện đại'], ['praktisch', 'tiện dụng'], ['toll', 'tuyệt']];
var CASE_VI = { Nom: 'Nominativ', Akk: 'Akkusativ', Dat: 'Dativ' };
var POSS = [['tôi', 'mein'], ['bạn (du)', 'dein'], ['anh ấy', 'sein'], ['cô ấy', 'ihr'], ['chúng tôi', 'unser'], ['các bạn (ihr)', 'euer'], ['họ', 'ihr'], ['ông/bà (Sie)', 'Ihr']];
var KOMP = [['schnell', 'schneller', 'schnellsten'], ['alt', 'älter', 'ältesten'], ['jung', 'jünger', 'jüngsten'], ['groß', 'größer', 'größten'], ['klein', 'kleiner', 'kleinsten'],
  ['warm', 'wärmer', 'wärmsten'], ['kalt', 'kälter', 'kältesten'], ['lang', 'länger', 'längsten'], ['kurz', 'kürzer', 'kürzesten'], ['gut', 'besser', 'besten'], ['viel', 'mehr', 'meisten'],
  ['gern', 'lieber', 'liebsten'], ['hoch', 'höher', 'höchsten'], ['teuer', 'teurer', 'teuersten'], ['billig', 'billiger', 'billigsten'], ['schön', 'schöner', 'schönsten'],
  ['nah', 'näher', 'nächsten'], ['interessant', 'interessanter', 'interessantesten'], ['klug', 'klüger', 'klügsten'], ['stark', 'stärker', 'stärksten'], ['dunkel', 'dunkler', 'dunkelsten'],
  ['heiß', 'heißer', 'heißesten'], ['schwer', 'schwerer', 'schwersten'], ['leicht', 'leichter', 'leichtesten'], ['arm', 'ärmer', 'ärmsten'], ['oft', 'öfter', 'öftesten']];
var PREP_CASE = [['für', 'Akkusativ'], ['ohne', 'Akkusativ'], ['durch', 'Akkusativ'], ['gegen', 'Akkusativ'], ['um', 'Akkusativ'],
  ['mit', 'Dativ'], ['bei', 'Dativ'], ['aus', 'Dativ'], ['von', 'Dativ'], ['zu', 'Dativ'], ['nach', 'Dativ'], ['seit', 'Dativ'], ['gegenüber', 'Dativ'],
  ['in', 'Hai cách (Akk./Dat.)'], ['an', 'Hai cách (Akk./Dat.)'], ['auf', 'Hai cách (Akk./Dat.)'], ['unter', 'Hai cách (Akk./Dat.)'], ['neben', 'Hai cách (Akk./Dat.)'], ['zwischen', 'Hai cách (Akk./Dat.)'],
  ['wegen', 'Genitiv'], ['trotz', 'Genitiv'], ['während', 'Genitiv'], ['innerhalb', 'Genitiv']];
var PLACES = [['auf', 'Tisch', 'm'], ['auf', 'Sofa', 'n'], ['auf', 'Boden', 'm'], ['auf', 'Stuhl', 'm'], ['in', 'Schrank', 'm'], ['in', 'Küche', 'f'], ['in', 'Regal', 'n'],
  ['in', 'Tasche', 'f'], ['an', 'Wand', 'f'], ['unter', 'Bett', 'n'], ['neben', 'Lampe', 'f'], ['hinter', 'Tür', 'f'], ['vor', 'Fenster', 'n'], ['neben', 'Computer', 'm']];
var THINGS = [['stellen', 'stehen', 'die Vase', 'Die Vase'], ['stellen', 'stehen', 'die Flasche', 'Die Flasche'], ['legen', 'liegen', 'das Buch', 'Das Buch'], ['legen', 'liegen', 'das Handy', 'Das Handy'], ['legen', 'liegen', 'den Schlüssel', 'Der Schlüssel']];
var ACTION = { stellen: 'stelle', legen: 'lege' }, STATE = { stehen: 'steht', liegen: 'liegt' };

function nouns() {
  return DD.allCards().filter(function (c) { return c.type === 'noun' && c.article && c.plural && c.bare && !/\s/.test(c.bare) && c.bare.length < 18; });
}
/* danh từ đếm được (có số nhiều) – dùng khi cần ein/kein */
function nounsCount() { return nouns().filter(function (c) { return c.plural !== '-'; }); }
function nounsPl() { return nouns().filter(function (c) { return c.plural !== '-' && c.plural !== 'Pl.' && !/[\/\s]/.test(c.plural); }); }
function verbs() { return DD.allCards().filter(function (c) { return c.forms && c.forms.er && c.forms.prat && c.forms.perf; }); }
function datPl(p) { return /[ns]$/.test(p) ? p : p + 'n'; }
function regularEr(inf) {
  var stem = inf.replace(/(e?n)$/, '');
  return /[td]$/.test(stem) ? stem + 'et' : /[sßzx]$/.test(stem) ? stem + 't' : stem + 't';
}
function choiceItem(gid, label, q, correct, wrongs, explain) {
  var opts = U.shuffle([correct].concat(wrongs.filter(function (w, i, a) { return w !== correct && a.indexOf(w) === i; }).slice(0, 3)));
  return { type: 'choice', q: q, options: opts, answer: opts.indexOf(correct), explain: explain, gid: gid, src: 'gen', label: label };
}
function fillGen(gid, label, q, ans, explain, accept) { return { type: 'fill', q: q, answer: ans, accept: accept || [ans], explain: explain, gid: gid, src: 'gen', label: label }; }

var GENS = {
  gender: function (gid) {
    var c = rnd(nouns());
    return choiceItem(gid, 'Từ vựng', 'Chọn mạo từ: ___ **' + c.bare + '** (' + c.vi + ')', c.article, ['der', 'die', 'das'], '**' + c.de + '** – ' + c.vi);
  },
  nomArticle: function (gid) {
    var c = rnd(nounsCount()), g = GEN[c.article], neg = Math.random() < 0.4, f = ART[neg ? 'neg' : 'ind'].Nom[g];
    return fillGen(gid, 'Từ vựng', 'Das ist ___ ' + c.bare + '. ' + (neg ? '(không phải)' : '(một)') + ' – ' + c.vi, f, c.de + ' → ' + (neg ? 'kein' : 'ein') + ' ở Nominativ: **' + f + '**');
  },
  akkArticle: function (gid) {
    var c = rnd(nounsCount()), g = GEN[c.article], kind = rnd(['def', 'ind', 'neg']), f = ART[kind].Akk[g];
    var verb = rnd(['Ich brauche', 'Wir kaufen', 'Ich suche', 'Siehst du', 'Hast du']);
    var hint = kind === 'def' ? '(xác định)' : kind === 'ind' ? '(một)' : '(không … nào)';
    return fillGen(gid, 'Từ vựng', verb + ' ___ ' + c.bare + (verb.indexOf('du') > 0 ? '?' : '.') + ' ' + hint + ' – ' + c.de, f, 'Akkusativ, ' + (g === 'm' ? 'giống đực đổi thành ' : 'giống ' + ({ f: 'cái', n: 'trung' })[g] + ' giữ nguyên: ') + '**' + f + ' ' + c.bare + '**');
  },
  datArticle: function (gid) {
    var plural = Math.random() < 0.25;
    var c = rnd(plural ? nounsPl() : nounsCount()), g = plural ? 'p' : GEN[c.article], kind = plural ? 'def' : rnd(['def', 'ind']), f = ART[kind].Dat[g];
    var noun = plural ? datPl(c.plural) : c.bare;
    var frame = rnd(['Was machst du mit ___ ' + noun + '?', 'Ich bin mit ___ ' + noun + ' zufrieden.', 'Er spricht oft von ___ ' + noun + '.']);
    var hint = plural ? '(số nhiều, xác định)' : kind === 'def' ? '(xác định)' : '(một)';
    return fillGen(gid, 'Từ vựng', frame + ' ' + hint + ' – ' + (plural ? 'die ' + c.plural : c.de), f, 'Sau mit/von → Dativ: **' + f + ' ' + noun + '**' + (plural && noun !== c.plural ? ' (số nhiều Dativ thêm -n)' : ''));
  },
  possessive: function (gid) {
    var c = rnd(nouns()), g = GEN[c.article], p = rnd(POSS), cs = rnd(['Nom', 'Akk']);
    var end = cs === 'Nom' ? { m: '', f: 'e', n: '' }[g] : { m: 'en', f: 'e', n: '' }[g];
    var stem = p[1] === 'euer' && end ? 'eur' : p[1], f = stem + end;
    var q = cs === 'Nom' ? 'Das ist ___ ' + c.bare + '. (của ' + p[0] + ')' : 'Ich suche ___ ' + c.bare + '. (của ' + p[0] + ')';
    return fillGen(gid, 'Từ vựng', q + ' – ' + c.de, f, CASE_VI[cs] + ', ' + c.de + ' → **' + f + '**' + (p[1] === 'euer' && end ? ' (euer bỏ e khi có đuôi)' : ''));
  },
  plural: function (gid) {
    var c = rnd(nounsPl()), b = c.bare, um = b.replace(/([aou])(?!.*[aou])/, function (m) { return { a: 'ä', o: 'ö', u: 'ü' }[m]; });
    var cands = [b + 'e', b + (/e$/.test(b) ? 'n' : 'en'), b + 'er', b + 's', um + 'e', um + 'er', um, b].filter(function (x) { return x !== c.plural; });
    return choiceItem(gid, 'Từ vựng', 'Số nhiều của **' + c.de + '** (' + c.vi + ')?', 'die ' + c.plural, U.shuffle(cands).map(function (x) { return 'die ' + x; }), c.de + ' → **die ' + c.plural + '**');
  },
  adjEnding: function (gid) {
    var plural = Math.random() < 0.3;
    var c = rnd(plural ? nounsPl() : nounsCount()), g = plural ? 'p' : GEN[c.article];
    var kind = plural ? rnd(['def', 'ind', 'none']) : rnd(['def', 'ind']);
    var cs = rnd(['Nom', 'Akk', 'Dat']), a = rnd(ADJS);
    var art = kind === 'none' ? '' : ART[kind][cs][g];
    var noun = plural ? (cs === 'Dat' ? datPl(c.plural) : c.plural) : c.bare;
    var end = ADJ_END[kind][cs][g];
    var frame = cs === 'Nom' ? (plural ? 'Das sind ' : 'Das ist ') : cs === 'Akk' ? 'Ich sehe ' : 'mit ';
    var q = frame + (art ? art + ' ' : '') + a[0] + '___ ' + noun + (cs === 'Dat' ? '' : '.') + ' (' + CASE_VI[cs] + ')';
    var kindVi = kind === 'def' ? 'sau mạo từ xác định' : kind === 'ind' ? (plural ? 'sau keine (số nhiều)' : 'sau ein/kein') : 'không có mạo từ';
    return fillGen(gid, 'Từ vựng', 'Điền đuôi tính từ: ' + q, end, CASE_VI[cs] + ', ' + kindVi + ': **' + (art ? art + ' ' : '') + a[0] + end + ' ' + noun + '**', [end, '-' + end, a[0] + end]);
  },
  erForm: function (gid) {
    var vs = verbs().filter(function (c) { return !/\s/.test(c.forms.er) && !/^sich /.test(c.de); });
    var strong = vs.filter(function (c) { return c.forms.er !== regularEr(c.de); });
    var c = rnd(Math.random() < 0.7 && strong.length ? strong : vs);
    return fillGen(gid, 'Từ vựng', 'Er/Sie/Es ___ … (' + c.de + ' – ' + c.vi + ')', c.forms.er, c.de + ' → er **' + c.forms.er + '**' + (c.forms.er !== regularEr(c.de) ? ' (bất quy tắc / đổi nguyên âm)' : ''));
  },
  aux: function (gid) {
    var c = rnd(verbs()), p = c.forms.perf.split(' '), aux = p[0], rest = p.slice(1).join(' ');
    return choiceItem(gid, 'Từ vựng', 'Gestern ___ er ' + rest + '. (' + c.de + ')', aux, ['hat', 'ist'], c.de + ' → Perfekt: **' + c.forms.perf + '**' + (aux === 'ist' ? ' – di chuyển/thay đổi trạng thái → sein' : ''));
  },
  partizip: function (gid) {
    var vs = verbs().filter(function (c) { return !/^sich /.test(c.de) && c.forms.perf.split(' ').length === 2; });
    var c = rnd(vs), p = c.forms.perf.split(' ');
    return fillGen(gid, 'Từ vựng', 'Er ' + p[0] + ' … ___. (Partizip II của ' + c.de + ' – ' + c.vi + ')', p[1], c.de + ' → **' + c.forms.perf + '**');
  },
  prat: function (gid) {
    var c = rnd(verbs());
    return fillGen(gid, 'Từ vựng', 'Präteritum: er ___ (' + c.de + ' – ' + c.vi + ')', c.forms.prat, c.de + ' → Präteritum: er **' + c.forms.prat + '**');
  },
  separable: function (gid) {
    var vs = verbs().filter(function (c) { var p = c.forms.er.split(' '); return p.length === 2 && !/^sich /.test(c.de) && p[1] !== 'sich'; });
    var c = rnd(vs), p = c.forms.er.split(' ');
    var lead = rnd(['Heute', 'Morgen', 'Jetzt', 'Am Montag']);
    var words = lead.split(' ').concat([p[0], 'er', p[1]]);
    return { type: 'order', q: 'Sắp xếp câu với **' + c.de + '** (' + c.vi + '):', words: words, answer: words.join(' '), explain: 'Phần chia (' + p[0] + ') ở vị trí 2, tiền tố **' + p[1] + '** cuối câu.', gid: gid, src: 'gen', label: 'Từ vựng' };
  },
  komparativ: function (gid) {
    var k = rnd(KOMP), sup = Math.random() < 0.45;
    return sup ? fillGen(gid, 'Danh sách', 'So sánh nhất: **' + k[0] + '** → am ___', k[2], k[0] + ' – ' + k[1] + ' – **am ' + k[2] + '**', [k[2], 'am ' + k[2]])
      : fillGen(gid, 'Danh sách', 'So sánh hơn: **' + k[0] + '** → ___', k[1], k[0] + ' → **' + k[1] + '**');
  },
  prepCase: function (gid) {
    var p = rnd(PREP_CASE);
    return choiceItem(gid, 'Danh sách', 'Giới từ **' + p[0] + '** đi với cách nào?', p[1], ['Akkusativ', 'Dativ', 'Hai cách (Akk./Dat.)', 'Genitiv'], '**' + p[0] + '** + ' + p[1]);
  },
  wechsel: function (gid) {
    var t = rnd(THINGS), pl = rnd(PLACES), action = Math.random() < 0.5;
    var g = pl[2], art = (action ? ART.def.Akk : ART.def.Dat)[g];
    var prep = pl[0], ans = prep + ' ' + art, acc = [ans];
    if (prep === 'in' && !action && g !== 'f') { acc.push('im'); ans = 'im'; }
    if (prep === 'in' && action && g === 'n') { acc.push('ins'); ans = 'ins'; }
    if (prep === 'an' && !action && g !== 'f') { acc.push('am'); ans = 'am'; }
    var q = action ? 'Ich ' + ACTION[t[0]] + ' ' + t[2] + ' ___ ' + pl[1] + '. (' + prep + ')' : t[3] + ' ' + STATE[t[1]] + ' ___ ' + pl[1] + '. (' + prep + ')';
    return fillGen(gid, 'Danh sách', q, ans, (action ? t[0] + ' = hành động → Wohin? → **Akkusativ**' : t[1] + ' = trạng thái → Wo? → **Dativ**') + ': ' + prep + ' + ' + (action ? ART.def.Akk[g] : ART.def.Dat[g]) + ' ' + pl[1] + (ans.length <= 3 ? ' → **' + ans + '**' : ''), acc);
  }
};
var GEN_MAP = {
  artikel: ['gender', 'gender', 'nomArticle'], plural: ['plural'], akkusativ: ['akkArticle', 'akkArticle', 'prepCase'],
  dativ: ['datArticle', 'datArticle', 'prepCase'], possessiv: ['possessive'], praesens: ['erForm'], perfekt: ['aux', 'partizip'],
  trennbar: ['separable'], komparativ: ['komparativ'], adjektiv: ['adjEnding'], wechselpraep: ['wechsel', 'wechsel', 'prepCase'],
  praeteritum: ['prat'], genitiv: ['prepCase'], lokal: ['prepCase']
};
function genItems(gid, n) {
  var names = GEN_MAP[gid]; if (!names || !names.length) return [];
  var out = [], seen = {}, tries = 0;
  while (out.length < n && tries < n * 6) {
    tries++;
    var nm = rnd(names);
    try {
      var it = GENS[nm](gid);
      if (!it || seen[it.q]) continue;
      if (it.type === 'choice' && (it.answer < 0 || it.options.length < 2)) continue;
      seen[it.q] = 1; out.push(it);
    } catch (e) { /* bỏ qua câu lỗi */ }
  }
  return out;
}
DD.gGenerators = { GENS: GENS, GEN_MAP: GEN_MAP, DRILLS: DRILLS, drillItems: drillItems, genItems: genItems };
DD.gHasAuto = function (gid) { var g = DD.grammarById[gid]; return !!(GEN_MAP[gid] && GEN_MAP[gid].length) || !!(g && drillItems(g).length); };

/* chọn câu cho một lượt luyện */
function buildRound(gids, n, opts) {
  opts = opts || {};
  var per = Math.max(3, Math.ceil(n / gids.length)), pool = [];
  gids.forEach(function (gid) {
    var g = DD.grammarById[gid]; if (!g) return;
    var hand = g.exercises.map(function (e) { return handItem(g, e); });
    // ưu tiên: câu sai gần nhất → câu chưa làm → câu đã đúng
    hand.sort(function (a, b) { return prio(a) - prio(b) || Math.random() - 0.5; });
    var auto = opts.auto === false ? [] : U.shuffle(drillItems(g)).concat(genItems(gid, per));
    var nAuto = auto.length ? Math.min(auto.length, Math.round(per * (hand.length ? 0.4 : 1))) : 0;
    var nHand = Math.min(hand.length, per - nAuto);
    var mine = hand.slice(0, nHand).concat(U.shuffle(auto).slice(0, nAuto + (per - nAuto - nHand)));
    pool = pool.concat(mine);
  });
  return U.shuffle(pool).slice(0, n);
}
function prio(it) { var r = gq()[it.key]; return !r ? 1 : r.r ? 2 + Math.random() : 0; }

/* =========================================================== LUYỆN NGỮ PHÁP
   #/gpractice                → trang chọn bài
   #/gpractice/praesens,fragen → luyện các bài đã chọn
   #/gpractice/level-A1       → cả cấp độ
   #/gpractice/wrong          → ôn câu sai                                    */
V.gpractice = function (spec, params) {
  if (!spec) return setup();
  var saved = loadSession();
  if (saved && saved.spec === spec && !(params && params.new)) return resumeScreen(saved);
  var gids, title, items = null;
  if (spec === 'wrong') { items = U.shuffle(DD.gWrongItems()).slice(0, 30); gids = []; title = 'Ôn câu ngữ pháp hay sai'; }
  else if (/^level-/.test(spec)) { var lv = spec.slice(6); gids = DD.grammar.filter(function (g) { return g.level === lv; }).map(function (g) { return g.id; }); title = 'Ngữ pháp ' + lv; }
  else { gids = spec.split(',').filter(function (x) { return DD.grammarById[x]; }); title = gids.length === 1 ? DD.grammarById[gids[0]].title : gids.length + ' bài ngữ pháp'; }
  var n = +(params && params.n) || (S.settings.gN || 15);
  if (!items) items = buildRound(gids, n, { auto: S.settings.gAuto !== false });
  if (!items.length) {
    UI.view.innerHTML = '<div class="page narrow">' + UI.empty('check', spec === 'wrong' ? 'Không còn câu nào sai' : 'Chưa có câu hỏi', spec === 'wrong' ? 'Bạn đã làm đúng lại tất cả các câu từng sai. Giỏi lắm!' : 'Hãy chọn bài ngữ pháp khác.', '<a class="btn primary" href="#/grammar">Về Ngữ pháp</a>') + '</div>';
    return;
  }
  run(items, { spec: spec, title: title, gids: gids });
};

/* màn hình "Tiếp tục lượt đang làm dở?" */
function resumeScreen(x) {
  var left = x.queue.length, back = x.gids && x.gids.length === 1 ? '#/grammar/' + enc(x.gids[0]) : '#/grammar';
  UI.view.innerHTML = '<div class="page narrow">' + UI.crumb(back, 'Ngữ pháp') +
    '<div class="card pad" style="margin-top:8px"><div class="row" style="gap:14px;align-items:flex-start"><span class="si">' + ic('repeat') + '</span><div class="grow">' +
    '<h2 style="margin:0 0 4px">Bạn đang làm dở một lượt</h2><p class="muted" style="margin:0">' + esc(x.title || 'Luyện ngữ pháp') + ' · đã làm ' + x.done + '/' + x.total +
    ' câu, đúng ' + x.right + ' · còn ' + left + ' câu' + (x.t ? ' · lần cuối ' + new Date(x.t).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' }) : '') + '</p></div></div>' +
    '<div class="row" style="margin-top:18px"><button class="btn primary" id="gpResume">' + ic('right', 'sm') + 'Làm tiếp</button><button class="btn" id="gpNew">' + ic('sparkle', 'sm') + 'Bắt đầu lượt mới</button></div></div></div>';
  $('#gpResume').onclick = function () { run(x.items, { spec: x.spec, title: x.title, gids: x.gids || [] }, x); };
  $('#gpNew').onclick = function () { clearSession(); UI.route(); };
}

function setup() {
  var picked = {}; (S.settings.gPicked || []).forEach(function (x) { if (DD.grammarById[x]) picked[x] = 1; });
  var n = S.settings.gN || 15, auto = S.settings.gAuto !== false;
  var wrong = DD.gWrongItems().length;
  var h = '<div class="page narrow">' + UI.crumb('#/grammar', 'Ngữ pháp') + '<h1>Luyện ngữ pháp</h1>' +
    '<p class="sub">Trả lời từng câu, xem giải thích ngay. Câu sai sẽ được hỏi lại trong lượt và lưu vào mục <b>Ôn câu sai</b>. Ngoài câu viết sẵn, ứng dụng còn tự sinh câu từ bảng ngữ pháp và từ vựng của lộ trình nên mỗi lượt đều khác.</p>' +
    (function () { var x = loadSession(); return x ? '<a class="card continue" href="#/gpractice/' + x.spec + '" style="margin-bottom:16px"><span class="si">' + ic('repeat') + '</span><span class="grow"><b>Làm tiếp lượt đang dở</b><span class="muted small">' + esc(x.title || '') + ' · đã làm ' + x.done + '/' + x.total + ' câu</span></span><span class="btn primary sm">Làm tiếp</span></a>' : ''; })() +
    (wrong ? '<a class="card continue" href="#/gpractice/wrong" style="margin-bottom:16px"><span class="si red">' + ic('repeat') + '</span><span class="grow"><b>Ôn ' + wrong + ' câu bạn từng làm sai</b><span class="muted small">Làm đúng lại thì câu sẽ rời khỏi danh sách này</span></span><span class="btn soft sm">Ôn ngay</span></a>' : '') +
    '<div class="card formcard"><div class="step"><span class="stepn">1</span>Chọn bài ngữ pháp</div><div id="gpick">';
  DD.levels.forEach(function (lv) {
    var list = DD.grammar.filter(function (g) { return g.level === lv; });
    h += '<details class="picker" data-g="' + lv + '"' + (lv === (S.lastLevel || 'A1') || list.some(function (g) { return picked[g.id]; }) ? ' open' : '') + '><summary>' + ic('chev', 'sm chev') +
      '<span class="dot" style="width:9px;height:9px;border-radius:50%;background:' + DD.levelInfo[lv].color + '"></span>Ngữ pháp ' + lv +
      '<button type="button" class="btn sm ghost" data-all="' + lv + '" style="margin-left:auto">Chọn cả cấp độ</button></summary><div class="items">' +
      list.map(function (g) { var m = DD.gMastery(g); return '<label class="pick' + (picked[g.id] ? ' on' : '') + '"><input type="checkbox" value="' + g.id + '"' + (picked[g.id] ? ' checked' : '') + '><span class="t" title="' + esc(g.title) + '">' + esc(g.title) + '</span><span class="n">' + m.pct + '%</span></label>'; }).join('') +
      '</div></details>';
  });
  h += '</div><div class="formgrid" style="margin-top:22px"><div><div class="step"><span class="stepn">2</span>Số câu</div><div class="seg" id="gN">' +
    [10, 15, 20, 30].map(function (x) { return '<button data-v="' + x + '"' + (x === n ? ' class="on"' : '') + '>' + x + ' câu</button>'; }).join('') + '</div></div>' +
    '<div><div class="step"><span class="stepn">3</span>Câu tự sinh</div><label class="row" style="gap:10px;cursor:pointer"><input type="checkbox" class="switch" id="gAuto"' + (auto ? ' checked' : '') + '><span class="small muted">Kèm câu sinh từ bảng và từ vựng</span></label></div></div>' +
    '<div class="row" style="margin-top:20px"><button class="btn primary lg" id="go">' + ic('sparkle') + 'Bắt đầu</button><span class="muted small" id="info"></span>' +
    '<button class="btn ghost sm" id="clear" style="margin-left:auto">Bỏ chọn hết</button></div></div></div>';
  UI.view.innerHTML = h;
  function info() {
    var ids = Object.keys(picked);
    $('#info').textContent = ids.length ? ids.length + ' bài đã chọn' : 'Chưa chọn bài nào';
    $('#go').disabled = !ids.length;
  }
  $$('#gpick .pick input').forEach(function (cb) {
    cb.onchange = function () { if (cb.checked) picked[cb.value] = 1; else delete picked[cb.value]; cb.parentNode.classList.toggle('on', cb.checked); info(); };
  });
  $$('[data-all]').forEach(function (b) {
    b.onclick = function (e) {
      e.preventDefault(); e.stopPropagation();
      var box = $('.picker[data-g="' + b.getAttribute('data-all') + '"]'), cbs = box.querySelectorAll('input');
      var allOn = Array.prototype.every.call(cbs, function (x) { return x.checked; });
      cbs.forEach(function (x) { x.checked = !allOn; if (!allOn) picked[x.value] = 1; else delete picked[x.value]; x.parentNode.classList.toggle('on', !allOn); });
      box.open = true; info();
    };
  });
  $$('#gN button').forEach(function (b) { b.onclick = function () { n = +b.getAttribute('data-v'); $$('#gN button').forEach(function (x) { x.classList.toggle('on', x === b); }); }; });
  $('#clear').onclick = function () { Object.keys(picked).forEach(function (k) { delete picked[k]; }); $$('#gpick input').forEach(function (x) { x.checked = false; x.parentNode.classList.remove('on'); }); info(); };
  $('#go').onclick = function () {
    var ids = DD.grammar.map(function (g) { return g.id; }).filter(function (id) { return picked[id]; });
    if (!ids.length) return;
    S.settings.gPicked = ids; S.settings.gN = n; S.settings.gAuto = $('#gAuto').checked; DD.save();
    UI.go('#/gpractice/' + ids.join(',') + '?n=' + n);
  };
  info();
}

/* ---- lượt luyện đang dở: lưu sau mỗi câu để tải lại trang / mở lại app vẫn làm tiếp được ---- */
var SKEY = 'deutschdeck.gpsession';
function loadSession() {
  try {
    var x = JSON.parse(localStorage.getItem(SKEY));
    if (!x || !x.items || !x.queue || !x.queue.length) return null;
    if (Date.now() - (x.t || 0) > 14 * 86400000) { clearSession(); return null; }
    return x;
  } catch (e) { return null; }
}
function clearSession() { try { localStorage.removeItem(SKEY); } catch (e) {} }
DD.gSession = loadSession;
DD.gClearSession = clearSession;

function run(items, ctx, resume) {
  items.forEach(function (it, i) { it._n = i; });
  var total = resume ? resume.total : items.length;
  var s = DD.session = { exitHref: ctx.gids.length === 1 ? '#/grammar/' + enc(ctx.gids[0]) : '#/grammar', queue: items.slice(), done: 0, right: 0, firstRight: 0, seen: {}, wrongs: [], answered: false, perG: {} };
  if (resume) {
    s.queue = resume.queue.map(function (n) { return items[n]; }).filter(Boolean);
    s.wrongs = (resume.wrongs || []).map(function (n) { return items[n]; }).filter(Boolean);
    s.done = resume.done || 0; s.right = resume.right || 0; s.firstRight = resume.firstRight || 0; s.perG = resume.perG || {};
  }
  function saveSession() {
    try {
      localStorage.setItem(SKEY, JSON.stringify({ spec: ctx.spec, title: ctx.title, gids: ctx.gids, total: total, t: Date.now(),
        items: items, queue: s.queue.map(function (it) { return it._n; }), wrongs: s.wrongs.map(function (it) { return it._n; }),
        done: s.done, right: s.right, firstRight: s.firstRight, perG: s.perG }));
    } catch (e) { /* bộ nhớ đầy: bỏ qua, kết quả từng câu vẫn được lưu riêng */ }
  }
  function wrongIdx(it) { for (var k = 0; k < s.wrongs.length; k++) if (s.wrongs[k]._n === it._n) return k; return -1; }
  var bar = '<div class="studybar"><div><a class="btn ghost sm" href="' + s.exitHref + '" title="Thoát (Esc)">' + ic('x', 'sm') + '<span>Thoát</span></a></div>' +
    '<div class="title"><span>' + ic('book') + 'Luyện ngữ pháp</span><small>' + esc(ctx.title) + '</small></div><div class="right" id="gright"></div></div>';
  function next() {
    if (!s.queue.length) return finish();
    saveSession();
    var it = s.queue[0], qid = 'q' + s.done;
    s.answered = false;
    var g = DD.grammarById[it.gid];
    var h = '<div class="page">' + bar + '<div class="stage"><div class="pbar"><i style="width:' + (s.done / total * 100) + '%"></i></div><div class="card qbox">' +
      '<div class="qhead"><span class="qprompt">' + esc(g ? g.level + ' · ' + g.title : '') + '</span>' + (it.src !== 'hand' ? '<span class="badge">' + (it.src === 'drill' ? 'Bảng' : 'Tự sinh') + '</span>' : '') + '</div>';
    if (it.type === 'tf') {
      h += '<div class="qprompt" style="margin:10px 0 6px">Câu sau đúng hay sai ngữ pháp?</div><div class="qterm" style="font-size:24px">„' + esc(it.q) + '“</div>' +
        '<div class="opts" id="opts">' + ['Đúng', 'Sai'].map(function (o, i) { return '<button class="opt" data-i="' + i + '"><span class="k">' + (i + 1) + '</span><span>' + ic(i ? 'x' : 'check', 'sm') + ' ' + o + '</span></button>'; }).join('') + '</div>';
    } else {
      h += '<div class="qterm" style="font-size:22px;font-weight:650;letter-spacing:-.01em">' + UI.inl(it.q).replace(/___/g, '<span style="color:var(--accent)">___</span>') + '</div>';
      if (it.type === 'choice') {
        h += '<div class="opts" id="opts">' + it.options.map(function (o, i) { return '<button class="opt" data-i="' + i + '"><span class="k">' + (i + 1) + '</span><span>' + esc(o) + '</span></button>'; }).join('') + '</div>';
      } else if (it.type === 'order') {
        var words = it.words.map(function (w, k) { return { w: w, k: k }; }), sh = U.shuffle(words);
        if (sh.map(function (x) { return x.w; }).join(' ') === it.words.join(' ') && sh.length > 1) sh = sh.slice(1).concat(sh[0]);
        h += '<div class="wo-line" id="woL"></div><div class="wo-bank" id="woB">' + sh.map(function (x) { return '<button class="wo-chip" data-k="' + x.k + '">' + esc(x.w) + '</button>'; }).join('') + '</div>' +
          '<div class="row" style="margin-top:14px"><button class="btn primary" id="ok">Kiểm tra</button><button class="btn ghost" id="clr">Xóa</button><button class="btn ghost" id="idk">Không biết</button></div>';
      } else {
        h += '<input class="answerin" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ đáp án rồi nhấn Enter">' + UI.umlautBar('ans', true) +
          '<div class="row" style="margin-top:14px"><button class="btn primary" id="ok">Kiểm tra</button><button class="btn ghost" id="idk">Không biết</button></div>';
      }
    }
    h += '<div id="fb"></div></div></div></div>';
    UI.view.innerHTML = h;
    $('#gright').innerHTML = 'Đúng <b style="color:var(--text)">' + s.right + '</b> · còn ' + s.queue.length;
    if (it.type === 'choice' || it.type === 'tf') {
      $$('#opts .opt').forEach(function (b) { b.onclick = function () { if (!s.answered) { var j = +b.getAttribute('data-i'); judge(j === it.answer, b, false, it.type === 'tf' ? ['Đúng', 'Sai'][j] : it.options[j]); } }; });
      s.onKey = function (e) {
        if (s.answered) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); advance(); } return; }
        var k = parseInt(e.key, 10); var bs = $$('#opts .opt'); if (k >= 1 && bs[k - 1]) bs[k - 1].click();
      };
    } else if (it.type === 'order') {
      var line = $('#woL'), bank = $('#woB');
      bank.onclick = function (e) { var c = e.target.closest('.wo-chip'); if (!c || s.answered || c.classList.contains('used')) return; c.classList.add('used'); var x = document.createElement('button'); x.className = 'wo-chip'; x.textContent = c.textContent; x._src = c; line.appendChild(x); };
      line.onclick = function (e) { var c = e.target.closest('.wo-chip'); if (!c || s.answered) return; c._src.classList.remove('used'); c.remove(); };
      $('#clr').onclick = function () { if (s.answered) return; line.innerHTML = ''; bank.querySelectorAll('.wo-chip').forEach(function (c) { c.classList.remove('used'); }); };
      var submitO = function () {
        if (s.answered) { advance(); return; }
        var got = Array.prototype.map.call(line.children, function (c) { return c.textContent; }).join(' ');
        if (!got) return;
        judge(U.fold(got) === U.fold(it.answer), null, false, got);
        line.classList.add(U.fold(got) === U.fold(it.answer) ? 'good' : 'bad');
      };
      $('#ok').onclick = submitO;
      $('#idk').onclick = function () { if (!s.answered) judge(false, null, true, ''); };
      s.onKey = function (e) { if (e.key === 'Enter') { e.preventDefault(); submitO(); } };
    } else {
      var inp = $('#ans'); inp.focus(); UI.wireUmlauts(UI.view);
      var submit = function () {
        if (s.answered) { advance(); return; }
        if (!inp.value.trim()) { inp.focus(); return; }
        var acc = (it.accept || []).concat([it.answer]).map(U.fold);
        var ok = acc.indexOf(U.fold(inp.value)) > -1;
        inp.classList.add(ok ? 'good' : 'bad'); inp.readOnly = true; inp.blur();
        judge(ok, null, false, inp.value.trim());
      };
      $('#ok').onclick = submit;
      $('#idk').onclick = function () { if (!s.answered) { inp.readOnly = true; inp.classList.add('bad'); judge(false, null, true, ''); } };
      inp.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); submit(); } };
      s.onKey = function (e) { if (s.answered && e.key === 'Enter') { e.preventDefault(); advance(); } };
    }
    function judge(ok, btn, skipped, given) {
      s.answered = true;
      var firstTime = !it._asked; it._asked = true;
      DD.gRecord(it.key, it.gid, ok, given);
      var pg = s.perG[it.gid] || (s.perG[it.gid] = { n: 0, ok: 0 }); pg.n++; if (ok) pg.ok++;
      if (ok) { s.right++; if (firstTime) s.firstRight++; }
      else if (wrongIdx(it) < 0) s.wrongs.push(it);
      if (it.type === 'choice' || it.type === 'tf') {
        $$('#opts .opt').forEach(function (b, i) { if (i === it.answer) b.classList.add('good'); b.disabled = true; });
        if (btn && !ok) btn.classList.add('bad');
      }
      var sol = it.type === 'choice' || it.type === 'tf' ? (it.type === 'tf' ? (it.answer === 0 ? 'Câu này ĐÚNG' : 'Câu này SAI') : it.options[it.answer]) : it.answer;
      $('#fb').innerHTML = '<div class="feedback ' + (ok ? 'good' : 'bad') + '"><div class="fbh">' + ic(ok ? 'check' : 'x') + (ok ? 'Chính xác!' : skipped ? 'Đáp án:' : 'Chưa đúng – đáp án:') + '</div>' +
        (ok && it.type !== 'tf' ? '' : '<span class="sol">' + esc(sol) + '</span>') + (it.explain ? '<span class="exp">' + UI.inl(it.explain) + '</span>' : '') +
        '<div class="row"><button class="btn primary sm" id="cont">Tiếp tục <kbd>Enter</kbd></button>' +
        (!ok && it.type === 'fill' && !skipped ? '<button class="btn sm ghost" id="iwas">Tôi đúng, tính lại</button>' : '') +
        (g ? '<a class="btn sm ghost" href="#/grammar/' + enc(g.id) + '" target="_self">' + ic('book', 'sm') + 'Xem lại bài</a>' : '') + '</div></div>';
      $('#cont').onclick = advance;
      var iw = $('#iwas');
      if (iw) iw.onclick = function () { DD.gRecord(it.key, it.gid, true, $('#ans') ? $('#ans').value.trim() : undefined); s.right++; pg.ok++; var wi = wrongIdx(it); if (wi > -1) s.wrongs.splice(wi, 1); s.retract = true; advance(); };
      s.lastOk = ok;
    }
    function advance() {
      var cur = s.queue.shift();
      if (!s.lastOk && !s.retract && !cur._requeued) { cur._requeued = true; s.queue.splice(Math.min(3, s.queue.length), 0, cur); }
      else s.done++;
      s.retract = false;
      next();
    }
  }
  function finish() {
    clearSession();
    var acc = Math.round(s.firstRight / total * 100);
    if (acc >= 90) UI.confetti();
    var per = Object.keys(s.perG).map(function (gid) {
      var g = DD.grammarById[gid], p = s.perG[gid], pc = Math.round(p.ok / p.n * 100);
      return '<a class="listrow" href="#/grammar/' + enc(gid) + '" style="display:block"><div class="row between" style="margin-bottom:6px"><span><b>' + esc(g.level) + '</b> · ' + esc(g.title) + '</span><span class="muted small">' + p.ok + '/' + p.n + ' đúng</span></div><div class="bar"><i style="width:' + pc + '%;background:' + (pc >= 80 ? 'var(--good)' : pc >= 50 ? 'var(--warn)' : 'var(--bad)') + '"></i></div></a>';
    }).join('');
    var h = '<div class="page">' + bar + '<div class="stage">' +
      UI.result(UI.ring(acc, 130), s.firstRight + ' / ' + total + ' câu đúng ngay lần đầu', acc >= 90 ? 'Xuất sắc! Bạn nắm rất chắc phần này.' : acc >= 70 ? 'Khá tốt – xem lại giải thích các câu sai bên dưới.' : 'Hãy đọc lại bài rồi luyện thêm một lượt nhé.', null,
        (s.wrongs.length ? '<button class="btn primary" id="redo">' + ic('repeat', 'sm') + 'Luyện lại ' + s.wrongs.length + ' câu sai</button>' : '') +
        '<button class="btn' + (s.wrongs.length ? '' : ' primary') + '" id="again">' + ic('sparkle', 'sm') + 'Lượt mới</button><a class="btn ghost" href="' + s.exitHref + '">Xong</a>');
    if (per && ctx.gids.length !== 1) h += '<div class="sechead"><h2>Theo từng bài</h2></div><div class="card listcard">' + per + '</div>';
    if (s.wrongs.length) {
      h += '<div class="sechead"><h2>Câu cần xem lại (' + s.wrongs.length + ')</h2></div>' + s.wrongs.map(function (it) {
        var sol = it.type === 'choice' ? it.options[it.answer] : it.type === 'tf' ? (it.answer === 0 ? 'Đúng' : 'Sai') : it.answer;
        return '<div class="card ex-item bad"><div class="q" style="margin-bottom:6px"><span class="qn">!</span><div>' + (it.type === 'tf' ? 'Đúng hay sai: „' + esc(it.q) + '“' : UI.inl(it.q)) + '</div></div>' +
          '<div class="exp"><b>Đáp án: ' + esc(sol) + '.</b> ' + UI.inl(it.explain || '') + '</div></div>';
      }).join('');
    }
    UI.view.innerHTML = h + '</div></div>';
    var r = $('#redo'); if (r) r.onclick = function () { run(U.shuffle(s.wrongs.map(function (it) { var c = Object.assign({}, it); delete c._requeued; delete c._asked; delete c._n; return c; })), ctx); };
    $('#again').onclick = function () { UI.route(); };
    s.onKey = function (e) { if (e.key === 'Enter') UI.route(); };
  }
  next();
}

})();
