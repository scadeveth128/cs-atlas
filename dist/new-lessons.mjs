export const newLessons = {
  "static-list": {
    "id": "static-list",
    "title": "静态链表",
    "subtitle": "基础课程 · 静态链表",
    "intro": "当题目规定只能用数组，却要做到插入时不移动整段元素，怎么办？可以在数组里模拟链接。",
    "definition": "用数组下标代替指针：每个槽保存值和下一个槽的下标。另有空闲链管理可用槽。",
    "principle": "例如 head=2，node[2].next=5，node[5].next=-1。遍历只跟随 next，不要求物理相邻。插入新槽3时先令 next[3]=5，再令 next[2]=3。",
    "example": "将节点2与5之间插入3后，逻辑次序是2→3→5；空闲链需要移除3。",
    "usage": "固定内存池、竞赛中的邻接表与链式结构。",
    "contrast": "与普通顺序表不同，数组下标不是逻辑位置；删除需把槽归还空闲链。",
    "exam": "已知前驱插删 O(1)，从头找第k个仍为 O(k)；容量固定。",
    "tip": "用 -1 作为空指针哨兵时不要把它当数组下标。",
    "mistakes": [
      "与普通顺序表不同，数组下标不是逻辑位置；删除需把槽归还空闲链。",
      "用 -1 作为空指针哨兵时不要把它当数组下标。"
    ]
  },
  "deque": {
    "id": "deque",
    "title": "双端队列",
    "subtitle": "基础课程 · 双端队列",
    "intro": "假如排队不仅能从队尾加入，还要从队首加入优先任务，普通队列就不够了。",
    "definition": "双端队列（deque）允许在两端插入删除。C++ std::deque 还支持随机访问。",
    "principle": "可用环形缓冲或分段数组实现。push_front 向前移动逻辑起点；push_back 向后扩展末端；空队列必须先判空。",
    "example": "[2,3] push_front(1)，push_back(4)，pop_front() 后为[2,3,4]。",
    "usage": "滑动窗口最大值、01 BFS、任务队列。",
    "contrast": "std::deque 不保证元素连续存储，不能把 &d[0]+i 当 d[i]。",
    "exam": "两端操作通常为常数级，插入中间线性；维护单调队列常用摊还 O(n)。",
    "tip": "取 front/back 前检查 empty()。",
    "mistakes": [
      "std::deque 不保证元素连续存储，不能把 &d[0]+i 当 d[i]。",
      "取 front/back 前检查 empty()。"
    ]
  },
  "expression": {
    "id": "expression",
    "title": "表达式求值",
    "subtitle": "基础课程 · 表达式求值",
    "intro": "为什么 2+3×4 得到14，而不是20？计算器不能只从左向右逐个做运算。",
    "definition": "中缀表达式按优先级与结合性解释；后缀表达式可借助操作数栈直接求值。",
    "principle": "把中缀转换后缀时，遇操作数直接输出；遇运算符按优先级弹栈；括号控制边界。求后缀时二元运算先弹右操作数再弹左操作数。",
    "example": "2 3 4 * +：压2、3、4，弹3与4算12，再弹2和12算14。",
    "usage": "编译器语法分析、计算器。",
    "contrast": "减法和除法不能交换操作数；一元负号和二元减号要区分。",
    "exam": "每个符号至多入栈、出栈一次，时间 O(n)；检查括号合法性。",
    "tip": "整数除法与浮点除法的语义不同。",
    "mistakes": [
      "减法和除法不能交换操作数；一元负号和二元减号要区分。",
      "整数除法与浮点除法的语义不同。"
    ]
  },
  "avl": {
    "id": "avl",
    "title": "AVL 平衡树",
    "subtitle": "基础课程 · AVL 平衡树",
    "intro": "普通搜索树依次插入1、2、3可能长成链；怎样把查找路径限制在对数长度？",
    "definition": "AVL 是二叉搜索树且每个节点左右子树高度差绝对值不超过1。",
    "principle": "插入后沿祖先回溯更新高度。LL 用右旋，RR 用左旋，LR/RL 先对子树旋转再反向旋转根。旋转保持中序序列不变。",
    "example": "依次插入30、20、10，30失衡，右旋后20为根，10与30为左右孩子。",
    "usage": "有序索引和动态字典。",
    "contrast": "平衡不是左右节点数完全相同；旋转不能破坏键的大小顺序。",
    "exam": "查找、插入、删除 O(log n)；删除可能沿多级祖先调整。",
    "tip": "更新高度要先更新被旋转下去的节点。",
    "mistakes": [
      "平衡不是左右节点数完全相同；旋转不能破坏键的大小顺序。",
      "更新高度要先更新被旋转下去的节点。"
    ]
  },
  "huffman": {
    "id": "huffman",
    "title": "哈夫曼树",
    "subtitle": "基础课程 · 哈夫曼树",
    "intro": "频繁出现的字符能否用更短的编码，从而节省总空间，又能无歧义解码？",
    "definition": "哈夫曼树是给定非负权叶节点的最小带权路径长度二叉树，叶到根的边数为码长。",
    "principle": "用小根堆反复取最轻的两棵树，合并为权和的新根，再入堆；边标0/1得到前缀码。",
    "example": "权2、3、7：先合2+3=5，再5+7=12；WPL=2×2+3×2+7×1=17。",
    "usage": "压缩编码，以及最优合并问题。",
    "contrast": "编码不唯一，但加权长度最优；不能把内部节点也当字符。",
    "exam": "贪心正确性依靠最轻两个可安排为最深兄弟；堆实现 O(n log n)。",
    "tip": "只有一种字符时，实际编码仍需定义可解码的约定。",
    "mistakes": [
      "编码不唯一，但加权长度最优；不能把内部节点也当字符。",
      "只有一种字符时，实际编码仍需定义可解码的约定。"
    ]
  },
  "btree": {
    "id": "btree",
    "title": "B 树与 B+ 树",
    "subtitle": "基础课程 · B 树与 B+ 树",
    "intro": "数据库索引若每经一个树节点就读一次磁盘，普通二叉树高度太大。需要让一个节点容纳很多键。",
    "definition": "B 树是按阶约束的多路平衡搜索树；B+ 树通常把记录或记录引用存于叶节点，内部键用于导航。",
    "principle": "节点内先定位范围，然后进入对应子页；页满后分裂，删除不足时借用或合并。B+ 叶常串联，利于连续范围扫描。",
    "example": "内部键20、40可把查询35引向中间子页；范围20到50顺着叶链读即可。",
    "usage": "文件系统、数据库页索引。",
    "contrast": "B+树所有数据搜索最终到叶，B树记录也可能在内部节点；阶的定义需按题目。",
    "exam": "高扇出减少磁盘 I/O；平衡保证对数树高。",
    "tip": "计算阶、最少键数时先明确根是否例外。",
    "mistakes": [
      "B+树所有数据搜索最终到叶，B树记录也可能在内部节点；阶的定义需按题目。",
      "计算阶、最少键数时先明确根是否例外。"
    ]
  },
  "selection": {
    "id": "selection",
    "title": "直接选择排序",
    "subtitle": "基础课程 · 直接选择排序",
    "intro": "如果每轮直接找出剩余元素中的最小值并放到当前位置，就能逐步建好有序前缀。",
    "definition": "第 i 趟在未排序区间 [i,n) 选最小元素，与 a[i] 交换。",
    "principle": "维护不变量：前 i 个元素是全局最小的 i 个且有序。扫描后只交换一次；不必像冒泡那样逐次交换相邻项。",
    "example": "[4,1,3,2] 第一趟交换4与1→[1,4,3,2]，第二趟→[1,2,3,4]。",
    "usage": "交换代价大而比较便宜的小规模选择问题。",
    "contrast": "通常不稳定，如[2a,2b,1]交换后两个2逆序。",
    "exam": "比较次数 n(n−1)/2，最好最坏均 O(n²)，额外 O(1)。",
    "tip": "内层更新最小下标，不直接交换每次遇到的小值。",
    "mistakes": [
      "通常不稳定，如[2a,2b,1]交换后两个2逆序。",
      "内层更新最小下标，不直接交换每次遇到的小值。"
    ]
  },
  "radix": {
    "id": "radix",
    "title": "基数排序",
    "subtitle": "基础课程 · 基数排序",
    "intro": "整数或字符串可以按一位一位分类，而不必直接比较整个键。",
    "definition": "LSD 基数排序从最低位到最高位，对每位执行稳定排序；MSD 从最高位开始分桶递归。",
    "principle": "固定非负整数按个位稳定分桶收集，再按十位稳定分桶收集。稳定性保留低位已确定的顺序。",
    "example": "[21,12,11] 个位整理为[21,11,12]，十位整理为[11,12,21]。",
    "usage": "定长整数、编码键的大规模排序。",
    "contrast": "并非所有比较排序都可直接替换基数排序；负数需单独处理或编码。",
    "exam": "d位、基数b，LSD 时间 O(d(n+b))，桶辅助空间 O(n+b)。",
    "tip": "先明确位数、基数及稳定收集方式。",
    "mistakes": [
      "并非所有比较排序都可直接替换基数排序；负数需单独处理或编码。",
      "先明确位数、基数及稳定收集方式。"
    ]
  },
  "adt": {
    "id": "adt",
    "title": "抽象数据类型 ADT",
    "subtitle": "基础课程 · 抽象数据类型 ADT",
    "intro": "你使用栈时关心 push/pop 的规则，而不必先决定栈用数组还是链表。",
    "definition": "ADT 规定值集合和允许操作的语义，不规定具体存储实现。",
    "principle": "先定义操作前提与结果，例如 pop 从非空栈移除最近压入值；随后选存储结构实现接口和不变量。",
    "example": "同一 Stack 接口能由 vector 或链表实现，调用者不需要知道底层。",
    "usage": "容器、接口设计、模块化。",
    "contrast": "类型的行为与实现分离；数据结构是实现的一种具体选择。",
    "exam": "描述 ADT 的操作和边界，比较不同实现的时间空间代价。",
    "tip": "空栈 pop 的处理应在接口中定义。",
    "mistakes": [
      "类型的行为与实现分离；数据结构是实现的一种具体选择。",
      "空栈 pop 的处理应在接口中定义。"
    ]
  },
  "asymptotic": {
    "id": "asymptotic",
    "title": "渐近符号 O / Ω / Θ",
    "subtitle": "基础课程 · 渐近符号 O / Ω / Θ",
    "intro": "两个程序在小输入时差别不大，但输入翻倍以后，哪个增长更快？",
    "definition": "O 是渐近上界，Ω 是下界，Θ 表示上下界同阶；都忽略足够大 n 时的常数因子。",
    "principle": "若 f(n)=3n²+2n+7，n≥1 时 n²≤f(n)≤12n²，因此 f(n)=Θ(n²)。",
    "example": "线性查找最坏 Θ(n)，二分最坏 Θ(log n)。",
    "usage": "估算大规模运行增长、比较算法。",
    "contrast": "O(n²) 不等于一定二次增长；线性函数也属于 O(n²)。",
    "exam": "分析最坏/平均/最好情形时先定义代价；常数与低阶项不影响紧界。",
    "tip": "不要把两个独立循环的 O(n)+O(n) 写成 O(n²)。",
    "mistakes": [
      "O(n²) 不等于一定二次增长；线性函数也属于 O(n²)。",
      "不要把两个独立循环的 O(n)+O(n) 写成 O(n²)。"
    ]
  },
  "string-storage": {
    "id": "string-storage",
    "title": "串的存储",
    "subtitle": "基础课程 · 串的存储",
    "intro": "字符串不仅是一行文字，它在程序里必须有明确的长度和编码。",
    "definition": "串是字符序列；C 字符串以空字符终止，std::string 持有长度与字符序列。",
    "principle": "访问第i个 char 通常按字节下标；UTF-8 一个字符可能占多字节；终止符不计入 C 字符串长度。",
    "example": "char s[]=\"abc\" 占4个 char，std::string(\"abc\").size() 为3。",
    "usage": "文本处理、协议解析、模式匹配。",
    "contrast": "字符数与字节数不同；std::string 可包含空字符。",
    "exam": "定长/堆分配/块链存储的取舍，访问与拼接复杂度。",
    "tip": "传给 C API 时留意 c_str() 的寿命和内部空字符。",
    "mistakes": [
      "字符数与字节数不同；std::string 可包含空字符。",
      "传给 C API 时留意 c_str() 的寿命和内部空字符。"
    ]
  },
  "pattern-match": {
    "id": "pattern-match",
    "title": "朴素模式匹配",
    "subtitle": "基础课程 · 朴素模式匹配",
    "intro": "从一段日志找单词 error，可以把模式串放到每个可能起点逐字比较。",
    "definition": "在长度 n 文本中检查长度 m 模式的全部 n−m+1 个起点。",
    "principle": "每个位置 j 从模式开头比较，失配就让起点右移1；完整匹配时报告起点。",
    "example": "文本 ababac，模式 abac：起点0第三/后续失配，最终起点2匹配。",
    "usage": "短文本搜索、理解 KMP 的基线。",
    "contrast": "失配后简单右移不是跳过所有已比较字符；模式为空需约定。",
    "exam": "最坏 Θ((n−m+1)m)，额外 O(1)。",
    "tip": "循环条件用 i+m≤n 避免越界。",
    "mistakes": [
      "失配后简单右移不是跳过所有已比较字符；模式为空需约定。",
      "循环条件用 i+m≤n 避免越界。"
    ]
  },
  "binary-num": {
    "id": "binary-num",
    "title": "进制转换",
    "subtitle": "基础课程 · 进制转换",
    "intro": "计算机用两种稳定状态表达信息，因此十进制数字要能变成按位权表示的形式。",
    "definition": "基数 b 的数字 d_i 权重 b^i，总值为各位加权和。",
    "principle": "十进制转二进制用反复除2取余并倒序；二进制转十进制按2的幂求和；十六进制每位对应4个二进制位。",
    "example": "13÷2依次余1、0、1、1，倒序1101；8+4+1=13。",
    "usage": "地址、位掩码、机器指令。",
    "contrast": "数值与表示不同；前导0不改变无符号值。",
    "exam": "整数转进制、位宽与范围、小数逐次乘基数。",
    "tip": "n位无符号整数范围0到2^n−1。",
    "mistakes": [
      "数值与表示不同；前导0不改变无符号值。",
      "n位无符号整数范围0到2^n−1。"
    ]
  },
  "alu": {
    "id": "alu",
    "title": "运算器与 ALU",
    "subtitle": "基础课程 · 运算器与 ALU",
    "intro": "CPU 怎么把两个寄存器中的数字做加法？并非运行软件循环，而是组合逻辑直接处理位。",
    "definition": "ALU 是由控制信号选择算术/逻辑操作的组合电路，常产生结果及状态标志。",
    "principle": "全加器接收两位与进位，输出和与进位。串联或超前进位形成多位加法；补码减法可转成 A+取反B+1。",
    "example": "4位0111+0001=1000，无符号为8，有符号补码解释发生正溢出。",
    "usage": "整数指令、地址计算、比较与分支。",
    "contrast": "进位标志与有符号溢出不是同一回事。",
    "exam": "补码加减、溢出判定、ALU 控制与加法器延时。",
    "tip": "位宽固定时只保留低位，高位进位单独处理。",
    "mistakes": [
      "进位标志与有符号溢出不是同一回事。",
      "位宽固定时只保留低位，高位进位单独处理。"
    ]
  },
  "memory-mapping": {
    "id": "memory-mapping",
    "title": "Cache 地址映射",
    "subtitle": "基础课程 · Cache 地址映射",
    "intro": "主存块远多于缓存行，CPU 必须迅速判断某块该存在哪一行。",
    "definition": "直接映射每个主存块仅可去一个行；全相联可去任意行；组相联先定位组，再比较组内各路标记。",
    "principle": "地址拆成 tag、组索引、块内偏移。行有效且 tag 相等才命中；未命中时装入块，组相联还需替换策略。",
    "example": "4行、每块4B直接映射：地址20块号5、行1、tag1、偏移0。",
    "usage": "Cache 设计、访存优化。",
    "contrast": "Cache 地址映射不是虚拟地址到物理地址的页表映射。",
    "exam": "组数=容量/(块大小×路数)；索引位 log2(组数)，偏移位 log2(块大小)。",
    "tip": "先写出单位是字节还是字，避免少乘一个块大小。",
    "mistakes": [
      "Cache 地址映射不是虚拟地址到物理地址的页表映射。",
      "先写出单位是字节还是字，避免少乘一个块大小。"
    ]
  },
  "risc": {
    "id": "risc",
    "title": "RISC 与 CISC",
    "subtitle": "基础课程 · RISC 与 CISC",
    "intro": "不同处理器指令风格决定编译器怎样把程序翻译为机器动作。",
    "definition": "RISC 倾向规则指令格式和 load/store；CISC 常提供丰富复杂指令及多种寻址形式。这是设计倾向而非绝对界线。",
    "principle": "RISC 常将读内存、运算、写回分为多条指令；复杂指令可在现代 CPU 内部拆成微操作。",
    "example": "对内存变量加1，某种 load/store 体系需 LOAD、ADD、STORE；另一体系可能支持内存操作数。",
    "usage": "ISA、编译器、微架构。",
    "contrast": "不能仅按指令数判断执行时间；现代实现内部可能相似。",
    "exam": "指令长度、寄存器、寻址、控制器设计及流水线取舍。",
    "tip": "区分 ISA 的规范与具体芯片如何实现。",
    "mistakes": [
      "不能仅按指令数判断执行时间；现代实现内部可能相似。",
      "区分 ISA 的规范与具体芯片如何实现。"
    ]
  },
  "control": {
    "id": "control",
    "title": "控制器",
    "subtitle": "基础课程 · 控制器",
    "intro": "ALU 可以加减，但哪个周期选什么源，何时读写寄存器？控制器负责安排。",
    "definition": "控制器从指令码、时序和标志生成控制信号，协调数据通路。",
    "principle": "取指读取 PC 对应指令；译码确定操作与寄存器；执行选 ALU；访存与回写按指令需要启用。硬布线或微程序实现控制。",
    "example": "ADD R1,R2,R3 选 R2/R3 输入 ALU，加法后使能 R1 写回。",
    "usage": "CPU 设计、指令执行分析。",
    "contrast": "数据通路搬运数据，控制通路决定怎样搬运。",
    "exam": "硬布线速度与微程序灵活性的取舍；时序信号。",
    "tip": "不能在同一个阶段无条件写入目标寄存器。",
    "mistakes": [
      "数据通路搬运数据，控制通路决定怎样搬运。",
      "不能在同一个阶段无条件写入目标寄存器。"
    ]
  },
  "hazards": {
    "id": "hazards",
    "title": "流水线冒险",
    "subtitle": "基础课程 · 流水线冒险",
    "intro": "流水线多条指令重叠时，后一条可能在前一条完成前就需要它的结果。",
    "definition": "结构冒险是争用资源，数据冒险是操作数依赖，控制冒险是下一条指令地址不确定。",
    "principle": "RAW 依赖可通过转发把结果送给后续 EX；load-use 可能需停顿；分支错误预测则冲刷错误路径。",
    "example": "ADD R1,R2,R3 后 SUB R4,R1,R5，需要前者产生 R1 才能正确执行。",
    "usage": "CPU 性能与编译器指令调度。",
    "contrast": "停顿不等于指令消失；冲刷丢弃错误路径上的年轻指令。",
    "exam": "画时序图并计算额外周期，考虑转发条件和资源限制。",
    "tip": "题目未给转发或分支方案时不能假定零停顿。",
    "mistakes": [
      "停顿不等于指令消失；冲刷丢弃错误路径上的年轻指令。",
      "题目未给转发或分支方案时不能假定零停顿。"
    ]
  },
  "bus-types": {
    "id": "bus-types",
    "title": "总线分类",
    "subtitle": "基础课程 · 总线分类",
    "intro": "CPU、主存、设备之间不可能每个部件都与所有部件单独拉线，需要传输通道和协议。",
    "definition": "总线按功能可分数据、地址、控制信号；按范围有片内、系统与外设互连等。现代系统也常使用点对点互连。",
    "principle": "一次读事务指定地址，发送读控制信号，目标返回数据，必要时握手等待。宽度与传输速率影响带宽。",
    "example": "32位并行数据总线一次可传4字节；地址位宽决定可区分地址数量（按字节时）。",
    "usage": "主板互连、访存、I/O。",
    "contrast": "总线频率不必等于 CPU 频率；地址总线位宽不同于数据位宽。",
    "exam": "带宽=每次有效传输字节数×每秒传输次数，注意有效率。",
    "tip": "串行总线可凭高信号速率获得高带宽。",
    "mistakes": [
      "总线频率不必等于 CPU 频率；地址总线位宽不同于数据位宽。",
      "串行总线可凭高信号速率获得高带宽。"
    ]
  },
  "arbitration": {
    "id": "arbitration",
    "title": "总线仲裁",
    "subtitle": "基础课程 · 总线仲裁",
    "intro": "DMA 与 CPU 同时想使用共享总线时，必须决定谁先获得使用权。",
    "definition": "总线仲裁根据请求和策略授予某一主设备共享总线访问权。",
    "principle": "集中仲裁由仲裁器接收请求并返回授权；固定优先级、轮询等策略权衡延迟与公平。分布式方案由设备共同决策。",
    "example": "CPU 和 DMA 同时请求，轮询本次 DMA 优先；完成后再授权 CPU。",
    "usage": "共享互连、DMA 调度。",
    "contrast": "仲裁决定总线使用权，不决定进程 CPU 时间片。",
    "exam": "链式查询、计数器定时查询、独立请求的优缺点。",
    "tip": "固定优先级可能让低优先级长期等待。",
    "mistakes": [
      "仲裁决定总线使用权，不决定进程 CPU 时间片。",
      "固定优先级可能让低优先级长期等待。"
    ]
  },
  "io-mode": {
    "id": "io-mode",
    "title": "I/O 控制方式",
    "subtitle": "基础课程 · I/O 控制方式",
    "intro": "设备可能远慢于 CPU。如果 CPU 每次都等待设备完成，计算资源就被浪费了。",
    "definition": "程序查询、中断驱动、DMA 是不同的 I/O 控制方式，分别由 CPU 轮询、设备通知或 DMA 控制器传输数据。",
    "principle": "轮询不断读状态寄存器；中断方式启动后继续运行，设备就绪触发处理；DMA 初始化地址长度后直接与内存搬运块，完成通常中断。",
    "example": "读取磁盘大块数据时 DMA 减少 CPU 逐字搬运开销。",
    "usage": "设备驱动、系统性能优化。",
    "contrast": "DMA 并非完全不需要 CPU，初始化和收尾仍需要。",
    "exam": "比较 CPU 参与程度、数据粒度、总线竞争与中断开销。",
    "tip": "I/O 完成中断与传输过程本身要分开理解。",
    "mistakes": [
      "DMA 并非完全不需要 CPU，初始化和收尾仍需要。",
      "I/O 完成中断与传输过程本身要分开理解。"
    ]
  },
  "functions": {
    "id": "functions",
    "title": "函数与作用域",
    "subtitle": "基础课程 · 函数与作用域",
    "intro": "程序重复执行一段逻辑时，不必每次复制代码；函数还让变量的可见范围更清晰。",
    "definition": "函数有参数、返回类型和函数体；作用域规定名字在何处可见，生命周期规定对象何时存在。",
    "principle": "调用时初始化参数。值传递创建独立参数对象，引用传递绑定原对象。return 返回结果，局部自动对象通常在离开块时销毁。",
    "example": "void add(int& x){++x;} 调用 add(a) 会修改 a；去掉 & 则只改副本。",
    "usage": "模块化、递归、算法封装。",
    "contrast": "作用域不等于生命周期；static 局部对象可活到程序结束。",
    "exam": "值/引用传递、重载、返回局部引用的风险。",
    "tip": "不要返回局部自动对象的地址或引用。",
    "mistakes": [
      "作用域不等于生命周期；static 局部对象可活到程序结束。",
      "不要返回局部自动对象的地址或引用。"
    ]
  },
  "control-flow": {
    "id": "control-flow",
    "title": "控制流",
    "subtitle": "基础课程 · 控制流",
    "intro": "程序需要根据条件选择分支，或者重复计算直到某个条件成立。",
    "definition": "if/else 选择分支；for/while/do-while 重复执行；break 跳出最近循环或 switch，continue 进入下一次迭代。",
    "principle": "先求条件，再执行分支。for 初始化一次，检查条件，执行循环体，然后更新；不满足条件时结束。",
    "example": "for(int i=0;i<3;++i) 依次处理0、1、2，循环结束时 i 已不在作用域内。",
    "usage": "遍历数组、输入检查、状态机。",
    "contrast": "= 是赋值，== 是比较；短路 && / 或运算可避免不安全的右操作数。",
    "exam": "循环边界、嵌套复杂度、分支覆盖。",
    "tip": "访问 a[i] 前先检查 i<n，不要写 i<=n。",
    "mistakes": [
      "= 是赋值，== 是比较；短路 && / 或运算可避免不安全的右操作数。",
      "访问 a[i] 前先检查 i<n，不要写 i<=n。"
    ]
  },
  "arrays-cpp": {
    "id": "arrays-cpp",
    "title": "C++ 数组",
    "subtitle": "基础课程 · C++ 数组",
    "intro": "若有100个成绩，用100个变量会非常难管理。数组让同类型元素具有统一下标。",
    "definition": "内建 T a[N] 含 N 个连续 T 对象，从0编号；std::array<T,N> 封装固定长度数组。",
    "principle": "元素地址可由起始地址与 i×sizeof(T) 定位；很多表达式中内建数组退化为首元素指针，但 sizeof(a) 不退化。",
    "example": "int a[3]={10,20,30}; a[1]=20；a[3] 越界。",
    "usage": "固定表、缓冲区、算法数据。",
    "contrast": "指针不存数组长度；函数参数 int a[] 实际调整为 int*。",
    "exam": "连续存储、随机访问 O(1)、越界未定义行为。",
    "tip": "动态长度优先 std::vector；用 size() 或 std::size 获取真实大小。",
    "mistakes": [
      "指针不存数组长度；函数参数 int a[] 实际调整为 int*。",
      "动态长度优先 std::vector；用 size() 或 std::size 获取真实大小。"
    ]
  },
  "namespaces": {
    "id": "namespaces",
    "title": "命名空间",
    "subtitle": "基础课程 · 命名空间",
    "intro": "两个库都叫 print，如果一起使用，编译器怎么知道你想要哪个？",
    "definition": "命名空间提供名称的组织与限定，避免不同模块的名字相互冲突。",
    "principle": "namespace A{...} 中的成员用 A::f 引用。using 声明引入单个名字；using namespace 让多个名称参与查找。",
    "example": "std::vector 与自定义 lib::vector 可共存。",
    "usage": "大型 C++ 工程、标准库。",
    "contrast": "命名空间不同于类，不产生对象，也不提供访问控制。",
    "exam": "名称查找、限定名及 using 的影响。",
    "tip": "头文件中避免 using namespace std;，防止污染包含者。",
    "mistakes": [
      "命名空间不同于类，不产生对象，也不提供访问控制。",
      "头文件中避免 using namespace std;，防止污染包含者。"
    ]
  },
  "compile-link": {
    "id": "compile-link",
    "title": "编译与链接",
    "subtitle": "基础课程 · 编译与链接",
    "intro": "为什么声明函数后编译可能成功，却在链接时提示找不到函数？源码变成程序分为多个阶段。",
    "definition": "预处理展开 include 等；编译将翻译单元变成目标代码（可经汇编）；链接合并目标文件和库并解析符号。",
    "principle": "头文件提供声明，cpp 文件提供定义。调用点根据声明生成调用，链接器寻找相应定义。",
    "example": "main.cpp 声明 int add(int,int)，add.cpp 定义它；构建时需一起编译链接。",
    "usage": "调试 C++ 工程、构建系统、库。",
    "contrast": "编译错误是语法/类型等问题，undefined reference 通常为链接缺定义。",
    "exam": "声明与定义、ODR、静态/动态链接。",
    "tip": "模板定义通常需对实例化点可见；普通非 inline 函数不要在多个源文件重复定义。",
    "mistakes": [
      "编译错误是语法/类型等问题，undefined reference 通常为链接缺定义。",
      "模板定义通常需对实例化点可见；普通非 inline 函数不要在多个源文件重复定义。"
    ]
  },
  "strings-cpp": {
    "id": "strings-cpp",
    "title": "std::string",
    "subtitle": "基础课程 · std::string",
    "intro": "手动管理 char 数组经常遇到容量、终止符和复制问题。string 把这些常见操作封装好。",
    "definition": "std::string 是可动态调整的连续 char 序列，具有 size、capacity 与字符串操作。",
    "principle": "构造时拥有字符序列；append/push_back 扩展内容；find 返回位置或 npos；扩容可能使旧指针迭代器失效。",
    "example": "std::string s=\"cat\"; s+=\"s\"; s.find(\"at\")==1。",
    "usage": "路径、日志、协议、字符串算法。",
    "contrast": "size 是 char 数量，UTF-8 中不一定是用户看到的字符数。",
    "exam": "随机下标 O(1)，拼接复杂度看扩容；npos 不能当有效下标。",
    "tip": "find 后用 if(pos!=std::string::npos) 检查。",
    "mistakes": [
      "size 是 char 数量，UTF-8 中不一定是用户看到的字符数。",
      "find 后用 if(pos!=std::string::npos) 检查。"
    ]
  },
  "stack-heap": {
    "id": "stack-heap",
    "title": "栈与堆内存",
    "subtitle": "基础课程 · 栈与堆内存",
    "intro": "一个函数返回后它的局部变量为何消失，而动态申请的对象可能继续存在？",
    "definition": "自动存储期对象通常位于调用栈或寄存器；动态存储期对象由分配机制管理，常称堆。C++ 标准强调存储期而不强制物理布局。",
    "principle": "调用建立栈帧，返回释放自动对象；new 创建动态对象，delete 销毁释放。RAII 用所有者对象把动态资源生命周期绑定到作用域。",
    "example": "int x=3 是自动对象；auto p=std::make_unique<int>(3)，p 可在栈，所拥有 int 动态分配。",
    "usage": "内存管理、调用过程、资源安全。",
    "contrast": "数据结构中的堆是优先队列结构，与动态内存堆不是同一概念。",
    "exam": "自动、静态、动态存储期；栈溢出与内存泄漏。",
    "tip": "不要因为局部指针还活着就认为其目标一定活着。",
    "mistakes": [
      "数据结构中的堆是优先队列结构，与动态内存堆不是同一概念。",
      "不要因为局部指针还活着就认为其目标一定活着。"
    ]
  },
  "class": {
    "id": "class",
    "title": "类与对象",
    "subtitle": "基础课程 · 类与对象",
    "intro": "当一个学生拥有姓名、分数和计算平均分的行为时，可以把它们组织成同一种类型。",
    "definition": "class 定义包含数据成员与成员函数的类型；对象是该类型的实例。构造函数初始化对象，析构函数结束生命周期。",
    "principle": "成员函数通过隐含 this 访问当前对象成员；不同对象各自持有非静态成员，静态成员属于类。",
    "example": "class Counter{int n=0; public:void inc(){++n;} int get()const{return n;}}; 两个 Counter 独立计数。",
    "usage": "业务模型、游戏对象、容器封装。",
    "contrast": "类是类型定义，不是某个实例；struct 默认 public，class 默认 private。",
    "exam": "构造初始化列表、this、const 成员函数、对象生命周期。",
    "tip": "初始化成员比在构造函数体里再赋值更合适。",
    "mistakes": [
      "类是类型定义，不是某个实例；struct 默认 public，class 默认 private。",
      "初始化成员比在构造函数体里再赋值更合适。"
    ]
  },
  "inheritance": {
    "id": "inheritance",
    "title": "继承",
    "subtitle": "基础课程 · 继承",
    "intro": "如果多种对象共享一个接口，例如各种 Shape 都能 area()，怎样复用公共约定？",
    "definition": "继承建立派生类与基类关系；public 继承允许派生对象按基类接口使用。",
    "principle": "派生对象包含基类子对象；构造先基类后派生，析构反序。访问权限限制能使用的基类成员。",
    "example": "class Circle:public Shape{...}; 可通过 Shape& 访问公开接口。",
    "usage": "可替换的类型层级、框架扩展。",
    "contrast": "继承表达 is-a，单纯复用代码常更适合组合；值传递基类可能切片。",
    "exam": "基类构造/析构次序，访问控制，多继承歧义。",
    "tip": "用引用/指针传递多态基类；基类多态删除需要合适的虚析构。",
    "mistakes": [
      "继承表达 is-a，单纯复用代码常更适合组合；值传递基类可能切片。",
      "用引用/指针传递多态基类；基类多态删除需要合适的虚析构。"
    ]
  },
  "polymorphism": {
    "id": "polymorphism",
    "title": "多态与虚函数",
    "subtitle": "基础课程 · 多态与虚函数",
    "intro": "同一个 Shape& 引用指向圆形或方形时，应该如何自动执行正确的 area 实现？",
    "definition": "虚函数使通过基类指针或引用进行调用时，根据对象动态类型选择最终重写函数。",
    "principle": "基类声明 virtual，派生类用 override。实现常通过虚表/虚指针完成动态分派，但标准不强制具体布局。",
    "example": "Shape& s=circle; s.area() 执行 Circle::area，若 area 非虚则按静态类型查找。",
    "usage": "插件接口、游戏组件、运行时策略。",
    "contrast": "重载依参数在编译期选择，重写是继承虚函数；切片会丢派生部分。",
    "exam": "动态绑定、纯虚函数、抽象类、虚析构。",
    "tip": "override 能让签名不匹配直接变成编译错误。",
    "mistakes": [
      "重载依参数在编译期选择，重写是继承虚函数；切片会丢派生部分。",
      "override 能让签名不匹配直接变成编译错误。"
    ]
  },
  "encapsulation": {
    "id": "encapsulation",
    "title": "封装",
    "subtitle": "基础课程 · 封装",
    "intro": "如果外部代码随意把余额或数组长度改成无效值，内部状态就很难保持正确。",
    "definition": "封装控制对表示细节的访问，通过公开接口维护类不变量。",
    "principle": "把状态设为 private；构造和成员操作检查条件；const 查询不修改可观察状态。",
    "example": "BankAccount::withdraw(amount) 可拒绝负数和超额，而不是公开 balance 任意赋值。",
    "usage": "稳定 API、数据结构、资源所有权。",
    "contrast": "private 不是安全隔离或加密；只是语言级访问检查。",
    "exam": "访问控制、接口不变量、对象状态。",
    "tip": "不要为了省事公开所有成员；但简单值类型可以合理使用 public。",
    "mistakes": [
      "private 不是安全隔离或加密；只是语言级访问检查。",
      "不要为了省事公开所有成员；但简单值类型可以合理使用 public。"
    ]
  },
  "list-stl": {
    "id": "list-stl",
    "title": "std::list",
    "subtitle": "基础课程 · std::list",
    "intro": "当频繁在已知位置插删，vector 可能移动许多元素；list 提供另一种取舍。",
    "definition": "std::list 是双向链式序列容器，支持双向迭代器，已知位置的单元素插删常数时间。",
    "principle": "迭代器跟随 next/prev；插入通常不使原元素迭代器失效，删除使被删除元素的迭代器失效。",
    "example": "auto it=xs.begin(); ++it; xs.insert(it,42); 将42插在 it 前。",
    "usage": "需要稳定迭代器、已知位置插删的任务。",
    "contrast": "没有 operator[]；查找仍须遍历，节点分散对 Cache 可能不利。",
    "exam": "访问 O(n)，已知位置插删 O(1)；list::sort 而非 std::sort。",
    "tip": "删除遍历项用 it=xs.erase(it) 取得后继。",
    "mistakes": [
      "没有 operator[]；查找仍须遍历，节点分散对 Cache 可能不利。",
      "删除遍历项用 it=xs.erase(it) 取得后继。"
    ]
  },
  "map": {
    "id": "map",
    "title": "map 与 set",
    "subtitle": "基础课程 · map 与 set",
    "intro": "我们有很多键值对，希望按键查找，并能按键排序遍历。",
    "definition": "std::map 是键唯一的有序关联容器，std::set 仅保存唯一键；按比较器定义顺序。",
    "principle": "通常用平衡搜索树定位，insert/find/lower_bound 保持对数复杂度。map 的 operator[] 在缺键时插入默认值。",
    "example": "std::map<int,int> m; ++m[7]; 缺少7时先插入0再加1。",
    "usage": "有序统计、范围查询、去重。",
    "contrast": "与 unordered_map 不同，map 保证按比较器顺序遍历。",
    "exam": "对数查找；比较器严格弱序；multimap 允许重复键。",
    "tip": "只读查询用 find 或 at，避免 [] 意外插入。",
    "mistakes": [
      "与 unordered_map 不同，map 保证按比较器顺序遍历。",
      "只读查询用 find 或 at，避免 [] 意外插入。"
    ]
  },
  "unordered": {
    "id": "unordered",
    "title": "unordered_map",
    "subtitle": "基础课程 · unordered_map",
    "intro": "如果只关注快速查值，不需要键排序，哈希表往往更直接。",
    "definition": "std::unordered_map 按哈希与相等关系组织唯一键的键值对。",
    "principle": "hash(key) 定位桶，处理冲突后比较键。负载因子高可能 rehash，重新组织桶。",
    "example": "计数词频：for(auto& w:words) ++freq[w]; 相同词共享对应计数。",
    "usage": "哈希计数、索引、缓存。",
    "contrast": "遍历顺序无保证；平均 O(1) 不意味着最坏 O(1)。",
    "exam": "桶、负载因子、rehash；最坏 O(n)，合理散列平均常数。",
    "tip": "reserve 预留桶容量，rehash 可能使迭代器失效。",
    "mistakes": [
      "遍历顺序无保证；平均 O(1) 不意味着最坏 O(1)。",
      "reserve 预留桶容量，rehash 可能使迭代器失效。"
    ]
  },
  "lambda": {
    "id": "lambda",
    "title": "Lambda 表达式",
    "subtitle": "基础课程 · Lambda 表达式",
    "intro": "排序时只想临时提供一个比较规则，不必为每个小函数都单独命名。",
    "definition": "Lambda 表达式生成匿名闭包对象；捕获列表规定如何取得外部变量。",
    "principle": "[x] 按值捕获， [&x] 按引用捕获；参数和返回类型描述调用。默认 operator() 为 const，mutable 可修改值捕获的副本。",
    "example": "std::sort(v.begin(),v.end(),[](int a,int b){return a>b;}); 降序。",
    "usage": "排序比较器、回调、局部算法。",
    "contrast": "按引用捕获不延长被引用对象寿命；值捕获也可能复制指针而非所指对象。",
    "exam": "捕获、闭包寿命、严格弱序比较器。",
    "tip": "不要从函数返回捕获局部引用的 lambda 并延后调用。",
    "mistakes": [
      "按引用捕获不延长被引用对象寿命；值捕获也可能复制指针而非所指对象。",
      "不要从函数返回捕获局部引用的 lambda 并延后调用。"
    ]
  },
  "optional": {
    "id": "optional",
    "title": "std::optional",
    "subtitle": "基础课程 · std::optional",
    "intro": "查找失败时用 −1 作为返回值很常见，但若合法答案也可能是 −1 呢？",
    "definition": "std::optional<T> 表示可能包含一个 T，也可能为空；不额外要求特殊哨兵值。",
    "principle": "返回 std::nullopt 表示无结果，调用者以 if(result) 检查再 *result 或 value_or。value() 对空 optional 抛异常。",
    "example": "std::optional<int> find(...); 如果找到−1，仍是有值状态。",
    "usage": "无结果的查询、可选配置。",
    "contrast": "空 optional 与值为0的 optional 不同；不是动态内存分配指针。",
    "exam": "有值检查、value_or、异常安全。",
    "tip": "不要直接解引用空 optional。",
    "mistakes": [
      "空 optional 与值为0的 optional 不同；不是动态内存分配指针。",
      "不要直接解引用空 optional。"
    ]
  },
  "exceptions": {
    "id": "exceptions",
    "title": "异常处理",
    "subtitle": "基础课程 · 异常处理",
    "intro": "函数深处遇到无法就地处理的错误，若每层手动传错误码，容易遗漏清理。",
    "definition": "throw 产生异常，沿调用链寻找匹配 catch；栈展开销毁已构造的自动对象。",
    "principle": "try 中执行可能失败的操作；catch 捕获合适类型，优先按 const 引用捕获；RAII 自动清理资源。",
    "example": "vector.at(100) 越界可能抛 std::out_of_range；catch 可以报告输入错误。",
    "usage": "异常安全、资源清理、库接口。",
    "contrast": "异常不应替代普通条件分支；析构中抛异常可能导致 terminate。",
    "exam": "栈展开、捕获顺序、异常保证与 noexcept。",
    "tip": "先捕获派生异常再基类；不要吞掉错误信息。",
    "mistakes": [
      "异常不应替代普通条件分支；析构中抛异常可能导致 terminate。",
      "先捕获派生异常再基类；不要吞掉错误信息。"
    ]
  },
  "concepts": {
    "id": "concepts",
    "title": "C++20 Concepts",
    "subtitle": "基础课程 · C++20 Concepts",
    "intro": "模板能接收多种类型，却可能在函数深处报难懂的错误。约束能提前描述要求。",
    "definition": "Concept 是编译期命名约束；requires 可限制模板参数或检查表达式是否满足要求。",
    "principle": "定义 template<class T> concept Addable=requires(T a){a+a;}; 再用 template<Addable T> 限制候选。",
    "example": "整数可满足加法表达式约束；没有 operator+ 的类型会被排除。",
    "usage": "泛型库、清晰诊断、重载选择。",
    "contrast": "Concept 检查语法/约束，不自动证明数学语义正确。",
    "exam": "C++20 requires、约束满足和受约束重载。",
    "tip": "使用 -std=c++20；能用标准概念时优先复用。",
    "mistakes": [
      "Concept 检查语法/约束，不自动证明数学语义正确。",
      "使用 -std=c++20；能用标准概念时优先复用。"
    ]
  },
  "thread": {
    "id": "thread",
    "title": "std::thread",
    "subtitle": "基础课程 · std::thread",
    "intro": "大文件计算时想让界面继续响应，可以让独立执行流并行工作。",
    "definition": "std::thread 表示一个可管理的执行线程句柄；join 等待其完成，detach 分离管理。",
    "principle": "构造线程启动函数，参数默认复制或移动；用 std::ref 显式传引用。多个线程访问共享可变对象时需要同步。",
    "example": "std::thread t([]{ /*work*/ }); t.join(); 之后主线程确认 work 已结束。",
    "usage": "并行计算、后台任务、I/O。",
    "contrast": "线程并发不保证真正并行；joinable 的 thread 析构会 terminate。",
    "exam": "生命周期、数据竞争、互斥、join；C++20 jthread 可自动 join。",
    "tip": "不要 detach 捕获短生命周期局部引用的任务。",
    "mistakes": [
      "线程并发不保证真正并行；joinable 的 thread 析构会 terminate。",
      "不要 detach 捕获短生命周期局部引用的任务。"
    ]
  },
  "context": {
    "id": "context",
    "title": "上下文切换",
    "subtitle": "基础课程 · 上下文切换",
    "intro": "CPU 核心同一时刻运行一个硬件执行上下文，如何让多个任务轮流运行并恢复之前的位置？",
    "definition": "上下文切换保存当前任务的必要执行状态并恢复另一个任务状态。",
    "principle": "内核在中断、阻塞、调度等时机保存寄存器、PC、栈指针等，再选择任务并恢复；进程切换还可能更换地址空间。",
    "example": "P1 在一条指令后暂停，P2 使用 CPU，之后 P1 恢复其 PC 与寄存器。",
    "usage": "多任务系统、调度性能。",
    "contrast": "用户态到内核态是模式切换，不必然换任务；线程切换也不一定切地址空间。",
    "exam": "切换时机、保存内容、直接与隐含缓存开销。",
    "tip": "调度时间片过短会增加切换占比。",
    "mistakes": [
      "用户态到内核态是模式切换，不必然换任务；线程切换也不一定切地址空间。",
      "调度时间片过短会增加切换占比。"
    ]
  },
  "monitor": {
    "id": "monitor",
    "title": "管程",
    "subtitle": "基础课程 · 管程",
    "intro": "用互斥锁和条件变量协调多个线程时，手写临界区协议容易遗漏释放锁。",
    "definition": "管程将共享数据、访问操作与同步机制封装在一起，同一时刻通常只有一个线程在管程内活动。",
    "principle": "条件变量 wait 原子释放互斥锁并等待，唤醒后重新取得锁。使用 while 检查谓词以处理虚假唤醒和竞争。",
    "example": "生产者把队列填入项并通知；消费者等待非空条件，醒来后再检查队列。",
    "usage": "线程安全队列、资源池。",
    "contrast": "条件变量本身不保存通知次数；状态谓词才决定是否继续。",
    "exam": "互斥与条件同步；Mesa 与 Hoare 语义差异。",
    "tip": "C++ condition_variable::wait(lock,predicate) 比单次 if 检查可靠。",
    "mistakes": [
      "条件变量本身不保存通知次数；状态谓词才决定是否继续。",
      "C++ condition_variable::wait(lock,predicate) 比单次 if 检查可靠。"
    ]
  },
  "segment": {
    "id": "segment",
    "title": "分段",
    "subtitle": "基础课程 · 分段",
    "intro": "程序中的代码、数据、栈逻辑意义不同，能否按不同长度和保护权限管理它们？",
    "definition": "分段用段号与段内偏移表示逻辑地址；段表记录基址、长度、权限等信息。",
    "principle": "查段表先检查段号和偏移是否小于段长；合法时物理地址为段基址+偏移，越界则异常。",
    "example": "段2基址4096、段长100，偏移36→4132；偏移100越界。",
    "usage": "逻辑隔离、保护与共享，也可结合分页。",
    "contrast": "分页固定页长，分段长度可变；分段可能造成外部碎片。",
    "exam": "段表计算、保护、内部/外部碎片比较。",
    "tip": "段内偏移从0起，必须严格小于段长。",
    "mistakes": [
      "分页固定页长，分段长度可变；分段可能造成外部碎片。",
      "段内偏移从0起，必须严格小于段长。"
    ]
  },
  "inode": {
    "id": "inode",
    "title": "inode 与目录",
    "subtitle": "基础课程 · inode 与目录",
    "intro": "文件名能改却不改变文件内容，因为目录名称与文件元数据通常分开保存。",
    "definition": "在类 Unix 文件系统中 inode 记录文件元数据及数据块映射；目录项把名称关联到 inode 号。",
    "principle": "打开路径逐级查目录项得到 inode。读数据时按 inode 的块映射定位块；硬链接可使多个目录项指向同一 inode。",
    "example": "a 与 b 硬链接同一 inode，删除 a 后 b 仍能访问内容。",
    "usage": "文件系统、链接、权限。",
    "contrast": "文件名通常不存于 inode；符号链接保存路径文本，不等同硬链接。",
    "exam": "inode、目录项、硬链接计数、文件删除与打开引用。",
    "tip": "链接数归零且无打开引用时资源才可回收。",
    "mistakes": [
      "文件名通常不存于 inode；符号链接保存路径文本，不等同硬链接。",
      "链接数归零且无打开引用时资源才可回收。"
    ]
  },
  "allocation": {
    "id": "allocation",
    "title": "磁盘块分配",
    "subtitle": "基础课程 · 磁盘块分配",
    "intro": "大文件不一定占连续磁盘区域，文件系统必须记录哪些块属于它。",
    "definition": "连续分配记录起始和长度；链接分配用块链；索引分配通过索引块记录数据块地址。",
    "principle": "连续读取方便但扩展受限。链接适合顺序访问；索引支持按逻辑块定位，可能使用多级索引。",
    "example": "文件第3个逻辑块：索引表第3项给出物理块号。",
    "usage": "文件系统存储组织。",
    "contrast": "逻辑块号不等于物理块号；文件保存不保证物理连续。",
    "exam": "索引块容量、最大文件长度、随机读与外部碎片。",
    "tip": "算最大文件大小时区分块号字节数和块大小。",
    "mistakes": [
      "逻辑块号不等于物理块号；文件保存不保证物理连续。",
      "算最大文件大小时区分块号字节数和块大小。"
    ]
  },
  "device-driver": {
    "id": "device-driver",
    "title": "设备驱动",
    "subtitle": "基础课程 · 设备驱动",
    "intro": "应用不应该知道每款网卡或磁盘的寄存器细节。驱动把通用请求转换为设备操作。",
    "definition": "设备驱动是操作系统与硬件设备交互的软件组件，提供初始化、控制、请求与事件处理。",
    "principle": "接收 I/O 请求，配置设备或 DMA，提交请求，处理中断或轮询完成，再向上层报告结果。",
    "example": "读磁盘时文件系统提交块请求，驱动负责控制器协议和完成通知。",
    "usage": "硬件支持、操作系统 I/O 栈。",
    "contrast": "驱动不是设备本身；用户态 API 与具体控制寄存器分离。",
    "exam": "设备独立性、驱动、控制器、中断与 DMA 分工。",
    "tip": "驱动需处理并发、超时和错误，而非只考虑成功。",
    "mistakes": [
      "驱动不是设备本身；用户态 API 与具体控制寄存器分离。",
      "驱动需处理并发、超时和错误，而非只考虑成功。"
    ]
  },
  "disk": {
    "id": "disk",
    "title": "磁盘调度",
    "subtitle": "基础课程 · 磁盘调度",
    "intro": "机械硬盘磁头移动耗时，若请求顺序杂乱，寻道会占用许多时间。",
    "definition": "磁盘调度选择等待队列中的请求顺序。FCFS 按到达；SSTF选最近；SCAN向一个方向服务再反向；C-SCAN 循环扫描。",
    "principle": "每完成一个请求后更新磁头当前位置，再依据策略从剩余请求中选择；SCAN 类策略跟踪移动方向。",
    "example": "磁头50，请求10、55、90。SSTF 先55，再90，再10，总移动5+35+80=120。",
    "usage": "机械磁盘性能、I/O 请求排序。",
    "contrast": "SSD 没有机械寻道，调度目标不同；SSTF可能让远端请求饥饿。",
    "exam": "总寻道距离、方向与边界、SCAN 与 LOOK 区别。",
    "tip": "SCAN 到物理端点，LOOK 只到最远待处理请求，按题意。",
    "mistakes": [
      "SSD 没有机械寻道，调度目标不同；SSTF可能让远端请求饥饿。",
      "SCAN 到物理端点，LOOK 只到最远待处理请求，按题意。"
    ]
  },
  "buffer": {
    "id": "buffer",
    "title": "缓冲技术",
    "subtitle": "基础课程 · 缓冲技术",
    "intro": "读设备的速度与处理速度不一致，缓冲区可以暂存数据并让双方独立推进。",
    "definition": "缓冲区暂存生产者尚未被消费者处理的数据；单缓冲、双缓冲、循环缓冲对应不同并发与容量。",
    "principle": "生产者写入可用空间，消费者取出已写数据；需同步读写指针，满时等待或按策略丢弃。双缓冲可一边填充一边处理。",
    "example": "视频解码把帧读进缓冲，显示线程按节拍取出。",
    "usage": "流式 I/O、网络收发、音视频。",
    "contrast": "缓存偏向复用减少重复访问，缓冲偏向平滑速率；同一结构可兼具作用。",
    "exam": "单/双缓冲总时间、满空判定、生产消费者。",
    "tip": "缓冲不能无限解决长期生产速度大于消费速度的问题。",
    "mistakes": [
      "缓存偏向复用减少重复访问，缓冲偏向平滑速率；同一结构可兼具作用。",
      "缓冲不能无限解决长期生产速度大于消费速度的问题。"
    ]
  },
  "signal": {
    "id": "signal",
    "title": "信号与编码",
    "subtitle": "基础课程 · 信号与编码",
    "intro": "比特只是一种信息表示，网线和无线信道实际传输的是电磁信号。",
    "definition": "编码把比特映射为信号变化；调制把信息加载到载波参数。码元可代表一个或多个比特。",
    "principle": "发送端编码或调制，接收端采样、恢复时钟并判决码元，再解码为比特。曼彻斯特码通过位中跳变传递时钟。",
    "example": "每个码元有4种状态，理想情况下每码元可编码2比特。",
    "usage": "物理层通信、接口、无线网络。",
    "contrast": "波特率是码元每秒，bit/s 是比特每秒；两者不一定相等。",
    "exam": "码元率、比特率、曼彻斯特、差分编码。",
    "tip": "信道带宽、噪声与编码开销限制实际速率。",
    "mistakes": [
      "波特率是码元每秒，bit/s 是比特每秒；两者不一定相等。",
      "信道带宽、噪声与编码开销限制实际速率。"
    ]
  },
  "channel": {
    "id": "channel",
    "title": "信道与传输介质",
    "subtitle": "基础课程 · 信道与传输介质",
    "intro": "发送方的信号并不能无限快无失真到达接收方，传输介质和噪声决定能力。",
    "definition": "信道是信息传输路径；带宽和信噪比限制可支持的通信速率。",
    "principle": "理想无噪声低通信道奈奎斯特：2W log2 V；有噪声香农容量 W log2(1+S/N)，S/N用线性比值。",
    "example": "W=3000Hz，S/N=31，则香农上限约15000bit/s。",
    "usage": "链路容量估计、网络物理层。",
    "contrast": "香农是理想编码下的容量上限，不保证实际达到；频率带宽不是直接比特率。",
    "exam": "两公式适用条件、dB换算、双绞线/光纤/无线。",
    "tip": "若题目给 dB，先换算为线性比值 10^(dB/10)。",
    "mistakes": [
      "香农是理想编码下的容量上限，不保证实际达到；频率带宽不是直接比特率。",
      "若题目给 dB，先换算为线性比值 10^(dB/10)。"
    ]
  },
  "frame": {
    "id": "frame",
    "title": "以太网帧",
    "subtitle": "基础课程 · 以太网帧",
    "intro": "网络层的 IP 包怎样经过本地网线？链路层需要包装成可发送、有边界和校验的帧。",
    "definition": "以太网帧包含目的 MAC、源 MAC、类型/长度、有效载荷及 FCS，具体格式可含 VLAN 等扩展。",
    "principle": "网卡根据帧地址接收或丢弃；交换机依据目的 MAC 转发；FCS 用 CRC 检测传输差错。",
    "example": "IP 包放入以太网有效载荷，目的 MAC 是本跳下一设备而非必然最终主机。",
    "usage": "局域网、交换、协议抓包。",
    "contrast": "帧是逐跳传输单位，IP 包跨路由；每跳可能更换帧头。",
    "exam": "最小帧长度、MAC 地址、CRC、MTU（按具体标准）。",
    "tip": "不要把前导码、帧间隙与正文长度混为一谈。",
    "mistakes": [
      "帧是逐跳传输单位，IP 包跨路由；每跳可能更换帧头。",
      "不要把前导码、帧间隙与正文长度混为一谈。"
    ]
  },
  "mac": {
    "id": "mac",
    "title": "MAC 地址",
    "subtitle": "基础课程 · MAC 地址",
    "intro": "同一局域网中多个网卡共用链路，需要知道帧应该交给哪个本地接口。",
    "definition": "以太网 MAC 地址通常为48位，标识链路层接口；有单播、多播和广播地址。",
    "principle": "主机为本跳选择目的 MAC；交换机从源 MAC 学习端口，再按目的 MAC 表转发。IPv4 本地映射常用 ARP。",
    "example": "FF:FF:FF:FF:FF:FF 是以太网广播地址。",
    "usage": "本地链路通信、交换机转发。",
    "contrast": "MAC 不是全球路由地址；可能配置、更改或随机化。",
    "exam": "48位、广播、交换机学习表和 ARP。",
    "tip": "访问外部网段时目的 MAC 通常为默认网关，而 IP 目的仍是远端。",
    "mistakes": [
      "MAC 不是全球路由地址；可能配置、更改或随机化。",
      "访问外部网段时目的 MAC 通常为默认网关，而 IP 目的仍是远端。"
    ]
  },
  "icmp": {
    "id": "icmp",
    "title": "ICMP",
    "subtitle": "基础课程 · ICMP",
    "intro": "IP 尽力而为，若目标不可达或 TTL 耗尽，发送者需要知道发生了什么。",
    "definition": "ICMP 是 IP 层辅助控制协议，传递差错报告及诊断消息；不提供应用可靠传输。",
    "principle": "路由器可能在 TTL 到0时返回 Time Exceeded；ping 使用 Echo Request/Reply；traceroute 利用逐步增加 TTL 观察中间响应。",
    "example": "ping 收到回显说明相关路径可用，但无回应可能因过滤而不代表主机一定离线。",
    "usage": "网络故障诊断、路径与 MTU 处理。",
    "contrast": "ICMP 不是 TCP/UDP 端口服务，差错报文并非对每个丢包都必然生成。",
    "exam": "Echo、Destination Unreachable、Time Exceeded；ICMP 与 IP 的关系。",
    "tip": "区分 IPv4 ICMP 与 ICMPv6 的具体行为。",
    "mistakes": [
      "ICMP 不是 TCP/UDP 端口服务，差错报文并非对每个丢包都必然生成。",
      "区分 IPv4 ICMP 与 ICMPv6 的具体行为。"
    ]
  },
  "tcp-close": {
    "id": "tcp-close",
    "title": "TCP 连接释放",
    "subtitle": "基础课程 · TCP 连接释放",
    "intro": "双方的字节流方向相互独立，一端没有数据发送时另一端仍可能继续发。",
    "definition": "FIN 表示本方向不再发送新字节；ACK 确认 FIN。常见主动关闭侧经历 FIN_WAIT、TIME_WAIT 等状态。",
    "principle": "A 发 FIN，B 确认并进入 CLOSE_WAIT；B 完成发送后发 FIN，A 确认并进入 TIME_WAIT，等待旧报文消失及可能的 FIN 重传。",
    "example": "B 收到 A 的 FIN 后仍可发送剩余数据，直到自己关闭发送方向。",
    "usage": "Socket 连接生命周期、服务端资源清理。",
    "contrast": "四个报文是常见形态而非固定数量；ACK 与 FIN 可合并。RST 是异常/立即复位。",
    "exam": "半关闭、TIME_WAIT 2MSL 教材模型、状态图。",
    "tip": "CLOSE_WAIT 长期积累常提示应用未及时关闭连接。",
    "mistakes": [
      "四个报文是常见形态而非固定数量；ACK 与 FIN 可合并。RST 是异常/立即复位。",
      "CLOSE_WAIT 长期积累常提示应用未及时关闭连接。"
    ]
  },
  "socket": {
    "id": "socket",
    "title": "Socket 编程",
    "subtitle": "基础课程 · Socket 编程",
    "intro": "应用程序不必自己拼 TCP 和 IP 报头；操作系统用 socket 提供网络收发端点。",
    "definition": "Socket 是操作系统通信端点接口，TCP 常见流程 server socket/bind/listen/accept；客户端 socket/connect。",
    "principle": "服务端监听描述符接受连接得到独立连接描述符；双方 send/recv 字节。TCP 字节流不保留消息边界，需应用协议分帧。",
    "example": "发送长度前缀再发正文，接收端循环读满指定长度；一次 recv 可能只得到部分。",
    "usage": "网络服务器、客户端、游戏通信。",
    "contrast": "端口与 socket 文件描述符不是一回事；一次 send 不保证对应一次 recv。",
    "exam": "阻塞/非阻塞、连接建立、部分读写、EOF。",
    "tip": "真正 C++ socket API 随平台而异，Linux POSIX 与 Windows Winsock 有差别。",
    "mistakes": [
      "端口与 socket 文件描述符不是一回事；一次 send 不保证对应一次 recv。",
      "真正 C++ socket API 随平台而异，Linux POSIX 与 Windows Winsock 有差别。"
    ]
  },
  "dhcp": {
    "id": "dhcp",
    "title": "DHCP",
    "subtitle": "基础课程 · DHCP",
    "intro": "刚连入 Wi-Fi 的主机还没有 IP，怎样自动取得地址与网关？",
    "definition": "DHCP 为主机动态分配网络配置与租约，典型 IPv4 交换 Discover、Offer、Request、ACK。",
    "principle": "客户端初始广播寻找服务器，服务器提供地址，客户端请求所选租约，服务器确认；租约到期前续租。",
    "example": "新笔记本接入局域网后得到192.168.x.x、子网掩码、网关与 DNS 配置。",
    "usage": "自动网络配置、地址管理。",
    "contrast": "DHCP 不解析域名，那是 DNS；DHCP 取得的配置可以含 DNS 服务器。",
    "exam": "DORA四步，UDP 67/68，租约与续租。",
    "tip": "同一子网无可用 DHCP 时可能需要中继或手动配置。",
    "mistakes": [
      "DHCP 不解析域名，那是 DNS；DHCP 取得的配置可以含 DNS 服务器。",
      "同一子网无可用 DHCP 时可能需要中继或手动配置。"
    ]
  },
  "bits-bytes": {
    "id": "bits-bytes",
    "title": "位、字节与地址",
    "subtitle": "基础课程 · 位、字节与地址",
    "intro": "你看到内存写着256MB，CPU却使用二进制地址；先弄清计量单位才能理解后面所有存储计算。",
    "definition": "bit 是一个二值位，现代通用机器常以8位组成字节；C++ sizeof 单位是 char 所占字节。",
    "principle": "n 位地址可表示2^n个不同编码；若每地址指向1字节，32位地址空间理论为2^32字节。KiB=1024B，KB十进制为1000B。",
    "example": "8位无符号数最多255；16个字节需要4位区分每个字节的位置。",
    "usage": "数组大小、Cache、虚拟内存、网络带宽。",
    "contrast": "bit/s 与 B/s 相差8倍（8bit字节）；地址空间容量不等于已安装 RAM。",
    "exam": "位宽、地址范围、字节寻址、KiB/MiB/GiB。",
    "tip": "先明确题意按字节还是按字寻址。",
    "mistakes": [
      "bit/s 与 B/s 相差8倍（8bit字节）；地址空间容量不等于已安装 RAM。",
      "先明确题意按字节还是按字寻址。"
    ]
  },
  "const-cpp": {
    "id": "const-cpp",
    "title": "const 与指针限定",
    "subtitle": "基础课程 · const 与指针限定",
    "intro": "程序中有些数据不应该被某段代码修改；const 让编译器参与检查。",
    "definition": "const 限制通过该类型的访问修改对象。const int* 指向不可通过它修改的 int；int* const 是不能重新绑定的指针。",
    "principle": "从变量名向外读声明：p 是 const 指针还是指向 const 的指针。const 引用也限制通过引用修改目标。",
    "example": "int a=1,b=2; const int* p=&a; p=&b 合法，*p=3 不合法。",
    "usage": "函数参数、API只读视图、避免误改。",
    "contrast": "指向 const 的指针不一定指向本身为 const 的对象，只限制该访问路径。",
    "exam": "顶层与底层 const，成员函数 const，const 引用。",
    "tip": "优先用 const 表达不需修改的数据。",
    "mistakes": [
      "指向 const 的指针不一定指向本身为 const 的对象，只限制该访问路径。",
      "优先用 const 表达不需修改的数据。"
    ]
  },
  "memory-order": {
    "id": "memory-order",
    "title": "内存序与数据竞争",
    "subtitle": "基础课程 · 内存序与数据竞争",
    "intro": "两个线程同时修改同一个计数器，结果可能不是预期的加和。编译器和CPU还可能重排允许的操作。",
    "definition": "C++ 数据竞争是未按 happens-before 排序的冲突访问（至少一次写且非原子），会导致未定义行为。",
    "principle": "互斥锁建立同步；原子读改写保证该操作不可分割。release/acquire 在读取相应值时建立可见性关系；relaxed 仅提供必要原子性，不发布其他数据。",
    "example": "两个线程都 ++ 普通 int 不安全；std::atomic<int> n; ++n 提供原子递增。",
    "usage": "并发队列、线程间通信。",
    "contrast": "原子不等于整个复合算法线程安全；volatile 不是线程同步。",
    "exam": "数据竞争、happens-before、原子性和有序性。",
    "tip": "基础阶段先用 mutex 或默认 seq_cst，避免凭经验写无锁代码。",
    "mistakes": [
      "原子不等于整个复合算法线程安全；volatile 不是线程同步。",
      "基础阶段先用 mutex 或默认 seq_cst，避免凭经验写无锁代码。"
    ]
  },
  "reliable": {
    "id": "reliable",
    "title": "可靠数据传输",
    "subtitle": "基础课程 · 可靠数据传输",
    "intro": "链路可能丢包、损坏或重复，怎样让接收端得到完整数据且不重复交付？",
    "definition": "可靠传输用差错检测、序号、确认、计时器与重传来处理不可靠信道；滑动窗口提高利用率。",
    "principle": "停等协议每次发一帧，收到 ACK 后再发下一帧。丢 ACK 时会重传，接收端按序号识别重复。GBN和选择重传允许多个未确认帧在途。",
    "example": "发送序号0后 ACK 丢失，再发0；接收端发现已交付0，只重发确认。",
    "usage": "链路层 ARQ、TCP 可靠字节流。",
    "contrast": "CRC 主要检测错误，不自动重传；流量控制与可靠性相关但不同。",
    "exam": "停等利用率、GBN/SR窗口与序号空间。",
    "tip": "序号循环使用时窗口需受限，避免新旧帧混淆。",
    "mistakes": [
      "CRC 主要检测错误，不自动重传；流量控制与可靠性相关但不同。",
      "序号循环使用时窗口需受限，避免新旧帧混淆。"
    ]
  },
  "producer-consumer": {
    "id": "producer-consumer",
    "title": "生产者与消费者",
    "subtitle": "基础课程 · 生产者与消费者",
    "intro": "生产任务与消费任务速度不同且共享有限缓冲，怎样避免写满或读空？",
    "definition": "经典有界缓冲问题使用同步保证空槽数与已有项数正确，并互斥保护缓冲结构。",
    "principle": "信号量 empty 初始N，full 初始0，mutex 初始1。生产者 P(empty),P(mutex),写,V(mutex),V(full)；消费者对称。",
    "example": "队列容量2，生产两项使满，第三次生产需等待 empty。",
    "usage": "线程安全任务队列、网络与设备缓冲。",
    "contrast": "互斥保证一次只有一个修改者；同步保证不读空写满，两者都必要。",
    "exam": "P/V顺序、死锁风险、缓冲区边界。",
    "tip": "不要先占 mutex 再无限等待 empty/full，否则对方可能无法推进。",
    "mistakes": [
      "互斥保证一次只有一个修改者；同步保证不读空写满，两者都必要。",
      "不要先占 mutex 再无限等待 empty/full，否则对方可能无法推进。"
    ]
  },
  "graph-connect": {
    "id": "graph-connect",
    "title": "图的连通性",
    "subtitle": "基础课程 · 图的连通性",
    "intro": "图中不是每个地点都一定能到达其他地点，先确定哪些顶点互相可达。",
    "definition": "无向图连通分量是极大连通子图；有向图强连通要求任意两点双向可达。",
    "principle": "无向图对未访问顶点发起 BFS/DFS，每次找一个完整分量；有向图强连通可用 Kosaraju/Tarjan。",
    "example": "边 A-B、C-D，且没有其他边，则两个连通分量。",
    "usage": "网络故障、聚类、图算法前置。",
    "contrast": "弱连通忽略方向；强连通保留方向，不能混淆。",
    "exam": "邻接表遍历 O(V+E)，连通分量计数、强连通定义。",
    "tip": "孤立顶点本身也是一个连通分量。",
    "mistakes": [
      "弱连通忽略方向；强连通保留方向，不能混淆。",
      "孤立顶点本身也是一个连通分量。"
    ]
  }
};
