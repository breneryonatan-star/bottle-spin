const CACHE='bottle-spin-v17';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon.svg'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)));await self.clients.claim();})()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const isPage=event.request.mode==='navigate'||new URL(event.request.url).pathname.endsWith('/index.html')||new URL(event.request.url).pathname.endsWith('/bottle-spin/');
 event.respondWith((async()=>{
  if(isPage){
   try{const response=await fetch(event.request,{cache:'no-store'});const copy=response.clone();caches.open(CACHE).then(cache=>cache.put('./index.html',copy));return response;}
   catch{return (await caches.match('./index.html'))||Response.error();}
  }
  const cached=await caches.match(event.request);
  if(cached)return cached;
  try{const response=await fetch(event.request);if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));}return response;}
  catch{return (await caches.match('./index.html'))||Response.error();}
 })());
});