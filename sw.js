// Only store this application's public assets. Never cache OAuth, database or other projects' responses.
const base = self.registration.scope;
const prefix = '90days:'+base+':';
const cacheName = prefix+'fc1d9de3e8ac7d';
const shell = ["","model.js","icons.js","lessons.js","blender.js","engineering.js","courses.js","faith.js","mark.svg","hills.svg","empty.svg","icon-192.png","icon-512.png","dm-sans.woff2","index.html","app.js","styles.css","manifest.webmanifest","google.js"].map(name=>new URL(name,base).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const cache=await caches.open(cacheName);
  await cache.addAll(shell);
  await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const name of await caches.keys()) if(name.startsWith(prefix) && name!==cacheName) await caches.delete(name);
  await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url);
  url.search='';
  url.hash='';
  if(!shell.includes(url.href))return;
  e.respondWith((async()=>{
    try {
      const response=await fetch(e.request);
      if(response.ok) return response;
    } catch {}
    return (await (await caches.open(cacheName)).match(url.href)) || Response.error();
  })());
});