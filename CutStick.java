import java.util.PriorityQueue;
import java.util.Scanner;

/**
 * 锯木棒最小花费问题
 * 
 * 题目描述：
 * 把一根长为L的木棒锯成两段，需要支付L元钱。
 * 现在想把长为L的木棒锯成n段，每段长度分别为L1, L2, ..., Ln，求最小花费。
 * 
 * 思路：
 * 这是经典的哈夫曼编码问题（最小代价合并）。
 * 从下往上看：每次取最短的两段合并，合并代价为两段长度之和。
 * 总花费 = 所有合并操作的代价之和 = 哈夫曼树的非叶子节点权值之和。
 * 
 * 算法：使用最小堆（优先队列）
 * 时间复杂度：O(n log n)
 * 空间复杂度：O(n)
 * 
 * 样例：输入 3 21，分段 8 5 8
 *   合并 5+8=13  (花费13)
 *   合并 13+8=21 (花费21)
 *   总花费 = 13 + 21 = 34
 */
public class CutStick {

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        
        int n = scanner.nextInt();
        int L = scanner.nextInt(); // L 实际上不需要使用，因为 Li 之和等于 L
        
        // 使用最小堆
        PriorityQueue<Long> minHeap = new PriorityQueue<>();
        
        for (int i = 0; i < n; i++) {
            minHeap.offer(scanner.nextLong());
        }
        
        long totalCost = 0;
        
        // 不断合并最小的两段，直到只剩一段
        while (minHeap.size() > 1) {
            long first = minHeap.poll();
            long second = minHeap.poll();
            long sum = first + second;
            totalCost += sum;
            minHeap.offer(sum);
        }
        
        System.out.println(totalCost);
        scanner.close();
    }
}
