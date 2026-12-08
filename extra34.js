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
