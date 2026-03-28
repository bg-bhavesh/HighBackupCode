public class Araay_by_Referance {
    
    public static void Referance (int number[], int value){

         value = 10;
        for ( int i = 0; i < number.length; i++){
            number[i] = number[i] + 1;
            
        }
    }
    public static void main(String[] args) {
        
        int value = 5;
        System.out.println("Not Changeable Value = "+value); //this is the orignal number tha we pass in function that is non changeable 
                                    //this is bacause instant of an array others are "Passed by Value" and Array "Passed By Referace"
        int number[] = {2,3,5};
        System.out.print("orignal Array is = ");

        for ( int i = 0; i < number.length; i++){
            System.out.print(" "+number[i]);
        }

        System.out.println();


        Referance(number,value);
        
        // the value is update with "Call by Referance"  this only with with an Array 
        System.out.print("Updated Array \"BY Raference\" = ");
        for ( int i = 0; i < number.length; i++){
            System.out.print( " "+number[i]);
            
        }
        
            
    }
}
