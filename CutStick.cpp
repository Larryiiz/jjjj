#include <iostream>
#include <queue>
#include <vector>
using namespace std;

/**
 * 锯木棒最小花费问题（C++ 版本）
 * 
 * 题目描述：
 * 把一根长为L的木棒锯成两段，需要支付L元钱。
 * 现在想把长为L的木棒锯成n段，每段长度分别为L1, L2, ..., Ln，求最小花费。
 * 
 * 思路：哈夫曼编码 / 最小代价合并
 * 使用最小堆，每次取最短的两段合并，累加合并代价
 * 
 * 时间复杂度：O(n log n)
 * 空间复杂度：O(n)
 */
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    
    int n, L;
    cin >> n >> L; // L 不需要使用，Li 之和等于 L
    
    // 小顶堆（最小优先队列）
    priority_queue<long long, vector<long long>, greater<long long>> minHeap;
    
    for (int i = 0; i < n; i++) {
        long long len;
        cin >> len;
        minHeap.push(len);
    }
    
    long long totalCost = 0;
    
    // 不断合并最小的两段，直到只剩一段
    while (minHeap.size() > 1) {
        long long first = minHeap.top();
        minHeap.pop();
        long long second = minHeap.top();
        minHeap.pop();
        
        long long sum = first + second;
        totalCost += sum;
        minHeap.push(sum);
    }
    
    cout << totalCost << '\n';
    
    return 0;
}
