import java.util.Scanner;
public class P_Function03 {

    public static void Invrted_HAlf_Pyramid_With_Number(int n){
        for(int i=1; i<=n; i++){
             
            for(int Number=1; Number<=(n-i)+1; Number++){

                System.out.print(Number+" ");
            }

            System.out.println();
        }
    }
    public static void main(String[] args) {
        
        Scanner scr = new Scanner(System.in);

        System.out.print("Enter the value pattern = ");
        
        int n = scr.nextInt();
        Invrted_HAlf_Pyramid_With_Number(n);
        scr.close();
    }
}
