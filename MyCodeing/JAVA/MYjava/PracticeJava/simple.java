public class simple {

    // public static void hello(){
    //     System.out.println("hii bhavesh");
    //      System.out.println("hii bhavesh");
    //     return ;
    // }
    // public static void main(String[] args) {
    //     hello();
       
    // }

    public static int sum(int num1, int num2){
       
        // System.out.println(num1+" "+num2);
        //  num1 = 6;
        //  num2 = 6;
        
        int sum = num1 + num2;
        return sum;
    }
    public static void main(String[] args) {
        
        int a = 2;
        int b = 3;
        
         int value = sum(a,b);

        System.out.println("your sum is := "+ value);
    
    }
}
