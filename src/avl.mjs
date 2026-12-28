// The owning link (parent + side) also covers root rotations.
export const avlCode=`void insert(Tree& t,int x) {
    if (!t) { t=std::make_unique<Node>(x); return; }
    if (x<t->key) insert(t->left,x);
    else if (x>t->key) insert(t->right,x);
    else return; // 重复键
    update(*t);
    int b=height(t->left)-height(t->right);
    if (b>1) {
        if (x>t->left->key) left(t->left);
        right(t);
    } else if (b< -1) {
        if (x<t->right->key) right(t->right);
        left(t);
    }
}`;
export const avlModel={fields:[{key:'keys',label:'插入顺序（1–9 项，0–99）',value:'30,10,20'}],build({keys}){
 const data=keys.trim().split(/[,，\s]+/);
 if(data.length>9||data.some(x=>!/^\d{1,2}$/.test(x)))throw Error('输入 1–9 个 0 至 99 的整数。');
 const tree={root:null},frames=[];
 const h=t=>t?1+Math.max(h(t.l),h(t.r)):0;
 function rotate(o,k,side){
 const a=o[k],other=side==='l'?'r':'l',p=a[side];
 a[side]=p[other];p[other]=a;o[k]=p
 }
 for(const x of data.map(Number)){
 const emit=(line,note,node)=>frames.push({line,note,state:{x,focus:node?.key,root:JSON.parse(JSON.stringify(tree.root))}});
 function insert(o,k){
 const t=o[k];
 if(!t){o[k]={key:x,l:null,r:null};emit(2,'找到空链接，插入叶子 '+x+'，随后逐层回看祖先。',o[k]);return}
 if(t.key===x){emit(5,'已有同键，按集合规则跳过。',t);return}
 const left=x<t.key;
 emit(left?3:4,x+(left?' 小于 ':' 大于 ')+t.key+'，沿'+(left?'左':'右')+'链接继续。',t);
 insert(t,left?'l':'r');
 const b=h(t.l)-h(t.r);
 emit(7,'回到 '+t.key+'。左高 '+h(t.l)+' 减右高 '+h(t.r)+' 得 '+b+'。'+(Math.abs(b)>1?'需要旋转。':'仍然平衡。'),t);
 if(b>1){
 if(x>t.l.key){rotate(t,'l','r');emit(9,'LR 先左旋左孩子，把内侧拐弯拉直。',t.l)}
 rotate(o,k,'l');emit(10,'右旋，左孩子接任子树根，中间子树移交给旧根。',o[k])
 }else if(b< -1){
 if(x<t.r.key){rotate(t,'r','l');emit(12,'RL 先右旋右孩子，把内侧拐弯拉直。',t.r)}
 rotate(o,k,'r');emit(13,'左旋，右孩子接任子树根，中间子树移交给旧根。',o[k])
 }
 }
 emit(1,'从根开始插入 '+x+'。',tree.root);insert(tree,'root');
 }
 return frames
}};
export function renderAvl({root,x,focus}){
 let count=0,depth=0,lines='',nodes='';
 function draw(t,d){
 if(!t)return null;
 const l=draw(t.l,d+1),a=26+count++*45,b=26+65*d,r=draw(t.r,d+1);
 depth=Math.max(depth,d);
 for(const p of [l,r])if(p)lines+='<line x1="'+a+'" y1="'+b+'" x2="'+p.a+'" y2="'+p.b+'" stroke="currentColor" opacity=".45"/>';
 nodes+='<circle cx="'+a+'" cy="'+b+'" r="19" fill="'+(focus===t.key?'#4765c9':'#347b70')+'"/><text x="'+a+'" y="'+(b+5)+'" fill="white" text-anchor="middle">'+t.key+'</text>';
 return {a,b}
 }
 draw(root,0);
 const w=Math.max(230,45*count+8);
 return '<div class="trace33">插入 x = '+x+' · 蓝色为当前节点'+(root?'<svg style="display:block;min-width:'+w+'px;margin:auto" width="'+w+'" height="'+(depth*65+54)+'" role="img" aria-label="插入中的 AVL 树">'+lines+nodes+'</svg>':' · 空树')+'</div>'
}
