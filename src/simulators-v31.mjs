// Finite, replayable state transitions. No remote calls or code execution.
const F=(line,note,state)=>({line,note,state:structuredClone(state)});
const S=(key,label,value)=>({key,label,value:String(value)});
const I=(v,min,max,label)=>{const n=Number(v);if(!/^-?\d+$/.test(String(v).trim())||!Number.isInteger(n)||n<min||n>max)throw Error(label+'须在 '+min+' 到 '+max+' 之间');return n};
const select=(v,options)=>{const x=String(v).trim().toUpperCase();if(!options.includes(x))throw Error('请输入 '+options.join(' / '));return x};
const fmt=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const pointerAddresses=Object.freeze({a:'0x1000',b:'0x1004',p:'0x2000'});
export const pointerTarget=s=>s.p?s.addresses[s.p]:'未创建';
const mk=(fields,build)=>({fields,build});
function parseOps(raw){
 const parts=String(raw).trim().split(/[,，\s]+/).filter(Boolean);
 if(!parts.length||parts.length>16)throw Error('请输入1–16项操作，例如 +10,?10,-10,+-1');
 return parts.map(op=>{const m=op.match(/^([+?-])(-?\d+)$/);if(!m)throw Error('操作格式："+键”插入、“?键”查询、“-键”删除；负键用 +-1');return {type:m[1],key:I(m[2],-999,999,'键')}});
}
const hash=(k,m)=>((k%m)+m)%m;
function hashLab(v){
 let m=I(v.size,3,11,'初始表长'),mode=select(v.mode,['CHAIN','LINEAR']),ops=parseOps(v.ops),n=0,table=empty(m),i=-1,j=-1,key=null,op=-1,member=-1,result='初始空表',comparisons=0,old=null,pending=[],frames=[];
 function empty(k){return mode==='CHAIN'?Array.from({length:k},()=>[]):Array(k).fill(null)}
 const push=(line,note)=>frames.push(F(line,note,{kind:'hash-lab',m,mode,n,table,i,j,key,op,ops,member,result,comparisons,old,pending}));
 function lookup(k,log=true){
  const h=hash(k,m);let firstTomb=-1;
  if(mode==='CHAIN'){
   i=h;j=0;member=-1;if(log)push(2,'h('+k+')='+h+'，进入桶 '+h+'。');
   for(member=0;member<table[i].length;member++){
    comparisons++;if(log)push(3,'比较完整键 '+table[i][member]+' 与 '+k+'。');
    if(table[i][member]===k)return {found:true,index:i,member};
   }
   member=-1;return {found:false,index:i,member:-1};
  }
  for(j=0;j<m;j++){
   i=(h+j)%m;member=-1;const x=table[i];
   if(x!==null&&x!=='墓碑')comparisons++;
   if(log)push(3,'h('+k+')='+h+'；探测 '+j+' → 槽 '+i+'：'+(x===null?'从未使用的空槽':x==='墓碑'?'墓碑，继续':x)+'。');
   if(x===k)return {found:true,index:i,member:-1};
   if(x==='墓碑'&&firstTomb===-1)firstTomb=i;
   if(x===null)return {found:false,index:firstTomb>=0?firstTomb:i,member:-1};
  }
  return {found:false,index:firstTomb,member:-1};
 }
 function add(k,loc){if(mode==='CHAIN')table[loc.index].push(k);else{if(loc.index<0)throw Error('没有可插入槽');table[loc.index]=k}}
 function grow(){
  old={m,table:structuredClone(table)};const saved=mode==='CHAIN'?table.flat():table.filter(x=>typeof x==='number');m=2*m+1;table=empty(m);pending=saved.slice();i=-1;member=-1;result='重散列中';push(6,'新插入将超过 0.7；表长 '+old.m+' → '+m+'。所有旧键按新模数重新放置。');
  for(const k of saved){
   // Reinsert with the same collision policy, no new logical records.
   const loc=lookup(k,false);add(k,loc);pending.shift();i=loc.index;member=-1;
   push(7,'重散列旧键 '+k+'：h='+hash(k,m)+'，实际落点 '+loc.index+'；剩余 '+pending.length+' 项。');
  }
  old=null;pending=[];i=-1;member=-1;
  push(7,'重散列结束；有效记录数仍为 '+n+'，现在重新定位当前新键。');
 }
 push(1,'选择 '+(mode==='CHAIN'?'拉链法：每桶多个键':'线性探测：每槽至多一键')+'。示例扩容阈值 0.7；查询和删除不触发扩容。');
 for(op=0;op<ops.length;op++){
  const {type,key:k}=ops[op];key=k;result='定位';comparisons=0;i=-1;member=-1;push(2,'开始 '+(type==='+'?'插入':type==='-'?'删除':'查询')+' '+key+'，计算 h(k)='+hash(key,m)+'。');
  let loc=lookup(k);
  if(type==='?'){
   result=loc.found?'找到':'不存在';i=loc.index;member=loc.member;push(4,loc.found?'键相等，查询成功。':'已确认不存在：扫描完桶或到达可停止的位置。');continue;
  }
  if(type==='-'){
   if(!loc.found){result='不存在';push(4,'没有该键，不修改表。');continue}
   i=loc.index;member=loc.member;
   if(mode==='CHAIN')table[i].splice(member,1);else table[i]='墓碑';
   n--;member=-1;result='已删除';push(5,mode==='CHAIN'?'移除桶内该键，其他键仍在。':'标记墓碑，后续查询必须跨过它。');continue;
  }
  if(loc.found){result='重复键';push(4,'完整键相等，无需重复插入或扩容。');continue}
  if(10*(n+1)>7*m){grow();comparisons=0;loc=lookup(k);}
  i=loc.index;member=-1;add(k,loc);n++;result='已插入';push(8,'写入桶/槽 '+i+'；记录数 '+n+'，装载因子 '+n+'/'+m+'。');
 }
 i=-1;member=-1;key=null;result='完成';push(9,'全部操作完成。查询只比较当前键，不把哈希值当作身份。');return frames;
}
export const v31Simulators={
 'hash-lab':mk([S('size','初始表长（3–11）','7'),S('mode','CHAIN 拉链 / LINEAR 线性探测','LINEAR'),S('ops','操作（+ 插入 / ? 查询 / - 删除）','+10,+17,+24,?17,-10,?17,+3,+20,+31,+-1')],hashLab),
 reference:mk([S('a','a 初值','1'),S('b','b 初值','2'),S('value','通过 r 写入','7')],v=>{
  let a=I(v.a,-999,999,'a'),b=I(v.b,-999,999,'b'),val=I(v.value,-999,999,'写入值'),bound=false;
  const f=[],snap=()=>({a,b,val,bound});f.push(F(1,'a、b 是两个独立对象。',snap()));bound=true;f.push(F(2,'r 初始化时绑定 a；之后不会改变绑定。',snap()));
  a=b;f.push(F(3,'r=b 读取 b 的值写入 a，r 还是 a 的别名。',snap()));a=val;f.push(F(4,'r='+val+' 修改 a；b 不受影响。',snap()));return f;
 }),
 'lifetime-trace':mk([S('value','x 的值','7'),S('mode','对象存储期：LOCAL / STATIC','LOCAL')],v=>{
  let value=I(v.value,-999,999,'x'),mode=select(v.mode,['LOCAL','STATIC']),alive=false,p='未绑定',scope='外层';const f=[],snap=()=>({value,mode,alive,p,scope});
  f.push(F(1,'p 是外层的观察指针，没有绑定任何活对象。',snap()));
  scope='内部作用域';alive=true;f.push(F(3,(mode==='LOCAL'?'创建自动对象':'初始化静态对象')+' x。',snap()));
  p='指向 x';f.push(F(4,'取地址，p 借用 x；没有获得所有权。',snap()));
  f.push(F(5,'x 活着、类型有效，此时可以读取 '+value+'。',snap()));
  scope='外层';alive=mode==='STATIC';if(!alive)p='悬空';f.push(F(6,alive?'静态对象寿命跨过局部作用域；名字 x 不再可见，但 p 仍借用有效对象。':'自动对象寿命结束，p 仍存在但悬空；不得解引用。',snap()));
  f.push(F(7,alive?'p 仍有效；直到静态对象销毁。':'模型拒绝读取已结束寿命的对象，不执行未定义行为。',snap()));return f;
 }),
 'array-insert':mk([S('values','逻辑表元素（逗号分隔）','10,20,30,40'),S('capacity','容量 1–12','6'),S('pos','下标','1'),S('value','插入值','99'),S('mode','INSERT / ERASE','INSERT')],v=>{
  const vals=String(v.values).trim().split(/[,，\s]+/).filter(Boolean).map(x=>I(x,-99,99,'元素')),capacity=I(v.capacity,1,12,'容量'),mode=select(v.mode,['INSERT','ERASE']),pos=I(v.pos,0,12,'下标'),value=I(v.value,-99,99,'新值');
  if(vals.length>capacity)throw Error('逻辑长度不得大于容量');let n=vals.length,a=Array.from({length:capacity},(_,i)=>vals[i]??null),from=null,to=null,result='初始',f=[];
  const snap=()=>({a,n,capacity,mode,pos,value,from,to,result});const push=(line,note)=>f.push(F(line,note,snap()));
  push(1,'逻辑长度 '+n+'，容量 '+capacity+'。灰色槽不属于当前逻辑表。');
  if(mode==='INSERT'){
   if(pos>n||n===capacity){result='拒绝插入';push(2,'插入要求 0≤pos≤n 且有空余容量。');return f}
   for(let i=n;i>pos;--i){from=i-1;to=i;a[to]=a[from];push(4,'向右移动 a['+from+'] 到 a['+to+']；先搬右侧，避免丢失数据。')}
   from=null;to=pos;a[pos]=value;push(5,'把新值 '+value+' 写入下标 '+pos+'。');n++;result='插入完成';push(6,'逻辑长度 +1，表现在包含新元素。');
  }else{
   if(pos>=n){result='拒绝删除';push(8,'删除要求 0≤pos<n，空表不可删除。');return f}
   for(let i=pos;i+1<n;++i){from=i+1;to=i;a[to]=a[from];push(10,'将 a['+from+'] 左移到 a['+to+']，填补空洞。')}
   n--;from=null;to=n;result='删除完成';push(11,'逻辑长度 −1；旧末尾槽可保留比特，但不属于表。');
  }
  return f;
 }),
 'dispatch':mk([S('derived','实际对象 ARCHER / KNIGHT','ARCHER'),S('mode','REF 引用 / VALUE 按值','REF')],v=>{
  const derived=select(v.derived,['ARCHER','KNIGHT']),mode=select(v.mode,['REF','VALUE']);let actual=derived,phase='创建派生对象',result='—',f=[];
  const snap=()=>({derived,mode,actual,phase,result});
  f.push(F(1,'创建 '+derived+' 的完整对象。',snap()));if(mode==='VALUE'){actual='CHARACTER';phase='切片';f.push(F(3,'按值创建新 Character 对象，仅复制基类部分。',snap()))}else{phase='绑定引用';f.push(F(2,'Character& 绑定原对象，不复制派生部分。',snap()))}
  phase='查找最终覆盖者';f.push(F(4,'静态接口允许调用 attack()，virtual 依据实际对象选择覆盖。',snap()));phase='执行';result=actual==='ARCHER'?'arrow':actual==='KNIGHT'?'sword':'base';f.push(F(5,'执行 '+actual+'::attack，输出 '+result+'。',snap()));return f;
 })
};
const tile=(label,value,cls='')=>'<div class="model-tile '+cls+'"><small>'+fmt(label)+'</small><b>'+fmt(value)+'</b></div>';
const stats=(...pairs)=>'<div class="model-stats">'+pairs.map(([label,val])=>tile(label,val)).join('')+'</div>';
export function renderV31(id,s){
 if(id==='hash-lab'){
  const grid='<div class="hash-grid">'+s.table.map((x,i)=>'<div class="hash-bucket '+(i===s.i?'active':'')+'"><small>'+i+'</small><div>'+(Array.isArray(x)?(x.length?x.map((k,idx)=>'<span class="'+(i===s.i&&idx===s.member?'active-key':'')+'">'+fmt(k)+'</span>').join(''):'<em>空</em>'):x===null?'<em>空</em>':x==='墓碑'?'<span class="tomb">墓碑</span>':'<span>'+fmt(x)+'</span>')+'</div></div>').join('')+'</div>';
  return '<div class="hash-ops">'+s.ops.map((o,k)=>'<span class="'+(k===s.op?'active':'')+'">'+fmt(o.type+o.key)+'</span>').join('')+'</div>'+stats(['有效键数',s.n],['桶数',s.m],['装载因子',(s.n/s.m).toFixed(2)],['完整键比较',s.comparisons])+grid+(s.old?'<p class="model-note">重散列：旧表 '+s.old.m+' 桶；尚未迁移 '+fmt(s.pending.join(', ')||'无')+'。有效键总数不变。</p>':'')+'<p class="model-note">'+fmt(s.result)+'</p>';
 }
 if(id==='reference')return '<div class="model-pair">'+tile('对象 a',s.a,s.bound?'active':'')+tile('对象 b',s.b)+'</div><div class="model-arrow">'+(s.bound?'↑ r 绑定 a（不改变绑定）':'r 尚未声明')+'</div>'+stats(['a',s.a],['b',s.b],['绑定目标',s.bound?'a':'—']);
 if(id==='lifetime-trace')return '<div class="model-pair">'+tile('外层 p',s.p,s.p==='悬空'?'warn':'')+tile('x · '+s.mode,s.alive?s.value:'未存活',s.alive?'active':'warn')+'</div>'+stats(['当前作用域',s.scope],['允许解引用',s.alive&&s.p==='指向 x'?'是':'否']);
 if(id==='array-insert')return '<div class="hash-grid array-trace">'+s.a.map((x,i)=>tile('a['+i+']',x??'—',i===s.to?'active':i===s.from?'source':i>=s.n?'unused':'')).join('')+'</div>'+stats(['n',s.n],['capacity',s.capacity],['源 → 目标',(s.from??'—')+' → '+(s.to??'—')],['状态',s.result]);
 if(id==='dispatch')return '<div class="model-pair">'+tile('静态接口','Character')+tile('实际对象',s.actual,'active')+'</div><div class="model-arrow">↓ virtual attack() · '+fmt(s.phase)+'</div>'+stats(['模式',s.mode],['输出',s.result]);
 return null;
}
export const v31SimContent={
 hash:{simulator:'hash-lab',codeKind:'集合操作伪代码 · 两种冲突策略，非完整 C++',code:'读取策略、桶数、操作序列\n计算键的初始桶 h(k)\n按桶内扫描或线性探测检查完整键\n若是查找、重复插入或无匹配删除：返回结果\n若删除已有键：移除 / 标记墓碑\n若插入后负载 > 0.7：建立更大空表\n重散列每个旧键；按新模数定位当前键\n写入空槽或桶；有效记录数加一\n操作序列结束'},
 reference:{simulator:'reference',codeKind:'C++ 教学片段 · 初始值由输入替换',code:'int a = a_input, b = b_input;\nint& r = a;\nr = b;\nr = value_input;'},
 lifetime:{simulator:'lifetime-trace',codeKind:'对象寿命伪代码 · 不执行危险访问',code:'int* p = nullptr;\n{ // 进入局部作用域\n    创建 x（自动或静态存储期）\n    p = &x;\n    读取 *p（x 存活）\n} // 自动对象销毁，静态对象仍存活\n检查 p 所指对象是否仍有效'},
 array:{simulator:'array-insert',codeKind:'顺序表操作片段 · a,n,capacity,pos 来自输入',code:'// 给定存储 a、逻辑长度 n 与 pos\n// INSERT：检查 pos 合法且容量足够\nfor (int i=n; i>pos; --i)\n    a[i] = a[i-1];\na[pos] = value;\n++n;\n// ERASE：单独执行以下分支\n// 检查 0<=pos<n\nfor (int i=pos; i+1<n; ++i)\n    a[i] = a[i+1];\n--n;'},
 polymorphism:{simulator:'dispatch',codeKind:'虚调用过程伪代码 · REF / VALUE 二选一',code:'创建 Archer 或 Knight 实例\nREF: Character& c = object;\nVALUE: Character c = object;\nc.attack(); // virtual 分派\n执行最终覆盖者，输出结果'}
};
