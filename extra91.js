/* Loopify v6.2 - pendukung pencarian (dimuat sebelum extra.js, setelah searchcore.js).
   1) Batalkan permintaan lama: saat kata kunci berganti, permintaan pencarian utama (/api/music, /api/yt-music,
      /api/yt-search, /api/jiosaavn?action=search) untuk kata kunci sebelumnya dibatalkan (AbortController), jadi hasil
      lambat tidak menimpa hasil baru dan kuota tidak terbuang. Hanya permintaan yang parameter q-nya SAMA PERSIS
      dengan kata kunci lama yang disentuh; pengambilan sumber lagu, lirik, dan prefetch tidak ikut dibatalkan.
      Matikan dengan localStorage.setItem('x91off','1') bila ada masalah.
   2) Cache lintas sesi: hasil online (sr, sv, artis) disimpan di IndexedDB 24 jam, maksimal 150 kata kunci.
      Hasil Library tidak disimpan (selalu dihitung ulang dari perangkat).
   3) Pencarian suara: tombol mikrofon di kolom cari (Web Speech API). Tombol hanya muncul bila peramban
      mendukung; WebView Android bawaan umumnya tidak mendukung, jadi di APK tombol tidak tampil. */
(function () {
  'use strict';
  var W = window;
  if (W.x91) return;

  function nq(s) {
    var C = W.SearchCore;
    return C ? C.norm(s) : String(s == null ? '' : s).trim().toLowerCase();
  }

  /* ---------- 1. batalkan permintaan lama ---------- */
  var OFF = false;
  try { OFF = W.localStorage.getItem('x91off') === '1'; } catch (e) {}
  var INF = [];
  var PATH = /^\/api\/(music|yt-music|yt-search|jiosaavn)$/;

  function parse(u) {
    try {
      if (typeof u !== 'string') return null;
      var a = new URL(u, W.location.href);
      if (a.origin !== W.location.origin || !PATH.test(a.pathname)) return null;
      if (a.pathname === '/api/jiosaavn' && a.searchParams.get('action') !== 'search') return null;
      if (a.searchParams.get('tracks') || a.searchParams.get('action') === 'plays') return null;
      var q = a.searchParams.get('q');
      return q ? { q: q } : null;
    } catch (e) { return null; }
  }

  var realFetch = typeof W.fetch === 'function' ? W.fetch : null;
  if (realFetch && typeof W.AbortController === 'function') {
    W.fetch = function (u, o) {
      var info = OFF ? null : parse(u);
      if (!info || (o && o.signal)) return realFetch.call(W, u, o);
      var ctl = new W.AbortController(), ent = { ctl: ctl, k: nq(info.q) };
      INF.push(ent);
      var o2 = {}, k;
      if (o) for (k in o) o2[k] = o[k];
      o2.signal = ctl.signal;
      var p = realFetch.call(W, u, o2);
      var fin = function () { var i = INF.indexOf(ent); if (i >= 0) INF.splice(i, 1); };
      p.then(fin, fin);
      return p;
    };
  }

  function abortQuery(q) {
    var k = nq(q), n = 0;
    if (!k) return 0;
    INF.slice().forEach(function (e) {
      if (e.k === k) { try { e.ctl.abort(); } catch (x) {} n++; }
    });
    return n;
  }

  /* ---------- 2. cache lintas sesi ---------- */
  var DBN = 'loopify91', STO = 'sc', MAXE = 150, TTL = 864e5, MAXB = 250000;
  var MEM = {}, db = null;

  function dbDel(k) { try { if (db) db.transaction(STO, 'readwrite').objectStore(STO).delete(k); } catch (e) {} }
  function prune() {
    var ks = Object.keys(MEM);
    if (ks.length <= MAXE) return;
    ks.sort(function (a, b) { return MEM[a].t - MEM[b].t; }).slice(0, ks.length - MAXE).forEach(function (k) { delete MEM[k]; dbDel(k); });
  }
  function load() {
    try {
      var rq = db.transaction(STO, 'readonly').objectStore(STO).getAll();
      rq.onsuccess = function () {
        var now = Date.now();
        (rq.result || []).forEach(function (e) {
          if (!e || !e.k || !e.v) return;
          if (now - e.v.t < TTL) { if (!MEM[e.k]) MEM[e.k] = e.v; } else dbDel(e.k);
        });
        prune();
      };
    } catch (e) {}
  }
  try {
    if (W.indexedDB) {
      var rq = W.indexedDB.open(DBN, 1);
      rq.onupgradeneeded = function () { try { rq.result.createObjectStore(STO, { keyPath: 'k' }); } catch (e) {} };
      rq.onsuccess = function () { db = rq.result; load(); };
      rq.onerror = function () {};
    }
  } catch (e) {}

  function cget(sig) {
    var v = MEM[sig];
    if (!v) return null;
    if (Date.now() - v.t >= TTL) { delete MEM[sig]; dbDel(sig); return null; }
    return v;
  }
  function cput(sig, v) {
    if (!sig || !v) return;
    var e = { t: v.t || Date.now(), sr: v.sr || [], sv: v.sv || [], A: v.A || [] };
    MEM[sig] = e;
    prune();
    try {
      if (db && JSON.stringify(e).length <= MAXB) db.transaction(STO, 'readwrite').objectStore(STO).put({ k: sig, v: e });
    } catch (x) {}
  }

  /* ---------- 3. pencarian suara ---------- */
  var SR = W.SpeechRecognition || W.webkitSpeechRecognition;
  var MIC = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
  var REC = null, noteT = 0;

  function note(m, ms) {
    var d = document.getElementById('x91note');
    if (!d) {
      d = document.createElement('div');
      d.id = 'x91note';
      d.setAttribute('role', 'status');
      (document.getElementById('app') || document.body).appendChild(d);
    }
    d.textContent = m;
    d.style.display = 'block';
    clearTimeout(noteT);
    noteT = setTimeout(function () { d.style.display = 'none'; }, ms || 3500);
  }
  var ERR = {
    'not-allowed': 'Izin mikrofon belum diberikan. Aktifkan lewat pengaturan browser.',
    'service-not-allowed': 'Izin mikrofon belum diberikan. Aktifkan lewat pengaturan browser.',
    'no-speech': 'Tidak terdengar suara. Coba lagi.',
    'audio-capture': 'Mikrofon tidak ditemukan.',
    'network': 'Pencarian suara butuh koneksi internet.',
    'language-not-supported': 'Bahasa Indonesia belum didukung di perangkat ini.'
  };

  function micBtn() { return document.querySelector('#v .srch .x91mic'); }
  function setOn(on) { var b = micBtn(); if (b) { b.classList.toggle('on', !!on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); } }

  function listen() {
    if (REC) { try { REC.stop(); } catch (e) {} return; }
    var inp = document.getElementById('qi'), fin = '', failed = false, r;
    try { r = new SR(); } catch (e) { note('Pencarian suara tidak tersedia di perangkat ini.'); return; }
    r.lang = 'id-ID';
    r.interimResults = true;
    r.continuous = false;
    r.maxAlternatives = 1;
    r.onstart = function () { setOn(true); note('Mendengarkan…', 4000); };
    r.onresult = function (e) {
      var t = '', f = false, i;
      for (i = e.resultIndex; i < e.results.length; i++) {
        t += e.results[i][0].transcript;
        if (e.results[i].isFinal) f = true;
      }
      if (inp) inp.value = t;
      if (f) fin = t;
    };
    r.onerror = function (e) {
      failed = true;
      if (e && e.error === 'aborted') return;
      note(ERR[e && e.error] || 'Pencarian suara gagal. Coba lagi.');
    };
    r.onend = function () {
      REC = null; setOn(false);
      var q = String(fin || '').trim();
      if (q && !failed && typeof W.qs === 'function') W.qs(q);
    };
    REC = r;
    try { r.start(); } catch (e) { REC = null; setOn(false); note('Pencarian suara tidak bisa dimulai.'); }
  }

  /* dipanggil extra48.js tiap kali halaman Cari digambar */
  function micSync() {
    if (!SR) return;
    var s = document.querySelector('#v .srch');
    if (!s || s.querySelector('.x91mic')) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'ib x91mic';
    b.setAttribute('aria-label', 'Cari dengan suara');
    b.setAttribute('aria-pressed', 'false');
    b.innerHTML = MIC;
    var x = s.querySelector('.x48x'), i = s.querySelector('#qi');
    s.insertBefore(b, (x || i || s.lastChild).nextSibling);
  }
  if (SR) {
    document.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('.x91mic') : null;
      if (!b) return;
      e.preventDefault(); e.stopPropagation();
      listen();
    }, true);
  }

  W.x91 = { abortQuery: abortQuery, cget: cget, cput: cput, micSync: micSync, note: note, supportsVoice: !!SR, _inflight: function () { return INF.length; } };
})();
