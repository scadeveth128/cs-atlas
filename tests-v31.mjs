import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {textbook,deepIds,depthLabel} from './dist/textbook/index.mjs';
import {lessons,completeIds} from './dist/lessons.mjs';
import {byId,children} from './dist/data.mjs';
import {allPractices} from './dist/practice.mjs';
import {simulators,renderVisual} from './dist/simulators.mjs';
import {spatialViews} from './dist/simulators-v3.mjs';
import {pointerAddresses,pointerTarget} from './dist/simulators-v31.mjs';
import {runnable} from './dist/runnable.mjs';
import {mergeRecords,encodeRecords} from './dist/records.mjs';
const bank=allPractices(lessons);
assert.equal(completeIds.length,145);
assert.equal(deepIds.length,37);
assert(children('cpp-memory').every(n=>textbook[n.id]),'full pointer/memory chapter');
assert.equal(depthLabel('ram'),'基础版 · 待深化');
for(const [id,l] of Object.entries(textbook)){
 assert(lessons[id]&&l.goal&&l.exercise.prompt&&l.exercise.hint&&l.exercise.solution,id);
 let prose=[],tableCount=0,tipCount=0;
 for(const key of ['entry','core','advanced']){
  assert(l[key].length>=1,id+' '+key);
  for(const section of l[key]){
   assert(section.title&&section.blocks.length,id+' section');
   for(const b of section.blocks){
    if(typeof b==='string'){assert(b.trim(),id);prose.push(b);continue}
    if(b.type==='tip'){assert(b.title&&b.text,id);tipCount++}
    else if(b.type==='table'){assert(b.headers.length&&b.rows.length);assert(b.rows.every(r=>r.length===b.headers.length),id);tableCount++}
    else if(b.type==='code'){assert(b.text&&b.caption,id)}
    else if(b.type!=='figure') assert.fail(id+' invalid block type')
   }
  }
 }
 assert.equal(new Set(prose).size,prose.length,id+' redundant paragraphs');
 assert(tableCount>=1&&tipCount>=1,id);
 assert(l.program?!!runnable[id]:!runnable[id],id+' program metadata');
 assert(l.program?l.program.input&&l.program.output&&l.program.explain:true);
 const qs=[bank[id],bank[id+'~1'],bank[id+'~2']];
 assert.deepEqual(qs.map(q=>q.type),['理解检测','代码 / 状态阅读','应用练习']);
 for(const q of qs){assert(q.why.length===q.options.length&&q.why.every(x=>x.length>0),id);if(q.related)assert(lessons[q.related],id+' invalid link '+q.related)}
}
const f=(id,input)=>simulators[id].build(input);
const last=(id,input)=>f(id,input).at(-1).state;
for(const frame of f('pointer',{a:'8',b:'15'})){
 const s=frame.state;
 assert.deepEqual(s.addresses,pointerAddresses);
 for(const visual of [renderVisual('pointer',s),spatialViews.pointer(s)])for(const a of Object.values(s.addresses))assert(visual.includes(a),a);
 assert(renderVisual('pointer',s).includes(pointerTarget(s)));
 assert(spatialViews.pointer(s).includes(pointerTarget(s)));
}
assert.equal(last('reference',{a:'1',b:'2',value:'7'}).a,7);
assert.equal(last('reference',{a:'1',b:'2',value:'7'}).b,2);
assert.equal(last('lifetime-trace',{value:'7',mode:'LOCAL'}).p,'悬空');assert.equal(last('lifetime-trace',{value:'7',mode:'STATIC'}).alive,true);
assert.equal(last('dispatch',{derived:'ARCHER',mode:'REF'}).result,'arrow');
assert.equal(last('dispatch',{derived:'KNIGHT',mode:'VALUE'}).result,'base');
let a=last('array-insert',{values:'10,20,30,40',capacity:'6',pos:'1',value:'99',mode:'INSERT'});
assert.deepEqual(a.a.slice(0,a.n),[10,99,20,30,40]);
a=last('array-insert',{values:'10,99,20,30,40',capacity:'6',pos:'3',value:'0',mode:'ERASE'});
assert.deepEqual(a.a.slice(0,a.n),[10,99,20,40]);
a=last('array-insert',{values:'1,2',capacity:'2',pos:'0',value:'3',mode:'INSERT'});
assert.equal(a.result,'拒绝插入');
for(const mode of ['CHAIN','LINEAR']){
 const input={size:'7',mode,ops:'+10,+17,+24,+3,+20,?24,-17,?17,+24,+-1,?-1'};
 const frames=f('hash-lab',input),s=frames.at(-1).state;
 assert.equal(s.m,15);assert.equal(s.n,5);
 const stored=(mode==='CHAIN'?s.table.flat():s.table.filter(x=>typeof x==='number')).sort((a,b)=>a-b);
 assert.deepEqual(stored,[-1,3,10,20,24]);
 assert(frames.some(x=>x.state.old?.m===7&&x.state.m===15));
 assert(frames.some(x=>x.state.op===7&&x.state.result==='不存在'));
 assert(frames.some(x=>x.state.op===8&&x.state.result==='重复键'));
 assert(frames.some(x=>x.state.op===10&&x.state.result==='找到'));
 const tomb=f('hash-lab',{size:'7',mode,ops:'+10,+17,+24,-10,?17,+17,?24,+31,?31'});
 assert(tomb.some(x=>x.state.op===4&&x.state.result==='找到'));
 assert(tomb.some(x=>x.state.op===5&&x.state.result==='重复键'));
 assert.equal(tomb.at(-1).state.n,3);
 if(mode==='LINEAR')assert(tomb.some(x=>x.state.table.includes('墓碑')));
 // Cross-check each completed operation against a plain reference Set, including negatives,
 // many tombstones and multiple rehashes (small initial table).
 const ref=new Set(),ops='+0,+3,+6,+9,-3,+-3,?6,+12,+15,-0,?0,+18,+21,+24,+27,?27';
 const events=f('hash-lab',{size:'3',mode,ops}),parts=ops.split(',');
 for(let k=0;k<parts.length;k++){
  const op=parts[k][0],key=Number(parts[k].slice(1)),was=ref.has(key);
  if(op==='+')ref.add(key);else if(op==='-')ref.delete(key);
  const completed=events.filter(e=>e.state.op===k).at(-1).state;
  assert.equal(completed.n,ref.size,mode+' op '+k);
  if(op==='?')assert.equal(completed.result,was?'找到':'不存在');
  const keys=mode==='CHAIN'?completed.table.flat():completed.table.filter(x=>typeof x==='number');
  assert.deepEqual(keys.sort((a,b)=>a-b),[...ref].sort((a,b)=>a-b));
 }
}
assert.throws(()=>f('hash-lab',{size:'7',mode:'LINEAR',ops:'10,17'}));
assert.equal(last('virtual',{va:'770'}).pa,258);
assert.equal(last('pipeline',{n:'4',stall:'1'}).cycle,9);
assert.equal(last('pipeline',{n:'4',stall:'0'}).cycle,8);
const cc=f('congestion',{threshold:'4',events:'OK,OK,OK,DUP,OK,TIMEOUT,OK'}).slice(1);
assert.deepEqual(cc.map(x=>[x.state.cwnd,x.state.threshold]),[[2,4],[4,4],[5,4],[2,2],[3,2],[1,2],[2,2]]);
const current={favorites:new Set(['hash']),learned:new Set(['reference']),seen:new Set(['reference']),quizAnswers:{hash:1,'pointer~1':0},wrong:{'pointer~1':{answer:0,count:1,last:12,resolved:false}},theme:'light'};
const merged=mergeRecords(encodeRecords(current,'3.0.0'),{favorites:new Set(),learned:new Set(),seen:new Set(),quizAnswers:{},wrong:{}},completeIds,bank);
assert(merged.learned.has('reference')&&merged.favorites.has('hash'));
assert.equal(merged.quizAnswers.hash,1);assert.equal(merged.wrong['pointer~1'].count,1);
const assets=JSON.parse(readFileSync('dist/asset-manifest.json')).assets.map(a=>a.path);
for(const path of ['textbook/index.mjs','textbook/cpp.mjs','textbook/algorithms.mjs','textbook/systems.mjs','textbook/feedback.mjs','textbook/blocks.mjs','simulators-v31.mjs'])assert(assets.includes(path),path+' not offline');
console.log('3.2: 37 reviewed textbook entries, same 145 course IDs; staged exercises, per-option feedback, pointer addresses, five new simulators, hash rehash/tombstone/set equivalence, system calculations, old records and offline manifest verified.');
