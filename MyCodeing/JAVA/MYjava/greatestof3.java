import java.util.Scanner;
public class greatestof3 {
        public static void main(String[] args) {
        Scanner scr = new Scanner(System.in);

        System.out.print("enter number a = ");
        int a = scr.nextInt();
    
        System.out.print("enter number b = ");
        int b = scr.nextInt();

        System.out.print("enter number c = ");
        int c = scr.nextInt();

        if (a > b && a > c) {
            System.out.println("a is greatest of 3\n" + a);
        }
         else if (b > a && b > c){
        System.out.println("b is greatest of 3\n" + b);
         } 
        else{
        System.out.println("c is greaters of 3\n" + c);
       }
        scr.close();
    }
}