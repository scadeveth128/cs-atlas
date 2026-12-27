#include <iostream>
int main() {
    int a=1, b=2;
    const int* p=&a;  // 不能通过 p 修改对象，但 p 可以改指向
    p=&b;
    int* const q=&a;  // q 不能改指向，但可以修改 a
    *q=5;
    std::cout << *p << ' ' << a << '\n';
}
