const C="ayantha-v1";
const SHELL=["./","manifest.json","icon-192.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)));});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith("ayantha-")).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// Network eka mulinma, net nathi nam cache eka. Firebase data cache karanne na.
self.addEventListener("fetch",e=>{
 const r=e.request,u=new URL(r.url);
 const ok=u.origin===location.origin&&!u.pathname.startsWith("/__/")||["www.gstatic.com","fonts.googleapis.com","fonts.gstatic.com"].includes(u.hostname);
 if(r.method!=="GET"||!ok)return;
 e.respondWith(fetch(r).then(res=>{if(res.ok){const copy=res.clone();caches.open(C).then(c=>c.put(r,copy));}return res;})
  .catch(async()=>await caches.match(r)||(r.mode==="navigate"&&await caches.match("./"))||Response.error()));
});
