#include <array>
#include <iostream>
#include <vector>
int main() {
    // 固定两位十进制编号，允许前导零
    std::vector<int> a{31,12,21,13,2};
    for (int place : {1,10}) {
        std::array<std::vector<int>,10> buckets;
        for (int x:a) {
            int digit=x/place%10;
            buckets[digit].push_back(x); // 桶内按到达先后保留
        }
        a.clear(); // 桶里已有完整副本
        for (const auto& b:buckets)
            for (int x:b) a.push_back(x);
    }
    for (int x:a) std::cout<<x<<' ';
}
