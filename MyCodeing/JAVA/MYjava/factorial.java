import java.util.Scanner;

public class factorial {
    public static void main(String[] args) {
        Scanner scr = new Scanner(System.in); 

        System.out.print("enter your number = ");
        int n = scr.nextInt();

      int fact = 1;

        for(int i=1; i<=n; i++){
          fact = fact*i;
        }
        System.out.println(fact);
        scr.close();
    }
}
