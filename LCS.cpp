#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
using namespace std;

/**
 * 最长公共子序列 LCS
 * 
 * 题目描述：
 * 给定两个字符串，求它们的最长公共子串（子序列）的长度。
 * 子序列定义：从串中顺序选出若干个字符构成的串（不要求连续）。
 * 
 * 算法：动态规划
 * dp[i][j] 表示 s1 前 i 个字符和 s2 前 j 个字符的最长公共子序列长度
 * 
 * 状态转移：
 *   如果 s1[i-1] == s2[j-1]，则 dp[i][j] = dp[i-1][j-1] + 1
 *   否则 dp[i][j] = max(dp[i-1][j], dp[i][j-1])
 * 
 * 时间复杂度：O(n * m)
 * 空间复杂度：O(n * m)，可用滚动数组优化到 O(min(n,m))
 * 
 * 样例：abccd 和 aecd
 *   LCS = "acd"，长度 = 3
 */
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    
    string s1, s2;
    cin >> s1 >> s2;
    
    int n = s1.size();
    int m = s2.size();
    
    // dp[i][j]: s1 前 i 个字符和 s2 前 j 个字符的 LCS 长度
    vector<vector<int>> dp(n + 1, vector<int>(m + 1, 0));
    
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= m; j++) {
            if (s1[i - 1] == s2[j - 1]) {
                dp[i][j] = dp[i - 1][j - 1] + 1;
            } else {
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);
            }
        }
    }
    
    cout << dp[n][m] << '\n';
    
    return 0;
}
