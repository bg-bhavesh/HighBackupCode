import java.util.*;
public class function9 {

    public static boolean isPrime(int n){

        if (n == 2) {
            return true;
        }

         boolean isPrime = true;
           // you can also use "i<=Math.sqrt(n)" this inbulid function in java
         for(int i=2; i<=n-1; i++){

            if (n % i == 0) {
                
             isPrime =  false ;
            }
         }
         return isPrime;
    }  
        public static void prime_in_range(int n){
            for (int i=1; i<=n; i++){
                if(isPrime(i)){

                    System.out.print(i + " ");
                }
            } 

            System.out.println();
        }
    public static void main(String[] args) {

        Scanner scr = new Scanner(System.in);
        
        int n =  scr .nextInt();
         
    prime_in_range(n);
    System.out.print(" your prime number between this range = " +n);
    scr.close();
    }
}

