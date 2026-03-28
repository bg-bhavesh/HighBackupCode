public class Arraypair {

    public static void pairsArray (int arr[]){

        for (int i = 0; i < arr.length; i++){
             int paris = arr[i]; // pairs point increase like  5, 12, 18, 23, 37, 42

            //  System.out.println(paris);
             
             for ( int j = i+1; j < arr.length; j++){   
                 System.out.print("( "+ paris + "," + arr[j]+ " ) ");

                //  int sum = paris + arr[j];
                //  System.out.print("-> Sum = "+sum+"  |  ");
                }

                // if ( i == arr.length-1 ){
                //     System.out.print("("+paris+")");
                // }

            System.out.println();
            
        }


    }
    public static void main(String[] args) {
      int arr[] = {5, 12, 18, 23, 37, 42,};     
      pairsArray(arr);
    }
}
