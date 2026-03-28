import java.util.Collections;
import java.util.Arrays;
public class Shorting_Inbiuld {
    public static void main (String args []){

        Integer arr[] = {5, 4, 1, 3, 2};
        
        // Arrays.sort(arr,1, 4);//intdexing to indexing Sorted function
        // Arrays.sort(arr); //shorting in the Assinding order
        Arrays.sort(arr,Collections.reverseOrder()); //reverse Order Shorting
       // Arrays.sort(arr,1,4,Collections.reverseOrder());

        for ( int i = 0 ; i < arr.length; i++){
            System.out.print(arr[i]+" ");
        }
    }
}
