import java.util.Scanner;

public class function8 {

    public static boolean isPrime(int n){

        if (n == 2) {
            return true;
        }

         boolean isPrime = true;
         
           // you can also use "i<=Math.sqrt(n)" this inbulid function in java
           // you can also use "i<=n/2" this formula
           
           for(int i=2; i<=n-1; i++){

            if (n % i == 0) {
                
             isPrime =  false ;
            }
         }
         return isPrime;
    }
    public static void main(String[] args) {

        Scanner scr = new Scanner(System.in);
        
        System.out.print("Ente the intrger ");
        int n =  scr .nextInt();
        boolean value = isPrime(n);
        System.out.println(value);
        scr.close();

    }
}
