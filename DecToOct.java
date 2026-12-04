import java.util.Scanner;

public class DecToOct {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        
        StringBuilder sb = new StringBuilder();
        while (n > 0) {
            sb.append(n % 8);
            n /= 8;
        }
        
        System.out.println(sb.reverse().toString());
        sc.close();
    }
}
