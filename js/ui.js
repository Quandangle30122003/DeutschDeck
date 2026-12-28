/* =========================================================================
   DeutschDeck – ui.js
   Biểu tượng, các khối giao diện dùng chung, điều hướng, thanh bên,
   bảng lệnh tìm kiếm (Ctrl+K), hộp thoại chi tiết từ, phím tắt.
   ========================================================================= */
(function () {
'use strict';
var DD = window.DD, U = DD.util, S = DD.S, esc = U.esc, enc = U.enc;
var UI = DD.ui = {};

/* ----------------------------------------------------------------- icons */
var ICONS = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9v12h5v-6h4v6h5V9"/>',
  map: '<path d="m9 4-6 2.5v13L9 17l6 3 6-2.5v-13L15 7z"/><path d="M9 4v13M15 7v13"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  repeat: '<path d="M3 12a9 9 0 0 1 15.4-6.4L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.4 6.4L3 16"/><path d="M3 21v-5h5"/>',
  star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z"/>',
  quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.2 9a3 3 0 0 1 5.8 1c0 2-3 2.5-3 4"/><path d="M12 17.5h.01"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
  chart: '<path d="M3 3v18h18"/><path d="M8 17v-5"/><path d="M13 17V8"/><path d="M18 17v-8"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
  upload: '<path d="M12 15V3"/><path d="m7 8 5-5 5 5"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
  shield: '<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  moon: '<path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 0 0 11 11z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  settings: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
  cards: '<rect x="3" y="7" width="14" height="14" rx="2.5"/><path d="M7 3h11.5A2.5 2.5 0 0 1 21 5.5V17"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
  pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  grid: '<rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/>',
  test: '<rect x="5" y="4" width="14" height="17" rx="2.5"/><path d="M9 2.5h6v3H9z"/><path d="m9 13 2 2 4-4"/>',
  volume: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/>',
  ear: '<path d="M6 8.5a6 6 0 1 1 12 0c0 3-2 4-3 5.5s-1 3-2.5 4.5A3 3 0 0 1 7 16"/><path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 1.5-1.5 2-1.5 3"/>',
  left: '<path d="m15 18-6-6 6-6"/>', right: '<path d="m9 18 6-6-6-6"/>',
  back: '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
  shuffle: '<path d="M16 3h5v5"/><path d="M4 20 21 3"/><path d="M21 16v5h-5"/><path d="m15 15 6 6"/><path d="M4 4l5 5"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M6 6l1 14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-14"/>',
  bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9V15h7v-1.1A6 6 0 0 0 12 3z"/>',
  flame: '<path d="M12 22c4 0 7-2.8 7-7 0-3.5-2.2-5.6-3.6-8.2-.6 1.6-1.6 2.6-3 2.6C12.4 7 11.6 4.6 9.8 2.5 8.6 6.4 5 9 5 15c0 4.2 3 7 7 7z"/>',
  trophy: '<path d="M8 21h8M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
  sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
  file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>',
  dumbbell: '<path d="M6 7v10M18 7v10M3 9.5v5M21 9.5v5M6 12h12"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>',
  tag: '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
  verb: '<path d="M4 12h10"/><path d="m10 8 4 4-4 4"/><path d="M18 5v14"/>',
  chev: '<path d="m9 6 6 6-6 6"/>', play: '<path d="M7 4v16l13-8z"/>',
  turtle: '<path d="M4 15a8 8 0 0 1 16 0z"/><path d="M8 15v3M16 15v3M20 13h2"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>',
  keyboard: '<rect x="2" y="6" width="20" height="12" rx="2.5"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>', eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'
};
UI.ic = function (name, cls) { return '<svg class="ic' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || '') + '</svg>'; };
var ic = UI.ic;

