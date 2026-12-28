export const algorithms={
 quick:`void quick(std::vector<int>& a,int l,int r) {
    if (l>=r) return; // 闭区间为空或仅剩一项
    int pivot=a[r], i=l;
    for (int j=l;j<r;++j) {
        if (a[j]<pivot) {
            std::swap(a[i],a[j]);
            ++i; // 小于区向右扩一格
        }
    }
    std::swap(a[i],a[r]); // 基准从此不再参与
    quick(a,l,i-1);
    quick(a,i+1,r);
}`,
 insertion:`void insertion(std::vector<int>& a) {
    for (int i=1;i<int(a.size());++i) {
        int key=a[i], j=i;
        while (j>0 && a[j-1]>key) {
            a[j]=a[j-1]; // 空位向左移
            --j;
        }
        a[j]=key; // 放在已有的相等元素后
    }
}`,
 heap:`void sink(std::vector<int>& a,int i,int n) {
    while (i<n/2) { // n 是有效长度，叶子没有孩子
        int k=2*i+1;
        if (k+1<n && a[k+1]>a[k]) ++k;
        if (a[i]>=a[k]) break;
        std::swap(a[i],a[k]);
        i=k; // 只剩这一支可能违反堆序
    }
}
void heap(std::vector<int>& a) {
    int n=int(a.size());
    for (int i=n/2-1;i>=0;--i) sink(a,i,n);
    for (int end=n-1;end>0;--end) {
        std::swap(a[0],a[end]);
        sink(a,0,end); // 下标 end 已经排好，排除它
    }
}`
};
const seeds={quick:'4,2,5,1,3',insertion:'2,4,4,3,1',heap:'4,1,3,2,8'};
export const sortModels=Object.fromEntries(Object.keys(algorithms).map(id=>[id,{
 fields:[{key:'values',label:'整数序列（1 至 12 项）',value:seeds[id]}],
 build({values}){
 const raw=values.trim().split(/[,，\s]+/);
 if(raw.length>12||raw.some(x=>! /^-?\d+$/.test(x)||Math.abs(+x)>99))throw Error('请输入 1 至 12 个 −99 到 99 的整数。');
 const a=raw.map(Number),n=a.length,frames=[];
 const step=(line,note,vars='',marks=[],limit=n)=>frames.push({line,note,state:{a:[...a],vars,marks,limit}});
 const swap=(i,j)=>{[a[i],a[j]]=[a[j],a[i]]};
 function quick(l,r){
 const scope='['+l+', '+r+']';
 if(l>=r){step(2,l>r?'空区间，返回。':'仅剩一个数，无需交换。',scope);return}
 const p=a[r];let i=l;
 const desc=j=>scope+' · pivot='+p+' · i='+i+' · j='+j;
 step(3,'把末项留作基准，i 指向小于区后第一个位置。',scope+' · i='+i+' · pivot='+p,[r]);
 for(let j=l;j<r;j++){
 step(5,a[j]<p?'小于基准，准备把它归入左侧。':'大于或等于基准，留在已检查区的右段。',desc(j),[j,r]);
 if(a[j]<p){swap(i,j);step(6,i===j?'两个下标重合，原地即可。':'交换后，原 i 处已检查过的数来到 j。',desc(j),[i,j]);i++;step(7,'小于区右边界向右移动。',desc(j),[i-1])}
 }
 swap(i,r);step(10,'左边都小于基准，右边都不小于它。位置 '+i+' 已确定。',scope+' · i='+i+' · pivot='+p,[i]);
 quick(l,i-1);quick(i+1,r);
 }
 function sink(i,size){
 while(i<Math.floor(size/2)){
 let k=2*i+1;
 if(k+1<size&&a[k+1]>a[k])k++;
 const d=()=> 'i='+i+' · k='+k+' · n='+size;
 step(4,'选择较大的孩子，缺少右孩子时直接用左孩子。',d(),[i,k],size);
 if(a[i]>=a[k]){step(5,'父节点已不小于任一孩子，到这里停止。',d(),[i,k],size);break}
 swap(i,k);step(6,'较大孩子升上来。原父节点还需向下检查。',d(),[i,k],size);
 i=k;
 }
 }
 step(id==='heap'?11:1,'从给定数组开始，每列上方是从 0 开始的下标。');
 if(id==='quick')quick(0,n-1);
 if(id==='insertion')for(let i=1;i<n;i++){
 let j=i;const key=a[i],d=()=> 'i='+i+' · key='+key+' · j='+j;
 step(3,'取出待插入值，副本保存在 key 中。',d(),[j]);
 while(j>0&&a[j-1]>key){
 a[j]=a[j-1];step(5,'前项更大，复制到右边。暂时重复的值会在回填后消失。',d(),[j,j-1]);j--;
 step(6,'空位左移一格，再决定是否继续比较。',d(),[j]);
 }
 a[j]=key;step(8,j===0?'已到最左端。':'前项不大于 key，填回空位。',d(),[j]);
 }
 if(id==='heap'){
 for(let i=Math.floor(n/2)-1;i>=0;i--){step(12,'从最后一位父节点向根建堆。','i='+i,[i]);sink(i,n)}
 for(let end=n-1;end>0;end--){swap(0,end);step(14,'最大值移到末尾，绿色后缀不再参与。','end='+end,[0],end);sink(0,end)}
 }
 step(algorithms[id].split('\n').length,'所有区间处理完毕，数组已按非降序排列。','完成',[],0);
 return frames;
 }
}]));
export function sortVisual(id,{a,marks,vars,limit}){
 const cells=a.map((x,i)=>'<td class="'+(i>=limit?'source':marks.includes(i)?'dest':'')+'">'+x+'</td>');
 let tree='';
 if(id==='heap'&&limit){
 let lines='',dots='';
 const at=i=>{const level=Math.floor(Math.log2(i+1)),n=2**level;return [320*(i+1.5-n)/n,20+level*41]};
 for(let i=0;i<limit;i++){
 const [x,y]=at(i),[u,v]=at(Math.max(0,(i-1)>>1));
 if(i)lines+='<line x1="'+u+'" y1="'+v+'" x2="'+x+'" y2="'+y+'" stroke="currentColor" opacity=".4"/>';
 dots+='<circle cx="'+x+'" cy="'+y+'" r="16" fill="'+(marks.includes(i)?'#4765c9':'#33796d')+'"/><text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" fill="white">'+a[i]+'</text>'
 }
 tree='<svg width="100%" viewBox="0 0 320 164" role="img" aria-label="有效堆区的树形布局">'+lines+dots+'</svg>'
 }
 return '<div class="trace33">'+tree+'<table><tr>'+a.map((_,i)=>'<th>'+i+'</th>').join('')+'</tr><tr>'+cells.join('')+'</tr></table>'+vars+'</div>'
}
