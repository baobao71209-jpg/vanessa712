const CACHE='liorah-christmas-6c',base=self.registration.scope;
const address=p=>new URL(p,base).href;
const items=['./','aurora.webp','chimes.m4a','piano.m4a'].map(address);
self.addEventListener('install',e=>e.waitUntil((async()=>{
 let cache=await caches.open(CACHE);
 await cache.addAll(items.map((url,j)=>j?url:new Request(url,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 let url=e.request.url;
 if(url===address('index.html'))url=base;
 if(!items.includes(url))return;
 e.respondWith((async()=>{
  let c=await caches.open(CACHE);
  return (await c.match(url))||fetch(e.request);
 })());
});
