/* Uji v6.2: inti pencarian (searchcore.js) dan pendukungnya (extra91.js). Tanpa jsdom, hanya Node.
   Jalankan: node test/search91.js */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = path.join(__dirname, '..');
const S = require(path.join(root, 'searchcore.js'));
let fail = 0;
const ok = (c, m) => { console.log((c ? 'OK   ' : 'GAGAL') + ' ' + m); if (!c) fail++; };
const near = (a, b, e = 1e-6) => Math.abs(a - b) <= e;

/* ---------- A. tingkatan skor lama tidak boleh bergeser ---------- */
ok(S.score('dilema', 'Dilema') === 100, 'judul persis = 100');
ok(S.score('dilem', 'Dilema') === 86, 'awalan judul = 86');
ok(S.score('hati', 'Jalan Hati Kecil') === 72, 'awalan kata di tengah = 72');
ok(S.score('ilem', 'Dilema') === 58, 'potongan di dalam kata = 58');
ok(S.score('hati jalan', 'Hati-Hati di Jalan') >= 52, 'semua kata awalan = 52 ke atas');
ok(S.score('zzzz', 'Dilema') === 0, 'tidak ada kemiripan = 0');
ok(S.score('', 'Dilema') === 0 && S.score('a', '') === 0, 'kosong = 0');
ok(S.norm('  Héllo,  Dünya!! ') === 'hello dunya', 'norm membuang aksen dan tanda baca');

/* ---------- B. typo per kata dan ejaan lama/fonetik ---------- */
ok(S.score('dilma', 'Dilema') >= 44, 'typo tengah kata ("dilma") masih cocok');
ok(S.score('swfit', 'Taylor Swift') >= 44, 'huruf tertukar ("swfit") cocok dengan kata kedua');
ok(S.score('hatii hati', 'Hati-Hati di Jalan') >= 70, 'huruf dobel diabaikan secara fonetik');
ok(S.score('soerabaja', 'Surabaya') >= 40, 'ejaan lama oe/j');
ok(S.score('djarum super', 'Jarum Super') >= 80, 'dj = j');
ok(S.score('fotografi', 'Photografi') >= 80 && S.phon('Phone') === 'fone', 'ph = f');
ok(S.score('abc', 'xyz qrs') === 0, 'kata beda total tetap 0 (tidak asal cocok)');
ok(S.wordSim('ab', 'abc') === .9 && S.wordSim('abc', 'abd') === 0, 'kata pendek: awalan boleh, typo tidak');

/* ---------- C. judul + artis digabung ---------- */
const a = S.scoreTA('tulus hati hati', 'Hati-Hati di Jalan', 'Tulus');
const b = S.scoreTA('tulus hati hati', 'Hati-Hati', 'Orang Lain');
ok(a > 70 && a > b + 25, 'kata kunci terbagi judul+artis menang jauh atas judul saja (' + a.toFixed(1) + ' vs ' + b.toFixed(1) + ')');
ok(S.scoreTA('mahalini', 'Sisa Rasa', 'Mahalini') >= 50, 'nama artis saja tetap relevan');
ok(S.scoreTA('dilema', 'Dilema', 'Siapa Saja') === 100, 'judul persis tetap 100');

/* ---------- D. sampah ---------- */
let j = S.junk('dilema', 'Dilema (Slowed + Reverb)');
ok(j.pen >= 12 && j.tags.includes('slowed'), 'slowed + reverb dihukum');
ok(S.junk('dilema slowed', 'Dilema (Slowed)').pen === 0, 'tidak dihukum bila memang diminta');
ok(S.junk('x', 'Alive Again').pen === 0, '"Alive" tidak dianggap "live"');
ok(S.junk('dilema', 'Dilema (Cover Akustik)').pen === 8, 'cover = penalti sedang');
ok(S.junk('dilema', 'Dilema (Akustik)').pen === 0, 'akustik tidak dihukum (aplikasi ini justru untuk akustik)');
j = S.junk('tulus', 'Tulus FULL ALBUM 2022');
ok(j.album && j.pen === 10, 'FULL ALBUM ditandai album penuh');
j = S.junk('tulus full album', 'Tulus FULL ALBUM 2022');
ok(!j.album && j.pen === 0, 'album penuh tidak dihukum bila diminta');

