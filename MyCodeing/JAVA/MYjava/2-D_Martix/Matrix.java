import java.util.Scanner;
public class Matrix {
public static boolean search(int martix[][], int key){
    int sum = 0;
    for (int i = 0; i<martix.length; i++){
            for (int j = 0; j<martix.length; j++){
                if (martix[i][j] == key){
                    System.out.println("cell "+ key+ " at found "+"("+i+","+j+") Matrix");
                } 
            }
            sum += martix[i][i]; // primary Diagnol
            
            if ( i != martix.length-1-i)
            sum += martix[i][martix.length-1-i]; //secoundary diagnol;
        }

        System.out.println("Diagnol sum is " + sum);
        return false;
    }
    public static void main ( String []arg){
        Scanner scr = new Scanner(System.in);

        // int n = scr.nextInt();
        // int m = scr.nextInt();

        System.out.println("Input the Elements of the array");
        int matrix[][] = new int[3][3];

       int n = matrix.length;
       int m = matrix.length;

        for (int i = 0; i<n; i++){
            for (int j = 0; j<n; j++){
                matrix[i][j] = scr.nextInt();
            }
        }
        System.out.println();

        for (int i = 0; i<n; i++){
            for (int j = 0; j<m; j++){
                System.out.print(matrix[i][j]+" " );
            }
            System.out.println();
        }
        search(matrix,5);
        scr.close();
    }
}