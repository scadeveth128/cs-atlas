export function encodeRecords(data,version){
 return JSON.stringify({format:'cs-atlas-learning',schema:2,version,exportedAt:new Date().toISOString(),favorites:[...data.favorites],learned:[...data.learned],seen:[...(data.seen||[])],quizAnswers:data.quizAnswers,wrong:data.wrong||{},theme:data.theme,motion:!!data.motion},null,2);
}
export function mergeRecords(raw,current,validIds,questions){
 const obj=typeof raw==='string'?JSON.parse(raw):raw;
 if(!obj||obj.format!=='cs-atlas-learning'||![1,2].includes(obj.schema)||!Array.isArray(obj.favorites)||!Array.isArray(obj.learned)||!obj.quizAnswers||typeof obj.quizAnswers!=='object'||Array.isArray(obj.quizAnswers))throw Error('文件不是有效的 CS Atlas 学习记录（schema 1 或 2）');
 const valid=new Set(validIds),favorites=new Set(current.favorites),learned=new Set(current.learned),seen=new Set(current.seen||[]),quizAnswers={...current.quizAnswers},wrong={...(current.wrong||{})};let skipped=0;
 for(const x of obj.favorites){if(typeof x==='string'&&valid.has(x))favorites.add(x);else skipped++}
 for(const x of obj.learned){if(typeof x==='string'&&valid.has(x)&&questions[x]){learned.add(x);seen.add(x)}else skipped++}
 for(const x of Array.isArray(obj.seen)?obj.seen:[]){if(typeof x==='string'&&valid.has(x))seen.add(x);else skipped++}
 for(const [id,a] of Object.entries(obj.quizAnswers)){if(Object.hasOwn(questions,id)&&Number.isInteger(a)&&a>=0&&a<questions[id].options.length)quizAnswers[id]=a;else skipped++}
 if(obj.wrong&&typeof obj.wrong==='object')for(const [id,r] of Object.entries(obj.wrong)){const q=Object.hasOwn(questions,id)&&questions[id];if(!q||!r||!Number.isInteger(r.answer)||r.answer<0||r.answer>=q.options.length||r.answer===q.correct||!Number.isInteger(r.count)||r.count<1){skipped++;continue}const prev=wrong[id],last=Number.isFinite(r.last)?r.last:0;if(!prev||last>prev.last)wrong[id]={answer:r.answer,count:Math.max(r.count,prev?.count||0),last,resolved:!!r.resolved};}
 return {favorites,learned,seen,quizAnswers,wrong,skipped};
}
