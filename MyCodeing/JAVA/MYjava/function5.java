//product of a&b

import java.util.Scanner;
public class function5 {
    public static int product(int num1, int num2){
        int multiplay = num1 * num2;
        return multiplay;
    } 

    public static void main(String args[]) {
       Scanner scr = new Scanner(System.in);

        int a = 6;
        int b = 3;

       int product  = product(a,b); 
        System.out.println("your product of number is = "+product );

         product  = product(10,5); 
        System.out.println("your product of number is = "+product );

        scr.close();

    }
}

