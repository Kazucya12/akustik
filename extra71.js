/* Loopify v4.71 - Layar Video dibuat polos: kontrol bawaan pemutar dimatikan (controls:0 di app.js) dan diganti kontrol Loopify
   (putar/jeda, geser waktu, durasi). Pasangan extra71.css. Untuk membatalkan: hapus 'extra71.js' dari daftar JS di build.js
   dan kembalikan playerVars di app.js. */
(function(){
  'use strict';
  if(window.__x71)return;window.__x71=1;
  var Q=function(s,r){return(r||document).querySelector(s)};
  var PLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
      PAUSE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>';
  function fmt(s){s=Math.max(0,Math.floor(s||0));var m=Math.floor(s/60),x=s%60;return m+':'+(x<10?'0':'')+x}
  var drag=0,ico='';
  function upd(){
    var p=Q('#x71p'),s=Q('#x71s');if(!p||!s)return;
    var on=false,d=NaN,t=0;
    try{on=vPlaying();d=yAct.duration;t=yAct.currentTime}catch(e){}
    var n=on?PAUSE:PLAY;if(n!==ico){p.innerHTML=n;ico=n}
    if(!drag){
      Q('#x71a').textContent=fmt(t);
      Q('#x71b').textContent=isFinite(d)?fmt(d):'--:--';
      s.value=isFinite(d)&&d>0?Math.round(t/d*1000):0;
    }
  }
  function build(){
    var box=Q('#vo #vos');if(!box||Q('#x71c'))return;
    var c=document.createElement('div');c.id='x71c';
    c.innerHTML='<button type="button" id="x71p" aria-label="Putar atau jeda"></button><span id="x71a">0:00</span><input id="x71s" type="range" min="0" max="1000" value="0" aria-label="Posisi video"><span id="x71b">--:--</span>';
    box.parentNode.insertBefore(c,box.nextSibling);
    Q('#x71p').onclick=function(){try{vTog()}catch(e){}setTimeout(upd,350)};
    var s=Q('#x71s');
    s.addEventListener('input',function(){drag=1;var d=yAct.duration;if(isFinite(d))Q('#x71a').textContent=fmt(d*s.value/1000)});
    s.addEventListener('change',function(){var d=yAct.duration;if(isFinite(d))yAct.currentTime=d*s.value/1000;drag=0;setTimeout(upd,300)});
    upd();
  }
  build();
  setInterval(function(){if(!Q('#vo.on'))return;build();upd()},500);
})();
