const VERSION='2026.12.16-fx3-3';const CACHE="moxiang-"+VERSION;
const CORE=["./","./index.html","./manifest.webmanifest","./css/ui.css?v="+VERSION,
"./assets/title-poster.jpg?v="+VERSION,"./assets/title-intro.mp4?v="+VERSION,
"./assets/title-idle.mp4?v="+VERSION,"./assets/title-base.webp?v="+VERSION,
"./assets/expr/qingyi.webp?v="+VERSION,"./assets/expr/atie.webp?v="+VERSION,
"./assets/expr/changqiang.webp?v="+VERSION,"./assets/expr/tiequan.webp?v="+VERSION,
"./assets/expr/xiaoyan.webp?v="+VERSION,"./assets/expr/wuying.webp?v="+VERSION,
"./assets/expr/suwen.webp?v="+VERSION,"./assets/expr/xuanseng.webp?v="+VERSION,
"./assets/expr/huashi.webp?v="+VERSION,"./assets/expr/butou.webp?v="+VERSION,
"./assets/expr/taishanjianke.webp?v="+VERSION];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).catch(()=>{}))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("message",e=>{if(e.data&&e.data.type==="SKIP_WAITING")self.skipWaiting()});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
const isIndex=e.request.mode==="navigate"||u.pathname.endsWith("/")||u.pathname.endsWith("index.html")||u.pathname.endsWith("sw.js")||u.pathname.endsWith("manifest.webmanifest");
if(isIndex){e.respondWith(fetch(e.request,{cache:"no-store"}).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put("./index.html",c)).catch(()=>{});return r}).catch(()=>caches.match("./index.html")))}
else if(u.pathname.endsWith(".mp4")){e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request)))}
else{e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{if(r&&r.status===200){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c)).catch(()=>{})}return r})))}});
