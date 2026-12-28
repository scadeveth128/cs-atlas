#include <array>
#include <iostream>
#include <optional>
class Ring {
    static constexpr int N=4;
    std::array<int,N> data{};
    int head=0, tail=0;
public:
    bool push(int x) {
        int next=(tail+1)%N;
        if (next==head) return false; // 保留一格，让满与空可以区分
        data[tail]=x;
        tail=next;
        return true;
    }
    std::optional<int> pop() {
        if (head==tail) return std::nullopt;
        int x=data[head];
        head=(head+1)%N;
        return x;
    }
};
int main() {
    Ring q;
    q.push(10); q.push(20); q.push(30);
    std::cout << q.push(40) << '\n';
    std::cout << q.pop().value() << ' ';
    q.push(40);
    // optional 判断有无结果，元素本身为 0 也会被打印。
    while (auto x=q.pop()) std::cout << *x << ' ';
}
