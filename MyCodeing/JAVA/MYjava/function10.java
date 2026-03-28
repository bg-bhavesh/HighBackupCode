import java.util.Scanner;

public class function10 {
 public static void bin_to_decimal( int binary){
     
   int pow = 0;
   int decNum = 0;
     int mynum = binary;
     while (binary > 0){
        int lastDegit = binary % 10;

        decNum = decNum +(lastDegit *(int) Math.pow(2, pow));
        
       binary = binary / 10;   
        pow++;
    }
    System.out.println("binary number of " + mynum  +" is = "+ decNum);
 }

 public static void main(String[] args) {

   Scanner scr = new Scanner(System.in) ;
    bin_to_decimal(101);

    scr.close();
 }

}
