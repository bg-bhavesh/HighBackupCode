import java.util.Scanner;

public class function11 {
    public static int avrage(int a, int b, int c){ //formal parameters
        
        int  avrage = (a + b + c) / 3;

        return avrage;
    }
    
    public static void main(String[] args) {
        
        Scanner scr = new Scanner(System.in);
        System.out.print("enter the value A = ");
        int a = scr.nextInt();

        System.out.print("enter the values B = ");
        int b = scr.nextInt();

        System.out.print("enter the values C = ");
        int c = scr.nextInt();
        
      int avrage = avrage(a,b,c); // argument pass 

        System.out.println("your avrage of 3 numbers is = " + avrage);
        scr.close();
    
    }
}
