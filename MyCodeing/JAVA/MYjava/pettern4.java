/*
      A
      B C
      D E F 
      G H I J
      K L M N O
                     */

public class pettern4 {
    public static void main(String[] args) {

        //Scanner scr = new Scanner(System.in); 
         
         char ch = 'A' ;
       for(int line=1; line<=5; line++){

        for( int chars=1; chars<=line; chars++){

            System.out.print(ch);
            ch++;
        }
        System.out.println();
       }
    }
}
