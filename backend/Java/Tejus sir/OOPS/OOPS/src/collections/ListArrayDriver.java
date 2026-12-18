package collections;

public class ListArrayDriver {
	
	
	public static void main(String[] args) {
		
		ListArray<Integer> al = new ListArray<Integer>();
		al.add(10);
		al.add(20);
//		al.add(20);
//		al.add(30);
//		al.add(60);
//		al.add(70);
//		al.add(80);
//		al.add(20);
//		al.add(10);
//		al.add(30);
//		al.add(30);
//		al.add(30);
		
		ListArray<Integer> al2 = new ListArray<Integer>();
		al2.add(10);
		al2.add(20);
		al2.add(20);
		al2.add(30);

		
		
		System.out.println(al.subList(2, 2));
		System.out.println(al);
		System.out.println(al.size());
	}
}
