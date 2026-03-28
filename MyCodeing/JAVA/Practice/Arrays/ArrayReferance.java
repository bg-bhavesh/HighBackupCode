//Array Passed the Funtion by the Referance  
public class ArrayReferance {

    public static void Update(int Marks[]) {
        for (int i = 0; i < Marks.length; i++) {
            Marks[i] = Marks[i] + 1;
        }
    }

    public static void main(String[] args) {
        int Marks[] = { 33, 36, 24 };
        Update(Marks);
        for (int i = 0; i < Marks.length; i++) {
            System.out.println(Marks[i] + " ");
        }
        System.out.println();
    }
}