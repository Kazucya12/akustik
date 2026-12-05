/* Loopify - inti pencarian (v6.2). Fungsi murni tanpa DOM supaya bisa diuji di Node (test/search91.js).
   Dipakai extra48.js lewat window.SearchCore. Isi:
   - norm / lev / phon : normalisasi teks, jarak ketik, penyamaan ejaan lama dan fonetik (dj=j, oe=u, ph=f, huruf dobel)
   - score             : skor relevansi satu teks (tingkatan lama tetap, ditambah toleransi typo per kata dan fonetik)
   - scoreTA           : skor lagu = judul + artis digabung (kata kunci boleh terbagi: "tulus hati hati")
   - junk              : penalti untuk versi slowed/reverb/karaoke/cover/live/remix dan video album penuh
   - langGroup / durOk : filter bahasa (Indonesia, Jawa, luar) dan durasi
   - hiLine / lineHit  : cocokkan dan tebalkan kata kunci pada baris lirik
   - rankHistory / topFromStats : riwayat cerdas dan "sering kamu putar" */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.SearchCore = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function norm(s) {
    return String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  }

  function lev(a, b) {
    var m = a.length, n = b.length;
    if (!m) return n;
    if (!n) return m;
    var d = [], i, j, c;
    for (i = 0; i <= m; i++) d[i] = [i];
    for (j = 1; j <= n; j++) d[0][j] = j;
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) {
      c = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c);
      if (i > 1 && j > 1 && a.charAt(i - 1) === b.charAt(j - 2) && a.charAt(i - 2) === b.charAt(j - 1)) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
    return d[m][n];
  }

  /* ejaan lama / fonetik: kedua sisi (kata kunci dan target) diubah sama, jadi "djarum" cocok "jarum", "soerabaja" cocok "surabaya" */
  function phon(s) {
    return norm(s).replace(/dj/g, 'j').replace(/tj/g, 'c').replace(/nj/g, 'ny').replace(/sj/g, 'sy').replace(/oe/g, 'u')
      .replace(/ph/g, 'f').replace(/th/g, 't').replace(/kh/g, 'k').replace(/ck/g, 'k').replace(/q/g, 'k')
      .replace(/(\p{L})\1+/gu, '$1');
  }

  /* kemiripan dua kata: 1 persis, .9 awalan, .78 typo 1-2 huruf, .72 typo pada awalan; 0 bukan */
  function wordSim(a, b) {
    if (!a || !b) return 0;
    if (a === b) return 1;
    if (a.length >= 2 && b.indexOf(a) === 0) return .9;
    var la = a.length;
    if (la < 4) return 0;
    var lim = la <= 8 ? 1 : 2;
    if (lev(a, b) <= lim) return .78;
    if (lev(a, b.slice(0, la)) <= lim || lev(a, b.slice(0, la + 1)) <= lim) return .72;
    return 0;
  }

  /* skor dasar (teks sudah dinormalisasi): tingkatan lama dipertahankan agar urutan hasil tidak bergeser */
  function base(q, t) {
    if (!q || !t) return 0;
    if (t === q) return 100;
    if (t.indexOf(q) === 0) return 86;
    if ((' ' + t).indexOf(' ' + q) >= 0) return 72;
    if (t.indexOf(q) >= 0) return 58;
    var qw = q.split(' '), tw = t.split(' '), h = 0, i, j, sum = 0, all = true, best;
    for (i = 0; i < qw.length; i++) {
      best = 0;
      for (j = 0; j < tw.length; j++) {
        if (tw[j].indexOf(qw[i]) === 0) { h++; best = Math.max(best, 1); break; }
      }
      /* toleransi typo per kata (hanya bila tidak ada awalan yang cocok) */
      if (!best) for (j = 0; j < tw.length; j++) { best = Math.max(best, wordSim(qw[i], tw[j])); if (best >= .78) break; }
      sum += best;
      if (best < .72) all = false;
    }
    if (h === qw.length) return 52 + Math.min(10, qw.length * 2);
    var out = h ? 18 + 30 * h / qw.length : 0;
    if (all) out = Math.max(out, 38 + 14 * sum / qw.length);
    else if (sum) out = Math.max(out, 18 + 30 * sum / qw.length);
    if (q.length >= 3) {
      var d = lev(q, t.slice(0, Math.min(t.length, q.length + 1))), lim = Math.max(1, Math.floor(q.length / 4));
      if (d <= lim) out = Math.max(out, 44 - d * 6);
    }
    return out;
  }

  var MEMO = {}, MEMON = 0;
  function score(q, t) {
    var nq = norm(q), nt = norm(t);
    if (!nq || !nt) return 0;
    var key = nq + '\u0001' + nt;
    if (MEMO[key] !== undefined) return MEMO[key];
    var s = base(nq, nt);
    if (s < 86) {
      var pq = phon(nq), pt = phon(nt);
      if (pq !== nq || pt !== nt) s = Math.max(s, base(pq, pt) * .92);
    }
    if (MEMON > 4000) { MEMO = {}; MEMON = 0; }
    MEMO[key] = s; MEMON++;
    return s;
  }

  /* kata kunci terbagi antara judul dan artis: tiap kata dicari di keduanya */
  function cover(q, title, artist) {
    var qw = norm(q).split(' ').filter(Boolean), tw = norm(title).split(' ').filter(Boolean), aw = norm(artist).split(' ').filter(Boolean);
    if (!qw.length || (!tw.length && !aw.length)) return 0;
    var sum = 0, all = true, inT = false, inA = false, i, j, s, bt, ba, b;
    for (i = 0; i < qw.length; i++) {
      bt = 0; ba = 0;
      for (j = 0; j < tw.length; j++) bt = Math.max(bt, wordSim(qw[i], tw[j]));
      for (j = 0; j < aw.length; j++) ba = Math.max(ba, wordSim(qw[i], aw[j]) * .96);
      b = Math.max(bt, ba);
      if (b >= .72) { if (bt >= ba) inT = true; else inA = true; } else all = false;
      sum += b;
    }
    if (all) {
      s = 48 + 12 * sum / qw.length;
      if (qw.length > 1 && inT && inA) s += 6;
      return s;
    }
    return sum ? 18 + 30 * sum / qw.length : 0;
  }

  function scoreTA(q, title, artist) {
    artist = artist || '';
    return Math.max(score(q, title), score(q, artist + ' ' + title) * .97, score(q, title + ' ' + artist) * .97, score(q, artist) * .6, cover(q, title, artist));
  }

  /* ---------- sampah: slowed, reverb, karaoke, cover, live, remix, album penuh ---------- */
  var JUNK = [
    ['slowed', 12], ['reverb', 12], ['sped up', 12], ['speed up', 12], ['nightcore', 12], ['8d', 12], ['bass boosted', 12],
    ['karaoke', 12], ['instrumental', 12], ['mashup', 12], ['tiktok', 10],
    ['cover', 8], ['live', 8], ['remix', 8], ['dj', 8], ['lofi', 8], ['lo fi', 8]
  ];
  var ALBUMVID = ['full album', 'album penuh', 'nonstop', 'non stop', 'kompilasi', 'compilation', 'jukebox', 'playlist', 'best of'];
  function has(padded, w) { return padded.indexOf(' ' + w + ' ') >= 0; }
  function junk(q, title) {
    var T = ' ' + norm(title) + ' ', Q = ' ' + norm(q) + ' ', pen = 0, tags = [], album = false, i, w;
    for (i = 0; i < JUNK.length; i++) {
      w = JUNK[i][0];
      if (has(T, w) && !has(Q, w)) { pen = Math.max(pen, JUNK[i][1]); tags.push(w); }
    }
    for (i = 0; i < ALBUMVID.length; i++) {
      w = ALBUMVID[i];
      if (has(T, w)) { album = true; break; }
    }
    if (album && !has(Q, 'album') && !ALBUMVID.some(function (x) { return has(Q, x); })) pen = Math.max(pen, 10);
    else if (album) album = false;
    return { pen: pen, album: album, tags: tags };
  }

  /* ---------- bahasa dan durasi ---------- */
  /* 'id' (Indonesia, termasuk Sunda), 'jw' (Jawa), 'xx' (luar negeri), '' (tidak diketahui: lolos semua filter) */
  function langGroup(t, x74) {
    var l = '';
    try {
      if (x74) l = (x74.guess ? x74.guess(t) : x74.detect(String(t.title || '') + ' ' + String(t.artist || ''), true)) || '';
    } catch (e) { l = ''; }
    if (!l) return '';
    if (l === 'jw') return 'jw';
    if (l === 'id' || l === 'su') return 'id';
    return 'xx';
  }
  function durOk(t, maxSec) {
    if (!maxSec) return true;
    var d = +(t && t.d);
    return !(d > 0) || d <= maxSec;
  }

  /* ---------- lirik ---------- */
  function lineHit(line, q) {
    var nl = norm(line), nq = norm(q);
    if (!nl || !nq) return false;
    if (nl.indexOf(nq) >= 0) return true;
    var qw = nq.split(' ').filter(Boolean);
    if (qw.length < 3) return false;
    var lw = nl.split(' '), n = 0;
    qw.forEach(function (x) { if (lw.some(function (y) { return wordSim(x, y) >= .9 || (x.length >= 4 && wordSim(x, y) >= .78); })) n++; });
    return n / qw.length >= .8;
  }
  function hiLine(line, q, esc) {
    esc = esc || function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
    line = String(line == null ? '' : line);
    var qw = norm(q).split(' ').filter(Boolean);
    if (!qw.length) return esc(line);
    var re = /[\p{L}\p{N}]+/gu, m, toks = [], first = -1;
    while ((m = re.exec(line))) {
      var w = norm(m[0]), hit = !!w && qw.some(function (x) { return w === x || (x.length >= 3 && w.indexOf(x) === 0) || wordSim(x, w) >= .78; });
      toks.push({ s: m.index, e: m.index + m[0].length, hit: hit });
      if (hit && first < 0) first = m.index;
    }
    var from = 0, to = line.length, pre = '', post = '';
    if (line.length > 90 && first >= 0) {
      from = Math.max(0, first - 28);
      if (from > 0) { var sp = line.indexOf(' ', from); if (sp >= 0 && sp < first) from = sp + 1; pre = '…'; }
      to = Math.min(line.length, from + 90);
      if (to < line.length) { var sq = line.lastIndexOf(' ', to); if (sq > first) to = sq; post = '…'; }
    }
    var out = '', last = from;
    toks.forEach(function (t) {
      if (t.e <= from || t.s >= to) return;
      out += esc(line.slice(last, t.s));
      out += t.hit ? '<b>' + esc(line.slice(t.s, t.e)) + '</b>' : esc(line.slice(t.s, t.e));
      last = t.e;
    });
    out += esc(line.slice(last, to));
    return pre + out + post;
  }

  /* ---------- riwayat cerdas ---------- */
  /* list: urutan terbaru dulu; freq: {norm(kata): {n, t}}. Mengembalikan [{s, i}] dengan i = indeks asli di list */
  function rankHistory(list, freq) {
    freq = freq || {};
    var len = Math.max(1, (list || []).length);
    return (list || []).map(function (s, i) {
      var f = freq[norm(s)], n = f ? +f.n || 0 : 0;
      return { s: s, i: i, r: ((len - i) / len) * 3 + Math.min(n, 5) * .8 };
    }).sort(function (a, b) { return (b.r - a.r) || (a.i - b.i); });
  }
  function bumpFreq(freq, q, now) {
    freq = freq || {};
    var k = norm(q);
    if (!k) return freq;
    var e = freq[k] || { n: 0, t: 0 };
    e.n++; e.t = now == null ? Date.now() : now; freq[k] = e;
    var ks = Object.keys(freq);
    if (ks.length > 60) ks.sort(function (a, b) { return freq[a].t - freq[b].t; }).slice(0, ks.length - 60).forEach(function (x) { delete freq[x]; });
    return freq;
  }

  var NOSINGER = /(lyric|lirik|karaoke|^(youtube|lagu saya|tidak diketahui|various artists|radio|link kustom)$)/i;
  function firstSinger(s) { return String(s || '').split(/\s*(?:,|&|;|\bfeat\.?\s|\bft\.?\s)\s*/i)[0].replace(/\s*-\s*topic$/i, '').trim(); }
  /* stt = statistik dengar aplikasi: stt.ar {artis: detik}, stt.pl {kunci: {t, a, n}} */
  function topFromStats(stt, limit) {
    limit = limit || 4;
    var ar = [], sg = [], seen = {};
    var m = (stt && stt.ar) || {};
    Object.keys(m).forEach(function (k) {
      if (NOSINGER.test(k)) return;
      var sec = +m[k] || 0, n = firstSinger(k), kk = norm(n);
      if (sec >= 60 && n && !seen[kk]) { seen[kk] = 1; ar.push({ n: n, v: sec }); }
    });
    var pl = (stt && stt.pl) || {};
    Object.keys(pl).forEach(function (k) {
      var e = pl[k];
      if (e && e.t && +e.n >= 2) sg.push({ n: String(e.t), v: +e.n });
    });
    ar.sort(function (a, b) { return b.v - a.v; });
    sg.sort(function (a, b) { return b.v - a.v; });
    return { artists: ar.slice(0, limit), songs: sg.slice(0, limit) };
  }

  return {
    norm: norm, lev: lev, phon: phon, wordSim: wordSim, score: score, cover: cover, scoreTA: scoreTA,
    junk: junk, langGroup: langGroup, durOk: durOk, lineHit: lineHit, hiLine: hiLine,
    rankHistory: rankHistory, bumpFreq: bumpFreq, topFromStats: topFromStats
  };
});
