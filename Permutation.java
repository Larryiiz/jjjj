import java.util.*;

public class Permutation {
    // 手动实现 nextPermutation
    static boolean nextPermutation(char[] a) {
        int n = a.length;
        int i = n - 2;
        while (i >= 0 && a[i] >= a[i + 1]) i--;
        if (i < 0) return false;
        
        int j = n - 1;
        while (a[j] <= a[i]) j--;
        
        char t = a[i]; a[i] = a[j]; a[j] = t;
        
        // reverse i+1..n-1
        int l = i + 1, r = n - 1;
        while (l < r) {
            t = a[l]; a[l] = a[r]; a[r] = t;
            l++; r--;
        }
        return true;
    }
    
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine().trim();
        
        // 去掉结尾的逗号
        if (s.endsWith(",")) {
            s = s.substring(0, s.length() - 1);
        }
        
        char[] arr = s.toCharArray();
        Arrays.sort(arr);
        
        boolean first = true;
        do {
            if (!first) System.out.print(" ");
            System.out.print(new String(arr));
            first = false;
        } while (nextPermutation(arr));
        
        System.out.println();
        sc.close();
    }
}
