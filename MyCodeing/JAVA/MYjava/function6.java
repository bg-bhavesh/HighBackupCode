
// to find the factorial ?
import java.util.*;
 
public class function6 {
    public static int factorial(int n){

        int fact = 1;
      for(int i = 1; i<=n; i++){

         fact = fact*i;

       }
        return fact;
    }  


    public static void main(String args []) {
       Scanner scr = new Scanner(System.in);

        //System.out.print("enter the number of first 'n' = ");

         int n = 5;

       int value = factorial(n); 
       System.out.println("your factorial of " +n );
        System.out.println(value );

         n = 3;

         System.out.println("your factorial of " +n);
        value= factorial(n);
        System.out.println(value );
        scr.close();

    }
}
