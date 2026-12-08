# Loopify

(Sebelumnya bernama Midnight Acoustic.)

> **v4.12:** sumber Audius, Jamendo, dan Internet Archive dihapus. Sumber yang tersisa: YouTube (`api/yt-music.js`, butuh `YOUTUBE_API_KEY`) dan Radio (`api/music.js`). Trending, Daily Mix, lagu serupa, rekomendasi, dan impor playlist sekarang memakai pencarian YouTube. Lagu lama yang tersimpan dengan alamat Audius tetap bisa diputar selama alamatnya masih hidup.

Pemutar musik dan video. Frontend statis (`index.html`, `style.css`, `app.js`) dan dua fungsi server di `api/` supaya API key tidak terlihat di browser.

## v6.9 - Fitur Musik (extra99.js / extra99.css)
- Profil > **Fitur Musik** (dan Pengaturan): Kenali Lagu, Music Personality, Music Universe, Music Journal, Music Time Machine, plus jalan pintas ke AI DJ (Prompt to Playlist), Music Journey (Achievement), dan Ruang Dengar (Music Room).
- **Kenali Lagu**: rekam ~10 detik lewat mikrofon, dikirim ke `/api/identify` (`lib/identify.js`, AudD). Isi `AUDD_API_TOKEN` di Vercel. APK: izin `RECORD_AUDIO` + `onPermissionRequest` ditambahkan di `build-apk.yml` (pasang APK baru).
- **Terjemahan lirik diperbaiki**: endpoint `/api/translate` ternyata belum ada (tombol Terjemahan selalu gagal). Sekarang ada di `lib/translate.js` (AI Groq bila `GROQ_API_KEY`, kalau tidak Google/MyMemory tanpa key) dan bahasa tujuan bertambah (Jawa, Sunda, Jepang, Korea, Mandarin, Arab, Spanyol).
- Semua endpoint baru lewat `api/misc.js` (tetap 12 fungsi Vercel). Uji: `node test/x99.js`, `node test/tr99.js`.

## Fitur (v2.4, versi awal; lihat bagian v3.x–v4.x di bawah)
- Kontrol di layar kunci dan notifikasi (Media Session), antrean (putar berikutnya, hapus), sleep timer, kecepatan putar 0.75x-2x, transisi halus fade in/out (Pengaturan)
- Lirik otomatis dari LRCLIB (tanpa key), baris berjalan bila tersedia, ketuk baris untuk melompat
- Trending per genre (Home dan Explore), rekomendasi SoundStat dengan Putar Semua dan Segarkan
- Equalizer: preset tambahan dan simpan preset sendiri
- Playlist: putar, ekspor/impor JSON, bagikan lewat tautan
- Statistik dengar, mode audio untuk video YouTube, PWA (bisa diinstal dan dibuka offline)

## Tambahan v2.5
- Lanjutkan terakhir diputar, cari/urutkan Library, edit info lagu, baca tag ID3 (judul, artis, cover MP3)
- Playlist otomatis, gestur geser di pemutar, warna tema dari cover, ulang A-B, preload lagu berikutnya
- Lirik layar penuh, radio dari lagu, simpan offline (hanya lagu Audius yang diizinkan artisnya)
- Cadangan data (ekspor/pulihkan JSON), pengingat waktu dengar

