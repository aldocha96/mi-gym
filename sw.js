// Mi Gym: guarda la app en el teléfono para abrirla sin internet
const V='gym-app-1',FILES=['./','./index.html','./icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(FILES.map(f=>c.add(f).catch(()=>{})))));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/gastos/'))return;
 e.respondWith((async()=>{const c=await caches.open(V);
  try{const n=await Promise.race([fetch(r.url,{cache:'no-cache'}),new Promise((_,no)=>setTimeout(no,2500))]);if(n.ok)c.put(r,n.clone());return n}
  catch(x){return(await c.match(r,{ignoreSearch:true}))||(r.mode==='navigate'?await c.match('./index.html'):null)||Response.error()}})())});
