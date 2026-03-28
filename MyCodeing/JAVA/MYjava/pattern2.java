   
   /*   * * * * *  
         * * * *
         * * *
         * *
         *         */
  
 //print this pettern ? 

import java.util.Scanner;

public class pattern2 { 
        public static void main(String[] args) {

            Scanner scr = new Scanner(System.in); 

           for(int line=1; line<=5; line++){
    
            for( int star=1; star<=(5-line)+1; star++){
    
                System.out.print("*");
            }
            System.out.println();
           }
           scr.close();
        }
    }
