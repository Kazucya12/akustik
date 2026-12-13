/* Loopify v6.4 Premium Studio, bagian 2 (pasangan extra93.css). Dimuat setelah extra93.js.
   - Loopify AI DJ: minta musik dengan kalimat atau suara ("Putarkan lagu santai untuk malam ini"), pilih lagu menurut suasana,
     lanjut otomatis, transisi halus, rekomendasi lagu berikutnya, suara DJ opsional.
   - Personalisasi Pro: tema eksklusif, animasi pemutar, efek visualizer, latar pemutar dari foto sendiri, gaya notifikasi, paket ikon.
   - Profil Musik: level Journey, lagu dan artis favorit, playlist yang ditampilkan, gelar, kartu profil yang bisa dibagikan.
   - Ruang Dengar: Jam (extra19) ditambah daftar anggota, antrean bersama dari host, usulan lagu dari tamu, dan obrolan. */
(function () {
  'use strict';
  var W = window, D = document, X = W.x93 || { P: ls.get('p93', {}), sv: function () {} }, P = X.P, sv = X.sv;
  var E = function (s) { return esc(s); };
  function $1(s, r) { return (r || D).querySelector(s); }
  function pad(n) { return String(n).padStart(2, '0'); }
  function isPlO() { try { return $1('#pl').classList.contains('on') ? 1 : 0; } catch (e) { return 0; } }
  function sw(on) { return '<i class="sw ' + (on ? 'on' : '') + '"></i>'; }
  function cfgOn(k) { return (k === 'npn' || k === 'lyn' || k === 'dmx' || k === 'rsm') ? cfg[k] !== false : !!cfg[k]; }
  function showImg(c, name) {
    c.toBlob(function (b) {
      if (!b) { toast('Gagal membuat gambar'); return; }
      var url = URL.createObjectURL(b), m = $1('#x93img');
      if (!m) { m = D.createElement('div'); m.id = 'x93img'; ($1('#app') || D.body).appendChild(m); }
      m.innerHTML = '<img src="' + url + '" alt=""><div class="row"><button class="btn" id="x93is">Bagikan</button><button class="btn g" id="x93id">Simpan</button><button class="btn g" id="x93ic">Tutup</button></div>';
      m.classList.add('on');
      $1('#x93ic').onclick = function () { m.classList.remove('on'); setTimeout(function () { URL.revokeObjectURL(url); }, 500); };
      $1('#x93id').onclick = function () { var a = D.createElement('a'); a.href = url; a.download = name; D.body.appendChild(a); a.click(); a.remove(); };
      $1('#x93is').onclick = function () {
        try { var f = new File([b], name, { type: 'image/png' }); if (navigator.canShare && navigator.canShare({ files: [f] })) { navigator.share({ files: [f], title: 'Loopify' }).catch(function () {}); return; } } catch (e) {}
        $1('#x93id').click();
      };
    }, 'image/png');
  }

  /* =====================================================================
     1. Loopify AI DJ
     ===================================================================== */
  var MOODS = [
    ['santai', '🌙', 'Santai malam', ['lagu santai malam indonesia', 'akustik santai indonesia', 'chill indie indonesia'], /santai|chill|malam|tenang|rileks|relax/],
    ['semangat', '⚡', 'Semangat pagi', ['lagu semangat pagi indonesia', 'pop upbeat indonesia', 'lagu semangat kerja'], /semangat|pagi|energi|upbeat|olahraga|gym|lari/],
    ['fokus', '🎯', 'Fokus belajar', ['lofi fokus belajar', 'instrumental piano fokus', 'lofi hip hop study'], /fokus|belajar|konsentrasi|study|ngerjain|kerja/],
    ['galau', '💔', 'Galau', ['lagu galau indonesia', 'lagu patah hati indonesia', 'lagu sedih indonesia'], /galau|sedih|patah|putus|rindu|kangen|move on|nangis/],
    ['pesta', '🎉', 'Pesta', ['dj remix indonesia pesta', 'dangdut koplo pesta', 'party hits dance'], /pesta|party|joget|remix|koplo|goyang/],
    ['jalan', '🚗', 'Perjalanan', ['lagu perjalanan roadtrip indonesia', 'lagu santai berkendara', 'pop indonesia hits'], /jalan|perjalanan|mobil|touring|berkendara|macet|nyetir/],
    ['tidur', '😴', 'Pengantar tidur', ['musik pengantar tidur', 'piano relaksasi tidur', 'lagu tidur tenang'], /tidur|sleep|istirahat|insomnia/],
    ['romantis', '💜', 'Romantis', ['lagu romantis indonesia', 'lagu cinta indonesia', 'love songs pop'], /romantis|cinta|pacar|sayang|love|gebetan/]
  ];
  var DJ = W.x93dj = { on: false, label: '', qs: [], pool: [], seen: {}, ids: {}, busy: false, last: null, txt: '', st: '', miss: 0, n: 0 };
  var SR = W.SpeechRecognition || W.webkitSpeechRecognition;
  function favArtists() {
    return Object.keys(stt.ar || {}).map(function (n) { return { n: n, s: +stt.ar[n] || 0 }; }).filter(function (x) { return x.s > 20 && x.n && x.n !== 'Tidak diketahui'; })
      .sort(function (a, b) { return b.s - a.s; }).slice(0, 6).map(function (x) { return x.n; });
  }
  function parse(text) {
    var t = String(text || '').toLowerCase(), ms = MOODS.filter(function (m) { return m[4].test(t); });
    var rest = t.replace(/\b(tolong|putarkan|putar|mainkan|setel|dong|ya|nih|deh|lagu|lagunya|musik|untuk|buat|yang|aku|saya|ini|dengan|dan|atau|suasana|bernuansa|nuansa|dj|loopify|malam|pagi|siang|sore|hari|banget|bikin|lagi|mau|mode)\b/g, ' ')
      .replace(/[^a-z0-9\u00C0-\u024F ]+/g, ' ').replace(/\s+/g, ' ').trim();
    var fav = /favorit|kesukaan|biasa|seleraku|andalan/.test(t) || (!ms.length && rest.length < 2);
    return { ms: ms, rest: rest.length > 1 ? rest.slice(0, 60) : '', fav: fav };
  }
  function build(p) {
    var qs = [];
    if (p.rest) qs.push('lagu ' + p.rest);
    p.ms.slice(0, 2).forEach(function (m) { qs.push(m[3][0], m[3][1]); });
    var fa = favArtists();
    if (p.fav || P.dfv) fa.slice(0, 2).forEach(function (a) { qs.push(a + ' lagu' + (p.ms[0] ? ' ' + p.ms[0][2].toLowerCase() : '')); });
    if (!qs.length) qs.push('lagu populer indonesia');
    var pool = []; p.ms.forEach(function (m) { pool.push(m[3][2]); });
    return { qs: qs.filter(function (x, i) { return qs.indexOf(x) === i; }).slice(0, 6), pool: pool };
  }
  var BAD = /nightcore|karaoke|slowed|reverb|8d audio|1 jam|full album|kompilasi|compilation|cover by/i;
  function nrm(t) { return String(t.title || '').toLowerCase().replace(/\(.*?\)|\[.*?\]/g, '').replace(/[^a-z0-9]+/g, ''); }
  function fetchMix(qs, n) {
    return Promise.all(qs.map(function (s) { return ytSearch(s).catch(function () { return []; }); })).then(function (rs) {
      var out = [], have = {}, i = 0, more = true;
      while (out.length < n && more && i < 30) {
        more = false;
        rs.forEach(function (r) {
          var t = Array.isArray(r) ? r[i] : null; if (!t) return; more = true;
          var k = String(t.id), nk = nrm(t);
          if (have[k] || have[nk] || DJ.seen[k] || DJ.seen[nk] || BAD.test(t.title || '')) return;
          have[k] = have[nk] = 1; DJ.seen[k] = DJ.seen[nk] = 1; if (t.h == null) t.h = hh(t.title); out.push(t);
        });
        i++;
      }
      return out.slice(0, n);
    });
  }
  function say(m) {
    var b = $1('#x93say'); if (!b) { b = D.createElement('div'); b.id = 'x93say'; ($1('#app') || D.body).appendChild(b); }
    b.innerHTML = '<i>🤖</i><span>' + E(m) + '</span>'; b.classList.add('on'); clearTimeout(say.t); say.t = setTimeout(function () { b.classList.remove('on'); }, 6000);
  }
  function speak(m) {
    try {
      if (!P.dv || !W.speechSynthesis) return; speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(m); u.lang = 'id-ID'; u.rate = 1.02;
      var v = (speechSynthesis.getVoices() || []).filter(function (x) { return /^id/i.test(x.lang); })[0]; if (v) u.voice = v; speechSynthesis.speak(u);
    } catch (e) {}
  }
  function announce() {
    if (!cur) return; var n = q[qi + 1];
    var m = 'Sekarang: ' + cur.title + (cur.artist ? ' · ' + cur.artist : '') + (n ? '. Berikutnya: ' + n.title : '');
    say(m); speak('Sekarang, ' + cur.title + (cur.artist ? ', dari ' + cur.artist : '') + (n ? '. Berikutnya, ' + n.title : ''));
  }
  function djUi() { if ($1('#x93dj')) djR(); try { W.x93refreshPills && W.x93refreshPills(); } catch (e) {} }
  function more() {
    if (DJ.busy || !DJ.on) return; DJ.busy = true;
    var sfx = ['', ' terpopuler', ' terbaru', ' playlist'][DJ.n++ % 4], qs = [];
    if (cur && cur.artist && cur.artist !== 'Tidak diketahui') qs.push(String(cur.artist).split(/[,&]/)[0].trim() + ' lagu');
    DJ.pool.splice(0, 2).forEach(function (x) { qs.push(x); });
    if (qs.length < 2) DJ.qs.slice(0, 2).forEach(function (x) { qs.push(x + sfx); });
    fetchMix(qs.slice(0, 4), 10).then(function (l) {
      if (DJ.on && l.length) { l.forEach(function (t) { DJ.ids[t.id] = 1; }); q.push.apply(q, l); DJ.miss = 0; }
      DJ.busy = false; djUi();
    }).catch(function () { DJ.busy = false; });
  }
  setInterval(function () {
    try {
      if (!DJ.on) return;
      if (cur && !DJ.ids[cur.id]) { if (++DJ.miss >= 2) { DJ.on = false; DJ.miss = 0; djUi(); return; } } else DJ.miss = 0;
      if (cur && cur.id !== DJ.last) { DJ.last = cur.id; announce(); djUi(); }
      if (q.length - qi <= 3) more();
    } catch (e) {}
  }, 4000);
  W.x93djGo = function (txt) {
    var ta = $1('#x93dt'); if (txt == null) txt = ta ? ta.value : DJ.txt; DJ.txt = String(txt || '');
    if (DJ.busy) return; DJ.busy = true; DJ.st = 'DJ sedang memilih lagu…'; djR();
    var p = parse(DJ.txt), b = build(p);
    DJ.seen = {}; DJ.ids = {};
    fetchMix(b.qs, 24).then(function (list) {
      DJ.busy = false;
      if (!list.length) { DJ.st = 'Belum ketemu lagu yang pas. Coba kalimat lain atau pilih suasana.'; djR(); return; }
      list.forEach(function (t) { DJ.ids[t.id] = 1; });
      DJ.on = true; DJ.qs = b.qs; DJ.pool = b.pool; DJ.n = 0; DJ.miss = 0;
      DJ.label = p.ms.length ? p.ms[0][2] : (p.rest ? p.rest : 'Pilihan DJ');
      if (P.dxf !== false && !(+cfg.cf > 0)) { cfg.cf = 5; ls.set('cfg', cfg); }
      lists.x93dj = list; play(list, 0); DJ.last = cur && cur.id;
      DJ.st = 'DJ aktif · ' + DJ.label; djR(); say('DJ ' + DJ.label + ' dimulai. ' + list.length + ' lagu siap, nanti ditambah otomatis.');
    }).catch(function () { DJ.busy = false; DJ.st = 'Gagal mengambil lagu. Cek koneksi lalu coba lagi.'; djR(); });
  };
  W.x93mood = function (i) { var m = MOODS[i]; if (!m) return; DJ.txt = 'Putarkan lagu ' + m[2].toLowerCase(); W.x93djGo(DJ.txt); };
  W.x93stop = function () { DJ.on = false; DJ.st = 'DJ dihentikan. Lagu yang sudah ada di antrean tetap berjalan.'; try { speechSynthesis.cancel(); } catch (e) {} djR(); };
  W.x93opt = function (k) { P[k] = k === 'dxf' ? (P.dxf === false) : !P[k]; sv(); djR(); };
  W.x93mic = function () {
    if (!SR) { toast('Perangkat ini belum mendukung perintah suara'); return; }
    try {
      var r = new SR(); r.lang = 'id-ID'; r.interimResults = false; r.maxAlternatives = 1; DJ.st = 'Mendengarkan… ucapkan permintaanmu'; djR();
      r.onresult = function (e) { var t = e.results[0] && e.results[0][0] && e.results[0][0].transcript; if (t) { DJ.txt = t; W.x93djGo(t); } };
      r.onerror = function () { DJ.st = 'Suara tidak tertangkap. Coba lagi atau ketik permintaanmu.'; djR(); };
      r.onend = function () { if (/^Mendengarkan/.test(DJ.st)) { DJ.st = ''; djR(); } };
      r.start();
    } catch (e) { DJ.st = 'Mikrofon tidak bisa dipakai.'; djR(); }
  };
  W.x93dtIn = function (v) { DJ.txt = v; };
  W.goDJ93 = function () { rbP = isPlO(); djR(); };
  function djR() {
    var nx = DJ.on ? q.slice(qi + 1, qi + 5) : [];
    sub(shd('Loopify AI DJ') +
      '<div class="x93hero" id="x93dj"><i>🤖</i><b>Loopify AI DJ</b><small>Minta musik dengan kalimat atau suara, DJ yang pilihkan dan sambungkan lagunya</small></div>' +
      '<textarea class="in" id="x93dt" rows="2" placeholder="Contoh: Putarkan lagu santai untuk malam ini" oninput="x93dtIn(this.value)">' + E(DJ.txt) + '</textarea>' +
      '<div class="x93row"><button class="btn" onclick="x93djGo()">▶ Mulai DJ</button>' + (SR ? '<button class="btn g" onclick="x93mic()">🎙 Bicara</button>' : '') + '</div>' +
      (DJ.st ? '<p class="x93n" id="x93ds">' + E(DJ.st) + '</p>' : '') +
      (DJ.on ? '<div class="x93card dj"><div><small>DJ aktif</small><b>' + E(DJ.label) + '</b></div><button class="btn g" onclick="x93stop()">Hentikan DJ</button></div>' +
        '<div class="sec"><h3>Berikutnya dari DJ</h3></div>' + (nx.length ? '<div class="x93nx">' + nx.map(function (t, i) { return '<div><em>' + (i + 1) + '</em><span>' + E(t.title) + '<small>' + E(t.artist) + '</small></span></div>'; }).join('') + '</div>' : '<p class="x93n">DJ sedang mencari lagu berikutnya…</p>') : '') +
      '<div class="sec"><h3>Pilih suasana</h3></div><div class="x93mg">' + MOODS.map(function (m, i) { return '<button onclick="x93mood(' + i + ')"><i>' + m[1] + '</i><b>' + m[2] + '</b></button>'; }).join('') + '</div>' +
      '<div class="sec"><h3>Pengaturan DJ</h3></div>' +
      '<div class="ft" onclick="x93opt(\'dxf\')"><div>Transisi halus<br><small>Crossfade 5 dtk antar lagu (hanya file perangkat dan stream langsung)</small></div>' + sw(P.dxf !== false) + '</div>' +
      '<div class="ft" onclick="x93opt(\'dfv\')"><div>Campur artis favoritku<br><small>Sisipkan lagu dari artis yang sering kamu dengar</small></div>' + sw(P.dfv) + '</div>' +
      '<div class="ft" onclick="x93opt(\'dv\')"><div>Suara DJ<br><small>DJ menyebut lagu sekarang dan berikutnya (perlu dukungan suara perangkat)</small></div>' + sw(P.dv) + '</div>' +
      '<p class="x93n">DJ mencari lagu lewat sumber yang sama dengan pencarian Loopify, lalu menambah lagu otomatis saat antrean hampir habis. Kalau kamu memutar lagu lain sendiri, DJ berhenti.</p>');
  }

  /* =====================================================================
     2. Personalisasi Pro
     ===================================================================== */
  var THEMES = [
    ['aurora', 'Aurora', '#2fe0b5', '#8ff5d9', '#0e9c80', '#0b7e69', ['#0c6e66', '#2f56d8', '#2fe0b5']],
    ['sunset', 'Sunset', '#ff7a45', '#ffb08a', '#e85a22', '#c8481f', ['#ff5f3e', '#b13a8f', '#ffb347']],
    ['sakura', 'Sakura', '#ff6fa8', '#ffb3d1', '#e0457f', '#c23468', ['#ff5c97', '#9b5de5', '#ffb3d1']],
    ['zamrud', 'Zamrud', '#2ecc71', '#8df0b4', '#1f9d55', '#177a42', ['#0f9d58', '#0a6c74', '#7ee081']],
    ['gold', 'Gold Noir', '#e0b24a', '#f5da8a', '#a97a10', '#8a6208', ['#b8860b', '#5a3d12', '#f5da8a']],
    ['cyber', 'Cyber', '#00e5ff', '#7df3ff', '#0090a8', '#006f82', ['#00b8d4', '#a100ff', '#ff2bd6']],
    ['lavender', 'Lavender', '#b388ff', '#d7c2ff', '#7c4dff', '#6236d6', ['#7c4dff', '#3d5afe', '#e1bee7']],
    ['merah', 'Merah Api', '#ff4d5d', '#ff9aa4', '#d92638', '#b01c2c', ['#d92638', '#6a1b9a', '#ff8a65']]
  ];
  function rgb(h) { var n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function lum(h) { var c = rgb(h); return (.299 * c[0] + .587 * c[1] + .114 * c[2]) / 255; }
  function applyTheme() {
    var st = $1('#x93th'), t = THEMES.filter(function (x) { return x[0] === P.th; })[0];
    if (!t) { if (st) st.remove(); return; }
    if (!st) { st = D.createElement('style'); st.id = 'x93th'; D.head.appendChild(st); }
    function acc(a, b, tx) { return '--p:' + a + ';--p2:' + b + ';--ak:' + a + ';--ak-tx:' + (lum(a) > .6 ? '#10121c' : '#fff') + ';--ak-soft:rgba(' + rgb(a).join(',') + ',.16);--g:linear-gradient(135deg,' + a + ',' + b + ')'; }
    st.textContent = ':root[data-t=dark]{' + acc(t[2], t[3]) + ';--o1:' + t[6][0] + ';--o2:' + t[6][1] + ';--o3:' + t[6][2] + '}:root[data-t=light]{' + acc(t[4], t[5]) + '}';
  }
  applyTheme();
  var _th = W.th; try { if (typeof th === 'function') { var _t0 = th; th = function () { _t0.apply(this, arguments); applyTheme(); }; } } catch (e) {}

  function applyNs() { var c = D.documentElement.classList; ['kaca', 'solid', 'minim'].forEach(function (k) { c.toggle('x93n-' + k, P.ns === k); }); }
  applyNs();

  var BG = ls.get('bg93', '') || '';
  var ANS = ['putar', 'denyut', 'melayang', 'ayun'];
  function decor() {
    var pl = $1('#pl'); if (!pl) return;
    ANS.forEach(function (k) { pl.classList.toggle('a93-' + k, P.an === k); });
    pl.classList.toggle('a93-pz', !!(act && act.paused));
    if (BG && !$1('#x93bg', pl)) pl.insertAdjacentHTML('afterbegin', '<div id="x93bg" class="x93bg" style="background-image:url(' + BG + ')"></div>');
    pl.classList.toggle('x93hasbg', !!BG);
    pl.style.setProperty('--x93b', (P.bd == null ? 14 : P.bd) + 'px'); pl.style.setProperty('--x93d', ((P.dm == null ? 55 : P.dm) / 100));
    if (P.vz && P.vz !== 'off' && !cfg.eco && !$1('#x93vz', pl)) pl.insertAdjacentHTML('afterbegin', '<canvas id="x93vz" class="x93vz"></canvas>');
    var fx = $1('#x93vz', pl), lv = $1('.lf-viz', pl);
    if (P.vz === 'off' && fx) fx.remove();   // satu visualizer saja
    else if (fx && lv) lv.remove();
    vzStart();
  }
  var _rp = rp;
  rp = function () { _rp.apply(this, arguments); try { decor(); } catch (e) {} };
  [A, B].forEach(function (a) {
    a.addEventListener('play', function () { var pl = $1('#pl'); if (pl) pl.classList.remove('a93-pz'); vzStart(); });
    a.addEventListener('pause', function () { var pl = $1('#pl'); if (pl) pl.classList.add('a93-pz'); });
  });

  /* visualizer */
  var vzOn = false, vzBuf = null, vzCol = '#9a8cff', vzT = 0, ph = [];
  function vzStart() { if (vzOn || !P.vz || P.vz === 'off') return; vzOn = true; requestAnimationFrame(vzLoop); }
  function vzData(N) {
    var o = new Array(N), i, real = false;
    try {
      if (an && ac && ac.state === 'running' && cur && (cur.loc || cur.blob)) {
        if (!vzBuf || vzBuf.length !== an.frequencyBinCount) vzBuf = new Uint8Array(an.frequencyBinCount);
        an.getByteFrequencyData(vzBuf); real = true;
        for (i = 0; i < N; i++) o[i] = Math.min(1, (vzBuf[Math.floor(i * Math.min(vzBuf.length, 56) / N)] || 0) / 220);
      }
    } catch (e) {}
    if (!real) { var t = performance.now() / 1000, pul = .55 + .45 * Math.pow(Math.sin(t * 2.1), 2); for (i = 0; i < N; i++) o[i] = Math.max(.04, ((Math.sin(t * 1.7 + i * .5) + Math.sin(t * 2.9 + i * .23) + 2) / 4) * pul * (1 - i / (N * 1.6))); }
    return o;
  }
  function vzLoop() {
    var cv = $1('#x93vz'), pl = $1('#pl');
    if (!cv || !pl || !pl.classList.contains('on') || (act && act.paused) || P.vz === 'off' || cfg.eco) { vzOn = false; return; }
    var now = performance.now(); if (now - vzT < 33) { requestAnimationFrame(vzLoop); return; } vzT = now;
    var dpr = Math.min(2, W.devicePixelRatio || 1), w = cv.clientWidth, h = cv.clientHeight;
    if (!w || !h) { requestAnimationFrame(vzLoop); return; }
    if (cv.width !== Math.round(w * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
    var c = cv.getContext('2d'); if (!c) { vzOn = false; return; }
    c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, w, h);
    if (Math.floor(now / 1000) % 3 === 0) { var v = getComputedStyle(D.documentElement).getPropertyValue('--p2').trim(); if (v) vzCol = v; }
    var N = P.vz === 'ring' ? 72 : 40, d = vzData(N), i, avg = 0; d.forEach(function (x) { avg += x; }); avg /= N;
    c.fillStyle = c.strokeStyle = vzCol;
    if (P.vz === 'bar') {
      var bw = w / N; for (i = 0; i < N; i++) { var bh = Math.max(3, d[i] * h * .34); c.globalAlpha = .75; c.beginPath(); if (c.roundRect) c.roundRect(i * bw + 1, h - bh - 8, Math.max(1, bw - 3), bh, 3); else c.rect(i * bw + 1, h - bh - 8, Math.max(1, bw - 3), bh); c.fill(); }
    } else if (P.vz === 'wave') {
      c.globalAlpha = .85; c.lineWidth = 3; c.shadowColor = vzCol; c.shadowBlur = 14; c.beginPath();
      for (i = 0; i < N; i++) { var x = i / (N - 1) * w, y = h * .8 - d[i] * h * .22 * Math.sin(i * .7 + now / 300); if (i) c.lineTo(x, y); else c.moveTo(x, y); } c.stroke();
    } else if (P.vz === 'ring') {
      var dr = $1('#pl .disc'), cr = cv.getBoundingClientRect(), cx = w / 2, cy = h * .4, r0 = 120;
      if (dr) { var rr = dr.getBoundingClientRect(); cx = rr.left - cr.left + rr.width / 2; cy = rr.top - cr.top + rr.height / 2; r0 = rr.width / 2 + 8; }
      c.lineCap = 'round'; c.lineWidth = 3; c.globalAlpha = .85;
      for (i = 0; i < N; i++) { var a = i / N * Math.PI * 2 - Math.PI / 2, l = 4 + d[i] * 44; c.beginPath(); c.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); c.lineTo(cx + Math.cos(a) * (r0 + l), cy + Math.sin(a) * (r0 + l)); c.stroke(); }
    } else if (P.vz === 'aurora') {
      for (i = 0; i < 3; i++) { var gx = w * (.2 + .3 * i) + Math.sin(now / 1800 + i * 2) * w * .12, gy = h * (.3 + .2 * i) + Math.cos(now / 2300 + i) * h * .06, gr = (.35 + avg * .9) * Math.min(w, h) * .6, g = c.createRadialGradient(gx, gy, 0, gx, gy, gr); g.addColorStop(0, vzCol); g.addColorStop(1, 'transparent'); c.globalAlpha = .35 + avg * .4; c.fillStyle = g; c.fillRect(0, 0, w, h); }
    } else if (P.vz === 'partikel') {
      while (ph.length < 46) ph.push({ x: Math.random(), y: Math.random(), s: .2 + Math.random(), r: 1 + Math.random() * 3 });
      ph.forEach(function (p) { p.y -= (.0015 + avg * .01) * p.s; if (p.y < -.05) { p.y = 1.05; p.x = Math.random(); } c.globalAlpha = .25 + p.s * .45; c.beginPath(); c.arc(p.x * w, p.y * h, p.r * (1 + avg * 1.5), 0, 6.283); c.fill(); });
    }
    c.globalAlpha = 1; c.shadowBlur = 0; requestAnimationFrame(vzLoop);
  }

  /* foto latar */
  W.x93bgPick = function () {
    var f = D.createElement('input'); f.type = 'file'; f.accept = 'image/*';
    f.onchange = function () {
      var file = f.files && f.files[0]; if (!file) return;
      var img = new Image(), url = URL.createObjectURL(file);
      img.onload = function () {
        try {
          var m = 1080, s = Math.min(1, m / Math.max(img.width, img.height)), cv = D.createElement('canvas'); cv.width = Math.round(img.width * s); cv.height = Math.round(img.height * s);
          cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height); var d = cv.toDataURL('image/jpeg', .8); URL.revokeObjectURL(url);
          ls.set('bg93', d); if (ls.get('bg93', '') !== d) { toast('Foto terlalu besar untuk disimpan. Coba foto lain.'); return; }
          BG = d; var old = $1('#x93bg'); if (old) old.remove(); decor(); persR();
        } catch (e) { toast('Foto tidak bisa dipakai'); }
      };
      img.onerror = function () { URL.revokeObjectURL(url); toast('Foto tidak bisa dibuka'); };
      img.src = url;
    };
    f.click();
  };
  W.x93bgDel = function () { BG = ''; ls.set('bg93', ''); var o = $1('#x93bg'); if (o) o.remove(); decor(); persR(); };
  W.x93bgSet = function (k, v) { P[k] = +v; sv(); decor(); };

  W.x93th = function (id) { P.th = id === P.th ? '' : id; sv(); applyTheme(); persR(); };
  W.x93an = function (k) { P.an = k; sv(); decor(); persR(); };
  W.x93vzs = function (k) { P.vz = k; sv(); if (k === 'off') { var c = $1('#x93vz'); if (c) c.remove(); } decor(); persR(); };
  W.x93ns = function (k) { P.ns = P.ns === k ? '' : k; sv(); applyNs(); persR(); };
  W.x93cfg = function (k) { cfg[k] = !cfgOn(k); ls.set('cfg', cfg); try { applyCfg(); } catch (e) {} persR(); };
  W.x93ico = function (k) {
    var N = W.LoopifyNative;
    if (N && N.setIcon) { try { W.icoSet && W.icoSet(k); } catch (e) {} setTimeout(persR, 400); } else toast('Ganti ikon aplikasi hanya bisa di aplikasi Android (APK) Loopify');
  };
  W.goPers93 = function () { rbP = isPlO(); persR(); };
  function persR() {
    var ICO = [['asli', 'Asli', 'icon-192.png'], ['biru', 'Biru', 'icon-biru.png'], ['hijau', 'Hijau', 'icon-hijau.png'], ['pink', 'Pink', 'icon-pink.png'], ['merah', 'Merah', 'icon-merah.png'], ['neon', 'Neon', 'icon-neon.png'], ['mono', 'Mono', 'icon-mono.png']];
    var curI = 'asli'; try { var N = W.LoopifyNative; if (N && N.getIcon) curI = N.getIcon() || 'asli'; } catch (e) {}
    var chip = function (arr, val, fn) { return '<div class="chips">' + arr.map(function (x) { return '<span class="chip ' + (val === x[0] ? 'a' : '') + '" onclick="' + fn + '(\'' + x[0] + '\')">' + x[1] + '</span>'; }).join('') + '</div>'; };
    sub(shd('Personalisasi Pro') +
      '<div class="x93hero"><i>🎨</i><b>Personalisasi Pro</b><small>Tema, animasi, visualizer, latar foto, dan ikon</small></div>' +
      '<div class="sec"><h3>Tema eksklusif</h3></div><div class="x93th">' + THEMES.map(function (t) { return '<button class="' + (P.th === t[0] ? 'on' : '') + '" onclick="x93th(\'' + t[0] + '\')"><i style="background:linear-gradient(135deg,' + t[2] + ',' + t[6][1] + ')"></i><b>' + t[1] + '</b></button>'; }).join('') + '</div>' +
      '<p class="x93n">' + (P.th ? 'Ketuk tema yang sama lagi untuk kembali ke warna bawaan.' : 'Mengubah warna aksen dan latar pemutar. Mode gelap dan terang tetap ikut pengaturan Tema.') + '</p>' +
      '<div class="sec"><h3>Animasi pemutar</h3></div>' + chip([['tenang', 'Tenang'], ['putar', 'Berputar'], ['denyut', 'Denyut'], ['melayang', 'Melayang'], ['ayun', 'Mengayun']], P.an || 'tenang', 'x93an') +
      '<div class="sec"><h3>Efek visualizer</h3></div>' + chip([['off', 'Mati'], ['bar', 'Bar'], ['wave', 'Gelombang'], ['ring', 'Cincin'], ['aurora', 'Aurora'], ['partikel', 'Partikel']], P.vz || 'off', 'x93vzs') +
      '<p class="x93n">Efek mengikuti audio asli untuk lagu dari perangkat. Untuk lagu online, browser tidak mengizinkan membaca audio sehingga efeknya berupa animasi yang mengikuti irama sederhana. Mati otomatis saat Mode hemat aktif.</p>' +
      '<div class="sec"><h3>Latar pemutar</h3></div>' +
      (BG ? '<div class="x93bgp" style="background-image:url(' + BG + ')"></div>' : '') +
      '<div class="x93row"><button class="btn" onclick="x93bgPick()">' + (BG ? 'Ganti foto' : '📷 Pilih foto sendiri') + '</button>' + (BG ? '<button class="btn g" onclick="x93bgDel()">Hapus</button>' : '') + '</div>' +
      (BG ? '<div class="x93sl"><div><span>Blur</span></div><input type="range" class="x93rg" min="0" max="30" step="1" value="' + (P.bd == null ? 14 : P.bd) + '" oninput="x93bgSet(\'bd\',this.value)"></div><div class="x93sl"><div><span>Redup</span></div><input type="range" class="x93rg" min="20" max="85" step="5" value="' + (P.dm == null ? 55 : P.dm) + '" oninput="x93bgSet(\'dm\',this.value)"></div>' : '<p class="x93n">Foto dipakai sebagai latar halaman pemutar dan disimpan di perangkat ini saja.</p>') +
      '<div class="sec"><h3>Gaya notifikasi</h3></div>' + chip([['kaca', 'Kaca'], ['solid', 'Solid'], ['minim', 'Ringkas']], P.ns || '', 'x93ns') +
      '<div class="ft" onclick="x93cfg(\'dmx\')"><div>Dynamic Island<br><small>Notifikasi lagu gaya pulau di atas layar</small></div>' + sw(cfgOn('dmx')) + '</div>' +
      '<div class="ft" onclick="x93cfg(\'npn\')"><div>Banner "Sedang diputar"<br><small>Muncul di atas saat lagu baru dimulai</small></div>' + sw(cfgOn('npn')) + '</div>' +
      '<div class="ft" onclick="x93cfg(\'lyn\')"><div>Lirik di notifikasi<br><small>Baris lirik tampil di layar kunci dan bayangan notifikasi</small></div>' + sw(cfgOn('lyn')) + '</div>' +
      '<div class="sec"><h3>Paket ikon aplikasi</h3></div><div class="x93ic">' + ICO.map(function (x) { return '<button class="' + (curI === x[0] ? 'on' : '') + '" onclick="x93ico(\'' + x[0] + '\')"><img src="' + x[2] + '" alt=""><b>' + x[1] + '</b></button>'; }).join('') + '</div>' +
      (W.LoopifyNative ? '' : '<p class="x93n">Ikon aplikasi hanya bisa diganti di aplikasi Android (APK) Loopify.</p>'));
  }

  /* =====================================================================
     3. Profil Musik
     ===================================================================== */
  var PUB = ls.get('pub93', null) || {};
  function pf() { return ls.get('pf36', null) || {}; }
  function photoOf() { var p = pf().photo; return typeof p === 'string' && /^data:image\//.test(p) ? p : ''; }
  function topArtists(n) { return Object.keys(stt.ar || {}).map(function (k) { return { n: k, s: +stt.ar[k] || 0 }; }).filter(function (x) { return x.s > 10 && x.n && x.n !== 'Tidak diketahui'; }).sort(function (a, b) { return b.s - a.s; }).slice(0, n); }
  function topSongs(n) {
    return Object.keys(stt.pl || {}).map(function (id) { var v = stt.pl[id], o = v && typeof v === 'object' ? v : { s: +v || 0 }; return { id: id, t: o.t || id, a: o.a || '', s: +o.s || 0 }; }).filter(function (x) { return x.s > 10; }).sort(function (a, b) { return b.s - a.s; }).slice(0, n);
  }
  W.goProf93 = function () { rbP = 0; profR(); };
  function profR() {
    var x = W.x85, L = x ? x.lvl() : null, J = x ? x.J() : {}, tot = +stt.tot || 0, ar = topArtists(6), ts = topSongs(5), P0 = pf(), ph = photoOf();
    var T = (P0.top || []).map(rs).filter(Boolean), tit = x ? x.titles().filter(function (t) { return t[3]; }) : [];
    var av = ph ? '<div class="x93av" style="background-image:url(' + ph + ')"></div>' : '<div class="x93av">' + E((nm() || 'P').charAt(0).toUpperCase()) + '</div>';
    var pubs = pls.map(function (p, i) { return { p: p, i: i }; }).filter(function (o) { return PUB[o.p.n]; });
    sub(shd('Profil Musik') +
      '<div class="x93pf">' + av + '<b>' + E(nm()) + '</b><small>' + E(P0.bio || 'Pecinta musik di Loopify') + '</small>' +
      (L ? '<span class="x93lv">' + L.e + ' ' + E(L.n) + ' · Level ' + (L.i + 1) + (J.t ? ' · ' + E(J.t) : '') + '</span><div class="x85p"><i style="width:' + Math.round(L.p * 100) + '%"></i></div><small>' + L.x + ' XP' + (L.hi ? ' / ' + L.hi : '') + '</small>' : '') + '</div>' +
      '<div class="x93st"><div><b>' + (x ? E(x.fmtH(tot)) : Math.round(tot / 60) + ' mnt') + '</b><small>total dengar</small></div><div><b>' + Object.keys(stt.ar || {}).length + '</b><small>artis</small></div><div><b>' + (x ? x.streak() : 0) + '</b><small>hari beruntun</small></div><div><b>' + Object.keys(stt.pl || {}).length + '</b><small>lagu</small></div></div>' +
      '<div class="x93row"><button class="btn" onclick="x93share()">Bagikan profil</button>' + (typeof W.goEditPf36 === 'function' ? '<button class="btn g" onclick="goEditPf36()">Edit profil</button>' : '') + '</div>' +
      (T.length ? '<div class="sec"><h3>🎵 Lagu favoritku</h3></div>' + rows('x93pf', T) : '') +
      (ar.length ? '<div class="sec"><h3>Artis favorit</h3></div><div class="x93ar">' + ar.map(function (a) { return '<div><i style="background:hsl(' + hh(a.n) + ',65%,45%)">' + E(a.n.charAt(0).toUpperCase()) + '</i><b>' + E(a.n) + '</b><small>' + Math.max(1, Math.round(a.s / 60)) + ' mnt</small></div>'; }).join('') + '</div>' : '') +
      '<div class="sec"><h3>Playlist di profil</h3></div>' +
      (pls.length ? pls.map(function (p, i) { return '<div class="ft" onclick="x93pub(' + i + ')"><div>' + E(p.n) + '<br><small>' + p.tr.length + ' lagu · ' + (PUB[p.n] ? 'Tampil di profil dan kartu bagikan' : 'Disembunyikan') + '</small></div>' + sw(PUB[p.n]) + '</div>'; }).join('') : '<p class="x93n">Belum ada playlist. Buat dulu di Library.</p>') +
      (pubs.length ? '<div class="x93pls">' + pubs.map(function (o) { return '<button onclick="x93plp(' + o.i + ')"><i>▶</i><b>' + E(o.p.n) + '</b><small>' + o.p.tr.length + ' lagu</small></button>'; }).join('') + '</div>' : '') +
      '<div class="sec"><h3>Pencapaian (' + tit.length + ')</h3></div>' + (tit.length ? '<div class="x93bd">' + tit.map(function (t) { return '<span>' + t[0] + ' ' + E(t[1]) + '</span>'; }).join('') + '</div>' : '<p class="x93n">Belum ada gelar. Selesaikan misi di Music Journey.</p>') +
      '<div class="ft" onclick="goJourney85()"><span>🧭</span><div>Buka Music Journey<br><small>Level, misi harian, dan gelar</small></div></div>');
  }
  W.x93pub = function (i) { var p = pls[i]; if (!p) return; if (PUB[p.n]) delete PUB[p.n]; else PUB[p.n] = 1; ls.set('pub93', PUB); profR(); };
  W.x93plp = function (i) { var p = pls[i]; if (!p) return; var l = p.tr.map(rs).filter(Boolean); if (l.length) { play(l, 0); openP(); } };
  W.x93share = function () {
    var x = W.x85, L = x ? x.lvl() : null, J = x ? x.J() : {}, Wd = 1080, H = 1350, cv = D.createElement('canvas'); cv.width = Wd; cv.height = H;
    var c = cv.getContext('2d'); if (!c) { toast('Perangkat tidak mendukung pembuatan gambar'); return; }
    var col = getComputedStyle(D.documentElement).getPropertyValue('--p').trim() || '#6d5dfc', g = c.createLinearGradient(0, 0, Wd, H);
    g.addColorStop(0, col); g.addColorStop(.6, '#2a1a5e'); g.addColorStop(1, '#0b0d26'); c.fillStyle = g; c.fillRect(0, 0, Wd, H);
    var ar = topArtists(5), ts = topSongs(3), tot = +stt.tot || 0, ph = photoOf();
    function draw(img) {
      c.save(); c.beginPath(); c.arc(Wd / 2, 250, 120, 0, 6.283); c.closePath(); c.clip();
      if (img) c.drawImage(img, Wd / 2 - 120, 130, 240, 240); else { c.fillStyle = 'rgba(255,255,255,.22)'; c.fillRect(Wd / 2 - 120, 130, 240, 240); c.fillStyle = '#fff'; c.font = '800 120px sans-serif'; c.textAlign = 'center'; c.fillText((nm() || 'P').charAt(0).toUpperCase(), Wd / 2, 292); }
      c.restore(); c.textAlign = 'center'; c.fillStyle = '#fff'; c.font = '800 70px sans-serif'; c.fillText(String(nm()).slice(0, 22), Wd / 2, 450);
      c.font = '500 36px sans-serif'; c.fillStyle = 'rgba(255,255,255,.85)'; c.fillText(L ? L.e + ' ' + L.n + ' · Level ' + (L.i + 1) + (J.t ? ' · ' + J.t : '') : 'Profil Musik', Wd / 2, 510);
      var stats = [[x ? x.fmtH(tot) : Math.round(tot / 60) + ' mnt', 'total dengar'], [String(Object.keys(stt.ar || {}).length), 'artis'], [String(x ? x.streak() : 0), 'hari beruntun']];
      stats.forEach(function (s, i) { var cx = 180 + i * 360; c.fillStyle = '#fff'; c.font = '800 54px sans-serif'; c.fillText(s[0], cx, 640); c.font = '400 28px sans-serif'; c.fillStyle = 'rgba(255,255,255,.7)'; c.fillText(s[1], cx, 682); });
      c.textAlign = 'left'; var y = 790; c.fillStyle = '#fff'; c.font = '700 40px sans-serif'; c.fillText('Artis teratas', 90, y);
      ar.forEach(function (a, i) { c.font = '600 38px sans-serif'; c.fillStyle = 'rgba(255,255,255,.6)'; c.fillText(String(i + 1), 90, y + 66 + i * 62); c.fillStyle = '#fff'; c.fillText(a.n.slice(0, 30), 150, y + 66 + i * 62); });
      y = 1190; c.fillStyle = '#fff'; c.font = '700 34px sans-serif'; c.fillText('Lagu teratas', 90, y);
      ts.forEach(function (t, i) { c.font = '500 30px sans-serif'; c.fillStyle = 'rgba(255,255,255,.85)'; c.fillText((i + 1) + '. ' + t.t.slice(0, 40), 90, y + 44 + i * 40); });
      c.textAlign = 'center'; c.font = '700 34px sans-serif'; c.fillStyle = '#fff'; c.fillText('Loopify', Wd / 2, H - 28);
      showImg(cv, 'loopify-profil.png');
    }
    if (ph) { var im = new Image(); im.onload = function () { draw(im); }; im.onerror = function () { draw(null); }; im.src = ph; } else draw(null);
  };

  /* =====================================================================
     4. Ruang Dengar (Jam + antrean bersama + usulan + obrolan)
     ===================================================================== */
  function clean(t) { var o = { id: t.id, title: t.title, artist: t.artist, img: t.img }; if (t.yt) { o.yt = 1; o.vid = t.vid; } else o.url = t.url; return o; }
  W.x19Q = function () { try { return q.slice(qi + 1, qi + 11).filter(function (t) { return t && !t.loc && !t.radio && (t.yt ? t.vid : t.url); }).map(clean); } catch (e) { return undefined; } };
  var RM = { data: null, t: null, res: [], tab: 'q', seen: -1, bad: 0 };
  function jm() { return W.x19State ? W.x19State() : null; }
  function rapi(b) { return W.x19Api ? W.x19Api(b) : Promise.reject({ status: 401 }); }
  /* Ruang dianggap terlihat hanya bila panel #sp sedang terbuka DAN isinya halaman Ruang Dengar.
     Dulu poll() terus berjalan walau panel sudah ditutup (isi #x93room tetap ada di DOM), lalu memanggil
     roomR(true) yang memaksa panel terbuka lagi di atas menu lain. Itu penyebab "kembali terus ke Ruang Dengar". */
  function visible() { var sp = $1('#sp'); return !!(sp && sp.classList.contains('on') && sp.querySelector('#x93room')); }
  function stopPoll() { clearInterval(RM.t); RM.t = null; }
  function syncBar() { try { var v = visible(); D.documentElement.classList.toggle('x95in', v); if (!v) stopPoll(); } catch (e) {} }
  try { var spE = $1('#sp'); if (spE) new MutationObserver(syncBar).observe(spE, { attributes: true, attributeFilter: ['class'], childList: true }); } catch (e) {}
  W.goRoom93 = function () { rbP = isPlO(); RM.bad = 0; roomR(true); startPoll(); };
  function startPoll() { stopPoll(); RM.t = setInterval(poll, 3000); poll(); }
  function poll() {
    if (!visible()) { stopPoll(); return; }
    var J = jm(); if (!J) { RM.data = null; return; }
    rapi({ action: 'jam_get', code: J.code }).then(function (d) {
      if (!visible() || jm() !== J) return;
      RM.bad = 0; RM.data = d; roomR(false);
    }).catch(function (e) {
      if (!visible() || jm() !== J) return;
      if (e && (e.status === 404 || e.status === 401) && ++RM.bad >= 2) {
        stopPoll(); RM.data = null;
        try { if (W.x19End) W.x19End(); } catch (x) {}
        toast('Ruang sudah berakhir'); roomR(true);
      }
    });
  }
  function ini(n) { return E(String(n || '?').trim().charAt(0).toUpperCase() || '?'); }
  function hid(t) { return RM.tab === t ? '' : ' hidden'; }
  function roomR(full) {
    /* render ulang penuh hanya atas permintaan pengguna; render rutin tidak pernah membuka panel sendiri */
    if (!full && !visible()) return;
    var J = jm(), d = RM.data, auth = W.x19Auth && W.x19Auth();
    if (full) {
      var body;
      if (!auth) body = '<p class="x93n">Masuk dulu di tab Profil untuk memakai Ruang Dengar.</p>';
      else if (!J) {
        RM.seen = -1; RM.tab = 'q';
        body = '<div class="x93hero" id="x93room"><i>👥</i><b>Dengar bareng teman</b><small>Satu lagu, satu antrean, bisa ngobrol sambil dengar.</small></div>' +
          '<div class="x93row"><button class="btn" onclick="x93rStart()">🎧 Buat ruang</button><button class="btn g" onclick="x93rJoin()">Gabung dengan kode</button></div>' +
          '<div class="x95how"><div><b>1</b><span>Putar lagu online dulu (bukan file dari perangkat)</span></div><div><b>2</b><span>Buat ruang, lalu bagikan kode atau tautan ke temanmu</span></div><div><b>3</b><span>Host mengatur lagu dan antrean, tamu ikut dan bisa mengusulkan lagu</span></div></div><p class="x93n">Ruang berakhir saat host keluar.</p>';
      } else {
        body = '<div class="x95top" id="x93room"><button type="button" class="x95code" onclick="x93rCopy()"><small>Kode ruang · ketuk untuk salin</small><b>' + E(J.code) + '</b><em>' + (J.role === 'host' ? 'Kamu host' : 'Kamu tamu') + '</em></button>' +
          '<div class="x95acts"><button type="button" onclick="x93rShare()">🔗 Bagikan</button><button type="button" class="out" onclick="x93rLeave()">Keluar</button></div></div>' +
          '<div id="x93rm"></div>' +
          '<div class="x95tabs">' + [['q', 'Antrean'], ['s', 'Usulan'], ['c', 'Obrolan']].map(function (a) { return '<button type="button" data-t="' + a[0] + '" class="' + (RM.tab === a[0] ? 'on' : '') + '" onclick="x93rTab(\'' + a[0] + '\')">' + a[1] + '<i data-b="' + a[0] + '"></i></button>'; }).join('') + '</div>' +
          '<div class="x95pn" data-p="q"' + hid('q') + '><div id="x93rq"></div></div>' +
          '<div class="x95pn" data-p="s"' + hid('s') + '><div id="x93rs"></div>' +
          '<div class="x95find"><input class="in" id="x93rin" placeholder="Cari lagu untuk diusulkan" enterkeyhint="search" onkeydown="if(event.key===\'Enter\')x93rFind()"><button class="btn g" onclick="x93rFind()">Cari</button></div><div id="x93rr"></div></div>' +
          '<div class="x95pn x95chatp" data-p="c"' + hid('c') + '><div id="x93rc" class="x93chat"></div>' +
          '<div class="x95send"><input class="in" id="x93rt" maxlength="200" placeholder="Tulis pesan" enterkeyhint="send" onkeydown="if(event.key===\'Enter\')x93rSay()"><button class="btn" onclick="x93rSay()">Kirim</button></div></div>';
      }
      sub(shd('Ruang Dengar') + body); syncBar();
    }
    if (!J || !d || !$1('#x93rm')) return;
    var host = J.role === 'host';
    var set = function (id, h) { var e = $1(id); if (e && e.getAttribute('data-h') !== h) { e.innerHTML = h; e.setAttribute('data-h', h); } };
    set('#x93rm', '<div class="x95mem">' + (d.mem || []).map(function (n) { return '<span><u>' + ini(n) + '</u>' + E(n) + (n === d.host ? ' 👑' : '') + '</span>'; }).join('') + '</div>' +
      (d.track ? '<div class="x95np"><div class="x95eq"><s></s><s></s><s></s></div><div><small>Sedang diputar' + (host ? '' : ' · mengikuti host') + '</small><b>' + E(d.track.title) + '</b><span>' + E(d.track.artist) + '</span></div></div>' : '<p class="x93n">Belum ada lagu yang diputar.</p>'));
    set('#x93rq', (d.queue || []).length ? '<div class="x93nx">' + d.queue.map(function (t, i) { return '<div><em>' + (i + 1) + '</em><span>' + E(t.title) + '<small>' + E(t.artist) + '</small></span></div>'; }).join('') + '</div>' : '<p class="x93n">' + (host ? 'Antreanmu akan tampil di sini untuk semua anggota. Tambahkan lagu lewat tab Usulan.' : 'Belum ada antrean dari host.') + '</p>');
    set('#x93rs', (d.sq || []).length ? '<div class="x93nx">' + d.sq.map(function (x, i) { return '<div><em>＋</em><span>' + E(x.track.title) + '<small>diusulkan ' + E(x.by) + '</small></span>' + (host ? '<button class="x93mini" onclick="x93rAcc(' + i + ')">Masuk antrean</button><button class="x93mini" onclick="x93rRm(' + i + ')">✕</button>' : '') + '</div>'; }).join('') + '</div>' : '<p class="x93n">' + (host ? 'Belum ada usulan dari tamu. Kamu juga bisa mencari lagu di bawah.' : 'Belum ada usulan. Cari lagu di bawah untuk diusulkan ke host.') + '</p>');
    var ch = $1('#x93rc');
    if (ch) {
      var me = ''; try { me = (cfg && cfg.name) || ''; } catch (e) {}
      var h = (d.chat || []).map(function (m) { var mine = (d.isHost && m.h) || (me && m.n === me); return '<div class="x95m' + (mine ? ' me' : '') + (m.h ? ' h' : '') + '"><b>' + E(m.n) + (m.h ? ' 👑' : '') + '</b><span>' + E(m.t) + '</span></div>'; }).join('') || '<p class="x93n">Belum ada pesan. Sapa temanmu.</p>';
      if (ch.getAttribute('data-h') !== h) { var bot = ch.scrollHeight - ch.scrollTop - ch.clientHeight < 60; ch.innerHTML = h; ch.setAttribute('data-h', h); if (bot) ch.scrollTop = ch.scrollHeight; }
    }
    var nc = (d.chat || []).length; if (RM.seen < 0 || RM.tab === 'c') RM.seen = nc;
    var bd = function (k, n) { var e = $1('#sp .x95tabs i[data-b="' + k + '"]'); if (e) e.textContent = n > 0 ? String(n) : ''; };
    bd('q', (d.queue || []).length); bd('s', (d.sq || []).length); bd('c', RM.tab === 'c' ? 0 : nc - RM.seen);
  }
  W.x93rTab = function (t) {
    RM.tab = t;
    var s = $1('#sp'); if (!s) return;
    [].forEach.call(s.querySelectorAll('.x95tabs button'), function (b) { b.classList.toggle('on', b.getAttribute('data-t') === t); });
    [].forEach.call(s.querySelectorAll('.x95pn'), function (p) { p.hidden = p.getAttribute('data-p') !== t; });
    if (t === 'c') { var d = RM.data; RM.seen = d && d.chat ? d.chat.length : 0; var bd = s.querySelector('.x95tabs i[data-b="c"]'); if (bd) bd.textContent = ''; var ch = $1('#x93rc'); if (ch) ch.scrollTop = ch.scrollHeight; }
  };
  W.x93rCopy = function () { var J = jm(); if (!J) return; try { navigator.clipboard.writeText(J.code).then(function () { toast('Kode disalin'); }, function () { toast('Kode: ' + J.code); }); } catch (e) { toast('Kode: ' + J.code); } };
  W.x93rShare = function () { if (W.x19Share) W.x19Share(); };
  W.x93rLeave = async function () {
    var J = jm(); if (!J) return;
    var k = await uiPick(J.role === 'host' ? 'Keluar? Ruang berakhir untuk semua anggota.' : 'Keluar dari ruang ini?', ['Keluar', 'Batal']);
    if (k !== 0) return;
    stopPoll(); RM.data = null; if (W.x19End) W.x19End(); if (visible()) roomR(true);
  };
  W.x93rStart = function () {
    if (!cur || cur.loc) { uiPick('Putar lagu online dulu (bukan file dari perangkat), lalu buat ruang.', ['OK']); return; }
    if (!W.x19Start) return;
    W.x19Start().then(function (ok) { if (ok && visible()) { RM.data = null; RM.bad = 0; roomR(true); startPoll(); } });
  };
  W.x93rJoin = async function () {
    var c = ((await uiPrompt('Masukkan kode ruang 6 huruf.', '', { title: 'Gabung Ruang', max: 6 })) || '').trim().toUpperCase();
    if (c && W.x19Join) Promise.resolve(W.x19Join(c)).then(function (ok) { if (ok && visible()) { RM.data = null; RM.bad = 0; roomR(true); startPoll(); } });
  };
  W.x93rSay = function () {
    var i = $1('#x93rt'), J = jm(); if (!i || !J) return; var t = i.value.trim(); if (!t) return; i.value = '';
    rapi({ action: 'jam_say', code: J.code, text: t }).then(function () { RM.seen = -1; return poll(); }).catch(function (e) { i.value = t; toast(e && e.msg ? e.msg : 'Pesan gagal terkirim'); });
  };
  W.x93rFind = function () {
    var i = $1('#x93rin'); if (!i || !i.value.trim()) return; var el = $1('#x93rr'); if (el) el.innerHTML = '<p class="x93n">Mencari…</p>';
    ytSearch(i.value.trim()).then(async function (r) {
      await Promise.all((r || []).slice(0, 6).map(function (t) { return t.url ? 0 : resolveRec(t); }));
      RM.res = (r || []).filter(function (t) { return t && !t.loc && (t.yt ? t.vid : t.url); }).slice(0, 6);
      if (el) el.innerHTML = RM.res.length ? '<div class="x93nx">' + RM.res.map(function (t, k) { return '<div><em>🎵</em><span>' + E(t.title) + '<small>' + E(t.artist) + '</small></span><button class="x93mini" onclick="x93rAdd(' + k + ')">' + (jm() && jm().role === 'host' ? 'Antrean' : 'Usulkan') + '</button></div>'; }).join('') + '</div>' : '<p class="x93n">Tidak ketemu.</p>';
    }).catch(function () { if (el) el.innerHTML = '<p class="x93n">Pencarian gagal.</p>'; });
  };
  W.x93rAdd = function (k) {
    var t = RM.res[k], J = jm(); if (!t || !J) return;
    if (J.role === 'host') { q.splice(qi + 1, 0, t); toast('Masuk antrean'); setTimeout(function () { try { W.x19Api({ action: 'jam_put', code: J.code, track: clean(cur), pos: cur && !cur.yt ? act.currentTime : 0, playing: cur && cur.yt ? true : !act.paused, queue: W.x19Q() }).then(poll); } catch (e) {} }, 100); return; }
    rapi({ action: 'jam_add', code: J.code, track: clean(t) }).then(function () { toast('Usulan terkirim ke host'); poll(); }).catch(function (e) { toast(e && e.msg ? e.msg : 'Gagal mengusulkan'); });
  };
  W.x93rAcc = function (i) {
    var J = jm(), d = RM.data, x = d && d.sq && d.sq[i]; if (!x || !J) return;
    var t = W.x19Local ? W.x19Local(x.track) : x.track; q.splice(qi + 1, 0, t);
    rapi({ action: 'jam_sq_rm', code: J.code, id: String(x.track.id) }).then(function () { return rapi({ action: 'jam_put', code: J.code, track: clean(cur), pos: cur && !cur.yt ? act.currentTime : 0, playing: cur && cur.yt ? true : !act.paused, queue: W.x19Q() }); }).then(poll).catch(function () {});
  };
  W.x93rRm = function (i) { var J = jm(), d = RM.data, x = d && d.sq && d.sq[i]; if (!x || !J) return; rapi({ action: 'jam_sq_rm', code: J.code, id: String(x.track.id) }).then(poll).catch(function () {}); };
  D.addEventListener('click', function (e) { var b = e.target && e.target.closest && e.target.closest('#x19b'); if (b && !(e.target.closest && e.target.closest('button'))) W.goRoom93(); });

  /* =====================================================================
     5. Pintu masuk: Pengaturan, Beranda, Profil
     ===================================================================== */
  var HUB = [['🤖', 'Loopify AI DJ', 'Minta musik dengan kalimat atau suara', 'goDJ93()'], ['💎', 'Hi-Fi Audio', 'Kualitas streaming, bitrate, format', 'goHifi93()'], ['🎚', 'DJ Mode Pro', 'Crossfade, balance, beat matching', 'goDjPro93()'],
    ['🎨', 'Personalisasi Pro', 'Tema, animasi, visualizer, latar foto', 'goPers93()'], ['🎧', 'Profil Musik', 'Level, artis favorit, playlist', 'goProf93()'], ['👥', 'Ruang Dengar', 'Dengar bareng, antrean, obrolan', 'goRoom93()']];
  var _setR = setR;
  setR = function () {
    _setR.apply(this, arguments);
    try {
      var sp = $1('#sp'); if (!sp || sp.querySelector('[data-x93]')) return;
      var d = D.createElement('div'); d.setAttribute('data-x93', '1');
      d.innerHTML = '<div class="sec"><h3>Premium Studio</h3></div>' + HUB.map(function (h) { return '<div class="ft" onclick="' + h[3] + '"><span>' + h[0] + '</span><div>' + E(h[1]) + '<br><small>' + E(h[2]) + '</small></div></div>'; }).join('');
      var kids = sp.children, tgt = null, i; for (i = 0; i < kids.length; i++) if (kids[i].classList && kids[i].classList.contains('sec') && /Lainnya/.test(kids[i].textContent)) { tgt = kids[i]; break; }
      if (tgt) tgt.parentNode.insertBefore(d, tgt); else sp.appendChild(d);
    } catch (e) {}
  };
  function inject() {
    try {
      var v = $1('#v'); if (!v) return;
      if (v.querySelector('.hero') && !v.querySelector('[data-x93="h"]')) {
        var d = D.createElement('div'); d.setAttribute('data-x93', 'h');
        d.innerHTML = '<div class="x93h">' + HUB.slice(0, 4).map(function (h) { return '<button onclick="' + h[3] + '"><i>' + h[0] + '</i><b>' + E(h[1]) + '</b><small>' + E(h[2]) + '</small></button>'; }).join('') + '</div>';
        var j = v.querySelector('[data-x85="j"]'); if (j) j.after(d); else { var sec = v.querySelector('.sec'); if (sec) sec.parentNode.insertBefore(d, sec); else v.appendChild(d); }
      }
      var h1 = v.querySelector('h1');
      if (h1 && h1.textContent.trim() === 'Profil' && !v.querySelector('[data-x93="p"]')) {
        var pc = v.querySelector('.pcard'); if (pc) {
          var e = D.createElement('div'); e.setAttribute('data-x93', 'p');
          e.innerHTML = '<div class="ft" onclick="goProf93()"><span>🎧</span><div>Profil Musik<br><small>Level, artis favorit, playlist, kartu bagikan</small></div></div><div class="ft" onclick="goRoom93()"><span>👥</span><div>Ruang Dengar<br><small>Dengar bareng, antrean, obrolan</small></div></div>';
          var a = v.querySelector('[data-x36]') || pc; a.after(e);
        }
      }
    } catch (e2) { console.error('[loopify] x93', e2); }
  }
  var it; try { new MutationObserver(function () { clearTimeout(it); it = setTimeout(inject, 140); }).observe(D.body, { childList: true, subtree: true }); } catch (e) {}
  inject();
})();
