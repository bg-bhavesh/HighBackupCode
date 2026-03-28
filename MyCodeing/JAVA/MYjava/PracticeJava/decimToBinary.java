import java.util.Scanner;

public class decimToBinary {
    public static void decTobina(int num) {
        int rs = num;    
        int pow = 0;
        int decNum = 0;

        while (num > 0) {
            int reminder = num % 2;
            decNum = decNum + (reminder *(int) Math.pow(10, pow));
            pow++;
           num = num/2;
        }
        System.out.println("your binary of "+ rs + " is:= " +decNum);
    }   

public static void main(String args []){
    Scanner scr = new Scanner(System.in);

        System.out.print("Enter any Decimal Number := ");
        int num = scr.nextInt();
        decTobina(num);
        scr.close();
    }   
}
