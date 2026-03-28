import java.util.Arrays;

public class AnaGrams {
    public static void main (  String Agrs []){

        String str1 = "listen";
        String str2 = "slient";


     // now conver the string the in lowercase

        str1 = str1.toLowerCase();
        str2 = str2.toLowerCase();

        if (str1.length() == str2.length()){  // check the length is same or not 

            char str1CharArray[] = str1.toCharArray();  // convert them in the string to character
            char str2CharArray[] = str1.toCharArray(); // convert them in the string to character

            Arrays.sort(str1CharArray);  // sort them 
            Arrays.sort(str2CharArray);  // sort them 

            boolean resutl = Arrays.equals(str1CharArray, str2CharArray);  // checking them latter by latter 
        
            if (resutl){
                System.out.println(str1+" and "+str2+" are anagrams of eachother.");
            }
            else{
                System.out.println(str1+" and "+str2+" are  not anagrams of eachother.");
            }
        }
        else{
            System.out.println(str1+" and "+str2+" are not the same length.");
        }
    }
}
