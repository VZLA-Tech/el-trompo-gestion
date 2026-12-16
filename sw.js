const CACHE='el-trompo-v6-pages-2', assets=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(assets)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('el-trompo-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const req=e.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==location.origin)return;
 const scope=new URL(self.registration.scope).pathname; if(!url.pathname.startsWith(scope))return; const path='./'+(url.pathname.slice(scope.length)||'index.html');
 if(!assets.includes(path))return;
 e.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  try{
   const res=await fetch(req,{cache:'no-cache'});
   if(res.ok&&!res.redirected)await cache.put(path,res.clone()).catch(()=>{});
   if(res.status<500)return res;
  }catch{}
  return await cache.match(path)||Response.error();
 })());
});
