import java.util.Scanner;

public class String_convert {

    public static String converUpperCase ( String str){
        StringBuilder sb = new StringBuilder("");

        int i = 0;
        if (str.charAt(i) == ' ') {
            sb.append(' ');
            i++;
        }

        char ch = Character.toUpperCase(str.charAt(i)); 
        sb.append(ch);

        for (  i = 1+i; i <str.length(); i++){

           if (str.charAt(i) == ' ' && i < str.length()-1) {
                sb.append(str.charAt(i));
                i++;
                sb.append(Character.toUpperCase(str.charAt(i)));
            }else{
            sb.append(str.charAt(i));
           }

        }
        return sb.toString();
    }
    public static void main ( String args []){
        Scanner scr = new Scanner(System.in);
        System.out.println("Enter the any string ");
        String str = scr.nextLine();
        
       System.out.println(converUpperCase(str));

       scr.close();
    }
}
