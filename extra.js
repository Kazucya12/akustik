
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
      const take=(arr,max)=>{const o=[];(arr||[]).forEach(x=>{if(o.length>=max||!x||!(x.yt||x.url||x.jid)||x.id==t.id||BAD.test(x.title)||sameTitle(x))return;const n=norm(x.title);if(seen.has(n))return;seen.add(n);o.push(x)});return o};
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
