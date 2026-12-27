import {pointerTarget} from './simulators-v31.mjs';
const frame=(line,note,state)=>({line,note,state:structuredClone(state)});
const int=(s,min,max,label)=>{const n=Number(s);if(String(s).trim()===''||!Number.isInteger(n)||n<min||n>max)throw Error(label+'须在 '+min+'–'+max+' 之间');return n};
export const v3Simulators={
 pipeline:{fields:[{key:'n',label:'指令数（1–10）',value:'5'},{key:'stall',label:'有依赖停顿（0=无，1=I2 停1周期）',value:'1'}],build(v){
  const n=int(v.n,1,10,'指令数'),stall=int(v.stall,0,1,'停顿'),table=Array.from({length:n},()=>[]),f=[];let cycle=0,stages=[null,null,null,null,null],issued=0,done=0,stalled=false;
  f.push(frame(1,'初始空流水线，五个阶段等待指令。',{table,cycle,stages,done,n,stall:false}));
  while(done<n){
   cycle++;if(stages[4]!==null)done++;
   let blocked=stall&&n>1&&!stalled&&stages[1]===1&&stages[2]===0;
   if(blocked){stalled=true;stages=[stages[0],stages[1],null,stages[2],stages[3]]}
   else {stages=[issued<n?issued++:null,stages[0],stages[1],stages[2],stages[3]]}
   // At end of WB, the instruction completes; next cycle starts after that state.
   const completed=stages[4]!==null?done+1:done;
   for(const row of table)row.push('');stages.forEach((ins,i)=>{if(ins!==null)table[ins][cycle-1]=['IF','ID','EX','MEM','WB'][i]});
   f.push(frame(blocked?3:4,blocked?'I2 在 ID 等待 I1 的操作数，IF 保持；EX 插入一个气泡。':'周期 '+cycle+'：各级处理不同指令，已完成 '+completed+'/'+n+'。',{table,cycle,stages,done:completed,n,stall:blocked}));
   if(completed===n)break;
  }
  return f;
 }},
 selection:{fields:[{key:'values',label:'整数（逗号分隔，最多10个）',value:'4,1,3,2'}],build(v){
  let a=String(v.values).split(/[,，\s]+/).filter(Boolean).map(x=>int(x,-99,99,'元素'));if(!a.length||a.length>10)throw Error('请输入1–10项');let f=[],comp=0,i=0,j=-1,m=0;const s=()=>({a,i,j,m,comp});
  f.push(frame(1,'从索引0开始维护已排序前缀。',s()));for(i=0;i<a.length-1;i++){m=i;for(j=i+1;j<a.length;j++){comp++;if(a[j]<a[m])m=j;f.push(frame(3,'比较候选：当前最小下标 '+m+'。',s()))}[a[i],a[m]]=[a[m],a[i]];f.push(frame(4,'将最小值换到前缀末尾。',s()))}i=a.length;j=-1;f.push(frame(5,'排序结束：比较 '+comp+' 次。',s()));return f;
 }},
 'binary-num':{fields:[{key:'value',label:'非负整数（0–255）',value:'13'}],build(v){let value=int(v.value,0,255,'数值'),n=value,bits=[],rows=[],f=[];const s=()=>({value,n,bits,rows});f.push(frame(1,'连续除2并记录余数。',s()));do{let q=Math.floor(n/2),r=n%2;rows.push({n,q,r});bits.unshift(r);n=q;f.push(frame(3,'余数 '+r+'，下一次商 '+q+'；新余数放在左边。',s()))}while(n>0);f.push(frame(4,'倒序余数即二进制 '+bits.join('')+'。',s()));return f}},
};
const esc=x=>String(x).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
export function renderV3(id,s){
 if(id==='pipeline')return '<div class="pipeline-caption">周期 '+s.cycle+' · 完成 '+s.done+'/'+s.n+(s.stall?' · EX 气泡 / ID 停顿':'')+'</div><div class="pipe-scroll"><table class="pipe-table"><thead><tr><th>指令</th>'+Array.from({length:s.cycle},(_,i)=>'<th>'+(i+1)+'</th>').join('')+'</tr></thead><tbody>'+s.table.map((row,i)=>'<tr><th>I'+(i+1)+'</th>'+row.map(x=>'<td data-stage="'+x+'">'+(x||'·')+'</td>').join('')+'</tr>').join('')+'</tbody></table></div><div class="pipe-legend">IF 取指 · ID 译码 · EX 执行 · MEM 访存 · WB 写回</div>';
 if(id==='selection')return '<div class="extra-array">'+s.a.map((v,i)=>'<div class="extra-cell '+(i<s.i?'done':i===s.m||i===s.j?'active':'')+'"><b>'+v+'</b><small>'+i+'</small></div>').join('')+'</div><p>比较次数：'+s.comp+' · 当前最小下标 '+s.m+'</p>';
 if(id==='binary-num')return '<div class="extra-array">'+s.bits.map(b=>'<div class="extra-cell"><b>'+b+'</b></div>').join('')+'</div><table class="extra-table"><tr><th>被除数</th><th>商</th><th>余数</th></tr>'+s.rows.map(r=>'<tr><td>'+r.n+'</td><td>'+r.q+'</td><td>'+r.r+'</td></tr>').join('')+'</table><p>余数从下到上读。</p>';
 return null
}
export const v3SimContent={
 pipeline:{simulator:'pipeline',codeKind:'五阶段时序教学模型（非真实 ISA 仿真）',code:'初始化五级流水线\n每周期推进 IF/ID/EX/MEM/WB\n若 I2 依赖 I1：保持 IF/ID，EX 插入气泡\n各级推进，若 WB 有指令则完成',complexity:'理想 k+n−1 周期 · 模型单发射'},
 selection:{simulator:'selection',codeKind:'C++ 执行片段',code:'for (int i=0; i<n-1; ++i) {\n  int m=i; // 记住最小下标\n  for (int j=i+1;j<n;++j) if(a[j]<a[m]) m=j;\n  std::swap(a[i],a[m]);\n} // 比较结束',complexity:'时间 Θ(n²) · 额外 O(1)',strategyWhy:'不变量：每轮固定最小未排序项，前缀始终包含全局最小的 i 项。',optimization:'只在扫描完毕后交换，交换次数 O(n)，但比较仍是二次级。',condition:'小数组、交换较贵且不要求稳定排序。'},
 'binary-num':{simulator:'binary-num',codeKind:'C++ 执行示意',code:'int n = value;\nstd::string bits;\ndo { bits.insert(bits.begin(), char(\'0\'+n%2)); n/=2; } while(n>0);\n// bits 已按高位到低位排列',complexity:'时间按位数 O(log n) 次除法；头插字符串额外搬移'}
};
// Isometric illustration from pointer frame data, not a representation of physical addresses.
export function pointerSpace(s){
 const fill=(active)=>active?'#467d9b':'#637b88';
 const block=(x,y,name,address,value,active)=>'<g><path d="M'+x+' '+y+' l58 -24 l92 25 l-58 24 z" fill="'+fill(active)+'" opacity=".45"/><path d="M'+x+' '+y+' l92 25 v48 l-92 -25z" fill="'+fill(active)+'" opacity=".82"/><path d="M'+(x+92)+' '+(y+25)+' l58 -24 v48 l-58 24z" fill="'+fill(active)+'" opacity=".62"/><text x="'+(x+46)+'" y="'+(y+24)+'" fill="white" font-size="13">'+esc(name+' = '+value)+'</text><text x="'+(x+46)+'" y="'+(y+41)+'" fill="white" font-size="10">'+address+'</text></g>';
 return '<svg viewBox="0 0 340 240" class="sim-svg" role="img" aria-label="指针及其目标的空间示意">'+
 block(15,118,'a',s.addresses.a,s.a,s.active==='a')+block(180,118,'b',s.addresses.b,s.b,s.active==='b')+
 block(94,35,'p',s.addresses.p,pointerTarget(s),!!s.p)+
 (s.p?'<path d="M185 100 Q190 130 '+(s.p==='a'?75:225)+' 112" stroke="currentColor" stroke-width="2.5" fill="none" stroke-dasharray="5 3"/><circle cx="'+(s.p==='a'?75:225)+'" cy="112" r="5" fill="currentColor"/>':'')+
 '<text x="170" y="224" fill="currentColor" font-size="12" text-anchor="middle">地址为虚构示意 · p 本身也占存储</text><text x="170" y="237" fill="currentColor" font-size="11" text-anchor="middle">value = '+esc(s.value??'尚未读取')+'</text></svg>';
}

