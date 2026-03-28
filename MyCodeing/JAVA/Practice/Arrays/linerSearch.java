public class linerSearch {

    // Liner Serach for the Numbers
    public static int LinerSearch(int number[], int key) {
        for (int i = 0; i < number.length; i++) {
            if (number[i] == key) {
                return i;
            }
        }
        return -1;
    }

    // Liner Search For the Strings
    public static int LinerSearchString(String fruits[], String fruitKey) {
        for (int i = 0; i < fruits.length; i++) {
            if (fruits[i] == fruitKey) {
                return i;
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        String fruits[] = { "apple", "banana", "papiya", "orange", "mangoes", "grapgh", "lichi" };
        String fruitKey = "orange";
        // int number[] = { 10, 20, 30, 40, 50, 60 };
        // int key = 60;
        // int index = LinerSearch(number, key);
        int ans = LinerSearchString(fruits, fruitKey);

        if (ans == -1) {
            System.out.println("Key Not Found at Index");
        } else {
            System.out.println("Key " + fruitKey + " Found at Index : " + ans);
        }
    }
}