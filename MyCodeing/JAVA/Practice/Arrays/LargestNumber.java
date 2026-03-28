public class LargestNumber {

    public static int largerNumber(int numbers[]) {
        int larger = Integer.MIN_VALUE;
        for (int i = 0; i < numbers.length; i++) {
            if (numbers[i] > larger) {
                larger = numbers[i];
            }
        }
        return larger;
    }

    public static int smallerstNumber(int nums[]) {
        int smallest = Integer.MAX_VALUE;
        for (int i = 0; i < nums.length; i++) {
            if (nums[i] < smallest) {
                smallest = nums[i];
            }
        }
        return smallest;
    }

    public static void main(String args[]) {
        int numbers[] = { 22, 34, 67, 25, 83, 73, 63, 55 };
        int ans = largerNumber(numbers);
        int ans1 = smallerstNumber(numbers);
        System.out.println("Smallest Number is : " + ans1);
        System.out.println("Larger Number is : " + ans);
    }
}
