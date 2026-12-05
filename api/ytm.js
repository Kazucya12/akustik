// /api/ytm  -> lagu dari YouTube Music (tanpa YOUTUBE_API_KEY, tanpa kuota harian).
//   ?related=VIDEOID   lagu terkait / "radio" dari sebuah lagu   -> [{ id, title, artist, d }]
//   ?q=kata kunci      pencarian khusus lagu                      -> [{ id, title, artist, d }]
//   ?like=artis judul  cari lagunya lalu ambil lagu terkaitnya    -> [{ id, title, artist, d }]
// Memakai permintaan web YouTube Music (tidak resmi, sama seperti pustaka ytmusicapi) tanpa dependensi.
// Gagal-aman: kalau YouTube mengubah bentuk datanya, jawaban kosong [] (klien lanjut ke cara lama).
const rl = require('./_rl');

const BASE = 'https://music.youtube.com/youtubei/v1/';
const SONGS = 'EgWKAQIIAWoMEA4QChADEAQQCRAF';          // filter "songs" (dari ytmusicapi)
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:128.0) Gecko/20100101 Firefox/128.0';

const g = (o, ...p) => { for (const k of p) { if (o == null) return undefined; o = o[k]; } return o; };
const ctx = () => ({ context: { client: { clientName: 'WEB_REMIX', clientVersion: '1.' + new Date().toISOString().slice(0, 10).replace(/-/g, '') + '.01.00', hl: 'id', gl: 'ID' }, user: {} } });

async function yt(endpoint, body) {
  const c = new AbortController();
  const t = setTimeout(() => c.abort(), 8000);
  try {
    const r = await fetch(BASE + endpoint + '?prettyPrint=false', {
      method: 'POST', signal: c.signal,
      headers: { 'content-type': 'application/json', 'user-agent': UA, origin: 'https://music.youtube.com', accept: '*/*' },
      body: JSON.stringify(Object.assign(ctx(), body)),
    });
    if (!r.ok) throw new Error('ytm ' + r.status);
    return await r.json();
  } finally { clearTimeout(t); }
}

const secs = (s) => { const m = /^(?:(\d+):)?(\d{1,2}):(\d{2})$/.exec(String(s || '').trim()); return m ? (+(m[1] || 0)) * 3600 + (+m[2]) * 60 + (+m[3]) : 0; };
// nama artis = teks sebelum pemisah " • "
const artistOf = (runs) => {
  const out = [];
  for (const r of runs || []) { if (/^\s*[•·]\s*$/.test(r.text)) break; out.push(r.text); }
  return out.join('').replace(/\s+/g, ' ').trim();
};
const mk = (id, title, artist, d) => (id && title ? { id, title: String(title).slice(0, 200), artist: String(artist || '').slice(0, 100), d: d || undefined } : null);

function parseWatch(j) {
  const tabs = g(j, 'contents', 'singleColumnMusicWatchNextResultsRenderer', 'tabbedRenderer', 'watchNextTabbedResultsRenderer', 'tabs');
  const items = g(tabs, 0, 'tabRenderer', 'content', 'musicQueueRenderer', 'content', 'playlistPanelRenderer', 'contents') || [];
  const out = [];
  for (let it of items) {
    it = g(it, 'playlistPanelVideoWrapperRenderer', 'primaryRenderer') || it;
    const d = it.playlistPanelVideoRenderer;
    if (!d || d.unplayableText) continue;
    const vt = g(d, 'navigationEndpoint', 'watchEndpoint', 'watchEndpointMusicSupportedConfigs', 'watchEndpointMusicConfig', 'musicVideoType');
    if (vt && !/_(ATV|OMV)$/.test(vt)) continue;          // hanya audio resmi / klip resmi, bukan unggahan pengguna
    const x = mk(d.videoId, g(d, 'title', 'runs', 0, 'text'), artistOf(g(d, 'longBylineText', 'runs')), secs(g(d, 'lengthText', 'runs', 0, 'text')));
    if (x) out.push(x);
  }
  return out;
}

function parseSearch(j) {
  const secs0 = g(j, 'contents', 'tabbedSearchResultsRenderer', 'tabs', 0, 'tabRenderer', 'content', 'sectionListRenderer', 'contents') || [];
  const out = [];
  for (const s of secs0) {
    for (const it of g(s, 'musicShelfRenderer', 'contents') || []) {
      const d = it.musicResponsiveListItemRenderer;
      if (!d) continue;
      const cols = d.flexColumns || [];
      const runs = (i) => g(cols, i, 'musicResponsiveListItemFlexColumnRenderer', 'text', 'runs') || [];
      const sub = runs(1);
      const last = sub.length ? sub[sub.length - 1].text : '';
      const id = g(d, 'playlistItemData', 'videoId') || g(d, 'overlay', 'musicItemThumbnailOverlayRenderer', 'content', 'musicPlayButtonRenderer', 'playNavigationEndpoint', 'watchEndpoint', 'videoId');
      const x = mk(id, g(runs(0), 0, 'text'), artistOf(sub), secs(last));
      if (x) out.push(x);
    }
  }
  return out;
}

async function related(id) {
  const j = await yt('next', { videoId: id, playlistId: 'RDAMVM' + id, isAudioOnly: true, enablePersistentPlaylistPanel: true, tunerSettingValue: 'AUTOMIX_SETTING_NORMAL' });
  return parseWatch(j).filter((x) => x.id !== id);
}
const search = async (q) => parseSearch(await yt('search', { query: q, params: SONGS }));

module.exports = async (req, res) => {
  try {
    if (!(await rl.limit(req, res, 'ytm', 60, 60))) return;
    const u = new URL(req.url, 'http://x');
    const id = (u.searchParams.get('related') || '').trim();
    const q = (u.searchParams.get('q') || '').trim().slice(0, 150);
    const like = (u.searchParams.get('like') || '').trim().slice(0, 150);
    let out = [];
    if (id) { if (!/^[\w-]{11}$/.test(id)) { res.status(400).json({ error: 'id tidak valid' }); return; } out = await related(id); }
    else if (like) { const first = (await search(like))[0]; if (first) out = await related(first.id); }
    else if (q) out = await search(q);
    else { res.status(400).json({ error: 'butuh related, like, atau q' }); return; }
    res.setHeader('Cache-Control', out.length ? 'public, s-maxage=21600, stale-while-revalidate=86400' : 'no-store');
    res.status(200).json(out.slice(0, 40));
  } catch (e) {
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json([]);                            // gagal-aman: klien memakai cara lama
  }
};