## Tambahan v3.1
- Sumber online campuran: Semua (gabungan), Audius, Jamendo, Internet Archive, dan Radio (stasiun HTTPS, siaran langsung, tab Indonesia/Dunia/Pop/Rock/Jazz/Berita)
- Pencarian gabungan: satu kolom mencari Library, musik online, dan video YouTube sekaligus, plus riwayat dan saran pencarian
- **v4.40, pencarian & lirik** (`extra48.js`, `extra49.js`, `extra50.js`, plus mode `asearch`/`aid` di `api/artist.js`):
  - Hasil Library muncul seketika, cache hasil per sesi (8 menit), riwayat berisi artis/lagu/album dengan foto, album dicari lewat nama (iTunes, tanpa kuota YouTube), pencarian lirik (lirik tersimpan + tebakan YouTube untuk potongan lirik).
  - Menu ⋯ di tiap baris lagu (Putar, antrean, Suka, playlist, artis, bagikan) menggantikan tombol +. Kartu genre membuka halaman genre sendiri.
  - Lirik otomatis: pencarian lirik berlapis (variasi judul, dipilih lewat kemiripan judul + durasi), waktu perkiraan untuk lirik tanpa penanda waktu, dan lirik dari audio (Whisper di Groq, khusus lagu dari perangkat; API key Groq milik pengguna disimpan di perangkat). Lagu YouTube tidak bisa dibaca otomatis karena audionya tidak dapat diambil dari browser.
  - Lirik di layar kunci: sudah ada sejak v3.7 (Profil > Pengaturan > "Lirik di notifikasi"); lirik perkiraan dan lirik AI ikut tampil di sana. Tampilan akhir mengikuti OS (Android/iOS).
  - **APK, layar kunci lirik penuh dan notifikasi dengan lirik (v4.46):** sisi native ada di `.github/workflows/build-apk.yml` (`LockActivity.java`, `MusicService.java`, jembatan `lyS`/`lyI`/`lk`/`ln` di `MainActivity.java`). Notifikasi musik sekarang menampilkan judul, baris lirik yang sedang dinyanyikan (♪ ...), dan artis; kontrol layar kunci Android 13+ memakai "Judul • Artis" dan baris lirik. Saklar Pengaturan > "Lirik layar kunci penuh": saat layar menyala terkunci dan musik diputar, muncul layar jam + 5 baris lirik + kartu pemutar + "Geser ke atas untuk membuka" (memakai izin notifikasi layar penuh; di Android 14+ Android mungkin meminta izin itu sekali).
  - **Lirik mengambang (APK, `FloatLyric.java`):** saklar Pengaturan > "Lirik mengambang". Pil hitam kecil di atas aplikasi lain dan game: judul + artis beberapa detik saat lagu ganti, lalu satu baris lirik berjalan. Sentuhan tembus ke game. Hanya tampil saat Loopify di latar belakang dan layar tidak terkunci. Butuh izin "Tampil di atas aplikasi lain".
  - **v4.51 (APK), izin notifikasi satu alur:** semua izin terkait notifikasi (notifikasi, layar kunci penuh Android 14+, "Tampil di atas aplikasi lain", akses notifikasi untuk NotifGuard) sekarang diminta dalam satu alur berurutan (`permStart()` di `MainActivity.java`, jembatan `LoopifyNative.pm()` status dan `pa()` mulai). Pembukaan pertama menampilkan satu dialog penjelasan lalu halaman izin yang kurang dibuka berurutan (nyalakan, tekan Kembali); izin yang sudah aktif dilewati dan tiap izin hanya dicoba sekali per alur. Menyalakan saklar Lirik layar kunci penuh / Lirik mengambang memakai alur yang sama, dan Pengaturan > Notifikasi & Lirik > "Izin notifikasi" (`extra56.js`) menampilkan izin yang masih kurang serta menjalankan ulang alur. Catatan Android: izin khusus (overlay, akses notifikasi, layar penuh) tidak bisa diberikan lewat satu dialog sistem; ini cara paling ringkas yang diizinkan Android. APK sideload di Android 13+ mungkin perlu "Izinkan setelan terbatas" di Info aplikasi agar akses notifikasi bisa dinyalakan.
  - **v4.47 (APK):** pil lirik mengambang bisa diatur (posisi atas tengah/kiri/kanan/bawah, ukuran, transparansi: Pengaturan > Lirik mengambang). Widget layar utama menampilkan baris lirik; ada widget kedua "Loopify Besar" (cover besar + lirik 3 baris). Mode mobil (`extra54.js`) menampilkan lirik besar + baris berikutnya dan menjaga layar tetap menyala (`LoopifyNative.awake`).
  - **v4.48 (APK):** notifikasi musik punya tombol Suka (favorit) dan Ulangi (mati/semua/satu lagu) selain sebelumnya/putar/berikutnya (`extra55.js` mengirim status lewat `LoopifyNative.q`; aksi di `MusicService.java`). Android membatasi 5 tombol, jadi "Tambah ke playlist" tidak dimuat di notifikasi.
  - **v4.49 (APK):** pil lirik mengambang minggir ±6 detik saat ada notifikasi pop-up dari aplikasi lain (`NotifGuard.java`, butuh izin Akses notifikasi: Pengaturan > Hindari notifikasi lain; di Android 13+ untuk APK sideload mungkin perlu "Izinkan setelan terbatas" di Info aplikasi). Pindai musik dari HP: bila izin musik ditolak permanen, Info aplikasi dibuka otomatis; filter pindai dilonggarkan (file bukan-musik ≥90 detik ikut, kecuali nada dering/alarm/notifikasi dan folder WhatsApp/Recordings/Telegram). Dengan APK baru, artis di notifikasi tetap nama artis asli dan lirik ditampilkan terpisah oleh native.
  - Fungsi Vercel tetap 12 (mode album iTunes digabung ke `api/artist.js`). Uji: `npm test`.
