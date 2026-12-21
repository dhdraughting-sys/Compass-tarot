const CACHE='compass-tarot-v4';
const FILES=['./','index.html','manifest.json','pagan.js','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png','icons/apple-touch-icon.png',
  'cards/c01.webp','cards/c02.webp','cards/c03.webp','cards/c04.webp','cards/c05.webp','cards/c06.webp','cards/c07.webp','cards/c08.webp','cards/c09.webp','cards/c10.webp','cards/c11.webp','cards/c12.webp','cards/c13.webp','cards/c14.webp','cards/m00.webp','cards/m01.webp','cards/m02.webp','cards/m03.webp','cards/m04.webp','cards/m05.webp','cards/m06.webp','cards/m07.webp','cards/m08.webp','cards/m09.webp','cards/m10.webp','cards/m11.webp','cards/m12.webp','cards/m13.webp','cards/m14.webp','cards/m15.webp','cards/m16.webp','cards/m17.webp','cards/m18.webp','cards/m19.webp','cards/m20.webp','cards/m21.webp','cards/p01.webp','cards/p02.webp','cards/p03.webp','cards/p04.webp','cards/p05.webp','cards/p06.webp','cards/p07.webp','cards/p08.webp','cards/p09.webp','cards/p10.webp','cards/p11.webp','cards/p12.webp','cards/p13.webp','cards/p14.webp','cards/s01.webp','cards/s02.webp','cards/s03.webp','cards/s04.webp','cards/s05.webp','cards/s06.webp','cards/s07.webp','cards/s08.webp','cards/s09.webp','cards/s10.webp','cards/s11.webp','cards/s12.webp','cards/s13.webp','cards/s14.webp','cards/w01.webp','cards/w02.webp','cards/w03.webp','cards/w04.webp','cards/w05.webp','cards/w06.webp','cards/w07.webp','cards/w08.webp','cards/w09.webp','cards/w10.webp','cards/w11.webp','cards/w12.webp','cards/w13.webp','cards/w14.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url);
  if(url.origin===location.origin){
    // app files: use the network when online so updates arrive, fall back to cache offline
    e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));
  }else if(/fonts\.(googleapis|gstatic)\.com/.test(url.host)){
    // fonts: cache once, then reuse offline
    e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return res})));
  }
});
