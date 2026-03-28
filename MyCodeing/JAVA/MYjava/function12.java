import java.util.Scanner;

public class function12 {
    public static boolean isEven( int number){

        if (number  % 2 == 0) {

            return true;
            
        } else {

            return false;
            
        }
    }

    public static void main(String[] args) {

        Scanner scr = new Scanner(System.in);

          System.out.print("enter your number = ");
           int number ;

        number = scr.nextInt();

        if (isEven(number)) {
            
            System.out.println(+number + " is  'Even Number' ");
        } else {
            
            System.out.println(+number + " is 'Odd Number' ");
        }
         scr.close();
    }
}
