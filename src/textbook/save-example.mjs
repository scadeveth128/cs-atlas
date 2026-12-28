import {section as S,tip as T,table as B,code as C} from './blocks.mjs';
// These worked examples extend existing lessons without changing completion IDs.
export const saveExample={
 class:S('把计数器扩展成存档对象','给玩家存档 Save 加一个私有成员 std::vector<int> scores，每次载入都替换整组分数。这个类没有自己写构造函数，默认构造时 vector 仍会先构造为空。两个 Save 实例拥有各自的容器。下面先用普通整数研究复制，再到异常处理课把容器元素换成独占指针。',
 C('class Save {\n    std::vector<int> scores;\npublic:\n    void load(const std::vector<int>& raw) { scores=raw; }\n    std::size_t size() const { return scores.size(); }\n};\nSave live;\nlive.load({8,9});\nSave snapshot=live;\nSave& alias=live;\nalias.load({20});'),
 '最后 snapshot.size() 仍为 2，live.size() 为 1。编译器生成的复制操作会复制 vector 中的值，alias 却是给原对象起另一个名字。想一想，若 scores 改成普通指针，复制该成员只会复制地址，两个存档可能操作同一块内存。这时直接照抄原设计就危险了。'),
 vector:S('一次读档中的两种地址','把 8 和 9 放进 vector<int>，取出 &scores[0]。当新增记录触发扩容，元素搬到新缓冲区，原地址就不能再解引用。如果改成 vector<std::unique_ptr<int>>，搬动的是一组持有所有权的指针，指针管理的整数仍留在原处。',
 B(['保存的东西','扩容成功后','销毁对应元素后'],[['指向容器内那一格的地址','失效','不可用'],['由 unique_ptr.get() 获得的整数地址','所指整数仍活着','若所有者释放则失效'],['整数值的独立副本','仍可读取','仍可读取']]),
 T('和存档替换区分开','交换两个默认分配器的 vector 后，指向原有元素的指针仍指着那些元素，但它们已归另一个容器。局部临时容器离开作用域后，旧数据就销毁了。')),
 'smart-ptr':S('为什么把玩家分数放进容器要用移动？',
 C('auto p=std::make_unique<int>(20);\nint* observer=p.get();\nnext.push_back(std::move(p)); // 成功后 p 为空'),
 '假设 next 是存档临时区，元素类型为 std::unique_ptr<int>。直接传 p 会尝试复制一个独占所有者，编译不通过。std::move 允许容器接手，调用成功时整数仍只有一个所有者。observer 能观察它，却不能延长寿命。如果随后校验第二项失败，栈展开销毁 next，之前取得的 observer 就悬空了。',
 T('不要给观察者再造一个所有者','不能用 observer 构造第二个独立的 unique_ptr，否则两个对象都会尝试释放同一个整数。若需要保留旧分数，直接复制整数值就够了。')),
 raii:S('资源回收之后，游戏状态也正确吗？','假设 load 先把当前分数清空，再读取 20、−1、30。发现 −1 后抛出异常，即使所有局部对象都按规定析构，原来 8、9 两项仍然回不来。RAII 负责资源寿命，业务操作还得设计提交时机。把新记录放在局部容器里，全部校验后再交换，才让失败路径保留旧内容。异常处理课的完整程序可以逐句核对。')
};
