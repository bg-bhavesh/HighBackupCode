public class Working_Arrays {

    public static int linerSearch(int arr[], int key){

        for (int i = 0; i < arr.length; i++){
            if (arr[i] == key){
                return i;
            }else{
                System.out.println("key not found in Running Index " +i);
            }
        }       
        return -1;
    }
    public static void main(String[] args) {

        int arr[] = {2, 4, 6, 8, 10, 12, 14, 16};
        int key = 10;

        // print the given array
        System.out.print("Your Array :");
        for ( int i = 0;  i < arr.length; i++){
            System.out.print(" "+arr[i]);
        }
        System.out.println();

        // print the key value
        System.out.println("you Key is := "+key);

        // hera the  indexing key is present
        int Index = linerSearch(arr, key);
      if (Index != -1 ) {
         System.out.println("key is at Indexing := "+ Index);

        }else {
         System.out.println("Key is not found ?? ");
        }  
    }
}
