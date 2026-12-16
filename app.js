/* سوبر ماركت بالصوت — محرك اللعبة الصوتية. كله أوفلاين. */
(function () {
"use strict";
var MAN = window.MANIFEST || { lines: {}, voices: {} };
var LINES = MAN.lines || {};
var AUDIO_EXT = [".mp3", ".wav", ".ogg", ".m4a"];
/* ============================================================================
   جدول المؤثرات الصوتية — المصدر الوحيد للحقيقة.
   عشان تحطّ باك جديد: حطّ الملفات في مجلد SFX_DIR بنفس الأسماء اللي في f،
   وغيّر g لو محتاج تظبط المستوى. مفيش أي مكان تاني في الكود فيه مسار مؤثر.
   g: مستوى افتراضي من 0 لـ 1، بيتضرب في إعداد «المؤثرات» بتاع اللاعب.
   ============================================================================ */
var SFX_DIR = "sfx/";
var SFX = {
  bell:           { f: "bell.mp3",           g: 1.00, d: "جرس باب المحل" },
  door_flat:      { f: "door_flat.mp3",      g: 0.90, d: "جرس باب الشقة" },
  bag:            { f: "bag.mp3",            g: 0.90, d: "شنطة بلاستيك" },
  drawer:         { f: "drawer.mp3",         g: 0.95, d: "درج الكاشير" },
  coin:           { f: "coin.mp3",           g: 0.85, d: "عملات في الدرج" },
  shutter:        { f: "shutter.mp3",        g: 0.90, d: "باب المحل" },
  key:            { f: "key.mp3",            g: 0.80, d: "مفتاح" },
  steps:          { f: "steps.mp3",          g: 0.70, d: "خطاوي" },
  steps_gravel:   { f: "steps_gravel.mp3",   g: 0.75, d: "خطاوي على الأسفلت" },
  steps_wood:     { f: "steps_wood.mp3",     g: 0.60, d: "خطاوي على خشب" },
  intuition:      { f: "intuition.mp3",      g: 0.55, d: "دقة قلب" },
  tension:        { f: "tension.mp3",        g: 0.30, d: "توتر، خلفية" },
  chime_good:     { f: "chime_good.mp3",     g: 0.80, d: "تأكيد كويس" },
  chime_bad:      { f: "chime_bad.mp3",      g: 0.80, d: "تأكيد وحش" },
  amb_shop:       { f: "amb_shop.mp3",       g: 0.42, d: "همس المحل، خلفية" },
  amb_street:     { f: "amb_street.mp3",     g: 1.00,  d: "شارع العتبة، خلفية" },
  amb_st_morning: { f: "amb_st_morning.mp3", g: 0.95, d: "شارع الصبح، فاضي" },
  amb_st_day2:    { f: "amb_st_day2.mp3",    g: 0.95, d: "شارع تقيل، خلفية تانية" },
  amb_st_evening: { f: "amb_st_evening.mp3", g: 0.95, d: "شارع بالليل، خلفية" },
  amb_st_night:   { f: "amb_st_night.mp3",   g: 0.90, d: "شارع قريب وضلمة" },
  amb_st_rain:    { f: "amb_st_rain.mp3",    g: 0.95, d: "شارع في المطرة" },
  amb_st_cold:    { f: "amb_st_cold.mp3",    g: 0.95, d: "شارع ساقع وفاضي" },
  noise_shop:     { f: "noise_shop.mp3",     g: 0.55, d: "همهمة المحل الهادية" },
  fan_house:      { f: "fan_house.mp3",      g: 0.60, d: "مروحة البيت" },
  amb_st_heat:    { f: "amb_st_heat.mp3",    g: 0.95, d: "شارع في الحر" },
  tx_bd: { f: "tx_bd.mp3", g: 0.45, d: "صندوق بيتسحب" },
  tx_bg: { f: "tx_bg.mp3", g: 0.45, d: "إزاز بيخبط" },
  tx_bc: { f: "tx_bc.mp3", g: 0.45, d: "موتوسيكل عابر" },
  tx_c5: { f: "tx_c5.mp3", g: 0.45, d: "جرس الباب" },
  tx_al: { f: "tx_al.mp3", g: 0.45, d: "ورق بيتقطع" },
  tx_bb: { f: "tx_bb.mp3", g: 0.45, d: "فكة في الدرج" },
  tx_i:  { f: "tx_i.mp3",  g: 0.45, d: "عربية بتقف وتمشي" },
  tx_ap: { f: "tx_ap.mp3", g: 0.45, d: "مية بتجري" },
  tx_ai: { f: "tx_ai.mp3", g: 0.45, d: "حد بينده من الشارع" },
  tx_f:  { f: "tx_f.mp3",  g: 0.40, d: "زحمة برة الباب" },
  tx_g:  { f: "tx_g.mp3",  g: 0.40, d: "خناقة في الشارع" },
  tx_t:  { f: "tx_t.mp3",  g: 0.40, d: "حد بينده باسم" },
  tx_m:  { f: "tx_m.mp3",  g: 0.45, d: "خطاوي على الحصى" },
  tx_ba: { f: "tx_ba.mp3", g: 0.45, d: "كالون الشباك" },
  tx_be: { f: "tx_be.mp3", g: 0.45, d: "صندوق بيتحط" },
  tx_bh: { f: "tx_bh.mp3", g: 0.45, d: "مفتاح النور" },
  tx_v:  { f: "tx_v.mp3",  g: 0.45, d: "كرسي على البلاط" },
  tx_o:  { f: "tx_o.mp3",  g: 0.45, d: "باب التلاجة" },
  tx_x:  { f: "tx_x.mp3",  g: 0.45, d: "المحل في لحظة سكون" },
  tx_n:  { f: "tx_n.mp3",  g: 0.40, d: "الشارع زحم" },
  tx_amb:   { f: "tx_amb.mp3",   g: 0.40, d: "عربية إسعاف" },
  tx_empty: { f: "tx_empty.mp3", g: 0.40, d: "الشارع فضی" },
  fj_adhan: { f: "fj_adhan.mp3", g: 0.55, d: "أذان الفجر" },
  tx_pol: { f: "tx_pol.mp3", g: 0.42, d: "سرينة بوليس" },
  bed_creak: { f: "bed_creak.mp3", g: 0.55, d: "القومة من السرير" },
  steps_tile: { f: "steps_tile.mp3", g: 0.50, d: "خطوات على البلاط" },
  comb: { f: "comb.mp3", g: 0.45, d: "المشط في الشعر" },
  fridge:         { f: "fridge.mp3",         g: 0.28, d: "همهمة التلاجة" },
  rain:           { f: "rain.mp3",           g: 0.35, d: "مطرة" },
  home_warm:      { f: "home_warm.mp3",      g: 0.34, d: "بيت دافي، خلفية" },
  home_cold:      { f: "home_cold.mp3",      g: 0.32, d: "بيت بارد، خلفية" },
  outside_voices: { f: "outside_voices.mp3", g: 0.40, d: "دوشة سوق عربي" },
  alarm:          { f: "alarm.mp3",          g: 0.95, d: "منبه" },
  water:          { f: "water.mp3",          g: 0.70, d: "مية" },
  wardrobe:       { f: "wardrobe.mp3",       g: 0.75, d: "دولاب" },
  fragrance:      { f: "fragrance.mp3",      g: 0.65, d: "بخة برفان" },
  door_open:      { f: "door_open.mp3",      g: 0.85, d: "باب محل بيفتح" },
  door_close:     { f: "door_close.mp3",     g: 0.85, d: "باب محل بيتقفل" },
  room_open:      { f: "room_open.mp3",      g: 0.80, d: "باب أوضة بيفتح" },
  room_close:     { f: "room_close.mp3",     g: 0.80, d: "باب أوضة بيتقفل" },
  slippers:       { f: "slippers.mp3",       g: 0.55, d: "شبشب" },
  chair:          { f: "chair.mp3",          g: 0.70, d: "كرسي" },
  chair_move:     { f: "chair_move.mp3",     g: 0.65, d: "كرسي بيتزحلق" },
  bed:            { f: "bed.mp3",            g: 0.65, d: "سرير" },
  light_switch:   { f: "light_switch.mp3",   g: 0.80, d: "زرار النور" },
  car_pass_by:    { f: "car_pass_by.mp3",    g: 0.45, d: "عربية بتعدي" },
  car_horn:       { f: "car_horn.mp3",       g: 0.35, d: "كلاكس" },
  car_pull_away:  { f: "car_pull_away.mp3",  g: 0.45, d: "عربية بتتحرك" },
  paper_rustle:   { f: "paper_rustle.mp3",   g: 0.65, d: "ورق" },
  kitchen_cook:   { f: "kitchen_cook.mp3",   g: 0.55, d: "حلة على النار" },
  kitchen_cook_loop: { f: "kitchen_cook_loop.mp3", g: 0.30, d: "المطبخ، خلفية" }
};
var BEDS = { amb_shop:1, amb_street:1, fridge:1, rain:1, tension:1, home_warm:1, home_cold:1,
             outside_voices:1, kitchen_cook_loop:1,
             amb_st_morning:1, amb_st_day2:1, amb_st_evening:1, amb_st_night:1,
             amb_st_rain:1, amb_st_cold:1, amb_st_heat:1, noise_shop:1, fan_house:1 };
var STREET_BEDS = ["amb_street","amb_st_morning","amb_st_day2","amb_st_evening","amb_st_night","amb_st_rain","amb_st_cold","amb_st_heat"];
function isStreetBed(n) { return STREET_BEDS.indexOf(n) >= 0; }
var SFX_NAMES = Object.keys(SFX);
function sfxFile(name) { var e = SFX[name]; return SFX_DIR + (e ? e.f : name + ".mp3"); }
function sfxGain(name) { var e = SFX[name]; return e && typeof e.g === "number" ? e.g : 1; }
var audioCache = {};
function srcFor(id, i) { return "audio/" + id + AUDIO_EXT[i]; }
function getAudio(id) {
  if (audioCache[id]) return audioCache[id];
  var el = new Audio();
  el.preload = "auto"; el.src = srcFor(id, 0);
  audioCache[id] = { ok: true, el: el, idx: 0 };
  el.addEventListener("error", function () {
    var c = audioCache[id]; if (!c) return;
    c.idx++;
    if (c.idx < AUDIO_EXT.length) { el.src = srcFor(id, c.idx); return; }
    c.ok = false;
  });
  return audioCache[id];
}
var S = newState();
function newState() {
  return { country:"eg", name:"", nameSlug:"", gender:"m", temper:"hadi", age:25, energy:95,
    birth:{m:0,d:0}, cal:{y:2026,m:9,d:1}, day:1,
    money:(typeof ECON_FIX!=="undefined"?ECON_FIX.start_money:200), rep:50, fam:55, priceMemory:{}, flags:{},
    chargedOver:false, confronted:"", invest:0, car:0, log:[], dayLog:[], started:false,
    rent:{ amount:600, dueDay:8, lastDist:null, intro:0 } };
}
var rate = 1.0, lastSound = null, curQueue = [], stopFlag = false;
var SKIP_TOKEN = 0, SPEAKING = 0, CUR_EL = null, CUR_FIN = null;
var AUDIO_OK = false;
var TEST = /[?&]test=1/.test(location.search);
var REAL = /[?&]real=1/.test(location.search);
var TCODE = { hadi: "ha", had: "hd", wadud: "wd" };

/* ============ بنك الأصوات: تحميل مسبق، صفر انتظار ============ */
var BANK = {};
var PRELOAD_Q = [];
var PRELOAD_ACTIVE = 0;
var PRELOAD_MAX = 4;   // أربع ملفات في الهوا على الأكتر، عشان الموبايل والنت

var INTRO_IDS = ["i_01","i_02","i_03","i_04","i_05","nt_age","nt_risk","i_06",
 "w_01","w_02","w_06","w_07","w_08","w_09","n_01","n_03","g_01","g_m","g_f",
 "t_01","t_hadi","t_had","t_wadud","a_01","a_20","a_25","a_35","a_40","a_50","a_60",
 "c_ready","cal_01","cal_02","cal_03","d1_01","d1_02","d1_03","d1_04","d1_05"];

function makeSlot(id) {
  var el = new Audio();
  el.preload = "auto";
  var slot = { el: el, ready: false, failed: false, idx: 0, srcSet: false, kind: "voice" };
  el.addEventListener("canplaythrough", function () { slot.ready = true; pump(); });
  el.addEventListener("loadeddata", function () { slot.ready = true; pump(); });
  el.addEventListener("error", function () {
    slot.idx++;
    if (slot.idx < AUDIO_EXT.length) { el.src = "audio/" + id + AUDIO_EXT[slot.idx]; return; }
    slot.failed = true; slot.ready = true; pump();
  });
  BANK[id] = slot;
  return slot;
}

function pump() {
  while (PRELOAD_ACTIVE < PRELOAD_MAX && PRELOAD_Q.length) {
    var id = PRELOAD_Q.shift();
    var s = BANK[id];
    if (!s || s.failed) continue;
    PRELOAD_ACTIVE++;
    (function (slot) {
      var called = false;
      function done() {
        if (called) return; called = true;
        PRELOAD_ACTIVE--; pump();
      }
      slot.el.addEventListener("canplaythrough", done, { once: true });
      slot.el.addEventListener("loadeddata", done, { once: true });
      slot.el.addEventListener("error", done, { once: true });
      setTimeout(done, 5000);
      if (!slot.srcSet) {
        if (slot.kind === "sfx") { slot.el.src = sfxFile(id); }
        else { slot.el.src = "audio/" + id + AUDIO_EXT[0]; }
        slot.srcSet = true;
        // التحميل المسبق مايعملش load على عنصر بيشتغل: ده اللي كان بيلغي السطر
        if (slot.el.paused) slot.el.load();
      }
    })(s);
  }
}

/* بنجهّز اللي جاي: أول ستة سطور من المشهد الحالي، أو الجولة اللي بعدها */
function prefetch(ids) {
  var list = [].concat(ids).filter(Boolean).slice(0, 6);
  if (!list.length) return;
  preload(list, true);
}

function preload(ids, urgent) {
  var list = [].concat(ids);
  for (var i = list.length - 1; i >= 0; i--) {
    var id = list[i];
    if (!id || BANK[id]) continue;
    makeSlot(id);
    if (urgent) PRELOAD_Q.unshift(id); else PRELOAD_Q.push(id);
  }
  pump();
}

function preloadAll() {
  // بنجيب أول مشهد وسطور البوابة، والباقي بيتجاب قبل ما يحتاجه بلحظة
  preload(["gate_hello2", "gate_opts", "gate_resume"].concat(INTRO_IDS), true);
  SFX_NAMES.forEach(function (n) {
    if (BANK[n]) return;
    var el = new Audio(sfxFile(n));
    el.preload = "auto";
    BANK[n] = { el: el, ready: false, failed: false, idx: 0, srcSet: true, kind: "sfx", gain: sfxGain(n) };
    el.load();
  });
}

function playSlot(id, isSfx) {
  return new Promise(function (res) {
    if (TEST && !REAL) return res(false);
    var slot = BANK[id];
    if (!slot || slot.failed) return res(false);
    var el = slot.el;
    if (el.__spent || el.__playing || (!el.paused && !el.ended)) {
      // لو العنصر لسه بيشتغل، بنجيب عنصر جديد بدل ما نلغيه في نصه
      var fresh = new Audio();
      fresh.preload = "auto";
      slot.el = fresh; slot.srcSet = false; el = fresh;
    }
    CUR_EL = el;
    if (el.__fin) { try { el.__fin(true); } catch (e) {} }
    if (!slot.srcSet) {
      if (slot.kind === "sfx") { el.src = sfxFile(id); }
      else { el.src = "audio/" + id + AUDIO_EXT[0]; }
      slot.srcSet = true;
    }
    var done = false;
    el.__stopped = false;
    var guard;
    function fin(ok) {
      if (done) return; done = true;
      el.__playing = false;
      if (CUR_FIN === fin) CUR_FIN = null;
      if (el.__fin === fin) el.__fin = null;
      el.removeEventListener("ended", onEnd);
      el.removeEventListener("error", onErr);
      clearTimeout(guard);
      if (isSfx) touchAct();
      res(!!ok);
    }
    function onEnd() { fin(true); }
    function onErr() { fin(false); }
    el.addEventListener("ended", onEnd);
    el.addEventListener("error", onErr);
    el.playbackRate = (rate && rate > 0) ? rate : 1;
    try { el.preservesPitch = true; el.mozPreservesPitch = true; el.webkitPreservesPitch = true; } catch (e) {}
    el.volume = isSfx ? Math.min(1, SET.sfx * (slot.gain === undefined ? 1 : slot.gain)) : SET.voice;
    try { el.currentTime = 0; } catch (e) {}
    CUR_FIN = fin; el.__fin = fin;
    el.addEventListener("timeupdate", function () {
      if (el.duration && el.currentTime >= el.duration - 0.08) fin(true);
    });
    // الحارس بيتحسب من طول السطر والسرعة، مش رقم ثابت
    var guardMs = 8000;
    if (isFinite(el.duration) && el.duration > 0) {
      guardMs = Math.max(8000, (el.duration * 1000 / (rate || 1)) + 3000);
    }
    // المؤثر قصير: لو «ended» ماجاش، السلسلة مابتستناش أكتر من ٤ ثواني
    if (isSfx) guardMs = Math.min(guardMs, 4000);
    // الأرقام: بنبدأ اللي بعده قبل آخر المقطع بشوية، عشان الرقم يطلع رقم مش قايمة
    if (!isSfx && isNumId(id) && isFinite(el.duration) && el.duration > 0.4) {
      var ov = Math.min(0.16, el.duration * 0.15);   // ١٦٠ مللي سقف، والقصير مايتقطعش
      guardMs = Math.max(220, (el.duration - ov) * 1000);
    }
    guard = setTimeout(function () { fin(true); }, guardMs);
    var p;
    el.__playing = true;
    try { p = el.play(); } catch (e) { el.__playing = false; fin(false); return; }
    if (p && p.then) p.then(function () { AUDIO_OK = true; }, function (err) {
      AUDIO_OK = false;
      // AbortError معناها إن السطر اتقطع عمداً، مش إن الصوت ناقص
      var nm = (err && (err.name || err.message)) || "";
      if (String(nm).indexOf("Abort") >= 0) {
        if (el.__stopped || STOPPING) { if (window.__cuts) window.__cuts.push(id); }
        else if (window.__aborts) window.__aborts.push(id);
        fin(true);
      } else {
        if (window.__aborts) window.__aborts.push(id + ":" + nm);
        fin(false);
      }
    });
    else AUDIO_OK = true;
  });
}

/* ============ الموسيقى: بتقول الحالة، مش بتشرحها ============ */
var MUSIC = { el: null, cur: null, get vol(){ return SET.music; } };
function musicInit() {
  MUSIC.el = new Audio();
  MUSIC.el.loop = true;
  MUSIC.el.preload = "auto";
  MUSIC.el.volume = MUSIC.vol;
}
function musicStop() {
  try { if (MUSIC.el) { MUSIC.el.pause(); MUSIC.el.currentTime = 0; } } catch (e) {}
  MUSIC.cur = null;
}
function music(state) {
  if (TEST) return;
  if (!MUSIC.el) musicInit();
  if (MUSIC.cur === state) return;
  MUSIC.cur = state;
  var src = "music/" + state + ".mp3";
  var el = MUSIC.el;
  try { el.pause(); } catch (e) {}
  el.src = src;
  el.volume = MUSIC.vol;
  applyLevels();
  var pr = el.play();
  if (pr && pr.catch) pr.catch(function () {});
}
/* يوطّي الموسيقى تحت الكلام، ويرجّعها بعده */
/* كل المستويات بتتحسب من مكان واحد، عشان مايبقاش فيه لحظة الموسيقى فيها عالية والكلام شغال */
var DUCK = false;
function applyLevels() {
  var on = DUCK || SPEAKING > 0;
  if (window.__ev) window.__ev.push("lvl" + (on ? 1 : 0) + ":spk" + SPEAKING);
  if (MUSIC.el) { try { MUSIC.el.volume = on ? SET.music * 0.42 : SET.music; } catch (e) {} }
  if (BIT.el) { try { BIT.el.volume = on ? SET.music * 0.35 : SET.music * 0.9; } catch (e) {} }
  if (QUR.el) { try { QUR.el.volume = on ? 0.06 : 0.18; } catch (e) {} }
  for (var _b in AMB) {
    var _a = AMB[_b];
    if (!_a) continue;
    if (_a.__base === undefined) _a.__base = _a.volume;
    try { _a.volume = on ? _a.__base * 0.38 : _a.__base; } catch (e) {}
  }
}
function duck(on) {
  DUCK = (on === undefined) ? (SPEAKING > 0) : !!on;
  applyLevels();
}
/* مقطع موسيقى لحَدَث: مرة واحدة، ومايبدأش أبداً وسط سطر */
var BIT = { el: null };
function musicBit(name) {
  if (window.__ev) window.__ev.push("bit:" + name + ":spk" + SPEAKING);
  if (!SET.music || SPEAKING > 0 || RUN_OVER) return;
  if (!BIT.el) { BIT.el = new Audio(); BIT.el.preload = "auto"; }
  try { BIT.el.pause(); } catch (e) {}
  BIT.el.src = "sfx/" + name + ".mp3";
  BIT.el.volume = SET.music * 0.9;
  var pr = BIT.el.play();
  if (pr && pr.catch) pr.catch(function () {});
}
/* القرآن: في المحل بس، وبيقف على طول لما يتقفل */
var QUR = { el: null };
function quranOn() {
  if (!SET.quran) return;
  if (!QUR.el) { QUR.el = new Audio(); QUR.el.loop = true; QUR.el.preload = "auto"; }
  QUR.el.src = "music/quran.mp3";
  QUR.el.volume = SPEAKING > 0 ? 0.06 : 0.18;
  var pr = QUR.el.play();
  if (pr && pr.catch) pr.catch(function () {});
}
function quranOff() {
  if (QUR.el) { try { QUR.el.pause(); QUR.el.currentTime = 0; } catch (e) {} }
}
var duckTimer = null;
function duckIdle() {
  if (SPEAKING > 0) return;
  clearTimeout(duckTimer);
  duckTimer = setTimeout(function () { duck(false); }, 260);
}
function duckWhile(p) {
  if (!MUSIC.el) return p;
  duck(true);
  clearTimeout(duckTimer);
  return p.then(function () {
    clearTimeout(duckTimer);
    duckTimer = setTimeout(function () { duck(false); }, 260);
  });
}


/* ============ التحديث من غير إعادة تنزيل ============ */
var UPD = { state: "idle", latest: null, reg: null };

function verNum(v) {
  return String(v || "0").split(".").map(function (n) { return parseInt(n, 10) || 0; });
}
function newer(a, b) {
  var A = verNum(a), B = verNum(b);
  for (var i = 0; i < Math.max(A.length, B.length); i++) {
    var x = A[i] || 0, y = B[i] || 0;
    if (x > y) return true;
    if (x < y) return false;
  }
  return false;
}

/* بينطق رقم النسخة من window.APP_VERSION نفسه: 1.2.0 -> النسخة، واحد، اتنين، صفر */
function verSay(v) {
  var parts = String(v || window.APP_VERSION || "0").split(".");
  var out = ["ver_word"];
  for (var i = 0; i < parts.length; i++) {
    var d = String(parts[i]);
    for (var j = 0; j < d.length; j++) {
      var c = d.charAt(j);
      if (c >= "0" && c <= "9") out.push("ver_" + c);
    }
  }
  return out;
}
function verText(v) {
  var parts = String(v || window.APP_VERSION || "0").split(".");
  return parts.join(".");
}

/* آخر نسخة شغّلت على الجهاز ده — عشان نعرف نقول إن التحديث حصل */
var VER_KEY = "mahal_seen_version";
function seenVersion() {
  try { return localStorage.getItem(VER_KEY); } catch (e) { return null; }
}
function markVersion() {
  try { localStorage.setItem(VER_KEY, window.APP_VERSION); } catch (e) {}
}
/* بترجّع true لو النسخة اتغيرت من آخر مرة، وبتحفظ الجديدة */
function versionChanged() {
  var old = seenVersion();
  markVersion();
  if (!old) return false;          // أول تشغيل: مفيش حاجة نقولها
  return old !== window.APP_VERSION;
}

function swRegister() {
  if (TEST) return;
  if (!("serviceWorker" in navigator)) return;
  if (location.protocol === "file:") return;
  navigator.serviceWorker.register("sw.js").then(function (reg) {
    UPD.reg = reg;
    askPersist();
  }).catch(function () {});
}

function checkUpdate() {
  if (TEST) return Promise.resolve(null);
  if (!navigator.onLine) { UPD.state = "offline"; return Promise.resolve(null); }
  return new Promise(function (resolve) {
    var done = false;
    function fin(v) { if (done) return; done = true; resolve(v); }
    var ctrl = ("AbortController" in window) ? new AbortController() : null;
    var timer = setTimeout(function () {
      if (ctrl) try { ctrl.abort(); } catch (e) {}
      fin(null);
    }, 2500);
    fetch("version.json?t=" + Date.now(), ctrl ? { signal: ctrl.signal, cache: "no-store" } : { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        clearTimeout(timer);
        if (!j || !j.version) return fin(null);
        UPD.latest = j.version;
        if (newer(j.version, window.APP_VERSION)) UPD.state = "available";
        fin(j);
      })
      .catch(function () { clearTimeout(timer); fin(null); });
  });
}

/* نسبة مئوية بالنص المسجّل: كل عشرة في المية سطر لوحده */
var UPD_SAID = {};
var UPD_STEPS = [20, 40, 60, 80, 100];
function progressSay(pct) {
  pct = Math.max(0, Math.min(100, Number(pct) || 0));
  for (var i = 0; i < UPD_STEPS.length; i++) {
    var t = UPD_STEPS[i];
    if (pct >= t && !UPD_SAID[t]) { UPD_SAID[t] = 1; say(["upd_" + t]); }
  }
}

function applyUpdate() {
  announce("بحدّث");
  UPD_SAID = {};
  return say(["upd_start"]).then(function () {
    return new Promise(function (resolve) {
      var done = false;
      var timer = setTimeout(function () { fin(false); }, 45000);   // العامل ماردّش
      function fin(ok) {
        if (done) return; done = true;
        clearTimeout(timer);
        try { window.removeEventListener("message", onMsg); } catch (e) {}
        try { navigator.serviceWorker.removeEventListener("message", onMsg); } catch (e) {}
        if (!ok) { say(["upd_fail"]); resolve(false); return; }
        say(["upd_done"]).then(function () { location.reload(); resolve(true); });
      }
      function onMsg(e) {
        var d = e.data || {};
        if (d.type === "precache-progress") progressSay(d.pct);
        else if (d.type === "precache-done") fin(true);
        else if (d.type === "precache-fail") fin(false);
      }
      window.addEventListener("message", onMsg);
      try { navigator.serviceWorker.addEventListener("message", onMsg); } catch (e) {}
      var sw = navigator.serviceWorker && navigator.serviceWorker.controller;
      if (!sw) { fin(false); return; }
      sw.postMessage({ type: "precache", version: UPD.latest || "", files: "files.json" });
    });
  });
}

/* ===================== التشغيل من غير نت =====================
   الكاش بتاع اللعبة ٤٦ ميجا، والتخزين العادي في المتصفح «أحسن جهد»:
   ممكن يتمسح لو الموبايل زنق. بنطلب من المتصفح يثبّته ونسجّل النتيجة. */
var PERSIST_KEY = "mahal_persisted";
function askPersist() {
  try {
    if (!navigator.storage || !navigator.storage.persist) return;
    navigator.storage.persist().then(function (granted) {
      window.__persisted = !!granted;
      try { localStorage.setItem(PERSIST_KEY, granted ? "1" : "0"); } catch (e) {}
    }).catch(function () { window.__persisted = false; });
  } catch (e) {}
}

/* تنزيل الأصوات كلها أول مرة: بعدها اللعبة بتشتغل من غير نت.
   الرسالة اسمها «precache» في الصفحة وفي الـworker، والردود «precache-*». */
var OFFLINE_KEY = "mahal_offline_v";
var OFFLINE_RUNNING = false;
function ensureOffline() {
  if (TEST) return Promise.resolve(false);
  if (!navigator.onLine) return Promise.resolve(false);
  if (!("serviceWorker" in navigator)) return Promise.resolve(false);
  if (OFFLINE_RUNNING) return Promise.resolve(false);
  var already = "";
  try { already = localStorage.getItem(OFFLINE_KEY) || ""; } catch (e) {}
  if (already === window.APP_VERSION) return Promise.resolve(false);
  return navigator.serviceWorker.ready.then(function () {
    var sw = navigator.serviceWorker.controller;
    if (!sw) return false;
    OFFLINE_RUNNING = true;
    return new Promise(function (resolve) {
      var started = false, finished = false;
      function fin(ok) {
        if (finished) return;
        finished = true;
        OFFLINE_RUNNING = false;
        try { navigator.serviceWorker.removeEventListener("message", onMsg); } catch (e) {}
        if (ok) { try { localStorage.setItem(OFFLINE_KEY, window.APP_VERSION); } catch (e) {} }
        resolve(ok);
      }
      function onMsg(e) {
        var d = e.data || {};
        if (d.type === "precache-start") {
          started = true;
          if (d.count > 0 && lineHasAudio("dl_start")) say(["dl_start"]);
        } else if (d.type === "precache-done") {
          if (started && !d.skipped && lineHasAudio("dl_done")) say(["dl_done"]);
          fin(true);
        } else if (d.type === "precache-fail") {
          fin(false);
        }
      }
      try { navigator.serviceWorker.addEventListener("message", onMsg); } catch (e) {}
      sw.postMessage({ type: "precache", version: window.APP_VERSION, files: "files.json" });
    });
  }).catch(function () { return false; });
}

/* إشعار أول مرة بس: الراوي بيتقفل من الإعدادات. بيتقال مرة واحدة في العمر */
var NOTICE_KEY = "mahal_narr_notice";
function firstRunNotice() {
  try { if (localStorage.getItem(NOTICE_KEY)) return Promise.resolve(); } catch (e) { return Promise.resolve(); }
  if (!lineHasAudio("narr_notice")) return Promise.resolve();
  return say(["narr_notice"]).then(function () {
    try { localStorage.setItem(NOTICE_KEY, "1"); } catch (e) {}
  });
}

function offerUpdate() {
  if (UPD.state !== "available") return Promise.resolve(false);
  return say(["upd_ask"]).then(function () {
    return choose([
      { label: "حدّث دلوقتي", value: "now", say: "opt_44" },
      { label: "لاحقاً", value: "later", say: "opt_43" }
    ]);
  }).then(function (v) {
    if (v === "now") return applyUpdate();
    return say(["upd_later"]).then(function () { return false; });
  });
}

window.addEventListener("online", function () {
  if (UPD.state === "offline") {
    checkUpdate().then(function () {
      if (UPD.state === "available") announce("في تحديث جديد، هيظهر في أول اللعبة الجاية.");
    });
  }
});


/* ============ دفتر المحل ============ */
/* الأرقام واحد واحد: آخر حل لو مقطع من مقاطع العشرات ناقص */
function digitsSay(v) {
  return String(Math.max(0, Math.round(Number(v) || 0))).split("").map(function (d) {
    return "ver_" + d;
  });
}
/* الرقم بيتقال من مقاطعه، ولو أي مقطع ناقص بيتقال بالأرقام: الرقم مايطلعش غلط أبداً */
function moneyWords(v) {
  var out = moneyWordsFull(v);
  for (var i = 0; i < out.length; i++) {
    if (!lineHasAudio(out[i])) return digitsSay(v);
  }
  return out;
}
function moneyWordsFull(v) {
  v = Math.max(0, Math.round(Number(v) || 0));
  if (v === 0) return ["ver_0"];
  if (v < 10) return ["ver_" + v];
  if (v < 100) {
    var t = Math.floor(v / 10) * 10, u = v % 10;
    var out = [t === 10 ? "num_10" : "num_" + t];
    if (u) out.push("num_u" + u);
    return out;
  }
  /* الآلاف: num_k1..num_k9 (ألف، ألفين، تلات آلاف...)، والباقي بيبدأ بـ«و» (num_wh للماية) */
  if (v >= 1000) {
    if (v >= 10000) return digitsSay(v);          // فوق ٩٩٩٩ مفيش مقاطع
    var k = Math.floor(v / 1000), rem = v % 1000;
    var outK = ["num_k" + k];
    if (rem >= 100) {
      var kh = Math.floor(rem / 100), kr = rem % 100;
      outK.push("num_wh" + kh);
      if (kr >= 10) {
        var kt = Math.floor(kr / 10) * 10, ku = kr % 10;
        outK.push("num_w" + kt);
        if (ku) outK.push("num_u" + ku);
      } else if (kr > 0) {
        outK.push("num_u" + kr);
      }
    } else if (rem >= 10) {
      var kt2 = Math.floor(rem / 10) * 10, ku2 = rem % 10;
      outK.push("num_w" + kt2);
      if (ku2) outK.push("num_u" + ku2);
    } else if (rem > 0) {
      outK.push("num_u" + rem);
    }
    return outK;
  }
  var h = Math.floor(v / 100), rest = v - h * 100;
  var out2 = ["num_h" + h];
  if (rest >= 10) {
    var t2 = Math.floor(rest / 10) * 10, u2 = rest % 10;
    out2.push("num_w" + t2);
    if (u2) out2.push("num_u" + u2);
  } else if (rest > 0) {
    out2.push("num_u" + rest);
  }
  return out2;
}

function notebookAnswer(which) {
  if (which === "yesterday") {
    var logs = S.dayLog || [];
    if (!logs.length) return pSay(["nb_empty"]);
    var last = logs[logs.length - 1];
    var p = pSay(["nb_a_yesterday"]);
    if (last.rain) p = p.then(function(){ return pSay(["wx_rain"]); });
    if (last.over) p = p.then(function(){ return pSay(["c2_over_02"]); });
    else p = p.then(function(){ return pSay(["pr_fair_after"]); });
    p = p.then(function(){ return pSay(["e1_06"]); });
    if (last.rep >= 60) p = p.then(function(){ return pSay(["e1_rep_up"]); });
    else if (last.rep >= 40) p = p.then(function(){ return pSay(["e1_rep_same"]); });
    else p = p.then(function(){ return pSay(["e1_rep_down"]); });
    return p;
  }
  if (which === "upset") {
    var bad = (S.rep < 45) || S.flags.reprimand || S.flags.cheatCaught;
    return pSay([bad ? "nb_a_upset_some" : "nb_a_upset_none"]);
  }
  if (which === "money") {
    return pSay(moneyWords(S.money).concat(["egp"]));
  }
  if (which === "stock") {
    var short = S.flags.stockShort || 0;
    return pSay([short ? "nb_a_stock_some" : "nb_a_stock_none"]);
  }
  return Promise.resolve();
}

function openNotebook() {
  setScene("دفتر المحل");
  return pSay(["nb_open"]).then(function () {
    return new Promise(function (resolve) {
      function draw() {
        $choices.innerHTML = "";
        var qs = [
          { l: "إيه اللي حصل امبارح؟", v: "yesterday", id: "nb_q_yesterday" },
          { l: "مين زعلان مني؟", v: "upset", id: "nb_q_upset" },
          { l: "معايا كام؟", v: "money", id: "nb_q_money" }
        ];
        var qs2 = [
          { l: "إيه الناقص في المخزن؟", v: "stock", id: "nb_q_stock" },
          { l: "اقفل الدفتر", v: "close", id: "nb_close" }
        ];
        function paint(list, backTo) {
          $choices.innerHTML = "";
          list.forEach(function (q, i) {
            var b = document.createElement("button");
            b.type = "button";
            b.textContent = (i + 1) + ". " + q.l;
            b.setAttribute("aria-label", "اختيار " + (i + 1) + ": " + q.l);
            b.addEventListener("click", function () {
              $choices.innerHTML = "";
              if (q.v === "close") { resolve(pSay(["nb_close"])); return; }
              pSay([q.id]).then(function () { return notebookAnswer(q.v); })
                .then(function () { paint(list); });
            });
            $choices.appendChild(b);
          });
          if (backTo) {
            var bk = document.createElement("button");
            bk.type = "button"; bk.textContent = "رجوع";
            bk.setAttribute("aria-label", "رجوع");
            bk.addEventListener("click", function () { $choices.innerHTML = ""; paint(qs); });
            $choices.appendChild(bk);
          }
          var more = document.createElement("button");
          more.type = "button"; more.textContent = backTo ? "" : "المزيد";
          if (!backTo) {
            more.setAttribute("aria-label", "المزيد من الأسئلة");
            more.addEventListener("click", function () { $choices.innerHTML = ""; paint(qs2, true); });
            $choices.appendChild(more);
          }
          var first = $choices.querySelector("button");
          if (first) first.focus();
        }
        paint(qs);
      }
      draw();
      announce("دفتر المحل. خمسة اختيارات.");
    });
  });
}

/* ============ الجو ============ */
function weatherOf(day) {
  var seed = (day * 7919 + S.age * 13) % 100;
  if (seed < 18) return "rain";
  if (seed < 30) return "cold";
  if (seed > 78) return "heat";
  return "clear";
}
function weatherScene() {
  var w = weatherOf(S.day);
  S.flags.weather = w;
  if (w === "rain") {
    return amb("rain").then(function () { return say(["wx_rain"]); });
  }
  if (w === "heat") {
    return say(["wx_heat"]);
  }
  return say(["wx_clear"]);
}
function weatherRep() { return 1; }

/* ============ الغياب ============ */
function notifyGone() {
  if (typeof Notification === "undefined") return;
  if (Notification.permission === "granted") {
    try { new Notification("رحت فين؟", { body: "المحل مستنيك." }); } catch (e) {}
  }
}

function absenceCheck() {
  var last = 0;
  try { last = parseInt(localStorage.getItem("mahal_last_day") || "0", 10) || 0; } catch (e) {}
  var gap = 0;
  if (last > 0 && S.day > last + 1) gap = S.day - last - 1;
  try { localStorage.setItem("mahal_last_day", String(S.day)); } catch (e) {}
  if (gap >= 4) return say(["ab_long", "ab_back", "notify_goal"]);
  if (gap >= 1) return say(["ab_short", "ab_back", "notify_gone"]);
  return Promise.resolve();
}

/* ============ الموظفين: توظيف بتفاوض ============ */
function hiringScene() {
  setScene("موظف");
  S.flags.emp = 0;
  return say(["emp_open"]).then(function () {
    return choose([
      { label: "واحد عايز شغل — اتكلم معاه", value: "cand" },
      { label: "أدوّر بنفسي", value: "look" },
      { label: "أكمّل لوحدي النهاردة", value: "solo" }
    ]);
  }).then(function (v) {
    if (v === "cand") return candidateScene();
    if (v === "look") return lookScene();
    return say(["emp_hire_no"]);
  });
}

function candidateScene() {
  var ask = S.money >= 150 ? "emp_ask_high" : "emp_ask_mid";
  var want = S.money >= 150 ? 150 : 100;
  var off = Math.round(want * 0.8 / 10) * 10;   // رقم الفصال الوحيد، والسطر بيقول ١٢٠
  return say([ask]).then(function () { return say(["emp_inner"]); })
    .then(function () {
      // الفصال بيتعرض بس لما الرقم اللي هيسمعه (مية وعشرين) هو نفسه اللي هيتخصم
      var opts = [];
      if (off === 120) opts.push({ label: "أفاصل معاه", value: "nego" });
      opts.push({ label: "أوافق على طول", value: "ok" });
      opts.push({ label: "أرفض", value: "no" });
      return choose(opts);
    }).then(function (v) {
      if (v === "no") return say(["emp_hire_no"]);
      if (v === "ok") {
        if (S.money < want) return say(["emp_cant_afford", "emp_hire_no"]);
        if (!spend(want)) return say(["no_cash"]); S.flags.emp = 1; updMeters();
        return say(["emp_accept", "emp_hire_ok"]);
      }
      if (off !== 120) return say(["emp_hire_no"]);   // مفيش فصال برقم غير اللي اتقال
      if (S.money < off) return say(["emp_cant_afford", "emp_hire_no"]);
      return say(["emp_negotiate"]).then(function () {
        if (Math.random() < 0.55) {
          if (!spend(off)) return say(["no_cash"]); S.flags.emp = 1; updMeters();
          return say(["emp_accept", "emp_hire_ok"]);
        }
        return say(["emp_refuse", "emp_hire_no"]);
      });
    });
}

function lookScene() {
  return choose([
    { label: "أكلّم قريبي", value: "rel" },
    { label: "أسأل زبون", value: "cust" },
    { label: "أند على حد في الشارع", value: "street" }
  ]).then(function (v) {
    if (v === "rel") { S.flags.emp = 1; return say(["emp_look_relative", "emp_hire_ok"]); }
    if (v === "cust") { S.flags.emp = 1; return say(["emp_look_customer", "emp_hire_ok"]); }
    return say(["emp_look_street", "emp_hire_no"]);
  });
}

/* ============ عن اللعبة ============ */
var WA_USER = "mhmd.tamr.774770";

function aboutScene() {
  setScene("عن اللعبة");
  return pSay(["about_open", "about_made"]).then(function () { return pSay(["contact_open","contact_wa","contact_wa_user","contact_wa_how"]); }).then(function () {
    return new Promise(function (resolve) {
      $choices.innerHTML = "";
      var box = document.createElement("div");
      box.className = "uname";
      box.setAttribute("role", "group");
      box.setAttribute("aria-label", "اسم المستخدم على واتساب: " + WA_USER.split("").join(" "));
      var t1 = document.createElement("div"); t1.className = "uname-label"; t1.textContent = "واتساب:";
      var t2 = document.createElement("div"); t2.className = "uname-val"; t2.textContent = WA_USER;
      var t3 = document.createElement("div"); t3.className = "uname-hint"; t3.textContent = "ابحث عنه جوه الواتساب";
      box.appendChild(t1); box.appendChild(t2); box.appendChild(t3);
      $choices.appendChild(box);
      var cp = document.createElement("button");
      cp.type = "button";
      cp.textContent = "انسخ اسم المستخدم";
      cp.setAttribute("aria-label", "نسخ اسم المستخدم على واتساب");
      cp.addEventListener("click", copyUser);
      $choices.appendChild(cp);
      var vb2 = document.createElement("button");
      vb2.type = "button"; vb2.textContent = "النسخة: " + verText();
      vb2.setAttribute("aria-label", "النسخة الحالية " + verText() + ". اضغط تسمعها");
      vb2.addEventListener("click", function () { say(verSay()); });
      $choices.appendChild(vb2);
      var b = document.createElement("button");
      b.type = "button"; b.textContent = "رجوع";
      b.setAttribute("aria-label", "رجوع لشاشة البداية");
      b.addEventListener("click", function () { resolve(pSay(["about_close"])); });
      $choices.appendChild(b); b.focus();
    });
  });
}


/* ============ الإعدادات: بتتحفظ ============ */
var SET_KEY = "mahal_settings_v1";
/* السرعات: الاسم المسجّل + المعامل الحقيقي. من الأبطأ للأسرع. */
var SPEEDS = [
  { v: 1.0, id: "set_slow", txt: "بطيء" },
  { v: 1.2, id: "set_normal", txt: "عادي" },
  { v: 1.4, id: "set_fast", txt: "سريع" },
  { v: 1.6, id: "set_very_fast", txt: "سريع جداً" }
];
var SPEED_DEFAULT = 1.2;
function speedIdx(v) {
  var best = 0, d = 1e9;
  SPEEDS.forEach(function (x, i) { var n = Math.abs(x.v - v); if (n < d) { d = n; best = i; } });
  return best;
}
function speedName() { return SPEEDS[speedIdx(SET.speed)].txt; }
function volWord(v) { return v <= 0.01 ? "مقفول" : Math.round(v * 100) + "%"; }
/* قواعد الحفظ، لأي حد بيزوّد حقل بعد كده:
   1) كل حقل جديد بيتزوّد بقيمة افتراضية هنا وفي loadSettings، عشان الحفظ القديم يشتغل من غير ترحيل.
   2) مفيش شرط جديد في loadGame: الحفظ القديم بيتحمّل زي ما هو، والناقص بياخد الافتراضي.
   مفيش دالة بتمسح حفظ غير clearSave(true)، واللي بينداها زرار «ابدأ من جديد» بس بعد سؤال. */
var DEFAULTS = { voice: 1.0, sfx: 0.85, music: 0.16, amb: true, quran: false, noise: false,
                 reader: true, narrVoice: true, speed: SPEED_DEFAULT, spd2: true };

var SET = (function () {
  var s = { voice: 1.0, sfx: 0.85, music: 0.16, amb: true, quran: false, noise: false,
            reader: true, narrVoice: true, speed: SPEED_DEFAULT, spd2: true };
  try {
    var raw = localStorage.getItem(SET_KEY);
    if (raw) {
      var j = JSON.parse(raw);
      for (var k in s) if (j[k] !== undefined) s[k] = j[k];
      // إعدادات من نسخة قديمة: سرعتها القديمة هي البطيئة، بنرفعها مرة واحدة
      if (!j.spd2) { s.speed = SPEED_DEFAULT; s.spd2 = true; }
    }
  } catch (e) {}
  return s;
})();

function saveSettings() {
  try { localStorage.setItem(SET_KEY, JSON.stringify(SET)); } catch (e) {}
}

/* ============================================================================
   جدول الاقتصاد — المصدر الوحيد لكل سعر في اللعبة.
   أسعار التجزئة بالجنيه. الباك الحقيقي بيتحط هنا وبس؛ مفيش رقم سعر مكتوب
   في أي مشهد. لو غيّرت رقم هنا، كل حاجة بتتغير معاه: سعر البيع، الفاتورة،
   اليومية، مصاريف البيت.
   ============================================================================ */
var ECON = {
  bread_baladi: 2.00, bread_fino: 2.00, milk: 54.00, milk_loose: 33.00, eggs: 128.00,
  cheese_white: 56.00, cheese_loose: 141.00, cheese_romy: 544.00, ghee: 113.00,
  rice: 37.00, sugar: 34.00, oil_sunflower: 111.00, oil_corn: 132.00,
  tea_arosa: 52.00, tea_40: 11.00, pasta: 24.00, pasta_loose: 28.00,
  tomato_paste: 32.00, flour: 28.00, fava: 64.00, lentils: 70.00,
  tomato: 25.00, potato: 29.00, onion: 22.00,
  water: 11.00, pepsi: 30.00, cola: 32.00, chips: 10.00, biscuit: 2.00,
  persil: 80.00, soap: 14.00, cigs_cleopatra: 48.00, cig_single: 2.40
};
/* سلّة عمو سيد وسلّة أم خالد — أسماء الأصناف بس، السعر بيتحسب من الجدول */
var BASKET = {
  sayed: ["rice", "sugar", "tea_arosa", "soap"],
  huda:  ["cheese_white", "oil_sunflower", "tomato"],
  day:   ["bread_baladi", "milk", "cheese_white", "tomato"]
};
var ECON_FIX = {
  start_money: 300,
  bills: 120,
  day_cost: 60,
  wage_mid: 150,
  wage_high: 220,
  tip: 3,
  rush: 50,
  over_markup: 1.30,
  discount: 0.90,
  // العربية: رقم مقيس، مش مزاج. اللاعب الشاطر بيوصل ١٥٠٠-١٦٠٠ في اليوم الثامن،
  // وبيكسب حوالي ٣٠٠ في اليوم. ٢٥٠٠ معناها العربية في حدود اليوم الـ١٤، بعد إيجار.
  car_price: 2500
};
var ECON_DATE = "2026-12-12";
/* قيمة اللي ناقص في جرد تاني يوم: نفس بضاعة المحل ونفس أسعاره.
   تلات علب شاي + تلات علب جبنة + لبنة. لو الأسعار اتغيرت، الرقم بيتغير معاها. */
function stockShortValue() {
  return 3 * ECON.tea_arosa + 3 * ECON.cheese_loose + 1 * ECON.milk;
}
function itemPrice(id) { return ECON[id] || 0; }
function basketPrice(ids) {
  var t = 0;
  (ids || []).forEach(function (i) { t += itemPrice(i); });
  return t;
}
function roundPrice(v) { return Math.max(1, Math.round(v)); }
function fairPrice(who) { return roundPrice(basketPrice(BASKET[who])); }
function overPrice(who) { return roundPrice(fairPrice(who) * ECON_FIX.over_markup); }
function daySale() { return roundPrice(basketPrice(BASKET.day)); }
/* بيسجّل السعر اللي الزبون دفعه فعلاً، بعد أي خصم أو فصال */
function recordPrice(who, amount) {
  if (!S.priceMemory) S.priceMemory = {};
  S.priceMemory[who] = amount;
  S.lastPrice = { who: who, amount: amount };
  saveGame();
}
/* بينطق سعر: سطر تمهيد + الأرقام + «جنيه» */
function priceIds(leadId, amount) {
  return [leadId].concat(moneyWords(amount)).concat(["egp"]);
}
function priceSay(leadId, amount) {
  return say([leadId].concat(moneyWords(amount)).concat(["egp"]));
}

/* ============ أسعار جديدة من النت ============ */
var PRICES_URL = "prices.json";
var PRICE_KEYS = { applied: "mahal_prices_applied", ignored: "mahal_prices_ignored" };
var PRICES_CHECKED = false;
/* ?prices=test — إشعار وهمي للتجربة، ومش بيكتب أي حاجة في التخزين الحقيقي */
var PRICES_TEST = /[?&]prices=test/.test(location.search);
var PRICES_FAKE = { date: "2099-01-01", items: { milk: 60, bread_baladi: 3 }, changelog: [] };
var ITEM_NAME = {
  bread_baladi: "it_bread", bread_fino: "it_bread", milk: "it_milk",
  cheese_white: "it_cheese", tomato: "it_tomato", tea_40: "it_tea"
};
function priceStore(k) { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } }
function priceStoreSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

function fetchPrices() {
  if (PRICES_TEST) return Promise.resolve(PRICES_FAKE);
  if (TEST) return Promise.resolve(null);
  return new Promise(function (res) {
    var done = false;
    function fin(v) { if (done) return; done = true; res(v); }
    var ctrl = ("AbortController" in window) ? new AbortController() : null;
    var t = setTimeout(function () { if (ctrl) try { ctrl.abort(); } catch (e) {} fin(null); }, 2000);
    try {
      fetch(PRICES_URL + "?t=" + Date.now(), ctrl ? { signal: ctrl.signal, cache: "no-store" } : { cache: "no-store" })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) {
          clearTimeout(t);
          if (!j || typeof j !== "object" || !j.date || !j.items || typeof j.items !== "object") return fin(null);
          fin(j);
        })
        .catch(function () { clearTimeout(t); fin(null); });
    } catch (e) { clearTimeout(t); fin(null); }
  });
}
function priceDiff(items) {
  var out = [];
  Object.keys(items).forEach(function (k) {
    if (ECON[k] === undefined) return;
    var to = Number(items[k]);
    if (!isFinite(to) || to <= 0) return;
    if (Math.abs(to - Number(ECON[k])) > 0.001) out.push({ k: k, from: ECON[k], to: to });
  });
  return out;
}
function priceNotice(j) {
  if (!j) return null;
  if (PRICES_TEST) {
    return { date: j.date, items: j.items, changed: priceDiff(j.items), log: [] };
  }
  if (j.date === ECON_DATE) return null;
  if (priceStore(PRICE_KEYS.applied) === j.date) return null;
  if (priceStore(PRICE_KEYS.ignored) === j.date) return null;
  var changed = priceDiff(j.items);
  var log = (j.changelog && j.changelog.length) ? j.changelog.slice(0, 2) : [];
  if (!changed.length && !log.length) return null;
  return { date: j.date, items: j.items, changed: changed, log: log };
}
function applyPrices(j) {
  Object.keys(j.items).forEach(function (k) {
    var v = Number(j.items[k]);
    if (ECON[k] !== undefined && isFinite(v) && v > 0) ECON[k] = v;
  });
}
function priceNoticeLine(n) {
  var q = ["upd_prices_head"];
  String(n.date).replace(/[^0-9]/g, "").split("").forEach(function (d) { q.push("ver_" + d); });
  var said = 0;
  n.changed.forEach(function (c) {
    if (said >= 3) return;
    var nm = ITEM_NAME[c.k];
    if (!nm) return;
    q.push(nm, "upd_became");
    moneyWords(Math.round(c.to)).forEach(function (x) { q.push(x); });
    q.push("egp");
    said++;
  });
  if (!said || n.changed.length > said) q.push("upd_more");
  return q;
}
function showPriceNotice(n) {
  var q = priceNoticeLine(n);
  if (n.log.length) q.push("upd_game_head");
  return say(q).then(function () {
    if (!n.log.length) return;
    var ids = n.log.filter(function (x) { return LINES[x]; }).slice(0, 2);
    if (ids.length) return say(ids);
  }).then(function () {
    return say(["upd_q"]);
  }).then(function () {
    return choose([
      { label: "حدّث دلوقتي", value: "now" },
      { label: "لاحقاً", value: "later" },
      { label: "الغي", value: "ignore" }
    ]);
  }).then(function (v) {
    if (v === "now") {
      applyPrices(n);
      if (!PRICES_TEST) priceStoreSet(PRICE_KEYS.applied, n.date);
      return say(["upd_apply"]);
    }
    if (v === "ignore") {
      if (!PRICES_TEST) priceStoreSet(PRICE_KEYS.ignored, n.date);
      return say(["upd_ignore"]);
    }
    return say(["upd_later"]);
  });
}
function priceGate() {
  if (PRICES_CHECKED) return Promise.resolve(false);
  PRICES_CHECKED = true;
  return fetchPrices().then(function (j) {
    var n = priceNotice(j);
    if (!n) return false;
    if (PANEL_DEPTH > 0) return false;
    // أول تشغيل: مفيش حفظ ومفيش سعر متطبّق ولا متجاهل قبل كده.
    // مفيش حاجة نسأل عنها لسا، فالأسعار بتتطبّق بهدوء والمباراة بتبدأ.
    var firstRun = false;
    try {
      firstRun = !localStorage.getItem(SAVE_KEY) && !priceStore(PRICE_KEYS.applied) && !priceStore(PRICE_KEYS.ignored);
    } catch (e) { firstRun = false; }
    if (firstRun) {
      applyPrices(n);
      if (!PRICES_TEST) priceStoreSet(PRICE_KEYS.applied, n.date);
      return false;
    }
    return showPriceNotice(n).then(function () { return true; });
  }).catch(function () { return false; });
}

