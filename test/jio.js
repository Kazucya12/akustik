/* Uji sumber lagu: hanya JioSaavn (YouTube, Deezer, iTunes sudah dihapus). Jalankan: node test/jio.js */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
let fail = 0;
const ok = (c, m) => { console.log((c ? 'OK   ' : 'GAGAL') + ' ' + m); if (!c) fail++; };
(async () => {
  new vm.Script(fs.readFileSync(path.join(root, 'loopify.js'), 'utf8'));
  ok(true, 'loopify.js tidak ada salah sintaks');

  require.cache[require.resolve('../api/_rl.js')] = { id: 'rl', loaded: true, exports: async () => true };
  const api = require('../api/artist.js');
  const call = (q) => new Promise((done) => api({ url: '/api/artist?' + q, headers: {} }, { setHeader() {}, status() { return { json: done }; } }));
  ok((await call('dsearch=a')).length === 0, 'katalog Deezer dijawab kosong');
  ok((await call('radio=a')).same.length === 0, 'radio artis Deezer dijawab kosong');
  ok((await call('asearch=a')).length === 0, 'album iTunes dijawab kosong');

  const calls = [];
  const c = { Response, hh: () => 1, cur: null, toast() {}, vFromSong() {}, ytSearch: 0, resolveRec: 0 };
  c.window = c;
  c.fetch = async (u) => { calls.push(u); return new Response(JSON.stringify(u.includes('action=stream') ? { url: 'https://a.example/x.m4a' } : [{ id: '1', title: 'A', artist: 'B' }])); };
  vm.createContext(c);
  vm.runInContext(fs.readFileSync(path.join(root, 'extra100.js'), 'utf8'), c);
  const list = await c.ytSearch('a');
  ok(list.length === 1 && list[0].jio === 1, 'pencarian memakai JioSaavn');
  ok((await c.resolveRec(list[0])) === true && /^https:/.test(list[0].url), 'lagu mendapat alamat audio');
  await c.fetch('/api/yt-music?q=x');
  ok(calls.every((u) => u.startsWith('/api/jiosaavn')), 'tidak ada permintaan ke YouTube');
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
