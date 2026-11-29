/* v4.78: ketuk lagu di hasil pencarian JioSaavn/Deezer -> antrean = lagu terkait (artis sama, lalu artis mirip), judul yang sama dibuang */
(function(){
  if(typeof P!='function')return;
  var GEN=/^(YouTube|Tidak diketahui|Lagu Saya|Link kustom|Radio)$/i;
  var BAD=/(full album|nonstop|non stop|kumpulan|compilation|\bkaraoke\b|\b\d+\s*(jam|hours?|hrs?)\b)/i;
  function nrm(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim()}
  function title(s){return nrm(String(s||'').replace(/\(.*?\)|\[.*?\]/g,' ').split(/\s[-\u2013\u2014|]\s/)[0])}
  function singer(s){return String(s||'').split(/\s*(?:,|&|;|\bfeat\.?\s|\bft\.?\s)\s*/i)[0].replace(/\s*-\s*topic$/i,'').trim()}

  /* ---------- lagu yang baru didengar ---------- */
  var RC=[];try{RC=ls.get('rc73',[])||[]}catch(e){}
  function remember(t){
    var k=title(t.title);if(!k||RC[0]===k)return;
    RC=[k].concat(RC.filter(function(x){return x!==k})).slice(0,60);try{ls.set('rc73',RC)}catch(e){}
  }
  function recent(){
    var o={};RC.forEach(function(k){o[k]=1});
    try{hist.map(rs).forEach(function(x){if(x)o[title(x.title)]=1})}catch(e){}
    return o;
  }

  /* buang judul yang sama/turunannya, lagu yang sudah ada, kompilasi panjang, dan (bila bisa) yang baru diputar */
  function pickRel(t,groups,max,avoid){
    var base=title(t.title),seen={},out=[];seen[base]=1;
    (avoid||[]).forEach(function(x){if(x)seen[title(x.title)]=1});
    function run(skip){
      groups.forEach(function(g){
        var n=g.n||0;
        g.list.forEach(function(x){
          if(!x||out.length>=max||n>=g.max||x.id===t.id||BAD.test(x.title))return;
          var k=title(x.title);
          if(!k||seen[k]||skip[k]||(base.length>=3&&(k.indexOf(base+' ')===0||k.slice(-base.length-1)===' '+base)))return;
          seen[k]=1;out.push(x);g.n=++n;
        });
      });
    }
    run(recent());
    if(out.length<5)run({});        /* pilihan terlalu sedikit: lagu yang baru diputar boleh dipakai lagi */
    return out;
  }
  /* artis yang sering kamu dengar didahulukan (urutan lain tetap) */
  function byTaste(list){
    var sec={};
    try{var m=stt.ar||{};Object.keys(m).forEach(function(k){var n=nrm(singer(k));if(n)sec[n]=(sec[n]||0)+(+m[k]||0)})}catch(e){}
    function w(x){var v=sec[nrm(singer(x.artist))]||0;return v<60?0:v}
    return list.map(function(x,i){return[x,i]}).sort(function(a,b){return(w(b[0])-w(a[0]))||(a[1]-b[1])}).map(function(p){return p[0]});
  }
  /* strict = hanya hasil Deezer (untuk menyambung antrean) */
  async function related(t,from,avoid){
    var name=singer(t.artist),mk=window.__dz63&&window.__dz63.mk,X=window.x74&&window.x74.on()?window.x74:null;
    async function radio(n){try{var r=await fetch('/api/artist?radio='+encodeURIComponent(n));if(r.ok)return await r.json()}catch(e){}return{}}
    var j=name&&!GEN.test(name)?await radio(name):{};
    function conv(a){return mk&&Array.isArray(a)?a.map(function(x){var o=mk(x);o.rel=1;return o}):[]}
    var mine=(from||[]).filter(function(x){return x&&nrm(singer(x.artist))===nrm(name)});
    var same=conv(j.same).concat(mine),sim=byTaste(conv(j.similar)),lang=X?await X.seed(t):'';
    if(lang){
      /* v4.79: hanya lagu sebahasa; kalau kurang, ambil dari artis lain berbahasa sama */
      same=await X.keep(t,lang,same);sim=await X.keep(t,lang,sim);from=from&&await X.keep(t,lang,from);
      if(pickRel(t,[{list:same,max:8},{list:sim,max:12}],20,avoid).length<10){
        var extra=await Promise.all(X.seeds(t,lang).map(radio)),more=[];
        for(var i=0;i<15;i++)extra.forEach(function(e){var x=e&&e.same&&e.same[i];if(x)more.push(x)});
        sim=sim.concat(await X.keep(t,lang,conv(more)));
      }
    }
    var out=pickRel(t,[{list:same,max:8},{list:sim,max:12}],20,avoid);
    /* Deezer tidak punya artisnya / gagal: pakai lagu lain (judul beda) dari hasil pencarian */
    if(from&&out.length<5)out=out.concat(pickRel(t,[{list:from,max:20}],20-out.length,(avoid||[]).concat(out)));
    return out;
  }
  function refresh(){try{if(cur&&cur.yt){vq=q.slice();vi=qi}rp()}catch(e){}}

  var _P=P,TOKEN=0;
  P=function(k,i){
    var l=lists[k],t=l&&l[i];
    if(k!=='sr'||!t||t.yt||t.radio||t.loc)return _P.apply(this,arguments);
    var from=l.slice(),token=++TOKEN;
    lists.srq=[t];_P('srq',0);            /* lagu pilihan langsung diputar */
    /* isi sementara dari hasil pencarian, supaya "Berikutnya" tidak mengulang lagu yang sama */
    var temp=pickRel(t,[{list:window.x74&&window.x74.on()?window.x74.quick(t,from):from,max:20}],20);
    temp.forEach(function(x){q.push(x)});refresh();
    related(t,from).then(function(a){
      if(token!==TOKEN||q.indexOf(t)<0)return;     /* antrean sudah diganti */
      if(!a.length)return;
      var head=q.slice(0,qi+1),keep=q.slice(qi+1).filter(function(x){return temp.indexOf(x)<0});  /* tambahan dari pengguna tetap ada */
      var have={};head.concat(keep).forEach(function(x){if(x){have[x.id]=1;have['t:'+title(x.title)]=1}});
      q=head.concat(keep,a.filter(function(x){return!have[x.id]&&!have['t:'+title(x.title)]}));
      refresh();
    }).catch(function(){});
  };

  /* ---------- antrean hampir/sudah habis: sambung dengan lagu terkait dari Deezer ---------- */
  var EXT=new WeakMap();
  function online(t){return!!t&&!t.loc&&!t.radio}
  function extend(t){
    if(EXT.has(t))return EXT.get(t);
    var p=related(t,null,q.slice()).then(function(a){
      if(cur!==t)return null;
      var have={};q.forEach(function(x){if(x)have[x.id]=1});
      a=a.filter(function(x){return!have[x.id]});
      var at=q.length;a.forEach(function(x){q.push(x)});
      if(a.length)refresh();
      return a.length?q[at]:null;
    }).catch(function(){return null});
    EXT.set(t,p);
    p.then(function(x){if(!x)EXT.delete(t)});      /* gagal: boleh dicoba lagi */
    return p;
  }
  if(typeof autoRadio=='function'){
    var _ar=autoRadio,busy=0;
    autoRadio=async function(force){
      var t=cur;
      if(!online(t)||(!force&&cfg.ar===false))return _ar.apply(this,arguments);
      if(busy)return;
      busy=1;var first=null;
      try{first=await extend(t)}finally{busy=0}
      if(cur!==t)return;
      if(first&&q.indexOf(first)>=0){play(q,q.indexOf(first));return}
      return _ar.apply(this,arguments);          /* Deezer tidak punya: cara lama */
    };
  }

  /* ---------- menjelang lagu habis: siapkan lagu berikutnya ---------- */
  function tickQ(){
    try{
      var t=cur;if(!online(t)||!act||act.paused)return;
      var d=act.duration,pos=act.currentTime;
      if(pos>15)remember(t);
      if(!(isFinite(d)&&d>0)||d-pos>35||shuf||rep==2)return;
      if(qi>=q.length-1&&rep!=1){if(cfg.ar!==false)extend(t);return}
      var n=q[(qi+1)%q.length];
      if(n&&n!==t&&n.rec&&!n.url&&!n.vid&&!n.alb48&&!DONE.has(n)){DONE.add(n);resolveRec(n)}
    }catch(e){}
  }
  var DONE=new WeakSet();
  window.x73Tick=tickQ;
  setInterval(tickQ,3000);

  /* lagu terkait dari Deezer: coba JioSaavn dulu (tanpa kuota YouTube), kalau tidak ada baru cara biasa */
  if(typeof resolveRec=='function'){
    var _rr=resolveRec,RUN=new WeakMap();
    var find=async function(t){
      if(t&&t.rel&&t.dz&&!t.url&&!t.vid){
        try{
          var a=singer(t.artist),r=await fetch('/api/jiosaavn?action=search&q='+encodeURIComponent(a+' '+t.title));
          var list=r.ok?await r.json():[];
          var m=(Array.isArray(list)?list:[]).filter(function(x){return x&&x.id&&title(x.title)===title(t.title)&&nrm(x.artist).indexOf(nrm(a))>=0})[0];
          if(m){
            var s=await fetch('/api/jiosaavn?action=stream&id='+encodeURIComponent(m.id)+'&t='+encodeURIComponent(t.title)+'&a='+encodeURIComponent(a));
            var j=s.ok?await s.json():{};
            if(/^https:\/\//.test(j.url||'')){Object.assign(t,{url:j.url,jio:1,jid:m.id,rec:0,nf:0,yt:0});return true}
          }
        }catch(e){}
      }
      return _rr(t);
    };
    /* satu pencarian per lagu: play() memakai hasil persiapan yang sedang berjalan */
    resolveRec=function(t){
      if(!t||typeof t!=='object')return _rr(t);
      var p=RUN.get(t);
      if(!p){p=find(t);RUN.set(t,p);var done=function(){RUN.delete(t)};p.then(done,done)}
      return p;
    };
  }
})();
