import java.util.Scanner;

public class revers_the_number {
    public static void main(String[] args) {

        Scanner scr = new Scanner(System.in);
        System.out.print("Enter the number youn Revers = ");
        int n = scr.nextInt();
        int number = n;
        int rev = 0;
        while (n > 0) {
            int lastDegit = n % 10;
            rev = (rev * 10) + lastDegit;
            n = n / 10;
        }

        System.out.println("Your rev Number is : " + rev);
        if (number == rev) {
            System.out.println("This is Palindroma Also : " + rev + " = " + rev);
        }

        scr.close();
    }
}
