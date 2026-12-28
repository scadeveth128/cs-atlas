// Explicit optional compiler test: requires g++ (or CXX). No dependency install.
import {spawnSync} from 'node:child_process';
import {mkdtempSync,rmSync,readdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import assert from 'node:assert/strict';
import {textbook} from './dist/textbook/index.mjs';
const tmp=mkdtempSync(join(tmpdir(),'cs-atlas-cpp-')),compiler=process.env.CXX||'g++';
const norm=s=>s.trim().split('\n').map(x=>x.trimEnd()).join('\n');
let count=0;
try{
 for(const name of readdirSync('examples').filter(x=>x.endsWith('.cpp')).sort()){
  const id=name.slice(0,-4),exe=join(tmp,id+(process.platform==='win32'?'.exe':''));
  const compiled=spawnSync(compiler,['-std=c++17','-Wall','-Wextra','-pedantic','-Werror','examples/'+name,'-o',exe],{encoding:'utf8',timeout:20000});
  assert.equal(compiled.status,0,id+': '+(compiled.error||compiled.stderr));
  const run=spawnSync(exe,[],{encoding:'utf8',timeout:5000,input:id==='knapsack'?textbook.knapsack.program.input:id==='dp'?'6\n':''});
  assert.equal(run.status,0,id+': '+(run.error||run.stderr));
  if(textbook[id]?.program)assert.equal(norm(run.stdout),norm(textbook[id].program.output),id+' output');
  if(id==='knapsack')for(const [input,expected] of [['0 5','0'],['1 0 1 3','0'],['1 4 2 3','3'],['2 5 2 3 3 4','7'],['2 3 3 5 3 8','8']])assert.equal(spawnSync(exe,[],{encoding:'utf8',input}).stdout.trim(),expected);
  if(id==='dp'){
   for(const [input,expected] of [['0\n','1'],['1\n','1'],['3\n','3'],['40\n','165580141']]){
    const r=spawnSync(exe,[],{encoding:'utf8',input,timeout:5000});
    assert.equal(r.status,0);assert.equal(norm(r.stdout),expected);
   }
   assert.equal(spawnSync(exe,[],{input:'-1\n',timeout:5000}).status,1);
  }
  console.log(name+': compiled and ran'+(textbook[id]?.program?' · output verified':''));
  count++;
 }
 console.log(count+' C++17 examples compiled with strict warning flags and executed.');
}finally{rmSync(tmp,{recursive:true,force:true})}
