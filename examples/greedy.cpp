#include <algorithm>
#include <iostream>
#include <utility>
#include <vector>
int main() {
    std::vector<std::pair<int,int>> a{{1,4},{3,5},{5,7},{8,9}};
    std::sort(a.begin(),a.end(),[](auto x,auto y){return x.second<y.second;});
    int end=-1,count=0; // 本例时间为非负；区间左闭右开
    for (auto [l,r]:a) if (l>=end) {end=r; ++count;}
    std::cout << count << '\n';
}
