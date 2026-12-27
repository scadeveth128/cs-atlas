#include <iostream>
#include <vector>
void dfs(const std::vector<int>& a,int i,std::vector<int>& path) {
    if (i==static_cast<int>(a.size())) {
        std::cout << "{ ";
        for (int x:path) std::cout << x << ' ';
        std::cout << "}\n"; return;
    }
    dfs(a,i+1,path);      // 不选
    path.push_back(a[i]); // 选
    dfs(a,i+1,path);
    path.pop_back();      // 撤销当前分支选择
}
int main() {
    std::vector<int> a{1,2,3}, path;
    dfs(a,0,path);
}
