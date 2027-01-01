/* Garde une copie chiffrée sur l'appareil, pour ouvrir la page sans réseau. */
const C='suivi-e2654472',L=["./", "page.bin", "i/59.bin", "i/46.bin", "i/10.bin", "i/13.bin", "i/00.bin", "i/34.bin", "i/31.bin", "i/01.bin", "i/41.bin", "i/03.bin", "i/02.bin", "i/45.bin", "i/33.bin", "i/27.bin", "i/19.bin", "i/61.bin", "i/40.bin", "i/48.bin", "i/56.bin", "i/16.bin", "i/39.bin", "i/14.bin", "i/52.bin", "i/07.bin", "i/25.bin", "i/42.bin", "i/21.bin", "i/50.bin", "i/55.bin", "i/51.bin", "i/38.bin", "i/08.bin"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(L.map(u=>c.add(new Request(u,{cache:'no-cache'})).catch(()=>{})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('suivi-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
const k=r.url.split(/[?#]/)[0];
e.respondWith(fetch(r).then(a=>{if(a.ok){const b=a.clone();e.waitUntil(caches.open(C).then(c=>c.put(k,b)))}return a}).catch(()=>caches.match(k).then(a=>a||Response.error())))});
