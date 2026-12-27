import {newQuestions} from './new-questions.mjs';
import {legacyQuestions} from './legacy-questions.mjs';
import {conceptQuestions} from './concept-questions.mjs';
const Q=(q,options,correct,explanation)=>({q,options,correct,explanation});
export const questions={...legacyQuestions,...conceptQuestions,...newQuestions,
traverse:Q('根 A，左孩子 B，右孩子 C，后序遍历是什么？',['A B C','B C A','B A C'],1,'后序先递归左右子树，再访问根。'),
hash:Q('表长7，线性探测插入10和17，各自初始位置3，第二个键存在哪里？',['3','4','5'],1,'3 已占用，检查下一位置4。'),
datapath:Q('执行取指后，当前正在执行的指令通常存于哪个寄存器？',['PC','IR','MAR'],1,'IR保存当前指令，PC指向后续取指位置。'),
scheduling:Q('单CPU，两个进程均就绪，时间片很长时RR趋近哪个策略？',['FCFS','最短剩余时间','随机'],0,'若每个时间片足够完成进程，按到达顺序执行。'),
'page-replace':Q('FIFO 与 LRU 对被访问页面的更新规则有何区别？',['FIFO访问即刷新队列','LRU更新最近访问时刻，FIFO不改变到达顺序','两者完全相同'],1,'FIFO依据装入顺序，LRU依据最后访问时间。'),
congestion:Q('Reno 中超时后，典型教学模型将 cwnd 设为多少？',['1 MSS','原值的两倍','接收窗口'],0,'超时指示较严重拥塞，降低窗口并重新慢启动。'),
recursion:Q('本实验计算 factorial(4)，基例 n=0，最后一层调用的 n 是？',['0','1','4'],0,'达到0立即返回1，不再递归。'),
merge:Q('归并两组已排序序列的时间复杂度？',['O(n)','O(n²)','O(log n)'],0,'每个元素只被取出归并一次。'),
greedy:Q('最多选择互不重叠区间，通常按什么排序？',['最晚开始','最短长度','最早结束'],2,'交换论证：最早结束不减少后续可选空间。'),
window:Q('当数组包含任意负数时，和≤K 的可变长滑动窗口仍一定正确吗？',['一定','不一定','仅K为0时'],1,'负数使扩大或缩小区间的和不再单调。'),
prefix:Q('P[0]=0，P[i+1]=P[i]+a[i]；闭区间[l,r]之和？',['P[r]-P[l]','P[r+1]-P[l]','P[l]-P[r]'],1,'前 r+1 项之和减前 l 项之和。'),
backtrack:Q('回溯时加入候选元素后递归，返回前为什么撤销选择？',['恢复父状态','降低元素值','结束所有递归'],0,'使相邻分支从相同前缀出发。'),
dsu:Q('路径压缩修改的是？',['集合中的元素值','父指针指向根','所有原始图边'],1,'压缩父指针不改变集合划分。'),
dfs:Q('DFS 何时标记一个节点已访问最安全？',['首次进入时','整个搜索结束后','任意时刻'],0,'进入时标记避免有环图无限重复。'),
shortest:Q('经典 Dijkstra 要求边权满足？',['严格负数','非负','必须都为1'],1,'非负边权保证最小暂定距离被确定后不会再改善。')
};
