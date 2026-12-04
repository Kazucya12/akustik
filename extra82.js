/* Loopify 4.5.7 — Studio upgrade. Additive only: preserves existing API, queue and playback engine. */
(function(){
  'use strict';
  var KEY='loopify_studio_prefs_v1';
  function read(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return {}}}
  var prefs=read();
  var ICONS={asli:['#ffb08a','#ff765e'],biru:['#4dceff','#ff5bca'],hijau:['#4dff9e','#ad5bff'],pink:['#ff4dd2','#d2ff5b'],merah:['#ff4d5d','#66ff5b'],neon:['#76ff4d','#5b79ff'],mono:['#e8e8e8','#8a8a8a']};
  /* daftar yang sama persis dengan Pengaturan > Ikon aplikasi (extra46.js): [kunci, nama, warna1, warna2] */
  var PK=[['asli','Asli','#7c4dff','#ff8a5b'],['biru','Biru','#4dceff','#ff5bca'],['hijau','Hijau','#4dff9e','#ad5bff'],['pink','Pink','#ff4dd2','#d2ff5b'],['merah','Merah','#ff4d5d','#66ff5b'],['neon','Neon','#76ff4d','#5b79ff'],['mono','Mono','#e8e8e8','#8a8a8a']];
  function curIcon(){var N=window.LoopifyNative,k=prefs.icon;try{if(N&&N.getIcon){var g=N.getIcon();if(g)k=g}}catch(e){}return ICONS[k]?k:'asli'}
  function save(){try{localStorage.setItem(KEY,JSON.stringify(prefs))}catch(e){}}
  function el(tag,attrs,html){var n=document.createElement(tag);Object.keys(attrs||{}).forEach(function(k){if(k==='class')n.className=attrs[k];else n.setAttribute(k,attrs[k])});if(html!=null)n.innerHTML=html;return n}
  function apply(){var h=document.documentElement;h.setAttribute('data-lf-theme',prefs.theme||'coral');var ic=ICONS[curIcon()]||ICONS.asli;h.style.setProperty('--lf-icon-a',ic[0]);h.style.setProperty('--lf-icon-b',ic[1]);var g=document.getElementById('spg');if(g){var stops=g.querySelectorAll('stop');if(stops[0])stops[0].setAttribute('stop-color',ic[0]);if(stops[1])stops[1].setAttribute('stop-color',ic[1])}var fav=document.querySelector('link[rel="icon"]');if(fav){var svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="g"><stop stop-color="'+ic[0]+'"/><stop offset="1" stop-color="'+ic[1]+'"/></linearGradient></defs><rect width="100" height="100" rx="24" fill="#10131e"/><path d="M20 52a30 30 0 0 1 60 0M31 51v20m13-31v31m13-23v23m13-14v14" fill="none" stroke="url(#g)" stroke-width="8" stroke-linecap="round"/></svg>';fav.href='data:image/svg+xml,'+encodeURIComponent(svg)}h.setAttribute('data-lf-text',prefs.text||'normal');h.classList.toggle('lf-reduced-motion',!!prefs.motion);h.classList.toggle('lf-high-contrast',!!prefs.contrast);h.classList.toggle('lf-simple',!!prefs.simple)}
  function row(label,control){var r=el('div',{class:'lf82-row'});r.appendChild(el('span',{},label));r.appendChild(control);return r}
  function select(key,options){var s=el('select',{'aria-label':key});options.forEach(function(o){var op=el('option',{value:o[0]},o[1]);s.appendChild(op)});s.value=prefs[key]||options[0][0];s.addEventListener('change',function(){prefs[key]=s.value;save();apply()});return s}
  function check(key,label){var c=el('input',{type:'checkbox','aria-label':label});c.checked=!!prefs[key];c.addEventListener('change',function(){prefs[key]=c.checked;save();apply()});return c}
  function card(icon,title,desc,tag,wide,act){var c=el('div',{class:'lf82-card'+(wide?' wide':'')+(act?' lf82-act':'')});if(act){c.setAttribute('role','button');c.setAttribute('tabindex','0');c.setAttribute('aria-label','Buka '+title);var go=function(){close();setTimeout(function(){try{act()}catch(e){console.error('[loopify] studio',e)}},80)};c.addEventListener('click',go);c.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}})}c.appendChild(el('div',{class:'ico'},icon));c.appendChild(el('strong',{},title));c.appendChild(el('small',{},desc));if(tag)c.appendChild(el('span',{class:'lf82-tag'},tag+(act?' · Buka ›':'')));return c}
  function open(){var p=document.getElementById('lf82');if(p){p.classList.add('on');p.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';var x=p.querySelector('.lf82-close');if(x)x.focus()}}
  function close(){var p=document.getElementById('lf82');if(p){p.classList.remove('on');p.setAttribute('aria-hidden','true');document.body.style.overflow='';var b=document.getElementById('lf82-launch');if(b)b.focus()}}
  function build(){if(document.getElementById('lf82'))return;
    var launch=el('button',{id:'lf82-launch','aria-label':'Buka Loopify Studio','type':'button'},'<b><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/></svg></b> Studio');launch.addEventListener('click',open);document.body.appendChild(launch);
    var panel=el('section',{id:'lf82','aria-hidden':'true','aria-label':'Loopify Studio'}),wrap=el('div',{class:'lf82-wrap'});
    var head=el('div',{class:'lf82-head'});head.appendChild(el('div',{},'<div style="font-size:10px;letter-spacing:.18em;color:var(--p);font-weight:700;margin-bottom:5px">PERSONAL MUSIC SPACE</div><h2>Loopify Studio</h2><p>Atur pengalaman mendengarkan sesuai kebutuhanmu.</p>'));var closeBtn=el('button',{class:'lf82-close','aria-label':'Tutup Studio',type:'button'},'×');closeBtn.addEventListener('click',close);head.appendChild(closeBtn);wrap.appendChild(head);
    var grid=el('div',{class:'lf82-grid'});
    grid.appendChild(card('🎧','Audio Experience','Akses equalizer, preset, crossfade dan kontrol pemutar yang sudah tersedia di aplikasi.','AUDIO',false,function(){if(typeof goEq==='function')goEq()}));
    grid.appendChild(card('🎤','Lyrics Studio','Lirik sinkron, tampilan penuh dan opsi lirik layar kunci jika didukung sumber/perangkat.','LYRICS',false,function(){if(window.Loopify5&&window.Loopify5.open)window.Loopify5.open('lyrics')}));
    grid.appendChild(card('〰️','Visualizer','Efek visual mengikuti audio. Ketersediaan bergantung pada implementasi player/perangkat.','VISUAL',false,function(){if(window.Loopify5&&window.Loopify5.open)window.Loopify5.open('visual')}));
    grid.appendChild(card('⬇️','Offline Library','Kelola file lokal dan unduhan yang diizinkan penyedia musik.','OFFLINE',false,function(){if(typeof goOff41==='function')goOff41()}));
    grid.appendChild(card('✦','Smart Discovery','Gunakan pencarian, artis, riwayat, dan rekomendasi yang tersedia; AI generatif belum diaktifkan otomatis.','SMART',false,function(){if(typeof goSwipe85==='function')goSwipe85();else if(typeof go==='function')go('explore')}));
    grid.appendChild(card('▦','Widgets & Android','Notifikasi, background playback, lock screen dan widget memerlukan dukungan APK native.','ANDROID',false,function(){if(typeof goSet==='function')goSet()}));
    grid.appendChild(card('🚀','Roadmap Loopify','Fondasi → Premium Experience → Smart Ecosystem → Android Experience. Pembaruan dilakukan bertahap agar sistem lama tetap stabil.','ROADMAP',true));
    var pref=el('div',{class:'lf82-card wide'});pref.appendChild(el('h3',{},'Personalisasi & aksesibilitas'));
    pref.appendChild(row('Tema warna',select('theme',[['coral','Coral Luxury'],['midnight','Midnight Ice'],['amoled','AMOLED Black']])));
    pref.appendChild(row('Ukuran teks',select('text',[['normal','Normal'],['large','Besar'],['xlarge','Ekstra besar']])));
    pref.appendChild(row('Mode sederhana',check('simple','Mode sederhana')));
    pref.appendChild(row('Kurangi animasi',check('motion','Kurangi animasi')));
    pref.appendChild(row('Kontras tinggi',check('contrast','Kontras tinggi')));
    grid.appendChild(pref);
    var iconCard=el('div',{class:'lf82-card wide'});iconCard.appendChild(el('h3',{},'Ikon aplikasi'));
    iconCard.appendChild(el('p',{},'Pilihannya sama dengan Pengaturan > Ikon aplikasi. Mengubah ikon di dalam aplikasi, tab browser, dan logo loading. Di APK, ikon launcher ikut berganti (tekan Home untuk menerapkannya).'));
    var iconGrid=el('div',{class:'x46ic',role:'group','aria-label':'Pilih ikon aplikasi'}),now=curIcon();
    PK.forEach(function(c){var b=el('button',{type:'button',class:c[0]===now?'on':'','aria-label':'Ikon '+c[1],'aria-pressed':String(c[0]===now)});
      b.innerHTML='<i style="background:linear-gradient(135deg,'+c[2]+','+c[3]+')"><img src="'+(c[0]==='asli'?'apk-icon.png':'icon-'+c[0]+'.png')+'" alt="" loading="lazy" onerror="this.remove()"></i>'+c[1];
      b.addEventListener('click',function(){prefs.icon=c[0];save();try{if(typeof window.icoSet==='function')window.icoSet(c[0])}catch(e){}apply();iconGrid.querySelectorAll('button').forEach(function(x){x.classList.remove('on');x.setAttribute('aria-pressed','false')});b.classList.add('on');b.setAttribute('aria-pressed','true')});iconGrid.appendChild(b)});
    iconCard.appendChild(iconGrid);grid.appendChild(iconCard);
    var account=el('div',{class:'lf82-card wide'});account.appendChild(el('h3',{},'Akun & keamanan data'));
    account.appendChild(el('p',{},'Playlist dan pengaturan tetap mengikuti sistem penyimpanan Loopify. Buat cadangan sebelum pindah perangkat.'));
    var actions=el('div',{class:'lf82-actions'});var exp=el('button',{type:'button',class:'primary'},'Ekspor cadangan');exp.addEventListener('click',function(){if(typeof window.bkExp==='function')window.bkExp();else alert('Fitur cadangan belum tersedia pada build ini.')});var imp=el('button',{type:'button'},'Pulihkan cadangan');imp.addEventListener('click',function(){var f=document.getElementById('fbk');if(f)f.click();else alert('Pemilih cadangan tidak ditemukan.')});actions.appendChild(exp);actions.appendChild(imp);account.appendChild(actions);grid.appendChild(account);
    var diag=el('div',{class:'lf82-card wide'});diag.appendChild(el('h3',{},'Pemeriksaan perangkat'));
    var info=[['Browser',navigator.userAgent.includes('Android')?'Android WebView / Browser':'Browser web'],['Koneksi',navigator.onLine?'Terhubung':'Offline'],['Penyimpanan',navigator.storage&&navigator.storage.estimate?'Dukungan estimasi tersedia':'Estimasi tidak didukung'],['Mode aplikasi',window.LoopifyNative?'Jembatan Android terdeteksi':'Mode web / PWA']];
    info.forEach(function(a){diag.appendChild(row(a[0],el('span',{},a[1])))});
    diag.appendChild(el('div',{class:'lf82-note'},'Status ini hanya pemeriksaan dasar perangkat, bukan tes kualitas jaringan, lisensi unduhan, atau jaminan semua fitur native aktif.'));
    grid.appendChild(diag);wrap.appendChild(grid);
    var foot=el('p',{},'Loopify Studio · Fitur premium ditampilkan sebagai katalog kemampuan. Pembayaran, langganan, dan penguncian fitur belum diaktifkan oleh panel ini.');wrap.appendChild(foot);panel.appendChild(wrap);panel.addEventListener('click',function(e){if(e.target===panel)close()});document.body.appendChild(panel);
  }
  apply();
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
  document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
})();
