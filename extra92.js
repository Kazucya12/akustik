/* Loopify v6.3 - cadangan saat kuota/akses YouTube habis.
   Pencarian: hasil JioSaavn + Deezer memang sudah tampil sendiri (YouTube hanya tambahan), jadi tidak berhenti.
   Pemutaran: lagu Deezer (dz) tidak punya audio sendiri, dulu selalu dicarikan versi YouTube. Sekarang:
   1) Bila YouTube terdeteksi mati (429 kuota/rate limit atau 501 belum diaktifkan; ingatan 10 menit),
      lagu Deezer langsung dicarikan di JioSaavn (audio langsung, tanpa kuota YouTube).
   2) Bila YouTube sehat tetapi gagal menemukan lagunya, JioSaavn dicoba sebagai cadangan terakhir.
   Jalur lagu JioSaavn (jio) tidak berubah: sudah diputar langsung. Dimuat paling akhir supaya membungkus semua resolveRec lain. */
(function () {
  'use strict';
  var W = window, OUT = 0, TTL = 600000;
  var YT = /\/api\/(yt-music|yt-search)\?/;

  var rf = typeof W.fetch === 'function' ? W.fetch : null;
  if (rf) {
    W.fetch = function (u, o) {
      var p = rf.call(W, u, o);
      if (typeof u === 'string' && YT.test(u)) {
        p.then(function (r) {
          if (r && (r.status === 429 || r.status === 501)) OUT = Date.now();
          else if (r && r.ok) OUT = 0;
        }, function () {});
      }
      return p;
    };
  }
  function ytOut() { return OUT > 0 && Date.now() - OUT < TTL; }

  var SC = W.SearchCore;
  function nrm(s) { return SC ? SC.norm(s) : String(s || '').toLowerCase().trim(); }
  function cleanT(s) { return nrm(String(s || '').replace(/\(.*?\)|\[.*?\]/g, ' ').split(/\s[-\u2013\u2014|]\s/)[0]); }
  function singer(s) { return String(s || '').split(/\s*(?:,|&|;|\bfeat\.?\s|\bft\.?\s)\s*/i)[0].replace(/\s*-\s*topic$/i, '').trim(); }

  async function viaJio(t) {
    var a = singer(t.artist);
    if (/^tidak diketahui$/i.test(a)) a = '';
    var r = await fetch('/api/jiosaavn?action=search&q=' + encodeURIComponent((a + ' ' + t.title).trim()));
    var list = r.ok ? await r.json() : [];
    if (!Array.isArray(list)) return false;
    var ct = cleanT(t.title), na = nrm(a);
    var m = list.filter(function (x) { return x && x.id && cleanT(x.title) === ct && (!na || nrm(x.artist).indexOf(na) >= 0); })[0];
    if (!m) return false;
    var s = await fetch('/api/jiosaavn?action=stream&id=' + encodeURIComponent(m.id) + '&t=' + encodeURIComponent(t.title || '') + '&a=' + encodeURIComponent(a));
    var j = s.ok ? await s.json() : {};
    if (j && /^https:\/\//.test(j.url || '')) {
      Object.assign(t, { url: j.url, jio: 1, jid: m.id, rec: 0, nf: 0, yt: 0 });
      return true;
    }
    return false;
  }

  if (typeof W.resolveRec === 'function' || typeof resolveRec === 'function') {
    var _rr = resolveRec;
    resolveRec = async function (t) {
      var cand = !!(t && t.dz && !t.url && !t.vid);
      if (cand && ytOut()) { try { if (await viaJio(t)) return true; } catch (e) {} }
      var ok = await _rr(t);
      if (ok || !cand) return ok;
      try { if (await viaJio(t)) return true; } catch (e) {}
      return ok;
    };
  }
  W.x92 = { ytOut: ytOut, viaJio: viaJio, _reset: function () { OUT = 0; } };
})();
