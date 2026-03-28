import java.util.Scanner;

public class bhavesh {
public static void main(String[] args) {

    System.out.print("Plz enter the nummber of N = ");
    Scanner scr =  new Scanner(System.in);
    int N = scr.nextInt();
    if (N % 2 == 0) {
        System.out.println("its a Even number");
    }
    else{
        System.out.println("its a odd number");
    }
    scr.close();
  }
}
