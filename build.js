#!/usr/bin/env node
/* Loopify - gabungkan file sumber menjadi satu CSS dan satu JS (31 permintaan jaringan jadi 2).
   Pakai:  node build.js   (tanpa instalasi apa pun), lalu commit loopify.css dan loopify.js.
   Urutan di bawah = urutan muat lama di index.html. Untuk fitur baru: buat file extraNN.js/css, tambahkan ke daftar ini. */
const fs = require('fs');

const CSS = ['style.css', 'web.css', 'extra9.css', 'extra10.css', 'extra15.css', 'extra16.css', 'extra17.css',
  'extra18.css', 'extra19.css', 'extra21.css', 'extra22.css', 'extra24.css', 'extra25.css', 'extra26.css', 'extra46.css', 'extra48.css', 'extra49.css', 'extra50.css', 'extra57.css', 'extra58.css', 'extra59.css', 'a11y.css', 'extra61.css', 'extra66.css', 'extra67.css', 'extra69.css', 'extra70.css', 'extra71.css', 'extra80.css', 'extra81.css', 'extra82.css', 'extra83.css', 'extra84.css', 'extra85.css', 'extra93.css', 'extra99.css', 'unslop.css'];

const JS = ['dialog.js', 'app.js', 'searchcore.js', 'extra91.js', 'extra.js', 'extra2.js', 'extra3.js', 'extra4.js', 'extra5.js', 'extra6.js', 'extra7.js',
  'extra8.js', 'extra9.js', 'extra10.js', 'extra14.js', 'extra15.js', 'extra16.js', 'extra17.js', 'extra18.js', 'extra19.js',
  'extra20.js', 'extra21.js', 'extra22.js', 'extra23.js', 'extra24.js', 'extra25.js', 'extra26.js', 'extra27.js', 'extra28.js',
  'extra29.js', 'extra30.js', 'extra31.js', 'extra32.js', 'extra33.js', 'extra34.js', 'extra35.js', 'extra36.js', 'extra37.js', 'extra38.js', 'extra39.js', 'extra40.js', 'extra41.js', 'extra42.js', 'extra43.js', 'extra44.js', 'extra45.js', 'extra46.js', 'extra47.js', 'extra48.js', 'extra49.js', 'extra50.js', 'extra51.js', 'extra52.js', 'extra53.js', 'extra54.js', 'extra55.js', 'extra56.js', 'extra59.js', 'extra57.js', 'extra58.js', 'extra60.js', 'extra61.js', 'extra62.js', 'extra63.js', 'extra64.js', 'extra65.js', 'extra67.js', 'extra68.js', 'extra69.js', 'extra70.js', 'extra71.js', 'extra72.js', 'extra73.js', 'extra74.js', 'extra75.js', 'extra76.js', 'extra77.js', 'extra78.js', 'extra79.js', 'extra80.js', 'extra82.js', 'extra83.js', 'extra84.js', 'extra85.js', 'extra86.js', 'extra90.js', 'extra92.js', 'extra93.js', 'extra94.js', 'extra95.js', 'extra96.js', 'extra97.js', 'extra98.js', 'extra99.js', 'web.js', 'a11y.js', 'unslop.js'];

// Cek semua file sumber SEBELUM menggabung. Modul tambahan terbaru (OPSIONAL) yang belum ter-upload cukup dilewati dengan peringatan,
// supaya build tidak merah hanya karena satu file ketinggalan. File lain yang hilang = berhenti, dengan daftar LENGKAP file yang kurang.
const OPSIONAL = new Set(['extra96.js', 'extra97.js', 'extra98.js']);
const hilang = [...CSS, ...JS].filter((f) => !fs.existsSync(f));
const skip = hilang.filter((f) => OPSIONAL.has(f));
const wajib = hilang.filter((f) => !OPSIONAL.has(f));
skip.forEach((f) => console.log(`::warning::${f} belum ada di repo, dilewati. Upload file itu ke folder utama untuk mengaktifkan fiturnya.`));
if (wajib.length) { console.error(`::error::File sumber belum ada di repo (upload ke folder utama): ${wajib.join(', ')}`); process.exit(1); }
for (const list of [CSS, JS]) { for (let i = list.length - 1; i >= 0; i--) if (skip.includes(list[i])) list.splice(i, 1); }

// app.js memakai deklarasi global (const/let/function) yang dipakai file lain, jadi tidak dibungkus.
// File lain berupa IIFE: dibungkus try/catch supaya satu file yang error tidak menghentikan file sesudahnya.
const RAW = new Set(['app.js']);

// Minify opsional (aman): hanya membuang spasi & komentar, TIDAK mengganti nama variabel/fungsi (onclick di HTML tetap jalan).
// Aktif bila terser / clean-css terpasang (npm i). Kalau tidak ada, bundel dibuat apa adanya seperti sebelumnya.
let terser = null, CleanCSS = null;
try { terser = require('terser'); } catch (e) {}
try { CleanCSS = require('clean-css'); } catch (e) {}

const css = CSS.map((f) => `/* ==== ${f} ==== */\n${fs.readFileSync(f, 'utf8').trim()}\n`).join('\n');
let cssOut = css;
if (CleanCSS) { try { const r = new CleanCSS({ level: 1 }).minify(css); if (!r.errors.length && r.styles) cssOut = r.styles; } catch (e) {} }
fs.writeFileSync('loopify.css', cssOut);

const js = JS.map((f) => {
  const s = fs.readFileSync(f, 'utf8').trim();
  return RAW.has(f)
    ? `/* ==== ${f} ==== */\n${s}\n;`
    : `/* ==== ${f} ==== */\ntry{\n${s}\n}catch(e){console.error('[loopify] ${f}',e)}`;
}).join('\n\n');
let jsOut = js;
if (terser && terser.minify_sync) { try { const r = terser.minify_sync(js, { compress: false, mangle: false, format: { comments: false } }); if (r.code) jsOut = r.code; } catch (e) {} }
fs.writeFileSync('loopify.js', jsOut);

// Nama cache service worker = versi + hash isi cangkang. Tiap kali bundle/index/manifest berubah, SW dianggap baru,
// jadi pengguna otomatis mendapat toast "Versi baru tersedia" (tidak perlu mengubah angka di sw.js manual).
const crypto = require('crypto');
const h = crypto.createHash('sha1');
['loopify.css', 'loopify.js', 'index.html', 'manifest.json'].forEach((f) => h.update(fs.readFileSync(f)));
const ver = JSON.parse(fs.readFileSync('package.json', 'utf8')).version;
const tag = `ma-v${ver}-${h.digest('hex').slice(0, 8)}`;
const sw = fs.readFileSync('sw.js', 'utf8');
const sw2 = sw.replace(/^const C = '[^']*';/m, `const C = '${tag}';`);
if (sw2 !== sw) fs.writeFileSync('sw.js', sw2);

console.log(`SW cache ${tag}\nloopify.css ${cssOut.length} byte, loopify.js ${jsOut.length} byte${terser || CleanCSS ? ' (minify)' : ''}`);
