package interfaces;

interface Demo {

    default void display() {
        print();
    }

    private static void print() {
        System.out.println("Hello");
    }
}
