#include <iostream>

void swap_int(int& x, int& y) {
    int temp = x; // 先保留 x 原值：下一句会覆盖它
    x = y;
    y = temp;
}

int main() {
    int a = 1, b = 2;
    int& r = a; // r 从此绑定 a
    r = b;      // 将 b 的值赋给 a，不重新绑定
    std::cout << a << ' ' << b << '\n';
    r = 7;
    swap_int(a, b); // 两个参数直接引用调用者的对象
    std::cout << a << ' ' << b << '\n';
}