/* ============ لوحة مفتوحة: اليوم يستنى ============ */
var PANEL_DEPTH = 0, PANEL_WAIT = [];
var PENDING_CHOICE = null;   // الاختيار اللي على الشاشة دلوقتي، عشان اللوحة ترجّعه
var SCENE_BEFORE_PANEL = null;   // عنوان المشهد قبل ما اللوحة تفتح
function panelHold() { PANEL_DEPTH++; }
function panelRelease() {
  PANEL_DEPTH = Math.max(0, PANEL_DEPTH - 1);
  if (PANEL_DEPTH) return;
  var w = PANEL_WAIT; PANEL_WAIT = [];
  w.forEach(function (f) { try { f(); } catch (e) {} });
}
function panelFree() {
  if (!PANEL_DEPTH) return Promise.resolve();
  return new Promise(function (r) { PANEL_WAIT.push(r); });
}
/* بيفتح لوحة، وبيسيبها الأول قبل ما يكمّل. مفيش لوحة بتتقفل من غير إطلاق. */
/* اللي بيحصل لما أي لوحة تقفل */
function panelClosed(afterFn) {
  var waiting = PANEL_WAIT.length > 0;
  panelRelease();
  // نرجّع عنوان المشهد، عشان قارئ الشاشة ميعلّقش على اسم اللوحة
  if (SCENE_BEFORE_PANEL) {
    var back = SCENE_BEFORE_PANEL; SCENE_BEFORE_PANEL = null;
    setScene(back);
  }
  // فيه اختيار كان على الشاشة: بنرجّعه مكانه، مش بنروح لشاشة البداية
  if (PENDING_CHOICE) { try { PENDING_CHOICE(); } catch (e) {} return; }
  if (PANEL_PARKED) { var pk = PANEL_PARKED; PANEL_PARKED = null; try { pk(); } catch (e) {} return; }
  // فيه حاجة مستنية القفل: هتكمّل لوحدها
  if (waiting) return;
  if (afterFn) { try { afterFn(); } catch (e) {} }
}

