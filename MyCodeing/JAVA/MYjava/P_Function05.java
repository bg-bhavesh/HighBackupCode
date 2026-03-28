import java.util.*;
public class P_Function05 {

    public static void Invrted_HAlf_Pyramid_With_Number(int n){
        for(int i=1; i<=n; i++){
             
            for(int j=1; j<=i; j++){

            if((j+i)%2==0){

                System.out.print("1"+" ");
            }
            else{ 
                
                System.out.print("0"+" ");
            }
        }

        System.out.println();

    }
}


    public static void main(String[] args) {
        
        Scanner scr = new Scanner(System.in);

        System.out.print("Enter the value pattern = ");
        
        int n = scr.nextInt();
        Invrted_HAlf_Pyramid_With_Number(n);
        scr.close();
    }
}

