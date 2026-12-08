// POST /api/translate  { tl:"id", lines:["baris 1","baris 2",...] }  ->  { sl:"en", lines:["terjemahan 1","terjemahan 2",...], by:"ai|google|mymemory" }
// Dipakai tombol "Terjemahan" di layar lirik (extra69.js). Jumlah dan urutan baris hasil SELALU sama dengan masukan (baris kosong tetap kosong).
// Urutan penyedia: (1) AI lewat Groq bila GROQ_API_KEY diisi di Vercel (paham bahasa lirik dan idiom), (2) Google Translate publik tanpa key, (3) MyMemory.
// Endpoint publik tak resmi bisa berubah/berhenti kapan saja; kalau semua gagal, aplikasi tetap jalan dan hanya menampilkan "Terjemahan gagal".
const LANG = { id: 'Indonesia', en: 'Inggris', ms: 'Melayu', jw: 'Jawa', su: 'Sunda', ja: 'Jepang', ko: 'Korea', zh: 'Mandarin', 'zh-CN': 'Mandarin', ar: 'Arab', es: 'Spanyol', fr: 'Prancis', de: 'Jerman', pt: 'Portugis', hi: 'Hindi', th: 'Thailand', tr: 'Turki', ru: 'Rusia', it: 'Italia', nl: 'Belanda' };
const LLM_NAME = { id: 'Indonesian', en: 'English', ms: 'Malay', jw: 'Javanese', su: 'Sundanese', ja: 'Japanese', ko: 'Korean', zh: 'Chinese (Simplified)', 'zh-CN': 'Chinese (Simplified)', ar: 'Arabic', es: 'Spanish', fr: 'French', de: 'German', pt: 'Portuguese', hi: 'Hindi', th: 'Thai', tr: 'Turkish', ru: 'Russian', it: 'Italian', nl: 'Dutch' };

async function jfetch(url, opt, ms) {
  const c = new AbortController();
  const t = setTimeout(() => c.abort(), ms || 8000);
  try {
    const r = await fetch(url, { ...(opt || {}), signal: c.signal });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return await r.json();
  } finally { clearTimeout(t); }
}

// ---- 1) Google (gtx, tanpa key): satu baris per permintaan agar pemetaan baris pasti benar ----
async function gOne(text, tl) {
  const u = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=' + encodeURIComponent(tl) + '&dt=t&q=' + encodeURIComponent(text);
  const j = await jfetch(u, { headers: { 'User-Agent': 'Mozilla/5.0' } }, 7000);
  const segs = Array.isArray(j && j[0]) ? j[0] : [];
  const out = segs.map((s) => (s && s[0]) || '').join('').replace(/\s+/g, ' ').trim();
  return { text: out, sl: typeof j[2] === 'string' ? j[2] : '' };
}
// ---- 2) MyMemory (cadangan) ----
async function mOne(text, tl) {
  const u = 'https://api.mymemory.translated.net/get?q=' + encodeURIComponent(text) + '&langpair=' + encodeURIComponent('autodetect|' + tl.split('-')[0]);
  const j = await jfetch(u, {}, 7000);
  const t = j && j.responseData && j.responseData.translatedText;
  if (!t || /MYMEMORY WARNING|INVALID/i.test(t)) throw new Error('mm');
  return { text: String(t).replace(/\s+/g, ' ').trim(), sl: '' };
}
async function pool(items, n, fn) {
  const out = new Array(items.length); let i = 0;
  await Promise.all(Array.from({ length: Math.min(n, items.length) }, async () => {
    while (i < items.length) { const k = i++; out[k] = await fn(items[k], k); }
  }));
  return out;
}
async function perLine(lines, tl, one) {
  let sl = '', fails = 0, done = 0;
  const idx = []; lines.forEach((s, i) => { if (s) idx.push(i); });
  const res = lines.map(() => '');
  await pool(idx, 8, async (i) => {
    try { const r = await one(lines[i], tl); res[i] = r.text; if (!sl && r.sl) sl = r.sl; done++; } catch (e) { fails++; }
  });
  if (!done || fails > idx.length * 0.5) throw new Error('banyak gagal');
  return { sl, lines: res };
}

// ---- 3) AI (Groq, kompatibel OpenAI) ----
async function viaAI(lines, tl) {
  const key = process.env.GROQ_API_KEY;
  if (!key) throw new Error('no key');
  const idx = []; const src = [];
  lines.forEach((s, i) => { if (s) { idx.push(i); src.push(s); } });
  if (!src.length) return { sl: '', lines: lines.slice() };
  const lang = LLM_NAME[tl] || LANG[tl] || tl;
  const body = {
    model: process.env.TRANSLATE_MODEL || 'llama-3.3-70b-versatile',
    temperature: 0.2,
    response_format: { type: 'json_object' },
    messages: [
      { role: 'system', content: 'You translate song lyrics line by line. Keep the meaning, mood and idioms natural, do not censor, do not explain. Reply ONLY with JSON: {"sl":"<ISO code of the source language>","lines":[...]} where "lines" has EXACTLY ' + src.length + ' strings, in the same order, one translation per input line.' },
      { role: 'user', content: 'Translate to ' + lang + ':\n' + JSON.stringify(src) },
    ],
  };
  const j = await jfetch('https://api.groq.com/openai/v1/chat/completions', { method: 'POST', headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' }, body: JSON.stringify(body) }, 20000);
  const o = JSON.parse(j.choices[0].message.content);
  if (!o || !Array.isArray(o.lines) || o.lines.length !== src.length) throw new Error('format AI');
  const out = lines.map(() => '');
  idx.forEach((i, k) => { out[i] = String(o.lines[k] == null ? '' : o.lines[k]).replace(/\s+/g, ' ').trim().slice(0, 300); });
  return { sl: typeof o.sl === 'string' ? o.sl.slice(0, 8) : '', lines: out };
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.status(405).json({ error: 'gunakan POST' }); return; }
  if (!(await require('../api/_rl')(req, res, 'tr', 20, 60))) return;
  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = null; } }
  const tl = String((b && b.tl) || '').slice(0, 8);
  if (!b || !Array.isArray(b.lines) || !/^[a-z]{2,3}(-[A-Za-z]{2,4})?$/.test(tl)) { res.status(400).json({ error: 'permintaan tidak valid' }); return; }
  const lines = b.lines.slice(0, 150).map((s) => String(s == null ? '' : s).replace(/\s+/g, ' ').trim().slice(0, 200));
  if (!lines.some(Boolean)) { res.status(200).json({ sl: '', lines, by: 'none' }); return; }
  const tries = [['ai', viaAI], ['google', (l, t) => perLine(l, t, gOne)], ['mymemory', (l, t) => perLine(l, t, mOne)]];
  let last = '';
  for (const [by, fn] of tries) {
    try {
      const r = await fn(lines, tl);
      if (r && Array.isArray(r.lines) && r.lines.length === lines.length) { res.status(200).json({ sl: r.sl || '', lines: r.lines, by }); return; }
    } catch (e) { last = String(e && e.message || e); }
  }
  res.status(502).json({ error: 'terjemahan gagal', detail: last.slice(0, 80) });
};
module.exports._t = { gOne, perLine, viaAI };
