/* v6.7 - Pencarian YouTube dimatikan. Pencarian & pencocokan lagu hanya lewat JioSaavn (+ katalog Deezer yang sudah ada).
   Lagu/link YouTube yang sudah tersimpan atau ditempel manual tetap bisa diputar. Dimuat paling akhir. */
(function () {
  'use strict';
  var W = window, rf = W.fetch;

  /* 1. Semua permintaan pencarian YouTube dijawab kosong tanpa ke server */
  W.fetch = function (u, o) {
    if (typeof u === 'string') {
      var empty = null;
      if (/^\/api\/(yt-music|yt-search|ytm)\?(q|related|like)=/.test(u)) empty = '[]';
      else if (/^\/api\/artist\?q=/.test(u)) empty = '[]';
      else if (/^\/api\/artist\?(src=yt|names=)/.test(u)) empty = '{}';
      if (empty) return Promise.resolve(new Response(empty, { status: 200, headers: { 'Content-Type': 'application/json' } }));
    }
    return rf.call(W, u, o);
  };

  /* 2. Fitur yang dulu memakai ytSearch (beranda, tren, suasana, radio, impor) sekarang memakai JioSaavn */
  ytSearch = async function (s) {
    var r = await fetch('/api/jiosaavn?action=search&q=' + encodeURIComponent(s));
    if (!r.ok) return [];
    var a = await r.json();
    return (Array.isArray(a) ? a : []).map(function (x) {
      return { id: 'j' + x.id, jid: x.id, jio: 1, rec: 1, title: x.title, artist: x.artist || 'Tidak diketahui', img: x.img || '', h: hh(x.title) };
    });
  };

  /* 3. Alamat audio hanya dari JioSaavn, tanpa cadangan YouTube */
  resolveRec = async function (t) {
    if (!t) return false;
    try {
      if (t.jid) {
        var r = await fetch('/api/jiosaavn?action=stream&id=' + encodeURIComponent(t.jid) +
          '&t=' + encodeURIComponent(t.title || '') + '&a=' + encodeURIComponent(t.artist || ''));
        var j = r.ok ? await r.json() : {};
        if (/^https:\/\//.test(j.url || '')) { Object.assign(t, { url: j.url, jio: 1, rec: 0, nf: 0 }); return true; }
      }
      var art = String(t.artist || '').split(/,|&|;/)[0].trim();
      if (/^tidak diketahui$/i.test(art)) art = '';
      if (W.x95 && await W.x95.viaJioLoose(t, W.x95.clean(t.title), art)) return true;
    } catch (e) {}
    t.nf = 1;
    return false;
  };

  /* 4. Tombol "video" pada lagu biasa butuh pencarian YouTube */
  var vfs = vFromSong;
  vFromSong = function () {
    if (cur && cur.yt) return vfs();
    toast('Video tidak tersedia untuk lagu ini');
  };
})();
