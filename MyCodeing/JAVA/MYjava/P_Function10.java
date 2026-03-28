import java.util.Scanner;

public class P_Function10 {
    public static void Number_Pattern(int n){
        
        for(int i=1; i<=n; i++){

            for(int j=1; j<=(n-i); j++){

                System.out.print(" ");
            }
             
            for( int j=1; j<=2*i; j++ ){


                if(j%2==0){

                    System.out.print(i);
                }
                else{

                    System.out.print(" ");
                }
        
        }

            System.out.println();
        }
    }

        public static void main(String args[]){
         Scanner scr = new Scanner(System.in);

        System.out.print("Enter the value pattern = ");
        int n = scr.nextInt();

            Number_Pattern(n);
scr.close();
        }
    }

