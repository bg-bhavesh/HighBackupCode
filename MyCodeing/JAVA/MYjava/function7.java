
public class function7 {
    public static int factorial(int n){

        int fact = 1;
        for(int i=1; i<=n; i++){

            fact = fact*i;
        }
        return fact;
    } 
    public static int bincoeff(int n, int r){
        int facts_n = factorial(n);
        int facts_r = factorial(r);
        int facts_nmr = factorial(n-r);
         // hear m is for (-) sign
       int bincoeff = facts_n / (facts_r*facts_nmr);
       return bincoeff ;
    }


    public static void main(String[] args) {

        //Scanner scr = new Scanner(System.in);

         int value = bincoeff(5,2);

         System.out.println(value);
    }
}
