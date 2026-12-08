/* Uji Fitur Musik v6.9 (extra99.js): hub, Kenali Lagu (mikrofon -> /api/identify), Personality, Universe, Journal, Time Machine. Jalankan: node test/x99.js */
const { JSDOM, VirtualConsole } = require('jsdom');
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const bundle = fs.readFileSync(path.join(root, 'loopify.js'), 'utf8').replace(/<\/script>/g, '<\\/script>');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8').replace(/<script src="loopify.js"><\/script>/, () => '<script>' + bundle + '</script>');
const errs = [], calls = [];
const vc = new VirtualConsole(); vc.on('jsdomError', (e) => errs.push((e.detail && e.detail.message) || e.message));
const ctxStub = new Proxy({}, { get: (t, k) => (k === 'measureText' ? () => ({ width: 10 }) : k === 'createLinearGradient' ? () => ({ addColorStop() {} }) : typeof k === 'string' ? () => {} : undefined), set: () => true });
const day = (n) => { const d = new Date(Date.now() - n * 864e5); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const pd = {}; [0, 1, 2, 3, 40].forEach((n, i) => { pd[day(n)] = { t: 3000, pl: { s1: { s: 900, t: 'Lathi', a: 'Weird Genius', n: 4 }, s2: { s: 600, t: 'Hati-Hati di Jalan', a: 'Tulus', n: 3 }, s3: { s: 500, t: 'Bumi Manusia', a: 'Juicy Luicy', n: 2 }, s4: { s: 400, t: 'Lagu Koplo Remix', a: 'Denny Caknan', n: 2 } }, ar: { 'Weird Genius': 900, Tulus: 600, 'Juicy Luicy': 500, 'Denny Caknan': 400, 'Hindia': 300, 'Raisa': 300 }, h: { 23: 1500, 1: 800, 20: 700 }, g: i % 2 ? { 'Dangdut/Koplo': 1200, Pop: 800 } : { 'EDM/Remix': 1500, Pop: 600 } }; });
const dom = new JSDOM(html, { url: 'http://localhost/', runScripts: 'dangerously', pretendToBeVisual: true, virtualConsole: vc,
  beforeParse(w) {
    w.localStorage.setItem('ma_pd93', JSON.stringify(pd));
    w.matchMedia = () => ({ matches: false, addListener() {}, addEventListener() {} }); w.HTMLCanvasElement.prototype.getContext = () => ctxStub; w.HTMLCanvasElement.prototype.toBlob = function (cb) { cb(new w.Blob(['x'], { type: 'image/png' })); }; w.URL.createObjectURL = () => 'blob:x'; w.HTMLAnchorElement.prototype.click = function () { calls.push(['download', this.download]); };
    w.HTMLMediaElement.prototype.play = () => Promise.resolve(); w.HTMLMediaElement.prototype.pause = () => {};
    w.fetch = (u, o) => { calls.push([String(u), o]); if (/\/api\/identify/.test(u)) return Promise.resolve({ status: 200, json: async () => ({ found: true, title: 'Lathi', artist: 'Weird Genius', album: 'Lathi', year: '2020', img: '' }) }); return Promise.reject(new Error('offline')); };
  } });
let fail = 0; const ok = (c, m) => { console.log((c ? 'OK   ' : 'GAGAL') + ' ' + m); if (!c) fail++; };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  await sleep(700);
  const w = dom.window, d = w.document, sp = () => d.getElementById('sp');
  ok(errs.length === 0, 'tidak ada error saat memuat' + (errs.length ? ': ' + errs[0] : ''));
  ok(typeof w.goHub99 === 'function' && typeof w.x93genre === 'function' && typeof w.x93agg === 'function', 'fungsi hub dan data statistik tersedia');
  w.goHub99(); ok(sp().classList.contains('on') && sp().querySelectorAll('.x99c').length === 8, 'Hub: 8 kartu fitur (5 baru + AI DJ, Pencapaian, Ruang)');
  /* Time Machine */
  w.eval("ytSearch=async function(q){return [{id:'y'+q.length+'a',title:'Lagu '+q,artist:'Artis',yt:1,vid:'abcdefghijk',img:''},{id:'y'+q.length+'b',title:'Dua '+q,artist:'Artis',yt:1,vid:'abcdefghijl',img:''}]}");
  w.goTm99(); ok(sp().querySelectorAll('.x99dec button').length === 6, 'Time Machine: 6 pilihan dekade');
  ok(w.x99test.tmQueries().join('|') === 'lagu hits 90an indonesia|lagu nostalgia 90an terpopuler', 'kata kunci 90-an Indonesia');
  w.x99tr('gl'); ok(/90s hits/.test(w.x99test.tmQueries()[0]), 'kata kunci 90-an global');
  w.x99tr('id'); w.x99td('00'); w.document.getElementById('x99y').value = '1997'; await w.x99tg();
  ok(sp().querySelectorAll('#x99tl .rw').length >= 2, 'daftar lagu muncul untuk tahun 1997'); ok(/tahun 1997/.test(w.x99test.tmQueries()[0]), 'tahun spesifik dipakai sebagai kata kunci');
  w.document.getElementById('x99y').value = '1500'; await w.x99tg(); ok(/Tahun harus antara/.test(d.getElementById('x99tl').textContent), 'tahun di luar jangkauan ditolak');
  /* Personality */
  w.goPers99(); const hero = sp().querySelector('.x99hero h2');
  ok(hero && hero.textContent.length > 3, 'Personality: arketipe tampil (' + (hero && hero.textContent) + ')'); ok(sp().querySelectorAll('.x99bar').length === 4, 'Personality: 4 sifat dengar'); ok(/Perubahan selera/.test(sp().textContent), 'Personality: bagian perubahan selera (bulan ini vs bulan lalu)');
  w.x99psh(); ok(errs.length === 0, 'kartu bagikan dibuat tanpa error');
  /* Universe */
  w.goUni99(); ok(!!d.getElementById('x99uc'), 'Universe: kanvas ada');
  const ud = w.x99test.uniData(); const kinds = ud.nodes.reduce((m, n) => (m[n.k] = (m[n.k] || 0) + 1, m), {});
  ok(kinds.g >= 2 && kinds.a >= 4 && kinds.s >= 4 && ud.links.length >= 6, 'Universe: genre ' + kinds.g + ', artis ' + kinds.a + ', lagu ' + kinds.s + ', tautan ' + ud.links.length);
  ok(ud.nodes.every((n) => isFinite(n.r) && n.r > 0), 'Universe: ukuran node valid');
  await sleep(150); ok(errs.length === 0, 'Universe: animasi berjalan tanpa error');
  /* Journal */
  w.goJrn99(); ok(sp().querySelectorAll('.x99chips button').length >= 6, 'Journal: pilihan suasana');
  w.x99jm('tenang'); d.getElementById('x99jn').value = 'Hujan sore, lagunya pas.'; w.x99jt('Hujan sore, lagunya pas.'); w.x99js();
  ok(sp().querySelectorAll('.x99je').length === 1 && /Hujan sore/.test(sp().textContent), 'Journal: catatan tersimpan dan tampil');
  ok(JSON.parse(w.localStorage.getItem('ma_x99j')).length === 1, 'Journal: tersimpan di perangkat');
  w.goJrn99(); w.x99js(); ok(/Tulis sesuatu/.test(sp().textContent) && JSON.parse(w.localStorage.getItem('ma_x99j')).length === 1, 'Journal: catatan kosong ditolak');
  /* toWav */
  const ch = []; for (let i = 0; i < 12; i++) { const a = new w.Float32Array(4096); for (let k = 0; k < 4096; k++) a[k] = Math.sin(k / 20) * 0.3; ch.push(a); }
  const wav = w.x99test.toWav(ch, 48000), dv = new DataView(wav.buffer, wav.byteOffset, wav.byteLength);
  ok(String.fromCharCode(wav[0], wav[1], wav[2], wav[3]) === 'RIFF' && dv.getUint32(24, true) === 16000 && wav.length === 44 + Math.floor(12 * 4096 / 3) * 2, 'WAV 16 kHz mono 16-bit valid');
  /* Kenali Lagu: izin ditolak */
  Object.defineProperty(w.navigator, 'mediaDevices', { configurable: true, value: { getUserMedia: () => Promise.reject(Object.assign(new Error('x'), { name: 'NotAllowedError' })) } });
  w.goId99(); w.x99rec(); await sleep(30); ok(/Izin mikrofon ditolak/.test(d.getElementById('x99st').textContent), 'Kenali Lagu: izin ditolak -> petunjuk jelas');
  /* Kenali Lagu: alur penuh dengan mikrofon palsu */
  let pr = null, stopped = 0;
  Object.defineProperty(w.navigator, 'mediaDevices', { configurable: true, value: { getUserMedia: () => Promise.resolve({ getTracks: () => [{ stop() { stopped++; } }] }) } });
  w.AudioContext = function () { this.sampleRate = 48000; this.state = 'running'; this.destination = {}; this.createMediaStreamSource = () => ({ connect() {}, disconnect() {} }); this.createScriptProcessor = () => (pr = { connect() {}, disconnect() {} }); this.createGain = () => ({ gain: { value: 1 }, connect() {}, disconnect() {} }); this.close = () => {}; this.resume = () => {}; };
  w.goId99(); w.x99rec(); await sleep(30);
  ok(!!pr && /Mendengarkan/.test(d.getElementById('x99st').textContent), 'Kenali Lagu: mulai merekam');
  const feed = () => pr.onaudioprocess({ inputBuffer: { getChannelData: () => ch[0] } });
  feed(); feed(); await sleep(3100); feed(); w.x99rec(); await sleep(60);
  const idc = calls.filter((c) => /\/api\/identify/.test(c[0]))[0];
  ok(!!idc && idc[1].method === 'POST' && JSON.parse(idc[1].body).mime === 'audio/wav' && JSON.parse(idc[1].body).audio.length > 3000, 'rekaman WAV dikirim ke /api/identify');
  ok(stopped >= 1, 'mikrofon dimatikan setelah merekam');
  ok(/Lathi/.test(d.getElementById('x99out').textContent) && d.querySelectorAll('#x99out .x99act button').length === 3, 'hasil dikenali tampil dengan tombol Putar / Jurnal / Kenali lagi');
  ok(JSON.parse(w.localStorage.getItem('ma_x99i'))[0].title === 'Lathi', 'riwayat dikenali tersimpan');
  w.x99jr(0); ok(/Mengenali lagu ini/.test(d.getElementById('x99jn').value) && /Lathi/.test(sp().textContent), 'tombol Jurnal membawa lagu ke formulir');
  /* hening */
  w.goId99(); pr = null; w.x99rec(); await sleep(30); const z = new w.Float32Array(4096); pr.onaudioprocess({ inputBuffer: { getChannelData: () => z } }); await sleep(3100); pr.onaudioprocess({ inputBuffer: { getChannelData: () => z } }); w.x99rec(); await sleep(30);
  ok(/Tidak ada suara/.test(d.getElementById('x99st').textContent), 'rekaman hening tidak dikirim ke server');
  /* pindah halaman saat merekam */
  w.goId99(); pr = null; w.x99rec(); await sleep(30); const before = stopped; w.goHub99(); ok(stopped > before, 'meninggalkan halaman menghentikan mikrofon');
  ok(errs.length === 0, 'tidak ada error selama pengujian' + (errs.length ? ': ' + errs[0] : ''));
  console.log(fail ? '\n' + fail + ' pengujian gagal' : '\nSemua pengujian lolos'); process.exit(fail ? 1 : 0);
})();
