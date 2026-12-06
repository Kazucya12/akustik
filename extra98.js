/* Loopify v6.9 - Notifikasi lagu muncul lagi saat lagu diulang, dan mudah diaktifkan di luar aplikasi.
   1. Lagu yang sama diputar ulang dari awal (ulang satu lagu / ulang semua dengan satu lagu): banner "Sedang diputar" di dalam aplikasi
      muncul lagi, dan pil mengambang di luar aplikasi (APK) menampilkan judul + artis lagi, sama seperti saat ganti lagu.
      Diulang dikenali dari posisi lagu: tadinya di ujung akhir, sekarang kembali ke awal (geser garis waktu oleh pengguna tidak dihitung).
   2. Notifikasi di luar aplikasi (pil mengambang, khusus APK) sebelumnya mati sampai saklarnya dinyalakan sendiri di Pengaturan.
      Sekarang sekali saja, setelah lagu pertama diputar, aplikasi menawarkan menyalakannya (meminta izin "Tampil di atas aplikasi lain").
   Untuk membatalkan: hapus extra98.js dari build.js. */
(function () {
  'use strict';
  var W = window, N = W.LoopifyNative, lastId = null, lastT = 0, lastShow = 0, asked = 0;

  function pos() { try { return +act.currentTime || 0; } catch (e) { return 0; } }
  function dur() { try { return +act.duration || 0; } catch (e) { return 0; } }
  function playing() { try { return !!act && !act.paused; } catch (e) { return false; } }

  /* dipanggil saat lagu yang sama mulai lagi dari awal */
  function again() {
    var now = Date.now(); if (now - lastShow < 3000) return; lastShow = now;
    try { if (N && N.bn) N.bn(); } catch (e) {}
    try {
      if (typeof cfg !== 'undefined' && cfg.npn === false) return;
      if (document.hidden || !cur) return;
      if (document.getElementById('isl') && typeof W.notifTest === 'function') W.notifTest();   /* pulau di atas, sama seperti saat ganti lagu */
      else if (typeof toast === 'function') toast('Sedang diputar: ' + cur.title + (cur.artist ? ' - ' + cur.artist : ''), cur.img || undefined);
    } catch (e) {}
  }
  W.x98Again = again;

  function tick() {
    try {
      if (typeof cur === 'undefined' || !cur) { lastId = null; return; }
      var t = pos(), d = dur();
      if (cur.id === lastId && playing() && d > 20 && lastT >= d - 4 && t <= 4) again();
      lastId = cur.id; lastT = t;
    } catch (e) {}
  }
  W.x98Tick = tick;
  setInterval(tick, 500);

  /* tawarkan notifikasi di luar aplikasi sekali saja (hanya APK yang punya jembatan ov, dan hanya bila belum pernah memilih) */
  function offer() {
    try {
      if (asked || !N || !N.ov || typeof cfg === 'undefined' || cfg.ovl !== undefined || !cur || !playing()) return;
      if (typeof ls === 'undefined' || ls.get('x98ov', 0)) { asked = 1; return; }
      asked = 1; ls.set('x98ov', 1);
      setTimeout(function () {
        uiConfirm('Tampilkan judul lagu di atas aplikasi lain setiap lagu ganti atau diulang? Perlu izin "Tampil di atas aplikasi lain". Bisa dimatikan lagi di Pengaturan.', { title: 'Notifikasi lagu di luar aplikasi', ok: 'Nyalakan' })
          .then(function (y) { if (y && typeof cfgTg === 'function' && !cfg.ovl) cfgTg('ovl'); }, function () {});
      }, 6000);
    } catch (e) {}
  }
  W.x98Offer = offer;
  setInterval(offer, 4000);
})();
