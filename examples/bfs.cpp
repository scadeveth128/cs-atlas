#include <iostream>
#include <queue>
#include <vector>
int main() {
    std::vector<std::vector<int>> adj{{1,2},{0,3},{0},{1}};
    std::vector<int> dist(adj.size(), -1); // -1 代表未访问
    std::queue<int> q;
    q.push(0); dist[0]=0;
    while (!q.empty()) {
        int u=q.front(); q.pop();
        for (int v : adj[u]) {
            if (dist[v]!=-1) continue;
            dist[v]=dist[u]+1; // 入队即标记
            q.push(v);
        }
    }
    for (int d : dist) std::cout << d << ' ';
}
