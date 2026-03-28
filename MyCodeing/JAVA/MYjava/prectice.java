import java.util.Scanner;

public class prectice {
    public static void main(String[] args) {
    Scanner scr = new Scanner(System.in);
     
    System.out.print("enter how many times 'Helloworld' repited = ");
    int n = scr.nextInt();
         int i = 1; 

    while (i<=n) { 
      System.out.println("Hello world");
      i++;  
      }
      System.out.print("your code was repited = " + n);
      scr.close();
    } 
}