#include <algorithm>
#include <iostream>
#include <vector>
int main() {
    std::vector<int> a{4, 1, 3, 2};
    // i 左侧已排序；每轮只交换一次。
    for (std::size_t i=0; i+1<a.size(); ++i) {
        auto m=i;
        for (auto j=i+1; j<a.size(); ++j)
            if (a[j]<a[m]) m=j; // 保存最小值的下标，而不是值
        std::swap(a[i],a[m]);
    }
    for (int x:a) std::cout << x << ' ';
}
