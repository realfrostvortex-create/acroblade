const V='acroblade-v109-s39';
const CORE=['./','index.html','three.min.js','manifest.json','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r0=e.request;if(r0.method!=='GET'||r0.url.includes('monetize.json'))return;
  const u=new URL(r0.url),page=r0.mode==='navigate'||/\/(index\.html)?$/.test(u.pathname)||u.pathname.endsWith('version.json');
  if(page){e.respondWith(Promise.race([fetch(r0).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(k=>k.put(r0,c));}return r;}),new Promise((_,j)=>setTimeout(j,3500))]).catch(()=>caches.match(r0).then(h=>h||caches.match('index.html'))));return;}
  e.respondWith(caches.match(r0).then(h=>h||fetch(r0).then(r=>{if(r.ok&&(r.type==='basic'||r.type==='cors')){const c=r.clone();caches.open(V).then(k=>k.put(r0,c));}return r;}).catch(()=>caches.match('index.html'))));});
