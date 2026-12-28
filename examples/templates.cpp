#include <iostream>
#include <string>
template<class T>
T larger(T a,T b) {
    return a<b ? b : a; // 相同则保留先到的记录
}
struct Score {
    std::string name;
    int points;
};
bool operator<(const Score& a,const Score& b) {
    return a.points<b.points; // 业务规则只比较分数
}
int main() {
    std::cout<<larger(7,9)<<'\n';
    std::cout<<larger<double>(7,7.5)<<'\n'; // 两边都转换为 double
    Score first{"Lin",80}, second{"Yu",80};
    auto winner=larger(first,second);
    first.points=0; // 返回的是独立值，修改原对象不影响快照
    std::cout<<winner.name<<' '<<winner.points<<'\n';
}
