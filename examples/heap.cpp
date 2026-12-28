#include <iostream>
#include <utility>
#include <vector>
void sink(std::vector<int>& a,int i,int n) {
    while (i<n/2) { // n 是有效长度，叶子没有孩子
        int k=2*i+1;
        if (k+1<n && a[k+1]>a[k]) ++k;
        if (a[i]>=a[k]) break;
        std::swap(a[i],a[k]);
        i=k; // 只剩这一支可能违反堆序
    }
}
void heap(std::vector<int>& a) {
    int n=int(a.size());
    for (int i=n/2-1;i>=0;--i) sink(a,i,n);
    for (int end=n-1;end>0;--end) {
        std::swap(a[0],a[end]);
        sink(a,0,end); // 下标 end 已经排好，排除它
    }
}
int main() {
    std::vector<int> a{4,1,3,2,8};
    heap(a);
    for (int x:a) std::cout<<x<<' ';
}
