import java.util.Scanner;

public class firstArray {


    public static void Input(){
        int marks[] = new int[3];
        Scanner scr = new Scanner(System.in);

        // int sum;
        // sum = scr.nextInt();

        System.out.println("Inputs the Elements of tarde");
        marks[0] = scr.nextInt();
        marks[1] = scr.nextInt();
        marks[2] = scr.nextInt();

        // for ( int i = 0; i < marks.length; i++){ //prints the input marks with loops ;;;
        //     System.out.print(marks[i]);
        // }

        System.out.println("trad 1 := " + marks[0]);
        System.out.println("trad 2 := " + marks[1]);
        System.out.println("trad 3 := " + marks[2]);
        scr.close();
    }

    public static void main(String[] args) {
        int Marks[] = new int[12];
        int number[] = {3,4,5};

        System.out.println(Marks);
        System.out.println(number);

        String fruit[] = {"apple", "carry", "mangoes"};

        for (int i = 0; i<fruit.length; i++){
            System.out.println(fruit[i]);
        }

        Input();
    }

}

