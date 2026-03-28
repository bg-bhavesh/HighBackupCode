import java.util.Scanner;

public class largest {
    public static void main(String[] args) {
        Scanner scr = new Scanner(System.in);

        System.out.print("enter number a = ");
        int a = scr.nextInt();

        System.out.print("enter number b = ");
        int b = scr.nextInt(); 

       
    if (a > b) {
        System.out.println("Number 'a' is greater");
    }
    else{
        System.out.println("Number 'b' is greter");
    }
    
        scr.close();
  }

}
