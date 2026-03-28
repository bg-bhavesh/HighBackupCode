import java.util.*;
public class BubbleSort {

    public static int bubbleSort(int arr[]){
        int n = arr.length;
        int swap = 0;
        boolean swaped;
        for (int i = 0; i < n-1; i++){
            swaped = false;
            for (int j = 0; j < n-i-1; j++){
                if (arr[j] > arr[j+1]){  //swap
                    int temp = arr[j];
                    arr[j] = arr[j+1];
                    arr[j+1] = temp;
                    swap++;
                    swaped = true;
                }
            }
            if (!swaped)
                break;
        }
        return swap;
    }

    public static void main ( String args[]){
       
        Scanner scr = new Scanner(System.in);

        System.out.print("Enter the Size of an array = ");

        int n = scr.nextInt();
        int arr[] = new int[n];

        System.out.println("Enter the " +n+ " Elements");
        for ( int i = 0; i<arr.length; i++){
            arr[i] = scr.nextInt();
        }

        System.out.println("Orignal Arrar is");
        for (int i = 0; i < arr.length; i++){
            System.out.print(arr[i]+" ");
        }

        System.out.println();

           int swap =  bubbleSort(arr);

           if (swap == 0) {
               System.out.println("Number of Swapping : "+swap+ " Times");
             System.out.println("Your are is Alrady Shorted");
           } else {
                System.out.println("Final Array is");
               for (int i = 0; i < arr.length; i++){
                   System.out.print(arr[i]+" ");
                }
                System.out.println();
                System.out.println("Number of Swapping : "+swap+ " Times");
           }

        System.out.println();
        scr.close();
    }
}
