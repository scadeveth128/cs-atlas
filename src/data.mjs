// Canonical graph taxonomy. IDs are stable; lesson bodies live in lessons.mjs.
export const domains = [
 {id:'ds',name:'数据结构',en:'Data Structures',color:'#3D8B7D',short:'DS',pos:[278,198],description:'研究数据如何组织、访问和操作，连接算法设计与程序实现。',chapters:[
  ['linear','线性表',[[-140,-68]],[['array','顺序表'],['linked','单链表'],['double-list','双向链表'],['static-list','静态链表']]],
  ['stack','栈与队列',[[0,-132]],[['stack-basic','栈'],['queue','队列'],['deque','双端队列'],['expression','表达式求值']]],
  ['tree','树与二叉树',[[140,-68]],[['binary-tree','二叉树'],['traverse','树的遍历'],['bst','二叉搜索树'],['avl','平衡二叉树'],['huffman','哈夫曼树']]],
  ['graph','图结构',[[150,66]],[['graph-rep','图的存储'],['graph-connect','图的连通性'],['bfs','广度优先搜索 BFS'],['dfs','深度优先搜索 DFS'],['mst','最小生成树'],['shortest','最短路径'],['topological','拓扑排序'],['dsu','并查集']]],
  ['lookup','查找',[[-5,133]],[['sequential-search','顺序查找'],['binary','二分查找'],['hash','哈希表'],['btree','B 树与 B+ 树']]],
  ['sort','排序',[[-145,65]],[['bubble','冒泡排序'],['insertion','直接插入排序'],['selection','选择排序'],['merge','归并排序'],['quick','快速排序'],['heap','堆排序'],['radix','基数排序']]],
  ['ds-foundations','绪论与复杂度',[[-140,-145]],[['adt','抽象数据类型 ADT'],['complexity','时间与空间复杂度'],['asymptotic','渐近符号 O / Ω / Θ']]],
  ['strings','串',[[140,-145]],[['string-storage','串的存储'],['pattern-match','朴素模式匹配'],['kmp','KMP 算法']]]
 ]},
 {id:'co',name:'计算机组成原理',en:'Computer Organization',color:'#B87539',short:'CO',pos:[902,198],description:'从二进制、存储器到指令和 CPU，理解程序在硬件中如何运行。',chapters:[
  ['number','数据表示',[[-145,-68]],[['bits-bytes','位、字节与地址'],['binary-num','进制转换'],['complement','补码'],['floating','浮点数 IEEE 754'],['alu','运算器与 ALU']]],
  ['memory','存储系统',[[0,-132]],[['storage-hierarchy','存储层次'],['locality','局部性原理'],['cache','Cache 高速缓存'],['ram','主存 RAM'],['memory-mapping','地址映射']]],
  ['isa','指令系统',[[145,-68]],[['instruction','指令格式'],['addressing','寻址方式'],['risc','RISC 与 CISC']]],
  ['cpu','中央处理器',[[145,65]],[['datapath','数据通路'],['control','控制器'],['pipeline','指令流水线'],['hazards','流水线冒险']]],
  ['bus','总线',[[0,133]],[['bus-types','总线分类'],['arbitration','总线仲裁']]],
  ['io','输入输出系统',[[-145,65]],[['interrupt','中断'],['dma','DMA'],['io-mode','I/O 控制方式']]]
 ]},
 {id:'cpp',name:'现代 C++',en:'Modern C++',color:'#6178CC',short:'C++',pos:[250,565],description:'掌握语言机制、资源管理与标准库，并用 C++ 实现算法与系统程序。',chapters:[
  ['cpp-basic','语言基础',[[-145,-65]],[['types','基本类型'],['const-cpp','const 与指针限定'],['functions','函数与作用域'],['control-flow','控制流'],['arrays-cpp','数组'],['namespaces','命名空间'],['compile-link','编译与链接'],['strings-cpp','string']]],
  ['cpp-memory','指针与内存',[[0,-133]],[['pointer','C++ 指针'],['reference','引用'],['stack-heap','栈与堆'],['lifetime','对象生命周期'],['dynamic','动态内存']]],
  ['oop','面向对象',[[145,-65]],[['class','类与对象'],['inheritance','继承'],['polymorphism','多态与虚函数'],['encapsulation','封装']]],
  ['stl','STL 容器',[[145,65]],[['vector','vector'],['list-stl','list'],['map','map 与 set'],['unordered','unordered_map'],['iterator','迭代器']]],
  ['modern','现代特性',[[0,133]],[['raii','RAII'],['smart-ptr','智能指针'],['move','移动语义'],['lambda','Lambda'],['optional','optional'],['exceptions','异常处理']]],
  ['generic','泛型与并发',[[-145,65]],[['templates','模板'],['concepts','Concepts'],['thread','线程'],['atomic','原子操作'],['memory-order','内存序与数据竞争']]]
 ]},
 {id:'os',name:'操作系统',en:'Operating Systems',color:'#9A74BC',short:'OS',pos:[930,565],description:'管理计算机资源，在并发执行、内存、文件和设备之间建立抽象。',chapters:[
  ['os-intro','操作系统概述',[[-145,-65]],[['kernel','内核与用户态'],['syscall','系统调用']]],
  ['process','进程与线程',[[0,-133]],[['pcb','进程与 PCB'],['threads','线程'],['scheduling','处理机调度'],['context','上下文切换']]],
  ['sync','同步与互斥',[[145,-65]],[['mutex','互斥锁'],['semaphore','信号量'],['deadlock','死锁'],['monitor','管程'],['producer-consumer','生产者与消费者']]],
  ['vm','内存管理',[[145,65]],[['paging','分页'],['virtual','虚拟内存'],['tlb','TLB'],['page-replace','页面置换'],['segment','分段']]],
  ['file','文件管理',[[0,133]],[['filesystem','文件系统'],['inode','inode 与目录'],['allocation','磁盘块分配']]],
  ['device','I/O 管理',[[-145,65]],[['device-driver','设备驱动'],['disk','磁盘调度'],['buffer','缓冲技术'],['blocking-io','阻塞与非阻塞 I/O']]]
 ]},
 {id:'net',name:'计算机网络',en:'Computer Networks',color:'#3E91B5',short:'CN',pos:[590,699],description:'通过分层协议理解设备怎样寻址、路由、可靠传输并交换应用数据。',chapters:[
  ['net-intro','网络体系结构',[[-147,-68]],[['osi','OSI 与 TCP/IP'],['performance','时延与吞吐量']]],
  ['physical','物理层',[[0,-120]],[['signal','信号与编码'],['channel','信道与传输介质']]],
  ['link','数据链路层',[[147,-68]],[['frame','以太网帧'],['crc','CRC 差错检验'],['mac','MAC 地址'],['switch','交换机']]],
  ['network','网络层',[[147,68]],[['ip','IP 地址与子网'],['arp','ARP'],['routing','路由选择'],['icmp','ICMP']]],
  ['transport','传输层',[[0,126]],[['reliable','可靠数据传输'],['udp','UDP'],['tcp','TCP 三次握手'],['flow-control','流量控制'],['congestion','拥塞控制'],['tcp-close','TCP 连接释放']]],
  ['application','应用层',[[-147,68]],[['dns','DNS'],['http','HTTP 与 HTTPS'],['socket','Socket 编程'],['dhcp','DHCP']]]
 ]}
];

