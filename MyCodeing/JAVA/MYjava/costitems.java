import java.util.*;
public class costitems {
    public static void main(String[] args) {
        Scanner scr = new Scanner(System.in);

        float pencial = scr.nextFloat();
        float pen = scr.nextFloat();
        float eraser= scr.nextFloat();

        // calculate the total cost without GST
        float total = (pencial+pen+eraser);
        System.out.println("your bill is "+total);

        // now calculate (18%) GST
        float GST = 0.18f * total;

        System.out.println("your bill cost with GST "+GST);

        //now calculate with GST
        float total2 = GST + total;
        System.out.println("your total bill with GST\n" +total2);
     scr.close();   
    }
    
}