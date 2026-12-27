#include <iostream>

bool insert(int a[], int capacity, int& n, int pos, int value) {
    if (pos<0 || pos>n || n>=capacity) return false;
    // 从右向左复制，尚未搬移的数据不会被覆盖
    for (int i=n;i>pos;--i) a[i]=a[i-1];
    a[pos]=value;
    ++n;
    return true;
}

bool erase(int a[], int& n, int pos) {
    if (pos<0 || pos>=n) return false;
    for (int i=pos;i+1<n;++i) a[i]=a[i+1];
    --n; // 最后一格不再属于逻辑表
    return true;
}

void print(const int a[], int n) {
    for (int i=0;i<n;++i) std::cout << a[i] << (i+1==n?'\n':' ');
}

int main() {
    int a[6]{10,20,30,40};
    int n=4;
    if (insert(a,6,n,1,99)) print(a,n);
    if (erase(a,n,3)) print(a,n);
}
