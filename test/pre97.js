/* Uji pra-muat antrean (extra97.js). Jalankan: node test/pre97.js */
const fs = require('fs'), vm = require('vm'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, '..', 'extra97.js'), 'utf8');
let fail = 0;
const ok = (v, m) => { console.log((v ? 'OK   ' : 'GAGAL') + ' ' + m); if (!v) fail++; };
function mk(over) {
  const made = [], resolved = [], links = [];
  const T = (id, o) => Object.assign({ id, title: id, artist: 'A', url: 'https://cdn/' + id + '.mp3' }, o || {});
  const c = Object.assign({
    q: [T('a'), T('b'), T('c'), T('d')], qi: 0, shuf: false, rep: 0, lists: {},
    act: { paused: false, duration: 200, currentTime: 100 }, yAct: {},
    Audio: class { constructor() { this.preload = ''; made.push(this); } removeAttribute() {} load() {} },
    resolveRec: (t) => { resolved.push(t.id); t.url = 'https://cdn/' + t.id + '.mp3'; return Promise.resolve(true); },
    ytLoad: () => { c._yt = (c._yt || 0) + 1; },
    navigator: { connection: {} }, setInterval: () => 0, clearTimeout, setTimeout,
    MutationObserver: class { observe() {} }, Promise, Map, WeakSet, Math, isFinite, Date: { now: () => c._now },
    document: { getElementById: () => null, querySelector: () => null, head: { appendChild: (l) => links.push(l.href) }, createElement: () => ({}) }
  }, over || {});
  c._now = 0; c.cur = c.q[c.qi]; c.window = c; c.window.window = c; c.made = made; c.resolved = resolved; c.links = links;
  vm.createContext(c); vm.runInContext(src, c); return c;
}
(async () => {
  let c = mk(); c.x97Tick(); c._now = 3000; c.x97Tick();
  ok(c.made.length === 0, 'baru 3 detik (mungkin lompat-lompat): belum menyiapkan apa pun');
  c._now = 9000; c.x97Tick();
  ok(c.made.length === 1 && c.made[0].preload === 'metadata', 'setelah 8 detik diputar: lagu berikutnya disiapkan ringan (metadata)');
  c = mk(); c.act.currentTime = 170; c.x97Tick();
  ok(c.made.length === 2, '30 detik terakhir: dua lagu ke depan disiapkan');
  ok(c.made[0].preload === 'auto' && c.made[1].preload === 'metadata', 'yang berikutnya dimuat penuh, yang kedua hanya koneksinya');
  c = mk(); c.act.currentTime = 100; c.x97Tick(); c.act.currentTime = 170; c.x97Tick(); c.x97Tick();
  ok(c.made.length === 2, 'tidak membuat objek ganda untuk lagu yang sama');
  c = mk({ navigator: { connection: { saveData: true } } }); c.act.currentTime = 170; c.x97Tick();
  ok(c.made.length === 0, 'mode hemat data: tidak memuat lebih awal');
  c = mk({ shuf: true }); c.act.currentTime = 170; c.x97Tick();
  ok(c.made.length === 0, 'mode acak: tidak menebak lagu berikutnya');
  c = mk({ rep: 2 }); c.act.currentTime = 170; c.x97Tick();
  ok(c.made.length === 0, 'ulang satu lagu: tidak memuat lagu lain');
  c = mk(); c.q[3].url = ''; c.q[3].rec = 1; c.qi = 2; c.cur = c.q[2]; c.act.currentTime = 10; c.x97Tick(); c._now = 9000; c.x97Tick(); await Promise.resolve(); await Promise.resolve();
  ok(c.resolved.join() === 'd', 'lagu rekomendasi berikutnya dicarikan sumbernya sejak lagu mulai');
  c.x97Tick(); await Promise.resolve();
  ok(c.resolved.length === 1, 'pencarian sumber tidak diulang');
  c = mk(); c.qi = 3; c.cur = c.q[3]; c.act.currentTime = 170; c.x97Tick();
  ok(c.made.length === 0, 'lagu terakhir tanpa ulang semua: tidak ada yang disiapkan');
  c = mk({ q: [{ id: 'y1', yt: 1, vid: 'abc' }, { id: 'y2', yt: 1, vid: 'def' }] }); c.cur = c.q[0]; c.x97Tick();
  ok(c.links.length === 2 && c._yt === 1, 'antrean YouTube: preconnect dan skrip pemutar disiapkan sekali');
  c = mk(); for (let i = 0; i < 8; i++) { c.q.push({ id: 'z' + i, url: 'https://cdn/z' + i + '.mp3' }); }
  for (let i = 0; i < 10; i++) { c.qi = i % 6; c.cur = c.q[c.qi]; c.act.currentTime = 170; c.x97Tick(); }
  ok(true, 'ganti-ganti lagu tidak error');
  console.log(fail ? '\n' + fail + ' uji gagal' : '\nSemua uji lolos'); process.exit(fail ? 1 : 0);
})();
