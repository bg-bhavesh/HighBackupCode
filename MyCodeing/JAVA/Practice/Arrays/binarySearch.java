public class binarySearch {

    public static int BinarySearch(int nums[], int key) {
        int start = nums[0], end = nums.length - 1;
        int mid = start + (end - start) / 2;
        while (nums[start] <= nums[end]) {
            if (nums[mid] == key) {
                return mid;
            } else if (nums[mid] < key) {
                start = mid + 1;
            } else {
                end = mid - 1;
            }
        }
        return -1;
    }

    public static void main(String args[]) {

        int key = 10;
        int number[] = { 2, 5, 7, 10, 14, 18 };

        int ans = BinarySearch(number, key);
        System.out.println("Key " + key + " Found at Index : " + ans);
    }
}