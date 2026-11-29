/* v4.80: sentuhan gaya iOS (judul mengecil, tab bar kaca, sampul besar, lirik fokus, panel tarik, pengaturan berkelompok, getar halus) */
(function(){
  var css=
  /* 1. judul + tab bar */
  '#v>.hd{position:sticky;top:0;z-index:6;transition:padding .25s}#v>.hd .logo,#v>.hd h1,#v>.hd h2{transform-origin:left center;transition:transform .25s}'+
  '#v.s75>.hd{-webkit-backdrop-filter:blur(20px) saturate(1.7);backdrop-filter:blur(20px) saturate(1.7)}#v.s75>.hd .logo,#v.s75>.hd h1,#v.s75>.hd h2{transform:scale(.8)}'+
  '#app .nav{-webkit-backdrop-filter:blur(26px) saturate(1.8);backdrop-filter:blur(26px) saturate(1.8)}'+
  /* 2. pemutar: sampul membulat, mengecil saat jeda, latar warna sampul */
  '#pl{isolation:isolate}#pl:before{content:"";position:absolute;inset:-60px;z-index:-1;background:var(--a75) center/cover;filter:blur(55px) saturate(1.6);opacity:.38;pointer-events:none}'+
  '#pl .disc{border-radius:18px;animation:none;box-shadow:0 22px 50px rgba(0,0,0,.38);transition:transform .5s cubic-bezier(.3,1.5,.5,1)}#pl .disc img{animation:none;transform:none}#pl.z75 .disc{transform:scale(.82)}'+
  /* 3. lirik */
  '#app .lyr,#kr .lyr{text-align:left;font-weight:800}#app .lyr p,#kr .lyr p{transform-origin:left center;transition:filter .35s,opacity .35s,transform .35s}'+
  '.lyr:has(p.on):not(.t75) p:not(.on){filter:blur(1.6px);opacity:.45}.lyr p.on{opacity:1}'+
  /* 4. panel bawah */
  '#sp.ov{top:max(36px,env(safe-area-inset-top));border-radius:26px 26px 0 0;box-shadow:0 -12px 40px rgba(0,0,0,.3)}'+
  '#sp.ov:before{content:"";display:block;width:38px;height:5px;border-radius:9px;background:rgba(127,127,127,.5);margin:0 auto 8px}'+
  /* 5. pengaturan berkelompok + sakelar */
  '#app .ft{background:rgba(127,127,127,.12);margin-top:0;margin-bottom:0;padding-left:14px;padding-right:14px;border-radius:0;border-bottom:1px solid rgba(127,127,127,.16)}'+
  '#app :not(.ft)+.ft,#app .ft:first-child{border-top-left-radius:14px;border-top-right-radius:14px;margin-top:8px}'+
  '#app .ft:not(:has(+.ft)){border-bottom-left-radius:14px;border-bottom-right-radius:14px;border-bottom:0;margin-bottom:8px}'+
  '#app .sw.on{background:#34c759}'+
  /* 6. tombol mengecil saat ditekan */
  '#app button{transition:transform .22s cubic-bezier(.3,1.6,.5,1),opacity .2s}#app button:active{transform:scale(.93);opacity:.75}'+
  '@media (prefers-reduced-motion:reduce){#app *{transition:none!important}}';
  var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
  function el(id){return document.getElementById(id)}

  document.addEventListener('scroll',function(e){var t=e.target;if(t&&t.id==='v')t.classList.toggle('s75',t.scrollTop>24)},true);

  /* sampul latar + status jeda */
  var last='';
  setInterval(function(){
    var p=el('pl');if(!p||!p.classList.contains('on'))return;
    var i=p.querySelector('.disc img'),u=i?i.src:'';
    if(u!==last){last=u;p.style.setProperty('--a75',u?'url("'+u.replace(/["\\\n]/g,'')+'")':'none')}
    try{p.classList.toggle('z75',!!act.paused)}catch(e){}
  },400);

  /* lirik jadi jelas semua selagi digulir sendiri */
  var tm;
  ['touchmove','wheel'].forEach(function(n){document.addEventListener(n,function(e){
    var l=e.target.closest&&e.target.closest('.lyr');if(!l)return;
    l.classList.add('t75');clearTimeout(tm);tm=setTimeout(function(){l.classList.remove('t75')},2500);
  },{passive:true,capture:true})});

  /* tarik panel ke bawah untuk menutup (hanya bila isi panel di posisi paling atas) */
  var y0=null,dy=0;
  document.addEventListener('touchstart',function(e){
    var p=el('sp');y0=null;dy=0;
    if(!p||!p.contains(e.target)||e.target.closest('input,textarea,select,canvas,.hs'))return;
    for(var n=e.target;n&&n!==p.parentNode;n=n.parentNode)if(n.scrollTop>0)return;
    y0=e.touches[0].clientY;
  },{passive:true});
  document.addEventListener('touchmove',function(e){
    if(y0===null)return;dy=e.touches[0].clientY-y0;var p=el('sp');
    if(dy>12){p.style.transition='none';p.style.transform='translateY('+(dy-12)+'px)'}
  },{passive:true});
  function end(){
    if(y0===null)return;y0=null;var p=el('sp');p.style.transition='';p.style.transform='';
    if(dy>130){if(typeof csp=='function')csp();else p.classList.remove('on')}
  }
  document.addEventListener('touchend',end);document.addEventListener('touchcancel',function(){dy=0;end()});

  document.addEventListener('click',function(e){
    if(e.target.closest&&e.target.closest('button,.sw,.chip')&&navigator.vibrate)try{navigator.vibrate(8)}catch(x){}
  },true);
})();
