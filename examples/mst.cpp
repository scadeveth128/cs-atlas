#include <algorithm>
#include <tuple>
#include <iostream>
#include <numeric>
#include <utility>
#include <vector>
struct DSU {
    std::vector<int> p,sz;
    explicit DSU(int n):p(n),sz(n,1){std::iota(p.begin(),p.end(),0);}
    int find(int x) { return p[x]==x ? x : p[x]=find(p[x]); }
    bool unite(int a,int b) {
        a=find(a); b=find(b); // 只接根，否则可能拆散原集合
        if (a==b) return false;
        if (sz[a]<sz[b]) std::swap(a,b);
        p[b]=a; sz[a]+=sz[b];
        return true;
    }
};
int main() {
    constexpr int n=4;
    std::vector<std::tuple<int,int,int>> edges{
        {1,0,1},{2,1,2},{3,0,2},{4,2,3},{6,1,3}};
    std::sort(edges.begin(),edges.end());
    DSU d(n);
    int used=0;
    long long total=0; // 累加多条边，给总价留出范围
    for (auto [cost,u,v]:edges) {
        if (!d.unite(u,v)) continue;
        total+=cost;
        if (++used==n-1) break;
    }
    if (used!=n-1) std::cout<<"disconnected\n";
    else std::cout<<total<<'\n';
}
