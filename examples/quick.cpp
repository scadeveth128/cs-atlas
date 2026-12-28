#include <iostream>
#include <utility>
#include <vector>
void quick(std::vector<int>& a,int l,int r) {
    if (l>=r) return; // 闭区间为空或仅剩一项
    int pivot=a[r], i=l;
    for (int j=l;j<r;++j) {
        if (a[j]<pivot) {
            std::swap(a[i],a[j]);
            ++i; // 小于区向右扩一格
        }
    }
    std::swap(a[i],a[r]); // 基准从此不再参与
    quick(a,l,i-1);
    quick(a,i+1,r);
}
int main() {
    std::vector<int> a{4,2,5,1,3};
    quick(a,0,int(a.size())-1);
    for (int x:a) std::cout<<x<<' ';
}
