const C="aula6e-v4",ARCH=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png","pdf.min.mjs","pdf.worker.min.mjs"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(ARCH.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true})).then(x=>x||fetch(e.request)))});
