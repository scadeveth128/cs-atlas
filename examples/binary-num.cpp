#include <algorithm>
#include <iostream>
#include <string>
int main() {
    unsigned n=13;
    std::string bits;
    // do-while 让输入为 0 时也得到一个 '0'。
    do {
        bits.push_back(static_cast<char>('0'+n%2));
        n/=2;
    } while (n>0);
    std::reverse(bits.begin(),bits.end()); // 先产生的是最低位
    std::cout << bits << '\n';
}