- **v4.39, pencarian ala Spotify** (`extra48.js/.css`): hasil langsung saat mengetik, kartu **Hasil teratas** (dipilih lewat skor relevansi), bagian Lagu / Artis / Album / Playlist dengan "Lihat semua", chip filter termasuk **Album**, koreksi ejaan "Maksud kamu …?" (otomatis bila hasil kosong), Pencarian terbaru berupa daftar yang bisa dihapus satu per satu, tombol hapus teks, kartu genre dengan ikon, dan "Pencarian terkait". Album dicari lewat artis YouTube yang cocok. Uji: `node test/search48.js`
- Halaman Artis: ketuk nama artis di pemutar, atau buka Library > Artis
- Playlist: ganti nama, ganti cover, atur urutan (naik/turun), hapus lagu, urut A-Z/Artis/Balik

## Tambahan v3.2
- Pilih banyak lagu: tombol ☑ di Library, Explore, halaman Playlist, dan halaman Artis. Aksi massal: putar, antrean, favorit, tambah ke playlist, hapus (atau keluarkan dari playlist)
- Impor playlist: Library > Playlist > Impor dari Spotify / YouTube. Mendukung playlist/album Spotify publik dan playlist YouTube publik, atau tempel daftar lagu manual (satu per baris). Lagu dicocokkan ke Audius; di playlist YouTube yang tidak cocok disimpan sebagai video

## Struktur
- `extra.js`: fitur v3.1, `extra2.js`: fitur v3.2 (dimuat setelah `app.js`)
- `api/import.js`: ambil daftar lagu dari link Spotify/YouTube (YouTube butuh `YOUTUBE_API_KEY`)
- `index.html`, `style.css`, `app.js`: aplikasi
- `api/music.js`: stasiun radio (radio-browser) atau API kustom
- `api/yt-music.js`: pencarian YouTube (musik dan video)
- `api/soundstat.js`: rekomendasi lagu berdasarkan suasana, aktivitas, dan waktu (SoundStat)
- `manifest.json`, `sw.js`, `icon-*.png`: PWA
- `.env.example`: daftar variabel lingkungan

## Deploy
1. Upload folder ini ke repositori GitHub baru.
2. Di Vercel: Add New > Project > pilih repo tadi > Deploy (build command otomatis dari `vercel.json`: `node build.js`).
3. Buka Project > Settings > Environment Variables, lalu isi:
   - `YOUTUBE_API_KEY` (wajib untuk cari video)
   - `SOUNDSTAT_API_KEY` (wajib untuk Rekomendasi Suasana)
   - `GMAIL_USER`, `GMAIL_APP_PASSWORD`, `AUTH_SECRET` (wajib untuk login Gmail, lihat bagian v3.5)
   - `MUSIC_API_URL` dan `MUSIC_API_KEY` (opsional, untuk sumber "API server sendiri")
4. Redeploy supaya variabel terbaca.

Uji lokal: `npm i -g vercel`, salin `.env.example` ke `.env`, isi, lalu `vercel dev`.

