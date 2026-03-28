import java.util.Scanner;

public class incometax {
        public static void main(String[] args) {
        Scanner scr = new Scanner(System.in);

        System.out.print("enter your Income = ");
        int income = scr.nextInt();
        int tax;

        if (income<=500000) {
             tax = 0;
        }
        else if(income > 500000 && income <= 1000000){
             tax = (int) (income*0.2);
        }
       else {
          tax = (int) (income*0.3);
       }
       System.out.println("is your tax = " + tax);
   scr.close();   
}
}