/* سوبر ماركت بالصوت — service worker
   الهدف: اللعبة تفضل شغالة أوفلاين، والتحديث يوصل من غير ما حد ينزّل حاجة.
   استراتيجية:
   - الهيكل (index/app/manifest/version/app.webmanifest/sw): شبكة أولاً، والكاش بس لو الشبكة فشلت أو اتأخرت.
   - الصوت والمؤثرات والموسيقى: كاش أولاً (عشان التشغيل يبقى سريع وأوفلاين).
   - version.json: شبكة أولاً من غير كاش على الشبكة. */

var VERSION = "1.31.20";
var CACHE = "mahal-v" + VERSION;
var NET_TIMEOUT = 4000; // لو الشبكة ما ردّتش في 4 ثواني، نرجع للكاش

var SHELL = [
  "./",
  "index.html",
  "app.js",
  "manifest.js",
  "version.js",
  "app.webmanifest",
  "sw.js"
];

var SHELL_NAMES = ["index.html", "app.js", "manifest.js", "version.js", "app.webmanifest", "sw.js"];

function isShell(url) {
  var p = url.pathname;
  if (p.charAt(p.length - 1) === "/") return true; // مجلد = index
  for (var i = 0; i < SHELL_NAMES.length; i++) {
    var n = SHELL_NAMES[i];
    if (p.length >= n.length + 1 && p.slice(-(n.length + 1)) === "/" + n) return true;
  }
  return false;
}

// شبكة أولاً: بنجيب من الشبكة، وبنحدّث الكاش، وبعدين نرجع للكاش لو الشبكة فشلت أو اتأخرت
function networkFirst(req) {
  return new Promise(function (resolve) {
    var settled = false;
    var timer = setTimeout(function () {
      if (settled) return;
      settled = true;
      fromCache(req).then(resolve);
    }, NET_TIMEOUT);

    fetch(req.url, { cache: "no-store", credentials: "same-origin" }).then(function (res) {
      if (res && res.status === 200 && res.type === "basic") {
        var copy = res.clone();
        // لو ده تنقّل لصفحة، بنحدّث كمان مفتاح index.html اللي بنستخدمه وقت الأوفلاين
        var asIndex = req.mode === "navigate" ? res.clone() : null;
        caches.open(CACHE).then(function (c) {
          c.put(req, copy).catch(function () {});
          if (asIndex) c.put(new Request("index.html"), asIndex).catch(function () {});
        }).catch(function () {});
      }
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve(res);
    }).catch(function () {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      fromCache(req).then(resolve);
    });
  });
}

function fromCache(req) {
  return caches.match(req).then(function (hit) {
    if (hit) return hit;
    return caches.match(req.url).then(function (hit2) {
      if (hit2) return hit2;
      return caches.match("index.html").then(function (idx) {
        return idx || new Response("مش متصل بالإنترنت وملف مش متخزّن.",
          { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } });
      });
    });
  });
}

// كاش أولاً: الصوت والمؤثرات
// ملاحظة مهمة: طلبات الميديا بتيجي بـRange فترجع 206، و206 مش ينفع يتخزّن
// (هيبقى جزء من الملف). عشان كده بنجيب الملف كامل من غير Range ونخزّن الـ200.
function cacheFirst(req) {
  return caches.match(req.url).then(function (hit) {
    if (hit) return hit;
    return fetch(req.url, { credentials: "same-origin" }).then(function (res) {
      if (res && res.status === 200 && res.type === "basic") {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req.url, copy); }).catch(function () {});
      }
      return res;
    }).catch(function () {
      return caches.match(req.url).then(function (m) {
        return m || new Response("", { status: 504 });
      });
    });
  });
}

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      // بنجيب الهيكل من الشبكة وقت التثبيت (reload = من غير كاش المتصفح)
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

  // prices.json: شبكة دايماً، ومش بيتخزّن في الكاش أبداً
  if (url.pathname.indexOf("prices.json") >= 0) {
    e.respondWith(
      fetch(req.url, { cache: "no-store" }).catch(function () {
        return new Response("", { status: 504, headers: { "Content-Type": "application/json" } });
      })
    );
    return;
  }

  // version.json: شبكة أولاً، ولو فشلت ما نكسرش حاجة
  if (url.pathname.indexOf("version.json") >= 0) {
    e.respondWith(
      fetch(req.url, { cache: "no-store" }).then(function (r) {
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

  // الهيكل: شبكة أولاً
  if (req.mode === "navigate" || isShell(url)) {
    e.respondWith(networkFirst(req));
    return;
  }

  // الباقي (صوت/مؤثرات/موسيقى): كاش أولاً
  e.respondWith(cacheFirst(req));
});
/* ===================== تنزيل الأصوات كلها =====================
   الصفحة بتبعت {type:"precache"} والـworker بيحمّل كل ملفات النسخة
   اللي في files.json، وبيتخطى اللي متخزّن خلاص، وبيبعت النسبة (1..100)
   على أساس البايتات، وبعدها {type:"precache-done"}.
   نفس الاسم في الصفحة وفي الـworker: قبل كده الصفحة كانت بتقول
   «precache» والـworker بيسمع «prefetch»، فالتنزيل ما اشتغلش ولا مرة. */
self.addEventListener("message", function (e) {
  var d = e.data || {};
  if (d.type !== "precache" && d.type !== "prefetch") return;
  function reply(msg) {
    return self.clients.matchAll({ includeUncontrolled: true, type: "window" }).then(function (cs) {
      cs.forEach(function (c) { try { c.postMessage(msg); } catch (err) {} });
    });
  }
  e.waitUntil((function () {
    return (async function () {
      try {
        var res = await fetch("files.json", { cache: "no-store" });
        var j = await res.json();
        var all = j.files || [];
        var files = all.filter(function (f) {
          var p = f.p || "";
          if (p.indexOf("BUILD-NOTE") >= 0) return false;
          if (p.indexOf("manifest-compact") >= 0) return false;
          if (p === "sw.js") return false;
          return /\.(mp3|js|json|html|webmanifest|png)$/.test(p);
        });
        var c = await caches.open(CACHE);
        var missing = [];
        for (var k = 0; k < files.length; k++) {
          var hit = await c.match(files[k].p);
          if (!hit) missing.push(files[k]);
        }
        var total = missing.reduce(function (a, f) { return a + (f.n || 0); }, 0);
        await reply({ type: "precache-start", count: missing.length, total: total, version: j.version || VERSION });
        if (!missing.length) {
          await reply({ type: "precache-done", pct: 100, skipped: true });
          return;
        }
        var done = 0, last = -1;
        for (var i = 0; i < missing.length; i++) {
          var f = missing[i];
          try {
            var r = await fetch(f.p, { cache: "reload" });
            if (r && r.ok && r.status === 200) {
              var copy = r.clone();
              await c.put(new Request(f.p), copy);
              var buf = await r.arrayBuffer();
              done += buf.byteLength || f.n || 0;
            } else {
              done += f.n || 0;
            }
          } catch (err) {
            done += f.n || 0;
          }
          var pct = total ? Math.floor((done * 100) / total) : 100;
          if (pct !== last) { last = pct; await reply({ type: "precache-progress", pct: pct }); }
        }
        await reply({ type: "precache-done", pct: 100 });
      } catch (err) {
        await reply({ type: "precache-fail", message: String((err && err.message) || err) });
      }
    })();
  })());
});
