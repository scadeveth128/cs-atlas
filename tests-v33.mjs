import assert from 'node:assert/strict';
import {rotateDrag,projectPoint} from './dist/space-graph.mjs';
import {models33} from './dist/simulators33.mjs';
for(const x of [false,true])for(const y of [false,true]){
 const c={target:{x:0,y:0,z:0},yaw:0,pitch:0,distance:1140,panX:0,panY:0};
 rotateDrag(c,10,10,x,y);
 const p=projectPoint({x:0,y:0,z:-300},c,800,600);
 assert.equal(p.x>400,!x);assert.equal(p.y>300,!y);
}
const run=models33.knapsack.build;
for(let n=1;n<=6;n++)for(let W=0;W<=12;W++){
 const w=Array.from({length:n},(_,i)=>1+(i*3+W)%5),v=w.map((a,i)=>(a*i+3)%10);
 const table=run({w:w.join(),v:v.join(),W:String(W)}).at(-1).state.f;
 for(let i=0;i<=n;i++)for(let c=0;c<=W;c++){
 let best=0;
 for(let mask=0;mask<(1<<i);mask++){
 let mass=0,score=0;
 for(let j=0;j<i;j++)if(mask&(1<<j)){mass+=w[j];score+=v[j]}
 if(mass<=c)best=Math.max(best,score)
 }
 assert.equal(table[i][c],best)
 }
}
for(const w of ['0','1,2','','-1'])assert.throws(()=>run({W:'3',w,v:'1'}));
console.log('Four rotation modes and every cell of 78 knapsack tables passed.')
import {algorithms,sortModels} from './dist/sorts.mjs';
import {runnable} from './dist/runnable.mjs';
for(const [id,model] of Object.entries(sortModels)){
 assert(runnable[id].includes(algorithms[id]));
 for(let n=1;n<=6;n++)for(let k=0;k<3**n;k++){
 const a=Array.from({length:n},(_,i)=>Math.floor(k/3**i)%3-1);
 const frames=model.build({values:a.join()});
 assert.deepEqual(frames[0].state.a,a);
 assert.deepEqual(frames.at(-1).state.a,[...a].sort((u,v)=>u-v));
 }
}
console.log('All 3 sorting traces passed 1092 inputs each.');
import {avlModel} from './dist/avl.mjs';
function verify(t,lo,hi){
 if(!t)return 0;
 assert(lo<t.key&&t.key<hi);
 const a=verify(t.l,lo,t.key),b=verify(t.r,t.key,hi);
 assert(Math.abs(a-b)<=1);
 return 1+Math.max(a,b)
}
function permutations(a,left){
 if(!left.length){
 const frames=avlModel.build({keys:[...a,a[0]].join()});
 const t=frames.at(-1).state.root;
 verify(t,-1,6);
 const ordered=n=>n?[...ordered(n.l),n.key,...ordered(n.r)]:[];
 assert.deepEqual(ordered(t),[0,1,2,3,4,5]);return;
 }
 for(const x of left)permutations([...a,x],left.filter(y=>y!==x));
}
permutations([],[0,1,2,3,4,5]);
console.log('720 AVL permutations + duplicate insert passed.');
