#include <iostream>
#include <vector>
#include <limits>
#include <queue>
#include <functional>
#include <utility>
int main() {
    using Edge = std::pair<int,int>; // 终点, 非负边权
    std::vector<std::vector<Edge>> adj{
        {{1,4},{2,1}},{{0,4},{2,2},{3,1}},{{0,1},{1,2},{3,5}},{{1,1},{2,5}}};
    const long long INF=std::numeric_limits<long long>::max()/4;
    std::vector<long long> dist(adj.size(),INF);
    using Item=std::pair<long long,int>; // 距离, 顶点
    std::priority_queue<Item,std::vector<Item>,std::greater<Item>> q;
    dist[0]=0; q.push({0,0});
    while (!q.empty()) {
        auto [d,u]=q.top(); q.pop();
        if (d!=dist[u]) continue; // 跳过过期候选
        for (auto [v,w]:adj[u]) {
            if (d+w<dist[v]) {
                dist[v]=d+w;
                q.push({dist[v],v});
            }
        }
    }
    for (auto d:dist) std::cout << d << ' ';
}
