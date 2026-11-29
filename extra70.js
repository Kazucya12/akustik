/* Loopify v4.70 - Merapikan layar Lirik dan halaman artis agar mirip Spotify (pasangan extra70.css). Dimuat setelah extra69.js.
   1) Tombol Terjemahan, Sinkron lirik, dan Layar Penuh digabung jadi satu baris alat.
   2) Halaman artis dan album: header dengan gradasi warna, tombol putar bulat, daftar lagu bernomor. */
(function(){
  'use strict';
  if(window.__x70)return;window.__x70=1;
  var Q=function(s,r){return (r||document).querySelector(s)};
  var QA=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};

  /* ---------- 1. baris alat lirik ---------- */
  function adopt(){
    var pl=Q('#pl');if(!pl||!pm)return;
    var items=[Q('.x69b',pl),Q('.x67s',pl)];
    var fs=QA('button',pl).filter(function(b){return /^\s*Layar Penuh\s*$/.test(b.textContent)})[0];
    if(fs)items.push(fs.parentElement&&fs.parentElement!==pl&&fs.parentElement.children.length===1?fs.parentElement:fs);
    items=items.filter(Boolean);
    if(!items.length)return;
    var tb=Q('.x70tb',pl);
    if(!tb){
      tb=document.createElement('div');tb.className='x70tb';
      items[0].parentNode.insertBefore(tb,items[0]);
    }
    items.forEach(function(e){if(e.parentNode!==tb)tb.appendChild(e)});
  }
  var _rp=rp;
  rp=function(){
    var r=_rp.apply(this,arguments);
    try{adopt()}catch(e){console.error('[x70]',e)}
    return r;
  };

  /* ---------- 2. halaman artis ---------- */
  function artist(){
    var fb=document.getElementById('x16fb');
    if(!fb)return;
    var hero=fb.parentElement;
    if(!hero||hero.classList.contains('a70h'))return;
    hero.classList.add('a70h');
    var host=hero.parentElement;if(host)host.classList.add('a70c');
    var nx=hero.nextElementSibling;
    if(nx&&nx.tagName==='BUTTON'&&/Putar Semua/.test(nx.textContent)){
      nx.classList.add('a70p');nx.setAttribute('aria-label','Putar semua');
    }
  }
  function album(){
    var sv=document.getElementById('x26sv');
    if(!sv)return;
    var hero=sv.parentElement;
    if(!hero||hero.classList.contains('a70a'))return;
    hero.classList.add('a70a');
    var at=document.getElementById('x26at');
    if(at)at.classList.add('a70c','a70t');
  }
  var raf=0;
  new MutationObserver(function(){
    if(raf)return;
    raf=requestAnimationFrame(function(){raf=0;try{artist()}catch(e){}try{album()}catch(e){}});
  }).observe(document.body,{childList:true,subtree:true});
})();
