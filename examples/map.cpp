#include <iostream>
#include <map>
int main(){
    std::map<int,int> freq;
    for(int x:{5,2,5,7,2,5}) ++freq[x];
    auto stop=freq.upper_bound(7); // 第一个大于7的位置
    for(auto it=freq.lower_bound(4);it!=stop;++it)
        std::cout<<it->first<<' '<<it->second<<'\n';
    std::cout<<freq.size()<<'\n';
}