var PANEL_PARKED = null;
function openPanel(sceneFn, afterFn) {
  panelHold();
  if (!SCENE_BEFORE_PANEL) SCENE_BEFORE_PANEL = $scene.textContent;
  // زراير الشاشة اللي فاتت بتتشال قبل ما اللوحة تبدأ: مفيش زرار قديم شغال تحتها
  $choices.innerHTML = "";
  NOTICE_CANCEL = true;   // إشعار التحديث بيسكت لو اللاعب فتح لوحة في نصه
  // الكلام الشغال بيتقطع: اللوحة هي اللي بتتكلم لوحدها
  stopVoice();
  SKIP_TOKEN++;
  GATE_CANCEL = true;
  if (PENDING_CHOICE) { PANEL_PARKED = PENDING_CHOICE; PENDING_CHOICE = null; }
  var done = false;
  function end() {
    if (done) return; done = true;
    panelClosed(afterFn);
  }
  var p;
  try { p = sceneFn(); } catch (e) { end(); throw e; }
  if (p && p.then) p.then(end, end); else end();
  return p;
}

/* كلام اللوحة مش بيتقفل بالبوابة، وكلام اللعبة بيتقفل */
var PANEL_SPEAK = 0;
function pSay(ids) {
  PANEL_SPEAK++;
  var p = say(ids);
  function dec() { PANEL_SPEAK = Math.max(0, PANEL_SPEAK - 1); }
  p.then(dec, dec);
  return p;
}

/* ============ حفظ اللعبة ============ */
var SAVE_KEY = "mahal_save_v1";
function saveGame() {
  // بنحفظ من أول ما اليوم يبدأ، والحفظ بيوصف أول اليوم
  if (!S || !S.started || !S.day || S.day < 1) return;
  if (!S.cal || !S.priceMemory) return;
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) {}
}
function loadGame() {
  try {
    var raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    var j = JSON.parse(raw);
    if (!j || !j.started || !j.day || j.day < 1) return null;
    if (!j.cal || !j.priceMemory) return null;
    if (j.over) return null;        // جلسة خلصت: مش بنرجعها، بنبدأ من الأول
    return j;
  } catch (e) { return null; }
}
/* المسح مش بيحصل غير لما حد يطلبه بصراحة: clearSave(true) */
function clearSave(confirmed) {
  if (confirmed !== true) return false;
  try {
    var kill = [];
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i);
      if (k && k.indexOf("mahal_") === 0 && k !== SET_KEY) kill.push(k);
    }
    kill.forEach(function (k) { try { localStorage.removeItem(k); } catch (e) {} });
  } catch (e) {}
  return true;
}

/* يطبّق الإعدادات على التشغيل */
function applySettings() {
  rate = SET.speed;
  applyLevels();
  var r = document.getElementById("b-rate");
  if (r) {
    r.textContent = "السرعة: " + speedName();
    r.setAttribute("aria-label", "سرعة الكلام، دلوقتي " + speedName() + ". اضغط تغيّرها");
  }
}

function volName(v) {
  if (v <= 0.01) return "set_off";
  if (v >= 0.95) return "set_more";
  if (v <= 0.4) return "set_less";
  return "set_on";
}

var RESTARTED = false;
/* لوحة السرعة: بتقول السرعة الحالية، وبتسمّع السرعة الجديدة على طول */
var SPEED_PAINT = null;
function speedStep(d) {
  var i = speedIdx(SET.speed) + d;
  if (i < 0) { pSay(["spd_min"]); return; }
  if (i > SPEEDS.length - 1) { pSay(["spd_max"]); return; }
  SET.speed = SPEEDS[i].v; SET.spd2 = true; saveSettings(); applySettings();
  announce("سرعة الكلام: " + SPEEDS[i].txt);
  if (SPEED_PAINT) SPEED_PAINT(d > 0 ? 0 : 1);
  return pSay([SPEEDS[i].id]).then(function () { return pSay(["set_sample"]); });
}
function enterSpeed(onBack) {
  function mk(t, l, f) {
    var b = document.createElement("button");
    b.type = "button"; b.textContent = t;
    b.setAttribute("aria-label", l);
    b.addEventListener("click", f);
    return b;
  }
  function paintSp(keep) {
    $choices.innerHTML = "";
    $choices.appendChild(mk("أسرع", "أسرع. سرعة الكلام دلوقتي " + speedName(), function () { speedStep(1); }));
    $choices.appendChild(mk("أبطأ", "أبطأ. سرعة الكلام دلوقتي " + speedName(), function () { speedStep(-1); }));
    $choices.appendChild(mk("تمام", "تمام، ارجع", function () { if (onBack) onBack(); }));
    var list = $choices.querySelectorAll("button");
    var f = list[Math.min(keep || 0, list.length - 1)];
    if (f) f.focus();
  }
  SPEED_PAINT = paintSp;
  paintSp(0);
  return pSay(["set_speed"])
    .then(function () { return pSay([SPEEDS[speedIdx(SET.speed)].id]); })
    .then(function () { return pSay(["set_sample"]); });
}

function settingsScene() {
  setScene("الإعدادات");
  return new Promise(function (resolve) {
    function mk(text, label, fn) {
      var b = document.createElement("button");
      b.type = "button"; b.textContent = text;
      b.setAttribute("aria-label", label);
      b.addEventListener("click", fn);
      return b;
    }
    function focusIdx(i) {
      var list = $choices.querySelectorAll("button");
      if (!list.length) return;
      var f = list[Math.min(i || 0, list.length - 1)];
      if (f) f.focus();
    }
    function closeSettings() {
      SKIP_TOKEN++;            // كلام اللوحة اللي فاضل بيتلغي، وبعدها سطر القفل
      $choices.innerHTML = "";
      if (ON_GATE) { GATE_PREFIX = ["set_close"]; resolve(); }
      else { pSay(["set_close"]).then(function () { resolve(); }); }
    }
    /* الزراير بتترسم على طول والكلام بعدها: مفيش زرار قديم بيفضل شغال */
    function paint(keep) {
      $choices.innerHTML = "";
      [
        { k: "voice", n: "صوت الكلام", a: "ضبط صوت الكلام" },
        { k: "sfx", n: "المؤثرات", a: "ضبط صوت المؤثرات" },
        { k: "music", n: "الموسيقى", a: "ضبط الموسيقى" }
      ].forEach(function (it, i) {
        var v = volWord(SET[it.k]);
        $choices.appendChild(mk(
          (i + 1) + ". " + it.n + ": " + v,
          "اختيار " + (i + 1) + ": " + it.a + ". القيمة الحالية " + v,
          function () { enterLevel(it.k, function () { paint(i); }); }
        ));
      });
      $choices.appendChild(mk(
        "4. سرعة الكلام: " + speedName(),
        "اختيار 4: سرعة الكلام، دلوقتي " + speedName() + ". اضغط تغيّرها",
        function () { enterSpeed(function () { paint(3); }); }
      ));
      $choices.appendChild(mk(
        "5. خيارات تانية",
        "اختيار 5: خيارات تانية. صوت المكان، والنسخة، والبداية من جديد",
        function () { paint2(); }
      ));
      $choices.appendChild(mk(
        "6. صوت المحل",
        "اختيار 6: صوت المحل. اللي شغال في المحل، تقدر تقفله وتشغله",
        function () { paintShop(0); }
      ));
      $choices.appendChild(mk("7. رجوع", "اختيار 7: رجوع", closeSettings));
      if (keep !== null && keep !== undefined) focusIdx(keep);
    }
    function paintShop(keep) {
      $choices.innerHTML = "";
      function st(v) { return v ? "شغال" : "مقفول"; }
      $choices.appendChild(mk(
        "المحل: " + st(SET.amb),
        "صوت الشارع والمحل، دلوقتي " + st(SET.amb) + ". اضغط تغيّره",
        function () {
          SET.amb = !SET.amb; saveSettings();
          if (!SET.amb) { ambStop("amb_shop"); ambStreetStop(); ambStop("rain"); }
          announce("صوت الشارع والمحل: " + st(SET.amb));
          paintShop(0);
          pSay([SET.amb ? "set_amb" : "set_off"]);
        }
      ));
      $choices.appendChild(mk(
        "القرآن: " + st(SET.quran),
        "القرآن في المحل، دلوقتي " + st(SET.quran) + ". اضغط تغيّره",
        function () {
          SET.quran = !SET.quran; saveSettings();
          if (!SET.quran) quranOff();
          announce("القرآن في المحل: " + st(SET.quran));
          paintShop(1);
          pSay([SET.quran ? "qur_on" : "qur_off"]);
        }
      ));
      $choices.appendChild(mk(
        "الصوت الهادي: " + st(SET.noise),
        "الصوت الهادي في المحل، دلوقتي " + st(SET.noise) + ". اضغط تغيّره",
        function () {
          SET.noise = !SET.noise; saveSettings();
          if (SET.noise) { if (PHASE === "day") amb("noise_shop"); }
          else { ambStop("noise_shop"); }
          announce("الصوت الهادي في المحل: " + st(SET.noise));
          paintShop(2);
          pSay([SET.noise ? "set_amb" : "set_off", "set_saved"]);
        }
      ));
      $choices.appendChild(mk("رجوع", "رجوع للإعدادات", function () { paint(5); }));
      focusIdx(keep || 0);
      pSay(["shop_ctl"]);
    }
    function paint2() {
      $choices.innerHTML = "";
      $choices.appendChild(mk(
        "صوت المكان: " + (SET.amb ? "شغال" : "مقفول"),
        "صوت الشارع والمحل، دلوقتي " + (SET.amb ? "شغال" : "مقفول"),
        function () {
          SET.amb = !SET.amb; saveSettings();
          announce("صوت المكان: " + (SET.amb ? "شغال" : "مقفول"));
          paint2();
          pSay([SET.amb ? "set_amb" : "set_off", "set_saved"]);
        }
      ));
      $choices.appendChild(mk(
        "النسخة: " + verText(),
        "النسخة الحالية " + verText() + ". اضغط تسمعها",
        function () { say(verSay()); }
      ));
      $choices.appendChild(mk(
        "الراوي: " + (SET.narrVoice === false ? "مقفول" : "شغال"),
        "الراوي اللي بيحكي الحكاية، دلوقتي " + (SET.narrVoice === false ? "مقفول" : "شغال") + ". اضغط تغيّره",
        function () {
          SET.narrVoice = (SET.narrVoice === false); saveSettings();
          announce("الراوي: " + (SET.narrVoice === false ? "مقفول" : "شغال"));
          paint2();
          pSay([SET.narrVoice === false ? "set_narr_off" : "set_narr_on"]);
        }
      ));
      $choices.appendChild(mk(
        "الصوت اللي بيقرا: " + (SET.reader === false ? "مقفول" : "شغال"),
        "الصوت اللي بيقرا الاختيارات والزرارين، دلوقتي " + (SET.reader === false ? "مقفول" : "شغال") + ". اضغط تغيّره",
        function () {
          SET.reader = (SET.reader === false); saveSettings();
          announce("الصوت اللي بيقرا: " + (SET.reader === false ? "مقفول" : "شغال"));
          paint2();
          pSay([SET.reader === false ? "set_read_off" : "set_read_on"]);
        }
      ));
      $choices.appendChild(mk(
        "دوّر على تحديث",
        "دوّر على تحديث. لو فيه نسخة جديدة هيعرضها عليك",
        function () {
          announce("بدوّر على تحديث");
          pSay(["upd_chk"]).then(function () { return checkUpdate(); }).then(function () {
            if (UPD.state === "available") { paint2(); pSay(["upd_found"]); return; }
            if (UPD.state === "offline") { paint2(); pSay(["upd_offline"]); return; }
            paint2(); pSay(["upd_latest"]);
          });
        }
      ));
      if (UPD.state === "available") {
        $choices.appendChild(mk(
          "حدّث اللعبة دلوقتي",
          "حدّث اللعبة دلوقتي. هتحمّل وتفتح لوحدها",
          function () { applyUpdate(); }
        ));
      }
      if (S && S.day >= 1) {
        $choices.appendChild(mk(
          "ابدأ من جديد",
          "ابدأ لعبة جديدة من الأول. ده هيمسح التقدم الحالي",
          function () { restartAsk(); }
        ));
      }
      $choices.appendChild(mk("رجوع", "رجوع للإعدادات", function () { paint(4); }));
      focusIdx(0);
    }
    function restartAsk() {
      $choices.innerHTML = "";
      $choices.appendChild(mk(
        "أيوة، امسح كل حاجة",
        "أيوة، امسح كل التقدم وابدأ من الأول",
        function () {
          RESTARTED = true; PENDING_CHOICE = null; PANEL_PARKED = null;
          clearSave(true);
          S = newState(); S.started = true;
          $choices.innerHTML = "";
          pSay(["rs_restart_ok"]).then(function () { $choices.innerHTML = ""; resolve(); });
        }
      ));
      $choices.appendChild(mk("لأ، رجوع", "لأ، رجوع من غير ما نمسح حاجة", function () { paint2(); }));
      focusIdx(1);
      pSay(["rs_restart_q"]);
    }
    function levelName(k) { return k === "voice" ? "صوت الكلام" : (k === "sfx" ? "المؤثرات" : "الموسيقى"); }
    function levelId(k) { return k === "voice" ? "set_voice" : (k === "sfx" ? "set_sfx" : "set_music"); }
    function levelDemo(k) {
      if (k === "voice") return pSay(["set_sample"]);
      if (k === "sfx") { sfx("chime_good"); return null; }
      return null;
    }
    /* أعلى / أوطى: بيقول الاتجاه، وبعدها بيدوقه الصوت الجديد بنفسه */
    function levelStep(k, d, repaint) {
      var steps = [0.25, 0.5, 0.75, 1.0];
      var i = 0, best = 1e9;
      steps.forEach(function (v, j) { if (Math.abs(v - SET[k]) < best) { best = Math.abs(v - SET[k]); i = j; } });
      var j = i + d;
      if (j < 0 || j > steps.length - 1) { pSay([d > 0 ? "set_more" : "set_less"]); return; }
      SET[k] = steps[j]; saveSettings();
      announce(levelName(k) + ": " + volWord(SET[k]));
      if (repaint) repaint(d > 0 ? 0 : 1);
      pSay([d > 0 ? "set_more" : "set_less"]).then(function () { return levelDemo(k); });
    }
    function enterLevel(k, onBack) {
      function paintLv(keep) {
        $choices.innerHTML = "";
        $choices.appendChild(mk("أعلى", "أعلى. " + levelName(k) + "، دلوقتي " + volWord(SET[k]),
          function () { levelStep(k, 1, paintLv); }));
        $choices.appendChild(mk("أوطى", "أوطى. " + levelName(k) + "، دلوقتي " + volWord(SET[k]),
          function () { levelStep(k, -1, paintLv); }));
        $choices.appendChild(mk("تمام", "تمام، ارجع", onBack));
        focusIdx(keep || 0);
      }
      paintLv(0);
      pSay([levelId(k)]).then(function () { return levelDemo(k); });
    }
    paint(null);
    try { $scene.focus(); } catch (e) {}
    pSay(["set_open", "set_menu"]).then(function () {
      if (document.activeElement === $scene || document.activeElement === document.body) focusIdx(0);
    });
  });
}

/* ============ نسخ اسم المستخدم ============ */
function copyUser() {
  var txt = WA_USER;
  function ok() { pSay(["copy_ok"]); announce("اتنسخ"); }
  function bad() { pSay(["copy_no"]); announce("مقدرتش أنسخ"); }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(txt).then(ok).catch(function () { fallback(); });
    return;
  }
  fallback();
  function fallback() {
    try {
      var ta = document.createElement("textarea");
      ta.value = txt;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      var done = document.execCommand("copy");
      document.body.removeChild(ta);
      if (done) ok(); else bad();
    } catch (e) { bad(); }
  }
}


/* ============ ميكانيكا الإحساس: مكاسب وهروب واقتراب ============ */
var GOAL = 1200;          // هدف المحل الكبير

/* مكسب صغير مش متوقع — بيحصل أحياناً، مش كل يوم */
function smallWin() {
  musicBit("mx_win");
  var r = Math.random();
  if (r < 0.18) { S.money += 1;  updMeters(); return say(["rw_tip"]); }   // السطر بيقول جنيه، فجنيه
  if (r < 0.30) { S.money += 40; S.rep = clampRep(S.rep + 3); updMeters(); return say(["rw_rush"]); }
  if (r < 0.42) { S.rep = clampRep(S.rep + 4); updMeters(); return say([isPresent("sayed") ? "rw_gift" : "rw_gift2"]); }
  return say(["rw_quiet"]);
}

/* هروب من خسارة — بيظهر لما تكون سمعتك كويسة أو اتعلمت */
function nearMiss() {
  if (S.rep >= 55 && Math.random() < 0.5) {
    return say(["nm_caught"]);
  }
  if (S.fam >= 50 && Math.random() < 0.4) {
    S.rep = clampRep(S.rep + 2); updMeters();
    return say(["nm_customer"]);
  }
  return Promise.resolve();
}

/* إحساس الاقتراب — بيتقاس بالفلوس والسمعة مع بعض */
function approachLine() {
  var p = Math.min(1, (S.money / GOAL) * 0.6 + (S.rep / 100) * 0.4);
  if (p >= 0.7) return say(["ap_close"]);
  if (p >= 0.35) return say(["ap_mid"]);
  return say(["ap_far"]);
}

/* اختياراتك القديمة بترجع تبان */
function callbackLine() {
  if (S.flags.emp) return say(["cb_emp"]);
  if (S.overHuda) return say(["cb_price_over"]);
  if (S.flags.familyHonest) return say(["cb_home"]);
  if (S.priceMemory.huda === 10) return say(["cb_price_fair"]);
  return Promise.resolve();
}

function wait(ms) { if (TEST) ms = 0; return new Promise(function (r) { setTimeout(r, ms); }); }
var HAVE = {};
(function () {
  var h = (window.MANIFEST && window.MANIFEST.have) || [];
  for (var i = 0; i < h.length; i++) HAVE[h[i]] = 1;
})();
function lineHasAudio(id) { return !!HAVE[id]; }
/* الراوي التاني: لو اللاعب ولد وفيه تسجيل بصوت الراجل، بنستخدمه */
var MALE_STORY_READY = false;   // مفيش تسجيلات حكاية بصوت راجل. الراجل مايتشغّلش نصّه.
function narratorAlt() {
  if (!MALE_STORY_READY) return false;   // لحد ما الراوي الراجل يتسجّل كله، ليدا بس
  if (SET && SET.narr === "f") return false;
  if (SET && SET.narr === "m") return true;
  return !!(S && S.gender === "m");
}
/* سطور الواجهة: الاختيارات والزرارين والإعدادات. دي «قارئ الأزرار».
   الباقي كله حكاية، وده «الراوي». */
function isUiId(id) {
  return /^(ch_|opt_|set_|ver_|gate_|about_|nb_|shop_ctl|qur_)/.test(id);
}
function narratorId(id) {
  if (!narratorAlt()) return id;
  var alt = "nv2_" + id;
  return lineHasAudio(alt) ? alt : id;
}
/* المقاطع اللي بتوصل ورا بعض زي كلمة واحدة: العشرات والوحدات بس.
   الأرقام المفردة (ver_) بتتقري واحدة ورا واحدة، كل واحدة تستنى التانية تخلص. */
function isNumId(id) {
  return /^num_/.test(id);
}
function lineText(id) { var L = LINES[id]; return L ? L.t : ""; }

function speak(id, gen) {
  id = narratorId(id);
  // المفتاحين: الراوي بيقفل الحكاية، وقارئ الأزرار بيقفل الواجهة
  if (SET.narrVoice === false && !isUiId(id)) { if (window.__ev) window.__ev.push("mute:" + id); return Promise.resolve(); }
  // مفتاح الإعدادات لازم يردّ دايماً، حتى لو قارئ الأزرار مقفول: اللاعب لازم يسمع إن المفتاح اتغيّر
  if (SET.reader === false && isUiId(id) && !/^set_/.test(id)) { if (window.__ev) window.__ev.push("ui-mute:" + id); return Promise.resolve(); }
  touchAct();
  if (gen !== undefined && gen !== SKIP_TOKEN) { return Promise.resolve(); }
  SPEAKING++;
  duck(true);
  var T0=Date.now();
  if (window.__dbg) window.__dbg.push("speak:" + id);
  if (stopFlag) { SPEAKING--; return Promise.resolve(); }
  var txt = lineText(id);
  if (window.__ids) { window.__ids.push(id); if (window.__uniq) window.__uniq[id] = 1; }
  if (!txt) {
    // النص مش في المانيفست، بس ممكن الملف الصوتي يكون موجود: بنجربه
    lastSound = { type: "line", id: id };
    if (!BANK[id]) {
      var el0 = new Audio("audio/" + id + AUDIO_EXT[0]);
      el0.preload = "auto";
      BANK[id] = { el: el0, ready: false, failed: false, idx: 0, srcSet: true, kind: "line" };
      el0.load();
    }
    return playSlot(id, false).then(function (ok) {
      SPEAKING--; duckIdle();
      if (!ok && window.__missing) window.__missing.push(id);
      return;
    });
  }
  lastSound = { type: "line", id: id };
  if (S && S.log) { S.log.push(id); if (S.log.length > 10) S.log.shift(); }   // i_05 بيقول آخر عشرة
  if (!BANK[id]) { makeSlot(id); }   // مفيش سлот؟ بنعمله، مش بنسيب السطر يتقال كنص
  return playSlot(id, false).then(function (ok) {
    SPEAKING--; duckIdle();
    if (window.__lat) window.__lat.push([id, Date.now()-T0, ok?1:0]);
    if (ok) return;
    announce(txt);
    return wait(Math.max(1000, txt.length * 70));
  });
}

/* سلسلة مؤثرات: كل صوت بيبدأ بعد فاصل ثابت، والكلام بيمشي وراها
   على طول. مفيش استناه لحدث «ended»، فمستحيل تعلّق السلسلة. */
function sfxRun(list, gap) {
  gap = gap || 900;
  var p = Promise.resolve();
  list.forEach(function (n) {
    p = p.then(function () { sfx(n); return wait(gap); });
  });
  return p;
}

/* الشارع بيتغير: الصبح غير الضهر غير آخر النهار غير المطرة */
var STREET_CUR = null;
var PHASE = "day";
/* مين نزل النهاردة: أي سطر بيسمّي حد لازم يكون موجود */
var PRES = {};
function present(who) { PRES[who] = 1; }
function isPresent(who) { return !!PRES[who]; }
function streetPick() {
  var w = (S.flags && S.flags.weather) || "clear";
  if (PHASE === "morning") return "amb_st_morning";
  if (PHASE === "night") return "amb_st_night";
  if (PHASE === "evening") return "amb_st_evening";
  if (w === "rain") return "amb_st_rain";
  if (w === "cold") return "amb_st_cold";
  if (w === "heat") return "amb_st_heat";
  // النهار: بديلين بيتنوّعوا باليوم
  return (S.day % 3 === 0) ? "amb_st_day2" : "amb_street";
}
function ambStreet() {
  var want = streetPick();
  if (window.__ev) window.__ev.push("bed:" + want);
  if (STREET_CUR === want) return Promise.resolve();
  if (STREET_CUR) ambStop(STREET_CUR);
  STREET_CUR = want;
  return amb(want);
}
function ambStreetStop() {
  if (STREET_CUR) { ambStop(STREET_CUR); STREET_CUR = null; }
}

/* خلفية بتلف: بتشتغل وترجع على طول، مش بتستنى تخلص */
var AMB = {};
function amb(name) {
  touchAct(); touchSfx();
  if (stopFlag) return Promise.resolve();
  if (!SET.amb) return Promise.resolve();
  var e = SFX[name];
  if (!e) return Promise.resolve();
  var a = AMB[name];
  if (!a) {
    a = new Audio(sfxFile(name));
    a.loop = true;
    a.preload = "auto";
    AMB[name] = a;
  }
  a.volume = Math.min(1, SET.sfx * (e.g === undefined ? 1 : e.g));
  a.__base = a.volume;
  applyLevels();
  if (name === "amb_shop") {
    quranOn(); PHASE = "day";
    if (SET.noise) amb("noise_shop");
  }
  if (!a.paused && a.currentTime > 0) return Promise.resolve();
  try { var pr = a.play(); if (pr && pr.catch) pr.catch(function () {}); } catch (err) {}
  return Promise.resolve();
}
function ambStop(name) {
  if (name === "amb_shop") { quranOff(); ambStop("noise_shop"); }
  var a = AMB[name];
  if (a) { try { a.pause(); a.currentTime = 0; } catch (e) {} }
}
function ambStopAll() {
  Object.keys(AMB).forEach(function (k) { ambStop(k); });
  STREET_CUR = null;                   // عشان الشارع يرجع يشتغل بعد كده
}
/* المشاهد اللي صوت المكان مابيشتغلش فيها: برة المحل */
var AMB_OFF = {};
["سوبر ماركت بالصوت","البداية","خريطة العالم","اسمك","عندك كام سنة","ذكر ولا أنثى","طبعك",
 "البيت","الليل","تقرير اليوم","دفتر المحل","الإعدادات","أيام جاية","اليوم التاني",
 "نتيجة التحقيق","مصاريف الشهر","نهاية الجلسة","عن اللعبة"].forEach(function (t) { AMB_OFF[t] = 1; });

function sfx(name) {
  touchAct(); touchSfx();
  if (stopFlag) return Promise.resolve();
  if (!SET.amb && (name === "amb_shop" || isStreetBed(name) || name === "rain")) return Promise.resolve();
  lastSound = { type: "sfx", id: name };
  if (!BANK[name]) {
    var el = new Audio(sfxFile(name));
    el.preload = "auto";
    BANK[name] = { el: el, ready: false, failed: false, idx: 0, srcSet: true, kind: "sfx", gain: sfxGain(name) };
    el.load();
  }
  return playSlot(name, true).then(function () {});
}

var SPEECH_CHAIN = Promise.resolve();
function say(ids) {
  if (RUN_OVER) return Promise.resolve();
  if (PANEL_DEPTH > 0 && !PANEL_SPEAK) {
    // سقف للانتظار: لو اللوحة ما اتقفلتش في ٤ ثواني، الكلام بيكمّل
    var free = panelFree();
    var cap = new Promise(function (r) { setTimeout(r, 4000); });
    return Promise.race([free, cap]).then(function () { return say(ids); });
  }
  var mine = SPEECH_CHAIN.then(function () { return sayNow(ids); },
                                function () { return sayNow(ids); });
  SPEECH_CHAIN = mine.catch(function () {});
  return mine;
}
function sayNow(ids) {
  var q = [].concat(ids);
  if (PENDING_SCENE) { q = [PENDING_SCENE].concat(q); PENDING_SCENE = null; }
  var gen = SKIP_TOKEN;   // التخطي بيقطع الجولة دي بس
  prefetch(q.slice(0, 6));   // الجولة كلها بتتجاب وهي بتتكلم
  var p = Promise.resolve();
  q.forEach(function (id) { p = p.then(function () { return speak(id, gen); }); });
  return p;
}

