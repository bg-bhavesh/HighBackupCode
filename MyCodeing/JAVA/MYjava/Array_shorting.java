import java.util.Scanner;

public class Array_shorting {
    public static void main(String[] args) {
        Scanner scr = new Scanner(System.in);
        int num [] = new int[5];
        System.out.print("Enter the elements fo your Array : ");
        for (int i = 0; i < 5; i++) {
            num[i] = scr.nextInt();
        }
        for (int i = 0; i < 4; i++) {
            for (int j = 0; j < 4 - i; j++) {
                if (num[j] > num[j + 1]) {
                    int temp = num[j];
                    num[j] = num[j + 1];
                    num[j + 1] = temp;
                }
            }
        }
        for (int i = 0; i < 5; i++) {
            System.out.print(num[i]);
        }
        scr.close();
    }
}
