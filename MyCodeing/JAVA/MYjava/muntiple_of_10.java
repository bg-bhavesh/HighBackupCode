import java.util.Scanner;

public class muntiple_of_10 {
    public static void main(String[] args) {
     Scanner scr = new Scanner(System.in); 
      do {
        System.out.println("enter the value of 'n' = ");
        int n = scr.nextInt();

        if (n%10==0) {
            break;
        }
      } while (true);   
      System.out.println("you are exit the loop because you enter the muyltiple of '10'"); 
      scr.close();
    }
}
