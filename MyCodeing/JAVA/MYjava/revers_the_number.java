import java.util.Scanner;

public class revers_the_number {
    public static void main(String[] args) {

        Scanner scr = new Scanner(System.in);
        System.out.print("enter the number youn Revers = ");
        int n = scr.nextInt();

        int rev = 0;
        while (n > 0) {
            int lastDegit = n % 10;
            rev = (rev * 10) + lastDegit;
            n = n / 10;
        }
        System.out.print(rev);
        scr.close();
    }
}
