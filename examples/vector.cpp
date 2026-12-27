#include <iostream>
#include <vector>
int main(){
    std::vector<int> v;
    v.reserve(4); // 不更改 size
    v.push_back(10);
    v.push_back(20);
    std::cout<<v.size()<<' '<<(v.capacity()>=4)<<'\n';
    v.resize(4);
    v.erase(v.begin()+1); // 删20，两个0左移
    v.push_back(30);
    for(int x:v) std::cout<<x<<' ';
}
