import java.util.Scanner;

public class skyvalue {
    public static void main(String[] args) {
    
        Scanner scr = new Scanner(System.in);

        System.out.print("enter the any one charachter value := ");
        char n = scr.nextLine().charAt(0);
       int value = n;
        System.out.println("Your first latter is = "+n);
        System.out.println("Your first char UNICODE is:= "+value);

        scr.close();
    }
}
