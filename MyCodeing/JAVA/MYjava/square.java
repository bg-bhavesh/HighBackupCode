
import java.util.*;
public class square {
public static void main(String[] args) {
    Scanner scr = new Scanner(System.in); 

    System.out.print("enter your side = ");
    int side = scr.nextInt();

    // side of square
    int area = (side*side);

System.out.print("your area is "+area);
scr.close();
}
}