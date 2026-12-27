#include <iostream>
#include <vector>
int main(){
    std::vector<std::vector<int>> g(4);
    auto add=[&](int u,int v){
        g[u].push_back(v);
        g[v].push_back(u); // 无向道路反向也可走
    };
    add(0,1); add(0,2); add(1,3); add(2,3);
    for(int i=0;i<4;++i){
        std::cout<<i<<':';
        for(int v:g[i]) std::cout<<' '<<v;
        std::cout<<'\n';
    }
}