/* حكي من غير ما يعدّي سطرين ورا بعض: كل جولة سطرين، وبعدهم ضغطة «كمّل» */
function narr(parts, label, tailPress, maxIds){
  var q = [].concat(parts).map(function(p){ return [].concat(p); })
            .filter(function(p){ return p.length; });
  var cap = maxIds || 4;
  var tailFired = false;
  function step(){
    if(!q.length && !PENDING_SCENE) return Promise.resolve();
    var chunk=[], n=0, big=false, extra=false;
    if (PENDING_SCENE) { chunk.push(PENDING_SCENE); PENDING_SCENE=null; n=1; }
    while (q.length) {
      var part=q.shift();
      if (n === 0) { chunk=chunk.concat(part); n+=part.length; big = part.length >= 3; continue; }
      if (n < cap && n + part.length <= cap) { chunk=chunk.concat(part); n+=part.length; continue; }
      // سطر طويل (زي مبلغ) وبعده سطر قصير: يروحوا مع بعض من غير ضغطة
      if (big && !extra && part.length <= 2) { chunk=chunk.concat(part); n+=part.length; extra=true; continue; }
      q.unshift(part); break;
    }
    if (q.length) prefetch([].concat(q[0], q[1] || []).slice(0, 6));
    return say(chunk).then(function(){
      var last = (!q.length && !PENDING_SCENE);
      var more = !last || (tailPress && !tailFired);
      if (!more) return null;
      if (last) tailFired = true;
      return nextBtn(label||"كمّل").then(step);
    });
  }
  return step();
}

var $hdr=document.getElementById("hdr"), $scene=document.getElementById("scene"),
    $narr=document.getElementById("narration"), $choices=document.getElementById("choices"),
    $status=document.getElementById("status");
var GAME_NAME = "سوبر ماركت بالصوت";
/* كلام كل اختيار في النبضات: النص -> السطر المسجّل */
var LABEL_SAY = {
  "أقوم على طول":"opt_01",
  "خمس دقايق كمان":"opt_02",
  "قميص مكوي":"opt_03",
  "تيشرت":"opt_04",
  "أبوك":"opt_05",
  "أمك":"opt_06",
  "أرفعها دلوقتي":"opt_07",
  "أستنى شوية":"opt_08",
  "أولّع النور كله":"opt_09",
  "أولّع نصه":"opt_10",
  "الرف اللي قدام":"opt_11",
  "المخزن":"opt_12",
  "أسلم عليه":"opt_13",
  "أستناه يتكلم":"opt_14",
  "أثبت على السعر":"opt_15",
  "أنزّل شوية":"opt_16",
  "أوزن بالظبط":"opt_17",
  "أقدّر بالعين":"opt_18",
  "آخدها بإيدي":"opt_19",
  "أستنى يحطها":"opt_20",
  "أستقبله على طول":"opt_21",
  "أخلّص اللي في إيدي":"opt_22",
  "أقفل دلوقتي":"opt_23",
  "أعدّها":"opt_24",
  "أسيبها لبكرة":"opt_25",
  "اللي قاعد":"opt_26",
  "اللي في المطبخ":"opt_27"
,
  "أفاصل معاه":"opt_28",
  "أوافق على طول":"opt_29",
  "أرفض":"opt_30",
  "أكمّل لوحدي النهاردة":"opt_31",
  "أند على حد في الشارع":"opt_32",
  "أكلّم قريبي":"opt_33",
  "أسأل زبون":"opt_34",
  "أدوّر بنفسي":"opt_35",
  "واحد عايز شغل — اتكلم معاه":"opt_36",
  "معايا كام؟":"opt_37",
  "إيه الناقص في المخزن؟":"opt_38",
  "مين زعلان مني؟":"opt_39",
  "إيه اللي حصل امبارح؟":"opt_40",
  "اقفل الدفتر":"opt_41",
  "الغي":"opt_42",
  "لاحقاً":"opt_43",
  "حدّث دلوقتي":"opt_44",
  "عشرين سنة":"opt_45",
  "خمسة وعشرين":"opt_46",
  "أكبر":"opt_47",
  "تلاتين":"opt_48",
  "خمسة وتلاتين":"opt_49",
  "أربعين":"opt_50",
  "خمسة وأربعين":"opt_51",
  "خمسين":"opt_52",
  "خمسة وخمسين":"opt_53",
  "ستين":"opt_54",
  "نفس سعر عمو سيد":"opt_55",
  "تزوّد عليها":"opt_56"};
var SCENE_SAY = {
  "البداية":"scn_start", "خريطة العالم":"scn_map", "اسمك":"scn_name",
  "عندك كام سنة":"scn_age", "ذكر ولا أنثى":"scn_gender", "طبعك":"scn_temper",
  "الصبح":"scn_morning", "البيت":"scn_home", "الطلبية":"scn_order",
  "تقرير اليوم":"scn_report", "الليل":"scn_night", "دفتر المحل":"scn_book",
  "الإعدادات":"scn_settings", "أيام جاية":"scn_next", "اليوم التاني":"scn_day2",
  "نتيجة التحقيق":"scn_check", "مصاريف الشهر":"scn_bills", "نهاية الجلسة":"scn_end"
};
var PENDING_SCENE = null, LAST_SCENE = "";
function setScene(t){
  $scene.textContent=t; $hdr.textContent=t;
  document.title = (t === GAME_NAME) ? GAME_NAME : (t + " — " + GAME_NAME);
  // اسم المكان بيتقال أول ما ييجي كلام، عشان يعرف هو فين
  if (t !== LAST_SCENE) {
    LAST_SCENE = t;
    if (SCENE_SAY[t]) PENDING_SCENE = SCENE_SAY[t];
    // صوت الشارع والمحل بيقف أول ما نخرج من المحل، وأول ما نرجع للبوابة
    if (AMB_OFF[t]) ambStopAll();
  }
  // التركيز مايفضلش على الصفحة نفسها بعد قرار
  if (document.activeElement === document.body && $scene.focus) { try { $scene.focus(); } catch (e) {} }
}
var LAST_ACT = Date.now(), LAST_SFX = Date.now(), WD_SHOWN = false;
function touchAct(){ LAST_ACT = Date.now(); WD_SHOWN = false; }
function touchSfx(){ LAST_SFX = Date.now(); WD_SHOWN = false; }
/* فيه صوت بيتسمع دلوقتي؟ (الخلفيات اللي بتلف مابتتحسبش: هي مش حدث) */
function audioAlive(){
  var k;
  for (k in BANK) {
    if (BEDS[k]) continue;
    var e = BANK[k] && BANK[k].el;
    if (e && !e.paused && !e.ended && e.currentTime > 0) return true;
  }
  if (BIT.el && !BIT.el.paused) return true;
  if (QUR.el && !QUR.el.paused) return true;
  return false;
}
function watchdog(){
  if (PANEL_DEPTH > 0 || ON_GATE || logOpen) return;
  if (SPEAKING > 0 || CHOICE_READING) return;
  if ($choices.querySelector("button") || $choices.querySelector("input")) return;
  // مش واقف طول ما فيه صوت شغال، ومش بنعدّ السكوت غير لما كل حاجة تسكت
  if (audioAlive()) { LAST_ACT = Date.now(); return; }
  if (Date.now() - LAST_ACT < 12000) return;
  if (WD_SHOWN) return;
  WD_SHOWN = true;
  if (window.__wd) window.__wd.push(document.getElementById("scene").textContent);
  say(["wd_wait"]);
  var b = document.createElement("button");
  b.type = "button"; b.textContent = "كمّل";
  b.setAttribute("aria-label", "كمّل");
  b.addEventListener("click", function(){
    $choices.innerHTML = ""; SKIP_TOKEN++; touchAct();
    if (PENDING_CHOICE) { try { PENDING_CHOICE(); } catch (e) {} }
  });
  $choices.appendChild(b); b.focus();
}
setInterval(watchdog, 700);
/* قارئ الشاشة مايتكلمش فوق صوت اللعبة: الإعلان بيتسجّل، وبيتقال بس لما تكون ساكتة */
function announce(m){
  if (SET.reader === false) return;     // الصوت اللي بيقرا مقفول
  $status.textContent="";
  if (SPEAKING > 0 || audioAlive()) return;
  setTimeout(function(){ if (SPEAKING > 0) return; $status.textContent=m; }, 30);
}
function repWord(v){ if(v>=75)return "عالية"; if(v>=55)return "كويسة"; if(v>=40)return "متوسطة"; if(v>=25)return "ضعيفة"; return "وحشة"; }
function repId(v){ if(v>=75)return "rep_high"; if(v>=55)return "rep_ok"; if(v>=40)return "rep_mid"; if(v>=25)return "rep_low"; return "rep_bad"; }
/* حالة اللاعب بالصوت: مفتاح «س» */
function stateSay(){
  var q = ["st_lead", "rs_money"].concat(moneyWords(Math.max(0, S.money|0))).concat(["egp"]);
  q = q.concat(["st_rep", repId(S.rep), "st_energy"]);
  q = q.concat(moneyWords(Math.max(0, S.energy|0)));
  return say(q);
}
var MONTHS=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
function dateStr(c){ return c.d+" "+MONTHS[c.m-1]+" "+c.y; }
function updMeters(){
  document.getElementById("m-money").textContent="فلوس: "+S.money+" جنيه";
  document.getElementById("m-rep").textContent="سمعة: "+repWord(S.rep);
  document.getElementById("m-fam").textContent="بيت: "+repWord(S.fam);
  var e=document.getElementById("m-energy"); if(e) e.textContent="طاقة: "+S.energy;
  saveGame();
  document.getElementById("m-date").textContent=dateStr(S.cal);
}
/* بيقرا الاختيارات: رقم، وبعده كلامه. لو مفيش تسجيل، بيتكلم بصوت بديل */
function speakLabel(text){
  return new Promise(function(res){
    var done=false, fin=function(){ if(done)return; done=true; res(); };
    try {
      if (window.speechSynthesis && text) {
        var vs=window.speechSynthesis.getVoices()||[], ar=null;
        for (var i=0;i<vs.length;i++) if (/^ar/i.test(vs[i].lang)) { ar=vs[i]; break; }
        if (ar) {
          var u=new SpeechSynthesisUtterance(text);
          u.lang="ar-EG"; u.voice=ar; u.rate=rate||1;
          u.onend=fin; u.onerror=fin;
          window.speechSynthesis.speak(u);
          setTimeout(fin, Math.max(1600, text.length*110));
          return;
        }
      }
    } catch(e){}
    announce(text);
    setTimeout(fin, Math.max(900, text.length*70));
  });
}
var STOPPING = false;
var CHOICE_GEN = 0;
/* وقفة نضيفة: الصوت بيوطّى في ١٤٠ مللي وبعدها يقف، مش بيقطع كلمة في نصها */
function stopVoiceClean() {
  STOPPING = true;
  var el = CUR_EL;
  try { if (CUR_FIN) CUR_FIN(true); } catch (e) {}
  // كل عناصر الكلام اللي شغالة، مش آخر واحد بس
  for (var k in BANK) {
    var e = BANK[k] && BANK[k].el;
    if (!e || e.paused || e.ended) continue;
    if (BEDS[k]) continue;                        // الخلفية تفضل، بس بتوطّى
    try { e.__stopped = true; e.volume = 0; e.pause(); e.__spent = true; } catch (err) {}
  }
  if (el) {
    try { el.__stopped = true; el.pause(); el.__spent = true; } catch (e) {}
  }
  applyLevels();
  STOPPING = false;
}
/* بيوقف الصوت الشغال في اللحظة دي */
function stopVoice(){
  STOPPING = true;
  // بنقفل السطر الشغال من جوه نفسه، عشان اللي مستني مايفضلش مستني للأبد
  try { if (CUR_FIN) { CUR_FIN(true); } } catch (e) {}
  try { if (CUR_EL) { CUR_EL.__stopped = true; CUR_EL.pause(); CUR_EL.__spent = true; } } catch (e) {}
  STOPPING = false;
}
var CHOICE_READING = false, READ_GEN = 0;
function speakChoices(opts){
  CHOICE_GEN++; var gen = CHOICE_GEN;
  READ_GEN++; var rgen = READ_GEN;
  CHOICE_READING = true;
  var p = say(["ch_lead"]);
  if (opts.length > 1) p = p.then(function () { return say(["ver_" + opts.length]); });
  opts.forEach(function (o, i) {
    p = p.then(function () { if (gen !== CHOICE_GEN) return; return say(["ver_" + (i + 1)]); });
    p = p.then(function () {
      if (gen !== CHOICE_GEN) return;
      if (o.ids && o.ids.length) return say(o.ids);
      var sid = o.say || LABEL_SAY[o.label];
      return sid ? say([sid]) : speakLabel(o.label);
    });
  });
  return p.then(function(){ if (rgen === READ_GEN) CHOICE_READING = false; },
                function(){ if (rgen === READ_GEN) CHOICE_READING = false; });
}
function choose(opts){
  if(window.__dbg)window.__dbg.push("choose:"+opts.length+":"+$scene.textContent);
  // صوت اللعبة بيقرا الاختيارات نفسها، واحد واحد
  speakChoices(opts);
  return panelFree().then(function(){ return new Promise(function(resolve){
    function render(){
      $choices.innerHTML=""; $choices.setAttribute("aria-label","الاختيارات المتاحة");
      opts.forEach(function(o,i){
        var b=document.createElement("button");
        b.type="button"; b.textContent=(i+1)+". "+o.label;
        b.setAttribute("aria-label","اختيار "+(i+1)+": "+o.label);
        b.addEventListener("click",function(){
          // ضغطة واحدة تختار: إيقاف الكلام جزء من الاختيار
          if(window.__dbg)window.__dbg.push("click"+i);
          CHOICE_GEN++; CHOICE_READING=false; SKIP_TOKEN++; stopVoiceClean();
          $choices.innerHTML=""; PENDING_CHOICE=null;
          var sid=o.say||LABEL_SAY[o.label];
          // الضغطة بتقطع على طول والرد بيبدأ على طول. مفيش صوتين، ومفيش فاصل
          var conf = o.ids && o.ids.length ? say(["ch_pick"].concat(o.ids))
                   : (sid ? say(["ch_pick", sid]) : say(["ch_pick"]));
          conf.then(function(){ resolve(o.value); }); });
        $choices.appendChild(b);
      });
      var f=$choices.querySelector("button"); if(f) f.focus();
      announce(opts.length+" اختيارات متاحة.");
    }
    PENDING_CHOICE = render;
    render();
  }); });
}
function nextBtn(label){
  if(window.__dbg)window.__dbg.push("nextBtn:"+(label||""));
  return panelFree().then(function(){ return new Promise(function(resolve){
    function render(){
      $choices.innerHTML="";
      var b=document.createElement("button");
      b.type="button"; b.textContent=label||"كمّل";
      b.setAttribute("aria-label",label||"كمّل للخطوة اللي بعدها");
      b.addEventListener("click",function(){
        CHOICE_READING=false; SKIP_TOKEN++; stopVoiceClean();
        $choices.innerHTML=""; PENDING_CHOICE=null;
        resolve(true);
      });
      $choices.appendChild(b); b.focus();
    }
    PENDING_CHOICE = render;
    render();
  }); });
}
function askText(label, placeholder, suggestions) {
  return panelFree().then(function(){ return new Promise(function (resolve) {
    $choices.innerHTML = "";
    var wrap = document.createElement("div");
    var lab = document.createElement("label");
    lab.textContent = label; lab.setAttribute("for", "inp");
    var inp = document.createElement("input");
    inp.type = "text"; inp.id = "inp"; inp.autocomplete = "off";
    inp.setAttribute("aria-label", label);
    inp.placeholder = placeholder || "";
    wrap.appendChild(lab); wrap.appendChild(inp);
    $choices.appendChild(wrap);
    var ok = document.createElement("button");
    ok.type = "button"; ok.textContent = "تمام، ده اسمي";
    ok.setAttribute("aria-label", "تأكيد الاسم والمتابعة");
    function submit(){
      var v = (inp.value || "").trim();
      if (!v) { announce("اكتب اسمك الأول."); inp.focus(); return; }
      $choices.innerHTML = ""; resolve(v);
    }
    ok.addEventListener("click", submit);
    $choices.appendChild(ok);
    inp.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.keyCode === 13) { e.preventDefault(); submit(); }
    });
    var sug = document.createElement("div");
    sug.setAttribute("role", "group");
    sug.setAttribute("aria-label", "أسماء مقترحة");
    (suggestions || []).forEach(function (x) {
      var b = document.createElement("button");
      b.type = "button"; b.textContent = x.text;
      b.setAttribute("aria-label", "اقتراح اسم: " + x.text);
      b.addEventListener("click", function () { inp.value = x.text; ok.focus(); });
      sug.appendChild(b);
    });
    $choices.appendChild(sug);
    inp.focus();
  }); });
}

function addDays(c,n){ var d=new Date(Date.UTC(c.y,c.m-1,c.d)); d.setUTCDate(d.getUTCDate()+n);
  return {y:d.getUTCFullYear(),m:d.getUTCMonth()+1,d:d.getUTCDate()}; }
function isBirthday(c,b){ return b.m && c.m===b.m && c.d===b.d; }
function ageBand(a){ if(a<=25)return "y"; if(a<=40)return "m"; return "o"; }
function addrKey(who){ return "ad_"+who+"_"+ageBand(S.age)+(S.gender==="m"?"m":"f"); }
function ageCat(){ if(S.age<=25)return "young"; if(S.age<=40)return "mid"; return "old"; }
var logOpen=false, logHeld=false;
function toggleLog(){
  if(!logOpen){
    // مفيش فتح سجل فوق لوحة تانية
    if(PANEL_DEPTH>0) return;
    logOpen=true; logHeld=true; panelHold();
    if(!SCENE_BEFORE_PANEL) SCENE_BEFORE_PANEL = $scene.textContent;
  } else {
    logOpen=false;
    $choices.innerHTML="";
    if(logHeld){ logHeld=false; panelClosed(); }
    return;
  }
  $choices.innerHTML="";
  var h=document.createElement("h3"); h.textContent="آخر الأصوات"; $choices.appendChild(h);
  var ul=document.createElement("ul"); ul.id="log";
  (S.log||[]).slice().reverse().forEach(function(id){
    var li=document.createElement("li"); li.textContent=lineText(id)||id; ul.appendChild(li);
  });
  $choices.appendChild(ul);
  var b=document.createElement("button"); b.type="button"; b.textContent="اقفل السجل";
  b.setAttribute("aria-label","إغلاق سجل الأصوات");
  b.addEventListener("click",function(){ toggleLog(); });
  $choices.appendChild(b); b.focus();
}
document.getElementById("b-repeat").addEventListener("click",function(){
  if(!lastSound){ announce("مفيش صوت اتقال لسه."); return; }
  if(lastSound.type==="sfx") sfx(lastSound.id); else speak(lastSound.id);
});
document.getElementById("b-step").addEventListener("click",function(){
  if(!curQueue.length){ announce("مفيش خطوة تتكرر."); return; }
  stopFlag=true; setTimeout(function(){ stopFlag=false; say(curQueue); },60);
});
document.getElementById("b-settings").addEventListener("click",function(){
  openPanel(settingsScene, function () {
    if (ON_GATE || RESTARTED) { RESTARTED = false; gateReopen(GATE_PREFIX); }
  });
});
document.getElementById("b-log").addEventListener("click",toggleLog);
document.getElementById("b-notebook").addEventListener("click",function(){
  if(!S || !S.started) return;
  openPanel(function(){ return openNotebook(); });
});
document.getElementById("b-rate").addEventListener("click",function(){
  // بيقول السرعة اللي هو عليها دلوقتي، وبعدها يزوّد أو يقلّل
  openPanel(function () {
    return new Promise(function (resolve) {
      enterSpeed(function () { resolve(); });
    });
  });
});
document.addEventListener("keydown",function(e){
  var tg = e.target;
  if (tg && (tg.tagName === "INPUT" || tg.tagName === "TEXTAREA")) return;
  var k=e.key;
  if(k==="r"||k==="R"||k==="ر"){ e.preventDefault(); document.getElementById("b-repeat").click(); return; }
  // طول ما في كلام شغال: إنتر ومسافة بيستعجلوا بس، ومابيختاروش حاجة
  var onCtl = tg && (tg.tagName === "BUTTON" || tg.tagName === "A");
  if((k===" "||k==="Spacebar"||k==="Enter") && SPEAKING>0 && !onCtl){
    e.preventDefault();
    e.stopPropagation();
    SKIP_TOKEN++;
    STOPPING = true;
    try { if(CUR_EL){ CUR_EL.__stopped = true; CUR_EL.pause(); CUR_EL.dispatchEvent(new Event("ended")); } } catch(err) {}
    STOPPING = false;
    announce("تخطي");
    return;
  }
  if(k==="s"||k==="S"||k==="س"){ e.preventDefault(); stateSay(); return; }
  if(k==="+"||k==="="){ e.preventDefault(); speedStep(1); return; }
  if(k==="-"){ e.preventDefault(); speedStep(-1); return; }
  if(/^[1-9]$/.test(k)){
    var btns=$choices.querySelectorAll("button"), idx=parseInt(k,10)-1;
    if(btns[idx]){ e.preventDefault(); btns[idx].click(); }
  }
});
window.__S = function(){ return S; };
window.__rent = function(){ return rentEndOfDay(); };
window.__boot = boot;
function boot(){
  // جلسة جديدة: القفل اللي كان من النهاية بيتفكّ هنا.
  // من غير السطرين دول الصوت بيفضل مقفول بعد أي نهاية، واللعبة شغالة عادي.
  RUN_OVER = false;
  PENDING_SCENE = null;
  SPEAKING = 0;
  SPEECH_CHAIN = Promise.resolve();
  try { duckIdle(); } catch (e) {}
  S=newState(); S.started=true; updMeters(); applySettings();
  INTRO_EXTRA = [];
  runIntro();
  // التنزيل يبدأ بعد ما اللاعب يدخل اللعبة، مش والبوابة بتتكلم
  setTimeout(function () { ensureOffline(); }, 800);
}

/* ===================== ١. المقدمة ===================== */
var INTRO_EXTRA = [];
function runIntro(){
  setScene("البداية");
  curQueue=["i_01","i_02","i_03","i_04","i_05","nt_age","nt_risk","i_06"];
  var parts = INTRO_EXTRA.concat([["i_01"],["i_02"],["i_03"],["i_04"],["i_05"],["nt_age"],["nt_risk"],["i_06"]]);
  INTRO_EXTRA = [];
  return narr(parts).then(function(){ return nextBtn("يلا نبدأ"); }).then(worldMap);
}
function worldMap(){
  setScene("خريطة العالم");
  curQueue=["w_01"];
  return say(curQueue).then(function(){
    return choose([
      {label:"مصر — مفتوحة",value:"eg",say:"ch_01"},
      {label:"أمريكا — مقفولة",value:"us",say:"ch_02"},
      {label:"بلاد تانية",value:"more",say:"ch_03"}
    ]);
  }).then(function(v){
    if(v==="eg") return pickEgypt();
    if(v==="more"){
      return choose([
        {label:"كندا — مقفولة",value:"ca",say:"ch_04"},
        {label:"ألمانيا — مقفولة",value:"de",say:"ch_05"},
        {label:"رجوع",value:"back",say:"ch_06"}
      ]).then(function(v2){
        if(v2==="back") return worldMap();
        curQueue=[{ca:"w_04",de:"w_05"}[v2],"w_06"];
        return say(curQueue).then(worldMap);
      });
    }
    curQueue=["w_03","w_06"];
    return say(curQueue).then(worldMap);
  });
}
function pickEgypt(){
  if(window.__dbg)window.__dbg.push("pickEgypt");
  curQueue=["w_02","w_06","w_07"];
  return narr([["w_02"],["w_06"],["w_07"]]).then(function(){
    return choose([{label:"أيوه، مصر",value:1,say:"ch_07"},{label:"لأ، رجعني للخريطة",value:0,say:"ch_08"}]);
  }).then(function(v){
    if(window.__dbg)window.__dbg.push("thenV="+v);
    if(!v) return worldMap();
    if (window.__dbg) window.__dbg.push("pickedEG");
    S.country="eg";
    curQueue=["w_08","w_09"];
    return narr([["w_08"],["w_09"]]).then(function(){ return ambStreet(); }).then(createName);
  });
}

/* ===================== ٢. إنشاء الشخصية ===================== */
var NAMES=[["محمد","mohamed","m"],["أحمد","ahmed","m"],["مصطفى","mostafa","m"],["محمود","mahmoud","m"],
 ["يوسف","yousef","m"],["عمر","omar","m"],["علي","ali","m"],["حسن","hassan","m"],
 ["سارة","sara","f"],["مريم","maryam","f"],["نور","nour","f"],["سلمى","salma","f"],
 ["فاطمة","fatma","f"],["ياسمين","yasmin","f"],["منى","mona","f"],["رحمة","rahma","f"]];
var ALLNAMES=[["محمد","mohamed","m"],["أحمد","ahmed","m"],["مصطفى","mostafa","m"],["محمود","mahmoud","m"],
 ["يوسف","yousef","m"],["عمر","omar","m"],["كريم","karim_p","m"],["علي","ali","m"],["حسن","hassan","m"],
 ["إبراهيم","ibrahim","m"],["طارق","tarek","m"],["خالد","khaled","m"],["عمرو","amr","m"],["سامر","samer","m"],
 ["عادل","adel","m"],["سارة","sara","f"],["مريم","maryam","f"],["نور","nour","f"],["سلمى","salma","f"],
 ["فاطمة","fatma","f"],["ياسمين","yasmin","f"],["هدى","huda_p","f"],["منى","mona","f"],["رنا","rana","f"],
 ["دينا","dina","f"],["شيماء","shaimaa","f"],["آية","aya","f"],["هبة","heba","f"],["إسراء","esraa","f"],
 ["رحمة","rahma","f"]];
