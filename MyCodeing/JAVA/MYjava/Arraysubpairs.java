public class Arraysubpairs {
    public static void printsubArray (int arr[]){

        for ( int i = 0; i < arr.length; i++){
             int start = i; // array change by every itraction 2, 4, 6, 8, 10, 12, 14 , 16
           for (int j = i; j < arr.length; j++){
                int end = j;

                // int sum = 0; /// sum variable for 

                for ( int k = start; k <= end; k++){
                    System.out.print(arr[k]+ " " );
                    // sum +=arr[k];
                }
    
                // System.out.print( " -> Sum = " +sum);
                System.out.println();

            }
            System.out.println();
        }
    }

    public static void main(String[] args) {
        int arr[] = {2, 4, 6, 8, 10, 12};
        printsubArray(arr);
    }
}
