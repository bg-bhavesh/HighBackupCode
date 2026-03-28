public class SubStrinf {

    public static String PrintSubString (String str, int stI, int edI){

        String substr = "";
       for ( int i = stI; i < edI; i++){
        substr +=str.charAt(i);
       }
       return substr;
    }
    public static void main ( String args[]){
        String str = "helloworld";

    //   String ans = str.substring(0,5);
         String ans = PrintSubString(str, 3, 7);  // instant of this whole logic we have the in build function 
      System.out.println(ans);
    }
}
