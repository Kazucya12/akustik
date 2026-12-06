/* Loopify 6.8b - pindah halaman halus, tanpa kedip, isi muncul bertahap.
   go(p) mengganti isi #v lewat innerHTML; modul lain sering memanggil go() lagi untuk halaman yang sama. Di sini: pindah halaman asli ->
   fade tipis pada #v dan anak-anak yang SUDAH ada naik berurutan; render ulang halaman yang sama -> tanpa animasi. */
(function(){
  'use strict';
  var g0=window.go,t=0;
  if(typeof g0!=='function')return;
  function calm(){
    try{
      var h=document.documentElement.classList;
      if(h.contains('weak')||h.contains('eco'))return true;
      return !!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    }catch(e){return false}
  }
  /* beri urutan masuk pada anak langsung host yang ada SEKARANG (maksimal 9), lalu cabut kelasnya setelah selesai */
  function stagger(host,step,base){
    try{
      if(!host||calm())return;
      var els=[].slice.call(host.children,0,9);
      els.forEach(function(c,i){c.classList.add('x84c');c.style.animationDelay=(base+i*step).toFixed(3)+'s'});
      setTimeout(function(){els.forEach(function(c){c.classList.remove('x84c');c.style.animationDelay=''})},base*1000+step*1000*9+700);
    }catch(e){}
  }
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
      stagger(el,.065,0);
    }
    return r;
  };
  /* panel (#sp): urutan yang sama, hanya untuk isi yang sudah ada saat panel dibuka */
  try{
    var sp=document.getElementById('sp'),was=sp&&sp.classList.contains('on');
    if(sp&&window.MutationObserver)new MutationObserver(function(){
      var on=sp.classList.contains('on');
      if(on&&!was)stagger(sp,.06,.12);
      was=on;
    }).observe(sp,{attributes:true,attributeFilter:['class']});
  }catch(e){}
})();