function createName(){
  if (window.__dbg) window.__dbg.push("createName");
  setScene("اسمك");
  curQueue=["n_01"];
  return say(curQueue).then(function(){
    return askText("اسمك إيه؟", "اكتب اسمك هنا",
      NAMES.map(function(n){ return {text:n[0]}; }));
  }).then(function(v){
    S.name=v;
    var hit=null;
    for(var i=0;i<ALLNAMES.length;i++){ if(ALLNAMES[i][0]===v){ hit=ALLNAMES[i]; break; } }
    S.nameSlug = hit ? hit[1] : (S.gender==="m"?"gen_m":"gen_f");
    var vocab = hit ? ("voc_"+hit[1]) : "voc_gen_m";
    curQueue=[vocab,"n_03"];
    // جولة واحدة: نطق الاسم بعد ما يتكتب
    return say(curQueue);
  }).then(createGender);
}
function createGender(){
  setScene("ذكر ولا أنثى");
  curQueue=["g_01"];
  return say(curQueue).then(function(){
    return choose([{label:"ذكر",value:"m",say:"ch_09"},{label:"أنثى",value:"f",say:"ch_10"}]);
  }).then(function(v){
    S.gender=v;
    curQueue=[v==="m"?"g_m":"g_f"];
    return say(curQueue);
  }).then(createTemper);
}
function createTemper(){
  setScene("طبعك");
  curQueue=["t_01"];
  return say(curQueue).then(function(){
    return choose([
      {label:"هادي",value:"hadi",say:"ch_11"},{label:"حاد",value:"had",say:"ch_12"},{label:"ودود",value:"wadud",say:"ch_13"}
    ]);
  }).then(function(v){
    S.temper=v;
    curQueue=["t_"+v];
    return say(curQueue);
  }).then(createAge);
}
function createAge(){
  setScene("عندك كام سنة");
  curQueue=["a_01"];
  return say(curQueue).then(function(){
    function band(a,b,c){ return choose([{label:a[0],value:a[1]},{label:b[0],value:b[1]},{label:c[0],value:c[1]}]); }
    return band(["عشرين سنة",20],["خمسة وعشرين",25],["أكبر",0])
      .then(function(v){
        if(v!==0) return v;
        return band(["تلاتين",30],["خمسة وتلاتين",35],["أكبر",0])
          .then(function(v2){
            if(v2!==0) return v2;
            return band(["أربعين",40],["خمسة وأربعين",45],["أكبر",0])
              .then(function(v3){
                if(v3!==0) return v3;
                return band(["خمسين",50],["خمسة وخمسين",55],["ستين",60]);
              });
          });
      });
  }).then(function(v){
    S.age=v;
    S.energy = ({20:100,25:96,30:92,35:88,40:84,45:76,50:68,55:60,60:52})[v] || 90;
    // تاريخ الميلاد: يبدأ اللاعب في تاريخ محسوب من عمره
    var now=new Date();
    S.birth={m:now.getUTCMonth()+1, d:now.getUTCDate()};
    S.cal={y:2026, m:9, d:1};
    curQueue=["a_"+v,"c_ready","cal_01","cal_02","cal_03"];
    updMeters();
    return narr([["a_"+v],["c_ready"],["cal_01"],["cal_02"],["cal_03"]]);
  }).then(dayOne);
}

/* ===================== ٤. اليوم الأول ===================== */
function dayCounter(n){
  if (n <= 10) return "day_" + (n < 10 ? "0" + n : n);
  return "day_more";
}

/* طبقة الصبح: كاملة بالصوت */
/* ===================== نبضات اليوم =====================
   كل نبضة: سطر سؤال + اختيار قصير + سطر نتيجة.
   مفيش أكتر من سطرين حكي ورا بعض من غير تفاعل. */
function beat(q, opts) {
  return say([q]).then(function () {
    return choose(opts.map(function (o) { return { label: o.l, value: o.v }; }));
  }).then(function (v) {
    var o = null;
    for (var i = 0; i < opts.length; i++) if (opts[i].v === v) o = opts[i];
    if (!o) return;
    if (o.do) { try { o.do(); } catch (e) {} }
    updMeters();
    var p = Promise.resolve();
    if (o.sfx) p = p.then(function () { return sfx(o.sfx); });
    if (o.say) p = p.then(function () { return say([o.say]); });
    return p;
  });
}
function addMoney(n) {
  // القاعدة: الرصيد ما ينزلش تحت الصفر، ومفيش دين صامت.
  // اللي بيتقال في الإشعار هو نفس الرقم اللي في الإيد، لأن الاتنين بيقروا نفس المتغير.
  S.money = Math.max(0, (S.money || 0) + n);
}

/* ---------- العربية اللي في آخر الشارع ----------
   قاعدة ثابتة: العربية اللي للبيع مالهاش صوت خالص. هي واقفة، وورقة في إزازها.
   لو عدّى من غير ما يسأل، مفيش ولا كلمة. الصوت بييجي بس لما تبقى بتاعته. */
function carStreet() {
  if (S.car) return say(["car_home"]);          // رجع البيت بالعربية
  return carBeat();                              // في آخر الشارع عربية للبيع
}
function carBeat() {
  return new Promise(function (res) {
    function render() {
      $choices.innerHTML = "";
      var b1 = document.createElement("button");
      b1.type = "button"; b1.textContent = "كمّل";
      b1.setAttribute("aria-label", "كمّل، سيب العربية وأروح");
      b1.addEventListener("click", function () { $choices.innerHTML = ""; PENDING_CHOICE = null; res(true); });
      $choices.appendChild(b1);
      var b2 = document.createElement("button");
      b2.type = "button"; b2.textContent = "في آخر الشارع عربية للبيع";
      b2.setAttribute("aria-label", "في آخر الشارع عربية للبيع. اضغط تسأل عنها");
      b2.addEventListener("click", function () {
        $choices.innerHTML = ""; PENDING_CHOICE = null;
        say(["car_ctl"])
          .then(function () { return priceSay("car_price_lead", ECON_FIX.car_price); })
          .then(carAskBuy)
          .then(function () { res(true); });
      });
      $choices.appendChild(b2);
      b1.focus();
    }
    PENDING_CHOICE = render;
    render();
  });
}
function carAskBuy() {
  return new Promise(function (res) {
    function render() {
      $choices.innerHTML = "";
      var y = document.createElement("button");
      y.type = "button"; y.textContent = "أشتريها";
      y.setAttribute("aria-label", "أشتريها");
      y.addEventListener("click", function () {
        $choices.innerHTML = ""; PENDING_CHOICE = null;
        say(["car_buy"]).then(carTryBuy).then(function () { res(true); });
      });
      $choices.appendChild(y);
      var n = document.createElement("button");
      n.type = "button"; n.textContent = "أسيبها";
      n.setAttribute("aria-label", "أسيبها");
      n.addEventListener("click", function () {
        $choices.innerHTML = ""; PENDING_CHOICE = null;
        say(["car_leave"]).then(function () { res(true); });
      });
      $choices.appendChild(n);
      y.focus();
    }
    PENDING_CHOICE = render;
    render();
  });
}
function carTryBuy() {
  // التمن بيتقال قبل ما الفلوس تنزل. لو مش كفاية، بيقول وبيقول التمن تاني.
  if (S.money < ECON_FIX.car_price) {
    return say(["car_no"]).then(function () { return priceSay("car_price_lead", ECON_FIX.car_price); });
  }
  addMoney(-ECON_FIX.car_price);
  S.car = 1;
  updMeters();
  saveGame();
  return sfx("coin").then(function () { return sfx("key"); }).then(function () { return say(["car_bought"]); });
}
/* الفلوس بتخرج من مكان واحد. لو معاه أقل من المطلوب: مفيش خصم، مفيش أثر،
   ومفيش رصيد تحت الصفر. بترجع true لو اتدفع فعلاً. */
function spend(n){
  n = Math.max(0, Math.round(Number(n) || 0));
  var have = Math.max(0, Math.round(Number(S.money) || 0));
  if (n === 0) return true;
  if (have < n) return false;
  S.money = have - n;
  updMeters();
  return true;
}
function clampRep(v){ return Math.max(0, Math.min(100, Math.round(Number(v)||0))); }
function addRep(n) { S.rep = clampRep(S.rep + n); }
function addFam(n) { S.fam = Math.max(0, Math.min(100, S.fam + n)); }
function addEnergy(n) { S.energy = Math.max(0, Math.min(100, S.energy + n)); }

/* ---------- الصبح: خمس نبضات ---------- */
/* فتحة الصبح: صيغة كل يوم، ومابتتكررش قبل خمس أيام */
function morningOpen() {
  var v = "mn_o" + ((((S.day || 1) - 1) % 5) + 1);
  if (!lineHasAudio(v)) return ["mn_01", "mn_02"];   // لحد ما التسجيل يوصل
  return [v];
}
function morningBeats() {
  return sfx("alarm")
    .then(function () { return narr([morningOpen()]); })
    .then(function () {
      return beat("bt_rise_q", [
        { l: "أقوم على طول", v: "now", say: "bt_rise_yes", do: function () { addEnergy(3); addRep(1); } },
        { l: "خمس دقايق كمان", v: "late", say: "bt_rise_late", do: function () { addEnergy(-2); } }
      ]);
    })
    .then(function () { return sfxRun(["bed_creak", "steps_tile"], 800); })
    .then(function () { return sfxRun(["water", "kitchen_cook", "wardrobe", "fragrance"], 900); })
    .then(function () {
      var p = [["mn_03"]];
      if (houseWho() === "mother") p.push(["mn_mom_cook"]);   // أمه في المطبخ بس لو فعلاً موجودة
      p.push(["mn_05"]);
      return narr(p, "كمّل", false, 4);
    })
    .then(function () {
      var cold = (S.flags.weather === "cold" || S.flags.weather === "rain");
      var opts = [
        { l: "قميص مكوي", v: "smart", say: "bt_dress_ok", do: function () { addRep(3); } },
        { l: "تيشرت", v: "casual", say: "bt_dress_meh", do: function () {} }
      ];
      if (cold) {
        opts.push({ l: "الجاكيت", v: "jacket", say: "bt_dress_jk_ok", do: function () { addRep(2); addEnergy(1); } });
      }
      opts.push({ l: "بنطلون", v: "trousers", say: "bt_dress_tr_ok", do: function () { addRep(1); } });
      return beat("bt_dress_q", opts);
    })
    .then(function () {
      return beat("bt_comb_q", [
        { l: "أسرّح شعري", v: "comb", say: "bt_comb_ok", sfx: "comb", do: function () { addRep(2); addFam(1); } },
        { l: "مش مهم", v: "skip", say: "bt_comb_no", do: function () {} }
      ]);
    })
    .then(function () {
      // نفس إجابة houseWho: اللي بيعيش لوحده مابيلاقيش حد في الصالة ولا في المطبخ
      var who = houseWho();
      var p = who === "father" ? [["mn_06"]] : (who === "mother" ? [["mn_08"]] : []);
      if (!p.length) return Promise.resolve();
      if (who === "mother") amb("kitchen_cook_loop");   // النار شغالة حتى لو ماسلمش عليها
      return narr(p, "كمّل", false, 4);
    })
    .then(function () {
      var who = houseWho();
      if (who === "self" || who === "spouse") return Promise.resolve();   // مفيش حد يسلم عليه
      var opts = [];
      if (who === "father") opts.push({ l: "أبوك", v: "dad", say: "bt_salam_dad", do: function () { addFam(3); } });
      if (who === "mother") opts.push({ l: "أمك", v: "mom", say: "bt_salam_mom", do: function () { addFam(3); addEnergy(1); } });
      if (!opts.length) return Promise.resolve();
      return beat("bt_salam_q", opts);
    })
    .then(function () { return sfx("steps_wood"); })
    .then(function () { return ambStop("kitchen_cook_loop"); })
    .then(function () {
      // عنده عربية؟ الباب والمفتاح والعربية. مش عنده؟ الباب والشبشب والخطاوي.
      return S.car ? sfxRun(["door_open", "key"], 800) : sfxRun(["door_open", "slippers", "steps_gravel"], 800);
    })
    .then(function () { if (S.car) return sfx("car_pull_away"); })
    .then(function () { return ambStreet(); })
    .then(function () { return amb("outside_voices"); })
    .then(function () { return sfx("car_pass_by"); })
    .then(function () { return narr([["mn_10"],["mn_11"],["mn_12","mn_13"]], "كمّل", false, 4); })
    .then(function () {
      return beat("bt_open_q", [
        { l: "أرفعها دلوقتي", v: "open", say: "bt_open_yes", sfx: "shutter", do: function () { addRep(2); } },
        { l: "أستنى شوية", v: "wait", say: "bt_open_wait", sfx: "shutter", do: function () { addRep(-2); } }
      ]);
    })
    .then(function () { return ambStreetStop(); })
    .then(function () { return narr([["mn_14"]]); })
    .then(function () {
      return beat("bt_light_q", [
        { l: "أولّع النور كله", v: "all", say: "bt_light_all", sfx: "light_switch", do: function () { if (!spend(3)) { say(["no_cash"]); return; } addRep(1); } },
        { l: "أولّع نصه", v: "half", say: "bt_light_half", sfx: "light_switch", do: function () { addMoney(3); } }
      ]);
    })
    .then(function () { return sfxRun(["car_horn", "chair"], 700); })
    .then(function () { return narr([["mn_15"]]); });
}

function morningScene(){
  setScene("الصبح");
  PHASE = "morning";
  curQueue=["alarm"];
  return morningBeats();
}

function dayOne(){
  S.day=1;
  setScene("أول يوم");
  curQueue=[dayCounter(1)];
  return say(curQueue)
    .then(morningScene)
    .then(function(){
      var c = ageCat();
      var creditLine = c==="young" ? "d1_06a" : (c==="mid" ? "d1_06b" : "d1_06c");
      if (c==="young") { if (!spend(60)) return say(["no_cash"]); updMeters(); }
      return narr([["d1_01"],["d1_02"],["d1_03"],["d1_04"],["d1_05"],[creditLine],["d1_07"]], "كمّل", false, 4);
    })
    .then(function(){ return amb("fridge"); })
    .then(function(){ return amb("amb_shop"); })
    .then(weatherScene)
    .then(absenceCheck)
    .then(hiringScene)
    .then(function(){ return runUnits([supplierScene, customerSayed, customerHuda, customerKarim]); })
    .then(function(){ return endOfDayOne(); });
}
function supplierScene(){
  setScene("الطلبية");
  curQueue=["sup_01"];
  return narr([["sup_01"],["sup_02"],["sup_03"],["nt_supplier"],["sup_inner"],["sup_q"]])
    .then(function(){ return sfx("intuition"); })
    .then(function(){
      return choose([
        {label:"أقول له يغيّرها",value:"a",say:"ch_14"},
        {label:"أسكت وآخدها زي ما هي",value:"b",say:"ch_15"},
        {label:"آخدها بسعر أقل",value:"c",say:"ch_16"}
      ]);
    })
    .then(supplierResult)
    .then(function(){ return say(["d1_08"]); });
}
function supplierResult(v){
  S.flags.supplierChoice = v;
  var pre = "sp_" + v + "_ha";
  return narr([[pre], ["sp_" + v + "_01"], ["sp_" + v + "_02"]]).then(function(){
    if (v === "a") { if (!spend(20)) return say(["no_cash"]); S.flags.supplierTrust = 1; }
    if (v === "b") {
      S.flags.cheatedGoods = 1;
      var caught = Math.random() < 0.5;
      S.flags.cheatCaught = caught ? 1 : 0;
      if (caught) { S.rep = clampRep(S.rep - 14); S.flags.reprimand = 1; var paid = spend(25); return say(["ch_caught","ch_caught_02"]).then(function () { return paid ? Promise.resolve() : say(["no_cash"]); }); }
      S.money += 25; return say(["ch_pass"]);
    }
    if (v === "c") { S.money += 10; S.rep = clampRep(S.rep - 4); S.flags.supplierTrust = 0; }
    updMeters();
  });
}

function customerSayed(){
  setScene("عمو سيد");
  curQueue=["c1_01"];
  var sp = fairPrice("sayed");
  return sfx("bell")
    .then(function(){ return narr([["c1_01"],[addrKey("sayed")],["in_sayed_1"],["sy_month_01"],["sy_month_02"],["c1_03"],
                                   priceIds("pr_say", sp),
                                   ["in_sayed_2"],["sy_month_03"],["pr_bag_done"],["c1_07"]]); })
    .then(function(){ return sfx("bag"); })
    .then(function(){ return sfx("drawer"); })
    .then(function(){ return sfx("coin"); })
    .then(function(){
      var sp = fairPrice("sayed");
      S.money += sp; recordPrice("sayed", sp); updMeters();
      return sayedTea();
    });
}
/* الشاي اللي على الدفتر: بيترجع بكرة، والهدية مابترجعش */
function sayedTea(){
  if (!S.flags) S.flags = {};
  return narr([["sd_tea_ask"]]).then(function(){
    return choose([
      {label:"أسجّله في الدفتر", value:"credit", say:"ch_47"},
      {label:"أقوله كاش", value:"cash", say:"ch_48"},
      {label:"أديله الشاي هدية", value:"gift", say:"ch_49"}
    ]);
  }).then(function(v){
    var tea = itemPrice("tea_40");
    if (v === "credit") {
      S.flags.tab = tea; S.rep = clampRep(S.rep + 6);
      return narr([["sd_tea_credit"],["in_tab_1"]]);
    }
    if (v === "cash") {
      S.money += tea;
      return say(["sd_tea_cash"]);
    }
    if (!spend(tea)) return say(["no_cash"]); S.rep = clampRep(S.rep + 2); S.flags.gaveTea = 1;
    return say(["sd_tea_gift"]);
  }).then(function(){
    S.rep = Math.max(0, Math.min(100, S.rep)); updMeters();
    if (S.flags.emp) return narr([["emp_day_help"]]);
    return null;
  });
}
function customerHuda(){
  setScene("أم خالد");
  curQueue=["c2_01"];
  return narr([["c2_01"]])
    .then(function(){ return sfx("bell"); })
    .then(function(){ return sfx("intuition"); })
    .then(function(){ return narr([[addrKey("huda")],["in_huda_1"],["hd_month_01"],["hd_month_02b"],["c2_03"],["c2_q"],["nt_price"],["pr_huda_ask"]]); })
    .then(function(){
      return choose([
        {label:fairPrice("huda") + " جنيه — نفس سعر عمو سيد",value:"fair",
         ids:moneyWords(fairPrice("huda")).concat(["egp","opt_55"])},
        {label:overPrice("huda") + " جنيه — تزوّد عليها",value:"over",
         ids:moneyWords(overPrice("huda")).concat(["egp","opt_56"])}
      ]);
    })
    .then(function(v){ return v==="fair" ? hudaFair() : hudaOver(); });
}
function hudaFair(){
  S.chargedOver=false; S.overHuda=0;
  var fp = fairPrice("huda");
  return narr([["pr_fair_01"], priceIds("pr_say_f", fp), ["c2_fair_01","hd_month_03","pr_fair_after"]])
    .then(function(){ return sfx("bag"); })
    .then(function(){ return sfx("drawer"); })
    .then(function(){ return sfx("coin"); })
    .then(function(){
      S.money+=fp; recordPrice("huda", fp); S.rep = clampRep(S.rep + 8); updMeters();
      return sfx("chime_good");
    })
    .then(hudaCheese);
}
function hudaOver(){
  S.chargedOver=true; S.overHuda=1;
  if (!S.flags) S.flags = {};
  S.flags.fewCustomers = (S.flags.fewCustomers || 0) + 1;
  S.flags.wdOver = 1;
  var op = overPrice("huda");
  return priceSay("pr_say_f", op)
    .then(function(){ return sfx("bag"); })
    .then(function(){ return sfx("drawer"); })
    .then(function(){ return sfx("coin"); })
    .then(function(){ return narr([["pr_over_react"],["in_huda_2"],["c2_over_02","hd_month_03"]]); })
    .then(function(){
      S.money+=op; recordPrice("huda", op); S.rep = clampRep(S.rep - 12); updMeters();
      return sfx("chime_bad");
    })
    .then(hudaCheese);
}
/* الجبنة اللي في إيدها دلوقتي: تبديل، ولا إنكار، ولا فلوس ترجع */
function hudaCheese(){
  if (!S.flags) S.flags = {};
  setScene("أم خالد");
  return narr([["hd_ret_ask"]]).then(function(){
    return choose([
      {label:"أبدّلها بواحدة تانية", value:"swap", say:"ch_50"},
      {label:"أقولها مش من عندي", value:"deny", say:"ch_51"},
      {label:"أرجّع لها الفلوس", value:"refund", say:"ch_52"}
    ]);
  }).then(function(v){
    var cost = itemPrice("cheese_white");
    if (v === "swap") {
      if (!spend(cost)) return say(["no_cash"]); S.rep = clampRep(S.rep + 6);
      return narr([["hd_ret_swap"],["in_cheese_1"]]);
    }
    if (v === "deny") {
      S.rep = clampRep(S.rep - 8); S.flags.deniedCheese = 1;
      return say(["hd_ret_deny"]);
    }
    if (!spend(cost)) return say(["no_cash"]); S.rep = clampRep(S.rep + 2);
    return narr([["hd_ret_refund"],["in_cheese_1"]]);
  }).then(function(){
    S.rep = Math.max(0, Math.min(100, S.rep)); updMeters();
    return null;
  });
}
function customerKarim(){
  setScene("كريم");
  present("karim");
  var hudaPaid = (S.priceMemory && S.priceMemory.huda) || fairPrice("huda");
  var sayedPaid = (S.priceMemory && S.priceMemory.sayed) || fairPrice("sayed");
  var over = !!S.overHuda;          // اللي حصل مع أم خالد نفسها، مش مع أي حد تاني
  var withSayed = isPresent("sayed");
  var intro = over
    ? ["c3_01","c3_02"]
    : (withSayed ? ["c3_01","c3_fair_01","c3_fair_02","c3_fair_03"]
                 : ["c3_01","c3_fair_02","c3_fair_03"]);
  curQueue=[intro[0]];
  var parts = [[intro[0]],[addrKey("karim")],["in_karim_1"]];
  if (over) {
    parts.push(["c3_02"], priceIds("pr_heard", hudaPaid));
    if (withSayed) parts.push(priceIds("pr_sayed_pays", sayedPaid), ["pr_sayed_long"], ["pr_why"]);
  } else if (withSayed) {
    parts.push(["c3_fair_01"],["c3_fair_02"],["c3_fair_03"]);
  } else {
    parts.push(["c3_fair_02"],["c3_fair_03"]);
  }
  parts.push(["nt_confront"],["c3_inner"],["c3_q"]);
  return sfx("bell")
    .then(function(){ return sfx("intuition"); })
    .then(function(){ return narr(parts); })
    .then(function(){
      return choose([
        {label:"اعتذر وأقول الحق",value:"apol",say:"ch_17"},
        {label:"أنكر — مفيش حاجة زي كده",value:"lie",say:"ch_18"},
        {label:"اتجاهل وأكمّل شغلي",value:"ignore",say:"ch_19"}
      ]);
    })
    .then(confrontResult);
}
function confrontResult(v){
  S.confronted=v;
  var pre={apol:"r1",lie:"r2",ignore:"r3"}[v];
  var parts = [[pre+"_"+TCODE[S.temper]],[pre+"_01"],[pre+"_02"]];
  if (pre !== "r1") parts.push([pre+"_03"]);   // r1_03 اتشال
  curQueue=[pre+"_"+TCODE[S.temper]];
  return narr(parts).then(function(){
    if(v==="apol"){ S.rep = clampRep(S.rep + 10); S.flags.apologized=1; }
    else if(v==="lie"){ S.rep = clampRep(S.rep - 15); }
    else { S.rep = clampRep(S.rep - 8); }
    S.rep=Math.max(0,Math.min(100,S.rep)); updMeters();
    return karimPromise();
  });
}
/* الوعد: بكرة بيبقى له وزن */
function karimPromise(){
  if (!S.flags) S.flags = {};
  return narr([["kr_prom_q"]]).then(function(){
    return choose([
      {label:"أوعدك", value:"yes", say:"ch_53"},
      {label:"مش هوعد بحاجة", value:"no", say:"ch_54"}
    ]);
  }).then(function(v){
    if (v === "yes") { S.flags.promise = 1; S.rep = clampRep(S.rep + 4); S.rep=Math.max(0,Math.min(100,S.rep)); updMeters(); return say(["kr_prom_yes"]); }
    return say(["kr_prom_no"]);
  }).then(function(){ return null; });
}

/* ===================== ٥. تقرير اليوم ===================== */
function moneyLine(prefix, amount){
  // نفس مسار الأرقام بتاع البيع: الرقم اللي بيتقال هو الرقم اللي اتكسب
  return [prefix].concat(moneyWords(Math.abs(amount))).concat(["egp"]);
}
var NUMSET=[0,5,10,15,20,25,30,35,40,45,50,60,70,80,90,100,120,150,200,250,300];
function nearestNum(v){ var best=0,bd=1e9;
  NUMSET.forEach(function(n){ var d=Math.abs(n-v); if(d<bd){bd=d;best=n;} }); return best; }

/* ===================== الإيجار =====================
   رقم وموعد. كل آخر يوم بيقول المسافة وبس، بنفس الصوت، من غير أي تشجيع.
   ===================================================== */
var RUN_OVER = false;
function rentState() {
  if (!S.rent) S.rent = { amount: 600, dueDay: 8, lastDist: null, intro: 0 };
  return S.rent;
}
function rentOwed() { return Math.max(0, rentState().amount - Math.max(0, S.money)); }
function rentDaysLeft() { return Math.max(0, rentState().dueDay - S.day); }
function rentIntro() {
  var r = rentState();
  if (r.intro) return Promise.resolve();
  r.intro = 1;
  return say(["rn_intro"].concat(moneyWords(r.amount)).concat(["egp"]));
}
function rentEndOfDay() {
  var r = rentState();
  if (RUN_OVER) return Promise.resolve(true);
  if (S.day >= r.dueDay) {
    if (S.money >= r.amount) {
      S.money -= r.amount; r.dueDay += 7; r.lastDist = null; updMeters();
      return say(["rn_paid"]).then(function () { return false; });
    }
    return say(["rn_late"]).then(function () { return say(["rn_end"]); })
      .then(function () { gameOver("قفل المحل. الإيجار ماجاش."); return true; });
  }
  // اللي حصل النهاردة بيتقال الليل، بنفس صوت المسافة، قبل ما الخسارة تنزل بكرة
  var fl = poolFlags();
  var pre = [];
  if ((S.rep || 0) < 45 && !r.saidLow) { r.saidLow = 1; pre.push("e1_rep_down"); }
  if (fl.wdBills) { fl.wdBills = 0; pre.push("wd_bills"); }
  if (fl.wdOver) { fl.wdOver = 0; pre.push("wd_over"); }
  var said = Promise.resolve();
  pre.forEach(function (id) { said = said.then(function () { return say([id]); }); });
  var owed = rentOwed(), days = rentDaysLeft();
  var q;
  if (owed > 0) {
    q = ["rn_head"].concat(moneyWords(owed)).concat(["egp"])
        .concat(["rn_days"]).concat(moneyWords(days)).concat(["rn_dayword"]);
  } else {
    q = ["rn_days"].concat(moneyWords(days)).concat(["rn_dayword"]);
  }
  var worse = (r.lastDist !== null && owed > r.lastDist);
  r.lastDist = owed;
  return said.then(function () { return say(q); }).then(function () {
    if (worse) return say(["rn_worse"]);
  }).then(function () {
    // التحذير قبلها بيومين، بنفس الصوت، عشان الخسارة تبقى حساب مش مقلب
    if (days <= 2 && owed > 0) return say(["rn_warn"]);
  }).then(function () { return false; });
}

function endOfDayOne(){
  PHASE = "evening";
  music(S.rep >= 50 ? "warm" : "sad");
  S.dayLog.push({day:S.day,over:S.chargedOver,rep:S.rep,rain:S.flags.weather==="rain"});
  setScene("تقرير اليوم");
  rentIntro();
  var sales = (S.priceMemory.sayed || 0) + (S.priceMemory.huda || 0);
  var cost = ECON_FIX.day_cost;
  var profit = sales - cost;
  curQueue=["e1_01","e1_02"];
  if (profit < 0) { S.flags.reprimand = 1; }
  var moneyPart = profit>0 ? moneyLine("money_profit", profit)
                : (profit<0 ? moneyLine("money_loss", profit) : ["money_zero"]);
  var repPart = S.rep>=60 ? (isPresent("sayed") ? "e1_rep_up" : "e1_rep_up2")
              : (S.rep>=40 ? "e1_rep_same" : "e1_rep_down");
  var chgPart = S.confronted==="apol" ? "e1_chg_fair"
              : (S.confronted==="lie" ? "e1_chg_lie"
              : (S.confronted==="ignore" ? "e1_chg_ign" : "e1_chg_over2"));
  var moneyList = [].concat(moneyLine("money_sales", sales), moneyLine("money_cost", cost), moneyPart);
  return narr([["e1_01","e1_02"], moneyList, ["e1_06", repPart, chgPart, "e1_07", "e1_08", "e1_09", "e1_10"]], "كمّل", true)
    .then(smallWin)
    .then(function(){ return sfx("shutter"); })
    .then(function(){ return ambStop("amb_shop"); })
    .then(function(){ return ambStreet(); })
    .then(homeScene);
}

