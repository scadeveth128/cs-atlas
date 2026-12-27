/* Generated release constants. No remote resources or runtime libraries. */
const RELEASE=__RELEASE_JSON__, VERSION=__VERSION_JSON__, ASSETS=__ASSETS_JSON__;
const PREFIX='cs-atlas-offline-', CURRENT=PREFIX+RELEASE, META='__atlas_complete__';
const TOTAL=ASSETS.reduce((sum,x)=>sum+x.bytes,0);
const scope=self.registration.scope;
const abs=path=>new URL(path,scope).href;
const marker=abs(META);
const hex=bytes=>Array.from(new Uint8Array(bytes),v=>v.toString(16).padStart(2,'0')).join('');
async function verifyResponse(response,a){
 if(!response||!response.ok||response.type==='opaque')throw Error('无法读取 '+a.path);
 const content=await response.clone().arrayBuffer();
 if(content.byteLength!==a.bytes||hex(await crypto.subtle.digest('SHA-256',content))!==a.sha256)throw Error('资源校验失败：'+a.path+'；可能正在发布新版本，请稍后重试。');
 return response;
}
async function metaFor(name){try{const r=await (await caches.open(name)).match(marker);return r?await r.json():null}catch{return null}}
async function completeCaches(){
 const names=(await caches.keys()).filter(k=>k.startsWith(PREFIX)&&!k.endsWith('-staging'));
 const pairs=await Promise.all(names.map(async name=>({name,meta:await metaFor(name)})));
 return pairs.filter(x=>x.meta?.complete===true).sort((a,b)=>(b.meta.savedAt||0)-(a.meta.savedAt||0));
}
async function status(){
 const all=await completeCaches(),current=all.find(x=>x.name===CURRENT);
 const cache=current?await caches.open(CURRENT):null, intact=cache&&(await Promise.all(ASSETS.map(a=>cache.match(abs(a.path))))).every(Boolean);
 return {version:VERSION,release:RELEASE,ready:!!intact,assetCount:ASSETS.length,totalBytes:TOTAL,savedAt:current?.meta.savedAt||null,previous:all.filter(x=>x.name!==CURRENT).map(x=>({version:x.meta.version,release:x.meta.release,savedAt:x.meta.savedAt}))};
}
let downloadJob=null,subscribers=new Set(),lastProgress=null;
function send(port,data){try{port.postMessage(data)}catch{}}
function broadcast(data){lastProgress=data;for(const p of subscribers)send(p,data)}
async function download(){
 const stage=CURRENT+'-staging';await caches.delete(stage);const cache=await caches.open(stage);
 try{
  let count=0,bytes=0;broadcast({type:'progress',count,bytes,total:ASSETS.length,totalBytes:TOTAL});
  for(const a of ASSETS){
   // Exact version content — reject auth pages, stale files and corrupted downloads.
   const response=await fetch(abs(a.path),{cache:'reload',credentials:'same-origin',redirect:'error'});
   await verifyResponse(response,a);await cache.put(abs(a.path),response);
   count++;bytes+=a.bytes;broadcast({type:'progress',count,bytes,total:ASSETS.length,totalBytes:TOTAL,file:a.path});
  }
  // Commit marker is written last. A partial cache is never marked complete.
  // If this release is already verified, retain it instead of rewriting a live cache.
  const prior=await metaFor(CURRENT);
  if(!prior?.complete||!(await status()).ready){
   const target=await caches.open(CURRENT);await target.delete(marker);
   for(const a of ASSETS){const r=await cache.match(abs(a.path));await verifyResponse(r,a);await target.put(abs(a.path),r)}
   await target.put(marker,new Response(JSON.stringify({complete:true,version:VERSION,release:RELEASE,savedAt:Date.now(),assetCount:ASSETS.length,totalBytes:TOTAL,assets:ASSETS}),{headers:{'Content-Type':'application/json'}}));
  }
  await caches.delete(stage);
  // Keep one preceding complete release for recovery, remove only uncommitted or older Atlas caches.
  const done=await completeCaches();const keep=new Set([CURRENT,...done.filter(x=>x.name!==CURRENT).slice(0,1).map(x=>x.name)]);
  for(const name of await caches.keys()){if(name.startsWith(PREFIX)&&!keep.has(name))await caches.delete(name)}
  broadcast({type:'done',...(await status())});
 }catch(e){await caches.delete(stage);broadcast({type:'error',message:String(e.message||e)});throw e}
}
async function verify(){
 const cache=await caches.open(CURRENT),meta=await metaFor(CURRENT);if(!meta?.complete)throw Error('此版本尚未完整下载');
 let count=0;for(const a of ASSETS){await verifyResponse(await cache.match(abs(a.path)),a);count++}
 return {type:'verified',count,total:ASSETS.length,release:RELEASE};
}
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('message',event=>{
 const port=event.ports[0];if(!port)return;
 const type=event.data?.type;
 if(type==='STATUS')event.waitUntil(status().then(s=>send(port,{type:'status',...s})).catch(e=>send(port,{type:'error',message:e.message})));
 if(type==='VERIFY')event.waitUntil(verify().then(s=>send(port,s)).catch(e=>send(port,{type:'error',message:e.message})));
 if(type==='DOWNLOAD'){
  subscribers.add(port);if(lastProgress&&downloadJob)send(port,lastProgress);
  if(!downloadJob){downloadJob=download().catch(()=>{}).finally(()=>{downloadJob=null;subscribers.clear();lastProgress=null})}
  event.waitUntil(downloadJob);
 }
});
// Once downloaded, the application is cache-first for every runtime asset, including
// all module imports and navigations. A previous release is used only if this one is
// not downloaded and the network fails. No external login/runtime service is used.
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==new URL(scope).origin||!url.pathname.startsWith(new URL(scope).pathname))return;
 const isNav=request.mode==='navigate',path=url.pathname.slice(new URL(scope).pathname.length);
 const assetPath=isNav?'app-shell.txt':path;
 const shell=async r=>new Response(await r.arrayBuffer(),{status:200,headers:{'Content-Type':'text/html; charset=utf-8'}});
 if(!isNav&&!ASSETS.some(a=>a.path===assetPath))return;
 event.respondWith((async()=>{
  const ready=await metaFor(CURRENT);
  if(ready?.complete){
   const cache=await caches.open(CURRENT),r=await cache.match(abs(assetPath));
   if(r)return isNav?shell(r):r;
  }
  try{const r=await fetch(request);if(r.ok)return r;throw Error('HTTP '+r.status)}catch(err){
   for(const old of await completeCaches()){const cached=await (await caches.open(old.name)).match(abs(assetPath));if(cached)return isNav?shell(cached):cached}
   // v1 migration fallback only for the old index and old assets, never marks v2 complete.
   const legacy=await caches.open('cs-atlas-static-v1'),fallback=await legacy.match(abs(isNav?'index.html':assetPath));if(fallback)return fallback;
   return new Response('CS Atlas：离线资源未下载或已被清除，请联网打开应用并完成下载。',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
  }
 })());
});
