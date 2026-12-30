const C='palabra-v1',F=['./','index.html','words.json','manifest.json','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
// Network first so edits to words.json show up; cache when offline.
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).then(r=>{
 if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request))));
