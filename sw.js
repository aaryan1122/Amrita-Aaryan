self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open('v1').then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request)))});
self.addEventListener('install',e=>e.waitUntil(caches.open('v1').then(c=>c.addAll(['./','icon.png','manifest.json']))));
