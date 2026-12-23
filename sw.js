const CACHE="orbit-drift-v4";
const SPRITES=["p0","p1","p2","p3","p4","e0","e1","e2","e3","b0","b1","b2","b3","b4","b5","b6"].map(n=>"./sprites/"+n+".png");
const FILES=["./","./index.html","./manifest.json","./icon-180.png","./icon-192.png","./icon-512.png"].concat(SPRITES);
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// Network first: always get the newest files from GitHub when online; use the saved copy only when offline.
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(fetch(e.request).then(res=>{
    if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}
    return res;
  }).catch(()=>caches.match(e.request).then(r=>r||caches.match("./index.html"))));
});
