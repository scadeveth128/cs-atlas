export const legacyContent = {
  "pointer": {
    "id": "pointer",
    "title": "C++ 指针",
    "subtitle": "Pointer · C++ memory model",
    "intro": "指针不是变量里的数据本身，而是指向数据的地址。想象每个变量住在一个门牌号不同的房间里，指针保存的是门牌号；解引用就是打开那扇门，去读或修改房间里的内容。",
    "definition": "T* 是指向 T 类型对象的指针类型。&x 获得对象 x 的地址；*p 在 p 指向有效对象时产生对该对象的访问。指针可以改变指向，但它自身也有独立的存储位置。nullptr 表示空指针，不能解引用。",
    "example": "int a = 10, b = 20; int* p = &a; *p = 30; 此时 a 变成 30，p 仍指向 a。随后执行 p = &b，a 仍为 30，*p 则是 20。",
    "usage": "链表节点之间的连接、数组元素访问、动态内存、C 风格 API、操作系统及引擎中的对象访问。",
    "mistakes": [
      "把 p（地址）和 *p（对象的值）混为一谈。",
      "解引用空指针、未初始化指针或已失效的悬空指针会导致未定义行为。",
      "int* p, q; 只有 p 是指针，q 是 int。"
    ],
    "simulator": "pointer",
    "code": "int a = 10, b = 20;\nint* p = &a;\nint value = *p;\n*p = *p + 5;\np = &b;\nvalue = *p;",
    "complexity": "解引用 O(1) · 指针变量占固定大小（随平台变化）"
  },
  "linked": {
    "id": "linked",
    "title": "单链表",
    "subtitle": "Singly linked list",
    "intro": "数组像一排挨着的座位，链表像一串接力的人：每个人只记得下一个人的位置，不需要在内存中连续排列。沿着 next 才能找到后面的节点。",
    "definition": "单链表由节点组成，每个节点含 data 和 next 指针；head 指向第一个节点，尾节点的 next 为 nullptr。给定前驱时，插入可通过改写常数个指针完成。",
    "example": "原链表 10 → 20 → 30。在节点 20 后插入 99：先令新节点的 next 指向 30，再令 20 的 next 指向新节点。这样不会丢失后继。",
    "usage": "需要频繁在已知位置插入、删除的结构；链式队列、哈希桶、空闲内存块管理。",
    "mistakes": [
      "没有前驱或目标位置时，查找节点通常仍需 O(n)。",
      "插入前应保存后继地址，否则后方链条可能丢失。",
      "删除节点后不能继续解引用它；实际项目要明确所有权。"
    ],
    "simulator": "linked",
    "code": "struct Node { int data; Node* next; };\n// 假设 head 非空，pos 合法，p 是借用指针\nNode* p = head;\nfor (int i = 0; i < pos; ++i)\n    p = p->next;\nNode* q = new Node{value, p->next};\np->next = q;\n// 完成后由链表所有者统一释放节点",
    "complexity": "查找 O(n) · 已知前驱插入 O(1) · 单节点额外空间 O(1)"
  },
  "cache": {
    "id": "cache",
    "title": "Cache 高速缓存",
    "subtitle": "Direct-mapped cache · 局部性原理",
    "intro": "CPU 读取主存比读寄存器慢很多。Cache 像桌面上的常用书：先把可能继续用的一整块数据搬到离 CPU 更近的地方，下次访问可以直接找到。",
    "definition": "Cache 是位于处理器与较慢存储之间的高速存储层。直接映射缓存中，主存块号除以缓存行数的余数决定唯一缓存行，商作为 tag；命中需要有效位为 1 且 tag 匹配。",
    "example": "设 4 行、每块 4 字节。地址 0 和 1 属于块 0（行 0、tag 0），先访问 0 会 miss，再访问 1 会 hit。访问 16 属于块 4（行 0、tag 1），替换原来的块 0。",
    "usage": "CPU 的 L1/L2/L3 缓存利用程序的时间和空间局部性，加速指令和数据访问。连续遍历数组通常比随机访存更友好。",
    "mistakes": [
      "Cache miss 不等于缺页，前者是缓存层次现象。",
      "直接映射的同一行只能保存一个块，容量未满也可能发生冲突。",
      "真实 CPU 的多级、组相联缓存更复杂，本模拟只展示直接映射。"
    ],
    "simulator": "cache",
    "code": "// 教学：4 行、块大小 4 字节\nint block = addr / 4;\nint index = block % 4;\nint tag = block / 4;\nbool hit = valid[index] && tags[index] == tag;\nif (!hit) {\n    valid[index] = true;\n    tags[index] = tag; // 从下级存储装入块\n}",
    "complexity": "索引与 tag 检查 O(1) · 4 行示例"
  },
  "virtual": {
    "id": "virtual",
    "title": "虚拟内存",
    "subtitle": "Virtual memory · Paging",
    "intro": "每个进程都像拥有自己的一整张内存地图。程序看见的是虚拟地址，硬件依据操作系统管理的页表把它翻译成真实内存中的物理地址。",
    "definition": "虚拟内存将进程地址空间与物理存储分离。分页把地址拆成虚拟页号 VPN 与页内偏移；页表项提供物理页框号 PFN、存在位及权限等信息。存在位无效可能触发缺页异常，由操作系统处理。",
    "example": "页面大小为 256 B，虚拟地址 300 = 1×256 + 44。若虚拟页 1 映射到物理页框 5，则物理地址为 5×256 + 44 = 1324。",
    "usage": "进程间地址空间隔离、按需调页、内存映射文件、共享库和保护机制。TLB 缓存近期的地址转换结果。",
    "mistakes": [
      "虚拟地址不一定在某个固定物理地址上。",
      "缺页异常不一定需要读磁盘，也可能是首次分配或非法访问。",
      "页内偏移在地址翻译中保持不变；仅页号被转换。"
    ],
    "simulator": "virtual",
    "code": "constexpr int pageSize = 256;\nint vpn = va / pageSize;\nint offset = va % pageSize;\n// 教学页表，-1 表示未驻留\nint pfn = pageTable[vpn];\nif (pfn == -1) {\n    // 缺页异常：交给操作系统处理\n} else {\n    int pa = pfn * pageSize + offset;\n}",
    "complexity": "不考虑 TLB、多级页表与缺页代价的简化模型"
  },
  "tcp": {
    "id": "tcp",
    "title": "TCP 三次握手",
    "subtitle": "Transmission Control Protocol · Connection setup",
    "intro": "建立可靠连接前，客户端和服务端先互相确认对方能够收发，并约定双方的初始序列号。三次报文像打电话时的「你好」「听到了，你好」「我也听到了」。",
    "definition": "TCP 建连由客户端发送 SYN（seq=x）；服务端返回 SYN+ACK（seq=y, ack=x+1）；客户端发送 ACK（seq=x+1, ack=y+1）。SYN 消耗一个序号，不含数据的纯 ACK 不消耗序号。服务器收到最后 ACK 后进入 ESTABLISHED。",
    "example": "客户端初始序号 100，服务端 500：SYN 100 → SYN+ACK 500/101 → ACK 101/501。双方最终进入已建立状态。",
    "usage": "HTTP/1.1、HTTP/2（通常）、SSH 等使用 TCP 的应用在发送应用层数据前建立连接。",
    "mistakes": [
      "三次握手不是 TCP 三次重传；重传由超时等机制决定。",
      "ACK 序号代表下一次期望接收的字节序号。",
      "TCP 握手不等于 TLS 握手；TCP 连接也不保证应用数据加密。"
    ],
    "simulator": "tcp",
    "code": "// 协议逻辑示意，不是 socket API 实现\n// 客户端 -> 服务端\nSYN(seq = x);\n// 服务端 -> 客户端\nSYN_ACK(seq = y, ack = x + 1);\n// 客户端 -> 服务端\nACK(seq = x + 1, ack = y + 1);\n// 双方连接已建立",
    "complexity": "3 个报文段 · 正常无丢包建连约 1 RTT（客户端）"
  },
  "binary": {
    "id": "binary",
    "title": "二分查找",
    "subtitle": "Binary search · 缩小搜索区间",
    "intro": "在一本按字母排序的词典找单词，不必从第一页翻到最后。先翻中间，判断目标在哪一半，再重复。每次排除约一半候选，因此查找非常快。",
    "definition": "在单调有序的随机访问序列中，维护包含目标的候选闭区间 [l,r]。比较 a[mid] 与 target 后，舍弃不可能含目标的一半。循环直到找到目标或 l>r。",
    "example": "数组 [2,5,8,12,16,23,38]，目标 23。mid=3 对应 12，小于目标；新范围 [4,6]，mid=5 对应 23，查找成功。",
    "usage": "有序数组查找、lower_bound / upper_bound、单调判定问题的答案二分。",
    "mistakes": [
      "前提是序列有序（或判定条件单调）。",
      "闭区间边界更新必须用 mid+1 / mid-1，避免死循环。",
      "mid = l + (r-l)/2 避免 l+r 加法溢出。"
    ],
    "simulator": "binary",
    "code": "int binary_search(const std::vector<int>& a, int x) {\n    int l = 0, r = (int)a.size() - 1;\n    while (l <= r) {\n        int mid = l + (r - l) / 2;\n        if (a[mid] == x) return mid;\n        if (a[mid] < x) l = mid + 1;\n        else r = mid - 1;\n    }\n    return -1;\n}",
    "complexity": "时间 O(log n) · 额外空间 O(1)",
    "strategy": "二分",
    "optimization": "朴素解法从头遍历，最坏检查 n 个元素。利用有序性，每次比较不仅知道当前位置不匹配，还能排除一整半。",
    "condition": "数组按非降序排列，支持 O(1) 随机访问。若重复元素存在，本实现返回任意匹配位置。",
    "strategyWhy": "维护不变量：如果目标存在，就一定在当前 [l,r] 中。每次排除一半并保证不变量继续成立。"
  },
  "bubble": {
    "id": "bubble",
    "title": "冒泡排序",
    "subtitle": "Bubble sort · 相邻交换",
    "intro": "从左到右比较相邻的两个数，如果左边更大，就交换它们。一轮之后，最大的数像泡泡一样浮到最右端；下一轮不再检查已经就位的尾部。",
    "definition": "冒泡排序通过重复相邻比较与交换，将未排序部分的最大元素移到其末端。若一轮无交换，可提前终止。只在严格大于时交换，因此稳定。",
    "example": "[5, 1, 4, 2] 第一轮交换 5 和 1，再交换 5 和 4、5 和 2，得到 [1,4,2,5]。最后的 5 无需再比较。",
    "usage": "适合作为排序入门、稳定性与循环不变量教学；大规模一般使用更高效的排序算法。",
    "mistakes": [
      "内层比较到 n-1-i 之前，否则 j+1 越界。",
      "一轮无交换意味着整个序列有序，可提前退出。",
      "不要声称冒泡总是 O(n log n)，其平均、最坏均为 O(n²)。"
    ],
    "simulator": "bubble",
    "code": "void bubbleSort(std::vector<int>& a) {\n    int n = (int)a.size();\n    for (int i = 0; i < n - 1; ++i) {\n        bool changed = false;\n        for (int j = 0; j < n - 1 - i; ++j) {\n            if (a[j] > a[j + 1]) {\n                std::swap(a[j], a[j + 1]);\n                changed = true;\n            }\n        }\n        if (!changed) break;\n    }\n}",
    "complexity": "平均/最坏 O(n²) · 最好 O(n) · 空间 O(1)",
    "strategy": "排序",
    "optimization": "从每轮扫描全部相邻对，优化为跳过右侧已排序部分；记录是否交换，若无交换则提前停止。",
    "condition": "适用于可比较的序列。稳定、原地；规模较大时通常不选它。",
    "strategyWhy": "相邻交换消除逆序对。每一轮都把当前最大元素送到正确位置，因此已排序区域持续扩大。"
  },
  "bfs": {
    "id": "bfs",
    "title": "广度优先搜索 BFS",
    "subtitle": "Breadth-first search · 按层探索",
    "intro": "把搜索想象成向水面投石产生的波纹：先访问起点，再访问距离它一步的点，接着访问两步的点。队列保证先发现的顶点先被处理。",
    "definition": "BFS 使用先进先出队列遍历图。顶点在入队时标记为已发现；每次出队 u，将尚未发现的邻接顶点入队。因此在无权图中，首次发现顶点时得到最少边数距离。",
    "example": "从 A 出发，A 连 B、C，B 连 D，C 连 E。队列先为 [A]，处理 A 后为 [B,C]，处理 B 后为 [C,D]，最终按 A,B,C,D,E 层次遍历（同层顺序取决于邻接表）。",
    "usage": "无权图最短路、迷宫最少步数、树的层序遍历、连通性与网络探索。",
    "mistakes": [
      "必须在入队时标记，避免一个顶点重复入队。",
      "存在不同权重的边时，普通 BFS 不保证总代价最小。",
      "有向图只沿边方向访问；非连通图一次 BFS 只覆盖起点可达部分。"
    ],
    "simulator": "bfs",
    "code": "void bfs(const std::vector<std::vector<int>>& g, int s) {\n    std::vector<bool> seen(g.size(), false);\n    std::queue<int> q;\n    seen[s] = true; q.push(s);\n    while (!q.empty()) {\n        int u = q.front(); q.pop();\n        for (int v : g[u]) {\n            if (seen[v]) continue;\n            seen[v] = true;\n            q.push(v);\n        }\n    }\n}",
    "complexity": "邻接表时间 O(V+E) · 额外空间 O(V)",
    "strategy": "搜索 / 图算法",
    "optimization": "朴素枚举从起点出发的所有路径可能指数增长，且容易在环中重复。BFS 只将每个顶点入队一次，避免重复探索。",
    "condition": "无权图或每条边代价相同；若需要非负权最短路，应使用 Dijkstra 等。",
    "strategyWhy": "队列保持按发现层次的拓展顺序。所有长度为 d 的路径先于长度 d+1 的路径被处理。"
  },
  "two-pointer": {
    "id": "two-pointer",
    "title": "有序数组两数之和",
    "subtitle": "Two pointers · 相向指针",
    "intro": "在升序数组中，用最左、最右的两个数尝试凑目标和。和太小就右移左指针，让和变大；和太大就左移右指针，让和变小。",
    "definition": "维持 i<j 的候选区间，依据 a[i]+a[j] 与目标的比较，排除不可能构成解的端点。每个指针最多向内移动 n 次。",
    "example": "[1,3,4,6,9] 找和为 10 的一对，1+9=10，直接找到下标 0 与 4。",
    "usage": "有序两数之和、去重、合并有序序列等双指针问题。",
    "mistakes": [
      "这个相向移动规则要求数组有序。",
      "i 与 j 必须是不同下标。",
      "整数求和可能溢出，复杂场景用 long long。"
    ],
    "simulator": "two-pointer",
    "code": "std::pair<int,int> twoSum(const std::vector<int>& a, long long x) {\n    int i = 0, j = (int)a.size() - 1;\n    while (i < j) {\n        long long sum = (long long)a[i] + a[j];\n        if (sum == x) return {i, j};\n        if (sum < x) ++i;\n        else --j;\n    }\n    return {-1, -1};\n}",
    "complexity": "时间 O(n) · 空间 O(1)",
    "strategy": "双指针",
    "optimization": "朴素枚举 n(n-1)/2 对，时间 O(n²)。有序性使每次可以排除一个端点，降低到 O(n)。",
    "condition": "输入按非降序排序。若输入无序，排序会额外花费 O(n log n)，并需保留原下标。",
    "strategyWhy": "如果 sum<x，则固定 i 的任意更小 j 都不够大；如果 sum>x，则固定 j 的任意更大 i 都太大。"
  },
  "dp": {
    "id": "dp",
    "title": "爬楼梯（动态规划）",
    "subtitle": "Dynamic programming · 状态转移",
    "intro": "每次爬 1 或 2 阶，问到达第 n 阶有多少种路径。最后一步只可能从 n-1 或 n-2 阶来，所以可以重用这两个较小问题的答案。",
    "definition": "令 dp[i] 为到达 i 阶的方案数，dp[0]=1（空路径）、dp[1]=1。对 i≥2，dp[i]=dp[i-1]+dp[i-2]。",
    "example": "n=4 时，dp=[1,1,2,3,5]，有 5 种路径。",
    "usage": "计数、最优化、字符串对齐、背包和具有重复子问题的决策问题。",
    "mistakes": [
      "先定义状态含义再写转移。",
      "dp[0]=1 表示一种空路径，不是 0。",
      "本例限制 n≤40，避免演示整数过大；一般要考虑溢出。"
    ],
    "simulator": "dp",
    "code": "long long climb(int n) {\n    std::vector<long long> dp(n + 1);\n    dp[0] = 1;\n    if (n >= 1) dp[1] = 1;\n    for (int i = 2; i <= n; ++i)\n        dp[i] = dp[i-1] + dp[i-2];\n    return dp[n];\n}",
    "complexity": "时间 O(n) · 空间 O(n)，可滚动优化至 O(1)",
    "strategy": "动态规划",
    "optimization": "朴素递归反复计算相同的子问题，时间呈指数增长。保存每个状态一次，将复杂度降至 O(n)。",
    "condition": "只有 1 或 2 阶的步长，顺序不同算不同路径。",
    "strategyWhy": "按照最后一步分类，两类路径互不重叠；小状态已经满足转移所需依赖。"
  },
  "complexity": {
    "id": "complexity",
    "title": "时间与空间复杂度",
    "subtitle": "Complexity · 操作次数的增长",
    "intro": "不要只问一段代码运行了多少毫秒，而要问输入变大时，工作量增长得有多快。假如 n 翻倍，线性循环的工作量约翻倍，二重循环的工作量变为四倍，而每次折半的循环只多运行一次。",
    "definition": "时间复杂度刻画基本操作次数 T(n) 随输入规模 n 增长的渐近上界；O(f(n)) 表示存在常数 c、n₀，使足够大的 n 满足 T(n)≤c·f(n)。空间复杂度同理分析额外存储量。Θ 表示渐近紧界。",
    "example": "对于 n=8，一重循环执行 8 次，完整二重循环执行 64 次，每轮让整数 m 除以 2 的循环执行 4 次（8→4→2→1→0）。",
    "usage": "比较算法在更大输入下的可扩展性，选择合适的数据结构及查询策略。复杂度并不直接等同于真实耗时。",
    "mistakes": [
      "O(1) 是次数不随输入规模变化，不一定只有一次操作。",
      "O(n²) 不是指恰好执行 n² 次；常数及低阶项被忽略。",
      "应说明最坏、平均或最好情况，并区分输入空间与额外空间。"
    ],
    "simulator": "complexity",
    "code": "// 比较三种循环的基本操作次数\nint linear = 0, quadratic = 0, logCount = 0;\nfor (int i = 0; i < n; ++i)\n    ++linear;\nfor (int i = 0; i < n; ++i)\n    for (int j = 0; j < n; ++j)\n        ++quadratic;\nfor (int m = n; m > 0; m /= 2)\n    ++logCount;",
    "complexity": "线性 Θ(n) · 二重循环 Θ(n²) · 折半循环 Θ(log n) · 额外空间 O(1)",
    "strategy": "复杂度分析",
    "optimization": "用增长趋势而非少量固定数据的运行时间比较算法。若能通过有序性将线性扫描改为二分，比较次数的数量级从 n 降到 log n。",
    "condition": "以下操作数针对示例循环结构；实际算法应分析所有循环、递归、数据分布和存储。",
    "strategyWhy": "只统计同一种基本操作。增大 n 时，比较三种模型的计数增长；这有助于看清输入规模与工作量的关系。"
  },
  "sequential-search": {
    "id": "sequential-search",
    "title": "线性扫描（枚举）",
    "subtitle": "Linear search · 穷举候选",
    "intro": "没有额外结构时，从第一个元素开始，逐个检查直到命中。枚举是许多优化算法的起点：先保证正确，再寻找可排除的候选。",
    "definition": "线性查找按给定顺序逐个比较元素与目标，返回首个匹配下标或 -1。",
    "example": "[6,1,8,3] 找 8，比较 6、1、8 后返回下标 2。",
    "usage": "未排序的小数组、一次性查找、遍历所有候选的基础策略。",
    "mistakes": [
      "下标从 0 开始。",
      "未找到必须处理返回 -1。",
      "仅为一次查找先排序可能比直接扫描更慢。"
    ],
    "simulator": "enumeration",
    "code": "int linearSearch(const std::vector<int>& a, int x) {\n    for (int i = 0; i < (int)a.size(); ++i)\n        if (a[i] == x) return i;\n    return -1;\n}",
    "complexity": "时间 O(n) · 额外空间 O(1)",
    "strategy": "枚举",
    "optimization": "若需要大量查找，可用哈希表预处理；若序列有序，可以用二分查找。仅一次遍历通常不必建立索引。",
    "condition": "对任意可比较元素序列适用，无需预排序。",
    "strategyWhy": "每个候选都检查一次，因此在找不到时也能保证没有遗漏。"
  }
};
