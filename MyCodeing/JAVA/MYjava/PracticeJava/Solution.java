// import java.util.Scanner;

// public class Solution {
//     public static void main(String[] args) {
//         Scanner scr = new Scanner(System.in);

//         int number;
//         int choice;
//         int evenSum = 0;
//         int oddSum = 0;

//         do {
//             System.out.print("Enter the number ");
//             number = scr.nextInt();

//             if (number % 2 == 0) {
//                 evenSum += number;
//             } else {
//                 oddSum += number;
//             }

//             System.out.print("Do you want to continue? Press 1 for yes or 0 for no ");
//             choice = scr.nextInt();
//         } while (choice == 1);

//         System.out.println("Sum of even numbers: " + evenSum);
//         System.out.println("Sum of odd numbers: " + oddSum);

//     //     if (choice == 1) {
//     //         number = scr.nextInt();
//     //     } else {
            
//     //         if (number % 2 == 0) {
//     //         evenSum += number;
            
//     //     } else {
            
//     //         oddSum += number;
//     //     }
//     //  }
        
//     }
// }

import java.util.Scanner;

public class Solution {
    public static void main(String[] args) {
        Scanner scr = new Scanner(System.in);

        int evenSum = 0;
        int oddSum = 0;

      System.out.print("choise 1 to go and 2 for Exit = ");
      int choise = scr.nextInt();

        if ( choise == 1) {
              System.out.print("How many numbers do you want to enter? ");
              int n = scr.nextInt();

            for (int i = 1; i <= n; i++) {
                
                System.out.print("Enter number " + i + ": ");
                   int number = scr.nextInt();
                
                    if (number % 2 == 0) {
                            evenSum += number;
                    } else {
                            oddSum += number;
                    }
                        
            }
        }
        System.out.println("Sum of even numbers: " + evenSum);
        System.out.println("Sum of odd numbers: " + oddSum);
        scr.close();
    }
}
