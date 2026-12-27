export const conceptQuestions = {
 "array": {
  "q": "在长度 n 的顺序表首部插入，需移动多少旧元素？",
  "options": [
   "0",
   "n",
   "1"
  ],
  "correct": 1,
  "explanation": "原有 n 个元素都必须后移。"
 },
 "double-list": {
  "q": "已知内部节点 x 可否常数时间删除？",
  "options": [
   "可以",
   "必须先遍历",
   "必为 O(log n)"
  ],
  "correct": 0,
  "explanation": "直接连接前驱和后继。"
 },
 "stack-basic": {
  "q": "依次压入1、2、3后首先弹出？",
  "options": [
   "1",
   "2",
   "3"
  ],
  "correct": 2,
  "explanation": "栈顶是最后压入的3。"
 },
 "queue": {
  "q": "环形容量8，index=7，下一位置？",
  "options": [
   "0",
   "8",
   "7"
  ],
  "correct": 0,
  "explanation": "模8回绕。"
 },
 "binary-tree": {
  "q": "含 n2=5 个双孩子节点，叶子数？",
  "options": [
   "5",
   "6",
   "10"
  ],
  "correct": 1,
  "explanation": "利用边数 n−1=n1+2n2。"
 },
 "bst": {
  "q": "BST 的哪种遍历必升序（不重复键）？",
  "options": [
   "前序",
   "中序",
   "后序"
  ],
  "correct": 1,
  "explanation": "左根右按键顺序输出。"
 },
 "graph-rep": {
  "q": "稀疏图用邻接表空间？",
  "options": [
   "O(V+E)",
   "O(V²)",
   "O(E²)"
  ],
  "correct": 0,
  "explanation": "每个顶点与每条邻接记录占空间。"
 },
 "mst": {
  "q": "连通6顶点图生成树边数？",
  "options": [
   "6",
   "5",
   "15"
  ],
  "correct": 1,
  "explanation": "树恰有 V−1 条边。"
 },
 "topological": {
  "q": "Kahn 输出3个点但图有4点，说明？",
  "options": [
   "存在环",
   "图必无边",
   "权值为负"
  ],
  "correct": 0,
  "explanation": "剩余子图没有零入度顶点。"
 },
 "insertion": {
  "q": "近乎有序且稳定的原地排序选择？",
  "options": [
   "插入排序",
   "选择排序",
   "堆排序"
  ],
  "correct": 0,
  "explanation": "移动次数与逆序对相关。"
 },
 "quick": {
  "q": "总选择极端值作基准，最坏复杂度？",
  "options": [
   "O(n)",
   "O(n log n)",
   "O(n²)"
  ],
  "correct": 2,
  "explanation": "递归子问题每次只少一个元素。"
 },
 "heap": {
  "q": "最大堆根一定是什么？",
  "options": [
   "最小值",
   "最大值",
   "中位数"
  ],
  "correct": 1,
  "explanation": "沿任意根到叶路径非增。"
 },
 "kmp": {
  "q": "abab 的最长相等真前后缀长度？",
  "options": [
   "4",
   "2",
   "0"
  ],
  "correct": 1,
  "explanation": "ab 是最长真前后缀。"
 },
 "complement": {
  "q": "8位补码10000000表示？",
  "options": [
   "128",
   "−128",
   "−0"
  ],
  "correct": 1,
  "explanation": "最高位权重为−128。"
 },
 "floating": {
  "q": "单精度正常数指数域127对应真实指数？",
  "options": [
   "0",
   "127",
   "−127"
  ],
  "correct": 0,
  "explanation": "减去偏置127。"
 },
 "storage-hierarchy": {
  "q": "命中时间1ns、缺失率0.1、额外代价50ns，AMAT？",
  "options": [
   "51ns",
   "6ns",
   "5ns"
  ],
  "correct": 1,
  "explanation": "1+0.1×50=6ns。"
 },
 "locality": {
  "q": "连续访问数组元素最直接体现？",
  "options": [
   "空间局部性",
   "互斥",
   "死锁"
  ],
  "correct": 0,
  "explanation": "相邻元素地址通常相近。"
 },
 "ram": {
  "q": "2^20 个8位单元容量？",
  "options": [
   "1 MiB",
   "8 MiB",
   "1 KiB"
  ],
  "correct": 0,
  "explanation": "每单元一个字节。"
 },
 "instruction": {
  "q": "固定6位操作码最多编码多少种？",
  "options": [
   "6",
   "32",
   "64"
  ],
  "correct": 2,
  "explanation": "2^6=64，若无保留项。"
 },
 "addressing": {
  "q": "立即寻址的操作数从哪里得到？",
  "options": [
   "指令本身",
   "页表",
   "磁盘"
  ],
  "correct": 0,
  "explanation": "值编码在指令内。"
 },
 "pipeline": {
  "q": "理想4级流水执行8条指令周期？",
  "options": [
   "32",
   "11",
   "8"
  ],
  "correct": 1,
  "explanation": "4+8−1=11。"
 },
 "interrupt": {
  "q": "定时器中断一定发生进程切换吗？",
  "options": [
   "是",
   "否",
   "只在关机时"
  ],
  "correct": 1,
  "explanation": "内核可能恢复原进程。"
 },
 "dma": {
  "q": "DMA 完成后常怎样通知CPU？",
  "options": [
   "中断",
   "修改源代码",
   "停止主存"
  ],
  "correct": 0,
  "explanation": "通常通过硬件中断通知驱动。"
 },
 "kernel": {
  "q": "一次系统调用是否必然切换进程？",
  "options": [
   "是",
   "否",
   "每次两次"
  ],
  "correct": 1,
  "explanation": "可以在同一进程上下文中完成。"
 },
 "syscall": {
  "q": "普通 C++ std::vector::size() 必须系统调用吗？",
  "options": [
   "必须",
   "通常不需要",
   "只在 Linux"
  ],
  "correct": 1,
  "explanation": "读取容器自身状态。"
 },
 "pcb": {
  "q": "I/O完成后阻塞进程先进入？",
  "options": [
   "就绪",
   "终止",
   "必然运行"
  ],
  "correct": 0,
  "explanation": "等待调度分配 CPU。"
 },
 "threads": {
  "q": "同进程不同线程通常各自拥有？",
  "options": [
   "调用栈",
   "整个地址空间",
   "所有全局变量"
  ],
  "correct": 0,
  "explanation": "每线程有独立执行上下文。"
 },
 "mutex": {
  "q": "只给写操作加锁而无同步读取一定安全吗？",
  "options": [
   "是",
   "否",
   "仅对vector"
  ],
  "correct": 1,
  "explanation": "未同步读写可能构成数据竞争。"
 },
 "semaphore": {
  "q": "初值2，无释放时最多成功获取几次？",
  "options": [
   "1",
   "2",
   "3"
  ],
  "correct": 1,
  "explanation": "每次获取消耗一个许可。"
 },
 "deadlock": {
  "q": "让所有线程按 A→B 顺序加锁破坏哪个条件？",
  "options": [
   "循环等待",
   "互斥",
   "不可剥夺"
  ],
  "correct": 0,
  "explanation": "不可能形成逆序等待环。"
 },
 "paging": {
  "q": "4KiB页，页内偏移占多少位？",
  "options": [
   "10",
   "12",
   "14"
  ],
  "correct": 1,
  "explanation": "4096=2^12。"
 },
 "tlb": {
  "q": "TLB未命中且页表项有效会缺页吗？",
  "options": [
   "一定",
   "不一定，只需页表遍历",
   "必须重启"
  ],
  "correct": 1,
  "explanation": "缺页异常取决于页表映射状态。"
 },
 "filesystem": {
  "q": "目录项主要用于？",
  "options": [
   "路径名到文件标识的映射",
   "ALU运算",
   "网络分组"
  ],
  "correct": 0,
  "explanation": "目录将名称关联到文件。"
 },
 "blocking-io": {
  "q": "线程因阻塞read等待数据，本线程必须持续占用CPU吗？",
  "options": [
   "是",
   "否",
   "仅TCP"
  ],
  "correct": 1,
  "explanation": "调度器可运行其他线程。"
 },
 "osi": {
  "q": "路由器主要根据哪层地址转发？",
  "options": [
   "应用层",
   "网络层",
   "物理层"
  ],
  "correct": 1,
  "explanation": "通常根据 IP 路由表。"
 },
 "performance": {
  "q": "8000bit/1Mbit/s的发送时延？",
  "options": [
   "8ms",
   "1ms",
   "8s"
  ],
  "correct": 0,
  "explanation": "8000/1000000=0.008s。"
 },
 "crc": {
  "q": "生成多项式1101的CRC校验长度？",
  "options": [
   "3",
   "4",
   "2"
  ],
  "correct": 0,
  "explanation": "多项式次数为3。"
 },
 "switch": {
  "q": "未知单播目的通常如何处理？",
  "options": [
   "丢弃全部",
   "向其他适用端口泛洪",
   "改为IP路由"
  ],
  "correct": 1,
  "explanation": "无已知出口时泛洪。"
 },
 "ip": {
  "q": "10.1.2.3/16的网络号？",
  "options": [
   "10.1.0.0",
   "10.1.2.0",
   "10.0.0.0"
  ],
  "correct": 0,
  "explanation": "前16位固定。"
 },
 "arp": {
  "q": "向远端网段发送包，通常解析谁的MAC？",
  "options": [
   "默认网关",
   "最终服务器",
   "广播地址必为目的"
  ],
  "correct": 0,
  "explanation": "链路层发送到下一跳。"
 },
 "routing": {
  "q": "同一目的匹配 /8、/24，应选？",
  "options": [
   "",
   "8",
   "任意",
   "24"
  ],
  "correct": 2,
  "explanation": "前缀越长越具体。"
 },
 "udp": {
  "q": "UDP一定按发送顺序交付吗？",
  "options": [
   "是",
   "否",
   "最多两个包"
  ],
  "correct": 1,
  "explanation": "UDP不提供有序交付保证。"
 },
 "flow-control": {
  "q": "rwnd=8KB、cwnd=3KB，主要受哪项约束？",
  "options": [
   "rwnd",
   "cwnd",
   "端口号"
  ],
  "correct": 1,
  "explanation": "两者取更严格限制。"
 },
 "dns": {
  "q": "AAAA记录对应？",
  "options": [
   "IPv4",
   "IPv6",
   "MAC"
  ],
  "correct": 1,
  "explanation": "AAAA用于IPv6地址。"
 },
 "http": {
  "q": "HTTP 404通常表示？",
  "options": [
   "资源未找到",
   "客户端必离线",
   "连接拥塞"
  ],
  "correct": 0,
  "explanation": "服务端未找到目标资源。"
 },
 "types": {
  "q": "C++中 7/2（均int）得到？",
  "options": [
   "3.5",
   "3",
   "4"
  ],
  "correct": 1,
  "explanation": "整数除法向零截断。"
 },
 "reference": {
  "q": "int a=1,b=2; int& r=a; r=b; a为？",
  "options": [
   "1",
   "2",
   "地址"
  ],
  "correct": 1,
  "explanation": "赋值改变a，不重绑。"
 },
 "lifetime": {
  "q": "返回指向局部int的指针安全吗？",
  "options": [
   "是",
   "否",
   "只要int小"
  ],
  "correct": 1,
  "explanation": "函数返回后局部对象生命周期结束。"
 },
 "dynamic": {
  "q": "new int[5] 应搭配？",
  "options": [
   "delete",
   "delete[]",
   "free"
  ],
  "correct": 1,
  "explanation": "数组 new 需数组 delete。"
 },
 "vector": {
  "q": "空vector reserve(10)后size是多少？",
  "options": [
   "10",
   "0",
   "1"
  ],
  "correct": 1,
  "explanation": "reserve只改变容量。"
 },
 "iterator": {
  "q": "空容器中begin与end关系？",
  "options": [
   "相等",
   "相差1",
   "永远nullptr"
  ],
  "correct": 0,
  "explanation": "空范围首尾相等。"
 },
 "raii": {
  "q": "函数途中抛异常，已构造的局部 lock_guard 会？",
  "options": [
   "正常析构解锁",
   "永不解锁",
   "自动重启"
  ],
  "correct": 0,
  "explanation": "栈展开清理自动对象。"
 },
 "smart-ptr": {
  "q": "哪个类型不会增加共享对象的强引用计数？",
  "options": [
   "shared_ptr",
   "weak_ptr",
   "unique_ptr从shared构造"
  ],
  "correct": 1,
  "explanation": "weak_ptr是非拥有观察者。"
 },
 "move": {
  "q": "std::move(x) 本身一定转移资源？",
  "options": [
   "是",
   "否",
   "仅int"
  ],
  "correct": 1,
  "explanation": "只是产生适当值类别的表达式。"
 },
 "templates": {
  "q": "模板通常在哪个阶段实例化？",
  "options": [
   "编译期",
   "网络传输",
   "程序退出"
  ],
  "correct": 0,
  "explanation": "根据使用点的参数生成实例。"
 },
 "atomic": {
  "q": "两个线程对普通int无同步执行++有数据竞争吗？",
  "options": [
   "有",
   "没有",
   "只有负数时"
  ],
  "correct": 0,
  "explanation": "非原子读写冲突且无先行发生关系。"
 }
};
