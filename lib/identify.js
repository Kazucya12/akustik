// POST /api/identify  { audio:"<base64 WAV/MP3/M4A>", mime:"audio/wav" }  ->  { found:true, title, artist, album, year, img, link } atau { found:false }
// Pengenal lagu lewat mikrofon (fitur "Kenali Lagu"). Memakai AudD (https://audd.io) - isi AUDD_API_TOKEN di Vercel (env var).
// Tanpa token, endpoint menjawab 501 dan aplikasi menampilkan petunjuk. Rekaman tidak disimpan di server Loopify.
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.status(405).json({ error: 'gunakan POST' }); return; }
  const token = process.env.AUDD_API_TOKEN;
  if (!token) { res.status(501).json({ error: 'Pengenalan lagu belum diaktifkan di server (isi AUDD_API_TOKEN di Vercel).' }); return; }
  if (!(await require('../api/_rl')(req, res, 'id', 12, 60))) return;
  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = null; } }
  const a = b && typeof b.audio === 'string' ? b.audio.replace(/^data:[^,]*,/, '') : '';
  if (!a || a.length < 2000 || a.length > 4200000) { res.status(400).json({ error: 'rekaman tidak valid' }); return; }
  const mime = /^audio\/(wav|x-wav|mpeg|mp3|mp4|m4a|ogg|webm)$/.test(String(b.mime || '')) ? b.mime : 'audio/wav';
  const ext = /wav/.test(mime) ? 'wav' : /mpeg|mp3/.test(mime) ? 'mp3' : /mp4|m4a/.test(mime) ? 'm4a' : /ogg/.test(mime) ? 'ogg' : 'webm';
  const c = new AbortController();
  const t = setTimeout(() => c.abort(), 20000);
  try {
    const fd = new FormData();
    fd.append('api_token', token);
    fd.append('return', 'apple_music,spotify');
    fd.append('file', new Blob([Buffer.from(a, 'base64')], { type: mime }), 'rekaman.' + ext);
    const r = await fetch('https://api.audd.io/', { method: 'POST', body: fd, signal: c.signal });
    const j = await r.json().catch(() => null);
    if (!j) throw new Error('HTTP ' + r.status);
    if (j.status === 'error') {
      const code = j.error && j.error.error_code;
      // 901 = kuota gratis habis, 900 = token salah
      res.status(code === 901 ? 429 : 502).json({ error: code === 901 ? 'Kuota pengenalan lagu hari ini habis.' : code === 900 ? 'AUDD_API_TOKEN salah.' : 'Layanan pengenal lagu menolak rekaman.' });
      return;
    }
    const s = j.result;
    if (!s || !s.title) { res.status(200).json({ found: false }); return; }
    const am = s.apple_music || {}, sp = s.spotify || {};
    let img = '';
    try { img = (am.artwork && String(am.artwork.url || '').replace('{w}', '400').replace('{h}', '400')) || (sp.album && sp.album.images && sp.album.images[0] && sp.album.images[0].url) || ''; } catch (e) {}
    res.status(200).json({
      found: true,
      title: String(s.title).slice(0, 200), artist: String(s.artist || '').slice(0, 120), album: String(s.album || '').slice(0, 160),
      year: String(s.release_date || '').slice(0, 4), img: /^https:\/\//.test(img) ? img : '', link: /^https:\/\//.test(s.song_link || '') ? s.song_link : '',
    });
  } catch (e) {
    res.status(502).json({ error: 'Layanan pengenal lagu tidak menjawab. Coba lagi.' });
  } finally { clearTimeout(t); }
};
