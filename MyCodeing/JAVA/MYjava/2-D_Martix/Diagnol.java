public class Diagnol {
    public static int diagnolSum(int matrix[][]){
        int sum = 0;
            // o(n^2)

        // for ( int i=0; i<matrix.length; i++){
        //     for (int j=0; j<matrix[0].length; j++){
        //         if (i == j) {  //primary diagnol sum ...
        //             sum += matrix[i][j];
        //         }
        //         else if (i+j == matrix.length-1){ // secoundary diagnol sum...
        //             sum += matrix[i][j];
        //         }
        //     }
        // }


        // 0(n)
        for ( int i=0; i < matrix.length; i++){
            sum += matrix[i][i];  //primary diagnol sum ...
            
            if (i != matrix.length-1-i)         //  this condition check that the i  and i  duplicates value 
                                                  //where secound i denotes the the j = (n-1-i)
            sum += matrix[i][matrix.length-1-i];
        }
        return sum;
    }
    public static void main(String args[]){
         int matrix[][] = {{0, 1, 2},
                          {3, 4, 5} ,
                          {6, 7 ,8 }};

              int ans = diagnolSum(matrix);
              System.out.println(ans);
        

            //                {{1, 2, 3, 4},
            //                {5, 6, 7, 8},
            //                {9, 10, 11, 12,},
            //                {13, 14, 15, 16}};
    }
}
