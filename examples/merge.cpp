#include <algorithm>
#include <iostream>
#include <vector>
void sort_range(std::vector<int>& a, int l, int r) {
    if (l >= r) return;
    int m = l + (r-l)/2;
    sort_range(a, l, m);
    sort_range(a, m+1, r);
    std::vector<int> temp;
    int i=l, j=m+1;
    while (i<=m || j<=r) {
        // 左侧相等值优先：稳定性
        if (j>r || (i<=m && a[i]<=a[j])) temp.push_back(a[i++]);
        else temp.push_back(a[j++]);
    }
    std::copy(temp.begin(), temp.end(), a.begin()+l);
}
int main() {
    std::vector<int> a{4,2,3,1};
    if (!a.empty()) sort_range(a,0,static_cast<int>(a.size())-1);
    for (int x : a) std::cout << x << ' ';
}
