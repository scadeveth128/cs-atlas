#include <iostream>
#include <memory>
#include <stdexcept>
#include <vector>
class Save {
    std::vector<std::unique_ptr<int>> scores;
public:
    void load(const std::vector<int>& raw) {
        // 先建临时版本，中途失败时不碰正在使用的存档
        std::vector<std::unique_ptr<int>> next;
        for (int x:raw) {
            if (x<0) throw std::invalid_argument("negative score");
            next.push_back(std::make_unique<int>(x));
        }
        scores.swap(next); // 默认分配器下交换不抛出，旧数据随 next 销毁
    }
    void print() const {
        for (const auto& p:scores) std::cout<<*p<<' ';
        std::cout<<'\n';
    }
};
int main() {
    Save s;
    s.load({8,9});
    try {
        s.load({20,-1,30});
    } catch (const std::invalid_argument& e) {
        std::cout<<e.what()<<'\n';
    }
    s.print();
    s.load({0,7});
    s.print();
}
