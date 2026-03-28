import java.util.Scanner;

public class StarPrint {

    public static void main(String[] args) {
        Scanner scr = new Scanner(System.in);

        System.out.print("How many stars you have to Print := ");
        int n = scr.nextInt();

        // for(int i = 1; i<=n; i++){
        //     for (int j = 1; j < i+1; j++) {
        //         System.out.print("*");
        //     }
        //     System.out.println();
        // }1

        // for (int i = 1; i <= n; i++) {
        //     for (int j = 1; j <= n-i+1; j++) {
        //         System.out.print("*");
        //     }   
        //     System.out.println();       
        // }
        // scr.close();

        //half pyramid

        // for (int i = 1; i <= n; i++) {
        //     for (int j = 1; j <= i; j++) {
        //         System.out.print(j);
                
        //     }
        //     System.out.println();
        // }

        char ch = 'A';
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= i; j++) {
                System.out.print(ch+" ");
                ch++;
            }
            System.out.println();
        }
        scr.close();
    }
}