## Keamanan
- Jangan menaruh key di `app.js` atau meng-commit `.env`.
- Di Google Cloud Console, batasi key hanya untuk YouTube Data API v3 dan atur kuota harian.
- Hasil pencarian di-cache di edge Vercel supaya kuota hemat.

## Catatan impor
- Spotify dibaca dari halaman embed publik (tanpa key), maksimal 100 lagu pertama. Kalau Spotify mengubah halamannya, pakai opsi tempel daftar lagu.
- Hasil pencocokan hanya untuk lagu yang tersedia penuh di Audius, jadi sebagian lagu populer mungkin dilewati.

## Catatan
- Pemutar YouTube hanya jalan lewat `http(s)`, bukan dari file lokal.
- Tempel link YouTube tetap berfungsi tanpa key.

## SoundStat
Rekomendasi di Home memanggil `/api/soundstat`. SoundStat hanya mengembalikan daftar ID trek (ID Spotify), jadi server mengambil judul dan artis tiap trek (maksimal 10 per permintaan). Analisis trek ditagih per trek unik, karena itu hasil di-cache 24 jam di Vercel. Saat lagu diketuk, aplikasi mencari versi yang bisa diputar penuh lewat Audius (tidak semua lagu tersedia).

## Tambahan v3.3: tampilan website
- `web.css`: layout desktop (lebar ≥ 900px): navigasi jadi sidebar kiri, konten di tengah, mini player jadi bar bawah, panel pemutar/lirik menyisakan sidebar, hover mouse. Tampilan HP tidak berubah
- `web.js`: pintasan keyboard: Spasi/K putar-jeda, ←/→ mundur/maju 5 detik, N/P lagu berikutnya/sebelumnya, `/` buka pencarian, Esc tutup panel

## Tambahan v3.5: daftar dan masuk
- `extra4.js` (layar Masuk/Daftar/Lupa password + baris akun di Profil) dan `api/auth.js`.
- Daftar: username, Gmail, password (min. 8). Kode 6 digit dikirim ke Gmail untuk verifikasi (berlaku 10 menit). Masuk: username atau Gmail + password. Lupa password: kode lewat Gmail, lalu password baru (sesi lama otomatis tidak berlaku). Sesi 30 hari. Ada tombol "Lanjut tanpa masuk".
- Password disimpan sebagai hash scrypt (bukan teks asli). Percobaan login salah dibatasi (8x per 15 menit per akun), kode salah maksimal 5x.
- Setup di Vercel:
  1. Project > Storage (atau Marketplace) > Upstash Redis > Create > Connect Project. Variabel `UPSTASH_REDIS_REST_URL` dan `UPSTASH_REDIS_REST_TOKEN` (atau `KV_REST_API_*`) terisi otomatis.
  2. Settings > Environment Variables: `GMAIL_USER` (Gmail pengirim), `GMAIL_APP_PASSWORD` (myaccount.google.com/apppasswords, wajib verifikasi 2 langkah aktif), `AUTH_SECRET` (`openssl rand -hex 32`).
  3. Redeploy.
- Gmail membatasi pengiriman (sekitar 500 email/hari untuk akun biasa).
- Sesi disimpan di kunci `mx_auth` dan tidak ikut Cadangan Data. Data lagu/playlist masih tersimpan di perangkat, belum disinkron lewat akun.


## Integrasi YouTube Music melalui MusicAPI

Fitur ini menambahkan koneksi akun YouTube Music dari halaman Profil, lalu membaca profil, playlist, dan lagu yang disukai. Ini **bukan pemutar audio YouTube Music**; MusicAPI pada integrasi ini dipakai untuk membaca library/playlist. Pemutaran lagu yang sudah ada di aplikasi tetap memakai sumber audio yang tersedia.

### Pengaturan Vercel
1. Buat API key di dashboard MusicAPI dan salin `Client ID` serta `Client Secret`.
2. Tambahkan Environment Variables: `MUSICAPI_CLIENT_ID`, `MUSICAPI_CLIENT_SECRET`, dan `MUSICAPI_SLUG` (slug akun pada hosted auth, misalnya `you`).
3. Tambahkan URL callback berikut ke daftar `returnUrl` yang diizinkan di dashboard MusicAPI: `https://DOMAIN-ANDA/?musicapi_callback=1` (ganti DOMAIN-ANDA dengan domain Vercel aplikasi).
4. Redeploy project.
5. Buka Profil > Hubungkan YouTube Music, lalu selesaikan persetujuan akun Google.

