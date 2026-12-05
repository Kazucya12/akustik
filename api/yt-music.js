// /api/yt-search?q=...  -> [{ id, title, artist }]   (butuh YOUTUBE_API_KEY)
const dec = (s) => String(s || '')
  .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
  .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n));

// Rapikan judul dan nama penyanyi supaya mirip aplikasi musik (bukan judul video mentah)
const TAG = /\b(official|video|audio|lyrics?|lirik|visuali[sz]er|mv|m\/v|hd|4k|clip|klip|resmi|music)\b/i;
function cleanArtist(a) {
  const r = String(a || '').replace(/\s*-\s*Topic$/i, '').replace(/\s*VEVO$/i, '').replace(/\s*(official( channel)?|resmi)$/i, '').replace(/\s+/g, ' ').trim();
  return r || String(a || '').trim();
}
function tidy(rawTitle, rawArtist) {
  let t = String(rawTitle || '');
  let a = cleanArtist(rawArtist);
  // buang tag dalam kurung: (Official Video), [Lyrics], (Video Lirik), dst.
  t = t.replace(/\s*[\(\[【]([^\)\]】]*)[\)\]】]/g, (m, inner) => (TAG.test(inner) ? '' : m));
  t = t.replace(/\s*[|｜]\s*(official|lyric|video|audio|lirik|mv|visuali).*$/i, '');
  t = t.replace(/\s+[-–—]\s*(official|lyric|video|audio|lirik|visuali)[^-–—]*$/i, '').replace(/^\s*[\[\(【](mv|m\/v|official[^\]\)】]*)[\]\)】]\s*/i, '').replace(/\s+(m\/v|mv)$/i, '').replace(/\s+/g, ' ').trim();
  // "Artis - Judul" -> pisahkan; "Judul - Artis" (nama channel sama dengan bagian kanan) -> tukar
  const m = /-\s*Topic$/i.test(String(rawArtist || '')) ? null : t.match(/^(.{2,60}?)\s[-–—]\s(.{2,})$/);   // "- Topic" = channel resmi, nama artisnya sudah benar
  if (m) {
    const l = m[1].trim(), r = m[2].trim(), an = a.toLowerCase();
    const key = (x) => String(x).toLowerCase().replace(/official|vevo|music|[^a-z0-9]+/g, '');
    const same = (x) => { const p = key(x), c = key(an); return p.length > 2 && c.length > 2 && (c.includes(p) || p.includes(c)); };
    if (an && r.toLowerCase() === an) { a = r; t = l; }
    else if (!same(l) && same(r)) { a = r.replace(/\s*[\(\[].*$/, ''); t = l; }          // "Judul - Artis"
    else if (!same(l) && l.split(' ').length > 5) { t = String(t); }              // bagian kiri sepanjang kalimat = lirik, bukan nama artis
    else if (!/^(live|cover|remix|acoustic|akustik)\b/i.test(r)) { a = l; t = r; }
  }
  return { title: t || String(rawTitle || ''), artist: a || String(rawArtist || '') };
}

// Mode "lagu saja": buang kompilasi, album penuh, mix panjang, karaoke, dll.
const BADT = /(kumpulan|full album|compilation|non[\s-]?stop|megamix|medley|playlist|\bbest of\b|\btop\s*\d+|\b\d+\s*(lagu|songs?|hits|tracks)\b|\b\d+\s*(jam|hours?|hrs?)\b|tanpa iklan|karaoke|reaction|tutorial|podcast|interview|trailer|\bmix\b)|(\blagu\b.*\b(terbaru|terpopuler|terbaik|viral|populer|hits)\b.*\b20\d\d\b)/i;
// Satu panggilan videos.list (1 unit kuota per 50 video): durasi + deskripsi (untuk daftar lagu/timestamp album)
async function durations(ids, key) {
  if (!ids.length) return null;
  try {
    const r = await fetch('https://www.googleapis.com/youtube/v3/videos?part=contentDetails,snippet&maxResults=50&id=' + ids.join(',') + '&key=' + encodeURIComponent(key));
    if (!r.ok) return null;
    const j = await r.json();
    const o = {}, d = {};
    (j.items || []).forEach((v) => {
      const m = /^P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec((v.contentDetails || {}).duration || '');
      o[v.id] = m ? (+m[1] || 0) * 86400 + (+m[2] || 0) * 3600 + (+m[3] || 0) * 60 + (+m[4] || 0) : 0;
      d[v.id] = String((v.snippet || {}).description || '').slice(0, 20000);
    });
    Object.defineProperty(o, '_desc', { value: d, enumerable: false });
    return o;
  } catch (e) { return null; }
}

// Baca daftar lagu dari deskripsi: "00:00 Judul", "1. 03:45 - Judul", atau "Judul 03:45".
// Hasil: [[mulai, selesai, judul], ...]; kosong kalau bukan daftar lagu yang masuk akal.
const TS = '(?:(\\d{1,2}):)?(\\d{1,2}):(\\d{2})';
const LEAD = new RegExp('^\\s*(?:[\\[(▶►•*\\-–]\\s*)?(?:\\d{1,3}[.)]\\s+)?[\\[(]?' + TS + '[\\])]?\\s*[-–—:.|)]*\\s*(.{2,})$');
const TRAIL = new RegExp('^(.{2,}?)\\s*[-–—:|(\\[]*\\s*[\\[(]?' + TS + '[\\])]?\\s*$');
const toSec = (h, m, s) => (+h || 0) * 3600 + +m * 60 + +s;
const clipT = (t) => String(t).replace(/^\s*\d{1,3}[.)]\s+/, '').replace(/^[\s\-–—:.|)\]]+|[\s\-–—:.|(\[]+$/g, '').replace(/\s+/g, ' ').slice(0, 100);
function parseTracks(desc, total) {
  const lines = String(desc || '').split(/\r?\n/).slice(0, 400);
  const run = (mode) => {
    const out = [];
    for (const ln of lines) {
      if (ln.length > 300) continue;
      let st, title;
      if (mode === 'lead') { const m = LEAD.exec(ln); if (!m) continue; st = toSec(m[1], m[2], m[3]); title = clipT(m[4]); }
      else { const m = TRAIL.exec(ln); if (!m) continue; st = toSec(m[2], m[3], m[4]); title = clipT(m[1]); }
      if (!title) continue;
      if (out.length && st <= out[out.length - 1][0]) break; // urutan harus naik; daftar kedua/pengulangan diabaikan
      out.push([st, 0, title]);
    }
    return out;
  };
  let a = run('lead'), b = run('trail');
  let t = b.length > a.length ? b : a;
  if (t.length < 3 || t[0][0] > 60) return [];
  for (let i = 0; i < t.length; i++) t[i][1] = i + 1 < t.length ? t[i + 1][0] : total;
  t = t.filter((x) => x[1] - x[0] >= 20 && x[0] < total);
  return t.length >= 3 ? t.slice(0, 80) : [];
}

const crypto = require('crypto');
const rl = require('./_rl');
const FRESH = 12 * 3600e3, KEEP = 7 * 86400; // segar 12 jam di Redis; disimpan 7 hari sebagai cadangan saat kuota/ YouTube bermasalah

// Pencarian cadangan TANPA API key: baca halaman hasil pencarian YouTube (dipakai bila YouTube Data API gagal / key salah / kuota habis).
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
function walkVideos(o, out, d) {
  if (!o || typeof o !== 'object' || d > 40 || out.length >= 60) return;
  if (o.videoRenderer && o.videoRenderer.videoId) out.push(o.videoRenderer);
  for (const k of Object.keys(o)) walkVideos(o[k], out, d + 1);
}
const runsText = (x) => (x && (x.simpleText || (x.runs || []).map((r) => r.text).join(''))) || '';
const lenSec = (t) => { const p = String(t || '').split(':').map(Number); if (!p.length || p.some((n) => !isFinite(n))) return 0; return p.reduce((a, n) => a * 60 + n, 0); };
async function scrape(q, order) {
  const sp = order === 'viewCount' ? 'CAMSAhAB' : order === 'date' ? 'CAISAhAB' : 'EgIQAQ%253D%253D';
  const c = new AbortController(), t = setTimeout(() => c.abort(), 6500);
  try {
    const r = await fetch('https://www.youtube.com/results?hl=id&gl=ID&search_query=' + encodeURIComponent(q) + '&sp=' + sp, {
      headers: { 'User-Agent': UA, 'Accept-Language': 'id-ID,id;q=0.9,en;q=0.8', Cookie: 'CONSENT=YES+cb.20210328-17-p0.id+FX+000; SOCS=CAI' },
      signal: c.signal,
    });
    if (!r.ok) { const e = new Error('Pencarian cadangan YouTube gagal (HTTP ' + r.status + ')'); e.status = r.status; throw e; }
    const html = await r.text();
    const m = /var ytInitialData\s*=\s*(\{[\s\S]*?\});\s*<\/script>/.exec(html);
    if (!m) throw new Error('Pencarian cadangan YouTube: halaman hasil tidak terbaca');
    const vr = []; walkVideos(JSON.parse(m[1]), vr, 0);
    const items = [], dur = {}, seen = new Set();
    vr.forEach((v) => {
      const len = lenSec(runsText(v.lengthText));
      if (!len || seen.has(v.videoId)) return; // lewati siaran langsung / duplikat
      seen.add(v.videoId); dur[v.videoId] = len;
      items.push({ id: { videoId: v.videoId }, snippet: { title: runsText(v.title), channelTitle: runsText(v.ownerText) || runsText(v.longBylineText) } });
    });
    return { items: items.slice(0, 50), dur };
  } finally { clearTimeout(t); }
}

// v6.1: pecah video panjang (album penuh / kompilasi) jadi daftar lagu. Dipanggil sebagai /api/yt-music?tracks=VIDEO_ID[&d=detik]
// Sumber daftar waktu: deskripsi video, lalu komentar teratas (banyak album menaruh daftar lagu di komentar yang disematkan).
async function watchInfo(id) { // tanpa API key: baca halaman tonton (deskripsi + durasi)
  const c = new AbortController(), t = setTimeout(() => c.abort(), 6500);
  try {
    const r = await fetch('https://www.youtube.com/watch?v=' + id, { signal: c.signal, headers: { 'User-Agent': UA, 'Accept-Language': 'id,en;q=0.8' } });
    if (!r.ok) return null;
    const h = await r.text();
    const m = /"shortDescription":"((?:[^"\\]|\\.)*)"/.exec(h), l = /"lengthSeconds":"(\d+)"/.exec(h);
    let desc = ''; if (m) { try { desc = JSON.parse('"' + m[1] + '"'); } catch (e) { desc = ''; } }
    return { desc, d: l ? +l[1] : 0 };
  } catch (e) { return null; } finally { clearTimeout(t); }
}
async function tracksFor(id, dHint, key) {
  let desc = '', d = dHint || 0;
  if (key) {
    const o = await durations([id], key);
    if (o) { if (o[id]) d = o[id]; desc = (o._desc && o._desc[id]) || ''; }
  }
  if (!desc || !d) { const w = await watchInfo(id); if (w) { if (!desc) desc = w.desc; if (!d) d = w.d; } }
  if (!d) return { d: 0, tracks: [] };
  let tr = parseTracks(desc, d), src = 'desc';
  if (!tr.length && key) { // daftar lagu sering ada di komentar teratas / yang disematkan
    try {
      const r = await fetch('https://www.googleapis.com/youtube/v3/commentThreads?part=snippet&order=relevance&maxResults=40&textFormat=plainText&videoId=' + id + '&key=' + encodeURIComponent(key));
      if (r.ok) {
        const j = await r.json();
        for (const it of (j.items || [])) {
          const txt = (((it.snippet || {}).topLevelComment || {}).snippet || {}).textDisplay || '';
          const x = parseTracks(txt, d);
          if (x.length > tr.length) { tr = x; src = 'comment'; }
        }
      }
    } catch (e) { /* abaikan */ }
  }
  return { d, tracks: tr, src: tr.length ? src : '' };
}

