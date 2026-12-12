// App version: v1.02
const CACHE='lexi-notes-standalone-shell-v39';
const SHELL=['./','./index.html','./retired.js?v=1'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL.map(p=>new Request(new URL(p,self.location.href),{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('lexi-notes-standalone-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url),scope=new URL('./',self.location.href);
 if(r.method!=='GET'||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return;
 e.respondWith((async()=>{const c=await caches.open(CACHE);if(r.mode==='navigate')return (await c.match('./index.html'))||fetch(r);const cached=await c.match(r,{ignoreSearch:true});return cached||fetch(r)})());
});
