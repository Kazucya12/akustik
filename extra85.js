/* v6.0 Personal Music Experience (pasangan extra85.css): kartu Journey di Beranda, Music Journey
   (level, misi harian, gelar), Discover Swipe (geser kanan = suka). Dimuat setelah extra84.js. */
(function(){
  'use strict';
  var E=function(s){return esc(s)};
  function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
  function dk(d){d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}

  /* ---------- data Journey ---------- */
  var J=ls.get('jr85',null)||{};
  J.songs=J.songs||{};J.fav=J.fav||0;J.md=J.md||0;J.night=J.night||0;J.early=J.early||0;J.t=J.t||'';J.d=J.d||dk();J.ok=J.ok||0;
  function sv(){ls.set('jr85',J)}
  function roll(){if(J.d!==dk()){J.d=dk();J.songs={};J.fav=0;J.ok=0;sv()}}
  roll();
  function missions(){var s=Math.floor((ls.get('wk',{})[dk()]||0)/60),n=Object.keys(J.songs).length;
    return[['⏱','Dengar 20 menit hari ini',Math.min(s,20),20,' mnt'],['🎵','Putar 5 lagu berbeda',Math.min(n,5),5,' lagu'],['♥','Tambah 1 lagu ke Favorit',Math.min(J.fav,1),1,'']]}
  function chk(){if(J.ok)return;var m=missions();if(m.every(function(x){return x[2]>=x[3]})){J.ok=1;J.md++;sv();try{toast('Semua misi hari ini selesai 🎉')}catch(e){}}}
  var _s=stat,tk=0;
  stat=function(a){var b=+stt.tot||0;_s(a);var d=(+stt.tot||0)-b;
    try{if(d>0&&d<5&&cur){roll();if(cur._cn)J.songs[cur.id]=1;var h=new Date().getHours();if(h>=22||h<4)J.night+=d;if(h>=4&&h<8)J.early+=d;chk();if(Date.now()-tk>15000){tk=Date.now();sv()}}}catch(e){}};
  var _f=fav;
  fav=function(){var was=!!(cur&&isF(cur));_f.apply(this,arguments);try{if(cur&&!was&&isF(cur)){roll();J.fav++;chk();sv()}}catch(e){}};
  addEventListener('pagehide',sv);

  var LV=[[0,'Pendengar Baru','🌱'],[60,'Penikmat Musik','🎧'],[300,'Pecinta Lagu','💜'],[900,'Melodi Setia','🎶'],[2400,'Audiophile','🔊'],[6000,'Legenda Musik','👑'],[15000,'Maestro Loopify','🏆']];
  function xp(){return Math.floor((+stt.tot||0)/60)+10*J.md}
  function lvl(){var x=xp(),i=0;while(i<LV.length-1&&x>=LV[i+1][0])i++;var nx=LV[i+1];
    return{i:i,n:LV[i][1],e:LV[i][2],x:x,hi:nx?nx[0]:null,nn:nx?nx[1]:'',p:nx?(x-LV[i][0])/(nx[0]-LV[i][0]):1}}
  function streak(){var wk=ls.get('wk',{}),n=0,d=new Date();if((wk[dk(d)]||0)<30)d=new Date(d.getTime()-864e5);
    while((wk[dk(d)]||0)>=30){n++;d=new Date(d.getTime()-864e5)}return n}
  function titles(){var tot=+stt.tot||0,na=Object.keys(stt.ar||{}).length;
    return[['🌙','Night Owl','Dengar 1 jam antara 22.00 dan 04.00',J.night>=3600],['🌅','Early Bird','Dengar 30 menit antara 04.00 dan 08.00',J.early>=1800],
      ['🧭','Explorer','Dengar 10 artis berbeda',na>=10],['🔥','Setia','Streak 7 hari',streak()>=7],['💿','Kolektor','20 lagu di Favorit',favs.length>=20],
      ['🎸','Music Addict','Dengar 50 jam',tot>=180000],['🏅','Rajin Misi','Selesaikan misi harian 5 kali',J.md>=5]]}
  function fmtH(s){var h=Math.floor(s/3600),m=Math.round(s%3600/60);if(m==60){h++;m=0}return h?h+' j '+m+' mnt':m+' mnt'}

  window.goJourney85=function(){rbP=0;roll();var L=lvl(),ms=missions(),ts=titles(),n=ts.filter(function(x){return x[3]}).length,tot=+stt.tot||0,na=Object.keys(stt.ar||{}).length;
    sub(shd('Music Journey')+
      '<div class="x85h"><div class="x85e">'+L.e+'</div><b>'+E(L.n)+'</b><small>Level '+(L.i+1)+' · '+L.x+' XP'+(L.hi?' / '+L.hi:'')+'</small>'+
      '<div class="x85p"><i style="width:'+Math.round(L.p*100)+'%"></i></div><small>'+(L.hi?(L.hi-L.x)+' XP lagi menuju '+E(L.nn):'Level tertinggi tercapai')+'</small>'+(J.t?'<span class="x85t">'+E(J.t)+'</span>':'')+'</div>'+
      '<div class="x85s"><div><i>🔥</i><b>'+streak()+'</b><small>hari beruntun</small></div><div><i>⏱</i><b>'+E(fmtH(tot))+'</b><small>total dengar</small></div><div><i>🎤</i><b>'+na+'</b><small>artis</small></div></div>'+
      '<div class="sec"><h3>Misi hari ini'+(J.ok?' ✅':'')+'</h3></div><div class="x85m">'+ms.map(function(m){var ok=m[2]>=m[3];
        return'<div class="'+(ok?'ok':'')+'"><span>'+m[0]+'</span><div><b>'+m[1]+'</b><div class="x85p s"><i style="width:'+Math.round(m[2]/m[3]*100)+'%"></i></div></div><small>'+(ok?'✓':m[2]+'/'+m[3]+m[4])+'</small></div>'}).join('')+'</div>'+
      '<div class="sec"><h3>Gelar ('+n+'/'+ts.length+')</h3></div><small style="display:block;margin:0 4px 8px;color:var(--mu)">Ketuk gelar yang terbuka untuk dipasang di Beranda.</small><div class="x85b">'+
      ts.map(function(x,i){return'<div class="'+(x[3]?(J.t===x[1]?'on':''):'off')+'" onclick="'+(x[3]?'tit85('+i+')':'')+'"><i>'+x[0]+'</i><b>'+E(x[1])+'</b><small>'+E(x[3]?(J.t===x[1]?'Dipakai':'Terbuka'):x[2])+'</small></div>'}).join('')+'</div>')};
  window.tit85=function(i){var t=titles()[i];if(!t||!t[3])return;J.t=(J.t===t[1])?'':t[1];sv();goJourney85()};

  /* ---------- Artis Favorit ---------- */
  function favArtists(){return Object.keys(stt.ar||{}).map(function(n){return{n:n,s:+stt.ar[n]||0}}).filter(function(x){return x.s>20&&x.n&&x.n!=='Tidak diketahui'}).sort(function(a,b){return b.s-a.s}).slice(0,8).map(function(x){return x.n})}

  /* ---------- Discover Swipe ---------- */
  var SW={deck:[],i:0,liked:[],auto:false,busy:false};
  function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
  function seenSet(){var o={};(ls.get('sw85',[])||[]).forEach(function(k){o[k]=1});return o}
  function markSeen(id){var a=ls.get('sw85',[])||[];a.push(String(id));ls.set('sw85',a.slice(-300))}
  function build(){
    var qs=['lagu populer indonesia'].concat(favArtists().slice(0,2).map(function(a){return a+' lagu'}));
    return Promise.all(qs.map(function(q){return ytSearch(q).catch(function(){return[]})})).then(function(rs2){
      var base=(Array.isArray(trRes)?trRes:[]).concat([].concat.apply([],rs2),sg().slice(0,20)),seen=seenSet(),have={},out=[];
      base.forEach(function(t){if(!t||t.id==null||have[t.id]||seen[String(t.id)]||isF(t))return;have[t.id]=1;if(t.h==null)t.h=hh(t.title);out.push(t)});
      return shuffle(out).slice(0,30)})}
  window.goSwipe85=function(){rbP=0;SW.busy=true;
    sub(shd('Discover Swipe')+'<div class="x85w" id="x85w"><div class="em">Menyiapkan lagu untukmu…</div></div>');
    build().then(function(d){SW.deck=d;SW.i=0;SW.liked=[];SW.busy=false;lists.sw85=d;drawSw()})};
  function drawSw(){var w=document.getElementById('x85w');if(!w)return;var d=SW.deck,i=SW.i;
    if(!d.length){w.innerHTML='<div class="em">Belum ada lagu baru untuk ditemukan.<br><a style="color:var(--p2)" onclick="goSwipe85()">Coba lagi</a></div>';return}
    if(i>=d.length){lists.swl=SW.liked.slice();w.innerHTML='<div class="x85d"><div class="x85e">🎉</div><b>Semua sudah dilihat</b><small>'+SW.liked.length+' lagu masuk Favorit</small>'+(SW.liked.length?'<button class="btn" onclick="play(lists.swl,0);openP()">▶ Putar yang disukai</button>':'')+'<button class="btn g" onclick="x85more()">Temukan lagi</button></div>';return}
    var cards=[2,1,0].map(function(k){var t=d[i+k];if(!t)return'';return'<div class="x85c" data-k="'+k+'" style="--k:'+k+'"><img src="'+E(cov(t))+'" alt="" draggable="false"><div class="x85i"><b>'+E(t.title)+'</b><small>'+E(t.artist)+'</small></div><i class="x85l">SUKA</i><i class="x85n">LEWATI</i></div>'}).join('');
    w.innerHTML='<div class="x85k">'+cards+'</div><div class="x85a"><button class="x85x" onclick="x85act(-1)" aria-label="Lewati">✕</button><button class="x85y" onclick="x85pv()" aria-label="Putar cuplikan">▶</button><button class="x85z" onclick="x85act(1)" aria-label="Suka">♥</button></div><small class="x85q">'+(i+1)+' / '+d.length+' · geser kanan untuk suka, kiri untuk lewati</small>';
    bindDrag(w.querySelector('.x85c[data-k="0"]'));
    if(SW.auto)x85pv(true)}
  window.x85more=function(){var a=ls.get('sw85',[])||[];goSwipe85()};
  window.x85pv=function(q){var t=SW.deck[SW.i];if(!t)return;SW.auto=true;try{play(SW.deck,SW.i)}catch(e){}};
  window.x85act=function(dir){if(SW.busy)return;var c=document.querySelector('.x85c[data-k="0"]');if(!c)return;fly(c,dir)};
  function fly(c,dir){if(SW.busy)return;SW.busy=true;c.style.transition='transform .28s ease-in,opacity .28s';c.style.transform='translate('+(dir*140)+'%,-6%) rotate('+(dir*22)+'deg)';c.style.opacity='0';
    var t=SW.deck[SW.i];
    if(dir>0&&t&&!isF(t)){favs=favs.concat([svt(t)]);ls.set('favs',favs);SW.liked.push(t);roll();J.fav++;chk();sv()}
    if(t)markSeen(t.id);
    setTimeout(function(){SW.i++;SW.busy=false;drawSw()},260)}
  function bindDrag(c){if(!c)return;var sx=0,sy=0,dx=0,on=0,pid=null;
    c.addEventListener('pointerdown',function(e){if(SW.busy)return;on=1;sx=e.clientX;sy=e.clientY;dx=0;pid=e.pointerId;try{c.setPointerCapture(pid)}catch(x){}c.style.transition='none'});
    c.addEventListener('pointermove',function(e){if(!on)return;dx=e.clientX-sx;var dy=(e.clientY-sy)*.25;c.style.transform='translate('+dx+'px,'+dy+'px) rotate('+(dx/18)+'deg)';
      var p=Math.min(1,Math.abs(dx)/110);c.querySelector('.x85l').style.opacity=dx>0?p:0;c.querySelector('.x85n').style.opacity=dx<0?p:0});
    function end(){if(!on)return;on=0;if(Math.abs(dx)>100){fly(c,dx>0?1:-1)}else{c.style.transition='transform .25s cubic-bezier(.2,1.4,.4,1)';c.style.transform='';c.querySelector('.x85l').style.opacity=0;c.querySelector('.x85n').style.opacity=0}}
    c.addEventListener('pointerup',end);c.addEventListener('pointercancel',end)}

  /* ---------- sisipkan ke Beranda & menu profil ---------- */
  function inject(){try{
    var v=document.getElementById('v');if(!v)return;
    if(v.querySelector('.hero')){
      if(!v.querySelector('[data-x85="j"]')){var L=lvl(),ms=missions(),dn=ms.filter(function(x){return x[2]>=x[3]}).length,jc=document.createElement('div');jc.setAttribute('data-x85','j');
        jc.innerHTML='<div class="x85j" onclick="goJourney85()"><div class="x85e">'+L.e+'</div><div><b>'+E(L.n)+(J.t?' · '+E(J.t):'')+'</b><small>Misi hari ini '+dn+'/'+ms.length+' · 🔥 '+streak()+' hari</small><div class="x85p s"><i style="width:'+Math.round(L.p*100)+'%"></i></div></div></div>'+
          '<div class="x85r"><button onclick="goSwipe85()"><i>💘</i><b>Discover Swipe</b><small>Geser untuk temukan lagu</small></button><button onclick="goJourney85()"><i>🧭</i><b>Music Journey</b><small>Level, misi, gelar</small></button></div>';
        var sec=v.querySelector('.sec');if(sec)sec.parentNode.insertBefore(jc,sec);else v.appendChild(jc)}
    }
    if(!v.querySelector('[data-x85="m"]')){var s=v.querySelector('.ft[onclick="goStat()"]');
      if(s){[['🧭','Music Journey','goJourney85()'],['💘','Discover Swipe','goSwipe85()']].forEach(function(x){var d=document.createElement('div');d.className='ft';d.setAttribute('data-x85','m');d.setAttribute('onclick',x[2]);d.innerHTML='<span>'+x[0]+'</span><div>'+x[1]+'</div>';s.parentNode.insertBefore(d,s)})}}
  }catch(e){console.error('[loopify] x85',e)}}
  var it;try{new MutationObserver(function(){clearTimeout(it);it=setTimeout(inject,120)}).observe(document.body,{childList:true,subtree:true})}catch(e){}
  window.x85={lvl:lvl,titles:titles,streak:streak,fmtH:fmtH,xp:xp,J:function(){return J}};
  inject();
})();
