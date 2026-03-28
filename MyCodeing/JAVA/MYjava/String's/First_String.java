import java.util.Scanner;

public class First_String {

    public static void PrintString (String str){

        for ( int i=0; i<str.length(); i++){
            System.out.print(str.charAt(i)+" ");
        }
    }

    public static void main(String[] args) {
    //    char arr[] = {'a', 'b', 'c', 'd', 'e'};
    //    System.out.println(arr);

    //      String str = "abcd";           // String decleartion 
    //      System.out.println(str);

    //     String str1 = new String("ZYXA Hii");       // String decleration with new Key word;
    //     System.out.println(str1.length());  //output is 4

    //     System.out.println();
    //     // String are IMMUTABLE mains ones the String is declered you can channge in backword time ;

            Scanner scr = new Scanner(System.in);

    //         String str2 = scr.next();
    //         System.out.println(str2);

    //        scr.nextLine();

    //         System.out.println("Enter the another String");
    //         String str3 = scr.nextLine();
    //         System.out.println(str3);


            //  Conncatination in string;;

            String firstName = "Amer";
            String lastName  = "patel";

            String fullName = firstName+" "+lastName;
            // System.out.println(fullName);
            // System.out.println(fullName.length());
            

            PrintString(fullName);

            scr.close();

    }
    
}
