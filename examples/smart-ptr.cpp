#include <iostream>
#include <memory>
#include <utility>

int main() {
    auto owned = std::make_unique<int>(7);
    auto transferred = std::move(owned); // 转移唯一所有权
    std::cout << *transferred << '\n';

    auto a = std::make_shared<int>(7);
    auto b = a;
    std::weak_ptr<int> observer = a; // 不增加强引用计数
    std::cout << a.use_count() << '\n';
    a.reset();
    std::cout << b.use_count() << '\n';
    b.reset(); // 最后一个强拥有者离开，int 被销毁
    if (auto valid = observer.lock())
        std::cout << *valid << '\n';
    else
        std::cout << "expired\n";
}
