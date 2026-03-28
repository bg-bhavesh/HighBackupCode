import java.util.Scanner;

public class palindroma{

    public static boolean Palindorema(String str){
    int n = str.length();

        for (int i = 0; i < str.length()/2; i++){
            if (str.charAt(i) != str.charAt(n-1-i)) {
                return false;
            }
        }
        return true;
    }
    public static void main ( String ags[]){
    Scanner scr = new Scanner ( System.in);
    System.out.println("Input the String ");
    String str = scr.nextLine();

    if (Palindorema(str)) {
        System.out.println("Your String "+str+" is Palindorem");
    }else{
        System.out.println("Your String "+str+" Not a Palindorem");
    }

    scr.close();
    }
}