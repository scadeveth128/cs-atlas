#include <iostream>
long long fact(int n) {
    if (n==0) return 1;
    return n*fact(n-1); // 实参受限，递归必然到达0
}
int main() {
    int n=5; // 本例范围 0..12
    if (n>=0 && n<=12) std::cout<<fact(n)<<'\n';
}
