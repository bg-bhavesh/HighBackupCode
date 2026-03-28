import java.util.Scanner;

public class days {
        public static void main(String[] args) {
        Scanner scr = new Scanner(System.in);

        System.out.println("enter weeks between (1-7)");
        int weeks = scr.nextInt();

        switch (weeks) {
            case 1 :
                System.out.println("monday");
                break;
            case 2 :
                System.out.println("tuesday");
                break;
           case 3:
                System.out.println("wednesday");
                break;    
           case 4:
                System.out.println("thusday");
                break;
           case 5:
                System.out.println("friday");
                break; 
           case 6:
                System.out.println("saturday");
                break;
           case 7:
                System.out.println("sunday");
                break;
            default:
                System.out.println("not vailed day");
                break;
        }
        scr.close();
    }
}
