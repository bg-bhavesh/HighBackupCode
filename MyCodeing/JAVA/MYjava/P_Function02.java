import java.util.Scanner;
public class P_Function02 {

    public static void Invrted_Rotated_HAlf_Pyramid(int n){
        for(int i=1; i<=n; i++){
             
            for(int j=1; j<=n-i; j++){

                System.out.print(" ");
            }

            for(int j=1; j<=i; j++){

                System.out.print("*");
            }

            System.out.println();
        }
    }

    public static void main(String[] args) {
        
        Scanner scr = new Scanner(System.in);

        System.out.print("Enter the number of pattern = ");
        
        int n = scr.nextInt();
        Invrted_Rotated_HAlf_Pyramid(n);
        scr.close();
    }
}