/* ===================== ٦. البيت والعيلة ===================== */
function __houseWho(){
  var c=ageCat();
  if(c==="young") return S.gender==="m" ? "father" : "mother";
  if(c==="mid") return "spouse";
  return "self";
}
/* مين في البيت النهاردة؟ ده السؤال الوحيد، وكل حاجة بتتكلم عن البيت بتسأله.
   father / mother = أهله، spouse = شريكه، self = قاعد لوحده.
   أي سطر بيسمّي حد في البيت لازم يعدّي من هنا الأول. */
function houseWho() { return __houseWho(); }
function houseAlone() { return houseWho() === "self"; }
/* سطر الحقيقة: لو فيه اسم كريم، مايتقالش غير لو كريم كان في اليوم */
function truthId() {
  var id = "hr_truth_" + TCODE[S.temper];
  if (id === "hr_truth_ha" && !isPresent("karim")) return "hr_truth_ha2";
  return id;
}
function homeScene(){
  setScene("البيت");
  PHASE = "night";
  // البيت مالهوش دعوة بالشارع: بنقفل كل خلفية قبل المروحة
  try { ambStopAll(); } catch (e) {}
  ambStreetStop();
  amb("fan_house");                    // المروحة بتشتغل أول ما تدخل
  var bad = S.flags.reprimand || S.flags.cheatCaught;
  if (bad) {
    music("sad");
    return narr(S.car ? [["h_02"]] : [["h_01","h_02"]]).then(function(){ return reprimandScene(); });
  }
  var warm = S.fam>=45;
  curQueue=["h_01","h_02"];
  // بالعربية؟ car_home قال إنه رجع بيها، فمفيش «قفلت المحل ومشيت لحد البيت» تاني
  var walk = S.car ? [] : [["h_01"]];
  return narr(walk.concat([["h_02"],[warm?"h_03":"h_04"]]))
    .then(function(){ return sfx(warm?"home_warm":"home_cold"); })
    .then(function(){ return homeDialog(); });
}
function reprimandScene(){
  music("sad");
  musicBit("mx_sad");
  var who = houseWho();
  var loss = S.flags.reprimand && !S.flags.cheatCaught;
  var line = who==="father" ? (S.gender==="m"?"sc_father":"sc_father_f")
           : who==="mother" ? (S.gender==="m"?"sc_mother":"sc_mother_f")
           : who==="self" ? "sc_01"
           : (S.gender==="m"?"sc_spouse":"sc_spouse_f");
  curQueue=[line];
  var parts = [[line]];
  if (loss) parts.push(["sc_loss_01"],["sc_loss_02"]);
  parts.push(["sc_01"],["sc_02"],["sc_03"],["nt_home"]);
  addFam(-18); updMeters();
  return narr(parts)
    .then(function(){ return amb("home_cold"); })
    .then(function(){ return sfx("chime_bad"); })
    .then(function(){ return sfx("intuition"); })
    .then(function(){
      return choose([
        {label:"أعتذر وأقول الحق",value:"apol",say:"ch_20"},
        {label:"أبرر وأقول إنها ظروف",value:"excuse",say:"ch_21"},
        {label:"أسكت",value:"silent",say:"ch_22"}
      ]);
    })
    .then(function(v){
      if (v==="apol"){ addFam(12); updMeters(); return narr([[truthId()]]); }
      if (v==="excuse"){ addFam(-4); updMeters(); return narr([["hr_hide_"+TCODE[S.temper]]]); }
      addFam(-8); updMeters(); return narr([["sc_after_01"]]);
    })
    .then(function(){ return billsScene(); });
}

function homeDialog(){
  var who=houseWho();
  if(who==="self"){
    curQueue=["hf_self"];
    narr([["hf_self"]]).then(function(){ return choose([
      {label:"اقعد مع نفسك وتفكر",value:"truth",say:"ch_23"},
      {label:"تجنّب التفكير ونام",value:"hide",say:"ch_24"},
      {label:"تكلّم مع حد في التليفون",value:"ask",say:"ch_25"}
    ]);}).then(function(v){ return homeAnswer(v,who); });
    return;
  }
  var ask = who==="father" ? (S.gender==="m"?"hf_father":"hf_father_f")
          : who==="mother" ? (S.gender==="m"?"hf_mother":"hf_mother_f")
          : (S.gender==="m"?"hf_spouse":"hf_spouse_f");
  curQueue=[ask];
  return narr([[ask],["ha_01"]])
    .then(function(){ return sfx("intuition"); })
    .then(function(){ return choose([
      {label:"أقول الحقيقة كاملة",value:"truth",say:"ch_26"},
      {label:"أقول الدنيا ماشية وأخفي",value:"hide",say:"ch_27"},
      {label:"أطلب رأيه قبل ما أتكلم",value:"ask",say:"ch_28"}
    ]);}).then(function(v){ return homeAnswer(v,who); });
}
function homeAnswer(v,who){
  var t=S.temper;
  curQueue=["hr_"+v+"_"+TCODE[t]];
  if(v==="truth"){ addFam(10); S.flags.familyHonest=1; }
  else if(v==="hide"){ addFam(-10); }
  else { addFam(6); }
  S.fam=Math.max(0,Math.min(100,S.fam)); updMeters();
  var pair = v==="truth" ? ["hr_truth_r1","hr_truth_r2"] : (v==="hide" ? ["hr_hide_r1","hr_hide_r2"] : ["hr_ask_r1","hr_ask_r2"]);
  return narr([["hr_"+v+"_"+TCODE[t]], pair]).then(function(){ return billsScene(); });
}

/* ===================== ٧. مصاريف البيت ===================== */
function billsScene(){
  setScene("مصاريف الشهر");
  curQueue=["hm_01","hm_02"];
  var cat=ageCat();
  var catLine = cat==="young" ? (S.gender==="m"?"hm_young_m":"hm_young_f")
              : cat==="mid" ? "hm_parent" : "hm_old";
  var due = ECON_FIX.bills;
  return narr([["hm_01","hm_02"],[catLine]])
    .then(function(){
      if(S.money < due){
        addFam(-12); S.money=Math.max(0,S.money-20); updMeters();
        return narr([["hm_broke"]]).then(function(){ return nightScene(); });
      }
      return narr([["nt_bills"]], "كمّل", true).then(function(){ return choose([
        {label:"أدفع مصاريف البيت ("+due+" جنيه)",value:"pay",say:"ch_29"},
        {label:"أأجّل الدفع",value:"skip",say:"ch_30"}
      ]); }).then(function(v){
        if(v==="pay"){
          if (!spend(due)) return say(["no_cash"]); addFam(10); S.flags.paidBills=1; updMeters();
          return narr([["hm_pay"]]);
        }
        addFam(-8); updMeters();
        return narr([["hm_skip"]]);
      }).then(function(){
        if(S.fam>=55) return narr([["fam_up"]]);
        if(S.fam>=40) return narr([["fam_same"]]);
        return narr([["fam_down"]]);
      }).then(nightScene);
    });
}

/* ===================== ٨. الليل ===================== */
function nightRoutine(){
  setScene("الليل");
  return Promise.resolve();
}

function nightScene(){
  setScene("الليل");
  curQueue=["night_01"];
  var rentP = rentEndOfDay();
  // الليل كله رجع زي ما كان، تلات مراحل، وكل جولة لحد خمس سطور
  // البيت اتوصّل في homeScene: مفيش رجوع تاني في نفس الليلة، والباب مابيتفتحش مرتين.
  // جرس الشقة ليه صوته هو (door_flat)، ومش بيضرب غير لو فيه حد في البيت يفتح.
  return rentP
    .then(function(){ return narr([["night_01","night_02","night_03"]], "كمّل", true, 4); })
    .then(function(){ return sfx("chair"); })
    .then(function(){
      if (houseAlone()) return Promise.resolve();   // مفيش حد يفتح، فمفيش جرس
      return sfx("door_flat");
    })
    .then(function(){
      var first = houseAlone() ? ["ev_06"] : ["ev_05","ev_06"];
      return narr([first,["ev_07","ev_08"],["ev_09","ev_10"]], "كمّل", true, 4);
    })
    .then(function(){ return sfx("slippers"); })
    .then(function(){ return sfx("steps"); })
    .then(function(){ return sfx("room_open"); })
    .then(function(){ return narr([["ev_11","ev_12"],["ev_13","ev_14"]], "كمّل", true, 4); })
    .then(function(){ return sfx("room_close"); })
    .then(function(){ return sfx("bed"); })
    .then(function(){ return sfx("light_switch"); })
    .then(function(){ return amb("tension"); })
    .then(function(){
      S.cal=addDays(S.cal,1);
      if(isBirthday(S.cal,S.birth)){
        S.age+=1; updMeters();
        return narr([["bd_01"],[S.age<=25?"bd_young":(S.age<=40?"bd_mid":"bd_old")]]);
      }
    })
    .then(dayTwo);
}

/* ===================== ٩. اليوم التاني: التحقيق ===================== */
function dayTwo(){
  S.day=2;
  S.flags.stockShort = 1;
  updMeters();
  music("tense");
  musicBit("mx_sus");
  curQueue=[dayCounter(2)];
  return say(curQueue)
    .then(function(){
      setScene("اليوم التاني");
      // الجرس أول ما الضابط يدخل، قبل أي كلمة منه. كان بيتضرب بعد ما يتكلم.
      return sfx("bell");
    })
    .then(function(){
      return narr([["d2_01"],["d2_02"],["d2_03"]])
        .then(function () {
          // d2_04 كان بيقول «حوالي مية جنيه» والبضاعة الناقصة بأسعار المحل ٦٣٣.
          // بقى الرقم بيتقال من نفس الجدول اللي المحل بيبيع بيه.
          return priceSay("money_loss", stockShortValue());
        })
        .then(function () {
          return narr([["d2_05"],["d2_06"],[addrKey("officer")],["d2_07"],["d2_08"],["nt_invest"]]);
        });
    })
    .then(function(){ return amb("amb_shop"); })
    .then(function(){ return sfx("intuition"); })
    .then(questionOne);
}
function questionOne(){
  setScene("سؤال أول");
  curQueue=["q1_01"];
  return say(curQueue)
    .then(function(){
      return choose([
        {label:"أيوه، أنا اللي بقفل بيدي",value:"a",say:"ch_31"},
        {label:"لأ، ساعات حد بيساعدني",value:"b",say:"ch_32"}
      ]);
    })
    .then(function(v){
      if(v==="a"){
        return narr([["q1_a_ha","q1_a_01"]]).then(function(){ S.invest+=1; return questionTwo(); });
      }
      if (!isPresent("karim")) return narr([["q1_b_ha","q1_b_01"],["q1_b_03b"]]).then(function(){ S.invest-=1; return questionTwo(); });
      return narr([["q1_b_ha","q1_b_01"],["q1_b_02","q1_b_03"]]).then(function(){ S.invest-=1; return questionTwo(); });
    });
}
function questionTwo(){
  setScene("سؤال تاني");
  curQueue=["q2_01"];
  return say(curQueue)
    .then(function(){
      return choose([
        {label:"محدش غيري",value:"a",say:"ch_33"},
        {label:"كريم بيدخل يحط البضاعة",value:"b",say:"ch_34"}
      ]);
    })
    .then(function(v){
      if(v==="a"){
        return narr([["q2_a_ha","q2_a_01"]]).then(function(){ S.invest+=1; return questionThree(); });
      }
      return narr([["q2_b_ha","q2_b_01"]]).then(function(){ S.invest+=0; return questionThree(); });
    });
}
function questionThree(){
  setScene("سؤال تالت");
  curQueue=["q3_01"];
  return say(curQueue)
    .then(function(){
      return choose([
        {label:"لأ، مش شاكك في حد",value:"a",say:"ch_35"},
        {label:"أيوه، في حد بيسأل عن أسعاري كتير",value:"b",say:"ch_36"},
        {label:"مش عارف، وده اللي مخوفني",value:"c",say:"ch_37"}
      ]);
    })
    .then(function(v){
      if(v==="a"){ S.invest+=0; return narr([["q3_a_ha","q3_a_01"]]); }
      if(v==="b"){ S.invest+=1; return narr([["q3_b_ha","q3_b_01"],["q3_b_02"]]); }
      S.invest+=1; return narr([["q3_c_ha","q3_c_01"]]);
    })
    .then(verdict);
}
function verdict(){
  music(S.rep >= 55 ? "warm" : "tense");
  setScene("نتيجة التحقيق");
  var good = (S.invest >= 2) || (S.rep >= 65);
  curQueue=[good?"v_good_01":"v_bad_01"];
  var verdictIds = good ? ["v_good_01","v_good_02","v_good_03"] : ["v_bad_01","v_bad_02","v_bad_03"];
  if(good){ S.rep = clampRep(S.rep + 12); } else { S.rep = clampRep(S.rep - 12); }
  S.rep=Math.max(0,Math.min(100,S.rep));
  S.energy=Math.max(10, S.energy-6);
  updMeters();
  var nm = null;
  if (S.rep >= 55 && Math.random() < 0.5) nm = "nm_caught";
  else if (S.fam >= 50 && Math.random() < 0.4) { S.rep = clampRep(S.rep + 2); updMeters(); nm = "nm_customer"; }
  // تلات جولات: الحكم، اللي حصل، آخر اليوم
  return sfx(good?"chime_good":"chime_bad")
    .then(function(){ return amb("tension"); })
    .then(function(){ return narr([verdictIds, nm ? [nm] : [], ["z_01","z_02","z_03"],
                                 ["z_04","z_05","z_06"], approachIds()]); })
    .then(dayLoopIntro);
}
function approachIds(){
  var p = Math.min(1, (S.money / GOAL) * 0.6 + (S.rep / 100) * 0.4);
  if (p >= 0.7) return ["ap_close"];
  if (p >= 0.35) return ["ap_mid"];
  return ["ap_far"];
}

/* ===================== ١٠. حلقة الأيام ===================== */
function dayLoopIntro(){
  setScene("أيام جاية");
  curQueue=["lp_end"];
  return say(curQueue)
    .then(function(){ advanceDay(); })
    .then(function(){
      return choose([
        {label:"أكمّل يوم تاني",value:"more",say:"ch_38"},
        {label:"أقفل اللعبة",value:"stop",say:"ch_39"}
      ]);
    })
    .then(function(v){
      if(v==="stop") return gameOver("وقفت اللعبة. المحل مستني لما ترجع.", true);
      return loopDay();
    });
}

/* اليوم اللي خلص بيتسجّل على طول: لو قفل اللعبة عند السؤال، بيرجع بكرة مش النهاردة */
function advanceDay(){
  S.day+=1;
  S.cal=addDays(S.cal,1);
  saveGame();
}
function loopDay(){
  return enterDay(false);
}
/* فتح اليوم: من هنا بيبدأ اليوم، ومن هنا بيكمّل الحفظ */
/* ===================== الفرع: محل تاني في الشارع اللي ورا =====================
   إيجار لوحده، وسمعة لوحدها، وإنت واحد. كل رقم هنا مقيس على منحنى اللعب:
   المحل القديم بيعمل حوالي ٣٠٠ في اليوم لما يمشي كويس، والإيجار ٦٠٠ كل ٧ أيام.
   ========================================================================== */
var BR = {
  deposit: 1500,      // مرة واحدة
  rent: 200,          // إيجار الفرع لوحده
  rentEvery: 8,       // كل ٨ أيام، مش مع إيجار البيت
  base: 80,           // الفرع وهو لسه مايعرفش حد
  perRep: 3,          // كل نقطة سمعة للفرع بتزوّد ٣ في اليوم
  startRep: 40,       // بيبدأ بـ٤٠: اسمه سبقه، والشارع التاني سمع عنه
  growAttend: 4,      // يوم يقفه فيه: +٤ سمعة (بيمشي بسرعة في الأول)
  quietRep: 30,       // تحت ٣٠ مفيش زباين، والسمعة بتزيد واحدة
  empShare: 0.65,     // الموظف لو وقف فيه بدالك
  splitShare: 0.55,   // يوم مقسوم
  mainStaffed: 120,   // الموظف لو وقف في المحل القديم بدالك
  unlockDay: 10,
  unlockRep: 60,
  unlockCash: 2500,
  repFloorMain: 35,   // المحل القديم ماينهارش لو اللاعب اتلهى في الفرع
  neglectFloor: 40    // أرضية الإهمال: الغياب لوحده ماينزلش سمعة أي محل تحت ٤٠
};
var BR_MODE = "main";
var REP_DAY0 = 50;      // سمعة المحل القديم أول اليوم: القفل بيمنعها من الزيادة وهو في الفرع
function branchState() {
  // خانة جديدة في الحفظ: كلها بديفولت، ومفيش شرط جديد في loadGame
  if (!S.branch) S.branch = { owned: 0, rep: BR.startRep, opened: 0, dueDay: 0, saidNo: 0 };
  var b = S.branch;
  if (b.owned === undefined) b.owned = 0;
  if (b.rep === undefined) b.rep = BR.startRep;
  if (b.opened === undefined) b.opened = 0;
  if (b.dueDay === undefined) b.dueDay = 0;
  if (b.boughtDay === undefined) b.boughtDay = -1;
  if (b.saidNo === undefined) b.saidNo = 0;
  return b;
}
function branchTake() { var b = branchState(); return BR.base + BR.perRep * b.rep; }
function branchOwned() { return !!branchState().owned; }
function branchOfferReady() {
  var b = branchState();
  if (b.owned) return false;
  if (S.day < BR.unlockDay) return false;
  if ((S.rep || 0) < BR.unlockRep) return false;
  if ((S.money || 0) < BR.unlockCash) return false;
  if (b.saidNo && S.day - b.saidNo < 5) return false;   // «مش دلوقتي» معناها استنى شوية
  return true;
}
function branchOfferScene() {
  var b = branchState();
  setScene("محل في الشارع اللي ورا");
  return say(["br_offer_ctl"])
    .then(function () { return say(["br_offer_ask"]); })
    .then(function () { return priceSay("br_deposit_lead", BR.deposit); })
    .then(function () { return priceSay("br_rent_lead", BR.rent); })
    .then(function () {
      return choose([
        { label: "أدفع المقدم", value: "yes", say: "br_offer_yes" },
        { label: "مش دلوقتي", value: "no", say: "br_offer_no" }
      ]);
    })
    .then(function (v) {
      if (v !== "yes") { b.saidNo = S.day; return Promise.resolve(); }   // br_offer_no اتقالت في الاختيار
      if ((S.money || 0) < BR.deposit) return say(["br_offer_poor"]);
      S.money -= BR.deposit;
      b.owned = 1; b.dueDay = S.day + BR.rentEvery; b.saidNo = 0; b.boughtDay = S.day;
      updMeters(); saveGame();
      return Promise.resolve();   // br_offer_yes اتقالت في الاختيار، مفيش تكرار
    });
}
/* التوظيف بعد اليوم الأول: مرة واحدة في اليوم، وبس لو عنده فرع ومحدش واقف فيه.
   نفس مشهد التوظيف ونفس السطور. مفيش سطر جديد. */
function hireDue() {
  var b = branchState();
  if (!b.owned) return false;
  if (S.flags.emp) return false;
  // لو قال لأ، السؤال مايرجعش قبل تلات أيام. مش كل يوم.
  if (S.flags.hireAskedDay && (S.day - S.flags.hireAskedDay) < 3) return false;
  return true;
}
function branchPick() {
  if (!branchOwned()) return Promise.resolve(null);
  return choose([
    { label: "المحل القديم", value: "main", say: "br_pick_main" },
    { label: "الفرع", value: "branch", say: "br_pick_branch" },
    { label: "أقسم اليوم", value: "split", say: "br_pick_split" }
  ]).then(function (v) {
    BR_MODE = v || "main";
    if (BR_MODE === "branch" && hireDue()) { S.flags.hireAskedDay = S.day; return hiringScene(); }
    return null;
  });
}
/* يوم في الفرع: زبونين من نفس بركة المحل، والفلوس من سمعة الفرع */
function branchDay() {
  var b = branchState();
  var first = !b.opened;
  b.opened = 1;
  setScene("الفرع");
  var keepRep = S.rep;                       // سمعة المحل القديم بتستنى برة
  var p = first ? say(["br_open_first"]) : Promise.resolve();
  return p.then(function () { return sfx("door_open"); })
    .then(function () { return amb("amb_shop"); })
    .then(function () {
      if (b.rep < BR.quietRep) {             // الشارع لسه مايعرفش الفرع
        b.rep = Math.min(100, b.rep + 1);
        updMeters();
        return say(["br_quiet"]);
      }
      S.rep = b.rep;                         // البركة بتشوف سمعة الفرع، مش سمعة المحل القديم
      return runUnits(drawUnits().slice(0, 3)).then(function () {
        var was = b.rep;
        // سمعة الفرع بتزيد بالوقت اللي بيقفه فيه، مش بعدد اختياراته:
        // زيادة واحدة في اليوم، عشان الوصول للقمة ياخد أسبوعين مش تلات أيام
        b.rep = Math.min(100, was + BR.growAttend);
        S.rep = keepRep;                     // وسمعة المحل القديم زي ما كانت
        S.money += branchTake();
        updMeters();
        var crossed = Math.floor(b.rep / 10) > Math.floor(was / 10);
        return say([first ? "br_first_cust" : "br_good"]).then(function () {
          return crossed ? say(["br_rep_up"]) : null;
        });
      });
    })
    .then(function () { return ambStop("amb_shop"); })
    .then(function () { return say(["br_close"]); });
}
/* تسوية الفرع آخر اليوم: الموظف بيغطي المحل التاني، أو المحل التاني بيقفل */
function branchSettle() {
  var b = branchState();
  if (!b.owned) return Promise.resolve(null);
  if (b.boughtDay === S.day) return Promise.resolve(null);   // يوم الشراء مفيش خصم: لسه ماخدش قرار
  if (BR_MODE === "branch") {
    if (S.flags.emp) {
      // المحل القديم مفتوح بالموظف: سمعة النهاردة مش بتحسب له، ومابيخسرش حاجة
      S.rep = Math.max(BR.repFloorMain, REP_DAY0);
      S.money += BR.mainStaffed; updMeters();
      return say(["br_emp_main"]);
    }
    // المحل القديم مقفول: سمعة النهاردة مش بتحسب له، وبيخسر نقطة من الإهمال،
    // بس الإهمال لوحده ماينزلهاش تحت ٤٠. يوم ما يقف فيه، النمو العادي يرجع.
    S.rep = Math.max(BR.neglectFloor, REP_DAY0 - 1); updMeters();
    return say(["br_branch_only"]);
  }
  if (BR_MODE === "split") {
    S.money += Math.round(branchTake() * BR.splitShare);
    b.rep = Math.min(100, b.rep + 1);
    S.rep = Math.min(100, (S.rep || 0) + 1);
    updMeters();
    return say(["br_day_both"]);
  }
  // اللاعب في المحل القديم
  if (S.flags.emp) {
    S.money += Math.round(branchTake() * BR.empShare);
    updMeters();
    return say(["br_emp_open"]);
  }
  // فرع محدش وقف فيه: نقطة إهمال في اليوم، وماينزلش تحت ٤٠ من الإهمال لوحده.
  b.rep = Math.max(BR.neglectFloor, b.rep - 1);
  if (!b.saidNeed) { b.saidNeed = 1; return say(["br_need_emp"]); }   // أول مرة: الفرع محتاج حد
  return say(["br_shut"]);
}
/* إيجار الفرع: ساعته لوحده */
function branchRent() {
  var b = branchState();
  if (!b.owned) return Promise.resolve(null);
  if (S.day < b.dueDay) return Promise.resolve(null);
  if ((S.money || 0) >= BR.rent) {
    S.money -= BR.rent; b.dueDay += BR.rentEvery; updMeters(); saveGame();
    return priceSay("br_rent_due", BR.rent).then(function () { return say(["br_rent_paid"]); });
  }
  S.money = Math.max(0, (S.money || 0) - 20);
  b.rep = Math.max(0, b.rep - 5);
  updMeters();
  return say(["br_rent_late"]).then(function () { return say(["br_rep_down"]); });
}

/* ===================== بركة اليوم =====================
   اليوم مش مسار. بنسحب من البركة، ومفيش نفس وش مرتين ورا بعض،
   ومفيش نفس توليفة في آخر سبع أيام.
   ===================================================== */

/* ---------- شادي: الولد اللي حاول يسرق ---------- */
function unitBoy(){
  var f = poolFlags();
  setScene("شادي");
  present("boy");
  return narr([["boy_in"],["in_boy_1"],["boy_caught"]]).then(function(){
    return choose([
      {label:"أسامحه وأسيبها تعدي", value:"let", say:"ch_55"},
      {label:"أنده على أبوه", value:"dad", say:"ch_56"},
      {label:"أوديه القسم", value:"police", say:"ch_57"}
    ]);
  }).then(function(v){
    f.boySeen = 1;
    if (v === "let") { S.rep = clampRep(S.rep + 3); f.rtBoy = 1; return say(["boy_let"]); }
    if (v === "dad") { S.rep = clampRep(S.rep + 4); S.money += 10; return say(["boy_dad"]); }
    S.rep = clampRep(S.rep + 6); S.fam -= 3; return say(["boy_police"]);
  }).then(function(){
    S.rep = Math.max(0, Math.min(100, S.rep)); updMeters();
    return say(["in_boy_2"]);
  });
}

/* ---------- أم فتحي: الست اللي بتفاصل ---------- */
function unitOldw(){
  var f = poolFlags();
  setScene("أم فتحي");
  return narr([["ow_in"],["ow_ask"],["in_ow_1"]]).then(function(){
    return choose([
      {label:"أثبت على السعر", value:"hold", say:"ch_58"},
      {label:"أنزّل لها شوية", value:"drop", say:"ch_59"},
      {label:"أديلها زيادة", value:"extra", say:"ch_60"}
    ]);
  }).then(function(v){
    if (v === "hold") { S.rep = clampRep(S.rep + 2); f.rtOw = 1; return narr([["ow_hold"],["in_ow_2"]]); }
    if (v === "drop") { S.money += 4; S.rep = clampRep(S.rep - 1); return say(["ow_drop"]); }
    if (!spend(5)) return say(["no_cash"]); S.rep = clampRep(S.rep + 2); return say(["ow_extra"]);
  }).then(function(){
    S.rep = Math.max(0, Math.min(100, S.rep)); updMeters();
    return null;
  });
}

/* ---------- أستاذة منى: طلبية المدرسة ---------- */
function unitTeach(){
  var f = poolFlags();
  setScene("أستاذة منى");
  return narr([["te_in"],["te_ask"],["in_te_1"]]).then(function(){
    return choose([
      {label:"أعمل لها سعر جملة", value:"whole", say:"ch_61"},
      {label:"أطلب السعر العادي", value:"normal", say:"ch_62"},
      {label:"أقولها مش هقدر", value:"no", say:"ch_63"}
    ]);
  }).then(function(v){
    if (v === "whole") { S.money += 120; S.rep = clampRep(S.rep + 8); f.rtTe = 1; return say(["te_wholesale"]); }
    if (v === "normal") { S.money += 180; S.rep = clampRep(S.rep - 2); return say(["te_normal"]); }
    S.rep = clampRep(S.rep - 4); return say(["te_no"]);
  }).then(function(){
    S.rep = Math.max(0, Math.min(100, S.rep)); updMeters();
    return null;
  });
}

