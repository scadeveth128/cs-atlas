#include <iostream>

struct Character {
    virtual void attack() const { std::cout << "base\n"; }
    virtual ~Character() = default; // 允许安全地通过基类指针销毁派生对象
};

struct Archer : Character {
    void attack() const override { std::cout << "arrow\n"; }
};

struct Knight : Character {
    void attack() const override { std::cout << "sword\n"; }
};

void run(const Character& c) { c.attack(); } // 借用实际对象，保留动态类型
void run_value(Character c) { c.attack(); }   // 演示切片；真实接口不建议这么写

int main() {
    Archer a;
    Knight k;
    run(a);
    run(k);
    run_value(a);
}
