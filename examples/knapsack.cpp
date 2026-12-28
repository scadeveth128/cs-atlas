#include <algorithm>
#include <iostream>
#include <vector>
int main() {
    int n, W;
    // 教学输入限制同时约束表的大小和总收益，避免溢出。
    if (!(std::cin >> n >> W) || n<0 || n>100 || W<0 || W>10000) return 1;
    std::vector<std::vector<int>> f(n+1, std::vector<int>(W+1));
    for (int i=1; i<=n; ++i) {
        int w,v;
        if (!(std::cin >> w >> v) || w<=0 || v<0 || v>1000000) return 1;
        for (int c=0; c<=W; ++c) {
            f[i][c]=f[i-1][c];
            // 两个候选都来自上一行，这件物品就不可能再选一次。
            if (w<=c)
                f[i][c]=std::max(f[i][c], f[i-1][c-w]+v);
        }
    }
    std::cout << f[n][W] << '\n';
}
