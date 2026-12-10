const V="pos-pc-87de36f166";
const FILES=["apple-touch-icon.png", "assets/a4Invoice-C1GlKrsy.js", "assets/esm-Bn7gpeVl.js", "assets/esm-CphtbnyK.js", "assets/esm-DyZhwTM9.js", "assets/index-C6T5rfHL.css", "assets/index-DXKzn8L3.js", "assets/web--kg06Os4.js", "assets/web-8Y8um0Gy.js", "assets/web-Dj5yqcO-.js", "icon-192.png", "icon-512.png", "index.html", "manifest.webmanifest"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(["./"].concat(FILES))).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  const r=e.request; if(r.method!=="GET")return;
  const u=new URL(r.url); if(u.origin!==location.origin)return;
  if(r.mode==="navigate"){e.respondWith(caches.match("./index.html").then(c=>c||fetch(r)).catch(()=>caches.match("./index.html")));return;}
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(c=>c||fetch(r).then(x=>{if(x&&x.status===200){const y=x.clone();caches.open(V).then(c=>c.put(r,y));}return x;})));
});