Client Secret hanya digunakan oleh fungsi server `/api/musicapi`; jangan pernah memasukkannya ke `app.js`, `musicapi.js`, atau HTML. UUID koneksi disimpan pada perangkat yang menghubungkan akun.


## v4.29: perapian UI/UX dan struktur
- **Satu bundle.** `index.html` kini memuat hanya `loopify.css` dan `loopify.js` (sebelumnya 13 CSS dan 31 script). Keduanya dihasilkan dari file sumber lewat `node build.js` (tanpa instalasi). Setelah mengubah `app.js`, `extraNN.js/css`, `a11y.*`, jalankan `node build.js` lalu commit hasilnya. Fitur baru: tambahkan nama filenya ke daftar di `build.js`.
- Tiap file `extra*.js` dibungkus try/catch di bundle, jadi satu file yang error tidak menghentikan fitur lain.
- `extra11.css` dihapus dari urutan muat karena isinya duplikat `extra10.css`.
- **Aksesibilitas** (`a11y.js`, `a11y.css`): tombol ikon mendapat nama untuk pembaca layar, kartu/baris/chip bisa difokus dan ditekan dengan Enter/Spasi, kolom isi diberi label, toast diumumkan, area ketuk tombol ikon diperluas ke ±44px, teks 10px dinaikkan ke 11px.
- **Splash** dipersingkat (maksimal sekitar 1,6 detik) dan dilewati pada pembukaan berikutnya dalam sesi yang sama.
- Service worker hanya menyimpan cangkang yang kini lebih ringkas (bundle, manifest, ikon).

## v4.30: rate limit, sinkron aman, hardening, update otomatis
- **Rate limit** (`api/_rl.js`, per IP lewat Upstash Redis yang sama; file berawalan `_` bukan fungsi Vercel). Batas per menit: yt-music 40, suggest 120, stream 60, artist 60, import 10, soundstat 20. Kalau Redis belum diatur, permintaan tetap lolos.
- **Perbaikan rute:** `api/sugest.js` diganti nama menjadi `api/suggest.js` (aplikasi memanggil `/api/suggest`, sebelumnya 404 sehingga saran pencarian tidak pernah muncul). Hapus `api/sugest.js` lama di repo.
- **Sinkron gabung tiga arah** (`extra17.js` + `api/sync.js`): penambahan/penghapusan dari dua perangkat dipertahankan; server menjawab 409 bila simpanan berdasar versi lama.
- **Hardening:** data dari file cadangan/sinkron dibersihkan (`scrubData`), tombol unduh menolak alamat non-https, angka yang dicetak ke HTML dipaksa numerik, alamat autentikasi MusicAPI harus https.
- **Update otomatis:** `node build.js` mengisi nama cache `sw.js` dengan hash bundle; aplikasi memeriksa versi baru tiap 30 menit dan saat dibuka kembali.
- Splash: bar dan tagline kini selesai dalam durasi splash.


## Struktur folder (v4.39)
- `api/` fungsi server Vercel: `auth` (masuk/daftar), `sync` (sinkron akun), `collab` (playlist bersama), `artist` (halaman artis & rilis baru), `stream` (alamat putar), `suggest` (saran pencarian), `yt-music` (pencarian YouTube), `jiosaavn` (butuh `JIOSAAVN_API_URL`), `music` (radio), `musicapi` (YouTube Music), `soundstat`, `import`. `_rl.js` = rate limit (bukan fungsi).
- `test/smoke.js`: uji asap (`npm test`). `.github/workflows/test.yml`: menjalankan uji tiap push. `.github/workflows/build-apk.yml`: membuat APK.
- Sumber Audius, Jamendo, dan Internet Archive sudah dihapus; bagian README lama yang menyebutnya hanya riwayat.

