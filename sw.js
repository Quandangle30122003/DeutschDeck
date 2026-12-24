/* =========================================================================
   DeutschDeck – sw.js · service worker cho bản cài trên điện thoại (PWA)

   • Lần đầu mở: tự đọc index.html, lấy danh sách mọi file JS/CSS/dữ liệu
     và lưu sẵn vào bộ nhớ đệm → các lần sau chạy được khi không có mạng.
   • Khi có mạng: luôn lấy bản mới nhất từ máy chủ (nên sửa code xong,
     đẩy lên GitHub là người dùng nhận bản mới, không cần đổi số phiên bản).
   • Mạng chậm quá 4 giây hoặc mất mạng: dùng bản đã lưu.
   • Service worker KHÔNG đụng tới tiến độ học (nằm trong localStorage).
   ========================================================================= */
'use strict';
var CACHE = 'deutschdeck-app-v2';
var TIMEOUT = 4000;
var BASE_FILES = ['./', './index.html', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-192.png',
  './icons/maskable-512.png', './icons/apple-touch-icon.png', './icons/favicon-32.png'];

/* lấy các file cục bộ được nhúng trong index.html (script src, link href) */
function filesFromIndex(html) {
  var out = [], re = /(?:src|href)\s*=\s*"([^"#?]+)"/g, m;
  while ((m = re.exec(html))) {
    var u = m[1];
    if (/^(?:[a-z]+:|\/\/|data:)/i.test(u)) continue;      // bỏ link ngoài, data:
    if (!/\.(?:js|css|png|svg|webmanifest|json)$/i.test(u)) continue;
    out.push('./' + u.replace(/^\.\//, ''));
  }
  return out;
}

self.addEventListener('install', function (event) {
  event.waitUntil((async function () {
    var cache = await caches.open(CACHE);
    var files = BASE_FILES.slice();
    try {
      var res = await fetch('./index.html', { cache: 'no-cache' });
      files = files.concat(filesFromIndex(await res.clone().text()));
      /* phông chữ được khai báo trong css/app.css (url(../fonts/…)) */
      var css = await (await fetch('./css/app.css', { cache: 'no-cache' })).text();
      var re = /url\((?:["']?)\.\.\/(fonts\/[^)"']+)/g, m;
      while ((m = re.exec(css))) files.push('./' + m[1]);
    } catch (e) { /* mất mạng lúc cài: vẫn lưu được phần còn lại khi dùng */ }
    files = files.filter(function (f, i) { return files.indexOf(f) === i; });
    await Promise.all(files.map(function (f) {
      return fetch(f, { cache: 'no-cache' }).then(function (r) { if (r.ok) return cache.put(f, r); }).catch(function () {});
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', function (event) {
  event.waitUntil((async function () {
    var keys = await caches.keys();
    await Promise.all(keys.filter(function (k) { return k.indexOf('deutschdeck-') === 0 && k !== CACHE; })
      .map(function (k) { return caches.delete(k); }));
    await self.clients.claim();
  })());
});

/* mạng trước, quá TIMEOUT hoặc lỗi thì dùng bộ nhớ đệm */
self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  var isPage = req.mode === 'navigate';
  var key = isPage ? './index.html' : req;

  event.respondWith((async function () {
    var cache = await caches.open(CACHE);
    var fromNet = fetch(req, { cache: 'no-cache' }).then(function (res) {
      if (res && res.ok && res.type === 'basic') cache.put(key, res.clone());
      return res;
    });
    var timer = new Promise(function (resolve) { setTimeout(resolve, TIMEOUT); });
    try {
      var res = await Promise.race([fromNet, timer]);
      if (res) return res;
    } catch (e) { /* mất mạng */ }
    var cached = await cache.match(key, { ignoreSearch: true });
    if (cached) { fromNet.catch(function () {}); return cached; }
    return fromNet;   // chưa có bản lưu: chờ mạng (hoặc báo lỗi)
  })());
});
