// Structured original lessons. Paragraphs remain prose; tables carry exact states.
// Code blocks explicitly distinguish fragments from separately compiled programs.
export const lesson=(goal,entry,core,advanced,exercise,experiment='',program=null)=>({goal,entry,core,advanced,exercise,experiment,program});
export const section=(title,...blocks)=>({title,blocks});
export const tip=(title,text)=>({type:'tip',title,text});
export const table=(headers,rows)=>({type:'table',headers,rows});
export const code=(text,caption='C++ 片段 · 需放入相应程序')=>({type:'code',text,caption});
export const task=(prompt,hint,solution)=>({prompt,hint,solution});
