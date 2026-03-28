import java.util.Scanner;
public class SelectionSort {

    public static void selectionsort(int arr[]){
        int n = arr.length;

        for ( int i = 0; i < n-1; i++){
            int minPos = i;
            for ( int j = i+1; j < n; j++){
                if (arr[minPos] > arr[j]){
                    minPos = j;
                }
            }
            //swap
            int temp = arr[minPos];
            arr[minPos] = arr[i];
            arr[i] = temp;
        }
    }
    public static void main ( String[]args){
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

        selectionsort(arr);

        System.out.println("Your Sorted Array ");
        for ( int i = 0; i<arr.length; i++){
            System.out.print(arr[i]+" ");
            scr.close();
        }
    }
}