## Pembaruan paket (package-lock.json)
- `package-lock.json` mengunci versi persis semua paket. **Commit file ini.** CI memakai `npm ci`, yang gagal kalau lockfile tidak cocok dengan `package.json`.
- Mengubah kode biasa tidak perlu menyentuh lockfile. Hanya saat menambah atau memperbarui paket: jalankan `npm install nama-paket@versi` (atau `npm update`), lalu commit `package.json` dan `package-lock.json` bersama-sama. Jangan edit lockfile manual.

## Variabel tambahan
- `JIOSAAVN_API_URL`: alamat backend JioSaavn milikmu.
- `DEV_EMAILS`: email (pisahkan koma) yang mendapat lencana developer.

## v4.5.6 - Mobil, bagikan, pintasan, tanpa jeda
- **Android Auto / Bluetooth mobil / asisten suara:** `MusicService` kini juga `MediaBrowserService`. Mobil bisa menelusuri Lanjutkan, Acak Favorit, Favorit, dan Terakhir diputar (dikirim halaman lewat `LoopifyNative.setLibrary`). Perintah masuk lewat antrean `MainActivity.putCmd` dan diambil halaman lewat `takeCmd()` / `loopifyPoll()` (`extra60.js`). Android Auto hanya menampilkan APK non-Play bila "Sumber tidak dikenal" dinyalakan di pengaturan pengembang Android Auto.
- **Bagikan / buka tautan:** bagikan teks atau tautan YouTube, YouTube Music, Spotify (playlist/album) ke Loopify; tautan video langsung diputar, playlist membuka layar Impor, teks biasa jadi pencarian.
- **Pintasan ikon (tahan ikon):** Acak Favorit, Lanjutkan, Cari.
- **Tanpa jeda antar lagu (eksperimental):** Pengaturan, untuk file perangkat dan stream langsung (bukan YouTube). Mati bila Crossfade menyala.
- `MusicService` diekspor untuk mobil; perintah start dari aplikasi lain diabaikan (kunci acak per instalasi, `MusicService.key`).

## v4.5.6 - Toast, HP landscape, tablet
- **Toast hidup lagi** (`extra61.js`): `toast()` sebelumnya langsung `return`, jadi semua pesan umpan balik tidak pernah tampil. Sekarang tampil di atas bilah bawah, lama menyesuaikan panjang pesan (2,2-6 dtk), isi diperlakukan sebagai teks, dan terbaca pembaca layar.
- **HP landscape** (`extra61.css`, tinggi <= 520px): menu bawah jadi rel kiri, mini player dan panel menyesuaikan, pemutar penuh jadi dua kolom (sampul kiri, kontrol kanan).
- **Tablet:** layout sidebar (`web.css`, `extra44.js`) kini mulai 768px dan tinggi > 520px (sebelumnya 900px), jadi tablet potret memakai layout sidebar; HP landscape tidak lagi salah memakai layout PC.


## v4.5.7 — Loopify Studio
- Panel Studio baru sebagai pusat akses personalisasi, katalog fitur Premium, pemeriksaan perangkat, dan pintasan cadangan.
- Tema Coral Luxury, Midnight Ice, dan AMOLED Black; ukuran teks Normal/Besar/Ekstra besar; mode sederhana, kurangi animasi, dan kontras tinggi.
- Penambahan bersifat aditif dan tidak mengganti API, pencarian, antrean, atau mesin playback yang ada.
- Katalog Premium tidak mengklaim pembayaran/berlangganan aktif; fitur yang memerlukan lisensi penyedia atau dukungan APK ditandai dengan keterbatasannya.
- Sumber: `extra82.js` dan `extra82.css`; jalankan `node build.js` untuk memperbarui bundle.


