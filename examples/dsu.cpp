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
    DSU d(4);
    d.unite(0,1); d.unite(1,2);
    std::cout << (d.find(0)==d.find(2)) << '\n';
}
