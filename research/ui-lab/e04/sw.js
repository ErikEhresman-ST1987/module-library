"use strict";
const CACHE="module-library-ui-r08-e04-v1",PREFIX="module-library-ui-r08-e04-",FILES=["index.html","b.html","c.html","base.css","graphics.css","motion.css","model.js","graphics.js","app.js","offline.js"],root=self.registration.scope;
const allowed=new Set(FILES.map(p=>new URL(p,root).href));
function canonical(raw){const u=new URL(raw);if(u.origin!==new URL(root).origin)return null;if(u.pathname===new URL(root).pathname)u.pathname+="index.html";u.search="";u.hash="";return allowed.has(u.href)?u.href:null;}
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll([...allowed].map(url=>new Request(url,{cache:"reload"}))))));
self.addEventListener("activate",e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(PREFIX)&&k!==CACHE)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener("fetch",e=>{const asset=canonical(e.request.url);if(e.request.method!=="GET"||!asset)return;e.respondWith((async()=>{const cache=await caches.open(CACHE),hit=await cache.match(asset);if(hit){const headers=new Headers(hit.headers);headers.delete("content-encoding");headers.delete("content-length");headers.set("X-E04-Cache","v1");return new Response(hit.body,{status:hit.status,statusText:hit.statusText,headers});}return fetch(e.request);})());});
