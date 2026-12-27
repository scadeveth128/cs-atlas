// Independent deterministic teaching models; every frame records a real state transition.
// Model-specific limits keep playback and rendering tractable.
const F=(line,note,state)=>({line,note,state:structuredClone(state)});
const I=(s,min,max,label='输入')=>{const n=Number(s);if(String(s).trim()===''||!Number.isInteger(n)||n<min||n>max)throw Error(label+'须为 '+min+'–'+max+' 的整数');return n};
const A=(s,min=-99,max=99,maxLen=14)=>{const a=String(s).trim().split(/[,，\s]+/).filter(Boolean).map(x=>I(x,min,max,'元素'));if(a.length<1||a.length>maxLen)throw Error('请输入 1–'+maxLen+' 个整数');return a};
const S=(key,label,value)=>({key,label,value:String(value)});
const choice=(s,values)=>{let a=String(s).toUpperCase().trim();if(!values.includes(a))throw Error('请选择 '+values.join(' / '));return a};
const mk=(fields,build)=>({fields,build});
export const extraSimulators={
 traverse:mk([S('values','层序数组（# 为空）','7,3,9,1,5,8,10'),S('mode','PRE / IN / POST','IN')],v=>{
 const a=String(v.values).split(/[,，\s]+/).filter(Boolean).map(x=>x==='#'?null:I(x,-99,99,'节点'));if(!a.length||a.length>15||a[0]===null)throw Error('请输入 1–15 个节点，根非空');for(let i=1;i<a.length;i++)if(a[i]!==null&&a[Math.floor((i-1)/2)]==null)throw Error('空节点不能有子节点（按完全二叉树位置表示）');
 const mode=choice(v.mode,['PRE','IN','POST']),stack=[],order=[],visited=[],frames=[];let active=-1;
 const snapshot=()=>({kind:'tree',a,stack,order,visited,active,mode});
 const push=(l,n)=>frames.push(F(l,n,snapshot()));
 push(1,'开始递归遍历，每个节点只访问一次。');
 function walk(i){if(i>=a.length||a[i]===null)return;stack.push(i);active=i;push(2,'进入节点 '+a[i]+'，压入递归栈。');
 const visit=(line)=>{active=i;order.push(a[i]);visited.push(i);push(line,'访问节点 '+a[i]+'，加入输出序列。')};
 if(mode==='PRE')visit(3);walk(i*2+1);active=i;if(mode==='IN')visit(5);walk(i*2+2);active=i;if(mode==='POST')visit(7);stack.pop();active=stack.at(-1)??-1;push(8,'退出节点 '+a[i]+'，返回父调用。')}
 walk(0);return frames;
 }),
 hash:mk([S('keys','待插入键','10,17,24,3,20,10'),S('size','表长（3–11）','7')],v=>{
 const keys=A(v.keys,-99,99,14),m=I(v.size,3,11,'表长'),table=Array(m).fill(null),f=[];let i=-1,key=null,collisions=0,status='空表';
 const snap=()=>({kind:'hash',table,i,key,collisions,status,m});
 f.push(F(1,'哈希表初始为空，每个桶最多存一个键。',snap()));
 for(key of keys){let h=((key%m)+m)%m;status='探测';let inserted=false;for(let j=0;j<m;j++){i=(h+j)%m;f.push(F(3,'h(k)='+h+'，第 '+j+' 次线性探测，检查桶 '+i+'。',snap()));if(table[i]===key){status='已存在';inserted=true;f.push(F(4,'发现相同键，不重复插入。',snap()));break}if(table[i]===null){table[i]=key;status='插入成功';inserted=true;f.push(F(5,'桶为空，插入键 '+key+'。',snap()));break}collisions++;status='冲突';f.push(F(6,'桶 '+i+' 已存 '+table[i]+'，尝试下一个桶。',snap()))}if(!inserted){status='表满';f.push(F(8,'探测完整个表仍无空桶，插入失败。',snap()))}}
 return f;
 }),
 datapath:mk([S('program','程序（; 分隔）','LOAD 0; ADD 1; STORE 2; HALT'),S('memory','内存单元','5,3,0,7')],v=>{
 const mem=A(v.memory,-99,99,10),program=String(v.program).toUpperCase().split(/[;；]/).map(s=>s.trim()).filter(Boolean);if(!program.length||program.length>12)throw Error('最多 12 条指令');
 const parsed=program.map(s=>{let [op,arg,...rest]=s.split(/\s+/);if(rest.length||!['LOAD','ADD','SUB','STORE','HALT'].includes(op)||op==='HALT'&&arg!==undefined)throw Error('支持 LOAD/ADD/SUB/STORE 地址 和 HALT');return {op,addr:op==='HALT'?null:I(arg,0,mem.length-1,'地址')}});
 let pc=0,ir='—',acc=0,mar=null,mdr=null,phase='就绪',active=-1,halted=false;const f=[];
 const snap=()=>({kind:'cpu',program,mem,pc,ir,acc,mar,mdr,phase,active,halted});
 f.push(F(1,'教学累加器 CPU：PC 指向下一条指令，ACC 存储计算结果；程序与数据存储分开。',snap()));
 while(pc<parsed.length&&!halted){active=pc;ir=program[pc];pc++;phase='取指';mar=null;mdr=null;f.push(F(2,'取出指令到 IR，PC 加 1 指向下一条。',snap()));const instr=parsed[active];phase='译码';mar=instr.addr;f.push(F(3,'控制器译码 '+instr.op+(mar===null?'':'，操作数地址进入 MAR：'+mar)+'。',snap()));phase='执行';if(instr.op==='LOAD'){mdr=mem[mar];acc=mdr}else if(instr.op==='ADD'){mdr=mem[mar];acc+=mdr}else if(instr.op==='SUB'){mdr=mem[mar];acc-=mdr}else if(instr.op==='STORE'){mdr=acc;mem[mar]=mdr}else halted=true;f.push(F(instr.op==='HALT'?8:instr.op==='LOAD'?4:instr.op==='ADD'?5:instr.op==='SUB'?6:7,instr.op==='HALT'?'HALT：停止取指。':instr.op==='STORE'?'MDR 接收 ACC 并写入内存 M['+mar+']。':'从 M['+mar+'] 读取 MDR，执行 '+instr.op+' 后 ACC = '+acc+'。',snap()))}
 if(!halted){phase='程序结束';f.push(F(9,'PC 已越过最后一条指令，教学模型结束。',snap()))}return f;
 }),
 scheduling:mk([S('jobs','到达:运行时长（逗号分隔）','0:5,1:3,2:4,5:2'),S('quantum','时间片（1–8）','2')],v=>{
 const jobs=String(v.jobs).split(/[,，\s]+/).filter(Boolean).map((x,i)=>{const [a,b,...rest]=x.split(':');if(rest.length||b===undefined)throw Error('格式为 到达:运行');return {id:'P'+(i+1),a:I(a,0,20,'到达时间'),b:I(b,1,20,'运行时间'),rem:I(b,1,20,'运行时间'),done:null,added:false}});if(!jobs.length||jobs.length>6)throw Error('最多 6 个进程');
 const q=I(v.quantum,1,8,'时间片');let time=0,ready=[],timeline=[],current=null,f=[];
 const snap=()=>({kind:'schedule',jobs,ready:ready.map(j=>j.id),timeline,time,current:current?.id??null,q});
 const add=()=>jobs.filter(j=>!j.added&&j.a<=time).sort((a,b)=>a.a-b.a).forEach(j=>{j.added=true;ready.push(j)});
 f.push(F(1,'RR 单 CPU，时间片 '+q+'；忽略切换开销，边界到达进程先入队，再把未完成进程放回队尾。',snap()));
 while(jobs.some(j=>j.rem>0)){add();if(!ready.length){const next=Math.min(...jobs.filter(j=>!j.added).map(j=>j.a));timeline.push({id:'空闲',from:time,to:next});time=next;f.push(F(2,'就绪队列为空，CPU 空闲直到 '+time+'。',snap()));continue}
 current=ready.shift();f.push(F(3,'调度队首 '+current.id+'，其剩余时间 '+current.rem+'。',snap()));const run=Math.min(q,current.rem),start=time;time+=run;current.rem-=run;timeline.push({id:current.id,from:start,to:time});add();f.push(F(4,'运行 '+run+' 单位时间；时刻 '+time+'，剩余 '+current.rem+'。',snap()));if(current.rem===0){current.done=time;f.push(F(5,current.id+' 完成，周转时间 '+(time-current.a)+'。',snap()))}else{ready.push(current);f.push(F(6,'时间片耗尽，'+current.id+' 进入队尾。',snap()))}current=null}
 f.push(F(7,'所有进程完成。等待时间 = 周转时间 − CPU 运行时长。',snap()));return f;
 }),
 'page-replace':mk([S('refs','页号访问序列','7,0,1,2,0,3,0,4,2,3,0,3,2'),S('size','页框数（1–6）','3'),S('mode','FIFO / LRU / OPT','LRU')],v=>{
 const refs=A(v.refs,0,99,24),size=I(v.size,1,6,'页框数'),mode=choice(v.mode,['FIFO','LRU','OPT']);let frames=Array(size).fill(null),used=Array(size).fill(-1),inserted=Array(size).fill(-1),i=-1,slot=-1,faults=0,hit=0,result='就绪',f=[];
 const snap=()=>({kind:'pages',refs,frames,i,slot,faults,hit,result,mode,used,inserted});
 f.push(F(1,'初始页框为空；仅统计页号引用，不模拟脏页写回与真实磁盘延迟。',snap()));
 for(i=0;i<refs.length;i++){const page=refs[i];slot=frames.indexOf(page);if(slot>=0){hit++;used[slot]=i;result='命中';f.push(F(3,'页 '+page+' 已驻留，命中；更新最近访问时间。',snap()));continue}
 faults++;result='缺页';slot=frames.indexOf(null);if(slot<0){if(mode==='FIFO')slot=inserted.indexOf(Math.min(...inserted));else if(mode==='LRU')slot=used.indexOf(Math.min(...used));else{const next=frames.map(p=>{const at=refs.indexOf(p,i+1);return at===-1?Infinity:at});slot=next.indexOf(Math.max(...next))}f.push(F(5,'缺页：'+mode+' 选择页框 '+slot+'，淘汰页 '+frames[slot]+'。',snap()))}
 frames[slot]=page;used[slot]=inserted[slot]=i;result='装入';f.push(F(6,'装入页 '+page+' 到页框 '+slot+'，缺页累计 '+faults+'。',snap()))}
 return f;
 }),
 congestion:mk([S('events','每 RTT 事件（OK,TIMEOUT,DUP）','OK,OK,OK,OK,DUP,OK,OK,TIMEOUT,OK,OK'),S('threshold','初始 ssthresh（MSS）','8')],v=>{
 const ev=String(v.events).toUpperCase().split(/[,，\s]+/).filter(Boolean);if(!ev.length||ev.length>20||ev.some(x=>!['OK','TIMEOUT','DUP'].includes(x)))throw Error('事件仅支持 OK、TIMEOUT、DUP；最多 20');let threshold=I(v.threshold,2,64,'阈值'),cwnd=1,history=[{round:0,cwnd,threshold,event:'初始'}],round=0,phase='慢启动',f=[];
 const snap=()=>({kind:'congestion',history,cwnd,threshold,round,phase});f.push(F(1,'教学版 Reno：每 RTT 聚合更新，cwnd 以 MSS 为单位；DUP 表示三次重复 ACK 并完成快速恢复。',snap()));
 for(const event of ev){round++;if(event==='TIMEOUT'){threshold=Math.max(Math.floor(cwnd/2),2);cwnd=1;phase='超时 · 慢启动';history.push({round,cwnd,threshold,event});f.push(F(3,'超时：ssthresh = max(旧 cwnd/2, 2)，cwnd 回到 1 MSS。',snap()))}else if(event==='DUP'){threshold=Math.max(Math.floor(cwnd/2),2);cwnd=threshold;phase='快速重传/恢复结束';history.push({round,cwnd,threshold,event});f.push(F(5,'三次重复 ACK：降低阈值；快速恢复结束时 cwnd 回到 ssthresh（省略恢复内 ACK 膨胀）。',snap()))}else if(cwnd<threshold){cwnd=Math.min(cwnd*2,threshold);phase='慢启动';history.push({round,cwnd,threshold,event});f.push(F(7,'未达阈值：慢启动每 RTT 近似翻倍，教学模型在阈值处切换。',snap()))}else{cwnd++;phase='拥塞避免';history.push({round,cwnd,threshold,event});f.push(F(9,'达到阈值：拥塞避免每 RTT 约增长 1 MSS。',snap()))}}
 return f;
 }),
 recursion:mk([S('n','阶乘 n（0–12）','5')],v=>{
 const n=I(v.n,0,12,'n'),stack=[],f=[];let result=null;
 function snap(){return {kind:'stack',stack,result,n}}
 f.push(F(1,'递归计算 n!，先保存调用参数，直到基例。',snap()));
 function fact(x){stack.push({x,value:null});f.push(F(2,'调用 fact('+x+')，压栈。',snap()));let ans;if(x===0){ans=1;stack.at(-1).value=1;f.push(F(3,'基例 0! = 1，停止继续递归。',snap()))}else{ans=x*fact(x-1);stack.at(-1).value=ans;f.push(F(5,x+' × '+(ans/x)+' = '+ans+'。',snap()))}stack.pop();result=ans;f.push(F(6,'返回 '+ans+'，栈帧弹出。',snap()));return ans}fact(n);return f;
 }),
 merge:mk([S('values','待排序整数','8,3,5,1,7,2,4')],v=>{
 const a=A(v.values,-99,99,12),f=[];let l=0,r=a.length-1,m=-1,temp=[],active=[];
 const snap=()=>({kind:'array',a,active,temp,label:'当前区间 ['+l+','+r+']',detail:'合并缓冲区：'+temp.join(', ')});
 f.push(F(1,'归并排序：递归拆分，再把两个有序序列归并。',snap()));
 function sort(L,R){l=L;r=R;active=Array.from({length:R-L+1},(_,i)=>L+i);temp=[];if(L>=R){f.push(F(2,'长度 1，无需排序。',snap()));return}m=Math.floor((L+R)/2);const mid=m;f.push(F(3,'拆分为 ['+L+','+mid+'] 和 ['+(mid+1)+','+R+']。',snap()));sort(L,mid);sort(mid+1,R);l=L;r=R;let i=L,j=mid+1;temp=[];while(i<=mid||j<=R){active=[...(i<=mid?[i]:[]),...(j<=R?[j]:[])];if(j>R||i<=mid&&a[i]<=a[j])temp.push(a[i++]);else temp.push(a[j++]);f.push(F(7,'选择两段当前较小元素，放入合并缓冲区。',snap()))}for(let k=0;k<temp.length;k++)a[L+k]=temp[k];active=Array.from({length:R-L+1},(_,i)=>L+i);f.push(F(8,'有序缓冲区写回位置 '+L+'–'+R+'。',snap()))}sort(0,a.length-1);return f;
 }),
 greedy:mk([S('intervals','起点:终点（半开区间）','1:4,3:5,0:6,5:7,8:9,5:9')],v=>{
 let a=String(v.intervals).split(/[,，\s]+/).filter(Boolean).map((x,i)=>{let [l,r,...rest]=x.split(':');if(rest.length||r===undefined)throw Error('格式 起点:终点');l=I(l,0,99,'起点');r=I(r,1,100,'终点');if(l>=r)throw Error('起点须小于终点');return {id:i+1,l,r}});if(!a.length||a.length>12)throw Error('最多 12 个区间');a.sort((x,y)=>x.r-y.r||x.l-y.l);let f=[],chosen=[],last=-1,idx=-1;
 const snap=()=>({kind:'intervals',a,chosen,last,idx});f.push(F(1,'按结束时刻升序排列。同一结束时刻顺序不影响最优数量。',snap()));
 for(idx=0;idx<a.length;idx++){let x=a[idx];if(x.l>=last){chosen.push(x.id);last=x.r;f.push(F(4,'选择 ['+x.l+','+x.r+')：与上个区间不重叠，且尽早结束。',snap()))}else f.push(F(3,'跳过 ['+x.l+','+x.r+')：起点早于已选区间结束时刻 '+last+'。',snap()))}return f;
 }),
 window:mk([S('values','非负整数序列','2,1,3,1,1,4,2'),S('limit','和上限 K','5')],v=>{
 const a=A(v.values,0,99,18),k=I(v.limit,0,300,'K');let l=0,r=-1,sum=0,best=0,f=[];
 const snap=()=>({kind:'array',a,active:Array.from({length:Math.max(0,r-l+1)},(_,i)=>l+i),label:'窗口 ['+l+','+r+']',detail:'sum = '+sum+' · K = '+k+' · 最长 = '+best, l,r,sum,best});
 f.push(F(1,'维护连续窗口的和与左右下标。非负数保证右扩不会使和变小。',snap()));
 for(r=0;r<a.length;r++){sum+=a[r];f.push(F(3,'右端加入 '+a[r]+'，sum='+sum+'。',snap()));while(sum>k&&l<=r){sum-=a[l++];f.push(F(5,'超过 K，左端移除直到窗口合法，sum='+sum+'。',snap()))}best=Math.max(best,r-l+1);f.push(F(6,'当前窗口合法，更新最长长度为 '+best+'。',snap()))}return f;
 }),
 prefix:mk([S('values','整数序列','3,-1,4,2,5'),S('l','左端下标','1'),S('r','右端下标','3')],v=>{
 const a=A(v.values,-99,99,18),l=I(v.l,0,a.length-1,'l'),r=I(v.r,l,a.length-1,'r');let prefix=[0],active=[],result=null,f=[];
 const snap=()=>({kind:'prefix',a,prefix,active,l,r,result});
 f.push(F(1,'p[0]=0；p[i] 表示前 i 个元素之和。',snap()));
 for(let i=0;i<a.length;i++){prefix.push(prefix[i]+a[i]);active=[i];f.push(F(3,'p['+(i+1)+']=p['+i+']+a['+i+']='+prefix[i+1]+'。',snap()))}
 result=prefix[r+1]-prefix[l];active=Array.from({length:r-l+1},(_,i)=>l+i);f.push(F(5,'区间和 p[r+1]−p[l]='+prefix[r+1]+'−'+prefix[l]+'='+result+'。',snap()));return f;
 }),
 backtrack:mk([S('values','不同整数（最多 5 个）','1,2,3')],v=>{
 const a=A(v.values,-99,99,5);if(new Set(a).size!==a.length)throw Error('本实验要求不同整数');let chosen=[],results=[],idx=-1,f=[];
 const snap=()=>({kind:'subsets',a,chosen,results,idx});
 f.push(F(1,'枚举所有子集：对于每个位置分别选择不选、选择两条分支。',snap()));
 function dfs(i){idx=i;if(i===a.length){results.push([...chosen]);f.push(F(3,'到达叶节点，记录子集 {'+chosen.join(',')+'}。',snap()));return}f.push(F(5,'先不选 '+a[i]+'，继续下一位。',snap()));dfs(i+1);idx=i;chosen.push(a[i]);f.push(F(6,'选择 '+a[i]+'，加入当前路径。',snap()));dfs(i+1);idx=i;chosen.pop();f.push(F(8,'撤销选择，恢复父调用状态。',snap()))}dfs(0);return f;
 }),
 dsu:mk([S('n','元素数（2–10）','6'),S('pairs','合并对（a-b）','0-1,2-3,1-2,4-5,3-5')],v=>{
 const n=I(v.n,2,10,'n'),pairs=String(v.pairs).split(/[,，\s]+/).filter(Boolean).map(x=>{let [a,b,...rest]=x.split('-');if(rest.length||b===undefined)throw Error('格式 a-b');return [I(a,0,n-1,'a'),I(b,0,n-1,'b')]});if(!pairs.length||pairs.length>16)throw Error('请输入 1–16 对');let parent=Array.from({length:n},(_,i)=>i),size=Array(n).fill(1),active=[],components=n,f=[];
 const snap=()=>({kind:'dsu',parent,size,active,components});
 const find=x=>{if(parent[x]!==x){const root=find(parent[x]);parent[x]=root;active=[x,root];f.push(F(2,'路径压缩：parent['+x+']='+root+'。',snap()))}return parent[x]};
 f.push(F(1,'每个元素自成一棵树，代表元等于自己。',snap()));
 for(let [a,b] of pairs){let x=find(a),y=find(b);active=[x,y];f.push(F(4,'find('+a+')='+x+'，find('+b+')='+y+'。',snap()));if(x===y){f.push(F(5,'已在同一集合，无需合并。',snap()));continue}if(size[x]<size[y])[x,y]=[y,x];parent[y]=x;size[x]+=size[y];components--;f.push(F(7,'按大小合并：较小树根 '+y+' 指向 '+x+'；集合数 '+components+'。',snap()))}return f;
 }),
 dfs:mk([S('edges','无向边（A-B）','A-B,A-C,B-D,B-E,C-F,E-F'),S('start','起点','A')],v=>{
 const graph=parseGraph(v.edges,v.start,false),{verts,edges,start,adj}=graph,seen=[],stack=[],order=[],f=[];let current=null;
 const snap=()=>({kind:'graph',verts,edges,seen,stack,order,current});
 f.push(F(1,'深度优先搜索：沿尚未访问的邻边深入，回溯后继续。',snap()));
 function dfs(u){seen.push(u);order.push(u);stack.push(u);current=u;f.push(F(3,'首次访问 '+u+'，标记并压入调用栈。',snap()));for(const [w] of adj[u]){if(!seen.includes(w)){f.push(F(5,'沿 '+u+'→'+w+' 深入未访问节点。',snap()));dfs(w)}else {current=u;f.push(F(4,'邻点 '+w+' 已访问，跳过。',snap()))}}stack.pop();current=stack.at(-1)??null;f.push(F(6,'节点 '+u+' 的邻点处理完，回溯。',snap()))}dfs(start);return f;
 }),
 shortest:mk([S('edges','无向带权边（A-B:4）','A-B:4,A-C:1,C-B:2,B-D:1,C-D:5'),S('start','起点','A')],v=>{
 const {verts,edges,start,adj}=parseGraph(v.edges,v.start,true),dist=Object.fromEntries(verts.map(x=>[x,null])),prev={},settled=[],f=[];let current=null,active=null;dist[start]=0;
 const snap=()=>({kind:'dijkstra',verts,edges,dist,prev,settled,current,active});
 f.push(F(1,'初始化起点距离为 0，其余为∞；非负权使已确定的最短距离不会再变小。',snap()));
 while(true){current=null;for(const x of verts){if(!settled.includes(x)&&dist[x]!==null&&(current===null||dist[x]<dist[current]))current=x}if(current===null)break;settled.push(current);active=null;f.push(F(3,'取尚未确定且距离最小顶点 '+current+'，确定其距离 '+dist[current]+'。',snap()));for(const [w,cost] of adj[current]){if(settled.includes(w))continue;active=w;const alt=dist[current]+cost;if(dist[w]===null||alt<dist[w]){dist[w]=alt;prev[w]=current;f.push(F(5,'松弛 '+current+'→'+w+'：更新距离为 '+alt+'。',snap()))}else f.push(F(4,'候选距离 '+alt+' 不优于现有 '+dist[w]+'，保持不变。',snap()))}}
 current=null;active=null;f.push(F(7,'所有从起点可达的顶点已确定；不可达保留∞。',snap()));return f;
 })
};
function parseGraph(input,startInput,weighted){
 const vals=String(input).trim().split(/[,，\s]+/).filter(Boolean),start=String(startInput).trim().toUpperCase();if(!/^[A-Z]$/.test(start)||vals.length>18)throw Error('起点为单个英文字母，最多 18 条边');const adj={[start]:[]},edges=[];
 for(const e of vals){const m=e.toUpperCase().match(weighted?/^([A-Z])-([A-Z]):(\d+)$/:/^([A-Z])-([A-Z])$/);if(!m||m[1]===m[2])throw Error('边格式不正确，不能自环');let [,a,b,w]=m,c=weighted?I(w,0,99,'边权'):1;adj[a]??=[];adj[b]??=[];if(adj[a].some(([x])=>x===b))throw Error('请勿输入重复边');adj[a].push([b,c]);adj[b].push([a,c]);edges.push([a,b,c])}const verts=Object.keys(adj).sort();if(verts.length>9)throw Error('最多 9 个顶点');return {verts,edges,start,adj};
}
const e=s=>String(s??'—').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const row=(name,val)=>'<div class="extra-stat"><small>'+e(name)+'</small><b>'+e(val)+'</b></div>';
const arr=(a,active=[],done=[])=>'<div class="extra-array">'+a.map((x,i)=>'<div class="extra-cell '+(active.includes(i)?'active ':'')+(done.includes(i)?'done':'')+'"><b>'+e(x??'空')+'</b><small>'+i+'</small></div>').join('')+'</div>';
const queue=(a)=>'<div class="extra-pills">'+(a.length?a.map(x=>'<span>'+e(x)+'</span>').join(''):'<small>空</small>')+'</div>';
const stat=(...items)=>'<div class="extra-stats">'+items.join('')+'</div>';
function table(headers,rows){return '<div class="extra-table-wrap"><table class="extra-table"><thead><tr>'+headers.map(x=>'<th>'+e(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+e(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'}
function graph(s){
 const pos=Object.fromEntries(s.verts.map((v,i)=>{let a=-Math.PI/2+2*Math.PI*i/s.verts.length;return [v,[180+115*Math.cos(a),125+93*Math.sin(a)]]}));
 let edges=s.edges.map(([a,b,w])=>{let [x,y]=pos[a],[xx,yy]=pos[b];return '<line x1="'+x+'" y1="'+y+'" x2="'+xx+'" y2="'+yy+'" class="bfs-edge '+(s.current&&s.active&&(a===s.current&&b===s.active||b===s.current&&a===s.active)?'current':'')+'"/>'+(s.kind==='dijkstra'?'<text class="svg-small" x="'+((x+xx)/2)+'" y="'+((y+yy)/2-5)+'">'+w+'</text>':'')}).join('');
 let nodes=s.verts.map(v=>{let [x,y]=pos[v],cl=v===s.current?'active':(s.settled||s.seen).includes(v)?'visited':v===s.active?'queued':'';return '<g class="bfs-node '+cl+'"><circle cx="'+x+'" cy="'+y+'" r="18"/><text x="'+x+'" y="'+(y+5)+'" class="svg-label">'+v+'</text>'+(s.kind==='dijkstra'?'<text class="svg-small" x="'+x+'" y="'+(y+34)+'">'+(s.dist[v]??'∞')+'</text>':'')+'</g>'}).join('');
 return '<svg class="sim-svg" viewBox="0 0 360 258" aria-label="图状态">'+edges+nodes+'</svg>';
}
export function renderExtra(id,s){
 if(!s?.kind)return null;
 switch(s.kind){
 case 'tree':{const depth=Math.floor(Math.log2(s.a.length)),pos=i=>{let d=Math.floor(Math.log2(i+1)),k=i-(2**d-1);return [(k+.5)*360/(2**d),30+d*55]},svg=s.a.map((v,i)=>{if(v===null||i===0)return '';let [x,y]=pos(i),[px,py]=pos((i-1)>>1);return '<line class="bfs-edge" x1="'+px+'" y1="'+py+'" x2="'+x+'" y2="'+y+'"/>'}).join('')+s.a.map((v,i)=>{if(v===null)return '';let [x,y]=pos(i);return '<g class="bfs-node '+(s.active===i?'active':s.visited.includes(i)?'visited':'')+'"><circle cx="'+x+'" cy="'+y+'" r="17"/><text x="'+x+'" y="'+(y+5)+'" class="svg-label">'+v+'</text></g>'}).join('');return '<svg class="sim-svg" viewBox="0 0 360 '+(Math.max(depth,1)*55+65)+'">'+svg+'</svg><small>调用栈（栈顶在末尾）</small>'+queue(s.stack.map(i=>s.a[i]))+'<small>访问序列</small>'+queue(s.order)}
 case 'hash':return arr(s.table,[s.i])+stat(row('当前键',s.key),row('冲突次数',s.collisions),row('结果',s.status));
 case 'cpu':return '<div class="extra-cpu">'+stat(row('PC',s.pc),row('IR',s.ir),row('ACC',s.acc),row('MAR',s.mar),row('MDR',s.mdr),row('阶段',s.phase))+'<small>指令存储器</small>'+table(['地址','指令'],s.program.map((p,i)=>[(s.active===i?'▶ ':'')+i,p]))+'<small>数据存储器</small>'+arr(s.mem,s.mar===null?[]:[s.mar])+'</div>';
 case 'schedule':{const total=Math.max(1,s.time);return '<div class="gantt">'+s.timeline.map(t=>'<div style="flex:'+Math.max(.01,t.to-t.from)+'" data-id="'+e(t.id)+'" title="'+t.from+'–'+t.to+'"><b>'+e(t.id)+'</b><small>'+t.from+'–'+t.to+'</small></div>').join('')+'</div>'+stat(row('当前时刻',s.time),row('运行',s.current??'—'),row('时间片',s.q))+'<small>就绪队列</small>'+queue(s.ready)+table(['进程','到达','剩余','周转','等待'],s.jobs.map(j=>[j.id,j.a,j.rem,j.done===null?'—':j.done-j.a,j.done===null?'—':j.done-j.a-j.b]))}
 case 'pages':return '<small>访问序列</small>'+arr(s.refs,[s.i])+'<small>物理页框</small>'+arr(s.frames,[s.slot])+stat(row('策略',s.mode),row('缺页',s.faults),row('命中',s.hit),row('当前状态',s.result));
 case 'congestion':{let width=360,height=205,max=Math.max(2,...s.history.map(h=>Math.max(h.cwnd,h.threshold))),x=i=>25+i*310/Math.max(1,s.history.length-1),y=v=>170-v/max*143;let points=s.history.map((h,i)=>x(i)+','+y(h.cwnd)).join(' '),threshold=s.history.map((h,i)=>x(i)+','+y(h.threshold)).join(' ');return '<svg class="sim-svg" viewBox="0 0 360 205"><path class="bfs-edge" d="M25 17V170H340"/><polyline points="'+threshold+'" fill="none" stroke="#b87539" stroke-dasharray="5 3"/><polyline points="'+points+'" fill="none" stroke="var(--brand)" stroke-width="3"/>'+s.history.map((h,i)=>'<circle cx="'+x(i)+'" cy="'+y(h.cwnd)+'" r="4" fill="var(--brand)"/><text class="svg-small" x="'+x(i)+'" y="'+(y(h.cwnd)-8)+'">'+h.cwnd+'</text><text class="svg-small" x="'+x(i)+'" y="186">'+h.round+'</text>').join('')+'<text class="svg-small" x="180" y="200">RTT · 蓝线 cwnd / 虚线 ssthresh</text></svg>'+stat(row('cwnd / MSS',s.cwnd),row('ssthresh',s.threshold),row('阶段',s.phase))}
 case 'stack':return '<div class="stack-frames">'+(s.stack.length?[...s.stack].reverse().map(x=>'<div>fact('+x.x+') <b>'+e(x.value??'等待返回')+'</b></div>').join(''):'<small>调用栈为空</small>')+'</div>'+stat(row('最近返回值',s.result));
 case 'array':return arr(s.a,s.active)+stat(row(s.label,s.detail))+(s.temp?.length?'<small>合并缓冲区</small>'+queue(s.temp):'');
 case 'intervals':return '<div class="interval-chart">'+s.a.map((x,i)=>'<div class="interval-row"><small>['+x.l+','+x.r+')</small><div class="interval-track"><i class="'+(s.chosen.includes(x.id)?'chosen ':'')+(i===s.idx?'active':'')+'" style="left:'+(x.l/Math.max(...s.a.map(a=>a.r))*100)+'%;width:'+((x.r-x.l)/Math.max(...s.a.map(a=>a.r))*100)+'%"></i></div></div>').join('')+'</div>'+stat(row('已选数量',s.chosen.length),row('最晚结束',s.last));
 case 'prefix':return '<small>原数组</small>'+arr(s.a,s.active)+'<small>前缀和 p</small>'+arr(s.prefix,s.result===null?[s.prefix.length-1]:[s.l,s.r+1])+stat(row('区间 ['+s.l+','+s.r+']',s.result));
 case 'subsets':return arr(s.a,[s.idx])+'<small>当前路径</small>'+queue(s.chosen)+'<small>已找到 '+s.results.length+' 个子集</small>'+queue(s.results.map(a=>'{'+a.join(',')+'}'));
 case 'dsu':return table(['元素','parent','根大小（仅根有效）'],s.parent.map((x,i)=>[(s.active.includes(i)?'▶ ':'')+i,x,x===i?s.size[i]:'—']))+stat(row('集合数',s.components));
 case 'graph':return graph(s)+'<small>调用栈</small>'+queue(s.stack)+'<small>访问顺序</small>'+queue(s.order);
 case 'dijkstra':return graph(s)+table(['顶点','最短距离估计','前驱','已确定'],s.verts.map(x=>[x,s.dist[x]??'∞',s.prev[x]??'—',s.settled.includes(x)?'是':'否']));
 default:return null;
 }
}
