/* Offline Montessori. Templat: buat_fail.mjs isi __VERSI__ dan tulis ke terbit/sw.js (versi bertukar sendiri setiap binaan). */
const CACHE='laman-main-b001bfe0a550',FONTS='laman-main-fon';
const FILES=['index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
const CSS='https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;700;800&display=swap';
// Fon: cuba simpan sekali, tapi jangan gagalkan pemasangan kalau tak dapat
async function fon(){try{const c=await caches.open(FONTS),r=await fetch(CSS);if(!r.ok)return;const t=await r.clone().text();
  await c.addAll([...new Set([...t.matchAll(/url\((https:[^)]+)\)/g)].map(m=>m[1]))]);await c.put(CSS,r)}catch(e){}}
self.addEventListener('install',e=>e.waitUntil(Promise.all([
  caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))),fon()]).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys()
  .then(ks=>Promise.all(ks.filter(k=>k.startsWith('laman-main-')&&k!==CACHE&&k!==FONTS).map(k=>caches.delete(k))))
  .then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
  const font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(u.origin!==location.origin&&!font)return;
  if(u.pathname.includes('/beli/'))return; // halaman jualan sentiasa dari internet
  e.respondWith((async()=>{
    const c=await caches.open(font?FONTS:CACHE);
    const hit=await c.match(r.mode==='navigate'?'index.html':r,{ignoreVary:true,ignoreSearch:!font});
    return hit||fetch(r)})());
});
