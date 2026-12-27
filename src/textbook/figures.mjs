// Node coordinates are shared by the two tree examples. Each step reveals only results already computed.
const shapes={
 recursion:{nodes:[['A',160,29],['B',88,106],['C',232,106],['D',32,182]],edges:[[0,1],[0,2],[1,3]],steps:[
 ['空子树返回 0。先从 A 进入 B，再进入 D。',{}],
 ['D 没有孩子，返回 1 + 0 + 0 = 1。',{D:1}],
 ['B 的左侧返回 1，右侧为空。B 返回 1 + 1 + 0 = 2。',{D:1,B:2}],
 ['回到 A，右侧 C 是叶子，返回 1。',{D:1,B:2,C:1}],
 ['A 合并两侧，1 + 2 + 1 = 4。每个节点只贡献一次。',{D:1,B:2,C:1,A:4}]]},
 traverse:{nodes:[['A',160,29],['B',70,106],['C',250,106],['D',125,182],['E',195,182]],edges:[[0,1],[0,2],[1,3],[2,4]]},
 bst:{nodes:[['8',160,28],['3',90,85],['10',230,85],['1',32,140],['6',144,140],['14',282,140],['4',94,199]],edges:[[0,1],[0,2],[1,3],[1,4],[2,5],[4,6]]},
 'graph-rep':{nodes:[['A',78,42],['B',242,42],['C',78,166],['D',242,166]],edges:[[0,1],[0,2],[1,3],[2,3]]}
};
export function figure(id,step=0){
 const {nodes,edges,steps}=shapes[id],values=steps?.[step][1]||{};
 const lines=edges.map(([a,b])=>'<line x1="'+nodes[a][1]+'" y1="'+nodes[a][2]+'" x2="'+nodes[b][1]+'" y2="'+nodes[b][2]+'"/>').join('');
 const circles=nodes.map(([name,x,y])=>'<g transform="translate('+x+' '+y+')" class="'+(values[name]?'computed':'')+'"><circle r="22"/><text y="5">'+name+(values[name]?'='+values[name]:'')+'</text></g>').join('');
 return '<figure class="lesson-figure" data-frame="'+step+'"><svg viewBox="0 0 320 226" role="img" aria-label="'+({recursion:'A 的孩子 B 和 C，B 左孩子 D。按步骤显示子树大小',traverse:'A 左 B 右 C，B 右 D，C 左 E',bst:'根8，左3右10，3左1右6，6左4，10右14','graph-rep':'无向边 AB、AC、BD、CD'})[id]+'">'+lines+circles+'</svg>'+(steps?'<figcaption aria-live="polite">'+steps[step][0]+'</figcaption><div><button class="secondary" data-tree="-1" '+(!step?'disabled':'')+'>上一步</button> '+(step+1)+' / 5 <button class="secondary" data-tree="1" '+(step===4?'disabled':'')+'>下一步</button><button class="secondary" data-tree="0">重置</button></div>':'')+'</figure>';
}
