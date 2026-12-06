/* Uji Unified Search + Smart Fallback (extra96.js). Jalankan: node test/dz96.js */
const fs = require('fs'), vm = require('vm'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, '..', 'extra96.js'), 'utf8');
let fail = 0;
const ok = (v, m) => { console.log((v ? 'OK   ' : 'GAGAL') + ' ' + m); if (!v) fail++; };
const j = (body, status=200) => Promise.resolve({ ok: status >= 200 && status < 300, status, json: () => Promise.resolve(body) });
async function run() {
  let mode = 'all', calls = 0;
  const base = [
    { id: 'j1', title: 'Shape of You', artist: 'Ed Sheeran', jio: 1, rec: 1 },
    { id: 'd1', title: 'Perfect', artist: 'Ed Sheeran', dz: 1, rec: 1 }
  ];
  const w = { x96Search: null };
  const c = {
    window: w, cfg: { src: 'all' }, hh: x => x,
    srch: async () => mode === 'base-down' ? Promise.reject(new Error('offline')) : (mode === 'radio' ? [] : base.slice()),
    fetch: async u => {
      if (String(u).includes('/api/ytm?q=')) {
        calls++;
        if (mode === 'ytm-down') return j([], 503);
        return j([
          { id: 'abcdefghijk', title: 'Shape Of You', artist: 'Ed Sheeran', d: 230 },
          { id: 'lmnopqrstuv', title: 'Lagu Eksklusif YTM', artist: 'Band Baru', d: 190 }
        ]);
      }
      return j([], 404);
    },
    AbortController: class { constructor(){this.signal={};} abort(){} },
    setTimeout, clearTimeout, Date, encodeURIComponent, String, Array, Object, Promise, Math, RegExp
  };
  vm.createContext(c); vm.runInContext(src, c);
  let out = await c.srch('lagu uji');
  ok(out.length === 3, 'hasil JioSaavn + Deezer + YTM digabung');
  ok(out.some(x => x.jio) && out.some(x => x.dz), 'hasil JioSaavn dan Deezer tetap dipertahankan');
  ok(out.filter(x => x.yt).length === 1 && out.some(x => x.title === 'Lagu Eksklusif YTM'), 'YTM menambah lagu unik dan duplikat Shape of You disaring');
  ok(out.find(x => x.yt).vid === 'lmnopqrstuv', 'lagu YTM disiapkan untuk playback YouTube langsung');
  mode = 'ytm-down';
  out = await c.srch('sumber YTM mati');
  ok(out.length === 2 && out.some(x => x.jio) && out.some(x => x.dz), 'YTM gagal: hasil JioSaavn dan Deezer tetap tampil');
  mode = 'base-down';
  out = await c.srch('katalog utama mati');
  ok(out.length >= 1 && out.every(x => x.yt), 'JioSaavn/Deezer gagal: hasil YTM tetap tampil');
  c.cfg.src = 'radio'; mode = 'radio';
  const before = calls; await c.srch('radio');
  ok(calls === before, 'mode radio tidak memanggil pencarian YTM');
  console.log(fail ? '\nAda uji gagal' : '\nSemua uji lolos');
  process.exit(fail ? 1 : 0);
}
run().catch(e => { console.error(e); process.exit(1); });
