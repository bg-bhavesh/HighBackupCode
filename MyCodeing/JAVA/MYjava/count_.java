import java.util.Scanner;

public class count_ {
    public static void main (String ARgs []){
        Scanner scr =  new Scanner(System.in);

        System.out.println("Enter the number to appers ");
        int n = scr.nextInt();

        System.out.println("Enter the only one's values ");
        int values = scr.nextInt();

        int count = 1; 
        int sum = 0;
        for (int i=0; i <=n; i++){
            int num = i;
            while (num > 0) {
              int degit = num % 10;

              if (degit == values) {
                 count++;
                 sum+=count;
              }
             num = num / 10;
            }
        }
        System.out.println("Your "+values+" is appers betweeen 1 To "+n+" is "+count+" times ");
        System.out.println("Your sum of All "+values+" is => " +sum);
        scr.close();
    }
}
