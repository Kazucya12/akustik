/* Loopify v6.8 - Pra-muat antrean: pindah ke lagu berikutnya lebih cepat.
   1. Lagu berbasis tautan audio (JioSaavn, Deezer, dll): lagu berikutnya mulai dimuat lebih awal (45 detik terakhir, bukan 15)
      dan dua lagu ke depan disiapkan (yang pertama penuh, yang kedua hanya koneksinya).
   2. Album katalog: begitu halaman album terbuka, dua lagu pertama disiapkan. Setelah lagu diputar 8 detik, lagu berikutnya langsung dicarikan
      sumbernya (tidak menunggu 35 detik terakhir), jadi tidak ada jeda "Mencari versi yang bisa diputar".
   3. YouTube: pemutar YouTube hanya bisa memuat satu video sekaligus, jadi yang dilakukan hanya menyiapkan koneksi (preconnect) dan skrip
      pemutar sejak antrean berisi lagu YouTube, serta mencari sumber lagu berikutnya lebih awal.
   Hemat data: dilewati saat mode hemat data atau jaringan 2G. Untuk membatalkan: hapus extra97.js dari build.js. */
(function () {
  'use strict';
  var W = window, WARM = new Map(), RES = new WeakSet(), lastCur = null, ytDone = 0, seenAlb = null, since = 0, done = false;

  function slow() { try { var c = navigator.connection; return !!(c && (c.saveData || /(^|slow-)2g/.test(c.effectiveType || ''))); } catch (e) { return false; } }
  function direct(t) { return !!(t && t.url && !t.loc && !t.radio && !t.yt && /^https?:\/\//.test(t.url)); }
  function trim() {
    while (WARM.size > 4) {
      var k = WARM.keys().next().value, e = WARM.get(k);
      try { e.a.removeAttribute('src'); e.a.load(); } catch (x) {}
      WARM.delete(k);
    }
  }
  /* level: 'metadata' = hanya sambungan/awal berkas (murah), 'auto' = muat penuh */
  function warm(t, level) {
    if (!direct(t)) return;
    var e = WARM.get(t.url);
    if (e) { if (level === 'auto' && e.l !== 'auto') { try { e.a.preload = 'auto'; e.l = 'auto'; } catch (x) {} } return; }
    try { var a = new Audio(); a.preload = level; a.src = t.url; WARM.set(t.url, { a: a, l: level }); trim(); } catch (x) {}
  }
  /* cari sumber lagu terkait/rekomendasi lebih awal (resolveRec sudah menjamin satu pencarian per lagu) */
  function prep(t) {
    if (!t || !t.rec || t.url || t.vid || t.alb48 || RES.has(t) || typeof resolveRec !== 'function') return;
    RES.add(t);
    try { Promise.resolve(resolveRec(t)).then(function () { warm(t, 'metadata'); }, function () {}); } catch (e) {}
  }
  function ahead(n) {
    if (typeof q === 'undefined' || !q || !q.length || shuf || rep == 2) return null;
    var i = qi + n;
    if (i >= q.length) { if (rep != 1) return null; i = i % q.length; }
    var t = q[i];
    return t && t !== cur ? t : null;
  }
  function hint(h) {
    try { if (document.querySelector('link[rel=preconnect][href="' + h + '"]')) return; var l = document.createElement('link'); l.rel = 'preconnect'; l.href = h; l.crossOrigin = 'anonymous'; document.head.appendChild(l); } catch (e) {}
  }
  function ytWarm() {
    if (ytDone || typeof q === 'undefined' || !q.some(function (t) { return t && t.yt; })) return;
    ytDone = 1;
    hint('https://www.youtube.com'); hint('https://i.ytimg.com');
    try { if (typeof ytLoad === 'function') ytLoad(function () {}); } catch (e) {}
  }
  function tick() {
    try {
      if (slow() || typeof cur === 'undefined' || !cur) return;
      ytWarm();
      if (cur !== lastCur) { lastCur = cur; since = Date.now(); done = false; }
      if (!act || act.paused) return;
      if (!done && Date.now() - since >= 8000) {   /* sudah diputar 8 detik (bukan lompat-lompat): siapkan yang berikutnya */
        done = true;
        var n1 = ahead(1);
        if (n1) { prep(n1); warm(n1, 'metadata'); }
      }
      var d = act.duration, p = act.currentTime;
      if (isFinite(d) && d > 0 && d - p <= 45) {   /* 45 detik terakhir: muat penuh yang berikutnya, siapkan yang kedua */
        var a = ahead(1), b = ahead(2);
        if (a) { prep(a); warm(a, 'auto'); }
        if (b) warm(b, 'metadata');
      }
    } catch (e) {}
  }
  W.x97Tick = tick;
  setInterval(tick, 1000);

  /* halaman album katalog terbuka: siapkan dua lagu pertama */
  try {
    var sp = document.getElementById('sp'), ot = 0;
    if (sp && W.MutationObserver) new MutationObserver(function () {
      clearTimeout(ot);
      ot = setTimeout(function () {
        try {
          var pb = document.querySelector('#x18t .x16pb');
          if (!pb || pb === seenAlb || slow()) return;
          seenAlb = pb;
          var l = (typeof lists !== 'undefined' && lists.al) || [];
          for (var i = 0; i < 2 && i < l.length; i++) { warm(l[i], 'metadata'); if (i === 0) prep(l[i]); }
        } catch (e) {}
      }, 300);
    }).observe(sp, { childList: true, subtree: true });
  } catch (e) {}
})();
