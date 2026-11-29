/* Loopify v4.67 - Pemutar lebih mirip Spotify (pasangan extra67.css). Dimuat setelah extra65.js.
   1) Layar pemutar tidak dirender ulang tiap play/pause (cover tidak berkedip, scroll lirik tidak lompat).
   2) Tombol Sebelumnya: lagu sudah lewat 3 detik -> mulai dari awal dulu.
   3) Shuffle: tidak mengulang lagu sampai semua terputar, Sebelumnya mundur ke lagu yang tadi diputar.
   4) Slider progres: waktu berubah saat digeser, lompat baru saat jari dilepas.
   5) Lirik: auto-scroll berhenti sebentar saat disentuh, baris yang sudah lewat lebih terang,
      geser sinkron lirik per lagu (-/+ 0,5 dtk), lirik dicari begitu lagu mulai.
   6) Warna latar pemutar + mini player diambil dari warna dominan cover.
   8) Baris tombol aksi dirapikan (Unduh, EQ, Antrean + tombol ...), badge "1" pada ulangi satu lagu. */
(function(){
  'use strict';
  if(window.__x67)return;window.__x67=1;

  var Q=function(s,r){return (r||document).querySelector(s)};
  var QA=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var moreOpen=false,drag=0,dragVal=0,ppFlag=0,HOLD=0,lastMark=-9;
  var OFF={};try{OFF=ls.get('ly67o',{})||{}}catch(e){}

  /* ---------- 1. Jangan render ulang seluruh layar pemutar saat hanya play/pause ---------- */
  function keyOf(){
    try{
      var t=cur;if(!t)return'';
      var L=lyc[t.id],ly=(pm||krOn())?((L?L.length:0)+':'+lyS[t.id]):'';
      return [t.id,t.title,t.artist,t.img,pm?1:0,(typeof vsh!=='undefined'&&vsh)?1:0,shuf?1:0,rep,isF(t)?1:0,rate,slEnd?1:0,
        ab.a!=null?1:0,ab.b!=null?1:0,t.off?1:0,t.loc?1:0,typeof ytTab!=='undefined'?ytTab:'',krOn()?1:0,ly].join('|');
    }catch(e){return'x'+Math.random()}
  }
  function canPatch(){
    var pl=Q('#pl');
    if(!cur||!pl||!pl.firstElementChild||pl.firstElementChild.className!=='x67m')return false;
    if(cur.yt&&typeof vsh!=='undefined'&&vsh)return false;
    if(!Q('#sk',pl)||!Q('.ctl .m',pl))return false;
    return pl.getAttribute('data-x67')===keyOf();
  }
  function patchPlay(){
    var h=ic(!act.paused?'pause':'play',30,1);
    QA('#pl .ctl .m,#kr .ctl .m').forEach(function(b){b.innerHTML=h});
    try{tick()}catch(e){}
  }
  var _mst=mst;
  mst=function(){ppFlag=1;Promise.resolve().then(function(){ppFlag=0});return _mst.apply(this,arguments)};
  var _rp=rp;
  rp=function(){
    if(ppFlag){ppFlag=0;try{if(canPatch()){patchPlay();return}}catch(e){}}
    var r=_rp.apply(this,arguments);
    try{decorate()}catch(e){console.error('[x67]',e)}
    return r;
  };

  function decorate(){
    var pl=Q('#pl');if(!pl||!cur)return;
    if(!pl.firstElementChild||pl.firstElementChild.className!=='x67m'){
      var mk=document.createElement('i');mk.className='x67m';mk.hidden=true;pl.insertBefore(mk,pl.firstChild);
    }
    pl.setAttribute('data-x67',keyOf());
    lastMark=-9;
    try{bindSeek()}catch(e){}
    try{tidyAct()}catch(e){}
    try{repBadge()}catch(e){}
    try{lyricTools()}catch(e){}
  }

  /* ---------- 2 + 3. Sebelumnya & shuffle ---------- */
  var S={played:{},hist:[],fut:[],snap:null};
  function idOf(t){return t&&t.id!=null?String(t.id):null}
  function idxOfId(id){for(var i=0;i<q.length;i++)if(idOf(q[i])===id)return i;return -1}
  function syncQ(){
    var ids={},n=0,ov=0;
    q.forEach(function(t){var id=idOf(t);if(id!=null){n++;if(S.snap&&S.snap[id])ov++;ids[id]=1}});
    if(!S.snap||(n&&ov<n*0.6)){S.played={};S.hist=[];S.fut=[]}
    S.snap=ids;
  }
  function land(idx,orig){
    var n=q.length;qi=(idx-1+n)%n;
    var sv=shuf;shuf=0;
    try{return orig.call(null,1)}finally{shuf=sv}
  }
  function shufMove(dir,orig){
    syncQ();
    var curId=idOf(cur),id,i;
    if(dir<0){
      while(S.hist.length){
        id=S.hist.pop();i=idxOfId(id);
        if(i>=0&&id!==curId){if(curId)S.fut.push(curId);return land(i,orig)}
      }
      try{act.currentTime=0}catch(e){}
      return;
    }
    if(curId){S.played[curId]=1;if(S.hist[S.hist.length-1]!==curId)S.hist.push(curId);if(S.hist.length>200)S.hist.shift()}
    while(S.fut.length){id=S.fut.pop();i=idxOfId(id);if(i>=0&&id!==curId)return land(i,orig)}
    var cand=[];
    for(i=0;i<q.length;i++){var k=idOf(q[i]);if(i!==qi&&!(k!=null&&S.played[k]))cand.push(i)}
    if(!cand.length){
      S.played={};if(curId)S.played[curId]=1;
      for(i=0;i<q.length;i++)if(i!==qi)cand.push(i);
    }
    if(!cand.length)return orig.call(null,1);
    return land(cand[Math.floor(Math.random()*cand.length)],orig);
  }
  var _nxt=nxt;
  nxt=function(d){
    var dir=d===undefined?1:d;
    if(dir===-1&&cur&&!cur.radio){
      var t=act&&act.currentTime;
      if(isFinite(t)&&t>3){try{act.currentTime=0}catch(e){}return}
    }
    if(shuf&&q.length>1&&(dir===1||dir===-1))return shufMove(dir,_nxt);
    return _nxt.apply(this,arguments);
  };

  /* ---------- 4. Slider progres ---------- */
  function restoreDrag(){
    if(!drag)return;
    var s=Q('#sk');if(!s)return;
    s.value=dragVal;s.style.setProperty('--pg',dragVal/10+'%');
    var d=act&&act.duration,ct=Q('#ct');
    if(ct&&isFinite(d))ct.textContent=f2(dragVal/1000*d);
  }
  function bindSeek(){
    var s=Q('#sk');if(!s||s._x67)return;s._x67=1;
    s.removeAttribute('oninput');
    s.addEventListener('input',function(){
      drag=1;dragVal=+s.value;restoreDrag();
    });
    var commit=function(){
      if(!drag)return;drag=0;
      var d=act&&act.duration;
      if(isFinite(d)&&d>0){try{act.currentTime=(+s.value)/1000*d}catch(e){}}
      lyI=-1;try{syncLy(act)}catch(e){}
    };
    s.addEventListener('change',commit);
    ['pointerup','touchend','mouseup','pointercancel','touchcancel'].forEach(function(ev){
      s.addEventListener(ev,function(){setTimeout(commit,30)});
    });
  }
  [A,B].forEach(function(a){a.addEventListener('timeupdate',restoreDrag)});
  var _tick=tick;
  tick=function(){var r=_tick.apply(this,arguments);restoreDrag();return r};

  /* ---------- 5. Lirik ---------- */
  /* 5a. auto-scroll berhenti ~3,5 dtk setelah lirik disentuh / di-scroll */
  ['touchstart','touchmove','wheel','pointerdown'].forEach(function(ev){
    document.addEventListener(ev,function(e){
      var t=e.target;if(t&&t.closest&&t.closest('.lyr'))HOLD=Date.now()+3500;
    },{passive:true,capture:true});
  });
  if(typeof Element.prototype.scrollTo==='function'&&!Element.prototype.__x67st){
    var _st=Element.prototype.scrollTo;
    Element.prototype.scrollTo=function(){
      if(this.classList&&this.classList.contains('lyr')&&Date.now()<HOLD)return;
      return _st.apply(this,arguments);
    };
    Element.prototype.__x67st=1;
  }
  var _lg=lyGo;
  lyGo=function(){HOLD=0;return _lg.apply(this,arguments)};

  /* 5b. geser sinkron per lagu: waktu baris dihitung ulang di alOf (dipakai pemutar dan layar penuh) */
  window.x67Reset=function(id){delete OFF[id];try{ls.set('ly67o',OFF)}catch(e){}};
  var _alOf=alOf;
  alOf=function(t){
    var a=_alOf.apply(this,arguments);
    if(!a||!t)return a;
    var off=OFF[t.id]||0,i;
    if(a._o===undefined){for(i=0;i<a.length;i++)a[i]._t0=a[i].t;a._o=0}
    if(a._o!==off){for(i=0;i<a.length;i++)a[i].t=a[i]._t0+off;a._o=off}
    return a;
  };
  function lyricTools(){
    var pl=Q('#pl');if(!pl||!pm||!cur)return;
    var lyr=Q('.lyr[data-ly]',pl);if(!lyr||Q('.x67s',pl))return;
    var bar=document.createElement('div');bar.className='x67s';
    bar.innerHTML='<button type="button" data-d="-0.5" aria-label="Lirik lebih cepat">\u2212</button><span>Sinkron lirik <b></b></span><button type="button" data-d="0.5" aria-label="Lirik lebih lambat">+</button>';
    lyr.insertAdjacentElement('afterend',bar);
    var lab=Q('b',bar);
    function paint(){var v=OFF[cur.id]||0;lab.textContent=(v>0?'+':v<0?'\u2212':'')+Math.abs(v).toFixed(1).replace('.',',')+'s'}
    paint();
    bar.addEventListener('click',function(e){
      var b=e.target.closest('button[data-d]');if(!b||!cur)return;
      var v=Math.round(((OFF[cur.id]||0)+parseFloat(b.getAttribute('data-d')))*10)/10;
      v=Math.max(-10,Math.min(10,v));
      if(v)OFF[cur.id]=v;else delete OFF[cur.id];
      var k=Object.keys(OFF);if(k.length>150)k.slice(0,k.length-150).forEach(function(x){delete OFF[x]});
      try{ls.set('ly67o',OFF)}catch(x){}
      paint();lastMark=-9;lyI=-1;
      try{syncLy(act)}catch(x){}
    });
  }

  /* 5c. baris yang sudah lewat lebih terang daripada yang belum */
  function mark(){
    QA('#pl .lyr p[data-i],#kr .lyr p[data-i]').forEach(function(p){p.classList.toggle('pst',+p.dataset.i<lyI)});
  }
  var _sy=syncLy;
  syncLy=function(a){
    var r=_sy.apply(this,arguments);
    try{if(cur&&a===act&&lyI!==lastMark){lastMark=lyI;mark()}}catch(e){}
    return r;
  };
  var _kr=krRender;
  krRender=function(){var r=_kr.apply(this,arguments);lastMark=-9;return r};

  /* 5d. lirik dicari begitu lagu mulai (bukan menunggu tab Lirik dibuka) */
  function prefetch(){
    try{if(cur&&!cur.radio&&!lyc[cur.id]&&typeof fetchLy==='function')fetchLy(cur)}catch(e){}
  }
  var _play=play;
  play=function(){var r=_play.apply(this,arguments);setTimeout(prefetch,300);return r};
  var _playV=playV;
  playV=function(){var r=_playV.apply(this,arguments);setTimeout(prefetch,600);return r};

  /* ---------- 6. Warna dominan cover ---------- */
  function domColor(img){
    var c=document.createElement('canvas');c.width=c.height=24;
    var x=c.getContext('2d');x.drawImage(img,0,0,24,24);
    var d=x.getImageData(0,0,24,24).data,Bk=[],k,tr=0,tg=0,tb=0,tn=0;
    for(k=0;k<12;k++)Bk.push({w:0,r:0,g:0,b:0});
    for(var i=0;i<d.length;i+=4){
      if(d[i+3]<200)continue;
      var r=d[i],g=d[i+1],b=d[i+2],mx=Math.max(r,g,b),mn=Math.min(r,g,b),df=mx-mn,v=mx/255,s=mx?df/mx:0;
      tr+=r;tg+=g;tb+=b;tn++;
      if(s<.18||v<.2)continue;
      var h=mx===r?((g-b)/df+6)%6:mx===g?(b-r)/df+2:(r-g)/df+4;
      var o=Bk[Math.min(11,Math.floor(h*2))],w=s*(1-Math.abs(v-.65));
      o.w+=w;o.r+=r*w;o.g+=g*w;o.b+=b*w;
    }
    var best=null;
    Bk.forEach(function(o){if(!best||o.w>best.w)best=o});
    if(best&&best.w>3)return{r:best.r/best.w,g:best.g/best.w,b:best.b/best.w,vivid:1};
    if(tn)return{r:tr/tn,g:tg/tn,b:tb/tn,vivid:0};
    return null;
  }
  function tone(c){
    var r=c.r/255,g=c.g/255,b=c.b/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,h=0,s=0,d=mx-mn;
    if(d){
      s=l>.5?d/(2-mx-mn):d/(mx+mn);
      h=mx===r?((g-b)/d+(g<b?6:0)):mx===g?(b-r)/d+2:(r-g)/d+4;h/=6;
    }
    var light=document.documentElement.getAttribute('data-t')==='light';
    if(c.vivid)s=Math.max(s,.45);
    l=light?(c.vivid?.78:.86):(c.vivid?Math.min(.42,Math.max(.3,l)):Math.min(.38,Math.max(.22,l)));
    function f(p,q2,t){if(t<0)t+=1;if(t>1)t-=1;return t<1/6?p+(q2-p)*6*t:t<.5?q2:t<2/3?p+(q2-p)*(2/3-t)*6:p}
    var q1=l<.5?l*(1+s):l+s-l*s,p1=2*l-q1;
    var R=s?f(p1,q1,h+1/3):l,G=s?f(p1,q1,h):l,Bb=s?f(p1,q1,h-1/3):l;
    return'rgb('+Math.round(R*255)+','+Math.round(G*255)+','+Math.round(Bb*255)+')';
  }
  var _thm=thm;
  thm=function(t){
    var r=_thm.apply(this,arguments);
    try{
      if(t&&t.img&&/^(https?:|data:|blob:)/.test(t.img)){
        var im=new Image();im.crossOrigin='anonymous';
        im.onload=function(){
          if(cur!==t)return;
          var c;try{c=domColor(im)}catch(e){return}
          if(!c)return;
          setTimeout(function(){
            if(cur!==t)return;
            var col=tone(c),p=Q('#pl'),m=Q('#mp');
            if(p)p.style.setProperty('--o1',col);
            if(m)m.style.setProperty('--mpc',col);
          },220);
        };
        im.src=t.img;
      }
    }catch(e){}
    return r;
  };

  /* ---------- 8. Baris tombol aksi + badge ulangi ---------- */
  function tidyAct(){
    var a=Q('#pl .act');if(!a||a.classList.contains('x67c'))return;
    a.classList.add('x67c');
    QA('button',a).forEach(function(b){
      var oc=b.getAttribute('onclick')||'',dl2=b.hasAttribute('data-dl2');
      if(oc==='fav()'||(oc==='dlc()'&&!dl2))b.classList.add('x67h');
      else if(/goEq\(\)|goQ\(\)/.test(oc)||(oc==='dlc()'&&dl2))b.classList.add('x67k');
    });
    var on=(typeof slEnd!=='undefined'&&slEnd)||rate!=1||ab.a!=null;
    var t=document.createElement('button');
    t.type='button';t.className='x67t x67k'+(on?' x67a':'');
    t.setAttribute('aria-label','Opsi lainnya');t.setAttribute('aria-expanded',moreOpen?'true':'false');
    t.innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>';
    t.addEventListener('click',function(){
      moreOpen=!moreOpen;a.classList.toggle('x67o',moreOpen);t.setAttribute('aria-expanded',moreOpen?'true':'false');
    });
    a.appendChild(t);
    a.classList.toggle('x67o',moreOpen);
  }
  function repBadge(){
    var c=Q('#pl .ctl');if(!c)return;
    var b=QA('button',c).filter(function(x){return /rep=/.test(x.getAttribute('onclick')||'')})[0];
    if(!b)return;
    b.style.position='relative';
    if(rep===2&&!Q('.x67b',b)){var i=document.createElement('i');i.className='x67b';i.textContent='1';b.appendChild(i)}
  }
})();
