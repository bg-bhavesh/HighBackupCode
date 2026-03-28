import java.util.Scanner;

public class BinaToDeci {
    public static void binaToDeci(int binNum) {
        int rs = binNum;    
        int pow = 0;
        int decNum = 0;

        while (binNum > 0) {
            int lastdegit = binNum % 10;
            decNum = decNum + (lastdegit *(int) Math.pow(2, pow));
            pow++;
           binNum = binNum/10;
        }
        System.out.println("your binary of "+ rs + " is:= " +decNum);

    }
    public static void main(String[] args) {
        Scanner scr = new Scanner(System.in);

        System.out.print("Enter any Binary Number := ");
        int binNum = scr.nextInt();
        binaToDeci(binNum);
        scr.close();
    }
}
