#include <iostream>
#include <memory>
#include <utility>
int main(){
    auto p=std::make_unique<int>(42);
    auto&& ref=std::move(p); // 只绑定引用
    std::cout<<bool(p)<<' '<<bool(ref)<<'\n';
    auto q=std::move(ref);   // 移动构造
    *q=50;
    std::cout<<bool(p)<<' '<<*q<<'\n';
}