// Spatial layers are schematic, not physical memory locations. All highlighted
// connections derive from the exact same immutable frame as the table view.
function slab(x,y,w,label,detail,active=false){
 const col=active?'#397f98':'#687e8a';
 return '<g><path d="M'+x+' '+y+' l18 -11 h'+w+' l-18 11z" fill="'+col+'" opacity=".46"/><path d="M'+x+' '+y+' h'+w+' v30 h-'+w+'z" fill="'+col+'" opacity=".86"/><path d="M'+(x+w)+' '+y+' l18 -11 v30 l-18 11z" fill="'+col+'" opacity=".6"/><text x="'+(x+w/2)+'" y="'+(y+12)+'" fill="white" text-anchor="middle" font-size="10">'+esc(label)+'</text><text x="'+(x+w/2)+'" y="'+(y+24)+'" fill="white" text-anchor="middle" font-size="10">'+esc(detail)+'</text></g>';
}
const connector=(x1,y1,x2,y2)=>'<path d="M'+x1+' '+y1+' L'+x2+' '+y2+'" stroke="currentColor" stroke-width="2" stroke-dasharray="4 3" fill="none"/><circle cx="'+x2+'" cy="'+y2+'" r="3" fill="currentColor"/>';
export function virtualSpace(s){
 const slots=(n,x,y,w,i,label,detail,active)=>slab(x+i*(w+9),y,w,label,detail,active);
 let out='<text x="8" y="16" fill="currentColor" font-size="11">虚拟地址 '+s.va+' · 页大小 256 B</text>';
 for(let i=0;i<4;i++)out+=slots(4,8,32,68,i,'虚拟页 '+i,i===s.vpn?'偏移 '+s.offset:'',i===s.vpn);
 if(s.phase>=2)out+=connector(42+77*s.vpn,63,42+77*s.vpn,103);
 out+='<text x="8" y="91" fill="currentColor" font-size="11">页表（页号 → 页框）</text>';
 for(let i=0;i<4;i++)out+=slots(4,8,107,68,i,'PTE '+i,s.table[i]<0?'未驻留':'PFN '+s.table[i],s.phase>=2&&i===s.vpn);
 out+='<text x="8" y="171" fill="currentColor" font-size="11">物理页框（仅绘制有映射的页框）</text>';
 const pf=[1,3,5];if(s.phase===3&&s.pfn>=0)out+=connector(42+77*s.vpn,138,57+109*pf.indexOf(s.pfn),184);
 for(let i=0;i<pf.length;i++)out+=slab(14+i*109,188,86,'页框 '+pf[i],s.phase===3&&pf[i]===s.pfn?'PA '+s.pa:'',s.phase===3&&pf[i]===s.pfn);
 if(s.phase===3&&s.pfn===-1)out+='<text x="168" y="153" fill="currentColor" text-anchor="middle" font-size="11">缺页异常 · 不生成物理地址</text>';
 return '<svg viewBox="0 0 338 231" class="sim-svg" role="img" aria-label="虚拟页、页表与物理页框三层示意">'+out+'</svg>';
}
export function cacheSpace(s){
 let out='<text x="8" y="17" fill="currentColor" font-size="11">CPU 请求 · '+(s.at<0?'等待访问':'字节 '+s.addresses[s.at]+' / 偏移 '+s.offset)+'</text>'+slab(103,34,112,'CPU 访问',s.result||'等待比较',s.at>=0);
 if(s.index!==null)out+=connector(159,65,42+77*s.index,104);
 out+='<text x="8" y="94" fill="currentColor" font-size="11">直映 Cache · 4 行 × 4 B</text>';
 for(let i=0;i<4;i++)out+=slab(8+77*i,108,68,'行 '+i,s.rows[i]===null?'无效':'Tag '+s.rows[i],s.index===i);
 const loaded=s.block!==null&&s.rows[s.index]===s.tag;
 if(s.result==='MISS')out+=connector(42+77*s.index,139,159,190);
 out+='<text x="8" y="174" fill="currentColor" font-size="11">主存 · 只展示当前请求的块</text>'+slab(103,191,112,s.block===null?'块 —':'块 '+s.block,s.block===null?'':s.block*4+'–'+(s.block*4+3)+' B',s.result==='MISS');
 if(s.result==='MISS')out+='<text x="162" y="154" fill="currentColor" font-size="10">'+(loaded?'已填入':'需要装入')+'</text>';
 return '<svg viewBox="0 0 338 234" class="sim-svg" role="img" aria-label="CPU、Cache 和主存分层示意">'+out+'</svg>';
}
export const spatialViews={pointer:pointerSpace,virtual:virtualSpace,cache:cacheSpace};
