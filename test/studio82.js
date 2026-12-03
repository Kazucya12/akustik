const fs=require('fs');
const assert=require('assert');
const {JSDOM}=require('jsdom');
const html='<!doctype html><html><head></head><body><input id="fbk" type="file"></body></html>';
const dom=new JSDOM(html,{runScripts:'outside-only',url:'https://loopify.test'});
dom.window.eval(fs.readFileSync('extra82.js','utf8'));
const d=dom.window.document;
function run(){
assert(d.getElementById('lf82-launch'),'Studio launcher exists');
assert(d.getElementById('lf82'),'Studio panel exists');
d.getElementById('lf82-launch').click();
assert(d.getElementById('lf82').classList.contains('on'),'Studio opens');
assert(d.getElementById('lf82').textContent.includes('Personalisasi'),'Personalization section exists');
const theme=d.querySelector('select[aria-label="theme"]');
theme.value='midnight';theme.dispatchEvent(new dom.window.Event('change'));
assert.equal(d.documentElement.getAttribute('data-lf-theme'),'midnight');
assert(d.defaultView.localStorage.getItem('loopify_studio_prefs_v1').includes('midnight'));
d.querySelector('.lf82-close').click();
assert(!d.getElementById('lf82').classList.contains('on'),'Studio closes');
console.log('Loopify Studio 82: OK');
}
// extra82.js membangun UI saat DOMContentLoaded, jadi tunggu dulu sebelum memeriksa.
if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',run);else run();
