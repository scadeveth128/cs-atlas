#include <iostream>
#include <vector>

int generate_value() {
    int durability = 100;
    return durability; // 返回值，不返回局部对象的地址
}

std::vector<int> generate_inventory() {
    // 返回拥有数据的容器；不把局部存储的地址泄露给调用者
    return {80, 60, 100};
}

int main() {
    std::cout << generate_value() << '\n';
    auto inventory = generate_inventory();
    for (std::size_t i=0; i<inventory.size(); ++i)
        std::cout << inventory[i] << (i+1==inventory.size()?'\n':' ');
}
