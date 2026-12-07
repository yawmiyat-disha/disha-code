/* ديشا كود — شغل من غير نت */
const P="disha-code-", C=P+"v1";
const PRE=["./","./index.html","./manifest.json","./app.js","./ui.js",
 "./data0.js","./data1.js","./data2.js","./media.js",
 "./icon-192.png","./icon-512.png","./apple-touch-icon.png"];
self.addEventListener("install",e=>{
 self.skipWaiting();
 e.waitUntil(caches.open(C).then(c=>Promise.all(PRE.map(u=>fetch(u,{cache:"no-store"}).then(r=>{if(r&&r.ok)return c.put(u,r)}).catch(()=>{})))));
});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.indexOf(P)===0&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
 const req=e.request;
 if(req.method!=="GET")return;
 if(new URL(req.url).origin!==self.location.origin)return;
 const isDoc=req.mode==="navigate"||(req.headers.get("accept")||"").indexOf("text/html")>=0;
 if(isDoc){
   e.respondWith(fetch(req,{cache:"no-store"}).then(res=>{if(res&&res.ok){const cl=res.clone();caches.open(C).then(c=>c.put("./index.html",cl)).catch(()=>{})}return res}).catch(()=>caches.open(C).then(c=>c.match("./index.html")).then(r=>r||caches.open(C).then(c2=>c2.match("./")))));
   return;
 }
 const isCode=/\.js($|\?)/.test(req.url);
 if(isCode){
   e.respondWith(fetch(req,{cache:"no-store"}).then(res=>{if(res&&res.ok&&res.status===200){const cl=res.clone();caches.open(C).then(c=>c.put(req,cl)).catch(()=>{})}return res}).catch(()=>caches.open(C).then(c=>c.match(req))));
   return;
 }
 e.respondWith(caches.open(C).then(c=>c.match(req).then(r=>r||fetch(req).then(res=>{if(res&&res.ok&&res.status===200){const cl=res.clone();c.put(req,cl).catch(()=>{})}return res}))));
});
