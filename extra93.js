/* Loopify v6.4 Premium Studio, bagian 1 (pasangan extra93.css; bagian 2 ada di extra94.js).
   - Hi-Fi Audio: kualitas Otomatis/Normal/High/Ultra (berlaku untuk lagu JioSaavn lewat parameter br), indikator di pemutar,
     info bitrate/format, otomatis menurut jaringan.
   - Statistik per hari (pd93) supaya Loopify Wrapped punya periode Minggu ini / Bulan ini / Bulan lalu / Tahun ini,
     ditambah slide Jam favorit, Hari favorit, dan perkiraan Genre.
   - DJ Mode Pro: crossfade 0-12 dtk, tanpa jeda, Bass/Treble/Balance, preset, beat matching (BPM dari file perangkat).
   Dimuat setelah extra92.js. */
(function () {
  'use strict';
  var W = window, D = document;
  var E = function (s) { return esc(s); };
  function $1(s, r) { return (r || D).querySelector(s); }
  function pad(n) { return String(n).padStart(2, '0'); }
  function dk(d) { d = d || new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }

  /* ---------- pengaturan bersama (dipakai juga oleh extra94.js) ---------- */
  var P = ls.get('p93', null) || {};
  P.q = P.q || 'auto'; P.sd = !!P.sd; P.bal = +P.bal || 0; P.bm = !!P.bm;
  function sv() { ls.set('p93', P); }
  W.x93 = { P: P, sv: sv };

  /* ---------- Hi-Fi Audio ---------- */
  var BR = { normal: 96, high: 160, ultra: 320 };
  var QL = { auto: 'Otomatis', normal: 'Normal', high: 'High', ultra: 'Ultra' };
  function net() {
    var c = navigator.connection || navigator.mozConnection || navigator.webkitConnection || {};
    return { t: c.effectiveType || '', d: +c.downlink || 0, s: !!c.saveData, ty: c.type || '' };
  }
  function autoQ() {
    var n = net();
    if (n.s || /^(slow-2g|2g)$/.test(n.t)) return 'normal';
    if (n.t === '3g' || (n.d && n.d < 1.5)) return 'normal';
    if (n.t === '4g' && n.d && n.d < 6) return 'high';
    return 'ultra';
  }
  function effQ() {
    if (P.sd && net().ty === 'cellular') return 'normal';
    return P.q === 'auto' ? autoQ() : (BR[P.q] ? P.q : 'ultra');
  }
  var rf = typeof W.fetch === 'function' ? W.fetch : null;
  if (rf) {
    W.fetch = function (u, o) {
      try { if (typeof u === 'string' && u.indexOf('/api/jiosaavn?action=stream') === 0 && u.indexOf('&br=') < 0) u += '&br=' + BR[effQ()]; } catch (e) {}
      return rf.call(W, u, o);
    };
  }
  function brOfUrl(u) { var m = /[_\/-](\d{2,3})(?:kbps)?\.(?:mp4|mp3|m4a|aac)(?:\?|$)/i.exec(String(u || '')); return m ? +m[1] : 0; }
  var MIME = [[/flac/i, 'FLAC', 1], [/wav|wave/i, 'WAV', 1], [/mpeg|mp3/i, 'MP3', 0], [/mp4|m4a|aac/i, 'AAC', 0], [/ogg|opus|vorbis/i, 'OGG', 0], [/webm/i, 'WebM', 0]];
  function fmtOf(s) { for (var i = 0; i < MIME.length; i++) if (MIME[i][0].test(s || '')) return { f: MIME[i][1], l: !!MIME[i][2] }; return { f: '', l: false }; }
  function info(t) {
    t = t || cur; if (!t) return null;
    var o = { src: '', br: 0, f: '', lossless: false, note: '' };
    if (t.loc || t.blob) {
      o.src = 'File perangkat';
      var m = fmtOf((t.blob && t.blob.type) || (t.name || t.title || '').replace(/^.*\./, ''));
      o.f = m.f; o.lossless = m.l;
      var dur = act && isFinite(act.duration) ? act.duration : 0;
      if (t.blob && t.blob.size && dur > 5) o.br = Math.round(t.blob.size * 8 / dur / 1000);
      o.note = 'Diputar apa adanya dari file; equalizer dan balance aktif.';
    } else if (t.yt) {
      o.src = 'YouTube'; o.f = 'AAC/Opus'; o.note = 'Kualitas diatur otomatis oleh YouTube (sekitar 128 kbps untuk audio).';
    } else if (t.jio || /saavncdn|jiosaavn/i.test(t.url || '')) {
      o.src = 'JioSaavn'; o.f = 'AAC'; o.br = brOfUrl(t.url); o.note = 'Sesuai pilihan kualitas streaming kamu.';
    } else {
      o.src = t.radio ? 'Radio' : 'Streaming';
      var e = /\.(mp3|aac|m4a|ogg|opus|flac)(?:\?|$)/i.exec(t.url || ''); if (e) o.f = fmtOf(e[1]).f || e[1].toUpperCase();
      o.br = brOfUrl(t.url);
    }
    o.tier = o.lossless || o.br >= 256 ? 'ULTRA' : o.br >= 128 ? 'HIGH' : o.br > 0 ? 'NORMAL' : '';
    return o;
  }
  function pill(o) {
    if (!o) return '';
    var a = o.lossless ? 'LOSSLESS' : (o.tier || (o.src === 'YouTube' ? 'AUTO' : 'AUDIO'));
    var b = o.lossless ? (o.f || '') : (o.br ? o.br + ' kbps' : '');
    return '<button class="x93q ' + (o.lossless || o.tier === 'ULTRA' ? 'hi' : '') + '" onclick="goHifi93()" aria-label="Kualitas audio"><b>' + E(a) + '</b>' + (b ? ' ' + E(b) : '') + (o.f && !o.lossless ? ' · ' + E(o.f) : '') + '</button>';
  }
  function pills() {
    var h = pill(info());
    var dj = W.x93dj && W.x93dj.on ? '<button class="x93q dj" onclick="goDJ93()"><b>DJ</b> ' + E(W.x93dj.label || 'aktif') + '</button>' : '<button class="x93q dj" onclick="goDJ93()"><b>🤖</b> AI DJ</button>';
    var bp = P.bm && W.x93bpm && W.x93bpm() ? '<button class="x93q" onclick="goDjPro93()"><b>' + W.x93bpm() + '</b> BPM</button>' : '';
    return '<div class="x93pills" id="x93pills">' + h + dj + bp + '</div>';
  }
  function refreshPills() { var p = $1('#x93pills'); if (p) p.outerHTML = pills(); }
  var _rp = rp;
  rp = function () {
    _rp.apply(this, arguments);
    try { var pa = $1('#pl .pa'); if (pa && !$1('#x93pills')) pa.insertAdjacentHTML('afterend', pills()); } catch (e) {}
  };
  [A, B].forEach(function (a) { a.addEventListener('loadedmetadata', function () { setTimeout(refreshPills, 60); }); });
  W.x93refreshPills = refreshPills;

  W.goHifi93 = function () { rbP = isPlO(); hifiR(); };
  function isPlO() { try { return $1('#pl').classList.contains('on') ? 1 : 0; } catch (e) { return 0; } }
  function hifiR() {
    var o = info(), n = net(), e = effQ();
    var QD = { auto: 'Menyesuaikan jaringan', normal: '96 kbps · hemat data', high: '160 kbps · seimbang', ultra: '320 kbps · terbaik' };
    sub(shd('Hi-Fi Audio') +
      '<div class="x93hero"><i>💎</i><b>Kualitas streaming</b><small>Sekarang: ' + E(QL[e]) + ' (' + BR[e] + ' kbps)' + (P.q === 'auto' ? ' · otomatis' : '') + '</small></div>' +
      '<div class="x93opts">' + ['auto', 'normal', 'high', 'ultra'].map(function (k) {
        return '<button class="' + (P.q === k ? 'on' : '') + '" onclick="x93q(\'' + k + '\')"><b>' + QL[k] + '</b><small>' + QD[k] + '</small></button>';
      }).join('') + '</div>' +
      '<div class="ft" onclick="x93sd()"><div>Hemat data di jaringan seluler<br><small>Paksa Normal saat memakai data seluler</small></div><i class="sw ' + (P.sd ? 'on' : '') + '"></i></div>' +
      '<div class="sec"><h3>Sedang diputar</h3></div>' +
      (o ? '<div class="x93card"><div><small>Sumber</small><b>' + E(o.src) + '</b></div><div><small>Bitrate</small><b>' + (o.br ? o.br + ' kbps' : 'Otomatis') + '</b></div><div><small>Format</small><b>' + E(o.f || '-') + (o.lossless ? ' · lossless' : '') + '</b></div></div><p class="x93n">' + E(o.note) + '</p>' : '<p class="x93n">Putar lagu dulu untuk melihat kualitasnya.</p>') +
      '<div class="sec"><h3>Jaringan</h3></div>' +
      '<div class="x93card"><div><small>Jenis</small><b>' + E(n.t ? n.t.toUpperCase() : 'Tidak diketahui') + '</b></div><div><small>Kecepatan</small><b>' + (n.d ? n.d + ' Mbps' : '-') + '</b></div><div><small>Hemat data</small><b>' + (n.s ? 'Aktif' : 'Mati') + '</b></div></div>' +
      '<p class="x93n">Pilihan kualitas berlaku untuk lagu JioSaavn dan dipakai mulai lagu berikutnya. Lagu YouTube diatur oleh YouTube, sedangkan file dari perangkat diputar apa adanya.</p>');
  }
  W.x93q = function (k) { P.q = k; sv(); hifiR(); refreshPills(); };
  W.x93sd = function () { P.sd = !P.sd; sv(); hifiR(); };
  try { var nc = navigator.connection; if (nc && nc.addEventListener) nc.addEventListener('change', function () { if ($1('#sp.on .x93hero')) hifiR(); }); } catch (e) {}

  /* ---------- statistik per hari (periode Wrapped) ---------- */
  var PD = ls.get('pd93', null) || {}, pdT = 0;
  var GN = [['Dangdut/Koplo', /dangdut|koplo|ndx|denny caknan|happy asmara|rhoma|via vallen|nella kharisma/i], ['K-Pop', /blackpink|bts\b|newjeans|twice|stray kids|aespa|seventeen|kpop|k-pop|ive\b|itzy/i],
    ['Religi', /sholawat|nasyid|islami|qasidah|ngaji|religi|gamma1|hijrah/i], ['Jawa/Campursari', /didi kempot|campursari|guyon waton|jawa|ngamen|sobat ambyar|woro widowati/i],
    ['Lo-fi/Chill', /lo-?fi|chill|relax|study|santai|ambient/i], ['Akustik', /akustik|acoustic|unplugged|stripped/i], ['Hip-hop/Rap', /hip.?hop|\brap\b|trap|drill|young lex|rich brian/i],
    ['EDM/Remix', /\bedm\b|remix|\bdj\b|house|techno|dance|nightcore/i], ['Rock/Metal', /rock|metal|punk|grunge|\bpadi\b|dewa 19|slank|noah|ungu\b/i], ['Jazz', /jazz|blues|bossa|soul/i], ['Pop', /pop|tulus|raisa|isyana|hindia|juicy luicy|mahalini|nadin amizah|sheila/i]];
  function genreOf(t) { var s = (t.title || '') + ' ' + (t.artist || ''); for (var i = 0; i < GN.length; i++) if (GN[i][1].test(s)) return GN[i][0]; return ''; }
  function prune() {
    var lim = dk(new Date(Date.now() - 400 * 864e5)); Object.keys(PD).forEach(function (k) { if (k < lim) delete PD[k]; });
  }
  function flush(force) { if (force || Date.now() - pdT > 20000) { pdT = Date.now(); prune(); ls.set('pd93', PD); } }
  var _st = stat;
  stat = function (a) {
    var b = +stt.tot || 0; _st(a);
    try {
      var d = (+stt.tot || 0) - b;
      if (d > 0 && d < 5 && cur) {
        var k = dk(), x = PD[k] || (PD[k] = { t: 0, pl: {}, ar: {}, h: {}, g: {} });
        x.t += d;
        var e = x.pl[cur.id] || (x.pl[cur.id] = { s: 0, t: String(cur.title || '').slice(0, 80), a: String(cur.artist || '').slice(0, 60), n: 0 });
        e.s += d; if (cur._cn && !cur._pd) { cur._pd = 1; e.n++; }
        var an2 = cur.artist || 'Tidak diketahui'; x.ar[an2] = (x.ar[an2] || 0) + d;
        var h = new Date().getHours(); x.h[h] = (x.h[h] || 0) + d;
        var g = genreOf(cur); if (g) x.g[g] = (x.g[g] || 0) + d;
        var ks = Object.keys(x.pl); if (ks.length > 40) { ks.sort(function (p, q2) { return x.pl[p].s - x.pl[q2].s; }); delete x.pl[ks[0]]; }
        flush();
      }
    } catch (e) {}
  };
  var _pl0 = play;
  play = function (l, i) { try { if (l && l[i]) l[i]._pd = 0; } catch (e) {} return _pl0.apply(this, arguments); };
  addEventListener('pagehide', function () { flush(true); });

  function days(p) {
    var n = new Date(), out = [], i, d;
    if (p === 'w0') { for (i = 0; i < 7; i++) out.push(dk(new Date(n.getTime() - i * 864e5))); }
    else if (p === 'm0' || p === 'm1') { var m = n.getMonth() - (p === 'm1' ? 1 : 0), y = n.getFullYear(); if (m < 0) { m += 12; y--; } var dim = new Date(y, m + 1, 0).getDate(); for (d = 1; d <= dim; d++) out.push(y + '-' + pad(m + 1) + '-' + pad(d)); }
    else if (p === 'y0') { var yy = n.getFullYear(); Object.keys(PD).forEach(function (k) { if (k.indexOf(yy + '-') === 0) out.push(k); }); }
    else Object.keys(PD).forEach(function (k) { out.push(k); });
    return out;
  }
  function agg(p) {
    var r = { tot: 0, pl: {}, ar: {}, h: {}, g: {}, wd: {} };
    days(p).forEach(function (k) {
      var x = PD[k]; if (!x) return; r.tot += x.t;
      Object.keys(x.pl).forEach(function (id) { var e = x.pl[id], o = r.pl[id] || (r.pl[id] = { s: 0, t: e.t, a: e.a, n: 0 }); o.s += e.s; o.n += e.n; });
      Object.keys(x.ar).forEach(function (a) { r.ar[a] = (r.ar[a] || 0) + x.ar[a]; });
      Object.keys(x.h).forEach(function (h) { r.h[h] = (r.h[h] || 0) + x.h[h]; });
      Object.keys(x.g).forEach(function (g) { r.g[g] = (r.g[g] || 0) + x.g[g]; });
      var w = new Date(k + 'T12:00:00').getDay(); r.wd[w] = (r.wd[w] || 0) + x.t;
    });
    return r;
  }
  W.wrSrc = function (p) { return !p || p === 'all' ? null : agg(p); };
  W.wrLabel = function (p) { return ({ all: 'sepanjang waktu', w0: '7 hari terakhir', m0: 'bulan ini', m1: 'bulan lalu', y0: 'tahun ' + new Date().getFullYear() })[p] || 'sepanjang waktu'; };
  function top(o) { var k = Object.keys(o).sort(function (a, b) { return o[b] - o[a]; }); return k.length ? k[0] : null; }
  var HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  function extraStats() {
    var p = W.wrPeriod || 'all', a = agg(p), h = top(a.h), w = top(a.wd), g = top(a.g);
    return { a: a, h: h == null ? null : +h, w: w == null ? null : +w, g: g, ok: a.tot > 120 };
  }
  W.wrExtra = function (d, s) {
    var x = extraStats(); if (!x.ok) return;
    var i, mx = 1; for (i = 0; i < 24; i++) mx = Math.max(mx, x.a.h[i] || 0);
    var bars = ''; for (i = 0; i < 24; i++) bars += '<i style="height:' + Math.max(4, Math.round((x.a.h[i] || 0) / mx * 100)) + '%"' + (i === x.h ? ' class="t"' : '') + '></i>';
    var tag = x.h < 4 ? 'Night Owl' : x.h < 11 ? 'Penyambut Pagi' : x.h < 15 ? 'Teman Siang' : x.h < 19 ? 'Penghibur Sore' : 'Jiwa Malam';
    s.push('<p>Jam mendengarkan favoritmu</p><h2>' + pad(x.h) + '.00</h2><p>' + tag + '</p><div class="x93hb">' + bars + '</div><div class="x93hl"><span>00</span><span>06</span><span>12</span><span>18</span><span>23</span></div>');
    if (x.w != null) s.push('<p>Hari paling musikal</p><h2>' + HARI[x.w] + '</h2><p>' + Math.round((x.a.wd[x.w] || 0) / 60) + ' menit di hari ini</p>');
    if (x.g) {
      var gs = Object.keys(x.a.g).sort(function (p2, q2) { return x.a.g[q2] - x.a.g[p2]; }).slice(0, 4);
      s.push('<p>Genre paling sering (perkiraan dari judul &amp; artis)</p><h2>' + E(x.g) + '</h2><div class="wr-l">' + gs.map(function (n, k) { return '<div><em>' + (k + 1) + '</em><span>' + E(n) + '<small>' + Math.max(1, Math.round(x.a.g[n] / 60)) + ' menit</small></span></div>'; }).join('') + '</div>');
    }
  };
  W.wrPosterX = function (c, w, h) {
    var x = extraStats(); if (!x.ok) return;
    var t = 'Jam favorit ' + pad(x.h) + '.00' + (x.w != null ? ' · ' + HARI[x.w] : '') + (x.g ? ' · ' + x.g : '');
    c.save(); c.textAlign = 'left'; c.font = '500 36px sans-serif'; c.fillStyle = 'rgba(255,255,255,.85)'; c.fillText(t, 80, h - 150); c.restore();
  };
  W.x93agg = agg;
  W.x93genre = genreOf;

  /* ---------- DJ Mode Pro ---------- */
  var pn = null;
  function applyBal() { if (pn) try { pn.pan.value = Math.max(-1, Math.min(1, (+P.bal || 0))); } catch (e) {} }
  var _gr = graph;
  graph = function () {
    var was = !!ac; _gr.apply(this, arguments);
    try {
      if (!was && ac && !pn && ac.createStereoPanner && W._cm) { W._cm.disconnect(); pn = ac.createStereoPanner(); W._cm.connect(pn); pn.connect(ac.destination); applyBal(); }
    } catch (e) {}
  };

  var BP = ls.get('bpm93', null) || {}, det = { ons: [], lt: 0, avg: 0 }, liveBpm = 0, buf = null, lastId = null, prevBpm = 0, pend = 0, bpT = 0;
  function bpmOf(id) { return +BP[id] || 0; }
  W.x93bpm = function () { return cur ? (bpmOf(cur.id) || liveBpm || 0) : 0; };
  function fold(b) { while (b < 70) b *= 2; while (b > 170) b /= 2; return b; }
  function calc() {
    var h = {}, i, n = det.ons.length; if (n < 8) return 0;
    det.ons.forEach(function (ms) { var b = Math.round(fold(60000 / ms)); for (var d = -1; d <= 1; d++) h[b + d] = (h[b + d] || 0) + (d ? .5 : 1); });
    var best = 0, bc = 0; Object.keys(h).forEach(function (k) { if (h[k] > bc) { bc = h[k]; best = +k; } });
    if (bc < 6) return 0;
    var s = 0, c = 0; det.ons.forEach(function (ms) { var b = fold(60000 / ms); if (Math.abs(b - best) <= 3) { s += b; c++; } });
    return c >= 6 ? Math.round(s / c) : 0;
  }
  function detTick() {
    var on = an && ac && ac.state === 'running' && cur && act && !act.paused && (cur.loc || cur.blob) && (P.bm || $1('#x93bp'));
    if (on) {
      try {
        if (!buf || buf.length !== an.frequencyBinCount) buf = new Uint8Array(an.frequencyBinCount);
        an.getByteFrequencyData(buf);
        var e = (buf[0] + buf[1] + buf[2]) / 3, now = performance.now();
        det.avg = det.avg * .93 + e * .07;
        if (e > det.avg * 1.3 && e > 110 && now - det.lt > 300) {
          if (det.lt && now - det.lt < 1100) { det.ons.push(now - det.lt); if (det.ons.length > 48) det.ons.shift(); var b = calc(); if (b) { liveBpm = b; if (det.ons.length >= 24 && cur) { BP[cur.id] = b; bpT++; if (bpT % 6 === 0) ls.set('bpm93', BP); } } }
          det.lt = now;
        }
      } catch (x) {}
      requestAnimationFrame(detTick);
    } else setTimeout(detTick, 700);
  }
  detTick();
  function ramp(from, to, sec) {
    var t0 = Date.now(), a = act;
    try { a.playbackRate = from; } catch (e) {}
    var iv = setInterval(function () {
      var p = (Date.now() - t0) / (sec * 1000);
      if (p >= 1 || a !== act) { clearInterval(iv); try { a.playbackRate = to; } catch (e) {} return; }
      try { a.playbackRate = from + (to - from) * p; } catch (e) {}
    }, 200);
  }
  function tryMatch() {
    if (!pend || !cur) return;
    var b = bpmOf(cur.id) || liveBpm; if (!b) return;
    var r = pend / b; pend = 0;
    if (r >= .92 && r <= 1.08 && Math.abs(r - 1) > .004) ramp((rate || 1) * r, rate || 1, Math.max(+cfg.cf || 0, 8));
  }
  setInterval(function () {
    try {
      if (!cur) return;
      if (cur.id !== lastId) {
        prevBpm = lastId != null ? (bpmOf(lastId) || liveBpm || 0) : 0;
        lastId = cur.id; det.ons = []; det.lt = 0; liveBpm = 0;
        pend = P.bm && prevBpm ? prevBpm : 0;
        if ($1('#x93bp')) djR();
      }
      if (pend) tryMatch();
      var e = $1('#x93bpv'); if (e) e.textContent = W.x93bpm() || '–';
    } catch (e2) {}
  }, 1000);

  var taps = [];
  W.x93tap = function () {
    var n = Date.now(); if (taps.length && n - taps[taps.length - 1] > 2200) taps = [];
    taps.push(n); if (taps.length > 8) taps.shift();
    if (taps.length >= 3 && cur) {
      var s = 0; for (var i = 1; i < taps.length; i++) s += taps[i] - taps[i - 1];
      var b = Math.round(fold(60000 / (s / (taps.length - 1)))); BP[cur.id] = b; ls.set('bpm93', BP);
      var e = $1('#x93bpv'); if (e) e.textContent = b;
    }
  };
  W.x93bpReset = function () { if (cur) { delete BP[cur.id]; ls.set('bpm93', BP); } liveBpm = 0; det.ons = []; djR(); };

  W.goDjPro93 = function () { rbP = isPlO(); djR(); };
  function eqPresets() { return Object.keys(EP).concat(Object.keys(eqp || {})); }
  function djR() {
    var cf = +cfg.cf || 0, ng = !!cfg.gl, b = Math.round((+P.bal || 0) * 100), bp = W.x93bpm();
    var lb = function (v) { return v ? v + ' dtk' : 'Mati'; };
    sub(shd('DJ Mode Pro') +
      '<div class="x93hero"><i>🎚</i><b>DJ Mode Pro</b><small>Transisi, suara, dan tempo seperti DJ</small></div>' +
      '<button class="btn" style="margin:0 0 6px" onclick="x93dj1()">⚡ Aktifkan paket DJ (crossfade 6 dtk + beat matching)</button>' +
      '<div class="sec"><h3>Transisi</h3></div>' +
      '<div class="x93sl"><div><span>Crossfade</span><b id="x93cfv">' + lb(cf) + '</b></div><input type="range" class="x93rg" min="0" max="12" step="1" value="' + cf + '" oninput="x93cf(this.value)"></div>' +
      '<div class="ft" onclick="x93gl()"><div>Tanpa jeda (gapless)<br><small>' + (cf > 0 ? 'Tidak aktif selama Crossfade menyala' : 'Lagu berikutnya mulai sedikit lebih awal') + '</small></div><i class="sw ' + (ng ? 'on' : '') + '"></i></div>' +
      '<div class="sec"><h3>Suara</h3></div>' +
      '<div class="x93sl"><div><span>Bass</span><b id="x93bsv">' + db2(eq.bass) + '</b></div><input type="range" class="x93rg" min="-12" max="12" step="1" value="' + eq.bass + '" oninput="x93eq(\'bass\',this.value)"></div>' +
      '<div class="x93sl"><div><span>Treble</span><b id="x93trv">' + db2(eq.treb) + '</b></div><input type="range" class="x93rg" min="-12" max="12" step="1" value="' + eq.treb + '" oninput="x93eq(\'treb\',this.value)"></div>' +
      '<div class="x93sl"><div><span>Balance</span><b id="x93blv">' + (b === 0 ? 'Tengah' : b < 0 ? 'Kiri ' + (-b) + '%' : 'Kanan ' + b + '%') + '</b></div><input type="range" class="x93rg" min="-100" max="100" step="5" value="' + b + '" oninput="x93bal(this.value)"></div>' +
      '<div class="sec"><h3>Preset equalizer</h3></div><div class="chips">' + eqPresets().map(function (n, i) { return '<span class="chip ' + (eq.pre === n ? 'a' : '') + '" onclick="x93pre(' + i + ')">' + E(n) + '</span>'; }).join('') + '</div>' +
      '<div class="x93row"><button class="btn g" onclick="eqSave()">Simpan preset sendiri</button><button class="btn g" onclick="goEq()">Equalizer lengkap</button></div>' +
      '<p class="x93n">Bass, Treble, preset, dan Balance berlaku untuk lagu dari perangkat. Lagu online diputar langsung oleh browser sehingga tidak bisa diproses.</p>' +
      '<div class="sec"><h3>Beat matching</h3></div>' +
      '<div class="ft" onclick="x93bm()"><div>Cocokkan tempo antar lagu<br><small>Saat pindah lagu, kecepatan lagu baru disesuaikan pelan-pelan agar BPM-nya sama (maks. 8%)</small></div><i class="sw ' + (P.bm ? 'on' : '') + '"></i></div>' +
      '<div class="x93bp" id="x93bp"><div><small>BPM lagu ini</small><b id="x93bpv">' + (bp || '–') + '</b></div><button class="btn g" onclick="x93tap()">Tap tempo</button><button class="btn g" onclick="x93bpReset()">Reset</button></div>' +
      '<p class="x93n">BPM terdeteksi otomatis dari lagu file perangkat yang ketukannya jelas. Untuk lagu lain, ketuk tombol Tap tempo mengikuti ketukan (minimal 3 kali). Beat matching bekerja bila BPM kedua lagu sudah diketahui.</p>');
  }
  function db2(v) { v = +v || 0; return (v > 0 ? '+' : '') + v + ' dB'; }
  W.x93cf = function (v) { cfg.cf = +v; ls.set('cfg', cfg); var e = $1('#x93cfv'); if (e) e.textContent = +v ? v + ' dtk' : 'Mati'; };
  W.x93gl = function () { cfg.gl = !cfg.gl; ls.set('cfg', cfg); try { applyCfg(); } catch (e) {} djR(); };
  W.x93eq = function (k, v) { eq[k] = +v; eq.pre = 'Kustom'; eqSv(); var e = $1(k === 'bass' ? '#x93bsv' : '#x93trv'); if (e) e.textContent = db2(v); };
  W.x93bal = function (v) { P.bal = (+v) / 100; sv(); applyBal(); var b = +v, e = $1('#x93blv'); if (e) e.textContent = b === 0 ? 'Tengah' : b < 0 ? 'Kiri ' + (-b) + '%' : 'Kanan ' + b + '%'; };
  W.x93pre = function (i) {
    var n = eqPresets()[i]; if (!n) return;
    if (EP[n]) eqSet(EP[n]); else if (eqp[n]) eqSet([eqp[n].v, eqp[n].bass, eqp[n].treb]); else return;
    eq.pre = n; eqSv(); djR();
  };
  W.x93bm = function () { P.bm = !P.bm; sv(); djR(); };
  W.x93dj1 = function () { cfg.cf = 6; cfg.gl = false; ls.set('cfg', cfg); P.bm = true; sv(); try { applyCfg(); } catch (e) {} djR(); };
})();
