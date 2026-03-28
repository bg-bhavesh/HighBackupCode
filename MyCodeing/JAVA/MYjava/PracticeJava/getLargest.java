public class getLargest {

    public static void largest (int arr[]){

        int largest = Integer.MIN_VALUE;  // -infinity
        // int smallest =  Integer.MAX_VALUE;

        for ( int i = 0; i < arr.length; i++){
            if ( largest < arr[i]){
                largest = arr[i];
            }
        }

        System.out.println("Largest Array is := " + largest);
    }
    public static void main ( String ags[]){

        int arr[] = { 2, 4, 6, 8, 10, 105, 12, 14, 16 };
        largest(arr);

    }
}