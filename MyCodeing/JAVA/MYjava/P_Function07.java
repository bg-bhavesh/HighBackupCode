import java.util.Scanner;

public class P_Function07 {
      
    public static void Rombus_Solid(int n){
        
     for (int i=1 ;i<=n; i++){

        for (int j=1;j<=(n-i); j++){

            System.out.print(" ");
        }

        for (int j=1; j<=n; j++){

            System.out.print("*"+" ");

        }

        System.out.println();
      }
    }
    public static void main(String[] args) {
    
        Scanner scr = new Scanner(System.in);

        System.out.print("Enter the value pattern = ");
        int n = scr.nextInt();

        Rombus_Solid(n);
        scr.close();
    }
}
