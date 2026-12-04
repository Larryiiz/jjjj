#include <iostream>
#include <string>
#include <climits>
using namespace std;

/**
 * 矩阵链乘法 - 最小连乘次数
 * 
 * 题目描述：
 * 给定 n 个矩阵，以及 m 个矩阵连乘表达式，
 * 判断每个表达式是否满足矩阵乘法法则，满足则输出最小连乘次数，否则输出 "MengMengDa"
 * 
 * 算法：动态规划
 * dp[i][j] 表示第 i 到第 j 个矩阵相乘的最小乘法次数
 * 
 * 状态转移：
 *   dp[i][j] = min(dp[i][k] + dp[k+1][j] + p[i] * p[k+1] * p[j+1])
 *   其中 i <= k < j，p 为维度数组
 * 
 * 时间复杂度：O(k^3)，k 为表达式中矩阵个数
 * 空间复杂度：O(k^2)
 * 
 * 样例：A(10x100), B(5x50), C(100x5)
 *   ACB: 先 A*C = 10*100*5=5000，再乘 B = 10*5*50=2500，总共 7500
 *   ABC: A(100列) 和 B(5行) 不匹配，输出 MengMengDa
 */

struct Matrix {
    int rows;
    int cols;
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    
    int n, m;
    while (cin >> n >> m) { // 多组数据
        Matrix mats[26]; // 最多 26 个矩阵（大写字母）
        
        for (int i = 0; i < n; i++) {
            char name;
            int r, c;
            cin >> name >> r >> c;
            mats[name - 'A'].rows = r;
            mats[name - 'A'].cols = c;
        }
        
        while (m--) {
            string expr;
            cin >> expr;
            int len = expr.size();
            
            // 第一步：检查是否满足矩阵乘法法则
            bool valid = true;
            for (int i = 0; i < len - 1; i++) {
                int a = expr[i] - 'A';
                int b = expr[i + 1] - 'A';
                if (mats[a].cols != mats[b].rows) {
                    valid = false;
                    break;
                }
            }
            
            if (!valid) {
                cout << "MengMengDa\n";
                continue;
            }
            
            // 第二步：DP 求最小连乘次数
            // p[i] 表示第 i 个维度（第 i 个矩阵的行数，或第 i-1 个矩阵的列数）
            int p[105];
            for (int i = 0; i < len; i++) {
                p[i] = mats[expr[i] - 'A'].rows;
            }
            p[len] = mats[expr[len - 1] - 'A'].cols;
            
            // dp[i][j]: 第 i 到第 j 个矩阵（0-indexed）相乘的最小代价
            long long dp[105][105] = {0};
            
            // 长度从 2 开始（两个矩阵相乘）
            for (int l = 2; l <= len; l++) { // l 是矩阵链长度
                for (int i = 0; i <= len - l; i++) {
                    int j = i + l - 1;
                    dp[i][j] = LLONG_MAX;
                    for (int k = i; k < j; k++) {
                        long long cost = dp[i][k] + dp[k + 1][j] 
                                       + (long long)p[i] * p[k + 1] * p[j + 1];
                        if (cost < dp[i][j]) {
                            dp[i][j] = cost;
                        }
                    }
                }
            }
            
            cout << dp[0][len - 1] << '\n';
        }
    }
    
    return 0;
}
