public class StringPool_Heap {
    public static void main ( String args []){
        String s1 = "Toney";
        String s2 = "Toney";
        String s3 =  new String("Toney");

        if (s1 ==s2) {
            System.out.println("String are equal ");
        }else {
            System.out.println("String are not Equal ");
        }
        if (s2 == s3) { //  this is give the not equall string because of new key words 
            System.out.println("String are equal ");

        }else if (s1.equals(s3)) {
            System.out.println("String are equal with .equals() ");
        }
    }
}