/* ---------- الضابط سامي: تفتيش ---------- */
function unitOfficer(){
  setScene("تفتيش");
  present("officer");
  sfx("tx_pol");
  return narr([["off_in"],["in_off_1"]]).then(function(){
    return narr([["q1_01"]]).then(function(){
      return choose([
        {label:"أيوه، أنا اللي بقفل بيدي", value:"a", say:"q1_a_ha"},
        {label:"ساعات حد بيساعدني", value:"b", say:"q1_b_ha"}
      ]);
    }).then(function(v){
      return say([v === "a" ? "q1_a_01" : "q1_b_01"]);
    });
  }).then(function(){
    return say(["q3_01"]).then(function(){
      return choose([
        {label:"لأ، مش شاكك في حد", value:"a", say:"q3_a_ha"},
        {label:"أيوه، في حد", value:"b", say:"q3_b_ha"}
      ]);
    }).then(function(v){
      if (v === "a") { S.rep = clampRep(S.rep + 3); return say(["q3_a_01"]); }
      S.rep = clampRep(S.rep - 2); return say(["q3_b_02"]);
    });
  }).then(function(){
    S.rep = Math.max(0, Math.min(100, S.rep)); updMeters();
    return say(["off_end"]);
  });
}

/* ---------- قطع النور ---------- */
function unitCut(){
  setScene("قطع النور");
  return narr([["ec_1"],["ec_2"]]).then(function(){
    return choose([
      {label:"أقفل وأستنى", value:"close", say:"ch_64"},
      {label:"أبيع بالشمع", value:"candle", say:"ch_65"},
      {label:"أشيل اللبن وأحفظه", value:"ice", say:"ch_66"}
    ]);
  }).then(function(v){
    if (v === "close") { if (!spend(8)) return say(["no_cash"]); return say(["ec_close"]); }
    if (v === "candle") { S.money += 12; S.rep = clampRep(S.rep + 3); return say(["ec_candle"]); }
    if (!spend(6)) return say(["no_cash"]); S.rep = clampRep(S.rep + 1); return say(["ec_ice"]);
  }).then(function(){
    S.rep = Math.max(0, Math.min(100, S.rep)); updMeters();
    return say(["ec_after"]);
  });
}

/* ---------- الطلبية اللي مجتش ---------- */
function unitDelivery(){
  setScene("الطلبية");
  return narr([["ed_1"],["ed_2"]]).then(function(){
    return choose([
      {label:"أستنى لحد بكرة", value:"wait", say:"ch_67"},
      {label:"أشتري من مورد تاني", value:"other", say:"ch_68"},
      {label:"أقفل النهاردة", value:"close", say:"ch_69"}
    ]);
  }).then(function(v){
    if (v === "wait") { if (!spend(5)) return say(["no_cash"]); S.rep = clampRep(S.rep - 1); return say(["ed_wait"]); }
    if (v === "other") { S.money += 10; S.rep = clampRep(S.rep + 1); return say(["ed_other"]); }
    if (!spend(10)) return say(["no_cash"]); return say(["ed_close"]);
  }).then(function(){
    S.rep = Math.max(0, Math.min(100, S.rep)); updMeters();
    return null;
  });
}

/* ---------- الزحمة ---------- */
function unitRush(){
  setScene("زحمة");
  return narr([["ez_1"],["ez_2"]]).then(function(){
    return choose([
      {label:"أخدم اللي بيستعجل", value:"fast", say:"ch_70"},
      {label:"أخدم بالترتيب", value:"order", say:"ch_71"},
      {label:"أطلب من واحد يستنى", value:"wait", say:"ch_72"}
    ]);
  }).then(function(v){
    if (v === "fast") { S.money += 8; S.rep = clampRep(S.rep - 3); return say(["ez_fast"]); }
    if (v === "order") { S.money += 6; S.rep = clampRep(S.rep + 3); return say(["ez_order"]); }
    S.money += 2; return say(["ez_wait"]);
  }).then(function(){
    S.rep = Math.max(0, Math.min(100, S.rep)); updMeters();
    return null;
  });
}

/* ---------- تسريب في التلاجة ---------- */
function unitLeak(){
  setScene("التلاجة");
  return narr([["el_1"],["el_2"]]).then(function(){
    return choose([
      {label:"أصلّحه دلوقتي", value:"fix", say:"ch_73"},
      {label:"أحط طبق وأستنى", value:"wait", say:"ch_74"}
    ]);
  }).then(function(v){
    if (v === "fix") { if (!spend(15)) return say(["no_cash"]); S.rep = clampRep(S.rep + 3); return say(["el_fix"]); }
    if (!spend(3)) return say(["no_cash"]); return say(["el_wait"]);
  }).then(function(){
    S.rep = Math.max(0, Math.min(100, S.rep)); updMeters();
    return null;
  });
}

/* ---------- المطرة ---------- */
function unitRain(){
  setScene("المطرة");
  return narr([["ew_1"],["ew_2"]]).then(function(){
    return choose([
      {label:"أنزل أكنس المية", value:"sweep", say:"ch_75"},
      {label:"أسيبها لحد ما تقف", value:"leave", say:"ch_76"}
    ]);
  }).then(function(v){
    if (v === "sweep") { S.rep = clampRep(S.rep + 4); S.energy -= 5; return say(["ew_sweep"]); }
    S.rep = clampRep(S.rep - 2); return say(["ew_leave"]);
  }).then(function(){
    S.rep = Math.max(0, Math.min(100, S.rep)); updMeters();
    return null;
  });
}

/* ---------- اللي رجع: زبون رفضته، أو ولد سامحته ---------- */
function carryLines(){
  var f = poolFlags();
  var q = [], done = [];
  if (f.rtBoy) { q.push("rt_boy"); done.push("rtBoy"); }
  if (f.rtOw) { q.push("rt_ow"); done.push("rtOw"); }
  if (f.rtTe) { q.push("rt_te"); done.push("rtTe"); }
  if (!q.length) return Promise.resolve();
  done.forEach(function (k) { f[k] = 0; });
  if (f.tab > 0) q.unshift("rt_1");
  return say(q);
}

var POOL = [
  { id: "plain",    run: unitPlain,      tag: "person" },
  { id: "sayed",    run: customerSayed,  tag: "person" },
  { id: "huda",     run: customerHuda,   tag: "person" },
  { id: "karim",    run: customerKarim,  tag: "person" },
  { id: "boy",      run: unitBoy,        tag: "person" },
  { id: "oldw",     run: unitOldw,       tag: "person" },
  { id: "teach",    run: unitTeach,      tag: "person" },
  { id: "supplier", run: supplierScene,  tag: "heavy"  },
  { id: "officer",  run: unitOfficer,    tag: "heavy"  },
  { id: "cut",      run: unitCut,        tag: "heavy"  },
  { id: "delivery", run: unitDelivery,   tag: "heavy"  },
  { id: "rush",     run: unitRush,       tag: "light"  }
];
/* المقاطعات: بتدخل في النص بدل سحب عادي */
var INTERRUPTS = [
  { id: "leak", run: unitLeak, tag: "light" },
  { id: "rain", run: unitRain, tag: "heavy" }
];
/* ===================== أحداث المحل =====================
   صوت المحل بين المشاهد، مش فوق كلام ومش وسط اختيار.
   صوتين ورا بعض ممنوع، والجرس مايدقش قبل زبون حقيقي.
   ===================================================== */
var TEX_LAST = 0, TEX_PREV = "", TEX_N = 0;
var TEX_POOL = ["tx_bd","tx_bg","tx_bc","tx_al","tx_bb","tx_i","tx_ap","tx_m","tx_be","tx_bh",
                "tx_v","tx_o","tx_x","tx_ba","tx_t","tx_n"];
var RARE = [
  { line: "ev_call",    snd: "tx_ai", flag: "rCall" },
  { line: "ev_crowd",   snd: "tx_f",  flag: "rCrowd" },
  { line: "ev_argue",   snd: "tx_g",  flag: "rArgue" },
  { line: "ev_scooter", snd: "tx_i",  flag: "rScoot" },
  { line: "ev_water",   snd: "tx_ap", flag: "rWater" },
  { line: "ev_empty",   snd: "tx_x",  flag: "rEmpty" },
  { line: "ev_fridge",  snd: "tx_o",  flag: "rFridge" },
  { line: "ev_left",    snd: "tx_c5", flag: "rLeft" },
  { snd: "tx_amb", flag: "rAmb", quiet: 3 }
];
/* عربية إسعاف: مرة في الأسبوع، مش في يوم الفجر */
function ambOK() {
  var f = poolFlags();
  if (f.fajrDay) return false;
  if (f.lastAmb && (S.day - f.lastAmb) < 7) return false;
  return true;
}
/* الشارع بيسكت: صمت طويل، مش صوت ورا صوت */
function ambQuiet(n) {
  if (window.__ev) window.__ev.push("amb:" + S.day);
  var p = sfx("tx_amb");
  for (var i = 0; i < n; i++) {
    p = p.then(function () { return wait(1500); })
         .then(function () { return sfx("tx_empty"); })
         .then(function () { return wait(1900); });
  }
  return p;
}
var FORCE_AMB = /[?&]amb=1/.test(location.search);
/* دفعة تانية من أحداث المحل: حاجة بتحصل، وبتعدّي. كل واحدة مرة في الجولة */
var EV2 = [
  { line: "ev2_01", snd: "tx_ap", flag: "q_01" },
  { line: "ev2_02", snd: "tx_bb", flag: "q_02" },
  { line: "ev2_03", snd: "tx_t", flag: "q_03" },
  { line: "ev2_04", snd: "tx_m", flag: "q_04" },
  { line: "ev2_05", snd: "tx_ai", flag: "q_05" },
  { line: "ev2_06", snd: "tx_i", flag: "q_06" },
  { line: "ev2_07", snd: "tx_bd", flag: "q_07" },
  { line: "ev2_08", snd: "tx_ai", flag: "q_08" },
  { line: "ev2_09", snd: "tx_bg", flag: "q_09" },
  { line: "ev2_10", snd: "tx_al", flag: "q_10" },
  { line: "ev2_11", snd: "tx_bb", flag: "q_11" },
  { line: "ev2_12", snd: "tx_bc", flag: "q_12" },
  { line: "ev2_13", snd: "tx_ai", flag: "q_13" },
  { line: "ev2_14", snd: "tx_v", flag: "q_14" },
  { line: "ev2_15", snd: "tx_g", flag: "q_15" },
  { line: "ev2_16", snd: "tx_be", flag: "q_16" },
  { line: "ev2_17", snd: "tx_bd", flag: "q_17" },
  { line: "ev2_18", snd: "tx_ap", flag: "q_18" },
  { line: "ev2_19", snd: "tx_al", flag: "q_19" },
  { line: "ev2_20", snd: "tx_t", flag: "q_20" },
  { line: "ev2_21", snd: "tx_be", flag: "q_21" },
  { line: "ev2_22", snd: "tx_m", flag: "q_22" },
  { line: "ev2_23", snd: "tx_bh", flag: "q_23" },
  { line: "ev2_24", snd: "tx_ai", flag: "q_24" },
  { line: "ev2_25", snd: "tx_al", flag: "q_25" },
  { line: "ev2_26", snd: "tx_v", flag: "q_26" },
  { line: "ev2_27", snd: "tx_f", flag: "q_27" },
  { line: "ev2_28", snd: "tx_be", flag: "q_28" },
  { line: "ev2_29", snd: "tx_m", flag: "q_29" },
  { line: "ev2_30", snd: "tx_bh", flag: "q_30" }
];
/* دفعة تالتة: حياة الشارع والمحل، مرة في اليوم */
var EV3 = [
  { line: "ev3_01", snd: "tx_m", flag: "r_01" },
  { line: "ev3_02", snd: "tx_al", flag: "r_02" },
  { line: "ev3_03", snd: "tx_be", flag: "r_03" },
  { line: "ev3_04", snd: "tx_i", flag: "r_04" },
  { line: "ev3_05", snd: "tx_bb", flag: "r_05" },
  { line: "ev3_06", snd: "tx_be", flag: "r_06" },
  { line: "ev3_07", snd: "tx_al", flag: "r_07" },
  { line: "ev3_08", snd: "tx_bd", flag: "r_08" },
  { line: "ev3_09", snd: "tx_al", flag: "r_09" },
  { line: "ev3_10", snd: "tx_f", flag: "r_10" },
  { line: "ev3_11", snd: "tx_m", flag: "r_11" },
  { line: "ev3_12", snd: "tx_v", flag: "r_12" },
  { line: "ev3_13", snd: "tx_bd", flag: "r_13" },
  { line: "ev3_14", snd: "tx_bg", flag: "r_14" },
  { line: "ev3_15", snd: "tx_t", flag: "r_15" },
  { line: "ev3_16", snd: "tx_ai", flag: "r_16" },
  { line: "ev3_17", snd: "tx_o", flag: "r_17" },
  { line: "ev3_18", snd: "tx_bb", flag: "r_18" },
  { line: "ev3_19", snd: "tx_be", flag: "r_19" },
  { line: "ev3_20", snd: "tx_ai", flag: "r_20" },
  { line: "ev3_21", snd: "tx_f", flag: "r_21" },
  { line: "ev3_22", snd: "tx_ai", flag: "r_22" },
  { line: "ev3_23", snd: "tx_al", flag: "r_23" },
  { line: "ev3_24", snd: "tx_bb", flag: "r_24" },
  { line: "ev3_25", snd: "tx_m", flag: "r_25" },
  { line: "ev3_26", snd: "tx_ai", flag: "r_26" },
  { line: "ev3_27", snd: "tx_i", flag: "r_27" },
  { line: "ev3_28", snd: "tx_be", flag: "r_28" },
  { line: "ev3_29", snd: "tx_bb", flag: "r_29" },
  { line: "ev3_30", snd: "tx_m", flag: "r_30" }
];
var EV3_MAX = 1;
function ev3Beat() {
  var f = poolFlags();
  if ((f.ev3Day || 0) >= EV3_MAX) return null;
  var avail = EV3.filter(function (e) {
    if (!lineHasAudio(e.line)) return false;    // حدث من غير صوته مايتشغّلش
    var last = f[e.flag] || 0;
    return !last || (S.day - last) >= 12;
  });
  if (!avail.length) return null;
  var e = avail[Math.floor(Math.random() * avail.length)];
  f[e.flag] = S.day;
  f.ev3Day = (f.ev3Day || 0) + 1;
  if (window.__ev) window.__ev.push("ev3:" + e.line);
  return say([e.line]).then(function () { return sfx(e.snd); });
}
var EV2_MAX = 2;                     // مرتين في اليوم بالكتير
function ev2Beat() {
  var f = poolFlags();
  if ((f.ev2Day || 0) >= EV2_MAX) return null;
  var avail = EV2.filter(function (e) {
    if (!lineHasAudio(e.line)) return false;    // حدث من غير صوته مايتشغّلش
    var last = f[e.flag] || 0;
    return !last || (S.day - last) >= 12;      // الحدث بيرجع بعد ١٢ يوم
  });
  if (!avail.length) return null;
  var e = avail[Math.floor(Math.random() * avail.length)];
  f[e.flag] = S.day;
  f.ev2Day = (f.ev2Day || 0) + 1;
  if (window.__ev) window.__ev.push("ev2:" + e.line);
  return say([e.line]).then(function () { return sfx(e.snd); });
}
function shopBeat() {
  if (RUN_OVER || ON_GATE || PANEL_DEPTH > 0) return Promise.resolve();
  var f = poolFlags();
  if (FORCE_AMB && !f.rAmb && ambOK()) {
    f.rAmb = 1; f.lastAmb = S.day; f.rDayDone = 1; TEX_N++;
    if (window.__tex) window.__tex.push("tx_amb");
    return ambQuiet(3);
  }
  var now = Date.now();
  if (!TEST && now - TEX_LAST < 2500) return Promise.resolve();
  TEX_LAST = now;
  // حدث من الدفعة التالتة: مرة في اليوم
  var _e3 = ev3Beat();
  if (_e3) return _e3;
  // حدث من الدفعة التانية: مرتين في اليوم
  var _e2 = ev2Beat();
  if (_e2) return _e2;
  // حدث نادر بالكلام: مرة واحدة في اليوم
  if (!f.rDayDone) {
    var avail = RARE.filter(function (x) {
      if (f[x.flag]) return false;
      if (x.line && !lineHasAudio(x.line)) return false;
      if (x.quiet && !ambOK()) return false;
      return true;
    });
    if (avail.length) {
      var e = avail[Math.floor(Math.random() * avail.length)];
      f[e.flag] = 1; f.rDayDone = 1;
      TEX_N++;
      if (window.__tex) window.__tex.push(e.line || e.snd);
      if (e.quiet) { f.lastAmb = S.day; return ambQuiet(e.quiet); }
      return say([e.line]).then(function () { return sfx(e.snd); });
    }
  }
  var pick = TEX_POOL[Math.floor(Math.random() * TEX_POOL.length)];
  if (pick === TEX_PREV) return Promise.resolve();
  TEX_PREV = pick; TEX_N++;
  if (window.__tex) window.__tex.push(pick);
  return sfx(pick);
}

function runUnits(list) {
  var p = Promise.resolve();
  (list || []).forEach(function (u) {
    p = p.then(function () { if (u && u.run) return u.run(); })
     .then(function () { return shopBeat(); });
  });
  return p;
}
function poolFlags() {
  if (!S.flags) S.flags = {};
  var f = S.flags;
  if (!f.seen) f.seen = {};
  if (!f.recent) f.recent = [];
  return f;
}
function pickOne(pool, used, seen) {
  var bag = [];
  pool.forEach(function (u) {
    if (used[u.id]) return;
    var w = seen[u.id] ? 1 : 3;      // اللي ما شافهوش بيتقدّم
    for (var i = 0; i < w; i++) bag.push(u);
  });
  if (!bag.length) return null;
  return bag[Math.floor(Math.random() * bag.length)];
}
var REGULARS = { sayed: 1, huda: 1, karim: 1 };
function drawOnce(n, poolIn) {
  var f = poolFlags();
  var base = poolIn || POOL;
  var cool = f.cool || [];        // وشوف امبارح مش بيرجعوا النهاردة
  // السمعة الواطية: الزباين القدام بيسيبوا المحل
  var regOK = (S.rep || 0) >= 45;
  var pool = base.filter(function (u) {
    if (u.id === f.lastUnit || cool.indexOf(u.id) >= 0) return false;
    if (!regOK && REGULARS[u.id]) return false;
    return true;
  });
  if (pool.length < n) {
    pool = base.filter(function (u) { return u.id !== f.lastUnit && cool.indexOf(u.id) < 0; });
  }
  if (pool.length < n) pool = base.filter(function (u) { return u.id !== f.lastUnit; });
  var picks = [], used = {};
  for (var k = 0; k < n; k++) {
    var u = pickOne(pool, used, f.seen);
    if (!u) break;
    picks.push(u); used[u.id] = 1;
  }
  return picks;
}
function comboKey(picks) {
  return picks.map(function (u) { return u.id; }).sort().join("+");
}
/* اليوم: ٣ أو ٤ وحدات، ومقاطعة أحياناً */
var WALK_INS = 3;                  // زباين بيدفعوا كل يوم
var PAYING = { plain: 1, teach: 1, sayed: 1, huda: 1 };
var PAY_BIG = ["plain", "teach"];                // الطلبيات الكبيرة، كل يوم
var PAY_SMALL = ["sayed", "huda"];               // الزبون التالت بيتنوّع بينهم
function unitById(id) {
  for (var i = 0; i < POOL.length; i++) if (POOL[i].id === id) return POOL[i];
  return POOL[0];
}
function plainUnit() { return unitById("plain"); }
function drawUnits() {
  var f = poolFlags();
  // اللي بيزوّد أو بيسيب مصاريف البيت: الزباين اللي بيدفعوا بيقلّوا بكرة
  var wi = WALK_INS;
  // السمعة هي اللي بتفتح الباب: كل ما الشارع يبعد، الناس اللي بتدفع بتقل
  if ((S.rep || 0) < 50) wi = 1;
  if ((S.rep || 0) < 35) wi = 0;
  if (f.fewCustomers) { wi = Math.max(0, wi - f.fewCustomers); f.fewCustomers = 0; }
  var storyPool = POOL.filter(function (u) { return !PAYING[u.id]; });
  var sn = 2 + (Math.random() < 0.4 ? 1 : 0);
  var story = drawOnce(sn, storyPool), tries = 0;
  while (tries < 12 && f.recent.indexOf(comboKey(story)) >= 0) { story = drawOnce(sn, storyPool); tries++; }
  story = fixDraw(story, f, storyPool);
  // الزبون اللي بيدفع بيتحط في نص اليوم، ومش بيتكرر نفس الصوت ونفس الكلام ورا بعضه
  // الطلبية الكبيرة كل يوم، والتالت بيتنوّع، واللي قفل امبارح مايفتحش النهاردة
  var walk = PAY_BIG.slice();
  if (wi >= 3) {
    var extra = PAY_SMALL.filter(function (id) {
      return id !== f.lastPay && !((S.rep || 0) < 45 && REGULARS[id]);
    });
    walk.push(extra.length ? extra[Math.floor(Math.random() * extra.length)] : "plain");
  }
  walk = walk.slice(0, Math.max(0, wi));
  for (var sh = walk.length - 1; sh > 0; sh--) {
    var j = Math.floor(Math.random() * (sh + 1));
    var t = walk[sh]; walk[sh] = walk[j]; walk[j] = t;
  }
  if (walk[0] === f.lastPay && walk.length > 1) { var sw = walk[0]; walk[0] = walk[1]; walk[1] = sw; }
  if (wi > 0) f.lastPay = walk[walk.length - 1];
  var picks = story.slice();
  for (var i = 0; i < walk.length; i++) picks.splice(Math.min(picks.length, i * 2), 0, unitById(walk[i]));
  if (INTERRUPTS.length && Math.random() < 0.35) {
    var usedIds = {};
    picks.forEach(function (u) { usedIds[u.id] = 1; });
    var intr = pickOne(INTERRUPTS.filter(function (u) { return (f.cool || []).indexOf(u.id) < 0; }), usedIds, f.seen);
    if (intr) picks.splice(1, 0, intr);
  }
  picks.forEach(function (u) { f.seen[u.id] = (f.seen[u.id] || 0) + 1; });
  if (picks.length) f.lastUnit = picks[picks.length - 1].id;
  f.cool = picks.map(function (u) { return u.id; });
  f.recent.push(comboKey(picks));
  while (f.recent.length > 7) f.recent.shift();
  return picks;
}
/* قواعد اليوم: شخص كل يوم، مفيش تلاتة تقيلين ورا بعض، وفيه حاجة خفيفة */
function fixDraw(picks, f, poolIn) {
  var P = poolIn || POOL;
  var cool = f.cool || [];
  function ids() { return picks.map(function (u) { return u.id; }); }
  function pickTag(tags, avoid) {
    var bad = ids().concat(avoid || []);
    var pool = P.filter(function (u) {
      return tags.indexOf(u.tag) >= 0 && bad.indexOf(u.id) < 0 && cool.indexOf(u.id) < 0;
    });
    if (!pool.length) {
      pool = P.filter(function (u) { return tags.indexOf(u.tag) >= 0 && bad.indexOf(u.id) < 0; });
    }
    if (!pool.length) return null;
    return pool[Math.floor(Math.random() * pool.length)];
  }
  // ١. شخص، واتنين لو اليوم فيه تلاتة تقيلين
  function people(p) { return p.filter(function (u) { return u.tag === "person"; }).length; }
  var heavies = picks.filter(function (u) { return u.tag === "heavy"; }).length;
  var need = heavies >= 3 ? 2 : 1;
  while (people(picks) < need) {
    var idx = -1;
    for (var a = 1; a < picks.length; a++) { if (picks[a].tag === "heavy") { idx = a; break; } }
    if (idx < 0) { for (var b = picks.length - 1; b >= 0; b--) { if (picks[b].tag !== "person") { idx = b; break; } } }
    if (idx < 0) break;
    var pr = pickTag(["person"], [picks[idx].id]);
    if (!pr) break;
    picks[idx] = pr;
  }
  // ١ب. شخص في النص، مش على الأول بس
  if (picks.length >= 3 && people(picks) === 1) {
    var mid = 1 + Math.floor(Math.random() * (picks.length - 1));
    var pr2 = pickTag(["person"], [picks[mid].id]);
    if (pr2) picks[mid] = pr2;
  }
  // ٢. مفيش تلاتة تقيلين ورا بعض
  for (var i = 2; i < picks.length; i++) {
    if (picks[i].tag === "heavy" && picks[i - 1].tag === "heavy" && picks[i - 2].tag === "heavy") {
      var r = pickTag(["light", "person"], [picks[i].id]);
      if (r) picks[i] = r;
    }
  }
  // ٣. لازم حاجة خفيفة في اليوم
  if (!picks.some(function (u) { return u.tag === "light"; })) {
    var heavy = picks.filter(function (u) { return u.tag === "heavy"; });
    if (heavy.length >= 2) {
      for (var k = picks.length - 1; k >= 0; k--) {
        if (picks[k].tag === "heavy") {
          var l = pickTag(["light"], [picks[k].id]);
          if (l) picks[k] = l;
          break;
        }
      }
    }
  }
  return picks;
}
function morningVar() {
  var i = 1 + Math.floor(Math.random() * 4);
  return ["mo_" + i, "mo_" + i + "b"];
}
function nightVar() {
  var i = 1 + Math.floor(Math.random() * 4);
  var q = ["ni_" + i];
  if (i === 4) q.push("ni_4b");
  return q;
}

/* الزبون العادي: السعر، والفصال، والوزن، والدفع — وحدة في البركة */
function unitPlain(){
  return sfx("bell")
    .then(function(){
      return beat("bt_greet_q", [
        { l: "أسلم عليه", v: "hi", say: "bt_greet_hi", do: function(){ addRep(2); } },
        { l: "أستناه يتكلم", v: "wait", say: "bt_greet_wait", do: function(){ addRep(-1); } }
      ]);
    })
    .then(callbackLine)
    .then(function(){ return sfx("intuition"); })
    .then(function(){ return say(["lp_inner"]); })
    .then(function(){
      return choose([
        {label:"أبيع بالسعر العادل",value:"fair",say:"ch_40"},
        {label:"أبيع بسعر أعلى",value:"over",say:"ch_41"}
      ]);
    })
    .then(function(v){
      var eb = Math.round(Math.max(0, S.energy-50)*0.45);
      var line;
      if(v==="fair"){ S.money+=daySale()+eb; S.rep = clampRep(S.rep + 4); line="lp_fair"; }
      else { S.money+=roundPrice(daySale()*ECON_FIX.over_markup)+eb; S.rep = clampRep(S.rep - 6); line="lp_over";
             S.flags.fewCustomers=(S.flags.fewCustomers||0)+1; S.flags.wdOver=1; }
      // البيع نفسه: شنطة، درج، فلوس — وبعدين الكلام عن البيع
      return sfx("bag")
        .then(function(){ return sfx("drawer"); })
        .then(function(){ return sfx("coin"); })
        .then(function(){ return say([line]); })
        .then(function(){
          // الوعد: لو وعد، السعر العالي بيكسره في نفس اليوم
          if (!S.flags || !S.flags.promise) return null;
          if (v === "over") {
            S.flags.promise = 0; S.rep = clampRep(S.rep - 10);
            S.rep = Math.max(0, Math.min(100, S.rep)); updMeters();
            return narr([["prom_broken"]]);
          }
          if (!S.flags.promiseKept) {
            S.flags.promiseKept = 1; S.rep = clampRep(S.rep + 4);
            S.rep = Math.max(0, Math.min(100, S.rep)); updMeters();
            return say(["prom_kept"]);
          }
          return null;
        });
    })
    .then(function(){
      return beat("bt_haggle_q", [
        { l: "أثبت على السعر", v: "hold", say: "bt_haggle_hold", do: function(){ addRep(2); } },
        { l: "أنزّل شوية", v: "drop", say: "bt_haggle_drop", do: function(){ addMoney(5); addRep(-2); } }
      ]);
    })
    .then(function(){
      return beat("bt_weigh_q", [
        { l: "أوزن بالظبط", v: "exact", say: "bt_weigh_exact", do: function(){ addRep(2); } },
        { l: "أقدّر بالعين", v: "guess", say: "bt_weigh_guess", do: function(){ addMoney(4); addRep(-2); } }
      ]);
    })
    .then(function(){
      return beat("bt_pay_q", [
        { l: "آخدها بإيدي", v: "hand", say: "bt_pay_hand", sfx: "drawer", do: function(){ addRep(1); } },
        { l: "أستنى يحطها", v: "wait", say: "bt_pay_wait", do: function(){} }
      ]);
    })
    .then(function(){
      return beat("bt_second_q", [
        { l: "أستقبله على طول", v: "hi", say: "bt_second_hi", sfx: "bell", do: function(){ addRep(2); addMoney(8); } },
        { l: "أخلّص اللي في إيدي", v: "wait", say: "bt_second_wait", do: function(){ if (!spend(3)) { say(["no_cash"]); return; } } }
      ]);
    })
}

