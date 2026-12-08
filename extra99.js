/* Loopify v6.9 - Fitur Musik: Kenali Lagu (mikrofon), Music Personality, Music Universe, Music Journal, Music Time Machine.
   Pasangan extra99.css. Server: lib/identify.js (AUDD_API_TOKEN) lewat /api/identify. Pintu masuk: Profil, Pengaturan, dan jalan pintas dari AI DJ/Journey/Ruang Dengar.
   Tampilan datar: satu warna aksen (var(--p2)), ikon garis, tanpa gradasi/glow/kaca. Untuk membatalkan: hapus extra99.js/css dari build.js. */
(function () {
  'use strict';
  if (window.__x99) return; window.__x99 = 1;
  var W = window, D = document;
  var E = function (s) { return esc(s); };
  var $e = function (id) { return D.getElementById(id); };
  function save(k, v) { try { ls.set(k, v); } catch (e) {} }
  function say(m) { try { toast(m); } catch (e) {} }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function dkey(d) { d = d || new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  var BLN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  var HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

  /* ---------- ikon garis ---------- */
  var IC = {
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',
    orbit: '<circle cx="12" cy="12" r="2.5"/><circle cx="5" cy="6" r="1.6"/><circle cx="19" cy="9" r="1.6"/><circle cx="14" cy="20" r="1.6"/><path d="M6.3 7l4 3.6M17.5 9.6l-3.6 1.4M12.7 14.3l1 4"/>',
    book: '<path d="M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3z"/><path d="M5 17a3 3 0 013-3h11M9 8h6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 01-8 0zM8 6H5a3 3 0 003 4M16 6h3a3 3 0 01-3 4M12 13v4M9 20h6"/>',
    room: '<circle cx="9" cy="9" r="3"/><circle cx="17" cy="10" r="2.4"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15.5 14.2c3 .1 5.5 2.3 5.5 5.8"/>',
    chev: '<path d="M9 6l6 6-6 6"/>', play: '<path d="M8 5l11 7-11 7z"/>', stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>', share: '<path d="M12 3v12M8 7l4-4 4 4M5 13v6h14v-6"/>', plus: '<path d="M12 5v14M5 12h14"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>'
  };
  function si(n, s) { return '<svg width="' + (s || 22) + '" height="' + (s || 22) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IC[n] + '</svg>'; }

  /* ---------- kerangka halaman ---------- */
  function hd(t, back) { return '<div class="hd"><button class="ib g" aria-label="Kembali" onclick="' + (back || 'goHub99()') + '">' + ic('back') + '</button><h3>' + E(t) + '</h3><span style="width:38px"></span></div>'; }
  function page(t, body, back) { sub(hd(t, back) + '<div class="x99">' + body + '</div>'); }
  function leave() { try { if (R) stopRec(true); } catch (e) {} U = null; }
  function coverOf(o) { try { return cov({ img: o.img || '', h: hh(o.title || 'x'), title: o.title || '' }); } catch (e) { return ''; } }

  /* ---------- memutar ---------- */
  async function playQ(q, msgEl) {
    if (msgEl) msgEl.textContent = 'Mencari lagu…';
    try {
      var r = await ytSearch(q);
      if (r && r.length) { play(r, 0); openP(); if (msgEl) msgEl.textContent = ''; return true; }
      if (msgEl) msgEl.textContent = 'Lagunya belum ketemu di pencarian.';
    } catch (e) { if (msgEl) { try { msgEl.textContent = ytMsg(e); } catch (x) { msgEl.textContent = 'Pencarian gagal. Coba lagi.'; } } }
    return false;
  }
  function playSong(s, msgEl) {
    try { var t = null; if (s && s.id != null) { var m = known(); t = m.get(s.id); if (!t) m.forEach(function (v, k) { if (!t && String(k) === String(s.id)) t = v; }); } if (t) { play([t], 0); openP(); return; } } catch (e) {}
    playQ(((s && s.title) || '') + ' ' + ((s && s.artist) || ''), msgEl);
  }
  function playList(list, k) { if (list && list.length) { play(list, k || 0); openP(); } }

  /* =====================================================================
     HUB
     ===================================================================== */
  var HUB = [
    ['mic', 'Kenali Lagu', 'Dengarkan lagu di sekitarmu lewat mikrofon', 'goId99()'],
    ['user', 'Music Personality', 'Kepribadian musikmu dari kebiasaan mendengar', 'goPers99()'],
    ['orbit', 'Music Universe', 'Peta interaktif lagu, artis, dan genre', 'goUni99()'],
    ['book', 'Music Journal', 'Catatan harian yang terhubung dengan lagu', 'goJrn99()'],
    ['clock', 'Music Time Machine', 'Lagu nostalgia per dekade dan tahun', 'goTm99()'],
    ['spark', 'Prompt to Playlist', 'Minta playlist dengan kalimat atau suara (AI DJ)', 'goDJ93()'],
    ['trophy', 'Music Achievement', 'Level, misi harian, dan gelar', 'goJourney85()'],
    ['room', 'Music Room', 'Dengar bareng, antrean bersama, obrolan', 'goRoom93()']
  ];
  W.goHub99 = function () {
    leave(); rbP = 0;
    sub(shd('Fitur Musik') + '<div class="x99"><p class="x99p">Kenali lagu, lihat kepribadian musikmu, jelajahi peta musik, tulis jurnal, dan kembali ke masa lalu.</p>' +
      HUB.map(function (h) { return '<button type="button" class="x99c" onclick="' + h[3] + '"><i>' + si(h[0], 22) + '</i><div><b>' + E(h[1]) + '</b><small>' + E(h[2]) + '</small></div><em>' + si('chev', 18) + '</em></button>'; }).join('') + '</div>');
  };

  /* =====================================================================
     1. KENALI LAGU (mikrofon)
     ===================================================================== */
  var R = null, DUR = 10, idHist = ls.get('x99i', null) || [];
  function setSt(m, cls) { var e = $e('x99st'); if (e) { e.textContent = m; e.className = 'x99s' + (cls ? ' ' + cls : ''); } }
  function micBtn(on) { var b = $e('x99mic'); if (b) { b.classList.toggle('on', !!on); b.innerHTML = si(on ? 'stop' : 'mic', 34); b.setAttribute('aria-label', on ? 'Berhenti dan kenali' : 'Mulai mendengarkan'); } }
  function idList() {
    if (!idHist.length) return '';
    return '<div class="sec"><h3>Riwayat dikenali</h3><a onclick="x99idClr()">Hapus</a></div>' + idHist.map(function (s, i) {
      return '<div class="x99r" onclick="x99pl(' + i + ')"><img src="' + E(coverOf(s)) + '" alt="" loading="lazy"><div><b>' + E(s.title) + '</b><small>' + E(s.artist) + '</small></div>' + si('play', 18) + '</div>';
    }).join('');
  }
  W.goId99 = function () {
    leave(); rbP = 0;
    page('Kenali Lagu', '<div class="x99id"><button id="x99mic" class="x99mb" type="button" onclick="x99rec()"></button><p id="x99st" class="x99s" role="status">Ketuk, lalu dekatkan HP ke sumber suara (sekitar ' + DUR + ' detik).</p><div class="x99lv"><i id="x99lvi"></i></div></div><div id="x99out"></div><div id="x99hist">' + idList() + '</div>');
    micBtn(false);
  };
  W.x99rec = function () {
    if (R) { if (R.t < 3) stopRec(false); else finishRec(); return; }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { setSt('Mikrofon tidak didukung di perangkat ini.', 'er'); return; }
    var o = $e('x99out'); if (o) o.innerHTML = '';
    setSt('Meminta izin mikrofon…');
    navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }).then(startRec).catch(function (e) {
      var n = e && e.name;
      setSt(n === 'NotAllowedError' || n === 'SecurityError' ? 'Izin mikrofon ditolak. Izinkan mikrofon untuk Loopify di pengaturan HP, lalu coba lagi.' : n === 'NotFoundError' ? 'Mikrofon tidak ditemukan di perangkat ini.' : 'Mikrofon tidak bisa dibuka.', 'er');
    });
  };
  function startRec(stream) {
    var AC = W.AudioContext || W.webkitAudioContext;
    if (!AC || !$e('x99mic')) { try { stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {} if (!AC) setSt('Perekaman suara tidak didukung di perangkat ini.', 'er'); return; }
    var wasP = false; try { wasP = !!cur && !act.paused; if (wasP) act.pause(); } catch (e) {}
    var ctx = new AC(), src = ctx.createMediaStreamSource(stream), pr = ctx.createScriptProcessor(4096, 1, 1), z = ctx.createGain();
    z.gain.value = 0;
    var r = R = { stream: stream, ctx: ctx, src: src, pr: pr, z: z, chunks: [], wasP: wasP, t0: Date.now(), t: 0, peak: 0, sr: ctx.sampleRate };
    pr.onaudioprocess = function (e) {
      if (R !== r) return;
      if (!$e('x99mic')) { stopRec(true); return; }
      var d = e.inputBuffer.getChannelData(0), c = new Float32Array(d.length); c.set(d); r.chunks.push(c);
      var s = 0, i; for (i = 0; i < d.length; i++) s += d[i] * d[i];
      var rms = Math.sqrt(s / d.length); if (rms > r.peak) r.peak = rms;
      var lv = $e('x99lvi'); if (lv) lv.style.transform = 'scaleX(' + Math.min(1, rms * 7).toFixed(2) + ')';
      r.t = (Date.now() - r.t0) / 1000;
      setSt('Mendengarkan… ' + Math.max(0, Math.ceil(DUR - r.t)) + ' dtk');
      if (r.t >= DUR) finishRec();
    };
    try { if (ctx.state === 'suspended') ctx.resume(); } catch (e) {}
    src.connect(pr); pr.connect(z); z.connect(ctx.destination);
    micBtn(true); setSt('Mendengarkan… ' + DUR + ' dtk');
  }
  function cleanup(r) {
    try { r.pr.onaudioprocess = null; r.src.disconnect(); r.pr.disconnect(); r.z.disconnect(); } catch (e) {}
    try { r.stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
    try { r.ctx.close(); } catch (e) {}
  }
  function resume(r) { if (r && r.wasP && !R) { try { act.play(); } catch (e) {} } }
  function stopRec(silent) { var r = R; R = null; if (!r) return; cleanup(r); micBtn(false); if (!silent) setSt('Dibatalkan.'); resume(r); }
  function finishRec() {
    var r = R; R = null; if (!r) return;
    cleanup(r); micBtn(false);
    if (r.peak < 0.004) { setSt('Tidak ada suara terdengar. Naikkan volume sumber lagu lalu coba lagi.', 'er'); resume(r); return; }
    setSt('Mengenali lagu…');
    var wav; try { wav = toWav(r.chunks, r.sr); } catch (e) { setSt('Rekaman gagal diproses.', 'er'); resume(r); return; }
    fetch('/api/identify', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ audio: b64(wav), mime: 'audio/wav' }) })
      .then(function (x) { return x.json().catch(function () { return {}; }).then(function (j) { return { st: x.status, j: j || {} }; }); })
      .then(function (o) {
        if (!$e('x99st')) return;
        if (o.st === 200 && o.j.found) showId(o.j);
        else if (o.st === 200) { setSt('Belum dikenali. Dekatkan HP ke speaker dan coba lagi.', 'er'); resume(r); }
        else { setSt(o.j.error || 'Gagal mengenali lagu (kode ' + o.st + ').', 'er'); resume(r); }
      }).catch(function () { setSt('Tidak ada koneksi ke server. Coba lagi.', 'er'); resume(r); });
  }
  function toWav(chunks, sr) {
    var len = 0, i, j; chunks.forEach(function (c) { len += c.length; });
    var all = new Float32Array(len), o = 0; chunks.forEach(function (c) { all.set(c, o); o += c.length; });
    var mx = 0; for (i = 0; i < len; i++) { var a = all[i] < 0 ? -all[i] : all[i]; if (a > mx) mx = a; }
    var g = mx > 0 ? Math.min(6, 0.8 / mx) : 1, T = 16000, ratio = sr / T, n = Math.floor(len / ratio), pcm = new Int16Array(n);
    for (i = 0; i < n; i++) {
      var s0 = Math.floor(i * ratio), s1 = Math.min(len, Math.floor((i + 1) * ratio)), s = 0;
      for (j = s0; j < s1; j++) s += all[j];
      var v = s1 > s0 ? s / (s1 - s0) * g : 0; v = Math.max(-1, Math.min(1, v)); pcm[i] = v < 0 ? v * 32768 : v * 32767;
    }
    var buf = new ArrayBuffer(44 + n * 2), dv = new DataView(buf);
    function ws(p, t) { for (var k = 0; k < t.length; k++) dv.setUint8(p + k, t.charCodeAt(k)); }
    ws(0, 'RIFF'); dv.setUint32(4, 36 + n * 2, true); ws(8, 'WAVE'); ws(12, 'fmt '); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
    dv.setUint32(24, T, true); dv.setUint32(28, T * 2, true); dv.setUint16(32, 2, true); dv.setUint16(34, 16, true); ws(36, 'data'); dv.setUint32(40, n * 2, true);
    for (i = 0; i < n; i++) dv.setInt16(44 + i * 2, pcm[i], true);
    return new Uint8Array(buf);
  }
  function b64(u8) { var s = '', k; for (k = 0; k < u8.length; k += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(k, k + 0x8000)); return btoa(s); }
  function showId(j) {
    var s = { title: j.title, artist: j.artist, album: j.album || '', year: j.year || '', img: j.img || '', link: j.link || '' };
    idHist = [s].concat(idHist.filter(function (x) { return !(x.title === s.title && x.artist === s.artist); })).slice(0, 30); save('x99i', idHist);
    setSt('Ketemu!');
    var o = $e('x99out');
    if (o) o.innerHTML = '<div class="x99res"><img src="' + E(coverOf(s)) + '" alt=""><div><b>' + E(s.title) + '</b><span>' + E(s.artist) + '</span><small>' + E([s.album, s.year].filter(Boolean).join(' · ')) + '</small></div></div>' +
      '<div class="x99act"><button class="btn" onclick="x99pl(0)">Putar</button><button class="btn g" onclick="x99jr(0)">Catat di Jurnal</button><button class="btn g" onclick="x99rec()">Kenali lagi</button></div><p id="x99pm" class="x99s"></p>';
    var h = $e('x99hist'); if (h) h.innerHTML = idList();
    try { if (typeof hp === 'function') hp(30); } catch (e) {}
  }
  W.x99pl = function (i) { var s = idHist[i]; if (s) playQ(s.title + ' ' + s.artist, $e('x99pm') || $e('x99st')); };
  W.x99jr = function (i) { var s = idHist[i]; if (!s) return; jDraft = { song: { title: s.title, artist: s.artist, img: s.img || '' }, mood: '', note: 'Mengenali lagu ini: ' + s.title + ' - ' + s.artist }; goJrn99(); };
  W.x99idClr = function () { idHist = []; save('x99i', idHist); var h = $e('x99hist'); if (h) h.innerHTML = ''; };

  /* =====================================================================
     2. MUSIC PERSONALITY
     ===================================================================== */
  var ENERGI = { 'EDM/Remix': 90, 'Rock/Metal': 85, 'Dangdut/Koplo': 85, 'Hip-hop/Rap': 80, 'K-Pop': 80, 'Pop': 60, 'Jawa/Campursari': 55, 'Jazz': 40, 'Akustik': 30, 'Religi': 25, 'Lo-fi/Chill': 20 };
  function agg(p) { try { return W.x93agg ? W.x93agg(p) : null; } catch (e) { return null; } }
  function topKey(o, n) { return Object.keys(o || {}).sort(function (a, b) { return o[b] - o[a]; }).slice(0, n || 1); }
  function sumOf(o) { var s = 0; Object.keys(o || {}).forEach(function (k) { s += +o[k] || 0; }); return s; }
  function clamp(v) { return Math.max(0, Math.min(100, Math.round(v))); }
  function persData() {
    var A = agg('all'); if (!A || A.tot < 180) return null;
    var ar = {}; Object.keys(A.ar).forEach(function (a) { if (!/^(tidak diketahui|youtube|lagu saya)$/i.test(a)) ar[a] = A.ar[a]; });
    var arT = sumOf(ar), uniq = Object.keys(ar).length, top1 = topKey(ar, 1)[0], share1 = arT ? ar[top1] / arT : 0;
    var pl = Object.keys(A.pl).map(function (k) { return A.pl[k]; }), plays = 0; pl.forEach(function (e) { plays += e.n || 0; });
    var rep = pl.length ? Math.min(100, Math.max(0, (plays / pl.length - 1) * 55)) : 0; if (!plays && share1) rep = Math.round(share1 * 100);
    var eks = clamp(Math.min(100, uniq * 5.5) * 0.6 + (1 - share1) * 100 * 0.4);
    var gT = sumOf(A.g), en = 50; if (gT) { var z = 0; Object.keys(A.g).forEach(function (g) { z += (ENERGI[g] == null ? 55 : ENERGI[g]) * A.g[g]; }); en = z / gT; }
    var hT = sumOf(A.h), night = 0; if (hT) { for (var h = 0; h < 24; h++) if (h >= 21 || h < 5) night += A.h[h] || 0; night = night / hT; }
    var topG = topKey(A.g, 3), gShare = gT && topG[0] ? A.g[topG[0]] / gT : 0;
    var hrs = A.h || {}, peakH = topKey(hrs, 1)[0];
    var ax = { eks: eks, rep: clamp(rep), en: clamp(en), night: clamp(Math.min(1, night * 1.7) * 100) };
    var sc = [
      ['Penjelajah', ax.eks * 1.0 - (ax.rep > 60 ? 15 : 0)],
      ['Setia & Mendalam', ax.rep * 0.9 + share1 * 60],
      ['Penghuni Malam', ax.night * 1.05],
      ['Pemburu Energi', (ax.en - 40) * 1.7],
      ['Pendengar Senja', (60 - ax.en) * 1.6],
      ['Penjaga Rasa Lokal', /^(Dangdut\/Koplo|Jawa\/Campursari|Religi)$/.test(topG[0] || '') ? 40 + gShare * 90 : 0]
    ];
    sc.sort(function (a, b) { return b[1] - a[1]; });
    var name = sc[0][1] >= 35 ? sc[0][0] : 'Serba Bisa';
    return { A: A, ax: ax, name: name, topG: topG, topA: topKey(ar, 3), uniq: uniq, share1: share1, peakH: peakH == null ? null : +peakH, tot: A.tot, sc: sc };
  }
  var PTXT = {
    'Penjelajah': ['Selalu cari yang baru', 'Kamu jarang puas dengan satu artis. Daftar putarmu lebar dan terus bertambah.'],
    'Setia & Mendalam': ['Sekali suka, diputar terus', 'Kamu mengulang lagu dan artis favorit sampai hafal tiap nada.'],
    'Penghuni Malam': ['Paling hidup saat gelap', 'Sebagian besar waktu dengarmu jatuh di malam hari sampai dini hari.'],
    'Pemburu Energi': ['Butuh tempo tinggi', 'Pilihanmu cenderung cepat dan bertenaga: untuk gerak, bukan diam.'],
    'Pendengar Senja': ['Tenang itu candu', 'Kamu memilih nada pelan dan hangat untuk menemani pikiran.'],
    'Penjaga Rasa Lokal': ['Akarmu terdengar jelas', 'Musik daerah dan religi mendominasi daftarmu.'],
    'Serba Bisa': ['Tidak terpaku satu gaya', 'Seleramu campur: tidak ada satu kebiasaan yang mendominasi.']
  };
  function bar(l, v, hint) { return '<div class="x99bar"><span>' + E(l) + '</span><div><i style="width:' + v + '%"></i></div><b>' + v + '</b>' + (hint ? '<small>' + E(hint) + '</small>' : '') + '</div>'; }
  function shiftHtml() {
    var m0 = agg('m0'), m1 = agg('m1'), w0 = agg('w0'), out = '';
    function tg(a) { return a && sumOf(a.g) > 120 ? topKey(a.g, 1)[0] : ''; }
    var a = tg(m0), b = tg(m1), c = tg(w0), all = tg(agg('all'));
    if (a && b && a !== b) out += '<li>Bulan ini genre teratasmu <b>' + E(a) + '</b>, bulan lalu <b>' + E(b) + '</b>.</li>';
    else if (a && b) out += '<li>Genre teratasmu stabil di <b>' + E(a) + '</b> dua bulan terakhir.</li>';
    if (c && all && c !== all) out += '<li>7 hari terakhir kamu bergeser ke <b>' + E(c) + '</b> (biasanya <b>' + E(all) + '</b>).</li>';
    if (m0 && m1) {
      var o = topKey(m1.ar, 8), nw = topKey(m0.ar, 5).filter(function (x) { return o.indexOf(x) < 0 && !/^(tidak diketahui|youtube|lagu saya)$/i.test(x); });
      if (nw.length) out += '<li>Artis baru di rotasi bulan ini: <b>' + nw.slice(0, 3).map(E).join(', ') + '</b>.</li>';
    }
    return out ? '<div class="sec"><h3>Perubahan selera</h3></div><ul class="x99ul">' + out + '</ul>' : '';
  }
  var pData = null;
  W.goPers99 = function () {
    leave(); rbP = 0; var d = pData = persData();
    if (!d) { page('Music Personality', '<div class="em">Datanya belum cukup. Dengarkan musik beberapa lagu dulu (minimal sekitar 3 menit), lalu buka lagi untuk melihat kepribadian musikmu.<br><small>Data dihitung di perangkatmu saja.</small></div>'); return; }
    var t = PTXT[d.name] || PTXT['Serba Bisa'];
    page('Music Personality',
      '<div class="x99hero"><small>KEPRIBADIAN MUSIKMU</small><h2>' + E(d.name) + '</h2><p>' + E(t[0]) + '</p></div><p class="x99p">' + E(t[1]) + '</p>' +
      '<div class="sec"><h3>Sifat dengarmu</h3></div>' +
      bar('Eksplorasi', d.ax.eks, d.uniq + ' artis') + bar('Kesetiaan ulang', d.ax.rep, 'putar ulang favorit') + bar('Energi', d.ax.en, d.topG[0] || '') + bar('Pendengar malam', d.ax.night, d.peakH != null ? 'puncak jam ' + pad(d.peakH) + '.00' : '') +
      '<div class="sec"><h3>Jadi andalanmu</h3></div><div class="x99grid"><div><small>Genre teratas</small><b>' + E(d.topG[0] || '-') + '</b></div><div><small>Artis teratas</small><b>' + E(d.topA[0] || '-') + '</b></div><div><small>Total waktu dengar</small><b>' + E(typeof fmtT === 'function' ? fmtT(d.tot) : Math.round(d.tot / 60) + ' mnt') + '</b></div></div>' +
      shiftHtml() +
      '<div class="x99act" style="margin-top:16px"><button class="btn" onclick="x99psh()">Bagikan kartu</button><button class="btn g" onclick="goPers99()">Segarkan</button></div><p id="x99pm" class="x99s"></p>');
  };
  W.x99psh = function () {
    var d = pData; if (!d) return;
    var cv = D.createElement('canvas'); cv.width = 1080; cv.height = 1350; var c = cv.getContext('2d');
    var cs = getComputedStyle(D.documentElement), acc = (cs.getPropertyValue('--p2') || '#ffb08a').trim(), F = 'Sora, system-ui, sans-serif';
    c.fillStyle = '#0b0d1f'; c.fillRect(0, 0, 1080, 1350);
    c.fillStyle = acc; c.font = '700 30px ' + F; c.fillText('KEPRIBADIAN MUSIKKU', 80, 130);
    c.fillStyle = '#fff'; c.font = '800 96px ' + F; wrap(c, d.name, 80, 260, 920, 108);
    c.fillStyle = 'rgba(255,255,255,.7)'; c.font = '500 38px ' + F; wrap(c, (PTXT[d.name] || PTXT['Serba Bisa'])[0], 80, 470, 920, 50);
    var items = [['Eksplorasi', d.ax.eks], ['Kesetiaan ulang', d.ax.rep], ['Energi', d.ax.en], ['Pendengar malam', d.ax.night]];
    items.forEach(function (it, i) { var y = 640 + i * 110; c.fillStyle = '#fff'; c.font = '600 32px ' + F; c.fillText(it[0], 80, y); c.fillStyle = 'rgba(255,255,255,.14)'; c.fillRect(80, y + 18, 920, 18); c.fillStyle = acc; c.fillRect(80, y + 18, 920 * it[1] / 100, 18); c.fillStyle = '#fff'; c.textAlign = 'right'; c.fillText(String(it[1]), 1000, y); c.textAlign = 'left'; });
    c.fillStyle = 'rgba(255,255,255,.7)'; c.font = '500 34px ' + F; c.fillText('Genre: ' + (d.topG[0] || '-') + '   Artis: ' + (d.topA[0] || '-'), 80, 1150);
    c.fillStyle = acc; c.font = '700 40px ' + F; c.fillText('Loopify', 80, 1260);
    cv.toBlob(function (bl) {
      if (!bl) return; var f = new File([bl], 'loopify-kepribadian.png', { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [f] })) navigator.share({ files: [f], title: 'Kepribadian musikku' }).catch(function () {});
      else { var a = D.createElement('a'); a.href = URL.createObjectURL(bl); a.download = f.name; D.body.appendChild(a); a.click(); a.remove(); }
    }, 'image/png');
  };
  function wrap(c, t, x, y, w, lh) { var words = String(t).split(' '), line = '', i; for (i = 0; i < words.length; i++) { var test = line ? line + ' ' + words[i] : words[i]; if (c.measureText(test).width > w && line) { c.fillText(line, x, y); line = words[i]; y += lh; } else line = test; } c.fillText(line, x, y); }

  /* =====================================================================
     3. MUSIC UNIVERSE
     ===================================================================== */
  var U = null;
  function uniData() {
    var A = agg('all'), nodes = [], links = [], idx = {};
    function add(id, k, label, w, meta) { if (idx[id]) { idx[id].w += w; return idx[id]; } var n = { id: id, k: k, label: String(label || '').slice(0, 40), w: Math.max(1, w), meta: meta || {}, x: 0, y: 0, vx: 0, vy: 0, fx: false }; idx[id] = n; nodes.push(n); return n; }
    function genreOf(artist, title) { try { return W.x93genre ? W.x93genre({ artist: artist || '', title: title || '' }) : ''; } catch (e) { return ''; } }
    var songs0 = [], arts = {};
    if (A && A.tot > 60) {
      Object.keys(A.pl).forEach(function (id) { var e = A.pl[id]; songs0.push({ id: id, title: e.t, artist: e.a, w: e.s }); });
      songs0.sort(function (a, b) { return b.w - a.w; }); songs0 = songs0.slice(0, 22);
      topKey(A.ar, 14).forEach(function (a) { if (!/^(tidak diketahui|youtube|lagu saya)$/i.test(a)) arts[a] = A.ar[a]; });
    }
    if (songs0.length < 4) {
      var seen = {};
      [].concat(favs.map(rs), hist.map(rs), songs.slice(-20)).forEach(function (t) { if (t && t.id != null && !seen[t.id] && songs0.length < 24) { seen[t.id] = 1; songs0.push({ id: t.id, title: t.title, artist: t.artist, w: 30 }); } });
    }
    songs0.forEach(function (s) { if (s.artist && !/^(tidak diketahui|youtube|lagu saya)$/i.test(s.artist) && arts[s.artist] == null) arts[s.artist] = s.w; });
    Object.keys(arts).slice(0, 16).forEach(function (a) {
      var sample = songs0.filter(function (s) { return s.artist === a; })[0], g = genreOf(a, sample && sample.title);
      var an = add('a:' + a, 'a', a, arts[a]);
      if (g) { var gn = add('g:' + g, 'g', g, arts[a]); links.push({ a: an, b: gn, len: 95 }); }
    });
    songs0.forEach(function (s) {
      var sn = add('s:' + s.id, 's', s.title, s.w, { id: s.id, title: s.title, artist: s.artist });
      var an = idx['a:' + s.artist]; if (an) links.push({ a: sn, b: an, len: 42 });
      else { var g = genreOf(s.artist, s.title); if (g) { var gn = add('g:' + g, 'g', g, s.w); links.push({ a: sn, b: gn, len: 70 }); } }
    });
    var mx = 1; nodes.forEach(function (n) { if (n.w > mx) mx = n.w; });
    nodes.forEach(function (n) { var f = Math.sqrt(n.w / mx); n.r = n.k === 'g' ? 16 + f * 12 : n.k === 'a' ? 8 + f * 9 : 4 + f * 3.5; });
    return { nodes: nodes, links: links };
  }
  W.goUni99 = function () {
    leave(); rbP = 0; var d = uniData();
    if (d.nodes.length < 3) { page('Music Universe', '<div class="em">Peta musikmu masih kosong. Putar beberapa lagu dulu, lalu artis, lagu, dan genre yang sering kamu dengar akan muncul di sini.</div>'); return; }
    page('Music Universe', '<div class="x99uw"><canvas id="x99uc" aria-label="Peta musik interaktif"></canvas><div class="x99uz"><button type="button" aria-label="Perbesar" onclick="x99uz(1.3)">+</button><button type="button" aria-label="Perkecil" onclick="x99uz(.77)">-</button><button type="button" aria-label="Pas ke layar" onclick="x99uz(0)">1:1</button></div></div>' +
      '<div id="x99ui" class="x99ui"><small>Ketuk lingkaran untuk detail. Seret untuk menggeser, cubit untuk zoom.</small></div>' +
      '<div class="x99lg"><span><i class="g"></i>Genre</span><span><i class="a"></i>Artis</span><span><i class="s"></i>Lagu</span></div>');
    uniStart(d);
  };
  function uniStart(d) {
    var cv = $e('x99uc'); if (!cv) return;
    var cs = getComputedStyle(D.documentElement), col = { acc: (cs.getPropertyValue('--p2') || '#ffb08a').trim(), tx: (cs.getPropertyValue('--tx') || '#fff').trim(), mu: (cs.getPropertyValue('--mu') || '#999').trim() };
    var dpr = Math.min(2, W.devicePixelRatio || 1), w = Math.max(240, cv.parentNode.clientWidth || 340), h = Math.round(Math.min(W.innerHeight * 0.58, 520));
    cv.style.width = w + 'px'; cv.style.height = h + 'px'; cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    var ctx = cv.getContext('2d'), N = d.nodes, L = d.links, i;
    if (!ctx) return;
    var gs = N.filter(function (n) { return n.k === 'g'; });
    N.forEach(function (n, k) { var a = k * 2.399963, rr = 30 + Math.sqrt(k + 1) * 28; n.x = Math.cos(a) * rr; n.y = Math.sin(a) * rr; });
    gs.forEach(function (g, k) { var a = k / Math.max(1, gs.length) * 6.2832; g.x = Math.cos(a) * 120; g.y = Math.sin(a) * 120; });
    var S = U = { cv: cv, ctx: ctx, N: N, L: L, w: w, h: h, dpr: dpr, tx: w / 2, ty: h / 2, k: 1, sel: null, heat: 1, raf: 0, col: col };
    function step() {
      var a, b, dx, dy, d2, f, dd;
      for (a = 0; a < N.length; a++) for (b = a + 1; b < N.length; b++) {
        var p = N[a], q = N[b]; dx = q.x - p.x; dy = q.y - p.y; d2 = dx * dx + dy * dy + 0.5; if (d2 > 90000) continue;
        f = 1100 * (p.r + q.r) / 24 / d2; dd = Math.sqrt(d2); dx = dx / dd * f; dy = dy / dd * f; if (!p.fx) { p.vx -= dx; p.vy -= dy; } if (!q.fx) { q.vx += dx; q.vy += dy; }
      }
      L.forEach(function (l) { var p = l.a, q = l.b, ex = q.x - p.x, ey = q.y - p.y, dl = Math.sqrt(ex * ex + ey * ey) + 0.01, ff = (dl - l.len) * 0.035; ex = ex / dl * ff; ey = ey / dl * ff; if (!p.fx) { p.vx += ex; p.vy += ey; } if (!q.fx) { q.vx -= ex; q.vy -= ey; } });
      N.forEach(function (n) { if (n.fx) { n.vx = n.vy = 0; return; } n.vx -= n.x * 0.004; n.vy -= n.y * 0.004; n.vx *= 0.82; n.vy *= 0.82; n.x += Math.max(-12, Math.min(12, n.vx)); n.y += Math.max(-12, Math.min(12, n.vy)); });
    }
    for (i = 0; i < 260; i++) step();
    fit(S);
    function frame() {
      S.raf = 0; if (U !== S || !$e('x99uc')) return;
      if (S.heat > 0) { step(); S.heat -= 0.02; }
      draw(S); if (S.heat > 0) S.raf = requestAnimationFrame(frame);
    }
    S.kick = function () { S.heat = Math.max(S.heat, 0.6); if (!S.raf) S.raf = requestAnimationFrame(frame); };
    S.paint = function () { if (!S.raf) S.raf = requestAnimationFrame(frame); };
    S.heat = 0.25; S.paint();
    /* interaksi */
    var ptrs = {}, mode = '', drag = null, pinch = 0, moved = 0, t0 = 0;
    function pos(e) { var r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
    function world(p) { return { x: (p.x - S.tx) / S.k, y: (p.y - S.ty) / S.k }; }
    function hit(p) { var q = world(p), best = null, bd = 1e9; N.forEach(function (n) { var dx = q.x - n.x, dy = q.y - n.y, dd = Math.sqrt(dx * dx + dy * dy), rr = Math.max(n.r + 6 / S.k, 12 / S.k); if (dd <= rr && dd < bd) { bd = dd; best = n; } }); return best; }
    cv.onpointerdown = function (e) {
      var p = pos(e); ptrs[e.pointerId] = p; try { cv.setPointerCapture(e.pointerId); } catch (x) {}
      var ids = Object.keys(ptrs);
      if (ids.length === 2) { mode = 'pinch'; var a = ptrs[ids[0]], b = ptrs[ids[1]]; pinch = Math.hypot(a.x - b.x, a.y - b.y); return; }
      moved = 0; t0 = Date.now(); var n = hit(p);
      if (n) { mode = 'node'; drag = n; n.fx = true; } else { mode = 'pan'; drag = { x: p.x, y: p.y, tx: S.tx, ty: S.ty }; }
      e.preventDefault();
    };
    cv.onpointermove = function (e) {
      if (!ptrs[e.pointerId]) return; var p = pos(e); ptrs[e.pointerId] = p;
      if (mode === 'pinch') { var ids = Object.keys(ptrs); if (ids.length >= 2) { var a = ptrs[ids[0]], b = ptrs[ids[1]], dd = Math.hypot(a.x - b.x, a.y - b.y); if (pinch > 0) zoomAt(S, (a.x + b.x) / 2, (a.y + b.y) / 2, dd / pinch); pinch = dd; } return; }
      moved += 1;
      if (mode === 'node' && drag) { if (moved > 3) { var q = world(p); drag.x = q.x; drag.y = q.y; S.kick(); } }
      else if (mode === 'pan' && drag) { S.tx = drag.tx + (p.x - drag.x); S.ty = drag.ty + (p.y - drag.y); S.paint(); }
    };
    function up(e) {
      var p = ptrs[e.pointerId] || pos(e); delete ptrs[e.pointerId];
      if (mode === 'pinch') { if (Object.keys(ptrs).length < 2) { mode = ''; pinch = 0; } return; }
      if (mode === 'node' && drag) { drag.fx = false; if (moved <= 4 && Date.now() - t0 < 450) pick(S, drag); S.kick(); }
      else if (mode === 'pan' && moved <= 4 && Date.now() - t0 < 450) { var n = hit(p); pick(S, n || null); }
      mode = ''; drag = null;
    }
    cv.onpointerup = up; cv.onpointercancel = function (e) { delete ptrs[e.pointerId]; if (drag && drag.fx) drag.fx = false; mode = ''; drag = null; };
    cv.onwheel = function (e) { var p = pos(e); zoomAt(S, p.x, p.y, e.deltaY < 0 ? 1.12 : 0.89); e.preventDefault(); };
  }
  function fit(S) {
    var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; S.N.forEach(function (n) { x0 = Math.min(x0, n.x - n.r); y0 = Math.min(y0, n.y - n.r); x1 = Math.max(x1, n.x + n.r); y1 = Math.max(y1, n.y + n.r); });
    var bw = Math.max(40, x1 - x0), bh = Math.max(40, y1 - y0); S.k = Math.max(0.3, Math.min(2, Math.min((S.w - 40) / bw, (S.h - 40) / bh)));
    S.tx = S.w / 2 - (x0 + x1) / 2 * S.k; S.ty = S.h / 2 - (y0 + y1) / 2 * S.k;
  }
  function zoomAt(S, px, py, f) { var nk = Math.max(0.25, Math.min(4, S.k * f)); f = nk / S.k; S.tx = px - (px - S.tx) * f; S.ty = py - (py - S.ty) * f; S.k = nk; S.paint(); }
  W.x99uz = function (f) { var S = U; if (!S) return; if (!f) { fit(S); S.paint(); } else zoomAt(S, S.w / 2, S.h / 2, f); };
  function draw(S) {
    var c = S.ctx, k = S.k; c.setTransform(S.dpr, 0, 0, S.dpr, 0, 0); c.clearRect(0, 0, S.w, S.h);
    c.save(); c.translate(S.tx, S.ty); c.scale(k, k);
    var sel = S.sel, near = {}; if (sel) { near[sel.id] = 1; S.L.forEach(function (l) { if (l.a === sel) near[l.b.id] = 1; if (l.b === sel) near[l.a.id] = 1; }); }
    c.lineWidth = 1 / k;
    S.L.forEach(function (l) { var on = sel && (l.a === sel || l.b === sel); c.strokeStyle = on ? S.col.acc : S.col.mu; c.globalAlpha = sel ? (on ? 0.95 : 0.12) : 0.35; c.beginPath(); c.moveTo(l.a.x, l.a.y); c.lineTo(l.b.x, l.b.y); c.stroke(); });
    S.N.forEach(function (n) {
      var dim = sel && !near[n.id]; c.globalAlpha = dim ? 0.25 : 1; c.beginPath(); c.arc(n.x, n.y, n.r, 0, 6.2832);
      if (n.k === 'g') { c.fillStyle = S.col.acc; c.fill(); }
      else if (n.k === 'a') { c.fillStyle = 'rgba(128,128,150,.18)'; c.fill(); c.lineWidth = 2 / k; c.strokeStyle = S.col.acc; c.stroke(); }
      else { c.fillStyle = S.col.mu; c.fill(); }
      if (n === sel) { c.beginPath(); c.arc(n.x, n.y, n.r + 4 / k, 0, 6.2832); c.lineWidth = 2 / k; c.strokeStyle = S.col.tx; c.stroke(); }
    });
    c.textAlign = 'center'; c.fillStyle = S.col.tx;
    S.N.forEach(function (n) {
      var show = n.k === 'g' || (n.k === 'a' && k > 0.7) || (n.k === 's' && (k > 1.6 || n === sel || (sel && near[n.id]))); if (!show) return;
      c.globalAlpha = sel && !near[n.id] ? 0.25 : 1; c.font = (n.k === 'g' ? '700 ' : '500 ') + ((n.k === 'g' ? 12 : 10.5) / k).toFixed(2) + 'px Sora, system-ui, sans-serif';
      var t = n.label.length > 22 ? n.label.slice(0, 21) + '…' : n.label; c.fillText(t, n.x, n.y + n.r + 13 / k);
    });
    c.restore();
  }
  var uSel = null;
  function pick(S, n) {
    S.sel = n; uSel = n; S.paint(); var box = $e('x99ui'); if (!box) return;
    if (!n) { box.innerHTML = '<small>Ketuk lingkaran untuk detail. Seret untuk menggeser, cubit untuk zoom.</small>'; return; }
    var kind = n.k === 'g' ? 'Genre' : n.k === 'a' ? 'Artis' : 'Lagu', mins = Math.max(1, Math.round(n.w / 60));
    var rel = []; S.L.forEach(function (l) { if (l.a === n) rel.push(l.b); else if (l.b === n) rel.push(l.a); });
    var relTxt = rel.slice(0, 4).map(function (r) { return E(r.label); }).join(', ');
    box.innerHTML = '<div class="x99sel"><small>' + kind + '</small><b>' + E(n.label) + '</b>' + (n.k === 's' ? '<span>' + E(n.meta.artist || '') + '</span>' : '') +
      '<span>' + (n.k === 's' && n.w === 30 ? '' : mins + ' menit didengar') + (relTxt ? ' · terhubung: ' + relTxt : '') + '</span>' +
      '<div class="x99act"><button class="btn" onclick="x99ua()">' + (n.k === 's' ? 'Putar lagu' : n.k === 'a' ? 'Putar lagu artis' : 'Putar genre') + '</button></div><p id="x99pm" class="x99s"></p></div>';
  }
  W.x99ua = function () {
    var n = uSel; if (!n) return; var pm = $e('x99pm');
    if (n.k === 's') playSong(n.meta, pm);
    else if (n.k === 'a') playQ(n.label + ' lagu populer', pm);
    else playQ(n.label.replace(/\//g, ' ') + ' lagu populer', pm);
  };

  /* =====================================================================
     4. MUSIC JOURNAL
     ===================================================================== */
  var MOODS = [['senang', 'Senang'], ['tenang', 'Tenang'], ['semangat', 'Semangat'], ['rindu', 'Rindu'], ['sedih', 'Sedih'], ['campur', 'Campur aduk']];
  var jr = ls.get('x99j', null) || [], jDraft = null;
  function moodName(k) { for (var i = 0; i < MOODS.length; i++) if (MOODS[i][0] === k) return MOODS[i][1]; return ''; }
  function dayLabel(k) { var t = dkey(), y = dkey(new Date(Date.now() - 864e5)); if (k === t) return 'Hari ini'; if (k === y) return 'Kemarin'; var d = new Date(k + 'T12:00:00'); return HARI[d.getDay()] + ', ' + d.getDate() + ' ' + BLN[d.getMonth()] + ' ' + d.getFullYear(); }
  function songChip(s, rm) {
    if (!s) return '';
    return '<div class="x99sc"><img src="' + E(coverOf(s)) + '" alt=""><div><b>' + E(s.title) + '</b><small>' + E(s.artist) + '</small></div>' + (rm ? '<button type="button" aria-label="Lepas lagu" onclick="x99jrm()">' + si('x', 18) + '</button>' : '') + '</div>';
  }
  W.goJrn99 = function () {
    leave(); rbP = 0;
    if (!jDraft) jDraft = { song: null, mood: '', note: '' };
    var days = {}; jr.forEach(function (e) { days[e.d] = 1; });
    var strip = ''; for (var i = 13; i >= 0; i--) { var dd = new Date(Date.now() - i * 864e5), k = dkey(dd); strip += '<span class="' + (days[k] ? 'on' : '') + '" title="' + k + '"><i></i><small>' + dd.getDate() + '</small></span>'; }
    var h = '<div class="x99strip" aria-label="14 hari terakhir">' + strip + '</div><p class="x99p">' + jr.length + ' catatan · ' + Object.keys(days).length + ' hari</p>' +
      '<div class="x99form"><div class="x99chips" role="group" aria-label="Suasana hati">' + MOODS.map(function (m) { return '<button type="button" class="' + (jDraft.mood === m[0] ? 'on' : '') + '" onclick="x99jm(\'' + m[0] + '\')">' + m[1] + '</button>'; }).join('') + '</div>' +
      '<textarea id="x99jn" maxlength="600" rows="4" placeholder="Apa yang kamu rasakan saat mendengar musik hari ini?" oninput="x99jt(this.value)">' + E(jDraft.note) + '</textarea>' +
      (jDraft.song ? songChip(jDraft.song, true) : '<div class="x99chips"><button type="button" onclick="x99jc()">Pakai lagu yang diputar</button><button type="button" onclick="x99jh()">Pakai lagu terakhir</button></div>') +
      '<div class="x99act"><button class="btn" onclick="x99js()">Simpan catatan</button></div></div>';
    if (jr.length) {
      var groups = {}, order = []; jr.forEach(function (e, ix) { if (!groups[e.d]) { groups[e.d] = []; order.push(e.d); } groups[e.d].push([e, ix]); });
      order.sort().reverse();
      h += order.map(function (d) {
        return '<div class="sec"><h3>' + E(dayLabel(d)) + '</h3></div>' + groups[d].map(function (p) {
          var e = p[0], ix = p[1], tm = new Date(e.t || Date.now());
          return '<div class="x99je"><div class="x99jh"><b>' + E(moodName(e.m) || 'Catatan') + '</b><small>' + pad(tm.getHours()) + '.' + pad(tm.getMinutes()) + '</small><button type="button" aria-label="Hapus catatan" onclick="x99jd(' + ix + ')">' + si('trash', 17) + '</button></div>' +
            (e.n ? '<p>' + E(e.n) + '</p>' : '') + (e.s ? '<div onclick="x99jp(' + ix + ')" role="button" tabindex="0">' + songChip(e.s, false) + '</div>' : '') + '</div>';
        }).join('');
      }).join('') + '<div class="x99act" style="margin-top:14px"><button class="btn g" onclick="x99jx()">Bagikan / salin jurnal</button></div>';
    } else h += '<div class="em">Belum ada catatan. Tulis yang pertama di atas.</div>';
    page('Music Journal', h + '<p id="x99pm" class="x99s"></p>');
  };
  function trackLite(t) { return t ? { id: t.id, title: String(t.title || '').slice(0, 120), artist: String(t.artist || '').slice(0, 80), img: /^https:\/\//.test(t.img || '') ? t.img : '' } : null; }
  W.x99jm = function (m) { jDraft = jDraft || { song: null, mood: '', note: '' }; var n = $e('x99jn'); if (n) jDraft.note = n.value; jDraft.mood = jDraft.mood === m ? '' : m; goJrn99(); };
  W.x99jt = function (v) { if (jDraft) jDraft.note = v; };
  W.x99jc = function () { if (!cur) { say('Belum ada lagu yang diputar'); var p = $e('x99pm'); if (p) p.textContent = 'Belum ada lagu yang sedang diputar.'; return; } var n = $e('x99jn'); if (n) jDraft.note = n.value; jDraft.song = trackLite(cur); goJrn99(); };
  W.x99jh = function () { var t = hist.map(rs).filter(Boolean)[0]; if (!t) { var p = $e('x99pm'); if (p) p.textContent = 'Belum ada riwayat putar.'; return; } var n = $e('x99jn'); if (n) jDraft.note = n.value; jDraft.song = trackLite(t); goJrn99(); };
  W.x99jrm = function () { var n = $e('x99jn'); if (n) jDraft.note = n.value; jDraft.song = null; goJrn99(); };
  W.x99js = function () {
    var n = $e('x99jn'); if (n) jDraft.note = n.value; var note = String(jDraft.note || '').trim();
    if (!note && !jDraft.song && !jDraft.mood) { var p = $e('x99pm'); if (p) p.textContent = 'Tulis sesuatu, pilih suasana, atau lampirkan lagu dulu.'; return; }
    jr.unshift({ d: dkey(), t: Date.now(), m: jDraft.mood || '', n: note.slice(0, 600), s: jDraft.song || null }); jr = jr.slice(0, 1000); save('x99j', jr);
    jDraft = null; goJrn99();
  };
  W.x99jd = async function (ix) {
    var ok = true; try { if (typeof uiConfirm === 'function') ok = await uiConfirm('Hapus catatan ini?', { title: 'Hapus catatan', ok: 'Hapus', danger: true }); } catch (e) {}
    if (!ok) return; jr.splice(ix, 1); save('x99j', jr); goJrn99();
  };
  W.x99jp = function (ix) { var e = jr[ix]; if (e && e.s) playSong(e.s, $e('x99pm')); };
  W.x99jx = function () {
    var txt = 'Jurnal Musik Loopify\n\n' + jr.slice().reverse().map(function (e) { var d = new Date(e.t || Date.now()); return d.getDate() + ' ' + BLN[d.getMonth()] + ' ' + d.getFullYear() + (e.m ? ' · ' + moodName(e.m) : '') + (e.n ? '\n' + e.n : '') + (e.s ? '\n♪ ' + e.s.title + ' - ' + e.s.artist : ''); }).join('\n\n');
    if (navigator.share) navigator.share({ title: 'Jurnal Musik Loopify', text: txt }).catch(function () {});
    else if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { var p = $e('x99pm'); if (p) p.textContent = 'Jurnal disalin ke papan klip.'; }, function () {});
  };

  /* =====================================================================
     5. MUSIC TIME MACHINE
     ===================================================================== */
  var TM = { dec: '90', reg: 'id', yr: '', res: null, busy: false, key: '' };
  var DEC = [['70', '70-an'], ['80', '80-an'], ['90', '90-an'], ['00', '2000-an'], ['10', '2010-an'], ['now', 'Sekarang']];
  function tmQueries() {
    var yr = +TM.yr, Y = new Date().getFullYear(), q = [], d = TM.dec;
    var idn = { '70': '70an', '80': '80an', '90': '90an', '00': '2000an', '10': '2010an' }[d], en = { '70': '70s', '80': '80s', '90': '90s', '00': '2000s', '10': '2010s' }[d];
    if (yr >= 1960 && yr <= Y) {
      if (TM.reg !== 'gl') q.push('lagu hits indonesia tahun ' + yr, 'lagu nostalgia tahun ' + yr);
      if (TM.reg !== 'id') q.push('top hits ' + yr, 'best songs of ' + yr);
    } else if (d === 'now') {
      if (TM.reg !== 'gl') q.push('lagu indonesia terbaru ' + Y, 'lagu hits viral ' + Y);
      if (TM.reg !== 'id') q.push('top hits ' + Y, 'new pop songs ' + Y);
    } else {
      if (TM.reg !== 'gl') q.push('lagu hits ' + idn + ' indonesia', 'lagu nostalgia ' + idn + ' terpopuler');
      if (TM.reg !== 'id') q.push(en + ' hits songs', 'best songs of the ' + en);
    }
    return q.slice(0, 3);
  }
  W.goTm99 = function () {
    leave(); rbP = 0;
    var yrOk = +TM.yr >= 1960 && +TM.yr <= new Date().getFullYear();
    page('Music Time Machine',
      '<p class="x99p">Pilih masa, lalu putar lagu-lagu yang dulu merajai telinga.</p>' +
      '<div class="x99dec" role="group" aria-label="Dekade">' + DEC.map(function (d) { return '<button type="button" class="' + (TM.dec === d[0] && !yrOk ? 'on' : '') + '" onclick="x99td(\'' + d[0] + '\')">' + d[1] + '</button>'; }).join('') + '</div>' +
      '<div class="x99chips" role="group" aria-label="Wilayah">' + [['id', 'Indonesia'], ['gl', 'Global'], ['mix', 'Campur']].map(function (r) { return '<button type="button" class="' + (TM.reg === r[0] ? 'on' : '') + '" onclick="x99tr(\'' + r[0] + '\')">' + r[1] + '</button>'; }).join('') + '</div>' +
      '<div class="x99yr"><label for="x99y">Atau tahun tertentu</label><input id="x99y" type="number" inputmode="numeric" min="1960" max="' + new Date().getFullYear() + '" placeholder="mis. 1997" value="' + E(TM.yr) + '" onchange="x99ty(this.value)"></div>' +
      '<div class="x99act"><button class="btn" onclick="x99tg()">Berangkat</button></div><div id="x99tl">' + tmList() + '</div>');
  };
  W.x99td = function (d) { TM.dec = d; TM.yr = ''; TM.res = null; goTm99(); };
  W.x99tr = function (r) { TM.reg = r; TM.res = null; goTm99(); };
  W.x99ty = function (v) { TM.yr = String(v || '').replace(/\D/g, '').slice(0, 4); TM.res = null; };
  function tmList() {
    if (TM.busy) return '<div class="em">Memutar mesin waktu…</div>';
    if (TM.res && TM.res.err) return '<div class="em">' + E(TM.res.err) + '</div>';
    if (!TM.res) return '';
    if (!TM.res.length) return '<div class="em">Tidak ada lagu yang ketemu untuk masa ini. Coba tahun atau wilayah lain.</div>';
    return '<div class="x99act" style="margin:14px 0 6px"><button class="btn" onclick="x99tp(0)">Putar semua</button><button class="btn g" onclick="x99tp(1)">Acak</button></div>' + rows('tm99', TM.res);
  }
  W.x99tg = async function () {
    var yin = $e('x99y'); if (yin) TM.yr = String(yin.value || '').replace(/\D/g, '').slice(0, 4);
    var yr = +TM.yr; if (TM.yr && !(yr >= 1960 && yr <= new Date().getFullYear())) { TM.res = { err: 'Tahun harus antara 1960 dan ' + new Date().getFullYear() + '.' }; var b0 = $e('x99tl'); if (b0) b0.innerHTML = tmList(); return; }
    var qs = tmQueries(), key = qs.join('|'), box = $e('x99tl'); TM.key = key; TM.busy = true; if (box) box.innerHTML = tmList();
    try {
      var part = await Promise.all(qs.map(function (q) { return ytSearch(q).catch(function (e) { return { e: e }; }); }));
      var errs = part.filter(function (x) { return x && x.e; }), seen = {}, out = [], mx = 0;
      part = part.map(function (x) { return Array.isArray(x) ? x : []; }); part.forEach(function (l) { mx = Math.max(mx, l.length); });
      for (var i = 0; i < mx; i++) part.forEach(function (l) { var t = l[i]; if (t && !seen[t.id]) { seen[t.id] = 1; out.push(t); } });
      if (TM.key !== key) return;
      TM.res = out.length ? out.slice(0, 30) : (errs.length === qs.length ? { err: (function () { try { return ytMsg(errs[0].e); } catch (e) { return 'Pencarian gagal. Coba lagi.'; } })() } : []);
    } catch (e) { TM.res = { err: 'Pencarian gagal. Coba lagi.' }; }
    TM.busy = false; box = $e('x99tl'); if (box) box.innerHTML = tmList();
  };
  W.x99tp = function (shuf) { var l = TM.res; if (!Array.isArray(l) || !l.length) return; l = l.slice(); if (shuf) for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = l[i]; l[i] = l[j]; l[j] = t; } playList(l, 0); };

  /* =====================================================================
     Pintu masuk: Profil dan Pengaturan
     ===================================================================== */
  function entry() { return '<div class="ft" onclick="goHub99()"><span class="x99ico">' + si('spark', 20) + '</span><div>Fitur Musik<br><small>Kenali lagu, Personality, Universe, Jurnal, Time Machine</small></div></div>'; }
  function inject() {
    try {
      var v = $e('v'); if (!v) return;
      var h1 = v.querySelector('h1');
      if (h1 && h1.textContent.trim() === 'Profil' && !v.querySelector('[data-x99]')) {
        var anchor = v.querySelector('[data-x93="p"]') || v.querySelector('[data-x36]') || v.querySelector('.pcard');
        if (anchor) { var d = D.createElement('div'); d.setAttribute('data-x99', '1'); d.innerHTML = entry(); anchor.after(d); }
      }
    } catch (e) { console.error('[loopify] x99', e); }
  }
  try { var it; new MutationObserver(function () { clearTimeout(it); it = setTimeout(inject, 160); }).observe($e('v'), { childList: true }); } catch (e) {}
  inject();
  if (typeof setR === 'function') {
    var _setR = setR;
    setR = function () {
      var r = _setR.apply(this, arguments);
      try {
        var sp = $e('sp'); if (sp && !sp.querySelector('[data-x99s]')) {
          var d = D.createElement('div'); d.setAttribute('data-x99s', '1'); d.innerHTML = '<div class="sec"><h3>Fitur Musik</h3></div>' + entry();
          var kids = sp.children, tgt = null, i; for (i = 0; i < kids.length; i++) if (kids[i].classList && kids[i].classList.contains('sec') && /Lainnya/.test(kids[i].textContent)) { tgt = kids[i]; break; }
          if (tgt) tgt.parentNode.insertBefore(d, tgt); else sp.appendChild(d);
        }
      } catch (e) {}
      return r;
    };
  }
  W.x99test = { toWav: toWav, persData: persData, uniData: uniData, tmQueries: tmQueries, TM: TM };
})();
