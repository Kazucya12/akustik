/* Loopify v6.6 - Unified Search + Smart Fallback.
   Gabungkan katalog JioSaavn + Deezer (srch yang sudah ada) dengan YouTube Music.
   - Setiap sumber dicoba secara independen; satu sumber gagal tidak menggagalkan sumber lain.
   - JioSaavn/Deezer tetap memakai alur lama; hasil YTM unik ditambahkan sebagai lagu YouTube.
   - Hasil duplikat disaring, cache memori 5 menit, timeout YTM 7 detik.
   - Radio dan fitur pencarian lain tidak diubah. */
(function () {
  'use strict';
  if (typeof srch !== 'function') return;
  var _srch = srch, CACHE = Object.create(null), ORDER = [];
  var TTL = 300000, LIMIT = 40;

  function norm(s) {
    return String(s || '').toLowerCase().normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '').replace(/\b(feat\.?|ft\.?|featuring)\b.*$/i, '')
      .replace(/\([^)]*\)|\[[^\]]*\]/g, ' ').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  }
  function artist(s) {
    return norm(String(s || '').split(/,|&|;|\bfeat\.?\b|\bft\.?\b/i)[0]
      .replace(/\s*-\s*(official|topic|vevo)$/i, ' '));
  }
  function tokens(s) { return norm(s).split(/\s+/).filter(Boolean); }
  function similarity(a, b) {
    var A = tokens(a), B = tokens(b), set = Object.create(null), n = 0;
    if (!A.length || !B.length) return 0;
    A.forEach(function (x) { set[x] = 1; });
    var total = Object.keys(set).length;
    B.forEach(function (x) { if (set[x] === 1) { n++; set[x] = 2; } else if (!set[x]) { set[x] = 2; total++; } });
    return n / total;
  }
  function duplicate(a, b) {
    var ts = similarity(a.title, b.title);
    if (ts < 0.88) return false;
    var aa = artist(a.artist), ab = artist(b.artist);
    if (!aa || !ab) return norm(a.title) === norm(b.title);
    return similarity(aa, ab) >= 0.5 || aa.indexOf(ab) >= 0 || ab.indexOf(aa) >= 0;
  }
  function remember(key, promise) {
    CACHE[key] = { at: Date.now(), promise: promise };
    ORDER.push(key);
    while (ORDER.length > 35) { var old = ORDER.shift(); if (old !== key) delete CACHE[old]; }
    return promise;
  }
  function ytmSearch(q) {
    var key = norm(q), old = CACHE[key];
    if (old && Date.now() - old.at < TTL) return old.promise;
    var task = (async function () {
      var ctl = typeof AbortController === 'function' ? new AbortController() : null;
      var timer = ctl ? setTimeout(function () { ctl.abort(); }, 7000) : null;
      try {
        var r = await fetch('/api/ytm?q=' + encodeURIComponent(q), ctl ? { signal: ctl.signal } : undefined);
        if (!r || !r.ok) return [];
        var data = await r.json();
        if (!Array.isArray(data)) return [];
        return data.slice(0, 25).filter(function (x) {
          return x && /^[\w-]{11}$/.test(String(x.id || '')) && String(x.title || '').trim();
        }).map(function (x) {
          var id = String(x.id);
          return {
            id: 'y' + id, yt: 1, vid: id,
            title: String(x.title || 'Lagu').slice(0, 200),
            artist: String(x.artist || 'YouTube Music').slice(0, 100),
            img: 'https://i.ytimg.com/vi/' + id + '/mqdefault.jpg',
            dur: +x.d || 0, d: +x.d || 0, h: typeof hh === 'function' ? hh(x.title || id) : id
          };
        });
      } catch (e) { return []; }
      finally { if (timer) clearTimeout(timer); }
    })();
    return remember(key, task);
  }

  srch = async function (q) {
    if (typeof cfg !== 'undefined' && cfg && cfg.src === 'radio') return _srch(q);
    var base = [];
    try { base = await _srch(q); } catch (e) { base = []; }
    if (!Array.isArray(base)) base = [];
    var extra = await ytmSearch(String(q || '').trim());
    if (!extra.length) return base.slice(0, LIMIT);
    var out = base.slice(0, LIMIT), added = 0;
    extra.forEach(function (t) {
      if (out.length >= LIMIT || added >= 20) return;
      if (out.some(function (x) { return duplicate(x, t); })) return;
      out.push(t); added++;
    });
    return out;
  };
  window.x96Search = { ytmSearch: ytmSearch, duplicate: duplicate, reset: function () { CACHE = Object.create(null); ORDER = []; } };
})();
