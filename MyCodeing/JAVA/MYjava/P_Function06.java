import java.util.Scanner;

public class P_Function06 { 

    public static void ButterFlay_Pattern(int n){

        for(int i=1; i<=n; i++){

            for (int j=1; j<=i; j++){ 

              System.out.print("*");

            }

            for(int j=1;  j<= 2*(n-i); j++){

                System.out.print(" ");

            }

             for (int j=1; j<=i; j++){  

                System.out.print("*");
          }

          System.out.println();

        }
        // 2nd Half ...

        for(int i=n; i>=1; i--){

            for (int j=1; j<=i; j++){ 

                System.out.print("*");

              }

              for(int j=1;  j<= 2*(n-i); j++){

                  System.out.print(" ");

              }

               for (int j=1; j<=i; j++){  
                
                  System.out.print("*");
            }
  
            System.out.println();
          }
        }
    

    public static void main(String[] args) {
         
        Scanner scr = new Scanner(System.in);

        System.out.print("Enter the value pattern = ");
        int n = scr.nextInt();

        ButterFlay_Pattern(n);
        scr.close();

    }
}
