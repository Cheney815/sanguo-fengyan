const key='sanguo-iphone-1.0.1-'+new URL(self.registration.scope).pathname;
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(key),r=await fetch('index.html',{cache:'reload'})
 if(!r.ok||!(await r.clone().text()).includes('const portraits='))throw Error('Incomplete game')
 await c.put('index.html',r)
 await Promise.allSettled(['app.webmanifest','icon.png'].map(f=>c.add(f)))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await self.clients.claim()
 await caches.delete('sanguo-iphone-1.0-'+new URL(self.registration.scope).pathname)
 for(const client of await self.clients.matchAll({type:'window'})){
 if(client.url.startsWith(self.registration.scope))client.postMessage('ready')
 }
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return
 e.respondWith(caches.open(key).then(async c=>await c.match(e.request.mode==='navigate'?'index.html':e.request)||fetch(e.request)))
})
