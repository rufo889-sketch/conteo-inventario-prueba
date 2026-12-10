const C='conteo-b638eb1d-r';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.json'].map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// Si la red tarda más de 3 s (4G débil) se abre la copia guardada en el teléfono
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
e.respondWith((async()=>{const c=await caches.match(e.request,{ignoreSearch:true}),f=fetch(e.request);if(!c)return f;
return Promise.race([f.catch(()=>c),new Promise(r=>setTimeout(()=>r(c),3000))])})())});
