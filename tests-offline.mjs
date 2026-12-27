import assert from 'node:assert/strict';
import vm from 'node:vm';
import {webcrypto} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {encodeRecords,mergeRecords} from './dist/records.mjs';
import {questions} from './dist/questions.mjs';
const worker=await readFile('dist/sw.js','utf8'), manifest=JSON.parse(await readFile('dist/asset-manifest.json','utf8'));
const root='https://localhost.test/',map=new Map(),handlers={};
const caches={async keys(){return [...map.keys()]},async delete(n){return map.delete(n)},async open(n){if(!map.has(n))map.set(n,new Map());const m=map.get(n);return {async match(k){return m.get(k)?.clone()},async put(k,r){m.set(k,r.clone())},async delete(k){return m.delete(k)}}}};
let online=true,corrupt=false,fetches=0;
const fetch=async r=>{fetches++;if(!online)throw Error('offline');const x=typeof r==='string'?r:r.url,path=new URL(x).pathname.slice(1);const data=await readFile('dist/'+(path||'index.html'));return new Response(corrupt&&path==='data.mjs'?'bad':data)};
const context={self:{registration:{scope:root},addEventListener:(n,f)=>handlers[n]=f,skipWaiting:()=>Promise.resolve(),clients:{claim:()=>Promise.resolve()}},URL,Response,crypto:webcrypto,caches,fetch,console,setTimeout,Uint8Array};
vm.runInNewContext(worker,context);
async function message(type){const messages=[];let job;handlers.message({data:{type},ports:[{postMessage:d=>messages.push(d)}],waitUntil:p=>job=p});await job;return messages}
async function req(path,mode='cors'){let job;handlers.fetch({request:{url:root+path,method:'GET',mode},respondWith:p=>job=p});return await job}
assert.equal((await message('STATUS')).at(-1).ready,false);
corrupt=true;assert.equal((await message('DOWNLOAD')).at(-1).type,'error');assert.equal((await message('STATUS')).at(-1).ready,false);
corrupt=false;const downloaded=await message('DOWNLOAD');assert.equal(downloaded.at(-1).ready,true);assert.equal(downloaded.filter(x=>x.type==='progress').at(-1).count,manifest.assets.length);
online=false;const before=fetches;assert.equal((await message('VERIFY')).at(-1).type,'verified');
const shell=await req('','navigate');assert.equal(shell.status,200);assert.match(shell.headers.get('content-type'),/text\/html/);assert.match(await shell.text(),/CS Atlas/);
for(const a of manifest.assets){const res=await req(a.path);assert.equal(res.status,200,a.path);assert.equal((await res.arrayBuffer()).byteLength,a.bytes,a.path)}
assert.equal(fetches,before);
const key=(await caches.keys()).find(x=>x.endsWith(manifest.release));await (await caches.open(key)).delete(root+'data.mjs');assert.equal((await message('STATUS')).at(-1).ready,false);assert.equal((await message('VERIFY')).at(-1).type,'error');
online=true;assert.equal((await message('DOWNLOAD')).at(-1).ready,true);assert.equal((await message('VERIFY')).at(-1).type,'verified');
const r=encodeRecords({favorites:new Set(['pointer']),learned:new Set(['pointer']),quizAnswers:{pointer:1},theme:'dark'},'2.0.0');
const merged=mergeRecords(r,{favorites:new Set(['binary']),learned:new Set(['binary']),quizAnswers:{}},['pointer','binary'],questions);assert(merged.learned.has('pointer')&&merged.learned.has('binary'));assert.equal(merged.quizAnswers.pointer,1);assert.throws(()=>mergeRecords('{}',merged,['pointer'],questions));
console.log('Offline tests passed: corrupted download rejected, complete cache, offline navigation and every asset without network, missing cache repaired, record merge.');
