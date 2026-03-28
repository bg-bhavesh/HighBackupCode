import java.util.Scanner;

public class P_Function09 {
    public static void Dimaond_PAttern(int n){

        for (int i=1; i<=n; i++){

            for (int j=1; j<=(n-i);j++){

                System.out.print(" ");
            }

            for (int j=1; j<=(2*i)-1; j++){

                System.out.print("*");
            }

            System.out.println();
        }
        
     // 2nd Half...

     for (int i=n; i>=1; i--){

        for (int j=1; j<=(n-i); j++){

            System.out.print(" ");
        }

        for (int j=1; j<=(2*i)-1; j++){

            System.out.print("*");
        }

        System.out.println();
      }

    }

    public static void main(String[] args) {
         Scanner scr = new Scanner(System.in);

        System.out.print("Enter the value pattern = ");
        int n = scr.nextInt();

        Dimaond_PAttern(n);
        scr.close();
    }
}
