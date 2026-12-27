#include <cassert>
#include <iostream>
#include <vector>

long long climb(int n) {
    // 调用者保证0..40，避免负长度与结果溢出。
    std::vector<long long> dp(n+1,0);
    dp[0]=1;                   // 空方案是一种
    if (n>=1) dp[1]=1;         // n=0 时不能访问下标1
    for (int i=2;i<=n;++i)
        dp[i]=dp[i-1]+dp[i-2];  // 两类最后一步互斥且穷尽
    return dp[n];
}

int main() {
    assert(climb(0)==1 && climb(1)==1 && climb(6)==13);
    int n=6; // 默认例子；输入非数字或超范围则不计算
    if (!(std::cin >> n) || n<0 || n>40) {
        std::cerr << "n must be 0..40\n";
        return 1;
    }
    std::cout << climb(n) << '\n';
}
