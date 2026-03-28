public class reversArray {
 
    public static void RsArray (int arr[]){

        int n = arr.length;
        for (int i = 0; i < n / 2; i++) {
            int temp = arr[i];
            arr[i] = arr[n - 1 - i];   // swap
            arr[n - 1 - i] = temp;
        }

    }

    public static void RsArray2 (int arr[]){

         int start = 0;
        int End = arr.length-1;
        
        while (start < End) {
            
            int temp = arr[start];
            arr[start] = arr[End];   // swap
            arr[End] = temp;
            start ++;
            End --;
        }
    }


    public static void main(String[] args) {

        int arr[] = { 2, 4, 6, 8, 10, 12, 14, 16};

        System.out.println("Orignal Array is ");
        for ( int i = 0; i < arr.length; i++){
            System.out.print(arr[i]+" ");
        }

         System.out.println(" ");

         RsArray(arr);
        // RsArray2(arr);

         System.out.println("Reverse Array is ");
        for ( int i = 0; i < arr.length; i++){
            System.out.print(arr[i]+" ");
        }

    }
}