export const nodes = [{id:'atlas',name:'CS Atlas',kind:'root',domain:null,pos:[590,381],description:'五个知识群，共同描述从程序到硬件，再到系统和网络的完整计算机世界。'}];
export const edges = [];
const link=(from,to,type,reason)=>edges.push({from,to,type,reason});
for(const d of domains){
 nodes.push({...d,domain:d.id,kind:'domain',parent:'atlas'});
 link('atlas',d.id,'part','计算机科学知识体系的组成领域');
 for(const [id,name,[offset],topics] of d.chapters){
   nodes.push({id,name,kind:'chapter',domain:d.id,parent:d.id,pos:[d.pos[0]+offset[0],d.pos[1]+offset[1]],description:name+' · '+d.name+'的主要学习章节'});
   link(d.id,id,'part','课程章节');
   topics.forEach(([tid,tname],i)=>{
     nodes.push({id:tid,name:tname,kind:'topic',domain:d.id,parent:id,index:i,lesson:tid});
     link(id,tid,'part','章节中的具体知识点');
   });
 }
}
// Explicitly directed prerequisites, concrete application, and cross-domain links.
const relations = [
 ['bits-bytes','binary-num','prerequisite','理解位宽与位权再进行进制换算。'],
 ['bits-bytes','types','prerequisite','基本类型由存储位宽及解释方式决定。'],
 ['bits-bytes','pointer','prerequisite','理解字节寻址才能理解对象地址。'],
 ['types','functions','prerequisite','函数的参数和返回值具有类型。'],
 ['types','arrays-cpp','prerequisite','数组元素共享类型。'],
 ['types','pointer','prerequisite','指针类型决定解引用的目标类型。'],
 ['functions','reference','prerequisite','引用传递的用途借助函数调用体现。'],
 ['pointer','const-cpp','prerequisite','先理解指针自身与目标，再理解 const 限制。'],
 ['functions','stack-heap','prerequisite','函数调用和局部对象涉及自动存储期。'],
 ['arrays-cpp','array','prerequisite','用数组实现顺序表。'],
 ['pointer','stack-heap','prerequisite','指针访问目标对象需关注内存位置。'],
 ['stack-heap','lifetime','prerequisite','不同存储期影响对象寿命。'],
 ['linked','double-list','prerequisite','双链表在单链表基础上维护前驱。'],
 ['linked','binary-tree','prerequisite','树节点的子指针类似链式连接。'],
 ['binary-tree','avl','prerequisite','平衡树是二叉搜索树结构的一种。'],
 ['bst','avl','prerequisite','旋转保持搜索树键序。'],
 ['graph-rep','graph-connect','prerequisite','可达性需掌握邻接关系。'],
 ['bfs','graph-connect','prerequisite','BFS 可发现无向连通分量。'],
 ['binary-num','alu','prerequisite','ALU 运算处理固定宽度二进制位。'],
 ['alu','control','prerequisite','控制信号为 ALU 选操作。'],
 ['pipeline','hazards','prerequisite','流水线阶段重叠引出冒险。'],
 ['cache','memory-mapping','prerequisite','先理解缓存块和命中。'],
 ['threads','mutex','prerequisite','共享状态的并发访问需要互斥。'],
 ['semaphore','producer-consumer','prerequisite','P/V 操作协调空槽和已有项。'],
 ['mutex','producer-consumer','prerequisite','缓冲区修改需互斥。'],
 ['thread','memory-order','prerequisite','多个线程并发共享数据。'],
 ['atomic','memory-order','prerequisite','原子访问和同步语义不同。'],
 ['osi','frame','prerequisite','帧是链路层的数据单位。'],
 ['frame','mac','prerequisite','以太网帧携带源与目的 MAC。'],
 ['reliable','tcp','prerequisite','TCP 使用序号、确认、重传实现可靠字节流。'],
 ['tcp','tcp-close','prerequisite','连接建立后才有连接释放。'],
 ['ip','dhcp','prerequisite','DHCP 分配 IP 配置和租约。'],
 ['mutex','monitor','prerequisite','管程封装临界区和条件同步。'],

 ['locality','cache','prerequisite','Cache 利用时间局部性与空间局部性降低访存代价。'],
 ['locality','page-replace','cross','工作集与局部性是页面置换策略的基础。'],
 ['syscall','blocking-io','prerequisite','阻塞读写经内核检查资源就绪状态并挂起调用线程。'],
 ['blocking-io','scheduling','cross','阻塞的线程释放调度机会，I/O 完成后进入就绪队列。'],
 ['blocking-io','socket','application','阻塞 socket 等待数据时线程可睡眠，由网络事件唤醒。'],
 ['pointer','reference','compare','指针可重新指向，引用绑定对象；二者都需保证目标生命周期。'],
 ['lifetime','raii','prerequisite','理解对象生命周期后才能理解析构释放资源。'],
 ['pointer','double-list','prerequisite','双向链接分别保存前驱和后继地址。'],
 ['binary-tree','traverse','prerequisite','遍历顺序建立在递归的二叉树结构上。'],
 ['traverse','bst','application','中序遍历二叉搜索树得到按键有序的输出。'],
 ['graph-rep','dfs','prerequisite','DFS 根据邻接关系逐层深入。'],
 ['graph-rep','topological','prerequisite','拓扑排序需要有向图的边及入度。'],
 ['dsu','mst','application','Kruskal 利用并查集避免加入形成环的边。'],
 ['cache','paging','compare','Cache 行缓存数据块；分页建立虚拟页和物理页框映射。'],
 ['flow-control','congestion','compare','流控保护接收端缓冲区；拥塞控制保护沿途网络。'],
 ['instruction','datapath','prerequisite','指令解码决定数据通路的控制信号。'],
 ['datapath','pipeline','prerequisite','流水线将指令执行划分为可重叠的阶段。'],
 ['pcb','scheduling','prerequisite','调度器根据进入就绪队列的进程或线程状态作决策。'],
 ['paging','tlb','prerequisite','TLB 缓存页表映射。'],
 ['mutex','deadlock','application','多个互斥资源的循环等待可能导致死锁。'],
 ['ip','arp','cross','向下一跳发送 IP 包需要本地链路地址。'],
 ['routing','ip','application','IP 转发以目的前缀查找下一跳。'],
 ['tcp','congestion','prerequisite','TCP 连接中的确认、丢包和窗口是拥塞控制的基础。'],
 ['tcp','udp','compare','字节流可靠传输与无连接数据报服务的差异。'],
 ['pointer','linked','prerequisite','链表节点通过指针连接，必须理解取地址与解引用。'],
 ['pointer','iterator','prerequisite','指针是连续容器迭代器的典型模型。'],
 ['pointer','dynamic','prerequisite','动态分配返回对象地址，需正确管理指针。'],
 ['dynamic','raii','prerequisite','理解手动释放的风险后学习 RAII。'],
 ['raii','smart-ptr','prerequisite','智能指针以 RAII 自动释放资源。'],
 ['double-list','list-stl','application','std::list 通常实现为双向链表。'],
 ['array','vector','application','vector 使用连续存储的动态数组。'],
 ['array','binary','prerequisite','有序随机访问序列适合二分查找。'],
 ['queue','bfs','prerequisite','BFS 用队列保存下一层待访问的顶点。'],
 ['stack-basic','dfs','prerequisite','DFS 可用显式栈或递归调用栈。'],
 ['graph-rep','bfs','prerequisite','BFS 需要遍历每个顶点的邻接关系。'],
 ['graph-rep','shortest','prerequisite','最短路径算法依赖图的存储。'],
 ['shortest','routing','application','链路状态路由使用最短路径算法计算转发表。'],
 ['hash','unordered','application','unordered_map 通常基于哈希表实现。'],
 ['bst','map','application','有序关联容器常采用平衡搜索树。'],
 ['heap','scheduling','application','优先队列可服务于优先级调度。'],
 ['binary-num','addressing','prerequisite','理解二进制位与地址编码。'],
 ['ram','cache','prerequisite','Cache 缓存来自下一级存储的数据块。'],
 ['cache','tlb','cross','TLB 是页表地址转换结果的高速缓存，两者都利用局部性。'],
 ['cache','array','cross','连续数组遍历往往具有良好的空间局部性；链表则不一定。'],
 ['cache','linked','cross','节点分散的链表容易产生更多 Cache miss。'],
 ['paging','virtual','prerequisite','分页是现代虚拟内存的主要机制。'],
 ['virtual','pointer','cross','用户程序中的指针值通常是虚拟地址，经 MMU 转换。'],
 ['virtual','page-replace','prerequisite','缺页且无空闲页框时需要页面置换。'],
 ['cache','page-replace','cross','两类缓存管理都可能面对容量与替换策略问题。'],
 ['interrupt','context','application','中断可触发内核调度及上下文切换。'],
 ['syscall','socket','application','Socket 的创建、读写等操作通常通过系统调用。'],
 ['thread','threads','cross','C++ 线程接口通常由操作系统线程机制支撑。'],
 ['atomic','mutex','cross','原子读改写操作是构造互斥锁的基础之一。'],
 ['complexity','binary','prerequisite','分析二分每次将候选规模折半所需的操作次数。'],
 ['complexity','bubble','prerequisite','用循环次数分析排序算法的时间复杂度。'],
 ['complexity','bfs','prerequisite','以顶点与边的访问次数推导 BFS 的复杂度。'],
 ['strings-cpp','pattern-match','cross','C++ string 是序列，模式匹配用于字符串查找。'],
 ['pattern-match','kmp','prerequisite','理解朴素匹配失败时重复比较的问题，再学习 KMP。'],
 ['tcp','socket','application','面向连接的 TCP socket 建立连接时执行握手。'],
 ['tcp','flow-control','prerequisite','建立连接并同步序号后才正常传输数据。'],
 ['ip','tcp','prerequisite','TCP 报文段由 IP 在网络层传送。'],
 ['dns','http','application','访问域名时通常先通过 DNS 解析目标 IP。'],
 ['linear','cpp-memory','cross','链式结构由指针实现；连续结构以数组为基础。'],
 ['memory','vm','cross','硬件存储层次与操作系统内存管理共同决定访存行为。'],
 ['graph','network','application','图最短路径用于链路状态路由。'],
 ['process','generic','cross','语言并发设施建立在 OS 进程/线程机制之上。'],
 ['transport','device','cross','网络收发依赖操作系统 I/O 与设备驱动。'],
 ['tree','stl','application','有序容器常使用平衡树等结构。'],
 ['isa','cpp-basic','cross','高级语言经编译转化为机器指令。'],
 ['io','device','cross','中断、DMA 等硬件机制支持设备驱动和 I/O 管理。'],
 ['sort','stl','application','标准算法 std::sort 对随机访问迭代器进行排序。'],
 ['stack','process','cross','线程的调用栈用栈结构组织函数调用帧。']
];
relations.forEach(r=>link(...r));
for(const n of nodes){n.level={root:0,domain:1,chapter:2,topic:3}[n.kind];n.prerequisiteIds=edges.filter(e=>e.type==='prerequisite'&&e.to===n.id).map(e=>e.from);n.relatedIds=edges.filter(e=>e.type!=='part'&&(e.from===n.id||e.to===n.id)).map(e=>e.from===n.id?e.to:e.from);n.contentId=n.kind==='topic'?n.id:null;}
export const byId=Object.fromEntries(nodes.map(n=>[n.id,n]));
export const domainById=Object.fromEntries(domains.map(d=>[d.id,d]));
export const children = id=>nodes.filter(n=>n.parent===id);
export const relationTypes={
 part:{name:'组成关系',desc:'领域 → 章节 → 知识点',color:'#85949a',dash:''},
 prerequisite:{name:'前置知识',desc:'先学习起点，再学习终点',color:'#A274CF',dash:'6 4'},
 application:{name:'实际应用',desc:'源知识在目标场景中的用途',color:'#459B80',dash:'2 4'},
 compare:{name:'概念对比',desc:'区分机制、语义与适用条件',color:'#8296bc',dash:'3 3'},
 cross:{name:'跨学科关联',desc:'不同领域中彼此相关的机制',color:'#D09256',dash:'8 5'}
};
export const labCategories=[
 {name:'复杂度分析',items:[['complexity','操作次数与增长率']]},
 {name:'枚举',items:[['sequential-search','线性扫描（枚举）']]},
 {name:'二分',items:[['binary','二分查找']]},
 {name:'双指针',items:[['two-pointer','有序数组两数之和']]},
 {name:'滑动窗口',items:[['window','最长和受限子数组']]},
 {name:'前缀和',items:[['prefix','区间求和']]},
 {name:'回溯',items:[['backtrack','枚举子集']]},
 {name:'并查集',items:[['dsu','集合合并与查询']]},
 {name:'递归',items:[['recursion','递归与调用栈']]},
 {name:'分治',items:[['merge','归并排序']]},
 {name:'贪心',items:[['greedy','区间调度']]},
 {name:'动态规划',items:[['dp','爬楼梯（动态规划）'],['knapsack','0/1 背包']]},
 {name:'搜索',items:[['bfs','广度优先搜索'],['dfs','深度优先搜索']]},
 {name:'图算法',items:[['shortest','Dijkstra 最短路径'],['mst','最小生成树']]},
 {name:'排序',items:[['bubble','冒泡排序'],['insertion','插入排序'],['selection','选择排序'],['quick','快速排序'],['heap','堆排序']]}
];
