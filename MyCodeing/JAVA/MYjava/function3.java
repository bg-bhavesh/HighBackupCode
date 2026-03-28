// swaping of two number..

public class function3 {

    public static void swap(int a, int b){
        
                //swap the two number...
                int temp = a;
                a = b;
                b = temp;

                          
             System.out.println("a = " +a);
             System.out.println("b = " +b);
                

    }
    public static void main(String[] args) {
        //swap - value exchange

        int a = 4;
        int b = 7;
      
     swap(a,b);

    }
}
