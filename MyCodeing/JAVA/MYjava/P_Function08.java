import java.util.Scanner;

public class P_Function08 {
    
    public static void Hollow_Rombus(int n){

        for(int i=1; i<=n; i++){

            for (int j=1; j<=(n-i); j++){

                System.out.print(" ");
            }
             
            for(int j=1; j<=n; j++){

                if (i==1||i==n || j==1||j==n) {

                    System.out.print("*");
                }

                 else{

                    System.out.print(" ");      
                }
            }
            System.out.println();
        }
      
    }
    
    public static void main(String[] args) {
        
         Scanner scr = new Scanner(System.in);

        System.out.print("Enter the value pattern = ");
        int n = scr.nextInt();

        Hollow_Rombus(n);
        scr.close();
    }
}