## v5.0.1 — Player Experience
- **Visualizer:** panel visual dengan bar animasi; memakai Web Audio analyser jika jalur audio perangkat mendukung, dan animasi ringan sebagai fallback.
- **Lyrics Studio:** akses lirik dari sistem LRCLIB / lirik tersimpan, baris bertimestamp bisa diketuk untuk lompat ke waktu terkait, dan pintasan layar lirik penuh.
- **Queue Manager:** lihat antrean aktif, putar lagu tertentu, pindahkan urutan, dan hapus item.
- **Mini Player & gestures:** pintasan tools di pemutar, double-tap sampul untuk play/pause, dan gesture geser untuk lagu sebelumnya/berikutnya.
- **Widgets:** preview mini player dan informasi kemampuan Media Session / PWA. Widget home-screen Android native tetap memerlukan modul APK native terpisah; fitur ini tidak mengklaim memasangnya.
- **Loading screen:** animasi lebih ringan, transisi fade lebih lembut, dan waktu minimum dipersingkat agar aplikasi lebih cepat siap.
- **Kompatibilitas:** API musik, pencarian, sumber JioSaavn/YouTube, penyimpanan playlist, dan playback lama tidak diganti.
- File baru: `extra83.js`, `extra83.css`; jembatan kontrol player ditambahkan ke `app.js`. Jalankan `node build.js` setelah mengubah sumber.

## v6.2 — Pencarian lebih pintar
- **Modul pencarian terpisah** (`searchcore.js`, fungsi murni tanpa DOM, tes di `test/search91.js`): `norm`, `lev`, `phon`, `score`, `scoreTA`, `junk`, `langGroup`, `durOk`, `lineHit`, `hiLine`, `rankHistory`, `topFromStats`. `extra48.js` memakainya lewat `window.SearchCore`; tingkatan skor lama (100/86/72/58/52) tidak berubah, hanya ditambah toleransi typo per kata dan penyamaan ejaan.
- **Skor judul + artis:** kata kunci boleh terbagi ("tulus hati hati" cocok lagu "Hati-Hati di Jalan" milik Tulus).
- **Sampah turun urutan:** slowed, reverb, sped up, nightcore, 8D, karaoke, instrumental, mashup, cover, live, remix, dj, lofi, dan video "full album" tidak dihapus tetapi diurutkan di bawah; tidak dihukum bila kata itu ada di kata kunci. Akustik sengaja tidak dihukum.
- **Filter tab Lagu:** bahasa (Indonesia, Jawa, Luar negeri; ditebak dari judul, nama artis, dan daftar artis, jadi perkiraan) dan durasi (di bawah 6 menit). Lagu yang bahasa atau durasinya tidak diketahui tetap lolos.
- **Cache lintas sesi** (`extra91.js`, IndexedDB `loopify91`): hasil online 24 jam, maksimal 150 kata kunci. Hasil Library tidak disimpan. Yang lebih tua dari 8 menit tampil dulu lalu dicari ulang di latar; bila gagal, hasil lama dipertahankan.
- **Batalkan permintaan lama:** saat kata kunci berganti sebelum hasil lama selesai, `/api/music`, `/api/yt-music`, `/api/yt-search`, dan `/api/jiosaavn?action=search` untuk kata kunci lama dibatalkan. Hanya `q` yang sama persis yang disentuh. Matikan lewat `localStorage.setItem('x91off','1')`.
- **Riwayat cerdas:** urutan menurut seringnya dipakai dan kebaruan (`ls x91hf`); saat kolom kosong tampil **Sering kamu putar** dari statistik dengar di perangkat.
- **Pencarian suara:** tombol mikrofon (Web Speech, `id-ID`) hanya muncul bila peramban mendukung. WebView Android bawaan umumnya tidak punya API ini, jadi di APK tombol tidak tampil (perlu jembatan native bila ingin ada).
- **Lirik:** baris yang cocok ditebalkan; cocok juga bila 80% kata kunci (4 kata ke atas) ada di satu baris.

## v6.3 — Cadangan saat YouTube habis (`extra92.js`)
- Pencarian tidak bergantung pada YouTube: hasil JioSaavn dan Deezer tampil sendiri, YouTube hanya tambahan. Pesan galat YouTube baru muncul bila semua sumber kosong.
- Pemutaran lagu Deezer: dulu selalu mencari versi YouTube. Sekarang YouTube yang terdeteksi mati (429 atau 501, diingat 10 menit) dilewati, lagu langsung dicarikan di JioSaavn. Bila YouTube sehat tapi tidak menemukan lagunya, JioSaavn dicoba sebagai cadangan terakhir.
- Pencocokan JioSaavn ketat (judul sama persis setelah dibersihkan, artis cocok) agar tidak memutar lagu yang salah. Lagu yang tidak ada di JioSaavn tetap berakhir "tidak bisa diputar".
- Lagu JioSaavn tidak berubah: sudah diputar langsung, dan baru jatuh ke YouTube bila audionya gagal.


