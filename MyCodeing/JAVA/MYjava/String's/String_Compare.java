public class String_Compare {
    public static void main ( String string [] ){
        String fruits [] = {"apple", "mangoe", "banana"};

        String largest = fruits[0];
        for ( int i = 1; i< fruits.length; i++ ){
            if (largest.compareTo(fruits[i]) < 0){
                largest = fruits[i];
            } 
        }
        System.out.println("Largest string is \n"+largest);
    }
}