/* ---------- E. bahasa dan durasi ---------- */
ok(S.langGroup({ title: 'a', artist: 'b' }, { detect: () => 'su' }) === 'id', 'Sunda masuk kelompok Indonesia');
ok(S.langGroup({ title: 'a', artist: 'b' }, { guess: () => 'jw', detect: () => 'id' }) === 'jw', 'guess didahulukan, Jawa');
ok(S.langGroup({ title: 'a', artist: 'b' }, { detect: () => 'ko' }) === 'xx', 'Korea = luar negeri');
ok(S.langGroup({ title: 'a', artist: 'b' }, { detect: () => '' }) === '' && S.langGroup({}, null) === '', 'tidak diketahui = kosong (lolos filter)');
ok(S.durOk({ d: 300 }, 360) && !S.durOk({ d: 900 }, 360) && S.durOk({}, 360) && S.durOk({ d: 900 }, 0), 'filter durasi: tanpa data durasi tetap lolos');

/* ---------- F. lirik ---------- */
ok(S.lineHit('Aku sayang kamu selamanya', 'sayang kamu'), 'baris lirik memuat frasa');
ok(S.lineHit('aku akan selalu mencintaimu sampai akhir', 'selalu mencintai sampai akhir waktu'), 'cocok 80% kata (kueri 4+ kata)');
ok(!S.lineHit('lagu tentang hujan', 'sayang kamu selalu'), 'baris tak terkait tidak cocok');
ok(S.hiLine('Aku sayang kamu', 'sayang kamu') === 'Aku <b>sayang</b> <b>kamu</b>', 'kata kunci ditebalkan');
ok(S.hiLine('a <i>x</i> & "y"', 'x') === 'a &lt;i&gt;<b>x</b>&lt;/i&gt; &amp; &quot;y&quot;', 'HTML di baris lirik di-escape, hanya kata cocok yang ditebalkan');
ok(!/<(?!\/?b>)/.test(S.hiLine('<img src=x onerror=alert(1)> kamu', 'kamu')), 'tidak ada tag selain <b> yang lolos');
const long = 'satu dua tiga empat lima enam tujuh delapan sembilan sepuluh sebelas dua belas tiga belas empat belas lima belas sayang kamu selalu';
const hl = S.hiLine(long, 'sayang kamu');
ok(hl.startsWith('…') && hl.includes('<b>sayang</b>') && hl.length < 200, 'baris panjang dipotong di sekitar kata cocok');

/* ---------- G. riwayat cerdas ---------- */
ok(JSON.stringify(S.rankHistory(['a', 'b', 'c'], { b: { n: 5 } }).map((x) => x.s)) === '["b","a","c"]', 'sering dipakai naik di atas yang cuma terbaru');
ok(JSON.stringify(S.rankHistory(['a', 'b', 'c'], {}).map((x) => x.i)) === '[0,1,2]', 'tanpa frekuensi urutan = terbaru dulu');
const R = S.rankHistory(['x', 'y'], { y: { n: 9 } });
ok(R.find((o) => o.s === 'y').i === 1, 'indeks asli dipertahankan untuk hapus/ketuk');
let f = {};
for (let i = 0; i < 70; i++) f = S.bumpFreq(f, 'kata ' + i, i);
ok(Object.keys(f).length === 60 && !f['kata 0'] && f['kata 69'], 'frekuensi dibatasi 60 entri, yang tertua dibuang');
f = S.bumpFreq({}, 'Dilema!'); f = S.bumpFreq(f, 'dilema');
ok(f.dilema.n === 2, 'kunci frekuensi memakai norm');
const T = S.topFromStats({ ar: { Tulus: 900, 'Lirik X': 500, Mahalini: 200, kecil: 10 }, pl: { a: { t: 'Hati', a: 'T', n: 5 }, b: { t: 'Sekali', a: 'T', n: 1 } } });
ok(T.artists.map((x) => x.n).join() === 'Tulus,Mahalini' && T.songs.map((x) => x.n).join() === 'Hati', 'Sering kamu putar: buang "lirik", <60 dtk, dan lagu 1x putar');
ok(S.topFromStats(null).artists.length === 0, 'statistik kosong aman');

