public class reverse {

    public static void ReverseArry(int arr[]) {
        int i = 0, j = arr.length - 1;
        while (i <= j) {
            int temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
            i++;
            j--;
        }
    }

    public static void main(String args[]) {
        int arr[] = { 21, 4, 6, 8, 10, 2 };
        ReverseArry(arr);

        for (int i = 0; i <= arr.length - 1; i++) {
            System.out.print(arr[i] + " ");
        }
    }
}