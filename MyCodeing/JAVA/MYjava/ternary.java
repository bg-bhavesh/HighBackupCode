import java.util.Scanner;
public class ternary {
    public static void main(String[] args) {
        Scanner scr = new Scanner(System.in);

          System.out.println("enter your age");
          int num = scr.nextInt();

         String age = (num >= 18) ? "Adult" : " not Adult";
         System.out.print("your are " + age);
            scr.close();
    }
}