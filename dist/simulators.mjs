import {avlModel,renderAvl} from './avl.mjs';
import {sortModels,sortVisual} from './sorts.mjs';
import {v31Simulators,renderV31,pointerAddresses,pointerTarget} from './simulators-v31.mjs';
import {v3Simulators,renderV3} from './simulators-v3.mjs';
import {extraSimulators,renderExtra} from './simulators-extra.mjs';
// Each simulator is a pure, deterministic step generator plus a reusable renderer.
// A step is immutable: { line, note, state, ... }; UI handles history and playback.
const frame=(line,note,state)=>({line,note,state:JSON.parse(JSON.stringify(state))});
const field=(key,label,value,placeholder='')=>({key,label,value,placeholder});
const number=(s,min,max,name)=>{if(String(s).trim()===''||!Number.isInteger(Number(s))||Number(s)<min||Number(s)>max)throw Error(name+'必须是 '+min+' 至 '+max+' 的整数');return Number(s)};
const list=(s,min=-99,max=99,limit=14)=>{const a=String(s).trim().split(/[,，\s]+/).filter(Boolean).map(x=>number(x,min,max,'元素'));if(!a.length||a.length>limit)throw Error('请输入 1–'+limit+' 个整数（逗号分隔）');return a};
const sorted=a=>{if(a.some((x,i)=>i>0&&x<a[i-1]))throw Error('请输入非降序数组');return a};
import {models33,visual33} from './simulators33.mjs';
export const simulators={
 avl:avlModel,...models33,...sortModels,
 ...extraSimulators,
 ...v3Simulators,
 ...v31Simulators,
 pointer:{fields:[field('a','a 的初值','10'),field('b','b 的初值','20')],build(v){
 const a=number(v.a,-999,999,'a'),b=number(v.b,-999,999,'b');let s={a,b,p:null,value:null,active:null,addresses:pointerAddresses};
 return [frame(1,'在教学模型的内存中创建两个 int 对象。地址仅用于示意。',s),
 frame(2,'&a 获得 a 的地址；p 保存该地址，不是 a 的值。',{...s,p:'a',active:'a'}),
 frame(3,'*p 读取 p 指向的对象，value 得到 a 的值 '+a+'。',{...s,p:'a',value:a,active:'a'}),
 frame(4,'通过 *p 写入，把 a 修改为 '+(a+5)+'；p 保存的地址不变。',{...s,p:'a',a:a+5,value:a,active:'a'}),
 frame(5,'修改 p 本身，让 p 指向 b。a 的值仍为 '+(a+5)+'。',{...s,p:'b',a:a+5,value:a,active:'b'}),
 frame(6,'再次解引用读取 b，value 变成 '+b+'。',{...s,p:'b',a:a+5,value:b,active:'b'})];
 }},
 linked:{fields:[field('values','节点值','10,20,30'),field('pos','插入前驱下标（从 0 开始）','1'),field('insert','新节点值','99')],build(v){
 const a=list(v.values,-99,99,6),pos=number(v.pos,0,a.length-1,'前驱下标'),val=number(v.insert,-99,99,'新节点值');let s={a,p:null,pos,newNode:null,stage:0};let f=[frame(1,'head 指向第一个节点，每个 next 保存后继地址。',s)];
 s={...s,p:0};f.push(frame(3,'令 p = head，开始寻找插入位置的前驱。',s));
 for(let i=1;i<=pos;i++){s={...s,p:i};f.push(frame(5,'p = p->next：沿 next 移动到下标 '+i+'。',s))}
 s={...s,newNode:val,stage:1};f.push(frame(6,'创建 q，其 next 先指向 p 的原后继（或 nullptr）。',s));
 s={...s,stage:2};f.push(frame(7,'令 p->next = q。新节点接入链表，原后继保留。',s));return f;
 }},
 cache:{fields:[field('addresses','访问字节地址（0–255）','0,1,16,0,4,5,20')],build(v){
 let a=list(v.addresses,0,255,16),s={rows:[null,null,null,null],addresses:a,at:-1,index:null,tag:null,block:null,offset:null,result:null,hits:0,misses:0};let f=[frame(1,'空 Cache：4 个缓存行，块大小 4 字节。所有有效位为 0。',s)];
 a.forEach((addr,i)=>{const block=Math.floor(addr/4),index=block%4,tag=Math.floor(block/4),offset=addr%4; s={...s,at:i,index,tag,block,offset,result:null};f.push(frame(4,'地址 '+addr+' → 块 '+block+'，行 '+index+'，tag '+tag+'，偏移 '+offset+'。',s));
 const hit=s.rows[index]===tag;const old=s.rows[index];s={...s,result:hit?'HIT':'MISS',hits:s.hits+(hit?1:0),misses:s.misses+(hit?0:1)};f.push(frame(5,hit?'有效位和 tag 匹配：命中，直接读取缓存。':old===null?'当前行无效：冷/空行未命中。':'tag 不匹配：映射到同一行，原 tag '+old+' 需要替换。',s));
 if(!hit){s.rows=[...s.rows];s.rows[index]=tag;f.push(frame(8,'从主存装入块 '+block+'（字节 '+(block*4)+'–'+(block*4+3)+'），更新行 '+index+'。',s))}
 });return f;
 }},
 virtual:{fields:[field('va','虚拟地址（0–1023）','300')],build(v){
 let va=number(v.va,0,1023,'虚拟地址'),vpn=Math.floor(va/256),offset=va%256,table=[3,5,-1,1],pfn=table[vpn];let s={va,vpn:null,offset:null,table,pfn:null,pa:null,phase:0};
 return [frame(1,'输入虚拟地址 '+va+'，页大小为 256 B，模拟页表包含 4 项。',s),
 frame(3,'拆分地址：VPN = '+vpn+'，页内偏移 = '+offset+'（低 8 位）。',{...s,vpn,offset,phase:1}),
 frame(5,'查页表第 '+vpn+' 项，'+(pfn<0?'发现该页未驻留。':'得到物理页框号 '+pfn+'。'),{...s,vpn,offset,pfn,phase:2}),
 pfn<0?frame(7,'触发缺页异常，处理权交给操作系统；该次翻译尚无物理地址。',{...s,vpn,offset,pfn,phase:3}):frame(9,'页框号乘页大小，再加原偏移：'+pfn+' × 256 + '+offset+' = '+(pfn*256+offset)+'。',{...s,vpn,offset,pfn,pa:pfn*256+offset,phase:3})];
 }},
 tcp:{fields:[field('x','客户端初始 seq','100'),field('y','服务端初始 seq','500')],build(v){
 const x=number(v.x,0,999999,'客户端序号'),y=number(v.y,0,999999,'服务端序号');let s={x,y,at:0,client:'CLOSED',server:'LISTEN'};
 return [frame(1,'服务端已进入 LISTEN 状态，客户端准备主动连接。',s),frame(3,'客户端发送 SYN，seq='+x+'，进入 SYN-SENT。',{...s,at:1,client:'SYN-SENT'}),frame(5,'服务端收到 SYN，回复 SYN+ACK：seq='+y+'，ack='+(x+1)+'，进入 SYN-RECEIVED。',{...s,at:2,client:'SYN-SENT',server:'SYN-RECEIVED'}),frame(7,'客户端确认服务端的 SYN：seq='+(x+1)+'，ack='+(y+1)+'。最后 ACK 到达后，双方均进入 ESTABLISHED。',{...s,at:3,client:'ESTABLISHED',server:'ESTABLISHED'})];
 }},
 binary:{fields:[field('values','有序数组','2,5,8,12,16,23,38'),field('target','目标','23')],build(v){
 const a=sorted(list(v.values)),target=number(v.target,-99,99,'目标');let l=0,r=a.length-1,s={a,l,r,mid:null,found:null,target},f=[frame(2,'初始化闭区间 [0, '+r+']，目标 '+target+'。',s)];
 while(l<=r){const mid=l+Math.floor((r-l)/2);s={...s,l,r,mid};f.push(frame(4,'计算 mid = '+mid+'，a[mid] = '+a[mid]+'。',s));
 if(a[mid]===target){f.push(frame(5,'命中！返回下标 '+mid+'。',{...s,found:mid}));return f}
 if(a[mid]<target){l=mid+1;f.push(frame(6,'中点值小于目标，舍弃左半及中点；令 l = '+l+'。',{...s,l,r,mid:null}))}
 else {r=mid-1;f.push(frame(7,'中点值大于目标，舍弃右半及中点；令 r = '+r+'。',{...s,l,r,mid:null}))}
 }f.push(frame(9,'候选区间已空，返回 -1（不存在）。',{...s,l,r,mid:null,found:-1}));return f;
 }},
 bubble:{fields:[field('values','待排序数组','7,3,9,2,6,1,5')],build(v){
 let a=list(v.values,-99,99,12);let f=[frame(2,'初始序列：已排序区为空。',{a,i:0,j:null,sorted:0,comp:0,swaps:0})];let comp=0,swaps=0,n=a.length,done=0;
 for(let i=0;i<n-1;i++){let changed=false;for(let j=0;j<n-1-i;j++){comp++;f.push(frame(6,'比较 a['+j+']='+a[j]+' 和 a['+(j+1)+']='+a[j+1]+'。',{a,i,j,sorted:i,comp,swaps}));
 if(a[j]>a[j+1]){[a[j],a[j+1]]=[a[j+1],a[j]];swaps++;changed=true;f.push(frame(7,'左边更大，交换相邻元素。',{a,i,j,sorted:i,comp,swaps}))}
 }done=i+1;f.push(frame(10,'第 '+(i+1)+' 轮结束，右侧 '+done+' 个元素已就位。',{a,i,j:null,sorted:done,comp,swaps}));if(!changed){f.push(frame(11,'整轮无交换，提前终止：所有元素已排序。',{a,i,j:null,sorted:n,comp,swaps}));return f}}
 f.push(frame(12,'排序完成。共比较 '+comp+' 次，交换 '+swaps+' 次。',{a,i:done,j:null,sorted:n,comp,swaps}));return f;
 }},
 bfs:{fields:[field('edges','无向边（如 A-B,A-C）','A-B,A-C,B-D,B-E,C-F,E-F'),field('start','起点','A')],build(v){
 const raw=String(v.edges).trim().split(/[,，\s]+/).filter(Boolean);if(raw.length>15)throw Error('最多输入 15 条边');
 let start=String(v.start).trim().toUpperCase();if(!/^[A-Z]$/.test(start))throw Error('起点必须是单个英文字母');
 let g={[start]:[]},edges=[];for(const item of raw){let m=item.toUpperCase().match(/^([A-Z])-([A-Z])$/);if(!m||m[1]===m[2])throw Error('边格式应为 A-B，且不能自环');let [,a,b]=m;g[a]??=[];g[b]??=[];if(!g[a].includes(b)){g[a].push(b);g[b].push(a);edges.push([a,b])}}
 let verts=Object.keys(g).sort();if(verts.length>9)throw Error('最多 9 个顶点');let queue=[],seen=[],order=[],distance={},current=null,next=null;const snapshot=()=>({verts,edges,queue,seen,order,current,next,distance,start});
 let f=[frame(3,'创建空队列与 visited 标记（灰色顶点尚未发现）。',snapshot())];queue.push(start);seen.push(start);distance[start]=0;f.push(frame(4,'起点 '+start+' 标记为已发现，入队，距离为 0。',snapshot()));
 while(queue.length){current=queue.shift();order.push(current);next=null;f.push(frame(6,'队首 '+current+' 出队，开始检查它的邻接顶点。',snapshot()));
 for(const u of g[current]){next=u;if(seen.includes(u)){f.push(frame(8,'邻接顶点 '+u+' 已被发现，跳过。',snapshot()));continue}seen.push(u);distance[u]=distance[current]+1;queue.push(u);f.push(frame(10,'发现 '+u+'，标记并入队；距离 '+distance[u]+'。',snapshot()))}}
 current=null;next=null;f.push(frame(12,'队列为空，遍历结束：'+order.join(' → ')+'。',snapshot()));return f;
 }},
 'two-pointer':{fields:[field('values','有序数组','1,3,4,6,9,11'),field('target','目标和','10')],build(v){
 const a=sorted(list(v.values)),target=number(v.target,-198,198,'目标和');let i=0,j=a.length-1,f=[frame(2,'左指针 i 与右指针 j 从两端开始。',{a,i,j,target,sum:null,found:null})];
 while(i<j){let sum=a[i]+a[j];f.push(frame(4,'a[i]+a[j] = '+sum+'，目标 '+target+'。',{a,i,j,target,sum,found:null}));if(sum===target){f.push(frame(5,'找到匹配下标 '+i+' 与 '+j+'。',{a,i,j,target,sum,found:true}));return f}if(sum<target){i++;f.push(frame(6,'和太小，排除左端点，i 右移。',{a,i,j,target,sum:null,found:null}))}else{j--;f.push(frame(7,'和太大，排除右端点，j 左移。',{a,i,j,target,sum:null,found:null}))}}
 f.push(frame(9,'候选用尽，没有匹配的两数。',{a,i,j,target,sum:null,found:false}));return f;
 }},
 dp:{fields:[field('n','台阶数（0–40）','6')],build(v){
 let n=number(v.n,0,40,'台阶数'),a=Array(n+1).fill(null),f=[frame(2,'分配 dp 数组，每个状态表示方案数。',{a,i:null})];a[0]=1;f.push(frame(3,'dp[0]=1：一种空路径。',{a,i:0}));if(n>=1){a[1]=1;f.push(frame(4,'dp[1]=1：只有走一步。',{a,i:1}))}for(let i=2;i<=n;i++){a[i]=a[i-1]+a[i-2];f.push(frame(6,'dp['+i+'] = '+a[i-1]+' + '+a[i-2]+' = '+a[i]+'。',{a,i}))}f.push(frame(7,'返回 dp['+n+'] = '+a[n]+'。',{a,i:n}));return f;
 }},
 complexity:{fields:[field('n','输入规模 n（1–128）','8')],build(v){
 const n=number(v.n,1,128,'输入规模');let f=[];for(const size of [n,n*2,n*4]){let count=0;for(let m=size;m>0;m=Math.floor(m/2))count++;let base={n:size,scaleMax:(n*4)**2,linear:null,quadratic:null,logCount:null};f.push(frame(4,'n = '+size+'：一重循环执行 '+size+' 次。',{...base,linear:size}));f.push(frame(7,'两层循环各执行 '+size+' 次，基本操作共 '+size*size+' 次。',{...base,linear:size,quadratic:size*size}));f.push(frame(9,'反复整除 2 直到 0，只执行 '+count+' 次。注意增长速度的差别。',{...base,linear:size,quadratic:size*size,logCount:count}))}return f;
 }},
 enumeration:{fields:[field('values','任意数组','6,1,8,3,10'),field('target','目标','8')],build(v){
 const a=list(v.values),target=number(v.target,-99,99,'目标');let f=[frame(1,'初始化查找，从下标 0 开始。',{a,i:null,target,found:null})];for(let i=0;i<a.length;i++){f.push(frame(3,'比较 a['+i+'] = '+a[i]+' 与目标 '+target+'。',{a,i,target,found:a[i]===target?i:null}));if(a[i]===target)return f}f.push(frame(4,'所有候选均已排除，返回 -1。',{a,i:a.length,target,found:-1}));return f;
 }}
};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tag=(name,value,cls='')=>'<div class="sim-stat '+cls+'"><small>'+esc(name)+'</small><b>'+esc(value)+'</b></div>';
const stats=(...items)=>'<div class="sim-stats">'+items.join('')+'</div>';
const svg=(vb,b)=>'<svg class="sim-svg" viewBox="'+vb+'" xmlns="http://www.w3.org/2000/svg" aria-label="当前模拟状态">'+b+'</svg>';
const memoryBox=(x,y,w,h,top,value,active=false)=>'<g class="mem-cell '+(active?'active':'')+'"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="7"/><text x="'+(x+w/2)+'" y="'+(y+19)+'" class="svg-small">'+esc(top)+'</text><text x="'+(x+w/2)+'" y="'+(y+43)+'" class="svg-value">'+esc(value)+'</text></g>';
const arrow=(x1,y1,x2,y2,cls='')=>'<line class="sim-arrow '+cls+'" x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" marker-end="url(#sarrow)"/>';
const defs='<defs><marker id="sarrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7 Z" fill="var(--sim-accent)"/></marker></defs>';
function arrayView(s,mode){
 const a=s.a,selected=mode==='binary'?[s.mid]:mode==='bubble'?[s.j,s.j===null?null:s.j+1]:mode==='two-pointer'?[s.i,s.j]:[s.i];
 let items=a.map((v,i)=>{let cl=selected.includes(i)?'current':'';if(mode==='binary'&&(i<s.l||i>s.r))cl+=' faded';if(mode==='bubble'&&i>=a.length-s.sorted)cl+=' done';if(mode==='two-pointer'&&(i<s.i||i>s.j))cl+=' faded';if(mode==='enumeration'&&s.i!==null&&i<s.i)cl+=' faded';if((mode==='binary'||mode==='enumeration')&&s.found===i||mode==='two-pointer'&&s.found===true&&selected.includes(i))cl+=' done';if(mode==='dp'&&s.i!==null&&(i===s.i-1||i===s.i-2))cl+=' dependency'; let mark=mode==='binary'?[i===s.l?'L':'',i===s.mid?'M':'',i===s.r?'R':''].filter(Boolean).join('·'):mode==='two-pointer'?[i===s.i?'i':'',i===s.j?'j':''].filter(Boolean).join('·'):'';
 return '<div class="array-item '+cl+'"><span class="array-mark">'+mark+'</span><div class="array-value">'+(v===null?'—':esc(v))+'</div><small>'+i+'</small></div>'}).join('');
 return '<div class="array-grid '+(a.length>15?'compact-array':'')+'">'+items+'</div>';
}
export function renderVisual(id,s){
 if(id==='avl')return renderAvl(s);
 if(sortModels[id])return sortVisual(id,s);
 if(models33[id])return visual33(id,s);
 const v31=renderV31(id,s);if(v31)return v31;
 const v3=renderV3(id,s);if(v3)return v3;
 const extra=renderExtra(id,s);if(extra!==null)return extra;
 if(id==='pointer'){
 let b=defs+memoryBox(18,30,116,60,'a · '+s.addresses.a,s.a,s.active==='a')+memoryBox(186,30,116,60,'b · '+s.addresses.b,s.b,s.active==='b')+memoryBox(102,145,116,60,'p · '+s.addresses.p,pointerTarget(s),!!s.p);
 if(s.p)b+=arrow(160,145,s.p==='a'?76:244,95)+'<text x="160" y="126" class="svg-small">指向</text>';
 return svg('0 0 320 214',b)+stats(tag('p 保存的地址',pointerTarget(s)),tag('value',s.value??'—'),tag('*p',s.p?s[s.p]:'—'));
 }
 if(id==='linked'){
 const a=s.a.slice();if(s.stage===2)a.splice(s.pos+1,0,s.newNode);let w=Math.max(340,92*a.length+26),y=62,b=defs;const x=i=>18+92*i;
 b+='<text x="18" y="21" class="svg-small left">head</text>'+arrow(32,27,32,55);
 a.forEach((v,i)=>{const isNew=s.stage===2&&i===s.pos+1,original=s.stage===2&&i>s.pos+1?i-1:i;const address=isNew?'0x2000':'0x'+(4096+original*32).toString(16);b+=memoryBox(x(i),y,66,54,address,v,!isNew&&s.p===original||isNew);if(i<a.length-1)b+=arrow(x(i)+67,89,x(i+1)-3,89);else b+='<text x="'+(x(i)+78)+'" y="93" class="svg-small">∅</text>';});
 if(s.p!==null)b+='<text x="'+(x(s.p)+33)+'" y="140" class="svg-small">p</text>'+arrow(x(s.p)+33,134,x(s.p)+33,119);
 if(s.stage===1){const qx=x(s.pos);b+=memoryBox(qx,156,66,54,'q · 0x2000',s.newNode,true);if(s.pos<a.length-1)b+='<path d="M'+(qx+66)+' 183 Q '+(qx+125)+' 160 '+(x(s.pos+1)+33)+' 119" class="sim-arrow" fill="none" marker-end="url(#sarrow)"/>';else b+='<text x="'+(qx+84)+'" y="189" class="svg-small">∅</text>';}
 return '<div class="sim-scroll">'+svg('0 0 '+w+' 224',b)+'</div>'+stats(tag('前驱下标',s.p??'—'),tag('新节点',s.newNode??'—'),tag('节点数',a.length));
 }
 if(id==='cache'){
 return '<div class="access-strip">'+s.addresses.map((a,i)=>'<span class="'+(i===s.at?'current':i<s.at?'done':'')+'">'+a+'</span>').join('')+'</div>'+stats(tag('块 / 行',s.block===null?'—':s.block+' / '+s.index),tag('Tag / 偏移',s.tag===null?'—':s.tag+' / '+s.offset),tag('结果',s.result??'—',s.result==='HIT'?'good':s.result==='MISS'?'warn':''))+'<table class="mini-table"><thead><tr><th>行号</th><th>Valid</th><th>Tag</th><th>主存字节</th></tr></thead><tbody>'+s.rows.map((v,i)=>'<tr class="'+(s.index===i?'current':'')+'"><td>'+i+'</td><td>'+(v===null?0:1)+'</td><td>'+(v??'—')+'</td><td>'+(v===null?'—':((v*4+i)*4)+'–'+((v*4+i)*4+3))+'</td></tr>').join('')+'</tbody></table>'+stats(tag('命中',s.hits,'good'),tag('未命中',s.misses,'warn'),tag('命中率',(s.hits+s.misses)?Math.round(s.hits/(s.hits+s.misses)*100)+'%':'—'));
 }
 if(id==='virtual'){
 return '<div class="vm-address"><div><small>虚拟页号 VPN</small><b>'+(s.vpn??'—')+'</b></div><div><small>页内偏移</small><b>'+(s.offset??'—')+'</b></div></div><div class="vm-down">↓ 查询页表</div><table class="mini-table"><thead><tr><th>VPN</th><th>存在位</th><th>PFN</th></tr></thead><tbody>'+s.table.map((v,i)=>'<tr class="'+(s.vpn===i?'current':'')+'"><td>'+i+'</td><td>'+(v<0?'0':'1')+'</td><td>'+(v<0?'未驻留':v)+'</td></tr>').join('')+'</tbody></table><div class="vm-down">↓ 地址转换</div><div class="vm-address '+(s.pfn===-1?'fault':'')+'"><div><small>物理地址</small><b>'+(s.pa??(s.pfn===-1&&s.phase===3?'缺页异常':'—'))+'</b></div><div><small>页内偏移不变</small><b>'+(s.pa!==null?s.offset:'—')+'</b></div></div>';
 }
 if(id==='tcp'){
 const msg=[['SYN','seq='+s.x],['SYN + ACK','seq='+s.y+' · ack='+(s.x+1)],['ACK','seq='+(s.x+1)+' · ack='+(s.y+1)]];let b=defs+'<text x="57" y="23" class="svg-label">客户端</text><text x="263" y="23" class="svg-label">服务端</text><path d="M57 35V217 M263 35V217" class="lifeline"/>';
 msg.forEach(([a,t],i)=>{let y=56+i*56,visible=s.at>i,rev=i===1,cl=visible?'':'inactive';b+='<g class="'+cl+'">'+arrow(rev?263:57,y,rev?57:263,y+17)+'<text x="160" y="'+(y-5)+'" class="svg-label">'+a+'</text><text x="160" y="'+(y+32)+'" class="svg-small">'+t+'</text></g>'});
 return svg('0 0 320 225',b)+stats(tag('客户端状态',s.client),tag('服务端状态',s.server));
 }
 if(id==='bfs'){
 const n=s.verts.length,pos={};s.verts.forEach((v,i)=>{let theta=-Math.PI/2+i*2*Math.PI/n;pos[v]=[160+106*Math.cos(theta),119+88*Math.sin(theta)]});if(n===1)pos[s.verts[0]]=[160,119];let b='';
 s.edges.forEach(([a,c])=>{let [x,y]=pos[a],[X,Y]=pos[c];b+='<line x1="'+x+'" y1="'+y+'" x2="'+X+'" y2="'+Y+'" class="bfs-edge '+((s.current===a&&s.next===c||s.current===c&&s.next===a)?'current':'')+'"/>'});
 s.verts.forEach(v=>{let [x,y]=pos[v],cl=s.current===v?'active':s.order.includes(v)?'visited':s.seen.includes(v)?'queued':'';b+='<g class="bfs-node '+cl+'"><circle cx="'+x+'" cy="'+y+'" r="20"/><text x="'+x+'" y="'+(y+5)+'" class="svg-label">'+v+'</text>'+(s.distance[v]!==undefined?'<text x="'+x+'" y="'+(y+34)+'" class="svg-small">d='+s.distance[v]+'</text>':'')+'</g>'});
 return svg('0 0 320 245',b)+'<div class="queue-label"><small>队列（队首 → 队尾）</small><div class="access-strip">'+(s.queue.length?s.queue.map(v=>'<span class="current">'+v+'</span>').join(''):'<span class="empty-queue">空</span>')+'</div></div><div class="queue-label"><small>出队顺序</small><div class="access-strip">'+(s.order.length?s.order.map(v=>'<span class="done">'+v+'</span>').join(''):'<span class="empty-queue">尚未访问</span>')+'</div></div>';
 }
 if(id==='bubble'){
 const max=Math.max(...s.a.map(Math.abs),1);
 return '<div class="bars">'+s.a.map((v,i)=>'<div class="bar-item"><div class="bar-value">'+v+'</div><div class="bar '+(i>=s.a.length-s.sorted?'done':s.j!==null&&(i===s.j||i===s.j+1)?'current':'')+'" style="height:'+(20+Math.abs(v)/max*95)+'px"></div><small>'+i+'</small></div>').join('')+'</div>'+arrayView(s,id)+stats(tag('比较次数',s.comp),tag('交换次数',s.swaps),tag('已就位',s.sorted));
 }
 if(id==='binary')return arrayView(s,id)+stats(tag('候选范围','['+s.l+', '+s.r+']'),tag('mid',s.mid??'—'),tag('目标',s.target),tag('结果',s.found===null?'—':s.found===-1?'未找到':'下标 '+s.found,s.found>=0&&s.found!==null?'good':''));
 if(id==='two-pointer')return arrayView(s,id)+stats(tag('目标',s.target),tag('当前和',s.sum??'—'),tag('结果',s.found===true?'命中':s.found===false?'不存在':'—'));
 if(id==='dp')return arrayView(s,id)+stats(tag('当前状态',s.i===null?'—':'dp['+s.i+']'),tag('方案数',s.i===null?'—':s.a[s.i]));
 if(id==='complexity'){const max=Math.log2(s.scaleMax+1);let items=[['线性 Θ(n)',s.linear],['二重 Θ(n²)',s.quadratic],['折半 Θ(log n)',s.logCount]];return '<div class="complexity-header">输入规模 <b>n = '+s.n+'</b></div><div class="complexity-chart">'+items.map(([name,count])=>'<div class="complexity-row"><small>'+name+'</small><div class="complexity-track"><div style="width:'+(count===null?0:Math.log2(count+1)/max*100)+'%"></div></div><b>'+(count??'—')+'</b></div>').join('')+'</div><small class="complexity-scale">固定尺度 · 条形长度按 log₂(次数 + 1) 绘制；末端为实际次数。</small>'}
 if(id==='enumeration')return arrayView(s,id)+stats(tag('目标',s.target),tag('当前下标',s.i??'—'),tag('结果',s.found===null?'—':s.found===-1?'未找到':'下标 '+s.found));
 return '';
}
