import java.util.*;
public class average {
public static void main(String args [] ) {
    Scanner scr = new Scanner(System.in); 

    System.out.print("enter your number a = ");
    
    int a = scr.nextInt();

    System.out.print("enter your number b = ");
    int b = scr.nextInt();

    System.out.print("enter your number c = ");
    int c = scr.nextInt();

    // average of 3 numbers
    int average = (a+b+c)/3;
    System.out.println("your average is "+average);

    scr.close();
  }
}
