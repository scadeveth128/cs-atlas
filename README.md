# CS Atlas · 计算机知识图谱 3.3

原项目升级。面向 408 本科课程和现代 C++ 的知识图谱、独立学习页与算法实验室。无运行时第三方依赖、CDN、在线接口、用户账户。全部界面和知识数据均随静态站点部署。

## 本地运行 / 迁移
使用 Node.js 18+，不需要 npm install。
```
npm run build
npm test
npm start
```
打开 http://127.0.0.1:4173/。便携 ZIP 已含 dist，可直接 npm start，或运行 `python scripts/serve.py`（Python 3）。Windows 可双击 start.cmd（需已安装 Node 或 Python）。不要以 file:// 双击 HTML；ES modules 和 Service Worker 需要 HTTP localhost 或 HTTPS。迁移到任意普通静态托管平台时部署 dist 目录，配置 .mjs MIME 为 JavaScript、.webmanifest 为 manifest JSON。

## 项目结构
- src/data.mjs：图谱层级、稳定 ID、明确类型的知识关系。
- src/concepts.mjs、legacy-content.mjs、depth.mjs、lab-content.mjs：原创讲解。
- src/questions.mjs、concept-questions.mjs、legacy-questions.mjs：检测题与答案。
- src/simulators.mjs、simulators-extra.mjs：确定性模拟状态与渲染，独立于界面；每步同步标注代码行。
- src/textbook/：3.3 原创教材模块；三个层级、示例状态表、行内提示、开放练习和程序说明独立维护。
- src/simulators-v31.mjs：可操作哈希表（两种冲突策略、插入/查询/删除、重散列），引用、寿命、顺序表插删和虚函数分派等五个新模型；指针两视图共享地址常量。
- src/runnable.mjs 与 examples/：完整 C++17 示例，可编译；与教学模型/片段明确区分。
- src/app.mjs、style.css、index.html：共享 UI、图谱、学习、实验、备份。
- src/offline.mjs、sw-template.js、manifest.webmanifest、icons/：PWA 下载、校验、版本与安装。
- src/teaching.mjs、new-lessons.mjs、new-questions.mjs、practice.mjs：新增课程、术语、分层讲解与差异化题目反馈。
- src/learning-path.mjs、space-graph.mjs、simulators-v3.mjs：前置路线、三维星图与新实验。
- src/records.mjs：本地记录校验与合并；原 v1 localStorage key 保持不变。
- scripts/build.mjs：源码构建；生成版本、运行时文件清单和 SHA-256。
- scripts/serve.mjs、serve.py：零依赖本地服务器。
- tests.mjs、tests-offline.mjs、tests-v3.mjs、tests-v31.mjs：结构和教学状态、离线资源与失败恢复、备份合并测试。
- dist/：构建产物，直接部署；不手改。
  
## 离线与更新
第一次在线访问时点击「离线使用 → 下载完整离线资源」，等待所有文件校验完毕，再点「校验缓存」。支持标准 PWA 安装。安装后从应用图标启动；iOS/iPadOS 使用 Safari 分享菜单添加到主屏幕，若图标启动使用独立存储，在其中重复完整下载。初始访问与更新必须可访问当前托管站。中国大陆网络能否直接访问取决于当地网络与域名；离线包可先下载并在电脑本地运行，避开托管站依赖。

缓存版本由内容哈希生成，先写 staging 再确认校验完整并写完成标记；只将完整缓存标记为就绪，保留上一完整版本。更新由「检查更新」发现新版本，点击下载并重新打开。浏览器可能清除缓存；使用「导出 JSON」备份，导入合并收藏、掌握和答题记录。数据仅在同一浏览器/同一 origin 范围内共享，跨设备使用 JSON。
便携 ZIP 是独立备份下载，不是应用运行时依赖，不纳入 PWA 缓存资源清单。

## 本轮内容
保留 145 节既有学习页，新增独立的 0/1 背包课程，共 146 节。54 节为深度教材，92 节基础版待深化。保留旧题编号、选项和答案顺序。

3.3 深化栈、队列、回溯、贪心、并查集、最小生成树、拓扑排序、冒泡、选择、插入、快速、堆及基数排序、AVL、模板、异常处理。类、vector、智能指针及 RAII 另增存档案例。三维模式在图谱工具栏点击 ↔ 设置两个反转方向。

3.2 深化了类、封装、继承、vector、迭代器、list、map、无序容器、移动语义、二叉树、树遍历、二叉搜索树、图存储、BFS、DFS、最短路、归并排序、Cache、分页与 TCP 握手。修改 examples 后执行 node scripts/sync-examples.mjs 再构建。

3.1 已深度重写：C++ 指针与内存整章（指针、引用、栈与堆、对象生命周期、动态内存），RAII、智能指针、多态与虚函数；顺序表、单链表、哈希表；递归、二分查找、爬楼梯动态规划；虚拟内存、流水线、TCP 拥塞控制。每节内容经过三层组织，包括问题动机、推导、状态表、具体 Tips、开放练习及三类客观题（为旧题追加逐选项反馈，保持题目ID与答案索引）。

40 个模拟器（含原哈希模型保留和增强模型）、51 个完整 C++17 示例。运行 `npm run test:cpp`（需系统安装 g++ 或通过 CXX 指定兼容编译器），编译所有示例并运行；与教材有关的47个程序还比对课文输出。DP 示例从标准输入读整数，如 6。没有运行时联网或编译依赖。系统模型均是明确限定的教学模型，并非真实全系统模拟；旧2D/3D图谱和离线 PWA 保留。

## 新增知识
新增稳定 ID 后在 data.mjs 添加节点/关系，完善内容对象与单独的 questions，若适合动态演示定义 fields/build 与帧 {line,note,state} 后接入共享渲染。运行 build/test。发布后旧记录通过稳定 ID 保留。
