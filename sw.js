/* سوبر ماركت بالصوت — service worker
   الهدف: اللعبة تفضل شغالة أوفلاين، والتحديث يوصل من غير ما حد ينزّل حاجة.
   استراتيجية: cache-first لكل الملفات المحلية، وشبكة للـversion.json بس. */

var VERSION = "1.0.0";
var CACHE = "mahal-v" + VERSION;
var SHELL = [
  "./",
  "index.html",
  "app.js",
  "manifest.js",
  "version.json"
];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      // لو ملف مش موجود ما نفشلش التثبيت كله
      return Promise.all(SHELL.map(function (u) {
        return c.add(new Request(u, { cache: "reload" })).catch(function () {});
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k !== CACHE) return caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("message", function (e) {
  if (e.data === "skipWaiting") self.skipWaiting();
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);

  // نفس الأصل بس
  if (url.origin !== self.location.origin) return;

  // version.json: شبكة أولاً، ولو فشلت ما نكسرش حاجة
  if (url.pathname.indexOf("version.json") >= 0) {
    e.respondWith(
      fetch(req, { cache: "no-store" }).then(function (r) {
        return r;
      }).catch(function () {
        return caches.match(req).then(function (m) {
          return m || new Response('{"version":"' + VERSION + '"}',
            { headers: { "Content-Type": "application/json" } });
        });
      })
    );
    return;
  }

  // الباقي: كاش أولاً، وبعدين شبكة، وبنحفظ اللي بنجيبه
  e.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res && res.status === 200 && res.type === "basic") {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); }).catch(function () {});
        }
        return res;
      }).catch(function () {
        // أوفلاين وملف مش متخزّن
        return caches.match("index.html");
      });
    })
  );
});
