// sum of two numbers ?

import java.util.Scanner;

public class function2 {

    public static int SumCalculated(int num1, int num2){ //in function defination time (parameters) are called "Formal Parameters"
        int sum = num1 + num2;
        return sum;
        
    } 

    public static void main(String[] args) {
        Scanner scr = new Scanner(System.in);

        System.out.print("Enter the value of A = ");
        int a = scr.nextInt();

        System.out.print("Enter the value of B = ");
        int b = scr.nextInt();

       int sum  = SumCalculated(a,b); // or in the fuction calling time (paremeters) are called "arguments" or "actul parameters"
        System.out.println("sum of your degits is = "+sum );
        scr.close();
    }
}
