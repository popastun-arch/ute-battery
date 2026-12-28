// Keeps the app working with no reception: fresh copy when online, saved copy when not.
const C='ute-1';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.webmanifest','icon.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||e.request.url.includes('?check='))return;e.respondWith((async()=>{const c=await caches.open(C);try{const r=await fetch(e.request,{signal:AbortSignal.timeout(5000)});if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r}catch(x){return await c.match(e.request,{ignoreSearch:true})||Response.error()}})())});
