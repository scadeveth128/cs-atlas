function nums(value,min,max){
 const a=value.trim().split(/[,，\s]+/);
 if(a.length>8||a.some(x=>!/^\d+$/.test(x)||+x<min||+x>max))throw Error('每组填 1–8 个整数，范围 '+min+'–'+max+'，用逗号分隔。');
 return a.map(Number)
}
export const models33={
 knapsack:{fields:[{key:'W',label:'容量 0–12',value:'5'},{key:'w',label:'重量 1–20',value:'2,3,4'},{key:'v',label:'收益 0–99',value:'3,4,5'}],build({W,w,v}){
 if(!/^\d+$/.test(W)||+W>12)throw Error('容量请填 0–12 的整数。');
 W=+W;w=nums(w,1,20);v=nums(v,0,99);
 if(w.length!==v.length)throw Error('重量和收益必须一一对应。');
 const n=w.length,f=Array.from({length:n+1},()=>Array(W+1).fill(null)),frames=[];
 f[0].fill(0);
 function push(line,note,i=0,c=-1,from=-1){frames.push({line,note,state:{f:f.map(r=>r.slice()),i,c,from,w,v}})}
 push(1,'第 0 行没有任何装备，收益全为 0。点号表示尚未计算。');
 for(let i=1;i<=n;i++){
 const a=w[i-1],b=v[i-1];
 push(3,'考虑第 '+i+' 件，重量 '+a+'、收益 '+b+'。前一行无法使用这件装备。',i);
 for(let c=0;c<=W;c++){
 const skip=f[i-1][c];f[i][c]=skip;
 push(5,'容量 '+c+'，先抄上方的 '+skip+'。即使不拿也能保住这个收益。',i,c);
 if(c<a){push(6,'还差 '+(a-c)+' 格才装得下，不能访问负下标。',i,c);continue}
 const take=f[i-1][c-a]+b;f[i][c]=Math.max(skip,take);
 push(7,'拿取可得 '+f[i-1][c-a]+' + '+b+' = '+take+'，不拿得 '+skip+'。'+(take>skip?'更新收益。':take===skip?'打平，保留旧方案也最优。':'保留旧方案。'),i,c,c-a);
 }}
 push(10,'最大收益 '+f[n][W]+'。从右下角向上找，遇到比上方更大的值，就选这件并扣除重量。',n,W);
 return frames;
 }}
};
export function visual33(id,{f,i,c,from,w,v}){
 return '<div class="trace33">蓝色为当前格，绿色为读取来源。<table><tr><th>件 / 容量</th>'+f[0].map((_,x)=>'<th>'+x+'</th>').join('')+'</tr>'+f.map((r,y)=>'<tr><th>'+(y?y+' ('+w[y-1]+','+v[y-1]+')':'无')+'</th>'+r.map((z,x)=>'<td class="'+(i===y&&x===c?'dest':y===i-1&&(x===c||x===from)?'source':'')+'">'+(z??'·')+'</td>').join('')+'</tr>').join('')+'</table>括号内为重量、收益。i = '+i+'，c = '+(c<0?'—':c)+'</div>'
}
