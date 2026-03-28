
public class All_pattern {

    public static void hellow_Rectangle(int n, int row, int colm){

        for(int i = 1; i <= row; i++){
            for(int j = 1; j <=colm; j++ ){
                if (i == 1 || i == row || j == 1 || j == colm) {
                    System.out.print("*");
                } else {
                    System.out.print(" ");
                }
            }
            System.out.println();
        }



        // smar as the with row and colm intstant of N 
        for(int i = 1; i <= n; i++){
            for(int j = 1; j <= n; j++ ){
                if (i == 1 || i == n || j == 1 || j == n) {
                    System.out.print("*");
                } else {
                    System.out.print(" ");
                }
            }
            System.out.println();
        }


    }


    
    public static void inverted_half_primit(int n){
        for (int i = 1; i <= n; i++){

            for (int j = 1; j <= n-i; j++){
                System.out.print(" ");

            }
                for (int k = 1; k <= i; k++){
                    System.out.print("*");
                }
            System.out.println();
        }
    }




    public static void inverted_half_primit_withNumbrs(int n ){

        for (int i = 1; i <= n; i++){
            for (int j = 1; j <= n-i+1; j++){
                System.out.print(j+" ");
            }
            System.out.println();
        }
    }



    public static void Floyds(int n){
        int count = 1; 
        for ( int i = 1; i <= n; i++){
            for (int j = 1; j <= i; j++){
                System.out.print(count+" ");
                count++;
               
            }
            System.out.println();
        }
    }



    // 0,1 Triangle
    public static void Triangle( int n) {

        for (int i = 1; i <= n; i++){
            for (int j = 1; j <= i; j++){
                if ( (i+j) % 2 == 0 ) {  // even
                    System.out.print("1"+" ");
                } else {
                    System.out.print("0"+" "); // odd
                }
            }
            System.out.println();
        }
    }




    public static void butterflu (int n){
        // 1st half 

        for (int i = 1; i <= n; i++){

            //star
            for ( int j = 1; j <= i; j++){
                System.out.print("*");
            }

            //spaces
            for (int j = 1; j <= 2*(n-i); j++){
                System.out.print(" ");
            }

            //stars
            for (int k = 1; k <= i; k++){
                System.out.print("*");
            }

            System.out.println();
        }


        // secound half 
        for (int i = n; i >= 1; --i){

             for ( int j = 1; j <= i; j++){
                System.out.print("*");
            }

            //spaces
            for (int j = 1; j <= 2*(n-i); j++){
                System.out.print(" ");
            }

            //stars
            for (int k = 1; k <= i; k++){
                System.out.print("*");
            }

            System.out.println();
        }
    }
    

    public static void rombus (int n){

        for ( int i = 1; i <= n; i++){
            for ( int j = 1; j <= (n-i); j++){
                System.out.print(" ");
            }
            
            for ( int k = 1; k <= n; k++){
                System.out.print("*");
            } 
            System.out.println();
        }
        
    }



    public static void hellowRombus (int n){
        for ( int i = 1;  i <= n; i++){    // line number

            for ( int j = 1; j <= n-i; j++){
                System.out.print(" ");
            }
            for ( int j = 1; j <= n; j++){
                if (i == 1 || i == n || j == 1 || j ==n) {
                    System.out.print("*");
                } else {
                    System.out.print(" ");
                }
            }
            System.out.println();
        }
    }


    
    public static void dimoand (int n){

        // first half 
        for ( int i = 1;  i <= n; i++){
            for ( int j = 1; j <= n-i; j++){
                System.out.print(" ");
            }
            for ( int k = 1; k <= 2*i-1; k++){
                System.out.print("*");
            }
            System.out.println();
        }

        //secound half
        for ( int i = n; i >= 1; i--){

             for ( int j = 1; j <= n-i; j++){
                System.out.print(" ");
            }
            for ( int k = 1; k <= 2*i-1; k++){
                System.out.print("*");
            }
            System.out.println();
            
        }
    }


    public static void main(String[] args) {

        hellow_Rectangle( 5 , 4, 7);
        // inverted_half_primit(4);
        // inverted_half_primit_withNumbrs(10);
        //Floyds(5);
        //Triangle(5);
        //butterflu(4);
        // rombus(5);
        // hellowRombus(5);
        // dimoand(4);
        
    }
}