module.exports = async (req, res) => {
  // 120/menit: banyak pengguna HP seluler berbagi satu IP (CGNAT), jadi batas dibuat longgar
  if (!(await rl(req, res, 'yt', 120, 60))) return;
  const key = process.env.YOUTUBE_API_KEY || '';
  const sp = new URL(req.url, 'http://x').searchParams;
  const tid = String(sp.get('tracks') || '');
  if (tid) {
    if (!/^[\w-]{11}$/.test(tid)) { res.status(400).json({ error: 'id video tidak valid' }); return; }
    const tk = 'ma:ytt:' + tid;
    try { const raw = await rl.redis(['GET', tk]); if (raw) { res.setHeader('Cache-Control', 'public, s-maxage=86400'); res.status(200).json(JSON.parse(raw)); return; } } catch (e) { /* lanjut */ }
    try {
      const out = await tracksFor(tid, Math.max(0, parseInt(sp.get('d'), 10) || 0), key);
      if (out.tracks.length) { try { await rl.redis(['SET', tk, JSON.stringify(out), 'EX', 30 * 86400]); } catch (e) { /* abaikan */ } }
      else { try { await rl.redis(['SET', tk, JSON.stringify(out), 'EX', 6 * 3600]); } catch (e) { /* abaikan */ } }
      res.setHeader('Cache-Control', 'public, s-maxage=' + (out.tracks.length ? 86400 : 3600));
      res.status(200).json(out);
    } catch (e) { res.setHeader('Cache-Control', 'no-store'); res.status(502).json({ error: 'Gagal membaca daftar lagu', code: 'upstream' }); }
    return;
  }
  const q = String(sp.get('q') || '').trim().slice(0, 100);
  if (!q) { res.status(200).json([]); return; }
  const o = String(sp.get('order') || '');
  const ord = o === 'viewCount' || o === 'date' ? '&order=' + o : '';
  const sm = String(sp.get('songs') || '');
  const ck = 'ma:yt2:' + crypto.createHash('sha1').update([q.toLowerCase(), o, sm].join('|')).digest('hex').slice(0, 24);
  let hit = null;
  try { const raw = await rl.redis(['GET', ck]); hit = raw ? JSON.parse(raw) : null; } catch (e) { hit = null; }
  if (hit && Array.isArray(hit.out) && Date.now() - hit.t < FRESH) {
    res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate=604800');
    res.status(200).json(hit.out); return;
  }
  let items = [], dur = null, via = 'api', apiErr = null;
  // 1) YouTube Data API (kalau key ada). v6.4: bila kuota harian baru saja habis, lewati API 1 jam (langsung ke cadangan) supaya cepat
  let tripped = false;
  if (key) { try { tripped = !!(await rl.redis(['GET', 'ma:ytquota'])); } catch (e) { tripped = false; } }
  if (key && !tripped) {
    try {
      const base = 'https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&videoEmbeddable=true&maxResults=50' +
        '&q=' + encodeURIComponent(q) + ord + '&key=' + encodeURIComponent(key);
      const run = async (extra) => {
        const r = await fetch(base + extra);
        let j = {}; try { j = await r.json(); } catch (e) { j = {}; }
        if (!r.ok) {
          const er = (j && j.error) || {};
          const e = new Error(er.message || ('YouTube API HTTP ' + r.status)); e.status = r.status;
          e.reason = String((er.errors && er.errors[0] && er.errors[0].reason) || er.status || ''); throw e;
        }
        return (j.items || []).filter((x) => x.id && x.id.videoId);
      };
      items = await run('&videoCategoryId=10');
      if (!items.length) items = await run('');
    } catch (e) {
      apiErr = e; items = [];
      if (e && e.status === 403 && /quota|limit/i.test(e.reason || '')) { try { await rl.redis(['SET', 'ma:ytquota', '1', 'EX', 3600]); } catch (x) { /* abaikan */ } }
    }
  }
  // 2) Cadangan tanpa key kalau API gagal / key kosong / hasil kosong
  if (!items.length) {
    try {
      const s = await scrape(q, o);
      if (s.items.length) { items = s.items; dur = s.dur; via = 'scrape'; }
    } catch (e) { if (!apiErr) apiErr = e; }
  }
  if (!items.length) {
    if (hit && Array.isArray(hit.out) && hit.out.length) { // lebih baik daftar lama daripada gagal total
      res.setHeader('Cache-Control', 'public, s-maxage=300');
      res.status(200).json(hit.out); return;
    }
    res.setHeader('Cache-Control', 'no-store');
    if (apiErr) {
      const quota = apiErr.status === 403 && /quota|limit/i.test(apiErr.reason || '');
      const msg = (apiErr.message || 'Gagal mencari video') + (apiErr.reason ? ' [' + apiErr.reason + ']' : '') + (key ? '' : ' (YOUTUBE_API_KEY belum diatur)');
      res.status(quota ? 429 : 502).json({ error: msg.slice(0, 300), code: quota ? 'quota' : 'upstream' }); return;
    }
    if (!key) { res.status(501).json({ error: 'YOUTUBE_API_KEY belum diatur di Vercel' }); return; }
    res.status(200).json([]); return;
  }
  try {
    const seen = new Set();
    const uniq = items.filter((x) => !seen.has(x.id.videoId) && seen.add(x.id.videoId)).slice(0, 50);
    let list = uniq;
    if (sm === '1' || sm === '2') {
      if (via === 'api') dur = await durations(uniq.map((x) => x.id.videoId), key);
      const dv = (x) => (dur ? dur[x.id.videoId] : null);
      const isSong = (x) => { const d = dv(x); return !BADT.test(dec(x.snippet.title)) && (d == null || (d >= 90 && d <= 540)); };
      const good = uniq.filter(isSong);
      if (sm === '2') {
        // pencarian: lagu dulu, lalu album/video panjang yang punya daftar lagu (dipecah per lagu di aplikasi), lalu sisanya
        const rest = uniq.filter((x) => !isSong(x));
        const desc = (dur && dur._desc) || {};
        rest.forEach((x) => {
          const d = dv(x) || 0;
          if (d >= 600) { const tr = parseTracks(desc[x.id.videoId], d); if (tr.length) x._tracks = tr; }
        });
        list = good.concat(rest.filter((x) => x._tracks), rest.filter((x) => !x._tracks));
      }
      else list = good.length ? good : uniq;                              // rekomendasi: lagu saja
    }
    const out = list.map((x) => {
      const n = tidy(dec(x.snippet.title), dec(x.snippet.channelTitle));
      const r = { id: x.id.videoId, title: n.title.slice(0, 200), artist: n.artist.slice(0, 100) };
      if (dur && dur[x.id.videoId]) r.d = dur[x.id.videoId];                           // v4.63: durasi (detik), untuk mencocokkan dengan katalog
      if (/-\s*Topic\s*$/i.test(dec(x.snippet.channelTitle))) r.tp = 1;               // channel "Artis - Topic" = audio resmi dari label
      if (x._tracks) r.tracks = x._tracks;
      return r;
    });
    if (out.length) { try { await rl.redis(['SET', ck, JSON.stringify({ t: Date.now(), out }), 'EX', KEEP]); } catch (e) { /* abaikan */ } }
    res.setHeader('Cache-Control', 'public, s-maxage=' + (via === 'scrape' ? 3600 : 86400) + ', stale-while-revalidate=604800');
    res.status(200).json(out);
  } catch (e) {
    res.setHeader('Cache-Control', 'no-store');
    res.status(502).json({ error: String((e && e.message) || 'Gagal memproses hasil').slice(0, 300), code: 'upstream' });
  }
};
