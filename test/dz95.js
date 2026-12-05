/* Uji cadangan lagu katalog (extra95.js): YouTube mati, JioSaavn longgar harus menolong; lagu yang memang tidak ada tetap gagal. */
const { JSDOM, VirtualConsole } = require('jsdom');
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const bundle = fs.readFileSync(path.join(root, 'loopify.js'), 'utf8').replace(/<\/script>/g, '<\\/script>');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8').replace(/<script src="loopify.js"><\/script>/, () => '<script>' + bundle + '</script>');
const errs = []; const vc = new VirtualConsole(); vc.on('jsdomError', (e) => errs.push((e.detail && e.detail.message) || e.message));
let mode = 'jio';
const dom = new JSDOM(html, {
  url: 'http://localhost/', runScripts: 'dangerously', pretendToBeVisual: true, virtualConsole: vc,
  beforeParse(w) {
    w.matchMedia = () => ({ matches: false, addListener() {}, addEventListener() {} });
    w.HTMLCanvasElement.prototype.getContext = () => null;
    w.HTMLMediaElement.prototype.play = () => Promise.resolve(); w.HTMLMediaElement.prototype.pause = () => {};
    const J = (o, ok = true, st = 200) => Promise.resolve({ ok, status: st, json: () => Promise.resolve(o) });
    w.fetch = (u) => {
      u = String(u);
      if (u.includes('/api/yt-music') || u.includes('/api/yt-search')) {
        if (mode === 'yt') { const q = decodeURIComponent(u.split('q=')[1].split('&')[0]); return J(/audio$/.test(q) ? [{ id: 'abcdefghijk', title: 'Hati Hati di Jalan Tulus audio', artist: 'Tulus' }] : []); }
        return J({ error: 'kuota' }, false, 429);
      }
      if (u.includes('action=search')) return J(mode !== 'jio' ? [] : [{ id: 'j1', title: 'Hati-Hati di Jalan', artist: 'Tulus' }, { id: 'j2', title: 'Lagu Lain', artist: 'X' }]);
      if (u.includes('action=stream')) return J({ url: 'https://aac.saavncdn.com/1/x_160.mp4' });
      return Promise.reject(new Error('offline'));
    };
  },
});
const w = dom.window; let fail = 0;
const ok = (c, m) => { console.log((c ? 'OK    ' : 'GAGAL ') + m); if (!c) fail++; };
setTimeout(async () => {
  ok(typeof w.x95 === 'object', 'extra95 termuat');
  ok(w.x95.clean('Hati-Hati di Jalan (From "Film") - Remastered 2020') === 'Hati-Hati di Jalan', 'judul dirapikan');
  ok(w.x95.jac('hati hati di jalan', 'Hati-Hati di Jalan') === 1, 'kemiripan judul mengabaikan tanda baca');
  w.eval("window.__t1={id:'d1',dz:1,rec:1,title:'Hati-Hati di Jalan (Official Video)',artist:'Tulus'};");
  mode = 'jio'; let r = await w.eval('resolveRec(window.__t1)');
  ok(r === true && /saavncdn/.test(w.__t1.url) && w.__t1.jio === 1, 'YouTube mati: JioSaavn longgar menolong');
  w.eval("window.__t2={id:'d2',dz:1,rec:1,title:'Hati-Hati di Jalan',artist:'Tulus'};");
  mode = 'yt'; r = await w.eval('resolveRec(window.__t2)');
  ok(r === true && w.__t2.vid === 'abcdefghijk', 'JioSaavn kosong: variasi kata kunci YouTube menolong');
  w.eval("window.__t3={id:'d3',dz:1,rec:1,title:'Lagu Yang Tidak Ada',artist:'Nama Asing'};");
  mode = 'none'; r = await w.eval('resolveRec(window.__t3)');
  ok(r === false && !w.__t3.url && !w.__t3.vid, 'lagu yang memang tidak ada tetap gagal (lanjut ke berikutnya)');
  ok(errs.length === 0, 'tidak ada error' + (errs.length ? ': ' + errs[0] : ''));
  console.log(fail ? '\nAda uji gagal' : '\nSemua uji lolos'); process.exit(fail ? 1 : 0);
}, 1200);
