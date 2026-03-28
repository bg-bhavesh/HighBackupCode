public class BinarySearch {

    public static int binaryserach (int arry[], int key){
        int start = 0, end = arry.length-1;

        while (start <= end) {

            int mid = start + (end - start) / 2;

            if (arry[mid] == key) {
                return mid;
            }
            if (arry[mid] < key) {
                start = mid + 1;
            } else {
                end = mid - 1;
            }
        }
        return -1;
    }
    public static void main(String[] args) {

        int key = 45;
        int arry[] = {5, 12, 18, 23, 37, 42, 56, 67, 77,}; // 9 length

       int index = binaryserach(arry, key);

       if (index != -1) {
        System.out.println("Your key a index is := "  + index);
       }else{
        System.out.println("key is not found");
       }
    }
}
