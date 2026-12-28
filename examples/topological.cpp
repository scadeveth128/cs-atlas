#include <iostream>
#include <queue>
#include <vector>
int main() {
    // A=0, B=1, C=2, D=3, E=4。每项只列直接后继。
    std::vector<std::vector<int>> next{{2},{2,3},{4},{4},{}};
    int n=int(next.size());
    std::vector<int> degree(n);
    for (const auto& row:next)
        for (int v:row) ++degree[v];
    std::queue<int> ready;
    for (int u=0;u<n;++u)
        if (degree[u]==0) ready.push(u);
    std::vector<int> order;
    while (!ready.empty()) {
        int u=ready.front();
        ready.pop();
        order.push_back(u);
        for (int v:next[u])
            if (--degree[v]==0) ready.push(v); // 最后一个前置刚完成
    }
    if (int(order.size())!=n) std::cout<<"cycle";
    else for (int u:order) std::cout<<"ABCDE"[u];
    std::cout<<'\n';
}
