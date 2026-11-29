/* v4.77: ketuk lagu di hasil pencarian JioSaavn/Deezer -> antrean = lagu terkait (artis sama, lalu artis mirip), judul yang sama dibuang */
(function(){
  if(typeof P!='function')return;
  var GEN=/^(YouTube|Tidak diketahui|Lagu Saya|Link kustom|Radio)$/i;
  var BAD=/(full album|nonstop|non stop|kumpulan|compilation|\bkaraoke\b|\b\d+\s*(jam|hours?|hrs?)\b)/i;
  function nrm(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim()}
  function title(s){return nrm(String(s||'').replace(/\(.*?\)|\[.*?\]/g,' ').split(/\s[-\u2013\u2014|]\s/)[0])}
  function singer(s){return String(s||'').split(/\s*(?:,|&|;|\bfeat\.?\s|\bft\.?\s)\s*/i)[0].replace(/\s*-\s*topic$/i,'').trim()}

  /* buang judul yang sama/turunannya, lagu yang sudah ada, dan kompilasi panjang */
  function pickRel(t,groups,max){
    var base=title(t.title),seen={},out=[];seen[base]=1;
    groups.forEach(function(g){
      var n=0;
      g.list.forEach(function(x){
        if(!x||out.length>=max||n>=g.max||x.id===t.id||BAD.test(x.title))return;
        var k=title(x.title);
        if(!k||seen[k]||(base.length>=3&&(k.indexOf(base+' ')===0||k.slice(-base.length-1)===' '+base)))return;
        seen[k]=1;out.push(x);n++;
      });
    });
    return out;
  }
  async function related(t,from){
    var name=singer(t.artist),j={},mk=window.__dz63&&window.__dz63.mk;
    if(name&&!GEN.test(name)){
      try{var r=await fetch('/api/artist?radio='+encodeURIComponent(name));if(r.ok)j=await r.json()}catch(e){}
    }
    function conv(a){return mk&&Array.isArray(a)?a.map(function(x){var o=mk(x);o.rel=1;return o}):[]}
    var mine=(from||[]).filter(function(x){return x&&nrm(singer(x.artist))===nrm(name)});
    var out=pickRel(t,[{list:conv(j.same).concat(mine),max:8},{list:conv(j.similar),max:12}],20);
    /* Deezer tidak punya artisnya / gagal: pakai lagu lain (judul beda) dari hasil pencarian */
    if(out.length<5)out=pickRel(t,[{list:out,max:20},{list:from||[],max:20}],20);
    return out;
  }

  var _P=P;
  P=function(k,i){
    var l=lists[k],t=l&&l[i];
    if(k!=='sr'||!t||t.yt||t.radio||t.loc)return _P.apply(this,arguments);
    var from=l.slice();
    lists.srq=[t];_P('srq',0);            /* lagu pilihan langsung diputar, sisanya menyusul */
    related(t,from).then(function(a){
      if(!cur||cur.id!==t.id||!a.length)return;     /* sudah ganti lagu */
      var have={};q.forEach(function(x){if(x)have[x.id]=1});
      a.forEach(function(x){if(!have[x.id])q.push(x)});      /* antrean tambahan dari pengguna tetap ada */
      if(cur.yt){vq=q.slice();vi=qi}
      try{rp()}catch(e){}
    }).catch(function(){});
  };

  /* lagu terkait dari Deezer: coba JioSaavn dulu (tanpa kuota YouTube), kalau tidak ada baru cara biasa */
  if(typeof resolveRec=='function'){
    var _rr=resolveRec;
    resolveRec=async function(t){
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
  }
})();
