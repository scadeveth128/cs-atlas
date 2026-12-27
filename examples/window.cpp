#include <algorithm>
#include <iostream>
#include <vector>
int main() {
    std::vector<int> a{1,2,1,3}; // 前提：每项非负
    long long k=3, sum=0;
    int l=0, best=0;
    for (int r=0; r<static_cast<int>(a.size()); ++r) {
        sum += a[r];
        while (l<=r && sum>k) sum -= a[l++];
        best=std::max(best,r-l+1); // 合法窗口长度
    }
    std::cout << best << '\n';
}
