import java.util.Scanner;

public class function13 {
    public static boolean Palindroma(int value){
        int revers = 0;

        int Palindroma = value;

        while (value>0) {

             int lastdegit = value % 10;

              revers = (revers * 10) + lastdegit;

              value = value / 10;

        }

              if (revers == Palindroma) {

                return true;
                
              } else {

                 return false;
              }
              
            }
         
        public static void main(String[] args){

            Scanner scr = new Scanner(System.in);

            System.out.print("enter your value = ");
            int value = scr.nextInt();

            if (Palindroma(value)) {

                System.out.println(+ value + " is a Palindroma");

            } else {

                System.out.println(+ value + " is not a Palindroma");
            }
             scr.close();
        }
    }

