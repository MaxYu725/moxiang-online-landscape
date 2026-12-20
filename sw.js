/* © 2026《墨染江湖 Online》開發者。本遊戲程式、美術、文字及音樂版權所有，未經授權不得複製、轉載、修改、再發布或作商業用途。項目擁有人及獲其授權的協作者可以修改及發布本遊戲。 Build fingerprint: MXF-FX3-180-20261220-POLISH */
const VERSION='2026.12.17-fx3-180';const CACHE="moxiang-"+VERSION;const ASSETS="moxiang-assets-a2";
const CORE=["./","./index.html","./manifest.webmanifest","./css/ui.css?v="+VERSION,"./assets/title-poster-moran.webp?v="+VERSION]; // fx3-25 只預載入門必需，影片/表情圖用先下載，唔好同主程式爭頻寬
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).catch(()=>{}))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==ASSETS&&k.indexOf("moxiang-title-media")!==0).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("message",e=>{if(e.data&&e.data.type==="SKIP_WAITING")self.skipWaiting()});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
const isIndex=e.request.mode==="navigate"||u.pathname.endsWith("/")||u.pathname.endsWith("index.html")||u.pathname.endsWith("sw.js")||u.pathname.endsWith("manifest.webmanifest");
if(isIndex){e.respondWith(fetch(e.request,{cache:"no-store"}).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put("./index.html",c)).catch(()=>{});return r}).catch(()=>caches.match("./index.html")))}
else if(u.pathname.endsWith(".mp4")||e.request.headers.get("range")){return} // fx3-29 影片/分段下載唔攔截，舊手機播片正常
else if(/\.(js|css|json)$/.test(u.pathname)){e.respondWith(fetch(e.request,{cache:"no-store"}).then(r=>{if(r&&r.status===200){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c)).catch(()=>{})}return r}).catch(()=>caches.match(e.request)))} // fx3-37 程式檔網絡優先，發布途中唔毒化快取
else{e.respondWith(caches.open(ASSETS).then(ac=>ac.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{if(r&&r.status===200){const c=r.clone();ac.put(e.request,c).catch(()=>{})}return r}))))}});
