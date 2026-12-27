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
