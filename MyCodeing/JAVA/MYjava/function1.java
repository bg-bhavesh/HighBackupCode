// print the Hello World usig the fuction ?

import java.util.Scanner;

public class function1 {

    public static void Repeat(){

        int i=1;
        do {
            System.out.println("function Repeat Done");
            i++;
        }
         while (i<=5);
    }

    public static void print_Helloworld(){

       Scanner scr = new Scanner(System.in);
        System.out.println("Hello World");
        System.out.println("Hello World");
        System.out.println("Hello World");
        System.out.println("Hello World");
        scr.close();
    }
 public static void main(String[] args) {
    print_Helloworld();
    Repeat(); 
 }
}