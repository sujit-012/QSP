import java.util.Scanner;

class PrimeNumber {
	public static void main(String[] args) {
		Scanner sc = new Scanner(System.in);
		System.out.println("Enter a number : ");
		int num = sc.nextInt();

		System.out.println(isPrime(num, 2));
	}

	public static boolean isPrime(int num, int den) {
		if (num < 2) {
			return false;
		}

		if (den > num / 2) {
			return true;
		}

		if (num % den == 0) {
			return false;
		}

		return isPrime(num, den + 1);
	}
}
