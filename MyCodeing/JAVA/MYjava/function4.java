 //call by value .
// copied value is pass to the function.....

public class function4 {
    public static void swap(int a, int b){
        
         //swap

       int temp = a;
         a = b;
        b = temp;        
                
  }
     public static void main(String[] args) {

      //swap - value exchange
                
          int a = 4;
           int b = 7;
                
             System.out.println("a = " +a);
             System.out.println("b = " +b);
                   
            swap(a,b);

    }
}
// this is because the "call by value" mean the "copied value" is pass to the function defination.