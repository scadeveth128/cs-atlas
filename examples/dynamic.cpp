#include <iostream>
#include <vector>

int main() {
    const int n=5;
    int* raw=new int[n]{}; // 值初始化所有元素为0
    raw[2]=7;
    std::cout << raw[2] << '\n';
    delete[] raw; // 严格匹配数组 new
    raw=nullptr;  // 仅清除这一个指针变量

    // 实际项目优先这种方式：长度与资源由容器管理
    std::vector<int> cells(n,0);
    cells.at(2)=7; // at 会检查索引范围
    std::cout << cells[2] << '\n';
}
