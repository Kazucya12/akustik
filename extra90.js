/* extra90 - Tombol / gestur kembali bawaan hp.
   Urutan: tutup dialog/sheet/pemutar teratas -> mundur ke halaman sebelumnya -> (di Beranda) baru keluar.
   - APK: MainActivity.onBackPressed memanggil window.lpBack(); kalau hasilnya 1 berarti sudah ditangani, kalau tidak app diminimalkan.
   - PWA / browser: gestur kembali memicu popstate; riwayat dijaga satu langkah supaya bisa dicegat. */
(function () {
  var stack = [], inBack = 0, MAX = 30;

  function pgNow() { try { return pg; } catch (e) { return 'home'; } }
  function $(s) { return document.querySelector(s); }
  function esc() {
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
  }

  /* Catat tiap perpindahan halaman supaya bisa dimundurkan satu per satu. */
  var g0 = window.go;
  if (typeof g0 === 'function') {
    window.go = function (p) {
      var prev = pgNow();
      var r = g0.apply(this, arguments);
      if (!inBack && typeof p === 'string' && p !== prev) {
        stack.push(prev);
        if (stack.length > MAX) stack.shift();
      }
      return r;
    };
  }

  function back() {
    /* 1. layar penuh */
    if (document.fullscreenElement) {
      try { document.exitFullscreen(); } catch (e) {}
      return true;
    }
    /* 2. dialog (konfirmasi, input, kartu bagikan) dan modal pembaruan */
    if ($('.ud') || $('#x59m')) { esc(); return true; }
    /* 3. sheet menu lagu */
    if ($('#x49sh')) {
      var c = $('#x49sh [data-x49c]');
      if (c) c.click(); else esc();
      return true;
    }
    /* 4. panel Studio */
    var s82 = $('#lf82.on');
    if (s82) { esc(); return true; }
    /* 5. overlay bawaan: kr, dr, video, pemutar, sub-halaman */
    var ov = $('#kr.on,#dr.on,#vo.on,#pl.on,#sp.on');
    if (ov && typeof ovc === 'function') { ovc(); return true; }
    /* 6. mundur ke halaman sebelumnya, lalu ke Beranda */
    if (typeof window.go === 'function') {
      var cur = pgNow(), to = null;
      while (stack.length) {
        var p = stack.pop();
        if (p !== cur) { to = p; break; }
      }
      if (!to && cur !== 'home') to = 'home';
      if (to) {
        inBack = 1;
        try { window.go(to); } finally { inBack = 0; }
        return true;
      }
    }
    return false; /* sudah di Beranda: biarkan keluar */
  }

  window.lpBack = function () {
    try { return back(); } catch (e) { console.error('[loopify] lpBack', e); return false; }
  };

  /* PWA / browser: simpan satu entri riwayat cadangan agar gestur kembali bisa dicegat. */
  var armed = 0;
  function arm() {
    try { history.pushState({ lp: 1 }, ''); armed = 1; } catch (e) {}
  }
  try { history.replaceState({ lp: 0 }, ''); arm(); } catch (e) {}
  window.addEventListener('popstate', function () {
    if (!armed) return;
    armed = 0;
    if (window.lpBack()) arm();
    else { try { history.back(); } catch (e) {} } /* di Beranda: lanjut mundur = keluar */
  });
})();
