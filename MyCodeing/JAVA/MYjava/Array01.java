import java.util.*;
     public class Array01 {
        public static void main(String[] args) {
            Scanner scr =  new Scanner(System.in);
    
           int marks[] = new int [50];  
           for(int i=0; i<=2; i++){
             marks[i] = scr.nextInt();
           }
        
           System.out.println("your marks of physic = " +marks[0]);
           System.out.println("your marks of chemistry = " +marks[1]);
           System.out.println("your marks of maths = " +marks[2]);

           scr.close();
        }
     
     }
   