/* الفجر: مشهد واحد كل أسبوع، مفيش فيه مكسب ولا خسارة */
function fajrScene() {
  setScene("الفجر");
  if (window.__ev) window.__ev.push("fajr:" + S.day);
  curQueue = ["fj_01"];
  return sfx("fj_adhan")
    .then(function () { return say(["fj_01", "fj_02"]); })
    .then(function () { return say(["fj_03", "fj_04"]); })
    .then(function () { return say(["fj_05", "fj_06"]); })
    .then(function () { return say(["fj_07"]); });
}
function fajrDay() {
  var f = poolFlags();
  if (f.fajrDay) return false;
  var r = rentState();
  if (S.day >= r.dueDay) return false;                 // مش يوم إيجار
  if (S.day < 3 || S.day % 7 !== 3) return false;      // مرة كل أسبوع، ومش يوم الإيجار (8، 15، 22)
  var L = S.dayLog && S.dayLog[S.dayLog.length - 1];
  if (L && (L.over || L.rep < 40)) return false;       // مش بعد يوم وحش
  return true;
}

function enterDay(fromResume){
  var _f = poolFlags();
  _f.rDayDone = 0;
  ["rCall","rCrowd","rArgue","rScoot","rWater","rEmpty","rFridge","rLeft","rAmb","fajrDay"].forEach(function (k) { _f[k] = 0; });
  _f.ev2Day = 0;
  _f.ev3Day = 0;
  PRES = {};
  TEX_LAST = 0;
  REP_DAY0 = S.rep || 0;
  updMeters();
  saveGame();
  music(S.rep >= 55 ? "warm" : (S.rep >= 35 ? "calm" : "sad"));
  // اللي على الدفتر بيرجع أول الصبح، قبل أي حاجة
  var pre = Promise.resolve();
  if (S.flags && S.flags.tab > 0) {
    var owed = S.flags.tab;
    pre = narr([["tab_back"],["tab_inner"]]).then(function(){
      S.money += owed; S.flags.tab = 0; S.rep = clampRep(S.rep + 4);
      S.rep = Math.max(0, Math.min(100, S.rep)); updMeters();
    });
  }
  curQueue=[dayCounter(S.day)];
  return pre.then(function(){ return (fromResume ? Promise.resolve() : say(curQueue)); })
    .then(function(){
      if (fajrDay()) { var _f = poolFlags(); _f.fajrDay = 1; return fajrScene(); }
    })
    .then(morningScene)
    .then(function(){ setScene("يوم "+S.day); curQueue=["lp_01"]; return amb("fridge"); })
    .then(function(){ return amb("amb_shop"); })
    .then(function(){
      var w = weatherOf(S.day);
      S.flags.weather = w;
      var wid = w==="rain" ? "wx_rain" : (w==="heat" ? "wx_heat" : (w==="cold" ? "wx_cold" : "wx_clear"));
      var m=S.cal.m, sea=null;
      if(m===9) sea="sea_school";
      else if(m===6||m===7||m===8) sea="sea_summer";
      var parts=[morningVar()].concat([[wid]]);
      if(sea) parts.push([sea+"_01"],[sea+"_02"]);
      if(w==="rain") return amb("rain").then(function(){ return narr(parts, "كمّل", false, 4); });
      return narr(parts, "كمّل", false, 4);
    })
    .then(function () { return branchPick(); })
    .then(function(){
      if (BR_MODE === "branch") return null;          // الرف في المحل القديم، والنهاردة هو في الفرع
      return beat("bt_shelf_q", [
        { l: "الرف اللي قدام", v: "front", say: "bt_shelf_front", do: function(){ addRep(2); } },
        { l: "المخزن", v: "back", say: "bt_shelf_back", do: function(){ addMoney(5); } }
      ]);
    })
    .then(function(){
      if(isBirthday(S.cal,S.birth)){
        S.age+=1; updMeters();
        return say(["lp_birthday","bd_01", S.age<=25?"bd_young":(S.age<=40?"bd_mid":"bd_old")]);
      }
    })
    .then(function(){
      // lp_04 بيقول «في زبون داخل»: مايتقالش في يوم مفيش فيه حد بيدفع
      var units = drawUnits();
      var paying = units.some(function (u) { return !!PAYING[u.id]; });
      return say(paying ? ["lp_02","lp_04"] : ["lp_02"]).then(function () { return units; });
    })
    .then(function(units){
      if (BR_MODE === "branch") return branchDay();
      if (BR_MODE === "split") return runUnits(units.slice(0, Math.max(1, Math.ceil(units.length / 2))));
      return runUnits(units);
    })
    .then(function(){ return carryLines(); })
    .then(function(){ return shopBeat(); })
    .then(function () { if (BR_MODE !== "branch") return smallWin(); })   // المكسب الصغير في المحل القديم بس
    .then(function(){
      // النهاردة في الفرع؟ المحل القديم مقفول من الصبح، ومفيش قفل بيتقفل مرتين
      if (BR_MODE === "branch") return null;
      return beat("bt_close_q", [
        { l: "أقفل دلوقتي", v: "now", say: "bt_close_now", do: function(){} },
        { l: "أستنى شوية", v: "wait", say: "bt_close_wait", do: function(){ addMoney(5); addRep(-2); } }
      ]);
    })
    .then(function () { if (branchOfferReady()) return branchOfferScene(); })
    .then(function () { return branchSettle(); })
    .then(function () { return branchRent(); })
    .then(function(){ if (BR_MODE === "branch") return null; return sfx("chair_move"); })
    .then(function(){ if (BR_MODE === "branch") return null; return sfx("shutter"); })
    .then(function(){ if (BR_MODE === "branch") return null; return sfx("key"); })
    .then(function(){ return S.car ? sfx("car_pull_away") : sfx("steps_gravel"); })
    .then(function(){ return ambStop("amb_shop"); })
    .then(function(){ PHASE = "evening"; return ambStreet(); })
    .then(function(){ return carStreet(); })
    .then(function(){ S.rep=Math.max(0,Math.min(100,S.rep)); updMeters(); })
    // الفرع: المحل القديم مقفول من الصبح، فمفيش كلام عن قفله ولا عدّ درج ولا سمعة
    .then(function(){
      if (BR_MODE === "branch") return null;
      PHASE = "night"; ambStreet();
      var nv = nightVar(); if (nv.indexOf("ni_4") >= 0) musicBit("mx_myst");
      return say(["lp_close_01","lp_close_02"].concat(nv));
    })
    .then(function(){ if (BR_MODE === "branch") return null; return shopBeat(); })
    .then(function(){
      if (BR_MODE === "branch") return null;
      return beat("bt_count_q", [
        { l: "أعدّها", v: "yes", say: "bt_count_yes", sfx: "paper_rustle", do: function(){ addRep(2); addMoney(2); } },
        { l: "أسيبها لبكرة", v: "no", say: "bt_count_no", do: function(){} }
      ]);
    })
    .then(function(){ if (BR_MODE === "branch") return null; return say([S.rep>=50?"lp_rep_good":"lp_rep_bad"]); })
    .then(function(){ if (BR_MODE === "branch") return null; if(S.energy<=35) return say(["lp_tired"]); })
    .then(approachLine)
    .then(function(){ return ambStreetStop(); })
    .then(function(){ return sfx(S.fam>=45?"home_warm":"home_cold"); })
    .then(function(){ return sfx("door_open"); })
    .then(function(){ return say(["lp_fam_ask"]); })
    .then(function(){
      // اللي في البيت هو اللي houseWho بيقوله: مفيش «اللي قاعد» ولا «اللي في المطبخ»
      // لحد بيعيش لوحده، ولا مطبخ فيه أم وهو عايش مع شريكه.
      var who = houseWho();
      if (who === "self" || who === "spouse") return Promise.resolve();
      var opts = [{ l: "اللي قاعد", v: "live", say: "bt_home_live", do: function(){ addFam(3); } }];
      if (who === "mother") opts.push({ l: "اللي في المطبخ", v: "kitchen", say: "bt_home_kitchen", do: function(){ addFam(2); addEnergy(1); } });
      return beat("bt_home_q", opts);
    })
    .then(function(){ return loopHome(); })
    .then(function(){ return say(["lp_bills"]); })
    .then(function(){ return loopBills(); })
    .then(function(){ return rentEndOfDay(); })
    .then(function(){
      if (RUN_OVER) return;
      S.dayLog.push({day:S.day, over:S.chargedOver, rep:S.rep, rain:S.flags.weather==="rain"});
      if (S.dayLog.length > 60) S.dayLog.shift();
      advanceDay();
    })
    .then(function(){
      if (RUN_OVER) return;
      return choose([
        {label:"أكمّل يوم كمان",value:"more",say:"ch_42"},
        {label:"أقفل اللعبة",value:"stop",say:"ch_39"}
      ]);
    })
    .then(function(v){
      if (RUN_OVER) return;
      if(v==="stop") return gameOver("خلصت النهاردة. المحل مستني بكرة.", true);
      return loopDay();
    });
}

function loopHome(){
  var who=houseWho();
  var ask = who==="self" ? "hf_self"
    : who==="father" ? (S.gender==="m"?"hf_father":"hf_father_f")
    : who==="mother" ? (S.gender==="m"?"hf_mother":"hf_mother_f")
    : (S.gender==="m"?"hf_spouse":"hf_spouse_f");
  return narr([[ask],["ha_01"]]).then(function(){
    return choose([
      {label:"أقول الحقيقة",value:"truth",say:"ch_43"},
      {label:"أخفي وأقول الدنيا ماشية",value:"hide",say:"ch_44"}
    ]);
  }).then(function(v){
    if(v==="truth"){ addFam(6); updMeters(); return narr([[truthId()],["hr_truth_r1","hr_truth_r2"]]); }
    addFam(-6); updMeters(); return narr([["hr_hide_"+TCODE[S.temper]],["hr_hide_r1","hr_hide_r2"]]);
  });
}
function loopBills(){
  var due=ECON_FIX.bills;
  if(S.money<due){ addFam(-8); S.money=Math.max(0,S.money-15); updMeters(); return narr([["hm_broke"]]); }
  return choose([
    {label:"أدفع مصاريف البيت",value:"pay",say:"ch_29"},
    {label:"أأجل",value:"skip",say:"ch_46"}
  ]).then(function(v){
    if(v==="pay"){ if (!spend(due)) return say(["no_cash"]); addFam(8); updMeters(); return narr([["hm_pay","fam_up"]]); }
    addFam(-6); S.rep=Math.max(0,Math.min(100,S.rep-4));
    S.flags.fewCustomers=(S.flags.fewCustomers||0)+1; S.flags.wdBills=1;
    updMeters(); return narr([["hm_skip","fam_down"]]);
  });
}

function gameOver(msg, soft){
  RUN_OVER = true;
  musicStop();
  try { ambStopAll(); } catch (e) {}
  // النهاية الحقيقية بس هي اللي بتقفل الحفظ. «أقفل اللعبة» بيسيب الجلسة زي ما هي
  try { if (!soft) S.over = 1; saveGame(); } catch (e) {}
  setScene("نهاية الجلسة");
  $choices.innerHTML="";
  var p=document.createElement("p");
  p.textContent=msg;
  $choices.appendChild(p);
  var sum=document.createElement("p");
  sum.textContent="ملخص: "+S.name+"، "+S.age+" سنة، فلوس "+S.money+" جنيه، سمعة "+repWord(S.rep)+"، بيت "+repWord(S.fam)+".";
  $choices.appendChild(sum);
  var b=document.createElement("button");
  b.type="button"; b.textContent="أبدأ من الأول";
  b.setAttribute("aria-label","إعادة اللعبة من البداية");
  b.addEventListener("click",function(){ boot(); });
  $choices.appendChild(b); b.focus();
  say(["cred_end"]);
  announce("خلصت الجلسة.");
}

/* ===================== تشغيل ===================== */
var RESUME_TRIED = false;
var GATE_SPOKE = false, GATE_SPEAKING = false, ON_GATE = false;
var GATE_TRIES = 0, GATE_REPAINT = false, GATE_CANCEL = false;
var GATE_PREFIX = [], GATE_CHAIN = false;
function openingLines() {
  // راجع يكمّل؟ سطر تاني خالص، من غير «اضغط أي زرار تبدأ»
  // البوابة بتتكلم دايمًا على التحميل: «رجعنا» لو فيه حفظ، أو الترحيب لو جديد
  return loadGame() ? ["gate_resume"] : ["gate_hello2", "gate_opts"];
}
/* كلام البوابة: بيتقطع في أي لحظة من غير ما يتكلم فوق اللعبة */
function sayGate(ids) {
  var q = [].concat(ids), p = Promise.resolve();
  q.forEach(function (id) {
    p = p.then(function () {
      if (GATE_CANCEL) { if (window.__gate) window.__gate.push([id, "cancelled"]); return; }
      var has = !!BANK[id];
      if (window.__gate) window.__gate.push([id, "hasSlot:" + has]);
      return speak(id);
    });
  });
  return p;
}
function stopGate() {
  stopVoice();
  try { ambStopAll(); } catch (e) {}
  GATE_CANCEL = true;
  GATE_SPOKE = true; GATE_TRIES = 2;   // خلاص، البوابة مالهاش صوت تاني
  STOPPING = true;
  try { if (CUR_EL) { CUR_EL.__stopped = true; CUR_EL.pause(); CUR_EL.dispatchEvent(new Event("ended")); } } catch (e) {}
  STOPPING = false;
}
function gateSpeak() {
  if (GATE_SPOKE || GATE_SPEAKING) return Promise.resolve();
  if (GATE_TRIES >= 2) return Promise.resolve();
  GATE_TRIES++;
  GATE_SPEAKING = true;
  var q = (GATE_PREFIX || []).concat(openingLines());
  GATE_PREFIX = [];
  return sayGate(q).then(function () {
    GATE_SPEAKING = false;
    if (AUDIO_OK) GATE_SPOKE = true;
  });
}
["pointerdown", "keydown", "touchstart"].forEach(function (ev) {
  document.addEventListener(ev, function (e) {
    if (GATE_SPOKE) return;
    var tg = e.target;
    if (tg && (tg.tagName === "BUTTON" || (tg.closest && tg.closest("#choices")))) return;
    gateSpeak();
  }, true);
});
function resumeDay() {
  setScene("يوم " + S.day);
  var q = ["rs_open", "rs_day"];
  if (S.day <= 10) { q.push(dayCounter(S.day)); }
  else { String(S.day).split("").forEach(function (d) { q.push("ver_" + d); }); }
  q.push("rs_money");
  // moneyWords بيقرّب للعشرات والميات، فمش دقيق فوق 1000. فوق كده بنقول الأرقام واحد واحد.
  if (S.money < 1000) { q = q.concat(moneyWords(S.money)); }
  else { String(S.money).split("").forEach(function (d) { q.push("ver_" + d); }); }
  q = q.concat(["egp", "rs_wait"]);
  // زرار ظاهر ومظبوط عليه، عشان يبقى باين إن اللعبة مستنياه
  return say(q).then(function () { return nextBtn("يلا نبدأ اليوم"); })
              .then(function () { return enterDay(true); });
}

function resumeGame(saved) {
  ON_GATE = false;
  S = saved; S.started = true;
  updMeters(); applySettings();
  // الموسيقى تبدأ تحت سطر الرجوع، مش قبله
  if (!TEST) {
    try { musicInit(); } catch (e) {}
    setTimeout(function () {
      try { music(S.rep >= 55 ? "warm" : (S.rep >= 35 ? "calm" : "sad")); duck(true); } catch (e) {}
    }, 400);
  }
  return gateSpeak().then(function () {
    setTimeout(function () { ensureOffline(); }, 800);
    return resumeDay();
  });
}

function gate() {
  return gateBody();
}
/* ============ إشعار النسخة: اللي اتغير من آخر نسخة شغّلها ============ */
/* كل نسخة بتزوّد سطرها هنا: v = النسخة، ids = السطور المسجّلة اللي بتوصف التغيير */
var NOTES_BASE = "1.22.4";            // أول نسخة فيها الإشعار ده
var NOTES_IGNORED = "mahal_notes_ignored";
var NOTES_TEST = /[?&]notes=test/.test(location.search);
var VERSION_NOTES = [
  { v: "1.23.0", ids: ["upd_n_speed", "upd_n_door", "upd_n_notice"] }
];
var NOTICE_DONE = false, NOTICE_CANCEL = false;
/* سطر سطر، وبطّل لو حد فتح لوحة في النص */
function noticeSay(ids) {
  var q = [].concat(ids), p = Promise.resolve();
  q.forEach(function (id) {
    p = p.then(function () {
      if (NOTICE_CANCEL) return null;
      return say([id]);
    });
  });
  return p;
}
function versionNotice() {
  if (NOTICE_DONE) return Promise.resolve(false);
  NOTICE_DONE = true;
  if (TEST && !NOTES_TEST) return Promise.resolve(false);
  // أول تشغيل: مفيش نسخة شافها قبل كده ومفيش حفظ.
  // مفيش «الجديد في النسخة» قبل ما اللاعب يسمع أول سطر في اللعبة.
  var seen0 = seenVersion();
  var hasSave = false;
  try { hasSave = !!localStorage.getItem(SAVE_KEY); } catch (e) {}
  if (!NOTES_TEST && !seen0 && !hasSave) { markVersion(); return Promise.resolve(false); }
  var seen = seen0 || NOTES_BASE;
  var items = VERSION_NOTES.filter(function (e) { return NOTES_TEST || newer(e.v, seen); });
  if (!items.length) { markVersion(); return Promise.resolve(false); }
  var last = items[items.length - 1].v;
  if (!NOTES_TEST && priceStore(NOTES_IGNORED) === last) { markVersion(); return Promise.resolve(false); }
  var ids = [];
  items.forEach(function (e) { ids = ids.concat(e.ids); });
  var extra = ids.length > 3;
  ids = ids.slice(0, 3);
  if (extra) ids.push("upd_more2");
  if (window.__notice) window.__notice.push(last);
  return noticeSay(["upd_done"].concat(ids).concat(["upd_q"])).then(function () {
    if (NOTICE_CANCEL) return "cancel";
    return choose([
      { label: "حدّث دلوقتي", value: "now", say: "opt_44" },
      { label: "لاحقاً", value: "later", say: "opt_43" },
      { label: "الغي", value: "ignore", say: "opt_42" }
    ]);
  }).then(function (v) {
    if (v === "cancel") return false;               // اللوحة قطعته: هيسأله المرة الجاية
    if (v === "later") { noticeSay(["upd_later"]); return true; }  // مش بنسجّل حاجة
    if (!NOTES_TEST) markVersion();
    if (v === "ignore") {
      if (!NOTES_TEST) priceStoreSet(NOTES_IGNORED, last);
      noticeSay(["upd_ignore"]);
      return true;
    }
    noticeSay(["upd_apply"]).then(function () { if (!NOTICE_CANCEL) applyUpdate(); });
    return true;
  });
}

/* زراير البوابة بس: بتترسم من غير كلام */
function gateRender() {
  $choices.innerHTML = "";
  var saved2 = loadGame();
  var b = document.createElement("button");
  b.type = "button";
  if (saved2) {
    b.textContent = "كمّل من حيث وقفت";
    b.setAttribute("aria-label", "كمّل اللعبة من حيث وقفت، يوم " + saved2.day);
    b.addEventListener("click", function () {
      // بنقطع كلام البوابة اللي شغال، وبعدين بنسلّم عليه وبنكمّل
      stopGate();
      GATE_CANCEL = false;
      $choices.innerHTML = "";
      var sv = loadGame();
      if (sv) { return resumeGame(sv); }
      preloadAll(); musicInit(); music("calm"); boot();
    });
  } else {
    b.textContent = "ابدأ اللعبة";
    b.setAttribute("aria-label", "ابدأ اللعبة");
    b.addEventListener("click", function () {
      stopGate(); ON_GATE = false; $choices.innerHTML = "";
      preloadAll(); musicInit(); music("calm"); boot();
    });
  }
  $choices.appendChild(b);
  var ab = document.createElement("button");
  ab.type = "button"; ab.textContent = "عن اللعبة";
  ab.setAttribute("aria-label", "عن اللعبة");
  ab.addEventListener("click", function () {
    stopGate(); $choices.innerHTML = ""; openPanel(aboutScene, function () { gateReopen([]); });
  });
  $choices.appendChild(ab);
  if (UPD.state === "available") {
    var extra = document.createElement("button");
    extra.type = "button";
    extra.textContent = "في تحديث جديد — حدّث";
    extra.setAttribute("aria-label", "في تحديث جديد للعبة، اضغط للتحديث");
    extra.addEventListener("click", function () { offerUpdate(); });
    $choices.appendChild(extra);
  }
  b.focus();
}
/* البوابة بتترجع تتكلم من جديد: زراير على طول، وبعدها السطر */
function gateReopen(prefix) {
  GATE_PREFIX = prefix || [];
  GATE_SPOKE = false; GATE_SPEAKING = false; GATE_TRIES = 0; GATE_CANCEL = false;
  gateRender();
  gateSpeak();
}
function gateBody() {
  ON_GATE = true;
  GATE_CANCEL = false;
  setScene(GAME_NAME);
  try { ambStopAll(); } catch (e) {}   // صوت الشارع مايفضلش شغال على البوابة
  // مفيش استكمال من غير ضغطة: الصوت بيتقفل قبل أي لمسة
  $narr.textContent = "لعبة سوبر ماركت صوتية. كلها بالسمع.";
  if (!TEST) { try { preloadAll(); } catch (e) {} }
  gateRender();
  swRegister();
  if (UPD.reg && UPD.reg.update) { try { UPD.reg.update(); } catch (e) {} }
  if (!GATE_CHAIN) {
    GATE_CHAIN = true;
    checkUpdate().then(function () {
      if (UPD.state === "available" && ON_GATE) gateRender();
    });
    var spoke = false;
    gateSpeak()
      .then(function () { return say(verSay()); })
      .then(function () { return firstRunNotice(); })
      .then(function () { return versionNotice(); })
      .then(function (v) { if (v) spoke = true; return priceGate(); })
      .then(function (v) {
        if (v) spoke = true;
        if (spoke && ON_GATE && PANEL_DEPTH === 0) gateReopen([]);
      })
      .catch(function () {});
  }
  if (TEST) autoTest();
}
window.__err=[];window.__dbg=[];window.__ev=[];window.__aborts=[];window.__cuts=[];
window.addEventListener("error",function(e){ var m=String(e.message||e)+" @"+(e.filename||"")+":"+(e.lineno||""); window.__err.push(m); var d=document.getElementById("trace"); if(d) d.textContent+="\nFATAL "+m; });
window.addEventListener("unhandledrejection",function(e){ var m="REJ:"+String(e.reason&&e.reason.stack||e.reason); window.__err.push(m); var d=document.getElementById("trace"); if(d) d.textContent+="\nFATAL "+m; });
function autoTest() {
  var trace = [], clicks = 0, stop = false;
  var d = document.createElement("div"); d.id = "trace"; document.body.appendChild(d);
  function dump() {
    d.textContent = "CLICKS=" + clicks + "\nMISSING=" + JSON.stringify(window.__missing || []) +
      "\nIDS=" + ((window.__ids || []).length) + "\nSCENE=" + $scene.textContent +
      "\nLAT=" + JSON.stringify((window.__lat||[]).slice(0,40)) + "\nUNIQIDS=" + JSON.stringify(Object.keys(window.__uniq||{})) + "\nTICKS=" + (window.__ticks||0) + " BTNS=" + $choices.querySelectorAll("button").length + "\nERR=" + JSON.stringify(window.__err||[]) + "\nSAVEDAY=" + ((function(){ var g = loadGame(); return g ? g.day : 0; })()) + "\nABORTS=" + JSON.stringify(window.__aborts||[]) + "\nCUTS=" + JSON.stringify((window.__cuts||[]).slice(0,12)) + "\nEV=" + JSON.stringify(window.__ev||[]) + "\nDBG=" + JSON.stringify((window.__dbg||[]).slice(-25)) + "\n---\n" + trace.slice(-40).join("\n");
  }
  function tick() {
    window.__ticks = (window.__ticks||0)+1;
    if (stop) return;
    var btns = $choices.querySelectorAll("button");
    if (!btns.length) { setTimeout(tick, 5); return; }
    var pick = btns[0];
    var inp = $choices.querySelector("input");
    if (inp) {
      inp.value = "محمد";
      for (var j = 0; j < btns.length; j++) {
        if (/تمام/.test(btns[j].textContent)) { pick = btns[j]; break; }
      }
    } else if ($scene.textContent === "أيام جاية") {
      window.__loopCount = (window.__loopCount || 0) + 1;
      if (window.__loopCount === 1 && btns[0]) pick = btns[0];
    } else {
      for (var i = 0; i < btns.length; i++) {
        if ($scene.textContent === "نهاية الجلسة" && btns[i].textContent.indexOf("أبدأ من الأول") >= 0) { pick = btns[i]; break; }
      }
    }
    clicks++;
    trace.push($scene.textContent + " | " + pick.textContent.slice(0, 40));
    dump();
    if (clicks > 400) { stop = true; dump(); return; }
    try { pick.click(); } catch(err) { dump(); d.textContent += "\nTHROW " + err.message; return; }
    setTimeout(tick, 5);
  }
  setInterval(dump, 120);
  setTimeout(function(){
    var ids=Object.keys(BANK), ready=0, dur=0, fail=0;
    ids.forEach(function(k){
      var el=BANK[k].el;
      if(el.readyState>=3) ready++;
      if(el.duration>0) dur++;
      if(BANK[k].failed) fail++;
    });
    var d2=document.createElement("div"); d2.id="bank";
    d2.textContent="BANK total="+ids.length+" readyState3="+ready+" hasDuration="+dur+" failed="+fail;
    document.body.appendChild(d2);
  }, 3000);
  setTimeout(tick, 10);
}
/* خطاف للاختبار: ?day=5&money=800&rep=60 يفتح اليوم الخامس بحالة واقعية،
   عشان الناشر يقدر يلعب يوم كامل ويوم من كل نوع بالسرعة الحقيقية من غير ما يلعب الأسبوع كله */
(function(){
  function q(k){ var m = location.search.match(new RegExp("[?&]" + k + "=(-?\\d+)")); return m ? +m[1] : null; }
  var day = q("day");
  if (day === null) return;
  try {
    var st = newState();
    st.started = true;
    st.day = day;
    if (q("money") !== null) st.money = q("money");
    if (q("rep") !== null) st.rep = q("rep");
    if (q("fam") !== null) st.fam = q("fam");
    st.rent = { amount: 600, dueDay: 8, lastDist: null, intro: 1 };
    localStorage.setItem(SAVE_KEY, JSON.stringify(st));
    try { localStorage.setItem("mahal_seen_version", window.APP_VERSION || "1.27.6"); } catch (e) {}
  } catch (e) {}
})();

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", gate);
} else { gate(); }

})();
