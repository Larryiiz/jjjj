import java.util.Scanner;

public class MatrixChain {
    static class Matrix {
        int rows;
        int cols;
        Matrix(int r, int c) { rows = r; cols = c; }
    }
    
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        
        int n = sc.nextInt();
        int m = sc.nextInt();
        
        Matrix[] mats = new Matrix[26];
        for (int i = 0; i < n; i++) {
            String name = sc.next();
            int r = sc.nextInt();
            int c = sc.nextInt();
            mats[name.charAt(0) - 'A'] = new Matrix(r, c);
        }
        
        for (int t = 0; t < m; t++) {
            String expr = sc.next();
            int len = expr.length();
            
            // 检查合法性
            boolean valid = true;
            for (int i = 0; i < len - 1; i++) {
                int a = expr.charAt(i) - 'A';
                int b = expr.charAt(i + 1) - 'A';
                if (mats[a].cols != mats[b].rows) {
                    valid = false;
                    break;
                }
            }
            
            if (!valid) {
                System.out.println("MengMengDa");
                continue;
            }
            
            // 维度数组
            int[] p = new int[len + 1];
            for (int i = 0; i < len; i++) {
                p[i] = mats[expr.charAt(i) - 'A'].rows;
            }
            p[len] = mats[expr.charAt(len - 1) - 'A'].cols;
            
            // DP
            long[][] dp = new long[len][len];
            
            for (int l = 2; l <= len; l++) { // 链长度
                for (int i = 0; i <= len - l; i++) {
                    int j = i + l - 1;
                    dp[i][j] = Long.MAX_VALUE;
                    for (int k = i; k < j; k++) {
                        long cost = dp[i][k] + dp[k + 1][j] + (long)p[i] * p[k + 1] * p[j + 1];
                        if (cost < dp[i][j]) {
                            dp[i][j] = cost;
                        }
                    }
                }
            }
            
            System.out.println(dp[0][len - 1]);
        }
        sc.close();
    }
}
