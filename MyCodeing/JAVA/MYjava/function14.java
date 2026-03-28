import java.util.*;

public class function14 {
    
    public static int get_Sum(int num){

        int sum = 0;
        while (num != 0) {
            
            sum = sum + (num % 10);

            num = num / 10;
        }

        return sum ;
    }

    public static void main(String[] args) {
        

        Scanner scr = new Scanner(System.in);

        System.out.print("Enter the numberb = ");
        int number = scr.nextInt();

       int value = get_Sum(number);
       System.out.println("your sum of value is " + value);

        scr.close();
    }
}