/* -------------------------------------------------------- mini markdown */
UI.inl = function (s) {
  return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*\s][^*]*?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code>$1</code>');
};
UI.md = function (t) {
  var lines = String(t || '').split('\n'), out = '', list = false;
  lines.forEach(function (raw) {
    var s = raw.trim();
    if (!s) { if (list) { out += '</ul>'; list = false; } return; }
    if (/^[-*]\s+/.test(s)) { if (!list) { out += '<ul>'; list = true; } out += '<li>' + UI.inl(s.replace(/^[-*]\s+/, '')) + '</li>'; return; }
    if (list) { out += '</ul>'; list = false; }
    out += '<p>' + UI.inl(s) + '</p>';
  });
  if (list) out += '</ul>';
  return out;
};
UI.table = function (t) {
  if (!t || !t.head) return '';
  return '<div class="tblwrap"><table class="tbl"><thead><tr>' + t.head.map(function (x) { return '<th>' + UI.inl(x) + '</th>'; }).join('') +
    '</tr></thead><tbody>' + (t.rows || []).map(function (r) { return '<tr>' + r.map(function (x) { return '<td>' + UI.inl(x) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
};

/* ------------------------------------------------------ khối giao diện */
UI.word = function (card) {
  /* từ tiếng Đức, tô màu mạo từ theo giống */
  if (card.type === 'noun' && card.article) {
    return '<span class="dw" lang="de"><span class="g-' + card.article + '">' + esc(card.article) + '</span> ' + esc(card.bare) + '</span>';
  }
  return '<span class="dw" lang="de">' + esc(card.de) + '</span>';
};
UI.pluralText = function (card) {
  if (card.type !== 'noun' || !card.plural) return '';
  if (card.plural === '-') return 'Không có số nhiều';
  if (card.plural === 'Pl.') return 'Chỉ dùng ở số nhiều';
  return 'Số nhiều: die ' + card.plural;
};
UI.grammarLine = function (card) {
  return card.type === 'noun' ? UI.pluralText(card) : card.formsText || '';
};
UI.lvTag = function (level, text) {
  var info = DD.levelInfo[level] || DD.levelInfo.X;
  return '<span class="tag lv" style="--c:' + info.color + '">' + esc(text || info.name) + '</span>';
};
UI.empty = function (icon, title, text, actions) {
  return '<div class="card empty"><div class="bigicon grey">' + ic(icon) + '</div><h3>' + title + '</h3>' +
    (text ? '<p>' + text + '</p>' : '') + (actions ? '<div class="row center">' + actions + '</div>' : '') + '</div>';
};
UI.statTile = function (icon, tone, value, label) {
  return '<div class="card stat"><div class="si ' + (tone || '') + '">' + ic(icon) + '</div><div><b>' + value + '</b><span>' + label + '</span></div></div>';
};
UI.ring = function (pct, size, color, label, stroke) {
  size = size || 120; stroke = stroke || 10;
  var r = 50 - stroke / 2 - 1, c = 2 * Math.PI * r;
  var col = color || (pct >= 80 ? 'var(--good)' : pct >= 50 ? 'var(--warn)' : 'var(--bad)');
  return '<div class="ringwrap" style="width:' + size + 'px;height:' + size + 'px"><svg width="' + size + '" height="' + size + '" viewBox="0 0 100 100">' +
    '<circle cx="50" cy="50" r="' + r + '" fill="none" style="stroke:var(--surface-3)" stroke-width="' + stroke + '"/>' +
    '<circle cx="50" cy="50" r="' + r + '" fill="none" style="stroke:' + col + ';transition:stroke-dashoffset .8s ease" stroke-width="' + stroke + '" stroke-linecap="round"' +
    ' stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + (c * (1 - Math.max(0, Math.min(100, pct)) / 100)).toFixed(1) + '"/></svg>' +
    '<div class="rv" style="font-size:' + Math.round(size * 0.22) + 'px">' + (label != null ? label : pct + '%') + '</div></div>';
};
UI.miniStats = function (list) {
  return '<div class="mini-stats">' + list.map(function (s) { return '<div><b>' + s[0] + '</b><span>' + s[1] + '</span></div>'; }).join('') + '</div>';
};
UI.result = function (visual, heading, text, stats, buttons) {
  return '<div class="card result">' + visual + '<h2>' + heading + '</h2>' + (text ? '<p class="muted">' + text + '</p>' : '') +
    (stats ? UI.miniStats(stats) : '') + '<div class="row center" style="margin-top:24px">' + buttons + '</div></div>';
};
UI.crumb = function (href, label) { return '<a class="crumb" href="' + href + '">' + ic('back', 'sm') + esc(label) + '</a>'; };
UI.studyBar = function (pool, title, right) {
  var back = pool && pool.id ? (/^(__|level-|mix:)/.test(pool.id) ? (pool.id === '__due' ? '#/review' : '#/practice') : '#/deck/' + enc(pool.id)) : '#/';
  return '<div class="studybar"><div><a class="btn ghost sm" href="' + back + '" title="Thoát (Esc)">' + ic('x', 'sm') + '<span>Thoát</span></a></div>' +
    '<div class="title"><span>' + title + '</span><small>' + esc(pool ? pool.title : '') + '</small></div>' +
    '<div class="right">' + (right || '') + '</div></div>';
};
UI.umlautBar = function (inputId, compact) {
  return '<div class="umlauts">' + ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'].map(function (k) {
    return '<button type="button" tabindex="-1" data-ins="' + k + '" data-for="' + inputId + '">' + k + '</button>';
  }).join('') + (compact ? '' : '<span class="muted small" style="margin-left:4px">hoặc gõ ae, oe, ue, ss</span>') + '</div>';
};
UI.wireUmlauts = function (root) {
  (root || document).querySelectorAll('[data-ins]').forEach(function (b) {
    b.onmousedown = function (e) { e.preventDefault(); };   // không làm mất focus ô nhập
    b.onclick = function () {
      var inp = document.getElementById(b.getAttribute('data-for'));
      if (!inp || inp.readOnly || inp.disabled) return;
      var len = inp.value.length;
      var s = typeof inp.selectionStart === 'number' ? inp.selectionStart : len;
      var e = typeof inp.selectionEnd === 'number' ? inp.selectionEnd : s;
      inp.value = inp.value.slice(0, s) + b.getAttribute('data-ins') + inp.value.slice(e);
      inp.focus(); inp.selectionStart = inp.selectionEnd = s + 1;
      inp.dispatchEvent(new Event('input'));
    };
  });
};
UI.exampleHtml = function (card, cls) {
  if (!card.ex) return '';
  return '<span class="' + (cls || 'exp') + '">„' + esc(card.ex) + '“' + (card.exVi ? ' — ' + esc(card.exVi) : '') + '</span>';
};
UI.say = function (text) { DD.tts.speak(text); };

/* ----------------------------------------------------------------- toast */
DD.toast = UI.toast = function (msg) {
  var t = document.getElementById('toast'); if (!t) return;
  t.textContent = msg; t.classList.add('show');
  clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove('show'); }, 2400);
};
UI.confetti = function () {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var box = document.createElement('div'); box.className = 'confetti';
  var cols = ['var(--accent)', 'var(--marker)', 'var(--good)', 'var(--bad)', 'var(--lv-b1)', 'var(--lv-a1)'];
  for (var i = 0; i < 70; i++) {
    var p = document.createElement('i');
    p.style.left = Math.random() * 100 + 'vw';
    p.style.background = cols[i % cols.length];
    p.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px');
    p.style.setProperty('--rot', (Math.random() * 720 - 360) + 'deg');
    p.style.animationDelay = Math.random() * 0.35 + 's';
    box.appendChild(p);
  }
  document.body.appendChild(box);
  setTimeout(function () { box.remove(); }, 2300);
};

