// Cache app assets only. No document, project, arbitrary URL, or cross-origin caching.
const CACHE = 'plantrace-secure-2.4-20261228';
const LEGACY = 'plantrace-v2-20261217-1';
const ASSETS = ['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
const scope = self.registration.scope;
const urls = new Set(ASSETS.map(a=>new URL(a,scope).href));
const home = new URL('./index.html',scope).href;
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(a=>new Request(new URL(a,scope),{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k===LEGACY || (k.startsWith('plantrace-secure-')&&k!==CACHE)).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=new URL(e.request.url);
 if(e.request.mode==='navigate' && (u.href===scope||u.href===home)){
   // Version-consistent offline shell: new worker replaces it only on successful install.
   e.respondWith(caches.open(CACHE).then(c=>c.match(home)).then(r=>r||fetch(e.request)));return;
 }
 if(urls.has(u.href)) e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));
});
