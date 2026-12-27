#include <iostream>
#include <vector>
int main() {
    std::vector<int> a{3,-1,4,2,5};
    std::vector<long long> p(a.size()+1,0);
    for (std::size_t i=0;i<a.size();++i) p[i+1]=p[i]+a[i];
    int l=1,r=3; // 闭区间；确保 0<=l<=r<a.size()
    std::cout << p[r+1]-p[l] << '\n'; // 5
}
