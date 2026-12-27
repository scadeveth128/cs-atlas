#include <iostream>
#include <vector>
#include <string>
const std::vector<std::vector<int>> g{{1,2},{0,2,3},{0,1},{1}};
std::vector<bool> seen(g.size(),false);
std::string enter,finish;
void dfs(int u){
    seen[u]=true; // 深入前先标记，防止沿环无限递归
    enter+="ABCD"[u];
    for(int v:g[u]) if(!seen[v]) dfs(v);
    finish+="ABCD"[u]; // 所有分支都返回了
}
int main(){
    dfs(0);
    for(char x:enter) std::cout<<x<<' ';
    std::cout<<'\n';
    for(char x:finish) std::cout<<x<<' ';
}
