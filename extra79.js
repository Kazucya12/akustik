/* v4.84: gambar lagu & artis yang kosong diisi dari Deezer; Pengaturan satu daftar berikon dengan halaman sendiri; tombol Profil disatukan */
(function(){
  var C={};try{C=ls.get('ph79',{})||{}}catch(e){}
  var busy=0,seen={},none={},bad={};
  var BLANK='data:image/svg+xml,'+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='#3a3a40'/><text x='50' y='66' font-size='46' text-anchor='middle' fill='#bbb'>\u266A</text></svg>");
  /* gambar rusak (tautan mati) diganti pengganti, lalu dicarikan lagi */
  document.addEventListener('error',function(e){
    var i=e.target;if(!i||i.tagName!=='IMG'||!/^https:/.test(i.src)||!i.closest('#app'))return;
    var u=i.getAttribute('src');bad[u]=1;
    known().forEach(function(t){if(t.img===u){t.img='';i._t=t}});
    i.src=i._t?cov(i._t):BLANK;
  },true);
  function known(){
    var out=[];function add(l){(l||[]).forEach(function(t){if(t&&t.title)out.push(t)})}
    try{add(q);if(cur)add([cur]);Object.keys(lists).forEach(function(k){if(Array.isArray(lists[k]))add(lists[k])});add(hist.map(rs));add(songs)}catch(e){}
    return out;
  }
  function nm(s){return String(s||'').toLowerCase().replace(/\(.*?\)|\[.*?\]/g,' ').replace(/[^\p{L}\p{N}]+/gu,' ').trim()}
  function singer(s){return String(s||'').split(/\s*(?:,|&|\bfeat\.?\s|\bft\.?\s)\s*/i)[0].replace(/\s*-\s*topic$/i,'').trim()}
  function empty(u){return!u||String(u).indexOf('data:image/svg')===0}
  function visible(e){var r=e.getBoundingClientRect();return r.width>0&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth}
  /* maksimal 3 permintaan sekaligus; hasil disimpan di perangkat */
  function find(key,url,pick,use){
    if(C[key]&&!bad[C[key]]){use(C[key]);return}
    if(seen[key]||busy>=3)return;
    seen[key]=1;busy++;
    fetch(url).then(function(r){return r.ok?r.json():null}).then(function(j){
      if(!j){delete seen[key];return}
      var u=pick(j);if(!/^https:\/\//.test(u||'')){none[key]=1;return}
      C[key]=u;var k=Object.keys(C);if(k.length>300)delete C[k[0]];try{ls.set('ph79',C)}catch(e){}use(u);
    }).catch(function(){delete seen[key]}).then(function(){busy--});
  }
  /* v4.86: berurutan: thumbnail YouTube -> sampul Deezer -> sampul JioSaavn -> foto artisnya */
  function song(t,use){
    var vid=t.yt&&(t.vid||String(t.id).replace(/^y/,''));
    if(vid&&/^[\w-]{11}$/.test(vid)&&!bad['https://i.ytimg.com/vi/'+vid+'/mqdefault.jpg']){use('https://i.ytimg.com/vi/'+vid+'/mqdefault.jpg');return}
    var a=singer(t.artist),title=nm(t.title);if(!title)return;
    if(/^(youtube|tidak diketahui|lagu saya)$/i.test(a))a='';
    var key=title+'|'+nm(a),q=encodeURIComponent((a+' '+t.title).trim().slice(0,90));
    function pick(l){
      var me=nm(a),m=(Array.isArray(l)?l:[]).filter(function(x){
        if(!x||!x.img||bad[x.img])return false;
        var xt=nm(x.title),xa=nm(x.artist),art=!!me&&!!xa&&(xa.indexOf(me)>=0||me.indexOf(xa)>=0);
        return art?(xt===title||xt.indexOf(title)===0||title.indexOf(xt)===0):(!me&&xt===title);
      })[0];
      return m&&m.img;
    }
    if(!none['s:'+key])find('s:'+key,'/api/artist?dsearch='+q,pick,use);
    else if(!none['j:'+key])find('j:'+key,'/api/jiosaavn?action=search&q='+q,pick,use);
    else if(a)artist(a,use);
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
    var map=null;
    app.querySelectorAll('img[src^="data:image/svg"],img[src=""]').forEach(function(img){
      if(img.getAttribute('src')===''){img.src=BLANK;return}
      if(!visible(img))return;
      var src=img.getAttribute('src'),t=trackOf(img)||img._t;
      if(!t){
        if(!map){map={};known().forEach(function(x){if(!x.img)map[cov(x)+'|'+nm(x.title)]=x})}
        var row=img.parentElement,txt='';for(var n=0;row&&n<3&&!txt;n++,row=row.parentElement)txt=nm(row.textContent);
        var hit=Object.keys(map).filter(function(k){var p=k.lastIndexOf('|');return k.slice(0,p)===src&&txt.indexOf(k.slice(p+1))>=0})[0];
        t=hit&&map[hit];
      }
      if(!t||t.loc||t.radio)return;
      song(t,function(u){if(empty(t.img)||bad[t.img])t.img=u;if(img.getAttribute('src')===src)img.src=u});
    });
    /* kartu "Tentang artis" dan daftar artis di Library */
    app.querySelectorAll('.x17ab img,[onclick^="artistPg("] img').forEach(function(img){
      if(!visible(img))return;
      var box=img.closest('[onclick^="artistPg("]'),b=box?box.querySelector('b'):null;
      var n=b?b.textContent:(cur&&img.closest('.x17ab')?cur.artist:'');
      if(!n||img.dataset.p===n)return;
      artist(n,function(u){img.dataset.p=n;img.src=u});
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