## iOS / IPA (Capacitor)

Proyek web Loopify dapat dibungkus menjadi host app iOS menggunakan Capacitor tanpa mengganti API Vercel, sumber musik, atau jalur build APK Android. Konfigurasi ada di `capacitor.config.json`; workflow `.github/workflows/build-ios.yml` berjalan di macOS GitHub Actions dan mengekspor IPA bertanda tangan.

**Secrets GitHub yang wajib disiapkan** untuk build IPA Ad Hoc: `IOS_CERTIFICATE_BASE64` (sertifikat distribusi Apple dalam P12 yang di-base64), `IOS_CERTIFICATE_PASSWORD`, `IOS_PROVISION_PROFILE_BASE64` (profil Ad Hoc untuk `com.loopify.ios`, base64), dan `IOS_TEAM_ID`. Tanpa signing Apple, workflow sengaja berhenti dan tidak menghasilkan IPA yang diklaim bisa dipasang.

iOS mengaktifkan background audio melalui `AVAudioSession` dan `UIBackgroundModes=audio`; kontrol layar kunci bergantung pada dukungan Media Session/WebKit dan metadata yang dikirim player. `ios-native/WidgetExtension/LoopifyLiveActivity.swift` adalah sumber awal tampilan Live Activity/Dynamic Island, tetapi masih perlu ditambahkan sebagai Widget Extension target di Xcode, disambungkan ke pembaruan status playback, dan ditandatangani dengan App Group/capability yang sesuai. Karena itu, Dynamic Island, widget Home Screen, dan kontrol native penuh **belum dianggap selesai/aktif** hanya dengan workflow host app ini.

Untuk build lokal: `npm install`, `npm run build`, salin hasil web ke `www/`, lalu `npx cap add ios` (sekali) dan `npx cap sync ios`; buka `ios/App/App.xcodeproj` di Xcode pada macOS untuk pengaturan signing dan extension.

## iOS / IPA (Capacitor)

Proyek web Loopify dapat dibungkus menjadi host app iOS menggunakan Capacitor tanpa mengganti API Vercel, sumber musik, atau jalur build APK Android. Konfigurasi ada di `capacitor.config.json`; workflow `.github/workflows/build-ios.yml` berjalan di macOS GitHub Actions dan mengekspor IPA bertanda tangan.

**Secrets GitHub yang wajib disiapkan** untuk build IPA Ad Hoc: `IOS_CERTIFICATE_BASE64` (sertifikat distribusi Apple dalam P12 yang di-base64), `IOS_CERTIFICATE_PASSWORD`, `IOS_PROVISION_PROFILE_BASE64` (profil Ad Hoc untuk `com.loopify.ios`, base64), dan `IOS_TEAM_ID`. Tanpa signing Apple, workflow sengaja berhenti dan tidak menghasilkan IPA yang diklaim bisa dipasang.

iOS mengaktifkan background audio melalui `AVAudioSession` dan `UIBackgroundModes=audio`; kontrol layar kunci bergantung pada dukungan Media Session/WebKit dan metadata yang dikirim player. `ios-native/WidgetExtension/LoopifyLiveActivity.swift` adalah sumber awal tampilan Live Activity/Dynamic Island, tetapi masih perlu ditambahkan sebagai Widget Extension target di Xcode, disambungkan ke pembaruan status playback, dan ditandatangani dengan App Group/capability yang sesuai. Karena itu, Dynamic Island, widget Home Screen, dan kontrol native penuh **belum dianggap selesai/aktif** hanya dengan workflow host app ini.

Untuk build lokal: `npm install`, `npm run build`, salin hasil web ke `www/`, lalu `npx cap add ios` (sekali) dan `npx cap sync ios`; buka `ios/App/App.xcodeproj` di Xcode pada macOS untuk pengaturan signing dan extension.
