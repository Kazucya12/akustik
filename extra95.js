/* Loopify v6.5 - cadangan terakhir untuk lagu katalog (Deezer / rekomendasi) yang gagal dicocokkan ke sumber audio.
   Urutan yang sudah ada tetap jalan dulu (extra31, 48, 63, 73, 92). Bila semuanya gagal, baru ini mencoba:
   1) JioSaavn dengan pencocokan longgar (judul dirapikan, toleran "(From ...)", "- Remastered", feat., tanda baca)
   2) Pencarian YouTube dengan beberapa bentuk kata kunci (judul + artis + audio / lirik / official), membuang cover, karaoke, slowed
   Bila masih gagal, perilaku lama berlaku: aplikasi lanjut ke lagu berikutnya. Dimuat paling akhir supaya membungkus semua resolveRec lain. */
(function () {
  'use strict';
  var W = window;
  if (typeof resolveRec !== 'function') return;

  function nrm(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  }
  function clean(s) {
    return String(s || '')
      .replace(/\s*[\(\[【][^\)\]】]*[\)\]】]/g, ' ')                       // (From "..."), [Remastered], (Official Video)
      .replace(/\s[-\u2013\u2014]\s*(remaster(ed)?|live|version|mono|stereo|single|radio edit|from\b|\d{4}).*$/i, ' ')
      .replace(/\b(feat\.?|ft\.?|featuring)\s.+$/i, ' ')
      .replace(/\s+/g, ' ').trim();
  }
  function singer(a) {
    a = String(a || '').split(/\s*(?:,|&|;|\bfeat\.?\s|\bft\.?\s|\bx\s)\s*/i)[0].replace(/\s*-\s*topic$/i, '').trim();
    return /^tidak diketahui$/i.test(a) ? '' : a;
  }
  function toks(s) { return nrm(s).split(' ').filter(function (x) { return x.length > 1; }); }
  function jac(a, b) {
    var A = toks(a), B = toks(b); if (!A.length || !B.length) return 0;
    var sa = {}, i, n = 0; A.forEach(function (x) { sa[x] = 1; });
    var sb = {}; B.forEach(function (x) { sb[x] = 1; });
    Object.keys(sa).forEach(function (x) { if (sb[x]) n++; });
    return n / (Object.keys(sa).length + Object.keys(sb).length - n);
  }
  var BAD = /nightcore|karaoke|slowed|reverb|8d audio|sped up|speed up|instrumental|cover by|full album|kompilasi|compilation|1 jam|1 hour/i;

  async function viaJioLoose(t, base, art) {
    var qs = []; if (art) qs.push(art + ' ' + base); qs.push(base);
    var seen = {}, best = null, bs = 0;
    for (var qi2 = 0; qi2 < qs.length; qi2++) {
      var r = await fetch('/api/jiosaavn?action=search&q=' + encodeURIComponent(qs[qi2]));
      var list = r.ok ? await r.json() : [];
      if (!Array.isArray(list)) continue;
      list.forEach(function (x) {
        if (!x || !x.id || seen[x.id]) return; seen[x.id] = 1;
        var ts = jac(clean(x.title), base), as = art ? Math.max(jac(x.artist, art), nrm(x.artist).indexOf(nrm(art)) >= 0 ? 1 : 0) : .5;
        var ok = (ts >= .8 && (as >= .34 || !art)) || (ts >= .6 && as >= .5);
        var sc = ts * 2 + as;
        if (ok && sc > bs) { bs = sc; best = x; }
      });
      if (best) break;
    }
    if (!best) return false;
    var s = await fetch('/api/jiosaavn?action=stream&id=' + encodeURIComponent(best.id) + '&t=' + encodeURIComponent(t.title || '') + '&a=' + encodeURIComponent(art || ''));
    var j = s.ok ? await s.json() : {};
    if (j && /^https:\/\//.test(j.url || '')) { Object.assign(t, { url: j.url, jio: 1, jid: best.id, rec: 0, nf: 0, yt: 0 }); return true; }
    return false;
  }

  async function viaYtVariants(t, base, art) {
    var qs = [];
    if (art) { qs.push(base + ' ' + art + ' audio'); qs.push(base + ' ' + art + ' lirik'); qs.push(art + ' ' + base + ' official'); }
    else { qs.push(base + ' audio'); qs.push(base + ' lirik'); }
    var dur = +t.d || +t.dur || 0;
    for (var i = 0; i < qs.length; i++) {
      var r; try { r = await ytSearch(qs[i]); } catch (e) { r = []; }
      if (!Array.isArray(r)) continue;
      var v = r.filter(function (x) {
        if (!x || BAD.test(x.title || '')) return false;
        if (jac(clean(x.title), base) < .34 && jac(x.title, base + ' ' + art) < .34) return false;
        if (dur && x.d && Math.abs(x.d - dur) > Math.max(25, dur * .25)) return false;
        return true;
      })[0];
      if (v) {
        var id = v.vid || String(v.id || '').replace(/^y/, '');
        if (/^[\w-]{11}$/.test(id)) { Object.assign(t, { yt: 1, vid: id, img: t.img || v.img || ('https://i.ytimg.com/vi/' + id + '/mqdefault.jpg'), rec: 0, nf: 0 }); return true; }
      }
    }
    return false;
  }

  var _rr = resolveRec;
  resolveRec = async function (t) {
    var ok = await _rr(t);
    if (ok || !t || typeof t !== 'object' || t.url || t.vid || !(t.dz || t.rec)) return ok;
    var base = clean(t.title), art = singer(t.artist);
    if (!base) return ok;
    try { if (await viaJioLoose(t, base, art)) return true; } catch (e) {}
    try { if (await viaYtVariants(t, base, art)) return true; } catch (e) {}
    return ok;
  };
  W.x95 = { clean: clean, jac: jac, viaJioLoose: viaJioLoose, viaYtVariants: viaYtVariants };
})();
