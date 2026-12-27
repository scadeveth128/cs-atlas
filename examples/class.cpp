#include <iostream>
class Counter {
    int n;
public:
    explicit Counter(int start=0): n(start) {}
    void add(int delta) { n+=delta; } // 小整数示例
    int value() const { return n; }
};
int main(){
    Counter hits{2},coins{10};
    hits.add(3);
    Counter copy=hits; // 复制状态，换成 Counter& 再试
    copy.add(1);
    std::cout<<hits.value()<<' '<<coins.value()<<' '<<copy.value()<<'\n';
}
