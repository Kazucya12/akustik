/* v4.79: antrean mengikuti bahasa (Jawa, Indonesia, Sunda, Inggris, Korea, Jepang, dll.) dan jenis musik lagu yang diputar.
   Bahasa ditebak dari lirik (LRCLIB, gratis), aksara, judul, dan daftar artis; ini perkiraan, bukan data resmi. */
(function(){
  var SCRIPT=[['ko',/[\uac00-\ud7af]/],['ja',/[\u3040-\u30ff]/],['zh',/[\u4e00-\u9fff]/],['ar',/[\u0600-\u06ff]/],['hi',/[\u0900-\u097f]/],['th',/[\u0e00-\u0e7f]/]];
  function set(s){var o={};s.split(' ').forEach(function(w){o[w]=1});return o}
  /* kata khas tiap bahasa; kata yang dipakai bersama (aku, sayang, kangen) sengaja tidak dimasukkan ke Jawa/Sunda */
  var W={
    jw:set('kowe sing ora ono opo iki iku kuwi karo tresno tresnaku atiku wis uwis iso isoh isih arep nganti seko soko mung rasane ambyar wong ngerti sliramu panjenengan dadi lungo mulih kangmas dek cah ayu loro lara kelingan ngenteni neng ning yen koyo koyok kabeh gawe nyawang sepurane tenan banget mbiyen saiki ndang aja ojo durung uripku tansah gelem ngomong'),
    su:set('anjeun abdi teu jeung anu mah teh hate urang kuring hoyong bogoh euy atuh henteu nepi ngan pisan sareng ayeuna kumaha sono'),
    id:set('yang aku kau kamu tak tidak dan di ini itu dengan untuk ku mu saat hati cinta sudah bila jangan pernah akan selalu bisa hanya kita dirimu diriku engkau tanpa namun karena rindu kasih'),
    en:set('the you and my me love it to of in be don your all that is on for with so we know just like when what never can im'),
    es:set('que de la el yo tu mi por con amor para pero como una los las si te quiero')
  };
  function words(s){return String(s||'').toLowerCase().replace(/\[[^\]]*\]/g,' ').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/['\u2019]/g,'').split(/[^\p{L}]+/u).filter(Boolean)}
  function script(s){for(var i=0;i<SCRIPT.length;i++)if(SCRIPT[i][1].test(s||''))return SCRIPT[i][0];return''}
  /* short=true untuk judul (sedikit kata) */
  function detect(text,short){
    var sc=script(text);if(sc)return sc;
    var w=words(text);if(!w.length||(!short&&w.length<12))return'';
    var n={jw:0,su:0,id:0,en:0,es:0};
    w.forEach(function(x){for(var k in n)if(W[k][x]===1)n[k]++});
    if(short){
      if(n.jw)return'jw';if(n.su)return'su';
      var b=n.en>n.id?'en':'id';
      return n[b]>=1&&n.en!==n.id?b:'';
    }
    if(n.jw/w.length>=.07&&n.jw>=n.id*.5)return'jw';
    if(n.su/w.length>=.07&&n.su>=n.id*.5)return'su';
    var best=['id','en','es'].sort(function(a,c){return n[c]-n[a]})[0];
    return n[best]/w.length>=.08?best:'';
  }
  /* dipakai kalau lirik tidak tersedia, dan sebagai cadangan sumber lagu sebahasa */
  var ART={
    jw:['Denny Caknan','Happy Asmara','Guyon Waton','NDX A.K.A.','Gilga Sahid','Ndarboy Genk','Didi Kempot','Yeni Inka'],
    su:['Doel Sumbang','Darso'],
    id:['Tulus','Mahalini','Bernadya','Juicy Luicy','Nadin Amizah','Sheila On 7'],
    dangdut:['Rhoma Irama','Via Vallen','Lesti'],
    en:['Taylor Swift','Ed Sheeran','Bruno Mars','Billie Eilish','Coldplay','The Weeknd'],
    ko:['NewJeans','BTS','IVE','BLACKPINK'],
    ja:['YOASOBI','Official HIGE DANdism','Aimer'],
    es:['Shakira','Bad Bunny']
  };
  function nm(s){return words(s).join(' ')}
  function singer(s){return String(s||'').split(/\s*(?:,|&|;|\bfeat\.?\s|\bft\.?\s)\s*/i)[0].replace(/\s*-\s*topic$/i,'').replace(/\bofficial\b/i,'').trim()}
  function ttl(s){return nm(String(s||'').replace(/\(.*?\)|\[.*?\]/g,' '))}
  function known(a){var k=nm(singer(a));for(var l in ART)if(l!=='dangdut'&&ART[l].some(function(x){return nm(x)===k}))return l;return''}
  var C={};try{C=ls.get('lg74',{})||{}}catch(e){}
  function save(){try{var k=Object.keys(C);if(k.length>200)k.slice(0,k.length-200).forEach(function(x){delete C[x]});ls.set('lg74',C)}catch(e){}}
  var RUN={};
  /* satu permintaan per artis: bahasa tiap judulnya + bahasa terbanyak */
  function info(name){
    var k=nm(name);if(!k||/^(youtube|tidak diketahui|lagu saya|radio)$/.test(k))return Promise.resolve(null);
    if(C[k])return Promise.resolve(C[k]);
    if(RUN[k])return RUN[k];
    var ctl=typeof AbortController!='undefined'?new AbortController():null,tm=setTimeout(function(){if(ctl)ctl.abort()},5000);
    var p=fetch('https://lrclib.net/api/search?q='+encodeURIComponent(name),ctl?{signal:ctl.signal}:{}).then(function(r){return r.ok?r.json():null}).then(function(a){
      if(!Array.isArray(a))return null;
      var t={},n={},main='';
      a.forEach(function(x){
        var an=nm(x&&x.artistName);if(!x||!an||(an.indexOf(k)<0&&k.indexOf(an)<0))return;
        var l=detect(x.plainLyrics||x.syncedLyrics||'');if(!l)return;
        t[ttl(x.trackName)]=l;n[l]=(n[l]||0)+1;
      });
      Object.keys(n).forEach(function(l){if(!main||n[l]>n[main])main=l});
      C[k]={m:main,t:t};save();return C[k];
    }).catch(function(){return null});
    RUN[k]=p;
    var done=function(){clearTimeout(tm);delete RUN[k]};p.then(done,done);
    return p;
  }
  function guess(t,i){
    var s=String(t.title||'')+' '+String(t.artist||'');
    return script(s)||(i&&i.t[ttl(t.title)])||detect(t.title,true)||(i&&i.m)||known(t.artist);
  }
  async function langOf(t){return guess(t,await info(singer(t.artist)))}
  async function seed(t){
    var own='';try{own=detect(lyc[t.id]||'')}catch(e){}
    return script(t.title+' '+t.artist)||own||await langOf(t);
  }
  function style(t){
    var s=(t.title+' '+t.artist+' '+(t.dalb||'')).toLowerCase();
    if(/sholawat|shalawat|sholawatan|religi|qasidah/.test(s))return'religi';
    if(/koplo|dangdut|campursari/.test(s))return'dangdut';
    if(/\bdj\b|remix/.test(s))return'remix';
    if(/akustik|acoustic/.test(s))return'akustik';
    return'';
  }
  /* hanya yang sebahasa; bahasa tak dikenal hanya boleh kalau penyanyinya sama. Jenis yang sama didahulukan. */
  async function keep(t,lang,list){
    var l=await Promise.all((list||[]).map(function(x){return langOf(x)}));
    var me=nm(singer(t.artist)),st=style(t);
    var out=(list||[]).filter(function(x,i){return l[i]===lang||(!l[i]&&nm(singer(x.artist))===me)});
    if(!st)return out;
    return out.filter(function(x){return style(x)===st}).concat(out.filter(function(x){return style(x)!==st}));
  }
  function seeds(t,lang){
    var me=nm(singer(t.artist)),a=(style(t)==='dangdut'&&lang==='id'?ART.dangdut:ART[lang]||[]).filter(function(x){return nm(x)!==me});
    for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),v=a[i];a[i]=a[j];a[j]=v}
    return a.slice(0,3);
  }
  /* penyaring cepat tanpa jaringan: buang yang jelas beda bahasa (untuk isian sementara) */
  function quick(t,list){
    var a=guess(t,C[nm(singer(t.artist))]);
    if(!a)return list;
    return list.filter(function(x){var b=guess(x,C[nm(singer(x.artist))]);return!b||b===a});
  }
  window.x74={detect:detect,seed:seed,keep:keep,seeds:seeds,quick:quick,style:style,
    on:function(){try{return cfg.lang74!==false}catch(e){return true}},
    filter:async function(t,list){var l=await seed(t);return l?keep(t,l,list):list}};
})();
