// POST /api/collab { action, session, ... }  (wajib login; database & AUTH_SECRET sama dengan /api/auth)
//  Playlist kolaboratif: co_create {name,d,tracks} -> {code,name,d,tr} | co_sync {code,add[],rm[]} -> {code,name,d,tr}
//  Jam (dengar bareng):  jam_start {track,pos,playing} -> {code} | jam_put {code,track,pos,playing,queue[]} | jam_get {code} | jam_end {code}
//  Ruang Dengar (v6.4):  jam_say {code,text} (obrolan) | jam_add {code,track} (usul lagu dari tamu) | jam_sq_rm {code,id} (host hapus usulan)
const crypto = require('crypto');
const PREFIX = 'ma:';
async function rd(...cmd) {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const tok = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (!url || !tok) throw new Error('nodb');
  const c = cmd.map(String); c[1] = PREFIX + c[1];
  const r = await fetch(url, { method: 'POST', headers: { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }, body: JSON.stringify(c) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) throw new Error('redis');
  return j.result;
}
const getJ = async (k) => { const v = await rd('GET', k); try { return v ? JSON.parse(v) : null; } catch (e) { return null; } };
const sign = (s, d) => crypto.createHmac('sha256', s).update(d).digest('base64url');
const same = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && crypto.timingSafeEqual(x, y); };
function readSession(secret, tok) {
  const [p, s] = String(tok || '').split('.');
  if (!p || !s || !same(s, sign(secret, 'sess.' + p))) return null;
  try { const d = JSON.parse(Buffer.from(p, 'base64url').toString()); return d.x > Date.now() && d.e ? d : null; } catch (e) { return null; }
}
const clip = (s, n) => String(s == null ? '' : s).replace(/\s+/g, ' ').trim().slice(0, n);
const https = (u) => (typeof u === 'string' && /^https:\/\//i.test(u) ? u.slice(0, 600) : '');
function cleanT(t) {
  if (!t || typeof t !== 'object' || t.loc) return null;
  const id = clip(t.id, 60); if (!id) return null;
  const o = { id, title: clip(t.title, 200) || 'Tanpa judul', artist: clip(t.artist, 100), img: https(t.img) };
  if (t.yt) { o.yt = 1; o.vid = clip(t.vid, 20); if (!/^[\w-]{11}$/.test(o.vid)) return null; }
  else { o.url = https(t.url); if (!o.url) return null; }
  return o;
}
const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const newCode = () => { let s = ''; for (let i = 0; i < 6; i++) s += A[crypto.randomInt(A.length)]; return s; };
const okCode = (c) => { c = String(c || '').toUpperCase(); return /^[A-HJ-NP-Z2-9]{6}$/.test(c) ? c : ''; };
const pubCo = (d) => ({ code: d.code, name: d.name, d: d.d, tr: d.tr });
const COTTL = 90 * 86400, JAMTTL = 6 * 3600;
const JAMX = 6 * 3600;
const PRES = 15000;
async function presence(code, who) {
  try { await rd('HSET', 'jam:' + code + ':p', who, Date.now()); await rd('EXPIRE', 'jam:' + code + ':p', 60); } catch (e) { /* presence opsional */ }
}
async function members(code) {
  try {
    const a = await rd('HGETALL', 'jam:' + code + ':p');
    const out = [];
    for (let i = 0; Array.isArray(a) && i + 1 < a.length; i += 2) if (Date.now() - (+a[i + 1] || 0) < PRES) out.push(String(a[i]).slice(0, 30));
    return out;
  } catch (e) { return []; }
}
async function lrange(k, n) {
  try { const a = await rd('LRANGE', k, -n, -1); return (Array.isArray(a) ? a : []).map((x) => { try { return JSON.parse(x); } catch (e) { return null; } }).filter(Boolean); } catch (e) { return []; }
}
async function lpush(k, o, max) {
  await rd('RPUSH', k, JSON.stringify(o)); await rd('LTRIM', k, -max, -1); await rd('EXPIRE', k, JAMX);
}
const cleanQ = (a) => (Array.isArray(a) ? a : []).map(cleanT).filter(Boolean).slice(0, 15);


module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.status(405).json({ error: 'Metode tidak didukung' }); return; }
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 16) { res.status(501).json({ error: 'AUTH_SECRET belum diatur' }); return; }
  let b = req.body; if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } } b = b && typeof b === 'object' ? b : {};
  try {
    const s = readSession(secret, b.session);
    const u = s && (await getJ('user:' + s.e));
    if (!s || !u || (u.sv || 0) !== s.v) { res.status(401).json({ error: 'Sesi tidak valid' }); return; }
    const who = u.username || 'pengguna';
    const code = okCode(b.code);
    switch (b.action) {
      case 'co_create': {
        const tr = (Array.isArray(b.tracks) ? b.tracks : []).map(cleanT).filter(Boolean).slice(0, 200).map((t) => ({ ...t, by: who }));
        let c = newCode();
        while (await rd('EXISTS', 'collab:' + c)) c = newCode();
        const doc = { code: c, owner: s.e, name: clip(b.name, 60) || 'Playlist bersama', d: clip(b.d, 160), tr };
        await rd('SET', 'collab:' + c, JSON.stringify(doc), 'EX', COTTL);
        res.status(200).json(pubCo(doc)); return;
      }
      case 'co_sync': {
        const doc = code && (await getJ('collab:' + code));
        if (!doc) { res.status(404).json({ error: 'Playlist bersama tidak ditemukan' }); return; }
        const rm = new Set((Array.isArray(b.rm) ? b.rm : []).map((x) => String(x)).slice(0, 200));
        const add = (Array.isArray(b.add) ? b.add : []).map(cleanT).filter(Boolean).slice(0, 30);
        let tr = doc.tr.filter((t) => !rm.has(String(t.id)));
        const have = new Set(tr.map((t) => String(t.id)));
        add.forEach((t) => { if (!have.has(String(t.id)) && tr.length < 300) { have.add(String(t.id)); tr.push({ ...t, by: who }); } });
        if (tr.length !== doc.tr.length || add.length || rm.size) { doc.tr = tr; await rd('SET', 'collab:' + code, JSON.stringify(doc), 'EX', COTTL); }
        res.status(200).json(pubCo(doc)); return;
      }
      case 'jam_start': {
        const track = cleanT(b.track);
        if (!track) { res.status(400).json({ error: 'Putar lagu online dulu' }); return; }
        let c = newCode();
        while (await rd('EXISTS', 'jam:' + c)) c = newCode();
        await rd('SET', 'jam:' + c, JSON.stringify({ host: s.e, hn: who, track, queue: [], pos: +b.pos || 0, playing: !!b.playing, ts: Date.now() }), 'EX', JAMTTL);
        presence(c, who);
        res.status(200).json({ code: c }); return;
      }
      case 'jam_put': {
        const j = code && (await getJ('jam:' + code));
        if (!j) { res.status(404).json({ error: 'Jam sudah berakhir' }); return; }
        if (j.host !== s.e) { res.status(403).json({ error: 'Hanya host yang bisa mengubah' }); return; }
        const track = cleanT(b.track) || j.track;
        const queue = Array.isArray(b.queue) ? cleanQ(b.queue) : j.queue || [];
        await rd('SET', 'jam:' + code, JSON.stringify({ ...j, track, queue, pos: +b.pos || 0, playing: !!b.playing, ts: Date.now() }), 'EX', JAMTTL);
        presence(code, who);
        res.status(200).json({ ok: 1 }); return;
      }
      case 'jam_get': {
        const j = code && (await getJ('jam:' + code));
        if (!j) { res.status(404).json({ error: 'Jam tidak ditemukan atau sudah berakhir' }); return; }
        await presence(code, who);
        const [chat, sq, mem] = await Promise.all([lrange('jam:' + code + ':c', 30), lrange('jam:' + code + ':s', 15), members(code)]);
        res.status(200).json({ track: j.track, pos: j.pos, playing: j.playing, ts: j.ts, now: Date.now(), host: j.hn, queue: j.queue || [], chat, sq, mem, isHost: j.host === s.e }); return;
      }
      case 'jam_say': {
        const j = code && (await getJ('jam:' + code));
        if (!j) { res.status(404).json({ error: 'Ruang sudah berakhir' }); return; }
        const text = clip(b.text, 200);
        if (!text) { res.status(400).json({ error: 'Pesan kosong' }); return; }
        const ok = await rd('SET', 'jam:' + code + ':rl:' + crypto.createHash('sha1').update(s.e).digest('hex').slice(0, 12), '1', 'EX', '1', 'NX');
        if (!ok) { res.status(429).json({ error: 'Pelan-pelan, jangan terlalu cepat' }); return; }
        await lpush('jam:' + code + ':c', { n: who, t: text, ts: Date.now(), h: j.host === s.e ? 1 : 0 }, 40);
        res.status(200).json({ ok: 1 }); return;
      }
      case 'jam_add': {
        const j = code && (await getJ('jam:' + code));
        if (!j) { res.status(404).json({ error: 'Ruang sudah berakhir' }); return; }
        const track = cleanT(b.track);
        if (!track) { res.status(400).json({ error: 'Lagu tidak valid' }); return; }
        const cur = await lrange('jam:' + code + ':s', 15);
        if (cur.some((x) => x && x.track && String(x.track.id) === String(track.id))) { res.status(200).json({ ok: 1, dup: 1 }); return; }
        await lpush('jam:' + code + ':s', { track, by: who, ts: Date.now() }, 15);
        res.status(200).json({ ok: 1 }); return;
      }
      case 'jam_sq_rm': {
        const j = code && (await getJ('jam:' + code));
        if (!j) { res.status(404).json({ error: 'Ruang sudah berakhir' }); return; }
        if (j.host !== s.e) { res.status(403).json({ error: 'Hanya host yang bisa mengubah' }); return; }
        const id = clip(b.id, 60), cur = await lrange('jam:' + code + ':s', 15);
        const keep = cur.filter((x) => !(x && x.track && String(x.track.id) === id));
        await rd('DEL', 'jam:' + code + ':s');
        for (const x of keep) await rd('RPUSH', 'jam:' + code + ':s', JSON.stringify(x));
        if (keep.length) await rd('EXPIRE', 'jam:' + code + ':s', JAMX);
        res.status(200).json({ ok: 1 }); return;
      }
      case 'jam_end': {
        const j = code && (await getJ('jam:' + code));
        if (j && j.host === s.e) { await rd('DEL', 'jam:' + code); for (const x of [':c', ':s', ':p']) { try { await rd('DEL', 'jam:' + code + x); } catch (e) { /* abaikan */ } } }
        res.status(200).json({ ok: 1 }); return;
      }
      default: res.status(400).json({ error: 'Aksi tidak dikenal' });
    }
  } catch (e) {
    res.status(502).json({ error: 'Layanan sedang bermasalah' });
  }
};
