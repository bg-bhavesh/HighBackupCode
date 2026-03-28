import java.util.Scanner;

public class P_Function01 {

    public static void Hollo_Ractangle(int Row, int Colum){
        for(int i=1; i<=Row; i++){
             
            for(int j=1; j<=Colum; j++){

                if (i==1||i==Row || j==1||j==Colum) {

                    System.out.print("*");
                } else{
                    System.out.print(" ");      
                }
            }

            System.out.println();
        }
    }
    public static void main(String[] args) {
        
        Scanner scr = new Scanner(System.in);
 
        System.out.print("Enter the number of Row = ");
        int Row = scr.nextInt();

        System.out.print("Enter the number of Colum = ");
        int Colum = scr.nextInt();
        Hollo_Ractangle(Row,Colum);
        scr.close();
    }
}