/* ----------------------------------------------------------- overlay */
var overlay = null;
UI.closeOverlay = function () {
  if (!overlay) return;
  var o = overlay; overlay = null;
  o.classList.remove('show');
  setTimeout(function () { o.remove(); }, 160);
  if (o._onclose) o._onclose();
};
UI.openOverlay = function (inner, onclose) {
  UI.closeOverlay();
  var o = document.createElement('div');
  o.className = 'overlay'; o.innerHTML = inner; o._onclose = onclose;
  o.addEventListener('mousedown', function (e) { if (e.target === o) UI.closeOverlay(); });
  document.body.appendChild(o);
  requestAnimationFrame(function () { o.classList.add('show'); });
  overlay = o;
  return o;
};
UI.overlayOpen = function () { return !!overlay; };

/* Hộp thoại chi tiết một từ */
UI.wordModal = function (id) {
  var ix = DD.cardIndex[id]; if (!ix) return;
  var c = ix.card, p = DD.prog(id), st = DD.status(id);
  var decks = ix.decks.map(function (d) { return DD.deckById[d]; }).filter(Boolean);
  var stTxt = st === 'new' ? '<span class="badge">Chưa học</span>' : st === 'done' ? '<span class="badge done">Đã thuộc</span>' : '<span class="badge learn">Đang học · hộp ' + p.box + '/7</span>';
  var due = p.last ? (DD.isDue(id) ? 'Đến hạn ôn' : 'Ôn lại ' + new Date(p.due).toLocaleDateString('vi-VN')) : '';
  var o = UI.openOverlay('<div class="modal" role="dialog" aria-modal="true"><div class="mhead"><div class="grow">' +
    '<div class="wd-de' + (S.settings.genderColors ? '' : ' nocolor') + '">' + UI.word(c) + '</div><div class="wd-vi">' + esc(c.vi) + '</div></div>' +
    '<button class="iconbtn" data-say title="Nghe">' + ic('volume') + '</button>' +
    '<button class="iconbtn' + (p.star ? ' on' : '') + '" data-star title="Gắn sao">' + ic('star') + '</button>' +
    '<button class="iconbtn" data-close title="Đóng">' + ic('x') + '</button></div><div class="mbody">' +
    '<div class="row" style="gap:6px">' + stTxt + (due ? '<span class="badge">' + due + '</span>' : '') + (p.ok || p.no ? '<span class="badge">' + (p.ok || 0) + ' đúng · ' + (p.no || 0) + ' sai</span>' : '') + '</div>' +
    '<dl class="kv">' +
    (UI.grammarLine(c) ? '<dt>' + (c.type === 'noun' ? 'Số nhiều' : 'Dạng động từ') + '</dt><dd>' + esc(c.type === 'noun' ? UI.pluralText(c).replace(/^Số nhiều: /, '') : c.formsText) + '</dd>' : '') +
    (c.ex ? '<dt>Ví dụ</dt><dd>„' + esc(c.ex) + '“' + (c.exVi ? '<br><span class="muted">' + esc(c.exVi) + '</span>' : '') + '</dd>' : '') +
    '<dt>Có trong</dt><dd>' + decks.map(function (d) { return '<a href="#/deck/' + enc(d.id) + '" data-close>' + esc(DD.poolLabel(d)) + (d.kind === 'lesson' ? '' : ': ' + esc(d.title)) + '</a>'; }).join('<br>') + '</dd>' +
    '</dl></div></div>');
  o.querySelector('[data-say]').onclick = function () { DD.tts.speak(c.de, { force: true }); };
  o.querySelector('[data-star]').onclick = function () { var on = DD.toggleStar(id); this.classList.toggle('on', !!on); };
  o.querySelectorAll('[data-close]').forEach(function (b) { b.addEventListener('click', function () { UI.closeOverlay(); }); });
  if (S.settings.autoplay) DD.tts.speak(c.de);
};

