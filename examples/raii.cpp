#include <iostream>
#include <stdexcept>

struct ScopeLog {
    ~ScopeLog() { std::cout << "leave\n"; }
};

void save(bool ok, bool fail=false) {
    ScopeLog guard; // 已成功构造，在正常返回或栈展开时析构
    if (fail) throw std::runtime_error("save error");
    if (!ok) return;
    std::cout << "save\n";
}

int main() {
    save(true);
    save(false);
    try {
        save(true,true);
    } catch (const std::runtime_error&) {
        std::cout << "caught\n";
    }
}
