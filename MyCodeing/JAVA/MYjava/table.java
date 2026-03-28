import java.util.Scanner;

public class table {
public static void main(String[] args) {
        Scanner scr = new Scanner(System.in); 

        System.out.print("enter your number = ");
        int n = scr.nextInt();
          
  
        for(int i=1; i<=10; i++){
           int table = i*n;
            System.out.println(table);
        }
        scr.close();
    }
}
