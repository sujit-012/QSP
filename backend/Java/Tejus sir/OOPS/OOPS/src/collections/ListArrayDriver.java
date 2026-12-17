package collections;

public class ListArrayDriver {
	
	
	public static void main(String[] args) {
		
		ListArray<Integer> l1 = new ListArray<Integer>();
		
		l1.add(10);
		l1.add(20);
		l1.add(30);
		l1.add(20);
		l1.add(50);
		l1.add(60);
		l1.add(70);
		l1.add(80);
		l1.add(90);
		l1.add(10);
		l1.add(30);
		
		ListArray<Integer> al2 = new ListArray<Integer>();
		al2.add(10);
		al2.add(20);
		al2.add(30);
		
		l1.removeAll(al2);
		
		System.out.println(l1);
		
		
	}
}
