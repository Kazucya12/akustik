/* Loopify 5.0.4 - alat pemutar menyatu dengan fitur bawaan.
   Sebelumnya modul ini memasang baris tombol sendiri (Visualizer, Lyrics, Queue, Mini) dan panel sendiri di dalam pemutar,
   padahal Lirik, Antrean, dan Visualizer sudah punya tempat di pemutar. Akibatnya semuanya dobel dan berbahasa campur.
   Sekarang: tidak ada baris/panel tambahan. window.Loopify5.open(...) hanya meneruskan ke fitur bawaan, supaya kartu di
   Loopify Studio tetap berfungsi. Yang tersisa: ketuk dua kali cakram = putar/jeda, geser mini player = ganti lagu. */
(function(){
 'use strict';
 const $=s=>document.querySelector(s), core=()=>window.LoopifyCore;
 const toast=s=>{if(core())core().toast(s)};
 function open(tab){
  const c=core(); if(!c)return;
  if(tab==='queue'){c.openQueue();return}
  if(tab==='lyrics'){if(!c.current()){toast('Putar lagu dulu untuk melihat lirik');return}c.openLyrics();return}
  if(tab==='visual'){if(typeof window.goPers93==='function')window.goPers93();return}
  if(typeof window.goSet==='function')window.goSet();
 }
 /* bersihkan sisa panel lama bila masih ada di halaman (mis. dari cache) */
 function cleanup(){['lf5-tools','lf5-panel'].forEach(id=>{const n=document.getElementById(id);if(n)n.remove()});document.body.style.overflow=document.body.style.overflow==='hidden'&&!document.querySelector('.ov.on')?'':document.body.style.overflow}
 let lastTap=0;
 document.addEventListener('touchend',e=>{
  const d=e.target&&e.target.closest&&e.target.closest('#pl .disc');if(!d)return;
  const now=Date.now();if(now-lastTap<330){if(core())core().toggle();lastTap=0}else lastTap=now;
 },{passive:true});
 let st=null;
 document.addEventListener('touchstart',e=>{
  const mp=e.target&&e.target.closest&&e.target.closest('#mp');
  st=mp&&e.touches[0]&&!e.target.closest('button')?{x:e.touches[0].clientX,y:e.touches[0].clientY}:null;
 },{passive:true});
 document.addEventListener('touchend',e=>{
  if(!st||!e.changedTouches[0])return;
  const dx=e.changedTouches[0].clientX-st.x,dy=e.changedTouches[0].clientY-st.y;st=null;
  if(Math.abs(dx)>65&&Math.abs(dy)<45&&core()){dx<0?core().next():core().previous();toast(dx<0?'Lagu berikutnya':'Lagu sebelumnya')}
 },{passive:true});
 window.Loopify5={open,close:function(){},render:open};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',cleanup);else cleanup();
})();
