public class subArray {

    // kadance algoritham
    public static void ByKadance(int arr[]) {
        int currentSum = 0;
        int larger = Integer.MIN_VALUE;
        int check = Integer.MIN_VALUE;

        for (int i = 0; i < arr.length; i++) {
            if (arr[i] > check) {
                check = arr[i];
            }
        }
        
        for (int i = 0; i < arr.length; i++) {
            int value = currentSum += arr[i];
            if (value < 0) {
                currentSum = 0;
            }
            if (currentSum > larger) {
                larger = currentSum;
            }
        }

        if (check <= 0) {
            System.out.println(check);
        } else {

            System.out.println(larger);
        }

    }

    // Prifix sum of the sumArray
    public static void advanceMaxSubArray(int arr[]) {
        int Prifixsum = 0;
        int sum = 0;
        int larger = Integer.MIN_VALUE;
        int prifix[] = new int[arr.length];
        for (int i = 0; i < arr.length; i++) {
            // calculating the prifix
            Prifixsum += arr[i];
            prifix[i] = Prifixsum;
            // we have another method to find the PrifixsSum
            // this prifix[i] = prifix[i-1] + arr[i];
        }

        for (int i = 0; i <= arr.length - 1; i++) {
            for (int j = i; j < arr.length; j++) {
                sum = i == 0 ? prifix[j] : prifix[j] - prifix[i - 1];
                if (sum > larger) {
                    larger = sum;
                }
            }
        }

        System.out.println("Sum MaxSubArray By Prifix : " + larger);
    }

    // MaxSum so the SubArray 0(n)^3
    public static void MaxsubArray(int arr[]) {
        int larger = Integer.MIN_VALUE;

        for (int i = 0; i < arr.length; i++) {
            for (int j = i; j < arr.length; j++) {
                int sum = 0;
                for (int k = i; k <= j; k++) {
                    System.out.print(arr[k] + " ");
                    int value = sum += arr[k];
                    if (value > larger) {
                        larger = sum;
                    }
                }

                System.out.print(" = sum : " + sum);
                System.out.println();

            }
            System.out.println();
        }
        System.out.println("Sum MaxSubArray is : " + larger);
    }

    // Sub Array print 0(n)^3
    public static void SubArray(int arr[]) {
        for (int i = 0; i < arr.length; i++) {
            for (int j = i; j < arr.length; j++) {
                for (int k = i; k <= j; k++) {
                    System.out.print(arr[k] + " ");
                }
                System.out.println();
            }
            System.out.println();
        }
    }

    public static void main(String[] args) {
        int arr[] = { -12, -65, -3, 2 };
        // System.out.println();
        // SubArray(arr);
        // System.out.println("-------------------");
        // MaxsubArray(arr);
        System.out.println("-------------------");
        advanceMaxSubArray(arr);
        System.out.println("-------------------");
        ByKadance(arr);
    }
}
