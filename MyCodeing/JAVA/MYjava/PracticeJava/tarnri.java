import java.util.Scanner;

public class tarnri {
    public static void main(String[] args) {
        
        Scanner scr = new Scanner(System.in);
        System.out.print("Enter the number ");
        int number = scr.nextInt();
        String type  = ((number%2) == 0) ? "Even" : "Odd";
        System.out.println(type);
        scr.close();
    }
}
