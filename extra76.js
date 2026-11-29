/* v4.81: campuran gaya Spotify + iOS (tema gelap pekat, beranda, album, mini-player, genre, profil) */
(function(){
  var css=
  'html[data-t=dark]{--bg:#09090b;--c:rgba(255,255,255,.075);--b:rgba(255,255,255,.09);--nv:rgba(18,18,20,.9)}html[data-t=dark] .orb{display:none}'+
  /* mini-player */
  '#app #mp{border-radius:14px;overflow:hidden;isolation:isolate;-webkit-backdrop-filter:blur(24px) saturate(1.8);backdrop-filter:blur(24px) saturate(1.8)}'+
  '#mp:before{content:"";position:absolute;inset:-30px;z-index:-1;background:var(--m76) center/cover;filter:blur(30px) saturate(1.7);opacity:.35}#mp img{border-radius:8px}'+
  '#mp:after{content:"";position:absolute;left:10px;right:10px;bottom:0;height:2px;background:var(--p);transform-origin:left;transform:scaleX(var(--pr76,0))}'+
  /* album/artis: gradasi + tombol putar menempel */
  '#v .x25play{position:sticky;top:76px;z-index:7;box-shadow:0 8px 24px rgba(0,0,0,.35)}#v.al76{background-image:linear-gradient(180deg,var(--ak-soft),transparent 360px)}'+
  /* huruf */
  '#v .sec h3{font-size:21px;font-weight:800;letter-spacing:-.02em}#v .chip{border-radius:99px}'+
  /* baris Spotify */
  '.r76{display:flex;gap:14px;overflow-x:auto;padding:2px 2px 8px;scrollbar-width:none}.r76 button{flex:0 0 108px;align-self:flex-start;border:0;background:none;color:var(--tx);padding:0;font:600 13px/1.3 inherit;text-align:left}'+
  '.r76 i{display:block;width:108px;height:108px;border-radius:12px;background:center/cover;margin-bottom:7px;font:800 34px/108px sans-serif;text-align:center;color:#fff}.r76.a i{border-radius:50%}.r76.a button{text-align:center}'+
  /* profil ala iOS */
  '#v.pf76>.pcard{flex-direction:column;text-align:center;border-radius:18px}#v.pf76 .x36c{flex-direction:column;gap:0;margin-top:0;margin-bottom:0}'+
  '#v.pf76 .x36c .btn{width:100%;margin:0;border-radius:0;display:flex;align-items:center;justify-content:flex-start;gap:12px;padding:14px;box-shadow:none}'+
  '#v.pf76 .x36c .btn:after{content:"›";margin-left:auto;font-size:20px;opacity:.45}#v.pf76 .x36c .btn:first-child{border-radius:14px 14px 0 0}#v.pf76 .x36c .btn:last-child{border-radius:0 0 14px 14px}#v.pf76 .x36c .btn:only-child{border-radius:14px}'+
  '#v.pf76 .gg{gap:0;border-radius:14px;overflow:hidden}#v.pf76 .gg .pcard{border-radius:0;margin:0}';
  var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);

  function E(x){return esc(String(x||''))}
  function favs(){
    var m={};try{Object.keys(stt.ar||{}).forEach(function(k){var n=k.split(/,|&/)[0].trim();if(n&&!/^(YouTube|Lagu Saya|Radio|Tidak diketahui|Link kustom)$/i.test(n))m[n]=(m[n]||0)+(+stt.ar[k]||0)})}catch(e){}
    return Object.keys(m).sort(function(a,b){return m[b]-m[a]}).slice(0,8);
  }
  function imgOf(n){try{var t=hist.map(rs).filter(function(x){return x&&x.img&&String(x.artist).indexOf(n)===0})[0];return t?t.img:''}catch(e){return''}}
  function row(title,names,mix){
    return'<div class="sec"><h3>'+title+'</h3></div><div class="r76'+(mix?'':' a')+'">'+names.map(function(n,i){
      var im=imgOf(n),bg=im?'url(&quot;'+E(im)+'&quot;)':'linear-gradient(140deg,hsl('+(i*47)+',65%,52%),hsl('+(i*47+50)+',60%,28%))';
      return'<button type="button" data-q76="'+E(n)+'"><i style="background-image:'+bg+'">'+(im?'':E(n.charAt(0)))+'</i>'+(mix?'Mix '+E(n):E(n))+'</button>'}).join('')+'</div>';
  }
  var GENRE=[['Lagu Jawa',25],['Dangdut Koplo',340],['Lagu Indonesia',5],['K-Pop',285]];
  function deco(){
    var v=document.getElementById('v');if(!v)return;
    var h=v.querySelector(':scope>.hd h1');
    v.classList.toggle('pf76',!!h&&h.textContent.trim()==='Profil');
    v.classList.toggle('al76',!!v.querySelector('.x25play,#x26at'));
    var g=v.querySelector('.sp-g');
    if(v.classList.contains('sp-home')&&g&&!v.querySelector('.h76')){
      var f=favs();
      if(f.length){var d=document.createElement('div');d.className='h76';d.innerHTML=row('Dibuat untukmu',f.slice(0,6),true)+row('Artis favorit',f,false);g.parentNode.insertAdjacentElement('afterend',d)}
    }
    var c=v.querySelector('#x16cat .x16g2');
    if(c&&!c.querySelector('[data-q76]'))c.insertAdjacentHTML('afterbegin',GENRE.map(function(x){return'<div class="x16c" data-q76="'+x[0]+'" style="background:linear-gradient(150deg,hsl('+x[1]+',75%,50%),hsl('+(x[1]+35)+',70%,26%))"><b>'+x[0]+'</b></div>'}).join(''));
  }
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-q76]');if(b&&typeof qs=='function')qs(b.getAttribute('data-q76'))});
  var wait=0,v=document.getElementById('v');
  if(v)new MutationObserver(function(){if(!wait)wait=setTimeout(function(){wait=0;deco()},120)}).observe(v,{childList:true,subtree:true});
  var last='';
  setInterval(function(){
    var m=document.getElementById('mp');if(!m||!m.classList.contains('on'))return;
    var i=m.querySelector('img'),u=i?i.src:'';
    if(u!==last){last=u;m.style.setProperty('--m76',u?'url("'+u.replace(/["\\\n]/g,'')+'")':'none')}
    try{m.style.setProperty('--pr76',isFinite(act.duration)&&act.duration>0?act.currentTime/act.duration:0)}catch(e){}
  },1000);
  deco();
})();
