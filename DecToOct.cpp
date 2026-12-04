#include <iostream>
#include <string>
#include <algorithm>
using namespace std;

/**
 * 十进制转八进制
 * 
 * 思路：除8取余法
 * 不断用 n 除以 8，记录余数，最后将余数倒序输出
 * 
 * 样例：10
 *   10 / 8 = 1 余 2
 *    1 / 8 = 0 余 1
 *   余数倒序：1 2 → 12
 */

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    
    int n;
    cin >> n;
    
    string oct;
    while (n > 0) {
        oct += (char)('0' + (n % 8));
        n /= 8;
    }
    
    reverse(oct.begin(), oct.end());
    cout << oct << '\n';
    
    return 0;
}
