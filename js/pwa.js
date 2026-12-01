/* =========================================================================
   DeutschDeck – pwa.js · cài như app trên điện thoại + bảo vệ dữ liệu
   - Đăng ký service worker (chỉ khi chạy qua http/https, không phải file://)
   - Nút "Cài ứng dụng" (Chrome/Edge/Android) và hướng dẫn cho iPhone/iPad
   - Xin trình duyệt giữ dữ liệu lâu dài, nhắc sao lưu định kỳ
   ========================================================================= */
(function () {
'use strict';
var DD = window.DD, S = DD.S;
var P = DD.pwa = {};
var DAY = 86400000;

P.web = /^https?:$/.test(location.protocol);
P.ios = /iphone|ipad|ipod/i.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
P.standalone = function () {
  return (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
};
P.prompt = null;              // sự kiện beforeinstallprompt giữ lại để bấm nút "Cài"
P.persisted = null;           // true / false / null (không rõ)

function rerenderIf(name) {
  if (DD.ui && DD.ui.parseHash && DD.ui.parseHash().name === name) DD.ui.route();
}

/* ---- service worker ---- */
if (P.web && 'serviceWorker' in navigator) {
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('sw.js').catch(function (e) { if (window.console) console.warn('SW:', e); });
  });
}

/* ---- cài đặt ---- */
window.addEventListener('beforeinstallprompt', function (e) {
  e.preventDefault(); P.prompt = e; rerenderIf('settings');
});
window.addEventListener('appinstalled', function () {
  P.prompt = null; P.askPersist();
  if (DD.ui) DD.ui.toast('Đã cài DeutschDeck. Bạn có thể mở app từ màn hình chính.');
  rerenderIf('settings');
});
P.install = function () {
  if (!P.prompt) return;
  P.prompt.prompt();
  P.prompt.userChoice.then(function () { P.prompt = null; rerenderIf('settings'); });
};
/* trạng thái để trang Cài đặt hiển thị: 'installed' | 'can' | 'ios' | 'manual' | 'local' */
P.installState = function () {
  if (P.standalone()) return 'installed';
  if (!P.web) return 'local';
  if (P.prompt) return 'can';
  if (P.ios) return 'ios';
  return 'manual';
};

/* ---- giữ dữ liệu lâu dài ---- */
P.checkPersist = function () {
  if (!navigator.storage || !navigator.storage.persisted) return Promise.resolve(null);
  return navigator.storage.persisted().then(function (v) { P.persisted = v; return v; }, function () { return null; });
};
P.askPersist = function () {
  if (!navigator.storage || !navigator.storage.persist) return Promise.resolve(null);
  return navigator.storage.persist().then(function (v) { P.persisted = v; return v; }, function () { return null; });
};
if (P.web) {
  P.checkPersist().then(function (v) {
    /* app đã cài: trình duyệt thường đồng ý ngay mà không hỏi người dùng */
    if (v === false && P.standalone()) P.askPersist();
  });
}

/* ---- nhắc sao lưu ---- */
P.progressCount = function () {
  return Object.keys(S.cards || {}).length + Object.keys(S.gq || {}).length;
};
function firstStudyDay() {
  var days = Object.keys(S.days || {}).sort();
  if (!days.length) return null;
  var t = Date.parse(days[0]);
  return isNaN(t) ? null : t;
}
/* trả về số ngày chưa sao lưu nếu cần nhắc, ngược lại 0 */
P.backupDue = function () {
  if (P.progressCount() < 20) return 0;
  var now = Date.now();
  if (S.bkSnooze && now < S.bkSnooze) return 0;
  var since = S.lastBackup || firstStudyDay();
  if (!since) return 0;
  var d = Math.floor((now - since) / DAY);
  return d >= 7 ? d : 0;
};
P.snoozeBackup = function () { S.bkSnooze = Date.now() + 3 * DAY; DD.save(); };
})();
