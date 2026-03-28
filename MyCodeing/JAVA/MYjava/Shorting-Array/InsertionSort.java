import java.util.Scanner;

public class InsertionSort {

    public static void insertionshort (int arr[]){
        int n = arr.length;
        for (int i = 1; i<n; i++){
            int curr = arr[i];
            int prev = i-1;
            //finding the correct position 
            while (prev >= 0 && arr[prev] > curr) {
                arr[prev+1] = arr[prev];
                prev--;
            }
            // insrting the vlaue 
            arr[prev+1] = curr;
        }
    }
    public static void main (String args []){
          Scanner scr = new Scanner(System.in);

        System.out.println("Enter the Size of the array ");
        int n = scr.nextInt();

        int arr[] = new int[n];//user Size arry is created

        System.out.println("Enter " +n+" Array ");
        for (int i = 0; i<arr.length; i++){
            arr[i] = scr.nextInt();
        }

        System.out.println("Your Orignal Array");
        for ( int i = 0; i< arr.length; i++){
            System.out.print(arr[i]+" ");
        }

        System.out.println();

        insertionshort(arr);

        System.out.println("Your Sorted Array ");
        for ( int i = 0; i<arr.length; i++){
            System.out.print(arr[i]+" ");
            scr.close();
        }
    }
}
