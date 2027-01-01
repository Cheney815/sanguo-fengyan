const scope=new URL(self.registration.scope).pathname,key='sanguo-iphone-187cmd-'+scope
self.addEventListener('install',e=>e.waitUntil((async()=>{
let c=await caches.open(key)
let r=await fetch('command-b7f92307.html?v=187cmd',{cache:'reload'})
if(!r.ok||!(await r.clone().text()).includes('英杰版 1.8.7 · 主将'))throw Error('version')
await c.put('index.html',r)
await self.skipWaiting();await Promise.allSettled(['app.webmanifest','icon192.png','icon.png','sheet0.png','sheet1.png','sheet2.png','sheet3.png'].map(async p=>{
let ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),12000)
try{let res=await fetch(p+'?offline=187',{cache:'reload',signal:ctrl.signal});if(res.ok&&res.status===200)await c.put(p,res)}finally{clearTimeout(timer)}
}))
await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{await self.clients.claim();for(const tab of await self.clients.matchAll({type:'window'})){const u=new URL(tab.url);if(u.pathname===scope+'command-b7f92307.html'&&u.searchParams.get('upgrade')==='cmd187'){u.searchParams.delete('upgrade');u.searchParams.set('ready','cmd187');setTimeout(()=>tab.navigate(u.href).catch(()=>{}),500)}}for(let v of ['1.0','1.0.1','1.6.1','1.6.2','1.6.2b','1.7.0','1.7.1','1.7.2','1.7.3','1.8.2','1.8.5','1.8.6','1.8.7-d53e5065'])await caches.delete('sanguo-iphone-'+v+'-'+scope)})()))
self.addEventListener('fetch',e=>{let r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope)||r.mode!=='navigate'&&new URL(r.url).search&&!r.url.includes('app.webmanifest?'))return
e.respondWith((async()=>{let c=await caches.open(key),a=await c.match(r.mode==='navigate'?'index.html':r.url.split('?')[0]);if(!a)return fetch(r)
if(r.mode==='navigate'&&new URL(r.url).searchParams.has('v')&&!['187cmd','1.8.7-d53e5065'].includes(new URL(r.url).searchParams.get('v'))&&!new URL(r.url).pathname.endsWith('/yingjie-d53e5065.html')){try{let fresh=await fetch(r);if(fresh.ok&&(!new URL(r.url).pathname.endsWith('/index.html')&&!new URL(r.url).pathname.endsWith('/')||(await fresh.clone().text()).includes('英杰版 1.8.7 · 主将')))return fresh}catch{}}
let m=/^bytes=(\d+)-(\d*)$/.exec(r.headers.get('range')||'');if(!m)return a
let b=await a.blob(),i=+m[1],j=m[2]?Math.min(+m[2],b.size-1):b.size-1
if(i>j)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+b.size}})
return new Response(b.slice(i,j+1),{status:206,headers:{'Content-Type':b.type,'Content-Length':j-i+1,'Content-Range':'bytes '+i+'-'+j+'/'+b.size,'Accept-Ranges':'bytes'}})})())})



