/* v4.82: sisa gaya iOS (library grid, dialog, notifikasi, menu, cari, slider, perpindahan halaman, ikon, layar masuk) */
(function(){
  var css=
  /* 1. library: daftar + grid */
  '#v.lb76 .rw{border-bottom:1px solid var(--b)}.g77b{display:block;margin:4px 0 8px auto}'+
  '#v.lb76.g77 .rw{display:inline-flex;vertical-align:top;flex-direction:column;align-items:stretch;width:calc(50% - 10px);margin:5px;border:0;position:relative;text-align:left}'+
  '#v.lb76.g77 .rw .cvw,#v.lb76.g77 .rw>img{width:100%!important;height:auto!important;aspect-ratio:1}#v.lb76.g77 .rw .cvw img{width:100%!important;height:100%!important}'+
  '#v.lb76.g77 .rw>button,#v.lb76.g77 .rw>.ib{display:none}html[data-t=light] #app #mp b,html[data-t=light] #app #mp small,html[data-t=light] #app #mp .ib{color:var(--tx)!important}'+
  /* 2. dialog + notifikasi */
  '.ud .udc{width:min(280px,82vw);padding:18px 0 0;border-radius:16px;overflow:hidden;text-align:center;-webkit-backdrop-filter:blur(30px);backdrop-filter:blur(30px)}.ud .udi{display:none}.ud .udc h3,.ud .udc p{margin:0 16px 8px}'+
  '.ud .udb{display:flex;gap:0;margin-top:14px;border-top:1px solid var(--b)}.ud .udb button{flex:1;background:none!important;border:0;border-radius:0;box-shadow:none;padding:13px;margin:0;font-size:16px;color:#0a84ff!important}.ud .udb button+button{border-left:1px solid var(--b);font-weight:700}.ud .dg .udb .o{color:#ff453a!important}'+
  '#app #toast{top:calc(env(safe-area-inset-top,0px) + 8px);bottom:auto;border-radius:22px;-webkit-backdrop-filter:blur(24px);backdrop-filter:blur(24px)}'+
  /* 3. menu lagu */
  '#sp .ft svg{margin-right:4px}#sp>button,#sp .btn{border-radius:14px}'+
  /* 4. cari */
  '#v .srch{border-radius:12px}.c77{border:0;background:none;color:#0a84ff;font-size:15px;padding:0 4px;white-space:nowrap}'+
  '#v .x16c{background-blend-mode:normal;filter:saturate(1.2)}'+
  /* 5. slider */
  '#app input[type=range]{height:6px;border-radius:99px;transition:height .18s,transform .18s}#app input[type=range]:active{height:11px}'+
  '#app input[type=range]::-webkit-slider-thumb{transition:transform .18s}#app input[type=range]:active::-webkit-slider-thumb{transform:scale(1.35)}'+
  /* 6. perpindahan halaman */
  '@keyframes in77{from{opacity:.3;translate:28px 0}to{opacity:1;translate:0 0}}#v.in77>*{animation:in77 .32s cubic-bezier(.32,.72,0,1)}'+
  /* 7. ikon seragam */
  '#app svg[stroke],#app svg [stroke]{stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}'+
  /* 8. layar masuk + pengenalan */
  '#app input:not([type=range]):not([type=checkbox]),body input[type=password],body input[type=text]{border-radius:12px}#ob .btn,#obs .btn{border-radius:14px;padding:15px;font-size:16px}';
  var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
  var v=document.getElementById('v');if(!v)return;
  function head(){var h=v.querySelector(':scope>.hd h1,:scope>.hd h2,:scope>.hd h3');return h?h.textContent.trim():''}
  var grid=false;try{grid=!!ls.get('g77',false)}catch(e){}
  var prev='',wait=0;
  function deco(){
    var t=head(),lib=t==='Library';
    v.classList.toggle('lb76',lib);v.classList.toggle('g77',lib&&grid);
    if(lib&&v.querySelector('.rw')&&!v.querySelector('.g77b')){
      var b=document.createElement('button');b.type='button';b.className='btn g g77b';b.textContent=grid?'☰ Daftar':'▦ Grid';
      b.onclick=function(){grid=!grid;try{ls.set('g77',grid)}catch(e){}b.textContent=grid?'☰ Daftar':'▦ Grid';v.classList.toggle('g77',grid)};
      var r=v.querySelector('.rw');r.parentNode.insertBefore(b,r);
    }
    var sr=v.querySelector('.srch');
    if(sr&&!sr.querySelector('.c77')){
      var c=document.createElement('button');c.type='button';c.className='c77';c.textContent='Batal';c.hidden=true;sr.appendChild(c);
      var i=sr.querySelector('input');
      if(i){var up=function(){c.hidden=!(i.value||document.activeElement===i)};i.addEventListener('focus',up);i.addEventListener('input',up);i.addEventListener('blur',function(){setTimeout(up,200)});
        c.onclick=function(){i.value='';i.dispatchEvent(new Event('input',{bubbles:true}));i.blur();c.hidden=true};up()}
    }
    var key=v.className.replace(/\b(in77|s75|g77|lb76|pf76|al76)\b/g,'').trim()+'|'+t;
    if(key!==prev){prev=key;v.classList.remove('in77');void v.offsetWidth;v.classList.add('in77');setTimeout(function(){v.classList.remove('in77')},400)}
  }
  new MutationObserver(function(){if(!wait)wait=setTimeout(function(){wait=0;deco()},100)}).observe(v,{childList:true,subtree:true});
  deco();
  /* geser dari tepi kiri = kembali (hanya di halaman yang punya tombol kembali) */
  var x0=null,y0=0,back=null;
  function findBack(){
    var o=document.querySelector('#app .ov.on'),h=(o||v).querySelector('.hd');
    var b=h&&h.firstElementChild;
    return b&&b.tagName==='BUTTON'?b:null;
  }
  window.addEventListener('touchstart',function(e){var p=e.touches[0];x0=null;if(p.clientX<22&&(back=findBack())){x0=p.clientX;y0=p.clientY;e.stopPropagation()}},{capture:true,passive:true});
  window.addEventListener('touchend',function(e){
    if(x0===null)return;var p=e.changedTouches[0],dx=p.clientX-x0,dy=Math.abs(p.clientY-y0);x0=null;e.stopPropagation();
    if(dx>70&&dy<60&&back.isConnected)back.click();
  },{capture:true,passive:true});
})();
