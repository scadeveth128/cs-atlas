#include <iostream>
#include <vector>

int main() {
    std::vector<int> items{10, 20};
    const int* chosen = &items[0];
    std::cout << *chosen << '\n'; // 此刻对象仍有效
    items.reserve(items.capacity()+1); // 成功后旧地址失效
    // 不使用旧 chosen 读数据；重新从容器取得地址
    chosen = &items[0];
    int saved = *chosen; // 独立副本，即使再次扩容仍可使用
    items.push_back(30);
    std::cout << saved << ' ' << items.size() << '\n';
}
