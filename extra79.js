/* v4.84: gambar lagu & artis yang kosong diisi dari Deezer; Pengaturan satu daftar berikon dengan halaman sendiri; tombol Profil disatukan */
(function(){
  var C={};try{C=ls.get('ph79',{})||{}}catch(e){}
  var busy=0,seen={};
  function nm(s){return String(s||'').toLowerCase().replace(/\(.*?\)|\[.*?\]/g,' ').replace(/[^\p{L}\p{N}]+/gu,' ').trim()}
  function singer(s){return String(s||'').split(/\s*(?:,|&|\bfeat\.?\s|\bft\.?\s)\s*/i)[0].replace(/\s*-\s*topic$/i,'').trim()}
  function empty(u){return!u||String(u).indexOf('data:image/svg')===0}
  function visible(e){var r=e.getBoundingClientRect();return r.width>0&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth}
  /* maksimal 3 permintaan sekaligus; hasil disimpan di perangkat */
  function find(key,url,pick,use){
    if(C[key]){use(C[key]);return}
    if(seen[key]||busy>=3)return;
    seen[key]=1;busy++;
    fetch(url).then(function(r){return r.ok?r.json():null}).then(function(j){
      if(!j){delete seen[key];return}
      var u=pick(j);if(!/^https:\/\//.test(u||''))return;
      C[key]=u;var k=Object.keys(C);if(k.length>300)delete C[k[0]];try{ls.set('ph79',C)}catch(e){}use(u);
    }).catch(function(){delete seen[key]}).then(function(){busy--});
  }
  function song(t,use){
    var a=singer(t.artist),title=nm(t.title);if(!title)return;
    find('s:'+title+'|'+nm(a),'/api/artist?dsearch='+encodeURIComponent((a+' '+t.title).slice(0,90)),function(l){
      var m=(Array.isArray(l)?l:[]).filter(function(x){var xa=nm(x.artist),me=nm(a);return x.img&&nm(x.title)===title&&me&&(xa.indexOf(me)>=0||me.indexOf(xa)>=0)})[0];
      return m&&m.img;
    },use);
  }
  function artist(n,use){
    n=singer(n);if(!nm(n))return;
    find('a:'+nm(n),'/api/artist?photo='+encodeURIComponent(n),function(j){return j.img},use);
  }
  function trackOf(img){
    var r=img.closest('[onclick]');
    for(var i=0;r&&i<3;i++,r=r.parentElement&&r.parentElement.closest('[onclick]')){
      var s=r.getAttribute('onclick')||'',m=s.match(/P\('(\w+)',(\d+)\)/);
      if(m)return lists[m[1]]&&lists[m[1]][+m[2]];
      m=s.match(/play\(q,(\d+)\)/);if(m)return q[+m[1]];
    }
    if(img.closest('#mp,#pl .disc'))return cur;
    return null;
  }
  function scan(){
    var app=document.getElementById('app');if(!app||document.hidden)return;
    /* lagu */
    app.querySelectorAll('img[src^="data:image/svg"]').forEach(function(img){
      if(!visible(img))return;
      var t=trackOf(img);if(!t||t.loc||t.radio)return;
      song(t,function(u){if(empty(t.img))t.img=u;if(trackOf(img)===t)img.src=u});
    });
    /* artis: beranda */
    app.querySelectorAll('.r76 [data-q76]').forEach(function(b){
      var i=b.querySelector('i');if(!i||i.dataset.p||!visible(i))return;
      artist(b.getAttribute('data-q76'),function(u){i.dataset.p=1;i.textContent='';i.style.backgroundImage='url("'+u.replace(/["\\]/g,'')+'")'});
    });
    /* artis: hasil pencarian */
    app.querySelectorAll('[data-x48r^="ar|"]').forEach(function(row){
      var a=(window.x16A||[])[+row.getAttribute('data-x48r').split('|')[1]],img=row.querySelector('img');
      if(!a||!img||img.dataset.p||!visible(img)||!(a.der||empty(a.img)))return;
      artist(a.name,function(u){img.dataset.p=1;img.src=u});
    });
  }
  setInterval(function(){try{scan()}catch(e){}},900);

  var css=
  '#sp .x57g{margin:0!important;border-radius:0!important;border-width:0 0 1px!important}#sp .x57g[data-first]{border-radius:14px 14px 0 0!important;margin-top:14px!important}#sp .x57g:last-of-type{border-radius:0 0 14px 14px!important;border-bottom:0!important}'+
  '#sp .x57h{display:flex;align-items:center;gap:12px}#sp .x57h:before{content:var(--e,"⚙️");width:30px;height:30px;flex:0 0 30px;border-radius:8px;background:var(--ic,#8e8e93);font-size:16px;line-height:30px;text-align:center}'+
  '#sp .x57h .x57t{margin-right:auto}#sp .x57c{display:none!important}#sp .x57h:after{content:"›";font-size:22px;opacity:.45}'+
  '#sp.s79>.ft,#sp.s79>.x57g:not(.o79){display:none!important}#sp.s79>.x57g.o79{border-radius:14px!important;margin-top:14px!important}#sp.s79 .o79>.x57h{display:none}';
  var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
  var IC=[[/tampil/i,'🎨','#0a84ff'],[/pemutar|suara/i,'🎵','#1db954'],[/lirik/i,'💬','#bf5af2'],[/notif/i,'🔔','#ff453a'],[/data|aplikasi/i,'💾','#ff9f0a']];
  var sp=document.getElementById('sp'),title='';
  function settings(){
    var g=sp.querySelectorAll(':scope>.x57g'),open=null;
    g.forEach(function(x,i){
      if(!i)x.setAttribute('data-first','');
      var h=x.querySelector('.x57h'),t=x.querySelector('.x57t'),m=t&&IC.filter(function(c){return c[0].test(t.textContent)})[0];
      if(m&&h){h.style.setProperty('--e','"'+m[1]+'"');h.style.setProperty('--ic',m[2])}
      var on=!!h&&h.getAttribute('aria-expanded')==='true';x.classList.toggle('o79',on&&!open);if(on&&!open)open=x;
    });
    sp.classList.toggle('s79',!!open);
    var hd=sp.querySelector(':scope>.hd h3');
    if(hd&&g.length){var want=open?open.querySelector('.x57t').textContent:'Pengaturan';if(hd.textContent!==want)hd.textContent=want}
  }
  if(sp){
    new MutationObserver(settings).observe(sp,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-expanded']});
    /* di halaman grup, tombol kembali menutup grup (bukan menutup Pengaturan) */
    sp.addEventListener('click',function(e){
      var b=e.target.closest('#sp>.hd>button');if(!b||!sp.classList.contains('s79'))return;
      var o=sp.querySelector('.x57g.o79');if(!o)return;
      e.preventDefault();e.stopPropagation();window.x57T(o.getAttribute('data-g'));
    },true);
  }
  var v=document.getElementById('v');
  function profile(){
    if(!v.querySelector(':scope>.hd h1')||v.querySelector(':scope>.hd h1').textContent.trim()!=='Profil')return;
    var g=v.querySelectorAll('.x36c');
    for(var i=1;i<g.length;i++){while(g[i].firstElementChild)g[0].appendChild(g[i].firstElementChild);g[i].remove()}
  }
  if(v)new MutationObserver(function(){setTimeout(profile,150)}).observe(v,{childList:true});
})();
