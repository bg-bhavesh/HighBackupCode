import java.util.Scanner;

 class print_the_Revers_number {
 public static void main(String[] args) {

    Scanner scr = new Scanner(System.in); 
     System.out.print("enter the value of 'n' = ");
        int n = scr.nextInt();

        while (n>0) {
            int lastDegit = n % 10;
            System.out.print(lastDegit);
            n = n/10;
        }
        scr.close();
  }
}
