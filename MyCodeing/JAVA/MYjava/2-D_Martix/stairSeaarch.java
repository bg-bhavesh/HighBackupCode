
public class stairSeaarch {
    public  static boolean StairSeaarch ( int matrix[][] , int key){
        int row = 0 , colum = matrix[0].length-1;

        while (row < matrix.length && colum >= 0)  {
            if (matrix[row][colum] == key) {
                System.out.println("Key "+key+" found at cell"+" ("+row+","+colum+")");
                 return true;
            }
            else if (key < matrix[row][colum]){         // <-- moving in the left 
                colum--;     // <-- moving in the left 
               
            }
            else  {
                row++; // moving on the bottom  ↓↓
            }
        }
        System.out.println("Key is not found");
        return false; 
    }
    public static void main ( String arg[]){

        int key = 33;
        int matrix [][] = {{10, 20, 30, 40},
                         {15, 25, 35, 45},
                         {27, 29, 37, 48},
                         {32, 33, 39, 50}};

            StairSeaarch(matrix, key);
        
    }
}
