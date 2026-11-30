/* v4.83: pemutar ala iOS (tombol polos, garis waktu tanpa bulatan, baris bawah ringkas, notifikasi di atas, tab, Tentang Artis) */
(function(){
  var P='html #app #pl ',css=
  /* 1-2. kontrol: ikon polos tanpa lingkaran kaca */
  P+'.ctl button,'+P+'.ctl button.m,'+P+'.act button{background:transparent!important;border:0!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;color:var(--tx)!important}'+
  P+'.ctl button:before,'+P+'.ctl button:after,'+P+'.act button:before,'+P+'.act button:after{display:none!important}'+
  P+'.ctl button.m{width:84px;height:84px;border-radius:50%!important}'+P+'.ctl button.m svg{width:56px;height:56px}'+
  /* 3. garis waktu */
  P+'#sk{-webkit-appearance:none;appearance:none;height:7px!important;border:0;padding:0;border-radius:99px!important;overflow:hidden;background:linear-gradient(90deg,var(--tx) var(--sk,0%),rgba(127,127,127,.35) var(--sk,0%))!important;transition:height .18s}'+
  P+'#sk:active{height:13px!important}'+P+'#sk::-webkit-slider-runnable-track{background:transparent!important}'+P+'#sk::-webkit-slider-thumb{opacity:0}'+P+'#sk::-moz-range-thumb{opacity:0}'+
  /* 4. baris bawah */
  P+'.act{justify-content:space-around;align-items:center}'+P+'.act button{width:46px!important;height:46px!important;min-width:46px!important;flex:0 0 46px!important;padding:0!important;border-radius:50%!important;opacity:.75}'+
  /* 5. notifikasi di atas */
  'html #tst61,html #app #toast{top:calc(env(safe-area-inset-top,0px) + 10px)!important;bottom:auto!important;border-radius:22px!important}'+
  /* 6. tab segmen */
  P+'.seg{background:rgba(127,127,127,.24)!important;border:0!important;box-shadow:none!important;padding:3px;border-radius:12px!important}'+
  P+'.seg>*{border:0!important;box-shadow:none!important;border-radius:9px!important}'+P+'.seg>.a,'+P+'.seg>.on{box-shadow:0 2px 8px rgba(0,0,0,.2)!important}'+
  /* 7. tentang artis: tombol rata */
  P+'.x17b{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(88px,1fr));gap:8px;overflow:visible}'+
  P+'.x17b>*{min-width:0!important;margin:0!important;padding:10px 6px!important;font-size:13px;border:0!important;border-radius:12px!important;box-shadow:none!important;background:rgba(127,127,127,.2)!important;color:var(--tx)!important;white-space:normal}'+
  P+'.x17b>*:before,'+P+'.x17b>*:after{display:none!important}';
  var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
  setInterval(function(){
    var k=document.getElementById('sk');if(!k)return;
    var a=+k.min||0,b=+k.max||100;k.style.setProperty('--sk',(b>a?(k.value-a)/(b-a)*100:0)+'%');
  },200);
})();
