/* Loopify v4.68 - Posisi "Lanjutkan" lebih andal. Dimuat setelah extra67.js.
   Fitur Lanjutkan (termasuk lagu YouTube, extra42) sudah ada; patch ini menambal celah cara menyimpannya:
   1) Jeda di lagu YouTube langsung menyimpan posisi (sebelumnya bisa basi sampai 10 detik).
   2) Saat aplikasi masuk latar belakang (visibilitychange), posisi dan antrean disimpan. Di HP, pagehide
      sering tidak terpanggil ketika aplikasi di-swipe atau dimatikan sistem.
   3) Lagu dari perangkat disimpan tiap 10 detik selama diputar (sebelumnya hanya saat dijeda). */
(function(){
  'use strict';
  if(window.__x68)return;window.__x68=1;

  function save(){
    try{if(window._noSave)return;saveLast()}catch(e){}
  }

  /* 1. jeda YouTube */
  var _mst=mst;
  mst=function(s){
    var r=_mst.apply(this,arguments);
    try{if(s==='paused'&&cur&&cur.yt)setTimeout(save,0)}catch(e){}
    return r;
  };

  /* 2. aplikasi ke latar belakang */
  document.addEventListener('visibilitychange',function(){
    if(document.visibilityState!=='hidden')return;
    try{if(!window._noSave)ls.set('stt',stt)}catch(e){}
    save();
  });

  /* 3. lagu dari perangkat disimpan berkala saat diputar (YouTube sudah ditangani extra42) */
  setInterval(function(){
    try{if(cur&&!cur.radio&&!cur.yt&&act&&act.paused===false)save()}catch(e){}
  },10000);
})();
