#include <iostream>
#include <vector>
#include <cstdlib>
#include <ctime>
using namespace std;

/**
 * 第 k 小问题 - 快速选择 Quickselect
 * 
 * 题目描述：
 * 给定 n 个元素，求第 k 小的数（1 <= k <= n）。
 * n 最大 1000000。
 * 
 * 算法：快速选择（基于快速排序的划分思想）
 * 平均时间复杂度：O(n)
 * 最坏时间复杂度：O(n^2)，随机化后几乎不会出现
 * 
 * 思路：
 * 1. 随机选一个基准 pivot
 * 2. 划分：左边 < pivot，右边 > pivot
 * 3. 如果 pivot 位置正好是 k-1（0-indexed），返回 pivot
 * 4. 如果 k-1 在左边，递归左半部分
 * 5. 如果 k-1 在右边，递归右半部分
 * 
 * 样例：1 5 3 2 4，第 2 小 = 2
 */

// 快速选择：返回 a[l..r] 中第 k 小的数（k 从 0 开始）
int quickSelect(vector<int>& a, int l, int r, int k) {
    if (l == r) return a[l];
    
    // 随机选择基准，避免最坏情况
    int pivotIdx = l + rand() % (r - l + 1);
    swap(a[pivotIdx], a[r]);
    
    int pivot = a[r];
    int i = l - 1; // 小于 pivot 的区域的右边界
    
    // 划分
    for (int j = l; j < r; j++) {
        if (a[j] <= pivot) {
            i++;
            swap(a[i], a[j]);
        }
    }
    swap(a[i + 1], a[r]); // pivot 放到正确位置
    
    int pos = i + 1; // pivot 的最终位置
    
    if (k == pos) {
        return a[pos];
    } else if (k < pos) {
        return quickSelect(a, l, pos - 1, k);
    } else {
        return quickSelect(a, pos + 1, r, k);
    }
}

int main() {
    srand(time(0));
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    
    int n, k;
    cin >> n >> k;
    
    vector<int> a(n);
    for (int i = 0; i < n; i++) {
        cin >> a[i];
    }
    
    // 第 k 小，0-indexed 就是 k-1
    cout << quickSelect(a, 0, n - 1, k - 1) << '\n';
    
    return 0;
}
