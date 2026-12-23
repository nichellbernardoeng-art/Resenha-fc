// Guarda o aplicativo no aparelho: abre rapido e funciona com sinal ruim.
const C='resenha-5',F=['./','index.html','config.js','manifest.webmanifest','vendor/firebase-app-compat.js','vendor/firebase-auth-compat.js','vendor/firebase-firestore-compat.js','fontes/passion-one-latin-400-normal.woff2','fontes/passion-one-latin-700-normal.woff2','fontes/figtree-latin-400-normal.woff2','fontes/figtree-latin-600-normal.woff2','fontes/figtree-latin-800-normal.woff2','icones/192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('resenha-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('index.html'):Response.error()))))});
