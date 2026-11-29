/* =========================================================================
   DeutschDeck – main.js · khởi động ứng dụng
   ========================================================================= */
(function () {
'use strict';
var DD = window.DD, UI = DD.ui, S = DD.S;

UI.view = document.getElementById('view');
UI.view.innerHTML = '';

if (!DD.rawLessons.length && !(window.GermanData.decks || []).length) {
  UI.view.innerHTML = '<div class="page">' + UI.empty('file', 'Chưa nạp được dữ liệu',
    'Hãy chắc chắn thư mục <code>data/</code> nằm cạnh file <code>index.html</code> và chứa các file <code>menschen-a1.js</code>, <code>menschen-a2.js</code>, <code>menschen-b1.js</code>, <code>grammar-*.js</code>.', '') + '</div>';
  return;
}

var migrated = 0;
if (DD.needsMigration) { try { migrated = DD.migrate(); } catch (e) { if (window.console) console.error(e); } }
DD.build();

UI.applyTheme();
document.getElementById('themeBtn').onclick = function () {
  S.settings.theme = UI.isDark() ? 'light' : 'dark'; DD.save(); UI.applyTheme();
  if (UI.parseHash().name === 'settings') UI.route();
};
document.getElementById('searchBtn').onclick = function () { UI.palette(); };
document.getElementById('backBtn').onclick = function () { UI.goBack(); };
UI.initKeys();
window.addEventListener('hashchange', UI.route);
UI.route();

if (migrated) setTimeout(function () { UI.toast('Đã chuyển ' + migrated + ' thẻ đã học từ phiên bản cũ sang lộ trình mới.'); }, 600);
/* nhắc sao lưu nếu đã học nhiều mà lâu chưa sao lưu */
var learned = Object.keys(S.cards).length;
if (learned > 150 && (!S.lastBackup || Date.now() - S.lastBackup > 30 * 86400000) && !sessionStorage.getItem('dd-bk')) {
  try { sessionStorage.setItem('dd-bk', '1'); } catch (e) {}
  setTimeout(function () { UI.toast('Mẹo: vào Tiến độ → “Tải bản sao lưu” để không mất dữ liệu học.'); }, 2500);
}
})();
