/* Loopify UI 5.0 — presentation-only enhancements. Playback/API state remains owned by app.js. */
(function(){
  'use strict';
  const $=s=>document.querySelector(s);
  const originalRp=window.rp, originalRn=window.rn;
  function decoratePlayer(){
    const pl=$('#pl'); if(!pl||!pl.classList.contains('on')||!(typeof cur!=='undefined'&&cur))return;
    const disc=pl.querySelector('.disc');
    const fxOn=!!pl.querySelector('#x93vz');
    if(fxOn){const ov=pl.querySelector('.lf-viz');if(ov)ov.remove()}   /* satu visualizer saja: efek pilihan menggantikan batang bawaan */
    if(disc&&!fxOn&&!pl.querySelector('.lf-viz')){
      const v=document.createElement('div');v.className='lf-viz'+((typeof act!=='undefined'&&act&&act.paused)?' paused':'');
      v.setAttribute('aria-label','Visualizer musik');v.innerHTML=Array.from({length:25},()=>'<i></i>').join('');
      disc.insertAdjacentElement('afterend',v);
    }
    const hd=pl.querySelector('.hd');
    const lqs=pl.querySelectorAll('.lf-queue');
    lqs.forEach((x,i)=>{if(i>0)x.remove()});
    if(lqs[0]){const nb=lqs[0].querySelector('b');if(nb)nb.textContent=(typeof q!=='undefined'&&Array.isArray(q)?q.length:0)}
    if(hd&&!lqs.length){
      const b=document.createElement('button');b.className='lf-queue';b.type='button';b.innerHTML='☷ <span>Antrean</span> <b>'+((typeof q!=='undefined'&&Array.isArray(q)?q.length:0))+'</b>';
      b.addEventListener('click',()=>{if(typeof window.goQ==='function')window.goQ()});
      hd.insertAdjacentElement('afterend',b);
    }
    const viz=pl.querySelector('.lf-viz');if(viz)viz.classList.toggle('paused',!!((typeof act!=='undefined'&&act&&act.paused)));
  }
  if(typeof originalRp==='function')window.rp=function(){const r=originalRp.apply(this,arguments);try{decoratePlayer()}catch(e){}return r};
  if(typeof originalRn==='function')window.rn=function(){const r=originalRn.apply(this,arguments);try{const m=$('#mp');if(m&&m.classList.contains('on')){m.setAttribute('aria-label','Mini player — ketuk untuk membuka pemutar');m.title='Buka pemutar musik';}}catch(e){}return r};
  function bindGesture(){const pl=$('#pl');if(!pl||pl.dataset.lfGesture)return;pl.dataset.lfGesture='1';let sx=0,sy=0,active=false;
    pl.addEventListener('touchstart',e=>{if(!pl.classList.contains('on')||!e.touches||e.touches.length!==1)return;const t=e.target;if(t.closest('button,input,.lyr,.hd,.act'))return;sx=e.touches[0].clientX;sy=e.touches[0].clientY;active=true},{passive:true});
    pl.addEventListener('touchend',e=>{if(!active)return;active=false;const t=e.changedTouches&&e.changedTouches[0];if(!t)return;const dx=t.clientX-sx,dy=t.clientY-sy;if(Math.abs(dx)<65||Math.abs(dx)<Math.abs(dy)*1.25)return;if(typeof window.nxt==='function')window.nxt(dx<0?1:-1)},{passive:true});
  }
  function boot(){bindGesture();decoratePlayer();const pl=$('#pl');if(pl&&!pl.dataset.lfObserve){pl.dataset.lfObserve='1';new MutationObserver(()=>{decoratePlayer()}).observe(pl,{attributes:true,attributeFilter:['class']})}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)boot()});
  window.addEventListener('resize',boot);
})();
