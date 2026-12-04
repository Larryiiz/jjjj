import java.util.Scanner;

public class SumPowII {
    static final int MOD = 100000007;
    static final int MAXN = 25005;
    static long[] preSum = new long[MAXN];
    
    static long fastPow(long base, long exp, long mod) {
        long result = 1;
        base %= mod;
        while (exp > 0) {
            if ((exp & 1) == 1) {
                result = (result * base) % mod;
            }
            base = (base * base) % mod;
            exp >>= 1;
        }
        return result;
    }
    
    static void init() {
        preSum[0] = 1;
        for (int i = 1; i < MAXN; i++) {
            long powii = fastPow(i, i, MOD);
            preSum[i] = (preSum[i - 1] + powii) % MOD;
        }
    }
    
    public static void main(String[] args) {
        init();
        Scanner sc = new Scanner(System.in);
        while (sc.hasNextInt()) {
            int x = sc.nextInt();
            System.out.println(preSum[x]);
        }
        sc.close();
    }
}
