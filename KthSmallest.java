import java.util.Scanner;
import java.util.Random;

public class KthSmallest {
    static Random rand = new Random();
    
    static int quickSelect(int[] a, int l, int r, int k) {
        if (l == r) return a[l];
        
        int pivotIdx = l + rand.nextInt(r - l + 1);
        swap(a, pivotIdx, r);
        
        int pivot = a[r];
        int i = l - 1;
        
        for (int j = l; j < r; j++) {
            if (a[j] <= pivot) {
                i++;
                swap(a, i, j);
            }
        }
        swap(a, i + 1, r);
        
        int pos = i + 1;
        if (k == pos) return a[pos];
        else if (k < pos) return quickSelect(a, l, pos - 1, k);
        else return quickSelect(a, pos + 1, r, k);
    }
    
    static void swap(int[] a, int i, int j) {
        int t = a[i]; a[i] = a[j]; a[j] = t;
    }
    
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int k = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = sc.nextInt();
        }
        System.out.println(quickSelect(a, 0, n - 1, k - 1));
        sc.close();
    }
}
