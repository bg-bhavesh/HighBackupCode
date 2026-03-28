import java.util.Scanner;
public class P_Function04{

    public static void Floyds_Triangle_Pattern(int n){

        int num = 1;
        for(int i=1; i<=n; i++){
             
            for(int j=1; j<=i; j++){

                System.out.print(num+" ");

                num++;
            }

            System.out.println();
        }
    }

    public static void main(String[] args) {
        
        Scanner scr = new Scanner(System.in);

        System.out.print("Enter the value pattern = ");
        
        int n = scr.nextInt();
        Floyds_Triangle_Pattern(n);
        scr.close();
    }
}

