#include <iostream>
#include <vector>
int find_index(const std::vector<int>& a, int target) {
    int l = 0, r = static_cast<int>(a.size()) - 1;
    while (l <= r) {
        int m = l + (r - l) / 2; // 避免直接相加的溢出
        if (a[m] == target) return m;
        if (a[m] < target) l = m + 1;
        else r = m - 1;
    }
    return -1; // 不存在
}
int main() {
    std::vector<int> a{1, 3, 7, 9};
    std::cout << find_index(a, 7) << '\n';
}
