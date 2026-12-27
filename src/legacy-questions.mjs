export const legacyQuestions = {
  "pointer": {
    "q": "int x = 7; int* p = &x; *p = 12; 现在 x 的值是多少？",
    "options": [
      "7",
      "12",
      "x 的地址"
    ],
    "correct": 1,
    "explanation": "*p 表示 p 指向的 x，对 *p 赋值就会修改 x。"
  },
  "linked": {
    "q": "已知节点 p，向它后面插入新节点 q，哪种顺序正确？",
    "options": [
      "p->next=q; q->next=p->next;",
      "q->next=p->next; p->next=q;",
      "q=p; p->next=q;"
    ],
    "correct": 1,
    "explanation": "先保留原后继，再修改 p 的 next；反过来会让 q 指向自己。"
  },
  "cache": {
    "q": "4 行 Cache，每块 4 字节，先访问地址 0，再访问地址 3，第二次通常是？",
    "options": [
      "命中",
      "未命中",
      "缺页"
    ],
    "correct": 0,
    "explanation": "两个字节位于同一主存块，第一次 miss 已将整个块装入。"
  },
  "virtual": {
    "q": "页大小 256 B，虚拟地址 513 的页号与偏移分别为？",
    "options": [
      "页号 1，偏移 257",
      "页号 2，偏移 1",
      "页号 2，偏移 0"
    ],
    "correct": 1,
    "explanation": "513 ÷ 256 的整数商为 2，余数为 1。"
  },
  "tcp": {
    "q": "客户端 SYN 的 seq=100，服务端 SYN+ACK 的 ack 应为？",
    "options": [
      "100",
      "101",
      "500"
    ],
    "correct": 1,
    "explanation": "SYN 占用一个序号，所以服务端确认下一个期望序号为 101。"
  },
  "binary": {
    "q": "有 1024 个有序元素，二分查找的数量级为何？",
    "options": [
      "1024 次",
      "约 10 次（最坏 11 次比较）",
      "约 512 次"
    ],
    "correct": 1,
    "explanation": "区间每次缩减一半，复杂度是 O(log n)。"
  },
  "bubble": {
    "q": "升序冒泡排序第一轮结束后，一定就位的是哪个元素？",
    "options": [
      "最小元素",
      "最大元素",
      "中间元素"
    ],
    "correct": 1,
    "explanation": "从左至右，相邻交换会将最大值一路推到末端。"
  },
  "bfs": {
    "q": "为什么 BFS 用队列，而 DFS 常使用栈或递归？",
    "options": [
      "队列能按发现顺序、逐层扩展",
      "队列总能让空间复杂度为 O(1)",
      "队列自动排序顶点"
    ],
    "correct": 0,
    "explanation": "先进先出使距离较近的顶点先被处理，保持层次顺序。"
  },
  "two-pointer": {
    "q": "有序数组中最左与最右的和小于目标，如何移动？",
    "options": [
      "左指针右移",
      "右指针左移",
      "两个指针都右移"
    ],
    "correct": 0,
    "explanation": "最右值已最大，当前左值不可能与其他候选凑出目标，因此排除左值。"
  },
  "dp": {
    "q": "爬 3 阶（每次 1 或 2 阶）的方案数？",
    "options": [
      "2",
      "3",
      "4"
    ],
    "correct": 1,
    "explanation": "1+1+1、1+2、2+1，共 3 种。"
  },
  "complexity": {
    "q": "输入规模由 n 变为 2n，完整的两层各执行 n 次的嵌套循环，操作次数变为多少倍？",
    "options": [
      "2 倍",
      "4 倍",
      "只增加 1 次"
    ],
    "correct": 1,
    "explanation": "n² 变成 (2n)²=4n²。"
  },
  "sequential-search": {
    "q": "在 n 个元素的无序数组中，目标不存在时需要比较几次？",
    "options": [
      "log n",
      "n",
      "1"
    ],
    "correct": 1,
    "explanation": "没有顺序信息，最坏必须排除所有 n 个候选。"
  }
};
