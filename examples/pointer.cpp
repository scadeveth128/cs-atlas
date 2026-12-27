#include <iostream>
int main() {
    int a = 10, b = 20;
    int* p = &a;  // 保存 a 的地址
    std::cout << *p << '\n';
    *p += 5;      // 修改 a，不修改 p
    p = &b;       // 改变指向，不改变 a
    std::cout << a << " " << *p << '\n'; // 15 20
}
