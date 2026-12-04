/* v6.1 Pecah video panjang jadi antrian lagu. Video YouTube >= 25 menit (album penuh, kompilasi, mix sejam) diperiksa
   saat diputar: server (api/yt-music.js?tracks=ID) membaca daftar waktu dari deskripsi atau komentar teratas, lalu entri
   panjang itu diganti lagu-lagu di dalamnya (memakai mekanisme track milik extra51.js: satu video, loncat ke detik mulai).
   Berlaku dari mana pun lagunya diputar (trending, favorit, riwayat, tautan, Daily Mix). Tanpa daftar waktu: tetap satu video. */
(function(){
  'use strict';
  var MIN=1500, CK='sp86', cache=ls.get(CK,{}), busy=0;
  function saveC(vid,tr){try{cache[vid]=tr;var ks=Object.keys(cache);if(ks.length>40)delete cache[ks[0]];ls.set(CK,cache)}catch(e){}}
  function items(t,tr){
    var vid=vidOf(t);
    return tr.map(function(x,i){var v=mkV(vid,x[2],t.artist);v.id='y'+vid+'@'+x[0];v.ss=x[0];v.se=x[1];v.alb=String(t.title||'').slice(0,120);v.tn=i+1;return v});
  }
  function apply(t,tr){
    try{
      if(cur!==t||act!==yAct)return;               /* pengguna sudah pindah lagu */
      var at=q.indexOf(t);if(at<0)return;
      var L=items(t,tr),pos=0;try{pos=yp.getCurrentTime()||0}catch(e){}
      var k=0;L.forEach(function(x,i){if(pos>=x.ss)k=i});
      q=q.slice(0,at).concat(L,q.slice(at+1));qi=at+k;cur=L[k];vcur=cur;vq=q.slice();vi=qi;
      cur._pt=0;cur._cn=0;cur._xf=0;lastCt=0;
      try{$('#vtt').textContent=cur.title;$('#vch').textContent=cur.artist}catch(e){}
      try{hist=[svt(cur)].concat(hist.filter(function(x){return x.id!=cur.id})).slice(0,12);ls.set('hist',hist)}catch(e){}
      try{ms();thm(cur)}catch(e){}
      try{rp();rn()}catch(e){}
      try{toast('Dipecah jadi '+L.length+' lagu')}catch(e){}
    }catch(e){console.error('[loopify] split86',e)}
  }
  function check(){
    try{
      if(busy||act!==yAct||!cur||!cur.yt||cur.se||cur._sp||!yp||!vPlaying())return;
      var d=0;try{d=yp.getDuration()||0}catch(e){}
      if(d<MIN)return;
      var t=cur,vid=vidOf(t);if(!vid)return;
      t._sp=1;
      if(cache[vid]){apply(t,cache[vid]);return}
      busy=1;
      fetch('/api/yt-music?tracks='+encodeURIComponent(vid)+'&d='+Math.round(d))
        .then(function(r){return r.ok?r.json():null})
        .then(function(j){busy=0;var tr=j&&Array.isArray(j.tracks)?j.tracks:[];if(tr.length>=3){saveC(vid,tr);apply(t,tr)}})
        .catch(function(){busy=0});
    }catch(e){busy=0}
  }
  setInterval(check,1500);
})();
