const scope=new URL(self.registration.scope).pathname,key='sanguo-iphone-1.6.1-'+scope
self.addEventListener('install',e=>e.waitUntil((async()=>{
let c=await caches.open(key)
await c.addAll(['index.html','sheet0.png','sheet1.png','sheet2.png','sheet3.png','app.webmanifest','icon.png','music.wav','sword.wav'].map(p=>new Request(new URL(p,self.registration.scope),{cache:'reload'})))
if(!(await (await c.match('index.html')).text()).includes('烽烟录 1.6.1'))throw Error('version')
await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{await self.clients.claim();for(let v of ['1.0','1.0.1'])await caches.delete('sanguo-iphone-'+v+'-'+scope)})()))
self.addEventListener('fetch',e=>{let r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope)||r.headers.has('range')===false&&r.mode!=='navigate'&&new URL(r.url).search)return
e.respondWith((async()=>{let c=await caches.open(key),a=await c.match(r.mode==='navigate'?'index.html':r.url);if(!a)return fetch(r)
let m=/^bytes=(\d+)-(\d*)$/.exec(r.headers.get('range')||'');if(!m)return a
let b=await a.blob(),i=+m[1],j=m[2]?Math.min(+m[2],b.size-1):b.size-1
if(i>j)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+b.size}})
return new Response(b.slice(i,j+1),{status:206,headers:{'Content-Type':b.type,'Content-Length':j-i+1,'Content-Range':'bytes '+i+'-'+j+'/'+b.size,'Accept-Ranges':'bytes'}})})())})