/* ---------- H. extra91.js: batalkan permintaan lama, cache ---------- */
function sandbox() {
  const calls = [];
  const ctx = {
    URL, AbortController, Promise, setTimeout, clearTimeout, console,
    location: { href: 'http://localhost/', origin: 'http://localhost' },
    localStorage: { getItem: () => null },
    document: { addEventListener() {}, getElementById: () => null, querySelector: () => null }
  };
  ctx.window = ctx;
  ctx.SearchCore = S;
  ctx.fetch = (u, o) => new Promise((res, rej) => {
    calls.push(String(u));
    if (o && o.signal) o.signal.addEventListener('abort', () => { const e = new Error('dibatalkan'); e.name = 'AbortError'; rej(e); });
    if (!/slow/.test(String(u))) setTimeout(() => res({ ok: true }), 5);
  });
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(root, 'extra91.js'), 'utf8'), ctx);
  return { ctx, calls };
}
(async () => {
  const { ctx } = sandbox();
  const X = ctx.x91;
  const settle = (p) => p.then(() => 'ok', (e) => e.name);
  const pm = settle(ctx.fetch('/api/music?src=all&q=Dilema&slow=1'));
  const py = settle(ctx.fetch('/api/yt-music?q=dilema&songs=2&slow=1'));
  const pj = settle(ctx.fetch('/api/jiosaavn?action=search&q=dilema&slow=1'));
  const po = settle(ctx.fetch('/api/yt-music?q=lagu+lain&songs=2&slow=1'));
  const ps = settle(ctx.fetch('/api/jiosaavn?action=stream&q=dilema&slow=1'));
  const pt = settle(ctx.fetch('/api/yt-music?tracks=abc&q=dilema&slow=1'));
  const pe = settle(ctx.fetch('https://lrclib.net/api/search?q=dilema&slow=1'));
  ok(X._inflight() === 4, '4 permintaan pencarian utama terdaftar (stream, tracks, dan situs luar tidak)');
  ok(X.abortQuery('DILEMA') === 3, 'abortQuery membatalkan hanya q yang sama persis (tanpa memandang huruf besar)');
  ok((await pm) === 'AbortError' && (await py) === 'AbortError' && (await pj) === 'AbortError', 'tiga permintaan lama batal dengan AbortError');
  ok(X._inflight() === 1, 'permintaan kata kunci lain tetap berjalan');
  X.abortQuery('lagu lain');
  ok((await po) === 'AbortError', 'kata kunci lain bisa dibatalkan sendiri');
  const done = await Promise.race([ps, pt, pe, new Promise((r) => setTimeout(() => r('menunggu'), 60))]);
  ok(done === 'menunggu', 'stream/tracks/situs luar tidak tersentuh abort');
  ok(X.abortQuery('') === 0 && X.abortQuery('tidak ada') === 0, 'abortQuery aman untuk kata kunci kosong/tak dikenal');
  const own = new AbortController();
  const pw = settle(ctx.fetch('/api/music?q=zz&slow=1', { signal: own.signal }));
  ok(X.abortQuery('zz') === 0, 'permintaan yang sudah membawa signal sendiri tidak diutak-atik');
  own.abort(); await pw;

  /* cache (tanpa indexedDB: hanya memori) */
  X.cput('k1', { t: Date.now(), sr: [{ id: 1 }], sv: [], A: [{ name: 'x' }] });
  ok(X.cget('k1') && X.cget('k1').sr.length === 1 && X.cget('k1').sl === undefined, 'cache menyimpan sr/sv/A saja (Library tidak ikut)');
  X.cput('k2', { t: Date.now() - 25 * 36e5, sr: [], sv: [], A: [] });
  ok(X.cget('k2') === null, 'entri lebih tua dari 24 jam dibuang');
  for (let i = 0; i < 200; i++) X.cput('q' + i, { t: Date.now() + i, sr: [], sv: [], A: [] });
  ok(X.cget('q0') === null && X.cget('q49') === null && X.cget('q50') && X.cget('q199') && X.cget('k1') === null, 'cache dibatasi 150 entri, yang tertua dibuang');
  ok(X.supportsVoice === false, 'tanpa Web Speech API tombol suara tidak aktif');

  /* ---------- I. extra92.js: cadangan JioSaavn saat YouTube mati ---------- */
  {
    const calls = [];
    let ytStatus = 429, jioHas = true;
    const c2 = { URL, Promise, setTimeout, clearTimeout, console, SearchCore: S, location: { href: 'http://localhost/', origin: 'http://localhost' } };
    c2.window = c2;
    c2.fetch = async (u) => {
      u = String(u); calls.push(u);
      const R = (body, status = 200) => ({ ok: status < 400, status, json: async () => body });
      if (/\/api\/yt-(music|search)\?/.test(u)) return R(ytStatus === 200 ? [] : { code: 'quota' }, ytStatus);
      if (u.includes('action=search')) return R(jioHas ? [{ id: 'J1', title: 'Tresno Kowe (Official)', artist: 'Denny Caknan' }, { id: 'J2', title: 'Lagu Lain', artist: 'Orang' }] : []);
      if (u.includes('action=stream')) return R({ url: 'https://cdn.example/a.mp4' });
      return R({}, 404);
    };
    c2.resolveRec = async () => false;
    vm.createContext(c2);
    vm.runInContext(fs.readFileSync(path.join(root, 'extra92.js'), 'utf8'), c2);
    const dz = () => ({ id: 'd1', dz: 1, rec: 1, title: 'Tresno Kowe', artist: 'Denny Caknan, Guyon Waton' });
    ok(c2.x92.ytOut() === false, 'awalnya YouTube dianggap hidup');
    await c2.fetch('/api/yt-music?q=x&songs=1');
    ok(c2.x92.ytOut() === true, 'respons 429 dari yt-music menandai YouTube mati');
    calls.length = 0;
    let t = dz();
    ok((await vm.runInContext('resolveRec', c2)(t)) === true && t.jio === 1 && /^https:/.test(t.url) && t.nf === 0, 'lagu Deezer dialihkan ke JioSaavn saat YouTube mati');
    ok(!calls.some((u) => /yt-(music|search)/.test(u)), 'YouTube tidak dipanggil lagi saat dianggap mati');
    ok(calls.some((u) => /q=Denny%20Caknan%20Tresno%20Kowe/.test(u)), 'pencarian JioSaavn memakai artis pertama + judul');
    jioHas = false; t = dz();
    ok((await vm.runInContext('resolveRec', c2)(t)) === false, 'JioSaavn tanpa lagu itu = tetap gagal (tidak asal memutar)');
    jioHas = true; c2.x92._reset(); ytStatus = 200; await c2.fetch('/api/yt-music?q=x&songs=1');
    ok(c2.x92.ytOut() === false, 'respons sehat mereset penanda');
    t = { id: 'j9', jio: 1, jid: 'J9', rec: 1, title: 'x', artist: 'y' }; calls.length = 0;
    await vm.runInContext('resolveRec', c2)(t);
    ok(!calls.some((u) => u.includes('action=search')), 'lagu non-Deezer tidak disentuh');
  }

  /* kill switch */
  const off = sandbox();
  off.ctx.localStorage.getItem = () => '1';
  vm.runInContext('delete window.x91', off.ctx);
  console.log(fail ? '\n' + fail + ' GAGAL' : '\nSemua uji lolos');
  process.exit(fail ? 1 : 0);
})();
