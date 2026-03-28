import java.util.*;
public class OddEven {
    public static void main(String[] args) {

        Scanner scr = new Scanner(System.in);

        System.out.println("enter your num = ");
        int num = scr.nextInt();

        if (num % 2 == 0) {
            System.out.println("your number is Even number");
        } 
        else{
            System.out.println("your number is odd number");
        }
        scr.close();
  }
}
