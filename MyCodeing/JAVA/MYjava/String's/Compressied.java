public class Compressied {
    public static String stringCompressed( String str){
        // String newstr = "";
        
        // for ( int i = 0; i<str.length(); i++){
        //     Integer count = 1;
        //     while (i < str.length()-1 && str.charAt(i) == str.charAt(i+1)) {
        //         count++;
        //         i++;
        //     }
        //     newstr += str.charAt(i);

        //     if ( count > 1 || count == 1){
        //       newstr += count.toString() ; 
        //     }
        // }

        // return newstr;

        StringBuilder sb = new StringBuilder("");
        for ( int i = 0; i < str.length(); i++){
            Integer count = 1; 
            while (i < str.length()-1 && str.charAt(i) == str.charAt(i+1)) {
                count++;
                i++;
            }
            sb.append(str.charAt(i)); // we addes string 

            if (count >= 1) {
                sb.append(count);
            }
        }

        return sb.toString();
    }
    public static void main (String agrs []){
        // String str = "aaabbcdddd";
        String str = "aaabbcd";
      System.out.println(stringCompressed(str));  
        
    }
}
