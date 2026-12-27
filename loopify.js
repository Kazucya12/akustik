/* ==== dialog.js ==== */
try{
/* Dialog modern: pengganti confirm() / prompt() bawaan browser.
   uiConfirm(pesan,{title,ok,cancel,danger,icon}) -> Promise<boolean>
   uiPrompt(pesan,nilaiAwal,{title,ok,placeholder,readonly,max}) -> Promise<string|null>
   uiForm(title,[{label,value,max}],{ok}) -> Promise<string[]|null>
   uiPick(title,[teks,...]) -> Promise<index|null> */
(function(){
  var css='.ud{position:fixed;left:0;right:0;top:0;height:100%;z-index:300;display:flex;align-items:center;justify-content:center;padding:20px;padding-bottom:max(20px,env(safe-area-inset-bottom));background:rgba(3,5,22,.62);-webkit-backdrop-filter:blur(12px) saturate(1.2);backdrop-filter:blur(12px) saturate(1.2);opacity:0;transition:opacity .22s ease;-webkit-tap-highlight-color:transparent}'
  +'.ud.on{opacity:1}'
  +'.udc{position:relative;width:min(100%,360px);max-height:100%;overflow:auto;border-radius:30px;padding:28px 22px 20px;background:var(--ov);border:1px solid var(--b);color:var(--tx);box-shadow:0 30px 80px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.18);transform:translateY(26px) scale(.92);opacity:0;transition:transform .32s cubic-bezier(.2,1.1,.3,1),opacity .22s ease;text-align:center;font-family:inherit}'
  +'.udc:before{content:"";position:absolute;left:50%;top:-70px;width:240px;height:160px;margin-left:-120px;border-radius:50%;background:var(--p);opacity:.28;filter:blur(46px);pointer-events:none}'
  +'.ud.on .udc{transform:none;opacity:1}'
  +'.udi{position:relative;width:60px;height:60px;margin:0 auto 14px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:26px;background:linear-gradient(145deg,rgba(255,255,255,.2),rgba(255,255,255,.05));border:1px solid var(--b);box-shadow:0 8px 24px rgba(0,0,0,.3);animation:udp .5s cubic-bezier(.2,1.4,.4,1) .08s both}'
  +'.udc.dg .udi{background:linear-gradient(145deg,rgba(255,95,126,.38),rgba(255,95,126,.1));border-color:rgba(255,95,126,.5)}'
  +'@keyframes udp{from{transform:scale(.4) rotate(-20deg);opacity:0}to{transform:none;opacity:1}}'
  +'.udc h3{position:relative;margin:0 0 8px;font-size:19px;font-weight:700;letter-spacing:-.2px}'
  +'.udc p{position:relative;margin:0 0 18px;font-size:14px;line-height:1.5;color:var(--mu);word-break:break-word}'
  +'.udf{position:relative;display:block;text-align:left;margin:0 0 12px}'
  +'.udf span{display:block;font-size:12px;font-weight:600;color:var(--mu);margin:0 0 6px 4px}'
  +'.udf input{width:100%;box-sizing:border-box;padding:14px 16px;border-radius:16px;border:1px solid var(--b);background:rgba(127,127,170,.14);color:var(--tx);font:inherit;font-size:16px;outline:none;transition:border-color .2s,box-shadow .2s,background .2s}'
  +'.udf input:focus{border-color:var(--p2);background:rgba(127,127,170,.2);box-shadow:0 0 0 4px rgba(127,127,255,.16)}'
  +'.udl{position:relative;display:flex;flex-direction:column;gap:8px;margin:0 0 14px;max-height:46vh;overflow:auto;text-align:left}'
  +'.udl button{display:flex;align-items:center;gap:12px;width:100%;padding:13px 14px;border-radius:16px;border:1px solid var(--b);background:rgba(127,127,170,.12);color:var(--tx);font:inherit;font-size:15px;font-weight:600;cursor:pointer;transition:transform .15s,background .2s}'
  +'.udl button:active{transform:scale(.97);background:rgba(127,127,170,.26)}'
  +'.udl button i{flex:none;width:30px;height:30px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:13px;background:linear-gradient(135deg,var(--p),var(--p2));color:#fff}'
  +'.udl button b{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600}'
  +'.udb{position:relative;display:flex;gap:10px}'
  +'.udb button{flex:1;height:50px;border:0;border-radius:18px;font:inherit;font-size:15px;font-weight:700;cursor:pointer;transition:transform .15s,filter .2s;-webkit-tap-highlight-color:transparent}'
  +'.udb button:active{transform:scale(.95)}'
  +'.udb .c{background:rgba(127,127,170,.18);color:var(--tx)}'
  +'.udb .o{background:linear-gradient(135deg,var(--p),var(--p2));color:#fff;box-shadow:0 8px 22px rgba(109,93,252,.4)}'
  +'.udc.dg .udb .o{background:linear-gradient(135deg,#ff5f7e,#e0354f);box-shadow:0 8px 22px rgba(224,53,79,.42)}'
  +'.udb button:focus-visible{outline:2px solid var(--p2);outline-offset:2px}';
  css+='.sk6{display:flex;align-items:center;gap:12px;padding:8px}.sk6 i{flex:none;width:50px;height:50px;border-radius:13px}.sk6 div{flex:1;display:flex;flex-direction:column;gap:8px}.sk6 b,.sk6 u{display:block;height:11px;border-radius:6px;text-decoration:none}.sk6 u{height:9px}.sk6 i,.sk6 b,.sk6 u{background:linear-gradient(100deg,rgba(127,127,170,.14) 30%,rgba(255,255,255,.24) 50%,rgba(127,127,170,.14) 70%);background-size:220% 100%;animation:sk6 1.3s linear infinite}@keyframes sk6{from{background-position:120% 0}to{background-position:-120% 0}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  var chain=Promise.resolve();
  function show(o){var p=chain.then(function(){return open(o)});chain=p.catch(function(){});return p}
  function open(o){return new Promise(function(done){
    var root=document.createElement('div');root.className='ud';
    var f=o.fields||[],list=o.list;
    var h='<div class="udc'+(o.danger?' dg':'')+'" role="dialog" aria-modal="true">'
      +(o.icon?'<div class="udi">'+esc(o.icon)+'</div>':'')
      +'<h3>'+esc(o.title)+'</h3>'+(o.msg?'<p>'+esc(o.msg)+'</p>':'');
    f.forEach(function(x,i){h+='<label class="udf">'+(x.label?'<span>'+esc(x.label)+'</span>':'')+'<input data-i="'+i+'" type="text" autocomplete="off" autocapitalize="sentences" spellcheck="false" maxlength="'+(x.max||200)+'" placeholder="'+esc(x.ph||'')+'" value="'+esc(x.value)+'"'+(x.ro?' readonly':'')+'></label>'});
    if(list){h+='<div class="udl">'+list.map(function(t,i){return'<button type="button" data-p="'+i+'"><i>'+(i+1)+'</i><b>'+esc(t)+'</b></button>'}).join('')+'</div>'}
    h+='<div class="udb"><button type="button" class="c">'+esc(o.cancel||'Batal')+'</button>'+(list?'':'<button type="button" class="o">'+esc(o.ok||'Oke')+'</button>')+'</div></div>';
    root.innerHTML=h;
    try{window.hap6&&window.hap6(10)}catch(e){}
    var prevFocus=document.activeElement,closed=0,vv=window.visualViewport;
    function fit(){if(vv){root.style.height=vv.height+'px';root.style.top=vv.offsetTop+'px'}}
    function close(v){if(closed)return;closed=1;
      document.removeEventListener('keydown',key,true);if(vv)vv.removeEventListener('resize',fit);
      root.classList.remove('on');
      setTimeout(function(){root.remove();try{prevFocus&&prevFocus.blur&&prevFocus.blur()}catch(e){}done(v)},210)}
    function value(){var r=[];root.querySelectorAll('input').forEach(function(i){r.push(i.value)});return r}
    function okv(){return f.length?(f.length==1?value()[0]:value()):true}
    function key(e){
      if(e.key=='Escape'){e.preventDefault();e.stopPropagation();close(o.dismiss)}
      else if(e.key=='Enter'&&!list&&e.target&&e.target.tagName!='BUTTON'){e.preventDefault();close(okv())}
    }
    document.addEventListener('keydown',key,true);
    root.addEventListener('mousedown',function(e){if(e.target===root)close(o.dismiss)});
    root.addEventListener('touchstart',function(e){if(e.target===root){e.preventDefault();close(o.dismiss)}},{passive:false});
    var b=root.querySelector('.udb');
    b.querySelector('.c').onclick=function(){close(o.dismiss)};
    var ok=b.querySelector('.o');if(ok)ok.onclick=function(){close(okv())};
    root.querySelectorAll('[data-p]').forEach(function(x){x.onclick=function(){close(+x.getAttribute('data-p'))}});
    (document.getElementById('app')||document.body).appendChild(root);
    fit();if(vv)vv.addEventListener('resize',fit);
    requestAnimationFrame(function(){requestAnimationFrame(function(){
      root.classList.add('on');
      var i=root.querySelector('input');
      if(i){try{i.focus({preventScroll:true});i.select()}catch(e){}}
      else if(ok&&!o.danger)ok.focus({preventScroll:true});
    })});
  })}
  window.skel6=function(n){var h='';for(var i=0;i<(n||5);i++)h+='<div class="sk6"><i></i><div><b style="width:'+(52+(i*23)%36)+'%"></b><u style="width:'+(28+(i*17)%26)+'%"></u></div></div>';return'<div aria-busy="true" aria-label="Memuat">'+h+'</div>'};
  window.uiConfirm=function(msg,o){o=o||{};
    return show({title:o.title||'Konfirmasi',msg:msg,ok:o.ok,cancel:o.cancel,danger:o.danger,icon:o.icon||(o.danger?'🗑':'❓'),dismiss:false}).then(function(v){return v===true})};
  window.uiPrompt=function(msg,val,o){o=o||{};
    return show({title:o.title||msg,msg:o.title?msg:'',ok:o.ok||'Simpan',icon:o.icon,dismiss:null,
      fields:[{value:val||'',ph:o.placeholder,max:o.max,ro:o.readonly}]}).then(function(v){return v==null?null:v})};
  window.uiForm=function(title,fields,o){o=o||{};
    return show({title:title,ok:o.ok||'Simpan',icon:o.icon,dismiss:null,fields:fields}).then(function(v){return v==null?null:v})};
  window.uiPick=function(title,items,o){o=o||{};
    return show({title:title,list:items,icon:o.icon||'🎵',dismiss:null}).then(function(v){return v==null?null:v})};
})();
}catch(e){console.error('[loopify] dialog.js',e)}

/* ==== app.js ==== */
const $=s=>document.querySelector(s),esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const ls={get(k,d){try{const v=JSON.parse(localStorage.getItem('ma_'+k));return v==null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem('ma_'+k,JSON.stringify(v))}catch(e){}}};
let favs=ls.get('favs',[]),pls=ls.get('pls',[]),hist=ls.get('hist',[]),lyc=ls.get('ly',{}),cfg=ls.get('cfg',{src:'all',prem:false,name:'',theme:'auto'}),
eq=ls.get('eq',{on:true,v:[0,0,0,0,0,0],bass:0,treb:0,pre:'Flat'}),stt=ls.get('stt',{tot:0,pl:{},ar:{}});
const SRCS=['all','radio'],SN={radio:'Radio'};
/* nama sumber disembunyikan: pengguna lama dipindah ke Semua, judul dibersihkan dari tag nama sumber */
const ct=s=>{s=String(s==null?'':s);const r=s.replace(/\s*[\(\[][^\)\]]*\b(audius|jamendo)\b[^\)\]]*[\)\]]/ig,'').replace(/\s*[-–|]\s*(audius|jamendo)\s*$/i,'').trim();return r||s};
if(!SRCS.includes(cfg.src)||['audius','jamendo','archive','custom'].includes(cfg.src)){cfg.src='all';ls.set('cfg',cfg)}
const I={home:'M3 11l9-8 9 8v10a1 1 0 01-1 1h-5v-7H9v7H4a1 1 0 01-1-1z',search:'M11 4a7 7 0 100 14 7 7 0 000-14zM21 21l-5-5',lib:'M4 4h3v16H4zM10 4h3v16h-3zM16 6l3-1 3 14-3 1z',user:'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0',play:'M7 4l13 8-13 8z',pause:'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z',next:'M5 4l11 8-11 8zM18 4h2v16h-2z',prev:'M19 4L8 12l11 8zM4 4h2v16H4z',shuffle:'M3 6h4l10 12h4M3 18h4l3-4M14 9l3-3h4M19 3l2 3-2 3M19 15l2 3-2 3',repeat:'M4 11V9a3 3 0 013-3h13M17 3l3 3-3 3M20 13v2a3 3 0 01-3 3H4M7 21l-3-3 3-3',heart:'M12 21s-8-5-8-11a4.5 4.5 0 018-3 4.5 4.5 0 018 3c0 6-8 11-8 11z',dl:'M12 3v12M7 10l5 5 5-5M4 21h16',back:'M15 4l-8 8 8 8',q:'M4 6h16M4 12h16M4 18h10',plus:'M12 5v14M5 12h14',x:'M6 6l12 12M18 6L6 18',music:'M9 18V5l11-2v13M9 18a3 3 0 11-6 0 3 3 0 016 0zM20 16a3 3 0 11-6 0 3 3 0 016 0z'};
I.eq='M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6';I.mic='M12 2a3 3 0 00-3 3v6a3 3 0 006 0V5a3 3 0 00-3-3zM19 11a7 7 0 01-14 0M12 18v4M8 22h8';I.moon='M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z';
const ic=(n,s=22,f)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${f?'currentColor':'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${I[n]}"/></svg>`;
const hh=s=>[...String(s)].reduce((a,c)=>a+c.charCodeAt(0),0)%360;
const cov=t=>t.img||('data:image/svg+xml,'+encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><defs><linearGradient id='g' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='hsl(${t.h},70%,30%)'/><stop offset='1' stop-color='hsl(${(t.h+40)%360},80%,60%)'/></linearGradient></defs><rect width='100' height='100' fill='url(#g)'/><circle cx='68' cy='30' r='14' fill='#fff' opacity='.85'/><path d='M0 100V72l22-22 16 14 24-30 38 40v26z' fill='hsl(${t.h},60%,12%)'/></svg>`));
const f2=s=>isFinite(s)?Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'):'0:00';
/* ===== Tema ===== */
function th(){const t=cfg.theme||'auto',d=t=='auto'?matchMedia('(prefers-color-scheme: dark)').matches:t!='light';document.documentElement.dataset.t=d?'dark':'light';document.documentElement.classList.toggle('am',t=='amoled');document.documentElement.classList.toggle('nu',t=='neutral')}
function tgTheme(){cfg.theme=document.documentElement.dataset.t=='dark'?'light':'dark';ls.set('cfg',cfg);th();go(pg)}
matchMedia('(prefers-color-scheme: dark)').addEventListener&&matchMedia('(prefers-color-scheme: dark)').addEventListener('change',th);
/* ===== Lagu lokal (disimpan di IndexedDB, tetap ada saat dibuka lagi) ===== */
const DB=new Promise((res,rej)=>{try{const r=indexedDB.open('ma',1);r.onupgradeneeded=()=>r.result.createObjectStore('s',{keyPath:'id'});r.onsuccess=()=>res(r.result);r.onerror=()=>rej()}catch(e){rej()}});
const tx=async(m,f)=>{const d=await DB;return new Promise((res,rej)=>{const t=d.transaction('s',m),r=f(t.objectStore('s'));t.oncomplete=()=>res(r.result);t.onerror=()=>rej(t.error)})};
let songs=[];const urls={},urlOf=t=>urls[t.id]||(urls[t.id]=URL.createObjectURL(t.blob)),sg=()=>[...songs].reverse();
(async()=>{try{songs=(await tx('readonly',s=>s.getAll()))||[]}catch(e){}songs.sort((a,b)=>a.added-b.added);go(pg)})();
const pick=()=>$('#fi').click(),pickDir=()=>$('#fd').click();
async function addF(files){files=Array.from(files||[]);let n=0;for(const f of files){if(!(f.type.startsWith('audio/')||/\.(mp3|m4a|wav|ogg|flac|aac|opus|wma)$/i.test(f.name)))continue;const id='s'+f.size+'_'+hh(f.name)+f.name.length;if(songs.some(s=>s.id==id))continue;
let p=f.name.replace(/\.[^.]+$/,'').replace(/_/g,' ').split(' - '),a=p.length>1?p.shift():'Lagu Saya',t=p.join(' - ');const s={id,loc:1,blob:f,title:t.trim(),artist:a.trim(),h:hh(t),added:Date.now()+n};const m3=await id3(f);if(m3.title&&m3.title.trim())s.title=m3.title.trim();if(m3.artist&&m3.artist.trim())s.artist=m3.artist.trim();if(m3.img)s.img=m3.img;s.h=hh(s.title);
try{await tx('readwrite',o=>o.put(s))}catch(e){}songs.push(s);n++}
toast(n?n+' lagu masuk ke daftar':'Tidak ada lagu baru ditemukan');if(n&&navigator.storage&&navigator.storage.persist)navigator.storage.persist();go(pg)}
async function delS(id){if(!await uiConfirm('Lagu ini akan dihapus dari daftar.',{title:'Hapus lagu?',ok:'Hapus',danger:1}))return;try{await tx('readwrite',o=>o.delete(id))}catch(e){}songs=songs.filter(s=>s.id!=id);if(cur&&cur.id==id){A.pause();cur=null;clp()}go(pg)}
const svt=t=>t.loc?{id:t.id,loc:1}:t,rs=x=>x.loc?songs.find(s=>s.id==x.id):x;
/* ===== Pemutar ===== */
const A=new Audio(),B=new Audio();let act=A,cur=null,q=[],qi=0,shuf=0,rep=0,pm=0,ac,an,flt=[],bs,tb;
function graph(){if(ac)return;ac=new(window.AudioContext||window.webkitAudioContext)();let n=ac.createMediaElementSource(A);const mk=(ty,f)=>{const x=ac.createBiquadFilter();x.type=ty;x.frequency.value=f;x.Q.value=1;n.connect(x);n=x;return x};
bs=mk('lowshelf',120);flt=[60,230,910,3600,8000,14000].map(f=>mk('peaking',f));tb=mk('highshelf',9000);an=ac.createAnalyser();an.fftSize=128;n.connect(an);const cm=ac.createDynamicsCompressor();cm.knee.value=24;cm.attack.value=.01;cm.release.value=.25;window._cm=cm;an.connect(cm);cm.connect(ac.destination);nvA();ap()}
function ap(){if(!ac)return;flt.forEach((x,i)=>x.gain.value=eq.on?eq.v[i]:0);bs.gain.value=eq.on?eq.bass:0;tb.gain.value=eq.on?eq.treb:0}
function play(list,i){if(list[i]&&list[i].yt){playV(list,i,1);return}q=[...list];qi=i;cur=q[qi];A.pause();B.pause();cur._pt=0;cur._cn=0;cur._xf=0;lastCt=0;
if(cur.rec&&!cur.url){const t=cur;toast('Mencari versi yang bisa diputar\u2026');resolveRec(t).then(ok=>{if(cur!==t)return;if(ok){rrec();if(t.yt)playV(q,qi,1);else play(q,qi)}else{toast('Belum ada versi lagu ini'+(q.length>1?', lanjut ke berikutnya':''));if(q.length>1&&fq<q.length){fq++;nxt(1)}else fq=0}});return}
fq=0;ab={a:null,b:null};A.volume=B.volume=1;
if(cur.loc){graph();ac.resume();act=A;A.src=urlOf(cur);A.play().catch(()=>toast('Gagal memutar file ini'))}
else{act=B;B.src=cur.url;B.play().catch(()=>toast('Gagal memutar lagu ini. Coba lagu lain.'))}
setVol();hist=[svt(cur),...hist.filter(x=>x.id!=cur.id)].slice(0,12);ls.set('hist',hist);ms();thm(cur);rp();rn()}
function toggle(){if(!cur){playAll();return}act.paused?act.play():act.pause()}
function playAll(){if(!songs.length){pick();return}lists.sg=sg();P('sg',0)}
function nxt(d=1){if(!q.length)return;qi=shuf?Math.floor(Math.random()*q.length):(qi+d+q.length)%q.length;play(q,qi)}
[A,B].forEach(a=>{a.addEventListener('timeupdate',tick);a.addEventListener('play',()=>{stopV();vbg=0;mvUi();mst('playing');rp();rn()});a.addEventListener('pause',()=>{mst('paused');ls.set('stt',stt);saveLast();rp();rn()});
a.addEventListener('error',()=>{if(!(a.getAttribute('src')&&cur))return;if(a!==act)return;window._ef=(window._ef||0)+1;if(window._ef<=3&&!cur.radio&&q.length>1&&(qi<q.length-1||rep==1)){toast('Lagu tidak bisa dimuat, lanjut ke berikutnya');setTimeout(()=>nxt(1),600)}else toast('Sumber lagu tidak bisa dimuat')});
[A,B].forEach(a=>a.addEventListener('playing',()=>{window._ef=0}));
a.addEventListener('ended',()=>{if(slEnd==-1){slFire();return}if(rep==2){a.currentTime=0;a.play()}else if(rep==1||qi<q.length-1)nxt();else{rp();autoRadio()}})});
function tick(){xf();const a=act,s=$('#sk');setVol();abLoop(a);prel(a);stat(a);syncLy(a);msPos(a);if(!s)return;if(document.activeElement!==s)s.value=a.duration?a.currentTime/a.duration*1000:0;s.style.setProperty('--pg',s.value/10+'%');$('#ct').textContent=f2(a.currentTime);$('#du').textContent=cur&&cur.radio?'LIVE':f2(a.duration)}
const isF=t=>favs.some(x=>x.id==t.id);
function fav(){if(!cur)return;favs=isF(cur)?favs.filter(x=>x.id!=cur.id):[...favs,svt(cur)];ls.set('favs',favs);rp();toast(isF(cur)?'Masuk ke Favorit':'Dihapus dari Favorit')}
function dlc(){if(!cur)return;if(cur.yt){toast('Lagu ini tidak bisa disimpan offline');return}if(cur.loc&&!cur.off){toast('Lagu ini sudah ada di perangkatmu');return}if(!cur.loc&&cur.dl===0){toast('Artis tidak mengizinkan unduhan lagu ini');return}if(!cur.loc&&cur.dl===1){dlOff(cur);return}if(!cur.loc){if(!okU(cur.url)){toast('Alamat lagu tidak valid');return}window.open(cur.url,'_blank','noopener');return}const a=document.createElement('a');a.href=urlOf(cur);a.download=cur.title;a.click()}
async function addPl(){if(!cur)return;if(!pls.length){toast('Buat playlist dulu di Library');return}const k=await uiPick('Tambah ke playlist',pls.map(p=>p.n));const p=k==null?null:pls[k];if(p){p.tr.push(svt(cur));ls.set('pls',pls);toast('Masuk ke '+p.n)}}
function addLy(){clp();sub(`${shd('Lirik')}<textarea class="in" id="lt" rows="14" placeholder="Tempel lirik di sini">${esc(lyc[cur.id]||'')}</textarea><button class="btn" style="margin-top:12px" onclick="lyc[cur.id]=$('#lt').value;ls.set('ly',lyc);csp0();openP()">Simpan</button>`)}
function rp(){const t=cur;if(!t)return;$('#pl').classList.remove('ytm');$('#pl').classList.toggle('pvm',!!t.yt);const p=!act.paused,L=lyc[t.id];lyI=-1;if(pm&&!L)fetchLy(t);const AL=ly2[t.id];
$('#pl').innerHTML=`<div class="hd"><button class="ib g" onclick="clp()">${ic('back')}</button><div class="seg">${t.yt?`<b class="${pm||vsh?'':'a'}" onclick="vsh=0;pm=0;rp()">Lagu</b><b class="${!pm&&vsh?'a':''}" onclick="vsh=1;pm=0;rp()">Video</b>`:`<b class="${pm?'':'a'}" onclick="pm=0;rp()">Lagu</b><b onclick="vFromSong()">Video</b>`}<b class="${pm?'a':''}" onclick="pm=1;rp()">Lirik</b></div><button class="ib g" onclick="addPl()">${ic('plus')}</button></div>
${pm?`${lyHtml(t,L,AL)}<div class="krr"><button class="btn g krb" onclick="openKr()">⛶ Layar Penuh</button></div>`:t.yt&&vsh?'<div class="pvs" id="pvs"></div>':`<div class="disc"><img src="${esc(cov(t))}"></div>`}
<h2 class="pt">${esc(t.title)}</h2><p class="pa" onclick="artistPg(cur&&cur.artist)" style="cursor:pointer">${esc(t.artist)} ›</p>
<input type="range" id="sk" min="0" max="1000" value="0" oninput="if(isFinite(act.duration))act.currentTime=this.value/1000*act.duration">
<div class="tm"><span id="ct">0:00</span><span id="du">0:00</span></div>
<div class="ctl"><button style="color:${shuf?'var(--p2)':'var(--mu)'}" onclick="shuf=!shuf;rp()">${ic('shuffle')}</button><button onclick="nxt(-1)">${ic('prev',26,1)}</button><button class="m" onclick="toggle()">${ic(p?'pause':'play',30,1)}</button><button onclick="nxt()">${ic('next',26,1)}</button><button style="color:${rep?'var(--p2)':'var(--mu)'}" onclick="rep=(rep+1)%3;rp();toast(['Ulangi: mati','Ulangi semua','Ulangi satu lagu'][rep])">${ic('repeat')}</button></div>
<div class="act"><button class="${isF(t)?'on-c':''}" onclick="fav()">${ic('heart',24,isF(t))}</button><button onclick="dlc()">${ic('dl',24)}</button><button onclick="goEq()">${ic('eq',24)}</button><button onclick="goQ()">${ic('q',24)}</button><button onclick="goSl()" style="color:${slEnd?'var(--p2)':'var(--mu)'}">${ic('moon',24)}</button><button onclick="spd()" style="font-weight:700;font-size:13px;color:${rate!=1?'var(--p2)':'var(--mu)'}">${rate}x</button><button onclick="dlc()" data-dl2="1" aria-label="Unduh untuk offline">${ic('dl',24)}</button><button onclick="abT()" style="font-weight:700;font-size:12px;color:${ab.b!=null?'var(--p2)':ab.a!=null?'#ff6b9a':'var(--mu)'}">${ab.a!=null&&ab.b==null?'A→':'A-B'}</button></div>`;if(krOn())krRender();tick()}
function openP(){if(cur){rp();$('#pl').classList.add('on')}}function clp(){$('#pl').classList.remove('on')}

/* ===== Pencarian online ===== */
async function srch(s){const r=await fetch('/api/music?src='+cfg.src+'&q='+encodeURIComponent(s));if(!r.ok)throw 0;return (await r.json()).map(x=>({...x,h:hh(x.title)}))}
const lists={};
const row=(k,t,i,del)=>`<div class="rw${t.se&&cur&&cur.id==t.id?' np':''}" onclick="P('${k}',${i})">${t.se?`<span class="cvw"><img loading="lazy" decoding="async" src="${esc(cov(t))}"><i class="tnb">${t.tn||''}</i></span>`:`<img loading="lazy" decoding="async" src="${esc(cov(t))}">`}<div><b>${esc(ct(t.title))}</b><small>${esc(t.artist)}${t.se&&t.alb?' · '+esc(t.alb):''}${t.bpm?' · '+(+t.bpm||0)+' BPM':''}${t.loc?'':t.yt?'':t.rec?(t.nf?' · belum ada versi putar':' · rekomendasi'):''}</small></div>${del?`${del==1?`<button class="ib" style="color:var(--mu)" onclick="event.stopPropagation();edS('${t.id}')">✎</button>`:''}<button class="ib" style="color:var(--mu)" onclick="event.stopPropagation();${del==2?'delV':'delS'}('${t.id}')">${ic('x',18)}</button>`:`<span class="ph">${cur&&cur.id==t.id&&!act.paused?'♪':''}</span><button class="ib" style="color:var(--mu);width:30px" onclick="event.stopPropagation();qAdd('${k}',${i})">${ic('plus',16)}</button>`}</div>`;
const rows=(k,a,del)=>(lists[k]=a,a.map((t,i)=>(t.se&&t.tn==1&&!del&&typeof alHd=='function'?alHd(k,a,i):'')+row(k,t,i,del)).join(''));
function P(k,i){const t=lists[k][i];if(t.rec){play(lists[k],i);openP();return}if(t.yt){const bg=!['vr','vd'].includes(k);if(bg)vsh=0;playV(lists[k],i,bg);if(bg)openP()}else{play(lists[k],i);openP()}}
let lq='',lres=null,lt='sg',pg='home',dt,smode='m';
async function doSearch(s){lq=s;const r=$('#res');if(!s.trim()){lres=null;r.innerHTML='';return}r.innerHTML=skel6(6);
try{lres=await srch(s);r.innerHTML=lres.length?rows('sr',lres):'<div class="em">Tidak ada hasil. Coba kata kunci lain.</div>'}catch(e){r.innerHTML='<div class="em">'+x73Err(e&&e.status)+'</div>'}}
const onS=v=>{clearTimeout(dt);dt=setTimeout(()=>{if(window.x24H)x24H();const n=String(v).trim().length;if(!n||n>=3)doSearch(v)},1100)};
function link(){const u=$('#lk').value.trim();if(!u)return;const y=ytId(u);if(y){vAdd(y);return}const t={id:'l'+Date.now(),title:decodeURIComponent(u.split('/').pop().split('?')[0])||'Lagu dari link',artist:'Link kustom',url:u,h:hh(u)};play([t],0);openP()}
/* ===== Halaman ===== */
const gen=[['Pop',280],['Rock',215],['Indie',260],['EDM',300],['Jazz',190],['Hip-Hop',330]];
const logo='<img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFQAAABUCAIAAACTCYeWAAAof0lEQVR42qV8eZwdV3Xmd869VfWW3rV2S5ZkWfIuywtesMHGC9hA7EAMDnEyYELIMk6AACEMmYQMIUwYkgmZ5BfHYTL8AgQwWyAYG7ANBhtjwLK8yrL2XS313m+tqnvPmT/qLfW6W4b5TUu/1tN73a/eufcs3/nOd4vwUl9EYEAVAoDAjAAgQBQAFJ3v1H3YetzzJu1HYCJKJW7/6FKXBGeXO/UPLPGQABBUoad+55d6K+r9RAQGSOFBKNKKEsb6eUMBg14l1XmPplCqSEBOIEQClpbtRERk2BAxsTEIDIWBiQyFI9HKI9Vte+d/SjAKAbR3qTSkfiglmCdw/vNR9i+BlAyBQAQQcfacAVliy6yEVH3Tp4k6UQXA1NqoJb9s98q5Zw0FXlMAI/asFXzFIM5UCVKtxJhSzDNCkBCRAgom8kQKIiIlIiYmNpYCQ4Y5tBxGXLQcLiutSWX6WO15AoGyHaIFXmZRjjHd+UTU2tH2dwWBVLvOxAoiEEGgTiRkU+Bo0EZOpCZJxcVehQE9hafZxU8xGa9pv125KbhtWK9InczL/joOO8wrGh6xp6YiBkThlTypB4GViZhBgMm2iYkNacRsmYYL/aWg/sChLzV8jcmIyiIHlIiWOW16JNnatFeo5ZFKmhlPneUQUgIpqRITKXEsPlUfCBc56A/Ly8LSdFKbSZu0yK+XMJ4AgEX9mX2vPMu8p9nsn05fqOlBR/MONUFD0BDEvmW5A3lAwUqUWQ8mZjaWTchhwGHBFkOKhoojK/sGvnvw8zPNicWWE0ghFiXWIMYMQNoyrxUU3X+A1nK07FDRzP860a4EctCGpC415cCeUR6ac/Ge6gyWst/kLc9C8bKR27eG/21iPplwTzbouKf5FPMOVY+qR0PQFIoVTilVeJAHKRMxETNZNgGZiMOCDctBoWCCFcVlpw32P3T4S3vn9jCMYIk9Z9gCRhLMCVKAqR3plDk/ob0iufjPJSzN5QZpGcIARL1XXREUV5eKJ+OGV6VTGW8oELgrl73tbP6vu6f3zMpzKSZTmol1xqHqUfPU9C3LU4UDCZESqQEbZsNsmQOyoQ1LNiwHhZKNTisvH+0v3HfoKy/O7G4nuZ40m/lwGSsdNVNUqRUy+Z+hTojnXsqZ3c702U9R5h2qRCAiVWp6NxhE6/v7jjdrC+w3+Qx3wfDrzjN/umvqxSr2JJhIaDLRWY+KR9VTw6OpSIBUyYMUUCIhgiUTGBOwiTgo2rAcRGUTDoXFs4ZH+6LmV/d+ZffsQUPdPW+7HwNKQJlWCbmmThNMxzEJWQpFK1ypW0ypN2R6Ciq1S10rRRIBhriRuv4gXD9QPlyrLdx5JiPqVhU2Xlr66P7pk/O6M6GJmCaczqaYd6h51D01FV6RCgQMIjUEBlnmkG1kgoIJ+2xUDsKyDdf2jZyzbMWsP/y5XV8/WpvK4py620gMoxAC95nVBK3pSWptQ8teQru49SAFoiVqdZYQKHu5Y7qie0FDqDm/slAcLtqj9QZneQKw2XKFpnhO+bcm53XaP+t5NsFEitkU8x41QayUKhwggBARA4bIMAWwlm3BBEUblGwYsh2KSmcMrRyI8LPJx7598GepqCHr1VM3aAkggTMI+83qVBs1maBW3s18kiiXmLJfzMzW7jPaeVmzeg4oIEoECGVJQL2CVCFCxAHJoUr9jKG+teXG4WqdiFTVEljg15YuK8j5B5o/czyV6ExKM04rHjVBU5AADmi5OhNbZkMckAk5KJigFISRCfpssGFg2Wn9A8fiY/fufXLn9HEiwwSvHi0Dsg8JhSvwQIlHmjJfl+nM8s66dHw8q3a0BLBrhY5297ezGKLIMAdElYhE1akyCwlXxU010s0DgxONOPYCIquQ0JZWRFdOVY426bBQPdE5rxWPmkdTKVGkgADKIAZZNgFzwEHEtmiDoglKNhjrG9w4ONSQyreOPLl9cn8jdYasQEW1jdWIQIKUwH28MqBCVSYSqTGCnPf2wGNuPyCothalk/ZV27WgnflaS8FQhYoSSAhQIcNwIAhFhk7WG5sLfatL0YFKnRQW0L5gNNCxI/ELwrVE5jwqHg2PpiBROM4QK2CILBlrTESZq9t+G6wuD6ztGxCu//DEz56eOjTTbABkyGZ5lcAZJlWowEfcV6Ahr8mcH1eIQQE9+X9hUqPWY+IFJbrl+topge1eI1smSHs1CIAKeybynqkhOtt0qwqlI7WGE7UgDEan1+NqjBNA7FHLinlWzBjEpIYypE4B2wKbkg36g8KqYnllKUzQeHRi2/MzRytJAoDJKiCq7YSbQWsxCAs8YMjW/axHk2Dae845O3ualFyl70nsnb6qDYO0/TiLhSxqSAGBskIIHgIweR8wT9eTdcPFchDMxYm1HBTt6HztqKACTQVNjxhwABhMEEOGCQGbkG3JhgNhOBSGRat1mXxo/PieyoSIIsupSqLaLk8EqIAMbIH7DIWxVGvSYFiLIhEoH60qStqGaIu6ru4KZNmt85uUc5MOfqdux6mkBFUVEKAMtYqq986jbMwcYJkC0qDuToBSQSxIAE9EDCKwYROwKbCJbFA0FBrxqO6tzY43JufTONs6JiOqLVjRguVKYEuBRdFSmGrclGkmE1KfqihS1W7fYkBMlglEKiI++6itJrqbCzLjWn7c3uzsctrTl7aCXzO8p0xE2c57VQclkWrii8YCsIYD553TqrJX9QQOKCCQYTIQw2pYmdK6zM+6WsXNV12znZBMlnlEs49IGYxhGEtRQCGUUrhE5pgtI0q1DtQYQcjlyPQFHDLBS5r6hvNJrI6AkEwpMKLqxVNnz1t5XRWUbaPJ3ERJuh0pdQI+nx8UKgomEoUnTUUMuJI6Yy0TbMBlUgvAwCq8gSicoJFqEqPhpOF9kkjTqes0ngRWqACk1L6qB0xAUUARgUQphUu1aShgtqnMA3ZsYPPq0iUrCuf2BaMlGxUtW1tjmkr88Xo6Pt0YP145fnRuqpLWi2z7w0hEREQJoqqqAhEiVSXVLLNJdnkl7e5/p/wpAQIwslxLWVsoJAAazkeGicgqpXPy3ByOGxXRRJCopoJU4LQXbACcYQPtrrQAZGAjU2JYUnbqEkq8OlIKqJhozcBcOPb6c0ZuXRldYbAilUbsT6iesGa2P/TLyuWx/s2jfZvLYaOeTO2dOfLEkf0/PnjgZHW+PwoMU+p9KuJURMlBfRYc0IxOUIBIu1m+FXSdyEdmOalkWNmLUZJYBA5QUKnQT0y1+vyCni9D15wjqzrYI3uOKShQFFDIZFJNY0l8yzvYIlAgReOcVa+4YeP7Buma2QpO1naONx+bbGyrJYcSmRatWZaCNcPFwvqhoYtHV1+9YezC0SGQ237k2H88t2vnocPqkyrTfOprzqWqiddUxUO8wKtk+VwVAi/IIkFy+9/TOzGIiAyYQQVjA4uTcZUKUT+zrTfmCFbhOzWT0OHDNL/5lsKQo4hCJpNIEmvTqRcVIoIygy0FsbrQlt+45T2XrPiDYyfD3ZNPHKj8+8n6I1V3INWaQgHfzmEiEEADppFC6VWnn/bOS8+9et0aN1aaW4Xnvvvc9+5/alfsJxM3m6R175uiqYgT8aq+Zbl6VQFURVupIWvwu5uZ4SUGGSICR2yN0Zm0bqwNFN65JIPunbQKKIEZhmEsoiL39/FQnxkMuaDwdWnUfKWpDa8CIiZDygQTcNRUt7y86b3X3XVm6W1P7p/cfuJfd0x9crzxUEX2O6SWAsqqLohBBmyJAzIGXE/TZyZOfvnpPS9OTV146eoNl63beMH6jasH0z3Hm6kokxeoolVYsmJO0FzLp0vxp7mOqFVhGQzSpjhjTcgoiFeDgCk0FAVUCqkUob9EwyUaKvJgSAUGxWhUZbYm87E2PDzABGbKipQBTEiFWGWs/4IPvuafivFVj+x84enJT+yf//y8P5BgZnl5Q8kO1dMZbVUyaUdQlkRgiEomtETbTpz87uN7T+8vnblhZPjs0Q2jy9zOw9VUEsCJarvAZwiHMrqD8pwG2lgDC+Fj2xmEkKoz1kQBDcDbkPosiiGVQhQZBqQecROVqk43dLap1VRjhQKGYDJul1rJ3xCZgApCZri0+b/c+Pe2cdH3dzy3ffLPj9cerOpkMYhef+b733TOX1bik/vmfmK5IOoJuiDLKJGoEGg4iCr1+DsP71xWDrduWtF3xqqVg8X6jkMV5diLE/UtvKwL4rPDdy3Nobd7flYCwYk3bChFLfHzCWoJ5mOdb2IuRiVBLUXDIwFAMAwDmDaRmqUQBjHBEIxBaDhSDP3h9R9fhqu+//z+p6Y+Mt74QR3TZy2/+D1XfGZZccN9uz/xxPF/FyXVLL5a+Ey7RK2CCKqpSCkMYOh7P941Oti35YyRvk2jg16nXjxWMbaZeqetEAVBtdMyqrRrb7sF7mkWqI2mmQgEp84YDojYe59tJrKSBpPtKsN0akYnbAgEYiJiGCbDCCMu1oRu3fo712z49UefrW478fHD1W82MHvlaa/7o6v+5dGDX/rUk793cO5pUWmvO9qWK/XuE4GIyHkJjCGmR5/cd8nmsXVrB4ZOX60HToyfnKuCm05SVVVIVvOzJN+FtXQKqj5HmDO8imFjCOQlzUNp7baKyMHMTstNTAwlgmXYgEtNwfqhS9955R/tPzT42KEv7Zr/h7pOXTZ27Qdfedentn/oGzv/HrAhl7LNEPUZu6Q9SF46O0ZQIngvUWCbTbdr58nXXbWxtKzUP1Sa3n5g0qPqfCLiAQH5Tu3NiLsu2u35yvGfWaGGqDAy+NR9TXvbrHzNpM5IBqAsFhgBqQUGbzz7VpOuff7Igb3zn6rK+NjA+j+55m8/9+xfPLDncwUzQOBUmqLqNQ2tNYZSjQlsibmne9dWMoQKqJG4UqGw/eDxz39tO1w6dPry8y9ctxp+sBAWMo8FTKs7IAKRnirb965Du13gnEt0XTGHk4k6Yd75byu9MsCGbKpY03/O1jVXHhzHi9PfmEmeI+APL//Qi1M//srz/1zgASdO1BtiQXz+6jN/8P5/ve89f/OKzVvALtbUMgfMeTSetS4CEWjDpZEN77n/+Yn9k1TkdS/bsLYU9DOKxlhiplYcdn0yR/vSQoa73SCpZnCAc7Oh7k/ksFF3GXp2PptQwBBZh/DcVRf2mQ27xk+MN+9PMHvF2msuXX/e3z3+YSIjUNFstkEALl635YoNF12/eev3PvCxv7vjtzetWtmQ2ImPjDG8cNO8aurFGD40OfftH+wBU/+a4fXrRvpUI8sBwRKbLsmzgOxYMHpU6hmttnZvKUa4t2bowoLRyosMo0oBypuWn91o4Mjc0xX/IoBfveBXfnTwgaPzhyPu95J0kjGAOE5cozFTnfNJ4z+/5saHPvxH77v5hqGBqOqbhhAa08ZYrc0RwCkE/JNtB3WuHgxEq9YOD1mOrDFMplV1mFrBuDDC88+0S6sStXc+jwdzxIHmeeP8VDj7vZa7EYtqXzgwOrRupobp+IW6PzFcWPmy0c3f2PE1AmsL7edXzpC3AVnvtDYxvq6v/Ndvf+M9H7jjDZefV/NJzcfF0FKuQimpFzHMB47OzR6b45AGV/YPhhwRWcMEMsicfwHNpbqI+GpzDe11zXaeFhJJyE3Hev6hbuanNgmt5ai/aFbOVLQhh0QbW1adDa48Nf48UegzlqeFmlv8qjhIKuwlMiauVZtTM9eds/5z733z/3n3r2xZt2I+aXQqjrbQO8jSbKV59PgcCIX+Qjk0oapFhi47Ea3U/U/PlnVcqceMXMwvDYupx9sXcEYtZBqYiLhYieNUZwCcuWJsOj6W+IZFIHmz274vHuIg3kvqjJIVaU7NFl369uvOv+8jv/6BN748+6BdN1YQkKR+bq4BrzY0NjDcDtlsG1VIe7xXT21I90XOtb75ObYu9Ysd5ojbnpKNMVRAzosiBTBcjBKtUDsx9mRxAEKaqDpBCqQK59lLSNBmGk9X10bm43fedNvV58ZwhrmL4jMyJ5UWswH4dnsgmlMf5Pi7/Dxn0XxWkSNPdYGJCwQTXcfKEaYdP3YSO5dYGxiOADSlHljfBV6L38UTPNSLeFHnxauk3jkXMcGag3tP7jo2ScgIG8rSixJZw1HAEO9i10zFi4qoYtHktfeCi1QqPSNP20FELWCdh4m9S0DtDW9j0hZPXE/nG8lMKRwLeBlAB6aObBx5ZWhCL57BAp+LGqhCUhVWYYUVdeJ8GhQkKkVTSfPLj2z/2L8/fnhqPqLAiRgQZfNvoBzZZYMlJL5RaVQSlwBeFua01hCAkKtrC41RdLvgvDhBdVGp7JQN6mE18pjU1OKZ6frhkcK5ZXsGU+HJY3uO1yZHSoPjldmQAtHeJOrJp6QGCChNRb0fGCwg4Hu37/q7B37y4I6DABUoyChwYiYiAyLBquHS2IoSmunsTH22kcaCVMVrRtRKdzi7lASFels97SozKF/UtK0HgUJb/FhrXToFSNsLIaLC4KafOTz1wprTbhqOzimZVcfmj739i3dN1xsG1qugdw7lxcOrMupxPGxt1D+4/djuux750Wcefy52adFGIprtORNDlUCWQYmes364MBi5Wjx+vDKdSMNL6r1X8SKiUIIIRCFdJpPyHUqHg9M2aAXA6GZJVfRqILST0hfmwHblyHjEZM/MNofZsf4tw+GlRP7Y7JzzWXfZAcKt0hNw4LxPYr+6sCz2+lf3f/fWf/63Tz263XuNTJg670W5Jb1BJvgwxKXAXLN1rVozP13dc2hmVlH34lRFVKDSmhFl1E5+tqnoUnJdhKbtlGUX1TftdMK6RP4AQQWeW2VCRcWS2T/95Pj8trVD16+det144zuWyYuXXlkBKQGopdV+O1AKln95x71/9aN7njx2AKDQhCLqvLQ1ZsQgJmJwaK1P/SWbV112/mpK/KH90y+OV6pAw0mi6lS9QuBbiJ2gp+jqaDGnARhmA0BE0K0KRAuhrnaQXr6PyPw/4LAqcwGH5y6/Lk3WTjWfn0meMSi3iHP0aIqOVcf3zR/87PP3f+LH9xyZm7IUGDZesrYy41jBbWldxFwKTFn4T26/ZOOmkeZ88/77dj55sjrtpZq4WOBEnKpoazjR/tPKagtye34XmUhVDZPJcNeCH6WcugML9HAZlu6SHwgoOFbZe/aKrStKF8Tp0ETjR6nMtIew1GkqCBxL/NTJZ1+c3ieCgII2WM5igwlgyihgExD3R4HW07dfc9ZbXnMWh/zMtiNffWTvCaXZOG2opCJOIaoCFUEGBxVLlNeFhY4yul/bO981XqmH+qPF7WGnj6SW2EAt21hrU82Dl6250ciZqYQnGz8AhBGiVepaLsMgy6EhS8qaI8U5G2YTWTATBcwDUSBNd93m1R/8jUv6hovTE5VP3/PU85V4OnXV1MdeUpU2ad0St+Vw2sIi34N+MvilaoyxRCTic/XxVJNS6kzLc/0OZaKviIvj9d1E8SWrX+vi9aDCRPwoVAwK2TiAumlUO1oSakl02hMFYksUGVMOA99wV65f9pG3Xb5mVV/i5bNf2v7grpPTgkriYlGnkgW8z7AJqdcuSNElmpSeeUw2ejKmFfN+ARdAi0hv9FAGHS9oz4nUR1TaPfv4QCG8cMWN4jYFZmAmeSqWWUtl6iYOcNtxuLWU7fRGFBIXQxsQU9PfdO6aj/zapaev7VfLX/zG01967MAU0WycxCKJiFfxCq/SAk5t8Jwn8KgLXnVB5C40PuftebqTKFcnc8/3BEXH6QzZF2a+N1A0F654rZVzQrum6Y5V3T6ALCIizhGgTERMYGZDFDBH1lhmH7vRKPy9a85+381bxsb6HekX7n3uM9/ffUIwl6SxSJoNbVQ7QS7tUW4e4Gjv0AoL6QpSLNx5Xezt2rW/uwq5LNgNCoUwmMA7ph8QjF+88tXD9tKSPTuw/bX0aCwTBCUYQ8aQYWJDbMhkmg8WJi+rgvDW89d98OaLbr1yY2l5ebba+MevPfW5H+6ZUFRS1xCfKJyqqHp0umVVpd4K13mstHTaI2JSVQpsCCB1CU6l81uCxsnE3F1dXXt0TW2JPhLMbxq84rUb/nKQXzVeHz/W+Mmx6sMn6j+qJAe8NBSOMt2AwsCuK5bOWj74stOX33D+2IUbl5uBEHCP7Tz6qW8988SB6ablhvNxu6oJVDQb3Ghn3CM5MJaP+Zx0v4v4CSBmEd81nnIcZp7qpe5ooaf45VaBOvr8zgIRUaLVyBQuWXn7xcO/XTIbalKdS/fPxXtmm3ur7lAqs4Aj8m992dCbLl65phwFIyGsT+Pm80cnPvvIzge3H5p1TgwnXlLVfGLXdhvbXYIuDO3ItbUDxhd3dguNx6KYP8WBBKIegqubCLktfWw/xQLvUS+a8rnDrz9j6LqRcH2BS9Z45obhOeb5/rD2nl+Ko6HmzFxtvDr95IGj9z9/8NHnj84mSSEIPdSp9+2hRMtIpWwy3WV7ujBec2hWe9tTzWmYfo7xPVP6U3g+5XWVtKgKZBcyZFPNlIwYjkZXFTcuK6wYCkt9ERdtk1At99ecre6emn1xfOrYXEWBfo6MYeclS2aa6z2yP5Lj+HIsq56qn6dFve2p3L7bEmhPbs+/mk/y3J4yMnrGBppHTUxG4J02X+J0jYUp2oAI3quoZvNXgTBINMfAQYlYc1W9I0hdYL/2Tp/y0gNiI+LtUhiop1R2MyeZlqd1J/9dokq1VWPz5FV7EdWrBxCg0Jp6wAtabV/AxESqooLYec3NCwBl5pZ52QWILBkhT5I5v2rHvLbvdzyiV5+hbbamu8tLuD31dAUdJWz+rTi//7qQ+aLeEzILEkmr0+YeQeECBWr3y8F1xF/UUhf53lNQvZvXgqi0iJvpyDVIAcPsxRvDFiARTz1MLi2QejIFo/3nDxXXM1PTzeWUkx2Sg6gL+ymvos4vBLXSInVSNOfVlUSdoZsxnGp6y2WX3f2ud40US4/velGgA6XCu2++6U9uff07brp2/8T0oRMnDXNHkdFukJbo5jqpWttXUVVekvfrGXIQAYjMwO1b7nvXFY+/YsN7ARgyvYfpwCBmFrhMycgEJtPxFyJiIoF3moh6JnCuV1ICERkiUUnVAWpNa3L5jlffcM31V//xm24pFcLQmP/xtrd8/M47brz0vGuvf9nG0eUKMGfL2VIomtaJF9JevjIHz7pRbXt9c+FSdWkrwAmJkgqjR7QEQBiBwEF8xIOBKYsmdTcNiKFCNqL06hWuYEqhCb26WloFEFDo1DvtunHBBsWgMNuoO+8KQQjQn3/hi0enJu5/cnu1Ga9bsfx1W89BffZf7n/4i489sfvoSQCJcwCYWFWZ4ETaZ0dIF/b0OS0IAYCl3iFmbqZJC0OQVLQtf80hCsAI0pD7Ll75n7auuGFFaW3q5/bPPfHo8c8cq+6wVHAal2zf9etvecWay8YGRqrp5NMTT35j13ePV09EJvy1C248f2z9A3t+akh+/YqrhwPeNXX83574yc8O7SfwSKG45+jxwHA5Cu989SuGCuSrM4HWRgeC6Vl7x1WXRsXooWcOfv+FwyFzIvK2q8487/Rlx6erdz2wI0mlfagwl5gBhWbjPbuI5Ox4c4dlyA1bemlgAhEMSApm6JZNf/OqdXcMBlBByeLa9de/4rTX/sOTv7d79vHBcPn7XvYXbzjr5pE+bqQTw0XcHl79hnOvvPNbHztWPfE7l994xZnnv+GCLacP93HZwqavDbe+6bKtv/tvn7/32WfvvOFVb/zVW554+NFn9h74wBtuQHO+UaneceMld9x21Y3v/sc3Xr75opdvuvT+p3+2/0QzSdcOl//2jiuHNy77+v3Pf/L+Z0NrUt9h2VvzdWr1ltpJurR4oNlOVLp0QshlaFF38co7XnnaHc24/tUX/+Ejj9/wt9vesXPymXNHLvjNLR8OufzGTXe84axfnU1PfOzRj972td+489t/9tTxHddt3Ppn176NYE5Upmemj40Uo7sef+jqT/zpOz599679e9asHPqzm19TtNHhmYl0/Mj03MTR2dl3feoL8/X5qMh3fe3hN/3xPz+889B///pP9cTMxeuHr9q0yom++YqN/eVgbt/ER7/yRHv82hlhtSWb3E3Mloiw9Eynh8ltvVFLB9btZ1TTghneNHR9AP3JyW9+c9+HEqm8OINUahuHPr1x6Kwzhy/euuJSwH3vwAP/tP0ugWw/+cxgyZ6x4q1Xbzh3bf/y2CXDA0OffeL+937jc4n3jxzY6yT99NvfcubywfNGVzYb9YBduRA2kuTrTzzzp2+4bMDyg88f/Nr23QB+uPPorgMnztq86sbz1nznucM3b1ljC+bRbePbD04FzKkXot5DiZxP4m1F2alHld1GqS1wFEC9JgqnSLMqGHI/q56s70ukEpkBAMequ5xrMmgwGrRgwzg8f0Agg+EIgP0zR5y4kFAOIicOjP1TJxLvy2ERwLPHxtm5AL4vsqopNNW0AaC/EJGmENdftJY5CsyJSuPTP9yJyFxyxorbLztj85pBpO6uB3ZkB2x0QS/Wmn612JSsJ8vGQUu7dU/Ii3gvTFFkh8vBaClYXbajZTvmtTlVf1GUtyy/abR8fiqNoh26Zuy2clCKfWXf/M65dJKErl539eq+0ZqbK4el12y8YjgsnqzOHKlMloNA4tqNm87dunptnMZ9YfRbl10kFpU0PjQzbwGNq+ITAE7Eu1R96r04ySAivvHkwcmDkxevH/7oLReMDpa27TjxwPNHDcFnith2bJISE1EvJ2MNmTYrx2hVnVzrm+txLEqp5/NGfmPz4M1GDTMY0h8WHz78yZ+cvPvS0TefNXjRH1x4776Zh9f2bbhwxeUMfO/AV45Vd9134MvXrr/65aNXfPaWf9l29NHzV5922djGwMo/bbuvktT7bFirVbeMjt3/m+++b9f2TSsGr9l0Gox+57md+6amlhcDgg9Na6NCC7JkuTV+CZj3Tlbu+fGeO1+3JWrGxvI/PrQz8Roak4pyJuvK5NOkrUPloIA5sDb2ziqIyXa6dO3Ce+1VcKlII3VzJNrHAy36Glpk0x+sPlp94gs7f/OmdR/YOHDBmevfBpHJ2v6vHv/XL+35aybz2LGHPvzYe995we+cu2LNb134llgmD84c+Nxj37r7iW8Vg8ipLxaKD+57rhSad1z1SkhtojHz3ad2fuibDwFw3tebcZy0tC11L0GcSrvFNYxU9J7H97/5onUjy4q7D0zd+9QRAnmRDEQxoKoeykSRCfpsVArtsqjQkLQSN61CM+o+h5a1V2AOAIlU7937VuZiNh3sJBJDdqa5hxA8M/W1fXOPbhy8vC8Y8Vofr+08WH2WyBDYkHnw4LefOrnt/BVnD0TFVBq7p/bvmT1CxJY49d4G4eP79t217fuvPH1jX2gPV2Z+sOdARk7+z4efuPe53cerDQIfmandcfd3ioaeODRFIMnGNaJzzXSqlqxcN/SpR/ZM1pqWSdq9vEAM2ZKN+oKowFywTFDbJv6seM8cEkybSO/2atoVSbLX5MD8w6e+/4I1FFXdxDNT3+y2qByKqqpXUEDRZGPi4UMTnVdDDhNxAhVRSX0pik7WKl997uk2PmMmo6o7jk/sOD6RNTbVOHlwx6H2mxsn/pe3rrv9sjNWReacDcOHD878x5MHRdUyE0jhmWzBlAomCJhYIZImKQyoGAbzXlXVOkkNAkIASG63OyKM7ql1ppDaOvY8KBKoqhcVJts5Bq1QL759sw1NNTUUULuuqmoq2flUFMOIi6XQBplniqoAXiQr0ZZtNlpyIkxkW3pREVUC7rzuvFdfexbmqnOz9T++54ndk5XQ2GzbIy5GHBpS1TT1CInCwPYFtmh4rL94bKqWmWRHCqdX46lEatmCoUfKtISsSRfg5O4LpEsQYbpgSt05IQnAsLlg5fpV/f17p8Z3T5/Inw1vN9+LAGhOgvTyjSvPHRsmLz/de/KZE7PWsCoxbGRChqo6ZgqJI2tLhovGlIwpQ09f1nfvsePHKnUi0EBwGpQr7jjDSuvAcMfmhUxYpzOgpUUfP/cZnLqPzA9FFxyi185V83NUyTVFIRklthQaYkFiQKExITEpGVCBaKQQruqPrjh7dcPik99/utJMrEJjXxngdQ1Mtz3Wt+3v6IGR40MJPTwxFsuVXwIPL14YohYLLi0JMC2mkBcdN229YtlydmZeiRBYMgLn1RWMZVCaSixupBBtXjV46ablV5w7et6mkU0Xr3//3d+vNBOTFblUa/BSxLIGpg1CQaItgYsAJiNbctxI/oPpL2TlKablijz81sVnI2gJsXBruq6qRCwiQmQQWA4U3msSsQVoPkkIfPrwwDWbxl59/tgrzhsdW10CA6Vg396Jex9+AS1GDOQ1aWKmTGtSrbf33AkYcIAqmCAdxVJb+JO/2csSj1/a80+lmlkKaOfOz+SODhOxqjdkDUUAvCaGKOBg3sUALhpd/SvnnPG6LesuOm2AIhVxzcl6CukfHfz6I7v2HJ8xTF7EZm9YxYkyRku0sq4nDSIBEXzn9JO2b/HQliFzLxbSBRRoz/n+X8AncseAF9wMokOn9ChLVKHwARUCjhwSVReSib1roHnhqvVv3XrxL521bsNIqNScnWsoXBCCrPYNRYdOVv73A894L9awitq2hiud04PL6TyHhkeDQIpUwQJPEIVIS3JoMvs5r+ZcZKH+vwVBZ8zCtHRbmf/eYlOKPEhEqTYYRDA131jXv+qOrdf88uZzRvttKpUDEzXmZqGgUcgu9UYEYv7Xd7a/cGgyMJx6yQ8kWSEjOKcPoxUcUjhBIkgFXrKbAcFrq7XT9gxMdZG+8Oemt4VH4JeeBZzqDhmk8AxT4AGP1CNmmFjiogluPfNVt5/7qtV9haavpL5iTTMK0mKQRqEPQ2Fya5YXv354/La774PCQ0V0AUvLChmjywP0VzWzP3Vw2loC1+FycquQL4QLbkK1RFJcMufl7hXFCxaJelO+QixFIfWlWlfyUEq1cfbw2e/cctuWkdNrfjbViuHEcDMM4qJJimFaCL016dqhwp6k8kuf+fb4VMUQ+faumQWfqYrjfTRWopWeYm2z5e1jID0SlUW3cVmgYVD8PJKAevhEymmhaLEvKCRAOeRSrBUGOXXG6E2n3fLO8363Pxw+UplupHHsXSJJ4lOvqcKJuNSlK0qFQ3HtrV956MDJWctdyxcan21CBUcKNNKPUYJ4JATmNueRaYaoR5NCi0Wt9Avch62d5GiBEAILlzL7KyH6AopiVC2FiTaGwuHbNv7+tWveONGcm2jMpOpjHye+mWoi4qBp6hMmWdVXeG528vfvf/jFE9PM7EVf+pZwLX8coc3DOF3J1WUipZrCizqBE/KqInCZ4DELAYG0TjBo98CYLgpz6hkh9yi50Xu7nzzlLNAAZUNBijrDJlpZVVh/y7r3rylvnm4ehGkwJeCa5TgwcWSTkNNy6Eb7wr4o/tGJXXdv3z5ZqxsmLy+pQ18QjwUMD9GGPlomSGKdTdEQONHUwwmc79ov0q6L6FYBXVT2FgiC6SWyXU4RowH1AcZpwyJ0aKzru/jVox8s2eH59JChmLhBXDMcBzaOTBzaZKhA/WF6qHrwB0efe/TwQQCWyS11Wzw6tXe2zqcXaKgfK0s0nKIaa1Uzs9VlWTC38639/8XzP3okLYvLOxPEoMgUeK0TAkEyGK67csV7AhqopkeNSUANoGk5DUwS2DQ0vhzqTHx8x/Tu/XPjtTTJbvXiVX/eTRWXvvNS6/cMQkCle8b8/7e2/8JAmDv3elNoQAXDRSdNop7DUtSeTjIh8WlGhBjKZtun/Pq/h9aIhXJol1wAAAAASUVORK5CYII=" width="30" height="30" alt="" style="border-radius:8px;display:block">';
const addBtns=`<div style="display:flex;gap:8px"><button class="btn" onclick="pick()">+ Tambah Lagu</button><button class="btn g" onclick="pickDir()">Pindai Folder</button></div>`;
function sub(h){$('#sp').innerHTML=h;$('#sp').classList.add('on')}function csp(){csp0();if(rbP){rbP=0;openP()}else go(pg)}const csp0=()=>$('#sp').classList.remove('on');
const shd=t=>`<div class="hd"><button class="ib g" onclick="csp()">${ic('back')}</button><h3>${t}</h3><span style="width:38px"></span></div>`;
const nm=()=>cfg.name||'Pengguna';
const V={
home(){if(!trRes)trend(tg);const rec=hist.map(rs).filter(Boolean).slice(0,6);return`<div class="hd"><div class="logo">${logo}<span>LOOPIFY</span></div><div style="display:flex;gap:8px;align-items:center"><button class="ib g" onclick="tgTheme()">${document.documentElement.dataset.t=='dark'?'☀':'🌙'}</button><div class="av" onclick="go('profile')">${esc(nm()[0])}</div></div></div>
<div class="hero"><h1>Good Vibes<br>Only</h1><small>Putar sekarang dan nikmati momennya.</small><button class="pbtn" onclick="playAll()">${ic('play',24,1)}</button></div>${rsmCard()}<div style="display:flex;gap:8px;margin-top:12px"><button class="btn g" onclick="drOpen()">🚗 Berkendara</button></div><div class="sec"><h3>Rekomendasi Suasana</h3><small></small></div><div class="chips">${RC.map(x=>`<span class="chip rcc ${recSel==x[0]?'a':''}" data-k="${x[0]}" onclick="recGo('${x[0]}')">${x[1]}</span>`).join('')}</div><div id="rec">${recHtml()}</div>
<div class="sec"><h3>Trending</h3><a onclick="go('explore')">Lihat Semua</a></div><div class="hs" id="trh">${trCards()}</div>
${songs.length?`<div class="sec"><h3>Baru Ditambahkan</h3><a onclick="go('library')">Lihat Semua</a></div><div class="hs">${(lists.nw=sg().slice(0,10)).map((t,i)=>`<div class="cd" onclick="P('nw',${i})"><img src="${esc(cov(t))}"><b>${esc(t.title)}</b><small>${esc(t.artist)}</small></div>`).join('')}</div>`
:`<div class="pcard em" style="margin-top:18px">${ic('music',34)}<br><b style="color:var(--tx);font-size:14px">Belum ada lagu</b><br>Izinkan akses ke file musik di perangkatmu. Lagu yang kamu pilih tersimpan dan muncul otomatis di daftar setiap aplikasi dibuka.<div style="margin-top:14px">${addBtns}</div></div>`}
${rec.length?`<div class="sec"><h3>Terakhir Diputar</h3></div>${rows('rc',rec)}`:''}${vids.length?`<div class="sec"><h3>Video Tersimpan</h3><a onclick="lt='vd';go('library')">Lihat Semua</a></div><div class="hs">${(lists.hv=vids.slice(0,10)).map((t,i)=>`<div class="cd" onclick="P('hv',${i})"><img src="${esc(cov(t))}"><b>${esc(t.title)}</b><small>${esc(t.artist)}</small></div>`).join('')}</div>`:''}`},
explore(){const src='Lagu penuh';if(!trRes)trend(tg);return`<div class="srch">${ic('search',18)}<input id="qi" placeholder="Cari musik, artis, atau album…" value="${esc(lq)}" oninput="onS(this.value)"><button class="ib" onclick="vSr()" aria-label="Cari dengan suara">${ic('mic',20)}</button></div>
<div class="sec"><small>Hasil pencarian online menampilkan audio saja. Untuk menonton, gunakan tombol Video pada pemutar lagu.</small></div>
<div id="res">${lres?rows('sr',lres):''}</div>
<div class="sec"><h3>Trending Minggu Ini</h3></div><div class="chips" id="tgc">${tgChips()}</div><div id="tr">${trBody()}</div>
<div class="sec"><h3>Genre Populer</h3></div><div class="gg">${gen.map(g=>`<div class="gt" style="background:linear-gradient(160deg,hsla(${g[1]},80%,58%,.9),hsla(${g[1]+30},70%,25%,.9))" onclick="qs('${g[0]}')">${g[0]}</div>`).join('')}</div>
<div class="sec"><h3>Putar dari Link</h3></div><div style="display:flex;gap:8px"><input class="in" id="lk" placeholder="Link .mp3 atau link video"><button class="btn" style="width:90px" onclick="link()">Putar</button></div><small style="display:block;margin-top:10px">Sumber pencarian: ${src}. Ubah di Pengaturan.</small>`},
library(){const T=[['sg','Lagu'],['ar','Artis'],['pl','Playlist'],['fav','Favorit'],['vd','Video']];let b='';
if(lt=='sg')b=addBtns+lsBar()+`<div style="height:10px"></div>`+(songs.length?`<div id="sgl">${rows('sg',sgList(),1)}</div>`:'<div class="em">Belum ada lagu. Tambahkan file musik atau pindai satu folder sekaligus.</div>');
else if(lt=='pl')b=`<div style="display:flex;gap:8px"><button class="btn g" onclick="mkPl()">+ Buat Playlist</button><button class="btn g" onclick="$('#fpl').click()">Impor</button></div><div style="height:6px"></div>`+(pls.length?pls.map((p,i)=>{const f=p.tr.map(rs).filter(Boolean)[0];return`<div class="rw" onclick="openPl(${i})"><img src="${esc(cov(p.img?{img:p.img}:(f||{h:260+i*25})))}"><div><b>${esc(p.n)}</b><small>${p.tr.length} Lagu</small></div></div>`}).join(''):'<div class="em">Belum ada playlist.</div>')+smBlock();
else if(lt=='ar')b=arList();
else if(lt=='vd')b=`<button class="btn" onclick="openV()">+ Cari / Tambah Video</button><div style="height:10px"></div>`+(vids.length?rows('vd',vids,2):'<div class="em">Belum ada video. Tempel link video atau cari video.</div>');
else{const a=favs.map(rs).filter(Boolean);b=a.length?rows('fv',a):'<div class="em">Belum ada favorit. Ketuk ♥ di pemutar.</div>'}
return`<div class="hd"><h1>Library</h1><button class="ib g" onclick="goSet()">⚙</button></div><div class="chips">${T.map(x=>`<span class="chip ${lt==x[0]?'a':''}" onclick="lt='${x[0]}';go('library')">${x[1]}</span>`).join('')}</div>${b}`},
profile(){const a=favs.map(rs).filter(Boolean);
return`<div class="hd"><h1>Profil</h1><button class="ib g" onclick="goSet()">⚙</button></div>
<div class="pcard" style="display:flex;gap:14px;align-items:center"><div class="av" style="width:56px;height:56px;font-size:22px;flex:none" onclick="setName()">${esc(nm()[0])}</div><div style="flex:1;min-width:0"><b style="font-size:16px">${esc(nm())}</b><br><small>Gratis, tanpa iklan · ketuk huruf untuk ganti nama</small></div></div>
<div class="gg" style="margin:12px 0"><div class="pcard" style="text-align:center;margin:0"><h1>${songs.length}</h1><small>Lagu</small></div><div class="pcard" style="text-align:center;margin:0"><h1>${favs.length}</h1><small>Favorit</small></div><div class="pcard" style="text-align:center;margin:0"><h1>${pls.length}</h1><small>Playlist</small></div></div>
<div><div class="ft" onclick="goSet()"><span>⚙</span><div>Pengaturan</div></div><div class="ft" onclick="goEq()"><span>🎚</span><div>Equalizer</div></div><div class="ft" onclick="goStat()"><span>📊</span><div>Statistik Dengar</div></div><div class="ft" onclick="goBk()"><span>💾</span><div>Cadangan Data</div></div><div class="ft" onclick="impOpen()"><span>⇩</span><div>Impor dari Spotify / link playlist</div></div></div>
${a.length?`<div class="sec"><h3>Favorit</h3><a onclick="lt='fav';go('library')">Lihat Semua</a></div>${rows('pf',a.slice(0,5))}`:''}`}
};
/* ===== Bagian di bawah ini dibangun ulang karena app.js sebelumnya terpotong ===== */
/* ----- Status global yang dipakai bagian lain ----- */
stt.pl=stt.pl||{};stt.ar=stt.ar||{};
let lastCt=0,fq=0,ab={a:null,b:null},lyI=-1,ly2={},lyTry={},lyS={},lyNet={},slEnd=0,sltm=0,rate=cfg.rate||1,vbg=0,fv=1,rbP=0,sess=0,svN=0,msT=0,pre=null;
let trRes=null,trBusy=null,tg=cfg.tg||'',recBusy='',recC={};
let vids=ls.get('vids',[]),yp=null,vq=[],vi=-1,vcur=null,vef=0;
let lsq='',lso=ls.get('lso','new'),dip=null,wl=null;
const hp=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}};
const isPlO=()=>$('#pl').classList.contains('on');
const fmtT=s=>{s=Math.round(s||0);const h=Math.floor(s/3600),m=Math.round(s%3600/60);return h?h+' j '+(m%60)+' mnt':m+' mnt'};
/* respons API: array biasa atau {data|tracks|results}; stasiun radio (id berbentuk UUID) diberi tanda radio */
function arrOf(j){const a=Array.isArray(j)?j:j&&Array.isArray(j.data)?j.data:j&&Array.isArray(j.tracks)?j.tracks:j&&Array.isArray(j.results)?j.results:[];return a.map(x=>{if(x&&x.title)x={...x,title:ct(x.title)};return x&&/^r[0-9a-f]{8}-[0-9a-f]{4}-/.test(String(x.id))?{...x,radio:1}:x})}
function toast(m,img){return;const t=$('#toast');if(!t)return;t.innerHTML=`<img src="${esc(img||'icon-192.png')}" alt=""><div><b>Loopify</b><span>${esc(m)}</span></div><small>sekarang</small>`;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),6000)}
/* ----- Gambar ----- */
function shrink(f,m=320){return new Promise(res=>{try{const u=URL.createObjectURL(f),im=new Image();im.onload=()=>{try{const s=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.max(1,im.width*s|0);c.height=Math.max(1,im.height*s|0);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);res(c.toDataURL('image/jpeg',.82))}catch(e){res('')}};im.onerror=()=>{URL.revokeObjectURL(u);res('')};im.src=u}catch(e){res('')}})}
/* ----- Tag ID3 (MP3): judul, artis, cover ----- */
function id3txt(d){const e=d[0],b=d.subarray(1);let l='utf-8';if(e==0)l='iso-8859-1';else if(e==1)l=(b[0]==0xFE&&b[1]==0xFF)?'utf-16be':'utf-16le';else if(e==2)l='utf-16be';let s;try{s=new TextDecoder(l).decode(b)}catch(x){s=''}return s.replace(/\0[\s\S]*$/,'').replace(/^﻿/,'').trim()}
async function id3(f){const o={};try{const hd=new Uint8Array(await f.slice(0,10).arrayBuffer());if(hd[0]!=73||hd[1]!=68||hd[2]!=51)return o;const ver=hd[3];if(ver<3)return o;const ss=(b,p)=>((b[p]&127)<<21)|((b[p+1]&127)<<14)|((b[p+2]&127)<<7)|(b[p+3]&127);const sz=ss(hd,6);const buf=new Uint8Array(await f.slice(10,10+Math.min(sz,8e6)).arrayBuffer());const dv=new DataView(buf.buffer);let p=0;
if(hd[5]&0x40){p=ver==4?ss(buf,0):dv.getUint32(0)+4}
while(p+10<=buf.length){const id=String.fromCharCode(buf[p],buf[p+1],buf[p+2],buf[p+3]);if(!/^[A-Z0-9]{4}$/.test(id))break;const n=ver==4?ss(buf,p+4):dv.getUint32(p+4);if(n<=0||p+10+n>buf.length)break;const d=buf.subarray(p+10,p+10+n);
if(id=='TIT2')o.title=id3txt(d);else if(id=='TPE1')o.artist=id3txt(d);else if(id=='APIC'&&!o.img){const e=d[0];let i=1,mt='';while(i<d.length&&d[i]!=0)mt+=String.fromCharCode(d[i++]);i+=2;if(e==1||e==2){while(i+1<d.length&&!(d[i]==0&&d[i+1]==0))i+=2;i+=2}else{while(i<d.length&&d[i]!=0)i++;i++}if(i<d.length){mt=mt.indexOf('/')>0?mt:'image/jpeg';o.img=await shrink(new Blob([d.subarray(i)],{type:mt}))}}
p+=10+n}}catch(e){}return o}
/* ----- Suara, kecepatan, A-B, sleep timer ----- */
function nvA(){const c=window._cm;if(!c)return;const on=cfg.nv!==false;try{c.threshold.value=on?-20:0;c.ratio.value=on?6:1}catch(e){}}
function xf(){const a=act;if(!a||!cur||a===yAct){fv=1;return}const d=a.duration;let v=1;if(cfg.fade&&!cur.radio&&isFinite(d)&&d>8){const f=2.5,t=a.currentTime,r=d-t;v=Math.max(.05,Math.min(1,t/f+.1,r/f))}fv=v;
if(slEnd>0&&Date.now()>=slEnd)slFire();else if(slEnd==-1&&isFinite(d)&&d-a.currentTime<.6)slFire()}
function setVol(){if(act)act.volume=Math.max(0,Math.min(1,fv))}
function spd(){const R=[1,1.25,1.5,2,.75];rate=R[(R.indexOf(rate)+1)%R.length];A.defaultPlaybackRate=B.defaultPlaybackRate=rate;A.playbackRate=B.playbackRate=rate;cfg.rate=rate;ls.set('cfg',cfg);rp();toast('Kecepatan '+rate+'x')}
function abT(){if(!cur||cur.radio)return;if(ab.a==null){ab.a=act.currentTime;toast('Titik A ditandai, ketuk lagi untuk titik B')}else if(ab.b==null){const b=act.currentTime;if(b-ab.a<1){ab={a:null,b:null};toast('Jarak terlalu pendek');rp();return}ab.b=b;act.currentTime=ab.a;toast('Ulang A-B aktif')}else{ab={a:null,b:null};toast('Ulang A-B dimatikan')}rp()}
function abLoop(a){if(ab.b!=null&&a.currentTime>=ab.b)a.currentTime=ab.a}
function slFire(){clearTimeout(sltm);slEnd=0;A.pause();B.pause();try{yp&&yp.pauseVideo&&yp.pauseVideo()}catch(e){}toast('Sleep timer: pemutaran dihentikan');rp()}
function goSl(){rbP=isPlO();clp();slR()}
function slR(){const o=[15,30,45,60].map(m=>`<div class="ft" onclick="slSet(${m})"><span>⏱</span><div>${m} menit</div></div>`).join('');
sub(shd('Sleep Timer')+`<div class="em" style="padding:6px 0 12px">${slEnd>0?'Aktif: berhenti sekitar '+Math.max(1,Math.round((slEnd-Date.now())/60000))+' menit lagi':slEnd==-1?'Aktif: berhenti setelah lagu ini selesai':'Pilih kapan musik berhenti otomatis.'}</div>${o}<div class="ft" onclick="slSet(-1)"><span>🎵</span><div>Setelah lagu ini selesai</div></div>${slEnd?`<div class="ft" onclick="slSet(0)"><span>✕</span><div>Matikan timer</div></div>`:''}`)}
function slSet(m){clearTimeout(sltm);if(m>0){slEnd=Date.now()+m*60000;sltm=setTimeout(slFire,m*60000);toast('Berhenti dalam '+m+' menit')}else if(m<0){slEnd=-1;toast('Berhenti setelah lagu ini')}else{slEnd=0;toast('Sleep timer dimatikan')}csp()}
/* ----- Statistik, pramuat, lanjutkan ----- */
function stat(a){if(!cur||a!==act||a.paused){lastCt=a.currentTime||0;return}const d=a.currentTime-lastCt;lastCt=a.currentTime;if(!(d>0&&d<5))return;
stt.tot=(+stt.tot||0)+d;let e=stt.pl[cur.id];if(!e||typeof e!='object')e=stt.pl[cur.id]={s:+e||0,n:0};e.s=(+e.s||0)+d;e.t=cur.title;e.a=cur.artist;if(!cur._cn&&a.currentTime>20){cur._cn=1;e.n=(e.n||0)+1}
stt.ar[cur.artist]=(+stt.ar[cur.artist]||0)+d;
sess+=d;if(cfg.rem&&sess>=cfg.rem*60){sess=0;toast('Kamu sudah mendengarkan '+cfg.rem+' menit. Waktunya istirahat sebentar?')}
if(++svN%60==0)ls.set('stt',stt)}
function prel(a){if(!cur||a!==act||cur._pt||!isFinite(a.duration)||a.duration-a.currentTime>15||q.length<2)return;cur._pt=1;const n=q[(qi+1)%q.length];if(n&&n.url&&!n.loc&&!n.radio&&!n.yt){try{pre=new Audio();pre.preload='auto';pre.src=n.url}catch(e){}}}
function saveLast(){if(!cur||cur.radio||cur.yt)return;ls.set('last',{t:svt(cur),p:Math.floor(act.currentTime||0),ts:Date.now()})}
function rsmOk(){const l=ls.get('last',null);return l&&rs(l.t)}
function rsmCard(){if(cur)return'';const l=ls.get('last',null),t=l&&rs(l.t);if(!t)return'';return`<div class="pcard" style="display:flex;align-items:center;gap:12px;margin-top:12px;cursor:pointer" onclick="resume()"><img src="${esc(cov(t))}" alt="" style="width:46px;height:46px;border-radius:12px;object-fit:cover;flex:none"><div style="flex:1;min-width:0"><small>Lanjutkan</small><b style="display:block;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(t.title)}</b><small>${esc(t.artist)}${l.p>3?' · '+f2(l.p):''}</small></div><span class="ib" style="background:var(--g);color:#fff">${ic('play',18,1)}</span></div>`}
function resume(){const l=ls.get('last',null),t=l&&rs(l.t);if(!t)return;play([t],0);openP();if(l.p>3){const on=()=>{act.removeEventListener('loadedmetadata',on);try{act.currentTime=l.p}catch(e){}};act.addEventListener('loadedmetadata',on)}}
/* ----- Media Session, tema dari cover ----- */
function ms(){if(!('mediaSession' in navigator)||!cur)return;try{navigator.mediaSession.metadata=new MediaMetadata({title:cur.title,artist:cur.artist,album:'Loopify',artwork:[cur.img?{src:cur.img}:{src:'icon-512.png',sizes:'512x512',type:'image/png'}]});
const h=(n,f)=>{try{navigator.mediaSession.setActionHandler(n,f)}catch(e){}};h('play',()=>act.play());h('pause',()=>act.pause());h('previoustrack',()=>nxt(-1));h('nexttrack',()=>nxt(1));h('seekto',d=>{if(d.seekTime!=null)act.currentTime=d.seekTime});h('seekbackward',d=>{act.currentTime=Math.max(0,act.currentTime-(d.seekOffset||10))});h('seekforward',d=>{act.currentTime=act.currentTime+(d.seekOffset||10)})}catch(e){}}
function mst(s){try{navigator.mediaSession.playbackState=s}catch(e){}}
function msPos(a){const n=Date.now();if(n-msT<1000)return;msT=n;try{if(isFinite(a.duration)&&a.duration>0)navigator.mediaSession.setPositionState({duration:a.duration,position:Math.min(a.currentTime,a.duration),playbackRate:a.playbackRate||1})}catch(e){}}
function thm(t){const p=$('#pl');if(!p)return;if(!t.img){p.style.removeProperty('--cv');p.style.removeProperty('--o1');return}
p.style.setProperty('--cv','url("'+String(t.img).replace(/["\\\n]/g,'')+'")');
const im=new Image();im.crossOrigin='anonymous';im.onload=()=>{if(cur!==t)return;try{const c=document.createElement('canvas');c.width=c.height=8;const x=c.getContext('2d');x.drawImage(im,0,0,8,8);const d=x.getImageData(0,0,8,8).data;let r=0,g=0,b=0,n=0;for(let i=0;i<d.length;i+=4){r+=d[i];g+=d[i+1];b+=d[i+2];n++}p.style.setProperty('--o1',`rgb(${r/n|0},${g/n|0},${b/n|0})`)}catch(e){}};im.src=t.img}
/* ----- Mini player, tombol navigasi ----- */
function mpP(a){const i=$('#mp i');if(i&&cur&&a===act&&isFinite(a.duration)&&a.duration>0)i.style.transform='scaleX('+Math.min(1,a.currentTime/a.duration)+')'}
[A,B].forEach(a=>a.addEventListener('timeupdate',()=>mpP(a)));
function rn(){const app=$('#app');let m=$('#mp');if(!m){m=document.createElement('div');m.id='mp';m.onclick=e=>{if(!e.target.closest('button'))openP()};app.appendChild(m)}
const p=!!cur&&!act.paused;
if(!cur){m.classList.remove('on');app.classList.remove('hmp','pl')}
else{m.innerHTML=`<img src="${esc(cov(cur))}" alt=""><div><b>${esc(cur.title)}</b><small>${esc(cur.artist)}</small></div><button class="ib" onclick="toggle()">${ic(p?'pause':'play',20,1)}</button><button class="ib" onclick="nxt()">${ic('next',20,1)}</button><i></i>`;m.classList.add('on');app.classList.add('hmp');app.classList.toggle('pl',p)}
const pb=$('#npb');if(pb)pb.innerHTML=ic(p?'pause':'play',24,1);drR();mpP(act)}
const NV=[['home','Beranda','home'],['explore','Cari','search'],0,['library','Library','lib'],['profile','Profil','user']];
function navR(){const n=$('#nav');if(!n)return;if(!n.firstChild)n.innerHTML=NV.map(x=>x?`<button data-p="${x[0]}" onclick="go('${x[0]}')">${ic(x[2],22)}<span>${x[1]}</span></button>`:`<button class="pbtn" id="npb" onclick="navPlay()" aria-label="Putar">${ic('play',24,1)}</button>`).join('');n.querySelectorAll('button[data-p]').forEach(b=>b.classList.toggle('a',b.dataset.p==pg))}
function navPlay(){if(cur)toggle();else if(songs.length)playAll();else if(rsmOk())resume();else{go('explore');toast('Cari lagu untuk mulai memutar')}}
function go(p){const v=$('#v');if(!v)return;const keep=p===pg?v.scrollTop:0;pg=p;let h;try{h=(V[p]||V.home)()}catch(e){console.error(e);h='<div class="em">Halaman gagal dimuat.<br><small>'+esc(e&&e.message||e)+'</small></div>'}v.innerHTML=h;v.scrollTop=keep;navR()}
/* ----- Lirik (LRCLIB), layar penuh ----- */
const isLrc=s=>/\[\d+:\d+(?:[.:]\d+)?\]/.test(s||'');
function parseLrc(s){const o=[];String(s).split(/\r?\n/).forEach(l=>{const ts=[...l.matchAll(/\[(\d+):(\d+(?:[.:]\d+)?)\]/g)];if(!ts.length)return;const w=l.replace(/\[[^\]]*\]/g,'').trim();ts.forEach(m=>o.push({t:+m[1]*60+parseFloat(m[2].replace(':','.')),s:w}))});return o.sort((a,b)=>a.t-b.t)}
function alOf(t){const L=lyc[t.id];if(!L||!isLrc(L))return null;const c=ly2[t.id];if(c&&c.src===L)return c.a;const a=parseLrc(L);ly2[t.id]={src:L,a};return a}
async function fetchLy(t){if(lyTry[t.id])return;lyTry[t.id]=1;if(t.radio){lyS[t.id]='none';return}lyS[t.id]='load';
const cl=s=>String(s||'').replace(/\(.*?\)|\[.*?\]/g,' ').replace(/\s+/g,' ').trim(),yy=t.yt?(()=>{const z=String(t.title||'').replace(/\(.*?\)|\[.*?\]/g,' ').replace(/\b(official|lyric|lyrics|lirik|video|music|audio|mv|hd|hq|klip)\b/ig,' ').replace(/\s+/g,' ').trim(),m=z.split(/\s[-\u2013\u2014|]\s/);return m.length>1?{a:m[0].trim(),t:m.slice(1).join(' ').trim()}:{a:cl(t.artist),t:z}})():null,ar=yy?yy.a:(/^(Lagu Saya|Link kustom|Tidak diketahui|Radio|YouTube)$/i.test(t.artist)?'':cl(t.artist));let j=null;
try{if(ar){const p={artist_name:ar,track_name:yy?yy.t:cl(t.title)};if(cur&&cur.id==t.id&&isFinite(act.duration))p.duration=Math.round(act.duration);const r=await fetch('https://lrclib.net/api/get?'+new URLSearchParams(p));if(r.ok)j=await r.json();else if(r.status>=500||r.status==429)lyNet[t.id]=1}
if(!j||!(j.syncedLyrics||j.plainLyrics)){const r=await fetch('https://lrclib.net/api/search?q='+encodeURIComponent((ar+' '+(yy?yy.t:cl(t.title))).trim()));if(r.ok){const a=await r.json();j=lyPick(a,yy?yy.t:cl(t.title),ar,(cur&&cur.id==t.id&&isFinite(act.duration))?act.duration:0)}else if(r.status>=500||r.status==429)lyNet[t.id]=1}}catch(e){lyNet[t.id]=1}
const txt=j&&(j.syncedLyrics||j.plainLyrics);
if(txt){lyc[t.id]=txt;const k=Object.keys(lyc);if(k.length>150)k.slice(0,k.length-150).forEach(x=>delete lyc[x]);ls.set('ly',lyc);lyS[t.id]='ok'}else lyS[t.id]='none';
if(cur&&cur.id==t.id&&(pm||krOn()))rp()}
function lyHtml(t,L){const a=alOf(t);
if(a&&a.length)return`<div class="lyr" data-ly="1">${a.map((x,i)=>`<p data-i="${i}" onclick="lyGo(${i})">${esc(x.s||'♪')}</p>`).join('')}</div>`;
if(L&&L.trim()&&!isLrc(L))return`<div class="lyr">${L.split(/\r?\n/).map(l=>`<p>${l.trim()?esc(l):'&nbsp;'}</p>`).join('')}</div>`;
return`<div class="lyr"><p style="color:var(--mu);font-size:14px;line-height:1.7">${lyS[t.id]=='load'?'Mencari lirik…':lyNet[t.id]?'Lirik gagal dimuat. Periksa koneksi.':'Lirik belum tersedia.<br><u onclick="addLy()" style="cursor:pointer">Tempel lirik sendiri</u>'}</p></div>`}
function lyGo(i){const al=cur&&alOf(cur);if(al&&al[i])act.currentTime=al[i].t}
/* v4.72: pilih lirik lrclib yang benar (judul, artis, durasi mirip); dulu hasil pertama yang punya lirik langsung dipakai */
function lyNm(s){return String(s==null?'':s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim()}
function lySim(a,b){const x=lyNm(a).split(' ').filter(Boolean),y=lyNm(b).split(' ').filter(Boolean);if(!x.length||!y.length)return 0;const m=new Set(y),u=new Set([...x,...y]);let n=0;new Set(x).forEach(w=>{if(m.has(w))n++});return n/u.size}
function lyPick(list,ti,ar,d){let best=null,bs=0;(Array.isArray(list)?list:[]).forEach(x=>{if(!x||!(x.syncedLyrics||x.plainLyrics))return;const ts=lySim(ti,x.trackName||x.name||'');if(ts<.6)return;let s=ts*2+(ar?lySim(ar,x.artistName||''):.5);if(d&&x.duration){const df=Math.abs(x.duration-d);if(df>12)return;s+=df<=3?1:df<=8?.4:0}if(x.syncedLyrics)s+=.3;if(s>bs){bs=s;best=x}});return bs>=1.6?best:null}
function syncLy(a){if(!cur||a!==act)return;const al=alOf(cur);if(!al||!al.length)return;const ct=a.currentTime+.25;let i=-1;for(let k=0;k<al.length;k++){if(al[k].t<=ct)i=k;else break}if(i===lyI)return;lyI=i;
document.querySelectorAll('#pl .lyr p[data-i],#kr .lyr p[data-i]').forEach(p=>{const on=+p.dataset.i===i;p.classList.toggle('on',on);if(on){const c=p.parentElement;c.scrollTo({top:p.getBoundingClientRect().top-c.getBoundingClientRect().top+c.scrollTop-c.clientHeight/2+p.clientHeight/2,behavior:'smooth'})}})}
const krOn=()=>$('#kr').classList.contains('on');
function openKr(){if(!cur)return;krRender();$('#kr').classList.add('on')}
function krX(){$('#kr').classList.remove('on')}
function krRender(){const t=cur;if(!t)return;const p=!act.paused;$('#kr').innerHTML=`<div class="hd"><button class="ib g" onclick="krX()">${ic('back')}</button><div style="flex:1;min-width:0;text-align:center"><b style="display:block;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(t.title)}</b><small>${esc(t.artist)}</small></div><span style="width:38px"></span></div>${lyHtml(t,lyc[t.id])}<div class="ctl"><button onclick="nxt(-1)">${ic('prev',26,1)}</button><button class="m" onclick="toggle()">${ic(p?'pause':'play',30,1)}</button><button onclick="nxt()">${ic('next',26,1)}</button></div>`;lyI=-1}
/* ----- Resolusi rekomendasi, radio otomatis, simpan offline ----- */
async function resolveRec(t){const qq=(t.title+' '+(t.artist&&t.artist!='Tidak diketahui'?t.artist:'')).trim().slice(0,80);
try{const y=await ytSearch(qq),v=y&&y[0];if(v){Object.assign(t,{yt:1,vid:v.vid,img:t.img||v.img,rec:0,nf:0});return true}}catch(e){}
t.nf=1;return false}
function rrec(){const e=$('#rec');if(e)e.innerHTML=recHtml()}
async function autoRadio(force){const t=cur;if(!t||t.loc||t.radio||t.yt||(t.rec&&!t.url))return;if(!force&&cfg.ar===false)return;toast('Memutar lagu serupa…');
try{const a=(await ytSearch(/^(Tidak diketahui|Lagu Saya)$/i.test(t.artist)?t.title:t.artist)).filter(x=>x&&x.id!=t.id);for(let i=a.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[a[i],a[k]]=[a[k],a[i]]}if(!a.length||(!force&&cur!==t))return;playV(a.slice(0,15),0,1)}catch(e){}}
async function dlOff(t){const id='o'+t.id;if(songs.some(x=>x.id==id)){toast('Sudah tersimpan offline');return}toast('Menyimpan offline…');
try{const r=await fetch(t.url);if(!r.ok)throw 0;const b=await r.blob(),s={id,loc:1,blob:b,title:t.title,artist:t.artist,h:hh(t.title),added:Date.now(),off:1};if(t.img)s.img=t.img;await tx('readwrite',o=>o.put(s));songs.push(s);toast('Tersimpan offline di Library');if(pg=='library'||pg=='home')go(pg)}catch(e){toast('Gagal menyimpan offline')}}

/* ----- Tampilan pemutar ala YouTube Music (khusus lagu YouTube) ----- */
var ytTab=0,ytRelL=[],ytRelFor='';
const ytThumb=t=>{const i=vidOf(t);return i?'https://i.ytimg.com/vi/'+i+'/maxresdefault.jpg':(t.img||'')};
function ytSplit(t){const z=String(t.title||'').replace(/\(.*?\)|\[.*?\]/g,' ').replace(/\b(official|lyric|lyrics|lirik|video|music|audio|mv|hd|hq|klip)\b/ig,' ').replace(/\s+/g,' ').trim(),m=z.split(/\s[-\u2013\u2014|]\s/);return m.length>1?{a:m[0].trim(),t:m.slice(1).join(' ').trim()}:{a:String(t.artist||'').trim(),t:z}}
function ytTabSet(n){ytTab=n;pm=n==1?1:0;rp()}
async function ytRel(){const t=cur;if(!t||ytRelFor==t.id)return;ytRelFor=t.id;ytRelL=[];const a=/^YouTube$/i.test(t.artist)?ytSplit(t).a:t.artist;try{const r=await ytSearch((a||'')+' lagu');ytRelL=r.filter(x=>x.id!=t.id).slice(0,15)}catch(e){ytRelFor=''}if(cur===t&&ytTab==2)rp()}
async function ytMenu(){if(!cur)return;const k=await uiPick('Menu',[isF(cur)?'Hapus dari Favorit':'Tambah ke Favorit','Tambah ke playlist','Kecepatan '+rate+'x','Sleep timer','Bagikan','Simpan ke video']);if(k==null)return;if(k==0)fav();else if(k==1)addPl();else if(k==2){spd();if(act===yAct)yAct.playbackRate=rate;rp()}else if(k==3)goSl();else if(k==4)shareCard();else vSave()}
function rpY(t){const p=!act.paused,L=lyc[t.id],AL=ly2[t.id],pl=$('#pl'),sc=pl.scrollTop;lyI=-1;if(ytTab==1&&!L)fetchLy(t);if(ytTab==2&&ytRelFor!=t.id)ytRel();
const n=q.length,ord=[];for(let k=0;k<Math.min(n,40);k++)ord.push((qi+k)%n);
const qr=ord.map((ix,k)=>{const u=q[ix];return `<div class="yr${k?'':' on'}" onclick="play(q,${ix})"><div class="yi"><img src="${esc(u.yt?u.img:cov(u))}" loading="lazy">${k?'':'<i class="eqb"><s></s><s></s><s></s></i>'}</div><div class="yt"><b>${esc(u.title)}</b><small>${esc(u.artist)}</small></div></div>`}).join('');
const body=ytTab==1?`${lyHtml(t,L,AL)}`:ytTab==2?(ytRelFor==t.id&&ytRelL.length?rows('rl',ytRelL):'<div class="em">Memuat lagu serupa…</div>'):qr;
pl.innerHTML=`<div class="yh"><button class="yb" onclick="clp()" style="transform:rotate(-90deg)">${ic('back')}</button><div class="ysw"><b class="a">🎧</b><b onclick="vFromSong()">▶</b></div><button class="yb" onclick="ytMenu()">⋮</button></div>
<div class="yc"><img src="${esc(ytThumb(t))}" onerror="this.onerror=null;this.src='${esc(t.img||'')}'"><div class="yg"></div><div class="yn"><h2>${esc(t.title)}</h2><p onclick="artistPg(cur&&cur.artist)">${esc(t.artist)}</p></div></div>
<div class="yp"><input type="range" id="sk" min="0" max="1000" value="0" oninput="if(isFinite(act.duration))act.currentTime=this.value/1000*act.duration"><div class="tm"><span id="ct">0:00</span><span id="du">0:00</span></div>
<div class="ctl"><button style="opacity:${shuf?1:.55}" onclick="shuf=!shuf;rp()">${ic('shuffle')}</button><button onclick="nxt(-1)">${ic('prev',26,1)}</button><button class="m" onclick="toggle()">${ic(p?'pause':'play',30,1)}</button><button onclick="nxt()">${ic('next',26,1)}</button><button style="opacity:${rep?1:.55}" onclick="rep=(rep+1)%3;rp();toast(['Ulangi: mati','Ulangi semua','Ulangi satu lagu'][rep])">${ic('repeat')}</button></div></div>
<div class="yq"><div class="yqh"><h3>Antrean · ${n} lagu</h3><button class="yb" onclick="addPl()">${ic('plus')}</button></div><div class="ych"><span class="chip${ytTab==0?' a':''}" onclick="ytTabSet(0)">Berikutnya</span><span class="chip${ytTab==1?' a':''}" onclick="ytTabSet(1)">Lirik</span><span class="chip${ytTab==2?' a':''}" onclick="ytTabSet(2)">Serupa</span></div>${body}</div>`;
pl.scrollTop=sc;if(krOn())krRender();tick()}

/* ----- Video YouTube ----- */
const mkV=(id,title,artist)=>({id:'y'+id,yt:1,vid:id,title:String(title||'Video').slice(0,200),artist:String(artist||'YouTube').slice(0,100),img:'https://i.ytimg.com/vi/'+id+'/mqdefault.jpg',h:hh(title||id)});
const vidOf=t=>t.vid||(String(t.id).match(/[\w-]{11}$/)||[])[0];
function ytId(u){const m=String(u||'').trim().match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:[^#\s]*&)?v=|embed\/|shorts\/|live\/|v\/))([\w-]{11})/);return m?m[1]:''}
async function ytSearch(s,o,m){for(const u of ['/api/yt-music','/api/yt-search']){const r=await fetch(u+'?q='+encodeURIComponent(s)+(o?'&order='+o:'')+(m=='v'?'':'&songs='+(m==2?2:1)));if(r.status==404)continue;if(!r.ok){let c='';try{c=(await r.json()).code||''}catch(e){}throw Object.assign(new Error('yt'),{status:r.status,code:c})}return arrOf(await r.json()).map(x=>mkV(x.id,x.title,x.artist))}throw Object.assign(new Error('yt'),{status:404})}
const ytMsg=e=>e&&e.status==501?'Pencarian video belum diaktifkan di server (isi YOUTUBE_API_KEY di Vercel).':e&&e.status==429&&e.code=='rl'?'Terlalu banyak permintaan. Tunggu sebentar lalu coba lagi.':e&&e.status==429?'Kuota pencarian video hari ini habis. Tempel link video langsung.':e&&e.status==404?'Pencarian video belum tersedia di server.':e&&e.status?'Pencarian gagal ('+e.status+')'+(e.detail?': '+String(e.detail).slice(0,140):''):x73Err(0);
/* v4.75: pesan kegagalan yang membedakan internet, kuota, dan server */
function x73Err(st,code){if(typeof navigator!='undefined'&&navigator.onLine===false)return'Internet terputus. Sambungkan lalu coba lagi.';if(st==429&&code=='rl')return'Terlalu banyak permintaan. Tunggu sebentar lalu coba lagi.';if(st==429)return'Kuota YouTube hari ini habis. Coba lagi nanti.';if(st==501)return'Fitur ini belum diatur di server.';if(st>=500)return'Server sedang bermasalah. Coba lagi nanti.';if(st)return'Permintaan gagal ('+st+').';return'Server tidak bisa dihubungi. Periksa koneksi atau coba lagi nanti.'}
function x73Get(u){return fetch(u).then(async r=>{if(r.ok)return r.json();let c='';try{c=(await r.json()).code||''}catch(e){}return{err:x73Err(r.status,c)}}).catch(()=>({err:x73Err(0)}))}
function ytLoad(cb){if(window.YT&&YT.Player){cb();return}(window._yq=window._yq||[]).push(cb);if(window._yl)return;window._yl=1;window.onYouTubeIframeAPIReady=()=>{(window._yq||[]).splice(0).forEach(f=>f())};const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';s.onerror=()=>{window._yl=0;window._yq=[];toast('Pemutar video tidak bisa dimuat. Periksa internet.')};document.head.appendChild(s)}
var vS0=0;function vLoad(id){const st=vS0;vS0=0;ytLoad(()=>{try{if(yp&&yp.loadVideoById){yp.loadVideoById({videoId:id,startSeconds:st});return}yp=new YT.Player('player',{videoId:id,playerVars:{playsinline:1,rel:0,modestbranding:1,controls:0,fs:0,iv_load_policy:3,disablekb:1,autoplay:1,start:Math.floor(st)},events:{onReady:e=>{try{e.target.playVideo()}catch(x){}},onStateChange:vSt,onError:vEr}})}catch(e){toast('Pemutar video gagal dimuat')}})}
var yAct={
get paused(){return !vPlaying()},
get currentTime(){try{return yp.getCurrentTime()||0}catch(e){return 0}},
set currentTime(v){try{yp.seekTo(v,true)}catch(e){}},
get duration(){try{const d=yp.getDuration();return d>0?d:NaN}catch(e){return NaN}},
get volume(){return 1},set volume(v){},
get playbackRate(){try{return yp.getPlaybackRate()||1}catch(e){return 1}},
set playbackRate(v){try{yp.setPlaybackRate(Math.min(2,Math.max(.25,v)))}catch(e){}},
get ended(){try{return yp.getPlayerState()==0}catch(e){return false}},
play(){try{yp.playVideo()}catch(e){}return Promise.resolve()},
pause(){try{yp.pauseVideo()}catch(e){}}};
setInterval(()=>{if(act===yAct&&vPlaying())tick()},250);
function vPlaying(){try{return !!(yp&&yp.getPlayerState&&yp.getPlayerState()==1)}catch(e){return false}}
function vSt(e){if(e.data==1){vef=0;A.pause();B.pause();try{yp.setPlaybackRate(Math.min(2,Math.max(.25,rate)))}catch(x){}if(act===yAct){mst('playing');rp();rn()}}else if(e.data==2){if(act===yAct){mst('paused');rp();rn()}}else if(e.data==0){if(act===yAct){if(slEnd==-1){slFire();return}if(rep==2){yAct.currentTime=0;yAct.play()}else if(rep==1||qi<q.length-1)nxt();else{rp();rn();autoRadio()}return}if(vq.length>1){vNext(1);return}}mvUi()}
function vEr(){toast('Video ini tidak bisa diputar di sini');if(act===yAct){if(q.length>1&&++vef<q.length)setTimeout(()=>nxt(1),800);return}if(vq.length>1&&++vef<vq.length)setTimeout(()=>vNext(1),800)}
function stopV(){try{yp&&yp.pauseVideo&&yp.pauseVideo()}catch(e){}}
function mvUi(){const m=$('#mv');if(!m)return;m.classList.toggle('on',!!(vbg&&vcur&&act!==yAct));$('#mvt').textContent=vcur?vcur.title:'';const mi=$('#mvi'),ms=$('#mvs');if(mi&&vcur)mi.src=vcur.img||'';if(ms)ms.textContent=(vcur&&vcur.artist?vcur.artist+' \u00b7 ':'')+'Video';$('#mvp').innerHTML=ic(vPlaying()?'pause':'play',20,1)}
function vSv(){const b=$('#vsv');if(b)b.textContent=vcur&&vids.some(v=>v.id==vcur.id)?'★ Tersimpan':'☆ Simpan'}
function openV(){$('#vo').classList.add('on');vbg=0;mvUi();vSv()}
function playV(list,i,bg){const t=list[i];if(!t)return;vq=[...list];vi=i;vcur=t;A.pause();B.pause();$('#vtt').textContent=t.title;$('#vch').textContent=t.artist;if(bg){vbg=0;$('#vo').classList.remove('on');q=[...list];qi=i;cur=t;act=yAct;fq=0;ab={a:null,b:null};lastCt=0;cur._pt=0;cur._cn=0;cur._xf=0;try{hist=[svt(cur),...hist.filter(x=>x.id!=cur.id)].slice(0,12);ls.set('hist',hist)}catch(e){}try{ms();thm(cur)}catch(e){}rp();rn();mvUi();vSv()}else{if(act===yAct)act=A;vbg=0;openV()}vLoad(vidOf(t));setTimeout(mvUi,600)}
function vNext(d){if(act===yAct){nxt(d);return}if(!vq.length)return;vi=(vi+d+vq.length)%vq.length;const t=vq[vi];if(t&&!t.yt){stopV();vcur=null;vbg=0;mvUi();play(vq,vi);return}playV(vq,vi,vbg)}
function vSave(){if(!vcur)return;if(vids.some(v=>v.id==vcur.id)){vids=vids.filter(v=>v.id!=vcur.id);toast('Dihapus dari video tersimpan')}else{vids=[vcur,...vids].slice(0,200);toast('Video disimpan')}ls.set('vids',vids);vSv();if(pg=='library'&&lt=='vd')go('library')}
async function vGo(){const s=($('#vq').value||'').trim();if(!s)return;const y=ytId(s);if(y){vAdd(y);return}const r=$('#vr');r.innerHTML='<div class="em">Mencari video…</div>';try{const a=await ytSearch(s,'','v');r.innerHTML=a.length?rows('vr',a):'<div class="em">Tidak ada hasil.</div>';if(a.length)playV(a,0)}catch(e){r.innerHTML=`<div class="em">${esc(ytMsg(e))}</div>`}}
async function vAdd(id){let t=mkV(id,'Video','');toast('Memuat video…');try{const r=await fetch('https://www.youtube.com/oembed?format=json&url='+encodeURIComponent('https://www.youtube.com/watch?v='+id));if(r.ok){const j=await r.json();t=mkV(id,j.title,j.author_name)}}catch(e){}
const ex=vids.find(v=>v.id==t.id);if(ex)t=ex;else{vids=[t,...vids].slice(0,200);ls.set('vids',vids)}playV([t],0);if(pg=='library'&&lt=='vd')go('library')}
async function delV(id){if(!await uiConfirm('Video ini akan dihapus dari daftar.',{title:'Hapus video?',ok:'Hapus',danger:1}))return;vids=vids.filter(v=>v.id!=id);ls.set('vids',vids);go(pg)}
function vBg(){if(act===yAct){$('#vo').classList.remove('on');openP();return}if(!vcur){toast('Belum ada video yang diputar');return}vbg=1;$('#vo').classList.remove('on');mvUi();toast('Mode audio aktif')}
function vBack(){vbg=0;mvUi();$('#vo').classList.add('on')}
function vTog(){try{vPlaying()?yp.pauseVideo():yp.playVideo()}catch(e){}setTimeout(mvUi,300)}
function vOff(){try{yp&&yp.stopVideo&&yp.stopVideo()}catch(e){}vcur=null;vbg=0;$('#vtt').textContent='Pilih video';$('#vch').textContent='Cari video atau tempel link';mvUi();vSv()}
function vClose(){$('#vo').classList.remove('on');if(vcur&&vPlaying())vbg=1;mvUi()}
var vsh=0,pvBusy=0;
async function vFromSong(){if(cur&&cur.yt&&act===yAct){vsh=1;pm=0;rp();return}const t=cur;if(!t||pvBusy)return;pvBusy=1;const a=/^(Lagu Saya|Link kustom|Tidak diketahui|Radio)$/i.test(t.artist)?'':t.artist,qy=(t.title+' '+a).trim();toast('Mencari video\u2026');
try{const res=await ytSearch(qy);if(!res.length){toast('Video tidak ditemukan');return}if(cur!==t)return;let pos=0;try{if(!t.radio&&isFinite(act.currentTime))pos=act.currentTime}catch(e){}vS0=pos>2?pos:0;vsh=1;pm=0;playV(res,0,1)}catch(e){toast(ytMsg(e))}finally{pvBusy=0}}
function vSync(){const h=$('#vh');if(!h)return;const vo=$('#vo'),pl=$('#pl');let s=null,z=21;if(vo&&vo.classList.contains('on')){s=$('#vos');z=23}else if(pl&&pl.classList.contains('on')&&cur&&cur.yt&&vsh&&!pm){s=$('#pvs')}
if(!s){if(h.classList.contains('on')){h.classList.remove('on');h.style.cssText=''}return}
const r=s.getBoundingClientRect(),ar=$('#app').getBoundingClientRect();if(r.width<10||r.bottom<60||r.top>innerHeight){h.classList.remove('on');return}
h.classList.add('on');h.style.zIndex=z;h.style.left=(r.left-ar.left)+'px';h.style.top=(r.top-ar.top)+'px';h.style.width=r.width+'px';h.style.height=r.height+'px'}
(function vLoop(){try{vSync()}catch(e){}requestAnimationFrame(vLoop)})();
function ovc(){const o=['kr','dr','vo','pl','sp'].map(i=>$('#'+i)).find(e=>e&&e.classList.contains('on'));if(!o)return;if(o.id=='vo')vClose();else if(o.id=='pl')clp();else if(o.id=='sp')csp();else if(o.id=='kr')krX();else drClose()}
function qs(s){if(pg!='explore')go('explore');lq=s;const i=$('#qi');if(i)i.value=s;doSearch(s)}
function vSr(){const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R){toast('Pencarian suara tidak didukung browser ini');return}try{const r=new R();r.lang='id-ID';r.interimResults=false;r.onresult=e=>qs(e.results[0][0].transcript);r.onerror=()=>toast('Suara tidak terbaca');r.start();toast('Silakan bicara…')}catch(e){toast('Pencarian suara gagal dimulai')}}
/* ----- Trending dan rekomendasi ----- */
const TG=[['','Semua'],['Pop','Pop'],['Rock','Rock'],['Electronic','Elektronik'],['Hip-Hop/Rap','Hip-Hop'],['Jazz','Jazz'],['Lo-Fi','Lo-Fi'],['Acoustic','Akustik']];
const tgChips=()=>TG.map(x=>`<span class="chip ${tg==x[0]?'a':''}" onclick="tgSet('${x[0]}')">${x[1]}</span>`).join('');
function trBody(){return trRes===null?skel6(4):trRes==='err'?'<div class="em">Tidak bisa memuat trending.<br><a style="color:var(--p2)" onclick="trRetry()">Coba lagi</a></div>':trRes.length?rows('tr',trRes):'<div class="em">Belum ada trending.</div>'}
function trCards(){if(trRes===null)return'<div class="em" style="flex:1">Memuat…</div>';if(trRes==='err')return'<div class="em" style="flex:1">Trending belum bisa dimuat.<br><a style="color:var(--p2)" onclick="trRetry()">Coba lagi</a></div>';return(lists.tc=trRes.slice(0,12)).map((t,i)=>`<div class="cd" onclick="P('tc',${i})"><img loading="lazy" src="${esc(cov(t))}"><b>${esc(t.title)}</b><small>${esc(t.artist)}</small></div>`).join('')}
function trR(){const a=$('#tr');if(a)a.innerHTML=trBody();const b=$('#trh');if(b)b.innerHTML=trCards();const c=$('#tgc');if(c)c.innerHTML=tgChips()}
async function trend(g){const k=g||'';if(trBusy===k)return;trBusy=k;let res;const ck='trc_'+(k||'all');try{res=(await ytSearch(k?k.replace('/',' ')+' lagu populer':'lagu populer indonesia')).slice(0,25);if(res.length)ls.set(ck,{t:Date.now(),a:res})}catch(e){const c=ls.get(ck,null);res=c&&Array.isArray(c.a)&&c.a.length?c.a:'err'}if(trBusy!==k)return;trBusy=null;trRes=res;trR()}
function tgSet(g){tg=g;cfg.tg=g;ls.set('cfg',cfg);trRes=null;trBusy=null;trR();trend(g)}
function trRetry(){trRes=null;trBusy=null;trR();trend(tg)}
const RC=[['mood:happy','😊 Senang'],['mood:sad','😢 Sendu'],['mood:energetic','⚡ Semangat'],['mood:relaxed','😌 Santai'],['mood:danceable','💃 Joget'],['activity:workout','🏋 Olahraga'],['activity:study','📚 Belajar'],['activity:focus','🎯 Fokus'],['activity:party','🎉 Pesta'],['activity:sleep','😴 Tidur'],['time:morning','🌅 Pagi'],['time:afternoon','☀ Siang'],['time:evening','🌇 Sore'],['time:night','🌙 Malam']];
let recSel=(()=>{const h=new Date().getHours();return 'time:'+(h<11?'morning':h<15?'afternoon':h<18?'evening':'night')})();
/* Rekomendasi suasana: cari lagu yang cocok dengan suasana/aktivitas/waktu lewat pencarian lagu (YouTube Music).
   Tiap kunci punya beberapa kata kunci; "Segarkan" memilih kata kunci lain supaya daftar berganti. SoundStat jadi cadangan. */
const RQ={'mood:happy':['lagu ceria bahagia indonesia','feel good happy pop songs','lagu semangat bahagia','happy upbeat pop hits'],
'mood:sad':['lagu sedih galau indonesia','sad heartbreak songs','lagu patah hati sendu','lagu galau terbaru'],
'mood:energetic':['lagu semangat energik','upbeat energetic rock pop','lagu penyemangat hari','high energy dance songs'],
'mood:relaxed':['lagu santai akustik indonesia','chill acoustic relax songs','lagu santai sore hari','lofi chill relax songs'],
'mood:danceable':['lagu joget dance remix','dance pop hits','lagu goyang dangdut koplo','edm dance hits'],
'activity:workout':['gym workout motivation songs','lagu olahraga semangat','running workout rock pop','hip hop workout songs'],
'activity:study':['lagu belajar tenang instrumental','lofi study songs','calm piano study music','instrumental belajar fokus'],
'activity:focus':['focus instrumental music','deep focus lofi songs','lagu konsentrasi kerja instrumental','ambient focus music'],
'activity:party':['lagu pesta dance party','party hits club songs','lagu dj pesta remix','indonesia party hits'],
'activity:sleep':['lagu pengantar tidur tenang','sleep calm songs','relaxing piano songs sleep','lagu tidur akustik'],
'time:morning':['lagu pagi semangat','good morning acoustic songs','morning chill pop songs','lagu pagi ceria'],
'time:afternoon':['lagu siang santai','afternoon chill pop songs','lagu santai siang hari','sunny pop songs'],
'time:evening':['lagu sore santai senja','sunset chill songs','lagu senja akustik','evening acoustic songs'],
'time:night':['lagu malam santai','late night chill songs','lagu malam tenang','night drive songs']};
async function recFetch(k,fresh){recBusy=k;let res;const Q=(RQ[k]||[]).slice();
if(Q.length){for(let a=Q.length-1;a>0;a--){const b=Math.floor(Math.random()*(a+1));[Q[a],Q[b]]=[Q[b],Q[a]]}
try{const part=await Promise.all(Q.slice(0,2).map(x=>ytSearch(x).catch(()=>[])));const seen=new Set(),m=[];
const mx=Math.max(...part.map(x=>x.length),0);for(let i=0;i<mx;i++)for(const l of part){const t=l[i];if(t&&!seen.has(t.id)){seen.add(t.id);m.push(t)}}
if(m.length)res=m.slice(0,30)}catch(e){}}
if(res){recC[k]=res;if(recBusy===k)recBusy='';if(recSel==k)rrec();return}
return recFetchSS(k,fresh)}
async function recFetchSS(k,fresh){recBusy=k;const [ty,va]=k.split(':');let res;try{const r=await fetch('/api/soundstat?type='+ty+'&value='+va+(fresh?'&r='+Date.now():''));if(r.status==501)res={err:'Rekomendasi belum diaktifkan di server (isi SOUNDSTAT_API_KEY di Vercel).'};else if(!r.ok)throw 0;else res=arrOf(await r.json()).map(x=>({...x,rec:1,h:hh(x.title)}))}catch(e){res={err:'Rekomendasi belum bisa dimuat. Coba lagi nanti.'}}
recC[k]=res;if(recBusy===k)recBusy='';if(recSel==k)rrec()}
function recHtml(){const c=recC[recSel];if(!c){if(recBusy!=recSel)recFetch(recSel);return'<div class="em">Mencari lagu yang pas…</div>'}
if(c.err)return`<div class="em">${esc(c.err)}<br><a style="color:var(--p2)" onclick="recGo('${recSel}',1)">Coba lagi</a></div>`;
if(!c.length)return'<div class="em">Belum ada rekomendasi.</div>';
return`<div style="display:flex;gap:8px;margin-bottom:8px"><button class="btn" onclick="recAll()">▶ Putar Semua</button><button class="btn g" onclick="recGo(recSel,1)">↻ Segarkan</button></div>${rows('rcm',c)}`}
function recGo(k,fresh){recSel=k;if(fresh)delete recC[k];document.querySelectorAll('.rcc').forEach(x=>x.classList.toggle('a',x.dataset.k==k));rrec()}
function recAll(){const c=recC[recSel];if(c&&c.length){play(c,0);openP()}}
/* ----- Library: cari, urut, edit, playlist otomatis ----- */
function sgList(){let a=sg();const k=lsq.trim().toLowerCase();if(k)a=a.filter(t=>(t.title+' '+t.artist).toLowerCase().includes(k));if(lso=='old')a.reverse();else if(lso=='az')a.sort((x,y)=>x.title.localeCompare(y.title));else if(lso=='ar')a.sort((x,y)=>x.artist.localeCompare(y.artist)||x.title.localeCompare(y.title));return a}
function lsBar(){if(songs.length<2)return'';return`<div class="srch" style="margin-top:12px">${ic('search',18)}<input placeholder="Cari di library…" value="${esc(lsq)}" oninput="lsF(this.value)"></div><div class="chips">${[['new','Terbaru'],['old','Terlama'],['az','A-Z'],['ar','Artis']].map(x=>`<span class="chip ${lso==x[0]?'a':''}" onclick="lsO('${x[0]}')">${x[1]}</span>`).join('')}</div>`}
function lsF(v){lsq=v;const e=$('#sgl');if(e){const a=sgList();e.innerHTML=a.length?rows('sg',a,1):'<div class="em">Tidak ada lagu yang cocok.</div>'}}
function lsO(o){lso=o;ls.set('lso',o);go('library')}
async function edS(id){const s=songs.find(x=>x.id==id);if(!s)return;const r=await uiForm('Ubah info lagu',[{label:'Judul lagu',value:s.title,max:200},{label:'Artis',value:s.artist,max:100}]);if(!r)return;const t=r[0],a=r[1];if(t.trim())s.title=t.trim().slice(0,200);if(a.trim())s.artist=a.trim().slice(0,100);s.h=hh(s.title);try{await tx('readwrite',o=>o.put(s))}catch(e){}if(cur&&cur.id==id){rp();rn();ms()}toast('Info lagu diperbarui');go(pg)}
function known(){const m=new Map();[...songs,...favs.map(rs),...hist.map(rs),...pls.flatMap(p=>p.tr.map(rs))].forEach(t=>{if(t&&t.id!=null&&!m.has(t.id))m.set(t.id,t)});return m}
const SMN={top:['🔥','Paling Sering Diputar'],new:['🆕','Baru Ditambahkan'],rec:['🕘','Terakhir Diputar']};
function smGet(k){if(k=='new')return sg().slice(0,50);if(k=='rec')return hist.map(rs).filter(Boolean);const m=known();return Object.entries(stt.pl||{}).map(([id,v])=>({t:m.get(id),s:v&&typeof v=='object'?+v.s||0:+v||0})).filter(x=>x.t&&x.s>10&&!x.t.yt).sort((a,b)=>b.s-a.s).slice(0,30).map(x=>x.t)}
function smBlock(){return`<div class="sec"><h3>Playlist Otomatis</h3></div>`+Object.keys(SMN).map(k=>`<div class="rw" onclick="smOpen('${k}')"><div class="mxi">${SMN[k][0]}</div><div><b>${SMN[k][1]}</b><small>${smGet(k).length} Lagu</small></div></div>`).join('')}
function smOpen(k){const a=smGet(k);sub(shd(SMN[k][1])+(a.length?`<button class="btn" onclick="play(lists.sm,0);openP()">▶ Putar</button><div style="height:8px"></div>${rows('sm',a)}`:'<div class="em">Belum ada lagu.</div>'))}
/* ----- Antrean ----- */
function qAdd(k,i){const t=lists[k]&&lists[k][i];if(!t)return;if(t.yt){toast('Video tidak bisa masuk antrean musik');return}if(!cur){play([t],0);openP();return}q.push(t);toast('Masuk antrean: '+t.title)}
function goQ(){rbP=isPlO();clp();qR()}
function qR(){const a=q.map((t,i)=>`<div class="rw" onclick="qGo(${i})" style="${i==qi?'background:var(--c)':''}"><img src="${esc(cov(t))}" alt=""><div><b>${esc(t.title)}</b><small>${esc(t.artist)}${i==qi?' · sedang diputar':''}</small></div>${i==qi?'':`<button class="ib" style="color:var(--mu)" title="Putar berikutnya" onclick="event.stopPropagation();qNext(${i})">⤒</button><button class="ib" style="color:var(--mu)" onclick="event.stopPropagation();qRm(${i})">${ic('x',18)}</button>`}</div>`).join('');
sub(shd('Antrean')+(q.length?`<div style="display:flex;gap:8px;margin-bottom:8px"><button class="btn g" onclick="qShuf()">Acak</button><button class="btn g" onclick="qClr()">Kosongkan</button></div>${a}`:'<div class="em">Antrean kosong.</div>')+(cur&&!cur.loc&&!cur.radio&&!cur.yt?`<button class="btn" style="margin-top:14px" onclick="csp0();rbP=0;autoRadio(1);openP()">📻 Radio dari lagu ini</button>`:''))}
function qGo(i){csp0();rbP=0;play(q,i);openP()}
function qRm(j){if(j==qi)return;q.splice(j,1);if(j<qi)qi--;qR()}
function qNext(j){if(j==qi)return;const [t]=q.splice(j,1);if(j<qi)qi--;q.splice(qi+1,0,t);qR();toast('Diputar berikutnya')}
function qShuf(){const h=q.slice(0,qi+1),r=q.slice(qi+1);for(let i=r.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[r[i],r[k]]=[r[k],r[i]]}q=[...h,...r];qR()}
function qClr(){if(!cur)return;q=[cur];qi=0;qR()}
/* ----- Playlist, cadangan ----- */
async function mkPl(){const n=((await uiPrompt('Beri nama untuk playlist barumu.','',{title:'Buat playlist',placeholder:'Contoh: Santai sore',ok:'Buat',max:60}))||'').trim().slice(0,60);if(!n)return;pls.push({n,tr:[]});ls.set('pls',pls);lt='pl';go('library');toast('Playlist dibuat')}
function plPlay(i){const p=pls[i];if(!p)return;const all=p.tr.map(rs).filter(Boolean).filter(t=>!(t.rec&&!t.url));if(!all.length){toast('Playlist kosong');return}if(all[0].yt){playV(all,0,1);openP()}else{play(all,0);openP()}}
function dl(name,obj){const b=new Blob([JSON.stringify(obj)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
function plExp(i){const p=pls[i];if(!p)return;dl('playlist-'+p.n.replace(/[^\w-]+/g,'_')+'.json',{app:'midnight-acoustic',type:'playlist',n:p.n,tr:p.tr,img:p.img||''});toast('Playlist diekspor')}
const okU=u=>/^https:\/\//i.test(u||'');
// v4.30: bersihkan data dari luar (file cadangan, sinkron akun) sebelum disimpan. Lagu dengan alamat non-https dibuang
// (mencegah javascript: lewat tombol unduh), cover hanya https atau data:image. Data lain dibiarkan apa adanya.
const okImg=u=>okU(u)||/^data:image\//i.test(u||'')?u:'';
const sid=v=>String(v==null?'':v).replace(/['"`\\<>&$\x00-\x1f]/g,'_').slice(0,120);
function scrubTr(t){if(t&&typeof t=='object'&&t.id!=null&&typeof t.id!='object'){const c=sid(t.id);if(c!==String(t.id))t=Object.assign({},t,{id:c})}if(!t||typeof t!='object')return t;if(t.loc||t.yt)return t;if(t.url&&!okU(t.url))return null;if(t.img&&!okImg(t.img))t=Object.assign({},t,{img:''});return t}
function scrubData(d){const o=Object.assign({},d),A=Array.isArray;
if(A(o.favs))o.favs=o.favs.map(scrubTr).filter(Boolean);
if(A(o.hist))o.hist=o.hist.map(scrubTr).filter(Boolean);
if(A(o.pls))o.pls=o.pls.filter(p=>p&&typeof p=='object').map(p=>Object.assign({},p,{n:String(p.n==null?'':p.n).slice(0,60),tr:A(p.tr)?p.tr.map(scrubTr).filter(Boolean):[]},p.img?{img:okImg(p.img)}:{}));
if(A(o.fol))o.fol=o.fol.filter(x=>x&&typeof x=='object').map(x=>x.img?Object.assign({},x,{img:okImg(x.img)}):x);
return o}
function scrubBk(k,v){try{const n=k.slice(3),o=scrubData({[n]:JSON.parse(v)});return JSON.stringify(o[n])}catch(e){return v}}
function cleanTr(x){if(!x||typeof x!='object'||x.id==null)return null;if(x.loc)return{id:sid(x.id),loc:1};if(x.yt){const v=vidOf(x);return v&&/^[\w-]{11}$/.test(v)?mkV(v,x.title,x.artist):null}if(!okU(x.url))return null;return{id:sid(x.id).slice(0,80),title:String(x.title||'Tanpa judul').slice(0,200),artist:String(x.artist||'Tidak diketahui').slice(0,100),img:okU(x.img)||/^data:image\//.test(x.img||'')?x.img:'',url:x.url,dl:x.dl,sn:x.sn,h:hh(x.title||''),...(x.radio?{radio:1}:{})}}
async function plImp(f){if(!f)return;try{const j=JSON.parse(await f.text());const n=String(j.n||j.name||'Playlist impor').slice(0,60),tr=(Array.isArray(j.tr)?j.tr:[]).map(cleanTr).filter(Boolean);if(!tr.length){toast('File playlist tidak berisi lagu yang valid');return}const p={n,tr};if(/^data:image\//.test(j.img||''))p.img=j.img;pls.push(p);ls.set('pls',pls);lt='pl';go('library');toast('Playlist diimpor: '+tr.length+' lagu')}catch(e){toast('File playlist tidak valid')}}
function plShare(i){const p=pls[i];if(!p)return;const a=p.tr.map(rs).filter(t=>t&&!t.loc&&(t.yt||okU(t.url)));if(!a.length){toast('Hanya lagu online atau video yang bisa dibagikan lewat tautan');return}
const raw=JSON.stringify({n:p.n,t:a.map(t=>[t.id,t.title,t.artist,t.url||'',okU(t.img)?t.img:'',t.yt?vidOf(t):'',t.radio?1:0])}),by=new TextEncoder().encode(raw);let s='';by.forEach(c=>s+=String.fromCharCode(c));const enc=btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
if(enc.length>7000){toast('Playlist terlalu besar untuk tautan. Pakai Ekspor.');return}
const url=location.origin+location.pathname+'?pl='+enc;if(navigator.share){navigator.share({title:p.n,text:'Dengarkan playlist "'+p.n+'" di Loopify',url}).catch(()=>{})}else if(navigator.clipboard){navigator.clipboard.writeText(url).then(()=>toast('Tautan disalin'),()=>toast('Gagal menyalin tautan'))}else uiPrompt('Salin tautan ini dan bagikan.',url,{title:'Tautan playlist',ok:'Tutup',readonly:1,max:8000})}
async function plLink(enc){try{const s=atob(enc.replace(/-/g,'+').replace(/_/g,'/')),by=Uint8Array.from(s,c=>c.charCodeAt(0)),j=JSON.parse(new TextDecoder().decode(by)),tr=(j.t||[]).slice(0,100).map(a=>cleanTr(a[5]?{id:a[0],yt:1,vid:a[5],title:a[1],artist:a[2]}:{id:a[0],title:a[1],artist:a[2],url:a[3],img:a[4],radio:a[6]})).filter(Boolean);if(!tr.length)return;const n=String(j.n||'Playlist').slice(0,60);if(await uiConfirm('"'+n+'" ('+tr.length+' lagu) akan ditambahkan ke Library.',{title:'Tambah playlist?',ok:'Tambahkan',icon:'🎶'})){pls.push({n,tr});ls.set('pls',pls);lt='pl';go('library');toast('Playlist ditambahkan')}}catch(e){toast('Tautan playlist tidak valid')}}
function goBk(){rbP=0;sub(shd('Cadangan Data')+`<p style="color:var(--mu);font-size:13px;line-height:1.6;margin:4px 0 14px">Ekspor menyimpan favorit, playlist, riwayat, lirik, pengaturan, dan statistik ke satu file. File lagu di perangkat tidak ikut karena ukurannya besar.</p><button class="btn" onclick="bkExp()">Ekspor Data</button><button class="btn g" style="margin-top:10px" onclick="$('#fbk').click()">Pulihkan dari File</button>`)}
function bkExp(){ls.set('stt',stt);const d={};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('ma_'))d[k]=localStorage.getItem(k)}}catch(e){}dl('loopify-backup-'+new Date().toISOString().slice(0,10)+'.json',{app:'midnight-acoustic',v:1,data:d});toast('Cadangan diekspor')}
async function bkImp(f){if(!f)return;try{const j=JSON.parse(await f.text());if(j.app!='midnight-acoustic'||!j.data)throw 0;if(!await uiConfirm('Data saat ini akan ditimpa dengan isi file cadangan.',{title:'Pulihkan data?',ok:'Pulihkan',danger:1,icon:'💾'}))return;window._noSave=1;Object.keys(j.data).forEach(k=>{if(k.startsWith('ma_')&&!/^ma_sync[TB]$/.test(k)&&typeof j.data[k]=='string')localStorage.setItem(k,scrubBk(k,j.data[k]))});location.reload()}catch(e){toast('File cadangan tidak valid')}}
/* ----- Equalizer ----- */
const EP={Flat:[[0,0,0,0,0,0],0,0],'Bass Boost':[[5,4,2,0,0,0],6,0],'Treble Boost':[[0,0,0,2,4,5],0,6],Vokal:[[-2,-1,2,4,2,-1],0,0],Rock:[[4,2,-1,-1,2,4],2,2],Pop:[[-1,2,4,2,-1,-2],0,0],Jazz:[[3,2,-2,2,3,4],0,1],Klasik:[[4,3,-1,-1,2,3],0,0],Elektronik:[[5,3,0,2,4,5],3,2],Akustik:[[3,3,2,0,2,3],0,0]};
const EB=['60','230','910','3.6k','8k','14k'],db=v=>(v>0?'+':'')+v;
let eqp=ls.get('eqp',{});
function goEq(){rbP=isPlO();clp();eqR()}
function eqR(){const us=Object.keys(eqp);
sub(shd('Equalizer')+`<div class="ft" style="cursor:default"><div>Equalizer aktif</div><i class="sw ${eq.on?'on':''}" onclick="eqTg()"></i></div>
<div class="chips">${Object.keys(EP).map(n=>`<span class="chip ${eq.pre==n?'a':''}" onclick="eqP('${n}')">${n}</span>`).join('')}${us.map((n,i)=>`<span class="chip ${eq.pre==n?'a':''}" onclick="eqPu(${i})">${esc(n)} <b onclick="event.stopPropagation();eqDel(${i})">×</b></span>`).join('')}</div>
<div class="eqs" style="height:214px">${EB.map((l,i)=>`<div><small id="ev${i}">${db(eq.v[i])}</small><input type="range" min="-12" max="12" step="1" value="${eq.v[i]}" oninput="eqB(${i},this.value)"><span>${l}</span></div>`).join('')}</div>
<div class="ft" style="cursor:default"><div>Bass</div><input type="range" min="-12" max="12" step="1" value="${eq.bass}" oninput="eqX('bass',this.value)" style="width:55%"></div>
<div class="ft" style="cursor:default"><div>Treble</div><input type="range" min="-12" max="12" step="1" value="${eq.treb}" oninput="eqX('treb',this.value)" style="width:55%"></div>
<button class="btn g" style="margin-top:14px" onclick="eqSave()">Simpan sebagai preset</button>
<p style="color:var(--mu);font-size:11px;line-height:1.6;margin-top:12px">Equalizer berlaku untuk lagu dari perangkat. Lagu online diputar langsung oleh browser sehingga tidak bisa diproses.</p>`)}
function eqSv(){ls.set('eq',eq);ap()}
function eqTg(){eq.on=!eq.on;eqSv();eqR()}
function eqSet(p){eq.v=[...p[0]];eq.bass=p[1];eq.treb=p[2]}
function eqP(n){eqSet(EP[n]);eq.pre=n;eqSv();eqR()}
function eqPu(i){const n=Object.keys(eqp)[i],p=eqp[n];if(!p)return;eqSet([p.v,p.bass,p.treb]);eq.pre=n;eqSv();eqR()}
async function eqDel(i){const n=Object.keys(eqp)[i];if(!n||!await uiConfirm('Preset "'+n+'" akan dihapus.',{title:'Hapus preset?',ok:'Hapus',danger:1}))return;delete eqp[n];ls.set('eqp',eqp);if(eq.pre==n)eq.pre='Kustom';eqR()}
function eqB(i,v){eq.v[i]=+v;eq.pre='Kustom';const e=$('#ev'+i);if(e)e.textContent=db(+v);eqSv();document.querySelectorAll('.chips .chip.a').forEach(c=>{if(c.closest('#sp'))c.classList.remove('a')})}
function eqX(k,v){eq[k]=+v;eq.pre='Kustom';eqSv()}
async function eqSave(){const n=((await uiPrompt('Simpan pengaturan equalizer saat ini.','',{title:'Simpan preset',placeholder:'Nama preset',max:24}))||'').trim().slice(0,24);if(!n)return;eqp[n]={v:[...eq.v],bass:eq.bass,treb:eq.treb};ls.set('eqp',eqp);eq.pre=n;eqSv();eqR();toast('Preset disimpan')}
/* ----- Statistik ----- */
function goStat(){rbP=0;const m=known(),tot=+stt.tot||0;
const pl=Object.entries(stt.pl||{}).map(([id,v])=>{const o=v&&typeof v=='object'?v:{s:+v||0},t=m.get(id);return{n:(t&&t.title)||o.t||id,a:(t&&t.artist)||o.a||'',s:+o.s||0,c:o.n||0}}).filter(x=>x.s>5).sort((a,b)=>b.s-a.s).slice(0,10);
const ar=Object.entries(stt.ar||{}).map(([n,s])=>({n,s:+s||0})).filter(x=>x.s>5).sort((a,b)=>b.s-a.s).slice(0,8);
const bar=(x,mx)=>`<div style="height:5px;border-radius:9px;background:var(--b);margin-top:5px"><div style="height:100%;width:${Math.max(4,x/mx*100)}%;border-radius:9px;background:var(--g)"></div></div>`;
sub(shd('Statistik Dengar')+`<div class="pcard" style="text-align:center"><small>Total waktu mendengar</small><h1 style="margin-top:4px">${fmtT(tot)}</h1></div>
<div class="sec"><h3>Lagu Teratas</h3></div>${pl.length?pl.map(x=>`<div style="padding:8px 4px"><div style="display:flex;justify-content:space-between;gap:10px;font-size:13px"><b style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(x.n)}</b><small>${fmtT(x.s)}</small></div><small>${esc(x.a)}${x.c?' · '+(+x.c||0)+'x diputar':''}</small>${bar(x.s,pl[0].s)}</div>`).join(''):'<div class="em">Belum ada data. Putar beberapa lagu dulu.</div>'}
<div class="sec"><h3>Artis Teratas</h3></div>${ar.length?ar.map(x=>`<div style="padding:8px 4px"><div style="display:flex;justify-content:space-between;gap:10px;font-size:13px"><b style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(x.n)}</b><small>${fmtT(x.s)}</small></div>${bar(x.s,ar[0].s)}</div>`).join(''):'<div class="em">Belum ada data.</div>'}`)}
/* ----- Pengaturan ----- */
function applyCfg(){const d=document.documentElement;d.classList.toggle('eco',!!cfg.eco);d.style.setProperty('--lf',cfg.lf||1);nvA();th()}
function goSet(){rbP=0;setR()}
function setR(){const on=k=>k=='ar'?cfg.ar!==false:k=='nv'?cfg.nv!==false:(k=='npn'||k=='lyn'||k=='dmx'||k=='rsm')?cfg[k]!==false:!!cfg[k];
const sw=(k,l,s)=>`<div class="ft" onclick="cfgTg('${k}')"><div>${l}${s?`<br><small>${s}</small>`:''}</div><i class="sw ${on(k)?'on':''}"></i></div>`;
const v1=v=>typeof v=='number'?v:"'"+v+"'";
const ch=(k,arr)=>`<div class="chips">${arr.map(x=>`<span class="chip ${(cfg[k]==null?arr[0][2]:cfg[k])==x[0]?'a':''}" onclick="cfgSet('${k}',${v1(x[0])})">${x[1]}</span>`).join('')}</div>`;
sub(shd('Pengaturan')+`<div class="ft" onclick="setName()"><span>👤</span><div>Nama<br><small>${esc(nm())}</small></div></div>
<div class="sec"><h3>Tema</h3></div>${ch('theme',[['auto','Otomatis'],['dark','Gelap'],['light','Terang'],['amoled','AMOLED'],['neutral','Netral']])}
<div class="sec"><h3>Jenis musik</h3></div>${ch('src',[['all','Musik'],['radio','Radio']])}
<div class="sec"><h3>Pemutar</h3></div>${sw('fade','Transisi halus','Fade in/out di awal dan akhir lagu')}${sw('nv','Normalisasi volume','Meratakan volume lagu dari perangkat')}${sw('npn','Banner "Sedang diputar"','Muncul di atas saat lagu baru dimulai')}${sw('lyn','Lirik di notifikasi','Baris lirik tampil di layar kunci dan bayangan notifikasi')}${window.LoopifyNative&&LoopifyNative.lk?sw('lkf','Lirik layar kunci penuh','Lirik besar di layar kunci saat musik diputar (khusus APK)'):''}${window.LoopifyNative&&LoopifyNative.ov?sw('ovl','Notifikasi lagu mengambang','Judul lagu muncul di atas aplikasi lain setiap lagu ganti atau diulang, lalu lirik berjalan (khusus APK)'):''}${window.LoopifyNative&&LoopifyNative.ovc&&cfg.ovl?`<div class="sec"><h3>Posisi lirik mengambang</h3></div>${ch('ovp',[[0,'Atas tengah',0],[1,'Atas kiri'],[2,'Atas kanan'],[3,'Bawah']])}<div class="sec"><h3>Ukuran lirik mengambang</h3></div>${ch('ovs',[[1,'Normal',1],[0,'Kecil'],[2,'Besar']])}<div class="sec"><h3>Transparansi lirik mengambang</h3></div>${ch('ovo',[[0,'Solid',0],[1,'80%'],[2,'60%']])}`:''}${sw('dmx','Daily Mix di beranda','Campuran lagu dari artis yang sering kamu dengar')}${sw('rsm','Lanjutkan dari perangkat lain','Tawarkan lagu terakhir yang diputar di akunmu')}${sw('ar','Putar otomatis serupa','Saat antrean lagu online habis')}
<div class="sec"><h3>Ukuran lirik</h3></div>${ch('lf',[[.85,'Kecil'],[1,'Normal'],[1.2,'Besar'],[1.4,'Sangat besar']])}
<div class="sec"><h3>Pengingat waktu dengar</h3></div>${ch('rem',[[0,'Mati'],[30,'30 mnt'],[60,'60 mnt'],[90,'90 mnt'],[120,'120 mnt']])}
<div class="sec"><h3>Lainnya</h3></div>${sw('eco','Mode hemat','Matikan animasi dan efek blur')}<div class="ft" onclick="goBk()"><span>💾</span><div>Cadangan Data</div></div><div class="ft" onclick="histClr()"><span>🗑</span><div>Hapus riwayat putar</div></div>`)}
function cfgTg(k){cfg[k]=!(k=='ar'?cfg.ar!==false:k=='nv'?cfg.nv!==false:(k=='npn'||k=='lyn'||k=='dmx'||k=='rsm')?cfg[k]!==false:!!cfg[k]);ls.set('cfg',cfg);applyCfg();setR();if(k=='dmx')try{go(pg)}catch(e){}}
function cfgSet(k,v){cfg[k]=v;ls.set('cfg',cfg);applyCfg();setR()}
async function setName(){const n=await uiPrompt('Nama ini tampil di beranda dan profil.',cfg.name||'',{title:'Nama kamu',placeholder:'Nama panggilan',max:30});if(n===null)return;cfg.name=n.trim().slice(0,30);ls.set('cfg',cfg);go(pg);if($('#sp').classList.contains('on'))setR()}
/* ----- Mode berkendara, kartu bagikan ----- */
function drR(){const d=$('#dr');if(!d||!d.classList.contains('on'))return;const p=cur&&!act.paused;
d.innerHTML=`<div class="hd"><button class="ib g" onclick="drClose()">${ic('back')}</button><h3>Berkendara</h3><span style="width:38px"></span></div>${cur?`<img class="drc" src="${esc(cov(cur))}" alt=""><h2 class="drt">${esc(cur.title)}</h2><p class="pa">${esc(cur.artist)}</p><div class="drb"><button onclick="nxt(-1)">${ic('prev',34,1)}</button><button class="dp" onclick="toggle()">${ic(p?'pause':'play',46,1)}</button><button onclick="nxt(1)">${ic('next',34,1)}</button></div>`:'<div class="em">Belum ada lagu yang diputar.</div>'}`}
function drOpen(){if(!cur){if(!songs.length&&!rsmOk()){toast('Putar lagu dulu untuk mode berkendara');return}if(songs.length){lists.sg=sg();play(lists.sg,0)}else resume()}
let d=$('#dr');if(!d){d=document.createElement('div');d.className='ov';d.id='dr';$('#app').appendChild(d)}d.classList.add('on');drR();try{navigator.wakeLock&&navigator.wakeLock.request('screen').then(w=>{wl=w}).catch(()=>{})}catch(e){}}
function drClose(){const d=$('#dr');if(d)d.classList.remove('on');try{wl&&wl.release();wl=null}catch(e){}}
async function shareCard(){if(!cur)return;const t=cur,url=location.origin+location.pathname,txt='Lagi dengerin '+t.title+' - '+t.artist;
const text=()=>navigator.share?navigator.share({title:t.title,text:txt,url}).catch(()=>{}):navigator.clipboard?navigator.clipboard.writeText(txt+' '+url).then(()=>toast('Teks disalin')):0;
try{const c=document.createElement('canvas');c.width=c.height=720;const x=c.getContext('2d'),h=t.h||hh(t.title),g=x.createLinearGradient(0,0,720,720);g.addColorStop(0,`hsl(${h},70%,38%)`);g.addColorStop(1,`hsl(${(h+50)%360},75%,14%)`);x.fillStyle=g;x.fillRect(0,0,720,720);x.fillStyle='#fff';x.font='700 26px Sora,system-ui,sans-serif';x.fillText('MIDNIGHT ACOUSTIC',56,84);
x.font='700 58px Sora,system-ui,sans-serif';const ws=t.title.split(' ');let ln='',y=330,n=0;for(const w of ws){const s=ln?ln+' '+w:w;if(x.measureText(s).width>608&&ln){x.fillText(ln,56,y);y+=70;ln=w;if(++n>=3)break}else ln=s}if(n<3)x.fillText(ln,56,y);
x.globalAlpha=.8;x.font='400 34px Sora,system-ui,sans-serif';x.fillText(t.artist.slice(0,36),56,y+70);
const b=await new Promise(r=>c.toBlob(r,'image/png'));if(!b)return text();const f=new File([b],'lagu.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:t.title,text:txt+' '+url}).catch(()=>{});return}text()}catch(e){text()}}
/* ----- Pasang aplikasi, pembaruan, pengantar ----- */
addEventListener('beforeinstallprompt',e=>{e.preventDefault();dip=e;if(!ls.get('insx',0))setTimeout(insShow,5000)});
addEventListener('appinstalled',()=>insX());
function insShow(){if(!dip)return;let e=$('#ins');if(!e){e=document.createElement('div');e.id='ins';e.innerHTML='<img src="icon-192.png" alt=""><div><b>Pasang aplikasi</b><small>Buka lebih cepat dari layar utama</small></div><button class="btn" onclick="insGo()">Pasang</button><button class="ib" onclick="insX()">✕</button>';$('#app').appendChild(e)}requestAnimationFrame(()=>e.classList.add('on'))}
function insGo(){if(!dip)return;dip.prompt();dip.userChoice.finally(()=>{dip=null;insX()})}
function insX(){ls.set('insx',1);const e=$('#ins');if(e)e.classList.remove('on')}
function updShow(reg){if($('.upd'))return;const u=document.createElement('div');u.className='upd';u.textContent='Versi baru tersedia. Ketuk untuk memuat ulang.';u.onclick=()=>{navigator.serviceWorker.addEventListener('controllerchange',()=>location.reload());const w=reg.waiting;if(w)w.postMessage('skip');else location.reload()};$('#app').appendChild(u)}
const OB=[['🎧','Loopify','Musik dan video gratis, tanpa iklan. Bisa dibuka offline.'],['📁','Bawa musikmu','Tambahkan lagu dari perangkat, atau cari lagu online dan radio.'],['✨','Siapa namamu?','Biar aplikasi terasa lebih personal.']];let obI=0;
function obR(){const e=$('#ob');if(!e)return;const s=OB[obI];e.innerHTML=`<div class="obc"><div class="obe">${s[0]}</div><h2>${s[1]}</h2><p>${s[2]}</p>${obI==2?'<input class="in" id="obn" placeholder="Nama kamu" maxlength="30" style="margin-bottom:18px;text-align:center">':''}<div class="obd">${OB.map((x,i)=>`<span class="${i==obI?'a':''}"></span>`).join('')}</div><button class="btn" onclick="obNext()">${obI==2?'Mulai':'Lanjut'}</button><a id="obs" onclick="obEnd()">Lewati</a></div>`}
function obNext(){if(obI<2){obI++;obR();return}const n=($('#obn')||{}).value;if(n&&n.trim()){cfg.name=n.trim().slice(0,30);ls.set('cfg',cfg)}obEnd()}
function obEnd(){ls.set('ob',1);const e=$('#ob');if(e){e.classList.add('x');setTimeout(()=>e.remove(),500)}go(pg)}
function obInit(){if(ls.get('ob',0))return;if(favs.length||pls.length||hist.length||songs.length||cfg.name){ls.set('ob',1);return}const e=document.createElement('div');e.id='ob';$('#app').appendChild(e);obR()}
/* ----- Gestur di pemutar ----- */
(function(){const p=$('#pl');let x0=0,y0=0,t0=0,ok=0;p.addEventListener('touchstart',e=>{const t=e.touches[0];x0=t.clientX;y0=t.clientY;t0=Date.now();ok=!e.target.closest('input,textarea,.lyr,button')},{passive:true});
p.addEventListener('touchend',e=>{if(!ok)return;const t=e.changedTouches[0],dx=t.clientX-x0,dy=t.clientY-y0;if(Date.now()-t0>700)return;if(Math.abs(dx)>80&&Math.abs(dy)<60){nxt(dx<0?1:-1);hp(10)}else if(dy>110&&Math.abs(dx)<60&&p.scrollTop<=0)clp()},{passive:true})})();
/* ----- Simpan data saat tab ditutup ----- */
addEventListener('pagehide',()=>{if(window._noSave)return;ls.set('stt',stt);saveLast()});
/* ----- Mulai ----- */
function boot(){th();applyCfg();A.defaultPlaybackRate=B.defaultPlaybackRate=rate;navR();
const u=new URLSearchParams(location.search),g=u.get('go');let p='home';if(g=='explore'||g=='library')p=g;go(p);
if(g=='resume'&&rsmOk())resume();
if(u.get('pl')){plLink(u.get('pl'));try{history.replaceState(null,'',location.pathname)}catch(e){}}
obInit();
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)){navigator.serviceWorker.register('sw.js').then(reg=>{if(reg.waiting&&navigator.serviceWorker.controller)updShow(reg);const chk=()=>{try{reg.update().catch(()=>{})}catch(e){}};setInterval(chk,30*60e3);document.addEventListener('visibilitychange',()=>{if(!document.hidden)chk()});reg.addEventListener('updatefound',()=>{const w=reg.installing;if(w)w.addEventListener('statechange',()=>{if(w.state=='installed'&&navigator.serviceWorker.controller)updShow(reg)})})}).catch(()=>{})}}
document.readyState=='loading'?document.addEventListener('DOMContentLoaded',boot):boot();

/* Loopify 5.0 core bridge: exposes safe player controls to additive UI modules. */
window.LoopifyCore={
  state:function(){return {track:cur?{id:cur.id,title:cur.title,artist:cur.artist,img:cur.img||'',duration:act&&isFinite(act.duration)?act.duration:0,time:act?act.currentTime||0:0}:null,queue:q.map(t=>({id:t.id,title:t.title,artist:t.artist,img:t.img||''})),index:qi,paused:!cur||!act||act.paused,playing:!!cur&&!act.paused}},
  toggle:function(){toggle()},next:function(){nxt(1)},previous:function(){nxt(-1)},seek:function(s){if(act&&isFinite(act.duration))act.currentTime=Math.max(0,Math.min(act.duration,+s||0))},
  playQueue:function(i){if(q[i])play(q,i)},
  reorderQueue:function(ids){const map=new Map(q.map(t=>[String(t.id),t]));const next=ids.map(id=>map.get(String(id))).filter(Boolean);if(next.length!==q.length)return false;const id=cur&&cur.id;q=next;qi=Math.max(0,q.findIndex(t=>t.id===id));return true},
  removeQueue:function(i){if(i<0||i>=q.length)return false;const was=q[i].id=== (cur&&cur.id);q.splice(i,1);if(i<qi)qi--;else if(was&&q.length){qi=Math.min(i,q.length-1);play(q,qi)}else if(!q.length){qi=0}return true},
  lyrics:function(){if(!cur)return {text:'',lines:[]};if(!lyc[cur.id])fetchLy(cur);const a=alOf(cur);return {text:lyc[cur.id]||'',lines:a||[],loading:lyS[cur.id]==='load'}},
  openLyrics:function(){if(!cur)return;pm=1;rp();openP()},openFullLyrics:function(){if(!cur)return;openKr()},openQueue:function(){if(typeof goQ==='function')goQ()},retryLyrics:function(){if(cur){delete lyTry[cur.id];delete lyS[cur.id];fetchLy(cur)}},
  analyser:function(){return an||null},audio:function(){return act||null},current:function(){return cur||null},
  toast:function(s){toast(s)}
};
;

/* ==== searchcore.js ==== */
try{
/* Loopify - inti pencarian (v6.2). Fungsi murni tanpa DOM supaya bisa diuji di Node (test/search91.js).
   Dipakai extra48.js lewat window.SearchCore. Isi:
   - norm / lev / phon : normalisasi teks, jarak ketik, penyamaan ejaan lama dan fonetik (dj=j, oe=u, ph=f, huruf dobel)
   - score             : skor relevansi satu teks (tingkatan lama tetap, ditambah toleransi typo per kata dan fonetik)
   - scoreTA           : skor lagu = judul + artis digabung (kata kunci boleh terbagi: "tulus hati hati")
   - junk              : penalti untuk versi slowed/reverb/karaoke/cover/live/remix dan video album penuh
   - langGroup / durOk : filter bahasa (Indonesia, Jawa, luar) dan durasi
   - hiLine / lineHit  : cocokkan dan tebalkan kata kunci pada baris lirik
   - rankHistory / topFromStats : riwayat cerdas dan "sering kamu putar" */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.SearchCore = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function norm(s) {
    return String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  }

  function lev(a, b) {
    var m = a.length, n = b.length;
    if (!m) return n;
    if (!n) return m;
    var d = [], i, j, c;
    for (i = 0; i <= m; i++) d[i] = [i];
    for (j = 1; j <= n; j++) d[0][j] = j;
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) {
      c = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c);
      if (i > 1 && j > 1 && a.charAt(i - 1) === b.charAt(j - 2) && a.charAt(i - 2) === b.charAt(j - 1)) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
    return d[m][n];
  }

  /* ejaan lama / fonetik: kedua sisi (kata kunci dan target) diubah sama, jadi "djarum" cocok "jarum", "soerabaja" cocok "surabaya" */
  function phon(s) {
    return norm(s).replace(/dj/g, 'j').replace(/tj/g, 'c').replace(/nj/g, 'ny').replace(/sj/g, 'sy').replace(/oe/g, 'u')
      .replace(/ph/g, 'f').replace(/th/g, 't').replace(/kh/g, 'k').replace(/ck/g, 'k').replace(/q/g, 'k')
      .replace(/(\p{L})\1+/gu, '$1');
  }

  /* kemiripan dua kata: 1 persis, .9 awalan, .78 typo 1-2 huruf, .72 typo pada awalan; 0 bukan */
  function wordSim(a, b) {
    if (!a || !b) return 0;
    if (a === b) return 1;
    if (a.length >= 2 && b.indexOf(a) === 0) return .9;
    var la = a.length;
    if (la < 4) return 0;
    var lim = la <= 8 ? 1 : 2;
    if (lev(a, b) <= lim) return .78;
    if (lev(a, b.slice(0, la)) <= lim || lev(a, b.slice(0, la + 1)) <= lim) return .72;
    return 0;
  }

  /* skor dasar (teks sudah dinormalisasi): tingkatan lama dipertahankan agar urutan hasil tidak bergeser */
  function base(q, t) {
    if (!q || !t) return 0;
    if (t === q) return 100;
    if (t.indexOf(q) === 0) return 86;
    if ((' ' + t).indexOf(' ' + q) >= 0) return 72;
    if (t.indexOf(q) >= 0) return 58;
    var qw = q.split(' '), tw = t.split(' '), h = 0, i, j, sum = 0, all = true, best;
    for (i = 0; i < qw.length; i++) {
      best = 0;
      for (j = 0; j < tw.length; j++) {
        if (tw[j].indexOf(qw[i]) === 0) { h++; best = Math.max(best, 1); break; }
      }
      /* toleransi typo per kata (hanya bila tidak ada awalan yang cocok) */
      if (!best) for (j = 0; j < tw.length; j++) { best = Math.max(best, wordSim(qw[i], tw[j])); if (best >= .78) break; }
      sum += best;
      if (best < .72) all = false;
    }
    if (h === qw.length) return 52 + Math.min(10, qw.length * 2);
    var out = h ? 18 + 30 * h / qw.length : 0;
    if (all) out = Math.max(out, 38 + 14 * sum / qw.length);
    else if (sum) out = Math.max(out, 18 + 30 * sum / qw.length);
    if (q.length >= 3) {
      var d = lev(q, t.slice(0, Math.min(t.length, q.length + 1))), lim = Math.max(1, Math.floor(q.length / 4));
      if (d <= lim) out = Math.max(out, 44 - d * 6);
    }
    return out;
  }

  var MEMO = {}, MEMON = 0;
  function score(q, t) {
    var nq = norm(q), nt = norm(t);
    if (!nq || !nt) return 0;
    var key = nq + '\u0001' + nt;
    if (MEMO[key] !== undefined) return MEMO[key];
    var s = base(nq, nt);
    if (s < 86) {
      var pq = phon(nq), pt = phon(nt);
      if (pq !== nq || pt !== nt) s = Math.max(s, base(pq, pt) * .92);
    }
    if (MEMON > 4000) { MEMO = {}; MEMON = 0; }
    MEMO[key] = s; MEMON++;
    return s;
  }

  /* kata kunci terbagi antara judul dan artis: tiap kata dicari di keduanya */
  function cover(q, title, artist) {
    var qw = norm(q).split(' ').filter(Boolean), tw = norm(title).split(' ').filter(Boolean), aw = norm(artist).split(' ').filter(Boolean);
    if (!qw.length || (!tw.length && !aw.length)) return 0;
    var sum = 0, all = true, inT = false, inA = false, i, j, s, bt, ba, b;
    for (i = 0; i < qw.length; i++) {
      bt = 0; ba = 0;
      for (j = 0; j < tw.length; j++) bt = Math.max(bt, wordSim(qw[i], tw[j]));
      for (j = 0; j < aw.length; j++) ba = Math.max(ba, wordSim(qw[i], aw[j]) * .96);
      b = Math.max(bt, ba);
      if (b >= .72) { if (bt >= ba) inT = true; else inA = true; } else all = false;
      sum += b;
    }
    if (all) {
      s = 48 + 12 * sum / qw.length;
      if (qw.length > 1 && inT && inA) s += 6;
      return s;
    }
    return sum ? 18 + 30 * sum / qw.length : 0;
  }

  function scoreTA(q, title, artist) {
    artist = artist || '';
    return Math.max(score(q, title), score(q, artist + ' ' + title) * .97, score(q, title + ' ' + artist) * .97, score(q, artist) * .6, cover(q, title, artist));
  }

  /* ---------- sampah: slowed, reverb, karaoke, cover, live, remix, album penuh ---------- */
  var JUNK = [
    ['slowed', 12], ['reverb', 12], ['sped up', 12], ['speed up', 12], ['nightcore', 12], ['8d', 12], ['bass boosted', 12],
    ['karaoke', 12], ['instrumental', 12], ['mashup', 12], ['tiktok', 10],
    ['cover', 8], ['live', 8], ['remix', 8], ['dj', 8], ['lofi', 8], ['lo fi', 8]
  ];
  var ALBUMVID = ['full album', 'album penuh', 'nonstop', 'non stop', 'kompilasi', 'compilation', 'jukebox', 'playlist', 'best of'];
  function has(padded, w) { return padded.indexOf(' ' + w + ' ') >= 0; }
  function junk(q, title) {
    var T = ' ' + norm(title) + ' ', Q = ' ' + norm(q) + ' ', pen = 0, tags = [], album = false, i, w;
    for (i = 0; i < JUNK.length; i++) {
      w = JUNK[i][0];
      if (has(T, w) && !has(Q, w)) { pen = Math.max(pen, JUNK[i][1]); tags.push(w); }
    }
    for (i = 0; i < ALBUMVID.length; i++) {
      w = ALBUMVID[i];
      if (has(T, w)) { album = true; break; }
    }
    if (album && !has(Q, 'album') && !ALBUMVID.some(function (x) { return has(Q, x); })) pen = Math.max(pen, 10);
    else if (album) album = false;
    return { pen: pen, album: album, tags: tags };
  }

  /* ---------- bahasa dan durasi ---------- */
  /* 'id' (Indonesia, termasuk Sunda), 'jw' (Jawa), 'xx' (luar negeri), '' (tidak diketahui: lolos semua filter) */
  function langGroup(t, x74) {
    var l = '';
    try {
      if (x74) l = (x74.guess ? x74.guess(t) : x74.detect(String(t.title || '') + ' ' + String(t.artist || ''), true)) || '';
    } catch (e) { l = ''; }
    if (!l) return '';
    if (l === 'jw') return 'jw';
    if (l === 'id' || l === 'su') return 'id';
    return 'xx';
  }
  function durOk(t, maxSec) {
    if (!maxSec) return true;
    var d = +(t && t.d);
    return !(d > 0) || d <= maxSec;
  }

  /* ---------- lirik ---------- */
  function lineHit(line, q) {
    var nl = norm(line), nq = norm(q);
    if (!nl || !nq) return false;
    if (nl.indexOf(nq) >= 0) return true;
    var qw = nq.split(' ').filter(Boolean);
    if (qw.length < 3) return false;
    var lw = nl.split(' '), n = 0;
    qw.forEach(function (x) { if (lw.some(function (y) { return wordSim(x, y) >= .9 || (x.length >= 4 && wordSim(x, y) >= .78); })) n++; });
    return n / qw.length >= .8;
  }
  function hiLine(line, q, esc) {
    esc = esc || function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
    line = String(line == null ? '' : line);
    var qw = norm(q).split(' ').filter(Boolean);
    if (!qw.length) return esc(line);
    var re = /[\p{L}\p{N}]+/gu, m, toks = [], first = -1;
    while ((m = re.exec(line))) {
      var w = norm(m[0]), hit = !!w && qw.some(function (x) { return w === x || (x.length >= 3 && w.indexOf(x) === 0) || wordSim(x, w) >= .78; });
      toks.push({ s: m.index, e: m.index + m[0].length, hit: hit });
      if (hit && first < 0) first = m.index;
    }
    var from = 0, to = line.length, pre = '', post = '';
    if (line.length > 90 && first >= 0) {
      from = Math.max(0, first - 28);
      if (from > 0) { var sp = line.indexOf(' ', from); if (sp >= 0 && sp < first) from = sp + 1; pre = '…'; }
      to = Math.min(line.length, from + 90);
      if (to < line.length) { var sq = line.lastIndexOf(' ', to); if (sq > first) to = sq; post = '…'; }
    }
    var out = '', last = from;
    toks.forEach(function (t) {
      if (t.e <= from || t.s >= to) return;
      out += esc(line.slice(last, t.s));
      out += t.hit ? '<b>' + esc(line.slice(t.s, t.e)) + '</b>' : esc(line.slice(t.s, t.e));
      last = t.e;
    });
    out += esc(line.slice(last, to));
    return pre + out + post;
  }

  /* ---------- riwayat cerdas ---------- */
  /* list: urutan terbaru dulu; freq: {norm(kata): {n, t}}. Mengembalikan [{s, i}] dengan i = indeks asli di list */
  function rankHistory(list, freq) {
    freq = freq || {};
    var len = Math.max(1, (list || []).length);
    return (list || []).map(function (s, i) {
      var f = freq[norm(s)], n = f ? +f.n || 0 : 0;
      return { s: s, i: i, r: ((len - i) / len) * 3 + Math.min(n, 5) * .8 };
    }).sort(function (a, b) { return (b.r - a.r) || (a.i - b.i); });
  }
  function bumpFreq(freq, q, now) {
    freq = freq || {};
    var k = norm(q);
    if (!k) return freq;
    var e = freq[k] || { n: 0, t: 0 };
    e.n++; e.t = now == null ? Date.now() : now; freq[k] = e;
    var ks = Object.keys(freq);
    if (ks.length > 60) ks.sort(function (a, b) { return freq[a].t - freq[b].t; }).slice(0, ks.length - 60).forEach(function (x) { delete freq[x]; });
    return freq;
  }

  var NOSINGER = /(lyric|lirik|karaoke|^(youtube|lagu saya|tidak diketahui|various artists|radio|link kustom)$)/i;
  function firstSinger(s) { return String(s || '').split(/\s*(?:,|&|;|\bfeat\.?\s|\bft\.?\s)\s*/i)[0].replace(/\s*-\s*topic$/i, '').trim(); }
  /* stt = statistik dengar aplikasi: stt.ar {artis: detik}, stt.pl {kunci: {t, a, n}} */
  function topFromStats(stt, limit) {
    limit = limit || 4;
    var ar = [], sg = [], seen = {};
    var m = (stt && stt.ar) || {};
    Object.keys(m).forEach(function (k) {
      if (NOSINGER.test(k)) return;
      var sec = +m[k] || 0, n = firstSinger(k), kk = norm(n);
      if (sec >= 60 && n && !seen[kk]) { seen[kk] = 1; ar.push({ n: n, v: sec }); }
    });
    var pl = (stt && stt.pl) || {};
    Object.keys(pl).forEach(function (k) {
      var e = pl[k];
      if (e && e.t && +e.n >= 2) sg.push({ n: String(e.t), v: +e.n });
    });
    ar.sort(function (a, b) { return b.v - a.v; });
    sg.sort(function (a, b) { return b.v - a.v; });
    return { artists: ar.slice(0, limit), songs: sg.slice(0, limit) };
  }

  return {
    norm: norm, lev: lev, phon: phon, wordSim: wordSim, score: score, cover: cover, scoreTA: scoreTA,
    junk: junk, langGroup: langGroup, durOk: durOk, lineHit: lineHit, hiLine: hiLine,
    rankHistory: rankHistory, bumpFreq: bumpFreq, topFromStats: topFromStats
  };
});
}catch(e){console.error('[loopify] searchcore.js',e)}

/* ==== extra91.js ==== */
try{
/* Loopify v6.2 - pendukung pencarian (dimuat sebelum extra.js, setelah searchcore.js).
   1) Batalkan permintaan lama: saat kata kunci berganti, permintaan pencarian utama (/api/music, /api/yt-music,
      /api/yt-search, /api/jiosaavn?action=search) untuk kata kunci sebelumnya dibatalkan (AbortController), jadi hasil
      lambat tidak menimpa hasil baru dan kuota tidak terbuang. Hanya permintaan yang parameter q-nya SAMA PERSIS
      dengan kata kunci lama yang disentuh; pengambilan sumber lagu, lirik, dan prefetch tidak ikut dibatalkan.
      Matikan dengan localStorage.setItem('x91off','1') bila ada masalah.
   2) Cache lintas sesi: hasil online (sr, sv, artis) disimpan di IndexedDB 24 jam, maksimal 150 kata kunci.
      Hasil Library tidak disimpan (selalu dihitung ulang dari perangkat).
   3) Pencarian suara: tombol mikrofon di kolom cari (Web Speech API). Tombol hanya muncul bila peramban
      mendukung; WebView Android bawaan umumnya tidak mendukung, jadi di APK tombol tidak tampil. */
(function () {
  'use strict';
  var W = window;
  if (W.x91) return;

  function nq(s) {
    var C = W.SearchCore;
    return C ? C.norm(s) : String(s == null ? '' : s).trim().toLowerCase();
  }

  /* ---------- 1. batalkan permintaan lama ---------- */
  var OFF = false;
  try { OFF = W.localStorage.getItem('x91off') === '1'; } catch (e) {}
  var INF = [];
  var PATH = /^\/api\/(music|yt-music|yt-search|jiosaavn)$/;

  function parse(u) {
    try {
      if (typeof u !== 'string') return null;
      var a = new URL(u, W.location.href);
      if (a.origin !== W.location.origin || !PATH.test(a.pathname)) return null;
      if (a.pathname === '/api/jiosaavn' && a.searchParams.get('action') !== 'search') return null;
      if (a.searchParams.get('tracks') || a.searchParams.get('action') === 'plays') return null;
      var q = a.searchParams.get('q');
      return q ? { q: q } : null;
    } catch (e) { return null; }
  }

  var realFetch = typeof W.fetch === 'function' ? W.fetch : null;
  if (realFetch && typeof W.AbortController === 'function') {
    W.fetch = function (u, o) {
      var info = OFF ? null : parse(u);
      if (!info || (o && o.signal)) return realFetch.call(W, u, o);
      var ctl = new W.AbortController(), ent = { ctl: ctl, k: nq(info.q) };
      INF.push(ent);
      var o2 = {}, k;
      if (o) for (k in o) o2[k] = o[k];
      o2.signal = ctl.signal;
      var p = realFetch.call(W, u, o2);
      var fin = function () { var i = INF.indexOf(ent); if (i >= 0) INF.splice(i, 1); };
      p.then(fin, fin);
      return p;
    };
  }

  function abortQuery(q) {
    var k = nq(q), n = 0;
    if (!k) return 0;
    INF.slice().forEach(function (e) {
      if (e.k === k) { try { e.ctl.abort(); } catch (x) {} n++; }
    });
    return n;
  }

  /* ---------- 2. cache lintas sesi ---------- */
  var DBN = 'loopify91', STO = 'sc', MAXE = 150, TTL = 864e5, MAXB = 250000;
  var MEM = {}, db = null;

  function dbDel(k) { try { if (db) db.transaction(STO, 'readwrite').objectStore(STO).delete(k); } catch (e) {} }
  function prune() {
    var ks = Object.keys(MEM);
    if (ks.length <= MAXE) return;
    ks.sort(function (a, b) { return MEM[a].t - MEM[b].t; }).slice(0, ks.length - MAXE).forEach(function (k) { delete MEM[k]; dbDel(k); });
  }
  function load() {
    try {
      var rq = db.transaction(STO, 'readonly').objectStore(STO).getAll();
      rq.onsuccess = function () {
        var now = Date.now();
        (rq.result || []).forEach(function (e) {
          if (!e || !e.k || !e.v) return;
          if (now - e.v.t < TTL) { if (!MEM[e.k]) MEM[e.k] = e.v; } else dbDel(e.k);
        });
        prune();
      };
    } catch (e) {}
  }
  try {
    if (W.indexedDB) {
      var rq = W.indexedDB.open(DBN, 1);
      rq.onupgradeneeded = function () { try { rq.result.createObjectStore(STO, { keyPath: 'k' }); } catch (e) {} };
      rq.onsuccess = function () { db = rq.result; load(); };
      rq.onerror = function () {};
    }
  } catch (e) {}

  function cget(sig) {
    var v = MEM[sig];
    if (!v) return null;
    if (Date.now() - v.t >= TTL) { delete MEM[sig]; dbDel(sig); return null; }
    return v;
  }
  function cput(sig, v) {
    if (!sig || !v) return;
    var e = { t: v.t || Date.now(), sr: v.sr || [], sv: v.sv || [], A: v.A || [] };
    MEM[sig] = e;
    prune();
    try {
      if (db && JSON.stringify(e).length <= MAXB) db.transaction(STO, 'readwrite').objectStore(STO).put({ k: sig, v: e });
    } catch (x) {}
  }

  /* ---------- 3. pencarian suara ---------- */
  var SR = W.SpeechRecognition || W.webkitSpeechRecognition;
  var MIC = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
  var REC = null, noteT = 0;

  function note(m, ms) {
    var d = document.getElementById('x91note');
    if (!d) {
      d = document.createElement('div');
      d.id = 'x91note';
      d.setAttribute('role', 'status');
      (document.getElementById('app') || document.body).appendChild(d);
    }
    d.textContent = m;
    d.style.display = 'block';
    clearTimeout(noteT);
    noteT = setTimeout(function () { d.style.display = 'none'; }, ms || 3500);
  }
  var ERR = {
    'not-allowed': 'Izin mikrofon belum diberikan. Aktifkan lewat pengaturan browser.',
    'service-not-allowed': 'Izin mikrofon belum diberikan. Aktifkan lewat pengaturan browser.',
    'no-speech': 'Tidak terdengar suara. Coba lagi.',
    'audio-capture': 'Mikrofon tidak ditemukan.',
    'network': 'Pencarian suara butuh koneksi internet.',
    'language-not-supported': 'Bahasa Indonesia belum didukung di perangkat ini.'
  };

  function micBtn() { return document.querySelector('#v .srch .x91mic'); }
  function setOn(on) { var b = micBtn(); if (b) { b.classList.toggle('on', !!on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); } }

  function listen() {
    if (REC) { try { REC.stop(); } catch (e) {} return; }
    var inp = document.getElementById('qi'), fin = '', failed = false, r;
    try { r = new SR(); } catch (e) { note('Pencarian suara tidak tersedia di perangkat ini.'); return; }
    r.lang = 'id-ID';
    r.interimResults = true;
    r.continuous = false;
    r.maxAlternatives = 1;
    r.onstart = function () { setOn(true); note('Mendengarkan…', 4000); };
    r.onresult = function (e) {
      var t = '', f = false, i;
      for (i = e.resultIndex; i < e.results.length; i++) {
        t += e.results[i][0].transcript;
        if (e.results[i].isFinal) f = true;
      }
      if (inp) inp.value = t;
      if (f) fin = t;
    };
    r.onerror = function (e) {
      failed = true;
      if (e && e.error === 'aborted') return;
      note(ERR[e && e.error] || 'Pencarian suara gagal. Coba lagi.');
    };
    r.onend = function () {
      REC = null; setOn(false);
      var q = String(fin || '').trim();
      if (q && !failed && typeof W.qs === 'function') W.qs(q);
    };
    REC = r;
    try { r.start(); } catch (e) { REC = null; setOn(false); note('Pencarian suara tidak bisa dimulai.'); }
  }

  /* dipanggil extra48.js tiap kali halaman Cari digambar */
  function micSync() {
    if (!SR) return;
    var s = document.querySelector('#v .srch');
    if (!s || s.querySelector('.x91mic')) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'ib x91mic';
    b.setAttribute('aria-label', 'Cari dengan suara');
    b.setAttribute('aria-pressed', 'false');
    b.innerHTML = MIC;
    var x = s.querySelector('.x48x'), i = s.querySelector('#qi');
    s.insertBefore(b, (x || i || s.lastChild).nextSibling);
  }
  if (SR) {
    document.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('.x91mic') : null;
      if (!b) return;
      e.preventDefault(); e.stopPropagation();
      listen();
    }, true);
  }

  W.x91 = { abortQuery: abortQuery, cget: cget, cput: cput, micSync: micSync, note: note, supportsVoice: !!SR, _inflight: function () { return INF.length; } };
})();
}catch(e){console.error('[loopify] extra91.js',e)}

/* ==== extra.js ==== */
try{
/* ===== v3.1: sumber online campuran, pencarian gabungan + riwayat, halaman Artis, edit playlist, radio ===== */
(function(){
/* Migrasi sekali: pengguna lama yang masih di Audius dipindah ke "Semua" */
if(!ls.get('v31',0)){ls.set('v31',1);if(cfg.src=='audius'){cfg.src='all';ls.set('cfg',cfg)}}
smode='a';

const SRC=[['radio','Radio']];
const GENERIC=/^(Lagu Saya|Link kustom|YouTube|Tidak diketahui|Radio)$/i;
const uniq=a=>{const s=new Set();return a.filter(t=>t&&t.id!=null&&!s.has(t.id)&&s.add(t.id))};
const mineAll=()=>uniq([...songs,...favs.map(rs),...hist.map(rs),...pls.flatMap(p=>p.tr.map(rs))]).filter(t=>!t.yt);

/* ---------- Pencarian: sumber, kesalahan, gabungan, riwayat ---------- */
srch=async function(s){
  if(cfg.src!='radio')return[];
  const r=await fetch('/api/music?src='+cfg.src+'&q='+encodeURIComponent(s));
  if(r.status==501){toast('Sumber ini belum diaktifkan di server. Isi key-nya di Vercel');return[]}
  if(!r.ok)throw 0;
  return arrOf(await r.json()).map(x=>({...x,h:hh(x.title)}));
};

let agH='',sord='';
window.setOrd=k=>{sord=k;lres=null;agH='';go('explore');if(lq.trim()&&smode!='v')doSearch(lq)};
const shG=()=>ls.get('sh',[]);
window.SH=i=>shG()[i];
function shAdd(s){s=String(s||'').trim().slice(0,60);if(s.length<2)return;ls.set('sh',[s,...shG().filter(x=>x.toLowerCase()!=s.toLowerCase())].slice(0,10))}
window.shClr=()=>{ls.set('sh',[]);shR()};
function shHtml(){
  const k=(lq||'').trim().toLowerCase();
  const a=shG().map((x,i)=>[x,i]).filter(([x])=>!k||(x.toLowerCase().includes(k)&&x.toLowerCase()!=k)).slice(0,8);
  if(!a.length)return'';
  return`<div class="sec"><h3>${k?'Saran':'Riwayat Pencarian'}</h3>${k?'':'<a onclick="shClr()">Hapus</a>'}</div><div class="chips">${a.map(([x,i])=>`<span class="chip" onclick="qs(SH(${i}))">${esc(x)}</span>`).join('')}</div>`;
}
function shR(){const e=$('#sh');if(e)e.innerHTML=shHtml()}

const _ds=doSearch;
doSearch=async function(s){
  if(smode=='m'){
    await _ds(s);
    if(lq!==s||smode!='m')return;
    const r0=$('#res');
    if(r0&&r0.querySelector('.rw'))shAdd(s);
    shR();return;
  }
  if(smode!='a'){await _ds(s);if(lres&&lres.length)shAdd(s);shR();return}
  lq=s;const r=$('#res');if(!r)return;
  if(!s.trim()){lres=null;agH='';r.innerHTML='';shR();return}
  r.innerHTML=skel6(6);shR();
  const k=s.trim().toLowerCase();
  const loc=mineAll().filter(t=>(t.title+' '+t.artist).toLowerCase().includes(k)).slice(0,8);
  const op=srch(s);
  const [on,vd]=await Promise.allSettled([op,window.x73V?window.x73V(s,sord,op):ytSearch(s,sord,2)]);
  if(lq!==s||smode!='a')return;
  const o=on.status=='fulfilled'?on.value.slice(0,20):[],v=vd.status=='fulfilled'?vd.value.slice(0,o.length<8?40:10):[];
  lres=null;
  const sec=t=>`<div class="sec"><h3>${t}</h3></div>`;
  agH=(loc.length?sec('Di Library')+rows('sl',loc):'')+(o.length?rows('sr',o):'')+(v.length?rows('sv',v):'');
  if(!agH)agH=vd.status=='rejected'?'<div class="em">'+esc(ytMsg(vd.reason))+'</div>':on.status=='rejected'?'<div class="em">'+x73Err(on.reason&&on.reason.status)+'</div>':'<div class="em">Tidak ada hasil. Coba kata kunci lain.</div>';
  else shAdd(s);
  r.innerHTML=agH;shR();
};

window.setMode=m=>{smode=m;lres=null;agH='';go('explore');if(lq.trim())doSearch(lq)};
window.setSrc=k=>{cfg.src=cfg.src==k?'all':k;ls.set('cfg',cfg);lres=null;agH='';go('explore');if(lq.trim()&&smode!='v')doSearch(lq)};

/* ---------- Radio ---------- */
const RD=[['ID','','Indonesia'],['','','Dunia'],['','pop','Pop'],['','rock','Rock'],['','jazz','Jazz'],['','news','Berita']];
let rdSel=0,rdRes=null;
const rdBody=()=>rdRes=='load'?skel6(5):rdRes=='err'?'<div class="em">Daftar radio belum tersedia. Coba lagi nanti.</div>':Array.isArray(rdRes)?(rdRes.length?rows('rd',rdRes):'<div class="em">Tidak ada stasiun.</div>'):'';
function rdR(){const e=$('#rd');if(e)e.innerHTML=rdBody();document.querySelectorAll('.rdc').forEach(x=>x.classList.toggle('a',+x.dataset.i==rdSel))}
window.rdGo=async function(i){
  rdSel=i;rdRes='load';rdR();const c=RD[i];
  try{const r=await fetch('/api/music?src=radio&trending=1&cc='+c[0]+'&tag='+c[1]);if(!r.ok)throw 0;rdRes=arrOf(await r.json()).map(x=>({...x,h:hh(x.title)}))}catch(e){rdRes='err'}
  rdR();
};
const rdSec=()=>{if(!rdRes)rdGo(rdSel);return`<div class="sec"><h3>Stasiun Radio</h3><small>Siaran langsung</small></div><div class="chips">${RD.map((c,i)=>`<span class="chip rdc ${rdSel==i?'a':''}" data-i="${i}" onclick="rdGo(${i})">${c[2]}</span>`).join('')}</div><div id="rd">${rdBody()}</div>`};

/* ---------- Halaman Explore ---------- */
const _ex=V.explore;
V.explore=function(){
  let h=_ex.call(V);
  h=h.replace(/<small style="display:block;margin-top:10px">Sumber pencarian:[^<]*<\/small>/,'');
  /* Pilihan Semua/Musik saja disembunyikan: pencarian selalu mode Semua (musik + video YouTube diputar sebagai audio) */
  h=h.replace(/<div class="sec"><small>Hasil pencarian online[^<]*<\/small><\/div>/,'');
  h=h.replace(/<div class="chips"><span class="chip [^"]*" onclick="smode='m';go\('explore'\)">Musik<\/span><span class="chip [^"]*" onclick="smode='v';go\('explore'\)">Video<\/span><\/div>/,
    `<div class="chips">${[['a','Semua'],['v','Video']].map(x=>`<span class="chip ${smode==x[0]?'a':''}" onclick="setMode('${x[0]}')">${x[1]}</span>`).join('')}</div>`+
    (smode!='v'?`<div class="chips">${[['','Relevan'],['viewCount','Terpopuler'],['date','Terbaru']].map(x=>`<span class="chip ${sord==x[0]?'a':''}" onclick="setOrd('${x[0]}')">${x[1]}</span>`).join('')}</div>`:'')+(smode!='v'?`<div class="chips">${SRC.map(x=>`<span class="chip ${cfg.src==x[0]?'a':''}" onclick="setSrc('${x[0]}')">${x[1]}</span>`).join('')}</div>`:''));
  h=h.replace('<div id="res">',`<div id="sh">${shHtml()}</div>${cfg.src=='radio'&&smode!='v'?rdSec():''}<div id="res">${smode=='a'?agH:''}`);
  return h;
};

/* ---------- Halaman Artis ---------- */
let alist=[];
window.AN=i=>alist[i];
window.arList=function(){
  const m=new Map();
  uniq([...songs,...favs.map(rs).filter(Boolean)]).forEach(t=>{const n=String(t.artist||'').trim();if(!n||GENERIC.test(n))return;const k=n.toLowerCase();if(!m.has(k))m.set(k,{n,c:0,t});m.get(k).c++});
  const a=[...m.values()].sort((x,y)=>y.c-x.c||x.n.localeCompare(y.n));
  alist=a.map(x=>x.n);
  return a.length?a.map((x,i)=>`<div class="rw" onclick="artistPg(AN(${i}))"><img src="${esc(cov(x.t))}" style="border-radius:50%"><div><b>${esc(x.n)}</b><small>${+x.c||0} lagu</small></div></div>`).join(''):'<div class="em">Belum ada artis. Tambahkan lagu atau tandai favorit dulu.</div>';
};
window.artistPg=async function(n){
  n=String(n||'').trim();
  if(!n||GENERIC.test(n)){toast('Halaman artis tidak tersedia untuk ini');return}
  clp();
  const k=n.toLowerCase(),mine=mineAll().filter(t=>String(t.artist||'').trim().toLowerCase()==k);
  lists.am=mine;
  sub(`${shd(esc(n))}<div style="text-align:center;margin:4px 0 14px"><img src="${esc(cov(mine[0]||{h:hh(n)}))}" style="width:112px;height:112px;border-radius:50%;object-fit:cover;box-shadow:var(--sh)"><h2 style="margin-top:10px">${esc(n)}</h2><small>${mine.length?mine.length+' lagu di perangkat dan koleksimu':'Belum ada lagu di koleksimu'}</small></div>${mine.length?`<button class="btn" style="margin-bottom:8px" onclick="play(lists.am,0);openP()">▶ Putar Semua</button>${rows('am',mine)}`:''}<div class="sec"><h3>Lagu Online</h3></div><div id="ao"><div class="em">Memuat…</div></div>`);
  try{
    let a=await ytSearch(n);
    const m=a.filter(x=>String(x.artist||'').toLowerCase().includes(k));
    a=(m.length?m:a).slice(0,15);
    const e=$('#ao');if(!e)return;
    lists.ao=a;
    e.innerHTML=a.length?`<button class="btn g" style="margin-bottom:8px" onclick="play(lists.ao,0);openP()">▶ Putar Semua</button>${rows('ao',a)}`:'<div class="em">Tidak ada lagu online untuk artis ini.</div>';
  }catch(x){const e=$('#ao');if(e)e.innerHTML='<div class="em">'+esc(ytMsg(x))+'</div>'}
};

/* ---------- Edit playlist: nama, cover, urutan, hapus lagu ---------- */
let plEd=0;
const plSave=()=>ls.set('pls',pls);
window.openPl=function(i,keep){
  const p=pls[i];if(!p)return;if(!keep)plEd=0;
  const a=p.tr.map(rs);
  const hd=`${shd(esc(p.n))}<div style="display:flex;gap:8px;margin-bottom:8px"><button class="btn" onclick="plPlay(${i})">▶ Putar</button><button class="btn g" onclick="plExp(${i})">Ekspor</button><button class="btn g" onclick="plShare(${i})">Bagikan</button></div><div class="chips"><span class="chip" onclick="plRn(${i})">✎ Nama</span><span class="chip" onclick="plCv(${i})">🖼 Cover</span><span class="chip ${plEd?'a':''}" onclick="plEd=${plEd?0:1};openPl(${i},1)">↕ Atur Urutan</span><span class="chip" onclick="plSt(${i},'az')">A-Z</span><span class="chip" onclick="plSt(${i},'ar')">Artis</span><span class="chip" onclick="plSt(${i},'rv')">Balik</span></div>`;
  let b;
  if(!p.tr.length)b='<div class="em">Playlist kosong. Buka pemutar lalu ketuk + untuk menambah lagu.</div>';
  else if(plEd)b=p.tr.map((x,j)=>{const t=a[j];return`<div class="rw" style="cursor:default"><img src="${esc(cov(t||{h:200}))}"><div><b>${esc(t?t.title:'Lagu tidak ditemukan')}</b><small>${esc(t?t.artist:'')}</small></div><button class="ib" style="color:var(--mu)" onclick="plMv(${i},${j},-1)">▲</button><button class="ib" style="color:var(--mu)" onclick="plMv(${i},${j},1)">▼</button><button class="ib" style="color:var(--mu)" onclick="plRm(${i},${j})">${ic('x',18)}</button></div>`}).join('');
  else b=rows('pp',a.filter(Boolean));
  sub(hd+b+`<button class="btn g" style="margin-top:14px" onclick="plDel(${i})">Hapus Playlist</button>`);
};
window.plRn=async i=>{const p=pls[i];if(!p)return;const n=((await uiPrompt('Masukkan nama baru playlist.',p.n,{title:'Ubah nama playlist',max:60}))||'').trim().slice(0,60);if(n){p.n=n;plSave();openPl(i,1)}};
window.plMv=(i,j,d)=>{const t=pls[i].tr,k=j+d;if(k<0||k>=t.length)return;[t[j],t[k]]=[t[k],t[j]];plSave();openPl(i,1)};
window.plRm=(i,j)=>{pls[i].tr.splice(j,1);plSave();openPl(i,1)};
window.plSt=(i,m)=>{
  const p=pls[i];if(p.tr.length<2)return;
  const key=x=>{const t=rs(x);return t?(m=='ar'?t.artist+' '+t.title:t.title).toLowerCase():'\uffff'};
  if(m=='rv')p.tr.reverse();else p.tr.sort((x,y)=>key(x).localeCompare(key(y)));
  plSave();openPl(i,1);toast(m=='rv'?'Urutan dibalik':'Playlist diurutkan');
};
window.plCv=i=>{
  const f=document.createElement('input');f.type='file';f.accept='image/*';
  f.onchange=async()=>{const x=f.files[0];if(!x)return;const d=await shrink(x);if(!d){toast('Gagal membaca gambar');return}pls[i].img=d;plSave();toast('Cover playlist diganti');openPl(i,1)};
  f.click();
};
})();

/* ---------- Setelah memilih lagu dari hasil pencarian, antrean diisi lagu terkait (seperti YouTube) ---------- */
(function(){
  const norm=s=>String(s||'').toLowerCase().replace(/\(.*?\)|\[.*?\]/g,' ').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  const BAD=/(full album|nonstop|non stop|kumpulan|compilation|playlist|\b\d+\s*(jam|hours?|hrs?)\b)/i;
  const GEN=/^(YouTube|Tidak diketahui|Lagu Saya|Radio)$/i;
  const _P0=P;
  P=function(k,i){
    const t=lists[k]&&lists[k][i];
    if(!(k=='sv'||k=='sr'||k=='x48y'||k=='x48lw')||!t||!t.yt)return _P0(k,i);
    if(t.alb&&t.ss!=null){   // lagu hasil pecahan album penuh: antrean = lagu-lagu album itu, urut nomor, mulai dari yang diketuk
      const sib=lists[k].filter(x=>x&&x.yt&&x.alb===t.alb&&x.vid===t.vid).sort((a,b)=>(a.tn||0)-(b.tn||0));
      const at=sib.indexOf(t);
      if(sib.length>1&&at>=0){lists.alb1=sib;return _P0('alb1',at)}
    }
    lists.sv1=[t];          // putar lagu pilihan dulu, lagu terkait menyusul di antrean
    _P0('sv1',0);
    fill(t,k);
  };
  async function fill(t,k){
    try{
      const art=GEN.test(String(t.artist||'').trim())?'':String(t.artist||'').trim();
      const nt=norm(t.title),na=norm(art);
      /* buang lagu yang judulnya sama / turunan dari judul yang diketuk ("Noah", "Noah (Live)", dst.), karena itu bukan lagu terkait */
      const sameTitle=x=>{const n=norm(x.title);return !n||n===nt||(nt.length>=3&&(n.startsWith(nt+' ')||n.endsWith(' '+nt)))};
      const seen=new Set([nt]);
      const take=(arr,max)=>{const o=[];(arr||[]).forEach(x=>{if(o.length>=max||!x||!(x.yt||x.url)||x.id==t.id||BAD.test(x.title)||sameTitle(x))return;const n=norm(x.title);if(seen.has(n))return;seen.add(n);o.push(x)});return o};
      const kw=String(typeof lq=='string'?lq:'').trim();
      /* 1. suasana/kata kunci yang sama: lagu lain dari hasil pencarian itu (mis. "galau" -> lagu galau lainnya) */
      /* 0. YouTube Music: lagu terkait asli (tanpa kuota API); bila sudah cukup, pencarian YouTube biasa dilewati */
      let ym=[];
      try{const r=await fetch('/api/ytm?related='+encodeURIComponent(vidOf(t)));if(r.ok){const a=await r.json();if(Array.isArray(a))ym=take(a.map(x=>mkV(x.id,x.title,x.artist)),15)}}catch(e){}
      let kwl=ym.length>=10?[]:take(lists[k]||[],10);
      if(ym.length<10&&kwl.length<10&&kw&&norm(kw)!==na&&norm(kw)!==nt){try{kwl=kwl.concat(take(await ytSearch(kw),10-kwl.length))}catch(e){}}
      /* 2. lagu lain dari artis yang sama */
      let ar=[];
      if(art&&ym.length<10){for(const s of [art+' lagu',art]){let r=[];try{r=await ytSearch(s)}catch(e){}ar=ar.concat(take(r,8-ar.length));if(ar.length>=8)break}}
      else if(!kwl.length&&!ym.length){let r=[];try{r=await ytSearch(nt+' lagu')}catch(e){}ar=take(r,8)}
      if(na)ar=ar.filter(x=>norm(x.artist)===na).concat(ar.filter(x=>norm(x.artist)!==na));
      /* 3. masih kurang: lagu dari artis yang paling sering muncul di riwayat putar & favorit */
      let hs=[];
      if(ym.length+kwl.length+ar.length<12){
        const cnt={};
        [].concat(hist||[],(favs||[]).map(rs)).forEach(x=>{const a=x&&String(x.artist||'').trim();if(a&&!GEN.test(a)&&norm(a)!==na)cnt[a]=(cnt[a]||0)+1});
        for(const a of Object.keys(cnt).sort((x,y)=>cnt[y]-cnt[x]).slice(0,2)){let r=[];try{r=await ytSearch(a+' lagu')}catch(e){}hs=hs.concat(take(r,4))}
      }
      const live=t.yt?vcur:cur;
      if(live&&live.id!==t.id)return;      // lagu sudah diganti sebelum saran selesai dimuat
      let rel=[...ym,...kwl,...ar,...hs];
      if(window.x74&&window.x74.on()){try{rel=await window.x74.filter(t,rel)}catch(e){}if((t.yt?vcur:cur).id!==t.id)return}   /* v4.79: bahasa yang sama */
      rel=rel.slice(0,20);
      if(!rel.length){toast('Belum ada lagu terkait. Buka Antrean lalu ketuk ✨ Mirip lagu ini');return}
      q=[t,...rel];qi=0;vq=[t,...rel];vi=0;
      try{rp()}catch(e){}
    }catch(e){}
  }
})();

/* ---------- Saran pencarian saat mengetik (ala YouTube/Spotify): koleksi sendiri + saran online gratis ---------- */
(function(){
  var st=document.createElement('style');
  st.textContent='.srch{position:relative}#x24{position:absolute;left:0;right:0;top:calc(100% + 8px);z-index:60;max-height:46vh;overflow:auto;border-radius:18px;padding:6px;background:var(--ov,var(--bg));border:1px solid var(--b);box-shadow:0 16px 40px rgba(0,0,0,.45);-webkit-overflow-scrolling:touch}#x24 .x24s{display:flex;align-items:center;gap:12px;padding:9px 10px;border-radius:12px;font-size:14px;color:var(--tx);cursor:pointer;min-width:0}#x24 .x24s:active{background:var(--c)}#x24 .x24s img{width:38px;height:38px;border-radius:8px;object-fit:cover;flex:none}#x24 .x24s>div{min-width:0}#x24 .x24s b{display:block;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#x24 .x24s small{display:block;color:var(--mu);font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#x24 .x24s i{font-style:normal;width:38px;flex:none;text-align:center;font-size:16px;opacity:.7}#x24 .x24s span{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#v.x48 .srch{z-index:30}';
  document.head.appendChild(st);
  var cache={},ctl=null,tm=null,cq='',hq='';
  function box(){var s=document.querySelector('.srch');if(!s)return null;var b=s.querySelector('#x24');if(!b){b=document.createElement('div');b.id='x24';s.appendChild(b)}return b}
  function hide(){var b=document.getElementById('x24');if(b)b.remove()}
  window.x24H=function(){hq=cq;hide()};
  function loc(q){
    var k=q.toLowerCase(),seen={},out=[];
    [].concat(songs||[],hist.map(rs),favs.map(rs)).forEach(function(t){
      if(!t||!t.title||out.length>=3||seen[t.id])return;
      if((t.title+' '+(t.artist||'')).toLowerCase().indexOf(k)<0)return;
      seen[t.id]=1;out.push(t);
    });
    return out;
  }
  function paint(q,rem){
    var L=loc(q),R=(rem||[]).filter(function(s){return s.toLowerCase()!=q.toLowerCase()}).slice(0,8);
    if(hq===q)return;
    if(!L.length&&!R.length){hide();return}
    var b=box();if(!b)return;
    lists.x24=L;window.x24S=R;
    b.innerHTML=L.map(function(t,i){return'<div class="x24s" onclick="x24P('+i+')"><img src="'+esc(cov(t))+'" alt=""><div><b>'+esc(t.title)+'</b><small>'+esc(t.artist||'')+' · di koleksimu</small></div></div>'}).join('')+
      R.map(function(s,i){return'<div class="x24s" onclick="x24G('+i+')"><i>🔎</i><span>'+esc(s)+'</span></div>'}).join('');
  }
  window.x24G=function(i){var s=(window.x24S||[])[i];if(!s)return;clearTimeout(dt);hide();qs(s)};
  window.x24P=function(i){hide();P('x24',i)};
  function ask(q){
    if(cache[q]){paint(q,cache[q]);return}
    if(ctl)ctl.abort();
    ctl=new AbortController();
    fetch('/api/suggest?q='+encodeURIComponent(q),{signal:ctl.signal}).then(function(r){return r.ok?r.json():[]}).then(function(a){
      a=Array.isArray(a)?a:[];cache[q]=a;if(cq==q&&document.getElementById('qi'))paint(q,a);
    }).catch(function(){});
  }
  document.addEventListener('input',function(e){
    var t=e.target;if(!t||t.id!='qi')return;
    var q=t.value.trim();cq=q;hq='';clearTimeout(tm);
    if(!q){hide();return}
    paint(q,cache[q]);
    tm=setTimeout(function(){ask(q)},150);
  },true);
  document.addEventListener('keydown',function(e){
    var t=e.target;if(!t||t.id!='qi'||e.key!='Enter')return;
    clearTimeout(dt);hide();t.blur();var q=t.value.trim();if(q)qs(q);
  },true);
  document.addEventListener('scroll',function(e){
    var g=e.target;if(g&&g.id=='v')hide();
  },true);
  document.addEventListener('click',function(e){
    if(!document.getElementById('x24'))return;
    if(!(e.target&&e.target.closest&&e.target.closest('.srch')))hide();
  },true);
})();

/* ---------- Gambar sampul cadangan: kalau gambar gagal dimuat, tampilkan kotak gradasi dengan ikon not (bukan ikon gambar pecah) ---------- */
(function(){
  var FB='data:image/svg+xml,'+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#2a2f7a'/><stop offset='1' stop-color='#6d5dfc'/></linearGradient></defs><rect width='100' height='100' fill='url(#g)'/><path d='M40 70V32l26-6v36' fill='none' stroke='rgba(255,255,255,.75)' stroke-width='5' stroke-linecap='round' stroke-linejoin='round'/><circle cx='34' cy='70' r='7' fill='rgba(255,255,255,.75)'/><circle cx='60' cy='62' r='7' fill='rgba(255,255,255,.75)'/></svg>");
  document.addEventListener('error',function(e){
    var im=e.target;
    if(!im||im.tagName!=='IMG'||im.getAttribute('data-fb'))return;
    var s=im.getAttribute('src')||'';
    if(!s||s.indexOf('data:')===0)return;
    im.setAttribute('data-fb','1');im.src=FB;
  },true);
})();
}catch(e){console.error('[loopify] extra.js',e)}

/* ==== extra2.js ==== */
try{
/* ===== v3.2: pilih banyak lagu + impor playlist Spotify/YouTube ===== */
(function(){
/* ---------- Pilih banyak lagu ---------- */
const SEL={on:0,m:new Map(),k:new Map()};let PLOPEN=-1;
const app=$('#app');
const bar=document.createElement('div');bar.id='sb';app.appendChild(bar);
const sheet=document.createElement('div');sheet.id='ss';sheet.onclick=e=>{if(e.target==sheet)sheet.classList.remove('on')};app.appendChild(sheet);

const okP=t=>t&&!t.nf;
const pick=kind=>{
  const a=[...SEL.m.values()];
  const r=kind=='play'?a.filter(okP):kind=='queue'?a.filter(t=>okP(t)&&!t.yt):a.filter(t=>!t.yt);
  if(r.length<a.length)toast((a.length-r.length)+' item dilewati ('+(kind=='play'?'belum ada versi putar':'video tidak bisa masuk '+(kind=='queue'?'antrean':kind=='fav'?'Favorit':'playlist'))+')');
  return r;
};
function barR(){
  const n=SEL.m.size,d=n?'':'dis';
  bar.innerHTML=`<div class="sbt"><b>${n} dipilih</b><button onclick="selAll()">Semua</button><button onclick="selTog()">Batal</button></div><div class="sba">
<button class="${d}" onclick="selAct('play')"><span>▶</span>Putar</button>
<button class="${d}" onclick="selAct('queue')"><span>＋</span>Antrean</button>
<button class="${d}" onclick="selAct('fav')"><span>♥</span>Favorit</button>
<button class="${d}" onclick="selAct('pl')"><span>☰</span>Playlist</button>
${PLOPEN>=0?`<button class="${d}" onclick="selAct('out')"><span>➖</span>Keluarkan</button>`:`<button class="${d}" onclick="selAct('del')"><span>🗑</span>Hapus</button>`}</div>`;
}
function paint(){
  if(!SEL.on)return;
  document.querySelectorAll('.rw[onclick^="P("]').forEach(el=>{
    const m=el.getAttribute('onclick').match(/^P\('(\w+)',(\d+)\)/);if(!m)return;
    const t=lists[m[1]]&&lists[m[1]][+m[2]];el.classList.toggle('sel',!!(t&&SEL.m.has(t.id)));
  });
}
let pq=0;new MutationObserver(()=>{if(!SEL.on||pq)return;pq=requestAnimationFrame(()=>{pq=0;paint()})}).observe(app,{childList:true,subtree:true});

document.addEventListener('click',e=>{
  if(!SEL.on)return;
  const el=e.target.closest('.rw[onclick^="P("]');if(!el)return;
  e.preventDefault();e.stopPropagation();
  const m=el.getAttribute('onclick').match(/^P\('(\w+)',(\d+)\)/);if(!m)return;
  const t=lists[m[1]]&&lists[m[1]][+m[2]];if(!t)return;
  if(SEL.m.has(t.id))SEL.m.delete(t.id);else{SEL.m.set(t.id,t);SEL.k.set(t.id,m[1])}
  hp(8);paint();barR();
},true);

window.selTog=function(){
  SEL.on=SEL.on?0:1;SEL.m.clear();document.body.classList.toggle('selm',!!SEL.on);sheet.classList.remove('on');
  if(SEL.on){barR();paint();toast('Ketuk lagu untuk memilih')}
};
window.selAll=function(){
  const els=[...document.querySelectorAll('.rw[onclick^="P("]')];const ts=[];
  els.forEach(el=>{const m=el.getAttribute('onclick').match(/^P\('(\w+)',(\d+)\)/);const t=m&&lists[m[1]]&&lists[m[1]][+m[2]];if(t){ts.push(t);SEL.k.set(t.id,m[1])}});
  if(!ts.length)return;
  const all=ts.every(t=>SEL.m.has(t.id));
  ts.forEach(t=>all?SEL.m.delete(t.id):SEL.m.set(t.id,t));paint();barR();
};
async function selDel(){
  const a=[...SEL.m.values()];
  const loc=[],vs=[],fv=[],hs=[];
  a.forEach(t=>{
    const k=SEL.k.get(t.id)||'';
    if(k=='fv'||k=='pf'){if(isF(t))fv.push(t);return}
    if(k=='rc'){hs.push(t);return}
    if(t.loc&&songs.some(s=>s.id==t.id))loc.push(t);
    else if(t.yt&&vids.some(v=>v.id==t.id))vs.push(t);
  });
  const total=loc.length+vs.length+fv.length+hs.length;
  if(!total){toast('Lagu dari pencarian atau rekomendasi tidak bisa dihapus. Simpan ke Favorit/Playlist dulu.');return}
  const parts=[];
  if(loc.length)parts.push(loc.length+' lagu dihapus dari aplikasi (file asli tidak disentuh)');
  if(vs.length)parts.push(vs.length+' video dihapus dari daftar');
  if(fv.length)parts.push(fv.length+' lagu dikeluarkan dari Favorit');
  if(hs.length)parts.push(hs.length+' lagu dihapus dari riwayat');
  if(!await uiConfirm(parts.join('. ')+'.',{title:'Hapus '+total+' item?',ok:'Hapus',danger:1}))return;
  for(const t of loc){try{await tx('readwrite',o=>o.delete(t.id))}catch(e){}if(cur&&cur.id==t.id){A.pause();cur=null;clp()}}
  if(loc.length){const ids=new Set(loc.map(t=>t.id));songs=songs.filter(s=>!ids.has(s.id))}
  if(vs.length){const vi2=new Set(vs.map(t=>t.id));vids=vids.filter(v=>!vi2.has(v.id));ls.set('vids',vids)}
  if(fv.length){const fi=new Set(fv.map(t=>t.id));favs=favs.filter(f=>!fi.has(f.id));ls.set('favs',favs)}
  if(hs.length){const hi=new Set(hs.map(t=>t.id));hist=hist.filter(x=>!hi.has(x.id));ls.set('hist',hist)}
  toast(total+' item dihapus');SEL.m.clear();barR();
  if(PLOPEN>=0)openPl(PLOPEN,1);else go(pg);
}
window.selAct=function(k){
  if(!SEL.m.size)return;
  if(k=='play'){const a=pick('play');if(!a.length)return;const n=a.length;const l=a.slice();selTog();play(l,0);openP();toast(n+' lagu diputar');return}
  if(k=='queue'){const a=pick('queue');if(!a.length)return;if(!cur){const l=a.slice();selTog();play(l,0);openP();return}q.push(...a);toast(a.length+' lagu masuk antrean');selTog();return}
  if(k=='fav'){const a=pick('fav');if(!a.length)return;let n=0;a.forEach(t=>{if(!isF(t)){favs=[...favs,svt(t)];n++}});ls.set('favs',favs);toast(n?n+' lagu masuk Favorit':'Semuanya sudah di Favorit');selTog();return}
  if(k=='pl'){if(!pick('pl').length)return;selPl();return}
  if(k=='out'){
    const i=PLOPEN,p=pls[i];if(!p)return;const ids=new Set([...SEL.m.keys()]);
    const n=p.tr.length;p.tr=p.tr.filter(x=>!ids.has(x.id));ls.set('pls',pls);toast((n-p.tr.length)+' lagu dikeluarkan');SEL.m.clear();barR();openPl(i,1);return;
  }
  if(k=='del')selDel();
};
function selPl(){
  sheet.innerHTML=`<div class="ssi"><h3>Tambah ke playlist</h3>${pls.map((p,i)=>`<div class="rw" onclick="selPlGo(${i})"><img src="${esc(cov(p.img?{img:p.img}:(p.tr.map(rs).filter(Boolean)[0]||{h:260+i*25})))}"><div><b>${esc(p.n)}</b><small>${p.tr.length} lagu</small></div></div>`).join('')}<div class="rw" onclick="selPlGo(-1)"><div><b>＋ Playlist baru</b></div></div><button class="btn g" style="margin-top:10px" onclick="$('#ss').classList.remove('on')">Batal</button></div>`;
  sheet.classList.add('on');
}
window.selPlGo=async function(i){
  const a=pick('pl');if(!a.length)return;
  if(i<0){const n=((await uiPrompt('Beri nama untuk playlist barumu.','',{title:'Buat playlist',placeholder:'Contoh: Santai sore',ok:'Buat',max:60}))||'').trim().slice(0,60);if(!n)return;pls.push({n,tr:[]});i=pls.length-1}
  const p=pls[i],have=new Set(p.tr.map(x=>x.id));let n=0;
  a.forEach(t=>{if(!have.has(t.id)){p.tr.push(svt(t));have.add(t.id);n++}});
  ls.set('pls',pls);sheet.classList.remove('on');toast(n+' lagu masuk ke '+p.n);selTog();
};

/* tombol Pilih di Library, Explore, Playlist, Artis */
const _lib=V.library;
V.library=function(){return _lib.call(V).replace('<h1>Library</h1><button class="ib g" onclick="goSet()">⚙</button>','<h1>Library</h1><div style="display:flex;gap:8px"><button class="ib g" onclick="selTog()" style="'+(SEL.on?'color:var(--p2)':'')+'">☑</button><button class="ib g" onclick="goSet()">⚙</button></div>')
  .replace('onclick="$(\'#fpl\').click()">Impor</button></div>','onclick="$(\'#fpl\').click()">Impor</button></div><button class="btn g" style="margin-top:8px" onclick="impOpen()">⇩ Impor dari Spotify / link playlist</button>')};
const _ex=V.explore;
V.explore=function(){return _ex.call(V).replace(/(onclick="setMode\('v'\)">Video<\/span>)/,'$1<span class="chip '+(SEL.on?'a':'')+'" onclick="selTog();go(\'explore\')">☑ Pilih</span>')};
const hdSel=()=>{const s=document.querySelector('#sp .hd span');if(s){s.style.width='auto';s.innerHTML='<button class="ib g" onclick="selTog()">☑</button>'}};
const _op=openPl;openPl=function(i,k){PLOPEN=i;_op(i,k);hdSel();if(SEL.on)barR()};
const _ap=artistPg;artistPg=function(n){PLOPEN=-1;const r=_ap(n);hdSel();return r};
const _csp=csp;csp=function(){PLOPEN=-1;if(SEL.on)barR();_csp()};

/* ---------- Impor playlist ---------- */
const clean=s=>String(s||'').replace(/\(.*?\)|\[.*?\]/g,' ').replace(/\b(official|video|audio|lyrics?|lyric|visualizer|hd|4k|remaster(ed)?|feat\.?|ft\.?)\b.*$/gi,' ').replace(/[^\p{L}\p{N} ]+/gu,' ').replace(/\s+/g,' ').trim().toLowerCase();
const words=s=>new Set(clean(s).split(' ').filter(w=>w.length>1));
const inter=(a,b)=>{let n=0;a.forEach(x=>{if(b.has(x))n++});return n};
function score(w,c){
  const cw=words(c.title+' '+c.artist),tw=words(w.title),fw=words(w.title+' '+w.artist);
  const t=tw.size?inter(tw,cw)/tw.size:0,f=fw.size?inter(fw,cw)/fw.size:0;
  return t>=.7&&f>=.6?t+f-(cw.size-inter(fw,cw))*.02:-1;
}
async function matchOne(w){
  const qq=((clean(w.title)+' '+clean(w.artist)).trim()||w.title).slice(0,80);
  return null; // Audius dihapus: pencocokan lewat YouTube (ytFind)
}
window.impOpen=function(){
  clp();
  sub(`${shd('Impor Playlist')}<p style="color:var(--mu);font-size:13px;margin:4px 0 12px">Tempel link playlist atau album Spotify, atau link playlist video. Lagu dicocokkan ke versi yang bisa diputar penuh. Playlist harus publik.</p><input class="in" id="iu" placeholder="open.spotify.com/playlist/… atau youtube.com/playlist?list=…"><div style="color:var(--mu);font-size:12px;text-align:center;margin:12px 0">atau tempel daftar lagu, satu per baris</div><textarea class="in" id="it" rows="6" placeholder="Judul - Artis"></textarea><button class="btn" id="imb" style="margin-top:12px" onclick="impRun()">Mulai Impor</button><div id="ip" style="margin-top:14px"></div>`);
};
const ytKey=w=>'impyt:'+clean(w.title+' '+w.artist);
async function ytFind(w){
  const k=ytKey(w);
  try{const c=JSON.parse(localStorage.getItem(k)||'null');if(c&&c.vid){const v=mkV(c.vid,c.title,c.artist);if(c.low)v.low=1;return v}}catch(e){}
  const q=((w.title+' '+w.artist).trim()).slice(0,90);
  const a=await ytSearch(q);
  if(!a||!a.length)return null;
  /* pilih hasil yang paling mirip dengan judul+artis dari daftar (5 teratas); kalau tidak ada yang cukup mirip, pakai hasil pertama dan tandai "mungkin kurang cocok" */
  let best=null,bs=-1;
  a.slice(0,5).forEach(c=>{if(!c)return;const sc=score(w,c);if(sc>bs){bs=sc;best=c}});
  const low=!best;
  const t=best||a[0];
  if(!t)return null;
  if(low)t.low=1;
  try{localStorage.setItem(k,JSON.stringify({vid:t.vid,title:t.title,artist:t.artist,low:low?1:0}))}catch(e){}
  return t;
}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const ytMsg=(f,n)=>f=='quota'?'Kuota pencarian hari ini habis, jadi sisa lagu belum dicari. Yang sudah ketemu tetap tersimpan. Kuota reset sekitar jam 15.00 WIB, lalu ketuk "Coba cari lagi".':f=='key'?'YOUTUBE_API_KEY belum diatur di Vercel, jadi pencarian video tidak jalan.':f=='404'?'Endpoint pencarian video tidak ditemukan di server (/api/yt-music).':n?n+' lagu gagal dicari karena server sibuk atau koneksi putus. Ketuk "Coba cari lagi".':'';
/* Cari versi YouTube untuk indeks `idx`. out[k]: objek video = ketemu, null = memang tidak ada, undefined = gagal/belum dicari.
   429 batas per menit: tunggu lalu ulangi. Error lain: ulangi sampai 3x. Kuota habis / key kosong / endpoint hilang: berhenti dan kembalikan alasannya. */
async function ytBatch(items,idx,out,onP){
  let j=0,d=0,fatal='';
  const one=async k=>{
    for(let t=0;t<3&&!fatal;t++){
      try{out[k]=await ytFind(items[k]);return}
      catch(e){
        const s=e&&e.status,c=e&&e.code;
        if(s==501){fatal='key';return}
        if(s==404){fatal='404';return}
        if(s==429&&c=='quota'){fatal='quota';return}
        if(t<2)await sleep(s==429?4000*(t+1):1200*(t+1));
      }
    }
  };
  const w=async()=>{while(j<idx.length&&!fatal){const k=idx[j++];await one(k);d++;if(onP)onP(d,idx.length)}};
  await Promise.all([w(),w(),w()]);
  return fatal;
}
let LAST=null;
const impProg=(t,p)=>{const e=$('#ip');if(e)e.innerHTML=`<small>${esc(t)}</small>${p!=null?`<div class="ipb"><i style="width:${Math.round(p)}%"></i></div>`:''}`};
function impCard(){
  const L=LAST,e=$('#ip');if(!e||!L)return;
  const it=L.items;let m=0,v=0;const nf=[],fl=[];
  it.forEach((w,k)=>{
    if(L.res[k])m++;
    else if(L.from=='youtube'&&w.id)v++;
    else if(L.ytf[k])v++;
    else if(L.miss.indexOf(k)>=0&&L.ytf[k]===undefined)fl.push(k);
    else nf.push(k);
  });
  const lb=k=>it[k].title+(it[k].artist?' - '+it[k].artist:'');
  const note=ytMsg(L.fatal,fl.length);
  const lw=it.map((_,k)=>k).filter(k=>!L.res[k]&&L.ytf[k]&&L.ytf[k].low);
  e.innerHTML='<div class="pcard"><b>'+esc(L.name)+'</b><br><small>'+m+' lagu cocok'+(v?', '+v+' dipakai sebagai video':'')+(nf.length?', '+nf.length+' tidak ditemukan':'')+(fl.length?', '+fl.length+' belum berhasil dicari':'')+'</small>'
    +(note?'<small style="display:block;margin-top:8px">'+esc(note)+'</small>':'')
    +(lw.length?'<small style="display:block;margin-top:8px;opacity:.8">Mungkin kurang cocok ('+lw.length+'), cek dulu: '+lw.slice(0,5).map(k=>esc(lb(k))).join('; ')+(lw.length>5?'…':'')+'</small>':'')
    +(nf.length?'<small style="display:block;margin-top:8px;opacity:.8">Tidak ditemukan: '+nf.slice(0,6).map(k=>esc(lb(k))).join('; ')+(nf.length>6?'…':'')+'</small>':'')
    +'</div>'
    +(fl.length?'<button class="btn g" style="margin-top:10px" onclick="impRetry()">↻ Coba cari lagi ('+fl.length+' lagu)</button>':'')
    +'<button class="btn" style="margin-top:10px" onclick="openPl('+L.pi+')">Buka Playlist</button>';
}
let busy=0;
window.impRun=async function(){
  if(busy)return;
  const u=($('#iu').value||'').trim(),txt=($('#it').value||'').trim();
  if(!u&&!txt){toast('Tempel link atau daftar lagu dulu');return}
  busy=1;const b=$('#imb');if(b)b.disabled=true;
  const prog=(t,p)=>{const e=$('#ip');if(e)e.innerHTML=`<small>${t}</small>${p!=null?`<div class="ipb"><i style="width:${Math.round(p)}%"></i></div>`:''}`};
  try{
    let name='Impor '+new Date().toLocaleDateString('id-ID'),items=[],from='';
    if(u){
      prog('Mengambil daftar lagu…');
      const r=await fetch('/api/import?url='+encodeURIComponent(u));const j=await r.json().catch(()=>({}));
      if(!r.ok){prog(esc(j.error||'Gagal mengambil playlist. Coba tempel daftar lagu manual.'));return}
      name=j.name||name;from=j.src;
      items=arrOf(j.tracks).map(x=>{
        let t=String(x.title||''),a=String(x.artist||'');
        if(from=='youtube'){a=a.replace(/\s*-\s*Topic$|VEVO$/i,'').trim();const m=t.match(/^(.{2,60}?)\s[-–—]\s(.+)$/);if(m){a=m[1];t=m[2]}}
        return{title:t,artist:a,id:x.id,img:x.img,rt:x.title,ra:x.artist};
      });
    }else{
      items=txt.split('\n').map(l=>l.trim()).filter(Boolean).slice(0,100).map(l=>({title:l,artist:''}));
    }
    if(!items.length){prog('Tidak ada lagu yang terbaca.');return}
    const res=new Array(items.length);let done=0,idx=0;
    const worker=async()=>{while(idx<items.length){const k=idx++;try{res[k]=await matchOne(items[k])}catch(e){res[k]=null}done++;prog('Mencocokkan '+done+' dari '+items.length+'…',done/items.length*100)}};
    await Promise.all([worker(),worker(),worker(),worker()]);
    const ytf=new Array(items.length);
    const miss=[];items.forEach((w,k)=>{if(!res[k]&&!(from=='youtube'&&w.id))miss.push(k)});
    const fatal=await ytBatch(items,miss,ytf,(d,n)=>prog('Mencari versi lagu '+d+' dari '+n+'…',d/n*100));
    const tr=[],seen=new Set();
    items.forEach((w,k)=>{
      let t=res[k];
      if(!t&&from=='youtube'&&w.id)t=mkV(w.id,w.rt,w.ra);else if(!t)t=ytf[k];
      if(!t||seen.has(t.id))return;seen.add(t.id);tr.push(svt(t));
    });
    if(!tr.length){
      const nfl=miss.filter(k=>ytf[k]===undefined).length;
      prog(ytMsg(fatal,nfl)||'Tidak ada lagu yang cocok di sumber yang tersedia. Coba sumber lain atau daftar manual.');return;
    }
    pls.push({n:name.slice(0,60),tr});ls.set('pls',pls);const pi=pls.length-1;
    prog('',null);
    LAST={items,res,ytf,miss,from,name:name.slice(0,60),pi,fatal};
    impCard();
    toast('Playlist diimpor: '+tr.length+' lagu');
  }catch(e){prog('Gagal mengimpor. Periksa koneksi lalu coba lagi.')}
  finally{busy=0;const b2=$('#imb');if(b2)b2.disabled=false}
};
window.impRetry=async function(){
  const L=LAST;if(!L||busy)return;
  const idx=L.miss.filter(k=>L.ytf[k]===undefined);
  if(!idx.length)return;
  busy=1;
  try{
    L.fatal=await ytBatch(L.items,idx,L.ytf,(d,n)=>impProg('Mencari lagi '+d+' dari '+n+'…',d/n*100));
    const p=pls[L.pi];
    if(p&&p.n==L.name){
      const have=new Set(p.tr.map(x=>x.id));let add=0;
      idx.forEach(k=>{const t=L.ytf[k];if(t&&!have.has(t.id)){have.add(t.id);p.tr.push(svt(t));add++}});
      ls.set('pls',pls);
      toast(add?add+' lagu ditambahkan ke playlist':'Belum ada lagu baru yang ketemu');
    }
    impCard();
  }catch(e){impProg('Gagal mencari lagi. Periksa koneksi lalu coba lagi.')}
  finally{busy=0}
};
})();
}catch(e){console.error('[loopify] extra2.js',e)}

/* ==== extra3.js ==== */
try{
/* Loopify v3.4 - Riwayat dengar + statistik mingguan (dimuat setelah extra2.js)
   Data disimpan lokal: ma_wk (detik per hari) dan ma_hlog (riwayat lagu, maks 300). Tidak mengubah data lama. */
(function(){
  var DAY=86400000,HN=['Min','Sen','Sel','Rab','Kam','Jum','Sab'];
  var wk=ls.get('wk',{}),hlog=ls.get('hlog',[]),lastSave=0;
  function dk(d){d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
  function saveWk(force){var n=Date.now();if(!force&&n-lastSave<15000)return;lastSave=n;var ks=Object.keys(wk).sort();if(ks.length>60)ks.slice(0,ks.length-60).forEach(function(k){delete wk[k]});ls.set('wk',wk)}
  /* hitung detik mendengar per hari: bungkus stat() lama, ambil selisih stt.tot */
  var _stat=stat;
  stat=function(a){var b=stt.tot;_stat(a);var d=stt.tot-b;if(d>0&&d<5){var k=dk();wk[k]=(wk[k]||0)+d;saveWk()}};
  document.addEventListener('visibilitychange',function(){saveWk(true)});
  addEventListener('pagehide',function(){saveWk(true)});
  /* catat riwayat lagu: bungkus play() lama */
  var _play=play;
  play=function(list,i){_play(list,i);try{
    if(!cur||cur.yt||(!cur.loc&&!cur.url))return;
    var n=Date.now(),f=hlog[0];
    if(f&&f.t&&f.t.id==cur.id&&n-f.ts<30000)return;
    hlog.unshift({ts:n,t:svt(cur)});if(hlog.length>300)hlog.length=300;ls.set('hlog',hlog);
  }catch(e){}};
  /* menu: sisipkan "Riwayat & Mingguan" sebelum Statistik Dengar */
  function inject(){var v=$('#v');if(!v||v.querySelector('[data-hist]'))return;
    var s=v.querySelector('.ft[onclick="goStat()"]');if(!s)return;
    var d=document.createElement('div');d.className='ft';d.setAttribute('data-hist','1');d.setAttribute('onclick','goHist()');
    d.innerHTML='<span>\uD83D\uDCC5</span><div>Riwayat &amp; Mingguan</div>';s.parentNode.insertBefore(d,s)}
  var _go=go;go=function(p){_go(p);inject()};inject();
  function fmt(sec){var h=Math.floor(sec/3600),m=Math.round(sec%3600/60);if(m==60){h++;m=0}return h?h+' j '+m+' mnt':m+' mnt'}
  function label(k){var t=dk(),y=dk(new Date(Date.now()-DAY));if(k==t)return 'Hari ini';if(k==y)return 'Kemarin';var p=k.split('-');return p[2]+'/'+p[1]+'/'+p[0]}
  window.goHist=function(){
    saveWk(true);var now=new Date(),days=[],i,max=1,tot=0;
    for(i=6;i>=0;i--){var d=new Date(now.getTime()-i*DAY),k=dk(d),s=wk[k]||0;days.push({k:k,n:HN[d.getDay()],s:s});tot+=s;if(s>max)max=s}
    var streak=0;for(i=days.length-1;i>=0;i--){if(days[i].s>=30)streak++;else if(i==days.length-1)continue;else break}
    var wkStart=Date.now()-7*DAY,cnt={};hlog.forEach(function(e){if(e.ts>=wkStart&&e.t){var a=(rs(e.t)||e.t).artist;if(a)cnt[a]=(cnt[a]||0)+1}});
    var top=Object.keys(cnt).sort(function(a,b){return cnt[b]-cnt[a]})[0];
    var bars=days.map(function(d){var h=Math.max(d.s?6:2,Math.round(d.s/max*84));
      return '<div style="flex:1;text-align:center"><div style="height:90px;display:flex;align-items:flex-end;justify-content:center"><div style="width:70%;height:'+h+'px;border-radius:8px 8px 4px 4px;background:'+(d.k==dk()?'var(--p2)':'var(--p)')+';opacity:'+(d.s?1:.25)+'"></div></div><small style="font-size:10px">'+d.n+'</small></div>'}).join('');
    var h='<div class="pcard" style="text-align:center"><small>7 hari terakhir</small><h1 style="margin-top:4px">'+fmt(tot)+'</h1><small>Rata-rata '+fmt(tot/7)+' per hari'+(streak>1?' · \uD83D\uDD25 '+streak+' hari beruntun':'')+'</small></div>'
      +'<div class="pcard" style="margin-top:12px"><div style="display:flex;gap:4px">'+bars+'</div>'+(top?'<small style="display:block;margin-top:10px;text-align:center">Artis minggu ini: <b>'+esc(top)+'</b></small>':'')+'</div>'
      +'<div class="sec"><h3>Riwayat Lagu</h3></div>';
    var items=[];hlog.slice(0,100).forEach(function(e){var t=rs(e.t);if(t)items.push({ts:e.ts,t:t})});
    lists.hl=items.map(function(x){return x.t});
    if(!items.length)h+='<div class="em">Belum ada riwayat. Lagu yang kamu putar akan muncul di sini.</div>';
    else{var g='';items.forEach(function(x,j){var k=dk(new Date(x.ts));if(k!=g){g=k;h+='<small style="display:block;margin:12px 0 4px;color:var(--p2);font-weight:700">'+label(k)+'</small>'}h+=row('hl',x.t,j)});
      h+='<button class="btn g" style="margin-top:16px" onclick="uiConfirm(\'Semua riwayat lagu akan dihapus.\',{title:\'Hapus riwayat?\',ok:\'Hapus\',danger:1}).then(function(o){if(o)ma3Clr()})">Hapus Riwayat</button>'}
    sub(shd('Riwayat &amp; Mingguan')+h)};
  window.ma3Clr=function(){hlog=[];ls.set('hlog',hlog);goHist()};
})();
}catch(e){console.error('[loopify] extra3.js',e)}

/* ==== extra4.js ==== */
try{
/* Loopify v3.5 - Daftar & Masuk (username/email + password, email diverifikasi kode Gmail). Dimuat setelah extra3.js.
   Sesi disimpan di localStorage kunci "mx_auth" (bukan awalan ma_), jadi tidak ikut Cadangan Data. */
(function(){
  var KEY='mx_auth',SKIP='mx_authskip',tm=0,st={step:'login',email:'',busy:0};
  function rd(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}}
  function wr(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
  function rm(k){try{localStorage.removeItem(k)}catch(e){}}
  function sess(){var a=rd(KEY);return a&&a.email&&a.session&&a.exp>Date.now()?a:null}
  function api(body){
    return fetch('/api/auth',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
      .then(function(r){return r.json().catch(function(){return{}}).then(function(j){if(!r.ok)throw{status:r.status,msg:j.error||'Terjadi kesalahan'};return j})},
        function(){throw{status:0,msg:'Tidak ada koneksi atau server belum aktif'}});
  }
  function css(){
    if(document.getElementById('lgcss'))return;
    var s=document.createElement('style');s.id='lgcss';
    s.textContent='#lg{position:absolute;inset:0;z-index:95;display:grid;place-items:center;padding:24px;overflow-y:auto;background:radial-gradient(80% 40% at 80% 0,var(--o1),transparent 70%),radial-gradient(80% 40% at 0 100%,var(--o2),transparent 70%),var(--bg);transition:opacity .35s}'
    +'#lg.x{opacity:0;pointer-events:none}#lg .lgc{width:100%;max-width:360px;text-align:center;margin:auto}'
    +'#lg h2{margin:14px 0 6px;font-size:22px}#lg p{margin:0 0 18px;color:var(--mu);font-size:13px;line-height:1.5}'
    +'#lg .in{text-align:left;font-size:15px;margin-bottom:10px}#lg .in.cd{text-align:center;font-size:26px;letter-spacing:.45em;text-indent:.45em;font-weight:700}'
    +'#lg .er{min-height:18px;margin:0 0 8px;color:#ff8a8a;font-size:12px}'
    +'#lg .lk{display:block;margin-top:14px;font-size:12px;color:var(--mu);cursor:pointer;background:none;border:0;width:100%}#lg .lk[disabled]{opacity:.5;cursor:default}#lg .lk b{color:var(--p2)}';
    document.head.appendChild(s);
  }
  var $i=function(id){return document.getElementById(id)};
  function field(id,ph,type,ac,val){return '<input class="in" id="'+id+'" type="'+type+'" autocomplete="'+ac+'" placeholder="'+ph+'" value="'+esc(val||'')+'" autocapitalize="none" spellcheck="false">'}
  function on(id,fn){var e=$i(id);if(e)e.onclick=fn}
  function enter(fn){var l=document.querySelectorAll('#lg .in');for(var i=0;i<l.length;i++)l[i].onkeydown=function(e){if(e.key=='Enter')fn()}}
  function go2(s){st.step=s;clearInterval(tm);view()}
  function view(){
    var c=document.querySelector('#lg .lgc');if(!c)return;var L=typeof logo!=='undefined'?'<div style="display:flex;justify-content:center;margin-bottom:14px">'+logo.replace('width="30" height="30"','width="88" height="88"').replace('border-radius:8px','border-radius:22px')+'</div>':'',s=st.step;
    if(s=='login'){
      c.innerHTML=L+'<h2>Masuk</h2><p>Masuk dengan username atau Gmail dan password.</p>'
        +field('lgi','Username atau Gmail','text','username')+field('lgp','Password','password','current-password')
        +'<div class="er" id="lgr"></div><button class="btn" id="lgb">Masuk</button>'
        +'<button class="lk" id="lgf">Lupa password?</button><button class="lk" id="lgg">Belum punya akun? <b>Daftar</b></button><button class="lk" id="lgs">Lanjut tanpa masuk</button>';
      on('lgb',login);on('lgf',function(){go2('rst')});on('lgg',function(){go2('reg')});on('lgs',skip);enter(login);
    }else if(s=='reg'){
      c.innerHTML=L+'<h2>Daftar</h2><p>Buat akun. Kami kirim kode ke Gmail kamu untuk verifikasi.</p>'
        +field('lgu','Username (huruf kecil, angka, . atau _)','text','username')+field('lge','nama@gmail.com','email','email',st.email)+field('lgp','Password (min. 8 karakter)','password','new-password')
        +'<div class="er" id="lgr"></div><button class="btn" id="lgb">Kirim Kode</button>'
        +'<button class="lk" id="lgg">Sudah punya akun? <b>Masuk</b></button><button class="lk" id="lgs">Lanjut tanpa masuk</button>';
      on('lgb',regStart);on('lgg',function(){go2('login')});on('lgs',skip);enter(regStart);
    }else if(s=='regc'||s=='rstc'){
      var rs=s=='rstc';
      c.innerHTML=L+'<h2>Cek Gmail kamu</h2><p>Kode 6 digit dikirim ke<br><b>'+esc(st.email)+'</b><br>Cek juga folder Spam.</p>'
        +'<input class="in cd" id="lgc" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="000000">'
        +(rs?field('lgp','Password baru (min. 8 karakter)','password','new-password'):'')
        +'<div class="er" id="lgr"></div><button class="btn" id="lgb">'+(rs?'Ganti Password':'Verifikasi')+'</button>'
        +'<button class="lk" id="lgx" disabled></button><button class="lk" id="lgm">Kembali</button>';
      var go=rs?resetVerify:regVerify;on('lgb',go);on('lgm',function(){go2(rs?'rst':'reg')});enter(go);
      var i=$i('lgc');i.oninput=function(){i.value=i.value.replace(/\D/g,'').slice(0,6);if(!rs&&i.value.length==6)regVerify()};i.focus();
    }else{ // rst
      c.innerHTML=L+'<h2>Lupa password</h2><p>Masukkan Gmail akunmu. Kami kirim kode untuk membuat password baru.</p>'
        +field('lge','nama@gmail.com','email','email',st.email)
        +'<div class="er" id="lgr"></div><button class="btn" id="lgb">Kirim Kode</button><button class="lk" id="lgg"><b>Kembali ke Masuk</b></button>';
      on('lgb',resetStart);on('lgg',function(){go2('login')});enter(resetStart);
    }
  }
  function err(m){var e=$i('lgr');if(e)e.textContent=m||''}
  function busy(on,t){st.busy=on;var b=$i('lgb');if(b){b.disabled=!!on;b.style.opacity=on?.6:1;if(t)b.textContent=t}}
  function val(id){var e=$i(id);return e?e.value:''}
  function cooldown(sec){
    clearInterval(tm);if(!$i('lgx'))return;
    function t(){var b=$i('lgx');if(!b){clearInterval(tm);return}
      if(sec>0){b.disabled=true;b.textContent='Kirim ulang kode ('+sec+' dtk)';sec--}
      else{clearInterval(tm);b.disabled=false;b.textContent='Kirim ulang kode';b.onclick=resend}}
    t();tm=setInterval(t,1000);
  }
  var pend=null; // data terakhir untuk kirim ulang
  function send(action,body,next,label){
    if(st.busy)return;err('');busy(1,'Memproses…');
    api(Object.assign({action:action},body)).then(function(j){st.busy=0;pend={a:action,b:body};st.email=body.email;if(next){go2(next)}view2(j.cooldown)}).catch(function(x){busy(0,label);err(x.msg)});
  }
  function view2(cd){cooldown(cd||45)}
  function regStart(){
    var u=val('lgu').trim().toLowerCase(),e=val('lge').trim().toLowerCase(),p=val('lgp');
    if(!/^[a-z0-9_.]{3,20}$/.test(u)){err('Username 3-20 karakter: huruf kecil, angka, titik, atau _');return}
    if(!/^[a-z0-9._%+-]+@(gmail\.com|googlemail\.com)$/.test(e)){err('Masukkan alamat Gmail yang valid (@gmail.com)');return}
    if(p.length<8){err('Password minimal 8 karakter');return}
    st.email=e;send('register_start',{username:u,email:e,password:p},'regc','Kirim Kode');
  }
  function resetStart(){
    var e=val('lge').trim().toLowerCase();
    if(!/^[a-z0-9._%+-]+@(gmail\.com|googlemail\.com)$/.test(e)){err('Masukkan alamat Gmail yang valid (@gmail.com)');return}
    st.email=e;send('reset_start',{email:e},'rstc','Kirim Kode');
  }
  function resend(){
    if(st.busy||!pend)return;err('');st.busy=1;
    api(Object.assign({action:pend.a},pend.b)).then(function(j){st.busy=0;toast('Kode baru dikirim');cooldown(j.cooldown||45)}).catch(function(x){st.busy=0;err(x.msg);cooldown(15)});
  }
  function done(j,msg){
    wr(KEY,{email:j.email,username:j.username,session:j.session,exp:j.exp});rm(SKIP);
    if(!cfg.name){cfg.name=String(j.username||'').slice(0,30);ls.set('cfg',cfg)}
    /* sudah punya akun: lewati layar sambutan (yang meminta nama lagi) di perangkat baru */
    try{ls.set('ob',1)}catch(e){}var ob=document.getElementById('ob');if(ob)ob.remove();
    close();toast(msg||'Masuk sebagai '+j.username);refresh();
  }
  function fin(p,label){return p.catch(function(x){busy(0,label);err(x.msg)})}
  function login(){
    if(st.busy)return;var id=val('lgi').trim(),p=val('lgp');
    if(!id||!p){err('Isi username/email dan password');return}
    err('');busy(1,'Memeriksa…');fin(api({action:'login',id:id,password:p}).then(function(j){done(j)}),'Masuk');
  }
  function regVerify(){
    if(st.busy)return;var c=val('lgc').replace(/\D/g,'');if(c.length!=6){err('Masukkan kode 6 digit');return}
    err('');busy(1,'Memeriksa…');
    api({action:'register_verify',email:st.email,code:c}).then(function(j){done(j,'Akun dibuat. Selamat datang, '+j.username)})
      .catch(function(x){busy(0,'Verifikasi');err(x.msg);var i=$i('lgc');if(i){i.value='';i.focus()}});
  }
  function resetVerify(){
    if(st.busy)return;var c=val('lgc').replace(/\D/g,''),p=val('lgp');
    if(c.length!=6){err('Masukkan kode 6 digit');return}if(p.length<8){err('Password minimal 8 karakter');return}
    err('');busy(1,'Memproses…');fin(api({action:'reset_verify',email:st.email,code:c,password:p}).then(function(j){done(j,'Password diganti')}),'Ganti Password');
  }
  function skip(){wr(SKIP,1);close()}
  function close(){clearInterval(tm);var e=$i('lg');if(e){e.classList.add('x');setTimeout(function(){e.remove()},400)}}
  function refresh(){try{go(pg)}catch(e){}}
  window.lgOpen=function(){
    if($i('lg'))return;css();st={step:'login',email:'',busy:0};
    var e=document.createElement('div');e.id='lg';e.innerHTML='<div class="lgc"></div>';
    $i('app').appendChild(e);view();
  };
  window.lgOut=async function(){if(!await uiConfirm('Data lagu dan playlist di perangkat ini tetap ada.',{title:'Keluar dari akun?',ok:'Keluar',danger:1,icon:'👋'}))return;
    rm(KEY);rm(SKIP);toast('Berhasil keluar');refresh()};
  /* baris akun di halaman Profil */
  function inject(){
    var v=$i('v');if(!v)return;var h=v.querySelector('h1');
    if(!h||h.textContent!=='Profil'||v.querySelector('[data-acc]'))return;
    var f=v.querySelector('.ft');if(!f)return;var a=sess(),d=document.createElement('div');
    d.className='ft';d.setAttribute('data-acc','1');d.setAttribute('onclick',a?'lgOut()':'lgOpen()');
    d.innerHTML=a?'<span>✉</span><div>'+esc(a.username||a.email)+'<br><small>'+esc(a.email)+' · ketuk untuk keluar</small></div>'
      :'<span>✉</span><div>Masuk / Daftar<br><small>Akun dengan username dan Gmail</small></div>';
    f.parentNode.insertBefore(d,f);
  }
  var _go=go;go=function(p){_go(p);inject()};inject();
  /* mulai: tampilkan login bila belum masuk dan belum memilih lewati; cek sesi diam-diam */
  var a=sess();
  if(a){api({action:'me',session:a.session}).catch(function(x){if(x.status==401){rm(KEY);refresh()}})}
  else if(!rd(SKIP)&&/^https?:$/.test(location.protocol))lgOpen();
})();
}catch(e){console.error('[loopify] extra4.js',e)}

/* ==== extra5.js ==== */
try{
/* Loopify v3.5.2 - Geser kiri/kanan untuk pindah tab: Beranda - Cari - Library - Profil.
   Berlaku di isi halaman dan di bilah navigasi bawah. Tidak aktif saat panel/overlay terbuka, di kolom input,
   atau saat menggeser daftar yang bisa digulir ke samping (chip, kartu trending). Dimuat setelah extra4.js. */
(function(){
  var ORDER=['home','explore','library','profile'],x0=0,y0=0,t0=0,ok=0;
  function blocked(){
    if(document.querySelector('.ov.on,#ob,#lg'))return true;
    return ORDER.indexOf(pg)<0;
  }
  function scrollsX(el){
    var v=document.getElementById('v');
    for(;el&&el!==document.body;el=el.parentElement){
      if(el.scrollWidth>el.clientWidth+2){var o=getComputedStyle(el).overflowX;if(o=='auto'||o=='scroll')return true}
      if(el===v)break;
    }
    return false;
  }
  document.addEventListener('touchstart',function(e){
    ok=0;if(e.touches.length!=1||blocked())return;
    var t=e.target;if(!t.closest||!t.closest('#v,#nav'))return;
    if(t.closest('input,textarea,select,[contenteditable],.rw,#mp'))return;
    if(scrollsX(t))return;
    var p=e.touches[0];x0=p.clientX;y0=p.clientY;t0=Date.now();ok=1;
  },{passive:true});
  document.addEventListener('touchend',function(e){
    if(!ok)return;ok=0;if(blocked())return;
    var p=e.changedTouches[0],dx=p.clientX-x0,dy=p.clientY-y0;
    if(Date.now()-t0>650||Math.abs(dx)<70||Math.abs(dy)>Math.abs(dx)*.6)return;
    var i=ORDER.indexOf(pg)+(dx<0?1:-1);if(i<0||i>=ORDER.length)return;
    go(ORDER[i]);
    var v=document.getElementById('v');
    if(v&&v.animate)v.animate([{transform:'translateX('+(dx<0?28:-28)+'px)',opacity:.35},{transform:'none',opacity:1}],{duration:220,easing:'ease-out'});
    try{if(navigator.vibrate)navigator.vibrate(8)}catch(x){}
  },{passive:true});
})();
}catch(e){console.error('[loopify] extra5.js',e)}

/* ==== extra6.js ==== */
try{
/* Loopify v3.6 - Urungkan hapus, geser baris, geser mini-player, fade sleep timer, crossfade,
   warna aksen, tampilan kosong, getar halus, kontrol layar kunci, kartu bagikan. Dimuat setelah extra5.js. */
(function(){
  'use strict';
  var $1=function(s,r){return(r||document).querySelector(s)};
  function css(t){var s=document.createElement('style');s.textContent=t;document.head.appendChild(s)}
  var noClick=0;

  css('#un6{position:absolute;left:14px;right:14px;max-width:440px;margin:0 auto;bottom:calc(max(10px,env(safe-area-inset-bottom)) + 142px);z-index:60;display:flex;align-items:center;gap:12px;padding:12px 12px 12px 18px;border-radius:20px;overflow:hidden;background:var(--lgb,var(--c));color:var(--tx);border:1px solid var(--lgl,var(--b));-webkit-backdrop-filter:blur(22px) saturate(1.8);backdrop-filter:blur(22px) saturate(1.8);box-shadow:0 14px 36px var(--lgs,rgba(0,0,0,.35));font-size:13px;font-weight:600;transform:translateY(30px) scale(.96);opacity:0;pointer-events:none;transition:transform .4s cubic-bezier(.34,1.4,.64,1),opacity .25s}'
  +'#un6.on{transform:none;opacity:1;pointer-events:auto}'
  +'#un6 span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
  +'#un6 button{flex:none;border:0;border-radius:14px;padding:9px 16px;font:inherit;font-size:13px;font-weight:700;color:#fff;background:var(--g,linear-gradient(135deg,var(--p),var(--p2)));cursor:pointer}'
  +'#un6 i{position:absolute;left:0;bottom:0;height:3px;width:100%;background:var(--g,var(--p));transform-origin:left;transform:scaleX(0)}'
  +'#un6.on i{animation:un6 5.5s linear forwards}@keyframes un6{from{transform:scaleX(1)}to{transform:scaleX(0)}}'
  +'.rw{touch-action:pan-y}'
  +'html.sw6 #v,html.sw6 #sp{overflow-x:hidden}'
  +'.rw.swr,.rw.swl{position:relative;z-index:2;content-visibility:visible!important;contain:none!important}'
  +'.rw.swr:before,.rw.swl:before{position:absolute;top:2px;bottom:2px;width:170px;display:flex;align-items:center;font-size:12px;font-weight:700;color:#fff;border-radius:16px;opacity:.75;transition:opacity .15s,filter .15s}'
  +'.rw.swr:before{content:"\\FF0B  Antrean";right:100%;justify-content:flex-end;padding-right:14px;background:linear-gradient(90deg,transparent,var(--p))}'
  +'.rw.swl:before{content:"\\1F5D1  Hapus";left:100%;padding-left:14px;background:linear-gradient(90deg,#e0354f,transparent)}'
  +'.rw.swl.swf:before{content:"\\2665  Favorit";background:linear-gradient(90deg,#ff5f9e,transparent)}'
  +'.rw.rdy:before{opacity:1;filter:brightness(1.2)}'
  +'#mp.h6{display:none!important}'
  +'.ac6row{display:flex;flex-wrap:wrap;gap:12px;padding:6px 2px 10px}'
  +'.ac6{width:38px;height:38px;border-radius:50%;border:2px solid transparent;background:var(--c6);cursor:pointer;padding:0;box-shadow:0 4px 12px rgba(0,0,0,.3);transition:transform .2s,border-color .2s;position:relative}'
  +'.ac6:active{transform:scale(.88)}.ac6.sel{border-color:var(--tx);transform:scale(1.08)}'
  +'.ac6.sel:after{content:"\\2713";position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#fff;font-size:16px;font-weight:700;text-shadow:0 1px 3px rgba(0,0,0,.5)}'
  +'.ac6.auto{background:conic-gradient(#ff5f6d,#ffc547,#2ed39a,#3da5ff,#8b7bff,#ff5fa2,#ff5f6d)}'
  +'.ac6.def{background:linear-gradient(135deg,#6d5dfc,#ff8a5b)}'
  +'.emp6{text-align:center;padding:26px 18px 22px;margin:14px 0;border-radius:26px;background:var(--c);border:1px solid var(--b)}'
  +'.emp6-i{width:118px;height:118px;display:block;margin:0 auto 10px;animation:emf 3.4s ease-in-out infinite}'
  +'@keyframes emf{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-8px) rotate(2deg)}}'
  +'.emp6 b{display:block;font-size:17px;margin-bottom:6px}.emp6 small{display:block;color:var(--mu);line-height:1.55;margin:0 auto 16px;max-width:280px}'
  +'.emp6-b{display:flex;flex-direction:column;gap:8px}'
  +'.sc6{display:block;width:auto;max-width:100%;max-height:52vh;margin:0 auto 18px;border-radius:22px;box-shadow:0 14px 40px rgba(0,0,0,.45)}');

  /* ---------- Getar halus ---------- */
  window.hap6=function(n){if(cfg.hap===false)return;try{navigator.vibrate&&navigator.vibrate(n||6)}catch(e){}};
  window.hapTg=function(){cfg.hap=(cfg.hap===false);ls.set('cfg',cfg);if(cfg.hap!==false)hap6(14);setR()};
  document.addEventListener('click',function(e){
    if(Date.now()<noClick&&e.target.closest&&e.target.closest('#mp,.rw')){e.stopPropagation();e.preventDefault();return}
    var t=e.target.closest&&e.target.closest('button,.rw,.ft,.chip,.ib,.nav *,.ac6');
    if(t)hap6(t.matches('.dg .o,[onclick*="delS("],[onclick*="delV("]')?14:6)
  },true);

  /* ---------- Urungkan (undo) ---------- */
  var pend=null,unEl=null;
  function bar(){if(unEl&&unEl.isConnected)return unEl;unEl=document.createElement('div');unEl.id='un6';unEl.innerHTML='<span></span><button type="button">Urungkan</button><i></i>';
    unEl.querySelector('button').onclick=undoNow;(document.getElementById('app')||document.body).appendChild(unEl);return unEl}
  function hide(){if(unEl)unEl.classList.remove('on')}
  function flush(){if(!pend)return;clearTimeout(pend.t);var p=pend;pend=null;hide();try{p.commit&&p.commit()}catch(e){}}
  function undoNow(){if(!pend)return;clearTimeout(pend.t);var p=pend;pend=null;hide();hap6(12);try{p.revert&&p.revert()}catch(e){}}
  window.undo6=function(msg,commit,revert){flush();var el=bar();el.querySelector('span').textContent=msg;el.classList.remove('on');void el.offsetWidth;el.classList.add('on');
    pend={commit:commit,revert:revert,t:setTimeout(flush,5500)}};
  document.addEventListener('visibilitychange',function(){if(document.hidden)flush()});
  addEventListener('pagehide',flush);

  window.delS=function(id){
    var s=songs.find(function(x){return x.id==id});if(!s)return;
    var idx=songs.indexOf(s);songs=songs.filter(function(x){return x.id!=id});
    if(cur&&cur.id==id){A.pause();B.pause();cur=null;clp();try{rn()}catch(e){}}
    go(pg);
    undo6('Lagu dihapus',function(){tx('readwrite',function(o){return o.delete(id)}).catch(function(){})},
      function(){songs.splice(Math.min(idx,songs.length),0,s);go(pg)});
  };
  window.delV=function(id){
    var v=vids.find(function(x){return x.id==id});if(!v)return;
    var idx=vids.indexOf(v);vids=vids.filter(function(x){return x.id!=id});ls.set('vids',vids);go(pg);
    undo6('Video dihapus',null,function(){vids.splice(Math.min(idx,vids.length),0,v);ls.set('vids',vids);go(pg)});
  };
  window.plDel=function(i){
    var p=pls[i];if(!p)return;pls.splice(i,1);ls.set('pls',pls);csp();
    undo6('Playlist dihapus',null,function(){pls.splice(Math.min(i,pls.length),0,p);ls.set('pls',pls);go(pg)});
  };
  window.histClr=function(){
    var old=hist;hist=[];ls.set('hist',hist);
    undo6('Riwayat putar dihapus',null,function(){hist=old;ls.set('hist',hist)});
  };

  /* ---------- Geser baris lagu: kanan = antrean, kiri = hapus / favorit ---------- */
  var sw={row:null};
  function selOn(){try{return !!(window.SEL&&SEL.on)}catch(e){return false}}
  document.addEventListener('touchstart',function(e){
    sw={row:null};if(e.touches.length!=1||selOn())return;
    var r=e.target.closest&&e.target.closest('.rw');if(!r||!r.closest('#v,#sp')||e.target.closest('input,select'))return;
    var m=(r.getAttribute('onclick')||'').match(/^P\('(\w+)',(\d+)\)/);if(!m)return;
    var t=lists[m[1]]&&lists[m[1]][+m[2]];if(!t)return;
    var p=e.touches[0];sw={row:r,t:t,x:p.clientX,y:p.clientY,dx:0,lock:0,del:null};
    var b=r.querySelector('button[onclick*="delS("],button[onclick*="delV("]');
    if(b){var mm=b.getAttribute('onclick').match(/(delS|delV)\('([^']+)'\)/);if(mm)sw.del=[mm[1],mm[2]]}
  },{passive:true});
  document.addEventListener('touchmove',function(e){
    if(!sw.row||!sw.t)return;var p=e.touches[0],dx=p.clientX-sw.x,dy=p.clientY-sw.y;
    if(!sw.lock){
      if(Math.abs(dx)<10&&Math.abs(dy)<10)return;
      if(Math.abs(dx)>Math.abs(dy)*1.3){sw.lock=1;document.documentElement.classList.add('sw6');sw.row.style.transition='none'}else{sw.lock=-1;return}
    }
    if(sw.lock!==1)return;
    if(e.cancelable)e.preventDefault();
    sw.dx=dx;var d=Math.max(-170,Math.min(170,dx))*.85,r=sw.row;
    r.style.transform='translateX('+d+'px)';
    var right=dx>0,fav=!sw.del;
    r.classList.toggle('swr',right);r.classList.toggle('swl',!right);r.classList.toggle('swf',!right&&fav);
    var rdy=Math.abs(dx)>=90;if(rdy&&!r.classList.contains('rdy'))hap6(8);r.classList.toggle('rdy',rdy);
  },{passive:false});
  function swEnd(){
    var s=sw;sw={row:null};if(!s.row||s.lock!==1)return;
    noClick=Date.now()+400;var r=s.row,dx=s.dx;
    r.style.transition='transform .25s cubic-bezier(.2,.9,.3,1)';r.style.transform='';
    setTimeout(function(){r.classList.remove('swr','swl','swf','rdy');r.style.transition='';document.documentElement.classList.remove('sw6')},270);
    if(Math.abs(dx)<90)return;
    var t=s.t;
    if(dx>0){
      if(t.yt||t.radio){toast('Hanya lagu yang bisa masuk antrean');return}
      if(t.rec&&!t.url){toast('Lagu rekomendasi belum bisa diantrekan');return}
      hap6(14);
      if(!cur){play([t],0);toast('Diputar: '+ct(t.title))}else{q.push(t);toast('Masuk antrean: '+ct(t.title))}
    }else if(s.del){hap6(14);window[s.del[0]](s.del[1])}
    else{
      if(t.yt||t.radio||(t.rec&&!t.url)){toast('Ini belum bisa difavoritkan');return}
      hap6(14);
      if(isF(t)){favs=favs.filter(function(x){return x.id!=t.id});toast('Dihapus dari Favorit')}
      else{favs=favs.concat([svt(t)]);toast('Masuk Favorit')}
      ls.set('favs',favs);
    }
  }
  document.addEventListener('touchend',swEnd,{passive:true});
  document.addEventListener('touchcancel',function(){var s=sw;sw={row:null};if(s.row){s.row.style.transform='';s.row.classList.remove('swr','swl','swf','rdy');document.documentElement.classList.remove('sw6')}},{passive:true});

  /* ---------- Geser mini-player: atas = buka, bawah = tutup ---------- */
  var mpS=null;
  document.addEventListener('touchstart',function(e){
    mpS=null;var m=e.target.closest&&e.target.closest('#mp');if(!m||e.touches.length!=1||e.target.closest('button'))return;
    var p=e.touches[0];mpS={m:m,x:p.clientX,y:p.clientY,dy:0,lock:0};
  },{passive:true});
  document.addEventListener('touchmove',function(e){
    if(!mpS)return;var p=e.touches[0],dx=p.clientX-mpS.x,dy=p.clientY-mpS.y;
    if(!mpS.lock){if(Math.abs(dx)<8&&Math.abs(dy)<8)return;mpS.lock=Math.abs(dy)>Math.abs(dx)?1:-1;if(mpS.lock===1)mpS.m.style.transition='none'}
    if(mpS.lock!==1)return;mpS.dy=dy;
    var d=dy>0?dy:dy*.4;mpS.m.style.transform='translateY('+d+'px)';mpS.m.style.opacity=dy>0?Math.max(.25,1-dy/160):1;
  },{passive:true});
  function mpEnd(){
    var s=mpS;mpS=null;if(!s||s.lock!==1)return;noClick=Date.now()+400;
    var m=s.m;m.style.transition='transform .25s ease,opacity .25s';m.style.transform='';m.style.opacity='';
    setTimeout(function(){m.style.transition=''},280);
    if(s.dy>56){hap6(12);try{A.pause();B.pause()}catch(e){}m.classList.add('h6');toast('Pemutar ditutup')}
    else if(s.dy<-48){hap6(8);openP()}
  }
  document.addEventListener('touchend',mpEnd,{passive:true});
  document.addEventListener('touchcancel',function(){var s=mpS;mpS=null;if(s){s.m.style.transform='';s.m.style.opacity=''}},{passive:true});
  [A,B].forEach(function(a){a.addEventListener('play',function(){var m=$('#mp');if(m)m.classList.remove('h6')})});

  /* ---------- Fade sleep timer + Crossfade (lewat xf yang dipanggil tiap tick) ---------- */
  var ghost=null,ghostT=0,cfIn=null,calling=0;
  function killGhost(){clearInterval(ghostT);if(ghost){try{ghost.pause();ghost.removeAttribute('src');ghost.load()}catch(e){}ghost=null}}
  function startCF(cf){
    var ni=shuf?Math.floor(Math.random()*q.length):qi+1;
    if(!shuf&&ni>=q.length){if(rep==1)ni=0;else return}
    var n=q[ni];if(!n||n.yt||n.radio||(n.rec&&!n.url)||(!n.loc&&!n.url))return;
    cur._cf6=1;killGhost();
    var o=act,g=new Audio(),v0=o.volume||1;
    try{g.src=o.currentSrc||o.src;g.currentTime=o.currentTime;g.volume=v0;g.playbackRate=o.playbackRate||1;g.play().catch(function(){})}catch(e){}
    ghost=g;g._t0=Date.now();
    calling=1;try{play(q,ni)}finally{calling=0}
    fv=.02;try{setVol()}catch(e){}
    cfIn={t0:performance.now(),ms:cf*1000};
    var t0=Date.now();ghostT=setInterval(function(){var p=(Date.now()-t0)/(cf*1000);if(p>=1||ghost!==g){killGhost();return}try{g.volume=Math.max(0,v0*(1-p))}catch(e){}},80);
  }
  var _play=play;
  play=function(l,i){if(!calling)killGhost();try{var t=l&&l[i];if(t)t._cf6=0}catch(e){}return _play.apply(this,arguments)};
  [A,B].forEach(function(a){a.addEventListener('pause',function(){setTimeout(function(){if(ghost&&act&&act.paused&&Date.now()-ghost._t0>400)killGhost()},450)})});
  var _xf=xf;
  xf=function(){
    _xf();var a=act;if(!a)return;
    try{
      if(slEnd){var rem=slEnd>0?(slEnd-Date.now())/1000:(isFinite(a.duration)?a.duration-a.currentTime:99),F=slEnd>0?20:8;if(rem<F)fv=Math.min(fv,Math.max(.02,rem/F))}
      if(cfIn){var p=(performance.now()-cfIn.t0)/cfIn.ms;if(p<1)fv=Math.min(fv,Math.max(.02,p));else cfIn=null}
      var cf=+cfg.cf||0;
      if(cf>0&&cur&&!a.paused&&!cur.radio&&!cur.yt&&!cur._cf6&&isFinite(a.duration)&&a.duration>cf*2+2&&q.length>1&&rep!==2&&slEnd!==-1&&!(ab&&(ab.a!=null||ab.b!=null))){
        var r2=a.duration-a.currentTime;if(r2<=cf&&r2>.4)startCF(cf);
      }
    }catch(e){}
  };
  var _slR=slR;
  slR=function(){_slR();var sp=$('#sp');if(!sp||sp.querySelector('[data-sl6]'))return;
    var d=document.createElement('div');d.className='ft';d.setAttribute('data-sl6','1');d.setAttribute('onclick','slCustom()');
    d.innerHTML='<span>✎</span><div>Atur sendiri<br><small>Volume memudar pelan di 20 detik terakhir</small></div>';
    var last=sp.querySelector('.ft:last-of-type');if(last&&last.parentNode)last.parentNode.insertBefore(d,last);else sp.appendChild(d)};
  window.slCustom=function(){uiPrompt('Berapa menit lagi musik berhenti?','45',{title:'Sleep timer',placeholder:'Menit (1-720)',ok:'Atur',max:3}).then(function(v){
    if(v==null)return;var m=parseInt(v,10);if(!(m>=1&&m<=720)){toast('Masukkan 1 sampai 720 menit');return}slSet(m)})};

  /* ---------- Kontrol layar kunci ---------- */
  var _ms=ms;
  ms=function(){
    _ms();if(!('mediaSession' in navigator)||!cur)return;
    try{
      if(cur.img&&/^(https?:|data:|blob:)/.test(cur.img)){
        navigator.mediaSession.metadata=new MediaMetadata({title:cur.title,artist:cur.artist,album:'Loopify',
          artwork:['96x96','128x128','192x192','256x256','384x384','512x512'].map(function(z){return{src:cur.img,sizes:z}})});
      }
      var h=function(n,f){try{navigator.mediaSession.setActionHandler(n,f)}catch(e){}};
      if(cur.radio){h('seekbackward',null);h('seekforward',null)}
      else{
        h('seekbackward',function(d){act.currentTime=Math.max(0,act.currentTime-((d&&d.seekOffset)||10))});
        h('seekforward',function(d){if(isFinite(act.duration))act.currentTime=Math.min(act.duration,act.currentTime+((d&&d.seekOffset)||10))});
      }
      h('stop',function(){act.pause()});
    }catch(e){}
  };

  /* ---------- Warna aksen ---------- */
  var accAuto=null;
  function hexHsl(h){var r=parseInt(h.slice(1,3),16)/255,g=parseInt(h.slice(3,5),16)/255,b=parseInt(h.slice(5,7),16)/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,s=0,H=0;
    if(mx!=mn){var d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);H=mx==r?(g-b)/d+(g<b?6:0):mx==g?(b-r)/d+2:(r-g)/d+4;H*=60}return[H,s*100,l*100]}
  function hslHex(h,s,l){s/=100;l/=100;var a=s*Math.min(l,1-l);function f(n){var k=(n+h/30)%12,c=l-a*Math.max(Math.min(k-3,9-k,1),-1);return('0'+Math.round(c*255).toString(16)).slice(-2)}return'#'+f(0)+f(8)+f(4)}
  function accApply(){
    var s=document.documentElement.style,c=cfg.acc==='auto'?accAuto:cfg.acc;
    if(!c||!/^#[0-9a-f]{6}$/i.test(c)){['--p','--p2','--g'].forEach(function(k){s.removeProperty(k)});return}
    var h=hexHsl(c),light=document.documentElement.dataset.t==='light';
    var p2=hslHex(h[0],Math.min(h[1],95),light?Math.max(h[2]-10,28):Math.min(h[2]+14,82)),p3=hslHex((h[0]+24)%360,h[1],h[2]);
    s.setProperty('--p',c);s.setProperty('--p2',p2);s.setProperty('--g','linear-gradient(135deg,'+c+','+p3+')');
  }
  function autoAcc(t){
    if(!t||!t.img){accAuto=null;accApply();return}
    var im=new Image();im.crossOrigin='anonymous';
    im.onload=function(){if(cur!==t)return;try{
      var c=document.createElement('canvas');c.width=c.height=24;var x=c.getContext('2d');x.drawImage(im,0,0,24,24);
      var d=x.getImageData(0,0,24,24).data,best=null,bs=-1;
      for(var i=0;i<d.length;i+=4){var hs=hexHsl('#'+('0'+d[i].toString(16)).slice(-2)+('0'+d[i+1].toString(16)).slice(-2)+('0'+d[i+2].toString(16)).slice(-2));
        if(hs[2]<18||hs[2]>88)continue;var sc=hs[1]*(1-Math.abs(hs[2]-50)/60);if(sc>bs){bs=sc;best=hs}}
      if(best&&bs>12){accAuto=hslHex(best[0],Math.max(55,Math.min(best[1],90)),light6()?42:58);accApply()}
    }catch(e){}};
    im.src=t.img;
  }
  function light6(){return document.documentElement.dataset.t==='light'}
  var _thm=thm;thm=function(t){_thm(t);if(cfg.acc==='auto')autoAcc(t)};
  var _ac=applyCfg;applyCfg=function(){_ac();accApply()};
  window.accSet=function(c){cfg.acc=c||'';ls.set('cfg',cfg);if(c==='auto'){accAuto=null;autoAcc(cur)}hap6(8);accApply();setR()};
  accApply();

  var SW=[['#ff8a5b','Oranye'],['#ff5f6d','Merah'],['#ff5fa2','Pink'],['#8b7bff','Ungu'],['#3da5ff','Biru'],['#2ed39a','Hijau'],['#1ed760','Hijau Spotify'],['#f5b301','Kuning']];
  function settingsHtml(){
    var cf=cfg.cf==null?0:+cfg.cf,ch=[[0,'Mati'],[3,'3 dtk'],[5,'5 dtk'],[8,'8 dtk']].map(function(x){return'<span class="chip '+(cf==x[0]?'a':'')+'" onclick="cfgSet(\'cf\','+x[0]+')">'+x[1]+'</span>'}).join('');
    var a=cfg.acc||'',sw='<button class="ac6 def'+(a?'':' sel')+'" aria-label="Bawaan" onclick="accSet(\'\')"></button>'
      +SW.map(function(x){return'<button class="ac6'+(a.toLowerCase()==x[0]?' sel':'')+'" style="--c6:'+x[0]+'" aria-label="'+x[1]+'" onclick="accSet(\''+x[0]+'\')"></button>'}).join('')
      +'<button class="ac6 auto'+(a==='auto'?' sel':'')+'" aria-label="Otomatis dari sampul" onclick="accSet(\'auto\')"></button>';
    return'<div class="sec"><h3>Crossfade antar lagu</h3></div><div class="chips">'+ch+'</div>'
      +'<div class="ft" onclick="cfgTg(\'gl\')"><div>Tanpa jeda antar lagu<br><small>Eksperimental. Lagu berikutnya mulai sedikit lebih awal. Untuk file perangkat dan stream langsung, bukan video. Tidak aktif bila Crossfade menyala.</small></div><i class="sw '+(cfg.gl?'on':'')+'"></i></div>'
      +'<div class="sec"><h3>Warna aksen</h3></div><div class="ac6row">'+sw+'</div><small style="display:block;margin:-2px 2px 8px">Bulat paling kanan: warna otomatis mengikuti sampul lagu.</small>'
      +'<div class="ft" onclick="hapTg()"><div>Getar halus<br><small>Getar singkat saat menekan tombol dan menggeser</small></div><i class="sw '+(cfg.hap!==false?'on':'')+'"></i></div>';
  }
  var _setR=setR;
  setR=function(){_setR();var sp=$('#sp');if(!sp)return;var tgt=null;sp.querySelectorAll('.sec h3').forEach(function(h){if(h.textContent==='Lainnya')tgt=h.parentNode});
    if(tgt&&!sp.querySelector('.ac6row'))tgt.insertAdjacentHTML('beforebegin',settingsHtml())};

  /* ---------- Tampilan kosong ---------- */
  function emptyCard(){
    return'<div class="emp6"><svg class="emp6-i" viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="eg6" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--p2)"/><stop offset="1" style="stop-color:var(--p)"/></linearGradient></defs>'
      +'<circle cx="60" cy="60" r="54" fill="url(#eg6)" opacity=".16"/><circle cx="60" cy="60" r="40" fill="none" stroke="url(#eg6)" stroke-width="2" opacity=".55"/><circle cx="60" cy="60" r="26" fill="none" stroke="url(#eg6)" stroke-width="2" opacity=".35"/>'
      +'<path d="M54 78V42l28-8v32" fill="none" stroke="url(#eg6)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="47" cy="78" r="8" fill="url(#eg6)"/><circle cx="75" cy="66" r="8" fill="url(#eg6)"/></svg>'
      +'<b>Belum ada musik</b><small>Tambahkan lagu dari perangkatmu, cari musik online, atau bawa playlist dari Spotify.</small>'
      +'<div class="emp6-b"><button class="btn" onclick="pick()">＋ Tambah lagu</button><button class="btn g" onclick="go(\'explore\')">Cari musik online</button><button class="btn g" onclick="impOpen()">⇩ Impor dari Spotify / link playlist</button></div></div>';
  }
  var _prof=V.profile;
  V.profile=function(){var h=_prof.call(V);
    if(songs.length||favs.length||pls.length)return h;
    var m='<div><div class="ft" onclick="goSet()">';return h.indexOf(m)>-1?h.replace(m,emptyCard()+m):h};
  var _lib=V.library;
  V.library=function(){var h=_lib.call(V),e='<div class="em">Belum ada lagu. Tambahkan file musik atau pindai satu folder sekaligus.</div>';
    return h.indexOf(e)>-1?h.replace(e,emptyCard()):h};

  /* ---------- Kartu bagikan ---------- */
  function wrapTxt(x,t,w,max){var words=String(t).split(/\s+/),lines=[],l='';
    for(var i=0;i<words.length;i++){var n=l?l+' '+words[i]:words[i];if(x.measureText(n).width>w&&l){lines.push(l);l=words[i]}else l=n}
    if(l)lines.push(l);if(lines.length>max){lines=lines.slice(0,max);var s=lines[max-1];while(s.length>1&&x.measureText(s+'…').width>w)s=s.slice(0,-1);lines[max-1]=s+'…'}return lines}
  function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
  function drawCard(t,img){
    var W=1080,H=1920,c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d');
    var acc=getComputedStyle(document.documentElement).getPropertyValue('--p').trim()||'#6d5dfc',F='Sora, system-ui, -apple-system, sans-serif';
    var bg=x.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#0b0f33');bg.addColorStop(1,'#04050f');x.fillStyle=bg;x.fillRect(0,0,W,H);
    if(img){x.save();x.globalAlpha=.5;try{x.filter='blur(70px)'}catch(e){}x.drawImage(img,-260,-60,W+520,W+520);x.restore()}
    x.save();x.globalAlpha=.4;var gl=x.createRadialGradient(W/2,730,40,W/2,730,820);gl.addColorStop(0,acc);gl.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gl;x.fillRect(0,0,W,H);x.restore();
    x.fillStyle='rgba(0,0,0,.28)';x.fillRect(0,0,W,H);
    x.textAlign='center';x.textBaseline='alphabetic';
    x.fillStyle='rgba(255,255,255,.72)';x.font='600 34px '+F;try{x.letterSpacing='9px'}catch(e){}x.fillText('SEDANG MENDENGARKAN',W/2,240);try{x.letterSpacing='0px'}catch(e){}
    var S=780,cx=(W-S)/2,cy=330;
    x.save();x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=90;x.shadowOffsetY=40;rr(x,cx,cy,S,S,72);x.fillStyle='#111';x.fill();x.restore();
    x.save();rr(x,cx,cy,S,S,72);x.clip();
    if(img&&/^data:image\/svg/i.test(img.src||'')){x.drawImage(img,cx,cy,S,S)}
    else if(img){var m=Math.min(img.naturalWidth||S,img.naturalHeight||S)||S,sx=((img.naturalWidth||S)-m)/2,sy=((img.naturalHeight||S)-m)/2;x.drawImage(img,sx,sy,m,m,cx,cy,S,S)}
    else{var hu=(t.h!=null?t.h:hh(String(t.title||'')))%360,ga=x.createLinearGradient(cx,cy,cx+S,cy+S);ga.addColorStop(0,'hsl('+hu+',70%,52%)');ga.addColorStop(1,'hsl('+((hu+60)%360)+',70%,28%)');x.fillStyle=ga;x.fillRect(cx,cy,S,S);
      x.fillStyle='rgba(255,255,255,.85)';x.font='700 360px '+F;x.textBaseline='middle';x.fillText('\u266A',W/2,cy+S/2+10);x.textBaseline='alphabetic'}
    x.restore();
    x.fillStyle='#fff';x.font='700 68px '+F;var lines=wrapTxt(x,ct(t.title||'Tanpa judul'),900,2),y=1245;
    lines.forEach(function(l){x.fillText(l,W/2,y);y+=84});
    x.fillStyle='rgba(255,255,255,.72)';x.font='500 44px '+F;x.fillText(wrapTxt(x,t.artist||'',900,1)[0]||'',W/2,y+14);
    var seed=(typeof hh==='function'?hh(String(t.title||'')):7)||7,bw=16,gap=12,n=26,tw=n*bw+(n-1)*gap,bx=(W-tw)/2;
    x.fillStyle=acc;for(var i=0;i<n;i++){seed=(seed*1103515245+12345)&0x7fffffff;var bh=30+(seed%100)*1.1;x.globalAlpha=.55+(i%3)*.15;rr(x,bx+i*(bw+gap),1650-bh/2,bw,bh,8);x.fill()}x.globalAlpha=1;
    x.fillStyle='rgba(255,255,255,.9)';x.font='700 36px '+F;x.fillText('Loopify',W/2,1810);
    x.fillStyle='rgba(255,255,255,.5)';x.font='500 28px '+F;x.fillText('Musik gratis, tanpa iklan',W/2,1856);
    return c;
  }
  function cardModal(blob,t){
    var url=URL.createObjectURL(blob),root=document.createElement('div');root.className='ud';
    root.innerHTML='<div class="udc" role="dialog" aria-modal="true"><h3>Kartu bagikan</h3><img class="sc6" alt="" src="'+url+'"><div class="udb"><button type="button" class="c">Tutup</button><button type="button" class="o">Bagikan</button></div></div>';
    function close(){document.removeEventListener('keydown',key,true);root.classList.remove('on');setTimeout(function(){root.remove();URL.revokeObjectURL(url)},230)}
    function key(e){if(e.key=='Escape'){e.stopPropagation();close()}}
    document.addEventListener('keydown',key,true);
    root.addEventListener('mousedown',function(e){if(e.target===root)close()});
    root.querySelector('.c').onclick=close;
    root.querySelector('.o').onclick=function(){
      var f=new File([blob],'loopify.png',{type:'image/png'});
      if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f],title:t.title,text:'Sedang mendengarkan '+t.title+' - '+t.artist}).catch(function(){});
      else{var a=document.createElement('a');a.href=url;a.download='loopify.png';document.body.appendChild(a);a.click();a.remove();toast('Gambar disimpan')}
    };
    (document.getElementById('app')||document.body).appendChild(root);
    requestAnimationFrame(function(){requestAnimationFrame(function(){root.classList.add('on')})});
    if(window.hap6)hap6(10);
  }
  window.shareCard=function(){
    var t=cur;if(!t){toast('Putar lagu dulu');return}
    var src='';try{src=cov(t)}catch(e){}
    var done=0;function go1(img){if(done)return;done=1;var c=drawCard(t,img);c.toBlob(function(b){if(b)cardModal(b,t);else toast('Gagal membuat kartu')},'image/png')}
    if(!src){go1(null);return}
    var im=new Image();im.crossOrigin='anonymous';im.onload=function(){go1(im)};im.onerror=function(){go1(null)};im.src=src;
    setTimeout(function(){go1(null)},4000);
  };
  var _rp=rp;
  rp=function(){_rp.apply(this,arguments);try{
    var a=$('#pl .act');if(!a||a.querySelector('[data-sc6]'))return;
    var b=document.createElement('button');b.setAttribute('data-sc6','1');b.setAttribute('aria-label','Bagikan kartu');b.setAttribute('onclick','shareCard()');
    b.innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v7a1 1 0 001 1h14a1 1 0 001-1v-7"/><path d="M16 6l-4-4-4 4"/><path d="M12 2v14"/></svg>';
    a.appendChild(b)}catch(e){}};
})();
}catch(e){console.error('[loopify] extra6.js',e)}

/* ==== extra7.js ==== */
try{
/* Loopify Patch — Rekomendasi Adaptif Suasana, Filter Chip, Pencarian Khusus Musik, & Opsi Lihat Video */
(function () {
  'use strict';

  var HIDE_CHIPS = ['video', 'pilih', 'radio', 'pop', 'rock', 'indie', 'jazz', 'edm'];

  // 1. Sembunyikan chip Video, Pilih, Radio, Pop, Rock, Indie, Jazz, EDM
  function hideUnwantedChips(root) {
    var scope = root || document;
    var chips = scope.querySelectorAll('.chip, button');
    for (var i = 0; i < chips.length; i++) {
      var el = chips[i];
      if (el.closest('#pl') || el.closest('#vo')) continue;
      var txt = (el.textContent || '').replace(/[^\w\s]/g, '').trim().toLowerCase();
      if (HIDE_CHIPS.indexOf(txt) !== -1) {
        el.style.setProperty('display', 'none', 'important');
        // Sembunyikan juga wadah .chips jika seluruh isinya adalah genre yang disembunyikan
        var parent = el.parentElement;
        if (parent && parent.classList.contains('chips')) {
          var visible = Array.prototype.filter.call(parent.children, function (c) {
            return c.style.display !== 'none';
          });
          if (!visible.length) parent.style.setProperty('display', 'none', 'important');
        }
      }
    }
  }

  // 2. Deteksi otomatis suasana lagu yang sedang diputar / terakhir diputar
  function detectCurrentMood() {
    var t = (typeof cur !== 'undefined' && cur) || (typeof hist !== 'undefined' && hist[0]) || null;
    if (!t) {
      var hr = new Date().getHours();
      if (hr >= 5 && hr < 11) return { type: 'time', value: 'morning', label: 'Pagi Cerah' };
      if (hr >= 11 && hr < 16) return { type: 'time', value: 'afternoon', label: 'Siang Santai' };
      if (hr >= 16 && hr < 21) return { type: 'time', value: 'evening', label: 'Senja & Sore' };
      return { type: 'time', value: 'night', label: 'Malam Tenang' };
    }
    var text = ((t.title || '') + ' ' + (t.artist || '')).toLowerCase();
    var bpm = Number(t.bpm || 0);

    if (/galau|sad|sedih|hurt|cry|alone|broken|ballad|slow|piano|rain|hujan|rindu|kecewa/.test(text) || (bpm > 0 && bpm < 82)) {
      return { type: 'mood', value: 'sad', label: 'Melankolis & Syahdu' };
    }
    if (/dj|remix|party|club|edm|bass|jedag|jedug|dance|disco|house|funk/.test(text) || bpm >= 122) {
      return { type: 'mood', value: 'danceable', label: 'Upbeat & Dance' };
    }
    if (/rock|metal|punk|workout|gym|energi| semangat|fast/.test(text) || (bpm >= 108 && bpm < 122)) {
      return { type: 'mood', value: 'energetic', label: 'Penuh Energi' };
    }
    if (/chill|lofi|lo-fi|akustik|acoustic|santai|relax|sleep|tidur|senja|kopi/.test(text)) {
      return { type: 'mood', value: 'relaxed', label: 'Santai & Akustik' };
    }
    return { type: 'mood', value: 'happy', label: 'Ceria & Hangat' };
  }

  // Sinkronkan pilihan suasana rekomendasi dengan lagu yang sedang diputar
  var lastSyncId = '';
  function syncMoodRecommendation() {
    var t = typeof cur !== 'undefined' ? cur : null;
    var key = t ? String(t.id || t.title) : 'init';
    if (key === lastSyncId) return;
    lastSyncId = key;

    var m = detectCurrentMood();
    if (typeof window.recPick === 'function') {
      try {
        window.recPick(m.type, m.value);
      } catch (e) {}
    } else if (typeof window.loadRec === 'function') {
      try {
        window.loadRec(m.type, m.value, true);
      } catch (e) {}
    }
  }

  // 3. Pastikan pencarian online hanya mencari musik (bukan video/radio)
  var origFetch = window.fetch;
  window.fetch = function (input, init) {
    try {
      var url = typeof input === 'string' ? input : (input && input.url) || '';
      if (url.indexOf('/api/music') !== -1) {
        var u = new URL(url, location.origin);
        var src = u.searchParams.get('src');
        if (src === 'radio' || src === 'video') {
          u.searchParams.set('src', 'all');
          u.searchParams.delete('tag');
          u.searchParams.delete('cc');
          input = u.pathname + u.search;
        }
      }
    } catch (e) {}
    return origFetch.call(this, input, init);
  };

  // Pantau perubahan DOM & pemutaran lagu
  var obs = new MutationObserver(function () {
    hideUnwantedChips(document);
  });

  function init() {
    hideUnwantedChips(document);
    if (document.body) {
      obs.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    }
    if (typeof A !== 'undefined') A.addEventListener('play', syncMoodRecommendation);
    if (typeof B !== 'undefined') B.addEventListener('play', syncMoodRecommendation);
    setTimeout(syncMoodRecommendation, 600);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
}catch(e){console.error('[loopify] extra7.js',e)}

/* ==== extra8.js ==== */
try{
/* Loopify v3.7 - Lirik berjalan di notifikasi pemutar + notifikasi sistem untuk pengingat waktu dengar.
   Dimuat setelah extra7.js. Notifikasi pemutar (layar kunci/bayangan notifikasi) digambar oleh sistem HP,
   jadi tampilannya mengikuti HP; yang bisa kita atur hanya isinya (judul, artis, cover, dan baris lirik). */
(function(){
  'use strict';
  function on(){return cfg.lyn!==false}

  /* ---------- Notifikasi sistem (hanya saat aplikasi tidak sedang dibuka) ---------- */
  function sysNotify(title,body,tag){
    try{
      var N=window.LoopifyNative;
      if(N&&typeof N.systemNotify==='function'){
        N.systemNotify(String(title||'Loopify'),String(body||''),String(tag||'loopify'));
        return;
      }
      if(!('Notification' in window)||Notification.permission!=='granted'||!navigator.serviceWorker)return;
      navigator.serviceWorker.ready.then(function(r){
        r.showNotification(title,{body:body,icon:'icon-192.png',badge:'icon-192.png',tag:tag||'loopify',renotify:true,silent:false});
      }).catch(function(){});
    }catch(e){}
  }
  function askPerm(){
    try{
      if(!('Notification' in window)||Notification.permission!=='default')return;
      Notification.requestPermission().then(function(p){if(p==='granted')toast('Notifikasi diaktifkan')}).catch(function(){});
    }catch(e){}
  }
  var _toast=toast;
  toast=function(m,img){
    _toast(m,img);
    if(document.hidden&&/^Kamu sudah mendengarkan/.test(String(m)))sysNotify('Loopify',m,'loopify-rem');
  };
  /* minta izin saat pengingat dinyalakan */
  if(typeof cfgSet==='function'){
    var _cs=cfgSet;
    cfgSet=function(k,v){_cs(k,v);if(k==='rem'&&Number(v)>0)askPerm()};
  }

  /* ---------- Lirik di notifikasi pemutar ---------- */
  var lastI=-2,lastId='';
  function setMeta(line){
    if(!('mediaSession' in navigator)||!cur||typeof MediaMetadata==='undefined')return;
    try{
      var m=navigator.mediaSession.metadata,art=m&&m.artwork&&m.artwork.length?m.artwork:[{src:'icon-512.png',sizes:'512x512',type:'image/png'}];
      navigator.mediaSession.metadata=new MediaMetadata(line
        ?{title:cur.title,artist:'♪ '+line,album:cur.artist||'Loopify',artwork:art}
        :{title:cur.title,artist:cur.artist,album:'Loopify',artwork:art});
    }catch(e){}
    try{
      var N=window.LoopifyNative;
      if(N&&N.s){var im=cur.img&&/^https?:/.test(cur.img)?cur.img:'';N.s(!(act&&act.paused),String(cur.title||''),N.lyS?String(cur.artist||''):(line?'\u266a '+line:String(cur.artist||'')),im)}
    }catch(e){}
  }
  function lyricNow(a){
    if(!on()||!cur||a!==act||cur.radio)return;
    var al=alOf(cur);
    if(!al||!al.length){
      if(lastI!==-2){lastI=-2;setMeta('')}
      return;
    }
    var ct=a.currentTime+.25,i=-1;
    for(var k=0;k<al.length;k++){if(al[k].t<=ct)i=k;else break}
    if(i===lastI&&cur.id===lastId)return;
    lastI=i;lastId=cur.id;
    setMeta(i>=0?al[i].s:'');
  }
  var _sync=syncLy;
  syncLy=function(a){_sync(a);try{lyricNow(a)}catch(e){}};

  /* ganti lagu: muat lirik otomatis supaya notifikasi bisa menampilkannya */
  var _ms=ms;
  ms=function(){
    _ms();
    lastI=-2;lastId='';
    try{if(on()&&cur&&!cur.radio&&typeof fetchLy==='function')fetchLy(cur)}catch(e){}
    /* banner "Sedang diputar" di dalam aplikasi (gaya iPhone), sekali per lagu */
    try{
      if(cfg.npn!==false&&cur&&cur.id!==bannerId){
        bannerId=cur.id;
        if(!pm&&!document.getElementById('isl'))toast('Sedang diputar: '+cur.title+(cur.artist?' - '+cur.artist:''),cur.img||undefined);
      }
    }catch(e){}
  };
  var bannerId='';

  /* ---------- Tombol "Coba notifikasi" di Profil ---------- */
  window.notifTest=function(){
    toast('Notifikasi dalam aplikasi aktif. Ini contoh banner dari Loopify.');
    try{
      var NB=window.LoopifyNative;
      if(NB&&typeof NB.systemNotify==='function'){
        /* APK: WebView tidak punya Notification API, jadi langsung lewat jembatan native */
        var okN=NB.systemNotify('Loopify','Notifikasi sistem berfungsi.','loopify-test');
        if(okN===false)toast('Notifikasi Loopify diblokir. Aktifkan lewat Pengaturan Android > Aplikasi > Loopify > Notifikasi');
        return;
      }
      if(!('Notification' in window)){toast('Browser ini tidak mendukung notifikasi sistem');return}
      if(Notification.permission==='default'){askPerm();return}
      if(Notification.permission==='denied'){toast('Notifikasi diblokir. Aktifkan lewat pengaturan situs di browser');return}
      sysNotify('Loopify','Notifikasi sistem berfungsi.','loopify-test');
    }catch(e){}
  };
  function addBtn(){
    var v=document.getElementById('v');if(!v||v.querySelector('[data-notif]'))return;
    var hs=v.querySelectorAll('h3'),h=null;
    for(var i=0;i<hs.length;i++)if(/Pengingat waktu dengar/.test(hs[i].textContent)){h=hs[i];break}
    if(!h)return;
    var sec=h.closest('.sec')||h.parentNode,box=document.createElement('div');
    box.setAttribute('data-notif','1');box.style.margin='8px 0 4px';
    box.innerHTML='<button class="btn g" style="width:100%" onclick="notifTest()">Coba notifikasi</button>';
    sec.parentNode.insertBefore(box,sec);
  }
  var vv=document.getElementById('v');
  if(vv&&window.MutationObserver)new MutationObserver(function(){addBtn()}).observe(vv,{childList:true,subtree:false});
  setTimeout(addBtn,300);
})();
}catch(e){console.error('[loopify] extra8.js',e)}

/* ==== extra9.js ==== */
try{
/* Loopify v3.8 - Beranda, mini player, Library, dan pemutar ala Spotify (pasangan extra9.css). Dimuat setelah extra8.js. */
(function(){
  'use strict';
  var E=function(s){return esc(s)};

  /* ---------- 1. Beranda ---------- */
  function greet(){var h=new Date().getHours();return h<4?'Selamat malam':h<11?'Selamat pagi':h<15?'Selamat siang':h<18?'Selamat sore':'Selamat malam'}
  function lastRes(){try{var l=ls.get('last',null);return l&&rs(l.t)||null}catch(e){return null}}
  function tiles(){
    var t=[],f=favs.length;
    t.push('<div class="sp-t" onclick="lt=\'fav\';go(\'library\')"><span class="sp-i l">♥</span><b>Lagu Disukai</b></div>');
    pls.slice(0,3).forEach(function(p,i){
      var f0=(p.tr||[]).map(rs).filter(Boolean)[0],im=p.img?{img:p.img}:(f0||{h:260+i*25});
      t.push('<div class="sp-t" onclick="openPl('+i+')"><img src="'+E(cov(im))+'" alt=""><b>'+E(p.n)+'</b></div>');
    });
    var lr=lastRes();
    if(lr&&t.length<6)t.push('<div class="sp-t" onclick="resume()"><img src="'+E(cov(lr))+'" alt=""><b>Lanjutkan: '+E(lr.title)+'</b></div>');
    if(t.length<6)t.push('<div class="sp-t" onclick="shuf=true;playAll()"><span class="sp-i r">⤮</span><b>Putar Acak</b></div>');
    if(t.length<6)t.push('<div class="sp-t" onclick="go(\'explore\')"><span class="sp-i g">↗</span><b>Trending</b></div>');
    if(t.length<6)t.push('<div class="sp-t" onclick="openV()"><span class="sp-i">▶</span><b>Video</b></div>');
    return t.slice(0,6).join('');
  }
  function sectionEnd(sec){ /* hapus judul bagian + baris daftar sesudahnya */
    var n=sec.nextElementSibling;sec.remove();
    while(n&&n.classList&&n.classList.contains('rw')){var x=n.nextElementSibling;n.remove();n=x}
  }
  function decorateHome(){
    var v=document.getElementById('v');if(!v)return;
    var home=!!v.querySelector('.hero');
    v.classList.toggle('sp-home',home);
    if(!home||v.querySelector('[data-sp]'))return;
    var hd=v.querySelector('.hd');if(!hd)return;
    var box=document.createElement('div');box.setAttribute('data-sp','1');
    var name=''; try{name=nm()}catch(e){}
    box.innerHTML='<div class="sp-hi">'+greet()+(name&&name!=='Pengguna'&&name!=='Kamu'?', '+E(name):'')+'</div><div class="sp-g">'+tiles()+'</div>';
    hd.insertAdjacentElement('afterend',box);
    /* "Terakhir Diputar" (daftar) -> "Diputar baru-baru ini" (kartu geser) */
    var hs=v.querySelectorAll('.sec h3');
    for(var i=0;i<hs.length;i++){
      var tx=hs[i].textContent.trim(),sec=hs[i].closest('.sec');
      if(tx==='Rekomendasi Suasana')hs[i].textContent='Dibuat untukmu';
      if(tx==='Terakhir Diputar'&&sec){
        var rec=hist.map(rs).filter(Boolean).slice(0,10);
        sectionEnd(sec);
        if(rec.length){
          lists.rx=rec;
          var w=document.createElement('div');
          w.innerHTML='<div class="sec"><h3>Diputar baru-baru ini</h3></div><div class="hs">'+rec.map(function(t,k){return'<div class="cd" onclick="P(\'rx\','+k+')"><img src="'+E(cov(t))+'" alt=""><b>'+E(t.title)+'</b><small>'+E(t.artist)+'</small></div>'}).join('')+'</div>';
          box.after.apply(box,Array.prototype.slice.call(w.children));
        }
        break;
      }
    }
  }
  var vv=document.getElementById('v');
  if(vv&&window.MutationObserver)new MutationObserver(function(){decorateHome()}).observe(vv,{childList:true});
  setTimeout(decorateHome,200);

  /* ---------- 2. Mini player: warna dari cover ---------- */
  var lastImg='';
  function tintMini(){
    var m=document.getElementById('mp');if(!m||!cur)return;
    var src=cur.img||'';
    if(src===lastImg)return;lastImg=src;
    if(!src||!/^(https?:|data:|blob:)/.test(src)){m.style.removeProperty('--mpc');return}
    var im=new Image();im.crossOrigin='anonymous';
    im.onload=function(){
      if(!cur||cur.img!==src)return;
      try{
        var c=document.createElement('canvas');c.width=c.height=12;var x=c.getContext('2d');x.drawImage(im,0,0,12,12);
        var d=x.getImageData(0,0,12,12).data,r=0,g=0,b=0,n=0;
        for(var i=0;i<d.length;i+=4){if(d[i+3]<200)continue;r+=d[i];g+=d[i+1];b+=d[i+2];n++}
        if(n){m.style.setProperty('--mpc','rgb('+Math.round(r/n)+','+Math.round(g/n)+','+Math.round(b/n)+')')}
      }catch(e){m.style.removeProperty('--mpc')}
    };
    im.onerror=function(){m.style.removeProperty('--mpc')};
    im.src=src;
  }
  var _rn=rn;
  rn=function(){_rn();try{tintMini()}catch(e){}};

  /* ---------- 3. Library: urutan chip ala Spotify + tab Unduhan ---------- */
  var _lib=V.library;
  V.library=function(){
    var wasDl=lt==='dl',html;
    if(wasDl){lt='fav';try{html=_lib()}finally{lt='dl'}}else html=_lib();
    var T=[['pl','Playlist'],['ar','Artis'],['sg','Lagu'],['fav','Favorit'],['dl','Unduhan'],['vd','Video']];
    var chips='<div class="chips">'+T.map(function(x){return'<span class="chip '+(lt===x[0]?'a':'')+'" onclick="lt=\''+x[0]+'\';go(\'library\')">'+x[1]+'</span>'}).join('')+'</div>';
    var i=html.indexOf('<div class="chips">');if(i<0)return html;
    var j=html.indexOf('</div>',i)+6;
    var head=html.slice(0,i)+chips,body=html.slice(j);
    if(wasDl){
      var off=songs.filter(function(s){return s.off});
      body=off.length?'<div id="sgl">'+rows('dl',(lists.dl=off),1)+'</div>':'<div class="em">Belum ada lagu yang disimpan offline. Buka pemutar, lalu ketuk ikon unduh pada lagu Audius yang diizinkan artisnya.</div>';
    }
    return head+body;
  };

  /* ---------- 4. Pemutar penuh: judul rata kiri + tombol hati di samping ---------- */
  var _rp=rp;
  rp=function(){
    _rp();
    try{
      var p=document.getElementById('pl'),t=cur;if(!p||!t)return;
      var pt=p.querySelector('.pt'),pa=p.querySelector('.pa');
      if(!pt||!pa||p.querySelector('.sp-tt'))return;
      var w=document.createElement('div');w.className='sp-tt';
      var tx=document.createElement('div');tx.className='sp-tx';
      pt.parentNode.insertBefore(w,pt);tx.appendChild(pt);tx.appendChild(pa);w.appendChild(tx);
      var b=document.createElement('button');b.className='sp-h'+(isF(t)?' on-c':'');b.setAttribute('onclick','fav()');b.setAttribute('aria-label','Favorit');
      b.innerHTML=ic('heart',26,isF(t));w.appendChild(b);
    }catch(e){}
  };
})();
}catch(e){console.error('[loopify] extra9.js',e)}

/* ==== extra10.js ==== */
try{
/* Loopify v3.9 - fitur 5-10 ala Spotify (pasangan extra10.css). Dimuat setelah extra9.js. */
(function(){
  'use strict';
  var E=function(s){return esc(s)};
  function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}

  /* ---------- gambar kartu (dipakai playlist & Wrapped) ---------- */
  function ensureImgModal(){
    var m=document.getElementById('wrimg');if(m)return m;
    m=document.createElement('div');m.id='wrimg';document.getElementById('app').appendChild(m);return m;
  }
  function showCard(canvas,name){
    canvas.toBlob(function(b){
      if(!b){toast('Gagal membuat gambar');return}
      var url=URL.createObjectURL(b),m=ensureImgModal();
      m.innerHTML='<img src="'+url+'" alt=""><div class="row"><button class="btn" id="wrimgS">Bagikan</button><button class="btn g" id="wrimgD">Simpan</button><button class="btn g" id="wrimgC">Tutup</button></div>';
      m.classList.add('on');
      document.getElementById('wrimgC').onclick=function(){m.classList.remove('on');setTimeout(function(){URL.revokeObjectURL(url)},500)};
      document.getElementById('wrimgD').onclick=function(){var a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();toast('Gambar disimpan')};
      document.getElementById('wrimgS').onclick=function(){
        try{var f=new File([b],name,{type:'image/png'});
          if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:'Loopify'}).catch(function(){});return}}catch(e){}
        document.getElementById('wrimgD').click();
      };
    },'image/png');
  }
  function loadImg(src,cb){
    if(!src){cb(null);return}
    var im=new Image(),done=0;im.crossOrigin='anonymous';
    function f(v){if(done)return;done=1;cb(v)}
    im.onload=function(){f(im)};im.onerror=function(){f(null)};im.src=src;setTimeout(function(){f(null)},3500);
  }
  function wrapTxt(x,t,mx,fs,maxW){ /* potong teks agar muat */
    x.font=fs;if(x.measureText(t).width<=maxW)return t;
    while(t.length>1&&x.measureText(t+'…').width>maxW)t=t.slice(0,-1);return t+'…';
  }

  /* ---------- 5. Antrean: seret untuk mengatur urutan + penanda + crossfade ---------- */
  var _qR=qR;
  qR=function(){
    _qR();
    try{
      var sp=document.getElementById('sp');if(!sp)return;
      var rowsEl=$$('.rw[onclick^="qGo("]',sp);if(!rowsEl.length)return;
      rowsEl.forEach(function(r){
        var i=+r.getAttribute('onclick').match(/\d+/)[0];r.setAttribute('data-qi',i);
        if(i!==qi){
          var h=document.createElement('span');h.className='q-h';h.textContent='≡';h.setAttribute('data-qh',i);h.setAttribute('aria-label','Geser');
          var b=r.querySelector('button');r.insertBefore(h,b||null);
        }
      });
      var cr=rowsEl.filter(function(r){return +r.getAttribute('data-qi')===qi})[0],nx=rowsEl.filter(function(r){return +r.getAttribute('data-qi')===qi+1})[0];
      function lb(t,before){var d=document.createElement('div');d.className='q-lb';d.textContent=t;before.parentNode.insertBefore(d,before)}
      if(cr)lb('Sedang diputar',cr);
      if(nx)lb('Berikutnya dari antrean',nx);
      /* crossfade cepat */
      var cf=cfg.cf==null?0:+cfg.cf,box=document.createElement('div');box.className='q-cf';
      box.innerHTML='<div class="q-lb" style="margin-left:0">Crossfade</div><div class="chips">'+[[0,'Mati'],[3,'3 dtk'],[5,'5 dtk'],[8,'8 dtk']].map(function(x){return'<span class="chip '+(cf==x[0]?'a':'')+'" onclick="cfgSet(\'cf\','+x[0]+');qR()">'+x[1]+'</span>'}).join('')+'</div>';
      sp.appendChild(box);
    }catch(e){}
  };
  var drag=null;
  document.addEventListener('pointerdown',function(e){
    var h=e.target.closest&&e.target.closest('.q-h');if(!h)return;
    var row=h.closest('.rw');if(!row)return;
    e.preventDefault();e.stopPropagation();
    drag={row:row,id:e.pointerId};row.classList.add('q-dg');
    try{h.setPointerCapture(e.pointerId)}catch(x){}
  },true);
  document.addEventListener('pointermove',function(e){
    if(!drag)return;e.preventDefault();
    var row=drag.row,list=row.parentNode;
    var others=$$('.rw[data-qi]',list).filter(function(r){return r!==row});
    for(var k=0;k<others.length;k++){
      var rc=others[k].getBoundingClientRect(),mid=rc.top+rc.height/2;
      if(e.clientY<mid){if(others[k].previousElementSibling!==row)list.insertBefore(row,others[k]);return}
    }
    var last=others[others.length-1];if(last&&last.nextElementSibling!==row)last.after(row);
  },{passive:false});
  function endDrag(){
    if(!drag)return;var row=drag.row;drag=null;row.classList.remove('q-dg');
    var order=$$('.rw[data-qi]',row.parentNode).map(function(r){return +r.getAttribute('data-qi')});
    var nq=order.map(function(i){return q[i]}),cu=q[qi];
    if(nq.some(function(t){return !t}))return;
    q=nq;qi=Math.max(0,q.indexOf(cu));qR();
  }
  document.addEventListener('pointerup',endDrag,true);document.addEventListener('pointercancel',endDrag,true);

  /* ---------- 6/9. Pemutar: tombol "Mirip lagu ini" ---------- */
  var _rp=rp;
  rp=function(){
    _rp();
    try{
      var p=document.getElementById('pl'),t=cur;if(!p||!t||p.querySelector('.q-sim'))return;
      if(t.loc||t.radio||t.yt||(t.rec&&!t.url))return;
      var act=p.querySelector('.act');if(!act)return;
      var b=document.createElement('button');b.className='btn g q-sim';b.textContent='✨ Mirip lagu ini';b.setAttribute('onclick','autoRadio(1)');
      act.after(b);
    }catch(e){}
  };

  /* ---------- 8. Kartu bagikan playlist ---------- */
  window.plCard=function(i){
    var p=pls[i];if(!p)return;
    var tr=p.tr.map(rs).filter(Boolean);
    if(!tr.length){toast('Playlist masih kosong');return}
    toast('Membuat kartu…');
    var srcs=(p.img?[p.img]:[]).concat(tr.map(function(t){return t.img}).filter(Boolean)).slice(0,4),imgs=[],n=0;
    function done(){
      var W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d');
      var hue=hh(p.n),g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'hsl('+hue+',70%,34%)');g.addColorStop(1,'hsl('+((hue+50)%360)+',75%,14%)');x.fillStyle=g;x.fillRect(0,0,W,H);
      var S=520,X=(W-S)/2,Y=110;
      x.save();x.beginPath();x.rect(X,Y,S,S);x.clip();
      var ok=imgs.filter(Boolean);
      if(ok.length>=4){ok.slice(0,4).forEach(function(im,k){x.drawImage(im,X+(k%2)*S/2,Y+Math.floor(k/2)*S/2,S/2,S/2)})}
      else if(ok.length){x.drawImage(ok[0],X,Y,S,S)}
      else{var gg=x.createLinearGradient(X,Y,X+S,Y+S);gg.addColorStop(0,'hsl('+hue+',80%,55%)');gg.addColorStop(1,'hsl('+((hue+60)%360)+',70%,30%)');x.fillStyle=gg;x.fillRect(X,Y,S,S);x.fillStyle='rgba(255,255,255,.9)';x.font='700 200px sans-serif';x.textAlign='center';x.fillText('♪',W/2,Y+S/2+70)}
      x.restore();
      x.fillStyle='#fff';x.textAlign='left';
      x.font='800 64px sans-serif';x.fillText(wrapTxt(x,p.n,0,'800 64px sans-serif',W-160),80,Y+S+110);
      x.font='400 32px sans-serif';x.fillStyle='rgba(255,255,255,.75)';x.fillText(p.tr.length+' lagu',80,Y+S+160);
      x.font='600 36px sans-serif';
      tr.slice(0,5).forEach(function(t,k){
        x.fillStyle='rgba(255,255,255,.55)';x.fillText(String(k+1),80,Y+S+240+k*62);
        x.fillStyle='#fff';x.fillText(wrapTxt(x,t.title+' - '+t.artist,0,'600 36px sans-serif',W-240),140,Y+S+240+k*62);
      });
      x.textAlign='center';x.font='700 34px sans-serif';x.fillStyle='rgba(255,255,255,.9)';x.fillText('Loopify',W/2,H-50);
      showCard(c,'loopify-playlist.png');
    }
    if(!srcs.length)done();else srcs.forEach(function(s,k){loadImg(s,function(im){imgs[k]=im;if(++n===srcs.length)done()})});
  };
  var _op=openPl;
  openPl=function(i,keep){
    _op(i,keep);
    try{var sp=document.getElementById('sp'),b=sp&&sp.querySelector('[onclick^="plShare("]');
      if(b&&!sp.querySelector('[data-pc]')){var k=document.createElement('button');k.className='btn g';k.setAttribute('data-pc','1');k.setAttribute('onclick','plCard('+i+')');k.textContent='Kartu';b.after(k)}}catch(e){}
  };

  /* ---------- 9. Daily Mix ---------- */
  var dmCache={};
  function dayKey(){var d=new Date();return d.getFullYear()+'-'+d.getMonth()+'-'+d.getDate()}
  function seeded(a,seed){ /* acak stabil per hari */
    var s=0;for(var i=0;i<seed.length;i++)s=(s*31+seed.charCodeAt(i))>>>0;
    function r(){s=(s*1664525+1013904223)>>>0;return s/4294967296}
    a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a;
  }
  function topArtists(){
    return Object.keys(stt.ar||{}).map(function(n){return{n:n,s:+stt.ar[n]||0}}).filter(function(x){return x.s>20&&x.n&&x.n!=='Tidak diketahui'}).sort(function(a,b){return b.s-a.s}).slice(0,3).map(function(x){return x.n});
  }
  function mixes(){
    var ar=topArtists();if(!ar.length)return[];
    var n=Math.min(3,ar.length),out=[];
    for(var i=0;i<n;i++){var a=[ar[i]];if(ar.length>1)a.push(ar[(i+1)%ar.length]);out.push(a)}
    return out;
  }
  function localFor(artists){
    var m=known(),res=[];
    m.forEach(function(t){if(t&&!t.yt&&!t.radio&&artists.indexOf(t.artist)>=0)res.push(t)});return res;
  }
  window.dmOpen=function(k){
    var mx=mixes()[k];if(!mx)return;
    var key=dayKey()+':'+k+':'+mx.join('|');
    function show(list){
      lists.dm=list;
      sub(shd('Daily Mix '+(k+1))+'<small style="display:block;margin:0 4px 10px;color:var(--mu)">'+E(mx.join(', '))+' dan lagu serupa</small>'+(list.length?'<button class="btn" onclick="play(lists.dm,0);openP()">▶ Putar</button><div style="height:8px"></div>'+rows('dm',list):'<div class="em">Belum ada lagu.</div>'));
    }
    if(dmCache[key]){show(dmCache[key]);return}
    var loc=localFor(mx);
    sub(shd('Daily Mix '+(k+1))+'<div class="em">Menyiapkan mix…</div>');
    Promise.all(mx.map(function(a){return ytSearch(a).catch(function(){return[]})})).then(function(rs2){
      var seen={},all=[];
      loc.concat([].concat.apply([],rs2).map(function(x){x.h=hh(x.title);return x})).forEach(function(t){if(t&&t.id!=null&&!seen[t.id]){seen[t.id]=1;all.push(t)}});
      dmCache[key]=seeded(all,key).slice(0,30);show(dmCache[key]);
    });
  };
  function addMixes(v){
    if(v.querySelector('[data-dm]')||cfg.dmx===false)return;
    var mx=mixes();if(!mx.length)return;
    var tr=null;$$('.sec h3',v).forEach(function(h){if(h.textContent.trim()==='Trending')tr=h.closest('.sec')});
    var w=document.createElement('div');w.setAttribute('data-dm','1');
    var m=known();
    w.innerHTML='<div class="sec"><h3>Daily Mix</h3></div><div class="hs">'+mx.map(function(a,k){
      var f=null;m.forEach(function(t){if(!f&&t&&a.indexOf(t.artist)>=0&&t.img)f=t});
      var im=f?'<img src="'+E(f.img)+'" alt="">':'',hue=hh(a[0]);
      return'<div class="dm-cd" onclick="dmOpen('+k+')"><div class="dm-cv" style="background:linear-gradient(135deg,hsl('+hue+',70%,45%),hsl('+((hue+60)%360)+',70%,22%))">'+im+'<span>Daily Mix '+(k+1)+'</span></div><small>'+E(a.join(', '))+'</small></div>';
    }).join('')+'</div>';
    if(tr)tr.parentNode.insertBefore(w,tr);else v.appendChild(w);
  }

  /* ---------- 10. Wrapped ---------- */
  function wrData(){
    var SS=(window.wrSrc&&window.wrSrc(window.wrPeriod||'all'))||stt;
    var mm=known(),tot=+SS.tot||0;
    var songs2=Object.keys(SS.pl||{}).map(function(id){var v=SS.pl[id],o=v&&typeof v==='object'?v:{s:+v||0},t=mm.get(id);return{n:(t&&t.title)||o.t||id,a:(t&&t.artist)||o.a||'',s:+o.s||0,c:o.n||0}}).filter(function(x){return x.s>5}).sort(function(a,b){return b.s-a.s}).slice(0,5);
    var arts=Object.keys(SS.ar||{}).map(function(n){return{n:n,s:+SS.ar[n]||0}}).filter(function(x){return x.s>5}).sort(function(a,b){return b.s-a.s}).slice(0,5);
    return{tot:tot,min:Math.round(tot/60),songs:songs2,arts:arts};
  }
  var WRC=[['#ff5f7e','#8b5cf6'],['#12b886','#2d8bff'],['#f59f00','#ff5f7e'],['#7048e8','#15aabf'],['#e64980','#f76707']];
  function wrSlides(d){
    var s=[];
    s.push('<h2>Loopify Wrapped</h2><p>Rangkuman dengarmu · '+(window.wrLabel?window.wrLabel(window.wrPeriod||'all'):'sepanjang waktu')+'</p><div class="big">'+d.min+'</div><p>menit mendengarkan musik'+(d.min>=60?' (sekitar '+(d.tot/3600).toFixed(1)+' jam)':'')+'</p>');
    if(d.songs[0])s.push('<p>Lagu nomor 1-mu</p><h2>'+E(d.songs[0].n)+'</h2><p>'+E(d.songs[0].a)+'</p><div class="big">'+Math.max(1,Math.round(d.songs[0].s/60))+'</div><p>menit diputar'+(d.songs[0].c?' · '+(+d.songs[0].c||0)+'x diputar':'')+'</p>');
    if(d.songs.length)s.push('<h2>5 lagu teratasmu</h2><div class="wr-l">'+d.songs.map(function(x,i){return'<div><em>'+(i+1)+'</em><span>'+E(x.n)+'<small>'+E(x.a)+'</small></span></div>'}).join('')+'</div>');
    if(d.arts.length)s.push('<p>Artis yang paling sering kamu dengar</p><h2>'+E(d.arts[0].n)+'</h2><div class="wr-l">'+d.arts.map(function(x,i){return'<div><em>'+(i+1)+'</em><span>'+E(x.n)+'<small>'+Math.max(1,Math.round(x.s/60))+' menit</small></span></div>'}).join('')+'</div>');
    try{if(window.wrExtra)window.wrExtra(d,s)}catch(e){}
    s.push('<h2>Terima kasih sudah mendengarkan.</h2><p>Terus putar, terus temukan lagu baru.</p><button class="wr-btn" onclick="wrShare()">Bagikan ringkasan</button>');
    return s;
  }
  var wrS=[],wrI=0;
  function wrShow(){
    var w=document.getElementById('wr');if(!w)return;
    var c=WRC[wrI%WRC.length];
    w.style.background='linear-gradient(160deg,'+c[0]+','+c[1]+')';
    w.innerHTML='<div class="wr-bar">'+wrS.map(function(_,k){return'<i class="'+(k<wrI?'d':k===wrI?'a':'')+'"></i>'}).join('')+'</div><button class="wr-x" onclick="wrClose()" aria-label="Tutup">✕</button><div class="wr-s">'+wrS[wrI]+'</div><div class="wr-t"><b onclick="wrGo(-1)"></b><b onclick="wrGo(1)"></b></div>';
  }
  window.wrGo=function(d){var n=wrI+d;if(n<0)return;if(n>=wrS.length){wrClose();return}wrI=n;wrShow()};
  window.wrClose=function(){var w=document.getElementById('wr');if(w)w.classList.remove('on')};
  window.wrOpen=function(p){
    window.wrPeriod=p||'all';
    var d=wrData();if(d.tot<60){toast(window.wrPeriod==='all'?'Dengarkan beberapa lagu dulu, lalu buka Wrapped':'Belum ada data untuk periode ini. Data bulanan mulai dihitung sejak pembaruan ini');return}
    var w=document.getElementById('wr');if(!w){w=document.createElement('div');w.id='wr';document.getElementById('app').appendChild(w)}
    wrS=wrSlides(d);wrI=0;wrShow();w.classList.add('on');
  };
  window.wrShare=function(){
    var d=wrData(),W=1080,H=1920,c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d');
    var g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#ff5f7e');g.addColorStop(.55,'#8b5cf6');g.addColorStop(1,'#2d8bff');x.fillStyle=g;x.fillRect(0,0,W,H);
    x.fillStyle='#fff';x.textAlign='left';
    x.font='800 84px sans-serif';x.fillText('Loopify Wrapped',80,200);
    x.font='400 40px sans-serif';x.fillStyle='rgba(255,255,255,.85)';x.fillText('Rangkuman dengarmu · '+(window.wrLabel?window.wrLabel(window.wrPeriod||'all'):'sepanjang waktu'),80,262);
    x.fillStyle='#fff';x.font='800 190px sans-serif';x.fillText(String(d.min),80,520);
    x.font='400 42px sans-serif';x.fillText('menit mendengarkan',80,584);
    x.font='700 46px sans-serif';x.fillText('Lagu teratas',80,720);
    d.songs.forEach(function(t,k){x.font='700 44px sans-serif';x.fillStyle='rgba(255,255,255,.6)';x.fillText(String(k+1),80,800+k*86);x.fillStyle='#fff';x.fillText(wrapTxt(x,t.n,0,'700 44px sans-serif',W-240),150,800+k*86)});
    x.font='700 46px sans-serif';x.fillStyle='#fff';x.fillText('Artis teratas',80,1290);
    d.arts.forEach(function(t,k){x.font='700 44px sans-serif';x.fillStyle='rgba(255,255,255,.6)';x.fillText(String(k+1),80,1370+k*86);x.fillStyle='#fff';x.fillText(wrapTxt(x,t.n,0,'700 44px sans-serif',W-240),150,1370+k*86)});
    try{if(window.wrPosterX)window.wrPosterX(x,W,H,d)}catch(e){}
    x.textAlign='center';x.font='700 40px sans-serif';x.fillText('Loopify',W/2,H-70);
    showCard(c,'loopify-wrapped.png');
  };
  function addWrapped(v){
    if(v.querySelector('[data-wr]'))return;
    var h1=v.querySelector('h1');if(!h1||h1.textContent.trim()!=='Profil')return;
    var first=v.querySelector('.pcard');if(!first)return;
    var d=document.createElement('div');d.className='wr-c';d.setAttribute('data-wr','1');d.setAttribute('onclick',"wrOpen('all')");
    d.innerHTML='<span class="wr-e">✨</span><div><b>Loopify Wrapped</b><br><small>Lihat rangkuman dengarmu</small><div class="wr-p"><span onclick="event.stopPropagation();wrOpen(\'w0\')">Minggu ini</span><span onclick="event.stopPropagation();wrOpen(\'m0\')">Bulan ini</span><span onclick="event.stopPropagation();wrOpen(\'m1\')">Bulan lalu</span><span onclick="event.stopPropagation();wrOpen(\'y0\')">Tahun ini</span><span onclick="event.stopPropagation();wrOpen(\'all\')">Semua</span></div></div>';
    first.after(d);
  }

  /* ---------- pengamat halaman ---------- */
  function deco(){var v=document.getElementById('v');if(!v)return;try{if(v.querySelector('.hero'))addMixes(v);addWrapped(v)}catch(e){}}
  var vv=document.getElementById('v');
  if(vv&&window.MutationObserver)new MutationObserver(function(){setTimeout(deco,0)}).observe(vv,{childList:true});
  setTimeout(deco,300);
})();
}catch(e){console.error('[loopify] extra10.js',e)}

/* ==== extra14.js ==== */
try{
/* Loopify v4.3 - Putar otomatis lagu berikutnya (autoplay) saat antrean habis, untuk semua jenis lagu.
   Menggantikan autoRadio bawaan yang hanya jalan untuk lagu online dan hanya mencari di Audius.
   - Lagu online : cari lagu serupa (artis, lalu judul) dari semua sumber.
   - Video       : cari video serupa dan putar sebagai antrean video.
   - Lagu lokal  : lanjut ke lagu lain di perangkat (acak).
   Bisa dimatikan lewat Pengaturan > "Putar otomatis serupa". Dimuat setelah extra13.js. */
(function(){
  'use strict';
  var busy=0;
  function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var k=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[k];a[k]=t}return a}
  function usable(n){return n&&!/^(Tidak diketahui|Lagu Saya|YouTube|Internet Archive|Various Artists)$/i.test(String(n).trim())}
  function clean(t){return String(t||'').replace(/\(.*?\)|\[.*?\]|official|video|lyrics?|lirik|audio|mv/ig,' ').replace(/\s+/g,' ').trim()}
  async function onlineSearch(q,skip){
    var r=await fetch('/api/music?src=all&q='+encodeURIComponent(q));
    if(!r.ok)return[];
    return arrOf(await r.json()).filter(function(x){return x&&x.url&&!skip[x.id]}).map(function(x){return Object.assign({},x,{h:hh(x.title)})});
  }
  autoRadio=async function(force){
    var t=cur;
    if(!t||t.radio||busy)return;
    if(!force&&cfg.ar===false)return;
    if(t.rec&&!t.url)return;
    busy=1;
    try{
      var skip={};skip[t.id]=1;(q||[]).forEach(function(x){if(x)skip[x.id]=1});
      if(t.loc){
        var l=shuffle(songs.filter(function(s){return s&&!skip[s.id]})).slice(0,30);
        if(!l.length)return;
        if(!force&&cur!==t)return;
        toast('Memutar lagu berikutnya dari koleksimu…');
        play(l,0);return;
      }
      if(!t.loc){
        toast('Memutar video serupa…');
        /* YouTube Music dulu: lagu terkait asli tanpa kuota API */
        try{
          var yu=t.yt?'/api/ytm?related='+encodeURIComponent(vidOf(t)):'/api/ytm?like='+encodeURIComponent((usable(t.artist)?t.artist+' ':'')+clean(t.title));
          var rr=await fetch(yu);
          if(rr.ok){var aa=await rr.json();
            if(Array.isArray(aa)){var ym=aa.filter(function(x){return x&&x.id&&!skip['y'+x.id]&&!skip[x.id]}).map(function(x){return mkV(x.id,x.title,x.artist)});
              if(ym.length>=3){if(!force&&cur!==t)return;playV(ym.slice(0,15),0,1);return}}}
        }catch(e){}
        var yq=(usable(t.artist)?t.artist+' ':'')+clean(t.title);
        var v=(await ytSearch(yq)).filter(function(x){return !skip[x.id]});
        if(!force&&cur!==t)return;
        if(v.length)playV(shuffle(v.slice(0,12)).slice(0,10),0,1);
        return;
      }
      toast('Memutar lagu serupa…');
      var queries=[];
      if(usable(t.artist))queries.push(t.artist);
      if(clean(t.title))queries.push(clean(t.title));
      var a=[];
      for(var i=0;i<queries.length&&!a.length;i++){try{a=await onlineSearch(queries[i],skip)}catch(e){}}
      if(!a.length||(!force&&cur!==t))return;
      play(shuffle(a).slice(0,15),0);
    }catch(e){}
    finally{busy=0}
  };
})();
}catch(e){console.error('[loopify] extra14.js',e)}

/* ==== extra15.js ==== */
try{
/* Loopify v4.5 - Dynamic Island: notifikasi "sedang diputar" gaya iPhone, interaktif.
   - Lagu ganti/mulai : pil membesar (foto penyanyi, judul, lirik berjalan, seekbar, prev/play/next), lalu mengecil sendiri.
   - Pil kecil        : foto + equalizer animasi. Ketuk untuk membuka, tahan untuk putar/jeda.
   - Lirik            : tersinkron (LRC) dengan baris aktif di tengah, ketuk baris = lompat. Lirik biasa bergulir mengikuti progres.
   - Foto             : cover asli lagu; kalau tidak ada / video YouTube, dicari foto yang cocok dengan penyanyi (iTunes), lalu inisial penyanyi.
   - Ringan           : animasi hanya transform/opacity, update progres via requestAnimationFrame hanya saat terbuka dan memutar.
   Mati lewat cfg.npn=false. Dimuat setelah extra14.js. */
(function(){
  'use strict';
  if(typeof document==='undefined')return;
  var app=document.getElementById('app');if(!app)return;
  var isl=document.createElement('div');isl.id='isl';
  var SV={prev:'<svg viewBox="0 0 24 24"><path d="M6 6h2v12H6zM9.5 12 18 18V6z"/></svg>',next:'<svg viewBox="0 0 24 24"><path d="M16 6h2v12h-2zM6 18l8.5-6L6 6z"/></svg>',
    play:'<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',pause:'<svg viewBox="0 0 24 24"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>',
    ly:'<svg viewBox="0 0 24 24"><path d="M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H8l-4 4V5a1 1 0 0 1 1-1zm3 4v2h10V8zm0 4v2h7v-2z"/></svg>'};
  var EQ='<span class="eq"><i></i><i></i><i></i><i></i></span>';
  isl.innerHTML='<div class="bgc"><img alt="" id="islbg" decoding="async"></div><div class="ic"><img alt="" id="islc" decoding="async">'+EQ+'</div>'+
    '<div class="ex"><div class="tp"><img alt="" id="islc2" decoding="async"><div class="tt"><b><span class="mq" id="islt"></span></b><span id="isla"></span></div>'+EQ+'</div>'+
    '<div class="ly" id="islly"><div class="lst" id="isllst"></div><div class="lm" id="islm"></div></div>'+
    '<div class="sk"><em id="islct">0:00</em><div class="bar" id="islb"><u id="islu"></u></div><em id="isldu">0:00</em></div>'+
    '<div class="cb"><span></span><button id="islp" aria-label="Sebelumnya">'+SV.prev+'</button><button class="pp" id="islpp" aria-label="Putar atau jeda"><span class="i1">'+SV.play+'</span><span class="i2">'+SV.pause+'</span></button><button id="islnx" aria-label="Berikutnya">'+SV.next+'</button><button class="lb on" id="islly2" aria-label="Tampilkan lirik">'+SV.ly+'</button></div></div>';
  app.appendChild(isl);
  var $i=function(id){return document.getElementById(id)};
  var el={bg:$i('islbg'),c:$i('islc'),c2:$i('islc2'),t:$i('islt'),a:$i('isla'),ly:$i('islly'),lst:$i('isllst'),lm:$i('islm'),u:$i('islu'),ct:$i('islct'),du:$i('isldu'),bar:$i('islb'),lb:$i('islly2')};
  var started=0,big=false,hideT=0,lastId=null,lastTitle='',drag=0,dragRatio=0,lpT=0,lpFired=0,sx=0,sy=0,moved=0,raf=0,isPl=false,isShow=false,gone=0,vt=0;
  var lastR=-1,lastS=-1,lastD='',lyKey='',lyMode='',lyEls=[],lyT=[],lyI=-2,lyY=-1,lyOn=true;
  try{lyOn=localStorage.getItem('ma_isl_ly')!=='0'}catch(e){}
  el.lb.classList.toggle('on',lyOn);
  var fmt=function(s){return(typeof f2==='function')?f2(s):'0:00'};
  function enabled(){try{return cfg.npn!==false}catch(e){return true}}
  function vib(n){try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}}
  function playing(){try{return !!(cur&&act&&!act.paused)}catch(e){return false}}
  function playerOpen(){var ids=['pl','vo','kr','sp','dr'];
    for(var i=0;i<ids.length;i++){var e=document.getElementById(ids[i]);if(e&&e.classList.contains('on'))return true}return false}

  /* ---------- foto sesuai penyanyi ---------- */
  var ART_KEY='ma_isl_art',artC={},artNeg={};
  try{artC=JSON.parse(localStorage.getItem(ART_KEY)||'{}')||{}}catch(e){artC={}}
  function saveArt(){try{var k=Object.keys(artC);if(k.length>160){k.slice(0,40).forEach(function(x){delete artC[x]})}localStorage.setItem(ART_KEY,JSON.stringify(artC))}catch(e){}}
  var BAD=/^(Lagu Saya|Link kustom|Tidak diketahui|Radio|YouTube|Internet Archive|Various Artists|Unknown( Artist)?)$/i;
  function norm(s){return String(s||'').toLowerCase().replace(/\(.*?\)|\[.*?\]/g,' ').replace(/\b(official|lyrics?|lirik|video|music|audio|mv|hd|hq|klip|feat|ft|topic|vevo)\b/g,' ').replace(/[^a-z0-9À-￿ ]+/g,' ').replace(/\s+/g,' ').trim()}
  function who(t){
    var ti=String(t.title||''),ar=String(t.artist||'').replace(/\s*-\s*Topic$/i,'').replace(/VEVO$/i,'').trim();
    if(BAD.test(ar))ar='';
    if(t.yt||!ar){
      var z=ti.replace(/\(.*?\)|\[.*?\]/g,' ').replace(/\s+/g,' ').trim(),m=z.split(/\s[-–—|]\s/);
      if(m.length>1){ar=m[0].trim();ti=m.slice(1).join(' ').trim()}
    }
    return{a:ar,t:ti}
  }
  function initials(name){
    var n=String(name||'').trim()||'♪',w=n.split(/\s+/).filter(Boolean),s=(w.length>1?w[0].charAt(0)+w[1].charAt(0):n.slice(0,2)).toUpperCase().replace(/[&<>"']/g,''),h=0;
    for(var i=0;i<n.length;i++)h=(h*31+n.charCodeAt(i))%360;
    var svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl('+h+',70%,56%)"/><stop offset="1" stop-color="hsl('+((h+50)%360)+',70%,34%)"/></linearGradient></defs><rect width="96" height="96" fill="url(#g)"/><text x="48" y="61" font-family="Sora,Arial,sans-serif" font-size="38" font-weight="700" text-anchor="middle" fill="#fff">'+s+'</text></svg>';
    return 'data:image/svg+xml;utf8,'+encodeURIComponent(svg)
  }
  var coverSrc='';
  function setCover(src,fb){
    if(src===coverSrc)return;coverSrc=src;
    [el.c,el.c2,el.bg].forEach(function(im){im.onerror=function(){this.onerror=null;this.src=fb};im.src=src});
  }
  async function itunes(term,entity){
    var ctl=typeof AbortController==='function'?new AbortController():null,to=setTimeout(function(){try{ctl&&ctl.abort()}catch(e){}},7000);
    try{
      var r=await fetch('https://itunes.apple.com/search?media=music&limit=8&entity='+entity+'&term='+encodeURIComponent(term),ctl?{signal:ctl.signal}:{});
      if(!r.ok)return null;var j=await r.json();return j.results||[];
    }catch(e){return null}finally{clearTimeout(to)}
  }
  function pickArt(rs,a,ti){
    var na=norm(a),nt=norm(ti),best=null;
    for(var i=0;i<(rs||[]).length;i++){
      var r=rs[i],ra=norm(r.artistName),rt=norm(r.trackName||r.collectionName);
      var am=!!(na&&ra&&(ra.indexOf(na)>=0||na.indexOf(ra)>=0)),tm=!!(nt&&rt&&(rt.indexOf(nt)>=0||nt.indexOf(rt)>=0));
      if(na?am:tm){if(!best)best=r;if(am&&tm){best=r;break}}
    }
    var u=best&&best.artworkUrl100;
    return(u&&/^https:\/\/[^\/]*mzstatic\.com\//.test(u))?u.replace(/\/\d+x\d+bb\.(jpg|png)/,'/600x600bb.$1'):'';
  }
  async function findArt(w,key,id){
    var u='',rs=await itunes((w.a+' '+w.t).trim(),'song');
    if(rs===null)return;                                   /* jaringan gagal: coba lagi lain waktu */
    u=pickArt(rs,w.a,w.t);
    if(!u&&w.a){rs=await itunes(w.a,'album');if(rs===null)return;u=pickArt(rs,w.a,'')}
    if(!u){artNeg[key]=1;return}
    artC[key]=u;saveArt();
    if(cur&&cur.id===id)setCover(u,initials(w.a||w.t));
  }
  function coverFor(t){
    var w=who(t),key=norm(w.a)+'|'+norm(w.t),fb=initials(w.a||t.artist||t.title);
    var real=t.img&&!/icon-(192|512)|maskable/.test(t.img)&&!t.yt;
    if(real){setCover(t.img,fb);return}
    if(artC[key]){setCover(artC[key],fb);return}
    setCover((t.yt&&t.img)?t.img:fb,fb);                    /* sementara: thumbnail video / inisial penyanyi */
    if(artNeg[key]||(!w.a&&!w.t)||t.radio)return;
    findArt(w,key,t.id).catch(function(){});
  }

  /* ---------- lirik ---------- */
  function lyState(t){
    if(t.radio)return'none';
    var L=lyc[t.id];if(L)return isLrc(L)?'sync':'plain';
    try{return lyS[t.id]==='none'?'none':'load'}catch(e){return'load'}
  }
  function buildLy(t,mode,L){
    el.lst.textContent='';lyEls=[];lyT=[];lyI=-2;lyY=-1;el.lst.style.transform='translate3d(0,0,0)';
    var frag=document.createDocumentFragment(),lines=[];
    if(mode==='sync'){var al=alOf(t)||[];al.forEach(function(x){lines.push(x.s||'♪');lyT.push(x.t)})}
    else lines=String(L).split(/\r?\n/).map(function(s){return s.trim()}).filter(Boolean).slice(0,300);
    lines.forEach(function(s,i){var p=document.createElement('p');p.textContent=s;p.setAttribute('data-i',i);frag.appendChild(p);lyEls.push(p)});
    el.lst.appendChild(frag);
    el.ly.classList.toggle('pn',mode==='plain');
  }
  function setLine(i){
    if(i===lyI)return;
    if(lyI>=0&&lyEls[lyI])lyEls[lyI].classList.remove('c');
    lyI=i;
    if(i>=0&&lyEls[i]){var p=lyEls[i];p.classList.add('c');el.lst.style.transform='translate3d(0,'+(-(p.offsetTop+p.offsetHeight/2-54))+'px,0)'}
    else el.lst.style.transform='translate3d(0,0,0)';
  }
  function syncLy(){
    var t=cur;if(!t)return;
    try{if(!t.radio&&!lyTry[t.id]&&typeof fetchLy==='function')fetchLy(t)}catch(e){}
    var st=lyState(t),L=lyc[t.id]||'',key=t.id+'|'+st+'|'+L.length;
    if(key!==lyKey){
      lyKey=key;lyMode=st;
      if(st==='sync'||st==='plain')buildLy(t,st,L);else{el.lst.textContent='';lyEls=[];lyT=[];lyI=-2}
      el.lm.textContent=st==='load'?'Memuat lirik…':(st==='none'?'Lirik tidak tersedia':'');
    }
    var nl=!(lyOn&&st!=='none');
    if(isl.classList.contains('nl')!==nl)isl.classList.toggle('nl',nl);
  }

  /* ---------- buka / tutup ---------- */
  function expand(auto){
    if(big)return;big=true;isl.classList.add('big');vib(10);
    lastR=-1;lastS=-1;lastD='';lyI=-2;marquee();arm(auto?5200:8000);upd();kick();
  }
  function stay(){clearTimeout(vt);if(isShow)vt=setTimeout(hideIsl,8000)}
  function hideIsl(){if(drag){stay();return}gone=1;collapse();slow()}
  function collapse(){if(!big)return;big=false;isl.classList.remove('big');clearTimeout(hideT)}
  function arm(ms){clearTimeout(hideT);hideT=setTimeout(function(){if(drag){arm(2000);return}collapse()},ms)}
  function marquee(){
    var m=el.t;m.classList.remove('run');m.style.removeProperty('--mx');
    setTimeout(function(){var w=m.parentNode.clientWidth,s=m.scrollWidth;if(s>w+2){m.style.setProperty('--mx',-(s-w+40)+'px');m.classList.add('run')}},560);
  }
  function setTrack(){
    var t=cur;if(!t)return;
    coverFor(t);
    var ti=t.title||'Tanpa judul';
    el.t.textContent=ti;el.a.textContent=who(t).a||t.artist||(t.radio?'Radio':'Loopify');
    isl.title=ti;lastTitle=ti;lyKey='';if(big)marquee();
  }

  /* ---------- update (progres + lirik) ---------- */
  function upd(){
    var a=act;if(!big||!a||!cur)return;
    var c=a.currentTime||0,d=a.duration,live=!!cur.radio||!(d>0&&isFinite(d));
    if(isl.classList.contains('live')!==live)isl.classList.toggle('live',live);
    if(!drag){
      var r=live?0:Math.min(1,c/d);
      if(Math.abs(r-lastR)>.0004){lastR=r;el.u.style.transform='scaleX('+r+')'}
      var s=Math.floor(c);if(s!==lastS){lastS=s;el.ct.textContent=fmt(c)}
      var ds=cur.radio?'LIVE':fmt(d);if(ds!==lastD){lastD=ds;el.du.textContent=ds}
    }
    if(lyMode==='sync'&&lyT.length){
      var ct=c+.25,i=lyI<0?-1:lyI;
      if(i>=0&&lyT[i]>ct)i=-1;
      while(i+1<lyT.length&&lyT[i+1]<=ct)i++;
      setLine(i);
    }else if(lyMode==='plain'&&lyEls.length&&!live){
      var y=Math.round(Math.min(1,c/d)*Math.max(0,el.lst.scrollHeight-100));
      if(y!==lyY){lyY=y;el.lst.style.transform='translate3d(0,'+(-y)+'px,0)'}
    }
  }
  function frame(){raf=0;if(!big||document.hidden||BG())return;upd();if(playing())raf=requestAnimationFrame(frame)}
  function kick(){if(!raf&&big&&!document.hidden&&!BG()&&playing())raf=requestAnimationFrame(frame)}

  /* ---------- sinkron ringan (status, ganti lagu) ---------- */
  function BG(){return document.documentElement.classList.contains('bg')}
  function slow(){
    if(document.hidden||BG())return;
    if(!started&&cur&&playing())started=1;
    var on=!!(enabled()&&started&&cur);
    if(on&&(cur.id!==lastId||(cur.title||'Tanpa judul')!==lastTitle))gone=0;
    var vis=on&&!playerOpen()&&!gone;
    if(vis!==isShow){isShow=vis;if(vis)stay();isl.classList.toggle('show',vis);document.body.classList.toggle('isl-on',vis)}
    if(!on){if(big)collapse();return}
    if(!vis&&big)collapse();
    var p=playing();if(p!==isPl){isPl=p;isl.classList.toggle('pl',p)}
    if(cur.id!==lastId||(cur.title||'Tanpa judul')!==lastTitle){lastId=cur.id;setTrack();if(vis){expand(true);stay()}}
    syncLy();
    if(big){upd();kick()}
  }
  setInterval(slow,400);
  document.addEventListener('visibilitychange',function(){if(!document.hidden)slow()});
  function onPlay(){started=1;slow()}
  try{[A,B].forEach(function(a){a.addEventListener('play',onPlay);a.addEventListener('pause',slow)})}catch(e){}
  var _ms=window.ms;
  if(typeof _ms==='function'){window.ms=function(){var r=_ms.apply(this,arguments);if(cur&&(playing()||cur.yt))started=1;setTimeout(slow,60);return r}}

  /* ---------- interaksi ---------- */
  function press(e){
    if(e.target.closest('button')||e.target.closest('#islb'))return;
    var p=e.touches?e.touches[0]:e;sx=p.clientX;sy=p.clientY;moved=0;lpFired=0;
    if(!big){lpT=setTimeout(function(){lpFired=1;vib(14);try{toggle()}catch(e){}isl.classList.remove('pop');void isl.offsetWidth;isl.classList.add('pop');setTimeout(slow,120)},520)}
  }
  function mv(e){var p=e.touches?e.touches[0]:e;if(Math.abs(p.clientX-sx)+Math.abs(p.clientY-sy)>8){moved=1;clearTimeout(lpT)}}
  function rel(e){
    clearTimeout(lpT);
    var tg=e.target;
    if(tg.closest&&(tg.closest('button')||tg.closest('#islb')||tg.closest('#islly')))return;
    var p=(e.changedTouches&&e.changedTouches[0])||e,dy=p.clientY-sy;
    if(lpFired){lpFired=0;return}
    if(big){
      if(moved&&dy<-24){collapse();return}
      if(!moved){if(tg.closest('.tp')){collapse();try{openP()}catch(x){}}else arm(8000)}
    }else if(!moved||dy>16){expand(false)}
  }
  isl.addEventListener('touchstart',press,{passive:true});isl.addEventListener('touchmove',mv,{passive:true});isl.addEventListener('touchend',rel);
  isl.addEventListener('mousedown',press);isl.addEventListener('mousemove',function(e){if(e.buttons)mv(e)});isl.addEventListener('mouseup',rel);
  isl.addEventListener('mouseleave',function(){clearTimeout(lpT)});

  function btn(b,fn){var h=function(e){e.stopPropagation();vib(8);try{fn()}catch(x){}arm(8000);stay();setTimeout(slow,120)};
    b.addEventListener('click',h);['touchstart','mousedown','mouseup','touchend'].forEach(function(n){b.addEventListener(n,function(e){e.stopPropagation()},{passive:true})})}
  btn($i('islp'),function(){if(act&&act.currentTime>4&&!(cur&&cur.radio)){act.currentTime=0}else nxt(-1)});
  btn($i('islnx'),function(){nxt(1)});
  btn($i('islpp'),function(){toggle();var p=playing();isPl=p;isl.classList.toggle('pl',p);kick()});
  btn(el.lb,function(){lyOn=!lyOn;el.lb.classList.toggle('on',lyOn);try{localStorage.setItem('ma_isl_ly',lyOn?'1':'0')}catch(e){}syncLy();lyI=-2;setTimeout(upd,60)});

  /* ketuk baris lirik tersinkron = lompat ke baris itu */
  el.ly.addEventListener('click',function(e){
    var p=e.target.closest&&e.target.closest('p');arm(8000);
    if(!p||lyMode!=='sync')return;var i=+p.getAttribute('data-i');
    if(lyT[i]!=null){try{act.currentTime=Math.max(0,lyT[i])}catch(x){}vib(8);lyI=-2;setTimeout(function(){upd();kick()},60)}
  });

  /* seek: geser bar */
  var bar=el.bar;
  function ratioOf(e){var p=(e.touches&&e.touches[0])||(e.changedTouches&&e.changedTouches[0])||e,r=bar.getBoundingClientRect();return Math.max(0,Math.min(1,(p.clientX-r.left)/r.width))}
  function dstart(e){e.stopPropagation();if(isl.classList.contains('live'))return;drag=1;bar.classList.add('drag');dmove(e);clearTimeout(hideT)}
  function dmove(e){if(!drag)return;e.stopPropagation();dragRatio=ratioOf(e);var d=act&&act.duration;el.u.style.transform='scaleX('+dragRatio+')';if(d>0&&isFinite(d))el.ct.textContent=fmt(dragRatio*d)}
  function dend(e){if(!drag)return;e.stopPropagation();drag=0;bar.classList.remove('drag');var d=act&&act.duration;if(d>0&&isFinite(d)){try{act.currentTime=dragRatio*d}catch(x){}}lastR=-1;lastS=-1;lyI=-2;arm(8000);stay();setTimeout(function(){upd();kick()},60)}
  bar.addEventListener('touchstart',dstart,{passive:true});bar.addEventListener('touchmove',dmove,{passive:true});bar.addEventListener('touchend',dend);
  bar.addEventListener('mousedown',dstart);window.addEventListener('mousemove',function(e){if(drag)dmove(e)});window.addEventListener('mouseup',function(e){if(drag)dend(e)});

  /* ketuk di luar island = tutup */
  document.addEventListener('pointerdown',function(e){if(big&&!isl.contains(e.target)){collapse();stay()}},true);

  /* tombol "Coba notifikasi" di Profil: tampilkan island */
  var _nt=window.notifTest;
  window.notifTest=function(){try{if(cur&&enabled()){started=1;lastId=null;slow();return}}catch(e){}if(_nt)_nt()};
  window.islandShow=function(){started=1;gone=0;slow();expand(false);stay()};
})();
}catch(e){console.error('[loopify] extra15.js',e)}

/* ==== extra16.js ==== */
try{
/* Loopify v4.6 - ala Spotify & YT Music: Jelajahi semua, filter hasil (Lagu/Artis/Playlist), Ikuti artis,
   Library (sematkan, urutkan, tampilan grid, Lagu Disukai), cover playlist mosaik, chip suasana di Beranda.
   Dimuat setelah extra15.js (pasangan extra16.css). */
(function(){
  'use strict';
  var E=function(s){return esc(s)},Q=function(s,r){return(r||document).querySelector(s)},QA=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
  var GEN=/^(Lagu Saya|Link kustom|YouTube|Tidak diketahui|Radio)$/i;
  function low(s){return String(s||'').trim().toLowerCase()}
  function mine(){var m={},o=[];[].concat(songs,favs.map(rs),hist.map(rs),pls.reduce(function(a,p){return a.concat(p.tr.map(rs))},[])).forEach(function(t){if(t&&t.id!=null&&!m[t.id]){m[t.id]=1;o.push(t)}});return o}
  function avatar(x){return E(cov(x.img?{img:x.img}:{h:hh(x.n||x.name)}))}

  /* ---------- 1. Jelajahi semua + filter hasil pencarian ---------- */
  var CAT=[['Pop',280],['Rock',215],['Indie',260],['EDM',300],['Jazz',190],['Hip-Hop',330],['Dangdut',20],['Santai',160],['Galau',240],['Semangat',35],['Gym',0],['Tidur',225],['Akustik',95],['Lo-Fi',200],['K-Pop',320],['Anime',350]];
  var FIL='all';
  var _ex=V.explore;
  V.explore=function(){
    var h=_ex.call(V);
    var g='<div id="x16cat"><div class="sec"><h3>Jelajahi semua</h3></div><div class="x16g2">'+CAT.map(function(c){return'<div class="x16c" style="background:linear-gradient(150deg,hsl('+c[1]+',75%,52%),hsl('+(c[1]+35)+',70%,26%))" onclick="qs(\''+c[0]+'\')"><b>'+c[0]+'</b></div>'}).join('')+'</div></div>';
    h=h.replace(/<div class="sec"><h3>Genre Populer<\/h3><\/div><div class="gg">(?:<div class="gt"[^>]*>[^<]*<\/div>)*<\/div>/,g);
    return h.replace('<div id="res">','<div id="x16f"></div><div id="x16"></div><div id="res">');
  };
  window.x16F=function(f){FIL=f;rnd()};
  function rnd(){
    var q=low(typeof lq=='string'?lq:''),f=Q('#x16f'),b=Q('#x16'),r=Q('#res'),cat=Q('#x16cat');
    if(!f||!b)return;
    if(cat)cat.style.display=q?'none':'';
    if(!q){f.innerHTML='';b.innerHTML='';if(r)r.style.display='';return}
    f.innerHTML='<div class="chips">'+[['all','Semua'],['sg','Lagu'],['ar','Artis'],['pl','Playlist']].map(function(x){return'<span class="chip '+(FIL==x[0]?'a':'')+'" onclick="x16F(\''+x[0]+'\')">'+x[1]+'</span>'}).join('')+'</div>';
    var qq=String(lq).trim();fetchArtists(qq);
    var A=(ARC[qq]||[]).slice(),S={};A.forEach(function(x){S[low(x.name)]=1});
    mine().filter(function(t){return low(t.artist).indexOf(q)>=0}).forEach(function(t){var n=String(t.artist||'').trim(),k=low(n);if(!n||GEN.test(n)||S[k])return;S[k]=1;A.push({src:'',id:'',name:n,img:t.img,subs:0,v:0})});
    A=A.slice(0,8);window.x16A=A;
    var P=pls.map(function(p,i){return{p:p,i:i}}).filter(function(x){return low(x.p.n).indexOf(q)>=0}),h='';
    var AL=FIL=='ar'?A:A.slice(0,4);
    if(FIL=='all'||FIL=='ar')h+=AL.length?'<div class="sec"><h3>Artis</h3></div>'+AL.map(function(x,i){return'<div class="rw" onclick="x16AG('+i+')"><img src="'+avatar(x)+'" style="border-radius:50%" alt=""><div><b>'+E(x.name)+(x.v?' ✓':'')+'</b><small>'+subT(x)+'</small></div></div>'}).join(''):FIL=='ar'?'<div class="em">'+(ARC[qq]===null?'Mencari artis…':'Tidak ada artis yang cocok.')+'</div>':'';
    if(FIL=='all'||FIL=='pl')h+=P.length?'<div class="sec"><h3>Playlist</h3></div>'+P.map(function(x){return'<div class="rw" onclick="openPl('+x.i+')"><img src="'+E(cov(x.p.img?{img:x.p.img}:(x.p.tr.map(rs).filter(Boolean)[0]||{h:hh(x.p.n)})))+'" alt=""><div><b>'+E(x.p.n)+'</b><small>'+x.p.tr.length+' lagu</small></div></div>'}).join(''):FIL=='pl'?'<div class="em">Tidak ada playlist yang cocok.</div>':'';
    if(FIL=='all'&&h)h+='<div class="sec"><h3>Lagu</h3></div>';
    b.innerHTML=h;if(r)r.style.display=(FIL=='ar'||FIL=='pl')?'none':'';
  }
  window.x73Art=function(){try{rnd()}catch(e){}};
  var _ds=doSearch;
  doSearch=async function(s){await _ds(s);try{rnd()}catch(e){}};

  /* ---------- 2. Profil artis seperti channel (Lagu / Remix / Koleksimu) + Ikuti ---------- */
  var ARC={},CH=null,CHC={},CHN={};
  function fmtN(n){n=+n||0;return n>=1e6?(n/1e6).toFixed(1).replace('.0','')+' jt':n>=1e3?Math.round(n/1e3)+' rb':String(n)}
  function subT(a){return a.src=='yt'?(a.subs?fmtN(a.subs)+' subscriber · ':'')+'Artis':a.src=='au'?(a.subs?fmtN(a.subs)+' pengikut · ':'')+'Audius':'Di koleksimu'}
  function fetchArtists(q){
    if(!q||ARC[q]!==undefined||window.x73Hold===q)return;ARC[q]=null;   /* v4.75: selagi mengetik, tunggu Enter */
    fetch('/api/artist?q='+encodeURIComponent(q)).then(function(r){return r.ok?r.json():[]}).catch(function(){return[]}).then(function(a){ARC[q]=Array.isArray(a)?a:[];try{rnd()}catch(e){}});
  }
  window.x16AG=function(i){var a=(window.x16A||[])[i];if(!a)return;if(a.id)x16Ch(a);else artistPg(a.name)};
  function fol(){return ls.get('fol',[])}
  function isFol(n){return fol().some(function(x){return low(x.n)==low(n)})}
  function folTg(a){
    var l=fol(),k=low(a.name),j=l.findIndex(function(x){return low(x.n)==k});
    if(j>=0)l.splice(j,1);else{var m=mine().filter(function(t){return low(t.artist)==k&&t.img})[0];l.unshift({n:a.name,img:a.img||(m?m.img:''),s:a.src||'',i:a.id||''})}
    ls.set('fol',l);
  }
  function folBtn(a){
    var b=Q('#x16fb');if(!b)return;
    var paint=function(){var on=isFol(a.name);b.textContent=on?'Mengikuti':'Ikuti';b.className='x16fb'+(on?' on':'')};
    b.onclick=function(){folTg(a);paint()};paint();
  }
  function chBody(){
    var a=CH.a,tr=CH.tr,own=CH.own,L=CH.tab=='new'?(CH.nw||null):tr===null&&CH.tab!='own'?null:CH.tab=='rmx'?tr.filter(function(x){return x.rmx}):CH.tab=='own'?own:tr.filter(function(x){return!x.rmx});
    if(L===null)return'<div class="em">Memuat…</div>';
    if(!L.length)return'<div class="em">'+(CH.tab=='rmx'?'Belum ada remix.':CH.tab=='new'?'Belum ada rilis terbaru.':'Belum ada lagu.')+'</div>';
    return'<div class="x16pb"><button class="btn" onclick="P(\'ch\',0)">▶ Putar</button><button class="btn g" onclick="x16Shuf()">⤮ Acak</button></div>'+rows('ch',L);
  }
  function chTabs(){
    var T=[['lagu','Terpopuler']];if(CH.a&&CH.a.id&&CH.a.src=='yt')T.push(['new','Terbaru']);T.push(['rmx','Remix']);if(CH.own.length)T.push(['own','Koleksimu']);
    return T.map(function(x){return'<span class="chip '+(CH.tab==x[0]?'a':'')+'" onclick="x16Tab(\''+x[0]+'\')">'+x[1]+'</span>'}).join('');
  }
  function loadNew(){
    var a=CH.a,key=CH.key;
    if(CHN[key]){CH.nw=CHN[key];return}
    fetch('/api/artist?src='+a.src+'&id='+encodeURIComponent(a.id)+'&latest=1&n=25&name='+encodeURIComponent(a.name)).then(function(r){return r.ok?r.json():{tracks:[]}}).catch(function(){return{tracks:[]}}).then(function(j){
      var t=(j.tracks||[]).map(function(x){return Object.assign(mkV(x.id,x.title,x.artist),{ts:x.ts})}).sort(function(m,n){return(n.ts||0)-(m.ts||0)});
      CHN[key]=t;
      if(CH&&CH.key==key){CH.nw=t;if(CH.tab=='new'){var b=Q('#x16b');if(b)b.innerHTML=chBody()}}
    });
  }
  window.x16Tab=function(t){CH.tab=t;if(t=='new'&&CH.nw===undefined)loadNew();var c=Q('#x16t'),b=Q('#x16b');if(c)c.innerHTML=chTabs();if(b)b.innerHTML=chBody()};
  window.x16Shuf=function(){lists.ch=(lists.ch||[]).slice().sort(function(){return Math.random()-.5});P('ch',0)};
  window.x16Ch=function(a){
    clp();var key=a.src+a.id;
    CH={a:a,key:key,tab:'lagu',tr:CHC[key]||null,own:mine().filter(function(t){return low(t.artist)==low(a.name)})};
    sub(shd(E(a.name))+'<div class="x16hd"><img src="'+avatar(a)+'" alt=""><h2>'+E(a.name)+(a.v?' ✓':'')+'</h2><small>'+subT(a)+'</small><button id="x16fb"></button></div><div class="chips" id="x16t">'+chTabs()+'</div><div id="x16b">'+chBody()+'</div>');
    folBtn(a);
    if(CH.tr)return;
    fetch('/api/artist?src='+a.src+'&id='+encodeURIComponent(a.id)+'&name='+encodeURIComponent(a.name)).then(function(r){return r.ok?r.json():{tracks:[]}}).catch(function(){return{tracks:[]}}).then(function(j){
      var t=(j.tracks||[]).map(function(x){return a.src=='yt'?Object.assign(mkV(x.id,x.title,x.artist),{rmx:x.rmx}):Object.assign({},x,{h:hh(x.title)})});
      CHC[key]=t;if(CH&&CH.key==key){CH.tr=t;if(!t.length&&CH.own.length)CH.tab='own';x16Tab(CH.tab)}
    });
  };
  var _ap=artistPg;
  /* v4.85: dari channel bernama sama, ambil yang subscriber-nya terbanyak; channel lirik tidak dipakai */
  window.x16Pick=function(list,n){
    function k(s){return String(s||'').toLowerCase().replace(/\s*-\s*topic$/,'').replace(/\b(official|vevo|music|channel|resmi)\b|vevo$/g,'').replace(/[^\p{L}\p{N}]+/gu,'')}
    var me=k(n);
    return(Array.isArray(list)?list:[]).filter(function(x){return x&&x.id&&me&&k(x.name)===me&&!/lirik|lyric|karaoke/i.test(x.name)})
      .sort(function(a,b){return(+b.subs||0)-(+a.subs||0)})[0];
  };
  artistPg=function(n){
    n=String(n||'').trim();
    if(!n||GEN.test(n))return _ap(n);
    clp();sub(shd(E(n))+'<div class="em">Memuat artis…</div>');
    var old=function(){_ap(n);try{var h=Q('#sp h2');if(h&&!Q('#x16fb')){var b=document.createElement('button');b.id='x16fb';h.parentNode.appendChild(b);folBtn({name:n})}}catch(e){}};
    fetch('/api/artist?q='+encodeURIComponent(n)).then(function(r){return r.ok?r.json():[]}).catch(function(){return[]}).then(function(a){
      var m=window.x16Pick(a,n);
      if(m)x16Ch(m);else old();
    });
  };
  window.x16FG=function(i){var f=fol()[i];if(!f)return;if(f.i&&f.s=='yt')x16Ch({src:f.s,id:f.i,name:f.n,img:f.img,subs:0,v:0});else artistPg(f.n)};
  var _al=window.arList;
  window.arList=function(){
    var h=_al(),f=fol();if(!f.length)return h;var seen={};
    var a=f.map(function(x,i){seen[low(E(x.n))]=1;return'<div class="rw" onclick="x16FG('+i+')"><img src="'+avatar(x)+'" style="border-radius:50%"><div><b>'+E(x.n)+'</b><small>Diikuti</small></div></div>'}).join('');
    var rest=(h.match(/<div class="rw" onclick="artistPg\(AN\(\d+\)\)">[\s\S]*?<\/small><\/div><\/div>/g)||[]).filter(function(r){var m=/<b>([\s\S]*?)<\/b>/.exec(r);return!(m&&seen[low(m[1])])}).join('');
    return a+rest;
  };

  /* ---------- 3. Beranda: chip suasana (ala YT Music) + artis yang diikuti ---------- */
  function home(v){
    var b=Q('[data-sp]',v)||Q('.hd',v);if(!b)return;
    var f=fol(),d=document.createElement('div');d.setAttribute('data-x16h','1');
    d.innerHTML='<div class="chips">'+['Santai','Energi','Fokus','Galau','Olahraga','Pesta','Tidur'].map(function(m){return'<span class="chip" onclick="qs(\''+m+'\')">'+m+'</span>'}).join('')+'</div>'+
      (f.length?'<div class="sec"><h3>Artis yang kamu ikuti</h3></div><div class="hs">'+f.map(function(x,i){return'<div class="cd x16a" onclick="x16FG('+i+')"><img src="'+avatar(x)+'" alt=""><b>'+E(x.n)+'</b></div>'}).join('')+'</div>':'');
    b.insertAdjacentElement('afterend',d);
  }

  /* ---------- 4. Library: Lagu Disukai, sematkan, urutkan, grid, cover mosaik ---------- */
  var SO={pl:[['new','Terbaru ditambahkan'],['rec','Terakhir diputar'],['az','Abjad']],ar:[['new','Terbanyak lagu'],['rec','Terakhir diputar'],['az','Abjad']]};
  function rec(i){var p=pls[i];if(!p)return;var r=ls.get('plr',{});r[low(p.n)]=Date.now();ls.set('plr',r)}
  var _pp=plPlay;plPlay=function(i){rec(i);return _pp(i)};
  var _op=window.openPl;window.openPl=function(i,k){if(!k)rec(i);return _op(i,k)};
  window.x16Fav=function(){
    var a=favs.map(rs).filter(Boolean);
    sub(shd('Lagu Disukai')+(a.length?'<button class="btn" onclick="P(\'fv\',0)">▶ Putar</button><div style="height:8px"></div>'+rows('fv',a):'<div class="em">Belum ada favorit. Ketuk ♥ di pemutar.</div>'));
  };
  function key(r){
    var o=r.getAttribute('onclick')||'',m,n;
    if(m=/^openPl\((\d+)\)/.exec(o)){var p=pls[+m[1]];return p?{k:'p:'+low(p.n),n:p.n,p:p}:null}
    if(m=/^artistPg\(AN\((\d+)\)\)/.exec(o)){n=window.AN(+m[1]);return n?{k:'a:'+low(n),n:n}:null}
    if(m=/^x16FG\((\d+)\)/.exec(o)){var fo=fol()[+m[1]];return fo?{k:'a:'+low(fo.n),n:fo.n}:null}
    return null;
  }
  function mosaic(p){
    if(p.img)return'';var im=[],S={};
    p.tr.map(rs).filter(Boolean).forEach(function(t){if(t.img&&!S[t.img]&&im.length<4){S[t.img]=1;im.push(t.img)}});
    return im.length==4?'<div class="x16m">'+im.map(function(s){return'<img src="'+E(s)+'" alt="">'}).join('')+'</div>':'';
  }
  function lib(v){
    var T=lt,ch=Q('.chips',v);if(!ch)return;
    var rows=QA('.rw',v).map(function(r){return{r:r,i:key(r)}}).filter(function(x){return x.i});
    rows.forEach(function(x,j){x.o=j});
    var S=ls.get('lsrt',{}),sm=S[T]||'new',grid=ls.get('lgrid',0),pin=ls.get('pin',[]);
    var lab=SO[T].filter(function(o){return o[0]==sm})[0]||SO[T][0];
    var d=document.createElement('div');d.className='x16tb';d.setAttribute('data-x16l','1');
    d.innerHTML='<span id="x16s">⇅ <b>'+lab[1]+'</b></span><span id="x16g">'+(grid?'☰':'▦')+'</span>';
    ch.insertAdjacentElement('afterend',d);
    Q('#x16s',d).onclick=function(){uiPick('Urutkan',SO[T].map(function(o){return o[1]})).then(function(k){if(k==null)return;S[T]=SO[T][k][0];ls.set('lsrt',S);go('library')})};
    Q('#x16g',d).onclick=function(){ls.set('lgrid',grid?0:1);go('library')};
    var anchor=rows[0]?rows[0].r:null,H=hist.map(function(t){return t&&low(rs(t)&&rs(t).artist)}),pr=ls.get('plr',{});
    function rc(x){if(T=='pl')return pr[low(x.i.n)]||0;var j=H.indexOf(low(x.i.n));return j<0?0:1e9-j}
    rows.sort(function(a,b){
      var pa=pin.indexOf(a.i.k),pb=pin.indexOf(b.i.k);
      if(pa>=0||pb>=0)return pa<0?1:pb<0?-1:pa-pb;
      if(sm=='az')return low(a.i.n).localeCompare(low(b.i.n));
      if(sm=='rec')return rc(b)-rc(a);
      return T=='pl'?b.o-a.o:a.o-b.o;
    });
    if(T=='pl'){
      var h=document.createElement('div');h.className='rw x16fav';h.setAttribute('onclick','x16Fav()');
      h.innerHTML='<div class="x16heart">♥</div><div><b>Lagu Disukai</b><small>'+favs.length+' lagu</small></div>';
      rows.unshift({r:h,i:{k:'fav',fav:1}});
    }
    var c=document.createElement('div');c.className='x16grid'+(grid?' x16gm':'');
    if(anchor)anchor.parentNode.insertBefore(c,anchor);else d.insertAdjacentElement('afterend',c);
    rows.forEach(function(x){
      var r=x.r,k=x.i.k;
      if(!x.i.fav){
        r.classList.add(k.charAt(0)=='a'?'ar':'pl');
        if(x.i.p){var m=mosaic(x.i.p),im=r.querySelector('img');if(m&&im){im.insertAdjacentHTML('beforebegin',m);im.remove()}}
        var b=document.createElement('button'),on=pin.indexOf(k)>=0;
        b.className='x16pin'+(on?' on':'');b.textContent='📌';
        b.onclick=function(e){e.stopPropagation();var P=ls.get('pin',[]),j=P.indexOf(k);if(j>=0)P.splice(j,1);else P.push(k);ls.set('pin',P);go('library')};
        r.appendChild(b);
      }
      c.appendChild(r);
    });
  }

  /* ---------- pengamat halaman ---------- */
  function deco(){
    var v=Q('#v');if(!v)return;
    if(Q('.hero',v)&&!Q('[data-x16h]',v))home(v);
    if(Q('#qi'))rnd();
    if(typeof pg!='undefined'&&pg=='library'&&!Q('[data-x16l]',v)&&(lt=='pl'||lt=='ar'))lib(v);
  }
  var vv=Q('#v');
  if(vv&&window.MutationObserver)new MutationObserver(function(){try{deco()}catch(e){console.error(e)}}).observe(vv,{childList:true});
  setTimeout(function(){try{deco()}catch(e){}},300);
})();
}catch(e){console.error('[loopify] extra16.js',e)}

/* ==== extra17.js ==== */
try{
/* Loopify v4.7 - Sinkron akun, riwayat & saran pencarian (termasuk lirik), geser mini-player kiri/kanan,
   kartu "Tentang artis" + "Lagu serupa" di pemutar. Dimuat setelah extra16.js (pasangan extra17.css). */
(function(){
  'use strict';
  var Q=function(s,r){return(r||document).querySelector(s)},E=function(s){return esc(s)};
  function low(s){return String(s||'').trim().toLowerCase()}

  /* ---------- 1. Sinkron lewat akun (butuh login; data: favorit, playlist, artis diikuti, pin, riwayat cari) ----------
     v4.30: gabung tiga arah (dasar = hasil sinkron terakhir 'syncB', lokal, server). Penambahan dan penghapusan dari
     dua perangkat sama-sama dipertahankan. Server menolak (409) simpanan yang berdasar versi lama, jadi tidak ada lagi yang saling menimpa. */
  var KS=['favs','pls','fol','pin','plr','lsrt','lgrid','qh','pf36','pname'],last='',ready=0,busy=0,pulling=0;
  function J(x){return JSON.stringify(x)}
  function union(a,b,f){var s={},o=[];(a||[]).concat(b||[]).forEach(function(x){var k=f(x);if(!s[k]){s[k]=1;o.push(x)}});return o}
  function snap(){var o={};KS.forEach(function(k){var v=k=='pname'?(cfg.name||null):ls.get(k,null);if(v!==null)o[k]=v});return o}
  function auth(){try{var a=JSON.parse(localStorage.getItem('mx_auth'));return a&&a.session&&a.exp>Date.now()?a:null}catch(e){return null}}
  function call(b){return fetch('/api/sync',{method:'POST',headers:{'Content-Type':'application/json'},body:J(b)}).then(function(r){return r.ok||r.status==409?r.json():null}).catch(function(){return null})}
  function tk(t){return t&&t.id!=null?String(t.id):J(t)}
  // daftar: unsur dasar yang hilang di salah satu sisi = dihapus di sisi itu; unsur baru di salah satu sisi = ditambah
  function m3(b,l,r,f,front){
    var B={},L={},R={},o=[],seen={},add=[];
    (b||[]).forEach(function(x){B[f(x)]=1});(l||[]).forEach(function(x){L[f(x)]=1});(r||[]).forEach(function(x){R[f(x)]=1});
    (r||[]).forEach(function(x){var k=f(x);if(seen[k])return;seen[k]=1;if(B[k]&&!L[k])return;o.push(x)});
    (l||[]).forEach(function(x){var k=f(x);if(seen[k])return;seen[k]=1;if(B[k])return;add.push(x)});
    return front?add.concat(o):o.concat(add);
  }
  function byName(a){var m={};(a||[]).forEach(function(p){if(p)m[String(p.n||'').trim().toLowerCase()]=p});return m}
  function mPl(b,l,r){
    var bm=byName(b),lm=byName(l),rm=byName(r);
    return m3(b,l,r,function(p){return String(p.n||'').trim().toLowerCase()}).map(function(p){
      var k=String(p.n||'').trim().toLowerCase(),B=bm[k],L=lm[k],R=rm[k];
      if(!L||!R)return p;
      if(B&&J(L)==J(B))return R;
      if(B&&J(R)==J(B))return L;
      var o=Object.assign({},R,L);o.tr=m3(B&&B.tr,L.tr,R.tr,tk);return o;
    });
  }
  function mo(b,l,r,max){
    b=b||{};l=l||{};r=r||{};var o=Object.assign({},r);
    Object.keys(l).forEach(function(k){if(max)o[k]=Math.max(+l[k]||0,+r[k]||0);else if(J(l[k])!=J(b[k]))o[k]=l[k]});
    return o;
  }
  function merge3(B,l,r){
    B=B||{};l=l||{};r=r||{};var o=Object.assign({},r);
    function has(k){return l[k]!==undefined||r[k]!==undefined}
    if(has('favs'))o.favs=m3(B.favs,l.favs,r.favs,tk);
    if(has('pls'))o.pls=mPl(B.pls,l.pls,r.pls);
    if(has('fol'))o.fol=m3(B.fol,l.fol,r.fol,function(x){return low(x.n)});
    if(has('pin'))o.pin=m3(B.pin,l.pin,r.pin,String);
    if(has('qh'))o.qh=m3(B.qh,l.qh,r.qh,low,1).slice(0,10);
    if(has('plr'))o.plr=mo(B.plr,l.plr,r.plr,1);
    if(has('lsrt'))o.lsrt=mo(B.lsrt,l.lsrt,r.lsrt);
    if(has('lgrid'))o.lgrid=l.lgrid!==undefined&&J(l.lgrid)!=J(B.lgrid)?l.lgrid:(r.lgrid!==undefined?r.lgrid:l.lgrid);
    // nilai tunggal (foto/bio/lagu favorit profil, nama): perangkat baru ikut server; selain itu yang diubah lokal menang
    function one(k){var b=B[k],L=l[k],R=r[k];if(L===undefined)return R;if(R===undefined)return L;if(b===undefined)return R;return J(L)!=J(b)?L:R}
    if(has('pf36'))o.pf36=one('pf36');
    if(has('pname'))o.pname=one('pname');
    return typeof scrubData=='function'?scrubData(o):o;
  }
  function apply(m){KS.forEach(function(k){if(m[k]===undefined)return;if(k=='pname'){cfg.name=String(m[k]).slice(0,30);ls.set('cfg',cfg)}else ls.set(k,m[k])})}
  function push(f,n){
    var a=auth(),s=J(snap());
    if(!a||!ready||busy||(!f&&s==last))return Promise.resolve();
    busy=1;
    return call({action:'put',session:a.session,data:snap(),bt:ls.get('syncT',0)}).then(function(j){
      busy=0;
      if(j&&j.conflict){
        var l=snap(),m=merge3(ls.get('syncB',null),l,j.data||{});
        apply(m);var s2=snap(),ch=J(s2)!=J(l);
        ls.set('syncB',s2);ls.set('syncT',j.t);last='';
        if((n||0)>=2){if(ch)location.reload();return}
        return push(true,(n||0)+1).then(function(){if(ch)location.reload()});
      }
      if(j&&j.t){ls.set('syncT',j.t);ls.set('syncB',JSON.parse(s));last=s}
    });
  }
  function pull(){
    var a=auth();if(!a||pulling)return;pulling=1;
    call({action:'get',session:a.session}).then(function(j){
      pulling=0;
      if(!j||j.conflict)return;
      var T=ls.get('syncT',0),l=snap(),B=ls.get('syncB',null);
      if(!j.data){ready=1;last='';return}
      if(j.t<=T){ready=1;if(J(l)==J(j.data))last=J(l);return}
      var dirty=B?J(l)!=J(B):true;
      var m=(T&&!dirty)?j.data:merge3(T?B:null,l,j.data);
      if(typeof scrubData=='function')m=scrubData(m);
      var changed=J(m)!=J(l),need=J(m)!=J(j.data);
      apply(m);ready=1;
      var s=snap();ls.set('syncB',s);ls.set('syncT',j.t);last=need?'':J(s);
      var done=function(){if(changed)location.reload()};
      if(need)push(true).then(done);else done();
    });
  }
  setTimeout(pull,1500);
  setInterval(function(){if(!ready&&!pulling&&auth())pull();push()},5000); // pull diulang sampai berhasil, termasuk setelah login tanpa memuat ulang halaman
  document.addEventListener('visibilitychange',function(){if(!document.hidden)pull()});

  /* ---------- 8. Riwayat & saran pencarian ---------- */
  function qh(){return ls.get('qh',[])}
  var _ds=doSearch;
  doSearch=async function(s){
    await _ds(s);
    try{var t=String(s||'').trim();if(t&&typeof lres!='undefined'&&lres&&lres.length){ls.set('qh',[t].concat(qh().filter(function(x){return low(x)!=low(t)})).slice(0,10))}}catch(e){}
  };
  window.x17Q=function(i){var s=(window.x17S||[])[i];if(s!=null)qs(s)};
  window.x17Rm=function(i,e){if(e)e.stopPropagation();var h=qh();h.splice(i,1);ls.set('qh',h);sg17()};
  window.x17Cl=function(){ls.set('qh',[]);sg17()};
  function titles(q){
    var r=[],s={};
    function add(t,why){var k=low(t.title);if(s[k]||r.length>=6)return;s[k]=1;r.push({s:t.title+(t.artist&&!GEN17.test(t.artist)?' '+t.artist:''),t:t.title,w:why})}
    var all=[].concat(songs,favs.map(rs),hist.map(rs)).filter(Boolean);
    all.filter(function(t){return low(t.title).indexOf(q)>=0||low(t.artist).indexOf(q)>=0}).forEach(function(t){add(t,t.artist||'')});
    if(q.length>=4)all.forEach(function(t){var L=lyc[t.id];if(L&&JSON.stringify(L).toLowerCase().indexOf(q)>=0)add(t,'Cocok di lirik')});
    return r;
  }
  var GEN17=/^(Lagu Saya|Link kustom|YouTube|Tidak diketahui|Radio)$/i;
  function sg17(){
    var b=Q('#x16');if(!b||!Q('#qi'))return;
    var q=low(typeof lq=='string'?lq:''),h='',S=[];
    if(!q){
      var H=qh();if(!H.length)return;S=H.slice();
      h='<div class="sec"><h3>Pencarian terakhir</h3><button class="ib g" style="font-size:12px;width:auto;padding:0 10px" onclick="x17Cl()">Hapus</button></div>'+H.map(function(x,i){return'<div class="rw x17s" onclick="x17Q('+i+')"><span class="x17i">⟲</span><div><b>'+E(x)+'</b></div><button class="ib g" onclick="x17Rm('+i+',event)">✕</button></div>'}).join('');
    }else{
      var P=union(qh().filter(function(x){return low(x).indexOf(q)==0&&low(x)!=q}).map(function(x){return{s:x,w:'Riwayat'}}),titles(q),function(x){return low(x.s)}).slice(0,6);
      if(!P.length||Q('[data-x17s]',b))return;S=P.map(function(x){return x.s});
      h='<div data-x17s="1">'+P.map(function(x,i){return'<div class="rw x17s" onclick="x17Q('+i+')"><span class="x17i">⌕</span><div><b>'+E(x.s)+'</b>'+(x.w?'<small>'+E(x.w)+'</small>':'')+'</div></div>'}).join('')+'</div>';
    }
    window.x17S=S;b.insertAdjacentHTML('afterbegin',h);
  }

  /* ---------- 7. Geser mini-player kiri/kanan = lagu berikutnya/sebelumnya ---------- */
  var sw=null;
  document.addEventListener('touchstart',function(e){var m=e.target.closest&&e.target.closest('#mp');sw=m&&e.touches.length==1&&!e.target.closest('button')?{x:e.touches[0].clientX,y:e.touches[0].clientY}:null},{passive:true});
  document.addEventListener('touchend',function(e){
    var s=sw;sw=null;if(!s||!e.changedTouches[0])return;
    var dx=e.changedTouches[0].clientX-s.x,dy=e.changedTouches[0].clientY-s.y;
    if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*2){try{navigator.vibrate&&navigator.vibrate(8)}catch(x){}nxt(dx<0?1:-1)}
  },{passive:true});

  /* ---------- 6. Pemutar: Tentang artis + Lagu serupa ---------- */
  function isFolA(n){return ls.get('fol',[]).some(function(x){return low(x.n)==low(n)})}
  window.x17Fol=function(b){
    var t=cur;if(!t)return;var l=ls.get('fol',[]),k=low(t.artist),j=l.findIndex(function(x){return low(x.n)==k});
    if(j>=0)l.splice(j,1);else l.unshift({n:t.artist,img:t.img||'',s:'',i:''});
    ls.set('fol',l);b.textContent=j>=0?'Ikuti':'Mengikuti';b.classList.toggle('on',j<0);
  };
  window.x17Sim=function(b){
    var t=cur;if(!t)return;b.disabled=true;b.textContent='Mencari…';
    ytSearch(t.artist+' '+t.title.split(/[\(\[\-]/)[0]).catch(function(){return[]}).then(function(a){
      b.disabled=false;b.textContent='Lagu serupa';
      a=(Array.isArray(a)?a:[]).filter(function(x){return x&&x.id!=t.id}).slice(0,25).map(function(x){return Object.assign({h:hh(x.title)},x)});
      if(!a.length)return;lists.sim=a;clp();sub(shd('Lagu serupa')+rows('sim',a));
    });
  };
  var _rp=rp;
  rp=function(){
    _rp.apply(this,arguments);
    try{
      var p=document.getElementById('pl'),t=cur;
      if(!p||!t||t.yt&&0||Q('.x17ab',p)||!t.artist||GEN17.test(t.artist))return;
      var d=document.createElement('div'),on=isFolA(t.artist);d.className='x17ab';
      d.innerHTML='<div class="x17h">Tentang artis</div><div class="x17r"><img src="'+E(cov(t.img?{img:t.img}:{h:hh(t.artist)}))+'" alt=""><div><b>'+E(t.artist)+'</b><small>Ketuk untuk membuka profil</small></div></div>'+
        '<div class="x17b"><button class="btn g" onclick="clp();artistPg(cur.artist)">Buka artis</button><button class="btn g'+(on?' on':'')+'" onclick="x17Fol(this)">'+(on?'Mengikuti':'Ikuti')+'</button><button class="btn g" onclick="x17Sim(this)">Lagu serupa</button></div>';
      p.appendChild(d);
    }catch(e){}
  };

  var v=Q('#v');
  if(v&&window.MutationObserver)new MutationObserver(function(){try{sg17()}catch(e){}}).observe(v,{childList:true});
  var _rn=window.x16F;if(_rn)window.x16F=function(f){_rn(f);setTimeout(sg17,0)};
  setTimeout(function(){try{sg17()}catch(e){}},400);
  var qi=Q('#qi');if(qi)qi.addEventListener('input',function(){setTimeout(function(){var b=Q('#x16');if(b){var o=Q('[data-x17s]',b);if(o)o.remove()}sg17()},650)});
})();
}catch(e){console.error('[loopify] extra17.js',e)}

/* ==== extra18.js ==== */
try{
/* Loopify v4.8 - Halaman Album (tab Album di profil artis Audius) + playlist: deskripsi, folder, seret untuk mengurutkan.
   Dimuat setelah extra17.js (pasangan extra18.css). */
(function(){
  'use strict';
  var Q=function(s,r){return(r||document).querySelector(s)},QA=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},E=function(s){return esc(s)};
  function img(x){return E(cov(x.img?{img:x.img}:{h:hh(x.name||x.title||'')}))}
  function get(u,k){return fetch(u).then(function(r){return r.ok?r.json():{}}).catch(function(){return{}}).then(function(j){return j[k]||[]})}

  /* ---------- 5. Album ---------- */
  var ca=null,AC={},_ch=window.x16Ch,_tb=window.x16Tab;
  function chip(){var t=Q('#x16t');if(ca&&ca.src&&t&&!Q('.x18ac',t)){var s=document.createElement('span');s.className='chip x18ac';s.textContent='Album';s.onclick=alb;t.appendChild(s)}}
  window.x16Ch=function(a){ca=a;_ch(a);chip()};
  window.x16Tab=function(t){_tb(t);chip()};
  function alb(){
    var t=Q('#x16t'),b=Q('#x16b');if(!t||!b||!ca)return;
    QA('.chip',t).forEach(function(c){c.classList.toggle('a',c.classList.contains('x18ac'))});
    var id=ca.id,show=function(l){window.x18A=l;b.innerHTML=l.length?'<div class="x16g2">'+l.map(function(x,i){return'<div class="x18c" onclick="x18Al('+i+')"><img src="'+img(x)+'" alt=""><b>'+E(x.name)+'</b><small>'+(+x.n?(+x.n)+' lagu':'Album')+'</small></div>'}).join('')+'</div>':'<div class="em">Belum ada album.</div>'};
    if(AC[id])return show(AC[id]);
    b.innerHTML='<div class="em">Memuat…</div>';
    get('/api/artist?src='+ca.src+'&albums=1&id='+encodeURIComponent(id),'albums').then(function(l){AC[id]=l;if(ca&&ca.id==id&&Q('.x18ac.a'))show(l)});
  }
  window.x18Shuf=function(){lists.al=(lists.al||[]).slice().sort(function(){return Math.random()-.5});P('al',0)};
  window.x18Al=function(i){
    var al=(window.x18A||[])[i];if(!al)return;var who=ca?ca.name:'';
    sub(shd(E(al.name))+'<div class="x16hd"><img src="'+img(al)+'" alt=""><h2>'+E(al.name)+'</h2><small>Album · '+E(who)+'</small></div><div id="x18t"><div class="em">Memuat…</div></div>');
    get('/api/artist?src='+(ca?ca.src:'au')+'&album='+encodeURIComponent(al.id),'tracks').then(function(a){
      a=a.map(function(x){return ca&&ca.src=='yt'?Object.assign(mkV(x.id,x.title,x.artist),{rmx:x.rmx}):Object.assign({h:hh(x.title)},x)});
      var el=Q('#x18t'),sm=Q('.x16hd small'),sec=a.reduce(function(s,x){return s+(x.d||0)},0);
      if(sm)sm.textContent='Album · '+who+' · '+a.length+' lagu'+(sec?' · '+Math.max(1,Math.round(sec/60))+' mnt':'');
      if(el)el.innerHTML=a.length?'<div class="x16pb"><button class="btn" onclick="P(\'al\',0)">▶ Putar</button><button class="btn g" onclick="x18Shuf()">⤮ Acak</button></div>'+rows('al',a):'<div class="em">Album kosong atau tidak bisa diputar.</div>';
    });
  };

  /* ---------- 4. Playlist: deskripsi, folder, seret urutan ---------- */
  var _op=window.openPl;
  window.openPl=function(i,k){_op(i,k);try{pl(i)}catch(e){}};
  function pl(i){
    var p=pls[i],sp=Q('#sp');if(!p||!sp||Q('[data-x18]',sp))return;
    var ch=Q('.chips',sp);if(!ch)return;
    var d=document.createElement('div');d.setAttribute('data-x18','1');d.className='x18d';d.textContent=p.d||'';d.style.display=p.d?'':'none';
    ch.parentNode.insertBefore(d,ch);
    ch.insertAdjacentHTML('beforeend','<span class="chip" onclick="x18Ds('+i+')">✎ Deskripsi</span><span class="chip" onclick="x18Fo('+i+')">📁 '+(p.f?E(p.f):'Folder')+'</span>');
    QA('.rw',sp).forEach(function(r){
      var up=r.querySelector('[onclick^="plMv("]'),m=up&&/plMv\((\d+),(\d+),-1\)/.exec(up.getAttribute('onclick'));if(!m)return;
      var h=document.createElement('span');h.className='x18dh';h.textContent='≡';h.dataset.i=m[1];h.dataset.j=m[2];r.insertBefore(h,r.firstChild);
    });
  }
  window.x18Ds=async function(i){var p=pls[i];if(!p)return;var v=await uiPrompt('Tulis deskripsi playlist.',p.d||'',{title:'Deskripsi playlist',max:160});if(v==null)return;p.d=String(v).trim().slice(0,160);if(!p.d)delete p.d;plSave();openPl(i,1)};
  window.x18Fo=async function(i){var p=pls[i];if(!p)return;var v=await uiPrompt('Nama folder. Kosongkan untuk melepas dari folder.',p.f||'',{title:'Folder playlist',max:30});if(v==null)return;p.f=String(v).trim().slice(0,30);if(!p.f)delete p.f;plSave();openPl(i,1)};
  var dg=null;
  document.addEventListener('pointerdown',function(e){
    var h=e.target.closest&&e.target.closest('.x18dh');if(!h)return;
    e.preventDefault();dg={i:+h.dataset.i,r:h.parentNode};dg.r.classList.add('x18drag');
    try{h.setPointerCapture(e.pointerId)}catch(x){}
  });
  document.addEventListener('pointermove',function(e){
    if(!dg)return;
    var el=document.elementFromPoint(e.clientX,e.clientY),row=el&&el.closest&&el.closest('#sp .rw');
    if(!row||row===dg.r||!row.querySelector('.x18dh'))return;
    var b=row.getBoundingClientRect();row.parentNode.insertBefore(dg.r,e.clientY>b.top+b.height/2?row.nextSibling:row);
  });
  function drop(){
    var s=dg;dg=null;if(!s)return;s.r.classList.remove('x18drag');
    var p=pls[s.i];if(!p)return;
    var ord=QA('#sp .x18dh').map(function(h){return+h.dataset.j}),old=p.tr.slice();
    if(ord.length==old.length)p.tr=ord.map(function(j){return old[j]});
    plSave();openPl(s.i,1);
  }
  document.addEventListener('pointerup',drop);document.addEventListener('pointercancel',drop);

  /* folder di Library > Playlist */
  var OP={};
  function fold(){
    var c=Q('#v .x16grid');if(!c||c.dataset.x18f||typeof lt=='undefined'||lt!='pl')return;
    c.dataset.x18f='1';var G={};
    QA('.rw.pl',c).forEach(function(r){var m=/^openPl\((\d+)\)/.exec(r.getAttribute('onclick')||''),p=m&&pls[+m[1]];if(p&&p.f)(G[p.f]=G[p.f]||[]).push(r)});
    Object.keys(G).forEach(function(n){
      var f=document.createElement('div');f.className='rw x18fd';
      f.innerHTML='<div class="x16heart x18fo">📁</div><div><b>'+E(n)+'</b><small>'+G[n].length+' playlist</small></div><span class="x18ch"></span>';
      G[n][0].parentNode.insertBefore(f,G[n][0]);
      var set=function(){G[n].forEach(function(r){r.style.display=OP[n]?'':'none';r.classList.add('x18in')});Q('.x18ch',f).textContent=OP[n]?'⌄':'›'};
      f.onclick=function(){OP[n]=!OP[n];set()};set();
    });
  }
  var v=Q('#v');
  if(v&&window.MutationObserver)new MutationObserver(function(){try{fold()}catch(e){}}).observe(v,{childList:true});
  setTimeout(function(){try{fold()}catch(e){}},500);
})();
}catch(e){console.error('[loopify] extra18.js',e)}

/* ==== extra19.js ==== */
try{
/* Loopify v4.9 - Playlist kolaboratif (tautan edit bersama) + Jam (dengar bareng). Butuh login. Dimuat setelah extra18.js. */
(function(){
  'use strict';
  var Q=function(s,r){return(r||document).querySelector(s)},QA=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},E=function(s){return esc(s)};
  function auth(){try{var a=JSON.parse(localStorage.getItem('mx_auth'));return a&&a.session&&a.exp>Date.now()?a:null}catch(e){return null}}
  function api(b){
    var a=auth();if(!a)return Promise.reject({status:401});b.session=a.session;
    return fetch('/api/collab',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)}).then(function(r){return r.json().catch(function(){return{}}).then(function(j){if(!r.ok)throw{status:r.status,msg:j.error};return j})});
  }
  function note(m){return uiPick(m,['OK'])}
  function need(){return note('Masuk dulu di tab Profil untuk memakai fitur ini.')}
  function err(e){return note(e&&e.status==401?'Sesi habis. Masuk lagi di tab Profil.':(e&&e.msg)||'Gagal. Coba lagi nanti.')}
  function clean(t){var o={id:t.id,title:t.title,artist:t.artist,img:t.img};if(t.yt){o.yt=1;o.vid=t.vid}else o.url=t.url;return o}
  function toLocal(t){var r=t.yt?mkV(t.vid,t.title,t.artist):Object.assign({h:hh(t.title)},t);if(t.by)r.by=t.by;return r}
  function ids(a){return a.map(function(x){return String(x&&typeof x=='object'?x.id:x)})}
  function url(k,c){return location.origin+location.pathname+'#'+k+'='+c}

  /* ---------- Playlist kolaboratif ---------- */
  function coSync(i){
    var p=pls[i];if(!p||!p.co)return Promise.resolve(0);
    var L=p.tr.map(rs).filter(Boolean),Ls=ids(L),Cs=p.cs||[];
    var add=L.filter(function(t){return!t.loc&&Cs.indexOf(String(t.id))<0}).slice(0,30).map(clean);
    var rm=Cs.filter(function(x){return Ls.indexOf(x)<0});
    return api({action:'co_sync',code:p.co,add:add,rm:rm}).then(function(d){
      var keep=p.tr.filter(function(x){var t=rs(x);return t&&t.loc});
      p.tr=d.tr.map(toLocal).concat(keep);p.cs=ids(d.tr);plSave();return d;
    });
  }
  var _op=window.openPl,busy={};
  window.openPl=function(i,k){
    _op(i,k);
    try{
      var p=pls[i],sp=Q('#sp'),ch=sp&&Q('.chips',sp);
      if(p&&ch&&!Q('[data-x19c]',sp))ch.insertAdjacentHTML('beforeend','<span class="chip" data-x19c="1" onclick="x19Co('+i+')">👥 Kolab'+(p.co?' · '+E(p.co):'')+'</span>');
      if(!k&&p&&p.co&&auth()&&!busy[i]){busy[i]=1;coSync(i).then(function(){busy[i]=0;if(Q('#sp [onclick^="plPlay('+i+')"]'))window.openPl(i,1)}).catch(function(){busy[i]=0})}
    }catch(e){}
  };
  window.x19Co=async function(i){
    var p=pls[i];if(!p)return;if(!auth())return need();
    var k=await uiPick('Playlist kolaboratif',p.co?['Salin tautan','Sinkronkan sekarang','Berhenti berkolaborasi']:['Buat tautan kolaborasi']);if(k==null)return;
    if(!p.co){
      var L=p.tr.map(rs).filter(function(t){return t&&!t.loc}).slice(0,200).map(clean);
      return api({action:'co_create',name:p.n,d:p.d||'',tracks:L}).then(function(d){p.co=d.code;p.cs=ids(d.tr);plSave();openPl(i,1);share('Kirim tautan ini ke temanmu. Mereka perlu masuk dulu agar bisa ikut menambah dan menghapus lagu.','collab',d.code)}).catch(err);
    }
    if(k==0)share('Kirim tautan ini ke temanmu.','collab',p.co);
    else if(k==1)coSync(i).then(function(){openPl(i,1)}).catch(err);
    else{delete p.co;delete p.cs;plSave();openPl(i,1)}
  };
  function share(msg,kind,c){return uiPrompt(msg,url(kind,c),{title:kind=='jam'?'Tautan Jam':'Tautan kolaborasi',max:200})}

  /* ---------- Jam (dengar bareng) ---------- */
  var J=null;
  function bar(){
    var b=Q('#x19b');if(!J){if(b)b.remove();return}
    if(!b){b=document.createElement('div');b.id='x19b';document.body.appendChild(b)}
    b.innerHTML='👥 Jam '+esc(J.code)+' · '+(J.role=='host'?'Host':'Tamu')+' <button class="ib g" onclick="x19End()">✕</button>';
  }
  window.x19End=function(){if(J){clearInterval(J.t);if(J.role=='host')api({action:'jam_end',code:J.code}).catch(function(){})}J=null;bar()};
  function pos(){return cur&&!cur.yt?+act.currentTime||0:0}
  function hostTick(){
    if(!J||J.role!='host'||!cur||cur.loc)return;
    api({action:'jam_put',code:J.code,track:clean(cur),pos:pos(),playing:cur.yt?true:!act.paused,queue:(window.x19Q?window.x19Q():undefined)}).catch(function(e){if(e&&(e.status==404||e.status==401))x19End()});
  }
  function apply(s){
    if(!s||!s.track)return;var t=toLocal(s.track);
    if(!cur||String(cur.id)!=String(t.id)){play([t],0);return}
    if(t.yt)return;
    var tg=s.pos+(s.playing?(s.now-s.ts)/1000:0);
    if(Math.abs(act.currentTime-tg)>5)try{act.currentTime=tg}catch(e){}
    if(s.playing&&act.paused)act.play().catch(function(){});else if(!s.playing&&!act.paused)act.pause();
  }
  function guestTick(){if(!J)return;api({action:'jam_get',code:J.code}).then(apply).catch(function(e){if(e&&(e.status==404||e.status==401))x19End()})}
  function jamJoin(c){
    x19End();
    return api({action:'jam_get',code:c}).then(function(s){J={role:'guest',code:c};J.t=setInterval(guestTick,3000);bar();apply(s);return 1}).catch(function(e){err(e&&e.status==404?{msg:'Kode Jam tidak ditemukan atau sudah berakhir.'}:e);return 0});
  }
  /* v6.4: dipakai halaman Ruang Dengar (extra93.js) */
  window.x19State=function(){return J};window.x19Api=api;window.x19Local=toLocal;window.x19Join=jamJoin;window.x19Auth=auth;
  /* v6.7: dipakai Ruang Dengar - mulai host langsung (tanpa menu pilihan lagi) dan bagikan tautan */
  window.x19Start=function(){
    if(!auth()){need();return Promise.resolve(0)}
    if(J)return Promise.resolve(1);
    if(!cur||cur.loc){note('Putar lagu online dulu (bukan file dari perangkat), lalu mulai Jam.');return Promise.resolve(0)}
    return api({action:'jam_start',track:clean(cur),pos:pos(),playing:cur.yt?true:!act.paused}).then(function(d){
      J={role:'host',code:d.code};J.t=setInterval(hostTick,3000);bar();share('Kirim tautan atau kode ini ke temanmu. Jam berakhir kalau kamu keluar.','jam',d.code);return 1;
    }).catch(function(e){err(e);return 0});
  };
  window.x19Share=function(){if(J)share('Kirim tautan ini ke temanmu.','jam',J.code)};
  window.x19Jam=async function(){
    var k=await uiPick('Jam · dengar bareng',J?['Salin tautan Jam','Keluar dari Jam']:['Mulai Jam (jadi host)','Gabung dengan kode']);if(k==null)return;
    if(!auth())return need();
    if(J){if(k==0)share('Kirim tautan ini ke temanmu.','jam',J.code);else x19End();return}
    if(k==1){var c=((await uiPrompt('Masukkan kode Jam 6 huruf.','',{title:'Gabung Jam',max:6}))||'').trim().toUpperCase();if(c)jamJoin(c);return}
    if(!cur||cur.loc)return note('Putar lagu online dulu (bukan file dari perangkat), lalu mulai Jam.');
    api({action:'jam_start',track:clean(cur),pos:pos(),playing:cur.yt?true:!act.paused}).then(function(d){
      J={role:'host',code:d.code};J.t=setInterval(hostTick,3000);bar();share('Kirim tautan atau kode ini ke temanmu. Jam berakhir kalau kamu keluar.','jam',d.code);
    }).catch(err);
  };

  /* tombol Jam di pemutar dan di Beranda */
  var _rp=rp;
  rp=function(){
    _rp.apply(this,arguments);
    try{var b=Q('#pl .x17b');if(b&&!Q('.x19j',b)){var j=document.createElement('button');j.className='btn g x19j';j.textContent='👥 Jam';j.onclick=window.x19Jam;b.appendChild(j)}}catch(e){}
  };
  function homeChip(){var c=Q('#v [data-x16h] .chips');if(c&&!Q('.x19j',c)){var s=document.createElement('span');s.className='chip x19j';s.textContent='👥 Jam';s.onclick=window.x19Jam;c.appendChild(s)}}
  var v=Q('#v');
  if(v&&window.MutationObserver)new MutationObserver(function(){try{homeChip()}catch(e){}}).observe(v,{childList:true});

  /* buka tautan #collab=KODE atau #jam=KODE */
  function hashJoin(){
    var m=/[#&](collab|jam)=([A-Za-z0-9]{6})/.exec(location.hash);if(!m)return;
    if(!auth())return need();
    history.replaceState(null,'',location.pathname+location.search);
    var c=m[2].toUpperCase();
    if(m[1]=='jam')return jamJoin(c);
    api({action:'co_sync',code:c,add:[],rm:[]}).then(function(d){
      if(!pls.some(function(p){return p.co==d.code})){pls.push({n:d.name,tr:d.tr.map(toLocal),co:d.code,cs:ids(d.tr),d:d.d||undefined});plSave()}
      lt='pl';go('library');
    }).catch(err);
  }
  setTimeout(hashJoin,2200);
})();
}catch(e){console.error('[loopify] extra19.js',e)}

/* ==== extra20.js ==== */
try{
/* Loopify v4.9.1 - Pemulih lagu online yang tersendat (stream Audius/online).
   Saat buffering macet >7 dtk, sambungan dimuat ulang dari posisi terakhir; preload lagu berikutnya
   dijeda ketika jaringan sedang lemah supaya tidak berebut kecepatan. Dimuat setelah extra19.js. */
(function(){
  'use strict';
  var S={tm:0,n:0,id:'',last:0};
  function online(a){return a===act&&cur&&!cur.loc&&!cur.yt&&!cur.radio}
  function fix(a,src,id){
    if(!online(a)||a.paused||a.readyState>=3||cur.id!==id||(a.currentSrc||a.src)!==src)return;
    if(S.id!==id){S.id=id;S.n=0}
    if(S.n>=3)return;S.n++;
    var ct=a.currentTime;
    try{
      a.src=src;a.load();
      a.addEventListener('loadedmetadata',function f(){a.removeEventListener('loadedmetadata',f);try{a.currentTime=ct}catch(e){}a.play().catch(function(){})});
    }catch(e){}
  }
  function wait(e){
    var a=e.target;if(!online(a))return;
    S.last=Date.now();
    try{if(typeof pre!='undefined'&&pre){pre.removeAttribute('src');pre.load();pre=null}}catch(x){}
    clearTimeout(S.tm);var src=a.currentSrc||a.src,id=cur.id;
    S.tm=setTimeout(function(){fix(a,src,id)},7000);
  }
  function ok(e){if(e.target===act)clearTimeout(S.tm)}
  [A,B].forEach(function(a){
    a.preload='auto';
    ['waiting','stalled'].forEach(function(n){a.addEventListener(n,wait)});
    ['playing','canplay','canplaythrough','pause','ended'].forEach(function(n){a.addEventListener(n,ok)});
  });
  var _pr=prel;
  prel=function(a){if(Date.now()-S.last<30000)return;return _pr.apply(this,arguments)};
})();
}catch(e){console.error('[loopify] extra20.js',e)}

/* ==== extra21.js ==== */
try{
/* Loopify v4.10 - Radio (dari lagu/artis, antrean terus bertambah), Rilis terbaru dari artis yang diikuti,
   dan alamat stream Audius langsung (mengurangi tersendat). Dimuat setelah extra20.js (pasangan extra21.css). */
(function(){
  'use strict';
  var Q=function(s,r){return(r||document).querySelector(s)},QA=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},E=function(s){return esc(s)};
  function jget(u){return fetch(u).then(function(r){return r.ok?r.json():{}}).catch(function(){return{}})}
  function toT(t){return t.yt?Object.assign(mkV(t.vid||t.id,t.title,t.artist),{ts:t.ts}):Object.assign({h:hh(t.title)},t)}
  function note(m){return uiPick(m,['OK'])}

  /* ---------- Radio ---------- */
  var RAD=null,mor=0;
  function sim(art,title,have){
    var qs=[art];if(title)qs.push(String(title).split(/[\(\[\-]/)[0]+' '+art);
    return Promise.all(qs.map(function(s){return ytSearch(s).catch(function(){return[]})})).then(function(r){
      var o=[],S={};r.forEach(function(a){(Array.isArray(a)?a:[]).forEach(function(x){if(x&&x.id&&(x.url||x.yt)&&!S[x.id]&&!have[x.id]){S[x.id]=1;o.push(toT(x))}})});
      return o.sort(function(){return Math.random()-.5});
    });
  }
  function bar(){
    var b=Q('#x21b');if(!RAD){if(b)b.remove();return}
    if(!b){b=document.createElement('div');b.id='x21b';document.body.appendChild(b)}
    b.innerHTML='📻 Radio · '+E(RAD.seed)+' <button class="ib g" onclick="x21End()">✕</button>';
  }
  window.x21End=function(){RAD=null;bar()};
  window.x21Radio=function(t){
    var seed=t&&typeof t=='object'?t:null,art=seed?seed.artist:String(t||'');if(!art)return;
    var have={};if(seed)have[seed.id]=1;
    sim(art,seed&&seed.title,have).then(function(l){
      if(!l.length)return note('Belum ada lagu mirip untuk radio ini.');
      var lst=(seed?[seed]:[]).concat(l.slice(0,24));RAD={seed:art,ids:{}};
      lst.forEach(function(x){RAD.ids[x.id]=1});play(lst,0);bar();
    });
  };
  function more(){
    if(mor||!RAD)return;mor=1;
    var A=[],S={},have={};q.forEach(function(x){have[x.id]=1});
    q.slice(-6).forEach(function(x){if(x.artist&&!S[x.artist]){S[x.artist]=1;A.push(x.artist)}});
    sim(A[Math.floor(Math.random()*A.length)]||RAD.seed,'',have).then(function(l){
      mor=0;if(!RAD)return;l.slice(0,15).forEach(function(x){q.push(x);RAD.ids[x.id]=1});
    }).catch(function(){mor=0});
  }

  /* ---------- Alamat stream Audius langsung ---------- */
  var RC={},INF={};
  function aid(t){var m=t&&!t.loc&&!t.yt&&typeof t.url=='string'&&/^https:\/\/api\.audius\.co\/v1\/tracks\/([\w-]+)\/stream/.exec(t.url);return m?m[1]:''}
  function resolve(list){
    var need=[];
    list.forEach(function(t){var id=aid(t);if(id&&!(RC[id]&&RC[id].e>Date.now())&&!INF[id]&&need.indexOf(id)<0)need.push(id)});
    need=need.slice(0,10);if(!need.length)return;
    need.forEach(function(id){INF[id]=1});
    jget('/api/stream?ids='+need.join(',')).then(function(m){need.forEach(function(id){delete INF[id];if(m&&m[id])RC[id]={u:m[id],e:Date.now()+4*60000}})});
  }
  var _play=play;
  play=function(l,i){
    var t=l&&l[i],id=aid(t),r=id&&RC[id];
    if(RAD&&t&&!RAD.ids[t.id])window.x21End();
    var o=_play.apply(this,arguments);
    try{
      if(r&&r.e>Date.now()&&act===B&&cur&&!cur.loc&&cur.id==t.id){B.src=r.u;B.play().catch(function(){})}
      resolve([cur].concat(q.slice(qi+1,qi+4)));
      if(RAD&&q.length-qi<=4)more();
    }catch(e){}
    return o;
  };
  window.x21Pre=resolve;

  /* ---------- Rilis terbaru dari artis yang diikuti ---------- */
  function fol(){return ls.get('fol',[])}
  function latest(){
    var f=fol().filter(function(x){return x.i&&x.s}).slice(0,8),key=f.map(function(x){return x.i}).join(),c=ls.get('newc',null);
    if(!f.length)return Promise.resolve([]);
    if(c&&c.k==key&&Date.now()-c.t<6*3600e3)return Promise.resolve(c.l);
    return Promise.all(f.map(function(x){return jget('/api/artist?latest=1&src='+x.s+'&id='+encodeURIComponent(x.i)+'&name='+encodeURIComponent(x.n)).then(function(j){return(j.tracks||[]).map(function(t){t._a=x.n;return t})})})).then(function(r){
      var l=[].concat.apply([],r).filter(function(t){return t.ts}).sort(function(a,b){return b.ts-a.ts}).slice(0,30);
      ls.set('newc',{t:Date.now(),k:key,l:l});return l;
    });
  }
  function ago(ts){var d=Math.floor((Date.now()-ts)/864e5);return d<1?'hari ini':d<7?d+' hari lalu':d<30?Math.floor(d/7)+' minggu lalu':Math.floor(d/30)+' bulan lalu'}
  function homeNew(){
    var h=Q('#v [data-x16h]');if(!h||Q('[data-x21n]',h)||!fol().some(function(x){return x.i}))return;
    var d=document.createElement('div');d.setAttribute('data-x21n','1');h.appendChild(d);
    latest().then(function(l){
      l=l.filter(function(t){return t.ts>Date.now()-90*864e5}).slice(0,12).map(toT);
      if(!l.length||!d.isConnected)return;
      lists.nw=l;
      d.innerHTML='<div class="sec"><h3>Rilis terbaru dari artis yang kamu ikuti</h3></div><div class="hs">'+l.map(function(t,i){return'<div class="cd" onclick="P(\'nw\','+i+')"><img src="'+E(cov(t))+'" alt=""><b>'+E(t.title)+'</b><small>'+E(t.artist)+' · '+ago(t.ts)+'</small></div>'}).join('')+'</div>';
    });
  }
  function libBadge(){
    if(typeof pg=='undefined'||pg!='library'||lt!='ar')return;
    var c=ls.get('newc',null),f=fol();if(!c||!f.length)return;
    var fresh={};c.l.forEach(function(t){if(t.ts>Date.now()-14*864e5)fresh[String(t._a).toLowerCase()]=1});
    QA('#v .rw[onclick^="x16FG("]').forEach(function(r){
      var m=/x16FG\((\d+)\)/.exec(r.getAttribute('onclick')),x=m&&f[+m[1]];
      if(x&&fresh[String(x.n).toLowerCase()]&&!Q('.x21n',r)){var s=document.createElement('span');s.className='x21n';s.textContent='Baru';r.appendChild(s)}
    });
  }

  /* ---------- tombol Radio ---------- */
  var _rp=rp;
  rp=function(){
    _rp.apply(this,arguments);
    try{var b=Q('#pl .x17b');if(b&&!Q('.x21r',b)){var r=document.createElement('button');r.className='btn g x21r';r.textContent='📻 Radio';r.onclick=function(){x21Radio(cur)};b.appendChild(r)}}catch(e){}
  };
  function inj(){
    var b=Q('#x16b .x16pb'),h=Q('.x16hd h2');
    if(b&&h&&!Q('.x21r',b)){var r=document.createElement('button');r.className='btn g x21r';r.textContent='📻 Radio';var n=h.textContent.replace(/ ✓$/,'');r.onclick=function(){x21Radio(n)};b.appendChild(r)}
  }
  var _ch=window.x16Ch,_tb=window.x16Tab;
  if(_ch)window.x16Ch=function(a){_ch(a);inj()};
  if(_tb)window.x16Tab=function(t){_tb(t);inj()};


  /* ---------- Beranda: Untuk kamu (saran dari riwayat dengar, dicari lewat YouTube, disimpan 12 jam) ---------- */
  var GENX=/^(Lagu Saya|Link kustom|YouTube|Tidak diketahui|Radio)$/i,BADX=/(full album|nonstop|non stop|kumpulan|compilation|playlist|\b\d+\s*(jam|hours?|hrs?)\b)/i;
  function nmx(s){return String(s||'').toLowerCase().replace(/\(.*?\)|\[.*?\]/g,' ').replace(/[^\p{L}\p{N}]+/gu,' ').trim()}
  function seeds(){
    var out=[],S={};
    function add(n){n=String(n||'').trim();var k=n.toLowerCase();if(!n||GENX.test(n)||S[k])return;S[k]=1;out.push(n)}
    hist.map(rs).filter(Boolean).slice(0,6).forEach(function(t){add(t.artist)});
    Object.entries(stt.ar||{}).sort(function(a,b){return(+b[1]||0)-(+a[1]||0)}).slice(0,4).forEach(function(e){add(e[0])});
    favs.map(rs).filter(Boolean).slice(0,6).forEach(function(t){add(t.artist)});
    return out.slice(0,3);
  }
  function fyGet(sd,force){
    var c=ls.get('ufk2',null);
    if(!force&&c&&c.l&&Date.now()-c.t<c.ttl)return Promise.resolve(c.l.map(function(x){return mkV(x.v,x.t,x.a)}));
    return Promise.all(sd.map(function(a){return ytSearch(a+' lagu').catch(function(){return[]})})).then(function(R){
      var known={},S={};
      hist.concat(favs).map(rs).filter(Boolean).forEach(function(t){known[t.id]=1;known['t:'+nmx(t.title)]=1});
      var out=[];
      for(var i=0;out.length<15&&i<20;i++){
        R.forEach(function(l){var x=l[i];if(!x||known[x.id]||BADX.test(x.title))return;var k='t:'+nmx(x.title);if(known[k]||S[k])return;S[k]=1;out.push(x)});
      }
      out=out.slice(0,15);
      ls.set('ufk2',{t:Date.now(),ttl:out.length?12*3600e3:30*60e3,l:out.map(function(x){return{v:x.vid,t:x.title,a:x.artist}})});
      return out;
    });
  }
  function homeFy(force){
    var h=Q('#v [data-x16h]');if(!h||Q('[data-x23]',h))return;
    var sd=seeds();if(!sd.length)return;
    var d=document.createElement('div');d.setAttribute('data-x23','1');h.appendChild(d);
    fyGet(sd,force).then(function(l){
      if(!d.isConnected)return;
      if(!l.length){d.remove();return}
      lists.fy=l;
      d.innerHTML='<div class="sec"><h3>Untuk kamu</h3><a onclick="x23R()">Segarkan</a></div><div class="hs">'+l.map(function(t,i){return'<div class="cd" onclick="P(\'fy\','+i+')"><img src="'+E(cov(t))+'" alt=""><b>'+E(t.title)+'</b><small>'+E(t.artist)+'</small></div>'}).join('')+'</div>';
    }).catch(function(){if(d.isConnected)d.remove()});
  }
  window.x23R=function(){var d=Q('[data-x23]');if(d)d.remove();homeFy(true)};

  var v=Q('#v');
  if(v&&window.MutationObserver)new MutationObserver(function(){try{homeNew();homeFy();libBadge()}catch(e){}}).observe(v,{childList:true});
  setTimeout(function(){try{homeNew();homeFy()}catch(e){}},700);
  setTimeout(function(){try{latest().then(libBadge)}catch(e){}},2500);
})();
}catch(e){console.error('[loopify] extra21.js',e)}

/* ==== extra22.js ==== */
try{
/* Loopify v4.11 - Antrean dua tingkat (dalam antrean / dari daftar putar), Lirik layar penuh + kartu bagikan,
   daftar panjang dirender bertahap (ringan di HP). Dimuat setelah extra21.js (pasangan extra22.css). */
(function(){
  'use strict';
  var Q=function(s,r){return(r||document).querySelector(s)},QA=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},E=function(s){return esc(s)};

  /* ---------- 9. Antrean dua tingkat ---------- */
  var _qa=qAdd;
  qAdd=function(k,i){
    var t=lists[k]&&lists[k][i];
    if(!t||t.yt||!cur)return _qa(k,i);
    var c=Object.assign({},t,{_uq:1}),p=qi+1;
    while(q[p]&&q[p]._uq)p++;
    q.splice(p,0,c);try{toast('Masuk antrean: '+t.title)}catch(e){}
  };
  var _qn=qNext;
  qNext=function(j){if(j!=qi&&q[j]&&!q[j]._uq)q[j]=Object.assign({},q[j],{_uq:1});return _qn(j)};
  window.x22Cq=function(){q=q.filter(function(t,i){return i<=qi||!t._uq});qR()};
  var _qR=qR;
  qR=function(){
    _qR();
    try{
      var sp=Q('#sp');if(!sp)return;
      QA('.q-lb',sp).forEach(function(d){if(d.textContent=='Berikutnya dari antrean')d.remove()});
      var R=QA('.rw[data-qi]',sp).map(function(r){return{r:r,i:+r.dataset.qi}}).filter(function(x){return x.i>qi});
      var u=R.filter(function(x){return q[x.i]&&q[x.i]._uq})[0],p=R.filter(function(x){return!(q[x.i]&&q[x.i]._uq)})[0];
      function lb(h,b){var d=document.createElement('div');d.className='q-lb';d.innerHTML=h;b.parentNode.insertBefore(d,b)}
      if(u)lb('Berikutnya dalam antrean <span class="q-x" onclick="x22Cq()">Hapus semua</span>',u.r);
      if(p)lb('Berikutnya dari daftar putar',p.r);
    }catch(e){}
  };

  /* ---------- 5. Lirik layar penuh + kartu bagikan ---------- */
  var LY={a:null,idx:-1,id:'',had:false,t:0,wl:null};
  function ensure(){
    var el=Q('#x22l');if(el)return el;
    el=document.createElement('div');el.className='ov';el.id='x22l';
    el.innerHTML='<div class="x22h"><button class="ib g" onclick="x22Cl()" aria-label="Tutup">✕</button><div class="x22m"><b></b><small></small></div><button class="ib g" onclick="x22Sh()" aria-label="Bagikan lirik">⤴</button></div><div id="x22t"></div><div class="x22c"><button class="ib g" onclick="nxt(-1)">⏮</button><button class="ib g x22pp" onclick="toggle()">⏯</button><button class="ib g" onclick="nxt(1)">⏭</button></div>';
    var p=document.getElementById('pl');(p&&p.parentNode||document.body).appendChild(el);
    Q('#x22t',el).addEventListener('click',function(e){var l=e.target.closest('.x22ln'),s=l&&LY.a&&LY.a[+l.dataset.i];if(s)try{act.currentTime=s.t}catch(x){}});
    return el;
  }
  function render(){
    var el=ensure(),t=cur,box=Q('#x22t',el);if(!t)return;
    var L=lyc[t.id],hu=+hh(t.title)||260;
    LY.id=t.id;LY.had=!!L;LY.idx=-1;LY.a=null;
    Q('.x22m b',el).textContent=t.title;Q('.x22m small',el).textContent=t.artist||'';
    el.style.background='linear-gradient(180deg,hsl('+hu+',55%,24%),var(--ov) 85%)';
    if(!L){try{fetchLy(t)}catch(e){}box.innerHTML='<div class="em">'+(lyS[t.id]=='none'?'Lirik tidak tersedia untuk lagu ini.':'Memuat lirik…')+'</div>';return}
    var al=alOf(t);
    if(al&&al.length){LY.a=al;box.innerHTML=al.map(function(x,i){return'<div class="x22ln" data-i="'+i+'">'+E(x.s||'♪')+'</div>'}).join('')}
    else box.innerHTML=String(L).split(/\r?\n/).map(function(l){return l.trim()?'<div class="x22p">'+E(l)+'</div>':'<div class="x22g"></div>'}).join('');
  }
  function tick(){
    if(document.documentElement.classList.contains('bg'))return;
    var el=Q('#x22l');
    if(!el||!el.classList.contains('on')){clearInterval(LY.t);LY.t=0;return}
    if(!cur)return;
    if(LY.id!==cur.id||(!!lyc[cur.id])!==LY.had)render();
    if(!LY.a)return;
    var ct=(+act.currentTime||0)+.25,i=-1;
    for(var k=0;k<LY.a.length;k++){if(LY.a[k].t<=ct)i=k;else break}
    if(i===LY.idx)return;
    LY.idx=i;QA('.x22ln.on',el).forEach(function(x){x.classList.remove('on')});
    var n=Q('.x22ln[data-i="'+i+'"]',el);if(n){n.classList.add('on');n.scrollIntoView({block:'center',behavior:'smooth'})}
  }
  window.x22Ly=function(){
    if(!cur)return;var el=ensure();render();el.classList.add('on');
    if(!LY.t)LY.t=setInterval(tick,250);tick();
    try{if(navigator.wakeLock)navigator.wakeLock.request('screen').then(function(w){LY.wl=w}).catch(function(){})}catch(e){}
  };
  window.x22Cl=function(){var el=Q('#x22l');if(el)el.classList.remove('on');try{if(LY.wl){LY.wl.release();LY.wl=null}}catch(e){}};
  function wrap(x,text,mw){
    var w=String(text).split(' '),l='',o=[];
    w.forEach(function(s){var n=l?l+' '+s:s;if(x.measureText(n).width>mw&&l){o.push(l);l=s}else l=n});
    if(l)o.push(l);return o;
  }
  window.x22Sh=function(){
    var t=cur;if(!t)return;var txt;
    if(LY.a)txt=LY.a.slice(Math.max(0,LY.idx),Math.max(0,LY.idx)+4).map(function(x){return x.s}).filter(Boolean);
    else txt=String(lyc[t.id]||'').split(/\r?\n/).map(function(s){return s.trim()}).filter(Boolean).slice(0,4);
    if(!txt.length)return;
    var W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;
    var x=c.getContext('2d'),hu=+hh(t.title)||260,g=x.createLinearGradient(0,0,W,H);
    g.addColorStop(0,'hsl('+hu+',60%,34%)');g.addColorStop(1,'hsl('+((hu+50)%360)+',55%,14%)');x.fillStyle=g;x.fillRect(0,0,W,H);
    function fin(){
      x.fillStyle='#fff';x.textBaseline='top';x.font='800 64px system-ui,sans-serif';
      var y=320;txt.forEach(function(l){wrap(x,l,W-200).forEach(function(s){x.fillText(s,100,y);y+=84});y+=26});
      x.globalAlpha=.9;x.font='700 36px system-ui,sans-serif';x.fillText(String(t.title).slice(0,40),100,H-220);
      x.globalAlpha=.7;x.font='500 30px system-ui,sans-serif';x.fillText(String(t.artist||'').slice(0,50),100,H-166);
      x.font='700 28px system-ui,sans-serif';x.fillText('Loopify',100,H-96);
      c.toBlob(function(b){
        if(!b)return;var f=new File([b],'lirik.png',{type:'image/png'});
        if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f],title:t.title}).catch(function(){});
        else{var u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download='lirik.png';a.click();setTimeout(function(){URL.revokeObjectURL(u)},4000)}
      },'image/png');
    }
    if(!t.img||!/^https?:/.test(t.img))return fin();
    var im=new Image(),done=0,go=function(ok){
      if(done)return;done=1;
      if(ok){x.save();x.beginPath();if(x.roundRect)x.roundRect(100,110,170,170,26);else x.rect(100,110,170,170);x.clip();x.drawImage(im,100,110,170,170);x.restore()}
      fin();
    };
    im.crossOrigin='anonymous';im.onload=function(){go(1)};im.onerror=function(){go(0)};setTimeout(function(){go(0)},2500);im.src=t.img;
  };
  var _rp=rp;
  rp=function(){
    _rp.apply(this,arguments);
    try{var b=Q('#pl .x17b');if(b&&!Q('.x22b',b)){var r=document.createElement('button');r.className='btn g x22b';r.textContent='🎤 Lirik';r.onclick=window.x22Ly;b.appendChild(r)}}catch(e){}
  };

  /* ---------- 10. Daftar panjang dirender bertahap ---------- */
  function lz(r){var m=r.querySelector('img');if(m){m.loading='lazy';m.decoding='async'}}
  function lazy(){
    var all=QA('#v .rw,#sp .rw');if(all.length<=110)return;
    var P=[];all.forEach(function(r){var p=r.parentNode;if(P.indexOf(p)<0)P.push(p)});
    P.forEach(function(p){
      var rw=[].filter.call(p.children,function(c){return c.classList.contains('rw')});
      if(rw.length<=110||Q(':scope>.x22s',p))return;
      var rest=rw.slice(60),s=document.createElement('div');s.className='x22s';
      rest.forEach(function(r){r.remove()});rw.slice(0,60).forEach(lz);rw[59].after(s);
      var io=new IntersectionObserver(function(en){
        if(!en[0].isIntersecting)return;
        var ch=rest.splice(0,60);ch.forEach(function(r){lz(r);s.before(r)});
        if(!rest.length){io.disconnect();s.remove()}else{io.unobserve(s);io.observe(s)}
      },{rootMargin:'900px'});
      io.observe(s);
    });
  }
  var raf=0;
  function sched(){if(raf)return;raf=requestAnimationFrame(function(){raf=0;try{lazy()}catch(e){}})}
  if(window.MutationObserver&&window.IntersectionObserver){
    var mo=new MutationObserver(sched);
    ['v','sp'].forEach(function(id){var n=document.getElementById(id);if(n)mo.observe(n,{childList:true,subtree:true})});
  }
})();
}catch(e){console.error('[loopify] extra22.js',e)}

/* ==== extra23.js ==== */
try{
/* Loopify - Kartu Musik: kartu pemutar miring ala kolase, isi dari playlist, latar foto sendiri, simpan jadi gambar PNG. Dimuat setelah extra22.js. */
(function(){
'use strict';
var DIM={'9:16':[1080,1920],'4:5':[1080,1350],'1:1':[1080,1080]},RATIOS=['9:16','4:5','1:1'];
var THEMES=['gelap','terang','kaca'],CW=520,CH=820,FONT='Sora,system-ui,-apple-system,sans-serif';
var LAY={
  1:[{x:.5,y:.5,r:-4,s:1.2}],
  2:[{x:.30,y:.34,r:-6,s:.95},{x:.70,y:.66,r:6,s:.95}],
  3:[{x:.27,y:.27,r:-6,s:.82},{x:.73,y:.45,r:5,s:.82},{x:.32,y:.76,r:-4,s:.82}],
  4:[{x:.27,y:.26,r:-6,s:.8},{x:.74,y:.37,r:5,s:.8},{x:.25,y:.69,r:-4,s:.8},{x:.76,y:.80,r:6,s:.8}],
  6:[{x:.27,y:.20,r:-5,s:.62},{x:.73,y:.26,r:5,s:.62},{x:.27,y:.52,r:-3,s:.62},{x:.73,y:.58,r:4,s:.62},{x:.27,y:.82,r:-5,s:.62},{x:.73,y:.86,r:5,s:.62}]
};
var st=null,IM={},root=null,warned=0;

var ok=function(t){return t&&typeof t==='object'&&t.title};
function uniq(a){var s={},o=[];a.forEach(function(t){if(ok(t)&&!s[t.id]){s[t.id]=1;o.push(t)}});return o}
function fmt(s){s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+('0'+s%60).slice(-2)}
function seedOf(t){return Math.abs(hh(String(t.title||'x')+String(t.artist||'')))}

/* ---------- Sumber lagu ---------- */
function srcPlayer(){
  var a=[];if(typeof cur!=='undefined'&&cur)a.push(cur);
  try{a=a.concat(hist.map(rs))}catch(e){}
  try{a=a.concat(favs.map(rs))}catch(e){}
  try{a=a.concat(sg())}catch(e){}
  return{label:'Sedang diputar',list:uniq(a)};
}
function srcPl(i){var p=pls[i];return{label:p.n,list:uniq(p.tr.map(rs))}}
function srcFav(){return{label:'Favorit',list:uniq(favs.map(rs))}}
function srcAll(){return{label:'Library',list:uniq(sg())}}

function mkCard(t,pos){
  var sd=seedOf(t),dur=150+sd%130,prog=.18+(sd%55)/100;
  try{if(typeof cur!=='undefined'&&cur&&cur.id==t.id&&isFinite(act.duration)&&act.duration>0){dur=act.duration;prog=Math.min(1,act.currentTime/act.duration)}}catch(e){}
  return{t:t,x:pos.x,y:pos.y,r:pos.r,s:pos.s,dur:dur,prog:prog,m:null};
}
function layoutFor(n){return LAY[n>4?6:n]||LAY[4]}
function fill(src,n){
  n=Math.max(1,Math.min(6,n));var L=layoutFor(n),pos=n===5?L.slice(0,5):L;
  st.cards=[];for(var i=0;i<n;i++){st.cards.push(mkCard(src.list[i%src.list.length],pos[i]))}
  st.sel=0;st.src=src;
}

/* ---------- Gambar ---------- */
function cover(url){
  if(!url)return null;var e=IM[url];if(e)return e.img?e:null;
  e=IM[url]={img:null,tainted:false};var im=new Image();im.crossOrigin='anonymous';
  im.onload=function(){e.img=im;sched()};
  im.onerror=function(){var i2=new Image();i2.onload=function(){e.img=i2;e.tainted=true;sched()};i2.src=url};
  im.src=url;return null;
}
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
function ell(x,t,mx){if(x.measureText(t).width<=mx)return t;while(t.length>1&&x.measureText(t+'…').width>mx)t=t.slice(0,-1);return t+'…'}
function heart(x,cx,cy,s,filled,col){
  x.beginPath();x.moveTo(cx,cy+s*.95);x.bezierCurveTo(cx-s*1.7,cy-s*.15,cx-s*1.0,cy-s*1.35,cx,cy-s*.4);
  x.bezierCurveTo(cx+s*1.0,cy-s*1.35,cx+s*1.7,cy-s*.15,cx,cy+s*.95);x.closePath();
  if(filled){x.fillStyle='#ff5f7e';x.fill()}else{x.strokeStyle=col;x.lineWidth=3.5;x.lineJoin='round';x.stroke()}
}
function star(x,cx,cy,r){
  x.save();x.translate(cx,cy);x.shadowColor='rgba(255,255,255,.95)';x.shadowBlur=r*1.1;x.fillStyle='#fff';x.beginPath();
  x.moveTo(0,-r);x.quadraticCurveTo(r*.08,-r*.08,r,0);x.quadraticCurveTo(r*.08,r*.08,0,r);x.quadraticCurveTo(-r*.08,r*.08,-r,0);x.quadraticCurveTo(-r*.08,-r*.08,0,-r);x.fill();x.restore();
}
function tri(x,cx,cy,d,h){x.beginPath();x.moveTo(cx-d*h*.5,cy-h);x.lineTo(cx+d*h*.7,cy);x.lineTo(cx-d*h*.5,cy+h);x.closePath();x.fill()}

function pal(){
  var m=st.theme;
  if(m==='terang')return{bg:'#f6f3f0',tx:'#1d1a19',mu:'#7d726c',ln:'rgba(0,0,0,.18)',fl:'#1d1a19',bd:'rgba(0,0,0,.06)'};
  if(m==='kaca')return{bg:'rgba(24,26,44,.46)',tx:'#fff',mu:'rgba(255,255,255,.72)',ln:'rgba(255,255,255,.32)',fl:'#fff',bd:'rgba(255,255,255,.4)'};
  return{bg:'#2b2b2e',tx:'#fff',mu:'rgba(255,255,255,.62)',ln:'rgba(255,255,255,.26)',fl:'#fff',bd:'rgba(255,255,255,.08)'};
}

function drawCard(x,cd,i,ex,f,P){
  var t=cd.t,w=CW,h=CH,rx=-w/2,ry=-h/2,pad=32,cs=w-pad*2,hue=t.h!=null?t.h:seedOf(t)%360;
  x.save();x.translate(cd.x*st.W,cd.y*st.H);x.rotate(cd.r*Math.PI/180);x.transform(1,Math.tan(cd.r*Math.PI/180)*.28,0,1,0,0);x.scale(cd.s*f,cd.s*f);
  cd.m=x.getTransform();
  /* badan kartu */
  x.save();x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=60;x.shadowOffsetY=26;x.fillStyle=P.bg;rr(x,rx,ry,w,h,46);x.fill();x.restore();
  x.lineWidth=3;x.strokeStyle=P.bd;rr(x,rx,ry,w,h,46);x.stroke();
  /* sampul */
  x.save();rr(x,rx+pad,ry+pad,cs,cs,28);x.clip();
  var e=cover(t.img);
  if(e&&!(ex&&e.tainted)){var iw=e.img.width,ih=e.img.height,sc=Math.max(cs/iw,cs/ih),dw=iw*sc,dh=ih*sc;x.drawImage(e.img,rx+pad+(cs-dw)/2,ry+pad+(cs-dh)/2,dw,dh)}
  else{if(e&&e.tainted&&!warned){warned=1;st.warn=1}
    var g=x.createLinearGradient(rx+pad,ry+pad,rx+pad+cs,ry+pad+cs);g.addColorStop(0,'hsl('+hue+',70%,52%)');g.addColorStop(1,'hsl('+((hue+55)%360)+',75%,24%)');x.fillStyle=g;x.fillRect(rx+pad,ry+pad,cs,cs);
    x.fillStyle='rgba(255,255,255,.9)';x.font='700 190px '+FONT;x.textAlign='center';x.textBaseline='middle';x.fillText('♪',rx+w/2,ry+pad+cs/2+6);x.textBaseline='alphabetic'}
  x.restore();
  /* label, judul, artis */
  x.textAlign='left';x.fillStyle=P.mu;x.font='600 22px '+FONT;
  x.strokeStyle=P.mu;x.lineWidth=3;x.lineCap='round';x.beginPath();x.moveTo(rx+pad,ry+532);x.bezierCurveTo(rx+pad+6,ry+518,rx+pad+10,ry+546,rx+pad+16,ry+532);x.bezierCurveTo(rx+pad+22,ry+518,rx+pad+26,ry+546,rx+pad+32,ry+532);x.stroke();
  x.fillText('Loopify',rx+pad+42,ry+540);
  x.fillStyle=P.tx;x.font='700 40px '+FONT;x.fillText(ell(x,t.title,cs-70),rx+pad,ry+588);
  x.fillStyle=P.mu;x.font='400 28px '+FONT;x.fillText(ell(x,t.artist||'',cs-70),rx+pad,ry+628);
  var fv=false;try{fv=isF(t)}catch(er){}
  heart(x,rx+w-pad-18,ry+578,16,fv,P.mu);
  /* progres */
  var lx=rx+pad,rx2=rx+w-pad,py=ry+676,pxx=lx+(rx2-lx)*cd.prog;
  x.lineCap='round';x.lineWidth=5;x.strokeStyle=P.ln;x.beginPath();x.moveTo(lx,py);x.lineTo(rx2,py);x.stroke();
  x.strokeStyle=P.fl;x.beginPath();x.moveTo(lx,py);x.lineTo(pxx,py);x.stroke();
  x.fillStyle=P.fl;x.beginPath();x.arc(pxx,py,9,0,7);x.fill();
  x.font='400 21px '+FONT;x.fillStyle=P.mu;x.textAlign='left';x.fillText(fmt(cd.prog*cd.dur),lx,py+38);x.textAlign='right';x.fillText('-'+fmt(cd.dur*(1-cd.prog)),rx2,py+38);x.textAlign='left';
  /* kontrol */
  var cy=ry+752,cx=rx+w/2;x.fillStyle=P.fl;
  tri(x,cx-96,cy,-1,15);tri(x,cx-78,cy,-1,15);
  rr(x,cx-13,cy-17,9,34,3);x.fill();rr(x,cx+4,cy-17,9,34,3);x.fill();
  tri(x,cx+78,cy,1,15);tri(x,cx+96,cy,1,15);
  /* volume */
  var vy=ry+h-34,vl=lx+40,vr=rx2-40;x.lineWidth=4;x.strokeStyle=P.ln;x.beginPath();x.moveTo(vl,vy);x.lineTo(vr,vy);x.stroke();
  x.strokeStyle=P.fl;x.beginPath();x.moveTo(vl,vy);x.lineTo(vl+(vr-vl)*.7,vy);x.stroke();
  x.fillStyle=P.fl;x.beginPath();x.arc(vl+(vr-vl)*.7,vy,7,0,7);x.fill();
  x.fillStyle=P.mu;x.beginPath();x.moveTo(lx,vy-5);x.lineTo(lx+8,vy-5);x.lineTo(lx+17,vy-12);x.lineTo(lx+17,vy+12);x.lineTo(lx+8,vy+5);x.lineTo(lx,vy+5);x.closePath();x.fill();
  x.beginPath();x.moveTo(rx2-26,vy-5);x.lineTo(rx2-18,vy-5);x.lineTo(rx2-9,vy-12);x.lineTo(rx2-9,vy+12);x.lineTo(rx2-18,vy+5);x.lineTo(rx2-26,vy+5);x.closePath();x.fill();
  /* kilau */
  if(st.spark){star(x,rx+6,ry+6,34);star(x,rx+w-10,ry+4,22);if(i%2===0)star(x,rx+w-6,ry+h-8,18)}
  /* penanda kartu terpilih (tidak ikut tersimpan) */
  if(!ex&&i===st.sel){x.save();x.setLineDash([22,14]);x.lineWidth=7;x.strokeStyle='#ff8a5b';rr(x,rx-16,ry-16,w+32,h+32,58);x.stroke();x.restore()}
  x.restore();
}

function draw(ex){
  if(!st)return;var cv=st.cv,x=cv.getContext('2d'),W=st.W,H=st.H,P=pal(),f=Math.min(1,H/1920*1.25);
  x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,H);
  if(st.bg){
    var b=st.bg,sc=Math.max(W/b.width,H/b.height)*st.bgZ,dw=b.width*sc,dh=b.height*sc;
    x.drawImage(b,(W-dw)/2+st.bgX*(dw-W)/2,(H-dh)/2+st.bgY*(dh-H)/2,dw,dh);
  }else{
    var c0=st.cards[0],hu=c0&&c0.t.h!=null?c0.t.h:(c0?seedOf(c0.t)%360:250),g=x.createLinearGradient(0,0,W*.4,H);
    g.addColorStop(0,'hsl('+hu+',62%,34%)');g.addColorStop(1,'hsl('+((hu+60)%360)+',70%,9%)');x.fillStyle=g;x.fillRect(0,0,W,H);
    var rg=x.createRadialGradient(W*.8,H*.12,0,W*.8,H*.12,W*.9);rg.addColorStop(0,'rgba(255,255,255,.22)');rg.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=rg;x.fillRect(0,0,W,H);
  }
  st.cards.forEach(function(cd,i){drawCard(x,cd,i,ex,f,P)});
}
function sched(){if(!st||st.raf)return;st.raf=requestAnimationFrame(function(){st.raf=0;draw(false)})}

/* ---------- Interaksi kanvas ---------- */
function pt(e){var r=st.cv.getBoundingClientRect();return{x:(e.clientX-r.left)*st.W/r.width,y:(e.clientY-r.top)*st.H/r.height}}
function hit(p){
  for(var i=st.cards.length-1;i>=0;i--){var m=st.cards[i].m;if(!m)continue;var q=m.inverse().transformPoint(new DOMPoint(p.x,p.y));if(Math.abs(q.x)<=CW/2&&Math.abs(q.y)<=CH/2)return i}
  return -1;
}
function syncSl(){
  var c=st.cards[st.sel];if(!c)return;
  root.querySelector('#kss').value=Math.round(c.s*100);root.querySelector('#ksr').value=Math.round(c.r);
  root.querySelector('#ksz').value=Math.round(st.bgZ*100);root.querySelector('#ksz').disabled=!st.bg;
}
function bind(){
  var cv=st.cv;cv.style.touchAction='none';var d=null;
  cv.addEventListener('pointerdown',function(e){
    var p=pt(e),i=hit(p);try{cv.setPointerCapture(e.pointerId)}catch(er){}
    if(i>=0){var c=st.cards.splice(i,1)[0];st.cards.push(c);st.sel=st.cards.length-1;d={k:'c',p:p};syncSl()}
    else d={k:'b',p:p};
    sched();
  });
  cv.addEventListener('pointermove',function(e){
    if(!d)return;var p=pt(e),dx=p.x-d.p.x,dy=p.y-d.p.y;d.p=p;
    if(d.k==='c'){var c=st.cards[st.sel];c.x=Math.max(.02,Math.min(.98,c.x+dx/st.W));c.y=Math.max(.02,Math.min(.98,c.y+dy/st.H))}
    else if(st.bg){
      var sc=Math.max(st.W/st.bg.width,st.H/st.bg.height)*st.bgZ,fx=(st.bg.width*sc-st.W)/2,fy=(st.bg.height*sc-st.H)/2;
      if(fx>1)st.bgX=Math.max(-1,Math.min(1,st.bgX+dx/fx));if(fy>1)st.bgY=Math.max(-1,Math.min(1,st.bgY+dy/fy));
    }
    sched();
  });
  var up=function(){d=null};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
}
function fit(){
  if(!st||!root)return;var box=root.querySelector('.ks-st'),aw=box.clientWidth,ah=box.clientHeight;if(aw<10||ah<10)return;
  var s=Math.min(aw/st.W,ah/st.H);st.cv.style.width=Math.floor(st.W*s)+'px';st.cv.style.height=Math.floor(st.H*s)+'px';
}

/* ---------- Antarmuka ---------- */
function build(){
  root=document.getElementById('ks');
  if(!root){root=document.createElement('div');root.className='ov';root.id='ks';document.getElementById('app').appendChild(root)}
  root.innerHTML='<div class="hd"><button class="ib g" onclick="ksClose()">'+ic('back')+'</button><h3>Kartu Musik</h3><button class="ib g ks-sv" onclick="ksSave()" aria-label="Simpan">⤓</button></div>'
   +'<div class="ks-st"><canvas id="ksc"></canvas></div>'
   +'<div class="ks-tb"><span class="chip" onclick="ksPhoto()">🖼 Foto</span><span class="chip" onclick="ksSrc()">🎵 Playlist</span><span class="chip" onclick="ksAdd()">＋ Kartu</span><span class="chip" onclick="ksSwap()">🔁 Ganti lagu</span><span class="chip" onclick="ksDel()">🗑 Hapus</span><span class="chip" id="kst" onclick="ksTheme()"></span><span class="chip" id="ksk" onclick="ksSpark()">✨ Kilau</span><span class="chip" id="ksa" onclick="ksRatio()"></span><span class="chip" onclick="ksSave(1)">⤴ Bagikan</span></div>'
   +'<div class="ks-sl"><label><small>Ukuran</small><input id="kss" type="range" min="40" max="150" value="80"></label><label><small>Miring</small><input id="ksr" type="range" min="-30" max="30" value="0"></label><label><small>Zoom foto</small><input id="ksz" type="range" min="100" max="300" value="100"></label></div>'
   +'<input id="ksf" type="file" accept="image/*" hidden>';
  st.cv=root.querySelector('#ksc');bind();
  root.querySelector('#kss').oninput=function(){var c=st.cards[st.sel];if(c){c.s=this.value/100;sched()}};
  root.querySelector('#ksr').oninput=function(){var c=st.cards[st.sel];if(c){c.r=+this.value;sched()}};
  root.querySelector('#ksz').oninput=function(){st.bgZ=this.value/100;sched()};
  root.querySelector('#ksf').onchange=function(){
    var f=this.files&&this.files[0];this.value='';if(!f)return;var u=URL.createObjectURL(f),im=new Image();
    im.onload=function(){if(st.bgUrl)URL.revokeObjectURL(st.bgUrl);st.bgUrl=u;st.bg=im;st.bgX=st.bgY=0;st.bgZ=1;syncSl();sched()};
    im.onerror=function(){URL.revokeObjectURL(u);toast('Foto tidak bisa dibuka')};im.src=u;
  };
}
function labels(){
  root.querySelector('#kst').textContent='🎨 Tema: '+st.theme;
  root.querySelector('#ksk').classList.toggle('a',!!st.spark);
  root.querySelector('#ksa').textContent='▭ Rasio '+st.ratio;
}
function setRatio(r){st.ratio=r;st.W=DIM[r][0];st.H=DIM[r][1];st.cv.width=st.W;st.cv.height=st.H;fit();sched()}

window.ksOpen=function(o){
  o=o||{};var src;
  try{
    if(o.pl!=null&&pls[o.pl])src=srcPl(o.pl);else src=srcPlayer();
  }catch(e){src=null}
  if(!src||!src.list.length){toast(o.pl!=null?'Playlist masih kosong':'Belum ada lagu untuk dibuat kartu');return}
  if(st&&st.bgUrl)URL.revokeObjectURL(st.bgUrl);
  st={cards:[],sel:0,src:src,theme:'gelap',spark:true,ratio:'9:16',W:1080,H:1920,bg:null,bgUrl:'',bgX:0,bgY:0,bgZ:1,raf:0,cv:null,warn:0};
  warned=0;build();fill(src,Math.min(4,src.list.length));setRatio('9:16');labels();syncSl();
  root.classList.add('on');
  requestAnimationFrame(function(){fit();sched()});setTimeout(function(){fit();sched()},450);
  if(document.fonts&&document.fonts.load){document.fonts.load('700 40px Sora').then(sched).catch(function(){})}
};
window.ksClose=function(){if(root)root.classList.remove('on')};
window.ksPhoto=async function(){
  if(!st)return;
  if(st.bg){var k=await uiPick('Foto latar',['Pilih foto baru','Hapus foto']);if(k==null)return;
    if(k===1){st.bg=null;if(st.bgUrl)URL.revokeObjectURL(st.bgUrl);st.bgUrl='';syncSl();sched();return}}
  root.querySelector('#ksf').click();
};
window.ksSrc=async function(){
  if(!st)return;var opts=[],names=['Sedang diputar dan riwayat'];opts.push(srcPlayer);
  names.push('Favorit ('+uniq(favs.map(rs)).length+')');opts.push(srcFav);
  names.push('Semua lagu di Library ('+sg().length+')');opts.push(srcAll);
  pls.forEach(function(p,i){names.push('Playlist: '+p.n+' ('+p.tr.length+')');opts.push(function(){return srcPl(i)})});
  var k=await uiPick('Ambil lagu dari',names);if(k==null)return;
  var s=opts[k]();if(!s.list.length){toast('Daftar itu masih kosong');return}
  fill(s,Math.min(Math.max(st.cards.length,Math.min(4,s.list.length)),s.list.length));syncSl();sched();toast(s.label+': '+st.cards.length+' kartu');
};
window.ksAdd=function(){
  if(!st)return;if(st.cards.length>=6){toast('Maksimal 6 kartu');return}
  var used={};st.cards.forEach(function(c){used[c.t.id]=1});var l=st.src.list,t=l.filter(function(x){return!used[x.id]})[0]||l[st.cards.length%l.length];
  st.cards.push(mkCard(t,{x:.5,y:.5,r:4,s:.8}));st.sel=st.cards.length-1;syncSl();sched();
};
window.ksSwap=async function(){
  if(!st||!st.cards[st.sel])return;var l=st.src.list.slice(0,120);
  var k=await uiPick('Ganti lagu kartu',l.map(function(t){return t.title+' - '+(t.artist||'')}));if(k==null)return;
  var c=st.cards[st.sel],n=mkCard(l[k],c);c.t=n.t;c.dur=n.dur;c.prog=n.prog;sched();
};
window.ksDel=function(){
  if(!st)return;if(st.cards.length<=1){toast('Sisakan minimal 1 kartu');return}
  st.cards.splice(st.sel,1);st.sel=st.cards.length-1;syncSl();sched();
};
window.ksTheme=function(){if(!st)return;st.theme=THEMES[(THEMES.indexOf(st.theme)+1)%THEMES.length];labels();sched()};
window.ksSpark=function(){if(!st)return;st.spark=!st.spark;labels();sched()};
window.ksRatio=function(){if(!st)return;setRatio(RATIOS[(RATIOS.indexOf(st.ratio)+1)%RATIOS.length]);labels()};
window.ksSave=function(share){
  if(!st)return;st.warn=0;draw(true);
  var done=function(b){
    draw(false);
    if(!b){toast('Gagal membuat gambar');return}
    if(st.warn)toast('Sebagian sampul online diganti warna polos agar bisa disimpan');
    var f=null;try{f=new File([b],'kartu-musik.png',{type:'image/png'})}catch(e){}
    if(share===1&&f&&navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:'Kartu Musik Loopify'}).catch(function(){});return}
    var u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download='kartu-musik.png';document.body.appendChild(a);a.click();a.remove();
    setTimeout(function(){URL.revokeObjectURL(u)},4000);if(!st.warn)toast('Gambar disimpan');
  };
  try{st.cv.toBlob(done,'image/png')}catch(e){draw(false);toast('Gambar tidak bisa diekspor')}
};
addEventListener('resize',function(){fit()});

/* Tombol di halaman playlist */
var _op=window.openPl;
if(typeof _op==='function'){
  window.openPl=function(i,keep){
    _op(i,keep);
    try{var ch=document.querySelector('#sp .chips');
      if(ch&&!ch.querySelector('[data-ks]')){var s=document.createElement('span');s.className='chip';s.setAttribute('data-ks','1');s.setAttribute('onclick','ksOpen({pl:'+i+'})');s.textContent='🎴 Kartu Musik';ch.insertBefore(s,ch.firstChild)}}catch(e){}
  };
}
})();
}catch(e){console.error('[loopify] extra23.js',e)}

/* ==== extra24.js ==== */
try{
/* Loopify v4.22 - Semua Artis: kumpulkan semua nama artis dari koleksimu (lagu, favorit, riwayat, playlist, diikuti),
   lalu cari nama + foto channel-nya lewat /api/artist (hanya YouTube). Foto disimpan di perangkat 30 hari
   supaya kuota YouTube hemat. Plus pencarian artis bebas di YouTube. Dimuat setelah extra23.js (pasangan extra24.css). */
(function(){
  'use strict';
  var E=function(s){return esc(s)},Q=function(s,r){return(r||document).querySelector(s)};
  var GEN=/^(Lagu Saya|Link kustom|YouTube|Tidak diketahui|Radio)$/i;
  var DAY=864e5,TTL_HIT=30*DAY,TTL_MISS=3*DAY,STEP=24,BATCH=25,VM={};
  var low=function(s){return String(s||'').trim().toLowerCase()};
  function fmtN(n){n=+n||0;return n>=1e6?(n/1e6).toFixed(1).replace('.0','')+' jt':n>=1e3?Math.round(n/1e3)+' rb':String(n)}

  /* ---------- cache foto di perangkat ---------- */
  var PC=ls.get('arp',{});
  function cget(n){var c=PC[low(n)];if(!c)return undefined;if(Date.now()-c.t>(c.m?TTL_MISS:TTL_HIT))return undefined;return c}
  function cset(n,v){PC[low(n)]=v?{t:Date.now(),id:v.id,name:v.name,img:v.img,subs:v.subs}:{t:Date.now(),m:1};}
  function csave(){
    var k=Object.keys(PC);
    if(k.length>600){k.sort(function(a,b){return PC[a].t-PC[b].t}).slice(0,k.length-600).forEach(function(x){delete PC[x]})}
    ls.set('arp',PC);
  }

  /* ---------- kumpulkan nama artis ---------- */
  function everything(){
    var a=[];
    try{a=a.concat(songs,favs.map(rs),hist.map(rs),pls.reduce(function(r,p){return r.concat(p.tr.map(rs))},[]))}catch(e){}
    return a.filter(function(t){return t&&typeof t==='object'});
  }
  function splitA(s){return String(s||'').split(/\s*(?:,|\bfeat\.?\s|\bft\.?\s|\bfeaturing\b)\s*/i).map(function(x){return x.trim()}).filter(Boolean)}
  function collect(){
    var m={};
    everything().forEach(function(t){
      splitA(t.artist).forEach(function(n){
        if(n.length<2||n.length>60||GEN.test(n))return;
        var k=low(n),o=m[k]||(m[k]={n:n,c:0,img:''});
        o.c++;if(!o.img&&t.img)o.img=t.img;
        if(t.yt&&t.vid&&!VM[k])VM[k]=t.vid;
      });
    });
    try{ls.get('fol',[]).forEach(function(f){var k=low(f.n);if(!f.n)return;var o=m[k]||(m[k]={n:f.n,c:0,img:f.img||''});o.f=1;if(!o.img&&f.img)o.img=f.img})}catch(e){}
    return Object.keys(m).map(function(k){return m[k]}).sort(function(a,b){return(b.f?1:0)-(a.f?1:0)||b.c-a.c||a.n.localeCompare(b.n)});
  }

  /* ---------- ambil foto channel (bertahap, 8 nama per permintaan) ---------- */
  var busy=false,warnQuota=false,failKey=0;
  function resolve(names,done,deep){
    var todo=names.filter(function(n){var c=cget(n);return c===undefined||(deep&&c.m&&!c.deep)});
    if(!todo.length){done&&done();return}
    if(busy){setTimeout(function(){resolve(names,done,deep)},400);return}
    busy=true;
    var chunks=[],SZ=deep?8:BATCH;for(var i=0;i<todo.length;i+=SZ)chunks.push(todo.slice(i,i+SZ));
    var go=function(){
      var c=chunks.shift();
      if(!c){busy=false;csave();done&&done();return}
      fetch('/api/artist?names='+encodeURIComponent(c.map(function(n){var v=VM[low(n)];return n.replace(/[|~]/g,' ')+(v?'~'+v:'')}).join('|'))+(deep?'&s=1':'')).then(function(r){return r.ok?r.json():null}).catch(function(){return null}).then(function(j){
        if(!j||!j.res){failKey++;chunks=[];}
        else{
          if(j.quota){warnQuota=true;chunks=[]}
          Object.keys(j.res).forEach(function(n){cset(n,j.res[n]);if(deep&&!j.res[n])PC[low(n)].deep=1});
        }
        csave();paint();go();
      });
    };
    go();
  }

  /* ---------- halaman Semua Artis ---------- */
  var L=[],SHOW=STEP,FQ='',YQ={},ytTimer=0;
  function sub1(x){var c=cget(x.n);return(x.c?x.c+' lagu':x.f?'Diikuti':'')+(c&&c.subs?(x.c?' · ':'')+fmtN(c.subs)+' subscriber':'')}
  function fb(n){return cov({h:hh(n)})}
  window.x24E=function(i){i.onerror=null;i.src=fb(i.getAttribute('data-n')||'')};
  function card(x,i){
    var c=cget(x.n),img=(c&&c.img)||x.img||'',loading=c===undefined&&busy;
    return'<div class="x24c'+(loading?' ld':'')+(c&&c.img?' yt':'')+'" onclick="x24Go('+i+')"><div class="x24r"><img src="'+E(img||fb(x.n))+'" data-n="'+E(x.n)+'" alt="" loading="lazy" onerror="x24E(this)"></div><b>'+E(x.n)+'</b><small>'+E(sub1(x))+'</small></div>';
  }
  function view(){
    var q=low(FQ),A=L.filter(function(x){return!q||low(x.n).indexOf(q)>=0});
    window.x24V=A;
    var vis=q?A:A.slice(0,SHOW),h='';
    h+=vis.length?'<div class="x24g">'+vis.map(function(x){return card(x,A.indexOf(x))}).join('')+'</div>':'<div class="em">'+(L.length?'Tidak ada artis dengan nama itu di koleksimu.':'Belum ada artis. Tambahkan lagu, favorit, atau putar video dulu.')+'</div>';
    var miss=L.filter(function(x){var c=cget(x.n);return c&&c.m&&!c.deep});
    if(!q&&miss.length)h+='<button class="btn g x24m" onclick="x24Deep()">Cari '+Math.min(8,miss.length)+' foto yang belum ketemu (pakai ±100 kuota per artis)</button>';
    if(!q&&A.length>SHOW)h+='<button class="btn g x24m" onclick="x24More()">Muat '+Math.min(STEP,A.length-SHOW)+' artis lagi ('+(A.length-SHOW)+' tersisa)</button>';
    return h;
  }
  function ytView(){
    var q=String(FQ).trim();
    if(q.length<2)return'';
    var r=YQ[q];
    if(r===undefined)return'<div class="sec"><h3>Artis online</h3></div><div class="em">Mencari “'+E(q)+'” online…</div>';
    if(!r.length)return'<div class="sec"><h3>Artis online</h3></div><div class="em">Tidak ada channel yang cocok.</div>';
    window.x24Y=r;
    return'<div class="sec"><h3>Artis online</h3></div><div class="x24g">'+r.map(function(x,i){
      return'<div class="x24c yt" onclick="x24GoY('+i+')"><div class="x24r"><img src="'+E(x.img||fb(x.name))+'" data-n="'+E(x.name)+'" alt="" loading="lazy" onerror="x24E(this)"></div><b>'+E(x.name)+'</b><small>'+(x.subs?fmtN(x.subs)+' subscriber':'Channel')+'</small></div>';
    }).join('')+'</div>';
  }
  function paint(){
    var g=Q('#x24l'),y=Q('#x24y'),s=Q('#x24s');
    if(!g)return;
    g.innerHTML=view();if(y)y.innerHTML=ytView();
    if(s){
      var got=L.filter(function(x){var c=cget(x.n);return c&&c.img}).length;
      s.textContent=L.length+' artis · '+got+' foto channel'+(busy?' · memuat…':'');
    }
    var w=Q('#x24w');if(w)w.style.display=warnQuota||failKey?'':'none';
  }
  function loadVisible(){
    var q=low(FQ),A=L.filter(function(x){return!q||low(x.n).indexOf(q)>=0});
    resolve((q?A.slice(0,12):A.slice(0,SHOW)).map(function(x){return x.n}),paint);
  }
  window.x24Deep=function(){
    var m=L.filter(function(x){var c=cget(x.n);return c&&c.m&&!c.deep}).slice(0,8).map(function(x){return x.n});
    resolve(m,paint,1);paint();
  };
  window.x24More=function(){SHOW+=STEP;paint();loadVisible()};
  window.x24Go=function(i){
    var x=(window.x24V||[])[i];if(!x)return;
    var c=cget(x.n);
    if(c&&c.id&&window.x16Ch)window.x16Ch({src:'yt',id:c.id,name:x.n,img:c.img,subs:c.subs||0,v:0});
    else artistPg(x.n);
  };
  window.x24GoY=function(i){
    var x=(window.x24Y||[])[i];if(!x)return;
    window.x16Ch?window.x16Ch(x):artistPg(x.name);
  };
  window.x24Q=function(v){
    FQ=v;paint();clearTimeout(ytTimer);
    var q=String(v).trim();
    if(q.length<2)return;
    loadVisible();
    ytTimer=setTimeout(function(){
      if(YQ[q]!==undefined){paint();return}
      fetch('/api/artist?q='+encodeURIComponent(q)).then(function(r){return r.ok?r.json():[]}).catch(function(){return[]}).then(function(a){
        YQ[q]=Array.isArray(a)?a:[];if(String(FQ).trim()==q)paint();
      });
    },650);
  };
  window.x24Open=function(){
    try{clp()}catch(e){}
    L=collect();SHOW=STEP;FQ='';
    var top=L.filter(function(x){var c=cget(x.n);return c&&c.img}).slice(0,3);
    sub(shd('Semua Artis')+
      '<div class="x24h"><div class="x24hb"><b>Semua artis kamu</b><span id="x24s"></span></div></div>'+
      '<div class="x24sr"><input id="x24i" type="search" placeholder="Cari artis di koleksimu atau online" autocomplete="off" oninput="x24Q(this.value)"></div>'+
      '<div id="x24w" class="x24w" style="display:none">Foto channel belum bisa dimuat. Cek <code>YOUTUBE_API_KEY</code> di Vercel atau kuota harian. Coba lagi besok atau buka ulang halaman ini.</div>'+
      '<div id="x24l"></div><div id="x24y"></div>');
    paint();loadVisible();
  };

  /* ---------- tombol masuk: Library > Artis dan Beranda ---------- */
  var _al=window.arList;
  window.arList=function(){
    var h=_al.apply(this,arguments);
    return'<div class="x24bn" onclick="x24Open()"><div class="x24bi">✨</div><div><b>Semua Artis</b><small>Nama dan foto channel</small></div><span>›</span></div>'+h;
  };
  function home(v){
    var all=collect().slice(0,12);if(!all.length)return;
    var anchor=Q('[data-x16h]',v)||Q('.hero',v);if(!anchor)return;
    var d=document.createElement('div');d.setAttribute('data-x24h','1');
    var draw=function(){
      window.x24HL=all;
      d.innerHTML='<div class="sec"><h3>Artis dari koleksimu</h3><a onclick="x24Open()">Lihat Semua</a></div><div class="hs x24hs">'+all.map(function(x,i){
        var c=cget(x.n),img=(c&&c.img)||x.img||'';
        return'<div class="cd x24a" onclick="x24GoH('+i+')"><div class="x24r"><img src="'+E(img||fb(x.n))+'" data-n="'+E(x.n)+'" alt="" onerror="x24E(this)"></div><b>'+E(x.n)+'</b></div>';
      }).join('')+'</div>';
    };
    draw();anchor.insertAdjacentElement('afterend',d);
    // hanya muat foto untuk 8 artis teratas di Beranda (hemat kuota); sisanya di halaman Semua Artis
    resolve(all.slice(0,8).map(function(x){return x.n}),function(){if(d.isConnected)draw()});
  }
  window.x24GoH=function(i){var x=(window.x24HL||[])[i];if(!x)return;window.x24V=[x];window.x24Go(0)};
  function deco(){
    var v=Q('#v');if(!v)return;
    if(Q('.hero',v)&&!Q('[data-x24h]',v))home(v);
  }
  var vv=Q('#v');
  if(vv&&window.MutationObserver)new MutationObserver(function(){setTimeout(function(){try{deco()}catch(e){console.error(e)}},60)}).observe(vv,{childList:true});
  setTimeout(function(){try{deco()}catch(e){}},500);
})();
}catch(e){console.error('[loopify] extra24.js',e)}

/* ==== extra25.js ==== */
try{
/* Loopify v4.23 - Halaman artis ala Spotify: header foto besar berwarna dari foto, tombol Putar/Acak/Ikuti/Radio,
   Populer (bernomor, 5 lalu Lihat lainnya), Rilis terbaru, Diskografi (Album / Single / Remix),
   "Sering kamu putar bersama" (dihitung dari playlistmu, tanpa kuota), Koleksimu, dan Tentang.
   Menggantikan tampilan x16Ch dari extra16 untuk artis YouTube. Dimuat setelah extra24.js (pasangan extra25.css). */
(function(){
  'use strict';
  var E=function(s){return esc(s)},Q=function(s,r){return(r||document).querySelector(s)};
  var GEN=/^(Lagu Saya|Link kustom|YouTube|Tidak diketahui|Radio)$/i;
  var low=function(s){return String(s||'').trim().toLowerCase()};
  function fmtN(n){n=+n||0;var d=function(x){return x.toFixed(1).replace('.0','').replace('.',',')};return n>=1e9?d(n/1e9)+' M':n>=1e6?d(n/1e6)+' jt':n>=1e3?Math.round(n/1e3)+' rb':String(n)}
  function tgl(ts){try{return new Date(ts).toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'})}catch(e){return''}}
  function img(a){return E(cov(a.img?{img:a.img}:{h:hh(a.name||a.n||'x')}))}

  var DATA={},ALB={},S=null;

  /* ---------- data lokal: koleksi + artis yang sering diputar bersama ---------- */
  function everything(){
    var a=[];try{a=a.concat(songs,favs.map(rs),hist.map(rs),pls.reduce(function(r,p){return r.concat(p.tr.map(rs))},[]))}catch(e){}
    return a.filter(function(t){return t&&typeof t==='object'});
  }
  function own(name){
    var k=low(name),seen={};
    return everything().filter(function(t){var ok=low(t.artist)==k&&t.id!=null&&!seen[t.id];if(ok)seen[t.id]=1;return ok});
  }
  function together(name){
    var k=low(name),c={},nm={};
    var lists_=[];try{pls.forEach(function(p){lists_.push(p.tr.map(rs))});lists_.push(favs.map(rs));lists_.push(hist.map(rs))}catch(e){}
    lists_.forEach(function(l){
      var arts={};l.forEach(function(t){if(t&&t.artist&&!GEN.test(t.artist))arts[low(t.artist)]=t.artist});
      if(!arts[k])return;
      Object.keys(arts).forEach(function(x){if(x==k)return;c[x]=(c[x]||0)+1;nm[x]=arts[x]});
    });
    return Object.keys(c).sort(function(a,b){return c[b]-c[a]}).slice(0,10).map(function(x){return{name:nm[x],n:c[x]}});
  }
  function photo(n){try{var c=(ls.get('arp',{}))[low(n)];return c&&c.img||''}catch(e){return''}}

  /* ---------- Ikuti (format sama dengan extra16) ---------- */
  function fol(){return ls.get('fol',[])}
  function isFol(n){return fol().some(function(x){return low(x.n)==low(n)})}
  function folTg(a){
    var l=fol(),k=low(a.name),j=l.findIndex(function(x){return low(x.n)==k});
    if(j>=0)l.splice(j,1);else l.unshift({n:a.name,img:a.img||'',s:'yt',i:a.id||''});
    ls.set('fol',l);
  }

  /* ---------- warna header dari foto artis ---------- */
  function tint(src,el){
    if(!src||!/^https:/.test(src))return;
    var im=new Image();im.crossOrigin='anonymous';
    im.onload=function(){
      try{
        var c=document.createElement('canvas');c.width=c.height=10;var x=c.getContext('2d');x.drawImage(im,0,0,10,10);
        var d=x.getImageData(0,0,10,10).data,r=0,g=0,b=0,n=0;
        for(var i=0;i<d.length;i+=4){if(d[i+3]<200)continue;r+=d[i];g+=d[i+1];b+=d[i+2];n++}
        if(n&&el.isConnected)el.style.setProperty('--hc','rgb('+Math.round(r/n*.8)+','+Math.round(g/n*.8)+','+Math.round(b/n*.8)+')');
      }catch(e){}
    };
    im.src=src;
  }

  /* ---------- halaman ---------- */
  function get(url,k){return x73Get(url).then(function(j){var l=j[k]||[];if(j.err)l.err=j.err;return l})}
  function mk(x){return Object.assign(mkV(x.id,x.title,x.artist),{rmx:x.rmx,v:x.v,ts:x.ts,d:x.d})}
  function open(a){
    try{clp()}catch(e){}
    var key=a.id;
    S={a:a,key:key,more:false,tab:'',pop:null,all:null};
    var mine=own(a.name),tg=together(a.name);
    sub(shd(E(a.name))+
      '<div class="x25" id="x25">'+
        '<div class="x25h" id="x25h"><div class="x25bg" style="background-image:url(\''+img(a).replace(/'/g,'%27')+'\')"></div>'+
          '<div class="x25ph"><img src="'+img(a)+'" alt="" data-n="'+E(a.name)+'" onerror="x24E&&x24E(this)"></div>'+
          '<h1>'+E(a.name)+'</h1>'+
          '</div>'+
        '<div class="x25ac"><button class="x25play" id="x25play" onclick="x25Play()" aria-label="Putar">▶</button>'+
          '<button class="x25ic" onclick="x25Shuf()" aria-label="Acak">⤮</button>'+
          '<button class="x25fb" id="x25fb"></button>'+
          '<button class="x25ic" onclick="x25Rad()" aria-label="Radio" title="Radio artis">📻</button></div>'+
        '<div id="x25pop"><div class="sec"><h3>Populer</h3></div><div class="x25sk"></div><div class="x25sk"></div><div class="x25sk"></div></div>'+
        '<div id="x25new"></div>'+
        '<div id="x25dis"></div>'+
        (mine.length?'<div class="sec"><h3>Koleksimu</h3></div><div id="x25own"></div>':'')+
        (tg.length?'<div class="sec"><h3>Sering kamu putar bersama</h3></div><div class="hs x25tg">'+tg.map(function(x,i){var p=photo(x.name);return'<div class="cd x25a" onclick="x25Sim('+i+')"><div class="x25r"><img src="'+E(p||cov({h:hh(x.name)}))+'" data-n="'+E(x.name)+'" alt="" onerror="x24E&&x24E(this)"></div><b>'+E(x.name)+'</b><small>'+(+x.n||0)+' playlist</small></div>'}).join('')+'</div>':'')+
        '<div id="x25ab"></div>'+
      '</div>');
    window.x25T=tg;
    if(mine.length){lists.x25o=mine;var o=Q('#x25own');if(o)o.innerHTML=rows('x25o',mine)}
    var b=Q('#x25fb');
    var paint=function(){var on=isFol(a.name);b.textContent=on?'Mengikuti':'Ikuti';b.className='x25fb'+(on?' on':'')};
    b.onclick=function(){folTg(a);paint()};paint();
    tint(a.img,Q('#x25'));
    about();
    if(DATA[key])fill(DATA[key]);
    else get('/api/artist?src=yt&id='+encodeURIComponent(a.id)+'&top=1&name='+encodeURIComponent(a.name),'tracks').then(function(t){
      if(t.length)return t;
      // cadangan: pencarian video channel (lebih mahal, hanya kalau jalur hemat kosong)
      return get('/api/artist?src=yt&id='+encodeURIComponent(a.id)+'&name='+encodeURIComponent(a.name),'tracks');
    }).then(function(t){
      if(!t.length&&t.err){if(S&&S.key==key){S.err=t.err;fill([])}return}   /* gagal: jangan disimpan, supaya bisa dicoba lagi */
      DATA[key]=t.map(mk);
      if(S&&S.key==key)fill(DATA[key]);
    });
  }
  function popList(){return(S.all||[]).filter(function(t){return!t.rmx}).sort(function(a,b){return(b.v||0)-(a.v||0)})}
  function newList(){return(S.all||[]).filter(function(t){return t.ts}).sort(function(a,b){return b.ts-a.ts})}
  function fill(all){
    if(!S)return;
    S.all=all;
    var pop=popList();if(!pop.length)pop=all.slice();
    lists.x25p=pop.slice(0,30);
    paintPop();
    var nw=newList().filter(function(t){return!t.rmx}).slice(0,10);
    var el=Q('#x25new');
    if(el&&nw.length){
      lists.x25n=nw;
      var f=nw[0];
      el.innerHTML='<div class="sec"><h3>Rilis terbaru</h3></div>'+
        '<div class="x25nw" onclick="P(\'x25n\',0)"><img src="'+E(f.img)+'" alt=""><div><small>'+E(tgl(f.ts))+'</small><b>'+E(f.title)+'</b><span>▶ Putar</span></div></div>'+
        (nw.length>1?'<div class="hs">'+nw.slice(1).map(function(t,i){return'<div class="cd" onclick="P(\'x25n\','+(i+1)+')"><img src="'+E(t.img)+'" alt=""><b>'+E(t.title)+'</b><small>'+E(tgl(t.ts))+'</small></div>'}).join('')+'</div>':'');
    }
    S.tab=S.tab||'';
    disco();
  }
  function paintPop(){
    var el=Q('#x25pop');if(!el||!S)return;
    var L=lists.x25p||[];
    if(!L.length){el.innerHTML='<div class="sec"><h3>Populer</h3></div><div class="em">'+E(S.err||'Belum ada lagu yang bisa diputar.')+'</div>';return}
    var n=S.more?10:5,show=L.slice(0,n);
    lists.x25s=show;
    el.innerHTML='<div class="sec"><h3>Populer</h3></div><div class="x25ol">'+show.map(function(t,i){
      return'<div class="x25p" onclick="P(\'x25p\','+i+')"><span class="x25n">'+(i+1)+'</span><img src="'+E(t.img)+'" alt=""><div><b>'+E(t.title)+'</b></div><button class="x25mo" onclick="event.stopPropagation();x25Q('+i+')" aria-label="Tambah ke antrean">＋</button></div>';
    }).join('')+'</div>'+(L.length>5?'<button class="x25lm" onclick="x25More()">'+(S.more?'Lihat lebih sedikit':'Lihat lainnya')+'</button>':'');
  }
  function disco(){
    var el=Q('#x25dis');if(!el||!S)return;
    var a=S.a,all=S.all||[];
    var singles=newList().filter(function(t){return!t.rmx}),rmx=all.filter(function(t){return t.rmx});
    var albums=ALB[a.id];
    var tabs=[['alb','Album'],['sg','Single & Video'],['rmx','Remix']].filter(function(x){return x[0]=='alb'?albums===undefined||albums.length:x[0]=='sg'?singles.length:rmx.length});
    if(!tabs.length){el.innerHTML='';return}
    if(!S.tab||!tabs.some(function(x){return x[0]==S.tab}))S.tab=tabs[0][0];
    var body='';
    if(S.tab=='alb'){
      if(albums===undefined){
        body='<div class="em">Memuat album…</div>';
        get('/api/artist?src=yt&albums=1&id='+encodeURIComponent(a.id),'albums').then(function(l){ALB[a.id]=l;if(S&&S.a.id==a.id)disco()});
      }else{
        window.x25A=albums.map(function(x){return Object.assign({},x,{artist:a.name,aid:a.id})});
        body='<div class="hs">'+albums.map(function(x,i){return'<div class="cd" onclick="x25Al('+i+')"><img src="'+E(cov(x.img?{img:x.img}:{h:hh(x.name)}))+'" alt=""><b>'+E(x.name)+'</b><small>'+(+x.n?(+x.n)+' lagu':'Album')+'</small></div>'}).join('')+'</div>';
      }
    }else{
      var L=(S.tab=='sg'?singles:rmx).slice(0,30);lists.x25d=L;
      body='<div class="hs">'+L.map(function(t,i){return'<div class="cd" onclick="P(\'x25d\','+i+')"><img src="'+E(t.img)+'" alt=""><b>'+E(t.title)+'</b><small>'+(S.tab=='sg'?E(tgl(t.ts)):'Remix')+'</small></div>'}).join('')+'</div>';
    }
    el.innerHTML='<div class="sec"><h3>Diskografi</h3></div><div class="chips">'+tabs.map(function(x){return'<span class="chip '+(S.tab==x[0]?'a':'')+'" onclick="x25Tab(\''+x[0]+'\')">'+x[1]+'</span>'}).join('')+'</div>'+body;
  }
  function about(){
    var el=Q('#x25ab');if(!el||!S)return;
    var a=S.a,mine=own(a.name).length;
    el.innerHTML='<div class="sec"><h3>Tentang</h3></div><div class="x25ab"><div class="x25abi" style="background-image:url(\''+img(a).replace(/'/g,'%27')+'\')"><div><b>'+E(a.name)+'</b><small>'+(a.subs?fmtN(a.subs)+' subscriber':'Channel')+(mine?' · '+mine+' lagu di koleksimu':'')+'</small></div></div></div>';
  }

  /* ---------- aksi ---------- */
  window.x25Play=function(){if(lists.x25p&&lists.x25p.length)P('x25p',0);else toast('Lagu belum selesai dimuat')};
  window.x25Shuf=function(){
    var l=(lists.x25p||[]).slice();if(!l.length){toast('Lagu belum selesai dimuat');return}
    lists.x25a=l.sort(function(){return Math.random()-.5});P('x25a',0);
  };
  window.x25Rad=function(){
    var t=(lists.x25p||[])[0];
    if(!t){toast('Lagu belum selesai dimuat');return}
    if(typeof window.x21Radio=='function')window.x21Radio(t);else P('x25p',0);
  };
  window.x25More=function(){S.more=!S.more;paintPop()};
  window.x25Q=function(i){
    var t=(lists.x25s||[])[i];if(!t)return;
    try{if(!cur){play([t],0);openP();return}q.push(t);toast('Ditambahkan ke antrean')}catch(e){}
  };
  window.x25Tab=function(t){S.tab=t;disco()};
  window.x25Sim=function(i){var x=(window.x25T||[])[i];if(x)artistPg(x.name)};
  window.x25Al=function(i){var al=(window.x25A||[])[i];if(al&&window.x26Alb)window.x26Alb(al)};

  /* ---------- pasang: ganti x16Ch untuk artis YouTube ---------- */
  var _ch=window.x16Ch;
  window.x16Ch=function(a){
    if(a&&a.src=='yt'&&a.id)return open(a);
    return _ch?_ch(a):undefined;
  };
})();
}catch(e){console.error('[loopify] extra25.js',e)}

/* ==== extra26.js ==== */
try{
/* Loopify v4.24 - (1) kartu "Hasil teratas" di pencarian, (2) simpan Album + tab Album di Library,
   (3) notifikasi rilis baru dari artis yang diikuti (cek saat aplikasi dibuka + Periodic Sync di PWA yang terpasang).
   Dimuat setelah extra25.js (pasangan extra26.css). */
(function(){
  'use strict';
  var E=function(s){return esc(s)},Q=function(s,r){return(r||document).querySelector(s)};
  var low=function(s){return String(s||'').trim().toLowerCase()};
  function fmtN(n){n=+n||0;var d=function(x){return x.toFixed(1).replace('.0','').replace('.',',')};return n>=1e9?d(n/1e9)+' M':n>=1e6?d(n/1e6)+' jt':n>=1e3?Math.round(n/1e3)+' rb':String(n)}

  /* ================= 1. Hasil teratas ================= */
  function top(){
    var b=Q('#x16'),qi=Q('#qi');if(!b||!qi)return;
    var q=low(typeof lq=='string'?lq:'');
    var old=Q('[data-x26t]',b);
    if(!q||q.length<2){if(old)old.remove();return}
    var f=Q('#x16f .chip.a');if(f&&f.textContent!=='Semua'){if(old)old.remove();return}
    var A=window.x16A||[],a=A[0],h='';
    var rel=function(n){var x=low(n);return x&&(x.indexOf(q)>=0||q.indexOf(x)>=0)};
    if(a&&rel(a.name)){
      h='<div class="x26t" onclick="x16AG(0)"><img src="'+E(cov(a.img?{img:a.img}:{h:hh(a.name)}))+'" class="r" alt=""><b>'+E(a.name)+'</b><small><i>Artis</i>'+(a.subs?' · '+fmtN(a.subs)+' subscriber':'')+'</small><span class="x26p">▶</span></div>';
    }else if(typeof lres!='undefined'&&lres&&lres[0]){
      var t=lres[0];
      h='<div class="x26t" onclick="P(\'sr\',0)"><img src="'+E(cov(t))+'" alt=""><b>'+E(t.title)+'</b><small><i>Lagu</i> · '+E(t.artist||'')+'</small><span class="x26p">▶</span></div>';
    }
    var sig=h?h.length+q:'';
    if(old&&old.getAttribute('data-x26t')==sig)return;
    if(old)old.remove();
    if(!h)return;
    var d=document.createElement('div');d.setAttribute('data-x26t',sig);
    d.innerHTML='<div class="sec"><h3>Hasil teratas</h3></div>'+h;
    b.insertBefore(d,b.firstChild);
  }

  /* ================= 2. Simpan Album + tab Album di Library ================= */
  function sal(){return ls.get('sal',[])}
  function isSaved(id){return sal().some(function(x){return x.id==id})}
  function saveTg(al){
    var l=sal(),j=l.findIndex(function(x){return x.id==al.id});
    if(j>=0)l.splice(j,1);else l.unshift({id:al.id,name:al.name,img:al.img||'',n:al.n||0,artist:al.artist||'',aid:al.aid||''});
    ls.set('sal',l);return j<0;
  }
  window.x26Alb=function(al){
    if(!al)return;
    sub(shd(E(al.name))+'<div class="x16hd"><img src="'+E(cov(al.img?{img:al.img}:{h:hh(al.name)}))+'" alt=""><h2>'+E(al.name)+'</h2><small>Album · '+E(al.artist||'')+'</small><button class="x26sv" id="x26sv"></button></div><div id="x26at"><div class="em">Memuat…</div></div>');
    var bt=Q('#x26sv');
    var paint=function(){var on=isSaved(al.id);bt.textContent=on?'✓ Tersimpan di Library':'＋ Simpan ke Library';bt.className='x26sv'+(on?' on':'')};
    bt.onclick=function(){var on=saveTg(al);toast(on?'Album disimpan':'Album dihapus dari Library');paint()};paint();
    x73Get('/api/artist?src=yt&album='+encodeURIComponent(al.id)).then(function(j){
      var t=(j.tracks||[]).map(function(x){return Object.assign(mkV(x.id,x.title,x.artist),{rmx:x.rmx})});
      lists.x26al=t;
      var el=Q('#x26at'),sm=Q('.x16hd small');
      if(sm)sm.textContent='Album · '+(al.artist||'')+' · '+t.length+' lagu';
      if(j.err){if(sm)sm.textContent='Album · '+(al.artist||'');if(el)el.innerHTML='<div class="em">'+E(j.err)+'</div>';return}
      if(el)el.innerHTML=t.length?'<div class="x16pb"><button class="btn" onclick="P(\'x26al\',0)">▶ Putar</button><button class="btn g" onclick="lists.x26al=lists.x26al.slice().sort(function(){return Math.random()-.5});P(\'x26al\',0)">⤮ Acak</button></div>'+rows('x26al',t):'<div class="em">Album kosong atau tidak bisa diputar.</div>';
    });
  };
  window.x26AlG=function(i){window.x26Alb(sal()[i])};
  function albBody(){
    var l=sal();
    if(!l.length)return'<div class="em">Belum ada album. Buka halaman artis, ketuk sebuah album di Diskografi, lalu pilih “Simpan ke Library”.</div>';
    return'<div class="x16g2 x26ag">'+l.map(function(x,i){return'<div class="x26ac" onclick="x26AlG('+i+')"><img src="'+E(cov(x.img?{img:x.img}:{h:hh(x.name)}))+'" alt=""><b>'+E(x.name)+'</b><small>'+E(x.artist||'Album')+'</small></div>'}).join('')+'</div>';
  }
  var _lib=V.library;
  V.library=function(){
    var html,isAl=lt==='al';
    if(isAl){lt='fav';try{html=_lib()}finally{lt='al'}}else html=_lib();
    var i=html.indexOf('<div class="chips">');if(i<0)return html;
    var j=html.indexOf('</div>',i);
    var chips=html.slice(i,j);
    if(isAl)chips=chips.replace(/chip a"/g,'chip "').replace(/class="chip "/g,'class="chip "');
    chips+='<span class="chip '+(isAl?'a':'')+'" onclick="lt=\'al\';go(\'library\')">Album</span>';
    var out=html.slice(0,i)+chips+'</div>';
    return isAl?out+albBody():out+html.slice(j+6);
  };

  /* ================= 3. Notifikasi rilis baru ================= */
  function fol(){return ls.get('fol',[]).filter(function(x){return x.i&&x.s=='yt'})}
  function seen(){return ls.get('seen',{})}
  function syncCache(){
    try{
      if(!window.caches)return;
      var s=seen(),l=fol().slice(0,8).map(function(x){return{i:x.i,n:x.n,last:s[x.i]||''}});
      caches.open('ma-fol').then(function(c){return c.put('/__fol',new Response(JSON.stringify(l),{headers:{'Content-Type':'application/json'}}))}).catch(function(){});
    }catch(e){}
  }
  function notify(title,body,tag){
    try{
      var N=window.LoopifyNative;
      if(N&&typeof N.systemNotify==='function'){
        N.systemNotify(String(title||'Loopify'),String(body||''),String(tag||'loopify'));
        return;
      }
      if(!('Notification' in window)||Notification.permission!=='granted'||!navigator.serviceWorker)return;
      navigator.serviceWorker.ready.then(function(r){r.showNotification(title,{body:body,icon:'icon-192.png',badge:'icon-192.png',tag:tag,renotify:true})}).catch(function(){});
    }catch(e){}
  }
  var checking=false;
  function check(){
    var f=fol().slice(0,8);if(!f.length||checking)return;
    var lc=ls.get('relchk',0);if(Date.now()-lc<4*3600e3)return;
    checking=true;
    var s=seen(),fresh=[];
    Promise.all(f.map(function(a){
      return fetch('/api/artist?src=yt&latest=1&n=1&id='+encodeURIComponent(a.i)+'&name='+encodeURIComponent(a.n)).then(function(r){return r.ok?r.json():{}}).catch(function(){return{}}).then(function(j){
        var t=(j.tracks||[])[0];if(!t)return;
        if(s[a.i]&&s[a.i]!==t.id)fresh.push({a:a,t:t});
        s[a.i]=t.id;
      });
    })).then(function(){
      ls.set('seen',s);ls.set('relchk',Date.now());checking=false;syncCache();
      if(!fresh.length)return;
      var n=fresh.length;
      toast(n==1?fresh[0].a.n+' merilis lagu baru: '+fresh[0].t.title:n+' artis yang kamu ikuti punya rilis baru');
      fresh.slice(0,3).forEach(function(x){notify(x.a.n+' rilis baru',x.t.title,'new-'+x.a.i)});
      ls.set('newc',null); // paksa Beranda memuat ulang rilis terbaru
    });
  }
  function askPerm(){
    try{
      if(!('Notification' in window)||Notification.permission!=='default')return;
      Notification.requestPermission().then(function(p){
        if(p==='granted'){toast('Notifikasi rilis baru aktif');regSync()}
      }).catch(function(){});
    }catch(e){}
  }
  function regSync(){
    try{
      if(!navigator.serviceWorker||!('periodicSync' in ServiceWorkerRegistration.prototype))return;
      navigator.serviceWorker.ready.then(function(r){return r.periodicSync.register('ma-new',{minInterval:12*3600e3})}).catch(function(){});
    }catch(e){}
  }
  // minta izin saat pertama kali mengetuk Ikuti (harus dari ketukan pengguna)
  document.addEventListener('click',function(e){
    var b=e.target&&e.target.closest&&e.target.closest('#x25fb,#x16fb');
    if(!b)return;
    setTimeout(function(){
      var l=fol();if(!l.length)return;
      syncCache();
      if('Notification' in window&&Notification.permission==='default'&&!ls.get('npAsk',0)){ls.set('npAsk',1);askPerm()}
      ls.set('relchk',0);setTimeout(check,400);
    },150);
  },true);

  /* ================= pasang ================= */
  var vv=Q('#v');
  if(vv&&window.MutationObserver)new MutationObserver(function(){try{top()}catch(e){}}).observe(vv,{childList:true,subtree:true});
  setTimeout(function(){try{syncCache();regSync();check()}catch(e){}},4000);
  document.addEventListener('visibilitychange',function(){if(!document.hidden)setTimeout(function(){try{check()}catch(e){}},1500)});
})();
}catch(e){console.error('[loopify] extra26.js',e)}

/* ==== extra27.js ==== */
try{
/* v4.25 (diperkuat v4.30): tetap memutar saat layar mati / aplikasi di latar belakang (APK WebView).
   1) Pemutar YouTube yang dijeda sistem (bukan oleh pengguna) dilanjutkan otomatis.
   2) Audio senyap berulang menjaga WebView tetap dianggap "sedang memutar" oleh Android.
   Dimuat setelah extra26.js. */
(function(){
  var want=false,lastUser=0,silent=null;
  /* v4.30: loop 10 detik dengan derau sangat halus (sekitar -70 dBFS, tidak terdengar) dan volume penuh.
     Versi lama persis nol dan volume .01, sehingga Chrome/WebView menganggapnya senyap total dan tidak menjaga proses tetap hidup. */
  function mkSilent(){
    if(silent)return silent;
    try{
      var sr=8000,n=sr*10,b=new Uint8Array(44+n*2),d=new DataView(b.buffer);
      var w=function(o,s){for(var i=0;i<s.length;i++)b[o+i]=s.charCodeAt(i)};
      w(0,'RIFF');d.setUint32(4,36+n*2,true);w(8,'WAVEfmt ');d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);
      d.setUint32(24,sr,true);d.setUint32(28,sr*2,true);d.setUint16(32,2,true);d.setUint16(34,16,true);w(36,'data');d.setUint32(40,n*2,true);
      for(var i=0;i<n;i++)d.setInt16(44+i*2,Math.round((Math.random()*2-1)*10),true);
      silent=new Audio(URL.createObjectURL(new Blob([b],{type:'audio/wav'})));silent.loop=true;silent.volume=1;
    }catch(e){}
    return silent;
  }
  function keep(on){var a=mkSilent();if(!a)return;try{if(on){var p=a.play();p&&p.catch&&p.catch(function(){})}else a.pause()}catch(e){}}
  function ytOn(){try{return typeof act!=='undefined'&&typeof yAct!=='undefined'&&act===yAct&&typeof yp!=='undefined'&&yp&&yp.getPlayerState}catch(e){return false}}
  function userStop(){want=false;lastUser=Date.now();keep(false)}
  /* pause dari tombol aplikasi / notifikasi / sleep timer = kemauan pengguna */
  try{var op=yAct.pause;yAct.pause=function(){userStop();return op.apply(this,arguments)}}catch(e){}
  try{var osf=window.slFire;if(typeof osf==='function')window.slFire=function(){userStop();return osf.apply(this,arguments)}}catch(e){}
  try{var ov=window.vOff;if(typeof ov==='function')window.vOff=function(){userStop();return ov.apply(this,arguments)}}catch(e){}
  setInterval(function(){
    if(!ytOn())return;
    var s;try{s=yp.getPlayerState()}catch(e){return}
    if(s===1){want=true;keep(true);return}
    if(s===2&&want){
      /* jangan lawan pengguna yang menjeda lewat kontrol di dalam video YouTube */
      var ae=document.activeElement;
      if(!document.hidden&&ae&&ae.tagName==='IFRAME'&&Date.now()-lastUser>0&&document.hasFocus())return;
      try{yp.playVideo()}catch(e){}
    }
  },1000);
  /* v4.30: lanjutkan lewat EVENT, bukan hanya timer. Saat layar mati/di latar belakang, setInterval ditahan browser
     (bisa sampai 1x per menit), sedangkan callback status pemutar YouTube tetap datang. Jeda yang bukan dari pengguna
     (want masih true) dan terjadi saat halaman tersembunyi langsung dilanjutkan, dicoba beberapa kali. */
  function resumeHidden(){
    if(!want||!ytOn()||!document.hidden)return;
    [150,800,2500,6000].forEach(function(ms){setTimeout(function(){
      try{if(want&&document.hidden&&Date.now()-lastUser>1500&&yp.getPlayerState()===2)yp.playVideo()}catch(e){}
    },ms)});
  }
  try{var ovs=window.vSt;if(typeof ovs==='function')window.vSt=function(e){var r=ovs.apply(this,arguments);try{if(e&&e.data===2)resumeHidden()}catch(x){}return r}}catch(e){}
  document.addEventListener('visibilitychange',function(){if(document.hidden)resumeHidden()});
  addEventListener('pagehide',function(){resumeHidden()});
  ['pageshow','resume'].forEach(function(ev){document.addEventListener(ev,function(){
    try{if(want&&ytOn()&&Date.now()-lastUser>1500&&yp.getPlayerState()===2)yp.playVideo();if(want)keep(true)}catch(e){}
  })});
})();
}catch(e){console.error('[loopify] extra27.js',e)}

/* ==== extra28.js ==== */
try{
/* v4.26: fitur pemutaran.
   1) Transisi halus (fade in/out) juga untuk lagu YouTube, mengikuti pengaturan "transisi halus" yang sudah ada.
   2) Ingat posisi per lagu panjang (8 menit ke atas: mix, podcast, set DJ) dan lanjut otomatis.
   3) Tombol kecepatan membuka panel Kecepatan & Nada (geser 0.5x-2x, preset, opsi nada ikut berubah).
   Dimuat setelah extra27.js. */
(function(){
  var st=document.createElement('style');
  st.textContent='.x28c{flex:1 1 auto;min-width:56px;padding:10px 0;border-radius:12px;border:0;background:var(--c);color:var(--tx,#fff);font-weight:700}'+
    '.x28c.on{background:var(--g,var(--p2));color:#fff}';
  document.head.appendChild(st);

  /* ---------- 1. fade in/out untuk lagu YouTube ---------- */
  var lastVol=100;
  setInterval(function(){
    try{
      if(typeof act==='undefined'||act!==yAct||!vPlaying())return;
      var d=yAct.duration,t=yAct.currentTime,v=1;
      if(cfg.fade&&isFinite(d)&&d>8)v=Math.max(.05,Math.min(1,t/2.5+.1,(d-t)/2.5));
      var n=Math.round(v*100);
      if(n!==lastVol){lastVol=n;yp.setVolume(n)}
    }catch(e){}
  },300);

  /* ---------- 2. ingat posisi per lagu panjang ---------- */
  var MIN=480,P=ls.get('pos28',{}),done=null,lastSave=0;
  function savePos(force){
    try{
      var k=Object.keys(P);
      if(k.length>60){k.sort(function(a,b){return P[a][1]-P[b][1]}).slice(0,k.length-60).forEach(function(x){delete P[x]})}
      ls.set('pos28',P);
    }catch(e){}
  }
  setInterval(function(){
    try{
      if(typeof cur==='undefined'||!cur||cur.radio||!act)return;
      var a=act,d=a.duration,t=a.currentTime;
      if(!isFinite(d)||d<MIN)return;
      if(a===yAct){
        var vd=yp.getVideoData&&yp.getVideoData();
        if(!vPlaying()&&done===cur.id)return;
        if(vd&&vd.video_id&&vd.video_id!==vidOf(cur))return;
      }
      if(done!==cur.id){
        if(a===yAct&&!vPlaying())return;
        done=cur.id;var s=P[cur.id];
        if(s&&s[0]>15&&s[0]<d-30&&t<5){a.currentTime=s[0];toast('Lanjut dari '+f2(s[0]))}
        return;
      }
      if(a.paused)return;
      if(t>d-20){delete P[cur.id];savePos();return}
      if(Date.now()-lastSave>5000){lastSave=Date.now();P[cur.id]=[Math.floor(t),Date.now()];savePos()}
    }catch(e){}
  },1000);
  function flush(){try{if(cur&&!cur.radio&&act&&isFinite(act.duration)&&act.duration>=MIN&&done===cur.id&&act.currentTime<act.duration-20){P[cur.id]=[Math.floor(act.currentTime),Date.now()];savePos()}}catch(e){}}
  addEventListener('pagehide',flush);
  document.addEventListener('visibilitychange',function(){if(document.hidden)flush()});

  /* ---------- 3. panel Kecepatan & Nada ---------- */
  function pitchApply(){
    var keep=!cfg.pitchLink;
    [A,B].forEach(function(a){try{a.preservesPitch=keep;a.webkitPreservesPitch=keep;a.mozPreservesPitch=keep}catch(e){}});
  }
  pitchApply();
  function fmtR(v){return (Math.round(v*100)/100)+'x'}
  window.x28Rate=function(v){
    v=Math.max(.5,Math.min(2,Math.round(v*100)/100));rate=v;
    try{A.defaultPlaybackRate=B.defaultPlaybackRate=v;A.playbackRate=B.playbackRate=v}catch(e){}
    try{if(typeof yp!=='undefined'&&yp&&yp.setPlaybackRate)yp.setPlaybackRate(Math.max(.25,Math.min(2,v)))}catch(e){}
    cfg.rate=v;ls.set('cfg',cfg);
    var l=document.getElementById('x28v'),r=document.getElementById('x28r');
    if(l)l.textContent=fmtR(v);if(r&&+r.value!==v)r.value=v;
    [].forEach.call(document.querySelectorAll('.x28c'),function(b){b.classList.toggle('on',+b.dataset.v===v)});
  };
  window.x28Pitch=function(on){cfg.pitchLink=on?1:0;ls.set('cfg',cfg);pitchApply();toast(on?'Nada ikut berubah (khusus lagu file/radio)':'Nada tetap')};
  spd=function(){
    rbP=isPlO();clp();
    var pr=[.5,.75,1,1.25,1.5,1.75,2];
    sub(shd('Kecepatan & Nada')+
      '<div class="sec"><h3>Kecepatan: <span id="x28v">'+fmtR(rate)+'</span></h3></div>'+
      '<input type="range" id="x28r" min="0.5" max="2" step="0.05" value="'+rate+'" style="width:100%;accent-color:var(--p2)" oninput="x28Rate(+this.value)">'+
      '<div style="display:flex;flex-wrap:wrap;gap:8px;margin:16px 0">'+pr.map(function(v){return '<button class="x28c'+(v===rate?' on':'')+'" data-v="'+v+'" onclick="x28Rate('+v+')">'+fmtR(v)+'</button>'}).join('')+'</div>'+
      '<label class="rw" style="gap:12px;cursor:pointer"><input type="checkbox" '+(cfg.pitchLink?'checked ':'')+'onchange="x28Pitch(this.checked)" style="width:20px;height:20px;accent-color:var(--p2)"><div><b>Nada ikut berubah</b><small>Seperti slowed / nightcore. Hanya untuk lagu file dan radio, video tidak bisa.</small></div></label>'+
      '<button class="btn g" style="margin-top:14px" onclick="x28Rate(1)">Kembali ke 1x</button>');
  };
})();
}catch(e){console.error('[loopify] extra28.js',e)}

/* ==== extra29.js ==== */
try{
/* v4.27: Library dan penemuan.
   1) Filter Library: Favorit, Baru (7 hari), Belum diputar, dan durasi (pendek / sedang / panjang), bisa digabung dengan pencarian dan urutan.
   2) Deteksi duplikat lagu di Library (judul+artis mirip atau ukuran file sama) + tombol Gabungkan; juga bersihkan duplikat di playlist.
   3) Playlist otomatis baru: Minggu Ini, Lama Tidak Diputar, Belum Pernah Diputar, Favorit Jarang Diputar.
   4) Tombol 🚫 di pemutar: "Jangan putar lagi" (disembunyikan dari mix/rekomendasi, dilewati saat lagu berikutnya, ada daftar untuk membatalkan).
   Dimuat setelah extra28.js. */
(function(){
  var st=document.createElement('style');
  st.textContent='.x29t{display:flex;gap:8px;margin:10px 0 2px}.x29t .btn{flex:1;padding:10px 6px;font-size:13px}'+
    '.x29f{margin-top:8px}.x29b{font-size:16px!important}.x29g{margin:12px 0}.x29g .rw{cursor:default}';
  document.head.appendChild(st);
  var N=function(k,d){return ls.get(k,d)};
  var fil=N('f29','all');

  /* ---------- pelacak: kapan terakhir diputar ---------- */
  var LP=N('lp29',{}),lastId=null,lpT=0;
  setInterval(function(){
    try{
      if(!cur||cur.radio||cur.id===lastId)return;
      lastId=cur.id;LP[cur.id]=Date.now();
      var k=Object.keys(LP);
      if(k.length>400){k.sort(function(a,b){return LP[a]-LP[b]}).slice(0,k.length-400).forEach(function(x){delete LP[x]})}
      clearTimeout(lpT);lpT=setTimeout(function(){ls.set('lp29',LP)},1500);
    }catch(e){}
  },1000);
  addEventListener('pagehide',function(){try{ls.set('lp29',LP)}catch(e){}});

  /* ---------- daftar blokir ---------- */
  var BK=N('blk29',{});
  function bid(t){return t&&(t.vid?'y'+t.vid:t.id)}
  function isBlk(t){return !!(t&&(BK[t.id]||(t.vid&&BK['y'+t.vid])))}
  function saveBk(){ls.set('blk29',BK)}
  window.x29Blk=function(){
    if(!cur)return;
    var id=bid(cur);
    if(isBlk(cur)){delete BK[cur.id];delete BK[id];saveBk();toast('Lagu ini boleh diputar lagi')}
    else{BK[id]={t:cur.title,a:cur.artist};saveBk();toast('Tidak akan diputar lagi di mix dan rekomendasi');if(q.length>1)nxt(1)}
    rp();hideBlocked();
  };
  /* sembunyikan lagu terblokir dari daftar rekomendasi (kunci daftar di bawah). Library, favorit, playlist tetap utuh. */
  var HIDE=['dm','fy','sim','rc','rcm','rx','nw','tc','hv','am','ao','tr','sr','sv','al','ch','x24','x25p','x25n','x25d','x25o','x26al'];
  function hideBlocked(){
    try{
      if(!Object.keys(BK).length&&!document.querySelector('[data-x29h]'))return;
      [].forEach.call(document.querySelectorAll('[onclick^="P("]'),function(e){
        var m=/^P\('?([\w]+)'?,\s*(\d+)\)/.exec(e.getAttribute('onclick')||'');
        if(!m||HIDE.indexOf(m[1])<0)return;
        var t=lists[m[1]]&&lists[m[1]][+m[2]],h=!!(t&&isBlk(t));
        if(h){e.style.display='none';e.setAttribute('data-x29h','1')}else if(e.getAttribute('data-x29h')){e.style.display='';e.removeAttribute('data-x29h')}
      });
    }catch(e){}
  }
  var ot;try{new MutationObserver(function(){clearTimeout(ot);ot=setTimeout(hideBlocked,120)}).observe(document.body,{childList:true,subtree:true})}catch(e){}
  /* lompati lagu terblokir saat lanjut ke berikutnya */
  try{
    var _nxt=nxt;
    nxt=function(d){
      _nxt.apply(this,arguments);
      var g=0;
      while(cur&&isBlk(cur)&&q.length>1&&g++<q.length&&q.some(function(t){return !isBlk(t)}))_nxt.call(this,d||1);
    };
  }catch(e){}
  /* tombol 🚫 di baris aksi pemutar */
  try{
    var _rp=rp;
    rp=function(){
      _rp.apply(this,arguments);
      try{
        var a=document.querySelector('#pl .act');if(!a||!cur||a.querySelector('.x29b'))return;
        var b=document.createElement('button');b.className='x29b';b.title='Jangan putar lagi';b.textContent='🚫';
        b.style.color=isBlk(cur)?'#ff6b6b':'var(--mu)';b.setAttribute('onclick','x29Blk()');a.appendChild(b);
      }catch(e){}
    };
  }catch(e){}
  window.x29BlkList=function(){
    rbP=isPlO();clp();
    var k=Object.keys(BK),h=shd('Jangan Putar Lagi');
    h+=k.length?'<small style="display:block;margin:0 4px 10px;color:var(--mu)">Lagu ini disembunyikan dari mix dan rekomendasi, dan dilewati saat lagu berikutnya.</small>'+
      k.map(function(id){var v=BK[id]||{};return'<div class="rw" style="cursor:default"><div><b>'+esc(v.t||id)+'</b><small>'+esc(v.a||'')+'</small></div><button class="ib" style="color:var(--mu);width:auto;padding:0 12px" onclick="x29Un(\''+esc(id)+'\')">Batalkan</button></div>'}).join('')
      :'<div class="em">Belum ada. Ketuk 🚫 di pemutar untuk menandai lagu.</div>';
    sub(h);
  };
  window.x29Un=function(id){delete BK[id];saveBk();hideBlocked();x29BlkList()};

  /* ---------- durasi (dibaca sekali dari file, disimpan) ---------- */
  var DU=N('dur29',{});
  function readDurs(list,done){
    var todo=list.filter(function(t){return t.blob&&DU[t.id]==null}),n=todo.length,i=0,fin=0;
    if(!n){done();return}
    toast('Membaca durasi '+n+' lagu…');
    function nextOne(){
      if(i>=n){if(++fin===3){ls.set('dur29',DU);done()}return}
      var t=todo[i++],a=new Audio(),over=false;
      function end(v){if(over)return;over=true;DU[t.id]=v;try{a.removeAttribute('src');a.load()}catch(e){}nextOne()}
      a.preload='metadata';a.onloadedmetadata=function(){end(isFinite(a.duration)?Math.round(a.duration):0)};a.onerror=function(){end(0)};
      setTimeout(function(){end(0)},5000);
      try{a.src=urlOf(t)}catch(e){end(0)}
    }
    nextOne();nextOne();nextOne();
  }

  /* ---------- 1. filter Library ---------- */
  var FIL=[['all','Semua'],['fav','♥ Favorit'],['new','Baru (7 hari)'],['unp','Belum diputar'],['s','< 3 mnt'],['m','3–6 mnt'],['l','> 6 mnt']];
  function plays(t){var v=stt&&stt.pl&&stt.pl[t.id];return v&&typeof v=='object'?(+v.c||+v.s||0):+v||0}
  function passes(t){
    switch(fil){
      case'fav':return isF(t);
      case'new':return Date.now()-(t.added||0)<7*864e5;
      case'unp':return !stt.pl||!stt.pl[t.id];
      case's':return DU[t.id]>0&&DU[t.id]<180;
      case'm':return DU[t.id]>=180&&DU[t.id]<=360;
      case'l':return DU[t.id]>360;
    }
    return true;
  }
  try{var _sgList=sgList;sgList=function(){var a=_sgList.apply(this,arguments);return fil==='all'?a:a.filter(passes)}}catch(e){}
  window.x29F=function(k){
    fil=k;ls.set('f29',k);
    if(['s','m','l'].indexOf(k)>=0){readDurs(songs,function(){go(pg)})}else go(pg);
  };
  try{
    var _lsBar=lsBar;
    lsBar=function(){
      var base=_lsBar.apply(this,arguments);
      var nb=Object.keys(BK).length;
      return base+'<div class="chips x29f">'+FIL.map(function(x){return'<span class="chip '+(fil===x[0]?'a':'')+'" onclick="x29F(\''+x[0]+'\')">'+x[1]+'</span>'}).join('')+'</div>'+
        '<div class="x29t"><button class="btn g" onclick="x29Dup()">🔍 Cari duplikat</button><button class="btn g" onclick="x29BlkList()">🚫 Diblokir'+(nb?' ('+nb+')':'')+'</button></div>';
    };
  }catch(e){}

  /* ---------- 2. duplikat ---------- */
  var GEN=/^(lagu saya|link kustom|tidak diketahui|unknown( artist)?|various artists|youtube|)$/i;
  function norm(s){
    return String(s||'').toLowerCase().replace(/\(.*?\)|\[.*?\]/g,' ').replace(/\b(official|lyrics?|lirik|video|music|audio|mv|hd|hq|remastered|remaster)\b/g,' ')
      .replace(/\b(feat|ft|featuring)\b.*$/,' ').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  }
  var GR=[];
  function dupGroups(){
    var L=songs.slice(),par=L.map(function(_,i){return i});
    function f(x){while(par[x]!==x){par[x]=par[par[x]];x=par[x]}return x}
    function u(a,b){a=f(a);b=f(b);if(a!==b)par[b]=a}
    var tt={},sz={};
    L.forEach(function(t,i){
      var k=norm(t.title);
      if(k.length>=2){(tt[k]=tt[k]||[]).push(i)}
      if(t.blob&&t.blob.size>100000){(sz[t.blob.size]=sz[t.blob.size]||[]).push(i)}
    });
    Object.keys(tt).forEach(function(k){
      var b=tt[k];
      for(var x=0;x<b.length;x++)for(var y=x+1;y<b.length;y++){
        var A=norm(L[b[x]].artist),B=norm(L[b[y]].artist);
        if(A===B||GEN.test(A)||GEN.test(B))u(b[x],b[y]);
      }
    });
    Object.keys(sz).forEach(function(k){var b=sz[k];for(var x=1;x<b.length;x++)u(b[0],b[x])});
    var m={};L.forEach(function(t,i){var r=f(i);(m[r]=m[r]||[]).push(t)});
    return Object.keys(m).map(function(r){return m[r]}).filter(function(g){return g.length>1}).map(function(g){
      var keep=g.filter(function(t){return cur&&cur.id===t.id})[0]||g.slice().sort(function(a,b){return (b.blob?b.blob.size:0)-(a.blob?a.blob.size:0)||(a.added||0)-(b.added||0)})[0];
      return{items:g,keep:keep.id};
    });
  }
  function plDups(){
    var n=0,p=0;
    pls.forEach(function(pl){var s={},c=0;(pl.tr||[]).forEach(function(x){if(s[x.id])c++;else s[x.id]=1});if(c){n+=c;p++}});
    return{n:n,p:p};
  }
  function mb(t){return t.blob?(t.blob.size/1048576).toFixed(1)+' MB':''}
  window.x29Dup=function(){
    rbP=isPlO();clp();GR=dupGroups();
    var pd=plDups(),h=shd('Duplikat Lagu');
    if(!GR.length&&!pd.n)h+='<div class="em">Tidak ada duplikat ditemukan.</div>';
    else{
      if(GR.length)h+='<button class="btn" onclick="x29MergeAll()">Gabungkan semua ('+GR.length+' grup)</button><small style="display:block;margin:8px 4px 4px;color:var(--mu)">Yang ukurannya terbesar (biasanya kualitas terbaik) dipertahankan. Favorit, playlist, riwayat, dan statistik dipindah ke lagu itu.</small>';
      GR.forEach(function(g,gi){
        h+='<div class="pcard x29g"><small>Grup '+(gi+1)+' · '+g.items.length+' file</small>'+g.items.map(function(t){
          return'<div class="rw"><img src="'+esc(cov(t))+'" alt=""><div><b>'+esc(t.title)+'</b><small>'+esc(t.artist)+' · '+mb(t)+' · '+new Date(t.added||0).toLocaleDateString('id-ID')+'</small></div>'+(t.id===g.keep?'<span class="ph" style="color:var(--p2)">✔ dipertahankan</span>':'<span class="ph" style="color:var(--mu)">dihapus</span>')+'</div>';
        }).join('')+'<button class="btn g" style="margin-top:8px" onclick="x29Merge('+gi+')">Gabungkan grup ini</button></div>';
      });
      if(pd.n)h+='<div class="sec"><h3>Duplikat di playlist</h3></div><button class="btn g" onclick="x29PlClean()">Bersihkan '+pd.n+' lagu ganda di '+pd.p+' playlist</button>';
    }
    sub(h);
  };
  function repl(arr,from,to){
    var seen={};
    return arr.map(function(x){return x&&from[x.id]?{id:to,loc:1}:x}).filter(function(x){if(!x)return false;if(seen[x.id])return false;seen[x.id]=1;return true});
  }
  function mergeGroup(g){
    var keep=g.keep,from={},keepT=songs.filter(function(t){return t.id===keep})[0];
    g.items.forEach(function(t){if(t.id!==keep)from[t.id]=1});
    var ids=Object.keys(from);if(!ids.length||!keepT)return 0;
    favs=repl(favs,from,keep);pls.forEach(function(p){p.tr=repl(p.tr||[],from,keep)});hist=repl(hist,from,keep);
    ls.set('favs',favs);ls.set('pls',pls);ls.set('hist',hist);
    try{var l=ls.get('last',null);if(l&&l.t&&from[l.t.id]){l.t={id:keep,loc:1};ls.set('last',l)}}catch(e){}
    try{
      stt.pl=stt.pl||{};
      ids.forEach(function(id){
        var o=stt.pl[id];if(o==null)return;var k=stt.pl[keep];
        if(k==null)stt.pl[keep]=o;
        else if(typeof k=='object')k.s=(+k.s||0)+(typeof o=='object'?+o.s||0:+o||0),k.c=(+k.c||0)+(typeof o=='object'?+o.c||0:0);
        else stt.pl[keep]=typeof o=='object'?{s:(+k||0)+(+o.s||0),c:+o.c||0}:(+k||0)+(+o||0);
        delete stt.pl[id];
      });
      ls.set('stt',stt);
    }catch(e){}
    q=q.map(function(t){return t&&from[t.id]?keepT:t});
    ids.forEach(function(id){
      try{tx('readwrite',function(o){return o.delete(id)}).catch(function(){})}catch(e){}
      try{if(urls[id]){URL.revokeObjectURL(urls[id]);delete urls[id]}}catch(e){}
      delete LP[id];delete DU[id];delete BK[id];
    });
    songs=songs.filter(function(t){return !from[t.id]});
    ls.set('lp29',LP);ls.set('dur29',DU);saveBk();
    return ids.length;
  }
  window.x29Merge=function(i){var g=GR[i];if(!g)return;var n=mergeGroup(g);toast(n+' file ganda dihapus');x29Dup()};
  window.x29MergeAll=function(){var n=0;GR.forEach(function(g){n+=mergeGroup(g)});toast(n+' file ganda dihapus');x29Dup()};
  window.x29PlClean=function(){
    var n=0;pls.forEach(function(p){var s={},o=[];(p.tr||[]).forEach(function(x){if(s[x.id]){n++}else{s[x.id]=1;o.push(x)}});p.tr=o});
    ls.set('pls',pls);toast(n+' lagu ganda dibersihkan');x29Dup();
  };

  /* ---------- 3. playlist otomatis baru ---------- */
  var DAY=864e5;
  SMN.wk=['📅','Minggu Ini'];SMN.old=['🕰','Lama Tidak Diputar'];SMN.unp=['🌱','Belum Pernah Diputar'];SMN.rare=['💎','Favorit Jarang Diputar'];
  try{
    var _smGet=smGet;
    smGet=function(k){
      if(['wk','old','unp','rare'].indexOf(k)<0)return _smGet.apply(this,arguments);
      var m=known(),out=[];
      function T(id){var t=m.get(id);return t&&!isBlk(t)?t:null}
      if(k==='wk'){
        out=Object.keys(LP).filter(function(id){return Date.now()-LP[id]<7*DAY}).sort(function(a,b){return LP[b]-LP[a]}).map(T).filter(Boolean);
      }else if(k==='old'){
        out=Object.keys(LP).filter(function(id){return Date.now()-LP[id]>14*DAY}).sort(function(a,b){return LP[a]-LP[b]}).map(T).filter(Boolean).slice(0,50);
      }else if(k==='unp'){
        out=sg().filter(function(t){return !stt.pl||!stt.pl[t.id]}).filter(function(t){return !isBlk(t)}).slice(0,100);
      }else{
        out=favs.map(rs).filter(Boolean).filter(function(t){return !isBlk(t)}).sort(function(a,b){return plays(a)-plays(b)}).slice(0,30);
      }
      return out;
    };
  }catch(e){}
})();
}catch(e){console.error('[loopify] extra29.js',e)}

/* ==== extra30.js ==== */
try{
/* v4.28: tampilan dan kenyamanan.
   1) Ketuk dua kali di layar pemutar: kiri = mundur 10 dtk, kanan = maju 10 dtk.
   2) Cuplikan 30 detik: tahan lama sebuah lagu di daftar untuk mendengar sebelum memutar.
   3) Mode mobil: layar penuh dengan tombol besar (tombol 🚗 di pemutar atau di Pengaturan).
   Dimuat setelah extra29.js. */
(function(){
  var st=document.createElement('style');
  st.textContent=
    '.rw,.cd{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}'+
    '.x30bb{position:fixed;left:50%;top:40%;transform:translateX(-50%);z-index:99998;background:rgba(0,0,0,.72);color:#fff;padding:12px 18px;border-radius:30px;font-weight:700;font-size:14px;pointer-events:none;transition:opacity .5s}'+
    '#x30pvb{position:fixed;left:12px;right:12px;top:calc(env(safe-area-inset-top,0px) + 12px);z-index:99997;background:var(--ov,#0a0e24);color:var(--tx);border:1px solid var(--b);border-radius:16px;padding:12px 14px;display:flex;gap:10px;align-items:center;box-shadow:0 10px 30px rgba(0,0,0,.5)}'+
    '#x30pvb b{display:block;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#x30pvb small{color:var(--mu)}#x30pvb div{flex:1;min-width:0}#x30pvb button{border:0;background:var(--g,var(--p));color:#fff;border-radius:12px;padding:8px 12px;font-weight:700}'+
    '#x30car{position:fixed;inset:0;z-index:99999;background:#000;color:#fff;display:none;flex-direction:column;align-items:center;justify-content:space-between;padding:calc(env(safe-area-inset-top,0px) + 14px) 20px calc(env(safe-area-inset-bottom,0px) + 18px);gap:10px}'+
    '#x30car.on{display:flex}#x30car .x30x{align-self:flex-end;border:0;background:#1c1c1e;color:#fff;border-radius:14px;padding:10px 16px;font-size:15px;font-weight:700}'+
    '#x30car .x30clk{font-size:15px;color:#9aa;letter-spacing:.06em}'+
    '#x30car .x30mid{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;min-height:0;width:100%}'+
    '#x30car img{width:min(46vh,70vw);height:min(46vh,70vw);border-radius:24px;object-fit:cover;box-shadow:0 10px 40px rgba(0,0,0,.6)}'+
    '#x30car .x30t{font-size:clamp(22px,6vw,34px);font-weight:800;text-align:center;max-width:100%;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}'+
    '#x30car .x30a{font-size:clamp(15px,4.2vw,22px);color:#aab;text-align:center}'+
    '#x30car input[type=range]{width:100%;height:38px}#x30car .x30tm{display:flex;justify-content:space-between;width:100%;font-size:14px;color:#aab;margin-top:-6px}'+
    '#x30car .x30b{display:flex;gap:18px;align-items:center;justify-content:center;width:100%}'+
    '#x30car .x30b button{border:0;background:#1c1c1e;color:#fff;border-radius:50%;width:min(24vw,110px);height:min(24vw,110px);font-size:min(10vw,44px);display:flex;align-items:center;justify-content:center}'+
    '#x30car .x30b button.m{width:min(34vw,150px);height:min(34vw,150px);font-size:min(14vw,60px);background:var(--g,var(--p))}'+
    '@media (orientation:landscape){#x30car .x30mid{flex-direction:row;gap:28px}#x30car img{width:min(52vh,30vw);height:min(52vh,30vw)}}';
  document.head.appendChild(st);

  /* ---------- pengaturan ---------- */
  window.x30Tg=function(k){cfg[k]=cfg[k]===false?true:false;ls.set('cfg',cfg);setR()};
  function settingsHtml(){
    var on=function(k){return cfg[k]!==false};
    var tg=function(k,l,s){return'<div class="ft" onclick="x30Tg(\''+k+'\')"><div>'+l+'<br><small>'+s+'</small></div><i class="sw '+(on(k)?'on':'')+'"></i></div>'};
    return'<div class="x30row"><div class="sec"><h3>Tampilan &amp; Kenyamanan</h3></div>'+
      tg('dtp','Ketuk dua kali di pemutar','Kiri mundur 10 dtk, kanan maju 10 dtk')+
      tg('prv','Cuplikan saat tahan lagu','Tahan lama lagu di daftar untuk dengar 30 detik')+
      '<div class="ft" onclick="x30Car()"><span>🚗</span><div>Mode mobil<br><small>Layar penuh dengan tombol besar</small></div></div></div>';
  }
  try{
    var _setR=setR;
    setR=function(){
      _setR.apply(this,arguments);
      var sp=document.getElementById('sp');if(!sp||sp.querySelector('.x30row'))return;
      var tgt=null;sp.querySelectorAll('.sec h3').forEach(function(h){if(h.textContent==='Lainnya')tgt=h.parentNode});
      if(tgt)tgt.insertAdjacentHTML('beforebegin',settingsHtml());
    };
  }catch(e){}

  /* ---------- ketuk dua kali untuk seek ---------- */
  var pl=document.getElementById('pl'),tl=0,tx0=0,ty0=0,sx=0,sy=0;
  function bubble(txt,left){
    var d=document.createElement('div');d.className='x30bb';d.textContent=txt;d.style.left=left?'22%':'78%';document.body.appendChild(d);
    setTimeout(function(){d.style.opacity='0'},450);setTimeout(function(){d.remove()},1000);
  }
  function seek(d){
    var a=act;if(!a)return;var du=a.duration;if(!isFinite(du)||du<=0)return;
    try{a.currentTime=Math.max(0,Math.min(du-1,a.currentTime+d))}catch(e){}
    bubble(d<0?'⏪ 10 dtk':'10 dtk ⏩',d<0);
  }
  if(pl){
    pl.addEventListener('touchstart',function(e){var t=e.touches[0];sx=t.clientX;sy=t.clientY},{passive:true});
    pl.addEventListener('touchend',function(e){
      try{
        if(cfg.dtp===false||!cur)return;
        if(e.target.closest&&e.target.closest('input,textarea,button,a,select,.lyr,.act,.ctl'))return;
        var t=e.changedTouches[0],now=Date.now();
        if(Math.abs(t.clientX-sx)>15||Math.abs(t.clientY-sy)>15){tl=0;return}
        if(now-tl<320&&Math.abs(t.clientX-tx0)<50&&Math.abs(t.clientY-ty0)<50){
          tl=0;var w=pl.clientWidth||innerWidth;
          if(t.clientX<w*.4)seek(-10);else if(t.clientX>w*.6)seek(10);
        }else{tl=now;tx0=t.clientX;ty0=t.clientY}
      }catch(x){}
    },{passive:true});
  }

  /* ---------- cuplikan 30 detik ---------- */
  var pvAud=null,pvYp=null,pvTm=0,pvFd=0,pvWas=false,pvOn=false,pressTm=0,px=0,py=0,swallow=0;
  function pvBanner(t){
    var b=document.getElementById('x30pvb');if(b)b.remove();
    b=document.createElement('div');b.id='x30pvb';
    b.innerHTML='<div><small>Cuplikan 30 detik</small><b></b></div><button>Berhenti</button>';
    b.querySelector('b').textContent=t.title||'';b.querySelector('button').onclick=function(){x30PvStop()};
    document.body.appendChild(b);
  }
  window.x30PvStop=function(noResume){
    if(noResume===true)pvWas=false;
    clearTimeout(pvTm);clearInterval(pvFd);
    if(pvAud){try{pvAud.pause();pvAud.removeAttribute('src');pvAud.load()}catch(e){}pvAud=null}
    if(pvYp){try{pvYp.destroy()}catch(e){}pvYp=null;var d=document.getElementById('x30pvy');if(d)d.remove()}
    var b=document.getElementById('x30pvb');if(b)b.remove();
    var was=pvWas;pvWas=false;
    if(pvOn&&was){try{if(act&&act.paused)act.play()}catch(e){}}
    pvOn=false;
  };
  function startPreview(t){
    if(t.radio){toast('Siaran radio tidak punya cuplikan');return}
    var url=t.loc?urlOf(t):t.url,isY=!!t.yt;
    if(!isY&&!url){toast('Cuplikan belum tersedia untuk lagu ini');return}
    x30PvStop(true);
    pvOn=true;pvWas=!!(act&&!act.paused);
    if(pvWas){try{act.pause()}catch(e){}}
    pvBanner(t);
    pvTm=setTimeout(function(){x30PvStop()},31000);
    if(isY){
      var id=vidOf(t);if(!id){x30PvStop();return}
      ytLoad(function(){
        if(!pvOn)return;
        var d=document.createElement('div');d.id='x30pvy';d.style.cssText='position:fixed;right:0;bottom:0;width:2px;height:2px;opacity:.01;pointer-events:none';
        var inner=document.createElement('div');d.appendChild(inner);document.body.appendChild(d);
        try{
          pvYp=new YT.Player(inner,{videoId:id,playerVars:{autoplay:1,playsinline:1,controls:0,start:30},events:{
            onReady:function(e){try{var du=e.target.getDuration();if(du>0)e.target.seekTo(Math.min(45,du*.3),true);e.target.playVideo()}catch(x){}},
            onError:function(){toast('Cuplikan tidak bisa diputar');x30PvStop()}}});
        }catch(e){x30PvStop()}
      });
      return;
    }
    var a=new Audio();pvAud=a;a.volume=0;a.preload='auto';
    a.onloadedmetadata=function(){
      try{var d=a.duration;if(isFinite(d)&&d>0)a.currentTime=Math.min(45,d*.3)}catch(e){}
      var p=a.play();if(p&&p.catch)p.catch(function(){toast('Cuplikan gagal diputar');x30PvStop()});
      var v=0;pvFd=setInterval(function(){v=Math.min(1,v+.1);try{a.volume=v}catch(e){}if(v>=1)clearInterval(pvFd)},100);
    };
    a.onerror=function(){toast('Cuplikan gagal dimuat');x30PvStop()};
    a.onended=function(){x30PvStop()};
    a.src=url;
  }
  document.addEventListener('pointerdown',function(e){
    try{
      if(cfg.prv===false)return;
      if(e.pointerType==='mouse'&&e.button!==0)return;
      var r=e.target.closest&&e.target.closest('[onclick^="P("]');if(!r||e.target.closest('button'))return;
      var m=/^P\('?(\w+)'?,\s*(\d+)\)/.exec(r.getAttribute('onclick')||'');if(!m)return;
      var t=lists[m[1]]&&lists[m[1]][+m[2]];if(!t)return;
      px=e.clientX;py=e.clientY;clearTimeout(pressTm);
      pressTm=setTimeout(function(){pressTm=0;swallow=Date.now();try{navigator.vibrate&&navigator.vibrate(18)}catch(x){}startPreview(t)},520);
    }catch(x){}
  },true);
  document.addEventListener('pointermove',function(e){if(pressTm&&(Math.abs(e.clientX-px)>10||Math.abs(e.clientY-py)>10)){clearTimeout(pressTm);pressTm=0}},true);
  ['pointerup','pointercancel'].forEach(function(n){document.addEventListener(n,function(){if(pressTm){clearTimeout(pressTm);pressTm=0}},true)});
  document.addEventListener('click',function(e){if(Date.now()-swallow<800){swallow=0;e.stopPropagation();e.preventDefault()}},true);
  document.addEventListener('contextmenu',function(e){if(pressTm||Date.now()-swallow<1200){if(e.target.closest&&e.target.closest('.rw,.cd'))e.preventDefault()}},true);
  /* memutar lagu sungguhan menghentikan cuplikan (tanpa melanjutkan lagu lama) */
  try{var _play=play;play=function(){if(pvOn)x30PvStop(true);return _play.apply(this,arguments)}}catch(e){}
  try{var _playV=playV;playV=function(){if(pvOn)x30PvStop(true);return _playV.apply(this,arguments)}}catch(e){}

  /* ---------- mode mobil ---------- */
  var car=null,carIv=0,wl=null;
  function buildCar(){
    if(car)return car;
    car=document.createElement('div');car.id='x30car';
    car.innerHTML='<button class="x30x" onclick="x30CarOff()">✕ Keluar</button><div class="x30clk" id="x30clk"></div>'+
      '<div class="x30mid"><img id="x30i" alt=""><div style="width:100%;display:flex;flex-direction:column;align-items:center;gap:10px"><div class="x30t" id="x30t">Belum ada lagu</div><div class="x30a" id="x30a"></div>'+
      '<input type="range" id="x30s" min="0" max="1000" value="0"><div class="x30tm"><span id="x30c">0:00</span><span id="x30d">0:00</span></div></div></div>'+
      '<div class="x30b"><button onclick="nxt(-1)" aria-label="Sebelumnya">⏮</button><button class="m" id="x30p" onclick="toggle()" aria-label="Putar/jeda">▶</button><button onclick="nxt(1)" aria-label="Berikutnya">⏭</button></div>';
    document.body.appendChild(car);
    car.querySelector('#x30s').addEventListener('input',function(){try{var a=act;if(a&&isFinite(a.duration)&&a.duration>0)a.currentTime=this.value/1000*a.duration}catch(e){}});
    return car;
  }
  function carTick(){
    try{
      var t=cur,a=act;
      document.getElementById('x30t').textContent=t?(ct?ct(t.title):t.title):'Belum ada lagu';
      document.getElementById('x30a').textContent=t?(t.artist||''):'Ketuk ▶ untuk mulai';
      var im=document.getElementById('x30i');if(t){var s=cov(t);if(im.getAttribute('src')!==s)im.src=s;im.style.display=''}else im.style.display='none';
      document.getElementById('x30p').textContent=(a&&!a.paused&&t)?'⏸':'▶';
      var d=a&&a.duration,c=a?a.currentTime:0,sl=document.getElementById('x30s');
      if(isFinite(d)&&d>0){if(document.activeElement!==sl)sl.value=c/d*1000;document.getElementById('x30c').textContent=f2(c);document.getElementById('x30d').textContent=f2(d);sl.disabled=false}
      else{sl.value=0;sl.disabled=true;document.getElementById('x30c').textContent=t&&t.radio?'LIVE':'0:00';document.getElementById('x30d').textContent=''}
      document.getElementById('x30clk').textContent=new Date().toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'});
    }catch(e){}
  }
  function lock(){try{if(navigator.wakeLock&&car&&car.classList.contains('on'))navigator.wakeLock.request('screen').then(function(w){wl=w}).catch(function(){})}catch(e){}}
  window.x30Car=function(){
    buildCar();try{clp();csp0()}catch(e){}
    car.classList.add('on');carTick();clearInterval(carIv);carIv=setInterval(carTick,400);lock();
  };
  window.x30CarOff=function(){if(car)car.classList.remove('on');clearInterval(carIv);try{wl&&wl.release&&wl.release()}catch(e){}wl=null};
  document.addEventListener('visibilitychange',function(){if(!document.hidden)lock()});
  /* tombol 🚗 di baris aksi pemutar */
  try{
    var _rp=rp;
    rp=function(){
      _rp.apply(this,arguments);
      try{
        var a=document.querySelector('#pl .act');if(!a||a.querySelector('.x30cb'))return;
        var b=document.createElement('button');b.className='x30cb';b.title='Mode mobil';b.textContent='🚗';b.style.fontSize='16px';b.setAttribute('onclick','x30Car()');a.appendChild(b);
      }catch(e){}
    };
  }catch(e){}
})();
}catch(e){console.error('[loopify] extra30.js',e)}

/* ==== extra31.js ==== */
try{
/* extra31.js - JioSaavn: hasil pencarian + lirik cadangan (v4.30)
   Butuh /api/jiosaavn (api/jiosaavn.js) dan env JIOSAAVN_API_URL di Vercel.
   1) Pencarian: hasil JioSaavn tampil bersama hasil YouTube. Lagunya ditandai rec:1 tanpa url,
      jadi saat diputar, aplikasi otomatis mencari versi YouTube-nya (resolveRec di app.js).
   (v4.37) Saat diputar, lagu JioSaavn lebih dulu diputar LANGSUNG lewat <audio> (action=stream), jadi tetap bunyi di latar
      belakang APK. Kalau alamat audio tidak ada atau gagal diputar, baru jatuh ke YouTube seperti sebelumnya.
   2) Lirik: lrclib tetap dicoba lebih dulu (ada lirik berjalan). Kalau kosong, baru ambil dari JioSaavn (teks biasa).
   Kalau JIOSAAVN_API_URL belum diisi atau backend mati, semuanya diam-diam dilewati dan aplikasi jalan seperti biasa. */
(function () {
  /* ---------- 1. Pencarian ---------- */
  var _srch = srch;
  srch = async function (s) {
    if (cfg.src === 'radio') return _srch(s);   // sumber Radio tetap seperti semula
    try {
      var r = await fetch('/api/jiosaavn?action=search&q=' + encodeURIComponent(s));
      if (!r.ok) return [];                     // 501 (belum diatur) atau 502 (backend mati): lewati saja
      var a = await r.json();
      if (!Array.isArray(a)) return [];
      return a.slice(0, 15).map(function (x) {
        return {
          id: 'j' + x.id, jid: x.id, jio: 1, rec: 1,
          title: x.title, artist: x.artist || 'Tidak diketahui', img: x.img || '',
          h: hh(x.title)
        };
      });
    } catch (e) { return []; }
  };

  /* ---------- 2. Lirik cadangan ---------- */
  var JT = {};
  window.x31Reset = function (id) { delete JT[id]; };
  var _fl = fetchLy;
  fetchLy = async function (t) {
    try { await _fl(t); } catch (e) {}
    try {
      if (!t || t.radio || t.loc || JT[t.id]) return;
      if (lyS[t.id] !== 'none') return;         // lrclib berhasil, atau masih jalan: tidak perlu cadangan
      JT[t.id] = 1;
      lyS[t.id] = 'load';
      if (cur && cur.id == t.id && typeof rp === 'function') rp();

      var cl = function (x) { return String(x || '').replace(/\(.*?\)|\[.*?\]/g, ' ').replace(/\s+/g, ' ').trim(); };
      var generic = /^(Lagu Saya|Link kustom|YouTube|Tidak diketahui|Radio)$/i;
      var title = cl(t.title), artist = generic.test(t.artist || '') ? '' : cl(t.artist);
      if (t.yt && !t.jio) {                      // judul video mentah: buang kata tambahan, pisahkan "Artis - Judul"
        title = title.replace(/\b(official|lyric|lyrics|lirik|video|music|audio|mv|hd|hq|klip)\b/ig, ' ').replace(/\s+/g, ' ').trim();
        var m = title.split(/\s[-\u2013\u2014|]\s/);
        if (m.length > 1) { artist = m[0].trim(); title = m.slice(1).join(' ').trim(); }
      }
      var url = '/api/jiosaavn?action=lyrics' + (t.jid ? '&id=' + encodeURIComponent(t.jid)
        : '&t=' + encodeURIComponent(title) + '&a=' + encodeURIComponent(artist));
      var txt = '';
      if (title || t.jid) {
        var r = await fetch(url);
        if (r.ok) { var j = await r.json(); txt = String((j && j.lyrics) || '').trim(); }
        else if (r.status === 429 || (r.status >= 500 && r.status !== 501)) lyNet[t.id] = 1;
      }
      if (txt) {
        lyc[t.id] = txt;
        var k = Object.keys(lyc);
        if (k.length > 150) k.slice(0, k.length - 150).forEach(function (x) { delete lyc[x]; });
        ls.set('ly', lyc);
        lyS[t.id] = 'ok';
      } else lyS[t.id] = 'none';
      if (cur && cur.id == t.id && typeof rp === 'function' && ((typeof pm !== 'undefined' && pm) || (typeof krOn === 'function' && krOn()))) rp();
    } catch (e) {
      try { lyNet[t.id] = 1; if (lyS[t.id] === 'load') lyS[t.id] = 'none'; } catch (_) {}
    }
  };

  /* ---------- 3. Putar langsung (v4.37) ---------- */
  var _rr = resolveRec;
  resolveRec = async function (t) {
    if (t && t.jio && t.jid && !t._fb) {
      try {
        var r = await fetch('/api/jiosaavn?action=stream&id=' + encodeURIComponent(t.jid) +
          '&t=' + encodeURIComponent(t.title || '') + '&a=' + encodeURIComponent(t.artist || ''));
        if (r.ok) {
          var j = await r.json();
          if (j && /^https:\/\//.test(j.url || '')) { Object.assign(t, { url: j.url, rec: 0, nf: 0, yt: 0 }); return true; }
        }
      } catch (e) {}
    }
    return _rr(t);
  };
  /* audio langsung gagal (link kedaluwarsa/diblokir): pindah ke versi YouTube */
  B.addEventListener('error', function () {
    var t = cur;
    if (!t || !t.jio || !t.url || t._fb || act !== B) return;
    t._fb = 1; delete t.url; t.rec = 1;
    _rr(t).then(function (ok) {
      if (cur !== t) return;
      if (ok && t.yt) playV(q, qi, 1);
      else toast('Lagu ini tidak bisa diputar');
    });
  });
})();
}catch(e){console.error('[loopify] extra31.js',e)}

/* ==== extra32.js ==== */
try{
/* v4.32: Rekap Loopify (kartu bulanan), Streak & Lencana, Kartu Lirik untuk dibagikan.
   Data baru: ma_rc32 (detik per lagu/artis bulan ini, detik larut malam). Streak dan menit harian dari ma_wk (extra3). Dimuat setelah extra31.js. */
(function(){
  var st=document.createElement('style');
  st.textContent='.x32b{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin:12px 0}.x32b div{padding:12px;border-radius:16px;background:var(--c);border:1px solid var(--b);text-align:center;font-size:12px;color:var(--mu)}.x32b div.off{opacity:.38;filter:grayscale(1)}.x32b i{display:block;font-style:normal;font-size:30px;margin-bottom:4px}.x32b b{display:block;color:var(--tx);font-size:13px}.x32i{width:100%;border-radius:18px;display:block;margin:10px 0}.x32k{position:absolute;right:16px;bottom:96px;z-index:5;padding:8px 14px;font-size:13px}';
  document.head.appendChild(st);
  var MN=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
  function mk(d){d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')}
  function dk(d){return mk(d)+'-'+String(d.getDate()).padStart(2,'0')}
  function fmt(s){var h=Math.floor(s/3600),m=Math.round(s%3600/60);if(m==60){h++;m=0}return h?h+' j '+m+' mnt':m+' mnt'}
  var RC=ls.get('rc32',null);
  if(!RC||RC.m!==mk())RC={m:mk(),pl:{},ar:{},night:0,tot:0};
  var rcT=0;
  function saveRc(){ls.set('rc32',RC)}
  /* pelacak bulanan: bungkus stat() (selisih stt.tot, sama seperti extra3) */
  var _stat=stat;
  stat=function(a){var b=+stt.tot||0;_stat(a);var d=(+stt.tot||0)-b;
    try{if(d>0&&d<5&&cur){
      if(RC.m!==mk())RC={m:mk(),pl:{},ar:{},night:0,tot:0};
      var e=RC.pl[cur.id]||(RC.pl[cur.id]={s:0,t:cur.title,a:cur.artist});e.s+=d;
      RC.ar[cur.artist]=(RC.ar[cur.artist]||0)+d;RC.tot+=d;
      var h=new Date().getHours();if(h>=22||h<4)RC.night+=d;
      if(Date.now()-rcT>15000){rcT=Date.now();saveRc()}
    }}catch(e){}};
  addEventListener('pagehide',saveRc);document.addEventListener('visibilitychange',saveRc);

  function top(o,n,f){return Object.keys(o).map(function(k){return f(k,o[k])}).sort(function(a,b){return b.s-a.s}).slice(0,n)}
  function streak(){var wk=ls.get('wk',{}),n=0,d=new Date();if((wk[dk(d)]||0)<30)d=new Date(d.getTime()-864e5);
    while((wk[dk(d)]||0)>=30){n++;d=new Date(d.getTime()-864e5)}return n}
  function best(){var wk=ls.get('wk',{}),ks=Object.keys(wk).sort(),b=0,c=0,p=null;
    ks.forEach(function(k){if(wk[k]<30){c=0;p=null;return}var t=new Date(k+'T00:00:00').getTime();c=(p&&Math.round((t-p)/864e5)==1)?c+1:1;p=t;if(c>b)b=c});return b}
  function badges(){var s=Math.max(streak(),best()),tot=+stt.tot||0,np=Object.keys(stt.pl||{}).length,na=Object.keys(stt.ar||{}).length;
    return [['🔥','Streak 3 hari',s>=3],['⚡','Streak 7 hari',s>=7],['👑','Streak 30 hari',s>=30],['🎧','10 jam mendengar',tot>=36000],['🏆','50 jam mendengar',tot>=180000],
      ['🎵','100 lagu berbeda',np>=100],['🧭','Penjelajah (10 artis)',na>=10],['🌙','Pendengar Malam',(RC.night||0)>=3600]]}
  window.goStreak32=function(){rbP=0;var s=streak(),b=best(),h=badges(),n=h.filter(function(x){return x[2]}).length;
    sub(shd('Streak & Lencana')+'<div class="pcard" style="text-align:center"><h1 style="font-size:46px">🔥 '+s+'</h1><small>hari berturut-turut (min. 30 detik per hari)<br>Rekor terbaik: '+Math.max(b,s)+' hari</small></div>'+
      '<div class="sec"><h3>Lencana ('+n+'/'+h.length+')</h3></div><div class="x32b">'+h.map(function(x){return '<div class="'+(x[2]?'':'off')+'"><i>'+x[0]+'</i><b>'+esc(x[1])+'</b>'+(x[2]?'Terbuka':'Terkunci')+'</div>'}).join('')+'</div>')};

  /* ---------- gambar kanvas + bagikan ---------- */
  function wrap(c,t,x,y,w,lh,max){var ws=String(t).split(' '),l='',n=0;for(var i=0;i<ws.length;i++){var k=l?l+' '+ws[i]:ws[i];if(c.measureText(k).width>w&&l){c.fillText(l,x,y);y+=lh;l=ws[i];if(++n>=max-1&&i<ws.length-1){c.fillText(l+'…',x,y);return y+lh}}else l=k}c.fillText(l,x,y);return y+lh}
  function base(W,H){var cv=document.createElement('canvas');cv.width=W;cv.height=H;var c=cv.getContext('2d'),r=getComputedStyle(document.documentElement),g=c.createLinearGradient(0,0,W,H);
    g.addColorStop(0,'#060928');g.addColorStop(.55,(r.getPropertyValue('--p')||'#6d5dfc').trim());g.addColorStop(1,(r.getPropertyValue('--p2')||'#9a8cff').trim());c.fillStyle=g;c.fillRect(0,0,W,H);
    c.fillStyle='rgba(6,9,40,.45)';c.fillRect(0,0,W,H);return [cv,c]}
  function show(cv,title,name){var u=cv.toDataURL('image/png');
    sub(shd(title)+'<img class="x32i" src="'+u+'"><button class="btn" id="x32s">Bagikan gambar</button>');
    var b=document.getElementById('x32s');b.onclick=function(){cv.toBlob(function(bl){var f=new File([bl],name,{type:'image/png'});
      if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:'Loopify'}).catch(function(){})}
      else{var a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download=name;document.body.appendChild(a);a.click();a.remove()}},'image/png')}}
  function ready(f){try{document.fonts.load('700 40px Sora').then(f,f)}catch(e){f()}}

  window.rekap32=function(){ready(function(){
    var W=1080,H=1350,o=base(W,H),cv=o[0],c=o[1],now=new Date(),ar=top(RC.ar,3,function(k,v){return{n:k,s:v}}),pl=top(RC.pl,3,function(k,v){return{n:v.t,a:v.a,s:v.s}});
    var F='Sora, system-ui, sans-serif';c.fillStyle='#fff';c.textBaseline='alphabetic';
    c.font='700 40px '+F;c.fillText('REKAP LOOPIFY',80,120);c.font='400 34px '+F;c.globalAlpha=.8;c.fillText(MN[now.getMonth()]+' '+now.getFullYear(),80,172);c.globalAlpha=1;
    c.font='700 150px '+F;c.fillText(String(Math.round((RC.tot||0)/60)),80,380);c.font='400 38px '+F;c.fillText('menit mendengar bulan ini',80,436);
    var y=540;c.font='700 36px '+F;c.fillText('Artis teratas',80,y);y+=30;
    if(!ar.length){c.font='400 32px '+F;c.fillText('Belum ada data. Putar lagu dulu ya.',80,y+50);y+=80}
    ar.forEach(function(a,i){y+=62;c.font='700 42px '+F;c.fillText((i+1)+'. '+(a.n.length>24?a.n.slice(0,23)+'…':a.n),80,y)});
    y+=100;c.font='700 36px '+F;c.fillText('Lagu teratas',80,y);
    pl.forEach(function(p,i){y+=62;c.font='700 40px '+F;c.fillText((i+1)+'. '+(p.n.length>26?p.n.slice(0,25)+'…':p.n),80,y)});
    c.font='400 34px '+F;c.fillText('🔥 Streak '+streak()+' hari',80,H-130);c.globalAlpha=.7;c.fillText('loopify1.vercel.app',80,H-80);
    show(cv,'Rekap Loopify','loopify-rekap-'+mk()+'.png')})};

  window.kartuLirik32=function(){
    if(!cur){return}var i=0,ps=[].slice.call(document.querySelectorAll('#pl .lyr p[data-i]')),on=ps.filter(function(p){return p.classList.contains('on')})[0],L=[];
    if(on){i=+on.dataset.i;var a=alOf(cur)||[];L=a.slice(i,i+4).map(function(x){return x.s}).filter(Boolean)}
    else{var P=[].slice.call(document.querySelectorAll('#pl .lyr p')).map(function(p){return p.textContent.trim()}).filter(Boolean);L=P.slice(0,4)}
    if(!L.length){return}
    ready(function(){var W=1080,o=base(W,W),cv=o[0],c=o[1],F='Sora, system-ui, sans-serif';c.fillStyle='#fff';
      c.font='700 58px '+F;var y=190;L.forEach(function(l,k){c.globalAlpha=k?.62:1;y=wrap(c,l,80,y,W-160,78,3)+14});
      c.globalAlpha=1;c.font='700 36px '+F;c.fillText(String(cur.title).slice(0,38),80,W-150);c.font='400 32px '+F;c.globalAlpha=.75;c.fillText(String(cur.artist).slice(0,40),80,W-100);
      c.globalAlpha=.55;c.font='400 26px '+F;c.fillText('Loopify',80,W-52);show(cv,'Kartu lirik','loopify-lirik.png')})};

  /* ---------- sisipkan menu dan tombol ---------- */
  function inject(){try{
    var v=$('#v');if(v&&!v.querySelector('[data-x32]')){var s=v.querySelector('.ft[onclick="goStat()"]');
      if(s){[['🗓','Rekap Loopify','rekap32()'],['🔥','Streak & Lencana','goStreak32()']].forEach(function(m){var d=document.createElement('div');d.className='ft';d.setAttribute('data-x32','1');d.setAttribute('onclick',m[2]);d.innerHTML='<span>'+m[0]+'</span><div>'+m[1].replace('&','&amp;')+'</div>';s.parentNode.insertBefore(d,s)})}}
    var pl=$('#pl'),has=pl&&pl.querySelector('.lyr'),bt=pl&&pl.querySelector('.x32k');
    if(bt)bt.remove();
  }catch(e){}}
  var it;try{new MutationObserver(function(){clearTimeout(it);it=setTimeout(inject,150)}).observe(document.body,{childList:true,subtree:true})}catch(e){}
  inject();
})();
}catch(e){console.error('[loopify] extra32.js',e)}

/* ==== extra33.js ==== */
try{
/* v4.33: Mode Fokus & Tidur (suara ambient buatan WebAudio + layar redup + sleep timer), Playlist Bersama (label siapa menambah), Sambutan sesuai waktu di Beranda. Dimuat setelah extra32.js. */
(function(){
  var st=document.createElement('style');
  st.textContent='.x33g{border-radius:20px;padding:16px;margin:12px 0;color:#fff;display:flex;gap:12px;align-items:center;background:linear-gradient(135deg,var(--a),var(--b))}.x33g b{font-size:18px;display:block}.x33g small{color:rgba(255,255,255,.85)}.x33g .e{font-size:34px}.x33c{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.x33c .btn{flex:none;padding:9px 14px;font-size:13px}.x33d{position:fixed;inset:0;background:#000;opacity:.6;pointer-events:none;z-index:9998}.x33x{position:fixed;right:14px;bottom:110px;z-index:9999;padding:8px 14px;font-size:13px}.x33o{font-size:13px;color:var(--mu);margin:8px 0 4px}';
  document.head.appendChild(st);
  var S={amb:'hujan',min:30,dim:true,on:false},ctx=null,node=null,gn=null,tm=0,dimEl=null,xBtn=null;
  var AMB=[['hujan','🌧 Hujan'],['ombak','🌊 Ombak'],['putih','📻 Noise putih'],['',' 🔇 Tanpa suara']];
  function noise(c,kind){var n=c.sampleRate*3,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0),l=0;
    for(var i=0;i<n;i++){var w=Math.random()*2-1;if(kind=='ombak'){l=(l+.02*w)/1.02;d[i]=l*3.5}else d[i]=w*.5}
    return b}
  function stopAmb(fade){try{
    if(!gn){return}var g=gn,s=node,c=ctx;gn=node=null;
    g.gain.cancelScheduledValues(c.currentTime);g.gain.setValueAtTime(g.gain.value,c.currentTime);g.gain.linearRampToValueAtTime(0,c.currentTime+(fade?20:.4));
    setTimeout(function(){try{s.stop()}catch(e){}},(fade?20:.4)*1000+200)}catch(e){}}
  function startAmb(kind){stopAmb();if(!kind)return;
    var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;if(!ctx)ctx=new AC();if(ctx.state=='suspended')ctx.resume();
    var s=ctx.createBufferSource();s.buffer=noise(ctx,kind);s.loop=true;
    var f=ctx.createBiquadFilter(),g=ctx.createGain();
    if(kind=='hujan'){f.type='bandpass';f.frequency.value=2600;f.Q.value=.35}else if(kind=='ombak'){f.type='lowpass';f.frequency.value=700}else{f.type='lowpass';f.frequency.value=7000}
    g.gain.value=0;s.connect(f);f.connect(g);g.connect(ctx.destination);s.start();g.gain.linearRampToValueAtTime(kind=='ombak'?.9:.55,ctx.currentTime+3);
    if(kind=='ombak'){var o=ctx.createOscillator(),og=ctx.createGain();o.frequency.value=.11;og.gain.value=.35;o.connect(og);og.connect(g.gain);o.start()}
    node=s;gn=g}
  function setDim(on){if(on&&!dimEl){dimEl=document.createElement('div');dimEl.className='x33d';document.body.appendChild(dimEl)}else if(!on&&dimEl){dimEl.remove();dimEl=null}}
  function setX(on){if(on&&!xBtn){xBtn=document.createElement('button');xBtn.className='btn g x33x';xBtn.textContent='✕ Akhiri mode';xBtn.onclick=function(){stop33()};document.body.appendChild(xBtn)}else if(!on&&xBtn){xBtn.remove();xBtn=null}}
  function stop33(){clearTimeout(tm);stopAmb();setDim(false);setX(false);S.on=false;try{slSet(0)}catch(e){}}
  function render(){var h=shd('Mode Fokus & Tidur')+'<div class="x33o">Suara latar (dibuat langsung di HP, tanpa internet)</div><div class="x33c">'+
    AMB.map(function(a){return '<button class="btn'+(S.amb==a[0]?'':' g')+'" onclick="x33set(\'amb\',\''+a[0]+'\')">'+a[1]+'</button>'}).join('')+'</div>'+
    '<div class="x33o">Berhenti otomatis</div><div class="x33c">'+[15,30,60,90].map(function(m){return '<button class="btn'+(S.min==m?'':' g')+'" onclick="x33set(\'min\','+m+')">'+m+' mnt</button>'}).join('')+'</div>'+
    '<div class="x33o">Layar</div><div class="x33c"><button class="btn'+(S.dim?'':' g')+'" onclick="x33set(\'dim\','+(S.dim?0:1)+')">🌑 Redupkan layar</button></div>'+
    '<button class="btn" style="margin-top:14px" onclick="x33go(\'tidur\')">😴 Mulai mode Tidur</button><button class="btn g" style="margin-top:8px" onclick="x33go(\'fokus\')">🎯 Mulai mode Fokus</button>'+
    '<small style="display:block;margin-top:12px;color:var(--mu);line-height:1.6">Tidur: musik yang sedang diputar ikut berhenti sesuai waktu, volume memudar 20 detik terakhir. Fokus: hanya suara latar dan layar redup, musik tidak diubah. Browser bisa menghentikan suara latar kalau layar terkunci; kalau terjadi, biarkan layar menyala redup.</small>';
    sub(h)}
  window.goFocus33=function(){rbP=0;render()};
  window.x33set=function(k,v){S[k]=k=='dim'?!!v:v;render()};
  window.x33go=function(mode){clearTimeout(tm);S.on=true;startAmb(S.amb);setDim(S.dim);setX(true);
    tm=setTimeout(function(){stopAmb(true);setTimeout(function(){setDim(false);setX(false);S.on=false},20500)},Math.max(0,S.min*60000-20000));
    if(mode=='tidur'){try{slSet(S.min)}catch(e){csp()}}else csp()};

  /* ---------- Playlist Bersama: label siapa yang menambah ---------- */
  var _op=window.openPl;
  window.openPl=function(i,k){_op.apply(this,arguments);
    try{var p=pls[i],sp=document.getElementById('sp');if(!p||!p.co||!sp||sp.querySelector('[data-x33b]'))return;
      var cnt={},first=null;
      [].forEach.call(sp.querySelectorAll('.rw[onclick^="P("]'),function(e){
        var m=/^P\('?(\w+)'?,\s*(\d+)\)/.exec(e.getAttribute('onclick')||'');if(!m)return;
        var t=lists[m[1]]&&lists[m[1]][+m[2]];if(!first)first=e;
        if(t&&t.by){cnt[t.by]=(cnt[t.by]||0)+1;var s=e.querySelector('small');if(s){s.textContent+=' · oleh '+t.by;if(window.x46dv&&window.x46dv(t.by))s.insertAdjacentHTML('beforeend',' '+window.x46v)}}});
      var ks=Object.keys(cnt).sort(function(a,b){return cnt[b]-cnt[a]});
      if(first&&ks.length){var d=document.createElement('div');d.className='pcard';d.setAttribute('data-x33b','1');
        d.innerHTML='<b>👥 Playlist bersama</b><br><small>'+ks.map(function(n){return esc(n)+' '+cnt[n]+' lagu'}).join(' · ')+'</small>';
        first.parentNode.insertBefore(d,first)}
    }catch(e){}};

  /* ---------- Sambutan sesuai waktu ---------- */
  var SL=[[4,'🌅','Selamat pagi','Mulai hari dengan semangat','#ff9a5b','#ffcf6b','mood:energetic','Putar lagu semangat'],
    [11,'☀️','Selamat siang','Waktunya fokus','#2f9bff','#6bd3ff','activity:focus','Putar lagu fokus'],
    [15,'🌇','Selamat sore','Santai dulu sebentar','#ff6b8b','#ffb36b','mood:relaxed','Putar lagu santai'],
    [18,'🌙','Selamat malam','Waktunya rileks','#4f46e5','#8b5cf6','mood:relaxed','Putar lagu rileks'],
    [24,'🌌','Masih terjaga?','Larut malam, pelan-pelan saja','#1e1b4b','#4338ca','activity:sleep','Putar lagu pengantar tidur']];
  function slot(){var h=new Date().getHours();if(h<4)return SL[4];for(var i=3;i>=0;i--)if(h>=SL[i][0])return SL[i];return SL[0]}
  window.x33Play=function(k){recSel=k;var go=function(){var c=recC[k];if(c&&c.length)recAll();else toast('Rekomendasi belum bisa dimuat')};
    if(recC[k]&&recC[k].length)go();else{delete recC[k];recFetch(k,1).then(go,go)}};
  var _home=V.home;
  V.home=function(){var h=_home.apply(this,arguments);
    try{var s=slot(),late=new Date().getHours()<4||new Date().getHours()>=18,
      c='<div class="x33g" style="--a:'+s[4]+';--b:'+s[5]+'"><div class="e">'+s[1]+'</div><div style="flex:1;min-width:0">'+(s[2]==='Masih terjaga?'?'<b>'+s[2]+'</b><small>'+s[3]+'</small>':'<b>'+s[3]+'</b>')+
      '<div class="x33c" style="margin:10px 0 0"><button class="btn" onclick="x33Play(\''+s[6]+'\')">▶ '+s[7]+'</button>'+(late?'<button class="btn g" onclick="goFocus33()">😴 Mode Tidur</button>':'')+'</div></div></div>';
      var k='</div></div></div>',i=h.indexOf(k);return i<0?c+h:h.slice(0,i+k.length)+c+h.slice(i+k.length)}catch(e){return h}};

  /* ---------- menu Profil ---------- */
  function inject(){try{var v=document.getElementById('v');if(!v||v.querySelector('[data-x33]'))return;
    var s=v.querySelector('.ft[onclick="goStat()"]');if(!s)return;
    var d=document.createElement('div');d.className='ft';d.setAttribute('data-x33','1');d.setAttribute('onclick','goFocus33()');d.innerHTML='<span>🌙</span><div>Mode Fokus &amp; Tidur</div>';s.parentNode.insertBefore(d,s)}catch(e){}}
  var it;try{new MutationObserver(function(){clearTimeout(it);it=setTimeout(inject,150)}).observe(document.getElementById('v'),{childList:true})}catch(e){}
  inject();
})();
}catch(e){console.error('[loopify] extra33.js',e)}

/* ==== extra34.js ==== */
try{
/* v4.34: Kolase Foto Lagu — foto sendiri + 1 sampai 4 kartu pemutar miring, jadi gambar 1080x1920 (ukuran story) untuk disimpan/dibagikan. Dimuat setelah extra33.js. */
(function(){
  var st=document.createElement('style');
  st.textContent='.x34c{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.x34c .btn{flex:none;padding:9px 14px;font-size:13px}.x34p{width:100%;max-height:220px;object-fit:cover;border-radius:16px;margin:8px 0}.x34r.on{outline:2px solid var(--p2);border-radius:14px}.x34i{width:100%;border-radius:18px;display:block;margin:10px 0}.x34h{font-size:13px;color:var(--mu);margin:10px 0 4px}';
  st.textContent+='.x34cv{flex:none;display:block;height:58vh;width:auto;max-width:100%;aspect-ratio:9/16;border-radius:16px;background:#000;touch-action:none;margin:6px auto}.x34c .btn{width:auto}#sp input[type=range]{width:100%;accent-color:var(--p2);margin:4px 0 10px}.x34c .btn.g{opacity:.9}';
  document.head.appendChild(st);
  var K={photo:null,purl:'',sel:[],style:'gelap',L:[],free:false};
  var A={on:true,mode:'dinamis',D:6,rec:false,t:0,t0:0},LT=null,X={file:null,blob:null,ext:'',sig:''};
  /* tanda posisi kolase: hasil rekaman hanya dipakai bila kolase belum diubah sejak direkam */
  function sig(){try{return E.items.map(function(it){return [it.k,it.n,Math.round(it.cx),Math.round(it.cy),Math.round(it.r),Math.round(it.s*100)].join(',')}).join('|')+'|'+A.mode+'|'+(K.free?1:0)}catch(e){return ''}}
  function recOk(){return !!(X.file&&X.sig===sig())}
  var PR={lembut:{zoom:.05,fx:10,fy:14,fr:.8,fs:.012,sweep:0,part:8},dinamis:{zoom:.09,fx:22,fy:30,fr:2,fs:.03,sweep:1,part:14},sinematik:{zoom:.16,fx:14,fy:20,fr:1.2,fs:.02,sweep:1,part:20}};
  function cands(){var a=[cur].concat(hist.map(rs),favs.map(rs),sg()),seen={},o=[];
    a.forEach(function(t){if(t&&!t.radio&&!seen[t.id]){seen[t.id]=1;o.push(t)}});return o.slice(0,40)}
  function render(){
    var h=shd('Kolase Foto Lagu')+'<div class="x34h">1. Foto latar</div>'+(K.purl?'<img class="x34p" src="'+K.purl+'">':'')+
      '<label class="btn g" style="display:block;text-align:center">📷 '+(K.purl?'Ganti foto':'Pilih foto dari galeri')+'<input type="file" accept="image/*" hidden onchange="x34f(this.files[0])"></label><small style="display:block;color:var(--mu);margin-top:5px">Posternya nanti bisa bergerak seperti Live Photo (fitur Live Poster di editor), lalu disimpan sebagai MP4 atau WebM.</small>'+
      '<div class="x34h">2. Gaya kartu</div><div class="x34c">'+[['gelap','🖤 Gelap'],['kaca','🤍 Kaca'],['warna','🌈 Warna']].map(function(s){return '<button class="btn'+(K.style==s[0]?'':' g')+'" onclick="x34s(\''+s[0]+'\')">'+s[1]+'</button>'}).join('')+'</div>'+
      '<div class="x34h">3. Pilih 1 sampai 4 lagu ('+K.sel.length+'/4)</div>'+
      K.L.map(function(t,i){var on=K.sel.indexOf(i)>=0;return '<div class="rw x34r'+(on?' on':'')+'" onclick="x34t('+i+')"><img src="'+esc(cov(t))+'"><div><b>'+esc(t.title)+'</b><small>'+esc(t.artist)+'</small></div><span class="ph">'+(on?'✓ '+(K.sel.indexOf(i)+1):'')+'</span></div>'}).join('')+
      '<button class="btn" style="margin-top:14px" onclick="x34m()">✨ Atur posisi &amp; buat kolase</button>';
    var v=document.getElementById('sp'),y=v?v.scrollTop:0;sub(h);if(v)v.scrollTop=y}
  window.goKolase34=function(){rbP=0;K.L=cands();K.sel=cur&&!cur.radio?[0]:[];render()};
  window.x34s=function(s){K.style=s;render()};
  window.x34t=function(i){var p=K.sel.indexOf(i);if(p>=0)K.sel.splice(p,1);else if(K.sel.length<4)K.sel.push(i);else toast('Maksimal 4 lagu');render()};
  window.x34f=function(f){if(!f)return;var u=URL.createObjectURL(f);
    if(f.type&&f.type.indexOf('video/')===0){var v=document.createElement('video');v.muted=true;v.loop=true;v.playsInline=true;v.preload='auto';v.onloadedmetadata=function(){if(!v.videoWidth){toast('Video tidak didukung');return}K.photo=v;K.purl=u;v.play().catch(function(){});render()};v.onerror=function(){toast('Video tidak bisa dibuka')};v.src=u;return}
    var im=new Image();im.onload=function(){K.photo=im;K.purl=u;render()};im.onerror=function(){toast('Foto tidak bisa dibuka')};im.src=u};

  function loadImg(src){return new Promise(function(r){var im=new Image();if(/^https?:/.test(src))im.crossOrigin='anonymous';
    im.onload=function(){r(im)};im.onerror=function(){r(null)};setTimeout(function(){r(null)},6000);im.src=src})}
  function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
  function fit(c,im,x,y,w,h){var s=Math.max(w/im.width,h/im.height),iw=w/s,ih=h/s;c.drawImage(im,(im.width-iw)/2,(im.height-ih)/2,iw,ih,x,y,w,h)}
  function spark(c,x,y,s){c.save();c.translate(x,y);c.fillStyle='#fff';c.shadowColor='#fff';c.shadowBlur=18;c.beginPath();
    for(var i=0;i<8;i++){var a=i*Math.PI/4,r=i%2?s*.18:s;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath();c.fill();c.restore()}
  function hue(t){var s=String(t.title||''),n=0;for(var i=0;i<s.length;i++)n=(n*31+s.charCodeAt(i))%360;return n}
  function tm(n){return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')}
  var POS={1:[[50,1000,-6]],2:[[30,220,-7],[690,1000,6]],3:[[30,120,-7],[690,560,6],[30,1120,-5]],4:[[30,120,-6],[690,470,5],[24,1080,-5],[690,1130,6]]};
  var W=1080,H=1920,CW=360,CH=612;
  function tri(c,x,y,d,s){c.beginPath();c.moveTo(x+d*s,y-s);c.lineTo(x-d*s,y);c.lineTo(x+d*s,y+s);c.closePath();c.fill()}
  function spk(c,x,y,wave){c.beginPath();c.moveTo(x,y-4);c.lineTo(x+6,y-4);c.lineTo(x+13,y-10);c.lineTo(x+13,y+10);c.lineTo(x+6,y+4);c.lineTo(x,y+4);c.closePath();c.fill();
    if(wave){c.beginPath();c.arc(x+13,y,9,-.9,.9);c.lineWidth=2.5;c.strokeStyle='#fff';c.stroke()}}
  function fitTxt(c,t,w){t=String(t);if(c.measureText(t).width<=w)return t;while(t.length>2&&c.measureText(t+'…').width>w)t=t.slice(0,-1);return t.trimEnd()+'…'}
  function card(c,t,im,x,y,rot,style){var hu=hue(t),F='Sora, system-ui, sans-serif',p=24,cs=CW-2*p;
    c.save();c.translate(x+CW/2,y+CH/2);c.rotate(rot*Math.PI/180);c.translate(-CW/2,-CH/2);
    c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=50;c.shadowOffsetY=18;rr(c,0,0,CW,CH,32);
    if(style=='warna'){var g=c.createLinearGradient(0,0,CW,CH);g.addColorStop(0,'hsl('+hu+',65%,38%)');g.addColorStop(1,'hsl('+((hu+55)%360)+',70%,16%)');c.fillStyle=g}
    else if(style=='kaca')c.fillStyle='rgba(30,30,45,.4)';else c.fillStyle='#1c1c1e';
    c.fill();c.shadowColor='transparent';
    if(style=='kaca'){c.save();rr(c,0,0,CW,CH,32);c.clip();try{c.filter='blur(24px)';fit(c,K.photo,-40,-40,CW+80,CH+80);c.filter='none'}catch(e){}c.fillStyle='rgba(255,255,255,.22)';c.fillRect(0,0,CW,CH);c.restore()}
    c.save();rr(c,0,0,CW,CH,32);c.clip();var gl=c.createLinearGradient(0,0,0,CH*.5);gl.addColorStop(0,'rgba(255,255,255,.16)');gl.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=gl;c.fillRect(0,0,CW,CH);c.restore();
    rr(c,0,0,CW,CH,32);c.lineWidth=2;c.strokeStyle='rgba(255,255,255,.3)';c.stroke();
    /* cover: tampil utuh (contain) di atas latar blur dari cover itu sendiri */
    c.save();rr(c,p,p,cs,cs,20);c.clip();
    if(im){c.fillStyle='#111';c.fillRect(p,p,cs,cs);try{c.filter='blur(16px)';fit(c,im,p-24,p-24,cs+48,cs+48);c.filter='none'}catch(e){}
      var k=Math.min(cs/im.width,cs/im.height),iw=im.width*k,ih=im.height*k;c.drawImage(im,p+(cs-iw)/2,p+(cs-ih)/2,iw,ih)}
    else{var g2=c.createLinearGradient(p,p,p+cs,p+cs);g2.addColorStop(0,'hsl('+hu+',70%,32%)');g2.addColorStop(1,'hsl('+((hu+40)%360)+',80%,60%)');c.fillStyle=g2;c.fillRect(p,p,cs,cs);c.fillStyle='rgba(255,255,255,.85)';c.font='700 110px '+F;c.textAlign='center';c.fillText('♪',CW/2,p+cs/2+36);c.textAlign='left'}
    c.restore();
    var ly=p+cs+30,ty=ly+36,ay=ty+32,by=ay+30,tt=by+34,cy=tt+36,vy=cy+44;
    c.fillStyle='#fff';c.globalAlpha=.6;c.font='400 16px '+F;c.fillText('♪  Loopify',p,ly);c.globalAlpha=1;
    c.font='700 27px '+F;c.fillText(fitTxt(c,t.title,CW-2*p-44),p,ty);
    c.globalAlpha=.7;c.font='400 21px '+F;c.fillText(fitTxt(c,t.artist,CW-2*p-44),p,ay);c.globalAlpha=1;
    var bw=CW-2*p;
    tri(c,CW/2-62,cy,-1,12);tri(c,CW/2-80,cy,-1,12);c.fillRect(CW/2-9,cy-14,6,28);c.fillRect(CW/2+3,cy-14,6,28);tri(c,CW/2+62,cy,1,12);tri(c,CW/2+80,cy,1,12);
    c.fillStyle='#fff';spk(c,p,vy,0);c.fillStyle='rgba(255,255,255,.3)';rr(c,p+34,vy-3,bw-76,6,3);c.fill();c.fillStyle='#fff';rr(c,p+34,vy-3,(bw-76)*.62,6,3);c.fill();c.beginPath();c.arc(p+34+(bw-76)*.62,vy,8,0,7);c.fill();spk(c,CW-p-18,vy,1);
    c.restore()}
  /* bagian kartu yang bergerak: garis waktu, jam, hati, equalizer, kilau. Titik (0,0) = pojok kiri atas kartu */
  function cardDyn(c,t){var hu=hue(t),F='Sora, system-ui, sans-serif',p=24,cs=CW-2*p,ly=p+cs+30,ty=ly+36,by=ty+62,tt=by+34,bw=CW-2*p,
      ts=LT==null?0:LT,u=LT==null?.3:LT/A.D,w=2*Math.PI*u,tot=170+(hu%90),pos0=Math.round(tot*(.25+(hu%50)/100)),pos=Math.min(tot,pos0+ts),f=pos/tot;
    c.save();c.fillStyle='rgba(255,255,255,.3)';rr(c,p,by,bw,6,3);c.fill();c.fillStyle='#fff';rr(c,p,by,Math.max(6,bw*f),6,3);c.fill();c.beginPath();c.arc(p+bw*f,by+3,9,0,7);c.fill();
    c.font='400 17px '+F;c.globalAlpha=.7;c.fillText(tm(Math.floor(pos)),p,tt);c.textAlign='right';c.fillText('-'+tm(Math.floor(tot-pos)),CW-p,tt);c.textAlign='left';c.globalAlpha=1;
    var k=ts%1,hs=LT==null?1:1+.24*Math.exp(-k*6);c.save();c.translate(CW-p-15,ty-10);c.scale(hs,hs);c.font='400 30px '+F;c.textAlign='center';c.fillStyle='#fff';c.fillText('♡',0,10);c.restore();
    c.fillStyle='#fff';for(var i=0;i<4;i++){var kk=[6,9,7,11][i],h=4+14*Math.abs(Math.sin(w*kk/2+i*1.3));rr(c,CW-p-44+i*8,ly+3-h,5,h,2.5);c.fill()}
    var tw=function(a,b){return LT==null?1:.55+.45*Math.sin(w*2+a+b)};
    spark(c,8,8,26*tw(0,1));spark(c,CW-4,34,16*tw(2,1));spark(c,30,CH-6,14*tw(4,1));c.restore()}

  /* ===== Editor: geser, miringkan, ubah ukuran, atur depan/belakang ===== */
  var M=90,E=null,raf=0,drag=null;
  function mkSprite(it){var cv=document.createElement('canvas');cv.width=it.w+2*M;cv.height=it.h+2*M;var c=cv.getContext('2d');
    if(it.k=='photo'){c.translate(M,M);c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=40;c.shadowOffsetY=14;rr(c,0,0,it.w,it.h,28);c.fillStyle='#fff';c.fill();c.shadowColor='transparent';
      var b=10;c.save();rr(c,b,b,it.w-2*b,it.h-2*b,20);c.clip();fit(c,K.photo,b,b,it.w-2*b,it.h-2*b);c.restore()}
    else card(c,it.t,it.im,M,M,0,K.style);
    return cv}
  function mkPhoto(){var iw=K.photo.videoWidth||K.photo.width,ih=K.photo.videoHeight||K.photo.height,w=700,h=w*ih/iw;if(h>1000){h=1000;w=h*iw/ih}
    var it={k:'photo',mi:5,w:Math.round(w),h:Math.round(h),cx:540,cy:700,r:-3,s:1};it.d0={cx:it.cx,cy:it.cy,r:it.r,s:it.s};it.spr=mkSprite(it);return it}
  function mkBgFull(){var cv=document.createElement('canvas');cv.width=W;cv.height=H;fit(cv.getContext('2d'),K.photo,0,0,W,H);return cv}
  function mkBg(){var cv=document.createElement('canvas');cv.width=108;cv.height=192;var c=cv.getContext('2d');try{c.filter='blur(3px)'}catch(e){}fit(c,K.photo,-6,-6,120,204);return cv}
  function motion(it){if(LT==null)return{dx:0,dy:0,dr:0,ds:1};var P=PR[A.mode],w=2*Math.PI*LT/A.D,ph=(it.mi||0)*1.9;return{dx:Math.sin(w+ph)*P.fx,dy:Math.sin(w+ph+1)*P.fy+Math.sin(2*w+ph)*P.fy*.3,dr:Math.sin(w+ph+2)*P.fr,ds:1+Math.sin(w+ph)*P.fs}}
  function drawItem(c,it){var m=motion(it);c.save();c.translate(it.cx+m.dx,it.cy+m.dy);c.rotate((it.r+m.dr)*Math.PI/180);c.scale(it.s*m.ds,it.s*m.ds);c.drawImage(it.spr,-(it.w/2+M),-(it.h/2+M));if(it.k=='card'){c.translate(-it.w/2,-it.h/2);cardDyn(c,it.t)}c.restore()}
  function outline(c,it){var m=motion(it);c.save();c.translate(it.cx+m.dx,it.cy+m.dy);c.rotate((it.r+m.dr)*Math.PI/180);c.scale(it.s*m.ds,it.s*m.ds);c.lineWidth=6/it.s;c.setLineDash([18/it.s,12/it.s]);c.strokeStyle='#fff';c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=6;rr(c,-it.w/2-8,-it.h/2-8,it.w+16,it.h+16,36);c.stroke();c.restore()}
  function paint(c,prev,tt){
    LT=(tt==null)?null:tt;var live=LT!=null,u=live?LT/A.D:0,w=2*Math.PI*u,P=PR[A.mode],zm=live?1+P.zoom*(.5-.5*Math.cos(w)):1;
    c.save();c.translate(W/2+(zm-1)*W*.4*Math.sin(w),H/2+(zm-1)*H*.3*Math.sin(2*w));c.scale(zm,zm);c.translate(-W/2,-H/2);
    if(!K.free)c.drawImage(E.bgf,0,0);else c.drawImage(E.bgc,0,0,W,H);
    c.restore();
    if(!K.free){var g=c.createLinearGradient(0,H*.6,0,H);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.45)');c.fillStyle=g;c.fillRect(0,0,W,H)}
    else{c.fillStyle='rgba(0,0,0,.35)';c.fillRect(0,0,W,H)}
    if(live&&P.part){c.save();c.fillStyle='#fff';for(var i=0;i<P.part;i++){var k=1+(i%2),x=((i*197+53)%1000)/1000*W+Math.sin(w*k+i)*24,y=H+60-(((u*k+((i*37)%100)/100)%1)*(H+160)),r=3+(i*5)%7,a=(.12+((i*13)%10)/60)*(.6+.4*Math.sin(w*3+i));c.globalAlpha=a*.35;c.beginPath();c.arc(x,y,r*2.4,0,7);c.fill();c.globalAlpha=a;c.beginPath();c.arc(x,y,r,0,7);c.fill()}c.restore()}
    E.items.forEach(function(it){drawItem(c,it)});
    if(live&&P.sweep){c.save();c.translate(-500+(W+1000)*u,H/2);c.rotate(.3);var sg=c.createLinearGradient(-170,0,170,0);sg.addColorStop(0,'rgba(255,255,255,0)');sg.addColorStop(.5,'rgba(255,255,255,.13)');sg.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=sg;c.fillRect(-170,-H,340,2*H);c.restore()}
    var tw=function(a){return live?.55+.45*Math.sin(w*2+a):1};
    spark(c,520,90,22*tw(0));spark(c,980,860,18*tw(2));spark(c,90,990,16*tw(4));
    c.fillStyle='rgba(0,0,0,.45)';rr(c,W/2-80,H-98,160,50,25);c.fill();c.fillStyle='#fff';c.globalAlpha=.95;c.font='700 24px Sora, system-ui, sans-serif';c.textAlign='center';c.fillText('Loopify',W/2,H-64);c.globalAlpha=1;c.textAlign='left';
    if(prev&&live){c.fillStyle='rgba(0,0,0,.5)';rr(c,40,70,190,58,29);c.fill();c.fillStyle='rgba(255,70,90,'+(.65+.35*Math.sin(w*3))+')';c.beginPath();c.arc(78,99,10,0,7);c.fill();c.fillStyle='#fff';c.font='700 26px Sora, system-ui, sans-serif';c.fillText('LIVE',102,109)}
    if(prev&&E.sel&&E.items.indexOf(E.sel)>=0)outline(c,E.sel)}
  var lastT=0;
  function draw(){if(raf)return;raf=requestAnimationFrame(function(ts){raf=0;var cv=document.getElementById('x34cv');if(!cv||!E)return;
    if(A.on&&(A.rec||ts-lastT<30)){draw();return}
    lastT=ts;if(A.on)A.t=((performance.now()-A.t0)/1000)%A.D;
    var c=cv.getContext('2d');c.setTransform(.5,0,0,.5,0,0);c.clearRect(0,0,W,H);paint(c,1,A.on?A.t:null);if(A.on)draw()})}
  function hit(x,y){for(var i=E.items.length-1;i>=0;i--){var it=E.items[i],dx=x-it.cx,dy=y-it.cy,a=it.r*Math.PI/180,rx=(dx*Math.cos(a)+dy*Math.sin(a))/it.s,ry=(-dx*Math.sin(a)+dy*Math.cos(a))/it.s;
      if(Math.abs(rx)<=it.w/2&&Math.abs(ry)<=it.h/2)return it}return null}
  function lbl(it){return it.k=='photo'?'📷 Foto':'🎵 Lagu '+it.n}
  function $e(id){return document.getElementById(id)}
  function sync(){
    var s=E.sel;
    $e('x34m0').className='btn'+(K.free?' g':'');$e('x34m1').className='btn'+(K.free?'':' g');
    $e('x34fz').style.display=K.free?'':'none';
    $e('x34lv').textContent=A.on?'⏸ Live Poster: Nyala':'▶ Live Poster: Mati';$e('x34lv').className='btn'+(A.on?'':' g');
    ['lembut','dinamis','sinematik'].forEach(function(m){$e('x34g-'+m).className='btn'+(A.mode==m?'':' g')});
    $e('x34md').style.display=A.on?'':'none';
    var ok=recOk();$e('x34mv').textContent=ok?'💾 Simpan / Bagikan Live Poster ('+X.ext.toUpperCase()+')':'🎞 Rekam Live Poster (MP4 / WebM)';$e('x34rr').style.display=ok?'':'none';
    $e('x34ht').textContent=K.free?'':'Latar penuh: foto jadi latar di belakang semua lagu. Pilih "Foto bebas" supaya foto bisa digeser dan ditaruh di depan lagu.';
    var h='';for(var i=E.items.length-1;i>=0;i--){var it=E.items[i];h+='<button class="btn'+(it===s?'':' g')+'" onclick="x34L('+i+')">'+lbl(it)+'</button>'}
    $e('x34ly').innerHTML=h;
    var r=$e('x34r'),z=$e('x34s');r.disabled=z.disabled=!s;
    if(s){r.value=Math.round(s.r);z.value=Math.round(s.s*100);$e('x34rv').textContent=Math.round(s.r);$e('x34sv').textContent=Math.round(s.s*100)}
    else{$e('x34rv').textContent='-';$e('x34sv').textContent='-'}}
  function setFree(f){K.free=f;
    if(f){if(!E.photo)E.photo=mkPhoto();if(E.items.indexOf(E.photo)<0)E.items.unshift(E.photo)}
    else{var i=E.items.indexOf(E.photo);if(i>=0)E.items.splice(i,1);if(E.sel===E.photo)E.sel=null}
    sync();draw()}
  function mv(sel,d){var i=E.items.indexOf(sel),j=i+d;if(i<0||j<0||j>=E.items.length)return;var t=E.items[i];E.items[i]=E.items[j];E.items[j]=t}
  window.x34L=function(i){E.sel=E.items[i]||null;sync();draw()};
  function showEditor(){
    E.sel=null;X.file=null;X.blob=null;
    sub(shd('Atur kolase')+'<canvas id="x34cv" class="x34cv" width="540" height="960"></canvas>'
      +'<div class="x34h">Foto</div><div class="x34c"><button class="btn" id="x34m0">🖼 Latar penuh</button><button class="btn g" id="x34m1">🧩 Foto bebas</button></div><div class="x34h" id="x34ht"></div>'
      +'<div class="x34h">Lapisan: ketuk di gambar atau pilih di sini, lalu seret untuk memindah</div><div class="x34c" id="x34ly"></div>'
      +'<div class="x34h">Miring: <b id="x34rv"></b>°</div><input type="range" id="x34r" min="-90" max="90" step="1">'
      +'<div class="x34h">Ukuran: <b id="x34sv"></b>%</div><input type="range" id="x34s" min="40" max="200" step="1">'
      +'<div class="x34c"><button class="btn g" id="x34up">⬆ Maju</button><button class="btn g" id="x34dn">⬇ Mundur</button><button class="btn g" id="x34rs">↺ Reset semua</button></div>'
      +'<div class="x34c" id="x34fz"><button class="btn g" id="x34pf">📷 Foto di depan lagu</button><button class="btn g" id="x34pb">📷 Foto di belakang lagu</button></div>'
      +'<div class="x34h">Live Poster: posternya bergerak seperti Live Photo</div><div class="x34c"><button class="btn" id="x34lv"></button></div><div class="x34c" id="x34md"><button class="btn" id="x34g-lembut">🌿 Lembut</button><button class="btn" id="x34g-dinamis">⚡ Dinamis</button><button class="btn" id="x34g-sinematik">🎬 Sinematik</button></div>'
      +'<button class="btn" style="margin-top:14px" id="x34go">✨ Simpan jadi gambar</button><button class="btn" style="margin-top:8px" id="x34mv">🎞 Rekam Live Poster (MP4 / WebM)</button><button class="btn g" style="margin-top:8px;display:none" id="x34rr">🔁 Rekam ulang</button><button class="btn g" style="margin-top:8px" onclick="goKolase34()">← Ganti foto / lagu</button>');
    var cv=$e('x34cv');
    function pt(e){var b=cv.getBoundingClientRect();return{x:(e.clientX-b.left)*W/b.width,y:(e.clientY-b.top)*H/b.height}}
    cv.onpointerdown=function(e){var p=pt(e),h=hit(p.x,p.y);if(h){E.sel=h;drag={dx:h.cx-p.x,dy:h.cy-p.y};try{cv.setPointerCapture(e.pointerId)}catch(x){}}else{E.sel=null;drag=null}sync();draw();e.preventDefault()};
    cv.onpointermove=function(e){if(!drag||!E.sel)return;var p=pt(e);E.sel.cx=Math.max(-150,Math.min(W+150,p.x+drag.dx));E.sel.cy=Math.max(-150,Math.min(H+150,p.y+drag.dy));draw();e.preventDefault()};
    cv.onpointerup=cv.onpointercancel=function(){drag=null};
    $e('x34m0').onclick=function(){setFree(false)};$e('x34m1').onclick=function(){setFree(true)};
    $e('x34r').oninput=function(){if(E.sel){E.sel.r=+this.value;$e('x34rv').textContent=Math.round(E.sel.r);draw()}};
    $e('x34s').oninput=function(){if(E.sel){E.sel.s=+this.value/100;$e('x34sv').textContent=Math.round(E.sel.s*100);draw()}};
    $e('x34up').onclick=function(){if(E.sel){mv(E.sel,1);sync();draw()}};
    $e('x34dn').onclick=function(){if(E.sel){mv(E.sel,-1);sync();draw()}};
    $e('x34rs').onclick=function(){E.items.forEach(function(it){it.cx=it.d0.cx;it.cy=it.d0.cy;it.r=it.d0.r;it.s=it.d0.s});sync();draw()};
    $e('x34pf').onclick=function(){var i=E.items.indexOf(E.photo);if(i>=0){E.items.splice(i,1);E.items.push(E.photo);E.sel=E.photo;sync();draw()}};
    $e('x34pb').onclick=function(){var i=E.items.indexOf(E.photo);if(i>=0){E.items.splice(i,1);E.items.unshift(E.photo);E.sel=E.photo;sync();draw()}};
    $e('x34go').onclick=finish;$e('x34mv').onclick=function(){if(recOk())x34save();else x34motion()};$e('x34rr').onclick=function(){X.file=null;X.blob=null;sync();x34motion()};
    $e('x34lv').onclick=function(){A.on=!A.on;if(A.on)A.t0=performance.now();sync();draw()};
    ['lembut','dinamis','sinematik'].forEach(function(m){$e('x34g-'+m).onclick=function(){A.mode=m;A.on=true;A.t0=performance.now();sync();draw()}});
    A.t0=performance.now();sync();draw()}
  /* Live Poster: render poster 720x1280 selama satu putaran (A.D detik), rekam jadi MP4 (jika didukung) atau WebM */
  window.x34motion=function(){
    if(!E||!K.photo){toast('Atur kolase dulu');return}
    if(A.rec)return;
    if(!window.MediaRecorder){toast('Perekaman video tidak didukung browser ini');return}
    var RW=720,RH=1280,rc=document.createElement('canvas');rc.width=RW;rc.height=RH;rc.style.cssText='position:fixed;left:-9999px;top:0;width:2px;height:2px;opacity:0;pointer-events:none';document.body.appendChild(rc);
    function bye(){if(rc.parentNode)rc.parentNode.removeChild(rc);A.rec=false;draw()}
    if(!rc.captureStream){bye();toast('Perekaman video tidak didukung browser ini');return}
    var stream,rec,mime='';
    try{stream=rc.captureStream(30);
      mime=['video/mp4;codecs=avc1.42E01E','video/mp4','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'].find(function(m){return MediaRecorder.isTypeSupported(m)})||'';
      try{rec=new MediaRecorder(stream,mime?{mimeType:mime,videoBitsPerSecond:5000000}:{videoBitsPerSecond:5000000})}catch(e){rec=new MediaRecorder(stream)}
    }catch(e){bye();toast('Gagal memulai perekaman');return}
    var c=rc.getContext('2d'),parts=[],sel=E.sel,t0,fin=0;E.sel=null;A.rec=true;
    rec.ondataavailable=function(e){if(e.data&&e.data.size)parts.push(e.data)};
    rec.onerror=function(){bye();E.sel=sel;toast('Perekaman gagal')};
    rec.onstop=function(){try{stream.getTracks().forEach(function(t){t.stop()})}catch(e){}
      var type=(rec.mimeType||mime||'video/webm').split(';')[0],ext=/mp4/.test(type)?'mp4':'webm',blob=new Blob(parts,{type:type}),file=new File([blob],'loopify-live-poster.'+ext,{type:type});
      E.sel=sel;bye();
      if(!blob.size){toast('Hasil kosong, coba lagi');if($e('x34mv'))sync();return}
      /* share/unduh butuh ketukan pengguna (izin hangus ~5 dtk, rekaman 6 dtk), jadi disimpan dulu dan dikirim lewat tombol */
      X.file=file;X.blob=blob;X.ext=ext;X.sig=sig();if($e('x34mv'))sync();
      toast('Rekaman selesai. Ketuk "Simpan / Bagikan"')};
    function frame(){var el=(performance.now()-t0)/1000;
      if(el>=A.D){if(!fin&&rec.state==='recording'){fin=1;rec.stop()}return}
      c.setTransform(RW/W,0,0,RH/H,0,0);c.clearRect(0,0,W,H);paint(c,0,el);
      var left=Math.ceil(A.D-el);if(left!==frame.l){frame.l=left;toast('Merekam Live Poster… '+left+' dtk')}
      requestAnimationFrame(frame)}
    try{rec.start(250)}catch(e){bye();E.sel=sel;toast('Gagal memulai perekaman');return}
    t0=performance.now();requestAnimationFrame(frame)};

  window.x34save=function(){
    if(!recOk()){X.file=null;X.blob=null;if($e('x34mv'))sync();toast('Kolase berubah, rekam ulang dulu');return}
    var f=X.file,b=X.blob,ex=X.ext;
    function dl(){try{var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=f.name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},30000);toast('Live Poster '+ex.toUpperCase()+' diunduh')}catch(e){toast('Gagal menyimpan video')}}
    var can=false;try{can=!!(navigator.share&&navigator.canShare&&navigator.canShare({files:[f]}))}catch(e){}
    if(can){var p;try{p=navigator.share({files:[f],title:'Loopify Live Poster'})}catch(e){dl();return}
      if(p&&p.catch)p.catch(function(e){if(e&&e.name==='AbortError')return;dl()})}
    else dl()};

  function finish(){
    var cv=document.createElement('canvas');cv.width=W;cv.height=H;var c=cv.getContext('2d'),sv=E.sel;E.sel=null;paint(c,0,null);E.sel=sv;
    var u;try{u=cv.toDataURL('image/png')}catch(e){toast('Gambar tidak bisa dibuat (foto/cover diblokir). Coba foto lain.');return}
    sub(shd('Kolase Foto Lagu')+'<img class="x34i" src="'+u+'"><button class="btn" id="x34b">Bagikan / simpan</button><button class="btn g" style="margin-top:8px" onclick="x34e()">Atur lagi posisi</button><button class="btn g" style="margin-top:8px" onclick="goKolase34()">Ganti foto / lagu</button>');
    $e('x34b').onclick=function(){cv.toBlob(function(bl){var f=new File([bl],'loopify-kolase.png',{type:'image/png'});
      if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f],title:'Loopify'}).catch(function(){});
      else{var a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='loopify-kolase.png';document.body.appendChild(a);a.click();a.remove()}},'image/png')}}
  window.x34e=function(){if(E)showEditor()};
  window.x34m=function(){
    if(!K.photo){toast('Pilih foto dulu');return}if(!K.sel.length){toast('Pilih minimal 1 lagu');return}
    var T=K.sel.map(function(i){return K.L[i]});toast('Menyiapkan…');
    Promise.all(T.map(function(t){return loadImg(cov(t))})).then(function(ims){
      try{document.fonts.load('700 30px Sora').then(go,go)}catch(e){go()}
      function go(){
        E={items:[],sel:null,photo:null,bgc:mkBg(),bgf:mkBgFull()};
        T.forEach(function(t,i){var p=POS[T.length][i],it={k:'card',n:i+1,mi:i,t:t,im:ims[i],w:CW,h:CH,cx:p[0]+CW/2,cy:p[1]+CH/2,r:p[2],s:1};it.d0={cx:it.cx,cy:it.cy,r:it.r,s:it.s};it.spr=mkSprite(it);E.items.push(it)});
        if(K.free){E.photo=mkPhoto();E.items.unshift(E.photo)}
        showEditor()}})}

  function inject(){try{var v=document.getElementById('v');if(!v||v.querySelector('[data-x34]'))return;
    var s=v.querySelector('.ft[onclick="goStat()"]');if(!s)return;
    var d=document.createElement('div');d.className='ft';d.setAttribute('data-x34','1');d.setAttribute('onclick','goKolase34()');d.innerHTML='<span>✨</span><div>Kolase Foto Lagu</div>';s.parentNode.insertBefore(d,s)}catch(e){}}
  var it;try{new MutationObserver(function(){clearTimeout(it);it=setTimeout(inject,150)}).observe(document.getElementById('v'),{childList:true})}catch(e){}
  inject();
})();
}catch(e){console.error('[loopify] extra34.js',e)}

/* ==== extra35.js ==== */
try{
/* v4.35: Ingat login & nama. Sesi (mx_auth) dan nama sudah disimpan di localStorage; file ini menambah cadangan di IndexedDB dan minta browser
   agar penyimpanan tidak dihapus otomatis. Kalau localStorage kosong tapi cadangan masih ada, login dan nama dipulihkan tanpa layar masuk. Dimuat setelah extra34.js. */
(function(){
  var DB='loopify-keep';
  function open(){return new Promise(function(ok,no){try{var r=indexedDB.open(DB,1);r.onupgradeneeded=function(){r.result.createObjectStore('k')};r.onsuccess=function(){ok(r.result)};r.onerror=function(){no(r.error)}}catch(e){no(e)}})}
  function get(k){return open().then(function(d){return new Promise(function(ok){var q=d.transaction('k').objectStore('k').get(k);q.onsuccess=function(){ok(q.result)};q.onerror=function(){ok(null)}})}).catch(function(){return null})}
  function put(k,v){return open().then(function(d){var t=d.transaction('k','readwrite');t.objectStore('k').put(v,k)}).catch(function(){})}
  function rd(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}}
  function okAuth(a){return a&&a.email&&a.session&&a.exp>Date.now()}
  try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}
  function snap(){return {auth:rd('mx_auth'),skip:rd('mx_authskip'),name:(typeof cfg!='undefined'&&cfg.name)||''}}
  var last='';
  function save(){try{var s=JSON.stringify(snap());if(s!==last){last=s;put('snap',snap())}}catch(e){}}
  get('snap').then(function(b){
    try{
      if(b&&!okAuth(rd('mx_auth'))&&okAuth(b.auth)){
        localStorage.setItem('mx_auth',JSON.stringify(b.auth));localStorage.removeItem('mx_authskip');
        var lg=document.getElementById('lg');if(lg)lg.remove();
      }
      if(b&&b.name&&!cfg.name){cfg.name=String(b.name).slice(0,30);ls.set('cfg',cfg)}
      if(b&&(okAuth(b.auth)||b.name))go(pg);
    }catch(e){}
    save();setInterval(save,3000);
    addEventListener('pagehide',save);document.addEventListener('visibilitychange',save);
    try{var _o=window.lgOut;if(_o)window.lgOut=function(){var r=_o.apply(this,arguments);Promise.resolve(r).then(function(){setTimeout(save,300)});return r}}catch(e){}
  });
})();
}catch(e){console.error('[loopify] extra35.js',e)}

/* ==== extra36.js ==== */
try{
/* v4.36: Profil lengkap — foto profil, bio, dan daftar lagu favorit (maks 5). Data di ma_pf36 (ikut Cadangan Data). Dimuat setelah extra35.js. */
(function(){
  var st=document.createElement('style');
  st.textContent='.x36a{width:104px;height:104px;border-radius:50%;margin:6px auto;background:linear-gradient(135deg,var(--p),var(--p2)) center/cover;display:grid;place-items:center;font-size:40px;font-weight:700;color:#fff}.x36h{font-size:13px;color:var(--mu);margin:14px 0 6px}.x36r.on{outline:2px solid var(--p2);border-radius:14px}.x36c{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}.x36c .btn{flex:none;padding:9px 14px;font-size:13px}.x36b{margin:6px 0 10px;line-height:1.6;font-size:14px}';
  document.head.appendChild(st);
  var PF=ls.get('pf36',{photo:'',bio:'',top:[]});
  /* foto profil hanya boleh data:image base64 (masuk ke CSS url(...)); selain itu dibuang */
  var okPh=function(p){return typeof p=='string'&&/^data:image\/(jpeg|png|webp|gif);base64,[A-Za-z0-9+\/=]+$/.test(p)?p:''};
  if(PF&&typeof PF=='object')PF.photo=okPh(PF.photo);if(!Array.isArray(PF.top))PF.top=[];
  var E=null;
  function cap(){var n=document.getElementById('x36n'),b=document.getElementById('x36b');if(n)E.name=n.value;if(b)E.bio=b.value}
  function cands(){var a=favs.map(rs).concat(hist.map(rs),sg()),seen={},o=[];a.forEach(function(t){if(t&&!t.radio&&!seen[t.id]){seen[t.id]=1;o.push(t)}});return o.slice(0,40)}
  function render(){
    var h=shd('Edit profil')+'<div style="text-align:center"><div class="x36a"'+(okPh(E.photo)?' style="background-image:url('+okPh(E.photo)+')"':'')+'>'+(E.photo?'':esc((E.name||nm())[0]||'?'))+'</div>'+
      '<div class="x36c"><label class="btn g">📷 '+(E.photo?'Ganti foto':'Pilih foto')+'<input type="file" accept="image/*" hidden onchange="x36p(this.files[0])"></label>'+(E.photo?'<button class="btn g" onclick="x36d()">Hapus foto</button>':'')+'</div></div>'+
      '<div class="x36h">Nama</div><input class="in" id="x36n" maxlength="30" placeholder="Nama panggilan" value="'+esc(E.name)+'">'+
      '<div class="x36h">Bio</div><textarea class="in" id="x36b" rows="3" maxlength="120" placeholder="Ceritakan seleramu, maks 120 karakter">'+esc(E.bio)+'</textarea>'+
      '<div class="x36h">Lagu favorit ('+E.top.length+'/5)</div>'+
      (E.L.length?E.L.map(function(t,i){var k=E.top.indexOf(t.id);return '<div class="rw x36r'+(k>=0?' on':'')+'" onclick="x36t('+i+')"><img src="'+esc(cov(t))+'"><div><b>'+esc(t.title)+'</b><small>'+esc(t.artist)+'</small></div><span class="ph">'+(k>=0?'✓ '+(k+1):'')+'</span></div>'}).join(''):'<div class="em">Putar atau favoritkan beberapa lagu dulu, lalu pilih di sini.</div>')+
      '<button class="btn" style="margin-top:14px" onclick="x36s()">Simpan profil</button>';
    var v=document.getElementById('sp'),y=v?v.scrollTop:0;sub(h);if(v)v.scrollTop=y}
  window.goEditPf36=function(){rbP=0;E={photo:PF.photo||'',bio:PF.bio||'',name:cfg.name||'',top:[],L:cands()};
    (PF.top||[]).map(rs).filter(Boolean).forEach(function(t){if(E.L.every(function(x){return x.id!=t.id}))E.L.unshift(t);E.top.push(t.id)});render()};
  window.setName=window.goEditPf36;
  window.x36t=function(i){cap();var id=E.L[i].id,k=E.top.indexOf(id);if(k>=0)E.top.splice(k,1);else if(E.top.length<5)E.top.push(id);else toast('Maksimal 5 lagu');render()};
  window.x36d=function(){cap();E.photo='';render()};
  window.x36p=function(f){if(!f)return;cap();var u=URL.createObjectURL(f),im=new Image();
    im.onload=function(){var c=document.createElement('canvas');c.width=c.height=256;var x=c.getContext('2d'),s=Math.min(im.width,im.height);
      x.drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,256,256);E.photo=c.toDataURL('image/jpeg',.82);URL.revokeObjectURL(u);render()};
    im.onerror=function(){toast('Foto tidak bisa dibuka')};im.src=u};
  window.x36s=function(){cap();var byId={};E.L.forEach(function(t){byId[t.id]=t});
    PF={photo:E.photo,bio:String(E.bio||'').trim().slice(0,120),top:E.top.map(function(id){return svt(byId[id])}).filter(Boolean)};
    ls.set('pf36',PF);cfg.name=String(E.name||'').trim().slice(0,30);ls.set('cfg',cfg);E=null;toast('Profil disimpan');csp0();go(pg)};

  function apply(){try{
    [].forEach.call(document.querySelectorAll('.av'),function(a){
      if(okPh(PF.photo)){a.style.backgroundImage='url('+PF.photo+')';a.style.backgroundSize='cover';a.style.backgroundPosition='center';a.style.color='transparent'}
      else if(a.style.backgroundImage){a.style.backgroundImage='';a.style.color=''}});
    var v=document.getElementById('v');if(!v)return;var h=v.querySelector('h1');
    if(!h||h.textContent!=='Profil'||v.querySelector('[data-x36]'))return;
    var c=v.querySelector('.pcard');if(!c)return;
    var sm=c.querySelector('small');if(sm)sm.textContent=PF.bio||'Ketuk foto atau tombol Edit untuk mengisi bio';
    var T=(PF.top||[]).map(rs).filter(Boolean),d=document.createElement('div');d.setAttribute('data-x36','1');
    d.innerHTML='<div class="x36c" style="margin:10px 0"><button class="btn g" onclick="goEditPf36()">✎ Edit profil</button></div>'+
      (T.length?'<div class="sec"><h3>🎵 Lagu favoritku</h3></div>'+rows('x36',T):'');
    c.parentNode.insertBefore(d,c.nextSibling)}catch(e){}}
  var it;try{new MutationObserver(function(){clearTimeout(it);it=setTimeout(apply,120)}).observe(document.getElementById('v'),{childList:true})}catch(e){}
  apply();
})();
}catch(e){console.error('[loopify] extra36.js',e)}

/* ==== extra37.js ==== */
try{
/* extra37.js - Pengaturan: bagian "Unduh Aplikasi" (v4.37)
   1) Unduh APK: mengunduh file loopify.apk dari server (taruh hasil PWABuilder di folder utama dengan nama itu).
      Sebelum mengunduh, file diperiksa dulu supaya tidak mengunduh halaman error.
   2) Pasang ke layar utama (PWA): memakai prompt instal browser kalau tersedia, kalau tidak ditampilkan petunjuknya.
   Dimuat setelah extra36.js. */
(function () {
  var APK = 'loopify.apk';

  function standalone() {
    try { return matchMedia('(display-mode: standalone)').matches || navigator.standalone === true; } catch (e) { return false; }
  }

  window.x37Apk = async function () {
    toast('Memeriksa file APK\u2026');
    try {
      var r = await fetch(APK, { method: 'HEAD', cache: 'no-store' });
      var ct = r.headers.get('content-type') || '';
      if (!r.ok || /text\/html/i.test(ct)) { toast('File APK belum tersedia di server'); return; }
    } catch (e) { toast('Tidak bisa memeriksa file. Periksa internet.'); return; }
    var a = document.createElement('a');
    a.href = APK; a.download = 'Loopify.apk';
    document.body.appendChild(a); a.click(); a.remove();
    toast('Mengunduh Loopify.apk. Buka dari notifikasi untuk memasang.');
  };

  window.x37Pwa = function () {
    try { if (typeof dip !== 'undefined' && dip) { insGo(); return; } } catch (e) {}
    toast('Buka menu browser \u22EE lalu pilih Instal aplikasi / Tambahkan ke layar utama');
  };

  function html() {
    var inst = standalone();
    return '<div class="x37row"><div class="sec"><h3>Unduh Aplikasi</h3></div>' +
      '<div class="ft" onclick="x37Apk()"><span>\u2B07</span><div>Unduh APK (Android)<br><small>Pasang Loopify sebagai aplikasi. Izinkan \u201Cpasang dari sumber ini\u201D bila diminta</small></div></div>' +
      '<div class="ft" onclick="x37Pwa()"><span>\uD83D\uDCF2</span><div>Pasang ke layar utama<br><small>' +
      (inst ? 'Kamu sedang membuka dari aplikasi yang sudah terpasang' : 'Tanpa APK, langsung dari browser') + '</small></div></div></div>';
  }

  try {
    var _setR = setR;
    setR = function () {
      _setR.apply(this, arguments);
      if (window.LoopifyNative) return; /* di dalam aplikasi Android, bagian unduh tidak perlu */
      var sp = document.getElementById('sp');
      if (!sp || sp.querySelector('.x37row')) return;
      var tgt = null;
      sp.querySelectorAll('.sec h3').forEach(function (h) { if (h.textContent === 'Lainnya') tgt = h.parentNode; });
      if (tgt) tgt.insertAdjacentHTML('beforebegin', html());
      else sp.insertAdjacentHTML('beforeend', html());
    };
  } catch (e) {}
})();
}catch(e){console.error('[loopify] extra37.js',e)}

/* ==== extra38.js ==== */
try{
/* extra38.js - Musik di perangkat (hanya di aplikasi Android Loopify; v4.38)
   Aplikasi native menyediakan jembatan LoopifyNative: pindai MediaStore dan sajikan file lewat /__local/ID.
   Lagu hasil pindai masuk ke daftar lagu lokal TANPA menyalin file (tidak memakan ruang), memakai url dari urls[id].
   Di browser biasa (tanpa jembatan) file ini tidak melakukan apa-apa. Dimuat setelah extra37.js. */
(function () {
  var N = window.LoopifyNative;
  if (!N || typeof N.scan !== 'function') return;

  var manual = 0;
  var origin = location.origin;

  function devUrl(s) { return origin + '/__local/' + s.did; }

  /* url lagu perangkat harus dipulihkan setiap aplikasi dibuka (urls hanya hidup di memori) */
  function fix() {
    try {
      for (var i = 0; i < songs.length; i++) {
        var s = songs[i];
        if (s && s.dev && !urls[s.id]) urls[s.id] = devUrl(s);
      }
    } catch (e) {}
  }
  setInterval(fix, 1000);
  fix();

  function putAll(list) {
    return tx('readwrite', function (o) {
      var r;
      list.forEach(function (s) { r = o.put(s); });
      return r;
    });
  }
  function delAll(ids) {
    return tx('readwrite', function (o) {
      var r;
      ids.forEach(function (id) { r = o.delete(id); });
      return r;
    });
  }

  window.x38perm = function (ok) {
    if (ok) { N.scan(); } else { toast('Izin musik ditolak. Aktifkan di Info aplikasi \u2192 Izin'); }
  };

  window.x38Scan = function () {
    manual = 1;
    var has = false;
    try { has = N.hasAudio(); } catch (e) {}
    if (has) { toast('Memindai musik\u2026'); N.scan(); } else { N.askAudio(); }
  };

  window.x38done = function (arr) {
    var m = manual; manual = 0;
    try {
      arr = arr || [];
      var seen = {}, have = {};
      songs.forEach(function (s) { have[s.id] = 1; });
      var base = Date.now(), n = arr.length, add = [];
      arr.forEach(function (x, k) {
        var id = 'd' + x.i; seen[id] = 1;
        if (have[id]) return;
        var t = String(x.t || 'Lagu').trim() || 'Lagu', a = String(x.a || '').trim();
        if (!a || /^<unknown>$/i.test(a)) a = 'Lagu Saya';
        add.push({ id: id, loc: 1, dev: 1, did: x.i, title: t, artist: a, h: hh(t), added: base + (n - k) });
      });
      /* lagu perangkat yang filenya sudah tidak ada dibuang dari daftar */
      var gone = [];
      if (n > 0) songs.forEach(function (s) { if (s.dev && !seen[s.id]) gone.push(s.id); });
      if (gone.length) {
        songs = songs.filter(function (s) { return !(s.dev && !seen[s.id]); });
        delAll(gone).catch(function () {});
      }
      if (!add.length && !gone.length) { if (m) toast(n ? 'Tidak ada lagu baru' : 'Tidak ada musik ditemukan di HP'); return; }
      add.forEach(function (s) { urls[s.id] = devUrl(s); songs.push(s); });
      songs.sort(function (a, b) { return a.added - b.added; });
      if (add.length) putAll(add).catch(function () {});
      ls.set('dev38', 1);
      if (m || add.length) toast(add.length ? add.length + ' lagu ditemukan di HP' : 'Daftar diperbarui');
      go(pg);
    } catch (e) { if (m) toast('Gagal memindai musik'); }
  };

  window.x38Clear = async function () {
    var ids = songs.filter(function (s) { return s.dev; }).map(function (s) { return s.id; });
    if (!ids.length) { toast('Belum ada lagu hasil pindai'); return; }
    if (!await uiConfirm('Lagu hasil pindai dihapus dari daftar. File musik di HP tidak dihapus.', { title: 'Hapus hasil pindai?', ok: 'Hapus', danger: 1 })) return;
    try { await delAll(ids); } catch (e) {}
    songs = songs.filter(function (s) { return !s.dev; });
    ids.forEach(function (id) { delete urls[id]; });
    ls.set('dev38', 0);
    toast(ids.length + ' lagu dihapus dari daftar');
    go(pg);
  };

  function html() {
    var c = 0;
    try { c = songs.filter(function (s) { return s.dev; }).length; } catch (e) {}
    return '<div class="x38row"><div class="sec"><h3>Musik di Perangkat</h3></div>' +
      '<div class="ft" onclick="x38Scan()"><span>\uD83C\uDFB5</span><div>Pindai musik di HP<br><small>' +
      (c ? c + ' lagu dari HP di daftarmu. Lagu baru ditambahkan otomatis saat aplikasi dibuka' : 'Cari semua lagu di HP dan masukkan ke daftar tanpa menyalin file') +
      '</small></div></div>' +
      (c ? '<div class="ft" onclick="x38Clear()"><span>\uD83D\uDDD1</span><div>Hapus hasil pindai<br><small>Hanya dari daftar, file di HP tetap aman</small></div></div>' : '') +
      '</div>';
  }

  try {
    var _setR = setR;
    setR = function () {
      _setR.apply(this, arguments);
      var sp = document.getElementById('sp');
      if (!sp || sp.querySelector('.x38row')) return;
      var tgt = null;
      sp.querySelectorAll('.sec h3').forEach(function (h) { if (h.textContent === 'Lainnya') tgt = h.parentNode; });
      if (tgt) tgt.insertAdjacentHTML('beforebegin', html());
      else sp.insertAdjacentHTML('beforeend', html());
    };
  } catch (e) {}

  /* pindai otomatis saat aplikasi dibuka, kalau pernah dipindai dan izin masih ada */
  setTimeout(function () {
    try { if (ls.get('dev38', 0) && N.hasAudio()) { manual = 0; N.scan(); } } catch (e) {}
  }, 2500);
})();
}catch(e){console.error('[loopify] extra38.js',e)}

/* ==== extra39.js ==== */
try{
/* v4.39: Title profil — 6 tingkat (Common sampai Mythic) dengan ikon gambar. Terbuka otomatis dari total waktu dengar (stt.tot).
   Title yang dipakai disimpan di ma_ttl39 (ikut Cadangan Data) dan tampil di samping nama (profil dan beranda). Dimuat setelah extra38.js. */
(function(){
  var G=function(id,a,b){return'<defs><linearGradient id="'+id+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient></defs>'};
  var T=[
    {id:'new',n:'NEW LISTENER',r:'Common',c:'#b8c0cc',h:0,d:'Ikon: Headphone silver',
      s:G('t0','#f2f5fa','#8e98a8')+'<path d="M16 46V40a24 24 0 0 1 48 0v6" fill="none" stroke="url(#t0)" stroke-width="5" stroke-linecap="round"/><rect x="11" y="42" width="12" height="20" rx="5" fill="url(#t0)"/><rect x="57" y="42" width="12" height="20" rx="5" fill="url(#t0)"/>'},
    {id:'lover',n:'MUSIC LOVER',r:'Uncommon',c:'#2ed39a',h:2,d:'Ikon: Equalizer ungu',
      s:G('t1','#ff6bd6','#7b5cff')+'<g stroke="url(#t1)" stroke-width="6" stroke-linecap="round"><path d="M18 44v-8M30 54V26M42 62V18M54 52V28M66 44v-8"/></g>'},
    {id:'master',n:'SOUND MASTER',r:'Rare',c:'#3da5ff',h:10,d:'Ikon: Diamond biru',
      s:G('t2','#bfe6ff','#4a7dff')+'<path d="M24 28h32l10 12-26 28L14 40z" fill="url(#t2)"/><path d="M14 40h52M30 28l10 40 10-40M40 28 30 40M40 28l10 12" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2" stroke-linejoin="round"/>'},
    {id:'royal',n:'MUSIC ROYAL',r:'Epic',c:'#ff8a3d',h:30,d:'Ikon: Mahkota emas',
      s:G('t3','#fff0a8','#e0902a')+'<path d="M14 58 10 26l17 14 13-20 13 20 17-14-4 32z" fill="url(#t3)"/><rect x="14" y="60" width="52" height="7" rx="3" fill="url(#t3)"/><circle cx="40" cy="46" r="3.5" fill="#7a3d00"/>'},
    {id:'legend',n:'LEGENDARY',r:'Legendary',c:'#ff5f3d',h:100,d:'Ikon: Phoenix api',
      s:G('t4','#ffe36b','#ff3d2e')+'<path d="M40 12c4 10 10 14 10 22 0 5-3 8-6 10 8-2 16-8 20-18 2 14-4 28-16 34-3 2-6 3-8 8-2-5-5-6-8-8C20 54 14 40 16 26c4 10 12 16 20 18-3-2-6-5-6-10 0-8 6-12 10-22z" fill="url(#t4)"/>'},
    {id:'god',n:'LOOPIFY GOD',r:'Mythic',c:'#b58cff',h:300,d:'Ikon: Cosmic star',
      s:G('t5','#e8d8ff','#6a5cff')+'<circle cx="40" cy="40" r="30" fill="none" stroke="url(#t5)" stroke-width="3"/><circle cx="40" cy="40" r="22" fill="none" stroke="url(#t5)" stroke-width="1.5" opacity=".6"/><path d="M40 16l6 18 18 6-18 6-6 18-6-18-18-6 18-6z" fill="url(#t5)"/>'}
    ,
    {id:'owl',n:'NIGHT OWL',r:'Uncommon',c:'#2ed39a',k:'owl',need:5,u:'hari',d:'Ikon: Bulan & bintang',x:'Dengar lewat tengah malam (00.00–04.59) di 5 hari berbeda',
      s:G('t6','#d9e4ff','#6d7dff')+'<path d="M52 14a28 28 0 1 0 14 40A24 24 0 0 1 52 14z" fill="url(#t6)"/><path d="M58 20l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z" fill="#fff"/>'},
    {id:'curator',n:'CURATOR',r:'Uncommon',c:'#2ed39a',k:'pls',need:3,u:'playlist',d:'Ikon: Daftar lagu',x:'Buat 3 playlist',
      s:G('t7','#9bffd8','#2fa8ff')+'<g stroke="url(#t7)" stroke-width="6" stroke-linecap="round"><path d="M14 22h36M14 38h36M14 54h22"/></g><path d="M66 18v30a8 8 0 1 1-4-7V26l-12 3V18z" fill="url(#t7)" transform="translate(-2 4) scale(.9)"/>'},
    {id:'explorer',n:'EXPLORER',r:'Rare',c:'#3da5ff',k:'art',need:20,u:'artis',d:'Ikon: Kompas',x:'Dengar 20 artis berbeda',
      s:G('t8','#aef0ff','#3a7bff')+'<circle cx="40" cy="40" r="28" fill="none" stroke="url(#t8)" stroke-width="5"/><path d="M52 28 44 44 28 52 36 36z" fill="url(#t8)"/><circle cx="40" cy="40" r="3" fill="#0b1030"/>'},
    {id:'collector',n:'COLLECTOR',r:'Rare',c:'#3da5ff',k:'fav',need:25,u:'favorit',d:'Ikon: Hati permata',x:'Punya 25 lagu favorit',
      s:G('t9','#ffb3d9','#ff4f8b')+'<path d="M40 66C16 50 10 36 14 25c4-10 18-11 26-1 8-10 22-9 26 1 4 11-2 25-26 41z" fill="url(#t9)"/><path d="M26 30c2-4 7-5 10-2" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3" stroke-linecap="round"/>'},
    {id:'fire',n:'ON FIRE',r:'Epic',c:'#ff8a3d',k:'str',need:7,u:'hari beruntun',d:'Ikon: Api',x:'Streak mendengar 7 hari berturut-turut',
      s:G('t10','#fff08a','#ff6a1f')+'<path d="M42 10c2 12 16 18 16 34a18 18 0 0 1-36 0c0-8 4-12 8-17 1 6 4 8 7 8-3-9 0-18 5-25z" fill="url(#t10)"/><path d="M40 70a9 9 0 0 1-9-9c0-6 5-8 7-13 4 3 11 6 11 13a9 9 0 0 1-9 9z" fill="#fff" fill-opacity=".55"/>'},
    {id:'champ',n:'CHALLENGER',r:'Epic',c:'#ff8a3d',k:'chal',need:10,u:'tantangan',d:'Ikon: Piala',x:'Selesaikan 10 tantangan mingguan',
      s:G('t12','#fff0a8','#e8962b')+'<path d="M24 12h32v18a16 16 0 0 1-32 0z" fill="url(#t12)"/><path d="M24 18H12c0 12 6 18 14 18M56 18h12c0 12-6 18-14 18" fill="none" stroke="url(#t12)" stroke-width="5"/><rect x="36" y="44" width="8" height="12" fill="url(#t12)"/><rect x="26" y="58" width="28" height="8" rx="3" fill="url(#t12)"/>'},
    {id:'bolt',n:'UNSTOPPABLE',r:'Legendary',c:'#ff5f3d',k:'str',need:30,u:'hari beruntun',d:'Ikon: Petir',x:'Streak mendengar 30 hari berturut-turut',
      s:G('t11','#fff6a8','#ff4a2e')+'<path d="M46 6 18 44h18l-6 30 32-42H44z" fill="url(#t11)"/>'}
  ];
  function svg(t,z){return'<svg viewBox="0 0 80 80" width="'+z+'" height="'+z+'" aria-hidden="true">'+t.s+'</svg>'}
  function hrs(){try{return(+stt.tot||0)/3600}catch(e){return 0}}
  function dk(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
  function streak(){var wk=ls.get('wk',{}),n=0,d=new Date(),k=0;if((wk[dk(d)]||0)<30)d=new Date(d.getTime()-864e5);
    while((wk[dk(d)]||0)>=30&&k++<400){n++;d=new Date(d.getTime()-864e5)}return n}
  function best(){var wk=ls.get('wk',{}),ks=Object.keys(wk).sort(),b=0,c=0,p=null;
    ks.forEach(function(k){if(wk[k]<30){c=0;p=null;return}var t=new Date(k+'T00:00:00').getTime();c=(p&&Math.round((t-p)/864e5)==1)?c+1:1;p=t;if(c>b)b=c});return b}
  /* hari-hari saat lagu diputar lewat tengah malam (00.00–04.59), dicatat tiap 30 detik */
  function nightDays(){var o=ls.get('nd39',{});return Object.keys(o).length}
  try{setInterval(function(){try{var h=new Date().getHours();if(h<5&&cur&&act&&!act.paused){var o=ls.get('nd39',{});o[dk(new Date())]=1;var ks=Object.keys(o).sort();if(ks.length>60)delete o[ks[0]];ls.set('nd39',o)}}catch(e){}},30000)}catch(e){}
  function val(t){switch(t.k){
    case'owl':return nightDays();
    case'pls':try{return pls.length}catch(e){return 0}
    case'art':try{return Object.keys(stt.ar||{}).length}catch(e){return 0}
    case'fav':try{return favs.length}catch(e){return 0}
    case'str':return Math.max(streak(),best());
    case'chal':return +ls.get('wcTot',0)||0;
    default:return hrs()}}
  function open(t){return t.k?val(t)>=t.need:hrs()>=t.h}
  function req(t){return t.k?t.x:'Dengarkan total '+t.h+' jam'}
  function prog(t){return t.k?Math.min(val(t),t.need)+' / '+t.need+' '+t.u:''}
  function by(id){for(var i=0;i<T.length;i++)if(T[i].id==id)return T[i];return T[0]}
  function cur(){var t=by(ls.get('ttl39','new'));return open(t)?t:T[0]}
  var css=document.createElement('style');
  css.textContent='.x39b{display:inline-flex;align-items:center;gap:5px;vertical-align:middle;margin-left:8px;padding:2px 9px 2px 3px;border-radius:99px;font-size:10px;font-weight:800;letter-spacing:.06em;line-height:1.4;background:rgba(255,255,255,.08);border:1px solid var(--tc);color:var(--tc);white-space:nowrap}.x33g .x39b{background:rgba(0,0,0,.4);color:#fff;border-color:rgba(255,255,255,.55)}.x39b svg{display:block;background:rgba(0,0,0,.45);border-radius:50%;padding:2px}'
  +'.x39g{display:grid;grid-template-columns:1fr 1fr;gap:12px}.x39k{border-radius:18px;padding:10px;background:var(--c);border:1px solid var(--b);cursor:pointer;position:relative}.x39k.on{outline:2px solid var(--tc)}.x39k.lk{opacity:.55}'
  +'.x39i{aspect-ratio:1;border-radius:14px;background:radial-gradient(circle at 50% 40%,rgba(255,255,255,.1),rgba(0,0,0,.55));display:grid;place-items:center;margin-bottom:8px}.x39i svg{width:62%;height:62%}'
  +'.x39k b{display:block;font-size:14px}.x39r{display:inline-block;margin:6px 0;padding:3px 10px;border-radius:99px;font-size:11px;font-weight:700;color:var(--tc);background:rgba(255,255,255,.08)}.x39k small{display:block;color:var(--mu);font-size:11px}.x39l{position:absolute;top:16px;right:16px;font-size:18px}';
  document.head.appendChild(css);
  function badge(t,z){return'<span class="x39b" data-x39="1" role="img" aria-label="Title: '+t.n+'" title="'+t.n+'" style="--tc:'+t.c+'">'+svg(t,z||22)+'</span>'}
  var RK={Common:0,Uncommon:1,Rare:2,Epic:3,Legendary:4,Mythic:5};
  window.goTitle39=function(){rbP=0;var c=cur(),L=T.slice().sort(function(a,b){return RK[a.r]-RK[b.r]}),n=T.filter(open).length;
    sub(shd('Title profil')+'<div class="pcard" style="margin:0 0 12px"><small><b>'+n+' dari '+T.length+'</b> title terbuka · total dengar <b>'+hrs().toFixed(1)+' jam</b></small></div>'
      +'<div class="x39g">'+L.map(function(t){var o=open(t),p=o?'':prog(t);
        return'<div class="x39k'+(t.id==c.id?' on':'')+(o?'':' lk')+'" style="--tc:'+t.c+'" onclick="x39s(\''+t.id+'\')">'+(o?'':'<span class="x39l">🔒</span>')+
          '<div class="x39i">'+svg(t,80)+'</div><b>'+t.n+'</b><span class="x39r">'+t.r+'</span><small>'+t.d+'</small><small>'+(o?(t.id==c.id?'✔ Sedang dipakai':'Ketuk untuk pakai'):req(t)+(p?' · '+p:''))+'</small></div>'}).join('')+'</div>')};
  window.x39s=function(id){var t=by(id);if(!open(t)){toast(req(t)+' untuk membuka '+t.n);return}ls.set('ttl39',id);toast('Title: '+t.n);goTitle39();apply()};
  window.x39cur=function(){return cur()};window.x39svg=svg;
  function chk(){try{var ids=T.filter(open).map(function(t){return t.id}),old=ls.get('tu39',null);
    if(old){var nw=T.filter(function(t){return open(t)&&old.indexOf(t.id)<0});if(nw.length&&typeof toast==='function')toast('🏅 Title baru terbuka: '+nw[0].n)}
    if(!old||ids.length!==old.length)ls.set('tu39',ids)}catch(e){}}
  setInterval(chk,20000);setTimeout(chk,3000);
  function apply(){try{var t=cur(),v=document.getElementById('v');if(!v)return;
    [].forEach.call(v.querySelectorAll('[data-x39]'),function(e){if(e.getAttribute('data-t39')!=t.id)e.remove()});
    var h=v.querySelector('h1');
    if(h&&h.textContent==='Profil'){var c=v.querySelector('.pcard'),b=c&&c.querySelector('b');
      if(b&&!b.querySelector('[data-x39]'))b.insertAdjacentHTML('beforeend',badge(t,20));
      if(!v.querySelector('[data-x39b]')){var d=document.createElement('div');d.setAttribute('data-x39b','1');d.className='x36c';d.style.margin='0 0 10px';
        d.innerHTML='<button class="btn g" onclick="goTitle39()">🏅 Title profil</button>';(c.nextSibling&&c.nextSibling.parentNode||c.parentNode).insertBefore(d,c.nextSibling)}}
    [].forEach.call(v.querySelectorAll('[data-x39]'),function(e){e.setAttribute('data-t39',t.id)})}catch(e){}}
  var it;try{new MutationObserver(function(){clearTimeout(it);it=setTimeout(apply,150)}).observe(document.getElementById('v'),{childList:true})}catch(e){}
  apply();
})();
}catch(e){console.error('[loopify] extra39.js',e)}

/* ==== extra40.js ==== */
try{
/* v4.40: Bagikan / simpan di aplikasi Android. WebView tidak punya navigator.share dan tidak menangani unduhan blob,
   jadi di APK kita sambungkan ke jembatan native (LoopifyNative.shareImg / shareText). Di browser biasa file ini tidak berbuat apa-apa. */
(function(){
  try{
    var N=window.LoopifyNative;if(!N||!N.shareImg||navigator.canShare)return;
    function b64(f){return new Promise(function(ok,no){var r=new FileReader();r.onload=function(){var s=String(r.result||'');ok(s.slice(s.indexOf(',')+1))};r.onerror=no;r.readAsDataURL(f)})}
    navigator.canShare=function(d){return !!(d&&d.files&&d.files.length)};
    navigator.share=function(d){d=d||{};
      if(d.files&&d.files.length){var f=d.files[0];
        /* video (Live Poster) lewat shareVideo; shareImg hanya untuk gambar (MediaStore.Images menolak video) */
        if(/^video\//.test(f.type||'')){return b64(f).then(function(x){
          if(N.shareVideo)N.shareVideo(x,f.name||'loopify.mp4',f.type||'video/mp4');
          else if(typeof toast==='function')toast('Simpan video butuh APK Loopify versi terbaru')})}
        return b64(f).then(function(x){N.shareImg(x,f.name||'loopify.png',f.type||'image/png')})}
      var t=[d.title,d.text,d.url].filter(Boolean).join('\n');if(N.shareText)N.shareText(t);return Promise.resolve()};
    /* tautan unduhan blob (a[download]) → simpan ke Galeri bila berupa gambar */
    document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[download]');
      if(!a||!/^blob:/.test(a.href))return;
      e.preventDefault();e.stopPropagation();
      fetch(a.href).then(function(r){return r.blob()}).then(function(bl){
        if(/^image\//.test(bl.type))return b64(bl).then(function(x){N.shareImg(x,a.download||'loopify.png',bl.type)});
        if(/^video\//.test(bl.type)&&N.shareVideo)return b64(bl).then(function(x){N.shareVideo(x,a.download||'loopify.mp4',bl.type)});
        if(typeof toast==='function')toast('Unduhan file belum didukung di aplikasi')}).catch(function(){})},true);
  }catch(e){}
})();
}catch(e){console.error('[loopify] extra40.js',e)}

/* ==== extra41.js ==== */
try{
/* v4.41: Unduhan offline. Tombol Unduh di pemutar (menggantikan tombol bagikan lama) + halaman "Unduhan Offline" di Profil
   berisi daftar lagu yang sudah disimpan (ms. tersimpan di IndexedDB, bisa diputar tanpa internet). Dimuat setelah extra40.js. */
(function(){
  var st=document.createElement('style');
  st.textContent='#pl .act button[onclick="dlc()"]:not([data-dl2]){display:none}.x41s{display:flex;justify-content:space-between;gap:10px;align-items:center;margin:0 0 12px}.x41s small{color:var(--mu)}.x41s>div{flex:1;min-width:0}.x41s .btn{width:auto;flex:none;margin:0}';
  document.head.appendChild(st);
  function mb(n){return n>=1048576?(n/1048576).toFixed(1)+' MB':Math.max(1,Math.round(n/1024))+' KB'}
  function list(){return songs.filter(function(s){return s.off})}
  window.goOff41=function(){rbP=0;var L=list(),tot=0;L.forEach(function(t){tot+=(t.blob&&t.blob.size)||0});
    sub(shd('Unduhan Offline')+'<div class="pcard x41s"><div><b>'+L.length+' lagu</b><br><small>'+mb(tot)+' di perangkat · bisa diputar tanpa internet</small></div>'+
      (L.length?'<button class="btn g" style="flex:none;padding:9px 14px;font-size:13px" onclick="x41All()">▶ Putar</button>':'')+'</div>'+
      (L.length?rows('dl41',L,1):'<div class="em">Belum ada lagu yang diunduh. Buka pemutar lalu ketuk ikon unduh. Lagu yang bisa disimpan hanya yang diizinkan artisnya; lagu dari video tidak bisa.</div>'))};
  window.x41All=function(){var L=list();if(!L.length)return;lists.dl41=L;play(L,0);openP()};
  function apply(){try{var v=document.getElementById('v');if(!v||v.querySelector('[data-x41]'))return;
    var h=v.querySelector('h1');if(!h||h.textContent!=='Profil')return;
    var s=v.querySelector('.ft');if(!s)return;
    var d=document.createElement('div');d.className='ft';d.setAttribute('data-x41','1');d.setAttribute('onclick','goOff41()');
    d.innerHTML='<span>⬇</span><div>Unduhan Offline<br><small>'+list().length+' lagu</small></div>';s.parentNode.insertBefore(d,s)}catch(e){}}
  var it;try{new MutationObserver(function(){clearTimeout(it);it=setTimeout(apply,150)}).observe(document.getElementById('v'),{childList:true})}catch(e){}
  apply();
})();
}catch(e){console.error('[loopify] extra41.js',e)}

/* ==== extra42.js ==== */
try{
/* v4.42: (1) "Lanjutkan" juga untuk lagu YouTube, (2) pencarian suara lewat jembatan native di APK,
   (3) Kartu profil untuk dibagikan (gambar). Dimuat setelah extra41.js. */
(function(){
  /* ---------- 1. Lanjutkan: dukung lagu YouTube ---------- */
  var _save=saveLast,_resume=resume;
  window.saveLast=function(){
    try{if(cur&&cur.yt&&act){var p=Math.floor(act.currentTime||0);if(p>0)ls.set('last',{t:{id:cur.id,yt:1,vid:cur.vid,title:cur.title,artist:cur.artist,img:cur.img},p:p,ts:Date.now()});return}}catch(e){}
    return _save.apply(this,arguments)};
  window.resume=function(){
    try{var l=ls.get('last',null),t=l&&l.t;
      if(t&&t.yt&&t.vid){vS0=l.p>3?l.p:0;playV([t],0,true);openP();return}}catch(e){}
    return _resume.apply(this,arguments)};
  setInterval(function(){try{if(cur&&cur.yt&&act&&act.paused===false)saveLast()}catch(e){}},10000);

  /* ---------- 2. Pencarian suara (APK) ---------- */
  var _vSr=vSr;
  window.vSr=function(){var N=window.LoopifyNative;if(N&&N.voice){try{N.voice();return}catch(e){}}return _vSr.apply(this,arguments)};
  window.x42voice=function(t){t=String(t||'').trim();if(!t){toast('Suara tidak terbaca');return}toast('🎤 '+t);qs(t)};

  /* ---------- 3. Kartu profil ---------- */
  function top(o,n){return Object.keys(o||{}).map(function(k){return[k,+o[k]||0]}).sort(function(a,b){return b[1]-a[1]}).slice(0,n)}
  function rr(x,X,Y,W,H,R){x.beginPath();x.moveTo(X+R,Y);x.arcTo(X+W,Y,X+W,Y+H,R);x.arcTo(X+W,Y+H,X,Y+H,R);x.arcTo(X,Y+H,X,Y,R);x.arcTo(X,Y,X+W,Y,R);x.closePath()}
  function img(src){return new Promise(function(ok){if(!src)return ok(null);var i=new Image();i.onload=function(){ok(i)};i.onerror=function(){ok(null)};i.src=src})}
  function fit(x,t,max){t=String(t);if(x.measureText(t).width<=max)return t;while(t.length>1&&x.measureText(t+'…').width>max)t=t.slice(0,-1);return t+'…'}
  function hh(sec){return sec>=3600?(sec/3600).toFixed(1)+' jam':Math.max(1,Math.round(sec/60))+' menit'}
  window.x42Card=async function(){
    var W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d');
    var g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#0b0d22');g.addColorStop(.55,'#241a3a');g.addColorStop(1,'#5a2a45');x.fillStyle=g;x.fillRect(0,0,W,H);
    var r=x.createRadialGradient(W*.8,H*.12,0,W*.8,H*.12,520);r.addColorStop(0,'rgba(255,107,154,.45)');r.addColorStop(1,'rgba(255,107,154,0)');x.fillStyle=r;x.fillRect(0,0,W,H);
    var pf=ls.get('pf36',{}),name=(typeof nm==='function'?nm():'Pengguna'),t=window.x39cur?x39cur():null;
    var av=await img(pf.photo);
    /* foto / inisial */
    x.save();x.beginPath();x.arc(W/2,300,150,0,7);x.closePath();x.clip();
    if(av){var s=Math.min(av.width,av.height);x.drawImage(av,(av.width-s)/2,(av.height-s)/2,s,s,W/2-150,150,300,300)}
    else{var ag=x.createLinearGradient(W/2-150,150,W/2+150,450);ag.addColorStop(0,'#ff9a5c');ag.addColorStop(1,'#ff4f7a');x.fillStyle=ag;x.fillRect(W/2-150,150,300,300);x.fillStyle='#fff';x.font='800 150px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText((name[0]||'?').toUpperCase(),W/2,308)}
    x.restore();x.lineWidth=8;x.strokeStyle='rgba(255,255,255,.85)';x.beginPath();x.arc(W/2,300,150,0,7);x.stroke();
    /* nama + ikon title */
    x.textAlign='center';x.textBaseline='alphabetic';x.fillStyle='#fff';x.font='800 72px sans-serif';
    var nmT=fit(x,name,720),nw=x.measureText(nmT).width,ix=0;
    var ico=null;if(t){ico=await img('data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width="160" height="160">'+t.s+'</svg>'))}
    var tw=ico?96:0,gap=ico?18:0,start=(W-(nw+gap+tw))/2;
    x.textAlign='left';x.fillText(nmT,start,560);
    if(ico){var cx=start+nw+gap+48,cy=533;x.fillStyle='rgba(0,0,0,.5)';x.beginPath();x.arc(cx,cy,48,0,7);x.fill();x.lineWidth=5;x.strokeStyle=t.c;x.stroke();x.drawImage(ico,cx-36,cy-36,72,72)}
    if(pf.bio){x.textAlign='center';x.fillStyle='rgba(255,255,255,.7)';x.font='400 34px sans-serif';x.fillText(fit(x,pf.bio,860),W/2,620)}
    /* statistik */
    var tot=(+stt.tot||0),st=[[hh(tot),'Total dengar'],[String((songs||[]).length+(favs||[]).length),'Lagu & favorit'],[String(Object.keys(stt.ar||{}).length),'Artis']];
    st.forEach(function(a,i){var bx=70+i*320,by=680;x.fillStyle='rgba(255,255,255,.09)';rr(x,bx,by,300,170,28);x.fill();
      x.textAlign='center';x.fillStyle='#fff';x.font='800 50px sans-serif';x.fillText(fit(x,a[0],270),bx+150,by+82);x.fillStyle='rgba(255,255,255,.65)';x.font='400 28px sans-serif';x.fillText(a[1],bx+150,by+128)});
    /* artis teratas */
    x.textAlign='left';x.fillStyle='rgba(255,255,255,.7)';x.font='700 30px sans-serif';x.fillText('ARTIS TERATAS',80,935);
    var ta=top(stt.ar,3);if(!ta.length){x.fillStyle='rgba(255,255,255,.5)';x.font='400 34px sans-serif';x.fillText('Belum ada data. Putar lagu dulu.',80,1005)}
    ta.forEach(function(a,i){var y=1000+i*88;x.fillStyle=i==0?'#ffb36b':'rgba(255,255,255,.5)';x.font='800 44px sans-serif';x.fillText(String(i+1),80,y);
      x.fillStyle='#fff';x.font='700 42px sans-serif';x.fillText(fit(x,a[0],600),150,y);x.fillStyle='rgba(255,255,255,.6)';x.font='400 32px sans-serif';x.textAlign='right';x.fillText(hh(a[1]),1000,y);x.textAlign='left'});
    /* logo */
    var lg=null;try{var m=String(typeof logo==='string'?logo:'').match(/src="([^"]+)"/);if(m)lg=await img(m[1])}catch(e){}
    if(lg){x.save();rr(x,80,1262,56,56,14);x.clip();x.drawImage(lg,80,1262,56,56);x.restore()}
    x.fillStyle='rgba(255,255,255,.85)';x.font='800 34px sans-serif';x.textAlign='left';x.fillText('Loopify',lg?152:80,1302);
    return new Promise(function(ok){c.toBlob(function(b){ok(b)},'image/png')})};
  var BLOB=null,URL42=null;
  window.goCard42=async function(){rbP=0;sub(shd('Kartu Profil')+'<div class="em" id="x42w">Membuat kartu…</div>');
    try{BLOB=await x42Card();if(URL42)URL.revokeObjectURL(URL42);URL42=URL.createObjectURL(BLOB);
      sub(shd('Kartu Profil')+'<img src="'+URL42+'" alt="Kartu profil" style="width:100%;border-radius:22px;display:block"><button class="btn" style="margin-top:14px" onclick="x42Share()">Bagikan / simpan</button>')}
    catch(e){var w=document.getElementById('x42w');if(w)w.textContent='Gagal membuat kartu'}};
  window.x42Share=async function(){if(!BLOB)return;var f=new File([BLOB],'loopify-profil.png',{type:'image/png'});
    try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'Profil Loopify'});return}}catch(e){if(e&&e.name==='AbortError')return}
    var a=document.createElement('a');a.href=URL42;a.download='loopify-profil.png';document.body.appendChild(a);a.click();a.remove();toast('Kartu disimpan')};
  function apply(){try{var v=document.getElementById('v');if(!v||v.querySelector('[data-x42]'))return;var h=v.querySelector('h1');if(!h||h.textContent!=='Profil')return;
    var tb=v.querySelector('[data-x39b]');if(!tb)return;
    var b=document.createElement('button');b.className='btn g';b.setAttribute('data-x42','1');b.textContent='🖼 Kartu profil';b.setAttribute('onclick','goCard42()');tb.appendChild(b)}catch(e){}}
  var it;try{new MutationObserver(function(){clearTimeout(it);it=setTimeout(apply,200)}).observe(document.getElementById('v'),{childList:true})}catch(e){}
  apply();
})();
}catch(e){console.error('[loopify] extra42.js',e)}

/* ==== extra43.js ==== */
try{
/* v4.43: Tantangan Mingguan (3 tantangan baru tiap Senin) + Lencana (pencapaian). Dimuat setelah extra42.js.
   Data: ma_wc43 (progres minggu ini), ma_wcTot (total tantangan selesai), ma_ach43 (penghitung kejadian). */
(function(){
  function p2(n){return String(n).padStart(2,'0')}
  function dk(d){return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate())}
  function monday(d){d=new Date(d.getFullYear(),d.getMonth(),d.getDate());d.setDate(d.getDate()-((d.getDay()+6)%7));return d}
  function hash(s){var h=7;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h}

  var POOL=[
    {id:'ar',e:'🧭',t:'Dengar {n} artis berbeda',n:[3,5,7]},
    {id:'min',e:'⏱',t:'Dengar total {n} menit',n:[60,120,200]},
    {id:'trk',e:'🎵',t:'Putar {n} lagu berbeda',n:[8,15,25]},
    {id:'day',e:'📅',t:'Dengar di {n} hari berbeda',n:[3,4,5]},
    {id:'fav',e:'💖',t:'Tambahkan {n} lagu ke favorit',n:[2,3,5]}
  ];
  function wkKey(){return dk(monday(new Date()))}
  function pick(w){var seed=hash(w),a=POOL.slice(),out=[],i;
    for(i=0;i<3;i++){var k=(seed>>>(i*5))%a.length,t=a.splice(k,1)[0];out.push({id:t.id,e:t.e,t:t.t,n:t.n[(seed>>>(i*3+1))%t.n.length]})}
    return out}
  var W;function load(){W=ls.get('wc43',null);var k=wkKey();
    if(!W||W.w!==k){var b=0;try{b=favs.length}catch(e){}W={w:k,ch:pick(k),ar:{},pl:{},fb:b,done:[]};ls.set('wc43',W)}}
  function minutes(){var wk=ls.get('wk',{}),m=monday(new Date()),s=0,i;for(i=0;i<7;i++){var d=new Date(m.getTime()+i*864e5);if(d<=new Date())s+=(wk[dk(d)]||0)}return Math.floor(s/60)}
  function days(){var wk=ls.get('wk',{}),m=monday(new Date()),n=0,i;for(i=0;i<7;i++){var d=new Date(m.getTime()+i*864e5);if((wk[dk(d)]||0)>=30)n++}return n}
  function val(c){switch(c.id){
    case'ar':return Object.keys(W.ar).length;
    case'trk':return Object.keys(W.pl).length;
    case'min':return minutes();
    case'day':return days();
    case'fav':try{return Math.max(0,favs.length-(W.fb||0))}catch(e){return 0}}
    return 0}
  function tick(){try{load();
    if(cur&&act&&act.paused===false){if(cur.artist)W.ar[cur.artist]=1;if(cur.id!=null)W.pl[cur.id]=1}
    var ch=false;W.ch.forEach(function(c){if(W.done.indexOf(c.id)<0&&val(c)>=c.n){W.done.push(c.id);ls.set('wcTot',(+ls.get('wcTot',0)||0)+1);ch=true;
      if(typeof toast==='function')toast('🎯 Tantangan selesai: '+c.t.replace('{n}',c.n))}});
    ls.set('wc43',W)}catch(e){}}
  setInterval(tick,5000);setTimeout(tick,2500);

  /* ---------- Halaman Tantangan ---------- */
  window.goChal43=function(){rbP=0;load();
    var end=new Date(monday(new Date()).getTime()+7*864e5),left=Math.max(0,Math.ceil((end-new Date())/864e5)),dn=W.done.length;
    sub(shd('Tantangan Mingguan')+'<div class="pcard" style="margin:0 0 12px"><b>'+dn+' dari 3 selesai</b><br><small>Tantangan baru muncul Senin · sisa '+left+' hari · total selesai: '+(+ls.get('wcTot',0)||0)+'</small></div>'+
      W.ch.map(function(c){var v=val(c),ok=W.done.indexOf(c.id)>=0,pc=Math.min(100,Math.round(v/c.n*100));
        return'<div class="pcard" style="margin:0 0 12px'+(ok?';outline:2px solid #2ed39a':'')+'"><div style="display:flex;gap:12px;align-items:center"><div style="font-size:30px">'+(ok?'✅':c.e)+'</div><div style="flex:1;min-width:0"><b>'+c.t.replace('{n}',c.n)+'</b><br><small>'+Math.min(v,c.n)+' / '+c.n+(ok?' · selesai':'')+'</small></div></div>'+
          '<div style="height:8px;border-radius:99px;background:rgba(255,255,255,.12);margin-top:10px;overflow:hidden"><div style="height:100%;width:'+pc+'%;background:linear-gradient(90deg,#ff9a5c,#ff4f7a);border-radius:99px"></div></div></div>'}).join('')+
      '<small style="display:block;color:var(--mu);text-align:center;margin-top:6px">Selesaikan 10 tantangan untuk membuka title 🏆 CHALLENGER</small>')};

  /* ---------- Lencana ---------- */
  function A(){return ls.get('ach43',{})}
  function bump(k){var o=A();o[k]=(o[k]||0)+1;ls.set('ach43',o)}
  /* hitung kejadian dengan membungkus fungsi yang sudah ada */
  try{var _v=window.x42voice;window.x42voice=function(){bump('voice');return _v.apply(this,arguments)}}catch(e){}
  try{var _s=window.x42Share;window.x42Share=function(){bump('share');return _s.apply(this,arguments)}}catch(e){}
  try{var _c=window.x42Card;window.x42Card=function(){bump('card');return _c.apply(this,arguments)}}catch(e){}
  function S(f,d){try{return f()}catch(e){return d}}
  function list(){var pf=ls.get('pf36',{}),a=A();
    var np=S(function(){return Object.keys(stt.pl||{}).length},0),fv=S(function(){return favs.length},0),pl=S(function(){return pls.length},0),off=S(function(){return songs.some(function(s){return s.off})},false);
    return[
      ['🎵','Lagu pertama','Putar lagu apa saja',np>=1],
      ['🎶','Pendengar Setia','Putar 25 lagu berbeda',np>=25],
      ['💖','Penyuka','Punya 10 lagu favorit',fv>=10],
      ['💎','Kolektor Sejati','Punya 50 lagu favorit',fv>=50],
      ['🗂','Pembuat Playlist','Buat playlist pertama',pl>=1],
      ['🎼','Kurator','Punya 5 playlist',pl>=5],
      ['📷','Punya Wajah','Pasang foto profil',!!pf.photo],
      ['✍️','Punya Cerita','Isi bio profil',!!(pf.bio&&pf.bio.trim())],
      ['🏅','Gaya Baru','Ganti title profil',S(function(){return ls.get('ttl39','new')!=='new'},false)],
      ['🎤','Suara Pencari','Cari lagu dengan suara',(a.voice||0)>=1],
      ['🖼','Pamer Profil','Buat kartu profil',(a.card||0)>=1],
      ['📤','Pembagi Musik','Bagikan kartu atau lagu',(a.share||0)>=1],
      ['⬇','Siap Offline','Simpan lagu untuk offline',off],
      ['📆','Rutin','Dengar di 5 hari berbeda',S(function(){var wk=ls.get('wk',{});return Object.keys(wk).filter(function(k){return wk[k]>=30}).length>=5},false)],
      ['🎯','Penantang','Selesaikan 3 tantangan mingguan',(+ls.get('wcTot',0)||0)>=3],
      ['🏆','Juara Mingguan','Selesaikan 10 tantangan',(+ls.get('wcTot',0)||0)>=10]]}
  window.goBadge43=function(){rbP=0;var L=list(),n=L.filter(function(x){return x[3]}).length;
    sub(shd('Lencana')+'<div class="pcard" style="margin:0 0 12px"><b>'+n+' dari '+L.length+' lencana</b><br><small>Terbuka otomatis saat syaratnya terpenuhi</small></div>'+
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">'+L.map(function(x){return'<div class="pcard" style="margin:0;text-align:center;'+(x[3]?'outline:2px solid #ffb36b':'opacity:.5')+'"><div style="font-size:38px;'+(x[3]?'':'filter:grayscale(1)')+'">'+x[0]+'</div><b style="display:block;font-size:13px;margin-top:6px">'+x[1]+'</b><small>'+x[2]+'</small></div>'}).join('')+'</div>')};
  var seen=ls.get('bd43',null);
  function bchk(){try{var L=list(),ids=L.filter(function(x){return x[3]}).map(function(x){return x[1]});
    if(seen){var nw=L.filter(function(x){return x[3]&&seen.indexOf(x[1])<0});if(nw.length&&typeof toast==='function')toast(nw[0][0]+' Lencana baru: '+nw[0][1])}
    if(!seen||seen.length!==ids.length){seen=ids;ls.set('bd43',ids)}}catch(e){}}
  setInterval(bchk,15000);setTimeout(bchk,4000);

  /* ---------- Menu di Profil ---------- */
  function row(id,fn,ico,t,sub){var d=document.createElement('div');d.className='ft';d.setAttribute('data-'+id,'1');d.setAttribute('onclick',fn);d.innerHTML='<span>'+ico+'</span><div>'+t+'<br><small>'+sub+'</small></div>';return d}
  function apply(){try{var v=document.getElementById('v');if(!v||v.querySelector('[data-x43]'))return;var h=v.querySelector('h1');if(!h||h.textContent!=='Profil')return;
    var f=v.querySelector('.ft');if(!f)return;load();var L=list(),n=L.filter(function(x){return x[3]}).length;
    var a=row('x43','goChal43()','🎯','Tantangan Mingguan',W.done.length+' dari 3 selesai minggu ini'),b=row('x43b','goBadge43()','🏆','Lencana',n+' dari '+L.length+' terbuka');
    f.parentNode.insertBefore(a,f);f.parentNode.insertBefore(b,f)}catch(e){}}
  var it;try{new MutationObserver(function(){clearTimeout(it);it=setTimeout(apply,200)}).observe(document.getElementById('v'),{childList:true})}catch(e){}
  apply();
})();
}catch(e){console.error('[loopify] extra43.js',e)}

/* ==== extra44.js ==== */
try{
/* v4.44: Mode Liquid Glass (opsional) — Pengaturan → "Liquid Glass". Kaca tembus pandang dengan blur, kilau tepi,
   dan pantulan cahaya di sudut. Disimpan di cfg.lg44. Mode hemat tetap menang (matikan blur). Dimuat setelah extra43.js. */
(function(){
  var LG='html.lg44';
  var css=
  /* bahan kaca */
  LG+'{--g1:linear-gradient(145deg,rgba(255,255,255,.24),rgba(255,255,255,.05) 55%,rgba(255,255,255,.13));--gh:radial-gradient(130% 95% at 8% -25%,rgba(255,255,255,.42),rgba(255,255,255,0) 58%);--gb:rgba(255,255,255,.3);--gs:inset 0 1.5px 0 rgba(255,255,255,.6),inset 0 -1.5px 0 rgba(255,255,255,.12),inset 0 0 22px rgba(255,255,255,.07),0 14px 34px rgba(0,0,0,.3);--gf:blur(14px) saturate(1.5)}'+
  LG+'[data-t=light]{--g1:linear-gradient(145deg,rgba(255,255,255,.75),rgba(255,255,255,.3) 55%,rgba(255,255,255,.5));--gh:radial-gradient(130% 95% at 8% -25%,rgba(255,255,255,.95),rgba(255,255,255,0) 58%);--gb:rgba(255,255,255,.95);--gs:inset 0 1.5px 0 #fff,inset 0 -1.5px 0 rgba(255,255,255,.5),0 12px 30px rgba(90,60,40,.16)}'+
  /* latar: bola warna lebih hidup supaya kaca punya sesuatu untuk dibiaskan */
  LG+' .orb{opacity:.9!important;filter:blur(46px)!important}'+
  /* kartu, panel, input, chip */
  LG+' .gl,'+LG+' .srch,'+LG+' .chip:not(.a),'+LG+' .pcard,'+LG+' .seg,'+LG+' select,'+LG+' .in,'+LG+' .btn.g,'+LG+' .mly,'+LG+' .ban,'+LG+' .gt,'+LG+' .x39k,'+LG+' .x24sr{background:var(--gh),var(--g1)!important;border:1px solid var(--gb)!important;box-shadow:var(--gs)!important}'+
  /* hemat GPU: blur hanya di elemen besar yang jumlahnya sedikit (bilah, mini player, kartu profil, pencarian, banner) */
  LG+' .srch,'+LG+' .pcard,'+LG+' .ban{-webkit-backdrop-filter:var(--gf)!important;backdrop-filter:var(--gf)!important}'+
  LG+' .ft{background:var(--gh),var(--g1)!important;border:1px solid var(--gb)!important;box-shadow:var(--gs)!important;border-radius:20px;margin:8px 0;padding-left:14px;padding-right:14px;border-bottom:0}'+
  /* tombol utama: kaca berwarna */
  LG+' .btn:not(.g),'+LG+' .pbtn,'+LG+' .chip.a{background:var(--g)!important;border:1px solid rgba(255,255,255,.45)!important;box-shadow:inset 0 2px 0 rgba(255,255,255,.65),inset 0 -3px 8px rgba(255,255,255,.18),0 10px 26px rgba(0,0,0,.35)!important;box-shadow:inset 0 2px 0 rgba(255,255,255,.65),inset 0 -3px 8px rgba(255,255,255,.18),0 10px 26px color-mix(in srgb,var(--p) 55%,transparent)!important}'+
  /* bilah navigasi, mini player, toast */
  LG+' .nav{border-radius:36px!important;height:70px!important;background:var(--gh),var(--g1)!important;border:1px solid var(--gb)!important;box-shadow:var(--gs)!important;-webkit-backdrop-filter:var(--gf)!important;backdrop-filter:var(--gf)!important}'+
  LG+' .nav button.a{background:rgba(255,255,255,.16);border-radius:24px;padding:7px 12px;box-shadow:inset 0 1px 0 rgba(255,255,255,.5),0 4px 14px rgba(0,0,0,.18);transform:none}'+
  '@media (min-width:768px) and (min-height:521px){'+LG+' #app .nav{height:auto!important;border-radius:0!important;border-width:0 1px 0 0!important;overflow:visible;box-shadow:inset -1px 0 0 var(--gb),10px 0 34px rgba(0,0,0,.28)!important}'+
  LG+' #app .nav button:not(.pbtn):hover{background:rgba(255,255,255,.12)}'+
  LG+' #app .nav button.a{padding:12px 16px;border-radius:14px;background:var(--c);box-shadow:inset 3px 0 0 var(--p)}'+
  LG+' #app .nav button.pbtn{border-radius:14px}}'+
  LG+' #mp,'+LG+' .mv,'+LG+' #toast,'+LG+' .upd{background:var(--gh),var(--g1)!important;border:1px solid var(--gb)!important;box-shadow:var(--gs)!important;-webkit-backdrop-filter:var(--gf)!important;backdrop-filter:var(--gf)!important;border-radius:28px}'+
  /* pemutar penuh */
  LG+' #pl .act button,'+LG+' #pl .ctl button:not(.pbtn){background:var(--g1);border:1px solid var(--gb);border-radius:18px;box-shadow:inset 0 1px 0 rgba(255,255,255,.5)}'+
  LG+' #pl img{box-shadow:0 22px 50px rgba(0,0,0,.45),0 0 0 1px rgba(255,255,255,.2)}'+
  /* cover kartu: tepi kaca */
  LG+' .cd img,'+LG+' .rw img{border:1px solid var(--gb);box-shadow:inset 0 1px 0 rgba(255,255,255,.5),0 8px 22px rgba(0,0,0,.28)}'+
  /* sentuhan kenyal */
  LG+' .btn,'+LG+' .chip,'+LG+' .pcard,'+LG+' .ft,'+LG+' .nav button,'+LG+' .cd{transition:transform .35s cubic-bezier(.34,1.56,.64,1),background .25s}'+
  LG+' .btn:active,'+LG+' .chip:active,'+LG+' .pcard:active,'+LG+' .ft:active,'+LG+' .cd:active{transform:scale(.95)}'+
  /* perangkat lemah (class "weak", dipasang di bawah): tetap bergaya kaca tapi tanpa blur & bayangan besar */
  'html.weak.lg44 *,html.weak.lg44 *:before,html.weak.lg44 *:after{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}'+
  'html.weak.lg44{--gs:inset 0 1.5px 0 rgba(255,255,255,.5),0 6px 14px rgba(0,0,0,.25)}'+
  'html.weak.lg44[data-t=light]{--gs:inset 0 1.5px 0 #fff,0 6px 14px rgba(90,60,40,.14)}'+
  'html.weak.lg44 .orb{filter:blur(28px)!important}'+
  'html.weak.lg44 .nav,html.weak.lg44 #mp,html.weak.lg44 .mv,html.weak.lg44 #toast,html.weak.lg44 .upd{background:var(--gh),var(--nv)!important}'+
  /* mode hemat tetap menang */
  'html.eco.lg44 *{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}';
  var st=document.createElement('style');st.id='x44';st.textContent=css;document.head.appendChild(st);

  /* Beranda/Cari/Library/Profil di sidebar: bila pemutar penuh / panel sub / video sedang terbuka, tutup dulu
     supaya halaman yang dipilih langsung tampil (bukan berjalan di belakang lagu). */
  document.addEventListener('click',function(e){
    try{
      var b=e.target&&e.target.closest&&e.target.closest('#nav button[data-p]');if(!b)return;
      var pl=document.getElementById('pl'),sp=document.getElementById('sp'),vo=document.getElementById('vo');
      if(pl&&pl.classList.contains('on'))clp();
      if(sp&&sp.classList.contains('on')){csp0();try{rbP=0}catch(x){}}
      if(vo&&vo.classList.contains('on'))vClose();
    }catch(x){}
  },true);

  /* Deteksi perangkat lemah (sama dengan ambang mode ringan di extra46) + hemat data + "kurangi transparansi". */
  try{
    var cn=navigator.connection,mq=window.matchMedia&&window.matchMedia('(prefers-reduced-transparency: reduce)');
    if((navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=3||(cn&&cn.saveData)||(mq&&mq.matches))
      document.documentElement.classList.add('weak');
  }catch(e){}

  function apply(){try{document.documentElement.classList.toggle('lg44',!!cfg.lg44)}catch(e){}}
  var _a=applyCfg;window.applyCfg=function(){var r=_a.apply(this,arguments);apply();return r};
  apply();

  var _s=setR;window.setR=function(){var r=_s.apply(this,arguments);
    try{var v=document;if(v.querySelector('[data-x44]'))return r;
      var fs=[].slice.call(v.querySelectorAll('.ft')),e=fs.filter(function(f){return(f.getAttribute('onclick')||'').indexOf("cfgTg('eco')")>=0})[0];if(!e)return r;
      var d=document.createElement('div');d.className='ft';d.setAttribute('data-x44','1');d.setAttribute('onclick',"cfgTg('lg44')");
      d.innerHTML='<div>Liquid Glass<br><small>Tampilan kaca tembus pandang. Butuh HP yang cukup kencang; mode hemat akan mematikannya.</small></div><i class="sw '+(cfg.lg44?'on':'')+'"></i>';
      e.parentNode.insertBefore(d,e)}catch(x){}
    return r};
})();
}catch(e){console.error('[loopify] extra44.js',e)}

/* ==== extra45.js ==== */
try{
/* v4.45: (1) Animasi halaman Masuk / Daftar, (2) kehalusan umum (transisi halaman, daftar panjang, sentuhan),
   (3) dua sakelar notifikasi musik: "Dynamic Island" (banner di dalam aplikasi, cfg.npn) dan "Notifikasi musik Android" (cfg.ntfOff).
   Semua animasi hanya memakai transform/opacity. Dimati otomatis oleh Mode hemat dan "kurangi gerakan" milik sistem. Dimuat setelah extra44.js. */
(function(){
  var E='cubic-bezier(.22,1,.36,1)',SP='cubic-bezier(.34,1.56,.64,1)';
  var M='html:not(.eco)';
  var css=
  /* ===== kehalusan umum ===== */
  'html{-webkit-tap-highlight-color:transparent}button,.ft,.chip,.rw,.cd,.pcard,.nav button{touch-action:manipulation}'+
  '#v,.ov{overscroll-behavior:contain}'+
  '.rw{content-visibility:auto;contain-intrinsic-size:auto 64px}'+
  '.nav,#mp,.ov{will-change:transform}'+
  M+' #v.x45p{animation:x45p .32s '+E+'}@keyframes x45p{from{opacity:0;transform:translate3d(0,14px,0)}to{opacity:1;transform:none}}'+
  M+' .rw:active,'+M+' .ft:active{transform:scale(.985);transition:transform .12s}'+
  /* ===== Masuk / Daftar ===== */
  M+' #lg{transition:opacity .45s '+E+',transform .5s '+E+'}'+
  M+' #lg.x{transform:scale(1.05)}'+
  /* bola warna melayang di belakang */
  M+' #lg:before,'+M+' #lg:after{content:"";position:fixed;width:320px;height:320px;border-radius:50%;pointer-events:none;opacity:.55;filter:blur(40px);will-change:transform}'+
  M+' #lg:before{top:-90px;right:calc(50% - 215px - 80px);background:radial-gradient(circle,var(--o1),transparent 68%);animation:x45a 14s ease-in-out infinite alternate}'+
  M+' #lg:after{bottom:-110px;left:calc(50% - 215px - 90px);background:radial-gradient(circle,var(--o2),transparent 68%);animation:x45a 17s ease-in-out infinite alternate-reverse}'+
  '@keyframes x45a{from{transform:translate3d(0,0,0) scale(1)}to{transform:translate3d(-40px,50px,0) scale(1.18)}}'+
  M+' #lg .lgc{position:relative;z-index:1}'+
  /* konten masuk bergantian (anak-anaknya dibuat ulang tiap ganti langkah, jadi animasi ikut mengulang) */
  M+' #lg .lgc>*{opacity:0;animation:x45u .6s '+E+' forwards}'+
  M+' #lg .lgc>*:nth-child(1){animation-delay:.02s}'+M+' #lg .lgc>*:nth-child(2){animation-delay:.08s}'+M+' #lg .lgc>*:nth-child(3){animation-delay:.14s}'+
  M+' #lg .lgc>*:nth-child(4){animation-delay:.2s}'+M+' #lg .lgc>*:nth-child(5){animation-delay:.26s}'+M+' #lg .lgc>*:nth-child(6){animation-delay:.32s}'+
  M+' #lg .lgc>*:nth-child(7){animation-delay:.38s}'+M+' #lg .lgc>*:nth-child(8){animation-delay:.44s}'+M+' #lg .lgc>*:nth-child(n+9){animation-delay:.5s}'+
  '@keyframes x45u{from{opacity:0;transform:translate3d(0,22px,0) scale(.97)}to{opacity:1;transform:none}}'+
  /* logo: muncul memantul lalu melayang pelan dengan cahaya */
  M+' #lg .lgc>div:first-child img{animation:x45l .9s '+SP+' both,x45f 5s ease-in-out .9s infinite;box-shadow:0 0 0 1px rgba(255,255,255,.18),0 18px 44px rgba(255,100,130,.4)}'+
  '@keyframes x45l{from{opacity:0;transform:scale(.5) rotate(-12deg)}to{opacity:1;transform:none}}'+
  '@keyframes x45f{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(0,-7px,0)}}'+
  /* kolom isian menyala saat difokus */
  '#lg .in{transition:box-shadow .25s,border-color .25s,transform .25s '+SP+'}'+
  '#lg .in:focus{border-color:var(--p2)!important;box-shadow:0 0 0 3px rgba(255,138,91,.28),0 8px 24px rgba(255,95,126,.22)!important;transform:translateY(-2px)}'+
  /* tombol: kilau menyapu */
  M+' #lg .btn{position:relative;overflow:hidden}'+
  M+' #lg .btn:before{content:"";position:absolute;top:0;bottom:0;width:50%;left:-70%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.4),transparent);transform:skewX(-20deg);animation:x45s 3.4s ease-in-out 1s infinite}'+
  '@keyframes x45s{0%{left:-70%}55%,100%{left:130%}}'+
  '#lg .btn:active{transform:scale(.96);transition:transform .15s '+SP+'}'+
  /* pesan galat: goyang */
  M+' #lg .shk{animation:x45k .42s ease both}@keyframes x45k{0%,100%{transform:none}20%{transform:translateX(-9px)}40%{transform:translateX(8px)}60%{transform:translateX(-5px)}80%{transform:translateX(3px)}}'+
  M+' #lg .er:not(:empty){animation:x45e .3s '+E+'}@keyframes x45e{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}'+
  /* kurangi gerakan */
  '@media (prefers-reduced-motion:reduce){#lg:before,#lg:after,#lg .lgc>*,#lg .btn:before,#v.x45p{animation:none!important}#lg .lgc>*{opacity:1!important}}';
  var st=document.createElement('style');st.id='x45';st.textContent=css;document.head.appendChild(st);

  /* ---- goyang saat ada galat di Masuk / Daftar ---- */
  var last='';
  function shake(){try{var l=document.getElementById('lg');if(!l)return;var er=l.querySelector('.er'),t=er?er.textContent.trim():'';
    if(t&&t!==last){var c=l.querySelector('.lgc');if(c){c.classList.remove('shk');void c.offsetWidth;c.classList.add('shk')}}last=t}catch(e){}}
  try{new MutationObserver(function(){if(document.getElementById('lg'))shake()}).observe(document.body,{childList:true,subtree:true,characterData:true})}catch(e){}

  /* ---- transisi halus saat pindah halaman ---- */
  var lp=null,pt=0;
  function pgChk(){try{var v=document.getElementById('v');if(!v||typeof pg==='undefined')return;if(lp===null){lp=pg;return}
    if(pg!==lp){lp=pg;if(document.documentElement.classList.contains('eco'))return;v.classList.remove('x45p');void v.offsetWidth;v.classList.add('x45p');clearTimeout(pt);pt=setTimeout(function(){v.classList.remove('x45p')},400)}}catch(e){}}
  try{new MutationObserver(function(){pgChk()}).observe(document.getElementById('v')||document.body,{childList:true})}catch(e){}

  /* ---- sakelar notifikasi ---- */
  function nat(){return !!(window.LoopifyNative&&window.LoopifyNative.n)}
  function push(){try{if(nat())LoopifyNative.n(!cfg.ntfOff)}catch(e){}}
  var _a=applyCfg;window.applyCfg=function(){var r=_a.apply(this,arguments);push();return r};
  push();setTimeout(push,1500);
  var _s=setR;window.setR=function(){var r=_s.apply(this,arguments);
    try{var d=document;if(d.querySelector('[data-x45]'))return r;
      var row=[].slice.call(d.querySelectorAll('.ft')).filter(function(f){return(f.getAttribute('onclick')||'').indexOf("cfgTg('npn')")>=0})[0];if(!row)return r;
      var sw=row.querySelector('.sw'),dv=row.querySelector('div');
      if(dv)dv.innerHTML='Dynamic Island<br><small>Banner interaktif di atas layar saat lagu diputar (lirik, kontrol, cover)</small>';
      if(nat()){var n=d.createElement('div');n.className='ft';n.setAttribute('data-x45','1');n.setAttribute('onclick',"cfgTg('ntfOff')");
        n.innerHTML='<div>Notifikasi musik Android<br><small>Cover dan tombol kontrol di bilah notifikasi &amp; layar kunci. Jika dimatikan, Android tetap menampilkan notifikasi kecil agar musik tidak berhenti saat layar mati.</small></div><i class="sw '+(cfg.ntfOff?'':'on')+'"></i>';
        row.parentNode.insertBefore(n,row.nextSibling)}}catch(x){}
    return r};
})();
}catch(e){console.error('[loopify] extra45.js',e)}

/* ==== extra46.js ==== */
try{
/* v4.39: pasang class "lite" di APK atau perangkat spek rendah (blur dimatikan, orb diam). Class "bg" dipasang native saat layar mati. */
(function(){
  try{
    var low=(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=3;
    if(window.LoopifyNative||low)document.documentElement.classList.add('lite');
  }catch(e){}
})();

/* v4.39: pilih ikon aplikasi (hanya di APK; jembatan native LoopifyNative.setIcon / getIcon). */
(function(){
  var N=window.LoopifyNative;if(!N||!N.setIcon)return;
  var IC=[['asli','Asli','#7c4dff','#ff8a5b'],['biru','Biru','#4dceff','#ff5bca'],['hijau','Hijau','#4dff9e','#ad5bff'],
    ['pink','Pink','#ff4dd2','#d2ff5b'],['merah','Merah','#ff4d5d','#66ff5b'],['neon','Neon','#76ff4d','#5b79ff'],['mono','Mono','#e8e8e8','#8a8a8a']];
  window.icoSet=function(k){
    try{
      if(N.getIcon()===k)return;
      if(N.setIcon(k)){
        try{toast('Ikon dipilih. Tekan tombol Home untuk menerapkannya, lalu cek di layar utama.')}catch(e){}
        setTimeout(function(){try{setR()}catch(e){}},250);
      }
    }catch(e){}
  };
  function block(){
    var cur='asli';try{cur=N.getIcon()||'asli'}catch(e){}
    var d=document.createElement('div');d.setAttribute('data-x46i','1');
    d.innerHTML='<div class="sec"><h3>Ikon aplikasi</h3></div><div class="x46ic">'+IC.map(function(c){
      return '<button type="button" class="'+(c[0]===cur?'on':'')+'" onclick="icoSet(\''+c[0]+'\')" aria-label="Ikon '+c[1]+'"><i style="background:linear-gradient(135deg,'+c[2]+','+c[3]+')"><img src="'+(c[0]==='asli'?'apk-icon.png':'icon-'+c[0]+'.png')+'" alt="" loading="lazy" onerror="this.remove()"></i>'+c[1]+'</button>'}).join('')+'</div>';
    return d;
  }
  var _s=window.setR;
  window.setR=function(){
    var r=_s.apply(this,arguments);
    try{
      if(document.querySelector('[data-x46i]'))return r;
      var h=[].slice.call(document.querySelectorAll('.sec')).filter(function(e){return(e.textContent||'').trim()==='Lainnya'})[0];
      if(h)h.parentNode.insertBefore(block(),h);
    }catch(e){}
    return r;
  };
})();

/* v4.39: tanda centang biru untuk developer. Ditentukan server (env DEV_EMAILS di Vercel); aplikasi hanya menampilkannya. */
(function(){
  var V='<svg class="x46v" viewBox="0 0 24 24" width="16" height="16" role="img" aria-label="Developer terverifikasi"><title>Developer terverifikasi</title><path fill="#1d9bf0" d="M12 1.5l2.7 1.9 3.3-.2 1.2 3.1 2.7 1.9-.9 3.2.9 3.2-2.7 1.9-1.2 3.1-3.3-.2L12 22.5l-2.7-1.9-3.3.2-1.2-3.1-2.7-1.9.9-3.2-.9-3.2 2.7-1.9L6 3.2l3.3.2z"/><path d="M8 12.3l2.7 2.7L16.2 9.5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var devs=[],self=false;
  window.x46v=V;
  window.x46dv=function(u){return devs.indexOf(String(u||'').toLowerCase())>=0};
  function api(b){return fetch('/api/auth',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)}).then(function(r){return r.ok?r.json():{}}).catch(function(){return{}})}
  function paint(){
    try{
      if(!self)return;
      var v=document.getElementById('v');if(!v)return;
      var b=v.querySelector('.pcard b[style*="font-size:16px"]');
      if(b&&!b.querySelector('.x46v'))b.insertAdjacentHTML('beforeend',' '+V);
    }catch(e){}
  }
  function start(){
    var a=null;try{a=JSON.parse(localStorage.getItem('mx_auth'))}catch(e){}
    api({action:'devs'}).then(function(j){devs=(j.devs||[]).map(function(x){return String(x).toLowerCase()})});
    if(a&&a.session&&a.exp>Date.now())api({action:'me',session:a.session}).then(function(j){self=!!j.dev;paint()});
    var v=document.getElementById('v');
    if(v)new MutationObserver(paint).observe(v,{childList:true});
  }
  setTimeout(start,1500);
})();
}catch(e){console.error('[loopify] extra46.js',e)}

/* ==== extra47.js ==== */
try{
/* Loopify v4.47 - Download Offline */
(function () {
  'use strict';

  if (window.__loopifyOffline47) return;
  window.__loopifyOffline47 = true;

  var pending = Object.create(null);
  var feedbackTimer = null;

  function say(message) {
    try {
      if (typeof toast === 'function') { toast(message); return; }
      var node = document.getElementById('offline47-toast');
      if (!node) {
        node = document.createElement('div');
        node.id = 'offline47-toast';
        node.style.cssText = 'position:fixed;z-index:99999;left:16px;right:16px;bottom:92px;padding:12px 15px;border-radius:14px;background:#211a2d;color:#fff;font:500 13px/1.45 system-ui,sans-serif;text-align:center;opacity:0;transition:opacity .18s';
        document.body.appendChild(node);
      }
      node.textContent = message;
      node.style.opacity = '1';
      clearTimeout(feedbackTimer);
      feedbackTimer = setTimeout(function () {
        node.style.opacity = '0';
      }, 2600);
    } catch (_) {}
  }

  function validUrl(value) {
    try {
      var u = new URL(value, location.href);
      return u.protocol === 'https:' && !!u.hostname;
    } catch (_) { return false; }
  }

  function findSaved(id) {
    return songs.some(function (song) {
      return song && song.id === id;
    });
  }

  window.dlOff = async function (track) {
    if (!track) return;

    if (track.yt) {
      say('Lagu ini tidak bisa disimpan offline');
      return;
    }

    if (track.loc) {
      say('Lagu sudah tersedia di perangkat');
      return;
    }

    if (track.radio) {
      say('Siaran radio langsung tidak bisa disimpan offline');
      return;
    }

    if (track.dl === 0) {
      say('Artis tidak mengizinkan unduhan lagu ini');
      return;
    }

    if (!validUrl(track.url)) {
      say('Alamat audio tidak valid');
      return;
    }

    if (navigator.onLine === false) {
      say('Hubungkan internet untuk mengunduh lagu');
      return;
    }

    var id = 'o' + track.id;

    if (findSaved(id)) {
      say('Lagu sudah tersimpan offline');
      return;
    }

    if (pending[id]) {
      say('Lagu sedang diunduh');
      return;
    }

    pending[id] = true;
    say('Mengunduh ' + (track.title || 'lagu') + '...');

    try {
      var existing = await tx('readonly', function (store) {
        return store.get(id);
      });

      if (existing) {
        if (!findSaved(id)) songs.push(existing);
        say('Lagu sudah tersimpan offline');
        return;
      }

      var response = await fetch(track.url, {
        method: 'GET',
        mode: 'cors',
        credentials: 'omit',
        cache: 'no-store',
        redirect: 'follow'
      });

      if (!response.ok) {
        throw new Error('HTTP_' + response.status);
      }

      var blob = await response.blob();

      if (!blob || !blob.size) {
        throw new Error('EMPTY_AUDIO');
      }

      var type = String(
        blob.type ||
        response.headers.get('content-type') ||
        ''
      ).toLowerCase();

      if (/text\/html|application\/json/.test(type)) {
        throw new Error('NOT_AUDIO');
      }

      var saved = {
        id: id,
        loc: 1,
        off: 1,
        blob: blob,
        title: String(track.title || 'Lagu offline'),
        artist: String(track.artist || 'Tidak diketahui'),
        h: typeof hh === 'function' ? hh(track.title || '') : 220,
        added: Date.now()
      };

      if (track.img) saved.img = track.img;

      await tx('readwrite', function (store) {
        return store.put(saved);
      });

      if (!findSaved(id)) songs.push(saved);

      try {
        if (navigator.storage && navigator.storage.persist) {
          await navigator.storage.persist();
        }
      } catch (_) {}

      say('Berhasil disimpan untuk diputar offline');

      if (pg === 'library' || pg === 'home') {
        go(pg);
      }

      if (typeof window.x41Refresh === 'function') {
        window.x41Refresh();
      }

      try {
        var v = document.getElementById('v');
        if (v && typeof window.goOff41 === 'function' && /Unduhan Offline/.test(v.textContent || '') && !v.querySelector('[data-x41]')) {
          window.goOff41();
        }
      } catch (_) {}

    } catch (error) {
      var message = 'Gagal mengunduh lagu';

      if (error.message === 'NOT_AUDIO') {
        message = 'Server tidak mengirim file audio yang valid';
      } else if (error.message === 'EMPTY_AUDIO') {
        message = 'File audio kosong';
      } else if (/^HTTP_/.test(error.message || '')) {
        message = 'Server menolak unduhan';
      } else if (error instanceof TypeError) {
        message = 'Unduhan diblokir CORS atau jaringan';
      }

      say(message);

    } finally {
      delete pending[id];
    }
  };

  window.dlc = function () {
    if (!cur) return;

    if (cur.yt) {
      say('Lagu ini tidak bisa disimpan offline');
      return;
    }

    if (cur.loc) {
      say(cur.off
        ? 'Lagu sudah tersedia secara offline'
        : 'Lagu lokal sudah ada di perangkat');
      return;
    }

    window.dlOff(cur);
  };

  window.x41Refresh = function () {
    try {
      var badge = document.querySelector('[data-x41] small');
      if (badge) {
        badge.textContent =
          songs.filter(function (s) {
            return s && s.off;
          }).length + ' lagu';
      }
    } catch (_) {}
  };

})();
}catch(e){console.error('[loopify] extra47.js',e)}

/* ==== extra48.js ==== */
try{
/* Loopify v4.40 - Pencarian ala Spotify.
   1) Hasil dikelompokkan seperti Spotify: Hasil teratas (dipilih lewat skor relevansi) + Lagu, Artis, Album, Playlist, masing-masing dengan "Lihat semua".
   2) Chip filter: Semua / Lagu / Artis / Album / Playlist (chip Video tetap disembunyikan seperti pilihan lama: pencarian audio-first).
   3) Pencarian langsung saat mengetik (jeda singkat), tanpa pencarian ganda.
   4) Koreksi ejaan: "Maksud kamu ...?" dan otomatis dipakai bila hasil kosong. Memakai /api/suggest dan koleksi sendiri (jalan juga saat offline).
   5) Pencarian terbaru berupa daftar (hapus satu per satu), tombol hapus teks, kartu genre dengan ikon, "Pencarian terkait".
   6) v4.40: hasil Library muncul seketika (sebelum hasil online), cache hasil per sesi (kata kunci sama = tanpa panggilan API),
      riwayat berisi artis/lagu/album (dengan foto), album dicari lewat nama (iTunes via /api/artist?asearch=), pencarian lirik
      (lirik tersimpan di perangkat + tebakan dari YouTube untuk potongan lirik).
   Dimuat setelah extra47.js (pasangan extra48.css). Tidak mengubah data lama dan tidak mengganti file lain:
   hanya membungkus doSearch dan V.explore, lalu menggambar hasilnya sendiri di #x48. Data lagu tetap dari daftar lama (lists.sl / sr / sv). */
(function(){
  'use strict';
  var Q=function(s,r){return(r||document).querySelector(s)};
  var QA=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  var E=function(s){return esc(s)};

  var ST={q:'',done:false,doneT:0,f:'all',ver:0,auto:null,nofix:{},tried:{}};
  var SG={},FX={},AL={},IT={},LYW={},ITT=[],CACHE={};
  var CHIPS=[['all','Semua'],['sg','Lagu'],['ar','Artis'],['al','Album'],['pl','Playlist']];
  var ORD=[['','Relevan'],['viewCount','Terpopuler'],['date','Terbaru']];
  var EMO={'Pop':'🎤','Rock':'🎸','Indie':'🌿','EDM':'🎛️','Jazz':'🎷','Hip-Hop':'🧢','Dangdut':'🪘','Santai':'🛋️','Galau':'🌧️','Semangat':'🔥','Gym':'🏋️','Tidur':'🌙','Akustik':'🪕','Lo-Fi':'☕','K-Pop':'💜','Anime':'🌸'};
  var CLOCK='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
  var tmR=0,ft=0,typed=0,PLAYS={},PM={};
  /* v4.75: lepas "tahan" (Enter, ketuk riwayat/saran, filter Artis/Album) -> artis YouTube baru dicari */
  function release(){if(!window.x73Hold)return;window.x73Hold='';setTimeout(function(){if(window.x73Art)window.x73Art();sched()},0)}

  function sched(){clearTimeout(tmR);tmR=setTimeout(render,60)}

  /* ---------- Teks: normalisasi, jarak ketik, skor relevansi ---------- */
  function norm(s){return String(s==null?'':s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim()}
  function lev(a,b){
    var m=a.length,n=b.length;if(!m)return n;if(!n)return m;
    var d=[],i,j,c;
    for(i=0;i<=m;i++)d[i]=[i];
    for(j=1;j<=n;j++)d[0][j]=j;
    for(i=1;i<=m;i++)for(j=1;j<=n;j++){
      c=a.charAt(i-1)==b.charAt(j-1)?0:1;
      d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+c);
      if(i>1&&j>1&&a.charAt(i-1)==b.charAt(j-2)&&a.charAt(i-2)==b.charAt(j-1))d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1);
    }
    return d[m][n];
  }
  function score(q,t){
    q=norm(q);t=norm(t);if(!q||!t)return 0;
    if(t===q)return 100;
    if(t.indexOf(q)===0)return 86;
    if((' '+t).indexOf(' '+q)>=0)return 72;
    if(t.indexOf(q)>=0)return 58;
    var qw=q.split(' '),tw=t.split(' '),h=0,i,j;
    for(i=0;i<qw.length;i++){for(j=0;j<tw.length;j++){if(tw[j].indexOf(qw[i])===0){h++;break}}}
    if(h===qw.length)return 52+Math.min(10,qw.length*2);
    var base=h?18+30*h/qw.length:0;
    if(q.length>=3){
      var d=lev(q,t.slice(0,Math.min(t.length,q.length+1))),lim=Math.max(1,Math.floor(q.length/4));
      if(d<=lim)base=Math.max(base,44-d*6);
    }
    return base;
  }
  function fmtN(n){n=+n||0;var d=function(x){return x.toFixed(1).replace('.0','').replace('.',',')};return n>=1e9?d(n/1e9)+' M':n>=1e6?d(n/1e6)+' jt':n>=1e3?Math.round(n/1e3)+' rb':String(n)}
  function av(x){return E(cov(x.img?{img:x.img}:{h:hh(x.n||x.name)}))}

  /* ---------- Koreksi ejaan ---------- */
  function accept(nq,cand){
    if(!cand||cand===nq)return -1;
    if(cand.indexOf(nq)===0||(' '+cand).indexOf(' '+nq)>=0)return -1;
    var L=nq.length,lim=L<=4?1:L<=9?2:3,best=99,k,d;
    for(k=-1;k<=1;k++){d=lev(nq,cand.slice(0,Math.max(1,L+k)));if(d<best)best=d}
    d=lev(nq,cand);if(d<best)best=d;
    return(best>=1&&best<=lim&&nq.charAt(0)==cand.charAt(0))?best:-1;
  }
  function vocab(){
    var out=[],seen={};
    function add(s){var n=norm(s);if(n.length>=3&&n.length<=60&&!seen[n]){seen[n]=1;out.push(n)}}
    function tr(t){if(t){add(t.title);add(t.artist)}}
    try{(songs||[]).slice(0,800).forEach(tr)}catch(e){}
    try{(favs||[]).slice(0,400).forEach(function(t){tr(rs(t)||t)})}catch(e){}
    try{(hist||[]).slice(0,400).forEach(function(t){tr(rs(t)||t)})}catch(e){}
    try{(pls||[]).forEach(function(p){add(p.n)})}catch(e){}
    try{ls.get('fol',[]).forEach(function(f){add(f.n)})}catch(e){}
    try{ls.get('sh',[]).forEach(add)}catch(e){}
    try{(window.x16A||[]).forEach(function(a){add(a.name)})}catch(e){}
    return out.slice(0,1500);
  }
  function pickFix(q,sugg){
    var nq=norm(q);if(nq.length<4)return null;
    var best=null,bd=99,i,s,n,d,list=[];
    sugg=Array.isArray(sugg)?sugg:[];
    for(i=0;i<sugg.length;i++){n=norm(sugg[i]);if(n&&(n===nq||n.indexOf(nq)===0))return null}
    for(i=0;i<sugg.length;i++){s=String(sugg[i]||'').replace(/\s+/g,' ').trim();n=norm(s);d=accept(nq,n);if(d>=0&&d<bd){bd=d;best=s}}
    if(best)return best;
    list=vocab();
    for(i=0;i<list.length;i++){n=list[i];if(n===nq||n.indexOf(nq)===0||(' '+n).indexOf(' '+nq)>=0)return null}
    for(i=0;i<list.length;i++){n=list[i];d=accept(nq,n);if(d>=0&&(d<bd||(d==bd&&best&&n.length>norm(best).length))){bd=d;best=n}}
    return best;
  }
  function ensureSg(q){
    if(SG[q]!==undefined)return;
    SG[q]=null;
    var done=function(a){SG[q]=Array.isArray(a)?a:[];try{FX[q]=pickFix(q,SG[q])||''}catch(e){FX[q]=''}sched()};
    try{fetch('/api/suggest?q='+encodeURIComponent(q)).then(function(r){return r.ok?r.json():[]}).catch(function(){return[]}).then(done)}catch(e){done([])}
  }

  /* ---------- Album: diambil lewat artis yang cocok (YouTube) ---------- */
  function needAl(){
    (window.x16A||[]).filter(function(a){return a&&a.src=='yt'&&a.id}).slice(0,3).forEach(function(a){
      if(AL[a.id]!==undefined)return;
      var c=null;try{c=(ls.get('x48al',{})||{})[a.id]}catch(e){}
      if(c&&c.l&&Date.now()-c.t<864e5){AL[a.id]=c.l;return}
      AL[a.id]=null;
      fetch('/api/artist?src=yt&id='+encodeURIComponent(a.id)+'&albums=1').then(function(r){return r.ok?r.json():{}}).catch(function(){return{}}).then(function(j){
        var l=((j&&j.albums)||[]).slice(0,30).map(function(x){return{id:x.id,name:x.name,img:x.img||'',n:x.n||0,artist:a.name,aid:a.id}});
        AL[a.id]=l;
        try{var m=ls.get('x48al',{})||{};if(l.length){m[a.id]={t:Date.now(),l:l};ls.set('x48al',m)}}catch(e){}
        sched();
      });
    });
  }
  function ensureIt(q){
    if(IT[q]!==undefined||norm(q).length<3)return;
    IT[q]=null;
    var done=function(a){IT[q]=Array.isArray(a)?a:[];sched()};
    try{fetch('/api/artist?asearch='+encodeURIComponent(q)).then(function(r){return r.ok?r.json():[]}).catch(function(){return[]}).then(done)}catch(e){done([])}
  }
  function albumsFor(q){
    var out=[],seen={},names={};
    (window.x16A||[]).filter(function(a){return a&&a.src=='yt'&&a.id}).slice(0,3).forEach(function(a,ai){
      (AL[a.id]||[]).forEach(function(al){
        if(seen[al.id])return;seen[al.id]=1;names[norm(al.name)]=1;
        var s=Math.max(score(q,al.name),score(q,al.artist+' '+al.name)*.9,score(q,al.artist)*.55)-ai*2;
        out.push({al:al,s:s});
      });
    });
    try{(ls.get('sal',[])||[]).forEach(function(al){
      if(seen[al.id])return;var s=Math.max(score(q,al.name),score(q,(al.artist||'')+' '+al.name)*.9);
      if(s>=40){seen[al.id]=1;names[norm(al.name)]=1;out.push({al:al,s:s+4})}
    })}catch(e){}
    (IT[q]||[]).forEach(function(x){
      var k=norm(x.name);if(names[k])return;names[k]=1;
      var s=Math.max(score(q,x.name),score(q,x.artist+' '+x.name)*.92,score(q,x.artist)*.5)-2;
      out.push({al:{id:'it'+x.id,cid:x.id,src:'it',name:x.name,artist:x.artist,img:x.img,n:x.n},s:s});
    });
    out.sort(function(a,b){return b.s-a.s});
    return out.filter(function(o){return o.s>=30});
  }
  function albumsLoading(){return(window.x16A||[]).some(function(a){return a&&a.src=='yt'&&a.id&&AL[a.id]===null})}
  /* halaman album dari iTunes: daftar lagu tanpa alamat putar, versi putarnya dicari di YouTube saat lagu diketuk */
  function itAlbum(al){
    sub(shd(E(al.name))+'<div class="x16hd"><img src="'+av(al)+'" alt=""><h2>'+E(al.name)+'</h2><small>Album · '+E(al.artist||'')+'</small></div><div id="x48at"><div class="em">Memuat…</div></div>');
    fetch('/api/artist?aid='+encodeURIComponent(al.cid)).then(function(r){return r.ok?r.json():{}}).catch(function(){return{}}).then(function(j){
      var t=(j&&j.tracks)||[];
      window.x48AlbName=al.name||'';ITT=t.map(function(x){return{title:x.title,artist:x.artist||al.artist}});
      var el=Q('#x48at'),sm=Q('.x16hd small');
      if(sm)sm.textContent='Album · '+(al.artist||'')+(t.length?' · '+t.length+' lagu':'');
      if(el)el.innerHTML=t.length?'<div class="x16pb"><button class="btn" onclick="x48Pt(0)">▶ Putar</button></div>'+t.map(function(x,i){return'<div class="rw" onclick="x48Pt('+i+')"><span class="x48n">'+(i+1)+'</span><div><b>'+E(x.title)+'</b><small>'+E(x.artist||al.artist||'')+'</small></div></div>'}).join(''):'<div class="em">Daftar lagu album ini tidak tersedia.</div>';
    });
  }
  /* Putar album iTunes: seluruh album masuk antrean (lagu "rec" dicarikan versi YouTube-nya saat giliran diputar).
     Pemutar langsung terbuka dengan judul + artis; kalau pencarian gagal, muncul pesan yang terlihat (toast() aplikasi dimatikan). */
  function x48Note(m){
    var d=document.getElementById('x48note');
    if(!d){d=document.createElement('div');d.id='x48note';
      d.style.cssText='position:fixed;left:50%;bottom:96px;transform:translateX(-50%);background:rgba(20,20,40,.96);color:#fff;padding:10px 16px;border-radius:14px;font-size:13px;line-height:1.4;z-index:500;max-width:86%;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,.4)';
      (document.getElementById('app')||document.body).appendChild(d)}
    d.textContent=m;d.style.display='block';clearTimeout(d._t);d._t=setTimeout(function(){d.style.display='none'},4500);
  }
  function x48Queries(t){
    var ti=String(t.title||''),ar=String(t.artist||'').trim(),clean=ti.replace(/\s*[\(\[][^\)\]]*[\)\]]/g,' ').replace(/\s+/g,' ').trim(),o=[];
    function add(x){x=String(x||'').replace(/\s+/g,' ').trim();if(x&&o.indexOf(x)<0)o.push(x)}
    add(ar+' '+ti);add(ar+' '+clean);add(clean+' remix');add(clean+' '+(t.alb48||''));
    return o.slice(0,4);
  }
  var _rr=resolveRec;
  resolveRec=async function(t){
    if(!t||!t.alb48)return _rr(t);
    var qs=x48Queries(t),err=null;
    for(var k=0;k<qs.length;k++){
      try{
        var y=await ytSearch(qs[k],'',2),v=y&&y[0];
        if(v){Object.assign(t,{yt:1,vid:v.vid,img:t.img||v.img,rec:0,nf:0});return true}
      }catch(e){err=e;if(e&&(e.status==429||e.status==501||e.status==403))break}
    }
    t.nf=1;
    x48Note(err?ytMsg(err):'"'+t.title+'" tidak ditemukan. Lanjut ke lagu berikutnya.');
    return false;
  };
  window.x48Pt=function(i){
    if(!ITT[i])return;
    var al=window.x48AlbName||'';
    var l=ITT.map(function(x,k){return{id:'x48'+hh(al+'|'+x.title)+'_'+k,title:x.title,artist:x.artist||'',rec:1,alb48:al,h:hh(x.title)}});
    lists.x48al=l;
    try{play(l,i);openP()}catch(e){x48Note('Gagal memutar: '+(e&&e.message||e))}
  };
  function openAl(al){if(!al)return;if(al.src=='it')itAlbum(al);else if(typeof window.x26Alb=='function')window.x26Alb(al)}

  /* ---------- Data hasil ---------- */
  /* ---------- v4.74: urutan ala Spotify: judul persis > sering diputar > populer ---------- */
  function taste(){
    var sg={},ar={};
    try{var pl=stt.pl||{};Object.keys(pl).forEach(function(k){var e=pl[k];if(e&&e.t&&e.n){var key=norm(e.t)+'|'+cleanName(firstSinger(e.a));sg[key]=(sg[key]||0)+(+e.n||0)}})}catch(e){}
    try{var m=stt.ar||{};Object.keys(m).forEach(function(k){if(NOSINGER.test(k))return;var n=cleanName(firstSinger(k));if(n)ar[n]=(ar[n]||0)+(+m[k]||0)})}catch(e){}
    return{sg:sg,ar:ar};
  }
  function artBoost(T,name){var sec=T.ar[cleanName(firstSinger(name))]||0;return sec<60?0:Math.min(10,2+sec/360)}
  function myBoost(T,t){return Math.min(15,(T.sg[norm(t.title)+'|'+cleanName(firstSinger(t.artist))]||0)*3)+artBoost(T,t.artist)}
  function popOf(t){
    var d=(+t.pop||0)/1e6,j=t.jid&&PM[t.jid]?Math.log(1+PM[t.jid])/Math.LN10/8:0;
    return Math.max(0,Math.min(1,Math.max(d,j)));
  }
  /* 2 = judul persis; 1 = persis setelah keterangan dalam kurung dibuang; 0 = bukan */
  function exactTier(q,t){
    var nq=norm(q),a=norm(firstSinger(t.artist));
    function same(x){return!!x&&(x===nq||(!!a&&(x+' '+a===nq||a+' '+x===nq)))}
    if(same(norm(t.title)))return 2;
    return same(norm(String(t.title||'').replace(/[\(\[][^\)\]]*[\)\]]/g,' ')))?1:0;
  }
  /* ---------- v4.75: pencarian video YouTube hanya kalau JioSaavn/Deezer tidak punya yang cocok ---------- */
  var NEEDYT=/\b(full album|album penuh|remix|cover|live|karaoke|akustik|acoustic|lirik|lyrics|dj|mix|nonstop|kompilasi)\b/i;
  function hasMatch(q,list){
    var qw=norm(q).split(' ').filter(Boolean);
    return!!qw.length&&(list||[]).some(function(t){
      if(!t)return false;var w=norm((t.title||'')+' '+(t.artist||'')).split(' ');
      return qw.every(function(x){return w.some(function(y){return y.indexOf(x)===0})});
    });
  }
  window.x73V=function(s,o,op){
    var src='';try{src=cfg.src}catch(e){}
    if(o||src==='radio'||NEEDYT.test(s))return ytSearch(s,o,2);
    return Promise.resolve(op).catch(function(){return[]}).then(function(a){return hasMatch(s,a)?[]:ytSearch(s,o,2)});
  };

  /* ---------- 4: jumlah putar JioSaavn diambil menyusul (tidak memperlambat hasil) ---------- */
  function ensurePlays(q){
    if(PLAYS[q]||window.x73Hold===q||!(lists.sr||[]).some(function(t){return t&&t.jid}))return;
    PLAYS[q]=1;
    fetch('/api/jiosaavn?action=plays&q='+encodeURIComponent(q)).then(function(r){return r.ok?r.json():{}}).then(function(m){
      var n=0;for(var k in m){if(+m[k]>0){PM[k]=+m[k];n++}}if(n)sched();
    }).catch(function(){});
  }

  function mergeSongs(q){
    var seen={},out=[],T=taste(),rel=ordNow()=='';
    var hasJio=(lists.sr||[]).some(function(t){return t&&t.jio})&&hasMatch(q,lists.sr);   /* JioSaavn jalur utama; hasil YouTube hanya cadangan bila JioSaavn kosong */
    [['sl',lists.sl],['sr',lists.sr],['sv',hasJio?[]:lists.sv]].forEach(function(p){
      (p[1]||[]).forEach(function(t,i){
        if(!t)return;var k=norm(t.title)+'|'+norm(t.artist);if(seen[k])return;seen[k]=1;
        var s=Math.max(score(q,t.title),score(q,(t.artist||'')+' '+t.title)*.97,score(q,t.title+' '+(t.artist||''))*.97,score(q,t.artist)*.6);
        var lib=p[0]=='sl'?8:0,pos=Math.max(0,30-i*.8),x=rel?exactTier(q,t):0,me=rel?myBoost(T,t):0,pop=rel?popOf(t):0;
        out.push({t:t,s:s,src:p[0],i:i,x:x,r:x?lib+pos*.5+me*1.5+pop*30:lib+pos+s*.7+me+pop*8});
      });
    });
    out.sort(function(a,b){return(b.x-a.x)||(b.r-a.r)});
    return out;
  }
  function artistsFor(q,all){
    var A=window.x16A||[],out=[],T=taste();
    A.forEach(function(a,i){if(a&&a.name&&!a.der){var s=score(q,a.name);if(s>=(all?25:40))out.push({a:a,i:i,s:s+(a.v?4:0)+(a.src?2:0)+artBoost(T,a.name)*.6})}});
    out.sort(function(x,y){return y.s-x.s});
    return out;
  }
  /* ---------- v4.73: artis harus benar-benar penyanyi, bukan channel yang namanya mirip lirik/judul ---------- */
  function cleanName(s){return norm(s).replace(/\b(official|vevo|topic|music|channel|resmi)\b/g,' ').replace(/\s+/g,' ').trim()}
  function firstSinger(s){return String(s||'').split(/\s*(?:,|&|;|\bfeat\.?\s|\bft\.?\s)\s*/i)[0].replace(/\s*-\s*topic$/i,'').trim()}
  var NOSINGER=/(lyric|lirik|karaoke|^(youtube|lagu saya|tidak diketahui|various artists|radio|link kustom)$)/i;
  function isSinger(name,S){
    var n=cleanName(name);
    return !!n&&!NOSINGER.test(name)&&S.slice(0,8).some(function(o){return cleanName(firstSinger(o.t.artist))===n});
  }
  function isRealArtist(q,a,S){
    var nq=norm(q),n=cleanName(a.name);if(!nq||!n)return false;
    var w=nq.split(' ').length;
    var match=n.indexOf(nq)===0||(nq.indexOf(n+' ')===0&&w-n.split(' ').length<=1)||(nq.length>=5&&lev(nq,n)<=1);
    if(!match)return false;
    return !a.src||isSinger(a.name,S)||(w<=3&&(!!a.v||(+a.subs||0)>=100000));
  }
  /* daftar artis = artis yang namanya memang cocok + penyanyi dari lagu teratas */
  function withSingers(A,S){
    var out=A.slice(),seen={},list=window.x16A||(window.x16A=[]);
    out.forEach(function(o){seen[cleanName(o.a.name)]=1});
    S.slice(0,6).forEach(function(o){
      var name=firstSinger(o.t.artist),k=cleanName(name);
      if(!k||seen[k]||NOSINGER.test(name)||out.length>=6)return;
      seen[k]=1;
      var i=-1;list.forEach(function(a,x){if(i<0&&a&&cleanName(a.name)===k&&(a.der||a.id))i=x});
      if(i<0){i=list.length;list.push({src:'',id:'',name:name,img:o.t.img||'',subs:0,v:0,der:1})}
      out.push({a:list[i],i:i,s:0});
    });
    return out;
  }
  /* penyanyi hasil turunan belum punya channel: cari dulu saat diketuk */
  var _ag=window.x16AG;
  window.x16AG=function(i){
    var a=(window.x16A||[])[i];
    if(!a||!a.der||typeof window.x16Ch!='function')return _ag&&_ag(i);
    fetch('/api/artist?q='+encodeURIComponent(a.name)).then(function(r){return r.ok?r.json():[]}).catch(function(){return[]}).then(function(l){
      var c=window.x16Pick(l,a.name);
      if(c)window.x16Ch(c);else artistPg(a.name);
    });
  };
  /* potongan lirik: urutan mesin pencari (yang paham lirik) didahulukan, hasil lain menyusul */
  function lyricFirst(G,S){
    var seen={},out=[];
    G.forEach(function(t,i){var k=norm(t.title)+'|'+norm(t.artist);if(!seen[k]){seen[k]=1;out.push({t:t,s:60,src:'x48lw',i:i})}});
    S.forEach(function(o){var k=norm(o.t.title)+'|'+norm(o.t.artist);if(!seen[k]){seen[k]=1;out.push(o)}});
    return out;
  }
  function playlistsFor(q){
    var out=[];
    try{pls.forEach(function(p,i){var s=score(q,p.n);if(s>=40)out.push({p:p,i:i,s:s})})}catch(e){}
    out.sort(function(a,b){return b.s-a.s});
    return out;
  }
  function pickTop(S,A,AB,PL){
    var C=[];
    A.slice(0,3).forEach(function(o,k){C.push({type:'ar',s:o.s-k*2,o:o})});
    S.slice(0,3).forEach(function(o,k){C.push({type:'sg',s:o.s+(o.src=='sl'?6:0)-k*2,o:o})});
    AB.slice(0,2).forEach(function(o,k){C.push({type:'al',s:o.s*.95-k*2,o:o})});
    PL.slice(0,1).forEach(function(o){C.push({type:'pl',s:o.s,o:o})});
    if(!C.length)return null;
    C.sort(function(a,b){return b.s-a.s});
    return C[0];
  }

  /* ---------- Pencarian lirik ---------- */
  function everyTrack(){
    var out=[],seen={};
    function add(t){if(t&&t.id!=null&&!seen[t.id]){seen[t.id]=1;out.push(t)}}
    try{(songs||[]).forEach(add)}catch(e){}
    try{(favs||[]).forEach(function(t){add(rs(t))})}catch(e){}
    try{(hist||[]).forEach(function(t){add(rs(t))})}catch(e){}
    try{(pls||[]).forEach(function(p){(p.tr||[]).forEach(function(t){add(rs(t))})})}catch(e){}
    return out;
  }
  function lyricHits(q){
    var nq=norm(q),out=[];
    if(nq.length<6)return out;
    try{
      everyTrack().forEach(function(t){
        var L=lyc&&lyc[t.id];if(typeof L!='string'||!L)return;
        var lines=L.split(/\r?\n/);
        for(var i=0;i<lines.length;i++){
          var ln=lines[i].replace(/\[[^\]]*\]/g,'').trim();
          if(ln&&norm(ln).indexOf(nq)>=0){out.push({t:t,line:ln});break}
        }
      });
    }catch(e){}
    return out.slice(0,5);
  }
  function lyricRow(o,i){
    return'<div class="rw" onclick="x48Ly('+i+')"><img loading="lazy" src="'+E(cov(o.t))+'" alt=""><div><b>'+E(o.t.title)+'</b><small>♪ '+E(o.line)+'</small></div></div>';
  }
  window.x48Ly=function(i){var o=(window.x48L||[])[i];if(!o)return;lists.x48y=[o.t];P('x48y',0)};
  function ensureLyw(q,S){
    var nq=norm(q);
    if(LYW[q]!==undefined||nq.split(' ').length<4||typeof ytSearch!='function')return;
    LYW[q]=null;
    var done=function(a){LYW[q]=Array.isArray(a)?a:[];sched()};
    ytSearch(q+' lirik','',2).then(done).catch(function(){done([])});
  }

  /* ---------- HTML ---------- */
  function secH(t,more){return'<div class="sec"><h3>'+t+'</h3>'+(more?'<a data-x48f="'+more+'">Lihat semua</a>':'')+'</div>'}
  function chipsH(){return'<div class="chips" id="x48f">'+CHIPS.map(function(c){return'<span class="chip '+(ST.f==c[0]?'a':'')+'" data-x48c="'+c[0]+'">'+c[1]+'</span>'}).join('')+'</div>'}
  var LYTAG='Dari lirik (perkiraan)';
  function songRow(o){
    var h=row(o.src,o.t,o.i);
    /* label sumber JioSaavn/YouTube hanya tampil untuk pemilik: jalankan localStorage.setItem('dbgsrc','1') di konsol browser, matikan dengan removeItem('dbgsrc') */
    var dbg=0;try{dbg=localStorage.getItem('dbgsrc')=='1'}catch(e){}
    var tg=o.src=='sl'?'Di Library':(dbg?(o.t&&o.t.jio?'JioSaavn':(o.src=='sv'?'YouTube':'')):'');
    if(o.src=='x48lw')tg=LYTAG;
    return tg?h.replace('</small>',' · '+tg+'</small>'):h;
  }
  function artistRow(o){
    var a=o.a;
    return'<div class="rw" data-x48r="ar|'+o.i+'" onclick="x16AG('+o.i+')"><img class="x48r" loading="lazy" src="'+av(a)+'" alt=""><div><b>'+E(a.name)+(a.v?' ✓':'')+'</b><small>Artis'+(a.subs?' · '+fmtN(a.subs)+(a.src=='au'?' pengikut':' subscriber'):'')+'</small></div></div>';
  }
  function albumRow(o,i){
    var al=o.al;
    return'<div class="rw" data-x48r="al|'+i+'" onclick="x48Al('+i+')"><img class="x48sq" loading="lazy" src="'+av(al)+'" alt=""><div><b>'+E(al.name)+'</b><small>Album'+(al.artist?' · '+E(al.artist):'')+(al.n?' · '+al.n+' lagu':'')+'</small></div></div>';
  }
  function plRow(o){
    var p=o.p,c=cov(p.img?{img:p.img}:((p.tr||[]).map(rs).filter(Boolean)[0]||{h:hh(p.n)}));
    return'<div class="rw" data-x48r="pl|'+o.i+'" onclick="openPl('+o.i+')"><img class="x48sq" loading="lazy" src="'+E(c)+'" alt=""><div><b>'+E(p.n)+'</b><small>Playlist · '+((p.tr||[]).length)+' lagu</small></div></div>';
  }
  function topH(c,AB){
    var o=c.o,img,r='',name,sub,on,btn='▶',rec='';
    if(c.type=='ar'){img=av(o.a);r=' r';name=o.a.name;sub='<i>Artis</i>'+(o.a.subs?' · '+fmtN(o.a.subs)+(o.a.src=='au'?' pengikut':' subscriber'):'');on='x16AG('+o.i+')';btn='›';rec='ar|'+o.i}
    else if(c.type=='sg'){img=E(cov(o.t));name=o.t.title;sub='<i>Lagu</i> · '+E(o.t.artist||'')+(o.src=='x48lw'?' · '+LYTAG:'');on='P(\''+o.src+'\','+o.i+')';rec='sg|'+o.src+'|'+o.i}
    else if(c.type=='al'){img=av(o.al);name=o.al.name;sub='<i>Album</i> · '+E(o.al.artist||'');on='x48Al('+Math.max(0,AB.indexOf(o))+')';btn='›';rec='al|'+Math.max(0,AB.indexOf(o))}
    else{img=E(cov(o.p.img?{img:o.p.img}:((o.p.tr||[]).map(rs).filter(Boolean)[0]||{h:hh(o.p.n)})));name=o.p.n;sub='<i>Playlist</i> · '+((o.p.tr||[]).length)+' lagu';on='openPl('+o.i+')';rec='pl|'+o.i}
    return'<div class="x48t" data-x48r="'+rec+'" onclick="'+on+'"><img class="'+(r?'r':'')+'" src="'+img+'" alt=""><b>'+E(name)+'</b><small>'+sub+'</small><span class="x48p'+(btn=='›'?' o':'')+'">'+btn+'</span></div>';
  }
  function fixH(q){
    var a=ST.auto;
    if(a&&a.to===q)return'<div class="x48fx">Menampilkan hasil untuk <b>'+E(q)+'</b><small>Cari <a data-x48k="orig" data-v="'+E(a.from)+'">“'+E(a.from)+'”</a> saja</small></div>';
    var fx=FX[q];
    if(fx&&!ST.nofix[q])return'<div class="x48fx">Maksud kamu <a data-x48k="fix" data-v="'+E(fx)+'"><b>'+E(fx)+'</b></a>?</div>';
    return'';
  }
  function relatedH(q){
    var nq=norm(q),a=(SG[q]||[]).filter(function(s){var n=norm(s);return n&&n!==nq}).slice(0,6);
    if(!a.length)return'';
    return secH('Pencarian terkait')+'<div class="chips x48rel">'+a.map(function(s){return'<span class="chip" data-x48q="'+E(s)+'">'+E(s)+'</span>'}).join('')+'</div>';
  }
  function sortH(){
    var cur='',el=Q('#v > .chips .chip.a[onclick^="setOrd"]');
    if(el){var m=/setOrd\('([^']*)'\)/.exec(el.getAttribute('onclick')||'');if(m)cur=m[1]}
    return'<div class="chips x48so">'+ORD.map(function(o){return'<span class="chip '+(cur==o[0]?'a':'')+'" data-x48o="'+o[0]+'">'+o[1]+'</span>'}).join('')+'</div>';
  }
  function ents(){var a=[];try{a=ls.get('x49re',[])||[]}catch(e){}return Array.isArray(a)?a:[]}
  function recAdd(e){
    var key=e.k+':'+(e.id||norm(e.name||(e.t&&e.t.title)||(e.al&&e.al.name)||'')),l=ents().filter(function(x){return(x.k+':'+(x.id||norm(x.name||(x.t&&x.t.title)||(x.al&&x.al.name)||'')))!=key});
    e.id=e.id||'';l.unshift(e);ls.set('x49re',l.slice(0,12));
  }
  function entHtml(e,i){
    var img,cls='x48sq',name,sub;
    if(e.k=='ar'){img=av(e);cls='x48r';name=e.name;sub='Artis'}
    else if(e.k=='al'){img=av(e.al||{});name=(e.al||{}).name;sub='Album · '+((e.al||{}).artist||'')}
    else if(e.k=='pl'){img=E(cov({h:hh(e.name)}));name=e.name;sub='Playlist'}
    else{var t=null;try{t=rs(e.t)||e.t}catch(x){t=e.t}t=t||{};img=E(cov(t));name=t.title||'';sub='Lagu · '+(t.artist||'')}
    return'<div class="rw x48rc" data-x48e="'+i+'"><img class="'+cls+'" loading="lazy" src="'+img+'" alt=""><div><b>'+E(name)+'</b><small>'+E(sub)+'</small></div><button class="ib x48d" data-x48x="'+i+'" aria-label="Hapus dari riwayat">'+ic('x',16)+'</button></div>';
  }
  function openEnt(e){
    if(!e)return;
    if(e.k=='ar'){if(e.id&&e.src=='yt'&&typeof window.x16Ch=='function')window.x16Ch({src:e.src,id:e.id,name:e.name,img:e.img||'',subs:e.subs||0,v:e.v||0});else artistPg(e.name)}
    else if(e.k=='al')openAl(e.al);
    else if(e.k=='pl'){var j=-1;try{pls.forEach(function(p,x){if(j<0&&p.n==e.name)j=x})}catch(x){}if(j>=0)openPl(j)}
    else{var t=null;try{t=rs(e.t)||e.t}catch(x){t=e.t}if(t){lists.x48y=[t];P('x48y',0)}}
  }
  function recentH(){
    var a=[],E2=ents().slice(0,6),h='';
    try{a=ls.get('sh',[])||[]}catch(e){}
    if(!a.length&&!E2.length)return'';
    h='<div class="sec"><h3>Pencarian terbaru</h3><a data-x48f="clr">Hapus semua</a></div>';
    h+=E2.map(entHtml).join('');
    h+=a.slice(0,8).map(function(s,i){
      return'<div class="rw x48rc" data-x48s="'+i+'"><span class="x48ci">'+CLOCK+'</span><div><b>'+E(s)+'</b></div><button class="ib x48d" data-x48d="'+i+'" aria-label="Hapus dari riwayat">'+ic('x',16)+'</button></div>';
    }).join('');
    return h;
  }
  function noneH(){
    var em=Q('#res .em'),msg=em&&em.textContent.trim();
    return'<div class="em">'+E(msg||'Tidak ada hasil. Coba kata kunci lain atau periksa ejaannya.')+'</div>';
  }

  function resultsHtml(q){
    var h=chipsH();
    if(!(ST.q===q&&ST.done)){
      /* hasil Library tampil seketika; hasil online menyusul di bawahnya */
      var L=ST.q===q?(lists.sl||[]):[],sk=typeof skel6=='function'?skel6(L.length?3:6):'<div class="em">Mencari…</div>';
      if(L.length&&(ST.f=='all'||ST.f=='sg'))h+=secH('Di Library')+L.slice(0,ST.f=='sg'?8:5).map(function(t,i){return songRow({src:'sl',t:t,i:i})}).join('');
      return h+sk;
    }
    ensureSg(q);needAl();ensureIt(q);ensurePlays(q);
    var S=mergeSongs(q),A=artistsFor(q,ST.f=='ar').filter(function(o){return isRealArtist(q,o.a,S)}),AB=albumsFor(q),PL=playlistsFor(q),f=ST.f,LY=lyricHits(q);
    window.x48A=AB.map(function(o){return o.al});window.x48L=LY;
    h+=fixH(q);
    if(f=='sg'){
      h+=sortH();
      h+=S.length?S.slice(0,60).map(songRow).join(''):noneH();
    }else if(f=='ar'){
      A=withSingers(A,S);
      h+=secH('Artis');
      if(A.length)h+=A.map(artistRow).join('');
      else{h+='<div class="em">'+(Date.now()-ST.doneT<5000?'Mencari artis…':'Tidak ada artis yang cocok.')+'</div>';if(Date.now()-ST.doneT<5000)setTimeout(sched,5200)}
    }else if(f=='al'){
      h+=secH('Album');
      if(AB.length)h+=AB.slice(0,40).map(albumRow).join('');
      else h+='<div class="em">'+((albumsLoading()||IT[q]===null)?'Memuat album…':'Tidak ada album yang cocok.')+'</div>';
    }else if(f=='pl'){
      h+=secH('Playlist');
      h+=PL.length?PL.map(plRow).join(''):'<div class="em">Tidak ada playlist yang cocok di Library.</div>';
    }else{
      var lyr=norm(q).split(' ').length>=4&&!A.length&&!S.some(function(o){return o.s>=70});
      if(lyr){
        ensureLyw(q,S);
        AB=AB.filter(function(o){return o.s>=70});window.x48A=AB.map(function(o){return o.al});
        if(LYW[q]&&LYW[q].length){lists.x48lw=LYW[q].slice(0,5);S=lyricFirst(lists.x48lw,S)}
      }
      var top=lyr&&S.length?{type:'sg',s:S[0].s,o:S[0]}:pickTop(S,A,AB,PL);
      A=withSingers(A,S);
      if(!top&&!S.length&&!A.length&&!AB.length&&!PL.length&&!LY.length)h+=noneH();
      else{
        var sh=S.length?'<div class="x48tl">'+secH('Lagu',S.length>4?'sg':'')+S.slice(0,4).map(songRow).join('')+'</div>':'';
        h+=top?'<div class="x48top"><div class="x48tc">'+secH('Hasil teratas')+topH(top,AB)+'</div>'+sh+'</div>':sh;
        if(LY.length)h+=secH('Cocok di lirik')+LY.slice(0,3).map(lyricRow).join('');
        if(A.length)h+=secH('Artis',A.length>3?'ar':'')+A.slice(0,3).map(artistRow).join('');
        if(AB.length)h+=secH('Album',AB.length>3?'al':'')+AB.slice(0,3).map(albumRow).join('');
        if(PL.length)h+=secH('Playlist',PL.length>3?'pl':'')+PL.slice(0,3).map(plRow).join('');
        h+=relatedH(q);
      }
    }
    autoFix(q,S,A);
    return h;
  }
  function autoFix(q,S,A){
    if(ST.nofix[q]||ST.tried[q]||ST.auto)return;
    var fx=FX[q];if(!fx||S.length)return;
    if(A.some(function(o){return o.s>=70}))return;
    ST.tried[q]=1;ST.auto={from:q,to:fx};
    setTimeout(function(){qs(fx)},0);
  }

  /* ---------- Gambar ke halaman ---------- */
  function syncX(){
    var s=Q('#v .srch'),i=Q('#qi');if(!s||!i)return;
    var b=Q('.x48x',s);
    if(!b){b=document.createElement('button');b.type='button';b.className='ib x48x';b.setAttribute('aria-label','Hapus teks');b.innerHTML=ic('x',16);s.insertBefore(b,i.nextSibling)}
    var on=i.value?'':'none';if(b.style.display!==on)b.style.display=on;
  }
  function decorate(){
    QA('#x16cat .x16c:not([data-x48e])').forEach(function(c){
      c.setAttribute('data-x48e','1');
      var n=(c.textContent||'').trim(),i=document.createElement('i');
      i.className='x48e';i.textContent=EMO[n]||'🎵';i.setAttribute('aria-hidden','true');c.appendChild(i);
    });
  }
  function render(){
    var v=Q('#v'),host=Q('#x48');
    if(!v)return;
    if(!host){v.classList.remove('x48','x48q');return}
    var on=typeof smode=='string'&&smode=='a';
    var q=on&&typeof lq=='string'?lq.trim():'';
    v.classList.toggle('x48',on);v.classList.toggle('x48q',!!q);
    if(!on){if(host.__h){host.innerHTML='';host.__h=''}return}
    syncX();decorate();
    if(q&&ST.done&&ST.sig&&CACHE[ST.sig])CACHE[ST.sig].A=window.x16A;
    var html=q?resultsHtml(q):recentH();
    if(html!==host.__h){host.__h=html;host.innerHTML=html}
  }

  /* ---------- Pembungkus: doSearch dan halaman Cari ---------- */
  var _ds=window.doSearch,pend=null,pendSig='',lastSig='',lastT=0,CKEYS=[];
  function ordNow(){var el=Q('#v > .chips .chip.a[onclick^="setOrd"]'),m=el&&/setOrd\('([^']*)'\)/.exec(el.getAttribute('onclick')||'');return m?m[1]:''}
  function srcNow(){try{return String(cfg.src||'')}catch(e){return''}}
  function localMatches(q){
    var nq=norm(q),out=[];
    if(!nq)return out;
    try{
      var all=typeof mineAll=='function'?mineAll():everyTrack().filter(function(t){return!t.yt});
      all.forEach(function(t){if(out.length<8&&norm((t.title||'')+' '+(t.artist||'')).indexOf(nq)>=0)out.push(t)});
    }catch(e){}
    return out;
  }
  function pushHist(q){try{var h=ls.get('sh',[])||[];h=[q].concat(h.filter(function(x){return String(x).toLowerCase()!=q.toLowerCase()})).slice(0,10);ls.set('sh',h)}catch(e){}}
  if(typeof _ds=='function')window.doSearch=function(s){
    var q=String(s==null?'':s).trim(),sig;
    if(!typed)release();
    if(!q){
      clearTimeout(ft);pend=null;pendSig='';lastSig='';ST.sig='';
      ST.q='';ST.done=false;ST.auto=null;lists.sl=[];lists.sr=[];lists.sv=[];
      var r0=_ds(s);sched();return r0;
    }
    sig=q+'|'+(typeof smode=='string'?smode:'')+'|'+ordNow()+'|'+srcNow();
    if(pend&&pendSig===sig)return pend;
    if(lastSig===sig&&ST.done&&Date.now()-lastT<2500)return Promise.resolve();
    if(!(ST.auto&&ST.auto.to===q))ST.auto=null;
    /* cache sesi: kata kunci yang sama (urutan/sumber sama) dalam 8 menit dipakai ulang tanpa memanggil API */
    var c=CACHE[sig];
    if(c&&Date.now()-c.t<480000&&typeof smode=='string'&&smode=='a'){
      lq=q;ST.q=q;ST.sig=sig;ST.done=true;ST.doneT=Date.now();lastSig=sig;lastT=Date.now();
      lists.sl=c.sl;lists.sr=c.sr;lists.sv=c.sv;window.x16A=c.A;pushHist(q);sched();
      return Promise.resolve();
    }
    ST.q=q;ST.sig=sig;ST.done=false;lists.sl=localMatches(q);lists.sr=[];lists.sv=[];
    pendSig=sig;
    var p=Promise.resolve(_ds(s)).catch(function(){}).then(function(){
      if(pendSig===sig)pend=null;
      if(ST.q===q){
        ST.done=true;ST.doneT=Date.now();lastSig=sig;lastT=Date.now();
        if((lists.sl.length+lists.sr.length+lists.sv.length)&&typeof smode=='string'&&smode=='a'){
          if(!CACHE[sig]){CKEYS.push(sig);if(CKEYS.length>30)delete CACHE[CKEYS.shift()]}
          CACHE[sig]={t:Date.now(),sl:lists.sl,sr:lists.sr,sv:lists.sv,A:window.x16A};
        }
      }
      sched();
    });
    pend=p;sched();return p;
  };
  if(typeof V!='undefined'&&V&&typeof V.explore=='function'){
    var _ex=V.explore;
    V.explore=function(){
      var h=_ex.call(V);
      h=h.replace('Cari musik, artis, atau album…','Apa yang ingin kamu dengarkan?');
      h=h.indexOf('<div id="sh">')>=0?h.replace('<div id="sh">','<div id="x48"></div><div id="sh">'):h.replace('<div id="res">','<div id="x48"></div><div id="res">');
      setTimeout(sched,0);
      return h;
    };
  }
  window.x48Al=function(i){openAl((window.x48A||[])[i])};

  /* ---------- Interaksi ---------- */
  /* tekan Enter = cari sekarang (ditangani extra.js); batalkan pencarian tertunda supaya tidak dobel */
  document.addEventListener('keydown',function(e){var t=e.target;if(t&&t.id=='qi'&&e.key=='Enter'){clearTimeout(ft);release()}},true);
  document.addEventListener('input',function(e){
    var t=e.target;if(!t||t.id!='qi')return;
    syncX();
    var q=t.value.trim();clearTimeout(ft);
    if(typeof smode!='string'||smode!='a')return;
    /* pencarian lama (jeda 1,1 detik di onS) dibatalkan: digantikan pencarian langsung di bawah, supaya tidak menimpa hasil koreksi */
    setTimeout(function(){try{clearTimeout(dt)}catch(e){}},0);
    if(!q){if(typeof lq=='string'&&lq.trim())window.doSearch('');return}
    if(q.length<2)return;
    ft=setTimeout(function(){
      var i=Q('#qi');if(!i||i.value.trim()!==q)return;
      try{if(window.x24H)window.x24H()}catch(e){}
      window.x73Hold=q;typed=1;
      try{window.doSearch(q)}finally{typed=0}
    },600);
  },true);

  /* ketukan pada hasil dicatat ke riwayat (artis/lagu/album/playlist) tanpa menghentikan aksi aslinya */
  function recFrom(el){
    try{
      var d=el.getAttribute('data-x48r'),m,a;
      if(d){
        m=d.split('|');
        if(m[0]=='ar'){a=(window.x16A||[])[+m[1]];if(a)recAdd({k:'ar',id:(a.src||'')+(a.id||''),name:a.name,img:a.img||'',src:a.src||'',aid:a.id||'',subs:a.subs||0,v:a.v||0})}
        else if(m[0]=='al'){a=(window.x48A||[])[+m[1]];if(a)recAdd({k:'al',id:a.id,al:a})}
        else if(m[0]=='pl'){a=pls[+m[1]];if(a)recAdd({k:'pl',id:'',name:a.n})}
        else if(m[0]=='sg'){a=(lists[m[1]]||[])[+m[2]];if(a)recAdd({k:'sg',id:String(a.id),t:a.loc?{id:a.id,loc:1}:a})}
        return;
      }
      m=/^P\('([^']+)',(\d+)\)/.exec(el.getAttribute('onclick')||'');
      if(m){a=(lists[m[1]]||[])[+m[2]];if(a)recAdd({k:'sg',id:String(a.id),t:a.loc?{id:a.id,loc:1}:a})}
    }catch(x){}
  }
  document.addEventListener('click',function(e){
    var rc=e.target&&e.target.closest?e.target.closest('#x48 [data-x48r],#x48 .rw[onclick^="P("]'):null;
    if(rc&&!(e.target.closest&&e.target.closest('.x49m')))recFrom(rc);
  },true);

  document.addEventListener('click',function(e){
    var t=e.target&&e.target.closest?e.target.closest('.x48x,[data-x48c],[data-x48f],[data-x48s],[data-x48d],[data-x48e],[data-x48x],[data-x48k],[data-x48o],[data-x48q]'):null;
    if(!t)return;
    var v=Q('#v'),a;
    if(t.classList.contains('x48x')){
      e.preventDefault();var i=Q('#qi');if(i){i.value='';i.focus()}
      try{if(window.x24H)window.x24H()}catch(x){}
      window.doSearch('');syncX();return;
    }
    if(t.hasAttribute('data-x48c')){
      a=t.getAttribute('data-x48c');
      if(a=='ar'||a=='al')release();
      ST.f=a;render();if(v)v.scrollTop=0;return;
    }
    if(t.hasAttribute('data-x48f')){
      a=t.getAttribute('data-x48f');
      if(a=='clr'){ls.set('sh',[]);ls.set('x49re',[]);render();return}
      if(a=='ar'||a=='al')release();
      ST.f=a;render();if(v)v.scrollTop=0;return;
    }
    if(t.hasAttribute('data-x48x')){
      e.stopPropagation();e.preventDefault();
      var le=ents();le.splice(+t.getAttribute('data-x48x'),1);ls.set('x49re',le);render();return;
    }
    if(t.hasAttribute('data-x48e')){openEnt(ents()[+t.getAttribute('data-x48e')]);return}
    if(t.hasAttribute('data-x48d')){
      e.stopPropagation();e.preventDefault();
      var l=ls.get('sh',[])||[];l.splice(+t.getAttribute('data-x48d'),1);ls.set('sh',l);render();return;
    }
    if(t.hasAttribute('data-x48s')){
      a=(ls.get('sh',[])||[])[+t.getAttribute('data-x48s')];if(a)qs(a);return;
    }
    if(t.hasAttribute('data-x48k')){
      a=t.getAttribute('data-v')||'';
      if(t.getAttribute('data-x48k')=='orig'){ST.nofix[a]=1;ST.auto=null}
      if(a)qs(a);return;
    }
    if(t.hasAttribute('data-x48o')){if(typeof window.setOrd=='function')window.setOrd(t.getAttribute('data-x48o'));return}
    if(t.hasAttribute('data-x48q')){a=t.getAttribute('data-x48q');if(a)qs(a)}
  },true);

  var root=Q('#v');
  if(root&&window.MutationObserver)new MutationObserver(sched).observe(root,{childList:true,subtree:true});
  sched();
})();
}catch(e){console.error('[loopify] extra48.js',e)}

/* ==== extra49.js ==== */
try{
/* Loopify v4.40 - Menu ⋯ di tiap baris lagu dan halaman genre.
   1) Tombol "+" di baris lagu diganti ⋯ yang membuka lembar opsi: Putar, Tambah ke antrean, Suka, Tambah ke playlist, Buka artis, Bagikan.
      (Tombol "+" lama hanya menambah ke antrean; kini aksi itu ada di dalam menu.) Berlaku di semua daftar lagu: hasil cari, artis, album, playlist.
   2) Ketuk kartu genre/suasana di halaman Cari membuka halaman sendiri (Putar, Acak, Terpopuler, Terbaru, playlist Library yang cocok),
      bukan sekadar mengisi kolom cari.
   Dimuat setelah extra48.js. Memakai fungsi lama: P, qAdd, isF, svt, uiPick, artistPg, ytSearch, rows, sub, shd. */
(function(){
  'use strict';
  var Q=function(s,r){return(r||document).querySelector(s)};
  var QA=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  var E=function(s){return esc(s)};
  var DOTS='<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="19" cy="12" r="1.9"/></svg>';
  var GENERIC=/^(Lagu Saya|Link kustom|Tidak diketahui|Radio|YouTube)$/i;
  var tm=0;

  /* ---------- 1. Ganti "+" menjadi ⋯ ---------- */
  function decorate(){
    QA('button.ib[onclick*="qAdd("]:not([data-x49])').forEach(function(b){
      var m=/qAdd\('([^']+)',(\d+)\)/.exec(b.getAttribute('onclick')||'');
      if(!m)return;
      b.setAttribute('data-x49','1');b.setAttribute('data-x49k',m[1]);b.setAttribute('data-x49i',m[2]);
      b.setAttribute('aria-label','Opsi lagu');b.classList.add('x49m');b.removeAttribute('onclick');b.innerHTML=DOTS;
    });
  }
  function sched(){clearTimeout(tm);tm=setTimeout(decorate,50)}

  /* ---------- Lembar opsi ---------- */
  function closeSheet(){var s=Q('#x49sh');if(s){s.classList.remove('on');setTimeout(function(){if(s.parentNode)s.parentNode.removeChild(s)},220)}}
  function openSheet(k,i){
    var t=lists[k]&&lists[k][i];if(!t)return;
    closeSheet();
    var fav=false;try{fav=isF(t)}catch(e){}
    var hasArtist=t.artist&&!GENERIC.test(t.artist);
    var A=[['play','▶','Putar sekarang'],['queue','＋','Tambah ke antrean'],['fav',fav?'♥':'♡',fav?'Hapus dari Favorit':'Suka'],['pl','☰','Tambah ke playlist']];
    if(hasArtist)A.push(['artist','♪','Buka artis']);
    if(t.vid&&navigator.share)A.push(['share','↗','Bagikan']);
    var d=document.createElement('div');d.id='x49sh';d.className='x49sh';
    d.innerHTML='<div class="x49bk" data-x49c="1"></div><div class="x49pn" role="dialog" aria-label="Opsi lagu"><div class="x49hd"><img src="'+E(cov(t))+'" alt=""><div><b>'+E(t.title)+'</b><small>'+E(t.artist||'')+'</small></div></div>'+
      A.map(function(a){return'<button type="button" class="x49a" data-x49a="'+a[0]+'"><span>'+a[1]+'</span><b>'+a[2]+'</b></button>'}).join('')+'</div>';
    d.setAttribute('data-k',k);d.setAttribute('data-i',i);
    document.body.appendChild(d);
    requestAnimationFrame(function(){d.classList.add('on')});
  }
  function done(btn,txt){if(btn){btn.querySelector('b').textContent=txt;btn.classList.add('ok')}setTimeout(closeSheet,650)}
  function act(a,btn){
    var sh=Q('#x49sh');if(!sh)return;
    var k=sh.getAttribute('data-k'),i=+sh.getAttribute('data-i'),t=lists[k]&&lists[k][i];if(!t)return;
    if(a=='play'){closeSheet();P(k,i)}
    else if(a=='queue'){
      if(t.yt){done(btn,'Video tidak bisa masuk antrean musik');return}
      qAdd(k,i);done(btn,'✓ Masuk antrean');
    }
    else if(a=='fav'){
      try{favs=isF(t)?favs.filter(function(x){return x.id!=t.id}):favs.concat([svt(t)]);ls.set('favs',favs);done(btn,isF(t)?'✓ Masuk Favorit':'✓ Dihapus dari Favorit')}catch(e){closeSheet()}
    }
    else if(a=='pl'){
      if(!pls.length){done(btn,'Buat playlist dulu di Library');return}
      closeSheet();
      uiPick('Tambah ke playlist',pls.map(function(p){return p.n})).then(function(x){if(x!=null&&pls[x]){pls[x].tr.push(svt(t));ls.set('pls',pls)}});
    }
    else if(a=='artist'){closeSheet();artistPg(t.artist)}
    else if(a=='share'){closeSheet();try{navigator.share({title:t.title,text:t.artist||'',url:'https://youtu.be/'+t.vid}).catch(function(){})}catch(e){}}
  }
  document.addEventListener('click',function(e){
    var tg=e.target;if(!tg||!tg.closest)return;
    var m=tg.closest('.x49m');
    if(m){e.preventDefault();e.stopPropagation();openSheet(m.getAttribute('data-x49k'),+m.getAttribute('data-x49i'));return}
    var a=tg.closest('[data-x49a]');
    if(a){e.preventDefault();e.stopPropagation();act(a.getAttribute('data-x49a'),a);return}
    if(tg.closest('[data-x49c]')){e.preventDefault();e.stopPropagation();closeSheet()}
  },true);
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeSheet()});

  /* ---------- 2. Halaman genre ---------- */
  var GQ={'Pop':'lagu pop indonesia terpopuler','Rock':'lagu rock indonesia terbaik','Indie':'lagu indie indonesia','EDM':'edm hits terbaru','Jazz':'jazz indonesia santai','Hip-Hop':'hip hop indonesia terbaru','Dangdut':'lagu dangdut terpopuler','Santai':'lagu santai chill','Galau':'lagu galau indonesia','Semangat':'lagu semangat pagi','Gym':'lagu workout gym semangat','Tidur':'lagu pengantar tidur tenang','Akustik':'lagu akustik indonesia','Lo-Fi':'lofi chill beats','K-Pop':'kpop hits terbaru','Anime':'anime opening songs'};
  var GC={},GN='';
  function uniqIds(a,seen){return a.filter(function(t){if(seen[t.id])return false;seen[t.id]=1;return true})}
  function body(name,pop,nw,err){
    var el=Q('#x49gb');if(!el||GN!==name)return;
    if(pop===null){el.innerHTML='<div class="em">Memuat…</div>';return}
    var seen={},p=uniqIds(pop,seen).slice(0,20),n=uniqIds(nw,seen).slice(0,12),h='';
    lists.x49g1=p;lists.x49g2=n;
    if(!p.length&&!n.length){el.innerHTML='<div class="em">'+E(err||'Belum ada lagu untuk genre ini. Coba lagi nanti.')+'</div>';return}
    h+='<div class="x16pb"><button class="btn" onclick="P(\'x49g1\',0)">▶ Putar</button><button class="btn g" onclick="lists.x49g1=lists.x49g1.slice().sort(function(){return Math.random()-.5});P(\'x49g1\',0)">⤮ Acak</button></div>';
    var my=[];try{pls.forEach(function(pl,i){if(String(pl.n).toLowerCase().indexOf(name.toLowerCase())>=0)my.push([pl,i])})}catch(e){}
    if(my.length)h+='<div class="sec"><h3>Playlist di Library</h3></div>'+my.map(function(x){return'<div class="rw" onclick="openPl('+x[1]+')"><img src="'+E(cov({h:hh(x[0].n)}))+'" alt="" style="border-radius:8px"><div><b>'+E(x[0].n)+'</b><small>Playlist · '+((x[0].tr||[]).length)+' lagu</small></div></div>'}).join('');
    if(p.length)h+='<div class="sec"><h3>Terpopuler</h3></div>'+rows('x49g1',p);
    if(n.length)h+='<div class="sec"><h3>Terbaru</h3></div>'+rows('x49g2',n);
    el.innerHTML=h;
  }
  function genre(name,bg,emo){
    GN=name;
    sub(shd(E(name))+'<div class="x49gh" style="background:'+E(bg||'var(--c)')+'"><b>'+E(name)+'</b><small>Pilihan lagu</small><i aria-hidden="true">'+E(emo||'🎵')+'</i></div><div id="x49gb"><div class="em">Memuat…</div></div>');
    var c=GC[name];
    if(c&&Date.now()-c.t<900000){body(name,c.p,c.n);return}
    var q=GQ[name]||('lagu '+name.toLowerCase()+' terpopuler');
    Promise.allSettled([ytSearch(q,'viewCount',2),ytSearch(q,'date',2)]).then(function(r){
      var p=r[0].status=='fulfilled'?r[0].value:[],n=r[1].status=='fulfilled'?r[1].value:[],err='';
      if(!p.length&&!n.length&&r[0].status=='rejected'&&typeof ytMsg=='function')err=ytMsg(r[0].reason);
      if(p.length||n.length)GC[name]={t:Date.now(),p:p,n:n};
      body(name,p,n,err);
    });
  }
  document.addEventListener('click',function(e){
    var c=e.target&&e.target.closest?e.target.closest('#x16cat .x16c'):null;
    if(!c)return;
    var b=Q('b',c),name=b?(b.textContent||'').trim():'';if(!name)return;
    e.preventDefault();e.stopPropagation();
    var em=Q('.x48e',c);
    genre(name,c.style.background||c.style.backgroundImage,em?em.textContent:'');
  },true);

  var root=Q('#v'),sp=Q('#sp');
  if(window.MutationObserver){var mo=new MutationObserver(sched);if(root)mo.observe(root,{childList:true,subtree:true});if(sp)mo.observe(sp,{childList:true,subtree:true})}
  sched();
})();
}catch(e){console.error('[loopify] extra49.js',e)}

/* ==== extra50.js ==== */
try{
/* Loopify v4.40 - Lirik otomatis.
   1) Pencarian lirik berlapis: kalau lrclib/JioSaavn tidak menemukan, dicoba lagi dengan variasi judul/artis (tanpa "feat.", judul saja,
      artis-judul terbalik) dan hasilnya dipilih lewat kemiripan judul + durasi, supaya tidak salah lagu.
   2) Waktu perkiraan: lirik tanpa penanda waktu otomatis diberi waktu perkiraan (dibagi menurut panjang baris dan durasi lagu), jadi lirik
      ikut berjalan di pemutar dan di layar kunci. Ditandai "Waktu lirik diperkiraan otomatis".
   3) Lirik dari audio (AI): khusus lagu dari perangkat, memakai Whisper di Groq dengan API key milikmu (gratis, disimpan hanya di perangkat).
      Lagu YouTube tidak bisa dibaca otomatis: audionya tidak dapat diambil dari browser.
   Lirik di layar kunci sudah ada sejak v3.7 (extra8.js, Profil > Pengaturan > "Lirik di notifikasi"): baris yang sedang dinyanyikan tampil
   di kolom artis notifikasi pemutar. Semua lirik di atas otomatis ikut tampil di sana. */
(function(){
  'use strict';
  var E=function(s){return esc(s)};
  var EST={},AUTO={},tried={},cdone={},busy={};
  try{EST=ls.get('ly50e',{})||{};AUTO=ls.get('ly50a',{})||{}}catch(e){}
  function on(){return cfg.ly50!==false}

  /* ---------- teks ---------- */
  function nrm(s){return String(s==null?'':s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim()}
  function toks(s){return nrm(s).split(' ').filter(Boolean)}
  function sim(a,b){
    var x=toks(a),y=toks(b);if(!x.length||!y.length)return 0;
    var m={},n=0,u={};
    y.forEach(function(w){m[w]=1;u[w]=1});
    x.forEach(function(w){if(m[w])n++;u[w]=1});
    return n/Object.keys(u).length;
  }
  function cleanT(s){return String(s||'').replace(/\(.*?\)|\[.*?\]/g,' ').replace(/\b(official|lyric|lyrics|lirik|video|music|audio|mv|hd|hq|klip|clip|visuali[sz]er)\b/ig,' ').replace(/\s+/g,' ').trim()}
  function guess(t){
    var z=cleanT(t.title).replace(/\s+(feat\.?|ft\.?|featuring)\s+.*$/i,'').trim();
    var m=z.split(/\s[-\u2013\u2014|]\s/);
    if(t.yt&&m.length>1)return{a:m[0].trim(),t:m.slice(1).join(' ').trim()};
    var ar=/^(Lagu Saya|Link kustom|Tidak diketahui|Radio|YouTube)$/i.test(t.artist||'')?'':cleanT(t.artist).replace(/\s*-\s*Topic$/i,'').replace(/\s+(feat\.?|ft\.?)\s+.*$/i,'');
    return{a:ar,t:z};
  }
  function dur(){
    try{var d=act&&act.duration;if(isFinite(d)&&d>0)return d}catch(e){}
    try{if(yp&&yp.getDuration){var y=yp.getDuration();if(y>0)return y}}catch(e){}
    return 0;
  }
  function mmss(t){var cs=Math.max(0,Math.round(t*100)),m=Math.floor(cs/6000),s=(cs%6000)/100;return(m<10?'0':'')+m+':'+(s<10?'0':'')+s.toFixed(2)}

  /* ---------- 1. Pencarian lirik berlapis ---------- */
  function pick(list,g,d){
    var best=null,bs=0;
    (Array.isArray(list)?list:[list]).forEach(function(x){
      if(!x||!(x.syncedLyrics||x.plainLyrics))return;
      var ts=sim(g.t,x.trackName||x.name||'');if(ts<.6)return;
      var s=ts*2+(g.a?sim(g.a,x.artistName||''):.5);
      if(d&&x.duration){var df=Math.abs(x.duration-d);if(df>12)return;s+=df<=3?1:df<=8?.4:0}
      if(x.syncedLyrics)s+=.3;
      if(s>bs){bs=s;best=x}
    });
    return bs>=1.6?best:null;
  }
  function lr(params){
    return fetch('https://lrclib.net/api/search?'+new URLSearchParams(params)).then(function(r){return r.ok?r.json():null}).catch(function(){return null});
  }
  async function cascade(t){
    var g=guess(t),d=dur(),tries=[],sw={a:g.t,t:g.a};
    if(!g.t)return null;
    if(g.a)tries.push([{track_name:g.t,artist_name:g.a},g]);
    tries.push([{q:((g.a?g.a+' ':'')+g.t).trim()},g]);
    tries.push([{track_name:g.t},g]);
    if(g.a)tries.push([{track_name:g.a,artist_name:g.t},sw]);   /* "Judul - Artis" yang tertukar */
    var short=g.t.replace(/\s+(x|&|and|dan|vs\.?)\s+.*$/i,'').trim();
    if(short&&short!==g.t)tries.push([{track_name:short},g]);
    for(var i=0;i<tries.length;i++){
      var b=pick(await lr(tries[i][0]),tries[i][1],d);
      if(b)return b.syncedLyrics||b.plainLyrics;
    }
    return null;
  }
  window.x50Reset=function(id){delete cdone[id];delete tried[id];delete EST[id];delete AUTO[id];ls.set('ly50e',EST);ls.set('ly50a',AUTO)};
  if(typeof fetchLy=='function'){
    var _fl=fetchLy;
    fetchLy=async function(t){
      await _fl(t);
      try{
        if(!on()||!t||t.radio||lyS[t.id]!=='none'||cdone[t.id])return;
        cdone[t.id]=1;
        var txt=await cascade(t);
        if(txt){
          lyc[t.id]=txt;ls.set('ly',lyc);lyS[t.id]='ok';delete ly2[t.id];
          if(cur&&cur.id==t.id&&(pm||krOn()))rp();
        }
      }catch(e){}
    };
  }

  /* ---------- 2. Waktu perkiraan untuk lirik biasa ---------- */
  function estLrc(txt,d){
    var out=[],gap=0;
    String(txt).split(/\r?\n/).forEach(function(l){
      var s=l.trim();
      if(!s){gap=1;return}
      if(/^[\[(][^\])]{1,40}[\])]$/.test(s)&&!/\d+:\d+/.test(s)){gap=1;return}
      out.push({s:s,w:Math.max(10,s.length)+(gap&&out.length?14:0)});gap=0;
    });
    if(out.length<3)return'';
    var intro=Math.min(18,d*.07),outro=Math.min(14,d*.05),use=Math.max(10,d-intro-outro),tot=0,t=intro,lrc=[];
    out.forEach(function(o){tot+=o.w});
    out.forEach(function(o){lrc.push('['+mmss(t)+']'+o.s);t+=use*o.w/tot});
    return lrc.join('\n');
  }
  function estTick(){
    try{
      if(!on()||!cur||cur.radio)return;
      var L=lyc[cur.id];
      if(typeof L!=='string'||!L||isLrc(L)||tried[cur.id])return;
      var d=dur();if(!(d>30))return;
      tried[cur.id]=1;
      var lrc=estLrc(L,d);if(!lrc)return;
      lyc[cur.id]=lrc;EST[cur.id]=1;ls.set('ly',lyc);ls.set('ly50e',EST);delete ly2[cur.id];lyI=-1;
      if(pm||krOn())rp();
    }catch(e){}
  }
  window.ly50Tick=estTick;
  setInterval(estTick,2000);

  /* ---------- 3. Lirik dari audio (Whisper di Groq, lagu dari perangkat) ---------- */
  function info(msg,title){
    return typeof uiConfirm=='function'?uiConfirm(msg,{title:title||'Lirik otomatis',ok:'Mengerti',cancel:'Tutup'}):Promise.resolve();
  }
  window.lyAuto=async function(){
    var t=cur;
    if(!t||busy[t.id])return;
    if(!t.loc||!t.blob){await info('Lirik dari audio hanya untuk lagu yang kamu unggah dari perangkat. Audio lagu dari video tidak bisa diambil oleh browser.');return}
    if(t.blob.size>24*1048576){await info('File lagu lebih dari 24 MB, melebihi batas layanan transkripsi.');return}
    var key=String(cfg.groqKey||'').trim();
    if(!key){
      key=typeof uiPrompt=='function'?await uiPrompt('Tempel API key Groq (gratis di console.groq.com). Kunci hanya disimpan di perangkat ini dan dipakai langsung dari browsermu.','',{title:'Lirik otomatis',ok:'Simpan',placeholder:'gsk_…'}):'';
      key=String(key||'').trim();
      if(!key)return;
      cfg.groqKey=key;ls.set('cfg',cfg);
    }
    busy[t.id]=1;lyS[t.id]='load';AUTO.busy=t.id;
    try{if(pm||krOn())rp()}catch(e){}
    try{
      var fd=new FormData();
      fd.append('file',t.blob,String(t.title||'lagu').replace(/[^\w.-]+/g,'_')+'.mp3');
      fd.append('model','whisper-large-v3-turbo');fd.append('response_format','verbose_json');fd.append('temperature','0');
      var r=await fetch('https://api.groq.com/openai/v1/audio/transcriptions',{method:'POST',headers:{Authorization:'Bearer '+key},body:fd});
      if(r.status===401){cfg.groqKey='';ls.set('cfg',cfg);lyS[t.id]='none';await info('API key ditolak. Periksa kuncinya lalu coba lagi.');return}
      if(r.status===429){lyS[t.id]='none';await info('Batas pemakaian Groq tercapai. Coba lagi nanti.');return}
      if(!r.ok)throw new Error('HTTP '+r.status);
      var j=await r.json(),segs=Array.isArray(j.segments)?j.segments:[];
      var lrc=segs.map(function(s){return{t:+s.start||0,s:String(s.text||'').trim()}}).filter(function(x){return x.s.length>2}).map(function(x){return'['+mmss(x.t)+']'+x.s}).join('\n');
      if(!lrc&&j.text)lrc=String(j.text).trim();
      if(!lrc){lyS[t.id]='none';await info('Tidak ada suara yang terbaca dari lagu ini.');return}
      lyc[t.id]=lrc;AUTO[t.id]=1;ls.set('ly',lyc);ls.set('ly50a',AUTO);lyS[t.id]='ok';delete ly2[t.id];tried[t.id]=isLrc(lrc)?1:0;
    }catch(e){
      lyS[t.id]='none';await info('Gagal membuat lirik. Periksa koneksi internet lalu coba lagi.');
    }finally{
      busy[t.id]=0;delete AUTO.busy;
      try{if(cur&&cur.id==t.id&&(pm||krOn()))rp()}catch(e){}
    }
  };
  if(typeof addLy=='function'){
    var _al=addLy;
    addLy=async function(){
      if(cur&&cur.loc&&cur.blob&&typeof uiPick=='function'){
        var k=await uiPick('Lirik',['Tempel lirik sendiri','Buat otomatis dari audio (AI)']);
        if(k===1){window.lyAuto();return}
        if(k!==0)return;
      }
      _al();
    };
  }

  /* ---------- Catatan & tombol di panel lirik ---------- */
  if(typeof lyHtml=='function'){
    var _lh=lyHtml;
    lyHtml=function(t,L){
      var h=_lh(t,L),note='';
      try{
        if(t&&AUTO[t.id])note='Dibuat otomatis dari audio (AI). Mungkin ada kata yang salah dengar.';
        else if(t&&EST[t.id])note='Waktu lirik diperkirakan otomatis.';
        if(note)h='<div class="ly50n">'+note+'</div>'+h;
        else if(t&&t.loc&&t.blob&&/Lirik belum tersedia/.test(h))h+='<div class="ly50a"><button class="btn g" onclick="lyAuto()">✨ Buat lirik otomatis dari audio</button><small>Memakai AI (Groq Whisper) dengan API key milikmu.</small></div>';
        else if(t&&busy[t.id])h='<div class="ly50n">Membaca audio dan menulis lirik… ini bisa makan waktu satu menit.</div>'+h;
      }catch(e){}
      return h;
    };
  }
})();
}catch(e){console.error('[loopify] extra50.js',e)}

/* ==== extra51.js ==== */
try{
/* Loopify v4.41 - Album penuh dipecah jadi lagu per track (seperti Spotify).
   Server (api/yt-music.js) membaca daftar waktu di deskripsi video panjang dan mengirim `tracks: [[mulai, selesai, judul], ...]`.
   Di sini tiap track menjadi lagu sendiri di hasil pencarian. Videonya tetap satu: pemutar hanya loncat ke detik mulai track,
   dan pindah ke track berikutnya saat detik selesai tercapai. Durasi, posisi, lirik, dan layar kunci memakai waktu track (bukan waktu video).
   Album tanpa daftar waktu tetap tampil sebagai satu video, seperti sebelumnya. */
(function(){
  'use strict';
  var MAXALB=2; /* album yang dipecah per pencarian (supaya daftar tidak membanjir) */

  /* ---------- 1. Pencarian: pecah album jadi track ---------- */
  function expand(arr){
    var out=[],n=0;
    arr.forEach(function(x){
      var tr=x&&Array.isArray(x.tracks)?x.tracks:null;
      if(!tr||!tr.length||n>=MAXALB){out.push(mkV(x.id,x.title,x.artist));return}
      n++;
      tr.forEach(function(t,i){
        var v=mkV(x.id,t[2],x.artist);
        v.id='y'+x.id+'@'+t[0];  /* id unik per track (video yang sama bisa punya banyak track) */
        v.ss=t[0];v.se=t[1];     /* detik mulai & selesai di dalam video */
        v.alb=String(x.title||'').slice(0,120);v.tn=i+1;
        out.push(v);
      });
    });
    return out;
  }
  ytSearch=async function(s,o,m){
    for(const u of ['/api/yt-music','/api/yt-search']){
      const r=await fetch(u+'?q='+encodeURIComponent(s)+(o?'&order='+o:'')+(m=='v'?'':'&songs='+(m==2?2:1)));
      if(r.status==404)continue;
      if(!r.ok){let c='',d='';try{const j=await r.json();c=j.code||'';d=j.error||''}catch(e){}throw Object.assign(new Error('yt'),{status:r.status,code:c,detail:d})}
      return expand(arrOf(await r.json()));
    }
    throw Object.assign(new Error('yt'),{status:404});
  };

  /* ---------- 2. Pemutar: waktu relatif terhadap track ---------- */
  function trk(){return cur&&cur.se&&act===yAct?cur:null}
  function raw(){try{return yp.getCurrentTime()||0}catch(e){return 0}}
  function dsc(k,g,s){var d=Object.getOwnPropertyDescriptor(yAct,k)||{};Object.defineProperty(yAct,k,{configurable:true,enumerable:true,get:g(d.get),set:s?s(d.set):d.set})}
  dsc('currentTime',function(og){return function(){
    var t=trk();if(!t)return og.call(yAct);
    return Math.max(0,Math.min(raw()-t.ss,t.se-t.ss));
  }},function(os){return function(v){
    var t=trk();if(!t){os.call(yAct,v);return}
    v=Math.max(0,Math.min(+v||0,t.se-t.ss-1));
    try{yp.seekTo(t.ss+v,true)}catch(e){}
  }});
  dsc('duration',function(og){return function(){
    var t=trk();return t?t.se-t.ss:og.call(yAct);
  }});

  /* ---------- 3. Mulai track: loncat ke detik mulai (tanpa memuat ulang video yang sama) ---------- */
  var fk='';
  var _vL=vLoad;
  vLoad=function(id){
    var t=cur&&cur.se&&vidOf(cur)===id?cur:null;
    if(t){
      var off=vS0>0?vS0:0;vS0=0;fk='';
      try{
        if(yp&&yp.getVideoData&&yp.getVideoData().video_id===id&&yp.seekTo){yp.seekTo(t.ss+off,true);yp.playVideo();return}
      }catch(e){}
      vS0=t.ss+off;
    }
    return _vL(id);
  };

  /* ---------- 4. Akhir track: lanjut ke track berikutnya ---------- */
  setInterval(function(){
    var t=trk();
    if(!t||!vPlaying())return;
    var c=raw();
    if(c<t.se-1.5){fk='';return}
    if(c<t.se-.35||fk===t.id)return;
    var d=0;try{d=yp.getDuration()||0}catch(e){}
    if(d&&t.se>=d-1.5)return; /* track terakhir sampai akhir video: biarkan peristiwa "selesai" YouTube yang menanganinya */
    fk=t.id;
    try{vSt({data:0})}catch(e){}
    /* antrean habis dan tidak diulang: hentikan, jangan biarkan video lanjut ke bagian luar track */
    if(cur===t&&rep!=2&&slEnd!=-1){try{yp.pauseVideo()}catch(e){}}
  },300);
})();
}catch(e){console.error('[loopify] extra51.js',e)}

/* ==== extra52.js ==== */
try{
/* Loopify v4.43 - Lirik layar kunci penuh (khusus APK).
   Tampilan lirik besar di atas layar kunci (jam, 5 baris lirik berjalan, kartu pemutar, "Geser ke atas untuk membuka").
   Layar itu digambar oleh aplikasi Android (LockActivity); bagian ini hanya mengirim baris lirik dan posisinya ke sana,
   serta menyambungkan saklar Pengaturan > "Lirik layar kunci penuh". Di browser biasa file ini tidak berbuat apa-apa. */
(function(){
  'use strict';
  var N=window.LoopifyNative;
  if(!N||!N.lyS||!N.lyI||!N.lk)return; /* bukan APK, atau APK lama tanpa jembatan baru */

  var lastKey='',lastI=-2;
  function push(a){
    if(!cur||cur.radio||a!==act){return}
    var al=null;try{al=alOf(cur)}catch(e){}
    var key=cur.id+':'+(al?al.length:0);
    if(key!==lastKey){
      lastKey=key;lastI=-2;
      N.lyS(key,al?al.map(function(x){return String(x.s||'\u266a').replace(/\s+/g,' ').trim()||'\u266a'}).join('\n'):'');
    }
    if(!al||!al.length)return;
    var ct=a.currentTime+.25,i=-1;
    for(var k=0;k<al.length;k++){if(al[k].t<=ct)i=k;else break}
    if(i!==lastI){lastI=i;N.lyI(i)}
  }
  var _s=syncLy;
  syncLy=function(a){_s(a);try{push(a)}catch(e){}};

  /* saklar di Pengaturan: nyalakan -> minta izin layar penuh bila Android 14+ memerlukannya */
  var _t=cfgTg;
  cfgTg=function(k){_t(k);if(k==='lkf'){try{N.lk(!!cfg.lkf,true)}catch(e){}}if(k==='lyn'){try{if(N.ln)N.ln(cfg.lyn!==false)}catch(e){}}if(k==='ovl'){try{if(N.ov)N.ov(!!cfg.ovl,true)}catch(e){}}};
  var _cs=cfgSet;
  cfgSet=function(k,v){_cs(k,v);if(k==='ovp'||k==='ovs'||k==='ovo'){ovc()}};
  function ovc(){try{if(N.ovc)N.ovc(cfg.ovp|0,cfg.ovs==null?1:cfg.ovs|0,cfg.ovo|0)}catch(e){}}
  try{N.lk(!!cfg.lkf,false)}catch(e){}
  /* baris lirik di notifikasi dan kontrol layar kunci mengikuti saklar "Lirik di notifikasi" (APK baru saja; APK lama tanpa ln mengabaikan) */
  try{if(N.ln)N.ln(cfg.lyn!==false)}catch(e){}
  /* Lirik mengambang di atas game/aplikasi lain (FloatLyric.java); butuh izin "Tampil di atas aplikasi lain" */
  try{if(N.ov)N.ov(!!cfg.ovl,false)}catch(e){}
  ovc();
})();
}catch(e){console.error('[loopify] extra52.js',e)}

/* ==== extra53.js ==== */
try{
/* Loopify v4.45 - Progres lagu di notifikasi APK (menit berjalan, durasi, dan geser untuk melompat).
   Notifikasi digambar oleh Android; di sini hanya mengirim posisi dan durasi lewat jembatan LoopifyNative.pos().
   Android menghitung sendiri detik berjalan, jadi dikirim saat lagu ganti, play/pause, geser, atau posisi melompat.
   Di browser biasa atau APK lama (tanpa pos) file ini tidak berbuat apa-apa. */
(function(){
  'use strict';
  var N=window.LoopifyNative;
  if(!N||!N.pos)return;
  var lastD=-1;

  function push(){
    try{
      if(!cur||typeof act==='undefined'||!act)return;
      var d=act.duration,p=act.currentTime;
      if(cur.radio||!isFinite(d)||d<=0){
        if(lastD!==0){lastD=0;N.pos(0,0)}
        return;
      }
      lastD=d;
      N.pos(p||0,d);
    }catch(e){}
  }

  /* peristiwa pemutar lokal (A dan B dipakai bergantian untuk crossfade) */
  try{
    [A,B].forEach(function(a){
      ['play','pause','seeked','loadedmetadata','durationchange'].forEach(function(ev){
        a.addEventListener(ev,function(){setTimeout(push,60)});
      });
    });
  }catch(e){}

  /* ganti lagu */
  try{
    var _ms=ms;
    ms=function(){_ms();setTimeout(push,400)};
  }catch(e){}

  /* cadangan untuk pemutar YouTube dan koreksi drift (APK mengabaikan bila selisih kecil) */
  setInterval(push,2000);
})();
}catch(e){console.error('[loopify] extra53.js',e)}

/* ==== extra54.js ==== */
try{
/* Loopify v4.47 - Mode mobil: lirik besar yang berjalan + layar tetap menyala (di APK lewat LoopifyNative.awake).
   Menambah dua baris di bawah artis pada layar mode mobil (extra30.js): baris yang sedang dinyanyikan dan baris berikutnya.
   Jam dan tombol juga dibuat lebih besar. Tanpa lirik, area itu kosong. */
(function(){
  'use strict';
  if(typeof window.x30Car!=='function')return;
  var N=window.LoopifyNative,iv=0,lc='',ln='';

  function css(){
    if(document.getElementById('x54css'))return;
    var s=document.createElement('style');s.id='x54css';
    s.textContent='#x30car .x30clk{font-size:clamp(28px,9vw,56px);font-weight:300;color:#dde;letter-spacing:.02em}'+
      '#x54ly{width:100%;text-align:center;display:flex;flex-direction:column;gap:6px;min-height:4.4em;justify-content:center}'+
      '#x54ly .c{font-size:clamp(22px,6.4vw,38px);font-weight:800;line-height:1.15;color:#fff}'+
      '#x54ly .n{font-size:clamp(15px,4.4vw,24px);font-weight:700;line-height:1.2;color:#778}'+
      '@media (orientation:landscape){#x54ly{min-height:3.6em}}';
    document.head.appendChild(s);
  }
  function build(){
    var car=document.getElementById('x30car');
    if(!car||car.querySelector('#x54ly'))return;
    var a=car.querySelector('.x30a');if(!a||!a.parentNode)return;
    var d=document.createElement('div');d.id='x54ly';d.innerHTML='<div class="c" id="x54c"></div><div class="n" id="x54n"></div>';
    a.parentNode.insertBefore(d,a.nextSibling);
  }
  function stop(){clearInterval(iv);iv=0}
  function tick(){
    var car=document.getElementById('x30car');
    if(!car||!car.classList.contains('on')){stop();return}
    try{
      var c=document.getElementById('x54c'),n=document.getElementById('x54n');if(!c||!n)return;
      var a='',b='';
      if(cur&&!cur.radio&&typeof alOf==='function'&&typeof act!=='undefined'&&act){
        var al=alOf(cur);
        if(al&&al.length){
          var ct=act.currentTime+.25,i=-1;
          for(var k=0;k<al.length;k++){if(al[k].t<=ct)i=k;else break}
          a=i>=0?String(al[i].s||'♪'):'♪';
          b=al[i+1]?String(al[i+1].s||''):'';
        }
      }
      if(a!==lc){lc=a;c.textContent=a}
      if(b!==ln){ln=b;n.textContent=b}
    }catch(e){}
  }

  var _on=window.x30Car;
  window.x30Car=function(){
    _on.apply(this,arguments);
    try{css();build();lc='\u0000';ln='\u0000';stop();iv=setInterval(tick,300);tick()}catch(e){}
    try{if(N&&N.awake)N.awake(true)}catch(e){}
  };
  var _off=window.x30CarOff;
  window.x30CarOff=function(){
    stop();
    try{if(_off)_off.apply(this,arguments)}catch(e){}
    try{if(N&&N.awake)N.awake(false)}catch(e){}
  };
})();
}catch(e){console.error('[loopify] extra54.js',e)}

/* ==== extra55.js ==== */
try{
/* Loopify v4.48 - Tombol cepat di notifikasi APK: Suka (favorit) dan Ulangi.
   Notifikasi digambar Android; di sini hanya mengirim status (lagu difavoritkan? mode ulang 0/1/2) lewat LoopifyNative.q().
   Ketukan tombolnya dijalankan native lewat fav() dan perubahan rep di app.js. Di browser biasa atau APK lama (tanpa q) tidak berbuat apa-apa. */
(function(){
  'use strict';
  var N=window.LoopifyNative;
  if(!N||!N.q)return;
  var last='';
  function push(){
    try{
      var l=!!(cur&&typeof isF==='function'&&isF(cur)),r=typeof rep==='number'?rep:0,k=l+':'+r;
      if(k===last)return;
      last=k;N.q(l,r);
    }catch(e){}
  }
  /* rp() dipanggil setelah suka / ulang berubah */
  try{var _rp=rp;rp=function(){var x=_rp.apply(this,arguments);push();return x}}catch(e){}
  setInterval(push,1500);
  push();
})();
}catch(e){console.error('[loopify] extra55.js',e)}

/* ==== extra56.js ==== */
try{
/* Loopify v4.49 / v4.51 - Pengaturan "Izin notifikasi" (APK).
   v4.51: SATU tombol untuk semua izin terkait notifikasi. Sebelumnya tiap fitur membuka halaman izinnya sendiri-sendiri
   (notifikasi, layar kunci penuh, tampil di atas aplikasi, akses notifikasi), jadi pengguna harus mengurusnya satu per satu.
   Sekarang ketuk baris ini sekali: Loopify membuka halaman izin yang masih kurang secara berurutan (MainActivity.permStart),
   pengguna cukup menyalakan lalu tekan Kembali. Izin yang sudah aktif dilewati dan tidak ditanyakan lagi.
   Akses notifikasi dipakai NotifGuard.java hanya untuk mendeteksi ada notifikasi masuk (pil lirik minggir); isinya tidak dibaca.
   APK lama (tanpa LoopifyNative.pa/pm) tetap memakai perilaku v4.49: baris "Hindari notifikasi lain" saat Lirik mengambang menyala. */
(function(){
  'use strict';
  var N=window.LoopifyNative;
  var NEW=!!(N&&N.pa&&N.pm);
  if(!N||typeof setR!=='function')return;
  if(!NEW&&!(N.ng&&N.ngOn))return;
  var NM=['Notifikasi','Layar kunci penuh','Tampil di atas aplikasi','Akses notifikasi'];
  function miss(){var m=0;try{m=N.pm()|0}catch(e){}return m}
  function sub(){
    if(!NEW){
      var on=false;try{on=!!N.ngOn()}catch(e){}
      return on?'Aktif: pil lirik minggir saat ada notifikasi masuk. Ketuk untuk mengubah izin'
        :'Izinkan akses notifikasi supaya pil lirik tidak menimpa notifikasi masuk (isi notifikasi tidak dibaca). Ketuk untuk mengaktifkan';
    }
    var m=miss();
    if(!m)return 'Semua izin sudah aktif. Ketuk untuk memeriksa lagi';
    var a=[];for(var i=0;i<4;i++)if(m&(1<<i))a.push(NM[i]);
    return 'Belum diizinkan: '+a.join(', ')+'. Ketuk sekali untuk mengizinkan semua, berurutan';
  }
  window.x56Ng=function(){try{if(NEW)N.pa();else N.ng()}catch(e){}};
  /* dipanggil native saat alur izin selesai, dan saat jendela kembali fokus */
  window.x56up=function(){try{var s=document.querySelector('.x56row small');if(s)s.textContent=sub()}catch(e){}};
  var _s=setR;
  setR=function(){
    _s.apply(this,arguments);
    try{
      var sp=document.getElementById('sp');
      if(!sp||sp.querySelector('.x56row'))return;
      if(!NEW&&!cfg.ovl)return;
      var html='<div class="x56row"><div class="ft" onclick="x56Ng()"><span>🔔</span><div>'+(NEW?'Izin notifikasi':'Hindari notifikasi lain')+'<br><small>'+sub()+'</small></div></div></div>';
      var tgt=null;
      sp.querySelectorAll('.sec h3').forEach(function(h){if(h.textContent==='Lainnya')tgt=h.parentNode});
      if(tgt)tgt.insertAdjacentHTML('beforebegin',html);else sp.insertAdjacentHTML('beforeend',html);
    }catch(e){}
  };
  /* kembali dari halaman izin Android: perbarui teks status tanpa menggambar ulang pengaturan */
  window.addEventListener('focus',function(){window.x56up()});
})();
}catch(e){console.error('[loopify] extra56.js',e)}

/* ==== extra59.js ==== */
try{
/* Loopify v4.53 - Pembaruan aplikasi (khusus APK).
   - Memeriksa rilis APK terbaru (GitHub Releases) saat aplikasi dibuka / kembali ke depan (maks. tiap 30 menit),
     dan ada pemeriksaan berkala di latar belakang oleh sisi native yang memunculkan notifikasi.
   - Kalau ada versi baru: dialog "Perbarui" -> APK diunduh lalu dipasang lewat installer Android (bukan sekadar refresh halaman).
   - Baris "Pembaruan aplikasi" di Pengaturan > Lainnya untuk memeriksa manual.
   v4.53: tampilan lebih jelas (versi lama -> baru, ukuran, catatan rilis berpoin, langkah Siapkan/Unduh/Pasang,
     progres MB, petunjuk izin bernomor, lencana status di baris Pengaturan) dan animasi halus saat dialog
     dibuka, ditutup, dan berganti isi (memeriksa -> hasil). Mode hemat / "kurangi gerakan" mematikan animasi.
   v4.53 juga: pembaruan isi aplikasi (service worker) yang dulu muncul sebagai banner "Versi baru tersedia" di atas layar
     sekarang masuk ke fitur ini (dialog + lencana BARU di Pengaturan), dan ikut diperiksa saat cek manual.
   Di APK yang membundel situs (N.bundled()), pembaruan isi lewat service worker dimatikan: semuanya lewat pembaruan APK.
   Tidak aktif di browser/PWA atau di APK lama yang belum punya fungsi native pembaruan.
   Dimuat SEBELUM extra57.js (pembungkus setR terakhir). */
(function(){
  'use strict';
  var N=window.LoopifyNative;
  if(!N||typeof N.checkUpdate!=='function'||typeof N.installUpdate!=='function')return;
  var KEY='x59',cur={code:0,name:''},info=null,checking=0,manual=0,working=0,last=0,at=0;
  var pct=0,ph=0,dis='x59Close',closing=0,closeT=0,swapT=0,web=null,webAsked=0,wman=0;
  try{var vv=String(N.appVersion()).split('|');cur.code=parseInt(vv[0],10)||0;cur.name=vv[1]||''}catch(e){}
  /* APK baru membundel isi situs: semua perubahan (tampilan + fitur) hanya datang lewat pembaruan APK, tanpa muat ulang halaman */
  var bundled=false;
  try{bundled=typeof N.bundled==='function'&&!!N.bundled()}catch(e){}

  function E(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function S(){var o=ls.get(KEY,{});return(o&&typeof o==='object')?o:{}}
  function $m(){return document.getElementById('x59m')}
  function verLabel(){return cur.name||('build '+cur.code)}
  function still(){
    try{if(document.documentElement.classList.contains('eco'))return true}catch(e){}
    try{return!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)}catch(e){}
    return false;
  }
  function mb(b){var v=b/1048576;return(v<10?v.toFixed(1).replace('.',','):String(Math.round(v)))+' MB'}
  function clock(t){
    try{return new Date(t).toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'})}catch(e){return''}
  }

  /* ---------- ikon ---------- */
  function svg(p,c){return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="'+(c||'')+'" aria-hidden="true">'+p+'</svg>'}
  var IC={
    up:svg('<path d="M12 19V6M6 12l6-6 6 6"/>','x59up'),
    down:svg('<path d="M12 5v11M7 12l5 5 5-5M5 20h14"/>','x59dn'),
    ok:svg('<path d="M5 12.5l4.5 4.5L19 7.5" pathLength="1"/>','x59ck'),
    err:svg('<path d="M12 7v6M12 16.5v.01"/><circle cx="12" cy="12" r="9"/>','x59er'),
    lock:svg('<rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 018 0v3"/>',''),
    spin:'<i class="x59sp x59big"></i>'
  };

  /* ---------- isi dialog ---------- */
  function notesHtml(t){
    var L=String(t||'').replace(/\r/g,'').split('\n'),out=[],i,s,hd;
    for(i=0;i<L.length&&out.length<8;i++){
      s=L[i].trim();if(!s)continue;
      hd=/^#/.test(s);
      s=s.replace(/^#+\s*/,'').replace(/^([-*+\u2022]|\d+[.)])\s+/,'').replace(/\*\*|__|`/g,'').trim();
      if(!s)continue;
      out.push('<li'+(hd?' class="h"':'')+'>'+E(s)+'</li>');
    }
    return out.length?'<div class="x59n"><div class="x59nh">Yang baru</div><ul>'+out.join('')+'</ul></div>':'';
  }
  function listHtml(a){
    return'<ol class="x59l">'+a.map(function(x){return'<li>'+E(x)+'</li>'}).join('')+'</ol>';
  }
  function stepsHtml(){
    var n=['Siapkan','Unduh','Pasang'],i,c,h='';
    for(i=0;i<3;i++){c=i<ph?'d':(i===ph?'a':'');h+='<span class="'+c+'">'+n[i]+'</span>'}
    return'<div class="x59z" id="x59z">'+h+'</div>';
  }
  function progText(){
    if(ph>=2)return'Unduhan selesai dan sudah diperiksa';
    if(ph===0)return'Menyiapkan unduhan…';
    if(pct>=99)return'Memeriksa berkas…';
    if(info&&info.size)return'Mengunduh '+mb(info.size*pct/100)+' dari '+mb(info.size);
    return'Mengunduh…';
  }
  function barHtml(){
    return'<div class="x59pr"><span id="x59t">'+E(progText())+'</span><b id="x59pc">'+(ph>=1?pct+'%':'')+'</b></div>'
      +'<div class="x59p"><i id="x59i" class="'+(ph===0?'ind':'')+'" style="width:'+(ph>=1?pct:0)+'%"></i></div>';
  }
  function body(o){
    var h='<div class="x59ic'+(o.tone?' '+o.tone:'')+'">'+(IC[o.icon]||IC.up)+'</div><h3>'+E(o.title)+'</h3>';
    if(o.bar)h+=stepsHtml();
    if(o.text)h+='<p>'+E(o.text)+'</p>';
    if(o.vers){
      h+='<div class="x59v"><div><small>Sekarang</small><b>'+E(o.vers.from)+'</b></div>'
        +svg('<path d="M5 12h14M13 6l6 6-6 6"/>','x59ar')
        +'<div class="nw"><small>Terbaru</small><b>'+E(o.vers.to)+'</b></div></div>'
        +(o.vers.size?'<div class="x59sz">Ukuran unduhan sekitar '+mb(o.vers.size)+'</div>':'');
    }
    if(o.chip)h+='<div class="x59ch">'+E(o.chip)+'</div>';
    if(o.list)h+=listHtml(o.list);
    if(o.notes)h+=notesHtml(o.notes);
    if(o.bar)h+=barHtml();
    if(o.btns&&o.btns.length){
      h+='<div class="x59b">'+o.btns.map(function(x){return'<button type="button" class="btn'+(x[2]?'':' g')+'" onclick="'+x[1]+'">'+E(x[0])+'</button>'}).join('')+'</div>';
    }
    if(o.hint)h+='<div class="x59h">'+E(o.hint)+'</div>';
    return h;
  }

  /* ---------- buka / ganti isi / tutup dengan animasi ---------- */
  function modal(o){
    clearTimeout(closeT);
    var m=$m();
    if(m&&closing){if(m.parentNode)m.parentNode.removeChild(m);m=null;closing=0}
    dis=o.dismiss||'x59Close';
    if(!m){
      m=document.createElement('div');m.id='x59m';m.className='x59m';
      m.setAttribute('onclick','x59Bk(event)');
      m.innerHTML='<div class="x59c" role="dialog" aria-modal="true" aria-live="polite"><div class="x59w" id="x59w">'+body(o)+'</div></div>';
      document.body.appendChild(m);
      void m.offsetWidth;
      requestAnimationFrame(function(){var x=$m();if(x&&!closing)x.classList.add('in')});
      return;
    }
    swap(o);
  }
  function swap(o){
    var w=document.getElementById('x59w');if(!w)return;
    clearTimeout(swapT);
    if(still()){w.style.height='';w.innerHTML=body(o);return}
    var h0=w.offsetHeight;
    w.style.height=h0+'px';w.style.overflow='hidden';
    w.classList.add('sw');
    swapT=setTimeout(function(){
      var x=document.getElementById('x59w');if(!x)return;
      x.innerHTML=body(o);
      x.style.height='auto';var h1=x.offsetHeight;
      x.style.height=h0+'px';void x.offsetHeight;
      x.style.height=h1+'px';
      x.classList.remove('sw');
      swapT=setTimeout(function(){var y=document.getElementById('x59w');if(y){y.style.height='';y.style.overflow=''}},540);
    },260);
  }
  function close(){
    var m=$m();if(!m||closing)return;
    clearTimeout(swapT);clearTimeout(closeT);
    if(still()){if(m.parentNode)m.parentNode.removeChild(m);return}
    closing=1;m.classList.remove('in');m.classList.add('out');
    closeT=setTimeout(function(){var x=$m();if(x&&x.parentNode)x.parentNode.removeChild(x);closing=0},520);
  }

  /* ---------- keadaan dialog ---------- */
  function ask(r){
    modal({icon:'up',title:'Pembaruan tersedia',
      text:bundled?'Semua perubahan tampilan dan fitur datang lewat pembaruan ini. Aplikasi mengunduh versi baru, lalu Android meminta kamu mengetuk Pasang.':'Aplikasi akan mengunduh versi baru, lalu Android meminta kamu mengetuk Pasang.',
      vers:{from:verLabel(),to:r.name,size:r.size},notes:r.notes||'',
      btns:[['Nanti','x59Later()',0],['Perbarui sekarang','x59Go()',1]],
      hint:'Pilih Nanti: pengingat muncul lagi dalam 12 jam.',dismiss:'x59Later'});
  }
  function checkingModal(){
    modal({icon:'spin',title:'Memeriksa pembaruan',text:'Memeriksa versi aplikasi dan isi aplikasi…',
      btns:[['Tutup','x59Close()',0]]});
  }
  function upToDate(r){
    modal({icon:'ok',tone:'t-ok',title:'Sudah versi terbaru',
      text:'Belum ada pembaruan baru. Kamu sudah memakai versi paling baru.',
      chip:'Versi '+(r&&r.curName||verLabel())+' · dicek pukul '+clock(at),
      btns:[['OK','x59Close()',1]]});
  }
  function checkFail(m){
    modal({icon:'err',tone:'t-err',title:'Tidak bisa memeriksa',
      text:/membatasi/i.test(String(m))?'GitHub sedang membatasi permintaan dari jaringan ini. Tunggu beberapa menit, lalu coba lagi.':String(m||'Terjadi kesalahan').replace(/[.\s]+$/,'')+'. Pastikan internet aktif, lalu coba lagi.',
      btns:[['Tutup','x59Close()',0],['Coba lagi','x59Re()',1]]});
  }
  function canPrompt(r){
    var sn=S().sn;
    if($m()||working)return false;
    return!(sn&&sn.c===r.code&&Date.now()-sn.t<12*3600*1000);
  }

  /* ---------- pembaruan isi aplikasi (service worker) ---------- */
  function askWeb(){
    modal({icon:'up',title:'Pembaruan isi aplikasi',
      text:'Tampilan dan fitur Loopify punya versi baru. Muat ulang untuk memakainya; musik yang sedang diputar akan berhenti sebentar.',
      chip:'Tanpa unduh APK',
      btns:[['Nanti','x59Close()',0],['Muat ulang sekarang','x59Web()',1]],
      hint:'Pilih Nanti: lencana BARU tetap ada di Pengaturan > Pembaruan aplikasi.'});
  }
  function webCheck(cb){
    var sw=navigator.serviceWorker,done=0,t;
    function fin(){if(done)return;done=1;clearTimeout(t);wman=0;refreshRow();cb()}
    wman=1;t=setTimeout(fin,6000);
    try{
      sw.getRegistration().then(function(r){
        if(!r){fin();return}
        if(r.waiting&&sw.controller){web=r;fin();return}
        r.update().then(function(){
          if(r.waiting&&sw.controller){web=r;fin();return}
          var w=r.installing;
          if(!w){fin();return}
          w.addEventListener('statechange',function(){
            if(w.state==='installed'&&sw.controller)web=r;
            if(w.state==='installed'||w.state==='redundant')fin();
          });
        }).catch(fin);
      }).catch(fin);
    }catch(e){fin()}
  }
  /* menggantikan banner lama di app.js: dipanggil saat ada service worker baru yang menunggu */
  window.updShow=function(reg){
    if(bundled)return;
    web=reg||web;refreshRow();
    if(wman||webAsked||$m()||working)return;
    webAsked=1;askWeb();
  };
  window.x59Web=function(){
    if(working)return;
    working=1;
    modal({icon:'spin',title:'Menerapkan pembaruan',text:'Aplikasi akan dimuat ulang sebentar lagi…'});
    var r=web,d=0;
    function go(){if(d)return;d=1;location.reload()}
    try{
      navigator.serviceWorker.addEventListener('controllerchange',go);
      if(r&&r.waiting)r.waiting.postMessage('skip');else go();
    }catch(e){go()}
    setTimeout(go,5000);
  };

  window.x59Close=function(){working=0;manual=0;close()};
  window.x59Later=function(){var o=S();o.sn={c:info?info.code:0,t:Date.now()};ls.set(KEY,o);working=0;close()};
  window.x59Bk=function(e){
    if(!e||e.target!==$m()||working)return;
    var f=window[dis];if(typeof f==='function')f();
  };
  window.x59Re=function(){check(1)};
  window.x59Go=function(){
    if(working)return;
    working=1;pct=0;ph=0;
    modal({icon:'down',title:'Memperbarui Loopify',bar:1});
    try{N.installUpdate()}catch(e){window.x59Err('Fitur pembaruan tidak tersedia di aplikasi ini')}
  };
  window.x59Prog=function(p){
    p=Math.max(0,Math.min(100,Math.round(+p||0)));
    var first=ph<1;
    pct=p;if(first)ph=1;
    var i=document.getElementById('x59i'),t=document.getElementById('x59t'),c=document.getElementById('x59pc'),z=document.getElementById('x59z');
    if(i){i.classList.remove('ind');i.style.width=p+'%'}
    if(c)c.textContent=p+'%';
    if(t)t.textContent=progText();
    if(first&&z){var s=z.children;if(s[0])s[0].className='d';if(s[1])s[1].className='a'}
  };
  window.x59Perm=function(){
    working=0;
    modal({icon:'lock',title:'Izin pemasangan diperlukan',
      text:'Android perlu izin sekali saja agar Loopify boleh memasang pembaruannya sendiri.',
      list:['Di layar pengaturan yang terbuka, aktifkan “Izinkan dari sumber ini” untuk Loopify.','Tekan tombol Kembali untuk pulang ke Loopify.','Ketuk Perbarui lagi di sini.'],
      btns:[['Tutup','x59Close()',0],['Perbarui','x59Go()',1]]});
  };
  window.x59Inst=function(){
    pct=100;ph=2;working=0;
    modal({icon:'ok',tone:'t-ok',title:'Siap dipasang',
      text:'Ketuk “Pasang” di layar Android untuk menyelesaikan. Kalau layarnya tertutup atau dibatalkan, ketuk Coba lagi.',
      bar:1,btns:[['Tutup','x59Close()',0],['Coba lagi','x59Go()',1]]});
  };
  window.x59Err=function(m){
    working=0;
    modal({icon:'err',tone:'t-err',title:'Pembaruan gagal',text:m||'Terjadi kesalahan.',
      btns:[['Tutup','x59Close()',0],['Coba lagi','x59Go()',1]]});
  };

  function check(man){
    if(checking){
      if(man&&!manual){manual=1;checkingModal()}
      return;
    }
    checking=1;manual=!!man;refreshRow();
    if(man)checkingModal();
    try{N.checkUpdate()}catch(e){checking=0;manual=0;refreshRow();if(man)checkFail('Tidak bisa memeriksa pembaruan.')}
  }
  window.x59Res=function(r){
    checking=0;var man=manual;manual=0;
    if(!r||r.error){
      info=null;refreshRow();
      if(man)checkFail((r&&r.error)||'Coba lagi nanti.');
      return;
    }
    info=r;at=Date.now();refreshRow();
    if(r.newer){if(man||canPrompt(r))ask(r)}
    else if(man){
      if(bundled||!navigator.serviceWorker||typeof navigator.serviceWorker.getRegistration!=='function'){upToDate(r);return}
      webCheck(function(){
        if(!$m()||closing)return;
        if(web)askWeb();else upToDate(r);
      });
    }
  };

  /* ---------- baris di Pengaturan > Lainnya ---------- */
  function rowHtml(){
    var t,b='';
    if(checking){t='Memeriksa pembaruan…';b='<i class="x59sp"></i>'}
    else if(web){t='Isi aplikasi punya versi baru · ketuk untuk memuat ulang';b='<em class="x59bd">BARU</em>'}
    else if(info&&info.newer){t='Versi '+E(info.name)+' siap dipasang · ketuk untuk memperbarui';b='<em class="x59bd">BARU</em>'}
    else if(info&&at){t='Versi '+E(verLabel())+' · sudah terbaru · dicek '+E(clock(at));b='<em class="x59bd ok">\u2713</em>'}
    else t='Versi '+E(verLabel())+' · ketuk untuk memeriksa';
    return'<span>⬆</span><div>Pembaruan aplikasi<br><small>'+t+'</small></div>'+b;
  }
  function refreshRow(){var d=document.querySelector('[data-x59]');if(d)d.innerHTML=rowHtml()}
  window.x59Row=function(){if(web)askWeb();else if(info&&info.newer)ask(info);else check(1)};
  function addRow(){
    var sp=document.getElementById('sp');if(!sp||sp.querySelector('[data-x59]'))return;
    var rows=sp.querySelectorAll('.ft'),ref=null,i;
    for(i=0;i<rows.length;i++){if((rows[i].getAttribute('onclick')||'').indexOf('goBk(')===0){ref=rows[i];break}}
    if(!ref)return;
    var d=document.createElement('div');d.className='ft';d.setAttribute('data-x59','1');d.setAttribute('onclick','x59Row()');d.innerHTML=rowHtml();
    ref.parentNode.insertBefore(d,ref);
  }
  var _s=window.setR;
  if(typeof _s==='function')window.setR=function(){var r=_s.apply(this,arguments);try{addRow()}catch(e){}return r};

  /* ---------- pemeriksaan otomatis ---------- */
  function auto(){var t=Date.now();if(checking||t-last<30*60*1000)return;last=t;check(0)}
  setTimeout(auto,5000);
  document.addEventListener('visibilitychange',function(){if(!document.hidden)auto()});
  document.addEventListener('keydown',function(e){
    if(e.key!=='Escape'||working||!$m()||closing)return;
    var f=window[dis];if(typeof f==='function')f();
  });
})();
}catch(e){console.error('[loopify] extra59.js',e)}

/* ==== extra57.js ==== */
try{
/* Loopify v4.50 - Pengaturan dirapikan jadi 5 grup yang bisa dilipat: Tampilan, Pemutar & Suara, Lirik, Notifikasi, Data & Aplikasi (v4.72: Lirik dipisah dari Notifikasi, Lainnya diganti Data & Aplikasi).
   Hanya memindahkan baris yang sudah dibuat modul lain (semua tombol dan sakelar tetap sama), jadi tidak mengubah fungsi apa pun.
   Dimuat paling akhir (setelah extra56.js) karena modul-modul itu menyisipkan baris ke Pengaturan lewat pembungkus setR.
   Semua grup tertutup tiap Pengaturan dibuka; yang dibuka
   pengguna hanya diingat selama panel masih tampil (supaya tidak menutup sendiri saat sakelar ditekan). Kalau ada yang gagal, Pengaturan tampil seperti sebelumnya. */
(function(){
  'use strict';
  var G=[['tampil','Tampilan'],['pemutar','Pemutar & Suara'],['lirik','Lirik'],['notif','Notifikasi'],['lain','Data & Aplikasi']];
  /* sakelar (cfgTg) -> grup */
  var KEY={fade:'pemutar',nv:'pemutar',dmx:'pemutar',rsm:'pemutar',ar:'pemutar',
    npn:'notif',ntfOff:'notif',lyn:'lirik',lkf:'lirik',ovl:'lirik',eco:'tampil',lg44:'tampil'};
  /* judul bagian -> grup */
  var HEAD={'Tema':'tampil','Warna aksen':'tampil','Jenis musik':'pemutar','Crossfade antar lagu':'pemutar',
    'Posisi lirik mengambang':'lirik','Ukuran lirik mengambang':'lirik','Transparansi lirik mengambang':'lirik',
    'Ukuran lirik':'lirik','Pengingat waktu dengar':'notif','Pemutar':'pemutar','Lainnya':'lain'};
  var DROP={'Pemutar':1,'Lainnya':1}; /* judul umum: digantikan judul grup */
  /* blok sisipan modul lain -> grup */
  var WRAP={x30row:'pemutar',x37row:'lain',x38row:'lain',x56row:'notif'};

  function attr(el,n){return el.getAttribute?(el.getAttribute(n)||''):''}
  function klass(el){return typeof el.className==='string'?el.className:''}
  function has(el,c){return(' '+klass(el)+' ').indexOf(' '+c+' ')>=0}
  function wrapG(el){
    for(var k in WRAP)if(WRAP.hasOwnProperty(k)&&has(el,k))return WRAP[k];
    if(el.hasAttribute&&el.hasAttribute('data-x46i'))return'tampil';
    return'';
  }
  function title(el){var h=el.querySelector?el.querySelector('h3'):null;return h?(h.textContent||'').trim():''}
  function rowG(el){
    var o=attr(el,'onclick'),m=/cfgTg\('([^']+)'\)/.exec(o);
    if(m)return KEY[m[1]]||'';
    if(o.indexOf('hapTg')>=0)return'tampil';
    return'';
  }

  /* Tentukan tiap elemen anak #sp masuk grup mana (belum memindahkan apa pun). */
  function plan(sp){
    var out={tampil:[],pemutar:[],lirik:[],notif:[],lain:[]},top=[],drop=[],cur='lain',seen=false;
    [].slice.call(sp.children).forEach(function(el){
      if(has(el,'hd'))return;
      var w=wrapG(el);
      if(w){seen=true;out[w].push(el);return}
      if(has(el,'sec')){
        seen=true;
        var t=title(el),g=HEAD[t]||cur;
        cur=g;
        if(DROP[t])drop.push(el);else out[g].push(el);
        return;
      }
      if(!seen){top.push(el);return} /* baris Nama di atas */
      var r=has(el,'ft')?rowG(el):'';
      out[r||cur].push(el);
    });
    /* di Pemutar & Suara, sakelar dulu, baru pilihan bertajuk (Jenis musik, Crossfade) supaya sakelar tidak tampak milik judul di atasnya */
    out.pemutar=out.pemutar.filter(function(e){return has(e,'ft')}).concat(out.pemutar.filter(function(e){return !has(e,'ft')}));
    return{out:out,top:top,drop:drop};
  }

  function summ(k,body){
    var sw=body.querySelectorAll('.sw'),n=0,i,a=[];
    for(i=0;i<sw.length;i++)if(has(sw[i],'on'))n++;
    if(k==='tampil'){var c=body.querySelector('.chips .chip.a');if(c)a.push((c.textContent||'').trim())}
    if(sw.length)a.push(n+' dari '+sw.length+' aktif');
    return a.join(' \u00B7 ');
  }

  var OPEN={};

  function build(p,open){
    var frag=document.createDocumentFragment();
    G.forEach(function(g){
      var items=p.out[g[0]];if(!items.length)return;
      var on=!!open[g[0]],box=document.createElement('div');
      box.className='x57g'+(on?' on':'');box.setAttribute('data-g',g[0]);
      var b=document.createElement('button');
      b.type='button';b.className='x57h';b.setAttribute('aria-expanded',on?'true':'false');
      b.setAttribute('onclick',"x57T('"+g[0]+"')");
      var t=document.createElement('span');t.className='x57t';t.textContent=g[1];
      var s=document.createElement('small');s.className='x57s';
      var i=document.createElement('i');i.className='x57c';i.setAttribute('aria-hidden','true');
      b.appendChild(t);b.appendChild(s);b.appendChild(i);
      var body=document.createElement('div');body.className='x57b';
      items.forEach(function(el){
        if(has(el,'x30row')){var h=el.querySelector('.sec h3');if(h&&h.textContent==='Tampilan & Kenyamanan')h.textContent='Gestur & Mode'}
        body.appendChild(el);
      });
      s.textContent=summ(g[0],body);
      box.appendChild(b);box.appendChild(body);
      frag.appendChild(box);
    });
    return frag;
  }

  window.x57T=function(k){
    try{
      var box=document.querySelector('#sp .x57g[data-g="'+k+'"]');if(!box)return;
      var on=!box.classList.contains('on');
      box.classList.toggle('on',on);
      var b=box.querySelector('.x57h');if(b)b.setAttribute('aria-expanded',on?'true':'false');
      OPEN[k]=on;
    }catch(e){}
  };

  var _s=window.setR;
  window.setR=function(){
    var sp0=document.getElementById('sp'),wasG=!!(sp0&&sp0.querySelector('.x57g')),y=sp0?sp0.scrollTop:0;
    if(!wasG||!sp0.classList.contains('on'))OPEN={}; /* dibuka dari awal */
    var r=_s.apply(this,arguments);
    try{
      var sp=document.getElementById('sp');
      if(!sp||sp.querySelector('.x57g')||!sp.querySelector('[onclick^="cfgTg("]'))return r;
      var p=plan(sp),frag=build(p,OPEN);
      p.drop.forEach(function(e){if(e.parentNode)e.parentNode.removeChild(e)});
      sp.appendChild(frag);
      if(wasG)sp.scrollTop=y;
    }catch(e){}
    return r;
  };
  window.x57=window.x57||{};window.x57.plan=plan;window.x57.summ=summ;
})();
}catch(e){console.error('[loopify] extra57.js',e)}

/* ==== extra58.js ==== */
try{
/* Loopify v4.51 - Profil dan Library dirapikan (pasangan extra57.js untuk Pengaturan).
   Profil: menu yang tadinya berderet panjang dikelompokkan jadi 3 grup lipat (Aktivitas, Musik & Suara, Akun & Data);
           baris "Pengaturan" dihapus karena sudah ada ikon ⚙ di pojok atas.
   Library: tab diurutkan Playlist, Album, Artis, Lagu, Unduhan, Video (Favorit tetap bisa dibuka lewat kartu "Lagu Disukai"
           di tab Playlist, dan chip-nya muncul kalau sedang dibuka); urut + filter + alat di tab Lagu dilipat jadi satu panel.
   Hanya memindahkan elemen yang sudah dibuat modul lain, jadi fungsi tidak berubah. Dimuat setelah extra57.js. */
(function(){
  'use strict';
  var GROUPS=[['akt','Aktivitas'],['musik','Musik & Suara'],['akun','Akun & Data']];
  var MAP={goHist:'akt',goKolase34:'akt',goStat:'akt',rekap32:'akt',goStreak32:'akt',goChal43:'akt',goBadge43:'akt',
    goOff41:'musik',goEq:'musik',goFocus33:'musik',
    lgOpen:'akun',lgOut:'akun',goBk:'akun',impOpen:'akun'};
  var ORDER=['goHist','goKolase34','goStat','rekap32','goStreak32','goChal43','goBadge43','goOff41','goEq','goFocus33','lgOpen','lgOut','goBk','impOpen'];
  var TABS=['Playlist','Album','Artis','Lagu','Unduhan','Video'];

  function kids(e){return Array.prototype.slice.call(e.children||[])}
  function all(r,o){o=o||[];kids(r).forEach(function(c){o.push(c);all(c,o)});return o}
  function cls(e){return typeof e.className==='string'?e.className:''}
  function has(e,c){return(' '+cls(e)+' ').indexOf(' '+c+' ')>=0}
  function txt(e){return(e.textContent||'').trim()}
  function fn(e){var o=e.getAttribute?e.getAttribute('onclick'):'',m=/^\s*(\w+)\(/.exec(o||'');return m?m[1]:''}
  var OPEN={}; /* tidak disimpan: grup tertutup lagi setelah pindah halaman */
  function isOpen(k){return !!OPEN[k]}
  function title(A,t){for(var i=0;i<A.length;i++)if(A[i].tagName==='H1'&&txt(A[i])===t)return A[i];return null}
  function small(e){var A=all(e);for(var i=0;i<A.length;i++)if(A[i].tagName==='SMALL')return txt(A[i]);return''}
  function sameList(a,b){if(a.length!==b.length)return false;for(var i=0;i<a.length;i++)if(a[i]!==b[i])return false;return true}

  function makeBox(k,name){
    var on=isOpen(k),box=document.createElement('div');
    box.className='x57g'+(on?' on':'');box.setAttribute('data-g',k);
    var b=document.createElement('button');b.type='button';b.className='x57h';
    b.setAttribute('aria-expanded',on?'true':'false');b.setAttribute('onclick',"x58T('"+k+"')");
    var t=document.createElement('span');t.className='x57t';t.textContent=name;
    var s=document.createElement('small');s.className='x57s';
    var i=document.createElement('i');i.className='x57c';i.setAttribute('aria-hidden','true');
    b.appendChild(t);b.appendChild(s);b.appendChild(i);
    var body=document.createElement('div');body.className='x57b';
    box.appendChild(b);box.appendChild(body);
    return box;
  }
  function boxParts(box){var k=kids(box);return{head:k[0],sum:kids(k[0])[1],body:k[1]}}
  function setSum(box,v){var s=boxParts(box).sum;if(s&&s.textContent!==v)s.textContent=v}

  /* ---------- Profil ---------- */
  function sumProfil(g,rows){
    var i,r;
    if(g==='akt'){for(i=0;i<rows.length;i++)if(fn(rows[i])==='goChal43'){r=small(rows[i]).replace(' selesai minggu ini','');if(r)return'Tantangan '+r}return rows.length+' menu'}
    if(g==='musik'){for(i=0;i<rows.length;i++)if(fn(rows[i])==='goOff41'){r=small(rows[i]);if(r)return'Unduhan '+r}return rows.length+' menu'}
    for(i=0;i<rows.length;i++){
      if(fn(rows[i])==='lgOut'){var d=all(rows[i]).filter(function(e){return e.tagName==='DIV'})[0];r=d&&d.firstChild?(d.firstChild.textContent||'').trim():'';return r||'Sudah masuk'}
      if(fn(rows[i])==='lgOpen')return'Belum masuk';
    }
    return rows.length+' menu';
  }
  function profil(v){
    var A=all(v);if(!title(A,'Profil'))return;
    var rows=A.filter(function(e){return has(e,'ft')&&MAP[fn(e)]});
    var dup=A.filter(function(e){return has(e,'ft')&&fn(e)==='goSet'});
    if(!rows.length&&!dup.length)return;
    var wrap=A.filter(function(e){return has(e,'x58w')})[0],boxes={},changed=false;
    if(!wrap){
      if(!rows.length)return;
      wrap=document.createElement('div');wrap.className='x58w';
      rows[0].parentNode.insertBefore(wrap,rows[0]);
      GROUPS.forEach(function(g){boxes[g[0]]=makeBox(g[0],g[1]);wrap.appendChild(boxes[g[0]])});
      changed=true;
    }else{
      kids(wrap).forEach(function(b){boxes[b.getAttribute('data-g')]=b});
    }
    GROUPS.forEach(function(g){
      var want=rows.filter(function(r){return MAP[fn(r)]===g[0]}).sort(function(a,b){return ORDER.indexOf(fn(a))-ORDER.indexOf(fn(b))});
      var box=boxes[g[0]],body=boxParts(box).body;
      /* Bandingkan hanya baris yang dikenal: elemen lain di dalam grup tidak boleh memicu pemindahan berulang tanpa henti. */
      var now=kids(body).filter(function(r){return want.indexOf(r)>=0});
      if(!sameList(now,want)){want.forEach(function(r){body.appendChild(r)});changed=true}
      var show=want.length?'':'none';if(box.style.display!==show)box.style.display=show;
      setSum(box,sumProfil(g[0],want));
    });
    dup.forEach(function(e){if(e.parentNode){e.parentNode.removeChild(e);changed=true}});
    return changed;
  }

  /* ---------- Library ---------- */
  function tabRow(A){
    return A.filter(function(e){if(!has(e,'chips'))return false;var t=kids(e).map(txt);return t.indexOf('Playlist')>=0&&t.indexOf('Lagu')>=0})[0];
  }
  function tabOrder(chips){
    var out=[],used=[];
    TABS.forEach(function(t){
      chips.forEach(function(c){if(txt(c)===t){out.push(c);used.push(c)}});
      if(t==='Playlist')chips.forEach(function(c){if(txt(c)==='Favorit'&&has(c,'a')){out.push(c);used.push(c)}});
    });
    chips.forEach(function(c){if(used.indexOf(c)<0&&txt(c)!=='Favorit')out.push(c)});
    return out;
  }
  function activeText(row){var k=kids(row).filter(function(c){return has(c,'a')})[0];return k?txt(k):''}
  function library(v){
    var A=all(v);if(!title(A,'Library'))return;
    var changed=false,row=tabRow(A);
    if(row){
      var cur=kids(row),want=tabOrder(cur);
      if(!sameList(cur,want)){
        cur.forEach(function(c){if(want.indexOf(c)<0)row.removeChild(c)});
        want.forEach(function(c){row.appendChild(c)});
        changed=true;
      }
    }
    var f=A.filter(function(e){return has(e,'chips')&&has(e,'x29f')})[0];
    if(f&&!A.some(function(e){return has(e,'x58fp')})&&f.parentNode){
      var p=f.parentNode,ks=kids(p),i=ks.indexOf(f);
      var sort=(i>0&&has(ks[i-1],'chips'))?ks[i-1]:null,tools=(i+1<ks.length&&has(ks[i+1],'x29t'))?ks[i+1]:null;
      var box=makeBox('f','Filter & urutkan'),body=boxParts(box).body,ref=sort||f;
      box.className+=' x58fp';
      var a=[];if(sort&&activeText(sort))a.push(activeText(sort));
      var ft=activeText(f);if(ft&&ft!=='Semua')a.push(ft);
      setSum(box,a.join(' \u00B7 '));
      p.insertBefore(box,ref);
      if(sort)body.appendChild(sort);body.appendChild(f);if(tools)body.appendChild(tools);
      changed=true;
    }
    return changed;
  }

  window.x58T=function(k){
    try{
      var v=document.getElementById('v'),box=v&&all(v).filter(function(e){return has(e,'x57g')&&e.getAttribute('data-g')===k})[0];
      if(!box)return;
      var on=!has(box,'on');
      if(on)box.className+=' on';else box.className=cls(box).replace(/(^|\s)on(?=\s|$)/g,'');
      var b=boxParts(box).head;if(b)b.setAttribute('aria-expanded',on?'true':'false');
      OPEN[k]=on;
    }catch(e){}
  };

  /* Dicek langsung (tanpa mengubah tampilan) supaya pindah halaman secepat apa pun tetap menutup grup. */
  function forget(v){
    var A=all(v);
    if(!title(A,'Profil'))OPEN.akt=OPEN.musik=OPEN.akun=false;
    if(!title(A,'Library'))OPEN.f=false;
  }
  var tm;
  function run(){
    var v1=document.getElementById('v');if(v1)forget(v1);
    clearTimeout(tm);
    tm=setTimeout(function(){
      try{
        var v=document.getElementById('v');if(!v)return;
        profil(v);library(v);
      }catch(e){console.error('[loopify] x58',e)}
    },120);
  }
  var v0=document.getElementById('v');
  if(v0&&window.MutationObserver)new MutationObserver(run).observe(v0,{childList:true,subtree:true});
  run();
  window.x58=window.x58||{};window.x58.profil=profil;window.x58.library=library;window.x58.tabOrder=tabOrder;
})();
}catch(e){console.error('[loopify] extra58.js',e)}

/* ==== extra60.js ==== */
try{
/* v4.44: (1) perintah dari APK: bagikan/buka tautan, pintasan ikon, Android Auto / Bluetooth / asisten suara,
   (2) sinkron Favorit + Terakhir diputar ke layar mobil, (3) "Tanpa jeda antar lagu" (gapless, eksperimental).
   Dimuat setelah extra58.js. Di peramban biasa (tanpa APK) bagian 1 dan 2 diam saja. */
(function () {
  var NT = function () { return window.LoopifyNative || null; };

  /* ---------- 1. Perintah masuk ---------- */
  function firstUrl(t) { var m = /https?:\/\/[^\s<>"']+/i.exec(t); return m ? m[0] : ''; }

  /* Teks/tautan -> {t:'video',id} | {t:'list',url} | {t:'search',q} | null */
  function parse(text) {
    text = String(text || '').trim().slice(0, 2000);
    var u = firstUrl(text), x = null;
    if (u) {
      try { x = new URL(u); } catch (e) { x = null; }
      if (x) {
        var h = x.hostname.toLowerCase().replace(/^(www|m|music)\./, ''), id = '', m;
        if (h === 'youtu.be') id = x.pathname.slice(1).split('/')[0];
        else if (h === 'youtube.com' || h === 'youtube-nocookie.com') {
          if (x.pathname === '/watch') id = x.searchParams.get('v') || '';
          else if ((m = /^\/(shorts|live|embed|v)\/([\w-]{11})/.exec(x.pathname))) id = m[2];
        }
        if (/^[\w-]{11}$/.test(id)) return { t: 'video', id: id };
        var li = h === 'youtube.com' ? x.searchParams.get('list') : '';
        if (li && /^[\w-]{10,60}$/.test(li) && x.pathname === '/playlist') return { t: 'list', url: 'https://www.youtube.com/playlist?list=' + li };
        if (h === 'open.spotify.com' && /^\/(intl-[a-z]+\/)?(playlist|album)\//.test(x.pathname)) return { t: 'list', url: u };
      }
      text = text.split(u).join(' ');
    }
    text = text.replace(/\s+/g, ' ').trim();
    return text ? { t: 'search', q: text.slice(0, 100) } : null;
  }
  window.lpParse60 = parse;

  function favList() { try { return favs.map(function (t) { return t && t.loc ? rs(t) : t; }).filter(Boolean); } catch (e) { return []; } }
  function histList() { try { return hist.map(function (t) { return t && t.loc ? rs(t) : t; }).filter(Boolean); } catch (e) { return []; } }

  function playList(arr, i) {
    if (!arr.length || !arr[i]) return false;
    try { lists.x60 = arr.slice(); P('x60', i); return true; } catch (e) { return false; }
  }
  function shuffleFav() {
    var a = favList();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    if (!playList(a, 0)) { try { go('explore'); } catch (e) {} }
  }
  function openSearch(q) {
    try { go('explore'); } catch (e) {}
    setTimeout(function () {
      var i = document.getElementById('qi'); if (!i) return;
      if (q) { i.value = q; i.dispatchEvent(new Event('input', { bubbles: true })); }
      try { i.focus(); } catch (e) {}
    }, 350);
  }
  function playQuery(q) {
    if (!q) { shuffleFav(); return; }
    Promise.resolve().then(function () { return ytSearch(q, '', 1); }).then(function (r) {
      if (r && r.length) { lists.x60 = r.slice(0, 20); P('x60', 0); } else openSearch(q);
    }).catch(function () { openSearch(q); });
  }
  function openShared(text) {
    var p = parse(text); if (!p) return;
    if (p.t === 'video') { try { vAdd(p.id); } catch (e) { openSearch(''); } }
    else if (p.t === 'list') {
      try { impOpen(); setTimeout(function () { var i = document.getElementById('iu'); if (i) i.value = p.url; }, 250); } catch (e) {}
    } else openSearch(p.q);
  }
  function run(k, a) {
    a = String(a || '');
    if (k === 'share' || k === 'view') return openShared(a);
    if (k === 'shortcut') {
      if (a === 'shuffle') return shuffleFav();
      if (a === 'resume') { try { if (ls.get('last', null)) { resume(); return; } } catch (e) {} return shuffleFav(); }
      if (a === 'search') return openSearch('');
      return;
    }
    if (k === 'search') return playQuery(a.slice(0, 100));
    if (k === 'auto') {
      if (a === 'cmd:resume') { try { if (ls.get('last', null)) { resume(); return; } } catch (e) {} return shuffleFav(); }
      if (a === 'cmd:shuffle') return shuffleFav();
      var m = /^(fav|hist):(\d{1,3})$/.exec(a);
      if (m) playList(m[1] === 'fav' ? favList() : histList(), +m[2]);
    }
  }
  window.loopifyPoll = function () {
    var N = NT(); if (!N || typeof N.takeCmd === 'undefined') return;
    var raw = ''; try { raw = N.takeCmd(); } catch (e) {}
    if (!raw) return;
    var c; try { c = JSON.parse(raw); } catch (e) { return; }
    if (c && c.k) { try { run(String(c.k), c.a); } catch (e) {} }
  };
  [1200, 3500, 8000].forEach(function (ms) { setTimeout(window.loopifyPoll, ms); });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) window.loopifyPoll(); });

  /* ---------- 2. Perpustakaan untuk layar mobil ---------- */
  var lastLib = '';
  function pack(a) { return a.slice(0, 100).map(function (t) { return { t: String(t.title || '').slice(0, 80), a: String(t.artist || '').slice(0, 60) }; }); }
  setInterval(function () {
    var N = NT(); if (!N || typeof N.setLibrary === 'undefined') return;
    try {
      var s = JSON.stringify({ fav: pack(favList()), hist: pack(histList()) });
      if (s !== lastLib) { lastLib = s; N.setLibrary(s); }
    } catch (e) {}
  }, 4000);

  /* ---------- 3. Tanpa jeda antar lagu ---------- */
  var GL = { lat: 0.25, t0: 0, ghost: null, ghostT: 0, forCur: null, pick: null, pre: null, preUrl: '' };
  function killGhost() {
    clearInterval(GL.ghostT);
    if (GL.ghost) { try { GL.ghost.pause(); GL.ghost.removeAttribute('src'); GL.ghost.load(); } catch (e) {} GL.ghost = null; }
  }
  function peek() {
    if (GL.pick && GL.pick.of === cur) return GL.pick;
    var ni = shuf ? Math.floor(Math.random() * q.length) : qi + 1;
    if (!shuf && ni >= q.length) { if (rep === 1) ni = 0; else return null; }
    var n = q[ni];
    if (!n || n.yt || n.radio || (n.rec && !n.url) || (!n.loc && !n.url)) return null;
    return (GL.pick = { n: n, i: ni, of: cur });
  }
  function preload(p) {
    if (p.n.loc || !p.n.url || GL.preUrl === p.n.url) return;
    GL.preUrl = p.n.url;
    try { GL.pre = new Audio(); GL.pre.preload = 'auto'; GL.pre.volume = 0; GL.pre.src = p.n.url; } catch (e) {}
  }
  function startGapless(p) {
    GL.forCur = cur;
    var o = act, g = new Audio(), v0 = o.volume || 1, lead = GL.lat + 0.1;
    killGhost();
    try { g.src = o.currentSrc || o.src; g.currentTime = o.currentTime; g.volume = v0; g.playbackRate = o.playbackRate || 1; g.play().catch(function () {}); } catch (e) {}
    GL.ghost = g;
    GL.t0 = performance.now();
    play(q, p.i);
    var t0 = Date.now();
    GL.ghostT = setInterval(function () {
      var f = (Date.now() - t0) / (lead * 1000 + 250);
      if (f >= 1 || GL.ghost !== g) { killGhost(); return; }
      try { g.volume = Math.max(0, v0 * (1 - f)); } catch (e) {}
    }, 30);
  }
  [A, B].forEach(function (a) {
    a.addEventListener('playing', function () {
      if (!GL.t0) return;
      var m = (performance.now() - GL.t0) / 1000; GL.t0 = 0;
      if (m > 0 && m < 3) GL.lat = Math.min(0.8, Math.max(0.12, GL.lat * 0.7 + m * 0.3));
    });
  });
  setInterval(function () {
    try {
      if (!cfg.gl || (+cfg.cf || 0) > 0) return;       /* crossfade menang kalau dinyalakan */
      var a = act;
      if (!a || !cur || a.paused || cur.yt || cur.radio || (cur.rec && !cur.url) || q.length < 2 || rep === 2 || slEnd === -1) return;
      if (ab && (ab.a != null || ab.b != null)) return;
      var d = a.duration; if (!isFinite(d) || d < 8) return;
      var r = d - a.currentTime, lead = GL.lat + 0.1;
      if (GL.forCur === cur) return;
      if (r < 20 && r > lead + 1) { var p0 = peek(); if (p0) preload(p0); }
      if (r <= lead && r > 0.03) { var p = peek(); if (p) startGapless(p); }
    } catch (e) {}
  }, 50);
})();
}catch(e){console.error('[loopify] extra60.js',e)}

/* ==== extra61.js ==== */
try{
/* v4.45: pemberitahuan singkat (toast) yang benar-benar tampil. Sebelumnya toast() langsung return (mati), jadi pesan seperti
   "Berhenti dalam 30 menit", "Lencana baru", dan pesan error tidak pernah terlihat. Dimuat paling akhir; menimpa toast() dari app.js. */
(function () {
  var el = null, tm = 0, last = '', lastT = 0;
  function mk() {
    if (el && el.isConnected) return el;
    el = document.createElement('div');
    el.id = 'tst61';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    el.setAttribute('aria-atomic', 'true');
    (document.getElementById('app') || document.body).appendChild(el);
    return el;
  }
  window.toast = function (m) {
    try {
      m = String(m == null ? '' : m).replace(/\s+/g, ' ').trim();
      if (!m) return;
      var now = Date.now();
      if (m === last && now - lastT < 1200) return;      /* pesan sama beruntun: cukup sekali */
      last = m; lastT = now;
      var d = mk();
      d.textContent = m.slice(0, 140);                   /* textContent: isi pesan tidak pernah dianggap HTML */
      d.classList.remove('on'); void d.offsetWidth; d.classList.add('on');
      clearTimeout(tm);
      /* lama tampil menyesuaikan panjang pesan: 2,2 dtk (pendek) sampai 6 dtk (panjang) */
      tm = setTimeout(function () { d.classList.remove('on'); }, Math.min(6000, Math.max(2200, 1400 + m.length * 45)));
    } catch (e) {}
  };
})();
}catch(e){console.error('[loopify] extra61.js',e)}

/* ==== extra62.js ==== */
try{
/* Loopify v4.62 - Lirik dari audio yang lebih cerdas (pasangan action=transcribe di api/jiosaavn.js).
   1) Selaraskan waktu: lirik teks biasa (atau yang waktunya cuma perkiraan) dicocokkan kata demi kata dengan hasil Whisper,
      sehingga tiap baris mendapat waktu nyata. Tombol "Selaraskan waktu dengan audio" muncul di panel lirik.
   2) Lirik dari audio untuk lagu yang liriknya tidak ketemu di mana pun: Whisper di server membuat lirik bertimestamp, lalu LLM
      merapikan kata yang salah dengar (jumlah baris dijaga). Hasil di-cache di server, jadi satu lagu cuma diproses sekali.
   3) Lagu YouTube: audio YouTube tidak bisa diambil, jadi server mencari versi lagu yang sama di JioSaavn lewat judul/artis.
      Kalau durasi versi itu beda lebih dari 6 detik dari yang diputar, hasilnya TIDAK dipakai (waktunya pasti meleset).
   Lagu dari perangkat tetap memakai tombol Groq milik sendiri dari extra50.js. Butuh GROQ_API_KEY dan JIOSAAVN_API_URL di Vercel. */
(function(){
  'use strict';
  var FLAG={},busy={};
  try{FLAG=ls.get('ly62',{})||{}}catch(e){}

  /* ---------- teks ---------- */
  function nrm(s){return String(s==null?'':s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim()}
  function tk(s){return nrm(s).replace(/ /g,'')}
  function cleanT(s){return String(s||'').replace(/\(.*?\)|\[.*?\]/g,' ').replace(/\b(official|lyric|lyrics|lirik|video|music|audio|mv|hd|hq|klip|clip|visuali[sz]er)\b/ig,' ').replace(/\s+/g,' ').trim()}
  function guess(t){
    var z=cleanT(t.title).replace(/\s+(feat\.?|ft\.?|featuring)\s+.*$/i,'').trim();
    var m=z.split(/\s[-–—|]\s/);
    if(t.yt&&m.length>1)return{a:m[0].trim(),t:m.slice(1).join(' ').trim()};
    var ar=/^(Lagu Saya|Link kustom|Tidak diketahui|Radio|YouTube)$/i.test(t.artist||'')?'':cleanT(t.artist).replace(/\s*-\s*Topic$/i,'').replace(/\s+(feat\.?|ft\.?)\s+.*$/i,'');
    return{a:ar,t:z};
  }
  function dur(){
    try{var d=act&&act.duration;if(isFinite(d)&&d>0)return d}catch(e){}
    try{if(yp&&yp.getDuration){var y=yp.getDuration();if(y>0)return y}}catch(e){}
    return 0;
  }
  function mmss(t){var cs=Math.max(0,Math.round(t*100)),m=Math.floor(cs/6000),s=(cs%6000)/100;return(m<10?'0':'')+m+':'+(s<10?'0':'')+s.toFixed(2)}
  function info(msg,title){
    return typeof uiConfirm=='function'?uiConfirm(msg,{title:title||'Lirik dari audio',ok:'Mengerti',cancel:'Tutup'}):Promise.resolve();
  }
  function plainLines(L){return String(L||'').split(/\r?\n/).map(function(l){return l.replace(/\[[^\]]*\]/g,'').trim()}).filter(Boolean)}
  function toLrc(a){return a.map(function(x){return'['+mmss(x.t)+']'+x.s}).join('\n')}

  /* ---------- pencocokan kata (selisih satu huruf atau awalan dianggap mirip) ---------- */
  function lev1(a,b){
    if(Math.abs(a.length-b.length)>1)return false;
    var i=0,j=0,d=0;
    while(i<a.length&&j<b.length){
      if(a[i]===b[j]){i++;j++;continue}
      if(++d>1)return false;
      if(a.length===b.length){i++;j++}else if(a.length>b.length)i++;else j++;
    }
    return d+(a.length-i)+(b.length-j)<=1;
  }
  function eq(a,b){
    if(a===b)return 1;
    if(a.length>=4&&b.length>=4){
      if(a.indexOf(b)===0||b.indexOf(a)===0)return .7;
      if(lev1(a,b))return .7;
    }
    return 0;
  }

  /* ---------- penyelarasan: lirik (teks) x kata bertimestamp dari Whisper ----------
     Penjajaran urutan (semi-global: kata ekstra di awal/akhir audio tidak dihukum). Mengembalikan {lines:[{t,s}],ratio} atau null. */
  function align(lines,words){
    var R=[];
    lines.forEach(function(l,li){String(l).split(/\s+/).forEach(function(x){var t=tk(x);if(t)R.push({t:t,li:li})})});
    var W=(words||[]).map(function(w){return{t:tk(w.w),s:+w.s||0}}).filter(function(w){return w.t});
    var n=R.length,m=W.length;
    if(!n||!m||n*m>1500000)return null;
    var C=m+1,S=new Float32Array((n+1)*C),T=new Uint8Array((n+1)*C),GAP=.4;
    for(var i=1;i<=n;i++){
      for(var j=1;j<=m;j++){
        var e=eq(R[i-1].t,W[j-1].t);
        var d=S[(i-1)*C+j-1]+(e?2*e:-1),u=S[(i-1)*C+j]-GAP,l=S[i*C+j-1]-GAP;
        var b=d,tr=1;
        if(u>b){b=u;tr=2}
        if(l>b){b=l;tr=3}
        S[i*C+j]=b;T[i*C+j]=tr;
      }
    }
    var bi=n,bj=m,bs=-1e9;
    for(j=1;j<=m;j++)if(S[n*C+j]>bs){bs=S[n*C+j];bi=n;bj=j}
    for(i=1;i<=n;i++)if(S[i*C+m]>bs){bs=S[i*C+m];bi=i;bj=m}
    var at=new Array(n),hit=0;
    i=bi;j=bj;
    while(i>0&&j>0){
      var t=T[i*C+j];
      if(t===1){if(eq(R[i-1].t,W[j-1].t)){at[i-1]=W[j-1].s;hit++}i--;j--}
      else if(t===2)i--;
      else j--;
    }
    var ratio=hit/n;
    if(ratio<.3)return null;
    var first=new Array(lines.length);
    for(var k=0;k<n;k++){
      if(at[k]!=null&&first[R[k].li]==null)first[R[k].li]=at[k];
    }
    var idx=[];
    first.forEach(function(v,li){if(v!=null)idx.push(li)});
    if(!idx.length)return null;
    var span=idx.length>1?(first[idx[idx.length-1]]-first[idx[0]])/(idx[idx.length-1]-idx[0]):3;
    if(!(span>.5&&span<15))span=3;
    var out=new Array(lines.length);
    for(var q=0;q<lines.length;q++){
      if(first[q]!=null){out[q]=first[q];continue}
      var p=q-1;while(p>=0&&first[p]==null)p--;
      var nx=q+1;while(nx<lines.length&&first[nx]==null)nx++;
      if(p>=0&&nx<lines.length)out[q]=first[p]+(first[nx]-first[p])*(q-p)/(nx-p);
      else if(p>=0)out[q]=first[p]+span*(q-p);
      else out[q]=Math.max(0,first[nx]-span*(nx-q));
    }
    for(q=1;q<out.length;q++)if(out[q]<=out[q-1])out[q]=out[q-1]+.05;
    return{ratio:ratio,lines:lines.map(function(s,i){return{t:out[i],s:s}})};
  }

  /* ---------- baris lirik dari hasil transkripsi ---------- */
  function linesFromSegments(segs,fixed,words){
    var out=[],rep=0,prev='';
    (segs||[]).forEach(function(s,i){
      var txt=String((fixed&&fixed[i])||s.t||'').trim();
      if(txt.length<2)return;
      var k=nrm(txt);
      rep=k===prev?rep+1:0;prev=k;
      if(rep>=2)return;                       /* ulangan identik berkali-kali = halusinasi Whisper */
      out.push({t:+s.s||0,s:txt});
    });
    if(out.length||!words||!words.length)return out;
    var cur2=null,last=0;
    words.forEach(function(w){
      if(!cur2||w.s-last>.9||cur2.n>=9){cur2={t:w.s,s:'',n:0};out.push(cur2)}
      cur2.s+=(cur2.s?' ':'')+w.w;cur2.n++;last=w.e||w.s;
    });
    return out.map(function(x){return{t:x.t,s:x.s}});
  }

  /* ---------- panggilan ke server ---------- */
  function eligible(t){return!!t&&!t.radio&&!t.loc&&!!(t.jid||guess(t).t)}
  async function remote(t,fix){
    var g=guess(t),e=encodeURIComponent;
    var qs='action=transcribe'+(t.jid?'&id='+e(t.jid):'')+'&t='+e(g.t)+'&a='+e(g.a)+(fix?'&fix=1':'');
    var c=new AbortController(),tm=setTimeout(function(){c.abort()},58000);
    try{
      var r=await fetch('/api/jiosaavn?'+qs,{signal:c.signal}),j=null;
      try{j=await r.json()}catch(e2){}
      if(!r.ok){var er=new Error((j&&j.error)||('HTTP '+r.status));er.code=(j&&j.code)||r.status;throw er}
      return j;
    }finally{clearTimeout(tm)}
  }
  function errMsg(e){
    var c=e&&e.code;
    if(c==='nokey'||c===501)return'Fitur ini belum aktif di server (GROQ_API_KEY atau JIOSAAVN_API_URL belum diatur).';
    if(c==='noaudio'||c===404)return'Versi audio lagu ini tidak ditemukan di sumber, jadi tidak bisa dibaca.';
    if(c==='big'||c===413)return'File audio terlalu besar untuk diproses.';
    if(c==='groq429'||c==='rl'||c===429)return'Batas pemakaian layanan tercapai. Coba lagi beberapa menit lagi.';
    if(e&&e.name==='AbortError')return'Server terlalu lama membalas. Coba lagi.';
    return'Gagal membaca audio. Periksa koneksi internet lalu coba lagi.';
  }
  function redraw(t){try{if(cur&&t&&cur.id==t.id&&(pm||krOn()))rp()}catch(e){}}
  function estimated(t){try{return!!(ls.get('ly50e',{})||{})[t.id]}catch(e){return false}}

  window.x62Reset=function(id){delete FLAG[id];ls.set('ly62',FLAG)};
  window.ly62=async function(mode){
    var t=cur;
    if(!t||busy[t.id]||!eligible(t))return;
    busy[t.id]=1;
    if(mode==='t')lyS[t.id]='load';
    redraw(t);
    try{
      var L=lyc[t.id],j=await remote(t,mode==='t'),d=dur();
      if(d>30&&j.duration>30&&Math.abs(d-j.duration)>6){
        if(mode==='t')lyS[t.id]='none';
        await info('Versi audio di sumber berdurasi '+Math.round(j.duration)+' detik, sedangkan lagu ini '+Math.round(d)+' detik. Waktu lirik pasti meleset, jadi hasilnya tidak dipakai.');
        return;
      }
      var arr;
      if(mode==='a'){
        var al=align(plainLines(L),j.words);
        if(!al){await info('Lirik dan audio terlalu berbeda (kurang dari 30% kata cocok), jadi waktunya tidak dipakai. Mungkin lirik ini milik lagu lain.');return}
        arr=al.lines;FLAG[t.id]='a';
      }else{
        arr=linesFromSegments(j.segments,j.fixed,j.words);
        if(!arr.length){lyS[t.id]='none';await info('Tidak ada suara yang terbaca dari lagu ini.');return}
        FLAG[t.id]=j.fixed?'tf':'t';
      }
      lyc[t.id]=toLrc(arr);
      var k=Object.keys(lyc);if(k.length>150)k.slice(0,k.length-150).forEach(function(x){delete lyc[x]});
      ls.set('ly',lyc);ls.set('ly62',FLAG);
      try{var E=ls.get('ly50e',{})||{};if(E[t.id]){delete E[t.id];ls.set('ly50e',E)}}catch(e3){}
      lyS[t.id]='ok';delete ly2[t.id];lyI=-1;
    }catch(e){
      if(mode==='t'&&lyS[t.id]==='load')lyS[t.id]='none';
      await info(errMsg(e));
    }finally{
      busy[t.id]=0;redraw(t);
    }
  };

  /* ---------- panel lirik: catatan + tombol ---------- */
  function btn(mode,label,hint){
    return'<div class="ly50a"><button class="btn g" onclick="ly62(\''+mode+'\')">'+label+'</button><small>'+hint+'</small></div>';
  }
  if(typeof lyHtml=='function'){
    var _lh=lyHtml;
    lyHtml=function(t,L){
      var h=_lh(t,L);
      try{
        if(!t)return h;
        var f=FLAG[t.id],note='';
        if(busy[t.id])note='Membaca audio di server… ini bisa makan waktu setengah menit.';
        else if(f==='a'&&L&&isLrc(L))note='Waktu lirik diselaraskan dengan audio (Whisper).';
        else if(f==='tf'&&L&&isLrc(L))note='Dibuat otomatis dari audio lalu dirapikan AI. Mungkin masih ada kata yang salah dengar.';
        else if(f==='t'&&L&&isLrc(L))note='Dibuat otomatis dari audio (AI). Mungkin ada kata yang salah dengar.';
        if(note){h=h.replace(/<div class="ly50n">[^<]*<\/div>/,'');return'<div class="ly50n">'+note+'</div>'+h}
        if(eligible(t)){
          if(/Lirik belum tersedia/.test(h))h+=btn('t','✨ Buat lirik dari audio','Whisper (AI) di server membaca suaranya. Hasil disimpan dan dipakai bersama.');
          else if(L&&(!isLrc(L)||estimated(t)))h+=btn('a','🎯 Selaraskan waktu dengan audio','Waktu tiap baris dicocokkan dengan suara aslinya, bukan perkiraan.');
        }
      }catch(e){}
      return h;
    };
  }
  window.__ly62={align:align,linesFromSegments:linesFromSegments,toLrc:toLrc,lev1:lev1};
})();
}catch(e){console.error('[loopify] extra62.js',e)}

/* ==== extra63.js ==== */
try{
/* Loopify v4.63 - Pencarian rapi seperti Spotify: daftar dari katalog lagu (Deezer), diputar lewat versi YouTube yang tepat.
   1) Hasil pencarian: judul + artis + cover + durasi dari katalog (/api/artist?dsearch=), bukan judul video mentah.
      Hasil YouTube yang menggandakan lagu katalog, atau berupa cover/live/remix yang tidak diminta, disaring dan dibatasi.
      Kalau katalog kosong/gagal (lagu indie, offline), hasil YouTube tampil seperti biasa.
   2) Saat lagu katalog diputar, versi YouTube-nya dipilih dengan skor: judul mirip, artis cocok, channel "Artis - Topic",
      durasi hampir sama dengan katalog (selisih <= 3 detik), dan bukan cover/live/remix. Tidak ada yang cukup cocok: jatuh ke cara lama.
   Dimuat setelah extra62.js. Mati lewat cfg.dz63 = false. */
(function(){
  'use strict';
  function on(){return cfg.dz63!==false}
  var CAT={},RAW={},LIST={},NOISE=/\b(cover|live|remix|acoustic|akustik|karaoke|instrumental|sped up|slowed|nightcore|reverb|8d|lofi|lo-fi|tribute|reaction|piano version)\b/i;

  /* ---------- teks ---------- */
  function nrm(s){return String(s==null?'':s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim()}
  function cleanT(s){return String(s||'').replace(/\(.*?\)|\[.*?\]/g,' ').replace(/\s+(feat\.?|ft\.?|featuring)\s+.*$/i,' ').replace(/\s+/g,' ').trim()}
  function toks(s){return nrm(s).split(' ').filter(Boolean)}
  function sim(a,b){
    var x=toks(a),y=toks(b);if(!x.length||!y.length)return 0;
    var m={},u={},n=0;
    y.forEach(function(w){m[w]=1;u[w]=1});
    x.forEach(function(w){if(m[w])n++;u[w]=1});
    return n/Object.keys(u).length;
  }
  /* nama artis dinormalkan: "Tulus Official", "Tulus - Topic", "Tulus & Band", "Tulus x Raisa" -> "tulus" */
  function artistN(a){return nrm(String(a||'').replace(/\s*-\s*Topic$/i,'').split(/,|&|\bfeat\b|\bft\b|\bx\b/i)[0].replace(/\b(official|topic|vevo|channel|records?|entertainment)\b/ig,' '))}
  function key(t,a){return nrm(cleanT(t))+'|'+artistN(a)}
  /* lagu yang sama? judul hampir sama (>=0,8) dan artis cocok; kalau judul hampir persis (>=0,9) dan pencarian menyebut nama artisnya,
     artis yang beda/cuma nama channel diabaikan (upload ulang) */
  function isDup(t,c,q){
    var ts=sim(cleanT(t.title),cleanT(c.title));
    if(ts<.8)return false;
    if(sim(artistN(t.artist),artistN(c.artist))>=.5)return true;
    if(ts>=.9&&q){
      var qt=toks(q),ca=toks(artistN(c.artist)).filter(function(w){return w.length>=3});
      if(ca.length&&ca.some(function(w){return qt.indexOf(w)>=0}))return true;
    }
    return false;
  }
  function dupIn(list,t,q){for(var i=0;i<list.length;i++){if(isDup(t,list[i],q))return true}return false}

  /* ---------- katalog ---------- */
  function mk(x){
    return{id:'d'+x.id,dz:1,did:x.id,rec:1,title:String(x.title||'').slice(0,200),artist:String(x.artist||'Tidak diketahui').slice(0,100),
      img:x.img||'',dalb:x.album||'',dur:+x.d||0,pop:+x.r||0,h:hh(x.title||x.id)};
  }
  function cat(s){
    var k=String(s).trim().toLowerCase();
    if(CAT[k])return CAT[k];
    var ks=Object.keys(CAT);if(ks.length>40)delete CAT[ks[0]];
    return CAT[k]=fetch('/api/artist?dsearch='+encodeURIComponent(s)).then(function(r){return r.ok?r.json():[]})
      .then(function(a){return Array.isArray(a)?a.filter(function(x){return x&&x.id&&x.title}).map(mk):[]}).catch(function(){return[]});
  }

  /* ---------- hasil pencarian: katalog dulu ---------- */
  if(typeof srch=='function'){
    var _sr=srch;
    srch=async function(s){
      if(!on()||cfg.src==='radio')return _sr(s);
      var p=cat(s),ie=null,k=String(s).trim().toLowerCase();
      var inner=Promise.resolve().then(function(){return _sr(s)}).catch(function(e){ie=e;return[]});
      var all=LIST[k]=Promise.all([p,inner]).then(function(r){
        var a=r[0],b=r[1];
        if(!a.length)return b||[];
        var seen={};
        return a.concat((b||[]).filter(function(t){return t&&!seen[key(t.title,t.artist)]&&!dupIn(a,t,s)})).slice(0,25);
      });
      var ks=Object.keys(LIST);if(ks.length>40)delete LIST[ks[0]];
      var out=await all;
      if(!out.length&&ie)throw ie;
      return out;
    };
  }
  /* hasil video YouTube di halaman pencarian: buang duplikat lagu katalog dan cover/live/remix yang tidak diminta */
  if(typeof ytSearch=='function'){
    var _ys=ytSearch;
    ytSearch=async function(s,o,m){
      var r=await _ys(s,o,m);
      try{
        if(!on()||m!=2||typeof lq!='string'||String(s).trim()!==lq.trim()||cfg.src==='radio')return r;
        var kk=String(s).trim().toLowerCase();
        var c=await (LIST[kk]||cat(s)).catch(function(){return[]});   /* gabungan Deezer + JioSaavn untuk kata kunci ini */
        if(c.length<3)return r;
        var asked=NOISE.test(s);
        var out=(r||[]).filter(function(v){
          if(!v)return false;
          if(v.se)return true;                                   /* track dari album/video panjang: biarkan */
          if(NOISE.test(v.title))return asked;                   /* cover/live/remix: dibuang kecuali memang diminta di pencarian */
          return !dupIn(c,v,s);
        });
        return out.slice(0,8);
      }catch(e){return r}
    };
  }

  /* ---------- pilih versi YouTube yang tepat ---------- */
  function yraw(q){
    if(RAW[q])return RAW[q];
    var ks=Object.keys(RAW);if(ks.length>40)delete RAW[ks[0]];
    return RAW[q]=fetch('/api/yt-music?q='+encodeURIComponent(q)+'&songs=1').then(function(r){
      if(!r.ok){delete RAW[q];throw new Error('yt '+r.status)}
      return r.json();
    }).then(function(a){return Array.isArray(a)?a:[]}).catch(function(e){delete RAW[q];throw e});
  }
  function score(x,t){
    var tt=cleanT(t.title),ts=sim(cleanT(x.title),tt);
    if(ts<.5)return-9;
    var s=ts*2;
    var an=toks(String(t.artist||'').replace(/,|&/g,' ')).filter(function(w){return w.length>=3});
    var hay=' '+nrm((x.artist||'')+' '+(x.title||''))+' ';
    if(an.some(function(w){return hay.indexOf(' '+w+' ')>=0}))s+=1;
    if(x.tp)s+=.8;
    if(x.d&&t.dur){var df=Math.abs(x.d-t.dur);s+=df<=3?1.2:df<=8?.4:df>=20?-2:0}
    if(NOISE.test(x.title||'')&&!NOISE.test(t.title||''))s-=2.5;
    return s;
  }
  function pickBest(items,t){
    var best=null,bs=-9;
    (items||[]).forEach(function(x){if(!x||!x.id)return;var s=score(x,t);if(s>bs){bs=s;best=x}});
    return bs>=1.8?best:null;
  }
  if(typeof resolveRec=='function'){
    var _rr=resolveRec;
    resolveRec=async function(t){
      if(on()&&t&&t.dz&&!t.url&&!t.vid){
        try{
          var q=(t.artist&&!/^Tidak diketahui$/i.test(t.artist)?t.artist+' ':'')+cleanT(t.title);
          var v=pickBest(await yraw(q),t);
          if(v){Object.assign(t,{yt:1,vid:v.id,img:t.img||('https://i.ytimg.com/vi/'+v.id+'/mqdefault.jpg'),rec:0,nf:0});return true}
        }catch(e){}
      }
      return _rr(t);
    };
  }
  window.__dz63={score:score,pickBest:pickBest,key:key,sim:sim,mk:mk,isDup:isDup,artistN:artistN};
})();
}catch(e){console.error('[loopify] extra63.js',e)}

/* ==== extra64.js ==== */
try{
/* Loopify v4.54 - Penjelasan singkat SEBELUM Android meminta izin (khusus APK).
   Tiap penjelasan muncul sekali saja per jenis izin (disimpan di ls 'pw64'); menekan Batal tidak meminta izin apa pun.
   Dimuat SESUDAH extra38 / extra52 / extra56 karena membungkus fungsi mereka. */
(function(){
  'use strict';
  var N=window.LoopifyNative;
  if(!N||typeof uiConfirm!=='function')return;

  var TXT={
    audio:['Izin membaca musik','Loopify perlu membaca file audio di HP ini untuk menemukan lagu yang sudah kamu simpan. File hanya dibaca di perangkat dan tidak diunggah ke mana pun.'],
    notif:['Beberapa izin notifikasi','Android akan meminta izin satu per satu: notifikasi (kontrol pemutar dan lirik), akses notifikasi (supaya pil lirik tidak menimpa notifikasi masuk; isi notifikasi tidak dibaca), dan layar penuh saat HP terkunci. Menolak satu izin hanya mematikan fitur yang terkait.'],
    ovl:['Tampil di atas aplikasi lain','Lirik mengambang butuh izin ini agar pil lirik kecil bisa muncul di atas game dan aplikasi lain. Layarmu tidak direkam.'],
    lkf:['Layar kunci lirik penuh','Android 14+ meminta izin menampilkan layar penuh saat HP terkunci. Dipakai hanya untuk menampilkan lirik dan kontrol pemutar.']
  };

  function seen(k){var o=ls.get('pw64',{});return !!(o&&o[k])}
  function mark(k){var o=ls.get('pw64',{});if(!o||typeof o!=='object')o={};o[k]=1;ls.set('pw64',o)}

  /* tampilkan penjelasan sekali; lanjut hanya kalau pengguna menekan Lanjut */
  function ask(k,go){
    if(seen(k)){go();return}
    uiConfirm(TXT[k][1],{title:TXT[k][0],ok:'Lanjut',cancel:'Batal',icon:'🔒'}).then(function(y){
      if(y){mark(k);go()}
    }).catch(function(){go()});
  }

  /* 1) Pindai musik: hanya kalau izin audio belum ada */
  var _scan=window.x38Scan;
  if(typeof _scan==='function'){
    window.x38Scan=function(){
      var has=false;try{has=N.hasAudio()}catch(e){}
      if(has){_scan();return}
      ask('audio',function(){_scan()});
    };
  }

  /* 2) Izin notifikasi (satu alur berurutan di Pengaturan) */
  var _ng=window.x56Ng;
  if(typeof _ng==='function'){
    window.x56Ng=function(){ask('notif',function(){_ng()})};
  }

  /* 3) Saklar Pengaturan yang memicu izin sistem: hanya saat dinyalakan, bukan dimatikan */
  if(typeof cfgTg==='function'){
    var _t=cfgTg;
    cfgTg=function(k){
      if((k==='ovl'||k==='lkf')&&!(typeof cfg!=='undefined'&&cfg[k])&&!seen(k)){
        ask(k,function(){_t(k)});
        return;
      }
      return _t(k);
    };
  }
})();
}catch(e){console.error('[loopify] extra64.js',e)}

/* ==== extra65.js ==== */
try{
/* Loopify v4.54 - ganti emoji/simbol di tombol, chip, dan pintasan dengan ikon garis (gaya sama dengan navigasi bawah).
   Hanya menyentuh .btn .chip .sp-i .ib .obe dan sampul lagu bawaan (.rw img); teks lain tidak diubah. Aman dijalankan berulang (tidak mengubah yang sudah bersih). */
(function(){
  'use strict';
  var A='fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  function svg(d,n){return '<svg class="x65i" width="'+(n||18)+'" height="'+(n||18)+'" viewBox="0 0 24 24" '+A+' aria-hidden="true">'+d+'</svg>'}
  var D={
    play:'<path d="M7 4l13 8-13 8z" fill="currentColor"/>',
    car:'<path d="M5 17h14M6 17l1-6h10l1 6M7.5 11L9 7h6l1.5 4"/><circle cx="8" cy="17" r="1.6"/><circle cx="16" cy="17" r="1.6"/>',
    moon:'<path d="M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z"/>',
    award:'<circle cx="12" cy="9" r="5"/><path d="M9 13.5L7.5 21l4.5-2.5 4.5 2.5L15 13.5"/>',
    image:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="M4 18l5-5 4 4 3-3 4 4"/>',
    pencil:'<path d="M4 20l1-4L16.5 4.5a2 2 0 013 3L8 19z"/>',
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/>',
    heart:'<path d="M20.8 5.6a5 5 0 00-7.1 0L12 7.3l-1.7-1.7a5 5 0 00-7.1 7.1l1.7 1.7L12 21.5l7.1-7.1 1.7-1.7a5 5 0 000-7.1z" fill="currentColor"/>',
    shuffle:'<path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',
    trend:'<path d="M7 17L17 7M8 7h9v9"/>',
    user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0116 0"/>',
    check:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/>'
  };
  var BTN={'▶':'play','🚗':'car','😴':'moon','🏅':'award','🖼':'image','✎':'pencil'};
  var SPI={'♥':'heart','⤮':'shuffle','↗':'trend','▶':'play'};
  var IB={'☀':'sun','🌙':'moon','⚙':'gear','🚗':'car','👤':'user','☑':'check'};
  var EM='(?:[\\u{1F000}-\\u{1FAFF}\\u{2600}-\\u{27BF}\\u{2B50}])\\uFE0F?(?:\\u200D[\\u{1F000}-\\u{1FAFF}\\u2640\\u2642\\u2695-\\u2708]\\uFE0F?)*';
  var RE_ALL=new RegExp(EM+'\\s*','gu');
  var RE_LEAD=new RegExp('^\\s*(▶|'+EM+')\\s*','u');

  function textNodes(el){
    var o=[],n=el.firstChild;
    for(;n;n=n.nextSibling)if(n.nodeType===3)o.push(n);
    return o;
  }
  function fixBtn(b){
    var t=b.firstChild;
    if(!t||t.nodeType!==3)return;
    var m=t.nodeValue.match(RE_LEAD);
    if(!m)return;
    var k=BTN[m[1].replace(/\uFE0F/g,'')];
    t.nodeValue=t.nodeValue.slice(m[0].length);
    textNodes(b).forEach(function(n){n.nodeValue=n.nodeValue.replace(RE_ALL,'')});
    if(k)b.insertAdjacentHTML('afterbegin',svg(D[k]));
  }
  function fixChip(c){
    textNodes(c).forEach(function(n){
      if(RE_ALL.test(n.nodeValue)){RE_ALL.lastIndex=0;n.nodeValue=n.nodeValue.replace(RE_ALL,'').replace(/^\s+/,'')}
      RE_ALL.lastIndex=0;
    });
  }
  function fixIcon(el,map,size){
    var s=el.textContent.trim();
    if(el.children.length||!map[s])return;
    el.innerHTML=svg(D[map[s]],size);
  }
  function fixObe(e){
    if(e.querySelector('img'))return;
    var s=e.textContent.trim();
    if(!s)return;
    e.innerHTML='<img class="x65logo" src="icon-192.png" alt="" onerror="this.style.display=\'none\'">';
  }
  /* sampul lagu tanpa gambar: petak netral dengan huruf awal judul (bukan ikon not yang sama untuk semua) */
  function fixThumb(img){
    var s=img.getAttribute('src')||'';
    if(s.indexOf('data:image/svg+xml')!==0||s.indexOf('M40%2070V32')<0)return;
    var par=img.parentElement,b=par&&par.querySelector('.pt,b,strong,h2,h3'),t=((b&&b.textContent)||img.alt||'').trim();
    if(!t&&img.closest('.disc')){var pt=document.querySelector('#pl .pt');if(pt)t=pt.textContent.trim()}
    if(!t){try{if(typeof cur!=='undefined'&&cur&&cur.title)t=String(cur.title)}catch(e){}}
    var ch=(t.match(/[A-Za-z0-9]/)||['\u266A'])[0].toUpperCase(),h=0,i;
    for(i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))%360;
    img.src='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="hsl('+h+',16%,22%)"/><text x="50" y="50" dy=".35em" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="700" font-size="36" fill="hsl('+h+',28%,78%)">'+ch+'</text></svg>');
  }
  function scan(root){
    var q=(root||document).querySelectorAll('.btn,.chip,.sp-i,.ib,.obe,img[src^="data:image/svg+xml"],.ov button,.ov span,.ov i,.hd button,.wr-c b'),i,e;
    for(i=0;i<q.length;i++){
      e=q[i];
      if(e.tagName==='IMG')fixThumb(e);
      else if(e.tagName==='B'&&e.parentElement&&e.parentElement.classList.contains('wr-c')){if(e.textContent.trim()==='Loopify Wrapped')e.textContent='Rekap Dengar'}
      else if(e.classList.contains('obe'))fixObe(e);
      else if(e.classList.contains('sp-i'))fixIcon(e,SPI,20);
      else if(e.classList.contains('ib')||(!e.children.length&&IB[e.textContent.trim()]))fixIcon(e,IB,20);
      else if(e.classList.contains('chip'))fixChip(e);
      else if(e.classList.contains('btn'))fixBtn(e);
    }
  }
  var pend=0;
  function later(){if(pend)return;pend=1;requestAnimationFrame(function(){pend=0;try{scan(document.body)}catch(e){}})}
  try{
    new MutationObserver(later).observe(document.body,{childList:true,subtree:true,characterData:true});
    scan(document.body);
  }catch(e){}
})();
}catch(e){console.error('[loopify] extra65.js',e)}

/* ==== extra67.js ==== */
try{
/* Loopify v4.67 - Pemutar lebih mirip Spotify (pasangan extra67.css). Dimuat setelah extra65.js.
   1) Layar pemutar tidak dirender ulang tiap play/pause (cover tidak berkedip, scroll lirik tidak lompat).
   2) Tombol Sebelumnya: lagu sudah lewat 3 detik -> mulai dari awal dulu.
   3) Shuffle: tidak mengulang lagu sampai semua terputar, Sebelumnya mundur ke lagu yang tadi diputar.
   4) Slider progres: waktu berubah saat digeser, lompat baru saat jari dilepas.
   5) Lirik: auto-scroll berhenti sebentar saat disentuh, baris yang sudah lewat lebih terang,
      geser sinkron lirik per lagu (-/+ 0,5 dtk), lirik dicari begitu lagu mulai.
   6) Warna latar pemutar + mini player diambil dari warna dominan cover.
   8) Baris tombol aksi dirapikan (Unduh, EQ, Antrean + tombol ...), badge "1" pada ulangi satu lagu. */
(function(){
  'use strict';
  if(window.__x67)return;window.__x67=1;

  var Q=function(s,r){return (r||document).querySelector(s)};
  var QA=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var moreOpen=false,drag=0,dragVal=0,ppFlag=0,HOLD=0,lastMark=-9;
  var OFF={};try{OFF=ls.get('ly67o',{})||{}}catch(e){}

  /* ---------- 1. Jangan render ulang seluruh layar pemutar saat hanya play/pause ---------- */
  function keyOf(){
    try{
      var t=cur;if(!t)return'';
      var L=lyc[t.id],ly=(pm||krOn())?((L?L.length:0)+':'+lyS[t.id]):'';
      return [t.id,t.title,t.artist,t.img,pm?1:0,(typeof vsh!=='undefined'&&vsh)?1:0,shuf?1:0,rep,isF(t)?1:0,rate,slEnd?1:0,
        ab.a!=null?1:0,ab.b!=null?1:0,t.off?1:0,t.loc?1:0,typeof ytTab!=='undefined'?ytTab:'',krOn()?1:0,ly].join('|');
    }catch(e){return'x'+Math.random()}
  }
  function canPatch(){
    var pl=Q('#pl');
    if(!cur||!pl||!pl.firstElementChild||pl.firstElementChild.className!=='x67m')return false;
    if(cur.yt&&typeof vsh!=='undefined'&&vsh)return false;
    if(!Q('#sk',pl)||!Q('.ctl .m',pl))return false;
    return pl.getAttribute('data-x67')===keyOf();
  }
  function patchPlay(){
    var h=ic(!act.paused?'pause':'play',30,1);
    QA('#pl .ctl .m,#kr .ctl .m').forEach(function(b){b.innerHTML=h});
    try{tick()}catch(e){}
  }
  var _mst=mst;
  mst=function(){ppFlag=1;Promise.resolve().then(function(){ppFlag=0});return _mst.apply(this,arguments)};
  var _rp=rp;
  rp=function(){
    if(ppFlag){ppFlag=0;try{if(canPatch()){patchPlay();return}}catch(e){}}
    var r=_rp.apply(this,arguments);
    try{decorate()}catch(e){console.error('[x67]',e)}
    return r;
  };

  function decorate(){
    var pl=Q('#pl');if(!pl||!cur)return;
    if(!pl.firstElementChild||pl.firstElementChild.className!=='x67m'){
      var mk=document.createElement('i');mk.className='x67m';mk.hidden=true;pl.insertBefore(mk,pl.firstChild);
    }
    pl.setAttribute('data-x67',keyOf());
    lastMark=-9;
    try{bindSeek()}catch(e){}
    try{tidyAct()}catch(e){}
    try{repBadge()}catch(e){}
    try{lyricTools()}catch(e){}
  }

  /* ---------- 2 + 3. Sebelumnya & shuffle ---------- */
  var S={played:{},hist:[],fut:[],snap:null};
  function idOf(t){return t&&t.id!=null?String(t.id):null}
  function idxOfId(id){for(var i=0;i<q.length;i++)if(idOf(q[i])===id)return i;return -1}
  function syncQ(){
    var ids={},n=0,ov=0;
    q.forEach(function(t){var id=idOf(t);if(id!=null){n++;if(S.snap&&S.snap[id])ov++;ids[id]=1}});
    if(!S.snap||(n&&ov<n*0.6)){S.played={};S.hist=[];S.fut=[]}
    S.snap=ids;
  }
  function land(idx,orig){
    var n=q.length;qi=(idx-1+n)%n;
    var sv=shuf;shuf=0;
    try{return orig.call(null,1)}finally{shuf=sv}
  }
  function shufMove(dir,orig){
    syncQ();
    var curId=idOf(cur),id,i;
    if(dir<0){
      while(S.hist.length){
        id=S.hist.pop();i=idxOfId(id);
        if(i>=0&&id!==curId){if(curId)S.fut.push(curId);return land(i,orig)}
      }
      try{act.currentTime=0}catch(e){}
      return;
    }
    if(curId){S.played[curId]=1;if(S.hist[S.hist.length-1]!==curId)S.hist.push(curId);if(S.hist.length>200)S.hist.shift()}
    while(S.fut.length){id=S.fut.pop();i=idxOfId(id);if(i>=0&&id!==curId)return land(i,orig)}
    var cand=[];
    for(i=0;i<q.length;i++){var k=idOf(q[i]);if(i!==qi&&!(k!=null&&S.played[k]))cand.push(i)}
    if(!cand.length){
      S.played={};if(curId)S.played[curId]=1;
      for(i=0;i<q.length;i++)if(i!==qi)cand.push(i);
    }
    if(!cand.length)return orig.call(null,1);
    return land(cand[Math.floor(Math.random()*cand.length)],orig);
  }
  var _nxt=nxt;
  nxt=function(d){
    var dir=d===undefined?1:d;
    if(dir===-1&&cur&&!cur.radio){
      var t=act&&act.currentTime;
      if(isFinite(t)&&t>3){try{act.currentTime=0}catch(e){}return}
    }
    if(shuf&&q.length>1&&(dir===1||dir===-1))return shufMove(dir,_nxt);
    return _nxt.apply(this,arguments);
  };

  /* ---------- 4. Slider progres ---------- */
  function restoreDrag(){
    if(!drag)return;
    var s=Q('#sk');if(!s)return;
    s.value=dragVal;s.style.setProperty('--pg',dragVal/10+'%');
    var d=act&&act.duration,ct=Q('#ct');
    if(ct&&isFinite(d))ct.textContent=f2(dragVal/1000*d);
  }
  function bindSeek(){
    var s=Q('#sk');if(!s||s._x67)return;s._x67=1;
    s.removeAttribute('oninput');
    s.addEventListener('input',function(){
      drag=1;dragVal=+s.value;restoreDrag();
    });
    var commit=function(){
      if(!drag)return;drag=0;
      var d=act&&act.duration;
      if(isFinite(d)&&d>0){try{act.currentTime=(+s.value)/1000*d}catch(e){}}
      lyI=-1;try{syncLy(act)}catch(e){}
    };
    s.addEventListener('change',commit);
    ['pointerup','touchend','mouseup','pointercancel','touchcancel'].forEach(function(ev){
      s.addEventListener(ev,function(){setTimeout(commit,30)});
    });
  }
  [A,B].forEach(function(a){a.addEventListener('timeupdate',restoreDrag)});
  var _tick=tick;
  tick=function(){var r=_tick.apply(this,arguments);restoreDrag();return r};

  /* ---------- 5. Lirik ---------- */
  /* 5a. auto-scroll berhenti ~3,5 dtk setelah lirik disentuh / di-scroll */
  ['touchstart','touchmove','wheel','pointerdown'].forEach(function(ev){
    document.addEventListener(ev,function(e){
      var t=e.target;if(t&&t.closest&&t.closest('.lyr'))HOLD=Date.now()+3500;
    },{passive:true,capture:true});
  });
  if(typeof Element.prototype.scrollTo==='function'&&!Element.prototype.__x67st){
    var _st=Element.prototype.scrollTo;
    Element.prototype.scrollTo=function(){
      if(this.classList&&this.classList.contains('lyr')&&Date.now()<HOLD)return;
      return _st.apply(this,arguments);
    };
    Element.prototype.__x67st=1;
  }
  var _lg=lyGo;
  lyGo=function(){HOLD=0;return _lg.apply(this,arguments)};

  /* 5b. geser sinkron per lagu: waktu baris dihitung ulang di alOf (dipakai pemutar dan layar penuh) */
  window.x67Reset=function(id){delete OFF[id];try{ls.set('ly67o',OFF)}catch(e){}};
  var _alOf=alOf;
  alOf=function(t){
    var a=_alOf.apply(this,arguments);
    if(!a||!t)return a;
    var off=OFF[t.id]||0,i;
    if(a._o===undefined){for(i=0;i<a.length;i++)a[i]._t0=a[i].t;a._o=0}
    if(a._o!==off){for(i=0;i<a.length;i++)a[i].t=a[i]._t0+off;a._o=off}
    return a;
  };
  function lyricTools(){
    var pl=Q('#pl');if(!pl||!pm||!cur)return;
    var lyr=Q('.lyr[data-ly]',pl);if(!lyr||Q('.x67s',pl))return;
    var bar=document.createElement('div');bar.className='x67s';
    bar.innerHTML='<button type="button" data-d="-0.5" aria-label="Lirik lebih cepat">\u2212</button><span>Sinkron lirik <b></b></span><button type="button" data-d="0.5" aria-label="Lirik lebih lambat">+</button>';
    lyr.insertAdjacentElement('afterend',bar);
    var lab=Q('b',bar);
    function paint(){var v=OFF[cur.id]||0;lab.textContent=(v>0?'+':v<0?'\u2212':'')+Math.abs(v).toFixed(1).replace('.',',')+'s'}
    paint();
    bar.addEventListener('click',function(e){
      var b=e.target.closest('button[data-d]');if(!b||!cur)return;
      var v=Math.round(((OFF[cur.id]||0)+parseFloat(b.getAttribute('data-d')))*10)/10;
      v=Math.max(-10,Math.min(10,v));
      if(v)OFF[cur.id]=v;else delete OFF[cur.id];
      var k=Object.keys(OFF);if(k.length>150)k.slice(0,k.length-150).forEach(function(x){delete OFF[x]});
      try{ls.set('ly67o',OFF)}catch(x){}
      paint();lastMark=-9;lyI=-1;
      try{syncLy(act)}catch(x){}
    });
  }

  /* 5c. baris yang sudah lewat lebih terang daripada yang belum */
  function mark(){
    QA('#pl .lyr p[data-i],#kr .lyr p[data-i]').forEach(function(p){p.classList.toggle('pst',+p.dataset.i<lyI)});
  }
  var _sy=syncLy;
  syncLy=function(a){
    var r=_sy.apply(this,arguments);
    try{if(cur&&a===act&&lyI!==lastMark){lastMark=lyI;mark()}}catch(e){}
    return r;
  };
  var _kr=krRender;
  krRender=function(){var r=_kr.apply(this,arguments);lastMark=-9;return r};

  /* 5d. lirik dicari begitu lagu mulai (bukan menunggu tab Lirik dibuka) */
  function prefetch(){
    try{if(cur&&!cur.radio&&!lyc[cur.id]&&typeof fetchLy==='function')fetchLy(cur)}catch(e){}
  }
  var _play=play;
  play=function(){var r=_play.apply(this,arguments);setTimeout(prefetch,300);return r};
  var _playV=playV;
  playV=function(){var r=_playV.apply(this,arguments);setTimeout(prefetch,600);return r};

  /* ---------- 6. Warna dominan cover ---------- */
  function domColor(img){
    var c=document.createElement('canvas');c.width=c.height=24;
    var x=c.getContext('2d');x.drawImage(img,0,0,24,24);
    var d=x.getImageData(0,0,24,24).data,Bk=[],k,tr=0,tg=0,tb=0,tn=0;
    for(k=0;k<12;k++)Bk.push({w:0,r:0,g:0,b:0});
    for(var i=0;i<d.length;i+=4){
      if(d[i+3]<200)continue;
      var r=d[i],g=d[i+1],b=d[i+2],mx=Math.max(r,g,b),mn=Math.min(r,g,b),df=mx-mn,v=mx/255,s=mx?df/mx:0;
      tr+=r;tg+=g;tb+=b;tn++;
      if(s<.18||v<.2)continue;
      var h=mx===r?((g-b)/df+6)%6:mx===g?(b-r)/df+2:(r-g)/df+4;
      var o=Bk[Math.min(11,Math.floor(h*2))],w=s*(1-Math.abs(v-.65));
      o.w+=w;o.r+=r*w;o.g+=g*w;o.b+=b*w;
    }
    var best=null;
    Bk.forEach(function(o){if(!best||o.w>best.w)best=o});
    if(best&&best.w>3)return{r:best.r/best.w,g:best.g/best.w,b:best.b/best.w,vivid:1};
    if(tn)return{r:tr/tn,g:tg/tn,b:tb/tn,vivid:0};
    return null;
  }
  function tone(c){
    var r=c.r/255,g=c.g/255,b=c.b/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,h=0,s=0,d=mx-mn;
    if(d){
      s=l>.5?d/(2-mx-mn):d/(mx+mn);
      h=mx===r?((g-b)/d+(g<b?6:0)):mx===g?(b-r)/d+2:(r-g)/d+4;h/=6;
    }
    var light=document.documentElement.getAttribute('data-t')==='light';
    if(c.vivid)s=Math.max(s,.45);
    l=light?(c.vivid?.78:.86):(c.vivid?Math.min(.42,Math.max(.3,l)):Math.min(.38,Math.max(.22,l)));
    function f(p,q2,t){if(t<0)t+=1;if(t>1)t-=1;return t<1/6?p+(q2-p)*6*t:t<.5?q2:t<2/3?p+(q2-p)*(2/3-t)*6:p}
    var q1=l<.5?l*(1+s):l+s-l*s,p1=2*l-q1;
    var R=s?f(p1,q1,h+1/3):l,G=s?f(p1,q1,h):l,Bb=s?f(p1,q1,h-1/3):l;
    return'rgb('+Math.round(R*255)+','+Math.round(G*255)+','+Math.round(Bb*255)+')';
  }
  var _thm=thm;
  thm=function(t){
    var r=_thm.apply(this,arguments);
    try{
      if(t&&t.img&&/^(https?:|data:|blob:)/.test(t.img)){
        var im=new Image();im.crossOrigin='anonymous';
        im.onload=function(){
          if(cur!==t)return;
          var c;try{c=domColor(im)}catch(e){return}
          if(!c)return;
          setTimeout(function(){
            if(cur!==t)return;
            var col=tone(c),p=Q('#pl'),m=Q('#mp');
            if(p)p.style.setProperty('--o1',col);
            if(m)m.style.setProperty('--mpc',col);
          },220);
        };
        im.src=t.img;
      }
    }catch(e){}
    return r;
  };

  /* ---------- 8. Baris tombol aksi + badge ulangi ---------- */
  function tidyAct(){
    var a=Q('#pl .act');if(!a||a.classList.contains('x67c'))return;
    a.classList.add('x67c');
    QA('button',a).forEach(function(b){
      var oc=b.getAttribute('onclick')||'',dl2=b.hasAttribute('data-dl2');
      if(oc==='fav()'||(oc==='dlc()'&&!dl2))b.classList.add('x67h');
      else if(/goEq\(\)|goQ\(\)/.test(oc)||(oc==='dlc()'&&dl2))b.classList.add('x67k');
    });
    var on=(typeof slEnd!=='undefined'&&slEnd)||rate!=1||ab.a!=null;
    var t=document.createElement('button');
    t.type='button';t.className='x67t x67k'+(on?' x67a':'');
    t.setAttribute('aria-label','Opsi lainnya');t.setAttribute('aria-expanded',moreOpen?'true':'false');
    t.innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>';
    t.addEventListener('click',function(){
      moreOpen=!moreOpen;a.classList.toggle('x67o',moreOpen);t.setAttribute('aria-expanded',moreOpen?'true':'false');
    });
    a.appendChild(t);
    a.classList.toggle('x67o',moreOpen);
  }
  function repBadge(){
    var c=Q('#pl .ctl');if(!c)return;
    var b=QA('button',c).filter(function(x){return /rep=/.test(x.getAttribute('onclick')||'')})[0];
    if(!b)return;
    b.style.position='relative';
    if(rep===2&&!Q('.x67b',b)){var i=document.createElement('i');i.className='x67b';i.textContent='1';b.appendChild(i)}
  }
})();
}catch(e){console.error('[loopify] extra67.js',e)}

/* ==== extra68.js ==== */
try{
/* Loopify v4.68 - Posisi "Lanjutkan" lebih andal. Dimuat setelah extra67.js.
   Fitur Lanjutkan (termasuk lagu YouTube, extra42) sudah ada; patch ini menambal celah cara menyimpannya:
   1) Jeda di lagu YouTube langsung menyimpan posisi (sebelumnya bisa basi sampai 10 detik).
   2) Saat aplikasi masuk latar belakang (visibilitychange), posisi dan antrean disimpan. Di HP, pagehide
      sering tidak terpanggil ketika aplikasi di-swipe atau dimatikan sistem.
   3) Lagu dari perangkat disimpan tiap 10 detik selama diputar (sebelumnya hanya saat dijeda). */
(function(){
  'use strict';
  if(window.__x68)return;window.__x68=1;

  function save(){
    try{if(window._noSave)return;saveLast()}catch(e){}
  }

  /* 1. jeda YouTube */
  var _mst=mst;
  mst=function(s){
    var r=_mst.apply(this,arguments);
    try{if(s==='paused'&&cur&&cur.yt)setTimeout(save,0)}catch(e){}
    return r;
  };

  /* 2. aplikasi ke latar belakang */
  document.addEventListener('visibilitychange',function(){
    if(document.visibilityState!=='hidden')return;
    try{if(!window._noSave)ls.set('stt',stt)}catch(e){}
    save();
  });

  /* 3. lagu dari perangkat disimpan berkala saat diputar (YouTube sudah ditangani extra42) */
  setInterval(function(){
    try{if(cur&&!cur.radio&&!cur.yt&&act&&act.paused===false)save()}catch(e){}
  },10000);
})();
}catch(e){console.error('[loopify] extra68.js',e)}

/* ==== extra69.js ==== */
try{
/* Loopify v4.69 - Terjemahan lirik (ID/EN/MS + Jawa, Sunda, Jepang, Korea, Mandarin, Arab, Spanyol; server: lib/translate.js). Pasangan extra69.css. DIPULIHKAN dari bundel loopify.js (komentar asli hilang, kode sama persis). */
(function(){"use strict";if(window.__x69)return;window.__x69=1;var Q=function(s,r){return(r||document).querySelector(s)};var QA=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};var LANGS=[["id","ID","Indonesia"],["en","EN","Inggris"],["ms","MS","Melayu"],["jw","JW","Jawa"],["su","SU","Sunda"],["ja","JA","Jepang"],["ko","KO","Korea"],["zh-CN","ZH","Mandarin"],["ar","AR","Arab"],["es","ES","Spanyol"]];var on=!!ls.get("x69on",0),tl=ls.get("x69tl","id");if(!LANGS.some(function(l){return l[0]===tl}))tl="id";var mem={},busy={},cache={},failKey="",failMsg="";try{cache=ls.get("x69c",{})||{}}catch(e){}function hasText(s){try{return/[\p{L}\p{N}]/u.test(s)}catch(e){return/\w/.test(s)}}function txt(p){var n=p.firstChild;return String(n&&n.nodeType===3?n.nodeValue:p.textContent).replace(/\s+/g," ").trim()}function srcPs(root){var ps=QA(".lyr[data-ly] p[data-i]",root);if(ps.length)return ps;return QA(".lyr:not([data-ly]) p",root).filter(function(p){return!p.hasAttribute("style")})}function hash(s){var h=5381;for(var i=0;i<s.length;i++)h=(h<<5)+h+s.charCodeAt(i)|0;return(h>>>0).toString(36)}function keyOf(lines){return cur.id+"|"+tl+"|"+lines.length+"|"+hash(lines.join("\n"))}function remember(k,d){cache[k]=d;var ks=Object.keys(cache);if(ks.length>25)ks.slice(0,ks.length-25).forEach(function(x){delete cache[x]});try{ls.set("x69c",cache)}catch(e){}}function status(m,retry){QA("#pl .x69m").forEach(function(s){s.textContent=m||"";s.classList.toggle("x69r",!!retry)})}function clearAll(){QA(".lyr .x69t").forEach(function(e){e.remove()})}function paint(d){var same=d.sl&&String(d.sl).toLowerCase().split("-")[0]===tl.split("-")[0],changed=false;[Q("#pl"),Q("#kr")].forEach(function(root){if(!root)return;var ps=srcPs(root);if(!ps.length)return;ps.forEach(function(p,i){var old=Q(".x69t",p),t=!same&&d.lines[i]?String(d.lines[i]):"";var src=txt(p);if(!t||!hasText(src)||t.toLowerCase()===src.toLowerCase()){if(old){old.remove();changed=true}return}if(old){if(old.textContent!==t){old.textContent=t;changed=true}return}var s=document.createElement("small");s.className="x69t";s.textContent=t;p.appendChild(s);changed=true})});status(same?"Lirik sudah berbahasa "+LANGS.filter(function(l){return l[0]===tl})[0][2]:"");if(changed){try{lyI=-1;syncLy(act)}catch(e){}}}function run(){if(!on||!cur||cur.id==null)return;var ps=null;[Q("#pl"),Q("#kr")].some(function(r){if(!r)return false;var x=srcPs(r);if(x.length){ps=x;return true}return false});if(!ps)return;var lines=ps.map(txt).map(function(s){return hasText(s)?s.slice(0,200):""}).slice(0,150);if(!lines.some(Boolean))return;var k=keyOf(lines),d=mem[k]||cache[k];if(d){mem[k]=d;paint(d);return}if(failKey===k){status(failMsg,true);return}if(busy[k])return;busy[k]=1;status("Menerjemahkan…");var id=cur.id,want=tl;fetch("/api/translate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({tl:want,lines:lines})}).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()}).then(function(j){if(!j||!Array.isArray(j.lines))throw new Error("format");var res={sl:j.sl||"",lines:j.lines};mem[k]=res;remember(k,res);delete busy[k];if(on&&cur&&cur.id===id&&tl===want)paint(res)}).catch(function(e){delete busy[k];failKey=k;failMsg=String(e&&e.message)==="404"?"Terjemahan belum tersedia di server ini":"Terjemahan gagal. Ketuk untuk coba lagi";if(on&&cur&&cur.id===id)status(failMsg,true)})}function bar(){var pl=Q("#pl");if(!pl||!pm||!cur)return;if(Q(".x69b",pl))return;if(!srcPs(pl).length)return;var lyr=Q(".lyr",pl);if(!lyr)return;var b=document.createElement("div");b.className="x69b";var lg=LANGS.filter(function(l){return l[0]===tl})[0];b.innerHTML='<button type="button" class="x69s" aria-pressed="'+(on?"true":"false")+'">Terjemahan</button>'+'<button type="button" class="x69l" aria-label="Bahasa tujuan: '+lg[2]+'">'+lg[1]+'</button><span class="x69m" role="status"></span>';lyr.insertAdjacentElement("afterend",b);Q(".x69s",b).addEventListener("click",function(){on=!on;try{ls.set("x69on",on?1:0)}catch(e){}this.setAttribute("aria-pressed",on?"true":"false");failKey="";if(on)run();else{clearAll();status("");try{lyI=-1;syncLy(act)}catch(e){}}});Q(".x69l",b).addEventListener("click",function(){var i=0;LANGS.forEach(function(l,n){if(l[0]===tl)i=n});var n=LANGS[(i+1)%LANGS.length];tl=n[0];try{ls.set("x69tl",tl)}catch(e){}this.textContent=n[1];this.setAttribute("aria-label","Bahasa tujuan: "+n[2]);clearAll();failKey="";if(on)run()});Q(".x69m",b).addEventListener("click",function(){if(this.classList.contains("x69r")){failKey="";run()}})}var _rp=rp;rp=function(){var r=_rp.apply(this,arguments);try{bar();run()}catch(e){console.error("[x69]",e)}return r};var _kr=krRender;krRender=function(){var r=_kr.apply(this,arguments);try{run()}catch(e){}return r}})()
}catch(e){console.error('[loopify] extra69.js',e)}

/* ==== extra70.js ==== */
try{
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
}catch(e){console.error('[loopify] extra70.js',e)}

/* ==== extra71.js ==== */
try{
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
}catch(e){console.error('[loopify] extra71.js',e)}

/* ==== extra72.js ==== */
try{
/* v4.76: lirik — tunggu durasi terbaca, coba ulang bila gagal karena internet, tombol "Cari ulang lirik" */
(function(){
  if(typeof fetchLy!='function')return;
  var WAIT={},TRY={},TM={},SEEN={},BUSY={};
  function same(t){return typeof cur!='undefined'&&cur&&t&&cur.id==t.id}
  function pause(ms){return new Promise(function(r){setTimeout(r,ms)})}
  /* durasi harus milik lagu INI, bukan sisa lagu sebelumnya */
  function durReady(t){
    try{
      if(t.rec||!(isFinite(act.duration)&&act.duration>0))return false;
      if(t.yt){var d=yp&&yp.getVideoData&&yp.getVideoData();return act===yAct&&!!d&&d.video_id===vidOf(t)}
      if(act===yAct)return false;
      if(t.loc)return true;
      return!!t.url&&act.src===new URL(t.url,location.href).href;
    }catch(e){return false}
  }
  var _fl=fetchLy;
  fetchLy=async function(t){
    if(!t||lyTry[t.id]||WAIT[t.id])return;
    if(!t.radio&&same(t)&&!durReady(t)){
      WAIT[t.id]=1;lyS[t.id]='load';
      for(var i=0;i<32&&same(t)&&!durReady(t);i++)await pause(250);   /* paling lama 8 detik */
      delete WAIT[t.id];
      if(!same(t)){delete lyS[t.id];return}                            /* sudah ganti lagu: dicari lagi saat diputar */
    }
    delete lyNet[t.id];
    await _fl(t);
    if(lyS[t.id]==='none'&&(lyNet[t.id]||navigator.onLine===false)){lyNet[t.id]=1;redraw(t);later(t)}
    else if(lyS[t.id]==='ok'){delete lyNet[t.id];delete TRY[t.id]}
  };
  function redraw(t){try{if(same(t)){lyI=-1;if(pm||krOn())rp()}}catch(e){}}
  function reset(id){
    delete lyTry[id];delete lyS[id];delete lyNet[id];
    if(window.x31Reset)window.x31Reset(id);
    if(window.x50Reset)window.x50Reset(id);
  }
  /* gagal karena internet/server: ulangi 2x (5 dtk, 20 dtk), dan sekali lagi saat internet kembali */
  function later(t){
    var n=TRY[t.id]||0;if(n>=2||TM[t.id])return;
    TM[t.id]=setTimeout(function(){
      delete TM[t.id];
      if(!same(t)||lyc[t.id])return;
      TRY[t.id]=n+1;reset(t.id);fetchLy(t);redraw(t);
    },n?20000:5000);
  }
  window.addEventListener('online',function(){
    var t=typeof cur!='undefined'&&cur;
    if(!t||lyc[t.id]||!lyNet[t.id])return;
    clearTimeout(TM[t.id]);delete TM[t.id];delete TRY[t.id];reset(t.id);fetchLy(t);redraw(t);
  });

  /* ---------- Cari ulang lirik ---------- */
  function bare(s){return lyNm(String(s||'').replace(/\[[^\]]*\]/g,' '))}
  function clean(s){return String(s||'').replace(/\(.*?\)|\[.*?\]/g,' ').replace(/\b(official|lyric|lyrics|lirik|video|music|audio|mv|hd|hq|klip)\b/ig,' ').replace(/\s+/g,' ').trim()}
  function names(t){
    var title=clean(t.title),artist=/^(Lagu Saya|Link kustom|Tidak diketahui|Radio|YouTube)$/i.test(t.artist||'')?'':clean(t.artist).replace(/\s*-\s*Topic$/i,'');
    if(t.yt){var m=title.split(/\s[-\u2013\u2014|]\s/);if(m.length>1){artist=m[0].trim();title=m.slice(1).join(' ').trim()}}
    return{t:title,a:artist};
  }
  /* semua versi yang judulnya mirip, terbaik dulu; failed = ada sumber yang tidak bisa dihubungi */
  async function versions(t){
    var g=names(t),d=0,out=[],seen={},failed=0;
    try{if(durReady(t))d=act.duration}catch(e){}
    function add(txt,score){var k=bare(txt);if(!k||seen[k])return;seen[k]=1;out.push({txt:String(txt),k:k,s:score})}
    async function get(u){try{var r=await fetch(u);if(!r.ok){if(r.status>=500||r.status==429)failed=1;return null}return await r.json()}catch(e){failed=1;return null}}
    var qs=[{q:((g.a?g.a+' ':'')+g.t).trim()},{track_name:g.t}];
    for(var i=0;i<qs.length&&g.t;i++){
      var a=await get('https://lrclib.net/api/search?'+new URLSearchParams(qs[i]));
      (Array.isArray(a)?a:[]).forEach(function(x){
        if(!x||!(x.syncedLyrics||x.plainLyrics))return;
        var ts=lySim(g.t,x.trackName||x.name||''),as=g.a?lySim(g.a,x.artistName||''):0;
        if(ts<.5||(g.a&&!as&&ts<1))return;
        var df=d&&x.duration?Math.min(60,Math.abs(x.duration-d)):10;
        add(x.syncedLyrics||x.plainLyrics,ts*2+as+(x.syncedLyrics?1:0)-df/10);
      });
    }
    if(g.t&&!t.loc){
      var j=await get('/api/jiosaavn?action=lyrics'+(t.jid?'&id='+encodeURIComponent(t.jid):'&t='+encodeURIComponent(g.t)+'&a='+encodeURIComponent(g.a)));
      if(j&&j.lyrics)add(String(j.lyrics).trim(),-5);
    }
    out.sort(function(x,y){return y.s-x.s});
    return{list:out,failed:failed};
  }
  function say(m){try{toast(m)}catch(e){}}
  window.ly72=async function(){
    var t=typeof cur!='undefined'&&cur;
    if(!t||t.radio||BUSY[t.id])return;
    BUSY[t.id]=1;
    try{
      var old=lyc[t.id];
      if(!old){clearTimeout(TM[t.id]);delete TM[t.id];delete TRY[t.id];reset(t.id);var p=fetchLy(t);redraw(t);await p;redraw(t);return}
      say('Mencari versi lirik lain…');
      var r=await versions(t),now=bare(old),seen=SEEN[t.id]||(SEEN[t.id]={});
      var known=r.list.some(function(v){return v.k===now});
      seen[now]=1;
      var next=r.list.filter(function(v){return!seen[v.k]})[0];
      if(!next){seen=SEEN[t.id]={};seen[now]=1;next=r.list.filter(function(v){return v.k!==now})[0]}   /* sudah semua: mulai dari awal */
      if(!next){say(r.failed?'Gagal mencari. Periksa koneksi lalu coba lagi.':'Tidak ada versi lirik lain. Lirik lama tetap dipakai.');return}
      /* lirik yang tidak ada di sumber (ditempel sendiri / dari AI) tidak bisa dicari lagi: tanya dulu */
      if(!known&&!r.failed&&typeof uiConfirm=='function'&&!(await uiConfirm('Lirik yang sekarang akan diganti. Kalau kamu menempelnya sendiri atau membuatnya dari audio, lirik itu hilang.',{title:'Ganti lirik?',ok:'Ganti',cancel:'Batal'})))return;
      ['x50Reset','x62Reset','x67Reset'].forEach(function(f){if(window[f])window[f](t.id)});
      lyc[t.id]=next.txt;ls.set('ly',lyc);lyS[t.id]='ok';lyTry[t.id]=1;delete ly2[t.id];
      redraw(t);say('Lirik diganti. Ketuk lagi kalau masih belum pas.');
    }finally{delete BUSY[t.id]}
  };
  if(typeof lyHtml=='function'){
    var _lh=lyHtml;
    lyHtml=function(t,L){
      var h=_lh.apply(this,arguments);
      if(!t||t.radio||lyS[t.id]==='load')return h;
      return h+'<div style="text-align:center;margin:10px 0"><button type="button" class="btn g" onclick="ly72()">↻ Cari ulang lirik</button></div>';
    };
  }
})();
}catch(e){console.error('[loopify] extra72.js',e)}

/* ==== extra73.js ==== */
try{
/* v4.78: ketuk lagu di hasil pencarian JioSaavn/Deezer -> antrean = lagu terkait (artis sama, lalu artis mirip), judul yang sama dibuang */
(function(){
  if(typeof P!='function')return;
  var GEN=/^(YouTube|Tidak diketahui|Lagu Saya|Link kustom|Radio)$/i;
  var BAD=/(full album|nonstop|non stop|kumpulan|compilation|\bkaraoke\b|\b\d+\s*(jam|hours?|hrs?)\b)/i;
  function nrm(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim()}
  function title(s){return nrm(String(s||'').replace(/\(.*?\)|\[.*?\]/g,' ').split(/\s[-\u2013\u2014|]\s/)[0])}
  function singer(s){return String(s||'').split(/\s*(?:,|&|;|\bfeat\.?\s|\bft\.?\s)\s*/i)[0].replace(/\s*-\s*topic$/i,'').trim()}

  /* ---------- lagu yang baru didengar ---------- */
  var RC=[];try{RC=ls.get('rc73',[])||[]}catch(e){}
  function remember(t){
    var k=title(t.title);if(!k||RC[0]===k)return;
    RC=[k].concat(RC.filter(function(x){return x!==k})).slice(0,60);try{ls.set('rc73',RC)}catch(e){}
  }
  function recent(){
    var o={};RC.forEach(function(k){o[k]=1});
    try{hist.map(rs).forEach(function(x){if(x)o[title(x.title)]=1})}catch(e){}
    return o;
  }

  /* buang judul yang sama/turunannya, lagu yang sudah ada, kompilasi panjang, dan (bila bisa) yang baru diputar */
  function pickRel(t,groups,max,avoid){
    var base=title(t.title),seen={},out=[];seen[base]=1;
    (avoid||[]).forEach(function(x){if(x)seen[title(x.title)]=1});
    function run(skip){
      groups.forEach(function(g){
        var n=g.n||0;
        g.list.forEach(function(x){
          if(!x||out.length>=max||n>=g.max||x.id===t.id||BAD.test(x.title))return;
          var k=title(x.title);
          if(!k||seen[k]||skip[k]||(base.length>=3&&(k.indexOf(base+' ')===0||k.slice(-base.length-1)===' '+base)))return;
          seen[k]=1;out.push(x);g.n=++n;
        });
      });
    }
    run(recent());
    if(out.length<5)run({});        /* pilihan terlalu sedikit: lagu yang baru diputar boleh dipakai lagi */
    return out;
  }
  /* artis yang sering kamu dengar didahulukan (urutan lain tetap) */
  function byTaste(list){
    var sec={};
    try{var m=stt.ar||{};Object.keys(m).forEach(function(k){var n=nrm(singer(k));if(n)sec[n]=(sec[n]||0)+(+m[k]||0)})}catch(e){}
    function w(x){var v=sec[nrm(singer(x.artist))]||0;return v<60?0:v}
    return list.map(function(x,i){return[x,i]}).sort(function(a,b){return(w(b[0])-w(a[0]))||(a[1]-b[1])}).map(function(p){return p[0]});
  }
  /* strict = hanya hasil Deezer (untuk menyambung antrean) */
  async function related(t,from,avoid){
    var name=singer(t.artist),mk=window.__dz63&&window.__dz63.mk,X=window.x74&&window.x74.on()?window.x74:null;
    async function radio(n){try{var r=await fetch('/api/artist?radio='+encodeURIComponent(n));if(r.ok)return await r.json()}catch(e){}return{}}
    var j=name&&!GEN.test(name)?await radio(name):{};
    function conv(a){return mk&&Array.isArray(a)?a.map(function(x){var o=mk(x);o.rel=1;return o}):[]}
    var mine=(from||[]).filter(function(x){return x&&nrm(singer(x.artist))===nrm(name)});
    var same=conv(j.same).concat(mine),sim=byTaste(conv(j.similar)),lang=X?await X.seed(t):'';
    if(lang){
      /* v4.79: hanya lagu sebahasa; kalau kurang, ambil dari artis lain berbahasa sama */
      same=await X.keep(t,lang,same);sim=await X.keep(t,lang,sim);from=from&&await X.keep(t,lang,from);
      if(pickRel(t,[{list:same,max:8},{list:sim,max:12}],20,avoid).length<10){
        var extra=await Promise.all(X.seeds(t,lang).map(radio)),more=[];
        for(var i=0;i<15;i++)extra.forEach(function(e){var x=e&&e.same&&e.same[i];if(x)more.push(x)});
        sim=sim.concat(await X.keep(t,lang,conv(more)));
      }
    }
    var out=pickRel(t,[{list:same,max:8},{list:sim,max:12}],20,avoid);
    /* Deezer tidak punya artisnya / gagal: pakai lagu lain (judul beda) dari hasil pencarian */
    if(from&&out.length<5)out=out.concat(pickRel(t,[{list:from,max:20}],20-out.length,(avoid||[]).concat(out)));
    return out;
  }
  function refresh(){try{if(cur&&cur.yt){vq=q.slice();vi=qi}rp()}catch(e){}}

  var _P=P,TOKEN=0;
  P=function(k,i){
    var l=lists[k],t=l&&l[i];
    if(k!=='sr'||!t||t.yt||t.radio||t.loc)return _P.apply(this,arguments);
    var from=l.slice(),token=++TOKEN;
    lists.srq=[t];_P('srq',0);            /* lagu pilihan langsung diputar */
    /* isi sementara dari hasil pencarian, supaya "Berikutnya" tidak mengulang lagu yang sama */
    var temp=pickRel(t,[{list:window.x74&&window.x74.on()?window.x74.quick(t,from):from,max:20}],20);
    temp.forEach(function(x){q.push(x)});refresh();
    related(t,from).then(function(a){
      if(token!==TOKEN||q.indexOf(t)<0)return;     /* antrean sudah diganti */
      if(!a.length)return;
      var head=q.slice(0,qi+1),keep=q.slice(qi+1).filter(function(x){return temp.indexOf(x)<0});  /* tambahan dari pengguna tetap ada */
      var have={};head.concat(keep).forEach(function(x){if(x){have[x.id]=1;have['t:'+title(x.title)]=1}});
      q=head.concat(keep,a.filter(function(x){return!have[x.id]&&!have['t:'+title(x.title)]}));
      refresh();
    }).catch(function(){});
  };

  /* ---------- antrean hampir/sudah habis: sambung dengan lagu terkait dari Deezer ---------- */
  var EXT=new WeakMap();
  function online(t){return!!t&&!t.loc&&!t.radio}
  function extend(t){
    if(EXT.has(t))return EXT.get(t);
    var p=related(t,null,q.slice()).then(function(a){
      if(cur!==t)return null;
      var have={};q.forEach(function(x){if(x)have[x.id]=1});
      a=a.filter(function(x){return!have[x.id]});
      var at=q.length;a.forEach(function(x){q.push(x)});
      if(a.length)refresh();
      return a.length?q[at]:null;
    }).catch(function(){return null});
    EXT.set(t,p);
    p.then(function(x){if(!x)EXT.delete(t)});      /* gagal: boleh dicoba lagi */
    return p;
  }
  if(typeof autoRadio=='function'){
    var _ar=autoRadio,busy=0;
    autoRadio=async function(force){
      var t=cur;
      if(!online(t)||(!force&&cfg.ar===false))return _ar.apply(this,arguments);
      if(busy)return;
      busy=1;var first=null;
      try{first=await extend(t)}finally{busy=0}
      if(cur!==t)return;
      if(first&&q.indexOf(first)>=0){play(q,q.indexOf(first));return}
      return _ar.apply(this,arguments);          /* Deezer tidak punya: cara lama */
    };
  }

  /* ---------- menjelang lagu habis: siapkan lagu berikutnya ---------- */
  function tickQ(){
    try{
      var t=cur;if(!online(t)||!act||act.paused)return;
      var d=act.duration,pos=act.currentTime;
      if(pos>15)remember(t);
      if(!(isFinite(d)&&d>0)||d-pos>35||shuf||rep==2)return;
      if(qi>=q.length-1&&rep!=1){if(cfg.ar!==false)extend(t);return}
      var n=q[(qi+1)%q.length];
      if(n&&n!==t&&n.rec&&!n.url&&!n.vid&&!n.alb48&&!DONE.has(n)){DONE.add(n);resolveRec(n)}
    }catch(e){}
  }
  var DONE=new WeakSet();
  window.x73Tick=tickQ;
  setInterval(tickQ,3000);

  /* lagu terkait dari Deezer: coba JioSaavn dulu (tanpa kuota YouTube), kalau tidak ada baru cara biasa */
  if(typeof resolveRec=='function'){
    var _rr=resolveRec,RUN=new WeakMap();
    var find=async function(t){
      if(t&&t.rel&&t.dz&&!t.url&&!t.vid){
        try{
          var a=singer(t.artist),r=await fetch('/api/jiosaavn?action=search&q='+encodeURIComponent(a+' '+t.title));
          var list=r.ok?await r.json():[];
          var m=(Array.isArray(list)?list:[]).filter(function(x){return x&&x.id&&title(x.title)===title(t.title)&&nrm(x.artist).indexOf(nrm(a))>=0})[0];
          if(m){
            var s=await fetch('/api/jiosaavn?action=stream&id='+encodeURIComponent(m.id)+'&t='+encodeURIComponent(t.title)+'&a='+encodeURIComponent(a));
            var j=s.ok?await s.json():{};
            if(/^https:\/\//.test(j.url||'')){Object.assign(t,{url:j.url,jio:1,jid:m.id,rec:0,nf:0,yt:0});return true}
          }
        }catch(e){}
      }
      return _rr(t);
    };
    /* satu pencarian per lagu: play() memakai hasil persiapan yang sedang berjalan */
    resolveRec=function(t){
      if(!t||typeof t!=='object')return _rr(t);
      var p=RUN.get(t);
      if(!p){p=find(t);RUN.set(t,p);var done=function(){RUN.delete(t)};p.then(done,done)}
      return p;
    };
  }
})();
}catch(e){console.error('[loopify] extra73.js',e)}

/* ==== extra74.js ==== */
try{
/* v4.79: antrean mengikuti bahasa (Jawa, Indonesia, Sunda, Inggris, Korea, Jepang, dll.) dan jenis musik lagu yang diputar.
   Bahasa ditebak dari lirik (LRCLIB, gratis), aksara, judul, dan daftar artis; ini perkiraan, bukan data resmi. */
(function(){
  var SCRIPT=[['ko',/[\uac00-\ud7af]/],['ja',/[\u3040-\u30ff]/],['zh',/[\u4e00-\u9fff]/],['ar',/[\u0600-\u06ff]/],['hi',/[\u0900-\u097f]/],['th',/[\u0e00-\u0e7f]/]];
  function set(s){var o={};s.split(' ').forEach(function(w){o[w]=1});return o}
  /* kata khas tiap bahasa; kata yang dipakai bersama (aku, sayang, kangen) sengaja tidak dimasukkan ke Jawa/Sunda */
  var W={
    jw:set('kowe sing ora ono opo iki iku kuwi karo tresno tresnaku atiku wis uwis iso isoh isih arep nganti seko soko mung rasane ambyar wong ngerti sliramu panjenengan dadi lungo mulih kangmas dek cah ayu loro lara kelingan ngenteni neng ning yen koyo koyok kabeh gawe nyawang sepurane tenan banget mbiyen saiki ndang aja ojo durung uripku tansah gelem ngomong'),
    su:set('anjeun abdi teu jeung anu mah teh hate urang kuring hoyong bogoh euy atuh henteu nepi ngan pisan sareng ayeuna kumaha sono'),
    id:set('yang aku kau kamu tak tidak dan di ini itu dengan untuk ku mu saat hati cinta sudah bila jangan pernah akan selalu bisa hanya kita dirimu diriku engkau tanpa namun karena rindu kasih'),
    en:set('the you and my me love it to of in be don your all that is on for with so we know just like when what never can im'),
    es:set('que de la el yo tu mi por con amor para pero como una los las si te quiero')
  };
  function words(s){return String(s||'').toLowerCase().replace(/\[[^\]]*\]/g,' ').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/['\u2019]/g,'').split(/[^\p{L}]+/u).filter(Boolean)}
  function script(s){for(var i=0;i<SCRIPT.length;i++)if(SCRIPT[i][1].test(s||''))return SCRIPT[i][0];return''}
  /* short=true untuk judul (sedikit kata) */
  function detect(text,short){
    var sc=script(text);if(sc)return sc;
    var w=words(text);if(!w.length||(!short&&w.length<12))return'';
    var n={jw:0,su:0,id:0,en:0,es:0};
    w.forEach(function(x){for(var k in n)if(W[k][x]===1)n[k]++});
    if(short){
      if(n.jw)return'jw';if(n.su)return'su';
      var b=n.en>n.id?'en':'id';
      return n[b]>=1&&n.en!==n.id?b:'';
    }
    if(n.jw/w.length>=.07&&n.jw>=n.id*.5)return'jw';
    if(n.su/w.length>=.07&&n.su>=n.id*.5)return'su';
    var best=['id','en','es'].sort(function(a,c){return n[c]-n[a]})[0];
    return n[best]/w.length>=.08?best:'';
  }
  /* dipakai kalau lirik tidak tersedia, dan sebagai cadangan sumber lagu sebahasa */
  var ART={
    jw:['Denny Caknan','Happy Asmara','Guyon Waton','NDX A.K.A.','Gilga Sahid','Ndarboy Genk','Didi Kempot','Yeni Inka'],
    su:['Doel Sumbang','Darso'],
    id:['Tulus','Mahalini','Bernadya','Juicy Luicy','Nadin Amizah','Sheila On 7'],
    dangdut:['Rhoma Irama','Via Vallen','Lesti'],
    en:['Taylor Swift','Ed Sheeran','Bruno Mars','Billie Eilish','Coldplay','The Weeknd'],
    ko:['NewJeans','BTS','IVE','BLACKPINK'],
    ja:['YOASOBI','Official HIGE DANdism','Aimer'],
    es:['Shakira','Bad Bunny']
  };
  function nm(s){return words(s).join(' ')}
  function singer(s){return String(s||'').split(/\s*(?:,|&|;|\bfeat\.?\s|\bft\.?\s)\s*/i)[0].replace(/\s*-\s*topic$/i,'').replace(/\bofficial\b/i,'').trim()}
  function ttl(s){return nm(String(s||'').replace(/\(.*?\)|\[.*?\]/g,' '))}
  function known(a){var k=nm(singer(a));for(var l in ART)if(l!=='dangdut'&&ART[l].some(function(x){return nm(x)===k}))return l;return''}
  var C={};try{C=ls.get('lg74',{})||{}}catch(e){}
  function save(){try{var k=Object.keys(C);if(k.length>200)k.slice(0,k.length-200).forEach(function(x){delete C[x]});ls.set('lg74',C)}catch(e){}}
  var RUN={};
  /* satu permintaan per artis: bahasa tiap judulnya + bahasa terbanyak */
  function info(name){
    var k=nm(name);if(!k||/^(youtube|tidak diketahui|lagu saya|radio)$/.test(k))return Promise.resolve(null);
    if(C[k])return Promise.resolve(C[k]);
    if(RUN[k])return RUN[k];
    var ctl=typeof AbortController!='undefined'?new AbortController():null,tm=setTimeout(function(){if(ctl)ctl.abort()},5000);
    var p=fetch('https://lrclib.net/api/search?q='+encodeURIComponent(name),ctl?{signal:ctl.signal}:{}).then(function(r){return r.ok?r.json():null}).then(function(a){
      if(!Array.isArray(a))return null;
      var t={},n={},main='';
      a.forEach(function(x){
        var an=nm(x&&x.artistName);if(!x||!an||(an.indexOf(k)<0&&k.indexOf(an)<0))return;
        var l=detect(x.plainLyrics||x.syncedLyrics||'');if(!l)return;
        t[ttl(x.trackName)]=l;n[l]=(n[l]||0)+1;
      });
      Object.keys(n).forEach(function(l){if(!main||n[l]>n[main])main=l});
      C[k]={m:main,t:t};save();return C[k];
    }).catch(function(){return null});
    RUN[k]=p;
    var done=function(){clearTimeout(tm);delete RUN[k]};p.then(done,done);
    return p;
  }
  function guess(t,i){
    var s=String(t.title||'')+' '+String(t.artist||'');
    return script(s)||(i&&i.t[ttl(t.title)])||detect(t.title,true)||(i&&i.m)||known(t.artist);
  }
  async function langOf(t){return guess(t,await info(singer(t.artist)))}
  async function seed(t){
    var own='';try{own=detect(lyc[t.id]||'')}catch(e){}
    return script(t.title+' '+t.artist)||own||await langOf(t);
  }
  function style(t){
    var s=(t.title+' '+t.artist+' '+(t.dalb||'')).toLowerCase();
    if(/sholawat|shalawat|sholawatan|religi|qasidah/.test(s))return'religi';
    if(/koplo|dangdut|campursari/.test(s))return'dangdut';
    if(/\bdj\b|remix/.test(s))return'remix';
    if(/akustik|acoustic/.test(s))return'akustik';
    return'';
  }
  /* hanya yang sebahasa; bahasa tak dikenal hanya boleh kalau penyanyinya sama. Jenis yang sama didahulukan. */
  async function keep(t,lang,list){
    var l=await Promise.all((list||[]).map(function(x){return langOf(x)}));
    var me=nm(singer(t.artist)),st=style(t);
    var out=(list||[]).filter(function(x,i){return l[i]===lang||(!l[i]&&nm(singer(x.artist))===me)});
    if(!st)return out;
    return out.filter(function(x){return style(x)===st}).concat(out.filter(function(x){return style(x)!==st}));
  }
  function seeds(t,lang){
    var me=nm(singer(t.artist)),a=(style(t)==='dangdut'&&lang==='id'?ART.dangdut:ART[lang]||[]).filter(function(x){return nm(x)!==me});
    for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),v=a[i];a[i]=a[j];a[j]=v}
    return a.slice(0,3);
  }
  /* penyaring cepat tanpa jaringan: buang yang jelas beda bahasa (untuk isian sementara) */
  function quick(t,list){
    var a=guess(t,C[nm(singer(t.artist))]);
    if(!a)return list;
    return list.filter(function(x){var b=guess(x,C[nm(singer(x.artist))]);return!b||b===a});
  }
  window.x74={detect:detect,seed:seed,keep:keep,seeds:seeds,quick:quick,style:style,
    on:function(){try{return cfg.lang74!==false}catch(e){return true}},
    filter:async function(t,list){var l=await seed(t);return l?keep(t,l,list):list}};
})();
}catch(e){console.error('[loopify] extra74.js',e)}

/* ==== extra75.js ==== */
try{
/* v4.80: sentuhan gaya iOS (judul mengecil, tab bar kaca, sampul besar, lirik fokus, panel tarik, pengaturan berkelompok, getar halus) */
(function(){
  var css=
  /* 1. judul + tab bar */
  '#v>.hd{position:sticky;top:0;z-index:6;transition:padding .25s}#v>.hd .logo,#v>.hd h1,#v>.hd h2{transform-origin:left center;transition:transform .25s}'+
  '#v.s75>.hd{-webkit-backdrop-filter:blur(20px) saturate(1.7);backdrop-filter:blur(20px) saturate(1.7)}#v.s75>.hd .logo,#v.s75>.hd h1,#v.s75>.hd h2{transform:scale(.8)}'+
  '#app .nav{-webkit-backdrop-filter:blur(26px) saturate(1.8);backdrop-filter:blur(26px) saturate(1.8)}'+
  /* 2. pemutar: sampul membulat, mengecil saat jeda, latar warna sampul */
  '#pl{isolation:isolate}#pl:before{content:"";position:absolute;inset:0;z-index:-1;background:var(--a75) center/cover;filter:blur(55px) saturate(1.6);opacity:.38;pointer-events:none}'+
  '#pl .disc{border-radius:18px;animation:none;box-shadow:0 22px 50px rgba(0,0,0,.38);transition:transform .5s cubic-bezier(.3,1.5,.5,1)}#pl .disc img{animation:none;transform:none}#pl.z75 .disc{transform:scale(.82)}'+
  /* 3. lirik */
  '#app .lyr,#kr .lyr{text-align:left;font-weight:800}#app .lyr p,#kr .lyr p{transform-origin:left center;transition:filter .35s,opacity .35s,transform .35s}'+
  '.lyr:has(p.on):not(.t75) p:not(.on){filter:blur(1.6px);opacity:.45}.lyr p.on{opacity:1}'+
  /* 4. panel bawah */
  '#sp.ov{top:0;border-radius:0;box-shadow:none}'+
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

})();
}catch(e){console.error('[loopify] extra75.js',e)}

/* ==== extra76.js ==== */
try{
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
}catch(e){console.error('[loopify] extra76.js',e)}

/* ==== extra77.js ==== */
try{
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
}catch(e){console.error('[loopify] extra77.js',e)}

/* ==== extra78.js ==== */
try{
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
}catch(e){console.error('[loopify] extra78.js',e)}

/* ==== extra79.js ==== */
try{
/* v4.84: gambar lagu & artis yang kosong diisi dari Deezer; Pengaturan satu daftar berikon dengan halaman sendiri; tombol Profil disatukan */
(function(){
  var C={};try{C=ls.get('ph79',{})||{}}catch(e){}
  var busy=0,seen={},none={},bad={};
  var BLANK='data:image/svg+xml,'+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='#3a3a40'/><text x='50' y='66' font-size='46' text-anchor='middle' fill='#bbb'>\u266A</text></svg>");
  /* gambar rusak (tautan mati) diganti pengganti, lalu dicarikan lagi */
  document.addEventListener('error',function(e){
    var i=e.target;if(!i||i.tagName!=='IMG'||!/^https:/.test(i.src)||!i.closest('#app'))return;
    var u=i.getAttribute('src');bad[u]=1;
    known().forEach(function(t){if(t.img===u){t.img='';i._t=t}});
    i.src=i._t?cov(i._t):BLANK;
  },true);
  function known(){
    var out=[];function add(l){(l||[]).forEach(function(t){if(t&&t.title)out.push(t)})}
    try{add(q);if(cur)add([cur]);Object.keys(lists).forEach(function(k){if(Array.isArray(lists[k]))add(lists[k])});add(hist.map(rs));add(songs)}catch(e){}
    return out;
  }
  function nm(s){return String(s||'').toLowerCase().replace(/\(.*?\)|\[.*?\]/g,' ').replace(/[^\p{L}\p{N}]+/gu,' ').trim()}
  function singer(s){return String(s||'').split(/\s*(?:,|&|\bfeat\.?\s|\bft\.?\s)\s*/i)[0].replace(/\s*-\s*topic$/i,'').trim()}
  function empty(u){return!u||String(u).indexOf('data:image/svg')===0}
  function visible(e){var r=e.getBoundingClientRect();return r.width>0&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth}
  /* maksimal 3 permintaan sekaligus; hasil disimpan di perangkat */
  function find(key,url,pick,use){
    if(C[key]&&!bad[C[key]]){use(C[key]);return}
    if(seen[key]||busy>=3)return;
    seen[key]=1;busy++;
    fetch(url).then(function(r){return r.ok?r.json():null}).then(function(j){
      if(!j){delete seen[key];return}
      var u=pick(j);if(!/^https:\/\//.test(u||'')){none[key]=1;return}
      C[key]=u;var k=Object.keys(C);if(k.length>300)delete C[k[0]];try{ls.set('ph79',C)}catch(e){}use(u);
    }).catch(function(){delete seen[key]}).then(function(){busy--});
  }
  /* v4.86: berurutan: thumbnail YouTube -> sampul Deezer -> sampul JioSaavn -> foto artisnya */
  function song(t,use){
    var vid=t.yt&&(t.vid||String(t.id).replace(/^y/,''));
    if(vid&&/^[\w-]{11}$/.test(vid)&&!bad['https://i.ytimg.com/vi/'+vid+'/mqdefault.jpg']){use('https://i.ytimg.com/vi/'+vid+'/mqdefault.jpg');return}
    var a=singer(t.artist),title=nm(t.title);if(!title)return;
    if(/^(youtube|tidak diketahui|lagu saya)$/i.test(a))a='';
    var key=title+'|'+nm(a),q=encodeURIComponent((a+' '+t.title).trim().slice(0,90));
    function pick(l){
      var me=nm(a),m=(Array.isArray(l)?l:[]).filter(function(x){
        if(!x||!x.img||bad[x.img])return false;
        var xt=nm(x.title),xa=nm(x.artist),art=!!me&&!!xa&&(xa.indexOf(me)>=0||me.indexOf(xa)>=0);
        return art?(xt===title||xt.indexOf(title)===0||title.indexOf(xt)===0):(!me&&xt===title);
      })[0];
      return m&&m.img;
    }
    if(!none['s:'+key])find('s:'+key,'/api/artist?dsearch='+q,pick,use);
    else if(!none['j:'+key])find('j:'+key,'/api/jiosaavn?action=search&q='+q,pick,use);
    else if(a)artist(a,use);
  }
  function artist(n,use){
    n=singer(n);if(!nm(n))return;
    find('a:'+nm(n),'/api/artist?photo='+encodeURIComponent(n),function(j){return j.img},use);
  }
  function trackOf(img){
    var r=img.closest('[onclick]');
    for(var i=0;r&&i<3;i++,r=r.parentElement&&r.parentElement.closest('[onclick]')){
      var s=r.getAttribute('onclick')||'',m=s.match(/P\('(\w+)',(\d+)\)/);
      if(m)return lists[m[1]]&&lists[m[1]][+m[2]];
      m=s.match(/play\(q,(\d+)\)/);if(m)return q[+m[1]];
    }
    if(img.closest('#mp,#pl .disc'))return cur;
    return null;
  }
  function scan(){
    var app=document.getElementById('app');if(!app||document.hidden)return;
    /* lagu */
    var map=null;
    app.querySelectorAll('img[src^="data:image/svg"],img[src=""]').forEach(function(img){
      if(img.getAttribute('src')===''){img.src=BLANK;return}
      if(!visible(img))return;
      var src=img.getAttribute('src'),t=trackOf(img)||img._t;
      if(!t){
        if(!map){map={};known().forEach(function(x){if(!x.img)map[cov(x)+'|'+nm(x.title)]=x})}
        var row=img.parentElement,txt='';for(var n=0;row&&n<3&&!txt;n++,row=row.parentElement)txt=nm(row.textContent);
        var hit=Object.keys(map).filter(function(k){var p=k.lastIndexOf('|');return k.slice(0,p)===src&&txt.indexOf(k.slice(p+1))>=0})[0];
        t=hit&&map[hit];
      }
      if(!t||t.loc||t.radio)return;
      song(t,function(u){if(empty(t.img)||bad[t.img])t.img=u;if(img.getAttribute('src')===src)img.src=u});
    });
    /* kartu "Tentang artis" dan daftar artis di Library */
    app.querySelectorAll('.x17ab img,[onclick^="artistPg("] img').forEach(function(img){
      if(!visible(img))return;
      var box=img.closest('[onclick^="artistPg("]'),b=box?box.querySelector('b'):null;
      var n=b?b.textContent:(cur&&img.closest('.x17ab')?cur.artist:'');
      if(!n||img.dataset.p===n)return;
      artist(n,function(u){img.dataset.p=n;img.src=u});
    });
    /* artis: beranda */
    app.querySelectorAll('.r76 [data-q76]').forEach(function(b){
      var i=b.querySelector('i');if(!i||i.dataset.p||!visible(i))return;
      artist(b.getAttribute('data-q76'),function(u){i.dataset.p=1;i.textContent='';i.style.backgroundImage='url("'+u.replace(/["\\]/g,'')+'")'});
    });
    /* artis: hasil pencarian */
    app.querySelectorAll('[data-x48r^="ar|"]').forEach(function(row){
      var a=(window.x16A||[])[+row.getAttribute('data-x48r').split('|')[1]],img=row.querySelector('img');
      if(!a||!img||img.dataset.p||!visible(img)||!(a.der||empty(a.img)))return;
      artist(a.name,function(u){img.dataset.p=1;img.src=u});
    });
  }
  setInterval(function(){try{scan()}catch(e){}},900);

  var css=
  '#sp .x57g{margin:0!important;border-radius:0!important;border-width:0 0 1px!important}#sp .x57g[data-first]{border-radius:14px 14px 0 0!important;margin-top:14px!important}#sp .x57g:last-of-type{border-radius:0 0 14px 14px!important;border-bottom:0!important}'+
  '#sp .x57h{display:flex;align-items:center;gap:12px}#sp .x57h:before{content:var(--e,"⚙️");width:30px;height:30px;flex:0 0 30px;border-radius:8px;background:var(--ic,#8e8e93);font-size:16px;line-height:30px;text-align:center}'+
  '#sp .x57h .x57t{margin-right:auto}#sp .x57c{display:none!important}#sp .x57h:after{content:"›";font-size:22px;opacity:.45}'+
  '#sp.s79>.ft,#sp.s79>.x57g:not(.o79){display:none!important}#sp.s79>.x57g.o79{border-radius:14px!important;margin-top:14px!important}#sp.s79 .o79>.x57h{display:none}';
  var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
  var IC=[[/tampil/i,'🎨','#0a84ff'],[/pemutar|suara/i,'🎵','#1db954'],[/lirik/i,'💬','#bf5af2'],[/notif/i,'🔔','#ff453a'],[/data|aplikasi/i,'💾','#ff9f0a']];
  var sp=document.getElementById('sp'),title='';
  function settings(){
    var g=sp.querySelectorAll(':scope>.x57g'),open=null;
    g.forEach(function(x,i){
      if(!i)x.setAttribute('data-first','');
      var h=x.querySelector('.x57h'),t=x.querySelector('.x57t'),m=t&&IC.filter(function(c){return c[0].test(t.textContent)})[0];
      if(m&&h){h.style.setProperty('--e','"'+m[1]+'"');h.style.setProperty('--ic',m[2])}
      var on=!!h&&h.getAttribute('aria-expanded')==='true';x.classList.toggle('o79',on&&!open);if(on&&!open)open=x;
    });
    sp.classList.toggle('s79',!!open);
    var hd=sp.querySelector(':scope>.hd h3');
    if(hd&&g.length){var want=open?open.querySelector('.x57t').textContent:'Pengaturan';if(hd.textContent!==want)hd.textContent=want}
  }
  if(sp){
    new MutationObserver(settings).observe(sp,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-expanded']});
    /* di halaman grup, tombol kembali menutup grup (bukan menutup Pengaturan) */
    sp.addEventListener('click',function(e){
      var b=e.target.closest('#sp>.hd>button');if(!b||!sp.classList.contains('s79'))return;
      var o=sp.querySelector('.x57g.o79');if(!o)return;
      e.preventDefault();e.stopPropagation();window.x57T(o.getAttribute('data-g'));
    },true);
  }
  var v=document.getElementById('v');
  function profile(){
    if(!v.querySelector(':scope>.hd h1')||v.querySelector(':scope>.hd h1').textContent.trim()!=='Profil')return;
    var g=v.querySelectorAll('.x36c');
    for(var i=1;i<g.length;i++){while(g[i].firstElementChild)g[0].appendChild(g[i].firstElementChild);g[i].remove()}
  }
  if(v)new MutationObserver(function(){setTimeout(profile,150)}).observe(v,{childList:true});
})();
}catch(e){console.error('[loopify] extra79.js',e)}

/* ==== extra80.js ==== */
try{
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
}catch(e){console.error('[loopify] extra80.js',e)}

/* ==== extra82.js ==== */
try{
/* Loopify 4.5.7 — Studio upgrade. Additive only: preserves existing API, queue and playback engine. */
(function(){
  'use strict';
  var KEY='loopify_studio_prefs_v1';
  function read(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return {}}}
  var prefs=read();
  var ICONS={asli:['#ffb08a','#ff765e'],biru:['#4dceff','#ff5bca'],hijau:['#4dff9e','#ad5bff'],pink:['#ff4dd2','#d2ff5b'],merah:['#ff4d5d','#66ff5b'],neon:['#76ff4d','#5b79ff'],mono:['#e8e8e8','#8a8a8a']};
  /* daftar yang sama persis dengan Pengaturan > Ikon aplikasi (extra46.js): [kunci, nama, warna1, warna2] */
  var PK=[['asli','Asli','#7c4dff','#ff8a5b'],['biru','Biru','#4dceff','#ff5bca'],['hijau','Hijau','#4dff9e','#ad5bff'],['pink','Pink','#ff4dd2','#d2ff5b'],['merah','Merah','#ff4d5d','#66ff5b'],['neon','Neon','#76ff4d','#5b79ff'],['mono','Mono','#e8e8e8','#8a8a8a']];
  function curIcon(){var N=window.LoopifyNative,k=prefs.icon;try{if(N&&N.getIcon){var g=N.getIcon();if(g)k=g}}catch(e){}return ICONS[k]?k:'asli'}
  function save(){try{localStorage.setItem(KEY,JSON.stringify(prefs))}catch(e){}}
  function el(tag,attrs,html){var n=document.createElement(tag);Object.keys(attrs||{}).forEach(function(k){if(k==='class')n.className=attrs[k];else n.setAttribute(k,attrs[k])});if(html!=null)n.innerHTML=html;return n}
  function apply(){var h=document.documentElement;h.setAttribute('data-lf-theme',prefs.theme||'coral');var ic=ICONS[curIcon()]||ICONS.asli;h.style.setProperty('--lf-icon-a',ic[0]);h.style.setProperty('--lf-icon-b',ic[1]);var g=document.getElementById('spg');if(g){var stops=g.querySelectorAll('stop');if(stops[0])stops[0].setAttribute('stop-color',ic[0]);if(stops[1])stops[1].setAttribute('stop-color',ic[1])}var fav=document.querySelector('link[rel="icon"]');if(fav){var svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="g"><stop stop-color="'+ic[0]+'"/><stop offset="1" stop-color="'+ic[1]+'"/></linearGradient></defs><rect width="100" height="100" rx="24" fill="#10131e"/><path d="M20 52a30 30 0 0 1 60 0M31 51v20m13-31v31m13-23v23m13-14v14" fill="none" stroke="url(#g)" stroke-width="8" stroke-linecap="round"/></svg>';fav.href='data:image/svg+xml,'+encodeURIComponent(svg)}h.setAttribute('data-lf-text',prefs.text||'normal');h.classList.toggle('lf-reduced-motion',!!prefs.motion);h.classList.toggle('lf-high-contrast',!!prefs.contrast);h.classList.toggle('lf-simple',!!prefs.simple)}
  function row(label,control){var r=el('div',{class:'lf82-row'});r.appendChild(el('span',{},label));r.appendChild(control);return r}
  function select(key,options){var s=el('select',{'aria-label':key});options.forEach(function(o){var op=el('option',{value:o[0]},o[1]);s.appendChild(op)});s.value=prefs[key]||options[0][0];s.addEventListener('change',function(){prefs[key]=s.value;save();apply()});return s}
  function check(key,label){var c=el('input',{type:'checkbox','aria-label':label});c.checked=!!prefs[key];c.addEventListener('change',function(){prefs[key]=c.checked;save();apply()});return c}
  function card(icon,title,desc,tag,wide,act){var c=el('div',{class:'lf82-card'+(wide?' wide':'')+(act?' lf82-act':'')});if(act){c.setAttribute('role','button');c.setAttribute('tabindex','0');c.setAttribute('aria-label','Buka '+title);var go=function(){close();setTimeout(function(){try{act()}catch(e){console.error('[loopify] studio',e)}},80)};c.addEventListener('click',go);c.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}})}c.appendChild(el('div',{class:'ico'},icon));c.appendChild(el('strong',{},title));c.appendChild(el('small',{},desc));if(tag)c.appendChild(el('span',{class:'lf82-tag'},tag+(act?' · Buka ›':'')));return c}
  function open(){var p=document.getElementById('lf82');if(p){p.classList.add('on');p.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';var x=p.querySelector('.lf82-close');if(x)x.focus()}}
  function close(){var p=document.getElementById('lf82');if(p){p.classList.remove('on');p.setAttribute('aria-hidden','true');document.body.style.overflow='';var b=document.getElementById('lf82-launch');if(b)b.focus()}}
  function build(){if(document.getElementById('lf82'))return;
    var launch=el('button',{id:'lf82-launch','aria-label':'Buka Loopify Studio','type':'button'},'<b><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/></svg></b> Studio');launch.addEventListener('click',open);document.body.appendChild(launch);
    var panel=el('section',{id:'lf82','aria-hidden':'true','aria-label':'Loopify Studio'}),wrap=el('div',{class:'lf82-wrap'});
    var head=el('div',{class:'lf82-head'});head.appendChild(el('div',{},'<div style="font-size:10px;letter-spacing:.18em;color:var(--p);font-weight:700;margin-bottom:5px">PERSONAL MUSIC SPACE</div><h2>Loopify Studio</h2><p>Atur pengalaman mendengarkan sesuai kebutuhanmu.</p>'));var closeBtn=el('button',{class:'lf82-close','aria-label':'Tutup Studio',type:'button'},'×');closeBtn.addEventListener('click',close);head.appendChild(closeBtn);wrap.appendChild(head);
    var grid=el('div',{class:'lf82-grid'});
    grid.appendChild(card('🎧','Audio Experience','Akses equalizer, preset, crossfade dan kontrol pemutar yang sudah tersedia di aplikasi.','AUDIO',false,function(){if(typeof goEq==='function')goEq()}));
    grid.appendChild(card('🎤','Lyrics Studio','Lirik sinkron, tampilan penuh dan opsi lirik layar kunci jika didukung sumber/perangkat.','LYRICS',false,function(){if(window.Loopify5&&window.Loopify5.open)window.Loopify5.open('lyrics')}));
    grid.appendChild(card('〰️','Visualizer','Efek visual mengikuti audio. Ketersediaan bergantung pada implementasi player/perangkat.','VISUAL',false,function(){if(window.Loopify5&&window.Loopify5.open)window.Loopify5.open('visual')}));
    grid.appendChild(card('⬇️','Offline Library','Kelola file lokal dan unduhan yang diizinkan penyedia musik.','OFFLINE',false,function(){if(typeof goOff41==='function')goOff41()}));
    grid.appendChild(card('✦','Smart Discovery','Gunakan pencarian, artis, riwayat, dan rekomendasi yang tersedia; AI generatif belum diaktifkan otomatis.','SMART',false,function(){if(typeof goSwipe85==='function')goSwipe85();else if(typeof go==='function')go('explore')}));
    grid.appendChild(card('▦','Widgets & Android','Notifikasi, background playback, lock screen dan widget memerlukan dukungan APK native.','ANDROID',false,function(){if(typeof goSet==='function')goSet()}));
    grid.appendChild(card('🚀','Roadmap Loopify','Fondasi → Premium Experience → Smart Ecosystem → Android Experience. Pembaruan dilakukan bertahap agar sistem lama tetap stabil.','ROADMAP',true));
    var pref=el('div',{class:'lf82-card wide'});pref.appendChild(el('h3',{},'Personalisasi & aksesibilitas'));
    pref.appendChild(row('Tema warna',select('theme',[['coral','Coral Luxury'],['midnight','Midnight Ice'],['amoled','AMOLED Black']])));
    pref.appendChild(row('Ukuran teks',select('text',[['normal','Normal'],['large','Besar'],['xlarge','Ekstra besar']])));
    pref.appendChild(row('Mode sederhana',check('simple','Mode sederhana')));
    pref.appendChild(row('Kurangi animasi',check('motion','Kurangi animasi')));
    pref.appendChild(row('Kontras tinggi',check('contrast','Kontras tinggi')));
    grid.appendChild(pref);
    var iconCard=el('div',{class:'lf82-card wide'});iconCard.appendChild(el('h3',{},'Ikon aplikasi'));
    iconCard.appendChild(el('p',{},'Pilihannya sama dengan Pengaturan > Ikon aplikasi. Mengubah ikon di dalam aplikasi, tab browser, dan logo loading. Di APK, ikon launcher ikut berganti (tekan Home untuk menerapkannya).'));
    var iconGrid=el('div',{class:'x46ic',role:'group','aria-label':'Pilih ikon aplikasi'}),now=curIcon();
    PK.forEach(function(c){var b=el('button',{type:'button',class:c[0]===now?'on':'','aria-label':'Ikon '+c[1],'aria-pressed':String(c[0]===now)});
      b.innerHTML='<i style="background:linear-gradient(135deg,'+c[2]+','+c[3]+')"><img src="'+(c[0]==='asli'?'apk-icon.png':'icon-'+c[0]+'.png')+'" alt="" loading="lazy" onerror="this.remove()"></i>'+c[1];
      b.addEventListener('click',function(){prefs.icon=c[0];save();try{if(typeof window.icoSet==='function')window.icoSet(c[0])}catch(e){}apply();iconGrid.querySelectorAll('button').forEach(function(x){x.classList.remove('on');x.setAttribute('aria-pressed','false')});b.classList.add('on');b.setAttribute('aria-pressed','true')});iconGrid.appendChild(b)});
    iconCard.appendChild(iconGrid);grid.appendChild(iconCard);
    var account=el('div',{class:'lf82-card wide'});account.appendChild(el('h3',{},'Akun & keamanan data'));
    account.appendChild(el('p',{},'Playlist dan pengaturan tetap mengikuti sistem penyimpanan Loopify. Buat cadangan sebelum pindah perangkat.'));
    var actions=el('div',{class:'lf82-actions'});var exp=el('button',{type:'button',class:'primary'},'Ekspor cadangan');exp.addEventListener('click',function(){if(typeof window.bkExp==='function')window.bkExp();else alert('Fitur cadangan belum tersedia pada build ini.')});var imp=el('button',{type:'button'},'Pulihkan cadangan');imp.addEventListener('click',function(){var f=document.getElementById('fbk');if(f)f.click();else alert('Pemilih cadangan tidak ditemukan.')});actions.appendChild(exp);actions.appendChild(imp);account.appendChild(actions);grid.appendChild(account);
    var diag=el('div',{class:'lf82-card wide'});diag.appendChild(el('h3',{},'Pemeriksaan perangkat'));
    var info=[['Browser',navigator.userAgent.includes('Android')?'Android WebView / Browser':'Browser web'],['Koneksi',navigator.onLine?'Terhubung':'Offline'],['Penyimpanan',navigator.storage&&navigator.storage.estimate?'Dukungan estimasi tersedia':'Estimasi tidak didukung'],['Mode aplikasi',window.LoopifyNative?'Jembatan Android terdeteksi':'Mode web / PWA']];
    info.forEach(function(a){diag.appendChild(row(a[0],el('span',{},a[1])))});
    diag.appendChild(el('div',{class:'lf82-note'},'Status ini hanya pemeriksaan dasar perangkat, bukan tes kualitas jaringan, lisensi unduhan, atau jaminan semua fitur native aktif.'));
    grid.appendChild(diag);wrap.appendChild(grid);
    var foot=el('p',{},'Loopify Studio · Fitur premium ditampilkan sebagai katalog kemampuan. Pembayaran, langganan, dan penguncian fitur belum diaktifkan oleh panel ini.');wrap.appendChild(foot);panel.appendChild(wrap);panel.addEventListener('click',function(e){if(e.target===panel)close()});document.body.appendChild(panel);
  }
  apply();
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
  document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
})();
}catch(e){console.error('[loopify] extra82.js',e)}

/* ==== extra83.js ==== */
try{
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
}catch(e){console.error('[loopify] extra83.js',e)}

/* ==== extra84.js ==== */
try{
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
}catch(e){console.error('[loopify] extra84.js',e)}

/* ==== extra85.js ==== */
try{
/* v6.0 Personal Music Experience (pasangan extra85.css): kartu Journey di Beranda, Music Journey
   (level, misi harian, gelar), Discover Swipe (geser kanan = suka). Dimuat setelah extra84.js. */
(function(){
  'use strict';
  var E=function(s){return esc(s)};
  function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
  function dk(d){d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}

  /* ---------- data Journey ---------- */
  var J=ls.get('jr85',null)||{};
  J.songs=J.songs||{};J.fav=J.fav||0;J.md=J.md||0;J.night=J.night||0;J.early=J.early||0;J.t=J.t||'';J.d=J.d||dk();J.ok=J.ok||0;
  function sv(){ls.set('jr85',J)}
  function roll(){if(J.d!==dk()){J.d=dk();J.songs={};J.fav=0;J.ok=0;sv()}}
  roll();
  function missions(){var s=Math.floor((ls.get('wk',{})[dk()]||0)/60),n=Object.keys(J.songs).length;
    return[['⏱','Dengar 20 menit hari ini',Math.min(s,20),20,' mnt'],['🎵','Putar 5 lagu berbeda',Math.min(n,5),5,' lagu'],['♥','Tambah 1 lagu ke Favorit',Math.min(J.fav,1),1,'']]}
  function chk(){if(J.ok)return;var m=missions();if(m.every(function(x){return x[2]>=x[3]})){J.ok=1;J.md++;sv();try{toast('Semua misi hari ini selesai 🎉')}catch(e){}}}
  var _s=stat,tk=0;
  stat=function(a){var b=+stt.tot||0;_s(a);var d=(+stt.tot||0)-b;
    try{if(d>0&&d<5&&cur){roll();if(cur._cn)J.songs[cur.id]=1;var h=new Date().getHours();if(h>=22||h<4)J.night+=d;if(h>=4&&h<8)J.early+=d;chk();if(Date.now()-tk>15000){tk=Date.now();sv()}}}catch(e){}};
  var _f=fav;
  fav=function(){var was=!!(cur&&isF(cur));_f.apply(this,arguments);try{if(cur&&!was&&isF(cur)){roll();J.fav++;chk();sv()}}catch(e){}};
  addEventListener('pagehide',sv);

  var LV=[[0,'Pendengar Baru','🌱'],[60,'Penikmat Musik','🎧'],[300,'Pecinta Lagu','💜'],[900,'Melodi Setia','🎶'],[2400,'Audiophile','🔊'],[6000,'Legenda Musik','👑'],[15000,'Maestro Loopify','🏆']];
  function xp(){return Math.floor((+stt.tot||0)/60)+10*J.md}
  function lvl(){var x=xp(),i=0;while(i<LV.length-1&&x>=LV[i+1][0])i++;var nx=LV[i+1];
    return{i:i,n:LV[i][1],e:LV[i][2],x:x,hi:nx?nx[0]:null,nn:nx?nx[1]:'',p:nx?(x-LV[i][0])/(nx[0]-LV[i][0]):1}}
  function streak(){var wk=ls.get('wk',{}),n=0,d=new Date();if((wk[dk(d)]||0)<30)d=new Date(d.getTime()-864e5);
    while((wk[dk(d)]||0)>=30){n++;d=new Date(d.getTime()-864e5)}return n}
  function titles(){var tot=+stt.tot||0,na=Object.keys(stt.ar||{}).length;
    return[['🌙','Night Owl','Dengar 1 jam antara 22.00 dan 04.00',J.night>=3600],['🌅','Early Bird','Dengar 30 menit antara 04.00 dan 08.00',J.early>=1800],
      ['🧭','Explorer','Dengar 10 artis berbeda',na>=10],['🔥','Setia','Streak 7 hari',streak()>=7],['💿','Kolektor','20 lagu di Favorit',favs.length>=20],
      ['🎸','Music Addict','Dengar 50 jam',tot>=180000],['🏅','Rajin Misi','Selesaikan misi harian 5 kali',J.md>=5]]}
  function fmtH(s){var h=Math.floor(s/3600),m=Math.round(s%3600/60);if(m==60){h++;m=0}return h?h+' j '+m+' mnt':m+' mnt'}

  window.goJourney85=function(){rbP=0;roll();var L=lvl(),ms=missions(),ts=titles(),n=ts.filter(function(x){return x[3]}).length,tot=+stt.tot||0,na=Object.keys(stt.ar||{}).length;
    sub(shd('Music Journey')+
      '<div class="x85h"><div class="x85e">'+L.e+'</div><b>'+E(L.n)+'</b><small>Level '+(L.i+1)+' · '+L.x+' XP'+(L.hi?' / '+L.hi:'')+'</small>'+
      '<div class="x85p"><i style="width:'+Math.round(L.p*100)+'%"></i></div><small>'+(L.hi?(L.hi-L.x)+' XP lagi menuju '+E(L.nn):'Level tertinggi tercapai')+'</small>'+(J.t?'<span class="x85t">'+E(J.t)+'</span>':'')+'</div>'+
      '<div class="x85s"><div><i>🔥</i><b>'+streak()+'</b><small>hari beruntun</small></div><div><i>⏱</i><b>'+E(fmtH(tot))+'</b><small>total dengar</small></div><div><i>🎤</i><b>'+na+'</b><small>artis</small></div></div>'+
      '<div class="sec"><h3>Misi hari ini'+(J.ok?' ✅':'')+'</h3></div><div class="x85m">'+ms.map(function(m){var ok=m[2]>=m[3];
        return'<div class="'+(ok?'ok':'')+'"><span>'+m[0]+'</span><div><b>'+m[1]+'</b><div class="x85p s"><i style="width:'+Math.round(m[2]/m[3]*100)+'%"></i></div></div><small>'+(ok?'✓':m[2]+'/'+m[3]+m[4])+'</small></div>'}).join('')+'</div>'+
      '<div class="sec"><h3>Gelar ('+n+'/'+ts.length+')</h3></div><small style="display:block;margin:0 4px 8px;color:var(--mu)">Ketuk gelar yang terbuka untuk dipasang di Beranda.</small><div class="x85b">'+
      ts.map(function(x,i){return'<div class="'+(x[3]?(J.t===x[1]?'on':''):'off')+'" onclick="'+(x[3]?'tit85('+i+')':'')+'"><i>'+x[0]+'</i><b>'+E(x[1])+'</b><small>'+E(x[3]?(J.t===x[1]?'Dipakai':'Terbuka'):x[2])+'</small></div>'}).join('')+'</div>')};
  window.tit85=function(i){var t=titles()[i];if(!t||!t[3])return;J.t=(J.t===t[1])?'':t[1];sv();goJourney85()};

  /* ---------- Artis Favorit ---------- */
  function favArtists(){return Object.keys(stt.ar||{}).map(function(n){return{n:n,s:+stt.ar[n]||0}}).filter(function(x){return x.s>20&&x.n&&x.n!=='Tidak diketahui'}).sort(function(a,b){return b.s-a.s}).slice(0,8).map(function(x){return x.n})}

  /* ---------- Discover Swipe ---------- */
  var SW={deck:[],i:0,liked:[],auto:false,busy:false};
  function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
  function seenSet(){var o={};(ls.get('sw85',[])||[]).forEach(function(k){o[k]=1});return o}
  function markSeen(id){var a=ls.get('sw85',[])||[];a.push(String(id));ls.set('sw85',a.slice(-300))}
  function build(){
    var qs=['lagu populer indonesia'].concat(favArtists().slice(0,2).map(function(a){return a+' lagu'}));
    return Promise.all(qs.map(function(q){return ytSearch(q).catch(function(){return[]})})).then(function(rs2){
      var base=(Array.isArray(trRes)?trRes:[]).concat([].concat.apply([],rs2),sg().slice(0,20)),seen=seenSet(),have={},out=[];
      base.forEach(function(t){if(!t||t.id==null||have[t.id]||seen[String(t.id)]||isF(t))return;have[t.id]=1;if(t.h==null)t.h=hh(t.title);out.push(t)});
      return shuffle(out).slice(0,30)})}
  window.goSwipe85=function(){rbP=0;SW.busy=true;
    sub(shd('Discover Swipe')+'<div class="x85w" id="x85w"><div class="em">Menyiapkan lagu untukmu…</div></div>');
    build().then(function(d){SW.deck=d;SW.i=0;SW.liked=[];SW.busy=false;lists.sw85=d;drawSw()})};
  function drawSw(){var w=document.getElementById('x85w');if(!w)return;var d=SW.deck,i=SW.i;
    if(!d.length){w.innerHTML='<div class="em">Belum ada lagu baru untuk ditemukan.<br><a style="color:var(--p2)" onclick="goSwipe85()">Coba lagi</a></div>';return}
    if(i>=d.length){lists.swl=SW.liked.slice();w.innerHTML='<div class="x85d"><div class="x85e">🎉</div><b>Semua sudah dilihat</b><small>'+SW.liked.length+' lagu masuk Favorit</small>'+(SW.liked.length?'<button class="btn" onclick="play(lists.swl,0);openP()">▶ Putar yang disukai</button>':'')+'<button class="btn g" onclick="x85more()">Temukan lagi</button></div>';return}
    var cards=[2,1,0].map(function(k){var t=d[i+k];if(!t)return'';return'<div class="x85c" data-k="'+k+'" style="--k:'+k+'"><img src="'+E(cov(t))+'" alt="" draggable="false"><div class="x85i"><b>'+E(t.title)+'</b><small>'+E(t.artist)+'</small></div><i class="x85l">SUKA</i><i class="x85n">LEWATI</i></div>'}).join('');
    w.innerHTML='<div class="x85k">'+cards+'</div><div class="x85a"><button class="x85x" onclick="x85act(-1)" aria-label="Lewati">✕</button><button class="x85y" onclick="x85pv()" aria-label="Putar cuplikan">▶</button><button class="x85z" onclick="x85act(1)" aria-label="Suka">♥</button></div><small class="x85q">'+(i+1)+' / '+d.length+' · geser kanan untuk suka, kiri untuk lewati</small>';
    bindDrag(w.querySelector('.x85c[data-k="0"]'));
    if(SW.auto)x85pv(true)}
  window.x85more=function(){var a=ls.get('sw85',[])||[];goSwipe85()};
  window.x85pv=function(q){var t=SW.deck[SW.i];if(!t)return;SW.auto=true;try{play(SW.deck,SW.i)}catch(e){}};
  window.x85act=function(dir){if(SW.busy)return;var c=document.querySelector('.x85c[data-k="0"]');if(!c)return;fly(c,dir)};
  function fly(c,dir){if(SW.busy)return;SW.busy=true;c.style.transition='transform .28s ease-in,opacity .28s';c.style.transform='translate('+(dir*140)+'%,-6%) rotate('+(dir*22)+'deg)';c.style.opacity='0';
    var t=SW.deck[SW.i];
    if(dir>0&&t&&!isF(t)){favs=favs.concat([svt(t)]);ls.set('favs',favs);SW.liked.push(t);roll();J.fav++;chk();sv()}
    if(t)markSeen(t.id);
    setTimeout(function(){SW.i++;SW.busy=false;drawSw()},260)}
  function bindDrag(c){if(!c)return;var sx=0,sy=0,dx=0,on=0,pid=null;
    c.addEventListener('pointerdown',function(e){if(SW.busy)return;on=1;sx=e.clientX;sy=e.clientY;dx=0;pid=e.pointerId;try{c.setPointerCapture(pid)}catch(x){}c.style.transition='none'});
    c.addEventListener('pointermove',function(e){if(!on)return;dx=e.clientX-sx;var dy=(e.clientY-sy)*.25;c.style.transform='translate('+dx+'px,'+dy+'px) rotate('+(dx/18)+'deg)';
      var p=Math.min(1,Math.abs(dx)/110);c.querySelector('.x85l').style.opacity=dx>0?p:0;c.querySelector('.x85n').style.opacity=dx<0?p:0});
    function end(){if(!on)return;on=0;if(Math.abs(dx)>100){fly(c,dx>0?1:-1)}else{c.style.transition='transform .25s cubic-bezier(.2,1.4,.4,1)';c.style.transform='';c.querySelector('.x85l').style.opacity=0;c.querySelector('.x85n').style.opacity=0}}
    c.addEventListener('pointerup',end);c.addEventListener('pointercancel',end)}

  /* ---------- sisipkan ke Beranda & menu profil ---------- */
  function inject(){try{
    var v=document.getElementById('v');if(!v)return;
    if(v.querySelector('.hero')){
      if(!v.querySelector('[data-x85="j"]')){var L=lvl(),ms=missions(),dn=ms.filter(function(x){return x[2]>=x[3]}).length,jc=document.createElement('div');jc.setAttribute('data-x85','j');
        jc.innerHTML='<div class="x85j" onclick="goJourney85()"><div class="x85e">'+L.e+'</div><div><b>'+E(L.n)+(J.t?' · '+E(J.t):'')+'</b><small>Misi hari ini '+dn+'/'+ms.length+' · 🔥 '+streak()+' hari</small><div class="x85p s"><i style="width:'+Math.round(L.p*100)+'%"></i></div></div></div>'+
          '<div class="x85r"><button onclick="goSwipe85()"><i>💘</i><b>Discover Swipe</b><small>Geser untuk temukan lagu</small></button><button onclick="goJourney85()"><i>🧭</i><b>Music Journey</b><small>Level, misi, gelar</small></button></div>';
        var sec=v.querySelector('.sec');if(sec)sec.parentNode.insertBefore(jc,sec);else v.appendChild(jc)}
    }
    if(!v.querySelector('[data-x85="m"]')){var s=v.querySelector('.ft[onclick="goStat()"]');
      if(s){[['🧭','Music Journey','goJourney85()'],['💘','Discover Swipe','goSwipe85()']].forEach(function(x){var d=document.createElement('div');d.className='ft';d.setAttribute('data-x85','m');d.setAttribute('onclick',x[2]);d.innerHTML='<span>'+x[0]+'</span><div>'+x[1]+'</div>';s.parentNode.insertBefore(d,s)})}}
  }catch(e){console.error('[loopify] x85',e)}}
  var it;try{new MutationObserver(function(){clearTimeout(it);it=setTimeout(inject,120)}).observe(document.body,{childList:true,subtree:true})}catch(e){}
  window.x85={lvl:lvl,titles:titles,streak:streak,fmtH:fmtH,xp:xp,J:function(){return J}};
  inject();
})();
}catch(e){console.error('[loopify] extra85.js',e)}

/* ==== extra86.js ==== */
try{
/* v6.1 Pecah video panjang jadi antrian lagu. Video YouTube >= 25 menit (album penuh, kompilasi, mix sejam) diperiksa
   saat diputar: server (api/yt-music.js?tracks=ID) membaca daftar waktu dari deskripsi atau komentar teratas, lalu entri
   panjang itu diganti lagu-lagu di dalamnya (memakai mekanisme track milik extra51.js: satu video, loncat ke detik mulai).
   Berlaku dari mana pun lagunya diputar (trending, favorit, riwayat, tautan, Daily Mix). Tanpa daftar waktu: tetap satu video. */
(function(){
  'use strict';
  var MIN=1500, CK='sp86', cache=ls.get(CK,{}), busy=0;
  function saveC(vid,tr){try{cache[vid]=tr;var ks=Object.keys(cache);if(ks.length>40)delete cache[ks[0]];ls.set(CK,cache)}catch(e){}}
  function items(t,tr){
    var vid=vidOf(t);
    return tr.map(function(x,i){var v=mkV(vid,x[2],t.artist);v.id='y'+vid+'@'+x[0];v.ss=x[0];v.se=x[1];v.alb=String(t.title||'').slice(0,120);v.tn=i+1;return v});
  }
  function apply(t,tr){
    try{
      if(cur!==t||act!==yAct)return;               /* pengguna sudah pindah lagu */
      var at=q.indexOf(t);if(at<0)return;
      var L=items(t,tr),pos=0;try{pos=yp.getCurrentTime()||0}catch(e){}
      var k=0;L.forEach(function(x,i){if(pos>=x.ss)k=i});
      q=q.slice(0,at).concat(L,q.slice(at+1));qi=at+k;cur=L[k];vcur=cur;vq=q.slice();vi=qi;
      cur._pt=0;cur._cn=0;cur._xf=0;lastCt=0;
      try{$('#vtt').textContent=cur.title;$('#vch').textContent=cur.artist}catch(e){}
      try{hist=[svt(cur)].concat(hist.filter(function(x){return x.id!=cur.id})).slice(0,12);ls.set('hist',hist)}catch(e){}
      try{ms();thm(cur)}catch(e){}
      try{rp();rn()}catch(e){}
      try{toast('Dipecah jadi '+L.length+' lagu')}catch(e){}
    }catch(e){console.error('[loopify] split86',e)}
  }
  function check(){
    try{
      if(busy||act!==yAct||!cur||!cur.yt||cur.se||cur._sp||!yp||!vPlaying())return;
      var d=0;try{d=yp.getDuration()||0}catch(e){}
      if(d<MIN)return;
      var t=cur,vid=vidOf(t);if(!vid)return;
      t._sp=1;
      if(cache[vid]){apply(t,cache[vid]);return}
      busy=1;
      fetch('/api/yt-music?tracks='+encodeURIComponent(vid)+'&d='+Math.round(d))
        .then(function(r){return r.ok?r.json():null})
        .then(function(j){busy=0;var tr=j&&Array.isArray(j.tracks)?j.tracks:[];if(tr.length>=3){saveC(vid,tr);apply(t,tr)}})
        .catch(function(){busy=0});
    }catch(e){busy=0}
  }
  setInterval(check,1500);
})();
}catch(e){console.error('[loopify] extra86.js',e)}

/* ==== extra90.js ==== */
try{
/* extra90 - Tombol / gestur kembali bawaan hp.
   Urutan: tutup dialog/sheet/pemutar teratas -> mundur ke halaman sebelumnya -> (di Beranda) baru keluar.
   - APK: MainActivity.onBackPressed memanggil window.lpBack(); kalau hasilnya 1 berarti sudah ditangani, kalau tidak app diminimalkan.
   - PWA / browser: gestur kembali memicu popstate; riwayat dijaga satu langkah supaya bisa dicegat. */
(function () {
  var stack = [], inBack = 0, MAX = 30;

  function pgNow() { try { return pg; } catch (e) { return 'home'; } }
  function $(s) { return document.querySelector(s); }
  function esc() {
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
  }

  /* Catat tiap perpindahan halaman supaya bisa dimundurkan satu per satu. */
  var g0 = window.go;
  if (typeof g0 === 'function') {
    window.go = function (p) {
      var prev = pgNow();
      var r = g0.apply(this, arguments);
      if (!inBack && typeof p === 'string' && p !== prev) {
        stack.push(prev);
        if (stack.length > MAX) stack.shift();
      }
      return r;
    };
  }

  function back() {
    /* 1. layar penuh */
    if (document.fullscreenElement) {
      try { document.exitFullscreen(); } catch (e) {}
      return true;
    }
    /* 2. dialog (konfirmasi, input, kartu bagikan) dan modal pembaruan */
    if ($('.ud') || $('#x59m')) { esc(); return true; }
    /* 3. sheet menu lagu */
    if ($('#x49sh')) {
      var c = $('#x49sh [data-x49c]');
      if (c) c.click(); else esc();
      return true;
    }
    /* 4. panel Studio */
    var s82 = $('#lf82.on');
    if (s82) { esc(); return true; }
    /* 5. overlay bawaan: kr, dr, video, pemutar, sub-halaman */
    var ov = $('#kr.on,#dr.on,#vo.on,#pl.on,#sp.on');
    if (ov && typeof ovc === 'function') { ovc(); return true; }
    /* 6. mundur ke halaman sebelumnya, lalu ke Beranda */
    if (typeof window.go === 'function') {
      var cur = pgNow(), to = null;
      while (stack.length) {
        var p = stack.pop();
        if (p !== cur) { to = p; break; }
      }
      if (!to && cur !== 'home') to = 'home';
      if (to) {
        inBack = 1;
        try { window.go(to); } finally { inBack = 0; }
        return true;
      }
    }
    return false; /* sudah di Beranda: biarkan keluar */
  }

  window.lpBack = function () {
    try { return back(); } catch (e) { console.error('[loopify] lpBack', e); return false; }
  };

  /* PWA / browser: simpan satu entri riwayat cadangan agar gestur kembali bisa dicegat. */
  var armed = 0;
  function arm() {
    try { history.pushState({ lp: 1 }, ''); armed = 1; } catch (e) {}
  }
  try { history.replaceState({ lp: 0 }, ''); arm(); } catch (e) {}
  window.addEventListener('popstate', function () {
    if (!armed) return;
    armed = 0;
    if (window.lpBack()) arm();
    else { try { history.back(); } catch (e) {} } /* di Beranda: lanjut mundur = keluar */
  });
})();
}catch(e){console.error('[loopify] extra90.js',e)}

/* ==== extra92.js ==== */
try{
/* Loopify v6.3 - cadangan saat kuota/akses YouTube habis.
   Pencarian: hasil JioSaavn + Deezer memang sudah tampil sendiri (YouTube hanya tambahan), jadi tidak berhenti.
   Pemutaran: lagu Deezer (dz) tidak punya audio sendiri, dulu selalu dicarikan versi YouTube. Sekarang:
   1) Bila YouTube terdeteksi mati (429 kuota/rate limit atau 501 belum diaktifkan; ingatan 10 menit),
      lagu Deezer langsung dicarikan di JioSaavn (audio langsung, tanpa kuota YouTube).
   2) Bila YouTube sehat tetapi gagal menemukan lagunya, JioSaavn dicoba sebagai cadangan terakhir.
   Jalur lagu JioSaavn (jio) tidak berubah: sudah diputar langsung. Dimuat paling akhir supaya membungkus semua resolveRec lain. */
(function () {
  'use strict';
  var W = window, OUT = 0, TTL = 600000;
  var YT = /\/api\/(yt-music|yt-search)\?/;

  var rf = typeof W.fetch === 'function' ? W.fetch : null;
  if (rf) {
    W.fetch = function (u, o) {
      var p = rf.call(W, u, o);
      if (typeof u === 'string' && YT.test(u)) {
        p.then(function (r) {
          if (r && (r.status === 429 || r.status === 501)) OUT = Date.now();
          else if (r && r.ok) OUT = 0;
        }, function () {});
      }
      return p;
    };
  }
  function ytOut() { return OUT > 0 && Date.now() - OUT < TTL; }

  var SC = W.SearchCore;
  function nrm(s) { return SC ? SC.norm(s) : String(s || '').toLowerCase().trim(); }
  function cleanT(s) { return nrm(String(s || '').replace(/\(.*?\)|\[.*?\]/g, ' ').split(/\s[-\u2013\u2014|]\s/)[0]); }
  function singer(s) { return String(s || '').split(/\s*(?:,|&|;|\bfeat\.?\s|\bft\.?\s)\s*/i)[0].replace(/\s*-\s*topic$/i, '').trim(); }

  async function viaJio(t) {
    var a = singer(t.artist);
    if (/^tidak diketahui$/i.test(a)) a = '';
    var r = await fetch('/api/jiosaavn?action=search&q=' + encodeURIComponent((a + ' ' + t.title).trim()));
    var list = r.ok ? await r.json() : [];
    if (!Array.isArray(list)) return false;
    var ct = cleanT(t.title), na = nrm(a);
    var m = list.filter(function (x) { return x && x.id && cleanT(x.title) === ct && (!na || nrm(x.artist).indexOf(na) >= 0); })[0];
    if (!m) return false;
    var s = await fetch('/api/jiosaavn?action=stream&id=' + encodeURIComponent(m.id) + '&t=' + encodeURIComponent(t.title || '') + '&a=' + encodeURIComponent(a));
    var j = s.ok ? await s.json() : {};
    if (j && /^https:\/\//.test(j.url || '')) {
      Object.assign(t, { url: j.url, jio: 1, jid: m.id, rec: 0, nf: 0, yt: 0 });
      return true;
    }
    return false;
  }

  if (typeof W.resolveRec === 'function' || typeof resolveRec === 'function') {
    var _rr = resolveRec;
    resolveRec = async function (t) {
      var cand = !!(t && t.dz && !t.url && !t.vid);
      if (cand && ytOut()) { try { if (await viaJio(t)) return true; } catch (e) {} }
      var ok = await _rr(t);
      if (ok || !cand) return ok;
      try { if (await viaJio(t)) return true; } catch (e) {}
      return ok;
    };
  }
  W.x92 = { ytOut: ytOut, viaJio: viaJio, _reset: function () { OUT = 0; } };
})();
}catch(e){console.error('[loopify] extra92.js',e)}

/* ==== extra93.js ==== */
try{
/* Loopify v6.4 Premium Studio, bagian 1 (pasangan extra93.css; bagian 2 ada di extra94.js).
   - Hi-Fi Audio: kualitas Otomatis/Normal/High/Ultra (berlaku untuk lagu JioSaavn lewat parameter br), indikator di pemutar,
     info bitrate/format, otomatis menurut jaringan.
   - Statistik per hari (pd93) supaya Loopify Wrapped punya periode Minggu ini / Bulan ini / Bulan lalu / Tahun ini,
     ditambah slide Jam favorit, Hari favorit, dan perkiraan Genre.
   - DJ Mode Pro: crossfade 0-12 dtk, tanpa jeda, Bass/Treble/Balance, preset, beat matching (BPM dari file perangkat).
   Dimuat setelah extra92.js. */
(function () {
  'use strict';
  var W = window, D = document;
  var E = function (s) { return esc(s); };
  function $1(s, r) { return (r || D).querySelector(s); }
  function pad(n) { return String(n).padStart(2, '0'); }
  function dk(d) { d = d || new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }

  /* ---------- pengaturan bersama (dipakai juga oleh extra94.js) ---------- */
  var P = ls.get('p93', null) || {};
  P.q = P.q || 'auto'; P.sd = !!P.sd; P.bal = +P.bal || 0; P.bm = !!P.bm;
  function sv() { ls.set('p93', P); }
  W.x93 = { P: P, sv: sv };

  /* ---------- Hi-Fi Audio ---------- */
  var BR = { normal: 96, high: 160, ultra: 320 };
  var QL = { auto: 'Otomatis', normal: 'Normal', high: 'High', ultra: 'Ultra' };
  function net() {
    var c = navigator.connection || navigator.mozConnection || navigator.webkitConnection || {};
    return { t: c.effectiveType || '', d: +c.downlink || 0, s: !!c.saveData, ty: c.type || '' };
  }
  function autoQ() {
    var n = net();
    if (n.s || /^(slow-2g|2g)$/.test(n.t)) return 'normal';
    if (n.t === '3g' || (n.d && n.d < 1.5)) return 'normal';
    if (n.t === '4g' && n.d && n.d < 6) return 'high';
    return 'ultra';
  }
  function effQ() {
    if (P.sd && net().ty === 'cellular') return 'normal';
    return P.q === 'auto' ? autoQ() : (BR[P.q] ? P.q : 'ultra');
  }
  var rf = typeof W.fetch === 'function' ? W.fetch : null;
  if (rf) {
    W.fetch = function (u, o) {
      try { if (typeof u === 'string' && u.indexOf('/api/jiosaavn?action=stream') === 0 && u.indexOf('&br=') < 0) u += '&br=' + BR[effQ()]; } catch (e) {}
      return rf.call(W, u, o);
    };
  }
  function brOfUrl(u) { var m = /[_\/-](\d{2,3})(?:kbps)?\.(?:mp4|mp3|m4a|aac)(?:\?|$)/i.exec(String(u || '')); return m ? +m[1] : 0; }
  var MIME = [[/flac/i, 'FLAC', 1], [/wav|wave/i, 'WAV', 1], [/mpeg|mp3/i, 'MP3', 0], [/mp4|m4a|aac/i, 'AAC', 0], [/ogg|opus|vorbis/i, 'OGG', 0], [/webm/i, 'WebM', 0]];
  function fmtOf(s) { for (var i = 0; i < MIME.length; i++) if (MIME[i][0].test(s || '')) return { f: MIME[i][1], l: !!MIME[i][2] }; return { f: '', l: false }; }
  function info(t) {
    t = t || cur; if (!t) return null;
    var o = { src: '', br: 0, f: '', lossless: false, note: '' };
    if (t.loc || t.blob) {
      o.src = 'File perangkat';
      var m = fmtOf((t.blob && t.blob.type) || (t.name || t.title || '').replace(/^.*\./, ''));
      o.f = m.f; o.lossless = m.l;
      var dur = act && isFinite(act.duration) ? act.duration : 0;
      if (t.blob && t.blob.size && dur > 5) o.br = Math.round(t.blob.size * 8 / dur / 1000);
      o.note = 'Diputar apa adanya dari file; equalizer dan balance aktif.';
    } else if (t.yt) {
      o.src = 'YouTube'; o.f = 'AAC/Opus'; o.note = 'Kualitas diatur otomatis oleh YouTube (sekitar 128 kbps untuk audio).';
    } else if (t.jio || /saavncdn|jiosaavn/i.test(t.url || '')) {
      o.src = 'JioSaavn'; o.f = 'AAC'; o.br = brOfUrl(t.url); o.note = 'Sesuai pilihan kualitas streaming kamu.';
    } else {
      o.src = t.radio ? 'Radio' : 'Streaming';
      var e = /\.(mp3|aac|m4a|ogg|opus|flac)(?:\?|$)/i.exec(t.url || ''); if (e) o.f = fmtOf(e[1]).f || e[1].toUpperCase();
      o.br = brOfUrl(t.url);
    }
    o.tier = o.lossless || o.br >= 256 ? 'ULTRA' : o.br >= 128 ? 'HIGH' : o.br > 0 ? 'NORMAL' : '';
    return o;
  }
  function pill(o) {
    if (!o) return '';
    var a = o.lossless ? 'LOSSLESS' : (o.tier || (o.src === 'YouTube' ? 'AUTO' : 'AUDIO'));
    var b = o.lossless ? (o.f || '') : (o.br ? o.br + ' kbps' : '');
    return '<button class="x93q ' + (o.lossless || o.tier === 'ULTRA' ? 'hi' : '') + '" onclick="goHifi93()" aria-label="Kualitas audio"><b>' + E(a) + '</b>' + (b ? ' ' + E(b) : '') + (o.f && !o.lossless ? ' · ' + E(o.f) : '') + '</button>';
  }
  function pills() {
    var h = pill(info());
    var dj = W.x93dj && W.x93dj.on ? '<button class="x93q dj" onclick="goDJ93()"><b>DJ</b> ' + E(W.x93dj.label || 'aktif') + '</button>' : '<button class="x93q dj" onclick="goDJ93()"><b>🤖</b> AI DJ</button>';
    var bp = P.bm && W.x93bpm && W.x93bpm() ? '<button class="x93q" onclick="goDjPro93()"><b>' + W.x93bpm() + '</b> BPM</button>' : '';
    return '<div class="x93pills" id="x93pills">' + h + dj + bp + '</div>';
  }
  function refreshPills() { var p = $1('#x93pills'); if (p) p.outerHTML = pills(); }
  var _rp = rp;
  rp = function () {
    _rp.apply(this, arguments);
    try { var pa = $1('#pl .pa'); if (pa && !$1('#x93pills')) pa.insertAdjacentHTML('afterend', pills()); } catch (e) {}
  };
  [A, B].forEach(function (a) { a.addEventListener('loadedmetadata', function () { setTimeout(refreshPills, 60); }); });
  W.x93refreshPills = refreshPills;

  W.goHifi93 = function () { rbP = isPlO(); hifiR(); };
  function isPlO() { try { return $1('#pl').classList.contains('on') ? 1 : 0; } catch (e) { return 0; } }
  function hifiR() {
    var o = info(), n = net(), e = effQ();
    var QD = { auto: 'Menyesuaikan jaringan', normal: '96 kbps · hemat data', high: '160 kbps · seimbang', ultra: '320 kbps · terbaik' };
    sub(shd('Hi-Fi Audio') +
      '<div class="x93hero"><i>💎</i><b>Kualitas streaming</b><small>Sekarang: ' + E(QL[e]) + ' (' + BR[e] + ' kbps)' + (P.q === 'auto' ? ' · otomatis' : '') + '</small></div>' +
      '<div class="x93opts">' + ['auto', 'normal', 'high', 'ultra'].map(function (k) {
        return '<button class="' + (P.q === k ? 'on' : '') + '" onclick="x93q(\'' + k + '\')"><b>' + QL[k] + '</b><small>' + QD[k] + '</small></button>';
      }).join('') + '</div>' +
      '<div class="ft" onclick="x93sd()"><div>Hemat data di jaringan seluler<br><small>Paksa Normal saat memakai data seluler</small></div><i class="sw ' + (P.sd ? 'on' : '') + '"></i></div>' +
      '<div class="sec"><h3>Sedang diputar</h3></div>' +
      (o ? '<div class="x93card"><div><small>Sumber</small><b>' + E(o.src) + '</b></div><div><small>Bitrate</small><b>' + (o.br ? o.br + ' kbps' : 'Otomatis') + '</b></div><div><small>Format</small><b>' + E(o.f || '-') + (o.lossless ? ' · lossless' : '') + '</b></div></div><p class="x93n">' + E(o.note) + '</p>' : '<p class="x93n">Putar lagu dulu untuk melihat kualitasnya.</p>') +
      '<div class="sec"><h3>Jaringan</h3></div>' +
      '<div class="x93card"><div><small>Jenis</small><b>' + E(n.t ? n.t.toUpperCase() : 'Tidak diketahui') + '</b></div><div><small>Kecepatan</small><b>' + (n.d ? n.d + ' Mbps' : '-') + '</b></div><div><small>Hemat data</small><b>' + (n.s ? 'Aktif' : 'Mati') + '</b></div></div>' +
      '<p class="x93n">Pilihan kualitas berlaku untuk lagu JioSaavn dan dipakai mulai lagu berikutnya. Lagu YouTube diatur oleh YouTube, sedangkan file dari perangkat diputar apa adanya.</p>');
  }
  W.x93q = function (k) { P.q = k; sv(); hifiR(); refreshPills(); };
  W.x93sd = function () { P.sd = !P.sd; sv(); hifiR(); };
  try { var nc = navigator.connection; if (nc && nc.addEventListener) nc.addEventListener('change', function () { if ($1('#sp.on .x93hero')) hifiR(); }); } catch (e) {}

  /* ---------- statistik per hari (periode Wrapped) ---------- */
  var PD = ls.get('pd93', null) || {}, pdT = 0;
  var GN = [['Dangdut/Koplo', /dangdut|koplo|ndx|denny caknan|happy asmara|rhoma|via vallen|nella kharisma/i], ['K-Pop', /blackpink|bts\b|newjeans|twice|stray kids|aespa|seventeen|kpop|k-pop|ive\b|itzy/i],
    ['Religi', /sholawat|nasyid|islami|qasidah|ngaji|religi|gamma1|hijrah/i], ['Jawa/Campursari', /didi kempot|campursari|guyon waton|jawa|ngamen|sobat ambyar|woro widowati/i],
    ['Lo-fi/Chill', /lo-?fi|chill|relax|study|santai|ambient/i], ['Akustik', /akustik|acoustic|unplugged|stripped/i], ['Hip-hop/Rap', /hip.?hop|\brap\b|trap|drill|young lex|rich brian/i],
    ['EDM/Remix', /\bedm\b|remix|\bdj\b|house|techno|dance|nightcore/i], ['Rock/Metal', /rock|metal|punk|grunge|\bpadi\b|dewa 19|slank|noah|ungu\b/i], ['Jazz', /jazz|blues|bossa|soul/i], ['Pop', /pop|tulus|raisa|isyana|hindia|juicy luicy|mahalini|nadin amizah|sheila/i]];
  function genreOf(t) { var s = (t.title || '') + ' ' + (t.artist || ''); for (var i = 0; i < GN.length; i++) if (GN[i][1].test(s)) return GN[i][0]; return ''; }
  function prune() {
    var lim = dk(new Date(Date.now() - 400 * 864e5)); Object.keys(PD).forEach(function (k) { if (k < lim) delete PD[k]; });
  }
  function flush(force) { if (force || Date.now() - pdT > 20000) { pdT = Date.now(); prune(); ls.set('pd93', PD); } }
  var _st = stat;
  stat = function (a) {
    var b = +stt.tot || 0; _st(a);
    try {
      var d = (+stt.tot || 0) - b;
      if (d > 0 && d < 5 && cur) {
        var k = dk(), x = PD[k] || (PD[k] = { t: 0, pl: {}, ar: {}, h: {}, g: {} });
        x.t += d;
        var e = x.pl[cur.id] || (x.pl[cur.id] = { s: 0, t: String(cur.title || '').slice(0, 80), a: String(cur.artist || '').slice(0, 60), n: 0 });
        e.s += d; if (cur._cn && !cur._pd) { cur._pd = 1; e.n++; }
        var an2 = cur.artist || 'Tidak diketahui'; x.ar[an2] = (x.ar[an2] || 0) + d;
        var h = new Date().getHours(); x.h[h] = (x.h[h] || 0) + d;
        var g = genreOf(cur); if (g) x.g[g] = (x.g[g] || 0) + d;
        var ks = Object.keys(x.pl); if (ks.length > 40) { ks.sort(function (p, q2) { return x.pl[p].s - x.pl[q2].s; }); delete x.pl[ks[0]]; }
        flush();
      }
    } catch (e) {}
  };
  var _pl0 = play;
  play = function (l, i) { try { if (l && l[i]) l[i]._pd = 0; } catch (e) {} return _pl0.apply(this, arguments); };
  addEventListener('pagehide', function () { flush(true); });

  function days(p) {
    var n = new Date(), out = [], i, d;
    if (p === 'w0') { for (i = 0; i < 7; i++) out.push(dk(new Date(n.getTime() - i * 864e5))); }
    else if (p === 'm0' || p === 'm1') { var m = n.getMonth() - (p === 'm1' ? 1 : 0), y = n.getFullYear(); if (m < 0) { m += 12; y--; } var dim = new Date(y, m + 1, 0).getDate(); for (d = 1; d <= dim; d++) out.push(y + '-' + pad(m + 1) + '-' + pad(d)); }
    else if (p === 'y0') { var yy = n.getFullYear(); Object.keys(PD).forEach(function (k) { if (k.indexOf(yy + '-') === 0) out.push(k); }); }
    else Object.keys(PD).forEach(function (k) { out.push(k); });
    return out;
  }
  function agg(p) {
    var r = { tot: 0, pl: {}, ar: {}, h: {}, g: {}, wd: {} };
    days(p).forEach(function (k) {
      var x = PD[k]; if (!x) return; r.tot += x.t;
      Object.keys(x.pl).forEach(function (id) { var e = x.pl[id], o = r.pl[id] || (r.pl[id] = { s: 0, t: e.t, a: e.a, n: 0 }); o.s += e.s; o.n += e.n; });
      Object.keys(x.ar).forEach(function (a) { r.ar[a] = (r.ar[a] || 0) + x.ar[a]; });
      Object.keys(x.h).forEach(function (h) { r.h[h] = (r.h[h] || 0) + x.h[h]; });
      Object.keys(x.g).forEach(function (g) { r.g[g] = (r.g[g] || 0) + x.g[g]; });
      var w = new Date(k + 'T12:00:00').getDay(); r.wd[w] = (r.wd[w] || 0) + x.t;
    });
    return r;
  }
  W.wrSrc = function (p) { return !p || p === 'all' ? null : agg(p); };
  W.wrLabel = function (p) { return ({ all: 'sepanjang waktu', w0: '7 hari terakhir', m0: 'bulan ini', m1: 'bulan lalu', y0: 'tahun ' + new Date().getFullYear() })[p] || 'sepanjang waktu'; };
  function top(o) { var k = Object.keys(o).sort(function (a, b) { return o[b] - o[a]; }); return k.length ? k[0] : null; }
  var HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  function extraStats() {
    var p = W.wrPeriod || 'all', a = agg(p), h = top(a.h), w = top(a.wd), g = top(a.g);
    return { a: a, h: h == null ? null : +h, w: w == null ? null : +w, g: g, ok: a.tot > 120 };
  }
  W.wrExtra = function (d, s) {
    var x = extraStats(); if (!x.ok) return;
    var i, mx = 1; for (i = 0; i < 24; i++) mx = Math.max(mx, x.a.h[i] || 0);
    var bars = ''; for (i = 0; i < 24; i++) bars += '<i style="height:' + Math.max(4, Math.round((x.a.h[i] || 0) / mx * 100)) + '%"' + (i === x.h ? ' class="t"' : '') + '></i>';
    var tag = x.h < 4 ? 'Night Owl' : x.h < 11 ? 'Penyambut Pagi' : x.h < 15 ? 'Teman Siang' : x.h < 19 ? 'Penghibur Sore' : 'Jiwa Malam';
    s.push('<p>Jam mendengarkan favoritmu</p><h2>' + pad(x.h) + '.00</h2><p>' + tag + '</p><div class="x93hb">' + bars + '</div><div class="x93hl"><span>00</span><span>06</span><span>12</span><span>18</span><span>23</span></div>');
    if (x.w != null) s.push('<p>Hari paling musikal</p><h2>' + HARI[x.w] + '</h2><p>' + Math.round((x.a.wd[x.w] || 0) / 60) + ' menit di hari ini</p>');
    if (x.g) {
      var gs = Object.keys(x.a.g).sort(function (p2, q2) { return x.a.g[q2] - x.a.g[p2]; }).slice(0, 4);
      s.push('<p>Genre paling sering (perkiraan dari judul &amp; artis)</p><h2>' + E(x.g) + '</h2><div class="wr-l">' + gs.map(function (n, k) { return '<div><em>' + (k + 1) + '</em><span>' + E(n) + '<small>' + Math.max(1, Math.round(x.a.g[n] / 60)) + ' menit</small></span></div>'; }).join('') + '</div>');
    }
  };
  W.wrPosterX = function (c, w, h) {
    var x = extraStats(); if (!x.ok) return;
    var t = 'Jam favorit ' + pad(x.h) + '.00' + (x.w != null ? ' · ' + HARI[x.w] : '') + (x.g ? ' · ' + x.g : '');
    c.save(); c.textAlign = 'left'; c.font = '500 36px sans-serif'; c.fillStyle = 'rgba(255,255,255,.85)'; c.fillText(t, 80, h - 150); c.restore();
  };
  W.x93agg = agg;
  W.x93genre = genreOf;

  /* ---------- DJ Mode Pro ---------- */
  var pn = null;
  function applyBal() { if (pn) try { pn.pan.value = Math.max(-1, Math.min(1, (+P.bal || 0))); } catch (e) {} }
  var _gr = graph;
  graph = function () {
    var was = !!ac; _gr.apply(this, arguments);
    try {
      if (!was && ac && !pn && ac.createStereoPanner && W._cm) { W._cm.disconnect(); pn = ac.createStereoPanner(); W._cm.connect(pn); pn.connect(ac.destination); applyBal(); }
    } catch (e) {}
  };

  var BP = ls.get('bpm93', null) || {}, det = { ons: [], lt: 0, avg: 0 }, liveBpm = 0, buf = null, lastId = null, prevBpm = 0, pend = 0, bpT = 0;
  function bpmOf(id) { return +BP[id] || 0; }
  W.x93bpm = function () { return cur ? (bpmOf(cur.id) || liveBpm || 0) : 0; };
  function fold(b) { while (b < 70) b *= 2; while (b > 170) b /= 2; return b; }
  function calc() {
    var h = {}, i, n = det.ons.length; if (n < 8) return 0;
    det.ons.forEach(function (ms) { var b = Math.round(fold(60000 / ms)); for (var d = -1; d <= 1; d++) h[b + d] = (h[b + d] || 0) + (d ? .5 : 1); });
    var best = 0, bc = 0; Object.keys(h).forEach(function (k) { if (h[k] > bc) { bc = h[k]; best = +k; } });
    if (bc < 6) return 0;
    var s = 0, c = 0; det.ons.forEach(function (ms) { var b = fold(60000 / ms); if (Math.abs(b - best) <= 3) { s += b; c++; } });
    return c >= 6 ? Math.round(s / c) : 0;
  }
  function detTick() {
    var on = an && ac && ac.state === 'running' && cur && act && !act.paused && (cur.loc || cur.blob) && (P.bm || $1('#x93bp'));
    if (on) {
      try {
        if (!buf || buf.length !== an.frequencyBinCount) buf = new Uint8Array(an.frequencyBinCount);
        an.getByteFrequencyData(buf);
        var e = (buf[0] + buf[1] + buf[2]) / 3, now = performance.now();
        det.avg = det.avg * .93 + e * .07;
        if (e > det.avg * 1.3 && e > 110 && now - det.lt > 300) {
          if (det.lt && now - det.lt < 1100) { det.ons.push(now - det.lt); if (det.ons.length > 48) det.ons.shift(); var b = calc(); if (b) { liveBpm = b; if (det.ons.length >= 24 && cur) { BP[cur.id] = b; bpT++; if (bpT % 6 === 0) ls.set('bpm93', BP); } } }
          det.lt = now;
        }
      } catch (x) {}
      requestAnimationFrame(detTick);
    } else setTimeout(detTick, 700);
  }
  detTick();
  function ramp(from, to, sec) {
    var t0 = Date.now(), a = act;
    try { a.playbackRate = from; } catch (e) {}
    var iv = setInterval(function () {
      var p = (Date.now() - t0) / (sec * 1000);
      if (p >= 1 || a !== act) { clearInterval(iv); try { a.playbackRate = to; } catch (e) {} return; }
      try { a.playbackRate = from + (to - from) * p; } catch (e) {}
    }, 200);
  }
  function tryMatch() {
    if (!pend || !cur) return;
    var b = bpmOf(cur.id) || liveBpm; if (!b) return;
    var r = pend / b; pend = 0;
    if (r >= .92 && r <= 1.08 && Math.abs(r - 1) > .004) ramp((rate || 1) * r, rate || 1, Math.max(+cfg.cf || 0, 8));
  }
  setInterval(function () {
    try {
      if (!cur) return;
      if (cur.id !== lastId) {
        prevBpm = lastId != null ? (bpmOf(lastId) || liveBpm || 0) : 0;
        lastId = cur.id; det.ons = []; det.lt = 0; liveBpm = 0;
        pend = P.bm && prevBpm ? prevBpm : 0;
        if ($1('#x93bp')) djR();
      }
      if (pend) tryMatch();
      var e = $1('#x93bpv'); if (e) e.textContent = W.x93bpm() || '–';
    } catch (e2) {}
  }, 1000);

  var taps = [];
  W.x93tap = function () {
    var n = Date.now(); if (taps.length && n - taps[taps.length - 1] > 2200) taps = [];
    taps.push(n); if (taps.length > 8) taps.shift();
    if (taps.length >= 3 && cur) {
      var s = 0; for (var i = 1; i < taps.length; i++) s += taps[i] - taps[i - 1];
      var b = Math.round(fold(60000 / (s / (taps.length - 1)))); BP[cur.id] = b; ls.set('bpm93', BP);
      var e = $1('#x93bpv'); if (e) e.textContent = b;
    }
  };
  W.x93bpReset = function () { if (cur) { delete BP[cur.id]; ls.set('bpm93', BP); } liveBpm = 0; det.ons = []; djR(); };

  W.goDjPro93 = function () { rbP = isPlO(); djR(); };
  function eqPresets() { return Object.keys(EP).concat(Object.keys(eqp || {})); }
  function djR() {
    var cf = +cfg.cf || 0, ng = !!cfg.gl, b = Math.round((+P.bal || 0) * 100), bp = W.x93bpm();
    var lb = function (v) { return v ? v + ' dtk' : 'Mati'; };
    sub(shd('DJ Mode Pro') +
      '<div class="x93hero"><i>🎚</i><b>DJ Mode Pro</b><small>Transisi, suara, dan tempo seperti DJ</small></div>' +
      '<button class="btn" style="margin:0 0 6px" onclick="x93dj1()">⚡ Aktifkan paket DJ (crossfade 6 dtk + beat matching)</button>' +
      '<div class="sec"><h3>Transisi</h3></div>' +
      '<div class="x93sl"><div><span>Crossfade</span><b id="x93cfv">' + lb(cf) + '</b></div><input type="range" class="x93rg" min="0" max="12" step="1" value="' + cf + '" oninput="x93cf(this.value)"></div>' +
      '<div class="ft" onclick="x93gl()"><div>Tanpa jeda (gapless)<br><small>' + (cf > 0 ? 'Tidak aktif selama Crossfade menyala' : 'Lagu berikutnya mulai sedikit lebih awal') + '</small></div><i class="sw ' + (ng ? 'on' : '') + '"></i></div>' +
      '<div class="sec"><h3>Suara</h3></div>' +
      '<div class="x93sl"><div><span>Bass</span><b id="x93bsv">' + db2(eq.bass) + '</b></div><input type="range" class="x93rg" min="-12" max="12" step="1" value="' + eq.bass + '" oninput="x93eq(\'bass\',this.value)"></div>' +
      '<div class="x93sl"><div><span>Treble</span><b id="x93trv">' + db2(eq.treb) + '</b></div><input type="range" class="x93rg" min="-12" max="12" step="1" value="' + eq.treb + '" oninput="x93eq(\'treb\',this.value)"></div>' +
      '<div class="x93sl"><div><span>Balance</span><b id="x93blv">' + (b === 0 ? 'Tengah' : b < 0 ? 'Kiri ' + (-b) + '%' : 'Kanan ' + b + '%') + '</b></div><input type="range" class="x93rg" min="-100" max="100" step="5" value="' + b + '" oninput="x93bal(this.value)"></div>' +
      '<div class="sec"><h3>Preset equalizer</h3></div><div class="chips">' + eqPresets().map(function (n, i) { return '<span class="chip ' + (eq.pre === n ? 'a' : '') + '" onclick="x93pre(' + i + ')">' + E(n) + '</span>'; }).join('') + '</div>' +
      '<div class="x93row"><button class="btn g" onclick="eqSave()">Simpan preset sendiri</button><button class="btn g" onclick="goEq()">Equalizer lengkap</button></div>' +
      '<p class="x93n">Bass, Treble, preset, dan Balance berlaku untuk lagu dari perangkat. Lagu online diputar langsung oleh browser sehingga tidak bisa diproses.</p>' +
      '<div class="sec"><h3>Beat matching</h3></div>' +
      '<div class="ft" onclick="x93bm()"><div>Cocokkan tempo antar lagu<br><small>Saat pindah lagu, kecepatan lagu baru disesuaikan pelan-pelan agar BPM-nya sama (maks. 8%)</small></div><i class="sw ' + (P.bm ? 'on' : '') + '"></i></div>' +
      '<div class="x93bp" id="x93bp"><div><small>BPM lagu ini</small><b id="x93bpv">' + (bp || '–') + '</b></div><button class="btn g" onclick="x93tap()">Tap tempo</button><button class="btn g" onclick="x93bpReset()">Reset</button></div>' +
      '<p class="x93n">BPM terdeteksi otomatis dari lagu file perangkat yang ketukannya jelas. Untuk lagu lain, ketuk tombol Tap tempo mengikuti ketukan (minimal 3 kali). Beat matching bekerja bila BPM kedua lagu sudah diketahui.</p>');
  }
  function db2(v) { v = +v || 0; return (v > 0 ? '+' : '') + v + ' dB'; }
  W.x93cf = function (v) { cfg.cf = +v; ls.set('cfg', cfg); var e = $1('#x93cfv'); if (e) e.textContent = +v ? v + ' dtk' : 'Mati'; };
  W.x93gl = function () { cfg.gl = !cfg.gl; ls.set('cfg', cfg); try { applyCfg(); } catch (e) {} djR(); };
  W.x93eq = function (k, v) { eq[k] = +v; eq.pre = 'Kustom'; eqSv(); var e = $1(k === 'bass' ? '#x93bsv' : '#x93trv'); if (e) e.textContent = db2(v); };
  W.x93bal = function (v) { P.bal = (+v) / 100; sv(); applyBal(); var b = +v, e = $1('#x93blv'); if (e) e.textContent = b === 0 ? 'Tengah' : b < 0 ? 'Kiri ' + (-b) + '%' : 'Kanan ' + b + '%'; };
  W.x93pre = function (i) {
    var n = eqPresets()[i]; if (!n) return;
    if (EP[n]) eqSet(EP[n]); else if (eqp[n]) eqSet([eqp[n].v, eqp[n].bass, eqp[n].treb]); else return;
    eq.pre = n; eqSv(); djR();
  };
  W.x93bm = function () { P.bm = !P.bm; sv(); djR(); };
  W.x93dj1 = function () { cfg.cf = 6; cfg.gl = false; ls.set('cfg', cfg); P.bm = true; sv(); try { applyCfg(); } catch (e) {} djR(); };
})();
}catch(e){console.error('[loopify] extra93.js',e)}

/* ==== extra94.js ==== */
try{
/* Loopify v6.4 Premium Studio, bagian 2 (pasangan extra93.css). Dimuat setelah extra93.js.
   - Loopify AI DJ: minta musik dengan kalimat atau suara ("Putarkan lagu santai untuk malam ini"), pilih lagu menurut suasana,
     lanjut otomatis, transisi halus, rekomendasi lagu berikutnya, suara DJ opsional.
   - Personalisasi Pro: tema eksklusif, animasi pemutar, efek visualizer, latar pemutar dari foto sendiri, gaya notifikasi, paket ikon.
   - Profil Musik: level Journey, lagu dan artis favorit, playlist yang ditampilkan, gelar, kartu profil yang bisa dibagikan.
   - Ruang Dengar: Jam (extra19) ditambah daftar anggota, antrean bersama dari host, usulan lagu dari tamu, dan obrolan. */
(function () {
  'use strict';
  var W = window, D = document, X = W.x93 || { P: ls.get('p93', {}), sv: function () {} }, P = X.P, sv = X.sv;
  var E = function (s) { return esc(s); };
  function $1(s, r) { return (r || D).querySelector(s); }
  function pad(n) { return String(n).padStart(2, '0'); }
  function isPlO() { try { return $1('#pl').classList.contains('on') ? 1 : 0; } catch (e) { return 0; } }
  function sw(on) { return '<i class="sw ' + (on ? 'on' : '') + '"></i>'; }
  function cfgOn(k) { return (k === 'npn' || k === 'lyn' || k === 'dmx' || k === 'rsm') ? cfg[k] !== false : !!cfg[k]; }
  function showImg(c, name) {
    c.toBlob(function (b) {
      if (!b) { toast('Gagal membuat gambar'); return; }
      var url = URL.createObjectURL(b), m = $1('#x93img');
      if (!m) { m = D.createElement('div'); m.id = 'x93img'; ($1('#app') || D.body).appendChild(m); }
      m.innerHTML = '<img src="' + url + '" alt=""><div class="row"><button class="btn" id="x93is">Bagikan</button><button class="btn g" id="x93id">Simpan</button><button class="btn g" id="x93ic">Tutup</button></div>';
      m.classList.add('on');
      $1('#x93ic').onclick = function () { m.classList.remove('on'); setTimeout(function () { URL.revokeObjectURL(url); }, 500); };
      $1('#x93id').onclick = function () { var a = D.createElement('a'); a.href = url; a.download = name; D.body.appendChild(a); a.click(); a.remove(); };
      $1('#x93is').onclick = function () {
        try { var f = new File([b], name, { type: 'image/png' }); if (navigator.canShare && navigator.canShare({ files: [f] })) { navigator.share({ files: [f], title: 'Loopify' }).catch(function () {}); return; } } catch (e) {}
        $1('#x93id').click();
      };
    }, 'image/png');
  }

  /* =====================================================================
     1. Loopify AI DJ
     ===================================================================== */
  var MOODS = [
    ['santai', '🌙', 'Santai malam', ['lagu santai malam indonesia', 'akustik santai indonesia', 'chill indie indonesia'], /santai|chill|malam|tenang|rileks|relax/],
    ['semangat', '⚡', 'Semangat pagi', ['lagu semangat pagi indonesia', 'pop upbeat indonesia', 'lagu semangat kerja'], /semangat|pagi|energi|upbeat|olahraga|gym|lari/],
    ['fokus', '🎯', 'Fokus belajar', ['lofi fokus belajar', 'instrumental piano fokus', 'lofi hip hop study'], /fokus|belajar|konsentrasi|study|ngerjain|kerja/],
    ['galau', '💔', 'Galau', ['lagu galau indonesia', 'lagu patah hati indonesia', 'lagu sedih indonesia'], /galau|sedih|patah|putus|rindu|kangen|move on|nangis/],
    ['pesta', '🎉', 'Pesta', ['dj remix indonesia pesta', 'dangdut koplo pesta', 'party hits dance'], /pesta|party|joget|remix|koplo|goyang/],
    ['jalan', '🚗', 'Perjalanan', ['lagu perjalanan roadtrip indonesia', 'lagu santai berkendara', 'pop indonesia hits'], /jalan|perjalanan|mobil|touring|berkendara|macet|nyetir/],
    ['tidur', '😴', 'Pengantar tidur', ['musik pengantar tidur', 'piano relaksasi tidur', 'lagu tidur tenang'], /tidur|sleep|istirahat|insomnia/],
    ['romantis', '💜', 'Romantis', ['lagu romantis indonesia', 'lagu cinta indonesia', 'love songs pop'], /romantis|cinta|pacar|sayang|love|gebetan/]
  ];
  var DJ = W.x93dj = { on: false, label: '', qs: [], pool: [], seen: {}, ids: {}, busy: false, last: null, txt: '', st: '', miss: 0, n: 0 };
  var SR = W.SpeechRecognition || W.webkitSpeechRecognition;
  function favArtists() {
    return Object.keys(stt.ar || {}).map(function (n) { return { n: n, s: +stt.ar[n] || 0 }; }).filter(function (x) { return x.s > 20 && x.n && x.n !== 'Tidak diketahui'; })
      .sort(function (a, b) { return b.s - a.s; }).slice(0, 6).map(function (x) { return x.n; });
  }
  function parse(text) {
    var t = String(text || '').toLowerCase(), ms = MOODS.filter(function (m) { return m[4].test(t); });
    var rest = t.replace(/\b(tolong|putarkan|putar|mainkan|setel|dong|ya|nih|deh|lagu|lagunya|musik|untuk|buat|yang|aku|saya|ini|dengan|dan|atau|suasana|bernuansa|nuansa|dj|loopify|malam|pagi|siang|sore|hari|banget|bikin|lagi|mau|mode)\b/g, ' ')
      .replace(/[^a-z0-9\u00C0-\u024F ]+/g, ' ').replace(/\s+/g, ' ').trim();
    var fav = /favorit|kesukaan|biasa|seleraku|andalan/.test(t) || (!ms.length && rest.length < 2);
    return { ms: ms, rest: rest.length > 1 ? rest.slice(0, 60) : '', fav: fav };
  }
  function build(p) {
    var qs = [];
    if (p.rest) qs.push('lagu ' + p.rest);
    p.ms.slice(0, 2).forEach(function (m) { qs.push(m[3][0], m[3][1]); });
    var fa = favArtists();
    if (p.fav || P.dfv) fa.slice(0, 2).forEach(function (a) { qs.push(a + ' lagu' + (p.ms[0] ? ' ' + p.ms[0][2].toLowerCase() : '')); });
    if (!qs.length) qs.push('lagu populer indonesia');
    var pool = []; p.ms.forEach(function (m) { pool.push(m[3][2]); });
    return { qs: qs.filter(function (x, i) { return qs.indexOf(x) === i; }).slice(0, 6), pool: pool };
  }
  var BAD = /nightcore|karaoke|slowed|reverb|8d audio|1 jam|full album|kompilasi|compilation|cover by/i;
  function nrm(t) { return String(t.title || '').toLowerCase().replace(/\(.*?\)|\[.*?\]/g, '').replace(/[^a-z0-9]+/g, ''); }
  function fetchMix(qs, n) {
    return Promise.all(qs.map(function (s) { return ytSearch(s).catch(function () { return []; }); })).then(function (rs) {
      var out = [], have = {}, i = 0, more = true;
      while (out.length < n && more && i < 30) {
        more = false;
        rs.forEach(function (r) {
          var t = Array.isArray(r) ? r[i] : null; if (!t) return; more = true;
          var k = String(t.id), nk = nrm(t);
          if (have[k] || have[nk] || DJ.seen[k] || DJ.seen[nk] || BAD.test(t.title || '')) return;
          have[k] = have[nk] = 1; DJ.seen[k] = DJ.seen[nk] = 1; if (t.h == null) t.h = hh(t.title); out.push(t);
        });
        i++;
      }
      return out.slice(0, n);
    });
  }
  function say(m) {
    var b = $1('#x93say'); if (!b) { b = D.createElement('div'); b.id = 'x93say'; ($1('#app') || D.body).appendChild(b); }
    b.innerHTML = '<i>🤖</i><span>' + E(m) + '</span>'; b.classList.add('on'); clearTimeout(say.t); say.t = setTimeout(function () { b.classList.remove('on'); }, 6000);
  }
  function speak(m) {
    try {
      if (!P.dv || !W.speechSynthesis) return; speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(m); u.lang = 'id-ID'; u.rate = 1.02;
      var v = (speechSynthesis.getVoices() || []).filter(function (x) { return /^id/i.test(x.lang); })[0]; if (v) u.voice = v; speechSynthesis.speak(u);
    } catch (e) {}
  }
  function announce() {
    if (!cur) return; var n = q[qi + 1];
    var m = 'Sekarang: ' + cur.title + (cur.artist ? ' · ' + cur.artist : '') + (n ? '. Berikutnya: ' + n.title : '');
    say(m); speak('Sekarang, ' + cur.title + (cur.artist ? ', dari ' + cur.artist : '') + (n ? '. Berikutnya, ' + n.title : ''));
  }
  function djUi() { if ($1('#x93dj')) djR(); try { W.x93refreshPills && W.x93refreshPills(); } catch (e) {} }
  function more() {
    if (DJ.busy || !DJ.on) return; DJ.busy = true;
    var sfx = ['', ' terpopuler', ' terbaru', ' playlist'][DJ.n++ % 4], qs = [];
    if (cur && cur.artist && cur.artist !== 'Tidak diketahui') qs.push(String(cur.artist).split(/[,&]/)[0].trim() + ' lagu');
    DJ.pool.splice(0, 2).forEach(function (x) { qs.push(x); });
    if (qs.length < 2) DJ.qs.slice(0, 2).forEach(function (x) { qs.push(x + sfx); });
    fetchMix(qs.slice(0, 4), 10).then(function (l) {
      if (DJ.on && l.length) { l.forEach(function (t) { DJ.ids[t.id] = 1; }); q.push.apply(q, l); DJ.miss = 0; }
      DJ.busy = false; djUi();
    }).catch(function () { DJ.busy = false; });
  }
  setInterval(function () {
    try {
      if (!DJ.on) return;
      if (cur && !DJ.ids[cur.id]) { if (++DJ.miss >= 2) { DJ.on = false; DJ.miss = 0; djUi(); return; } } else DJ.miss = 0;
      if (cur && cur.id !== DJ.last) { DJ.last = cur.id; announce(); djUi(); }
      if (q.length - qi <= 3) more();
    } catch (e) {}
  }, 4000);
  W.x93djGo = function (txt) {
    var ta = $1('#x93dt'); if (txt == null) txt = ta ? ta.value : DJ.txt; DJ.txt = String(txt || '');
    if (DJ.busy) return; DJ.busy = true; DJ.st = 'DJ sedang memilih lagu…'; djR();
    var p = parse(DJ.txt), b = build(p);
    DJ.seen = {}; DJ.ids = {};
    fetchMix(b.qs, 24).then(function (list) {
      DJ.busy = false;
      if (!list.length) { DJ.st = 'Belum ketemu lagu yang pas. Coba kalimat lain atau pilih suasana.'; djR(); return; }
      list.forEach(function (t) { DJ.ids[t.id] = 1; });
      DJ.on = true; DJ.qs = b.qs; DJ.pool = b.pool; DJ.n = 0; DJ.miss = 0;
      DJ.label = p.ms.length ? p.ms[0][2] : (p.rest ? p.rest : 'Pilihan DJ');
      if (P.dxf !== false && !(+cfg.cf > 0)) { cfg.cf = 5; ls.set('cfg', cfg); }
      lists.x93dj = list; play(list, 0); DJ.last = cur && cur.id;
      DJ.st = 'DJ aktif · ' + DJ.label; djR(); say('DJ ' + DJ.label + ' dimulai. ' + list.length + ' lagu siap, nanti ditambah otomatis.');
    }).catch(function () { DJ.busy = false; DJ.st = 'Gagal mengambil lagu. Cek koneksi lalu coba lagi.'; djR(); });
  };
  W.x93mood = function (i) { var m = MOODS[i]; if (!m) return; DJ.txt = 'Putarkan lagu ' + m[2].toLowerCase(); W.x93djGo(DJ.txt); };
  W.x93stop = function () { DJ.on = false; DJ.st = 'DJ dihentikan. Lagu yang sudah ada di antrean tetap berjalan.'; try { speechSynthesis.cancel(); } catch (e) {} djR(); };
  W.x93opt = function (k) { P[k] = k === 'dxf' ? (P.dxf === false) : !P[k]; sv(); djR(); };
  W.x93mic = function () {
    if (!SR) { toast('Perangkat ini belum mendukung perintah suara'); return; }
    try {
      var r = new SR(); r.lang = 'id-ID'; r.interimResults = false; r.maxAlternatives = 1; DJ.st = 'Mendengarkan… ucapkan permintaanmu'; djR();
      r.onresult = function (e) { var t = e.results[0] && e.results[0][0] && e.results[0][0].transcript; if (t) { DJ.txt = t; W.x93djGo(t); } };
      r.onerror = function () { DJ.st = 'Suara tidak tertangkap. Coba lagi atau ketik permintaanmu.'; djR(); };
      r.onend = function () { if (/^Mendengarkan/.test(DJ.st)) { DJ.st = ''; djR(); } };
      r.start();
    } catch (e) { DJ.st = 'Mikrofon tidak bisa dipakai.'; djR(); }
  };
  W.x93dtIn = function (v) { DJ.txt = v; };
  W.goDJ93 = function () { rbP = isPlO(); djR(); };
  function djR() {
    var nx = DJ.on ? q.slice(qi + 1, qi + 5) : [];
    sub(shd('Loopify AI DJ') +
      '<div class="x93hero" id="x93dj"><i>🤖</i><b>Loopify AI DJ</b><small>Minta musik dengan kalimat atau suara, DJ yang pilihkan dan sambungkan lagunya</small></div>' +
      '<textarea class="in" id="x93dt" rows="2" placeholder="Contoh: Putarkan lagu santai untuk malam ini" oninput="x93dtIn(this.value)">' + E(DJ.txt) + '</textarea>' +
      '<div class="x93row"><button class="btn" onclick="x93djGo()">▶ Mulai DJ</button>' + (SR ? '<button class="btn g" onclick="x93mic()">🎙 Bicara</button>' : '') + '</div>' +
      (DJ.st ? '<p class="x93n" id="x93ds">' + E(DJ.st) + '</p>' : '') +
      (DJ.on ? '<div class="x93card dj"><div><small>DJ aktif</small><b>' + E(DJ.label) + '</b></div><button class="btn g" onclick="x93stop()">Hentikan DJ</button></div>' +
        '<div class="sec"><h3>Berikutnya dari DJ</h3></div>' + (nx.length ? '<div class="x93nx">' + nx.map(function (t, i) { return '<div><em>' + (i + 1) + '</em><span>' + E(t.title) + '<small>' + E(t.artist) + '</small></span></div>'; }).join('') + '</div>' : '<p class="x93n">DJ sedang mencari lagu berikutnya…</p>') : '') +
      '<div class="sec"><h3>Pilih suasana</h3></div><div class="x93mg">' + MOODS.map(function (m, i) { return '<button onclick="x93mood(' + i + ')"><i>' + m[1] + '</i><b>' + m[2] + '</b></button>'; }).join('') + '</div>' +
      '<div class="sec"><h3>Pengaturan DJ</h3></div>' +
      '<div class="ft" onclick="x93opt(\'dxf\')"><div>Transisi halus<br><small>Crossfade 5 dtk antar lagu (hanya file perangkat dan stream langsung)</small></div>' + sw(P.dxf !== false) + '</div>' +
      '<div class="ft" onclick="x93opt(\'dfv\')"><div>Campur artis favoritku<br><small>Sisipkan lagu dari artis yang sering kamu dengar</small></div>' + sw(P.dfv) + '</div>' +
      '<div class="ft" onclick="x93opt(\'dv\')"><div>Suara DJ<br><small>DJ menyebut lagu sekarang dan berikutnya (perlu dukungan suara perangkat)</small></div>' + sw(P.dv) + '</div>' +
      '<p class="x93n">DJ mencari lagu lewat sumber yang sama dengan pencarian Loopify, lalu menambah lagu otomatis saat antrean hampir habis. Kalau kamu memutar lagu lain sendiri, DJ berhenti.</p>');
  }

  /* =====================================================================
     2. Personalisasi Pro
     ===================================================================== */
  var THEMES = [
    ['aurora', 'Aurora', '#2fe0b5', '#8ff5d9', '#0e9c80', '#0b7e69', ['#0c6e66', '#2f56d8', '#2fe0b5']],
    ['sunset', 'Sunset', '#ff7a45', '#ffb08a', '#e85a22', '#c8481f', ['#ff5f3e', '#b13a8f', '#ffb347']],
    ['sakura', 'Sakura', '#ff6fa8', '#ffb3d1', '#e0457f', '#c23468', ['#ff5c97', '#9b5de5', '#ffb3d1']],
    ['zamrud', 'Zamrud', '#2ecc71', '#8df0b4', '#1f9d55', '#177a42', ['#0f9d58', '#0a6c74', '#7ee081']],
    ['gold', 'Gold Noir', '#e0b24a', '#f5da8a', '#a97a10', '#8a6208', ['#b8860b', '#5a3d12', '#f5da8a']],
    ['cyber', 'Cyber', '#00e5ff', '#7df3ff', '#0090a8', '#006f82', ['#00b8d4', '#a100ff', '#ff2bd6']],
    ['lavender', 'Lavender', '#b388ff', '#d7c2ff', '#7c4dff', '#6236d6', ['#7c4dff', '#3d5afe', '#e1bee7']],
    ['merah', 'Merah Api', '#ff4d5d', '#ff9aa4', '#d92638', '#b01c2c', ['#d92638', '#6a1b9a', '#ff8a65']]
  ];
  function rgb(h) { var n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function lum(h) { var c = rgb(h); return (.299 * c[0] + .587 * c[1] + .114 * c[2]) / 255; }
  function applyTheme() {
    var st = $1('#x93th'), t = THEMES.filter(function (x) { return x[0] === P.th; })[0];
    if (!t) { if (st) st.remove(); return; }
    if (!st) { st = D.createElement('style'); st.id = 'x93th'; D.head.appendChild(st); }
    function acc(a, b, tx) { return '--p:' + a + ';--p2:' + b + ';--ak:' + a + ';--ak-tx:' + (lum(a) > .6 ? '#10121c' : '#fff') + ';--ak-soft:rgba(' + rgb(a).join(',') + ',.16);--g:linear-gradient(135deg,' + a + ',' + b + ')'; }
    st.textContent = ':root[data-t=dark]{' + acc(t[2], t[3]) + ';--o1:' + t[6][0] + ';--o2:' + t[6][1] + ';--o3:' + t[6][2] + '}:root[data-t=light]{' + acc(t[4], t[5]) + '}';
  }
  applyTheme();
  var _th = W.th; try { if (typeof th === 'function') { var _t0 = th; th = function () { _t0.apply(this, arguments); applyTheme(); }; } } catch (e) {}

  function applyNs() { var c = D.documentElement.classList; ['kaca', 'solid', 'minim'].forEach(function (k) { c.toggle('x93n-' + k, P.ns === k); }); }
  applyNs();

  var BG = ls.get('bg93', '') || '';
  var ANS = ['putar', 'denyut', 'melayang', 'ayun'];
  function decor() {
    var pl = $1('#pl'); if (!pl) return;
    ANS.forEach(function (k) { pl.classList.toggle('a93-' + k, P.an === k); });
    pl.classList.toggle('a93-pz', !!(act && act.paused));
    if (BG && !$1('#x93bg', pl)) pl.insertAdjacentHTML('afterbegin', '<div id="x93bg" class="x93bg" style="background-image:url(' + BG + ')"></div>');
    pl.classList.toggle('x93hasbg', !!BG);
    pl.style.setProperty('--x93b', (P.bd == null ? 14 : P.bd) + 'px'); pl.style.setProperty('--x93d', ((P.dm == null ? 55 : P.dm) / 100));
    if (P.vz && P.vz !== 'off' && !cfg.eco && !$1('#x93vz', pl)) pl.insertAdjacentHTML('afterbegin', '<canvas id="x93vz" class="x93vz"></canvas>');
    var fx = $1('#x93vz', pl), lv = $1('.lf-viz', pl);
    if (P.vz === 'off' && fx) fx.remove();   // satu visualizer saja
    else if (fx && lv) lv.remove();
    vzStart();
  }
  var _rp = rp;
  rp = function () { _rp.apply(this, arguments); try { decor(); } catch (e) {} };
  [A, B].forEach(function (a) {
    a.addEventListener('play', function () { var pl = $1('#pl'); if (pl) pl.classList.remove('a93-pz'); vzStart(); });
    a.addEventListener('pause', function () { var pl = $1('#pl'); if (pl) pl.classList.add('a93-pz'); });
  });

  /* visualizer */
  var vzOn = false, vzBuf = null, vzCol = '#9a8cff', vzT = 0, ph = [];
  function vzStart() { if (vzOn || !P.vz || P.vz === 'off') return; vzOn = true; requestAnimationFrame(vzLoop); }
  function vzData(N) {
    var o = new Array(N), i, real = false;
    try {
      if (an && ac && ac.state === 'running' && cur && (cur.loc || cur.blob)) {
        if (!vzBuf || vzBuf.length !== an.frequencyBinCount) vzBuf = new Uint8Array(an.frequencyBinCount);
        an.getByteFrequencyData(vzBuf); real = true;
        for (i = 0; i < N; i++) o[i] = Math.min(1, (vzBuf[Math.floor(i * Math.min(vzBuf.length, 56) / N)] || 0) / 220);
      }
    } catch (e) {}
    if (!real) { var t = performance.now() / 1000, pul = .55 + .45 * Math.pow(Math.sin(t * 2.1), 2); for (i = 0; i < N; i++) o[i] = Math.max(.04, ((Math.sin(t * 1.7 + i * .5) + Math.sin(t * 2.9 + i * .23) + 2) / 4) * pul * (1 - i / (N * 1.6))); }
    return o;
  }
  function vzLoop() {
    var cv = $1('#x93vz'), pl = $1('#pl');
    if (!cv || !pl || !pl.classList.contains('on') || (act && act.paused) || P.vz === 'off' || cfg.eco) { vzOn = false; return; }
    var now = performance.now(); if (now - vzT < 33) { requestAnimationFrame(vzLoop); return; } vzT = now;
    var dpr = Math.min(2, W.devicePixelRatio || 1), w = cv.clientWidth, h = cv.clientHeight;
    if (!w || !h) { requestAnimationFrame(vzLoop); return; }
    if (cv.width !== Math.round(w * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
    var c = cv.getContext('2d'); if (!c) { vzOn = false; return; }
    c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, w, h);
    if (Math.floor(now / 1000) % 3 === 0) { var v = getComputedStyle(D.documentElement).getPropertyValue('--p2').trim(); if (v) vzCol = v; }
    var N = P.vz === 'ring' ? 72 : 40, d = vzData(N), i, avg = 0; d.forEach(function (x) { avg += x; }); avg /= N;
    c.fillStyle = c.strokeStyle = vzCol;
    if (P.vz === 'bar') {
      var bw = w / N; for (i = 0; i < N; i++) { var bh = Math.max(3, d[i] * h * .34); c.globalAlpha = .75; c.beginPath(); if (c.roundRect) c.roundRect(i * bw + 1, h - bh - 8, Math.max(1, bw - 3), bh, 3); else c.rect(i * bw + 1, h - bh - 8, Math.max(1, bw - 3), bh); c.fill(); }
    } else if (P.vz === 'wave') {
      c.globalAlpha = .85; c.lineWidth = 3; c.shadowColor = vzCol; c.shadowBlur = 14; c.beginPath();
      for (i = 0; i < N; i++) { var x = i / (N - 1) * w, y = h * .8 - d[i] * h * .22 * Math.sin(i * .7 + now / 300); if (i) c.lineTo(x, y); else c.moveTo(x, y); } c.stroke();
    } else if (P.vz === 'ring') {
      var dr = $1('#pl .disc'), cr = cv.getBoundingClientRect(), cx = w / 2, cy = h * .4, r0 = 120;
      if (dr) { var rr = dr.getBoundingClientRect(); cx = rr.left - cr.left + rr.width / 2; cy = rr.top - cr.top + rr.height / 2; r0 = rr.width / 2 + 8; }
      c.lineCap = 'round'; c.lineWidth = 3; c.globalAlpha = .85;
      for (i = 0; i < N; i++) { var a = i / N * Math.PI * 2 - Math.PI / 2, l = 4 + d[i] * 44; c.beginPath(); c.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); c.lineTo(cx + Math.cos(a) * (r0 + l), cy + Math.sin(a) * (r0 + l)); c.stroke(); }
    } else if (P.vz === 'aurora') {
      for (i = 0; i < 3; i++) { var gx = w * (.2 + .3 * i) + Math.sin(now / 1800 + i * 2) * w * .12, gy = h * (.3 + .2 * i) + Math.cos(now / 2300 + i) * h * .06, gr = (.35 + avg * .9) * Math.min(w, h) * .6, g = c.createRadialGradient(gx, gy, 0, gx, gy, gr); g.addColorStop(0, vzCol); g.addColorStop(1, 'transparent'); c.globalAlpha = .35 + avg * .4; c.fillStyle = g; c.fillRect(0, 0, w, h); }
    } else if (P.vz === 'partikel') {
      while (ph.length < 46) ph.push({ x: Math.random(), y: Math.random(), s: .2 + Math.random(), r: 1 + Math.random() * 3 });
      ph.forEach(function (p) { p.y -= (.0015 + avg * .01) * p.s; if (p.y < -.05) { p.y = 1.05; p.x = Math.random(); } c.globalAlpha = .25 + p.s * .45; c.beginPath(); c.arc(p.x * w, p.y * h, p.r * (1 + avg * 1.5), 0, 6.283); c.fill(); });
    }
    c.globalAlpha = 1; c.shadowBlur = 0; requestAnimationFrame(vzLoop);
  }

  /* foto latar */
  W.x93bgPick = function () {
    var f = D.createElement('input'); f.type = 'file'; f.accept = 'image/*';
    f.onchange = function () {
      var file = f.files && f.files[0]; if (!file) return;
      var img = new Image(), url = URL.createObjectURL(file);
      img.onload = function () {
        try {
          var m = 1080, s = Math.min(1, m / Math.max(img.width, img.height)), cv = D.createElement('canvas'); cv.width = Math.round(img.width * s); cv.height = Math.round(img.height * s);
          cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height); var d = cv.toDataURL('image/jpeg', .8); URL.revokeObjectURL(url);
          ls.set('bg93', d); if (ls.get('bg93', '') !== d) { toast('Foto terlalu besar untuk disimpan. Coba foto lain.'); return; }
          BG = d; var old = $1('#x93bg'); if (old) old.remove(); decor(); persR();
        } catch (e) { toast('Foto tidak bisa dipakai'); }
      };
      img.onerror = function () { URL.revokeObjectURL(url); toast('Foto tidak bisa dibuka'); };
      img.src = url;
    };
    f.click();
  };
  W.x93bgDel = function () { BG = ''; ls.set('bg93', ''); var o = $1('#x93bg'); if (o) o.remove(); decor(); persR(); };
  W.x93bgSet = function (k, v) { P[k] = +v; sv(); decor(); };

  W.x93th = function (id) { P.th = id === P.th ? '' : id; sv(); applyTheme(); persR(); };
  W.x93an = function (k) { P.an = k; sv(); decor(); persR(); };
  W.x93vzs = function (k) { P.vz = k; sv(); if (k === 'off') { var c = $1('#x93vz'); if (c) c.remove(); } decor(); persR(); };
  W.x93ns = function (k) { P.ns = P.ns === k ? '' : k; sv(); applyNs(); persR(); };
  W.x93cfg = function (k) { cfg[k] = !cfgOn(k); ls.set('cfg', cfg); try { applyCfg(); } catch (e) {} persR(); };
  W.x93ico = function (k) {
    var N = W.LoopifyNative;
    if (N && N.setIcon) { try { W.icoSet && W.icoSet(k); } catch (e) {} setTimeout(persR, 400); } else toast('Ganti ikon aplikasi hanya bisa di aplikasi Android (APK) Loopify');
  };
  W.goPers93 = function () { rbP = isPlO(); persR(); };
  function persR() {
    var ICO = [['asli', 'Asli', 'icon-192.png'], ['biru', 'Biru', 'icon-biru.png'], ['hijau', 'Hijau', 'icon-hijau.png'], ['pink', 'Pink', 'icon-pink.png'], ['merah', 'Merah', 'icon-merah.png'], ['neon', 'Neon', 'icon-neon.png'], ['mono', 'Mono', 'icon-mono.png']];
    var curI = 'asli'; try { var N = W.LoopifyNative; if (N && N.getIcon) curI = N.getIcon() || 'asli'; } catch (e) {}
    var chip = function (arr, val, fn) { return '<div class="chips">' + arr.map(function (x) { return '<span class="chip ' + (val === x[0] ? 'a' : '') + '" onclick="' + fn + '(\'' + x[0] + '\')">' + x[1] + '</span>'; }).join('') + '</div>'; };
    sub(shd('Personalisasi Pro') +
      '<div class="x93hero"><i>🎨</i><b>Personalisasi Pro</b><small>Tema, animasi, visualizer, latar foto, dan ikon</small></div>' +
      '<div class="sec"><h3>Tema eksklusif</h3></div><div class="x93th">' + THEMES.map(function (t) { return '<button class="' + (P.th === t[0] ? 'on' : '') + '" onclick="x93th(\'' + t[0] + '\')"><i style="background:linear-gradient(135deg,' + t[2] + ',' + t[6][1] + ')"></i><b>' + t[1] + '</b></button>'; }).join('') + '</div>' +
      '<p class="x93n">' + (P.th ? 'Ketuk tema yang sama lagi untuk kembali ke warna bawaan.' : 'Mengubah warna aksen dan latar pemutar. Mode gelap dan terang tetap ikut pengaturan Tema.') + '</p>' +
      '<div class="sec"><h3>Animasi pemutar</h3></div>' + chip([['tenang', 'Tenang'], ['putar', 'Berputar'], ['denyut', 'Denyut'], ['melayang', 'Melayang'], ['ayun', 'Mengayun']], P.an || 'tenang', 'x93an') +
      '<div class="sec"><h3>Efek visualizer</h3></div>' + chip([['off', 'Mati'], ['bar', 'Bar'], ['wave', 'Gelombang'], ['ring', 'Cincin'], ['aurora', 'Aurora'], ['partikel', 'Partikel']], P.vz || 'off', 'x93vzs') +
      '<p class="x93n">Efek mengikuti audio asli untuk lagu dari perangkat. Untuk lagu online, browser tidak mengizinkan membaca audio sehingga efeknya berupa animasi yang mengikuti irama sederhana. Mati otomatis saat Mode hemat aktif.</p>' +
      '<div class="sec"><h3>Latar pemutar</h3></div>' +
      (BG ? '<div class="x93bgp" style="background-image:url(' + BG + ')"></div>' : '') +
      '<div class="x93row"><button class="btn" onclick="x93bgPick()">' + (BG ? 'Ganti foto' : '📷 Pilih foto sendiri') + '</button>' + (BG ? '<button class="btn g" onclick="x93bgDel()">Hapus</button>' : '') + '</div>' +
      (BG ? '<div class="x93sl"><div><span>Blur</span></div><input type="range" class="x93rg" min="0" max="30" step="1" value="' + (P.bd == null ? 14 : P.bd) + '" oninput="x93bgSet(\'bd\',this.value)"></div><div class="x93sl"><div><span>Redup</span></div><input type="range" class="x93rg" min="20" max="85" step="5" value="' + (P.dm == null ? 55 : P.dm) + '" oninput="x93bgSet(\'dm\',this.value)"></div>' : '<p class="x93n">Foto dipakai sebagai latar halaman pemutar dan disimpan di perangkat ini saja.</p>') +
      '<div class="sec"><h3>Gaya notifikasi</h3></div>' + chip([['kaca', 'Kaca'], ['solid', 'Solid'], ['minim', 'Ringkas']], P.ns || '', 'x93ns') +
      '<div class="ft" onclick="x93cfg(\'dmx\')"><div>Dynamic Island<br><small>Notifikasi lagu gaya pulau di atas layar</small></div>' + sw(cfgOn('dmx')) + '</div>' +
      '<div class="ft" onclick="x93cfg(\'npn\')"><div>Banner "Sedang diputar"<br><small>Muncul di atas saat lagu baru dimulai</small></div>' + sw(cfgOn('npn')) + '</div>' +
      '<div class="ft" onclick="x93cfg(\'lyn\')"><div>Lirik di notifikasi<br><small>Baris lirik tampil di layar kunci dan bayangan notifikasi</small></div>' + sw(cfgOn('lyn')) + '</div>' +
      '<div class="sec"><h3>Paket ikon aplikasi</h3></div><div class="x93ic">' + ICO.map(function (x) { return '<button class="' + (curI === x[0] ? 'on' : '') + '" onclick="x93ico(\'' + x[0] + '\')"><img src="' + x[2] + '" alt=""><b>' + x[1] + '</b></button>'; }).join('') + '</div>' +
      (W.LoopifyNative ? '' : '<p class="x93n">Ikon aplikasi hanya bisa diganti di aplikasi Android (APK) Loopify.</p>'));
  }

  /* =====================================================================
     3. Profil Musik
     ===================================================================== */
  var PUB = ls.get('pub93', null) || {};
  function pf() { return ls.get('pf36', null) || {}; }
  function photoOf() { var p = pf().photo; return typeof p === 'string' && /^data:image\//.test(p) ? p : ''; }
  function topArtists(n) { return Object.keys(stt.ar || {}).map(function (k) { return { n: k, s: +stt.ar[k] || 0 }; }).filter(function (x) { return x.s > 10 && x.n && x.n !== 'Tidak diketahui'; }).sort(function (a, b) { return b.s - a.s; }).slice(0, n); }
  function topSongs(n) {
    return Object.keys(stt.pl || {}).map(function (id) { var v = stt.pl[id], o = v && typeof v === 'object' ? v : { s: +v || 0 }; return { id: id, t: o.t || id, a: o.a || '', s: +o.s || 0 }; }).filter(function (x) { return x.s > 10; }).sort(function (a, b) { return b.s - a.s; }).slice(0, n);
  }
  W.goProf93 = function () { rbP = 0; profR(); };
  function profR() {
    var x = W.x85, L = x ? x.lvl() : null, J = x ? x.J() : {}, tot = +stt.tot || 0, ar = topArtists(6), ts = topSongs(5), P0 = pf(), ph = photoOf();
    var T = (P0.top || []).map(rs).filter(Boolean), tit = x ? x.titles().filter(function (t) { return t[3]; }) : [];
    var av = ph ? '<div class="x93av" style="background-image:url(' + ph + ')"></div>' : '<div class="x93av">' + E((nm() || 'P').charAt(0).toUpperCase()) + '</div>';
    var pubs = pls.map(function (p, i) { return { p: p, i: i }; }).filter(function (o) { return PUB[o.p.n]; });
    sub(shd('Profil Musik') +
      '<div class="x93pf">' + av + '<b>' + E(nm()) + '</b><small>' + E(P0.bio || 'Pecinta musik di Loopify') + '</small>' +
      (L ? '<span class="x93lv">' + L.e + ' ' + E(L.n) + ' · Level ' + (L.i + 1) + (J.t ? ' · ' + E(J.t) : '') + '</span><div class="x85p"><i style="width:' + Math.round(L.p * 100) + '%"></i></div><small>' + L.x + ' XP' + (L.hi ? ' / ' + L.hi : '') + '</small>' : '') + '</div>' +
      '<div class="x93st"><div><b>' + (x ? E(x.fmtH(tot)) : Math.round(tot / 60) + ' mnt') + '</b><small>total dengar</small></div><div><b>' + Object.keys(stt.ar || {}).length + '</b><small>artis</small></div><div><b>' + (x ? x.streak() : 0) + '</b><small>hari beruntun</small></div><div><b>' + Object.keys(stt.pl || {}).length + '</b><small>lagu</small></div></div>' +
      '<div class="x93row"><button class="btn" onclick="x93share()">Bagikan profil</button>' + (typeof W.goEditPf36 === 'function' ? '<button class="btn g" onclick="goEditPf36()">Edit profil</button>' : '') + '</div>' +
      (T.length ? '<div class="sec"><h3>🎵 Lagu favoritku</h3></div>' + rows('x93pf', T) : '') +
      (ar.length ? '<div class="sec"><h3>Artis favorit</h3></div><div class="x93ar">' + ar.map(function (a) { return '<div><i style="background:hsl(' + hh(a.n) + ',65%,45%)">' + E(a.n.charAt(0).toUpperCase()) + '</i><b>' + E(a.n) + '</b><small>' + Math.max(1, Math.round(a.s / 60)) + ' mnt</small></div>'; }).join('') + '</div>' : '') +
      '<div class="sec"><h3>Playlist di profil</h3></div>' +
      (pls.length ? pls.map(function (p, i) { return '<div class="ft" onclick="x93pub(' + i + ')"><div>' + E(p.n) + '<br><small>' + p.tr.length + ' lagu · ' + (PUB[p.n] ? 'Tampil di profil dan kartu bagikan' : 'Disembunyikan') + '</small></div>' + sw(PUB[p.n]) + '</div>'; }).join('') : '<p class="x93n">Belum ada playlist. Buat dulu di Library.</p>') +
      (pubs.length ? '<div class="x93pls">' + pubs.map(function (o) { return '<button onclick="x93plp(' + o.i + ')"><i>▶</i><b>' + E(o.p.n) + '</b><small>' + o.p.tr.length + ' lagu</small></button>'; }).join('') + '</div>' : '') +
      '<div class="sec"><h3>Pencapaian (' + tit.length + ')</h3></div>' + (tit.length ? '<div class="x93bd">' + tit.map(function (t) { return '<span>' + t[0] + ' ' + E(t[1]) + '</span>'; }).join('') + '</div>' : '<p class="x93n">Belum ada gelar. Selesaikan misi di Music Journey.</p>') +
      '<div class="ft" onclick="goJourney85()"><span>🧭</span><div>Buka Music Journey<br><small>Level, misi harian, dan gelar</small></div></div>');
  }
  W.x93pub = function (i) { var p = pls[i]; if (!p) return; if (PUB[p.n]) delete PUB[p.n]; else PUB[p.n] = 1; ls.set('pub93', PUB); profR(); };
  W.x93plp = function (i) { var p = pls[i]; if (!p) return; var l = p.tr.map(rs).filter(Boolean); if (l.length) { play(l, 0); openP(); } };
  W.x93share = function () {
    var x = W.x85, L = x ? x.lvl() : null, J = x ? x.J() : {}, Wd = 1080, H = 1350, cv = D.createElement('canvas'); cv.width = Wd; cv.height = H;
    var c = cv.getContext('2d'); if (!c) { toast('Perangkat tidak mendukung pembuatan gambar'); return; }
    var col = getComputedStyle(D.documentElement).getPropertyValue('--p').trim() || '#6d5dfc', g = c.createLinearGradient(0, 0, Wd, H);
    g.addColorStop(0, col); g.addColorStop(.6, '#2a1a5e'); g.addColorStop(1, '#0b0d26'); c.fillStyle = g; c.fillRect(0, 0, Wd, H);
    var ar = topArtists(5), ts = topSongs(3), tot = +stt.tot || 0, ph = photoOf();
    function draw(img) {
      c.save(); c.beginPath(); c.arc(Wd / 2, 250, 120, 0, 6.283); c.closePath(); c.clip();
      if (img) c.drawImage(img, Wd / 2 - 120, 130, 240, 240); else { c.fillStyle = 'rgba(255,255,255,.22)'; c.fillRect(Wd / 2 - 120, 130, 240, 240); c.fillStyle = '#fff'; c.font = '800 120px sans-serif'; c.textAlign = 'center'; c.fillText((nm() || 'P').charAt(0).toUpperCase(), Wd / 2, 292); }
      c.restore(); c.textAlign = 'center'; c.fillStyle = '#fff'; c.font = '800 70px sans-serif'; c.fillText(String(nm()).slice(0, 22), Wd / 2, 450);
      c.font = '500 36px sans-serif'; c.fillStyle = 'rgba(255,255,255,.85)'; c.fillText(L ? L.e + ' ' + L.n + ' · Level ' + (L.i + 1) + (J.t ? ' · ' + J.t : '') : 'Profil Musik', Wd / 2, 510);
      var stats = [[x ? x.fmtH(tot) : Math.round(tot / 60) + ' mnt', 'total dengar'], [String(Object.keys(stt.ar || {}).length), 'artis'], [String(x ? x.streak() : 0), 'hari beruntun']];
      stats.forEach(function (s, i) { var cx = 180 + i * 360; c.fillStyle = '#fff'; c.font = '800 54px sans-serif'; c.fillText(s[0], cx, 640); c.font = '400 28px sans-serif'; c.fillStyle = 'rgba(255,255,255,.7)'; c.fillText(s[1], cx, 682); });
      c.textAlign = 'left'; var y = 790; c.fillStyle = '#fff'; c.font = '700 40px sans-serif'; c.fillText('Artis teratas', 90, y);
      ar.forEach(function (a, i) { c.font = '600 38px sans-serif'; c.fillStyle = 'rgba(255,255,255,.6)'; c.fillText(String(i + 1), 90, y + 66 + i * 62); c.fillStyle = '#fff'; c.fillText(a.n.slice(0, 30), 150, y + 66 + i * 62); });
      y = 1190; c.fillStyle = '#fff'; c.font = '700 34px sans-serif'; c.fillText('Lagu teratas', 90, y);
      ts.forEach(function (t, i) { c.font = '500 30px sans-serif'; c.fillStyle = 'rgba(255,255,255,.85)'; c.fillText((i + 1) + '. ' + t.t.slice(0, 40), 90, y + 44 + i * 40); });
      c.textAlign = 'center'; c.font = '700 34px sans-serif'; c.fillStyle = '#fff'; c.fillText('Loopify', Wd / 2, H - 28);
      showImg(cv, 'loopify-profil.png');
    }
    if (ph) { var im = new Image(); im.onload = function () { draw(im); }; im.onerror = function () { draw(null); }; im.src = ph; } else draw(null);
  };

  /* =====================================================================
     4. Ruang Dengar (Jam + antrean bersama + usulan + obrolan)
     ===================================================================== */
  function clean(t) { var o = { id: t.id, title: t.title, artist: t.artist, img: t.img }; if (t.yt) { o.yt = 1; o.vid = t.vid; } else o.url = t.url; return o; }
  W.x19Q = function () { try { return q.slice(qi + 1, qi + 11).filter(function (t) { return t && !t.loc && !t.radio && (t.yt ? t.vid : t.url); }).map(clean); } catch (e) { return undefined; } };
  var RM = { data: null, t: null, res: [], tab: 'q', seen: -1, bad: 0 };
  function jm() { return W.x19State ? W.x19State() : null; }
  function rapi(b) { return W.x19Api ? W.x19Api(b) : Promise.reject({ status: 401 }); }
  /* Ruang dianggap terlihat hanya bila panel #sp sedang terbuka DAN isinya halaman Ruang Dengar.
     Dulu poll() terus berjalan walau panel sudah ditutup (isi #x93room tetap ada di DOM), lalu memanggil
     roomR(true) yang memaksa panel terbuka lagi di atas menu lain. Itu penyebab "kembali terus ke Ruang Dengar". */
  function visible() { var sp = $1('#sp'); return !!(sp && sp.classList.contains('on') && sp.querySelector('#x93room')); }
  function stopPoll() { clearInterval(RM.t); RM.t = null; }
  function syncBar() { try { var v = visible(); D.documentElement.classList.toggle('x95in', v); if (!v) stopPoll(); } catch (e) {} }
  try { var spE = $1('#sp'); if (spE) new MutationObserver(syncBar).observe(spE, { attributes: true, attributeFilter: ['class'], childList: true }); } catch (e) {}
  W.goRoom93 = function () { rbP = isPlO(); RM.bad = 0; roomR(true); startPoll(); };
  function startPoll() { stopPoll(); RM.t = setInterval(poll, 3000); poll(); }
  function poll() {
    if (!visible()) { stopPoll(); return; }
    var J = jm(); if (!J) { RM.data = null; return; }
    rapi({ action: 'jam_get', code: J.code }).then(function (d) {
      if (!visible() || jm() !== J) return;
      RM.bad = 0; RM.data = d; roomR(false);
    }).catch(function (e) {
      if (!visible() || jm() !== J) return;
      if (e && (e.status === 404 || e.status === 401) && ++RM.bad >= 2) {
        stopPoll(); RM.data = null;
        try { if (W.x19End) W.x19End(); } catch (x) {}
        toast('Ruang sudah berakhir'); roomR(true);
      }
    });
  }
  function ini(n) { return E(String(n || '?').trim().charAt(0).toUpperCase() || '?'); }
  function hid(t) { return RM.tab === t ? '' : ' hidden'; }
  function roomR(full) {
    /* render ulang penuh hanya atas permintaan pengguna; render rutin tidak pernah membuka panel sendiri */
    if (!full && !visible()) return;
    var J = jm(), d = RM.data, auth = W.x19Auth && W.x19Auth();
    if (full) {
      var body;
      if (!auth) body = '<p class="x93n">Masuk dulu di tab Profil untuk memakai Ruang Dengar.</p>';
      else if (!J) {
        RM.seen = -1; RM.tab = 'q';
        body = '<div class="x93hero" id="x93room"><i>👥</i><b>Dengar bareng teman</b><small>Satu lagu, satu antrean, bisa ngobrol sambil dengar.</small></div>' +
          '<div class="x93row"><button class="btn" onclick="x93rStart()">🎧 Buat ruang</button><button class="btn g" onclick="x93rJoin()">Gabung dengan kode</button></div>' +
          '<div class="x95how"><div><b>1</b><span>Putar lagu online dulu (bukan file dari perangkat)</span></div><div><b>2</b><span>Buat ruang, lalu bagikan kode atau tautan ke temanmu</span></div><div><b>3</b><span>Host mengatur lagu dan antrean, tamu ikut dan bisa mengusulkan lagu</span></div></div><p class="x93n">Ruang berakhir saat host keluar.</p>';
      } else {
        body = '<div class="x95top" id="x93room"><button type="button" class="x95code" onclick="x93rCopy()"><small>Kode ruang · ketuk untuk salin</small><b>' + E(J.code) + '</b><em>' + (J.role === 'host' ? 'Kamu host' : 'Kamu tamu') + '</em></button>' +
          '<div class="x95acts"><button type="button" onclick="x93rShare()">🔗 Bagikan</button><button type="button" class="out" onclick="x93rLeave()">Keluar</button></div></div>' +
          '<div id="x93rm"></div>' +
          '<div class="x95tabs">' + [['q', 'Antrean'], ['s', 'Usulan'], ['c', 'Obrolan']].map(function (a) { return '<button type="button" data-t="' + a[0] + '" class="' + (RM.tab === a[0] ? 'on' : '') + '" onclick="x93rTab(\'' + a[0] + '\')">' + a[1] + '<i data-b="' + a[0] + '"></i></button>'; }).join('') + '</div>' +
          '<div class="x95pn" data-p="q"' + hid('q') + '><div id="x93rq"></div></div>' +
          '<div class="x95pn" data-p="s"' + hid('s') + '><div id="x93rs"></div>' +
          '<div class="x95find"><input class="in" id="x93rin" placeholder="Cari lagu untuk diusulkan" enterkeyhint="search" onkeydown="if(event.key===\'Enter\')x93rFind()"><button class="btn g" onclick="x93rFind()">Cari</button></div><div id="x93rr"></div></div>' +
          '<div class="x95pn x95chatp" data-p="c"' + hid('c') + '><div id="x93rc" class="x93chat"></div>' +
          '<div class="x95send"><input class="in" id="x93rt" maxlength="200" placeholder="Tulis pesan" enterkeyhint="send" onkeydown="if(event.key===\'Enter\')x93rSay()"><button class="btn" onclick="x93rSay()">Kirim</button></div></div>';
      }
      sub(shd('Ruang Dengar') + body); syncBar();
    }
    if (!J || !d || !$1('#x93rm')) return;
    var host = J.role === 'host';
    var set = function (id, h) { var e = $1(id); if (e && e.getAttribute('data-h') !== h) { e.innerHTML = h; e.setAttribute('data-h', h); } };
    set('#x93rm', '<div class="x95mem">' + (d.mem || []).map(function (n) { return '<span><u>' + ini(n) + '</u>' + E(n) + (n === d.host ? ' 👑' : '') + '</span>'; }).join('') + '</div>' +
      (d.track ? '<div class="x95np"><div class="x95eq"><s></s><s></s><s></s></div><div><small>Sedang diputar' + (host ? '' : ' · mengikuti host') + '</small><b>' + E(d.track.title) + '</b><span>' + E(d.track.artist) + '</span></div></div>' : '<p class="x93n">Belum ada lagu yang diputar.</p>'));
    set('#x93rq', (d.queue || []).length ? '<div class="x93nx">' + d.queue.map(function (t, i) { return '<div><em>' + (i + 1) + '</em><span>' + E(t.title) + '<small>' + E(t.artist) + '</small></span></div>'; }).join('') + '</div>' : '<p class="x93n">' + (host ? 'Antreanmu akan tampil di sini untuk semua anggota. Tambahkan lagu lewat tab Usulan.' : 'Belum ada antrean dari host.') + '</p>');
    set('#x93rs', (d.sq || []).length ? '<div class="x93nx">' + d.sq.map(function (x, i) { return '<div><em>＋</em><span>' + E(x.track.title) + '<small>diusulkan ' + E(x.by) + '</small></span>' + (host ? '<button class="x93mini" onclick="x93rAcc(' + i + ')">Masuk antrean</button><button class="x93mini" onclick="x93rRm(' + i + ')">✕</button>' : '') + '</div>'; }).join('') + '</div>' : '<p class="x93n">' + (host ? 'Belum ada usulan dari tamu. Kamu juga bisa mencari lagu di bawah.' : 'Belum ada usulan. Cari lagu di bawah untuk diusulkan ke host.') + '</p>');
    var ch = $1('#x93rc');
    if (ch) {
      var me = ''; try { me = (cfg && cfg.name) || ''; } catch (e) {}
      var h = (d.chat || []).map(function (m) { var mine = (d.isHost && m.h) || (me && m.n === me); return '<div class="x95m' + (mine ? ' me' : '') + (m.h ? ' h' : '') + '"><b>' + E(m.n) + (m.h ? ' 👑' : '') + '</b><span>' + E(m.t) + '</span></div>'; }).join('') || '<p class="x93n">Belum ada pesan. Sapa temanmu.</p>';
      if (ch.getAttribute('data-h') !== h) { var bot = ch.scrollHeight - ch.scrollTop - ch.clientHeight < 60; ch.innerHTML = h; ch.setAttribute('data-h', h); if (bot) ch.scrollTop = ch.scrollHeight; }
    }
    var nc = (d.chat || []).length; if (RM.seen < 0 || RM.tab === 'c') RM.seen = nc;
    var bd = function (k, n) { var e = $1('#sp .x95tabs i[data-b="' + k + '"]'); if (e) e.textContent = n > 0 ? String(n) : ''; };
    bd('q', (d.queue || []).length); bd('s', (d.sq || []).length); bd('c', RM.tab === 'c' ? 0 : nc - RM.seen);
  }
  W.x93rTab = function (t) {
    RM.tab = t;
    var s = $1('#sp'); if (!s) return;
    [].forEach.call(s.querySelectorAll('.x95tabs button'), function (b) { b.classList.toggle('on', b.getAttribute('data-t') === t); });
    [].forEach.call(s.querySelectorAll('.x95pn'), function (p) { p.hidden = p.getAttribute('data-p') !== t; });
    if (t === 'c') { var d = RM.data; RM.seen = d && d.chat ? d.chat.length : 0; var bd = s.querySelector('.x95tabs i[data-b="c"]'); if (bd) bd.textContent = ''; var ch = $1('#x93rc'); if (ch) ch.scrollTop = ch.scrollHeight; }
  };
  W.x93rCopy = function () { var J = jm(); if (!J) return; try { navigator.clipboard.writeText(J.code).then(function () { toast('Kode disalin'); }, function () { toast('Kode: ' + J.code); }); } catch (e) { toast('Kode: ' + J.code); } };
  W.x93rShare = function () { if (W.x19Share) W.x19Share(); };
  W.x93rLeave = async function () {
    var J = jm(); if (!J) return;
    var k = await uiPick(J.role === 'host' ? 'Keluar? Ruang berakhir untuk semua anggota.' : 'Keluar dari ruang ini?', ['Keluar', 'Batal']);
    if (k !== 0) return;
    stopPoll(); RM.data = null; if (W.x19End) W.x19End(); if (visible()) roomR(true);
  };
  W.x93rStart = function () {
    if (!cur || cur.loc) { uiPick('Putar lagu online dulu (bukan file dari perangkat), lalu buat ruang.', ['OK']); return; }
    if (!W.x19Start) return;
    W.x19Start().then(function (ok) { if (ok && visible()) { RM.data = null; RM.bad = 0; roomR(true); startPoll(); } });
  };
  W.x93rJoin = async function () {
    var c = ((await uiPrompt('Masukkan kode ruang 6 huruf.', '', { title: 'Gabung Ruang', max: 6 })) || '').trim().toUpperCase();
    if (c && W.x19Join) Promise.resolve(W.x19Join(c)).then(function (ok) { if (ok && visible()) { RM.data = null; RM.bad = 0; roomR(true); startPoll(); } });
  };
  W.x93rSay = function () {
    var i = $1('#x93rt'), J = jm(); if (!i || !J) return; var t = i.value.trim(); if (!t) return; i.value = '';
    rapi({ action: 'jam_say', code: J.code, text: t }).then(function () { RM.seen = -1; return poll(); }).catch(function (e) { i.value = t; toast(e && e.msg ? e.msg : 'Pesan gagal terkirim'); });
  };
  W.x93rFind = function () {
    var i = $1('#x93rin'); if (!i || !i.value.trim()) return; var el = $1('#x93rr'); if (el) el.innerHTML = '<p class="x93n">Mencari…</p>';
    ytSearch(i.value.trim()).then(function (r) {
      RM.res = (r || []).filter(function (t) { return t && !t.loc && (t.yt ? t.vid : t.url); }).slice(0, 6);
      if (el) el.innerHTML = RM.res.length ? '<div class="x93nx">' + RM.res.map(function (t, k) { return '<div><em>🎵</em><span>' + E(t.title) + '<small>' + E(t.artist) + '</small></span><button class="x93mini" onclick="x93rAdd(' + k + ')">' + (jm() && jm().role === 'host' ? 'Antrean' : 'Usulkan') + '</button></div>'; }).join('') + '</div>' : '<p class="x93n">Tidak ketemu.</p>';
    }).catch(function () { if (el) el.innerHTML = '<p class="x93n">Pencarian gagal.</p>'; });
  };
  W.x93rAdd = function (k) {
    var t = RM.res[k], J = jm(); if (!t || !J) return;
    if (J.role === 'host') { q.splice(qi + 1, 0, t); toast('Masuk antrean'); setTimeout(function () { try { W.x19Api({ action: 'jam_put', code: J.code, track: clean(cur), pos: cur && !cur.yt ? act.currentTime : 0, playing: cur && cur.yt ? true : !act.paused, queue: W.x19Q() }).then(poll); } catch (e) {} }, 100); return; }
    rapi({ action: 'jam_add', code: J.code, track: clean(t) }).then(function () { toast('Usulan terkirim ke host'); poll(); }).catch(function (e) { toast(e && e.msg ? e.msg : 'Gagal mengusulkan'); });
  };
  W.x93rAcc = function (i) {
    var J = jm(), d = RM.data, x = d && d.sq && d.sq[i]; if (!x || !J) return;
    var t = W.x19Local ? W.x19Local(x.track) : x.track; q.splice(qi + 1, 0, t);
    rapi({ action: 'jam_sq_rm', code: J.code, id: String(x.track.id) }).then(function () { return rapi({ action: 'jam_put', code: J.code, track: clean(cur), pos: cur && !cur.yt ? act.currentTime : 0, playing: cur && cur.yt ? true : !act.paused, queue: W.x19Q() }); }).then(poll).catch(function () {});
  };
  W.x93rRm = function (i) { var J = jm(), d = RM.data, x = d && d.sq && d.sq[i]; if (!x || !J) return; rapi({ action: 'jam_sq_rm', code: J.code, id: String(x.track.id) }).then(poll).catch(function () {}); };
  D.addEventListener('click', function (e) { var b = e.target && e.target.closest && e.target.closest('#x19b'); if (b && !(e.target.closest && e.target.closest('button'))) W.goRoom93(); });

  /* =====================================================================
     5. Pintu masuk: Pengaturan, Beranda, Profil
     ===================================================================== */
  var HUB = [['🤖', 'Loopify AI DJ', 'Minta musik dengan kalimat atau suara', 'goDJ93()'], ['💎', 'Hi-Fi Audio', 'Kualitas streaming, bitrate, format', 'goHifi93()'], ['🎚', 'DJ Mode Pro', 'Crossfade, balance, beat matching', 'goDjPro93()'],
    ['🎨', 'Personalisasi Pro', 'Tema, animasi, visualizer, latar foto', 'goPers93()'], ['🎧', 'Profil Musik', 'Level, artis favorit, playlist', 'goProf93()'], ['👥', 'Ruang Dengar', 'Dengar bareng, antrean, obrolan', 'goRoom93()']];
  var _setR = setR;
  setR = function () {
    _setR.apply(this, arguments);
    try {
      var sp = $1('#sp'); if (!sp || sp.querySelector('[data-x93]')) return;
      var d = D.createElement('div'); d.setAttribute('data-x93', '1');
      d.innerHTML = '<div class="sec"><h3>Premium Studio</h3></div>' + HUB.map(function (h) { return '<div class="ft" onclick="' + h[3] + '"><span>' + h[0] + '</span><div>' + E(h[1]) + '<br><small>' + E(h[2]) + '</small></div></div>'; }).join('');
      var kids = sp.children, tgt = null, i; for (i = 0; i < kids.length; i++) if (kids[i].classList && kids[i].classList.contains('sec') && /Lainnya/.test(kids[i].textContent)) { tgt = kids[i]; break; }
      if (tgt) tgt.parentNode.insertBefore(d, tgt); else sp.appendChild(d);
    } catch (e) {}
  };
  function inject() {
    try {
      var v = $1('#v'); if (!v) return;
      if (v.querySelector('.hero') && !v.querySelector('[data-x93="h"]')) {
        var d = D.createElement('div'); d.setAttribute('data-x93', 'h');
        d.innerHTML = '<div class="x93h">' + HUB.slice(0, 4).map(function (h) { return '<button onclick="' + h[3] + '"><i>' + h[0] + '</i><b>' + E(h[1]) + '</b><small>' + E(h[2]) + '</small></button>'; }).join('') + '</div>';
        var j = v.querySelector('[data-x85="j"]'); if (j) j.after(d); else { var sec = v.querySelector('.sec'); if (sec) sec.parentNode.insertBefore(d, sec); else v.appendChild(d); }
      }
      var h1 = v.querySelector('h1');
      if (h1 && h1.textContent.trim() === 'Profil' && !v.querySelector('[data-x93="p"]')) {
        var pc = v.querySelector('.pcard'); if (pc) {
          var e = D.createElement('div'); e.setAttribute('data-x93', 'p');
          e.innerHTML = '<div class="ft" onclick="goProf93()"><span>🎧</span><div>Profil Musik<br><small>Level, artis favorit, playlist, kartu bagikan</small></div></div><div class="ft" onclick="goRoom93()"><span>👥</span><div>Ruang Dengar<br><small>Dengar bareng, antrean, obrolan</small></div></div>';
          var a = v.querySelector('[data-x36]') || pc; a.after(e);
        }
      }
    } catch (e2) { console.error('[loopify] x93', e2); }
  }
  var it; try { new MutationObserver(function () { clearTimeout(it); it = setTimeout(inject, 140); }).observe(D.body, { childList: true, subtree: true }); } catch (e) {}
  inject();
})();
}catch(e){console.error('[loopify] extra94.js',e)}

/* ==== extra95.js ==== */
try{
/* Loopify v6.5 - cadangan terakhir untuk lagu katalog (Deezer / rekomendasi) yang gagal dicocokkan ke sumber audio.
   Urutan yang sudah ada tetap jalan dulu (extra31, 48, 63, 73, 92). Bila semuanya gagal, baru ini mencoba:
   1) JioSaavn dengan pencocokan longgar (judul dirapikan, toleran "(From ...)", "- Remastered", feat., tanda baca)
   2) Pencarian YouTube dengan beberapa bentuk kata kunci (judul + artis + audio / lirik / official), membuang cover, karaoke, slowed
   Bila masih gagal, perilaku lama berlaku: aplikasi lanjut ke lagu berikutnya. Dimuat paling akhir supaya membungkus semua resolveRec lain. */
(function () {
  'use strict';
  var W = window;
  if (typeof resolveRec !== 'function') return;

  function nrm(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  }
  function clean(s) {
    return String(s || '')
      .replace(/\s*[\(\[【][^\)\]】]*[\)\]】]/g, ' ')                       // (From "..."), [Remastered], (Official Video)
      .replace(/\s[-\u2013\u2014]\s*(remaster(ed)?|live|version|mono|stereo|single|radio edit|from\b|\d{4}).*$/i, ' ')
      .replace(/\b(feat\.?|ft\.?|featuring)\s.+$/i, ' ')
      .replace(/\s+/g, ' ').trim();
  }
  function singer(a) {
    a = String(a || '').split(/\s*(?:,|&|;|\bfeat\.?\s|\bft\.?\s|\bx\s)\s*/i)[0].replace(/\s*-\s*topic$/i, '').trim();
    return /^tidak diketahui$/i.test(a) ? '' : a;
  }
  function toks(s) { return nrm(s).split(' ').filter(function (x) { return x.length > 1; }); }
  function jac(a, b) {
    var A = toks(a), B = toks(b); if (!A.length || !B.length) return 0;
    var sa = {}, i, n = 0; A.forEach(function (x) { sa[x] = 1; });
    var sb = {}; B.forEach(function (x) { sb[x] = 1; });
    Object.keys(sa).forEach(function (x) { if (sb[x]) n++; });
    return n / (Object.keys(sa).length + Object.keys(sb).length - n);
  }
  var BAD = /nightcore|karaoke|slowed|reverb|8d audio|sped up|speed up|instrumental|cover by|full album|kompilasi|compilation|1 jam|1 hour/i;

  async function viaJioLoose(t, base, art) {
    var qs = []; if (art) qs.push(art + ' ' + base); qs.push(base);
    var seen = {}, best = null, bs = 0;
    for (var qi2 = 0; qi2 < qs.length; qi2++) {
      var r = await fetch('/api/jiosaavn?action=search&q=' + encodeURIComponent(qs[qi2]));
      var list = r.ok ? await r.json() : [];
      if (!Array.isArray(list)) continue;
      list.forEach(function (x) {
        if (!x || !x.id || seen[x.id]) return; seen[x.id] = 1;
        var ts = jac(clean(x.title), base), as = art ? Math.max(jac(x.artist, art), nrm(x.artist).indexOf(nrm(art)) >= 0 ? 1 : 0) : .5;
        var ok = (ts >= .8 && (as >= .34 || !art)) || (ts >= .6 && as >= .5);
        var sc = ts * 2 + as;
        if (ok && sc > bs) { bs = sc; best = x; }
      });
      if (best) break;
    }
    if (!best) return false;
    var s = await fetch('/api/jiosaavn?action=stream&id=' + encodeURIComponent(best.id) + '&t=' + encodeURIComponent(t.title || '') + '&a=' + encodeURIComponent(art || ''));
    var j = s.ok ? await s.json() : {};
    if (j && /^https:\/\//.test(j.url || '')) { Object.assign(t, { url: j.url, jio: 1, jid: best.id, rec: 0, nf: 0, yt: 0 }); return true; }
    return false;
  }

  async function viaYtVariants(t, base, art) {
    var qs = [];
    if (art) { qs.push(base + ' ' + art + ' audio'); qs.push(base + ' ' + art + ' lirik'); qs.push(art + ' ' + base + ' official'); }
    else { qs.push(base + ' audio'); qs.push(base + ' lirik'); }
    var dur = +t.d || +t.dur || 0;
    for (var i = 0; i < qs.length; i++) {
      var r; try { r = await ytSearch(qs[i]); } catch (e) { r = []; }
      if (!Array.isArray(r)) continue;
      var v = r.filter(function (x) {
        if (!x || BAD.test(x.title || '')) return false;
        if (jac(clean(x.title), base) < .34 && jac(x.title, base + ' ' + art) < .34) return false;
        if (dur && x.d && Math.abs(x.d - dur) > Math.max(25, dur * .25)) return false;
        return true;
      })[0];
      if (v) {
        var id = v.vid || String(v.id || '').replace(/^y/, '');
        if (/^[\w-]{11}$/.test(id)) { Object.assign(t, { yt: 1, vid: id, img: t.img || v.img || ('https://i.ytimg.com/vi/' + id + '/mqdefault.jpg'), rec: 0, nf: 0 }); return true; }
      }
    }
    return false;
  }

  var _rr = resolveRec;
  resolveRec = async function (t) {
    var ok = await _rr(t);
    if (ok || !t || typeof t !== 'object' || t.url || t.vid || !(t.dz || t.rec)) return ok;
    var base = clean(t.title), art = singer(t.artist);
    if (!base) return ok;
    try { if (await viaJioLoose(t, base, art)) return true; } catch (e) {}
    try { if (await viaYtVariants(t, base, art)) return true; } catch (e) {}
    return ok;
  };
  W.x95 = { clean: clean, jac: jac, viaJioLoose: viaJioLoose, viaYtVariants: viaYtVariants };
})();
}catch(e){console.error('[loopify] extra95.js',e)}

/* ==== extra96.js ==== */
try{
/* Loopify v6.6 - Unified Search + Smart Fallback.
   Gabungkan katalog JioSaavn + Deezer (srch yang sudah ada) dengan YouTube Music.
   - Setiap sumber dicoba secara independen; satu sumber gagal tidak menggagalkan sumber lain.
   - JioSaavn/Deezer tetap memakai alur lama; hasil YTM unik ditambahkan sebagai lagu YouTube.
   - Hasil duplikat disaring, cache memori 5 menit, timeout YTM 7 detik.
   - Radio dan fitur pencarian lain tidak diubah. */
(function () {
  'use strict';
  if (typeof srch !== 'function') return;
  var _srch = srch, CACHE = Object.create(null), ORDER = [];
  var TTL = 300000, LIMIT = 40;

  function norm(s) {
    return String(s || '').toLowerCase().normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '').replace(/\b(feat\.?|ft\.?|featuring)\b.*$/i, '')
      .replace(/\([^)]*\)|\[[^\]]*\]/g, ' ').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  }
  function artist(s) {
    return norm(String(s || '').split(/,|&|;|\bfeat\.?\b|\bft\.?\b/i)[0]
      .replace(/\s*-\s*(official|topic|vevo)$/i, ' '));
  }
  function tokens(s) { return norm(s).split(/\s+/).filter(Boolean); }
  function similarity(a, b) {
    var A = tokens(a), B = tokens(b), set = Object.create(null), n = 0;
    if (!A.length || !B.length) return 0;
    A.forEach(function (x) { set[x] = 1; });
    var total = Object.keys(set).length;
    B.forEach(function (x) { if (set[x] === 1) { n++; set[x] = 2; } else if (!set[x]) { set[x] = 2; total++; } });
    return n / total;
  }
  function duplicate(a, b) {
    var ts = similarity(a.title, b.title);
    if (ts < 0.88) return false;
    var aa = artist(a.artist), ab = artist(b.artist);
    if (!aa || !ab) return norm(a.title) === norm(b.title);
    return similarity(aa, ab) >= 0.5 || aa.indexOf(ab) >= 0 || ab.indexOf(aa) >= 0;
  }
  function remember(key, promise) {
    CACHE[key] = { at: Date.now(), promise: promise };
    ORDER.push(key);
    while (ORDER.length > 35) { var old = ORDER.shift(); if (old !== key) delete CACHE[old]; }
    return promise;
  }
  function ytmSearch(q) {
    var key = norm(q), old = CACHE[key];
    if (old && Date.now() - old.at < TTL) return old.promise;
    var task = (async function () {
      var ctl = typeof AbortController === 'function' ? new AbortController() : null;
      var timer = ctl ? setTimeout(function () { ctl.abort(); }, 7000) : null;
      try {
        var r = await fetch('/api/ytm?q=' + encodeURIComponent(q), ctl ? { signal: ctl.signal } : undefined);
        if (!r || !r.ok) return [];
        var data = await r.json();
        if (!Array.isArray(data)) return [];
        return data.slice(0, 25).filter(function (x) {
          return x && /^[\w-]{11}$/.test(String(x.id || '')) && String(x.title || '').trim();
        }).map(function (x) {
          var id = String(x.id);
          return {
            id: 'y' + id, yt: 1, vid: id,
            title: String(x.title || 'Lagu').slice(0, 200),
            artist: String(x.artist || 'YouTube Music').slice(0, 100),
            img: 'https://i.ytimg.com/vi/' + id + '/mqdefault.jpg',
            dur: +x.d || 0, d: +x.d || 0, h: typeof hh === 'function' ? hh(x.title || id) : id
          };
        });
      } catch (e) { return []; }
      finally { if (timer) clearTimeout(timer); }
    })();
    return remember(key, task);
  }

  srch = async function (q) {
    if (typeof cfg !== 'undefined' && cfg && cfg.src === 'radio') return _srch(q);
    var base = [];
    try { base = await _srch(q); } catch (e) { base = []; }
    if (!Array.isArray(base)) base = [];
    var extra = await ytmSearch(String(q || '').trim());
    if (!extra.length) return base.slice(0, LIMIT);
    var out = base.slice(0, LIMIT), added = 0;
    extra.forEach(function (t) {
      if (out.length >= LIMIT || added >= 20) return;
      if (out.some(function (x) { return duplicate(x, t); })) return;
      out.push(t); added++;
    });
    return out;
  };
  window.x96Search = { ytmSearch: ytmSearch, duplicate: duplicate, reset: function () { CACHE = Object.create(null); ORDER = []; } };
})();
}catch(e){console.error('[loopify] extra96.js',e)}

/* ==== extra97.js ==== */
try{
/* Loopify v6.8 - Pra-muat antrean: pindah ke lagu berikutnya lebih cepat.
   1. Lagu berbasis tautan audio (JioSaavn, Deezer, dll): lagu berikutnya mulai dimuat lebih awal (45 detik terakhir, bukan 15)
      dan dua lagu ke depan disiapkan (yang pertama penuh, yang kedua hanya koneksinya).
   2. Album katalog: begitu halaman album terbuka, dua lagu pertama disiapkan. Setelah lagu diputar 8 detik, lagu berikutnya langsung dicarikan
      sumbernya (tidak menunggu 35 detik terakhir), jadi tidak ada jeda "Mencari versi yang bisa diputar".
   3. YouTube: pemutar YouTube hanya bisa memuat satu video sekaligus, jadi yang dilakukan hanya menyiapkan koneksi (preconnect) dan skrip
      pemutar sejak antrean berisi lagu YouTube, serta mencari sumber lagu berikutnya lebih awal.
   Hemat data: dilewati saat mode hemat data atau jaringan 2G. Untuk membatalkan: hapus extra97.js dari build.js. */
(function () {
  'use strict';
  var W = window, WARM = new Map(), RES = new WeakSet(), lastCur = null, ytDone = 0, seenAlb = null, since = 0, done = false;

  function slow() { try { var c = navigator.connection; return !!(c && (c.saveData || /(^|slow-)2g/.test(c.effectiveType || ''))); } catch (e) { return false; } }
  function direct(t) { return !!(t && t.url && !t.loc && !t.radio && !t.yt && /^https?:\/\//.test(t.url)); }
  function trim() {
    while (WARM.size > 4) {
      var k = WARM.keys().next().value, e = WARM.get(k);
      try { e.a.removeAttribute('src'); e.a.load(); } catch (x) {}
      WARM.delete(k);
    }
  }
  /* level: 'metadata' = hanya sambungan/awal berkas (murah), 'auto' = muat penuh */
  function warm(t, level) {
    if (!direct(t)) return;
    var e = WARM.get(t.url);
    if (e) { if (level === 'auto' && e.l !== 'auto') { try { e.a.preload = 'auto'; e.l = 'auto'; } catch (x) {} } return; }
    try { var a = new Audio(); a.preload = level; a.src = t.url; WARM.set(t.url, { a: a, l: level }); trim(); } catch (x) {}
  }
  /* cari sumber lagu terkait/rekomendasi lebih awal (resolveRec sudah menjamin satu pencarian per lagu) */
  function prep(t) {
    if (!t || !t.rec || t.url || t.vid || t.alb48 || RES.has(t) || typeof resolveRec !== 'function') return;
    RES.add(t);
    try { Promise.resolve(resolveRec(t)).then(function () { warm(t, 'metadata'); }, function () {}); } catch (e) {}
  }
  function ahead(n) {
    if (typeof q === 'undefined' || !q || !q.length || shuf || rep == 2) return null;
    var i = qi + n;
    if (i >= q.length) { if (rep != 1) return null; i = i % q.length; }
    var t = q[i];
    return t && t !== cur ? t : null;
  }
  function hint(h) {
    try { if (document.querySelector('link[rel=preconnect][href="' + h + '"]')) return; var l = document.createElement('link'); l.rel = 'preconnect'; l.href = h; l.crossOrigin = 'anonymous'; document.head.appendChild(l); } catch (e) {}
  }
  function ytWarm() {
    if (ytDone || typeof q === 'undefined' || !q.some(function (t) { return t && t.yt; })) return;
    ytDone = 1;
    hint('https://www.youtube.com'); hint('https://i.ytimg.com');
    try { if (typeof ytLoad === 'function') ytLoad(function () {}); } catch (e) {}
  }
  function tick() {
    try {
      if (slow() || typeof cur === 'undefined' || !cur) return;
      ytWarm();
      if (cur !== lastCur) { lastCur = cur; since = Date.now(); done = false; }
      if (!act || act.paused) return;
      if (!done && Date.now() - since >= 8000) {   /* sudah diputar 8 detik (bukan lompat-lompat): siapkan yang berikutnya */
        done = true;
        var n1 = ahead(1);
        if (n1) { prep(n1); warm(n1, 'metadata'); }
      }
      var d = act.duration, p = act.currentTime;
      if (isFinite(d) && d > 0 && d - p <= 45) {   /* 45 detik terakhir: muat penuh yang berikutnya, siapkan yang kedua */
        var a = ahead(1), b = ahead(2);
        if (a) { prep(a); warm(a, 'auto'); }
        if (b) warm(b, 'metadata');
      }
    } catch (e) {}
  }
  W.x97Tick = tick;
  setInterval(tick, 1000);

  /* halaman album katalog terbuka: siapkan dua lagu pertama */
  try {
    var sp = document.getElementById('sp'), ot = 0;
    if (sp && W.MutationObserver) new MutationObserver(function () {
      clearTimeout(ot);
      ot = setTimeout(function () {
        try {
          var pb = document.querySelector('#x18t .x16pb');
          if (!pb || pb === seenAlb || slow()) return;
          seenAlb = pb;
          var l = (typeof lists !== 'undefined' && lists.al) || [];
          for (var i = 0; i < 2 && i < l.length; i++) { warm(l[i], 'metadata'); if (i === 0) prep(l[i]); }
        } catch (e) {}
      }, 300);
    }).observe(sp, { childList: true, subtree: true });
  } catch (e) {}
})();
}catch(e){console.error('[loopify] extra97.js',e)}

/* ==== extra98.js ==== */
try{
/* Loopify v6.9 - Notifikasi lagu muncul lagi saat lagu diulang, dan mudah diaktifkan di luar aplikasi.
   1. Lagu yang sama diputar ulang dari awal (ulang satu lagu / ulang semua dengan satu lagu): banner "Sedang diputar" di dalam aplikasi
      muncul lagi, dan pil mengambang di luar aplikasi (APK) menampilkan judul + artis lagi, sama seperti saat ganti lagu.
      Diulang dikenali dari posisi lagu: tadinya di ujung akhir, sekarang kembali ke awal (geser garis waktu oleh pengguna tidak dihitung).
   2. Notifikasi di luar aplikasi (pil mengambang, khusus APK) sebelumnya mati sampai saklarnya dinyalakan sendiri di Pengaturan.
      Sekarang sekali saja, setelah lagu pertama diputar, aplikasi menawarkan menyalakannya (meminta izin "Tampil di atas aplikasi lain").
   Untuk membatalkan: hapus extra98.js dari build.js. */
(function () {
  'use strict';
  var W = window, N = W.LoopifyNative, lastId = null, lastT = 0, lastShow = 0, asked = 0;

  function pos() { try { return +act.currentTime || 0; } catch (e) { return 0; } }
  function dur() { try { return +act.duration || 0; } catch (e) { return 0; } }
  function playing() { try { return !!act && !act.paused; } catch (e) { return false; } }

  /* dipanggil saat lagu yang sama mulai lagi dari awal */
  function again() {
    var now = Date.now(); if (now - lastShow < 3000) return; lastShow = now;
    try { if (N && N.bn) N.bn(); } catch (e) {}
    try {
      if (typeof cfg !== 'undefined' && cfg.npn === false) return;
      if (document.hidden || !cur) return;
      if (document.getElementById('isl') && typeof W.notifTest === 'function') W.notifTest();   /* pulau di atas, sama seperti saat ganti lagu */
      else if (typeof toast === 'function') toast('Sedang diputar: ' + cur.title + (cur.artist ? ' - ' + cur.artist : ''), cur.img || undefined);
    } catch (e) {}
  }
  W.x98Again = again;

  function tick() {
    try {
      if (typeof cur === 'undefined' || !cur) { lastId = null; return; }
      var t = pos(), d = dur();
      if (cur.id === lastId && playing() && d > 20 && lastT >= d - 4 && t <= 4) again();
      lastId = cur.id; lastT = t;
    } catch (e) {}
  }
  W.x98Tick = tick;
  setInterval(tick, 500);

  /* tawarkan notifikasi di luar aplikasi sekali saja (hanya APK yang punya jembatan ov, dan hanya bila belum pernah memilih) */
  function offer() {
    try {
      if (asked || !N || !N.ov || typeof cfg === 'undefined' || cfg.ovl !== undefined || !cur || !playing()) return;
      if (typeof ls === 'undefined' || ls.get('x98ov', 0)) { asked = 1; return; }
      asked = 1; ls.set('x98ov', 1);
      setTimeout(function () {
        uiConfirm('Tampilkan judul lagu di atas aplikasi lain setiap lagu ganti atau diulang? Perlu izin "Tampil di atas aplikasi lain". Bisa dimatikan lagi di Pengaturan.', { title: 'Notifikasi lagu di luar aplikasi', ok: 'Nyalakan' })
          .then(function (y) { if (y && typeof cfgTg === 'function' && !cfg.ovl) cfgTg('ovl'); }, function () {});
      }, 6000);
    } catch (e) {}
  }
  W.x98Offer = offer;
  setInterval(offer, 4000);
})();
}catch(e){console.error('[loopify] extra98.js',e)}

/* ==== extra99.js ==== */
try{
/* Loopify v6.9 - Fitur Musik: Kenali Lagu (mikrofon), Music Personality, Music Universe, Music Journal, Music Time Machine.
   Pasangan extra99.css. Server: lib/identify.js (AUDD_API_TOKEN) lewat /api/identify. Pintu masuk: Profil, Pengaturan, dan jalan pintas dari AI DJ/Journey/Ruang Dengar.
   Tampilan datar: satu warna aksen (var(--p2)), ikon garis, tanpa gradasi/glow/kaca. Untuk membatalkan: hapus extra99.js/css dari build.js. */
(function () {
  'use strict';
  if (window.__x99) return; window.__x99 = 1;
  var W = window, D = document;
  var E = function (s) { return esc(s); };
  var $e = function (id) { return D.getElementById(id); };
  function save(k, v) { try { ls.set(k, v); } catch (e) {} }
  function say(m) { try { toast(m); } catch (e) {} }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function dkey(d) { d = d || new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  var BLN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  var HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

  /* ---------- ikon garis ---------- */
  var IC = {
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',
    orbit: '<circle cx="12" cy="12" r="2.5"/><circle cx="5" cy="6" r="1.6"/><circle cx="19" cy="9" r="1.6"/><circle cx="14" cy="20" r="1.6"/><path d="M6.3 7l4 3.6M17.5 9.6l-3.6 1.4M12.7 14.3l1 4"/>',
    book: '<path d="M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3z"/><path d="M5 17a3 3 0 013-3h11M9 8h6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 01-8 0zM8 6H5a3 3 0 003 4M16 6h3a3 3 0 01-3 4M12 13v4M9 20h6"/>',
    room: '<circle cx="9" cy="9" r="3"/><circle cx="17" cy="10" r="2.4"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15.5 14.2c3 .1 5.5 2.3 5.5 5.8"/>',
    chev: '<path d="M9 6l6 6-6 6"/>', play: '<path d="M8 5l11 7-11 7z"/>', stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>', share: '<path d="M12 3v12M8 7l4-4 4 4M5 13v6h14v-6"/>', plus: '<path d="M12 5v14M5 12h14"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>'
  };
  function si(n, s) { return '<svg width="' + (s || 22) + '" height="' + (s || 22) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IC[n] + '</svg>'; }

  /* ---------- kerangka halaman ---------- */
  function hd(t, back) { return '<div class="hd"><button class="ib g" aria-label="Kembali" onclick="' + (back || 'goHub99()') + '">' + ic('back') + '</button><h3>' + E(t) + '</h3><span style="width:38px"></span></div>'; }
  function page(t, body, back) { sub(hd(t, back) + '<div class="x99">' + body + '</div>'); }
  function leave() { try { if (R) stopRec(true); } catch (e) {} U = null; }
  function coverOf(o) { try { return cov({ img: o.img || '', h: hh(o.title || 'x'), title: o.title || '' }); } catch (e) { return ''; } }

  /* ---------- memutar ---------- */
  async function playQ(q, msgEl) {
    if (msgEl) msgEl.textContent = 'Mencari lagu…';
    try {
      var r = await ytSearch(q);
      if (r && r.length) { play(r, 0); openP(); if (msgEl) msgEl.textContent = ''; return true; }
      if (msgEl) msgEl.textContent = 'Lagunya belum ketemu di pencarian.';
    } catch (e) { if (msgEl) { try { msgEl.textContent = ytMsg(e); } catch (x) { msgEl.textContent = 'Pencarian gagal. Coba lagi.'; } } }
    return false;
  }
  function playSong(s, msgEl) {
    try { var t = null; if (s && s.id != null) { var m = known(); t = m.get(s.id); if (!t) m.forEach(function (v, k) { if (!t && String(k) === String(s.id)) t = v; }); } if (t) { play([t], 0); openP(); return; } } catch (e) {}
    playQ(((s && s.title) || '') + ' ' + ((s && s.artist) || ''), msgEl);
  }
  function playList(list, k) { if (list && list.length) { play(list, k || 0); openP(); } }

  /* =====================================================================
     HUB
     ===================================================================== */
  var HUB = [
    ['mic', 'Kenali Lagu', 'Dengarkan lagu di sekitarmu lewat mikrofon', 'goId99()'],
    ['user', 'Music Personality', 'Kepribadian musikmu dari kebiasaan mendengar', 'goPers99()'],
    ['orbit', 'Music Universe', 'Peta interaktif lagu, artis, dan genre', 'goUni99()'],
    ['book', 'Music Journal', 'Catatan harian yang terhubung dengan lagu', 'goJrn99()'],
    ['clock', 'Music Time Machine', 'Lagu nostalgia per dekade dan tahun', 'goTm99()'],
    ['spark', 'Prompt to Playlist', 'Minta playlist dengan kalimat atau suara (AI DJ)', 'goDJ93()'],
    ['trophy', 'Music Achievement', 'Level, misi harian, dan gelar', 'goJourney85()'],
    ['room', 'Music Room', 'Dengar bareng, antrean bersama, obrolan', 'goRoom93()']
  ];
  W.goHub99 = function () {
    leave(); rbP = 0;
    sub(shd('Fitur Musik') + '<div class="x99"><p class="x99p">Kenali lagu, lihat kepribadian musikmu, jelajahi peta musik, tulis jurnal, dan kembali ke masa lalu.</p>' +
      HUB.map(function (h) { return '<button type="button" class="x99c" onclick="' + h[3] + '"><i>' + si(h[0], 22) + '</i><div><b>' + E(h[1]) + '</b><small>' + E(h[2]) + '</small></div><em>' + si('chev', 18) + '</em></button>'; }).join('') + '</div>');
  };

  /* =====================================================================
     1. KENALI LAGU (mikrofon)
     ===================================================================== */
  var R = null, DUR = 10, idHist = ls.get('x99i', null) || [];
  function setSt(m, cls) { var e = $e('x99st'); if (e) { e.textContent = m; e.className = 'x99s' + (cls ? ' ' + cls : ''); } }
  function micBtn(on) { var b = $e('x99mic'); if (b) { b.classList.toggle('on', !!on); b.innerHTML = si(on ? 'stop' : 'mic', 34); b.setAttribute('aria-label', on ? 'Berhenti dan kenali' : 'Mulai mendengarkan'); } }
  function idList() {
    if (!idHist.length) return '';
    return '<div class="sec"><h3>Riwayat dikenali</h3><a onclick="x99idClr()">Hapus</a></div>' + idHist.map(function (s, i) {
      return '<div class="x99r" onclick="x99pl(' + i + ')"><img src="' + E(coverOf(s)) + '" alt="" loading="lazy"><div><b>' + E(s.title) + '</b><small>' + E(s.artist) + '</small></div>' + si('play', 18) + '</div>';
    }).join('');
  }
  W.goId99 = function () {
    leave(); rbP = 0;
    page('Kenali Lagu', '<div class="x99id"><button id="x99mic" class="x99mb" type="button" onclick="x99rec()"></button><p id="x99st" class="x99s" role="status">Ketuk, lalu dekatkan HP ke sumber suara (sekitar ' + DUR + ' detik).</p><div class="x99lv"><i id="x99lvi"></i></div></div><div id="x99out"></div><div id="x99hist">' + idList() + '</div>');
    micBtn(false);
  };
  W.x99rec = function () {
    if (R) { if (R.t < 3) stopRec(false); else finishRec(); return; }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { setSt('Mikrofon tidak didukung di perangkat ini.', 'er'); return; }
    var o = $e('x99out'); if (o) o.innerHTML = '';
    setSt('Meminta izin mikrofon…');
    navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }).then(startRec).catch(function (e) {
      var n = e && e.name;
      setSt(n === 'NotAllowedError' || n === 'SecurityError' ? 'Izin mikrofon ditolak. Izinkan mikrofon untuk Loopify di pengaturan HP, lalu coba lagi.' : n === 'NotFoundError' ? 'Mikrofon tidak ditemukan di perangkat ini.' : 'Mikrofon tidak bisa dibuka.', 'er');
    });
  };
  function startRec(stream) {
    var AC = W.AudioContext || W.webkitAudioContext;
    if (!AC || !$e('x99mic')) { try { stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {} if (!AC) setSt('Perekaman suara tidak didukung di perangkat ini.', 'er'); return; }
    var wasP = false; try { wasP = !!cur && !act.paused; if (wasP) act.pause(); } catch (e) {}
    var ctx = new AC(), src = ctx.createMediaStreamSource(stream), pr = ctx.createScriptProcessor(4096, 1, 1), z = ctx.createGain();
    z.gain.value = 0;
    var r = R = { stream: stream, ctx: ctx, src: src, pr: pr, z: z, chunks: [], wasP: wasP, t0: Date.now(), t: 0, peak: 0, sr: ctx.sampleRate };
    pr.onaudioprocess = function (e) {
      if (R !== r) return;
      if (!$e('x99mic')) { stopRec(true); return; }
      var d = e.inputBuffer.getChannelData(0), c = new Float32Array(d.length); c.set(d); r.chunks.push(c);
      var s = 0, i; for (i = 0; i < d.length; i++) s += d[i] * d[i];
      var rms = Math.sqrt(s / d.length); if (rms > r.peak) r.peak = rms;
      var lv = $e('x99lvi'); if (lv) lv.style.transform = 'scaleX(' + Math.min(1, rms * 7).toFixed(2) + ')';
      r.t = (Date.now() - r.t0) / 1000;
      setSt('Mendengarkan… ' + Math.max(0, Math.ceil(DUR - r.t)) + ' dtk');
      if (r.t >= DUR) finishRec();
    };
    try { if (ctx.state === 'suspended') ctx.resume(); } catch (e) {}
    src.connect(pr); pr.connect(z); z.connect(ctx.destination);
    micBtn(true); setSt('Mendengarkan… ' + DUR + ' dtk');
  }
  function cleanup(r) {
    try { r.pr.onaudioprocess = null; r.src.disconnect(); r.pr.disconnect(); r.z.disconnect(); } catch (e) {}
    try { r.stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
    try { r.ctx.close(); } catch (e) {}
  }
  function resume(r) { if (r && r.wasP && !R) { try { act.play(); } catch (e) {} } }
  function stopRec(silent) { var r = R; R = null; if (!r) return; cleanup(r); micBtn(false); if (!silent) setSt('Dibatalkan.'); resume(r); }
  function finishRec() {
    var r = R; R = null; if (!r) return;
    cleanup(r); micBtn(false);
    if (r.peak < 0.004) { setSt('Tidak ada suara terdengar. Naikkan volume sumber lagu lalu coba lagi.', 'er'); resume(r); return; }
    setSt('Mengenali lagu…');
    var wav; try { wav = toWav(r.chunks, r.sr); } catch (e) { setSt('Rekaman gagal diproses.', 'er'); resume(r); return; }
    fetch('/api/identify', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ audio: b64(wav), mime: 'audio/wav' }) })
      .then(function (x) { return x.json().catch(function () { return {}; }).then(function (j) { return { st: x.status, j: j || {} }; }); })
      .then(function (o) {
        if (!$e('x99st')) return;
        if (o.st === 200 && o.j.found) showId(o.j);
        else if (o.st === 200) { setSt('Belum dikenali. Dekatkan HP ke speaker dan coba lagi.', 'er'); resume(r); }
        else { setSt(o.j.error || 'Gagal mengenali lagu (kode ' + o.st + ').', 'er'); resume(r); }
      }).catch(function () { setSt('Tidak ada koneksi ke server. Coba lagi.', 'er'); resume(r); });
  }
  function toWav(chunks, sr) {
    var len = 0, i, j; chunks.forEach(function (c) { len += c.length; });
    var all = new Float32Array(len), o = 0; chunks.forEach(function (c) { all.set(c, o); o += c.length; });
    var mx = 0; for (i = 0; i < len; i++) { var a = all[i] < 0 ? -all[i] : all[i]; if (a > mx) mx = a; }
    var g = mx > 0 ? Math.min(6, 0.8 / mx) : 1, T = 16000, ratio = sr / T, n = Math.floor(len / ratio), pcm = new Int16Array(n);
    for (i = 0; i < n; i++) {
      var s0 = Math.floor(i * ratio), s1 = Math.min(len, Math.floor((i + 1) * ratio)), s = 0;
      for (j = s0; j < s1; j++) s += all[j];
      var v = s1 > s0 ? s / (s1 - s0) * g : 0; v = Math.max(-1, Math.min(1, v)); pcm[i] = v < 0 ? v * 32768 : v * 32767;
    }
    var buf = new ArrayBuffer(44 + n * 2), dv = new DataView(buf);
    function ws(p, t) { for (var k = 0; k < t.length; k++) dv.setUint8(p + k, t.charCodeAt(k)); }
    ws(0, 'RIFF'); dv.setUint32(4, 36 + n * 2, true); ws(8, 'WAVE'); ws(12, 'fmt '); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
    dv.setUint32(24, T, true); dv.setUint32(28, T * 2, true); dv.setUint16(32, 2, true); dv.setUint16(34, 16, true); ws(36, 'data'); dv.setUint32(40, n * 2, true);
    for (i = 0; i < n; i++) dv.setInt16(44 + i * 2, pcm[i], true);
    return new Uint8Array(buf);
  }
  function b64(u8) { var s = '', k; for (k = 0; k < u8.length; k += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(k, k + 0x8000)); return btoa(s); }
  function showId(j) {
    var s = { title: j.title, artist: j.artist, album: j.album || '', year: j.year || '', img: j.img || '', link: j.link || '' };
    idHist = [s].concat(idHist.filter(function (x) { return !(x.title === s.title && x.artist === s.artist); })).slice(0, 30); save('x99i', idHist);
    setSt('Ketemu!');
    var o = $e('x99out');
    if (o) o.innerHTML = '<div class="x99res"><img src="' + E(coverOf(s)) + '" alt=""><div><b>' + E(s.title) + '</b><span>' + E(s.artist) + '</span><small>' + E([s.album, s.year].filter(Boolean).join(' · ')) + '</small></div></div>' +
      '<div class="x99act"><button class="btn" onclick="x99pl(0)">Putar</button><button class="btn g" onclick="x99jr(0)">Catat di Jurnal</button><button class="btn g" onclick="x99rec()">Kenali lagi</button></div><p id="x99pm" class="x99s"></p>';
    var h = $e('x99hist'); if (h) h.innerHTML = idList();
    try { if (typeof hp === 'function') hp(30); } catch (e) {}
  }
  W.x99pl = function (i) { var s = idHist[i]; if (s) playQ(s.title + ' ' + s.artist, $e('x99pm') || $e('x99st')); };
  W.x99jr = function (i) { var s = idHist[i]; if (!s) return; jDraft = { song: { title: s.title, artist: s.artist, img: s.img || '' }, mood: '', note: 'Mengenali lagu ini: ' + s.title + ' - ' + s.artist }; goJrn99(); };
  W.x99idClr = function () { idHist = []; save('x99i', idHist); var h = $e('x99hist'); if (h) h.innerHTML = ''; };

  /* =====================================================================
     2. MUSIC PERSONALITY
     ===================================================================== */
  var ENERGI = { 'EDM/Remix': 90, 'Rock/Metal': 85, 'Dangdut/Koplo': 85, 'Hip-hop/Rap': 80, 'K-Pop': 80, 'Pop': 60, 'Jawa/Campursari': 55, 'Jazz': 40, 'Akustik': 30, 'Religi': 25, 'Lo-fi/Chill': 20 };
  function agg(p) { try { return W.x93agg ? W.x93agg(p) : null; } catch (e) { return null; } }
  function topKey(o, n) { return Object.keys(o || {}).sort(function (a, b) { return o[b] - o[a]; }).slice(0, n || 1); }
  function sumOf(o) { var s = 0; Object.keys(o || {}).forEach(function (k) { s += +o[k] || 0; }); return s; }
  function clamp(v) { return Math.max(0, Math.min(100, Math.round(v))); }
  function persData() {
    var A = agg('all'); if (!A || A.tot < 180) return null;
    var ar = {}; Object.keys(A.ar).forEach(function (a) { if (!/^(tidak diketahui|youtube|lagu saya)$/i.test(a)) ar[a] = A.ar[a]; });
    var arT = sumOf(ar), uniq = Object.keys(ar).length, top1 = topKey(ar, 1)[0], share1 = arT ? ar[top1] / arT : 0;
    var pl = Object.keys(A.pl).map(function (k) { return A.pl[k]; }), plays = 0; pl.forEach(function (e) { plays += e.n || 0; });
    var rep = pl.length ? Math.min(100, Math.max(0, (plays / pl.length - 1) * 55)) : 0; if (!plays && share1) rep = Math.round(share1 * 100);
    var eks = clamp(Math.min(100, uniq * 5.5) * 0.6 + (1 - share1) * 100 * 0.4);
    var gT = sumOf(A.g), en = 50; if (gT) { var z = 0; Object.keys(A.g).forEach(function (g) { z += (ENERGI[g] == null ? 55 : ENERGI[g]) * A.g[g]; }); en = z / gT; }
    var hT = sumOf(A.h), night = 0; if (hT) { for (var h = 0; h < 24; h++) if (h >= 21 || h < 5) night += A.h[h] || 0; night = night / hT; }
    var topG = topKey(A.g, 3), gShare = gT && topG[0] ? A.g[topG[0]] / gT : 0;
    var hrs = A.h || {}, peakH = topKey(hrs, 1)[0];
    var ax = { eks: eks, rep: clamp(rep), en: clamp(en), night: clamp(Math.min(1, night * 1.7) * 100) };
    var sc = [
      ['Penjelajah', ax.eks * 1.0 - (ax.rep > 60 ? 15 : 0)],
      ['Setia & Mendalam', ax.rep * 0.9 + share1 * 60],
      ['Penghuni Malam', ax.night * 1.05],
      ['Pemburu Energi', (ax.en - 40) * 1.7],
      ['Pendengar Senja', (60 - ax.en) * 1.6],
      ['Penjaga Rasa Lokal', /^(Dangdut\/Koplo|Jawa\/Campursari|Religi)$/.test(topG[0] || '') ? 40 + gShare * 90 : 0]
    ];
    sc.sort(function (a, b) { return b[1] - a[1]; });
    var name = sc[0][1] >= 35 ? sc[0][0] : 'Serba Bisa';
    return { A: A, ax: ax, name: name, topG: topG, topA: topKey(ar, 3), uniq: uniq, share1: share1, peakH: peakH == null ? null : +peakH, tot: A.tot, sc: sc };
  }
  var PTXT = {
    'Penjelajah': ['Selalu cari yang baru', 'Kamu jarang puas dengan satu artis. Daftar putarmu lebar dan terus bertambah.'],
    'Setia & Mendalam': ['Sekali suka, diputar terus', 'Kamu mengulang lagu dan artis favorit sampai hafal tiap nada.'],
    'Penghuni Malam': ['Paling hidup saat gelap', 'Sebagian besar waktu dengarmu jatuh di malam hari sampai dini hari.'],
    'Pemburu Energi': ['Butuh tempo tinggi', 'Pilihanmu cenderung cepat dan bertenaga: untuk gerak, bukan diam.'],
    'Pendengar Senja': ['Tenang itu candu', 'Kamu memilih nada pelan dan hangat untuk menemani pikiran.'],
    'Penjaga Rasa Lokal': ['Akarmu terdengar jelas', 'Musik daerah dan religi mendominasi daftarmu.'],
    'Serba Bisa': ['Tidak terpaku satu gaya', 'Seleramu campur: tidak ada satu kebiasaan yang mendominasi.']
  };
  function bar(l, v, hint) { return '<div class="x99bar"><span>' + E(l) + '</span><div><i style="width:' + v + '%"></i></div><b>' + v + '</b>' + (hint ? '<small>' + E(hint) + '</small>' : '') + '</div>'; }
  function shiftHtml() {
    var m0 = agg('m0'), m1 = agg('m1'), w0 = agg('w0'), out = '';
    function tg(a) { return a && sumOf(a.g) > 120 ? topKey(a.g, 1)[0] : ''; }
    var a = tg(m0), b = tg(m1), c = tg(w0), all = tg(agg('all'));
    if (a && b && a !== b) out += '<li>Bulan ini genre teratasmu <b>' + E(a) + '</b>, bulan lalu <b>' + E(b) + '</b>.</li>';
    else if (a && b) out += '<li>Genre teratasmu stabil di <b>' + E(a) + '</b> dua bulan terakhir.</li>';
    if (c && all && c !== all) out += '<li>7 hari terakhir kamu bergeser ke <b>' + E(c) + '</b> (biasanya <b>' + E(all) + '</b>).</li>';
    if (m0 && m1) {
      var o = topKey(m1.ar, 8), nw = topKey(m0.ar, 5).filter(function (x) { return o.indexOf(x) < 0 && !/^(tidak diketahui|youtube|lagu saya)$/i.test(x); });
      if (nw.length) out += '<li>Artis baru di rotasi bulan ini: <b>' + nw.slice(0, 3).map(E).join(', ') + '</b>.</li>';
    }
    return out ? '<div class="sec"><h3>Perubahan selera</h3></div><ul class="x99ul">' + out + '</ul>' : '';
  }
  var pData = null;
  W.goPers99 = function () {
    leave(); rbP = 0; var d = pData = persData();
    if (!d) { page('Music Personality', '<div class="em">Datanya belum cukup. Dengarkan musik beberapa lagu dulu (minimal sekitar 3 menit), lalu buka lagi untuk melihat kepribadian musikmu.<br><small>Data dihitung di perangkatmu saja.</small></div>'); return; }
    var t = PTXT[d.name] || PTXT['Serba Bisa'];
    page('Music Personality',
      '<div class="x99hero"><small>KEPRIBADIAN MUSIKMU</small><h2>' + E(d.name) + '</h2><p>' + E(t[0]) + '</p></div><p class="x99p">' + E(t[1]) + '</p>' +
      '<div class="sec"><h3>Sifat dengarmu</h3></div>' +
      bar('Eksplorasi', d.ax.eks, d.uniq + ' artis') + bar('Kesetiaan ulang', d.ax.rep, 'putar ulang favorit') + bar('Energi', d.ax.en, d.topG[0] || '') + bar('Pendengar malam', d.ax.night, d.peakH != null ? 'puncak jam ' + pad(d.peakH) + '.00' : '') +
      '<div class="sec"><h3>Jadi andalanmu</h3></div><div class="x99grid"><div><small>Genre teratas</small><b>' + E(d.topG[0] || '-') + '</b></div><div><small>Artis teratas</small><b>' + E(d.topA[0] || '-') + '</b></div><div><small>Total waktu dengar</small><b>' + E(typeof fmtT === 'function' ? fmtT(d.tot) : Math.round(d.tot / 60) + ' mnt') + '</b></div></div>' +
      shiftHtml() +
      '<div class="x99act" style="margin-top:16px"><button class="btn" onclick="x99psh()">Bagikan kartu</button><button class="btn g" onclick="goPers99()">Segarkan</button></div><p id="x99pm" class="x99s"></p>');
  };
  W.x99psh = function () {
    var d = pData; if (!d) return;
    var cv = D.createElement('canvas'); cv.width = 1080; cv.height = 1350; var c = cv.getContext('2d');
    var cs = getComputedStyle(D.documentElement), acc = (cs.getPropertyValue('--p2') || '#ffb08a').trim(), F = 'Sora, system-ui, sans-serif';
    c.fillStyle = '#0b0d1f'; c.fillRect(0, 0, 1080, 1350);
    c.fillStyle = acc; c.font = '700 30px ' + F; c.fillText('KEPRIBADIAN MUSIKKU', 80, 130);
    c.fillStyle = '#fff'; c.font = '800 96px ' + F; wrap(c, d.name, 80, 260, 920, 108);
    c.fillStyle = 'rgba(255,255,255,.7)'; c.font = '500 38px ' + F; wrap(c, (PTXT[d.name] || PTXT['Serba Bisa'])[0], 80, 470, 920, 50);
    var items = [['Eksplorasi', d.ax.eks], ['Kesetiaan ulang', d.ax.rep], ['Energi', d.ax.en], ['Pendengar malam', d.ax.night]];
    items.forEach(function (it, i) { var y = 640 + i * 110; c.fillStyle = '#fff'; c.font = '600 32px ' + F; c.fillText(it[0], 80, y); c.fillStyle = 'rgba(255,255,255,.14)'; c.fillRect(80, y + 18, 920, 18); c.fillStyle = acc; c.fillRect(80, y + 18, 920 * it[1] / 100, 18); c.fillStyle = '#fff'; c.textAlign = 'right'; c.fillText(String(it[1]), 1000, y); c.textAlign = 'left'; });
    c.fillStyle = 'rgba(255,255,255,.7)'; c.font = '500 34px ' + F; c.fillText('Genre: ' + (d.topG[0] || '-') + '   Artis: ' + (d.topA[0] || '-'), 80, 1150);
    c.fillStyle = acc; c.font = '700 40px ' + F; c.fillText('Loopify', 80, 1260);
    cv.toBlob(function (bl) {
      if (!bl) return; var f = new File([bl], 'loopify-kepribadian.png', { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [f] })) navigator.share({ files: [f], title: 'Kepribadian musikku' }).catch(function () {});
      else { var a = D.createElement('a'); a.href = URL.createObjectURL(bl); a.download = f.name; D.body.appendChild(a); a.click(); a.remove(); }
    }, 'image/png');
  };
  function wrap(c, t, x, y, w, lh) { var words = String(t).split(' '), line = '', i; for (i = 0; i < words.length; i++) { var test = line ? line + ' ' + words[i] : words[i]; if (c.measureText(test).width > w && line) { c.fillText(line, x, y); line = words[i]; y += lh; } else line = test; } c.fillText(line, x, y); }

  /* =====================================================================
     3. MUSIC UNIVERSE
     ===================================================================== */
  var U = null;
  function uniData() {
    var A = agg('all'), nodes = [], links = [], idx = {};
    function add(id, k, label, w, meta) { if (idx[id]) { idx[id].w += w; return idx[id]; } var n = { id: id, k: k, label: String(label || '').slice(0, 40), w: Math.max(1, w), meta: meta || {}, x: 0, y: 0, vx: 0, vy: 0, fx: false }; idx[id] = n; nodes.push(n); return n; }
    function genreOf(artist, title) { try { return W.x93genre ? W.x93genre({ artist: artist || '', title: title || '' }) : ''; } catch (e) { return ''; } }
    var songs0 = [], arts = {};
    if (A && A.tot > 60) {
      Object.keys(A.pl).forEach(function (id) { var e = A.pl[id]; songs0.push({ id: id, title: e.t, artist: e.a, w: e.s }); });
      songs0.sort(function (a, b) { return b.w - a.w; }); songs0 = songs0.slice(0, 22);
      topKey(A.ar, 14).forEach(function (a) { if (!/^(tidak diketahui|youtube|lagu saya)$/i.test(a)) arts[a] = A.ar[a]; });
    }
    if (songs0.length < 4) {
      var seen = {};
      [].concat(favs.map(rs), hist.map(rs), songs.slice(-20)).forEach(function (t) { if (t && t.id != null && !seen[t.id] && songs0.length < 24) { seen[t.id] = 1; songs0.push({ id: t.id, title: t.title, artist: t.artist, w: 30 }); } });
    }
    songs0.forEach(function (s) { if (s.artist && !/^(tidak diketahui|youtube|lagu saya)$/i.test(s.artist) && arts[s.artist] == null) arts[s.artist] = s.w; });
    Object.keys(arts).slice(0, 16).forEach(function (a) {
      var sample = songs0.filter(function (s) { return s.artist === a; })[0], g = genreOf(a, sample && sample.title);
      var an = add('a:' + a, 'a', a, arts[a]);
      if (g) { var gn = add('g:' + g, 'g', g, arts[a]); links.push({ a: an, b: gn, len: 95 }); }
    });
    songs0.forEach(function (s) {
      var sn = add('s:' + s.id, 's', s.title, s.w, { id: s.id, title: s.title, artist: s.artist });
      var an = idx['a:' + s.artist]; if (an) links.push({ a: sn, b: an, len: 42 });
      else { var g = genreOf(s.artist, s.title); if (g) { var gn = add('g:' + g, 'g', g, s.w); links.push({ a: sn, b: gn, len: 70 }); } }
    });
    var mx = 1; nodes.forEach(function (n) { if (n.w > mx) mx = n.w; });
    nodes.forEach(function (n) { var f = Math.sqrt(n.w / mx); n.r = n.k === 'g' ? 16 + f * 12 : n.k === 'a' ? 8 + f * 9 : 4 + f * 3.5; });
    return { nodes: nodes, links: links };
  }
  W.goUni99 = function () {
    leave(); rbP = 0; var d = uniData();
    if (d.nodes.length < 3) { page('Music Universe', '<div class="em">Peta musikmu masih kosong. Putar beberapa lagu dulu, lalu artis, lagu, dan genre yang sering kamu dengar akan muncul di sini.</div>'); return; }
    page('Music Universe', '<div class="x99uw"><canvas id="x99uc" aria-label="Peta musik interaktif"></canvas><div class="x99uz"><button type="button" aria-label="Perbesar" onclick="x99uz(1.3)">+</button><button type="button" aria-label="Perkecil" onclick="x99uz(.77)">-</button><button type="button" aria-label="Pas ke layar" onclick="x99uz(0)">1:1</button></div></div>' +
      '<div id="x99ui" class="x99ui"><small>Ketuk lingkaran untuk detail. Seret untuk menggeser, cubit untuk zoom.</small></div>' +
      '<div class="x99lg"><span><i class="g"></i>Genre</span><span><i class="a"></i>Artis</span><span><i class="s"></i>Lagu</span></div>');
    uniStart(d);
  };
  function uniStart(d) {
    var cv = $e('x99uc'); if (!cv) return;
    var cs = getComputedStyle(D.documentElement), col = { acc: (cs.getPropertyValue('--p2') || '#ffb08a').trim(), tx: (cs.getPropertyValue('--tx') || '#fff').trim(), mu: (cs.getPropertyValue('--mu') || '#999').trim() };
    var dpr = Math.min(2, W.devicePixelRatio || 1), w = Math.max(240, cv.parentNode.clientWidth || 340), h = Math.round(Math.min(W.innerHeight * 0.58, 520));
    cv.style.width = w + 'px'; cv.style.height = h + 'px'; cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    var ctx = cv.getContext('2d'), N = d.nodes, L = d.links, i;
    if (!ctx) return;
    var gs = N.filter(function (n) { return n.k === 'g'; });
    N.forEach(function (n, k) { var a = k * 2.399963, rr = 30 + Math.sqrt(k + 1) * 28; n.x = Math.cos(a) * rr; n.y = Math.sin(a) * rr; });
    gs.forEach(function (g, k) { var a = k / Math.max(1, gs.length) * 6.2832; g.x = Math.cos(a) * 120; g.y = Math.sin(a) * 120; });
    var S = U = { cv: cv, ctx: ctx, N: N, L: L, w: w, h: h, dpr: dpr, tx: w / 2, ty: h / 2, k: 1, sel: null, heat: 1, raf: 0, col: col };
    function step() {
      var a, b, dx, dy, d2, f, dd;
      for (a = 0; a < N.length; a++) for (b = a + 1; b < N.length; b++) {
        var p = N[a], q = N[b]; dx = q.x - p.x; dy = q.y - p.y; d2 = dx * dx + dy * dy + 0.5; if (d2 > 90000) continue;
        f = 1100 * (p.r + q.r) / 24 / d2; dd = Math.sqrt(d2); dx = dx / dd * f; dy = dy / dd * f; if (!p.fx) { p.vx -= dx; p.vy -= dy; } if (!q.fx) { q.vx += dx; q.vy += dy; }
      }
      L.forEach(function (l) { var p = l.a, q = l.b, ex = q.x - p.x, ey = q.y - p.y, dl = Math.sqrt(ex * ex + ey * ey) + 0.01, ff = (dl - l.len) * 0.035; ex = ex / dl * ff; ey = ey / dl * ff; if (!p.fx) { p.vx += ex; p.vy += ey; } if (!q.fx) { q.vx -= ex; q.vy -= ey; } });
      N.forEach(function (n) { if (n.fx) { n.vx = n.vy = 0; return; } n.vx -= n.x * 0.004; n.vy -= n.y * 0.004; n.vx *= 0.82; n.vy *= 0.82; n.x += Math.max(-12, Math.min(12, n.vx)); n.y += Math.max(-12, Math.min(12, n.vy)); });
    }
    for (i = 0; i < 260; i++) step();
    fit(S);
    function frame() {
      S.raf = 0; if (U !== S || !$e('x99uc')) return;
      if (S.heat > 0) { step(); S.heat -= 0.02; }
      draw(S); if (S.heat > 0) S.raf = requestAnimationFrame(frame);
    }
    S.kick = function () { S.heat = Math.max(S.heat, 0.6); if (!S.raf) S.raf = requestAnimationFrame(frame); };
    S.paint = function () { if (!S.raf) S.raf = requestAnimationFrame(frame); };
    S.heat = 0.25; S.paint();
    /* interaksi */
    var ptrs = {}, mode = '', drag = null, pinch = 0, moved = 0, t0 = 0;
    function pos(e) { var r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
    function world(p) { return { x: (p.x - S.tx) / S.k, y: (p.y - S.ty) / S.k }; }
    function hit(p) { var q = world(p), best = null, bd = 1e9; N.forEach(function (n) { var dx = q.x - n.x, dy = q.y - n.y, dd = Math.sqrt(dx * dx + dy * dy), rr = Math.max(n.r + 6 / S.k, 12 / S.k); if (dd <= rr && dd < bd) { bd = dd; best = n; } }); return best; }
    cv.onpointerdown = function (e) {
      var p = pos(e); ptrs[e.pointerId] = p; try { cv.setPointerCapture(e.pointerId); } catch (x) {}
      var ids = Object.keys(ptrs);
      if (ids.length === 2) { mode = 'pinch'; var a = ptrs[ids[0]], b = ptrs[ids[1]]; pinch = Math.hypot(a.x - b.x, a.y - b.y); return; }
      moved = 0; t0 = Date.now(); var n = hit(p);
      if (n) { mode = 'node'; drag = n; n.fx = true; } else { mode = 'pan'; drag = { x: p.x, y: p.y, tx: S.tx, ty: S.ty }; }
      e.preventDefault();
    };
    cv.onpointermove = function (e) {
      if (!ptrs[e.pointerId]) return; var p = pos(e); ptrs[e.pointerId] = p;
      if (mode === 'pinch') { var ids = Object.keys(ptrs); if (ids.length >= 2) { var a = ptrs[ids[0]], b = ptrs[ids[1]], dd = Math.hypot(a.x - b.x, a.y - b.y); if (pinch > 0) zoomAt(S, (a.x + b.x) / 2, (a.y + b.y) / 2, dd / pinch); pinch = dd; } return; }
      moved += 1;
      if (mode === 'node' && drag) { if (moved > 3) { var q = world(p); drag.x = q.x; drag.y = q.y; S.kick(); } }
      else if (mode === 'pan' && drag) { S.tx = drag.tx + (p.x - drag.x); S.ty = drag.ty + (p.y - drag.y); S.paint(); }
    };
    function up(e) {
      var p = ptrs[e.pointerId] || pos(e); delete ptrs[e.pointerId];
      if (mode === 'pinch') { if (Object.keys(ptrs).length < 2) { mode = ''; pinch = 0; } return; }
      if (mode === 'node' && drag) { drag.fx = false; if (moved <= 4 && Date.now() - t0 < 450) pick(S, drag); S.kick(); }
      else if (mode === 'pan' && moved <= 4 && Date.now() - t0 < 450) { var n = hit(p); pick(S, n || null); }
      mode = ''; drag = null;
    }
    cv.onpointerup = up; cv.onpointercancel = function (e) { delete ptrs[e.pointerId]; if (drag && drag.fx) drag.fx = false; mode = ''; drag = null; };
    cv.onwheel = function (e) { var p = pos(e); zoomAt(S, p.x, p.y, e.deltaY < 0 ? 1.12 : 0.89); e.preventDefault(); };
  }
  function fit(S) {
    var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; S.N.forEach(function (n) { x0 = Math.min(x0, n.x - n.r); y0 = Math.min(y0, n.y - n.r); x1 = Math.max(x1, n.x + n.r); y1 = Math.max(y1, n.y + n.r); });
    var bw = Math.max(40, x1 - x0), bh = Math.max(40, y1 - y0); S.k = Math.max(0.3, Math.min(2, Math.min((S.w - 40) / bw, (S.h - 40) / bh)));
    S.tx = S.w / 2 - (x0 + x1) / 2 * S.k; S.ty = S.h / 2 - (y0 + y1) / 2 * S.k;
  }
  function zoomAt(S, px, py, f) { var nk = Math.max(0.25, Math.min(4, S.k * f)); f = nk / S.k; S.tx = px - (px - S.tx) * f; S.ty = py - (py - S.ty) * f; S.k = nk; S.paint(); }
  W.x99uz = function (f) { var S = U; if (!S) return; if (!f) { fit(S); S.paint(); } else zoomAt(S, S.w / 2, S.h / 2, f); };
  function draw(S) {
    var c = S.ctx, k = S.k; c.setTransform(S.dpr, 0, 0, S.dpr, 0, 0); c.clearRect(0, 0, S.w, S.h);
    c.save(); c.translate(S.tx, S.ty); c.scale(k, k);
    var sel = S.sel, near = {}; if (sel) { near[sel.id] = 1; S.L.forEach(function (l) { if (l.a === sel) near[l.b.id] = 1; if (l.b === sel) near[l.a.id] = 1; }); }
    c.lineWidth = 1 / k;
    S.L.forEach(function (l) { var on = sel && (l.a === sel || l.b === sel); c.strokeStyle = on ? S.col.acc : S.col.mu; c.globalAlpha = sel ? (on ? 0.95 : 0.12) : 0.35; c.beginPath(); c.moveTo(l.a.x, l.a.y); c.lineTo(l.b.x, l.b.y); c.stroke(); });
    S.N.forEach(function (n) {
      var dim = sel && !near[n.id]; c.globalAlpha = dim ? 0.25 : 1; c.beginPath(); c.arc(n.x, n.y, n.r, 0, 6.2832);
      if (n.k === 'g') { c.fillStyle = S.col.acc; c.fill(); }
      else if (n.k === 'a') { c.fillStyle = 'rgba(128,128,150,.18)'; c.fill(); c.lineWidth = 2 / k; c.strokeStyle = S.col.acc; c.stroke(); }
      else { c.fillStyle = S.col.mu; c.fill(); }
      if (n === sel) { c.beginPath(); c.arc(n.x, n.y, n.r + 4 / k, 0, 6.2832); c.lineWidth = 2 / k; c.strokeStyle = S.col.tx; c.stroke(); }
    });
    c.textAlign = 'center'; c.fillStyle = S.col.tx;
    S.N.forEach(function (n) {
      var show = n.k === 'g' || (n.k === 'a' && k > 0.7) || (n.k === 's' && (k > 1.6 || n === sel || (sel && near[n.id]))); if (!show) return;
      c.globalAlpha = sel && !near[n.id] ? 0.25 : 1; c.font = (n.k === 'g' ? '700 ' : '500 ') + ((n.k === 'g' ? 12 : 10.5) / k).toFixed(2) + 'px Sora, system-ui, sans-serif';
      var t = n.label.length > 22 ? n.label.slice(0, 21) + '…' : n.label; c.fillText(t, n.x, n.y + n.r + 13 / k);
    });
    c.restore();
  }
  var uSel = null;
  function pick(S, n) {
    S.sel = n; uSel = n; S.paint(); var box = $e('x99ui'); if (!box) return;
    if (!n) { box.innerHTML = '<small>Ketuk lingkaran untuk detail. Seret untuk menggeser, cubit untuk zoom.</small>'; return; }
    var kind = n.k === 'g' ? 'Genre' : n.k === 'a' ? 'Artis' : 'Lagu', mins = Math.max(1, Math.round(n.w / 60));
    var rel = []; S.L.forEach(function (l) { if (l.a === n) rel.push(l.b); else if (l.b === n) rel.push(l.a); });
    var relTxt = rel.slice(0, 4).map(function (r) { return E(r.label); }).join(', ');
    box.innerHTML = '<div class="x99sel"><small>' + kind + '</small><b>' + E(n.label) + '</b>' + (n.k === 's' ? '<span>' + E(n.meta.artist || '') + '</span>' : '') +
      '<span>' + (n.k === 's' && n.w === 30 ? '' : mins + ' menit didengar') + (relTxt ? ' · terhubung: ' + relTxt : '') + '</span>' +
      '<div class="x99act"><button class="btn" onclick="x99ua()">' + (n.k === 's' ? 'Putar lagu' : n.k === 'a' ? 'Putar lagu artis' : 'Putar genre') + '</button></div><p id="x99pm" class="x99s"></p></div>';
  }
  W.x99ua = function () {
    var n = uSel; if (!n) return; var pm = $e('x99pm');
    if (n.k === 's') playSong(n.meta, pm);
    else if (n.k === 'a') playQ(n.label + ' lagu populer', pm);
    else playQ(n.label.replace(/\//g, ' ') + ' lagu populer', pm);
  };

  /* =====================================================================
     4. MUSIC JOURNAL
     ===================================================================== */
  var MOODS = [['senang', 'Senang'], ['tenang', 'Tenang'], ['semangat', 'Semangat'], ['rindu', 'Rindu'], ['sedih', 'Sedih'], ['campur', 'Campur aduk']];
  var jr = ls.get('x99j', null) || [], jDraft = null;
  function moodName(k) { for (var i = 0; i < MOODS.length; i++) if (MOODS[i][0] === k) return MOODS[i][1]; return ''; }
  function dayLabel(k) { var t = dkey(), y = dkey(new Date(Date.now() - 864e5)); if (k === t) return 'Hari ini'; if (k === y) return 'Kemarin'; var d = new Date(k + 'T12:00:00'); return HARI[d.getDay()] + ', ' + d.getDate() + ' ' + BLN[d.getMonth()] + ' ' + d.getFullYear(); }
  function songChip(s, rm) {
    if (!s) return '';
    return '<div class="x99sc"><img src="' + E(coverOf(s)) + '" alt=""><div><b>' + E(s.title) + '</b><small>' + E(s.artist) + '</small></div>' + (rm ? '<button type="button" aria-label="Lepas lagu" onclick="x99jrm()">' + si('x', 18) + '</button>' : '') + '</div>';
  }
  W.goJrn99 = function () {
    leave(); rbP = 0;
    if (!jDraft) jDraft = { song: null, mood: '', note: '' };
    var days = {}; jr.forEach(function (e) { days[e.d] = 1; });
    var strip = ''; for (var i = 13; i >= 0; i--) { var dd = new Date(Date.now() - i * 864e5), k = dkey(dd); strip += '<span class="' + (days[k] ? 'on' : '') + '" title="' + k + '"><i></i><small>' + dd.getDate() + '</small></span>'; }
    var h = '<div class="x99strip" aria-label="14 hari terakhir">' + strip + '</div><p class="x99p">' + jr.length + ' catatan · ' + Object.keys(days).length + ' hari</p>' +
      '<div class="x99form"><div class="x99chips" role="group" aria-label="Suasana hati">' + MOODS.map(function (m) { return '<button type="button" class="' + (jDraft.mood === m[0] ? 'on' : '') + '" onclick="x99jm(\'' + m[0] + '\')">' + m[1] + '</button>'; }).join('') + '</div>' +
      '<textarea id="x99jn" maxlength="600" rows="4" placeholder="Apa yang kamu rasakan saat mendengar musik hari ini?" oninput="x99jt(this.value)">' + E(jDraft.note) + '</textarea>' +
      (jDraft.song ? songChip(jDraft.song, true) : '<div class="x99chips"><button type="button" onclick="x99jc()">Pakai lagu yang diputar</button><button type="button" onclick="x99jh()">Pakai lagu terakhir</button></div>') +
      '<div class="x99act"><button class="btn" onclick="x99js()">Simpan catatan</button></div></div>';
    if (jr.length) {
      var groups = {}, order = []; jr.forEach(function (e, ix) { if (!groups[e.d]) { groups[e.d] = []; order.push(e.d); } groups[e.d].push([e, ix]); });
      order.sort().reverse();
      h += order.map(function (d) {
        return '<div class="sec"><h3>' + E(dayLabel(d)) + '</h3></div>' + groups[d].map(function (p) {
          var e = p[0], ix = p[1], tm = new Date(e.t || Date.now());
          return '<div class="x99je"><div class="x99jh"><b>' + E(moodName(e.m) || 'Catatan') + '</b><small>' + pad(tm.getHours()) + '.' + pad(tm.getMinutes()) + '</small><button type="button" aria-label="Hapus catatan" onclick="x99jd(' + ix + ')">' + si('trash', 17) + '</button></div>' +
            (e.n ? '<p>' + E(e.n) + '</p>' : '') + (e.s ? '<div onclick="x99jp(' + ix + ')" role="button" tabindex="0">' + songChip(e.s, false) + '</div>' : '') + '</div>';
        }).join('');
      }).join('') + '<div class="x99act" style="margin-top:14px"><button class="btn g" onclick="x99jx()">Bagikan / salin jurnal</button></div>';
    } else h += '<div class="em">Belum ada catatan. Tulis yang pertama di atas.</div>';
    page('Music Journal', h + '<p id="x99pm" class="x99s"></p>');
  };
  function trackLite(t) { return t ? { id: t.id, title: String(t.title || '').slice(0, 120), artist: String(t.artist || '').slice(0, 80), img: /^https:\/\//.test(t.img || '') ? t.img : '' } : null; }
  W.x99jm = function (m) { jDraft = jDraft || { song: null, mood: '', note: '' }; var n = $e('x99jn'); if (n) jDraft.note = n.value; jDraft.mood = jDraft.mood === m ? '' : m; goJrn99(); };
  W.x99jt = function (v) { if (jDraft) jDraft.note = v; };
  W.x99jc = function () { if (!cur) { say('Belum ada lagu yang diputar'); var p = $e('x99pm'); if (p) p.textContent = 'Belum ada lagu yang sedang diputar.'; return; } var n = $e('x99jn'); if (n) jDraft.note = n.value; jDraft.song = trackLite(cur); goJrn99(); };
  W.x99jh = function () { var t = hist.map(rs).filter(Boolean)[0]; if (!t) { var p = $e('x99pm'); if (p) p.textContent = 'Belum ada riwayat putar.'; return; } var n = $e('x99jn'); if (n) jDraft.note = n.value; jDraft.song = trackLite(t); goJrn99(); };
  W.x99jrm = function () { var n = $e('x99jn'); if (n) jDraft.note = n.value; jDraft.song = null; goJrn99(); };
  W.x99js = function () {
    var n = $e('x99jn'); if (n) jDraft.note = n.value; var note = String(jDraft.note || '').trim();
    if (!note && !jDraft.song && !jDraft.mood) { var p = $e('x99pm'); if (p) p.textContent = 'Tulis sesuatu, pilih suasana, atau lampirkan lagu dulu.'; return; }
    jr.unshift({ d: dkey(), t: Date.now(), m: jDraft.mood || '', n: note.slice(0, 600), s: jDraft.song || null }); jr = jr.slice(0, 1000); save('x99j', jr);
    jDraft = null; goJrn99();
  };
  W.x99jd = async function (ix) {
    var ok = true; try { if (typeof uiConfirm === 'function') ok = await uiConfirm('Hapus catatan ini?', { title: 'Hapus catatan', ok: 'Hapus', danger: true }); } catch (e) {}
    if (!ok) return; jr.splice(ix, 1); save('x99j', jr); goJrn99();
  };
  W.x99jp = function (ix) { var e = jr[ix]; if (e && e.s) playSong(e.s, $e('x99pm')); };
  W.x99jx = function () {
    var txt = 'Jurnal Musik Loopify\n\n' + jr.slice().reverse().map(function (e) { var d = new Date(e.t || Date.now()); return d.getDate() + ' ' + BLN[d.getMonth()] + ' ' + d.getFullYear() + (e.m ? ' · ' + moodName(e.m) : '') + (e.n ? '\n' + e.n : '') + (e.s ? '\n♪ ' + e.s.title + ' - ' + e.s.artist : ''); }).join('\n\n');
    if (navigator.share) navigator.share({ title: 'Jurnal Musik Loopify', text: txt }).catch(function () {});
    else if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { var p = $e('x99pm'); if (p) p.textContent = 'Jurnal disalin ke papan klip.'; }, function () {});
  };

  /* =====================================================================
     5. MUSIC TIME MACHINE
     ===================================================================== */
  var TM = { dec: '90', reg: 'id', yr: '', res: null, busy: false, key: '' };
  var DEC = [['70', '70-an'], ['80', '80-an'], ['90', '90-an'], ['00', '2000-an'], ['10', '2010-an'], ['now', 'Sekarang']];
  function tmQueries() {
    var yr = +TM.yr, Y = new Date().getFullYear(), q = [], d = TM.dec;
    var idn = { '70': '70an', '80': '80an', '90': '90an', '00': '2000an', '10': '2010an' }[d], en = { '70': '70s', '80': '80s', '90': '90s', '00': '2000s', '10': '2010s' }[d];
    if (yr >= 1960 && yr <= Y) {
      if (TM.reg !== 'gl') q.push('lagu hits indonesia tahun ' + yr, 'lagu nostalgia tahun ' + yr);
      if (TM.reg !== 'id') q.push('top hits ' + yr, 'best songs of ' + yr);
    } else if (d === 'now') {
      if (TM.reg !== 'gl') q.push('lagu indonesia terbaru ' + Y, 'lagu hits viral ' + Y);
      if (TM.reg !== 'id') q.push('top hits ' + Y, 'new pop songs ' + Y);
    } else {
      if (TM.reg !== 'gl') q.push('lagu hits ' + idn + ' indonesia', 'lagu nostalgia ' + idn + ' terpopuler');
      if (TM.reg !== 'id') q.push(en + ' hits songs', 'best songs of the ' + en);
    }
    return q.slice(0, 3);
  }
  W.goTm99 = function () {
    leave(); rbP = 0;
    var yrOk = +TM.yr >= 1960 && +TM.yr <= new Date().getFullYear();
    page('Music Time Machine',
      '<p class="x99p">Pilih masa, lalu putar lagu-lagu yang dulu merajai telinga.</p>' +
      '<div class="x99dec" role="group" aria-label="Dekade">' + DEC.map(function (d) { return '<button type="button" class="' + (TM.dec === d[0] && !yrOk ? 'on' : '') + '" onclick="x99td(\'' + d[0] + '\')">' + d[1] + '</button>'; }).join('') + '</div>' +
      '<div class="x99chips" role="group" aria-label="Wilayah">' + [['id', 'Indonesia'], ['gl', 'Global'], ['mix', 'Campur']].map(function (r) { return '<button type="button" class="' + (TM.reg === r[0] ? 'on' : '') + '" onclick="x99tr(\'' + r[0] + '\')">' + r[1] + '</button>'; }).join('') + '</div>' +
      '<div class="x99yr"><label for="x99y">Atau tahun tertentu</label><input id="x99y" type="number" inputmode="numeric" min="1960" max="' + new Date().getFullYear() + '" placeholder="mis. 1997" value="' + E(TM.yr) + '" onchange="x99ty(this.value)"></div>' +
      '<div class="x99act"><button class="btn" onclick="x99tg()">Berangkat</button></div><div id="x99tl">' + tmList() + '</div>');
  };
  W.x99td = function (d) { TM.dec = d; TM.yr = ''; TM.res = null; goTm99(); };
  W.x99tr = function (r) { TM.reg = r; TM.res = null; goTm99(); };
  W.x99ty = function (v) { TM.yr = String(v || '').replace(/\D/g, '').slice(0, 4); TM.res = null; };
  function tmList() {
    if (TM.busy) return '<div class="em">Memutar mesin waktu…</div>';
    if (TM.res && TM.res.err) return '<div class="em">' + E(TM.res.err) + '</div>';
    if (!TM.res) return '';
    if (!TM.res.length) return '<div class="em">Tidak ada lagu yang ketemu untuk masa ini. Coba tahun atau wilayah lain.</div>';
    return '<div class="x99act" style="margin:14px 0 6px"><button class="btn" onclick="x99tp(0)">Putar semua</button><button class="btn g" onclick="x99tp(1)">Acak</button></div>' + rows('tm99', TM.res);
  }
  W.x99tg = async function () {
    var yin = $e('x99y'); if (yin) TM.yr = String(yin.value || '').replace(/\D/g, '').slice(0, 4);
    var yr = +TM.yr; if (TM.yr && !(yr >= 1960 && yr <= new Date().getFullYear())) { TM.res = { err: 'Tahun harus antara 1960 dan ' + new Date().getFullYear() + '.' }; var b0 = $e('x99tl'); if (b0) b0.innerHTML = tmList(); return; }
    var qs = tmQueries(), key = qs.join('|'), box = $e('x99tl'); TM.key = key; TM.busy = true; if (box) box.innerHTML = tmList();
    try {
      var part = await Promise.all(qs.map(function (q) { return ytSearch(q).catch(function (e) { return { e: e }; }); }));
      var errs = part.filter(function (x) { return x && x.e; }), seen = {}, out = [], mx = 0;
      part = part.map(function (x) { return Array.isArray(x) ? x : []; }); part.forEach(function (l) { mx = Math.max(mx, l.length); });
      for (var i = 0; i < mx; i++) part.forEach(function (l) { var t = l[i]; if (t && !seen[t.id]) { seen[t.id] = 1; out.push(t); } });
      if (TM.key !== key) return;
      TM.res = out.length ? out.slice(0, 30) : (errs.length === qs.length ? { err: (function () { try { return ytMsg(errs[0].e); } catch (e) { return 'Pencarian gagal. Coba lagi.'; } })() } : []);
    } catch (e) { TM.res = { err: 'Pencarian gagal. Coba lagi.' }; }
    TM.busy = false; box = $e('x99tl'); if (box) box.innerHTML = tmList();
  };
  W.x99tp = function (shuf) { var l = TM.res; if (!Array.isArray(l) || !l.length) return; l = l.slice(); if (shuf) for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = l[i]; l[i] = l[j]; l[j] = t; } playList(l, 0); };

  /* =====================================================================
     Pintu masuk: Profil dan Pengaturan
     ===================================================================== */
  function entry() { return '<div class="ft" onclick="goHub99()"><span class="x99ico">' + si('spark', 20) + '</span><div>Fitur Musik<br><small>Kenali lagu, Personality, Universe, Jurnal, Time Machine</small></div></div>'; }
  function inject() {
    try {
      var v = $e('v'); if (!v) return;
      var h1 = v.querySelector('h1');
      if (h1 && h1.textContent.trim() === 'Profil' && !v.querySelector('[data-x99]')) {
        var anchor = v.querySelector('[data-x93="p"]') || v.querySelector('[data-x36]') || v.querySelector('.pcard');
        if (anchor) { var d = D.createElement('div'); d.setAttribute('data-x99', '1'); d.innerHTML = entry(); anchor.after(d); }
      }
    } catch (e) { console.error('[loopify] x99', e); }
  }
  try { var it; new MutationObserver(function () { clearTimeout(it); it = setTimeout(inject, 160); }).observe($e('v'), { childList: true }); } catch (e) {}
  inject();
  if (typeof setR === 'function') {
    var _setR = setR;
    setR = function () {
      var r = _setR.apply(this, arguments);
      try {
        var sp = $e('sp'); if (sp && !sp.querySelector('[data-x99s]')) {
          var d = D.createElement('div'); d.setAttribute('data-x99s', '1'); d.innerHTML = '<div class="sec"><h3>Fitur Musik</h3></div>' + entry();
          var kids = sp.children, tgt = null, i; for (i = 0; i < kids.length; i++) if (kids[i].classList && kids[i].classList.contains('sec') && /Lainnya/.test(kids[i].textContent)) { tgt = kids[i]; break; }
          if (tgt) tgt.parentNode.insertBefore(d, tgt); else sp.appendChild(d);
        }
      } catch (e) {}
      return r;
    };
  }
  W.x99test = { toWav: toWav, persData: persData, uniData: uniData, tmQueries: tmQueries, TM: TM };
})();
}catch(e){console.error('[loopify] extra99.js',e)}

/* ==== web.js ==== */
try{
/* Loopify - pintasan keyboard untuk versi website (tidak aktif saat mengetik di kolom input) */
(function(){
  document.addEventListener('keydown',function(e){
    if(e.ctrlKey||e.metaKey||e.altKey)return;
    var t=e.target,tag=t&&t.tagName;
    if(tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT'||(t&&t.isContentEditable))return;
    var k=e.key;
    if(k===' '||k==='k'||k==='K'){e.preventDefault();toggle();}
    else if(k==='ArrowRight'){if(act&&isFinite(act.duration)){e.preventDefault();act.currentTime=Math.min(act.duration,act.currentTime+5);}}
    else if(k==='ArrowLeft'){if(act){e.preventDefault();act.currentTime=Math.max(0,act.currentTime-5);}}
    else if(k==='n'||k==='N'){nxt(1);}
    else if(k==='p'||k==='P'){nxt(-1);}
    else if(k==='/'){e.preventDefault();go('explore');setTimeout(function(){var i=document.querySelector('#v input');if(i)i.focus();},120);}
    else if(k==='Escape'){var o=document.querySelector('.ov.on');if(o)ovc();}
  });
})();
}catch(e){console.error('[loopify] web.js',e)}

/* ==== a11y.js ==== */
try{
/* Loopify v4.29 - aksesibilitas: nama untuk tombol ikon, akses keyboard untuk elemen yang bisa diketuk,
   label kolom isi, alt gambar, dan pengumuman toast. Satu pengamat DOM ringan, hanya memproses node baru.
   Dimuat paling akhir (pasangan a11y.css). */
(function(){
  'use strict';
  var GL={'⚙':'Pengaturan','⋮':'Menu lainnya','✕':'Tutup','×':'Tutup','✖':'Tutup','‹':'Kembali','›':'Lanjut',
    '▶':'Putar','⏸':'Jeda','⏯':'Putar atau jeda','⏮':'Lagu sebelumnya','⏭':'Lagu berikutnya','⏪':'Mundur','⏩':'Maju',
    '⤴':'Bagikan','⤓':'Simpan','⤒':'Putar berikutnya','☑':'Pilih beberapa lagu','🎧':'Mode audio','🎚':'Equalizer',
    '🎤':'Cari dengan suara','✎':'Ubah','▲':'Naikkan','▼':'Turunkan','▢':'Kembali ke video','≡':'Seret untuk mengurutkan',
    '♡':'Favorit','♥':'Favorit','+':'Tambah','＋':'Tambah','⇩':'Impor'};
  /* tombol berisi SVG saja: nama diambil dari fungsi yang dipanggil */
  var OC=[[/toggle\(\)/,'Putar atau jeda'],[/nxt\(-1\)|prv\(/,'Lagu sebelumnya'],[/nxt\((1)?\)/,'Lagu berikutnya'],
    [/addPl\(/,'Playlist baru'],[/(^|[^a-zA-Z])(csp|clp|krX|drClose|ksClose|ovc|vBack)\(/,'Kembali'],
    [/qAdd\(/,'Tambah ke antrean'],[/qRm\(|plRm\(|delS\(|delV\(/,'Hapus'],[/tgTheme\(/,'Ganti tema'],[/goSet\(/,'Pengaturan']];
  var SKIP={BUTTON:1,A:1,INPUT:1,SELECT:1,TEXTAREA:1,LABEL:1,SUMMARY:1,OPTION:1};
  var CLK='[onclick],.rw,.cd,.pcard,.ft,.chip,.x18c';
  var INNER='button,a,[onclick],input,select,textarea,[role="button"]';

  function nameBtn(b){
    if(b.hasAttribute('aria-label')||b.hasAttribute('aria-labelledby')||b.title)return;
    var t=(b.textContent||'').replace(/[\uFE0F\s]/g,'');
    if(t){if(GL[t])b.setAttribute('aria-label',GL[t]);return}
    var oc=b.getAttribute('onclick')||'';
    for(var i=0;i<OC.length;i++)if(OC[i][0].test(oc)){b.setAttribute('aria-label',OC[i][1]);return}
  }
  function keyable(el){
    if(el.hasAttribute('data-a11y')||SKIP[el.tagName]||el.hasAttribute('role'))return;
    if(el.id==='app'||el.classList.contains('ov')||el.getAttribute('aria-hidden')==='true')return;
    el.setAttribute('data-a11y','1');
    if(!el.hasAttribute('tabindex'))el.setAttribute('tabindex','0');
    if(!el.querySelector(INNER))el.setAttribute('role','button');
  }
  function field(f){
    if(f.type==='hidden'||f.type==='file'||f.hasAttribute('aria-label')||f.hasAttribute('aria-labelledby'))return;
    if(f.id&&document.querySelector('label[for="'+f.id+'"]'))return;
    var n=f.getAttribute('placeholder')||f.title;if(n)f.setAttribute('aria-label',n);
  }
  function scan(r){
    if(!r||r.nodeType!==1||!r.isConnected)return;
    var l,i;
    if(r.tagName==='BUTTON')nameBtn(r);
    l=r.querySelectorAll('button');for(i=0;i<l.length;i++)nameBtn(l[i]);
    if(r.matches(CLK))keyable(r);
    l=r.querySelectorAll(CLK);for(i=0;i<l.length;i++)keyable(l[i]);
    if(r.matches('input,select,textarea'))field(r);
    l=r.querySelectorAll('input,select,textarea');for(i=0;i<l.length;i++)field(l[i]);
    l=r.querySelectorAll('img:not([alt])');for(i=0;i<l.length;i++)l[i].setAttribute('alt','');
  }

  /* Enter / Spasi pada elemen yang difokuskan = ketuk (ditangkap lebih dulu supaya Spasi tidak memicu pintasan putar/jeda) */
  document.addEventListener('keydown',function(e){
    var t=e.target;
    if(!t||t.nodeType!==1||!t.hasAttribute('data-a11y'))return;
    if(e.key==='Enter'||e.key===' '||e.key==='Spacebar'){e.preventDefault();e.stopPropagation();t.click()}
  },true);

  var q=[],tm=0;
  function flush(){tm=0;var a=q;q=[];for(var i=0;i<a.length;i++){try{scan(a[i])}catch(x){}}}
  function init(){
    var app=document.getElementById('app')||document.body;
    var toast=document.getElementById('toast');
    if(toast){toast.setAttribute('role','status');toast.setAttribute('aria-live','polite');toast.setAttribute('aria-atomic','true')}
    try{scan(app)}catch(x){}
    if(!window.MutationObserver)return;
    new MutationObserver(function(ms){
      for(var i=0;i<ms.length;i++){var n=ms[i].addedNodes;for(var j=0;j<n.length;j++)if(n[j].nodeType===1)q.push(n[j])}
      if(q.length&&!tm)tm=setTimeout(flush,100);
    }).observe(app,{childList:true,subtree:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
}catch(e){console.error('[loopify] a11y.js',e)}
;/* ==== unslop.js ==== */
/* Buang emoji hiasan dari UI. Judul lagu, lirik, dan isian pengguna dibiarkan. */
(()=>{
const RE=/(?:[\u{1F000}-\u{1FAFF}]|\p{Emoji_Presentation}|\p{Extended_Pictographic}\uFE0F)(?:[\u{1F3FB}-\u{1F3FF}\uFE0F\u20E3]|\u200D\p{Extended_Pictographic})*[ \t]*/gu;
const SKIP='script,style,textarea,input,[contenteditable],.rw,.cd,.lyr,.lrc';
function clean(n){
  const p=n.parentElement; if(!p||p.closest(SKIP))return;
  const s=n.nodeValue, t=s.replace(RE,'');
  if(t===s)return;
  const b=p.closest('button,a,[onclick]');
  if(b&&!b.textContent.replace(RE,'').trim()&&!b.querySelector('svg,img'))return; /* tombol yang isinya cuma emoji tetap, agar tidak kosong */
  n.nodeValue=t;
  if(!t&&p!==b)p.classList.add("u-kosong");
}
function walk(r){
  if(r.nodeType===3)return clean(r);
  const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode()))clean(n);
}
walk(document.body);
new MutationObserver(m=>m.forEach(x=>x.type==='characterData'?clean(x.target):x.addedNodes.forEach(walk))).observe(document.body,{subtree:true,childList:true,characterData:true});
})();
