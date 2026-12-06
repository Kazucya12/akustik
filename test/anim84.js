/* Uji animasi bertahap (extra84.js): hanya anak yang ada saat pindah halaman yang dianimasikan; render ulang tidak berkedip. Jalankan: node test/anim84.js */
const fs = require('fs'), vm = require('vm'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, '..', 'extra84.js'), 'utf8');
let fail = 0; const ok = (v, m) => { console.log((v ? 'OK   ' : 'GAGAL') + ' ' + m); if (!v) fail++; };
function el(n) { const cl = new Set(); const e = { classList: { add: (x) => cl.add(x), remove: (...x) => x.forEach((y) => cl.delete(y)), contains: (x) => cl.has(x) }, style: {}, children: [], cl }; for (let i = 0; i < (n || 0); i++) e.children.push(el()); return e; }
function mk(opt) {
  opt = opt || {}; const timers = []; const v = el(12), sp = el(4), root = el();
  let mo = null;
  const c = {
    pg: 'home', document: { getElementById: (i) => i === 'v' ? v : i === 'sp' ? sp : null, documentElement: root },
    window: null, setTimeout: (f, ms) => { timers.push({ f, ms }); return timers.length; }, clearTimeout: () => {},
    MutationObserver: class { constructor(f) { mo = f; } observe() {} },
    go: function (p) { c.pg = p; v.children = []; for (let i = 0; i < 12; i++) v.children.push(el()); }, v, sp, root, timers, fire: () => { while (timers.length) timers.shift().f(); }, mo: () => mo
  };
  if (opt.weak) root.classList.add('weak');
  c.window = c; c.matchMedia = () => ({ matches: !!opt.reduce }); vm.createContext(c); vm.runInContext(src, c); return c;
}
const marked = (e) => e.children.filter((x) => x.cl.has('x84c')).length;
let c = mk(); c.window.go('cari');
ok(marked(c.v) === 9, 'pindah halaman: 9 anak pertama diberi urutan masuk');
ok(c.v.children[0].style.animationDelay === '0.000s' && c.v.children[8].style.animationDelay === '0.520s', 'jeda naik 65 ms per bagian');
c.v.children = []; for (let i = 0; i < 12; i++) c.v.children.push(el());
ok(marked(c.v) === 0, 'hasil render ulang (anak baru) tidak ikut dianimasikan, jadi tidak berkedip');
c.fire(); ok(c.v.cl.has('x84pg') === false, 'kelas fade wadah dicabut setelah selesai');
c = mk(); c.window.go('cari'); const first = c.v.children.slice(0, 9); c.fire();
ok(first.every((x) => !x.cl.has('x84c') && x.style.animationDelay === ''), 'kelas dan jeda dicabut setelah animasi selesai (tidak ada yang tertinggal tak terlihat)');
c = mk(); c.window.go('home'); ok(marked(c.v) === 0 && c.v.cl.has('x84same'), 'render ulang halaman yang sama: tanpa animasi');
c = mk({ weak: true }); c.window.go('cari'); ok(marked(c.v) === 0, 'perangkat lemah / mode hemat: tanpa urutan');
c = mk({ reduce: true }); c.window.go('cari'); ok(marked(c.v) === 0, 'kurangi gerakan: tanpa urutan');
c = mk(); c.sp.cl.add('on'); c.mo()(); ok(marked(c.sp) === 4, 'panel dibuka: isi yang ada diberi urutan');
c.fire(); c.sp.children = [el(), el()]; c.mo()(); ok(marked(c.sp) === 0, 'panel yang tetap terbuka lalu dirender ulang: tidak dianimasikan lagi');
console.log(fail ? '\n' + fail + ' uji gagal' : '\nSemua uji lolos'); process.exit(fail ? 1 : 0);
