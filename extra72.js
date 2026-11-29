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
