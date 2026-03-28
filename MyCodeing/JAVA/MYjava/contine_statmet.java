import java.util.Scanner;
    public class contine_statmet {
       public static void main(String[] args){
    Scanner scr = new Scanner(System.in); 

         System.out.print("enter the value of 'n' = ");
          int n = scr.nextInt();

          System.out.print("enter the value you want to skip = ");
          int num = scr.nextInt();

           for(int i = 1; i<=n; i++){ 

           if (i==num) {
           continue;
        }
             System.out.println(i);
      }
      System.out.println("your number(" +num+ ")is missing");
      scr.close();
    }
   }