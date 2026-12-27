#include <iostream>
#include <vector>
#include <algorithm>
int main(){
    std::vector<int> a{3,5,8};
    auto it=std::find(a.begin(),a.end(),8);
    if(it!=a.end()) *it=9; // 只在找到时写回
    for(int x:a) std::cout<<x<<' ';
    if(std::find(a.begin(),a.end(),4)==a.end())
        std::cout<<"\nnot found\n";
}
