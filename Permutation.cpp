#include <iostream>
#include <string>
#include <algorithm>
#include <vector>
using namespace std;

/**
 * 全排列（含重复字符）
 * 
 * 题目描述：
 * 输入一个可能含有重复字符的字符串（以逗号结尾），
 * 打印该字符串中所有字符的全排列，以字典序输出，用空格分隔。
 * 
 * 算法：使用 STL 的 next_permutation
 * - 先排序得到字典序最小的排列
 * - 不断调用 next_permutation 生成下一个排列
 * - next_permutation 自动处理重复字符（不会生成重复排列）
 * 
 * 时间复杂度：O(n! × n)，n<=10 时 10! = 3628800，可接受
 * 
 * 样例：输入 "abc,"
 *   输出：abc acb bac bca cab cba
 */

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    
    string s;
    getline(cin, s);
    
    // 去掉结尾的逗号
    if (!s.empty() && s.back() == ',') {
        s.pop_back();
    }
    
    // 排序得到字典序最小的排列
    sort(s.begin(), s.end());
    
    bool first = true;
    do {
        if (!first) {
            cout << ' ';
        }
        cout << s;
        first = false;
    } while (next_permutation(s.begin(), s.end()));
    
    cout << '\n';
    
    return 0;
}
