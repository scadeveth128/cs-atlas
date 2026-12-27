export const newQuestions = {
  "static-list": {
    "q": "将 next[2] 改为3前先保存什么？",
    "options": [
      "旧后继下标",
      "数组容量",
      "节点数量"
    ],
    "correct": 0,
    "explanation": "若先覆盖旧后继，原链剩余部分就可能丢失。"
  },
  "deque": {
    "q": "想在队首加入元素，应使用？",
    "options": [
      "push_back",
      "push_front",
      "pop_front"
    ],
    "correct": 1,
    "explanation": "push_front 是向首端插入，pop 是移除。"
  },
  "expression": {
    "q": "后缀 8 2 / 3 - 的值？",
    "options": [
      "1",
      "7",
      "4"
    ],
    "correct": 0,
    "explanation": "8/2=4，4-3=1；第二次运算不能反过来。"
  },
  "avl": {
    "q": "插入30、20、10需要哪种旋转？",
    "options": [
      "左旋",
      "右旋",
      "不旋转"
    ],
    "correct": 1,
    "explanation": "左左失衡，右旋提升20。"
  },
  "huffman": {
    "q": "权1、2、5首先合并哪个？",
    "options": [
      "1和5",
      "2和5",
      "1和2"
    ],
    "correct": 2,
    "explanation": "优先合并最小两权，得到权3。"
  },
  "btree": {
    "q": "B+树为什么适合范围查询？",
    "options": [
      "叶链顺序扫描",
      "所有键只在根",
      "每次必须全表读取"
    ],
    "correct": 0,
    "explanation": "定位范围起点后沿叶链读取相邻记录。"
  },
  "selection": {
    "q": "已升序的长度4数组需多少次比较？",
    "options": [
      "0",
      "3",
      "6"
    ],
    "correct": 2,
    "explanation": "每趟仍扫描剩余元素，3+2+1=6。"
  },
  "radix": {
    "q": "LSD 每一位为什么要稳定？",
    "options": [
      "保留此前低位顺序",
      "减少位数到1",
      "不再需要桶"
    ],
    "correct": 0,
    "explanation": "高位相同时应保持已按低位排好的先后。"
  },
  "adt": {
    "q": "栈的 LIFO 属于什么？",
    "options": [
      "实现细节",
      "抽象行为",
      "内存地址"
    ],
    "correct": 1,
    "explanation": "LIFO 是操作语义，不依赖数组或链表。"
  },
  "asymptotic": {
    "q": "5n+3 的紧渐近界？",
    "options": [
      "Θ(n)",
      "Θ(n²)",
      "Θ(1)"
    ],
    "correct": 0,
    "explanation": "线性项支配增长。"
  },
  "string-storage": {
    "q": "C 字符串 \"abc\" 至少需几个 char？",
    "options": [
      "3",
      "4",
      "8"
    ],
    "correct": 1,
    "explanation": "三个内容字符加一个终止符。"
  },
  "pattern-match": {
    "q": "文本长5模式长3有几个候选起点？",
    "options": [
      "2",
      "3",
      "5"
    ],
    "correct": 1,
    "explanation": "0、1、2 共3个。"
  },
  "binary-num": {
    "q": "0b10110 是十进制多少？",
    "options": [
      "18",
      "22",
      "26"
    ],
    "correct": 1,
    "explanation": "16+4+2=22。"
  },
  "alu": {
    "q": "4位有符号7+1发生什么？",
    "options": [
      "正溢出",
      "负溢出",
      "始终等于8可表示"
    ],
    "correct": 0,
    "explanation": "4位补码最大正数7，结果1000解释为−8。"
  },
  "memory-mapping": {
    "q": "4行直接映射中块9对应哪一行？",
    "options": [
      "0",
      "1",
      "3"
    ],
    "correct": 1,
    "explanation": "9 mod 4=1。"
  },
  "risc": {
    "q": "RISC 每个程序一定更快吗？",
    "options": [
      "是",
      "否",
      "只有指令少时才是"
    ],
    "correct": 1,
    "explanation": "性能取决于指令数、CPI、时钟和内存等。"
  },
  "control": {
    "q": "选择 ALU 做加法的是哪一部分？",
    "options": [
      "主存",
      "控制器",
      "外部磁盘"
    ],
    "correct": 1,
    "explanation": "控制器根据译码结果发出 ALU 操作选择信号。"
  },
  "hazards": {
    "q": "LOAD产生的值下一条马上使用，属于？",
    "options": [
      "结构冒险",
      "数据冒险",
      "控制冒险"
    ],
    "correct": 1,
    "explanation": "后一条依赖前一条尚未可用的操作数。"
  },
  "bus-types": {
    "q": "32位数据总线每次有效传输多少字节？",
    "options": [
      "2",
      "4",
      "32"
    ],
    "correct": 1,
    "explanation": "8位=1字节，所以32/8=4。"
  },
  "arbitration": {
    "q": "轮询相对固定优先级主要改善什么？",
    "options": [
      "公平性",
      "地址宽度",
      "数据类型"
    ],
    "correct": 0,
    "explanation": "重复请求会依轮次获得机会。"
  },
  "io-mode": {
    "q": "哪个方式通常适合大块高速传输？",
    "options": [
      "忙等待",
      "DMA",
      "每字节轮询"
    ],
    "correct": 1,
    "explanation": "DMA 减少 CPU 搬运负担。"
  },
  "functions": {
    "q": "void f(int x){x=5;} 调用 f(a) 会改变 a 吗？",
    "options": [
      "会",
      "不会",
      "一定改变地址"
    ],
    "correct": 1,
    "explanation": "参数 x 是值传递的副本。"
  },
  "control-flow": {
    "q": "for(int i=0;i<4;++i) 循环体执行？",
    "options": [
      "3次",
      "4次",
      "5次"
    ],
    "correct": 1,
    "explanation": "i 取0、1、2、3。"
  },
  "arrays-cpp": {
    "q": "int a[3] 的合法最后下标？",
    "options": [
      "1",
      "2",
      "3"
    ],
    "correct": 1,
    "explanation": "从0开始，合法范围0..2。"
  },
  "namespaces": {
    "q": "访问 std 中的 cout 要写？",
    "options": [
      "std.cout",
      "std::cout",
      "std->cout"
    ],
    "correct": 1,
    "explanation": ":: 是作用域解析运算符。"
  },
  "compile-link": {
    "q": "声明存在但实现目标文件漏链接，通常在哪阶段报错？",
    "options": [
      "预处理",
      "链接",
      "运行输入时"
    ],
    "correct": 1,
    "explanation": "编译已知道签名，链接无法找到目标符号。"
  },
  "strings-cpp": {
    "q": "找不到子串返回什么？",
    "options": [
      "0",
      "1",
      "std::string::npos"
    ],
    "correct": 2,
    "explanation": "npos 是特殊位置值；0 是合法起点。"
  },
  "stack-heap": {
    "q": "局部 unique_ptr 析构时通常怎样？",
    "options": [
      "所拥有对象也销毁",
      "动态对象永远不释放",
      "栈被永久锁住"
    ],
    "correct": 0,
    "explanation": "RAII 析构释放拥有资源。"
  },
  "class": {
    "q": "两个普通 Counter 实例的 n 通常？",
    "options": [
      "各自独立",
      "必然共享",
      "不存在"
    ],
    "correct": 0,
    "explanation": "非静态成员属于各个对象。"
  },
  "inheritance": {
    "q": "派生对象构造顺序？",
    "options": [
      "派生先",
      "基类先",
      "任意"
    ],
    "correct": 1,
    "explanation": "先构造基类子对象，再构造派生部分。"
  },
  "polymorphism": {
    "q": "经基类引用调用被重写的 virtual 函数选谁？",
    "options": [
      "基类一定",
      "动态类型的实现",
      "最后编译的函数"
    ],
    "correct": 1,
    "explanation": "根据对象实际动态类型分派。"
  },
  "encapsulation": {
    "q": "余额不变量应在哪里维护？",
    "options": [
      "公开方法与构造",
      "外部所有调用处猜测",
      "仅注释"
    ],
    "correct": 0,
    "explanation": "让接口统一维护，避免调用者破坏表示。"
  },
  "list-stl": {
    "q": "std::list 支持 xs[3] 吗？",
    "options": [
      "支持",
      "不支持",
      "只在排序后支持"
    ],
    "correct": 1,
    "explanation": "链表不提供随机访问迭代器。"
  },
  "map": {
    "q": "查找不存在的 key 并用 m[key]，可能怎样？",
    "options": [
      "插入默认值",
      "一定抛异常",
      "什么都不做"
    ],
    "correct": 0,
    "explanation": "operator[] 对缺失键会插入。"
  },
  "unordered": {
    "q": "若需要固定按键排序输出，更适合？",
    "options": [
      "unordered_map",
      "map",
      "随机哈希种子"
    ],
    "correct": 1,
    "explanation": "map 保证按比较器顺序。"
  },
  "lambda": {
    "q": "[x] 捕获后修改外部 x，闭包默认看到？",
    "options": [
      "修改后的外部值",
      "捕获时的副本",
      "一定空值"
    ],
    "correct": 1,
    "explanation": "按值捕获创建闭包成员。"
  },
  "optional": {
    "q": "optional<int> x=0，if(x) 判断结果？",
    "options": [
      "false",
      "true",
      "抛异常"
    ],
    "correct": 1,
    "explanation": "判断是否包含值，不判断整数值本身。"
  },
  "exceptions": {
    "q": "栈展开中局部 RAII 对象如何处理？",
    "options": [
      "正常析构",
      "必然泄漏",
      "永不析构"
    ],
    "correct": 0,
    "explanation": "已构造自动对象按规则销毁。"
  },
  "concepts": {
    "q": "Concept 的约束主要何时检查？",
    "options": [
      "编译期",
      "程序结束",
      "网络传输时"
    ],
    "correct": 0,
    "explanation": "模板候选选择期间检查编译期约束。"
  },
  "thread": {
    "q": "join 有什么作用？",
    "options": [
      "等待线程结束",
      "复制线程",
      "暂停CPU全部核心"
    ],
    "correct": 0,
    "explanation": "join 建立等待完成的同步。"
  },
  "context": {
    "q": "系统调用一定发生进程上下文切换吗？",
    "options": [
      "一定",
      "不一定",
      "从不"
    ],
    "correct": 1,
    "explanation": "可以在同一任务中进入内核再返回。"
  },
  "monitor": {
    "q": "等待条件被唤醒后应如何？",
    "options": [
      "直接假定为真",
      "重新检查谓词",
      "释放所有内存"
    ],
    "correct": 1,
    "explanation": "其他线程可能先一步改变条件。"
  },
  "segment": {
    "q": "段基址1000长50，偏移50是否合法？",
    "options": [
      "合法",
      "越界",
      "映射到下一段"
    ],
    "correct": 1,
    "explanation": "合法偏移0..49。"
  },
  "inode": {
    "q": "改文件名必然改文件内容吗？",
    "options": [
      "是",
      "否",
      "取决于磁盘容量"
    ],
    "correct": 1,
    "explanation": "通常改变目录项，不改变数据块。"
  },
  "allocation": {
    "q": "哪个方式便于随机访问且可不连续？",
    "options": [
      "索引分配",
      "纯链接逐块访问",
      "仅连续才能实现"
    ],
    "correct": 0,
    "explanation": "索引可直接查逻辑块对应位置。"
  },
  "device-driver": {
    "q": "应用请求读文件，直接操纵硬盘寄存器吗？",
    "options": [
      "通常不直接",
      "每次都直接",
      "只需改指针地址"
    ],
    "correct": 0,
    "explanation": "请求经系统调用与文件系统、驱动。"
  },
  "disk": {
    "q": "磁头50，待请求10、55、90，SSTF先选谁？",
    "options": [
      "10",
      "55",
      "90"
    ],
    "correct": 1,
    "explanation": "距离分别40、5、40。"
  },
  "buffer": {
    "q": "缓冲满且不允许丢弃时生产者怎样？",
    "options": [
      "等待可用空间",
      "覆盖所有旧数据",
      "无限增长无需内存"
    ],
    "correct": 0,
    "explanation": "需要背压等流量协调。"
  },
  "signal": {
    "q": "每码元4种等概率状态可表示多少比特？",
    "options": [
      "1",
      "2",
      "4"
    ],
    "correct": 1,
    "explanation": "log2(4)=2。"
  },
  "channel": {
    "q": "S/N=31 时 log2(1+S/N) 等于？",
    "options": [
      "4",
      "5",
      "31"
    ],
    "correct": 1,
    "explanation": "1+31=32，log2 32=5。"
  },
  "frame": {
    "q": "跨路由器转发时帧的MAC地址通常？",
    "options": [
      "保持不变",
      "按新链路重新封装",
      "变成TCP端口"
    ],
    "correct": 1,
    "explanation": "路由器为下一跳生成链路层帧。"
  },
  "mac": {
    "q": "以太网广播目的地址是？",
    "options": [
      "全F",
      "全0",
      "127.0.0.1"
    ],
    "correct": 0,
    "explanation": "六个FF字节表示广播。"
  },
  "icmp": {
    "q": "TTL 到0时路由器通常返回？",
    "options": [
      "TCP ACK",
      "ICMP超时",
      "ARP广播"
    ],
    "correct": 1,
    "explanation": "Time Exceeded 是 ICMP 诊断消息。"
  },
  "tcp-close": {
    "q": "A 发送 FIN 后 B 能继续向 A 发数据吗？",
    "options": [
      "不能",
      "可以",
      "只能发SYN"
    ],
    "correct": 1,
    "explanation": "TCP 支持两个独立方向的半关闭。"
  },
  "socket": {
    "q": "TCP recv 一次能保证读完整应用消息吗？",
    "options": [
      "能",
      "不能",
      "只有第一次能"
    ],
    "correct": 1,
    "explanation": "TCP 只保证有序字节流，需要应用分帧。"
  },
  "dhcp": {
    "q": "DORA 中确认租约的是哪个消息？",
    "options": [
      "Discover",
      "Offer",
      "ACK"
    ],
    "correct": 2,
    "explanation": "ACK 确认服务器接受客户端请求。"
  },
  "bits-bytes": {
    "q": "1 KiB 有多少字节？",
    "options": [
      "1000",
      "1024",
      "8192"
    ],
    "correct": 1,
    "explanation": "KiB 是二进制单位，1024字节。"
  },
  "const-cpp": {
    "q": "int* const p=&a; 合法操作？",
    "options": [
      "p=&b",
      "*p=5",
      "重新声明空 p"
    ],
    "correct": 1,
    "explanation": "地址不能换，但非const目标可修改。"
  },
  "memory-order": {
    "q": "两个线程无锁 ++ 普通 int，属于？",
    "options": [
      "安全",
      "可能数据竞争导致UB",
      "每次恰好少加一次"
    ],
    "correct": 1,
    "explanation": "读改写冲突且缺少同步，C++ 不保证结果。"
  },
  "reliable": {
    "q": "ACK丢失后重发导致重复帧，应依据什么识别？",
    "options": [
      "源文件大小",
      "序号",
      "MAC生产厂家"
    ],
    "correct": 1,
    "explanation": "序号让接收端区分新数据与重传。"
  },
  "producer-consumer": {
    "q": "empty 初值应为？",
    "options": [
      "0",
      "1",
      "N"
    ],
    "correct": 2,
    "explanation": "空缓冲有N个可用槽。"
  },
  "graph-connect": {
    "q": "无向图3个顶点只有一条边，分量数？",
    "options": [
      "1",
      "2",
      "3"
    ],
    "correct": 1,
    "explanation": "边的两个顶点一组，孤立点一组。"
  }
};
