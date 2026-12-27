import assert from 'node:assert/strict';
import {nodes,edges,byId,domains,children} from './dist/data.mjs';
import {lessons,completeIds} from './dist/lessons.mjs';
import {simulators,renderVisual} from './dist/simulators.mjs';
assert.equal(new Set(nodes.map(n=>n.id)).size,nodes.length);
assert.equal(domains.length,5);
for(const n of nodes){if(n.parent)assert(byId[n.parent],n.id)}
for(const e of edges){assert(byId[e.from]&&byId[e.to],JSON.stringify(e));assert(e.reason)}
for(const l of Object.values(lessons)){
 assert(l.intro&&l.definition&&l.principle&&l.example&&l.usage&&l.contrast&&l.exam&&l.tip&&l.exercise&&l.mistakes.length,l.id);assert(l.exercise.correct>=0&&l.exercise.correct<l.exercise.options.length,l.id);if(!l.simulator)continue;
 const s=simulators[l.simulator];assert(s);
 let frames=s.build(Object.fromEntries(s.fields.map(f=>[f.key,f.value])));
 assert(frames.length>1);
 for(const frame of frames){assert(frame.line>=1&&frame.line<=l.code.split('\n').length,l.id+': line '+frame.line);assert(frame.note);assert(renderVisual(l.simulator,frame.state).length>20)}
}
const last=(id,input)=>simulators[id].build(input).at(-1).state;
assert.equal(last('pointer',{a:'8',b:'15'}).a,13);
assert.equal(last('pointer',{a:'8',b:'15'}).value,15);
assert.equal(last('linked',{values:'1,2,3',insert:'4',pos:'1'}).stage,2);
assert.equal(last('cache',{addresses:'0,1,16,0'}).hits,1);
assert.equal(last('cache',{addresses:'0,1,16,0'}).misses,3);
assert.equal(last('virtual',{va:'300'}).pa,1324);
assert.equal(last('virtual',{va:'513'}).pfn,-1);
assert.equal(last('tcp',{x:'100',y:'500'}).client,'ESTABLISHED');
assert.equal(last('binary',{values:'1,3,7,9',target:'7'}).found,2);
assert.equal(last('binary',{values:'1,3,7,9',target:'8'}).found,-1);
assert.throws(()=>simulators.binary.build({values:'3,1',target:'1'}));
assert.deepEqual(last('bubble',{values:'4,-2,7,0,4'}).a,[-2,0,4,4,7]);
assert.deepEqual(last('bfs',{edges:'A-B,A-C,B-D',start:'A'}).order,['A','B','C','D']);
assert.equal(last('bfs',{edges:'A-B,A-C,B-D',start:'A'}).distance.D,2);
assert.equal(last('dp',{n:'6'}).a[6],13);
assert.equal(last('two-pointer',{values:'1,2,3,4',target:'7'}).found,true);
assert.equal(last('enumeration',{values:'1,2,3',target:'2'}).found,1);
assert.equal(last('complexity',{n:'8'}).quadratic,1024);
assert.equal(last('complexity',{n:'8'}).logCount,6);
assert(nodes.filter(n=>n.kind==='topic').every(n=>n.level===3&&n.contentId===n.id));
console.log('Verified',nodes.length,'graph nodes,',edges.length,'edges,',completeIds.length,'complete lessons and simulation frames/custom inputs.');
assert.deepEqual(last('traverse',{values:'7,3,9',mode:'POST'}).order,[3,9,7]);
assert.deepEqual(last('hash',{keys:'10,17,24',size:'7'}).table,[null,null,null,10,17,24,null]);
assert.equal(last('datapath',{program:'LOAD 0; ADD 1; STORE 2; HALT',memory:'5,3,0'}).mem[2],8);
assert.deepEqual(last('scheduling',{jobs:'0:5,1:3',quantum:'2'}).jobs.map(j=>j.done),[8,7]);
assert.equal(last('page-replace',{refs:'1,2,3,1,4,1',size:'3',mode:'LRU'}).faults,4);
assert.equal(last('congestion',{events:'OK,OK,TIMEOUT',threshold:'8'}).cwnd,1);
assert.equal(last('recursion',{n:'5'}).result,120);
assert.deepEqual(last('merge',{values:'4,2,-1,2'}).a,[-1,2,2,4]);
assert.equal(last('greedy',{intervals:'0:5,1:2,2:3,3:4'}).chosen.length,3);
assert.equal(last('window',{values:'1,2,1,3',limit:'3'}).best,2);
assert.equal(last('prefix',{values:'3,-1,4,2,5',l:'1',r:'3'}).result,5);
assert.equal(last('backtrack',{values:'1,2,3'}).results.length,8);
assert.equal(last('dsu',{n:'4',pairs:'0-1,1-2,2-3'}).components,1);
assert.deepEqual(last('dfs',{edges:'A-B,A-C,B-D',start:'A'}).order,['A','B','D','C']);
assert.equal(last('shortest',{edges:'A-B:4,A-C:1,C-B:2,B-D:1,C-D:5',start:'A'}).dist.D,4);
assert.throws(()=>simulators.window.build({values:'1,-2',limit:'2'}));
assert.throws(()=>simulators.traverse.build({values:'1,#,2,3',mode:'IN'}));
assert.throws(()=>simulators.shortest.build({edges:'A-B:-1',start:'A'}));
assert.equal(new Set(edges.map(e=>[e.from,e.to,e.type].join(':'))).size,edges.length);
console.log('15 new simulation model results and invalid input cases passed.');
