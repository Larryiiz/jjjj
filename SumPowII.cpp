#include <iostream>
using namespace std;

const int MOD = 100000007;
const int MAXN = 25005;

long long preSum[MAXN]; // preSum[x] = f(x)

// 快速幂：计算 (base^exp) % mod
long long fastPow(long long base, long long exp, long long mod) {
    long long result = 1;
    base %= mod;
    while (exp > 0) {
        if (exp & 1) {
            result = (result * base) % mod;
        }
        base = (base * base) % mod;
        exp >>= 1;
    }
    return result;
}

// 预处理：f(x) = 1 + Σ(i^i) for i=1..x
void init() {
    preSum[0] = 1; // f(0) = 1（没有求和项，只有 +1）
    for (int i = 1; i < MAXN; i++) {
        long long powii = fastPow(i, i, MOD);
        preSum[i] = (preSum[i - 1] + powii) % MOD;
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    
    init();
    
    int x;
    while (cin >> x) { // 多组测试用例
        cout << preSum[x] << '\n';
    }
    
    return 0;
}
