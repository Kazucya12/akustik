/* Loopify 5.0.3 - pindah halaman halus, tanpa kedip.
   go(p) mengganti isi #v lewat innerHTML; modul lain (kembali dari aplikasi lain, muat data, dll) sering memanggil go() lagi untuk
   halaman yang sama, sehingga animasi masuk terputar dua kali dan layar tampak berkedip. Di sini: pindah halaman asli -> satu fade-in lembut
   pada #v; render ulang halaman yang sama -> tanpa animasi dan tanpa memutus fade yang sedang jalan. */
(function(){
  'use strict';
  var g0=window.go,t=0;
  if(typeof g0!=='function')return;
  window.go=function(p){
    var el=document.getElementById('v'),prev=null,same=false;
    try{prev=pg}catch(e){}
    same=(typeof p==='string'&&p===prev);
    if(el){
      if(!same){el.classList.remove('x84pg','x84same')}
      else el.classList.add('x84same');
    }
    var r=g0.apply(this,arguments);
    if(el&&!same){
      void el.offsetWidth;
      el.classList.add('x84pg');
      clearTimeout(t);t=setTimeout(function(){el.classList.remove('x84pg')},650);
    }
    return r;
  };
})();
