import java.util.Scanner;

public class sum_of_natural {
    public static void main(String[] args) {
        Scanner scr = new Scanner(System.in);

        System.out.print("enter the value of 'n' = ");
        int n = scr.nextInt();
        
        int i = 1; 
        int sum = 0;

        while(i<=n) {
            sum = sum + i;
            i++;
        }
        System.out.print("your sum is = " +sum);
        scr.close();
    }
}