/* Hộp thoại xác nhận (thay cho confirm() để không chặn trình duyệt) */
UI.confirm = function (title, text, okLabel, onOk, danger) {
  var o = UI.openOverlay('<div class="modal" role="alertdialog" aria-modal="true" style="max-width:440px"><div class="mbody" style="padding-top:22px">' +
    '<h3 style="font-size:18px">' + title + '</h3><p class="muted" style="margin-top:6px">' + text + '</p>' +
    '<div class="row" style="justify-content:flex-end;margin-top:20px"><button class="btn ghost" data-no>Hủy</button>' +
    '<button class="btn ' + (danger ? 'bad' : 'primary') + '" data-ok>' + okLabel + '</button></div></div></div>');
  o.querySelector('[data-no]').onclick = UI.closeOverlay;
  o.querySelector('[data-ok]').onclick = function () { UI.closeOverlay(); onOk(); };
  o.querySelector('[data-ok]').focus();
};

/* ---------------------------------------------------- bảng lệnh tìm kiếm */
var PAGES = [
  ['Hôm nay', '#/', 'home'], ['Lộ trình Menschen A1', '#/course/A1', 'map'], ['Lộ trình Menschen A2', '#/course/A2', 'map'],
  ['Lộ trình Menschen B1', '#/course/B1', 'map'], ['Lộ trình Sicher! B2', '#/course/B2', 'map'], ['Ôn tập', '#/review', 'repeat'], ['Luyện tập', '#/practice', 'dumbbell'],
  ['Luyện der / die / das', '#/artikel', 'tag'], ['Luyện động từ bất quy tắc', '#/verbs', 'verb'], ['Quiz', '#/quiz', 'quiz'],
  ['Ngữ pháp', '#/grammar', 'book'], ['Luyện ngữ pháp', '#/gpractice', 'sparkle'], ['Bài kiểm tra cuối chặng A1 · A2 · B1 · B2', '#/exam', 'test'], ['Từ điển', '#/words', 'list'], ['Tiến độ', '#/stats', 'chart'], ['Cài đặt', '#/settings', 'settings'],
  ['Tạo bộ từ mới', '#/new', 'plus'], ['Nhập danh sách từ', '#/import', 'upload']
];
UI.palette = function (initial) {
  var o = UI.openOverlay('<div class="palette" role="dialog" aria-modal="true" aria-label="Tìm kiếm"><div class="pin">' + ic('search') +
    '<input id="pq" placeholder="Tìm từ (Đức/Việt), Lektion, ngữ pháp, trang…" autocomplete="off" spellcheck="false"><kbd>Esc</kbd></div>' +
    '<div class="pres" id="pres"></div><div class="pfoot"><span><kbd>↑</kbd> <kbd>↓</kbd> chọn</span><span><kbd>Enter</kbd> mở</span><span>Gõ không dấu cũng tìm được</span></div></div>');
  var inp = o.querySelector('#pq'), res = o.querySelector('#pres'), items = [], sel = 0;
  function render() {
    var q = U.plain(inp.value), h = '';
    items = [];
    function group(title, list) {
      if (!list.length) return;
      h += '<div class="pgroup">' + title + '</div>';
      list.forEach(function (it) { items.push(it); h += '<div class="pitem" data-i="' + (items.length - 1) + '">' + it.html + '</div>'; });
    }
    if (!q) {
      group('Đi tới', PAGES.slice(0, 8).map(function (p) { return { href: p[1], html: '<div class="si grey" style="width:34px;height:34px">' + ic(p[2], 'sm') + '</div><div class="grow"><b>' + p[0] + '</b></div>' }; }));
    } else {
      var words = [], seen = {};
      DD.allCards().forEach(function (c) {
        if (words.length >= 40 || seen[c.id]) return;
        var de = U.plain(c.de), vi = U.plain(c.vi), bare = c.bare ? U.plain(c.bare) : de;
        var wordStart = (' ' + de + ' ' + vi).indexOf(' ' + q) > -1;
        var score = (bare === q || de === q || vi === q) ? 4 : (bare.indexOf(q) === 0 || de.indexOf(q) === 0 || vi.indexOf(q) === 0) ? 3 : wordStart ? 2 : (de.indexOf(q) > -1 || vi.indexOf(q) > -1) ? 1 : 0;
        if (score) { seen[c.id] = 1; words.push({ c: c, s: score }); }
      });
      words.sort(function (a, b) { return b.s - a.s || a.c.de.length - b.c.de.length; });
      var lessons = DD.decks.filter(function (d) { return U.plain(d.title + ' ' + d.topic + ' ' + DD.poolLabel(d) + ' ' + (d.kind === 'lesson' ? d.level + ' l' + d.n + ' lektion ' + d.n : '')).indexOf(q) > -1; }).slice(0, 6);
      var gram = DD.grammar.filter(function (g) { return U.plain(g.title + ' ' + g.summary + ' ' + g.id).indexOf(q) > -1; }).slice(0, 5);
      var pages = PAGES.filter(function (p) { return U.plain(p[0]).indexOf(q) > -1; }).slice(0, 4);
      group('Từ vựng', words.slice(0, 12).map(function (w) {
        var c = w.c, lv = DD.levelOfCard(c.id);
        return { word: c.id, html: '<div class="grow"><b class="' + (S.settings.genderColors ? '' : 'nocolor') + '">' + UI.word(c) + '</b><small>' + esc(c.vi) + '</small></div>' + (lv ? UI.lvTag(lv) : '') };
      }));
      group('Bài học', lessons.map(function (d) {
        return { href: '#/deck/' + enc(d.id), html: '<div class="si grey" style="width:34px;height:34px">' + ic('layers', 'sm') + '</div><div class="grow"><b>' + esc(d.title) + '</b><small>' + esc(DD.poolLabel(d)) + (d.topic ? ' · ' + esc(d.topic) : '') + '</small></div>' };
      }));
      group('Ngữ pháp', gram.map(function (g) {
        return { href: '#/grammar/' + enc(g.id), html: '<div class="si" style="width:34px;height:34px">' + ic('book', 'sm') + '</div><div class="grow"><b>' + esc(g.title) + '</b><small>' + esc(g.summary) + '</small></div>' + UI.lvTag(g.level) };
      }));
      group('Trang', pages.map(function (p) { return { href: p[1], html: '<div class="si grey" style="width:34px;height:34px">' + ic(p[2], 'sm') + '</div><div class="grow"><b>' + p[0] + '</b></div>' }; }));
      if (!items.length) h = '<div class="empty small" style="padding:30px">Không tìm thấy “' + esc(inp.value) + '”.</div>';
      else if (words.length > 12) { items.push({ href: '#/words?q=' + enc(inp.value) }); h += '<div class="pitem" data-i="' + (items.length - 1) + '"><div class="grow"><b>Xem tất cả ' + words.length + (words.length >= 40 ? '+' : '') + ' từ trong Từ điển</b></div>' + ic('right', 'sm') + '</div>'; }
    }
    res.innerHTML = h; sel = 0; mark();
  }
  function mark() {
    res.querySelectorAll('.pitem').forEach(function (el, i) { el.classList.toggle('on', i === sel); if (i === sel && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' }); });
  }
  function open(i) {
    var it = items[i]; if (!it) return;
    UI.closeOverlay();
    if (it.word) setTimeout(function () { UI.wordModal(it.word); }, 170);
    else location.hash = it.href;
  }
  inp.oninput = render;
  inp.onkeydown = function (e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(items.length - 1, sel + 1); mark(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(0, sel - 1); mark(); }
    else if (e.key === 'Enter') { e.preventDefault(); open(sel); }
  };
  res.onclick = function (e) { var el = e.target.closest('.pitem'); if (el) open(+el.getAttribute('data-i')); };
  res.onmousemove = function (e) { var el = e.target.closest('.pitem'); if (el) { var i = +el.getAttribute('data-i'); if (i !== sel) { sel = i; mark(); } } };
  if (initial) inp.value = initial;
  render();
  setTimeout(function () { inp.focus(); }, 30);
};

/* ------------------------------------------------------------ điều hướng */
DD.session = null;   // phiên học đang chạy (phím tắt, dọn dẹp timer)
UI.view = null;
UI.go = function (hash) { if (location.hash === hash) UI.route(); else location.hash = hash; };
UI.parseHash = function () {
  var h = (location.hash || '#/').replace(/^#\/?/, '');
  var q = '', qi = h.indexOf('?');
  if (qi > -1) { q = h.slice(qi + 1); h = h.slice(0, qi); }
  var parts = h.split('/').filter(Boolean).map(function (x) { try { return decodeURIComponent(x); } catch (e) { return x; } });
  var params = {};
  q.split('&').forEach(function (kv) { if (!kv) return; var p = kv.split('='); try { params[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || ''); } catch (e) {} });
  return { name: parts[0] || 'home', arg: parts[1] || null, arg2: parts[2] || null, params: params };
};
UI.route = function () {
  if (DD.session && DD.session.cleanup) { try { DD.session.cleanup(); } catch (e) {} }
  DD.session = null;
  UI.closeOverlay();
  if (DD.tts.ok) { try { speechSynthesis.cancel(); } catch (e) {} }
  var r = UI.parseHash();
  var fn = DD.views[r.name] || DD.views.home;
  var view = UI.view;
  window.scrollTo(0, 0);
  try { fn(r.arg, r.params, r.arg2); }
  catch (err) {
    view.innerHTML = '<div class="page">' + UI.empty('x', 'Có lỗi khi mở trang', esc(err && err.message), '<a class="btn primary" href="#/">Về trang chủ</a>') + '</div>';
    if (window.console) console.error(err);
  }
  view.classList.remove('enter'); void view.offsetWidth; view.classList.add('enter');
  UI.renderNav(r.name, r.arg);
  UI.trackHistory(r);
  var t = view.querySelector('h1');
  document.title = (t && r.name !== 'home' ? t.textContent + ' · ' : '') + 'DeutschDeck';
};

/* ------------------------------------------------------- nút Quay lại
   Mỗi mục trong lịch sử trình duyệt được đánh số (history.state.ddIndex).
   Nếu đã đi qua trang khác trong ứng dụng → quay lại đúng trang trước đó;
   nếu mở thẳng từ đường link → về trang "cha" hợp lý (bài học, lộ trình…). */
UI.navIndex = 0;
UI.trackHistory = function (r) {
  var st = history.state;
  if (st && typeof st.ddIndex === 'number') UI.navIndex = st.ddIndex;
  else {
    UI.navIndex = UI.booted ? UI.navIndex + 1 : 0;
    try { history.replaceState({ ddIndex: UI.navIndex }, ''); } catch (e) {}
  }
  UI.booted = true;
  var b = document.getElementById('backBtn');
  if (b) b.classList.toggle('hide', r.name === 'home' && UI.navIndex === 0);
};
UI.parentHash = function (r) {
  r = r || UI.parseHash();
  var id = r.arg, d = id ? DD.deckById[id] : null;
  function deckParent(deck) {
    if (!deck) return '#/';
    return deck.kind === 'lesson' ? '#/course/' + deck.level : deck.kind === 'extra' ? '#/course/extra' : '#/course/mine';
  }
  function poolHome(x) { return x === '__due' ? '#/review' : d ? '#/deck/' + enc(x) : '#/practice'; }
  switch (r.name) {
    case 'home': return null;
    case 'deck': return d ? deckParent(d) : id === '__due' ? '#/review' : '#/practice';
    case 'flash': case 'learn': case 'write': case 'listen': case 'match': case 'test':
    case 'quiz': case 'artikel': case 'verbs': return id ? poolHome(id) : '#/practice';
    case 'grammar': return id ? '#/grammar' : '#/';
    case 'gpractice': return id && DD.grammarById[id] ? '#/grammar/' + enc(id) : '#/grammar';
    case 'exam': return !id ? '#/' : r.arg2 === 'run' ? '#/exam/' + enc(id) : '#/exam';
    case 'edit': return id ? '#/deck/' + enc(id) : '#/course/mine';
    case 'new': case 'import': return '#/course/mine';
    default: return '#/';
  }
};
UI.goBack = function () {
  if (UI.navIndex > 0) { history.back(); return; }
  location.hash = UI.parentHash() || '#/';
};

/* ------------------------------------------------------------ thanh bên */
UI.renderNav = function (name, arg) {
  var due = DD.getPool('__due').cards.length;
  var lastCourse = S.lastLevel || 'A1';
  var active = name;
  if (['flash', 'learn', 'write', 'listen', 'match', 'test', 'deck'].indexOf(name) > -1) {
    var d = DD.deckById[arg];
    active = arg === '__due' ? 'review' : d && d.kind === 'lesson' ? 'course' : (arg && /^(__|level-|mix:)/.test(arg)) ? 'practice' : 'course';
  }
  if (['quiz', 'artikel', 'verbs'].indexOf(name) > -1) active = 'practice';
  if (name === 'gpractice') active = 'grammar';
  if (['new', 'edit', 'import'].indexOf(name) > -1) active = 'course';
  function item(key, icon, label, short, href, extra, count) {
    return '<a class="navlink' + (active === key ? ' on' : '') + (extra ? ' extra' : '') + '" href="' + href + '">' + ic(icon) +
      '<span class="lbl">' + label + '</span><span class="lbl-s">' + short + '</span>' + (count ? '<span class="count' + (key === 'review' ? ' hot' : '') + '">' + count + '</span>' : '') + '</a>';
  }
  var h = item('home', 'home', 'Hôm nay', 'Hôm nay', '#/')
    + item('course', 'map', 'Lộ trình học', 'Lộ trình', '#/course/' + lastCourse)
    + item('review', 'repeat', 'Ôn tập', 'Ôn tập', '#/review', false, due > 999 ? '999+' : due)
    + item('practice', 'dumbbell', 'Luyện tập', 'Luyện', '#/practice')
    + item('grammar', 'book', 'Ngữ pháp', 'Ngữ pháp', '#/grammar')
    + item('exam', 'test', 'Bài kiểm tra', 'Kiểm tra', '#/exam')
    + item('words', 'list', 'Từ điển', 'Từ điển', '#/words', true)
    + item('stats', 'chart', 'Tiến độ', 'Tiến độ', '#/stats', true);
  var custom = DD.decksOfKind('custom');
  h += '<div class="sidehead"><span>Bộ của tôi</span><a href="#/new">+ Tạo</a></div>';
  if (custom.length) custom.slice(0, 8).forEach(function (d) {
    h += '<a class="navlink extra' + (arg === d.id ? ' on' : '') + '" href="#/deck/' + enc(d.id) + '"><span class="dot" style="background:var(--lv-me)"></span><span class="lbl">' + esc(d.title) + '</span></a>';
  });
  else h += '<a class="navlink extra" href="#/import"><span class="dot" style="background:var(--surface-3)"></span><span class="lbl muted">Nhập danh sách từ…</span></a>';
  h += '<div class="goalcard" id="goalcard"></div>';
  document.getElementById('nav').innerHTML = h;
  UI.paintGoal();
};
UI.paintGoal = function () {
  var el = document.getElementById('goalcard'); if (!el) return;
  var st = DD.streak(), today = DD.todayCount(), goal = S.settings.goal || 30;
  var pct = Math.min(100, Math.round(today / goal * 100));
  el.innerHTML = '<div class="row nowrap" style="gap:12px">' + UI.ring(pct, 46, today >= goal ? 'var(--good)' : 'var(--warn)', ic('flame', 'sm'), 12) +
    '<div class="grow"><b style="font-size:15px">' + st + ' ngày liên tiếp</b><div class="muted small">' +
    (today >= goal ? 'Đã đạt mục tiêu hôm nay ✓' : 'Hôm nay ' + today + ' / ' + goal + ' lượt') + '</div></div></div>';
};
DD.onProgress = function () {
  UI.paintGoal();
  var c = document.querySelector('.navlink[href="#/review"] .count');
  var due = DD.getPool('__due').cards.length;
  if (c && due) c.textContent = due > 999 ? '999+' : due; else if (c) c.remove(); else if (due) UI.renderNav(UI.parseHash().name, UI.parseHash().arg);
};

/* ------------------------------------------------------------ chủ đề màu */
var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
UI.isDark = function () { return S.settings.theme === 'dark' || (S.settings.theme === 'auto' && !!(mq && mq.matches)); };
UI.applyTheme = function () {
  document.documentElement.setAttribute('data-theme', UI.isDark() ? 'dark' : 'light');
  var tc = document.querySelector('meta[name="theme-color"]'); if (tc) tc.setAttribute('content', UI.isDark() ? '#131a2d' : '#ffffff');
  var b = document.getElementById('themeBtn'); if (b) b.innerHTML = ic(UI.isDark() ? 'sun' : 'moon');
  document.body.classList.toggle('nocolor', !S.settings.genderColors);
};
if (mq && mq.addEventListener) mq.addEventListener('change', UI.applyTheme);

/* -------------------------------------------------------------- phím tắt */
UI.initKeys = function () {
  document.addEventListener('keydown', function (e) {
    var t = e.target && e.target.tagName;
    if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) { e.preventDefault(); UI.palette(); return; }
    if (UI.overlayOpen()) { if (e.key === 'Escape') { e.preventDefault(); UI.closeOverlay(); } return; }
    if (t === 'INPUT' || t === 'TEXTAREA' || t === 'SELECT') {
      if (e.key === 'Escape') e.target.blur();
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === '/') { e.preventDefault(); UI.palette(); return; }
    var s = DD.session;
    if (t === 'BUTTON' || t === 'A') {
      // Space trên nút vừa bấm: để phiên học xử lý (vd. lật thẻ) thay vì bấm lại nút
      if (e.key === ' ' && s && s.captureSpace) { e.preventDefault(); e.target.blur(); s.onKey(e); return; }
      if (e.key === ' ' || e.key === 'Enter') return;
    }
    if (e.key === 'Escape' && s && s.exitHref) { location.hash = s.exitHref; return; }
    if (s && s.onKey) s.onKey(e);
  });
};

})();
