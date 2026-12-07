const C='sleepmax-v6',A=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 e.respondWith(caches.match(e.request).then(r=>{
  const f=fetch(e.request).then(n=>{if(n&&(n.ok||n.type==='opaque'))caches.open(C).then(c=>c.put(e.request,n.clone()));return n}).catch(()=>r);
  return r||f;
 }));
});
