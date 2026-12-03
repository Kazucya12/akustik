/* Loopify 4.5.7 — Studio upgrade. Additive only: preserves existing API, queue and playback engine. */
(function(){
  'use strict';
  var KEY='loopify_studio_prefs_v1';
  function read(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return {}}}
  var prefs=read();
  function save(){try{localStorage.setItem(KEY,JSON.stringify(prefs))}catch(e){}}
  function el(tag,attrs,html){var n=document.createElement(tag);Object.keys(attrs||{}).forEach(function(k){if(k==='class')n.className=attrs[k];else n.setAttribute(k,attrs[k])});if(html!=null)n.innerHTML=html;return n}
  function apply(){var h=document.documentElement;h.setAttribute('data-lf-theme',prefs.theme||'coral');h.setAttribute('data-lf-text',prefs.text||'normal');h.classList.toggle('lf-reduced-motion',!!prefs.motion);h.classList.toggle('lf-high-contrast',!!prefs.contrast);h.classList.toggle('lf-simple',!!prefs.simple)}
  function row(label,control){var r=el('div',{class:'lf82-row'});r.appendChild(el('span',{},label));r.appendChild(control);return r}
  function select(key,options){var s=el('select',{'aria-label':key});options.forEach(function(o){var op=el('option',{value:o[0]},o[1]);s.appendChild(op)});s.value=prefs[key]||options[0][0];s.addEventListener('change',function(){prefs[key]=s.value;save();apply()});return s}
  function check(key,label){var c=el('input',{type:'checkbox','aria-label':label});c.checked=!!prefs[key];c.addEventListener('change',function(){prefs[key]=c.checked;save();apply()});return c}
  function card(icon,title,desc,tag,wide){var c=el('div',{class:'lf82-card'+(wide?' wide':'')});c.appendChild(el('div',{class:'ico'},icon));c.appendChild(el('strong',{},title));c.appendChild(el('small',{},desc));if(tag)c.appendChild(el('span',{class:'lf82-tag'},tag));return c}
  function open(){var p=document.getElementById('lf82');if(p){p.classList.add('on');p.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';var x=p.querySelector('.lf82-close');if(x)x.focus()}}
  function close(){var p=document.getElementById('lf82');if(p){p.classList.remove('on');p.setAttribute('aria-hidden','true');document.body.style.overflow='';var b=document.getElementById('lf82-launch');if(b)b.focus()}}
  function build(){if(document.getElementById('lf82'))return;
    var launch=el('button',{id:'lf82-launch','aria-label':'Buka Loopify Studio','type':'button'},'<b>✦</b> Studio');launch.addEventListener('click',open);document.body.appendChild(launch);
    var panel=el('section',{id:'lf82','aria-hidden':'true','aria-label':'Loopify Studio'}),wrap=el('div',{class:'lf82-wrap'});
    var head=el('div',{class:'lf82-head'});head.appendChild(el('div',{},'<div style="font-size:10px;letter-spacing:.18em;color:var(--p);font-weight:700;margin-bottom:5px">PERSONAL MUSIC SPACE</div><h2>Loopify Studio</h2><p>Atur pengalaman mendengarkan sesuai kebutuhanmu.</p>'));var closeBtn=el('button',{class:'lf82-close','aria-label':'Tutup Studio',type:'button'},'×');closeBtn.addEventListener('click',close);head.appendChild(closeBtn);wrap.appendChild(head);
    var grid=el('div',{class:'lf82-grid'});
    grid.appendChild(card('🎧','Audio Experience','Akses equalizer, preset, crossfade dan kontrol pemutar yang sudah tersedia di aplikasi.','AUDIO',false));
    grid.appendChild(card('🎤','Lyrics Studio','Lirik sinkron, tampilan penuh dan opsi lirik layar kunci jika didukung sumber/perangkat.','LYRICS',false));
    grid.appendChild(card('〰️','Visualizer','Efek visual mengikuti audio. Ketersediaan bergantung pada implementasi player/perangkat.','VISUAL',false));
    grid.appendChild(card('⬇️','Offline Library','Kelola file lokal dan unduhan yang diizinkan penyedia musik.','OFFLINE',false));
    grid.appendChild(card('✦','Smart Discovery','Gunakan pencarian, artis, riwayat, dan rekomendasi yang tersedia; AI generatif belum diaktifkan otomatis.','SMART',false));
    grid.appendChild(card('▦','Widgets & Android','Notifikasi, background playback, lock screen dan widget memerlukan dukungan APK native.','ANDROID',false));
    grid.appendChild(card('🚀','Roadmap Loopify','Fondasi → Premium Experience → Smart Ecosystem → Android Experience. Pembaruan dilakukan bertahap agar sistem lama tetap stabil.','ROADMAP',true));
    var pref=el('div',{class:'lf82-card wide'});pref.appendChild(el('h3',{},'Personalisasi & aksesibilitas'));
    pref.appendChild(row('Tema warna',select('theme',[['coral','Coral Luxury'],['midnight','Midnight Ice'],['amoled','AMOLED Black']])));
    pref.appendChild(row('Ukuran teks',select('text',[['normal','Normal'],['large','Besar'],['xlarge','Ekstra besar']])));
    pref.appendChild(row('Mode sederhana',check('simple','Mode sederhana')));
    pref.appendChild(row('Kurangi animasi',check('motion','Kurangi animasi')));
    pref.appendChild(row('Kontras tinggi',check('contrast','Kontras tinggi')));
    grid.appendChild(pref);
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
