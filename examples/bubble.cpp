#include <iostream>
#include <utility>
#include <vector>
void bubbleSort(std::vector<int>& a) {
    int n = int(a.size());
    for (int i=0; i<n-1; ++i) {
        bool changed=false; // 每一轮都要重新记录
        for (int j=0; j<n-1-i; ++j) {
            if (a[j]>a[j+1]) {
                std::swap(a[j],a[j+1]);
                changed=true;
            }
        }
        if (!changed) break; // 整轮没有逆序相邻对
    }
}
int main() {
    std::vector<int> a{3,1,4,2};
    bubbleSort(a);
    for (int x:a) std::cout<<x<<' ';
}
