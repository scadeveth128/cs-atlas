#include <iostream>
#include <utility>
#include <vector>
void insertion(std::vector<int>& a) {
    for (int i=1;i<int(a.size());++i) {
        int key=a[i], j=i;
        while (j>0 && a[j-1]>key) {
            a[j]=a[j-1]; // 空位向左移
            --j;
        }
        a[j]=key; // 放在已有的相等元素后
    }
}
int main() {
    std::vector<int> a{2,4,4,3,1};
    insertion(a);
    for (int x:a) std::cout<<x<<' ';
}
