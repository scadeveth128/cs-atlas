import assert from 'node:assert/strict';
import {lessons,completeIds} from './dist/lessons.mjs';
import {allPractices,currentQuizIds} from './dist/practice.mjs';
import {figure} from './dist/textbook/figures.mjs';
import {mergeRecords,encodeRecords} from './dist/records.mjs';
import {deepIds} from './dist/textbook/index.mjs';
const bank=allPractices(lessons);
for(const id of completeIds){
 const keys=currentQuizIds(id);
 if(deepIds.includes(id))assert.equal(keys.length,3,id);
 assert.equal(new Set(keys.map(k=>bank[k].q)).size,keys.length);
 for(const k of keys){
  const q=bank[k];assert.equal(q.lesson,id);
  if(q.related)assert(lessons[q.related],k);
  if(deepIds.includes(id))assert.equal(q.why.length,q.options.length,k);
 }
}
const old={favorites:new Set(['hash']),learned:new Set(['hash']),seen:new Set(['hash']),quizAnswers:{'hash~1':0},wrong:{'hash~1':{answer:0,count:2,last:13,resolved:false}},theme:'light'};
const merged=mergeRecords(encodeRecords(old,'3.1.0'),{favorites:new Set(),learned:new Set(),seen:new Set(),quizAnswers:{},wrong:{}},completeIds,bank);
assert.equal(merged.wrong['hash~1'].count,2);
assert.equal(merged.quizAnswers['hash~trace32'],undefined);
assert(currentQuizIds('hash').includes('hash~trace32'));
for(const [i,v] of ['','D=1','B=2','C=1','A=4'].entries())assert(figure('recursion',i).includes(v));
console.log('Current questions, related links, archived answers and tree return values passed.');
